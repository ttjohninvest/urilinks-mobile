
import React, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import firebase from "firebase/app";
import "firebase/database";

import LinkListItem from "./LinkListItem";

const PAGE_SIZE = 20;

const params = new URLSearchParams(window.location.search);
const rt = params.get("x");

const InfiniteScrollNewSortByViews = (props) => {
  console.log("abc InfiniteScrollNewSortByViews");

  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [ownerReady, setOwnerReady] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const cursorRef = useRef(null);
  const pageRef = useRef(0);
  const loadingRef = useRef(false);
  const loaderRef = useRef(null);
  const linksRef = useRef([]);
  const hasMoreRef = useRef(true);
  const versionRef = useRef(0);

  const databasePath2 = props.databasePath
    ? `${props.databasePath.replace(/\/links$/, "")}/gud/gud/uid`
    : null;

  const authUid = props.auth && props.auth.uid;

  useEffect(() => {
    let active = true;

    setOwnerReady(false);
    setIsOwner(false);

    if (!databasePath2) return;

    firebase.database().ref(databasePath2).once("value")
      .then((snapshot) => {
        if (!active) return;

        const ownerUid = snapshot.val();

        const isO =
          !!ownerUid &&
          !!authUid &&
          ownerUid === authUid;

        setIsOwner(isO);
        setOwnerReady(true);
      })
      .catch((error) => {
        if (!active) return;

        console.log("Views owner lookup error:", error);
        setOwnerReady(true);
      });

    return () => {
      active = false;
    };
  }, [databasePath2, authUid]);

  const normalizeSearch = (value) => {
    return (value || "")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  };

  const linkMatchesSearch = (item, search) => {
    const description = normalizeSearch(
      item && item.description
    );

    return !!description && description.includes(search);
  };

  const linkIsVisible = (item) => {
    return isOwner || item.showpublic !== 0;
  };

  const linkMatches = (item, search) => {
    // CHANGED:
    // Do not exclude links with frequency 0.
    return (
      linkMatchesSearch(item, search) &&
      linkIsVisible(item)
    );
  };

  const removeDuplicateLinks = (array) => {
    const ids = new Set();

    return array.filter((link) => {
      if (!link || !link.id) return false;
      if (ids.has(link.id)) return false;

      ids.add(link.id);
      return true;
    });
  };

  const sortByViews = (items) => {
    return [...items].sort((a, b) => {
      const viewsA = Number(a.frequency) || 0;
      const viewsB = Number(b.frequency) || 0;

      if (viewsB !== viewsA) {
        return viewsB - viewsA;
      }

      // Same view count: use Firebase key order.
      return b.id.localeCompare(a.id);
    });
  };

  const clearViewsCache = () => {
    const prefix = "urilinks|views-";
    const keys = [];

    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);

      if (key && key.startsWith(prefix)) {
        keys.push(key);
      }
    }

    keys.forEach((key) => {
      sessionStorage.removeItem(key);
    });
  };

  const loadLinks = async (reset = false) => {
    if (!props.databasePath) return;
    if (!ownerReady) return;
    if (loadingRef.current) return;
    if (!reset && !hasMoreRef.current) return;

    loadingRef.current = true;
    setLoading(true);
    setLoadError(false);

    const version = versionRef.current;
    const search = normalizeSearch(props.searchText);
    const pageNumber = reset ? 0 : pageRef.current;

    try {
      const matches = [];

      let cursor = reset ? null : cursorRef.current;
      let moreAvailable = true;

      /*
       * Continue retrieving Firebase records
       * until we have 20 matching, visible links,
       * or no more records remain.
       */

      while (
        matches.length < PAGE_SIZE &&
        moreAvailable
      ) {
        // CHANGED:
        // Removed startAt(1).
        // Firebase now includes frequency 0.
        let query = firebase
          .database()
          .ref(props.databasePath)
          .orderByChild("frequency");

        /*
         * Continue toward records with fewer views.
         * endAt includes the previous cursor.
         */

        if (cursor) {
          query = query.endAt(
            cursor.value,
            cursor.key
          );
        }

        /*
         * Get 20 records plus one look-ahead.
         * Include one extra for the cursor
         * when continuing from another batch.
         */

        const requestCount =
          PAGE_SIZE + (cursor ? 2 : 1);

        query = query.limitToLast(requestCount);

        const snapshot = await query.once("value");

        if (version !== versionRef.current) {
          return;
        }

        let fetched = [];

        snapshot.forEach((child) => {
          fetched.push({
            id: child.key,
            ...child.val()
          });
        });

        /*
         * Firebase returns ascending order.
         * Reverse for highest frequency first.
         */

        fetched.reverse();

        if (cursor) {
          fetched = fetched.filter(
            (item) => item.id !== cursor.key
          );
        }

        if (fetched.length === 0) {
          moreAvailable = false;
          break;
        }

        const batch = fetched.slice(0, PAGE_SIZE);
        const hasExtraRecord =
          fetched.length > PAGE_SIZE;

        let processed = 0;

        for (let i = 0; i < batch.length; i++) {
          const item = batch[i];

          processed++;

          /*
           * IMPORTANT:
           * Preserve the actual Firebase value
           * in the cursor, including zero.
           *
           * A missing frequency is represented
           * by null for Firebase pagination.
           */

          cursor = {
            key: item.id,
            value: item.frequency === undefined
              ? null
              : item.frequency
          };

          if (linkMatches(item, search)) {
            matches.push(item);
          }

          if (matches.length === PAGE_SIZE) {
            break;
          }
        }

        /*
         * Continue if there are unprocessed
         * records or another Firebase batch.
         */

        moreAvailable =
          processed < batch.length ||
          hasExtraRecord;

        if (processed === 0) {
          moreAvailable = false;
        }
      }

      if (version !== versionRef.current) {
        return;
      }

      cursorRef.current = cursor;

      const updatedLinks = removeDuplicateLinks(
        reset
          ? matches
          : [...linksRef.current, ...matches]
      );

      // CHANGED:
      // Display frequency descending, including 0.
      const sortedLinks = sortByViews(updatedLinks);

      linksRef.current = sortedLinks;
      setLinks(sortedLinks);

      hasMoreRef.current = moreAvailable;
      setHasMore(moreAvailable);

      pageRef.current = pageNumber + 1;

      console.log(
        "VIEWS PAGE = " +
        JSON.stringify({
          page: pageNumber + 1,
          matches: matches.length,
          totalDisplayed: sortedLinks.length,
          hasMore: moreAvailable,
          cursor: cursorRef.current
        })
      );
    } catch (error) {
      if (version === versionRef.current) {
        console.log(
          "Firebase views paging error:",
          error
        );

        setLoadError(true);
      }
    } finally {
      if (version === versionRef.current) {
        loadingRef.current = false;
        setLoading(false);
      }
    }
  };

  const getTotalCount = async () => {
    if (!props.databasePath || !ownerReady) return;

    const version = versionRef.current;
    const search = normalizeSearch(props.searchText);

    try {
      const snapshot = await firebase
        .database()
        .ref(props.databasePath)
        .once("value");

      if (version !== versionRef.current) {
        return;
      }

      let count = 0;

      snapshot.forEach((child) => {
        const item = child.val();

        // CHANGED:
        // Count zero-view links as well.
        if (linkMatches(item, search)) {
          count++;
        }
      });

      if (props.onLinksCountChange) {
        props.onLinksCountChange(count);
      }

      if (props.onLinksCountChange2) {
        props.onLinksCountChange2(count);
      }
    } catch (error) {
      console.log(
        "Firebase views count error:",
        error
      );
    }
  };


  /*
   * Reset pagination when search, user,
   * sort selection, or links change.
   */

  useEffect(() => {
    versionRef.current += 1;

    cursorRef.current = null;
    pageRef.current = 0;
    linksRef.current = [];

    loadingRef.current = false;
    hasMoreRef.current = true;

    setLinks([]);
    setLoading(false);
    setHasMore(true);
    setLoadError(false);

    clearViewsCache();

    if (props.databasePath && ownerReady) {
      getTotalCount();
      loadLinks(true);
    }

    return () => {
      versionRef.current += 1;
    };
  }, [
    props.searchText,
    props.uid,
    props.theSortBy,
    props.databasePath,
    props.linksRefresh,
    props.descriptionRefresh,
    props.searchRefresh,
    ownerReady,
    isOwner
  ]);

  /*
   * Infinite scrolling.
   *
   * Retrieve the next 20 matching links
   * when the loader becomes visible.
   */

  useEffect(() => {
    if (!ownerReady || loadError) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];

        if (
          firstEntry.isIntersecting &&
          !loadingRef.current &&
          hasMoreRef.current
        ) {
          loadLinks(false);
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0
      }
    );

    const loader = loaderRef.current;

    if (loader) {
      observer.observe(loader);
    }

    return () => {
      if (loader) {
        observer.unobserve(loader);
      }
    };
  }, [
    loading,
    hasMore,
    loadError,
    ownerReady,
    props.searchText,
    props.databasePath
  ]);

  const removeDeletedLinkFromSessionStorage = (
    search,
    id
  ) => {
    clearViewsCache();
  };

  const sessionRemoveLink = (id) => {
    console.log(
      "InfiniteScrollNewSortByViews, sessionRemoveLink"
    );

    const search = normalizeSearch(props.searchText);

    removeDeletedLinkFromSessionStorage(
      search,
      id
    );

    linksRef.current = linksRef.current.filter(
      (link) => link.id !== id
    );

    setLinks(linksRef.current);

    if (props.setLinksCount) {
      props.setLinksCount(props.linksCount - 1);
    }
  };

  const clearVisibilityCacheOnly = () => {
    const prefix =
      "urilinks|visibility|" +
      (props.uid || "") +
      "|" +
      (props.databasePath || "") +
      "|";

    const keysToRemove = [];

    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);

      if (key && key.startsWith(prefix)) {
        keysToRemove.push(key);
      }
    }

    keysToRemove.forEach((key) => {
      sessionStorage.removeItem(key);
    });
  };

  const clearVisibilityCache = async () => {
    clearVisibilityCacheOnly();
    clearViewsCache();

    versionRef.current += 1;

    cursorRef.current = null;
    pageRef.current = 0;
    linksRef.current = [];

    loadingRef.current = false;
    hasMoreRef.current = true;

    setLinks([]);
    setLoading(false);
    setHasMore(true);
    setLoadError(false);

    if (props.databasePath && ownerReady) {
      getTotalCount();
      await loadLinks(true);
    }
  };

  const removeLinkFromDisplayedList = (id) => {
    linksRef.current = linksRef.current.filter(
      (link) => link.id !== id
    );

    setLinks(linksRef.current);

    clearViewsCache();

    if (props.setLinksCount) {
      props.setLinksCount(props.linksCount - 1);
    }
  };

  return (
    <div>
      <div>
        {links.map((link, index) => {
          if (!ownerReady) return null;

          if (
            !isOwner &&
            link.showpublic === 0
          ) {
            return null;
          }

          return (
            <div
              id={link.id}
              key={link.id}
              //className="border-bottom-1t padding-left-1t- padding-top-1t tw-pt-[0.5rem]"
                    style={{
    borderRadius: "1rem",
    backgroundColor: "white",
    padding: "1rem",
    marginBottom: "1rem",
    marginRight: "1rem",
    boxSizing: "border-box",
  }}
            >
              <LinkListItem
                sessionRemoveLink={sessionRemoveLink}
                scrollContainerRef={
                  props.scrollContainerRef
                }
                link={link}
                rt={rt}
                {...link}
                index={index}
                signup={props.signup.signup}
                idexists={props.idexists}
                theSortBy={props.theSortBy}
                clearVisibilityCache={
                  clearVisibilityCacheOnly
                }
                removeLinkFromDisplayedList={
                  removeLinkFromDisplayedList
                }
                stopScrolling3={
                  props.stopScrolling3
                }
                selectedLinkIds={
                  props.selectedLinkIds
                }
                handleSelectLink={
                  props.handleSelectLink
                }
              />
            </div>
          );
        })}
      </div>

      {loading && <p>Loading...</p>}

      {!loading &&
        !hasMore &&
        links.length === 0 &&
        !loadError && (
          <p>No results found.</p>
        )}

      {loadError && (
        <p>
          Unable to load links. Please try again.
        </p>
      )}

      <div
        ref={loaderRef}
        style={{ height: "20px" }}
      />

      {!loading &&
        !hasMore &&
        links.length > 0 &&
        !loadError && (
          <p>No more results.</p>
        )}
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    signup: state.signup
  };
};

export default connect(mapStateToProps)(
  InfiniteScrollNewSortByViews
);









// import React, { useEffect, useRef, useState } from "react";
// import { connect } from "react-redux";
// import firebase from "firebase/app";
// import "firebase/database";

// import LinkListItem from "./LinkListItem";

// const PAGE_SIZE = 20;

// const params = new URLSearchParams(window.location.search);
// const rt = params.get("x");

// const InfiniteScrollNewSortByViews = (props) => {
//   console.log("abc InfiniteScrollNewSortByViews")
//   const [links, setLinks] = useState([]);
//   //const [searchText, setSearchText] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);
//   const [ownerUid, setOwnerUid] = useState(null);
//   const [isOwner, setIsOwner] = useState(false);

//   // Keeps track of where the previous Firebase query stopped.
//   const cursorRef = useRef(null);

//   // This element will be watched by IntersectionObserver.
//   const loaderRef = useRef(null);

//   const databasePath2 = `${props.databasePath.replace(/\/links$/, "")}/gud/gud/uid`;
  
  


// useEffect(() => {
//   if (!props.databasePath) return;

//   firebase.database().ref(databasePath2).once("value")
//     .then((snapshot) => {
//       setOwnerUid(snapshot.val());

//       const isO =
//   !!snapshot.val() &&
//   (!!props.auth &&
//   !!props.auth.uid &&
//  snapshot.val() === props.auth.uid);
//  setIsOwner(isO)

//     });
// }, [props.databasePath, databasePath2]);

// // const isOwner =
// //   !!ownerUid ||
// //   (!!props.auth &&
// //   !!props.auth.uid &&
// //   ownerUid === props.auth.uid);
  

//   const sortByViews = (items) => {
//     return [...items].sort((a, b) => {
//       const viewsA = Number(a.frequency) || 0;
//       const viewsB = Number(b.frequency) || 0;

//       return viewsB - viewsA;
//     });
//   };

//   const loadLinks = async (reset = false) => {
//     if (loading) return;

//     if (!reset && !hasMore) return;

//     setLoading(true);

//     try {
//       //const search = props.searchText.trim().toLowerCase();
//       //const search = "Da"; //.toLocaleLowerCase();
//       //const search = "e"; //this worked
//       const search = props.searchText.trim().toLowerCase();

//       //       .startAt("res")
//       // .endAt("res" + "\uf8ff")

//       console.log(
//         "InfiniteScrollNewDescription, props.theSortBy=" + props.theSortBy,
//       );

//       let query;

//       query = firebase
//         .database()
//         .ref(props.databasePath)
//         .orderByChild("description");

//       // SEARCH
//       //   if (search) {
//       //     query = query.startAt(search).endAt(search + "\uf8ff");
//       //   }

//       /*
//        * If this is another page,
//        * begin where the previous page stopped.
//        */
//       if (!reset && cursorRef.current) {
//         query = query.startAt(cursorRef.current.value, cursorRef.current.key);
//       }

//       /*
//        * We request one extra item.
//        *
//        * The extra item helps determine whether
//        * another page may exist.
//        */
//       //query = query.limitToFirst(PAGE_SIZE + 1);
//       query = query.limitToFirst(
//         PAGE_SIZE + (!reset && cursorRef.current ? 2 : 1),
//       );

//       const snapshot = await query.once("value");

//       //   let results = [];
//       //   snapshot.forEach((child) => {
//       //     const item = child.val();

//       //     if (
//       //       item.description &&
//       //       //item.description.toLowerCase().includes(search)
//       //       item.description.includes(search)
//       //     ) {
//       //       results.push({
//       //         id: child.key,
//       //         ...item,
//       //       });
//       //     }
//       //   });

//       let allFetched = [];

//       snapshot.forEach((child) => {
//         allFetched.push({
//           id: child.key,
//           ...child.val(),
//         });
//       });

//       if (!reset && cursorRef.current) {
//         allFetched = allFetched.filter(
//           (item) => item.id !== cursorRef.current.key,
//         );
//       }

//       const moreAvailable = allFetched.length > PAGE_SIZE;

//       const fetchedPage = allFetched.slice(0, PAGE_SIZE);

//       let matches;

//       // matches = fetchedPage.filter(
//       //   (item) =>
//       //     item.description && item.description.toLowerCase().includes(search),
//       // );

//       matches = fetchedPage.filter(
//   (item) =>
//     Number(item.frequency) >= 1 &&
//     item.description &&
//     item.description.toLowerCase().includes(search)
// );

//       if (fetchedPage.length > 0) {
//         const lastItem = fetchedPage[fetchedPage.length - 1];

//         cursorRef.current = {
//           key: lastItem.id,
//           value: lastItem.description,
//         };
//       }

//       console.log(
//         "InfiniteScrollDescription, matches=" + JSON.stringify(matches),
//       );

//       //   if (reset) {
//       //     setLinks(matches);
//       //   } else {
//       //     setLinks((previousLinks) => [...previousLinks, ...matches]);
//       //   }

//       if (reset) {
//         setLinks(sortByViews(matches));
//       } else {
//         setLinks((previousLinks) => {
//           const combined = [...previousLinks, ...matches];

//           return sortByViews(combined);
//         });
//       }

//       // if (reset) {
//       //   setLinks(matches.sort((a, b) => ((b.frequency) - (a.frequency))));
//       // } else {
//       //   setLinks((previousLinks) =>
//       //     [...previousLinks, ...matches].sort(
//       //       (a, b) => ((b.frequency) - (a.frequency)),
//       //     ),
//       //   );
//       // }

//       setHasMore(moreAvailable);
//     } catch (error) {
//       console.log("Firebase search error:", error);
//     }

//     setLoading(false);
//   };

//   /*
//    * Run a new search whenever searchText changes.
//    */
//    const getTotalCount = async () => {
//     const search = props.searchText.trim().toLowerCase();
  
//     const snapshot = await firebase
//       .database()
//       .ref(props.databasePath)
//       .once("value");
  
//     let count = 0;
  
//     snapshot.forEach((child) => {
//       const item = child.val();
  
//       if (
//         Number(item.frequency) >= 1 &&
        
//         item.description &&
//         item.description.toLowerCase().includes(search)
//       ) {
//         count++;
//       }
//     });
  
//     if (props.onLinksCountChange) {
//      props.onLinksCountChange(count);
    
//     }
//   };
   
  
//   useEffect(() => {
//     cursorRef.current = null;
//     setLinks([]);
//     setHasMore(true);
  
//     getTotalCount();
//     loadLinks(true);
//   }, [props.searchText, props.uid, props.linksRefresh,props.searchRefresh]);

//   /*
//    * Infinite scroll.
//    *
//    * When loaderRef becomes visible,
//    * load the next page.
//    */
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         const firstEntry = entries[0];

//         if (firstEntry.isIntersecting && !loading && hasMore) {
//           loadLinks(false);
//         }
//       },
//       {
//         root: null,
//         rootMargin: "200px",
//         threshold: 0,
//       },
//     );

//     const loader = loaderRef.current;

//     if (loader) {
//       observer.observe(loader);
//     }

//     return () => {
//       if (loader) {
//         observer.unobserve(loader);
//       }
//     };
//   }, [loading, hasMore, props.searchText]);
// const removeDeletedLinkFromSessionStorage = (search, id) => {
//   const baseKey = getCacheBaseKey(search);

//   for (let i = 0; i < sessionStorage.length; i++) {
//     const key = sessionStorage.key(i);

//     if (
//       key &&
//       key.startsWith(baseKey + "|page|")
//     ) {
//       const cachedString =
//         sessionStorage.getItem(key);

//       if (!cachedString) continue;

//       try {
//         const cachedPage =
//           JSON.parse(cachedString);

//         if (Array.isArray(cachedPage.matches)) {
//           cachedPage.matches =
//             cachedPage.matches.filter(
//               (link) => link.id !== id
//             );

//           sessionStorage.setItem(
//             key,
//             JSON.stringify(cachedPage)
//           );
//         }
//       } catch (error) {
//         console.log(
//           "Error updating sessionStorage:",
//           error
//         );
//       }
//     }
//   }

//   // Remove the cached count because it is now outdated.
//   const countKey = getCountCacheKey(search);

//   sessionStorage.removeItem(countKey);
// };

// const sessionRemoveLink=(id) => {
//   console.log("inifinteScrollNewDescription.js, sessionRemoveLink, about to call sessionStorage.clear()")
//   //normalizeSearch(props.searchText)
//   //sessionStorage.clear()
//    const search =
//       normalizeSearch(props.searchText);

//     removeDeletedLinkFromSessionStorage(
//       search,
//       id
//     );

//     props.setLinksCount(props.linksCount-1)
// }

// const clearVisibilityCacheOnly = () => {
//     const prefix =
//       "urilinks|visibility|" +
//       (props.uid || "") +
//       "|" +
//       (props.databasePath || "") +
//       "|";

//     const keysToRemove = [];

//     for (let i = 0; i < sessionStorage.length; i++) {
//       const key = sessionStorage.key(i);

//       if (key && key.startsWith(prefix)) {
//         keysToRemove.push(key);
//       }
//     }

//     keysToRemove.forEach((key) => {
//       sessionStorage.removeItem(key);
//     });
//   };


//   const clearVisibilityCache = async () => {
//     clearVisibilityCacheOnly();

//     cursorRef.current = null;
//     pageRef.current = 0;

//     setLinks([]);
//     setHasMore(true);

//     await getTotalCount(true);

//     await loadLinks(true, true);
//   }; 

//    const removeLinkFromDisplayedList = (id) => {
//   setLinks((previousLinks) =>
//     previousLinks.filter((link) => link.id !== id)
//   );

//     if (props.setLinksCount) {
//     props.setLinksCount(props.linksCount - 1);
//   }
// };

//   return (
//     <div>
//       <div>
//         {/* {links.map((link) => (
//           <div key={link.id}>
//             <h3>{link.description}</h3>

//             <a href={link.url} target="_blank" rel="noopener noreferrer">
//               {link.url}
//             </a>
//           </div>
//         ))} */}

//         {links && links.length === 0
//           ? null
//           : links.map((link, index) => {
//                if (!isOwner && link.showpublic === 0
//               ) {
//                 //props.onLinksCountChange2(props.linksCount-1)
//                 return null;
//               }
//                 return (
//                   <div
//                     id={link.id}
//                     key={link.id}
//                     className="border-bottom-1t padding-left-1t- padding-top-1t tw-pt-[0.5rem]"
//                   >
//                     <LinkListItem
//                     sessionRemoveLink={sessionRemoveLink}
//                     scrollContainerRef={props.scrollContainerRef}
//                       link={link}
//                       rt={rt}
//                       key={link.id}
//                       {...link}
//                       //linkStatuses = {props.linkStatuses} //{props.linkStatues && props.linkStatuses[link.id]?props.linkStatuses[link.id].result:null}
//                       //linkStatus={props.linkStatus}

//                       index={index}
//                       signup={props.signup.signup}
//                       idexists={props.idexists}
//                       theSortBy={props.theSortBy}
//                       // videoId={props.videoId}
//                       // playInPlaceVideo={props.playInPlaceVideo}
//                       clearVisibilityCache={clearVisibilityCacheOnly}
//                             removeLinkFromDisplayedList={removeLinkFromDisplayedList}
//                              stopScrolling3={props.stopScrolling3}
//                              selectedLinkIds={props.selectedLinkIds}
//                              handleSelectLink={props.handleSelectLink}
//                     />
//                   </div>
//                 );
//             })}
//       </div>

//       {loading && <p>Loading...</p>}

//       {/* {!loading && links.length === 0 && <p>No results found.</p>} */}
//       {!loading && !hasMore && links.length === 0 && (
//   <p>No results found.</p>
// )}

//       <div ref={loaderRef} style={{ height: "20px" }} />

//       {!hasMore && links.length > 0 && <p>No more results.</p>}
//     </div>
//   );
// };

// const mapStateToProps = (state) => {
//   return {
//     signup: state.signup,
//   };
// };

// export default connect(mapStateToProps)(InfiniteScrollNewSortByViews);
