
import React, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import firebase from "firebase/app";
import "firebase/database";
import LinkListItem from "./LinkListItem";

const PAGE_SIZE = 20;
const params = new URLSearchParams(window.location.search);
const rt = params.get("x");

const InfiniteScrollNewDateandTime = (props) => {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [ownerReady, setOwnerReady] = useState(false);

  const cursorRef = useRef(null);
  const pageRef = useRef(0);
  const loadingRef = useRef(false);
  const loaderRef = useRef(null);
  const linksRef = useRef([]);
  const versionRef = useRef(0);
  const hasMoreRef = useRef(true);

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
        setIsOwner(!!ownerUid && !!authUid && ownerUid === authUid);
        setOwnerReady(true);
      })
      .catch((error) => {
        if (!active) return;
        console.log("Date owner lookup error:", error);
        setOwnerReady(true);
      });
    return () => { active = false; };
  }, [databasePath2, authUid]);

  const normalizeSearch = (value) =>
    (value || "").trim().replace(/\s+/g, " ").toLowerCase();

  const linkMatchesSearch = (item, search) =>
    normalizeSearch(item && item.description).includes(search);

  const removeDuplicateLinks = (items) => {
    const ids = new Set();
    return items.filter((item) => {
      if (!item || !item.id || ids.has(item.id)) return false;
      ids.add(item.id);
      return true;
    });
  };

  // New cache version: old pages could incorrectly contain only one link.
  const getCacheBaseKey = (search) => [
    "urilinks", "date-time-v4", props.uid || "",
    props.databasePath || "", props.theSortBy || "", search,
    props.linksRefresh || 0, props.descriptionRefresh || 0,
    props.searchRefresh || 0
  ].join("|");

  const getPageCacheKey = (search, page) =>
    getCacheBaseKey(search) + "|page|" + page;
  const getCountCacheKey = (search) =>
    getCacheBaseKey(search) + "|count";

  const clearDateCache = () => {
    const prefix = "urilinks|date-time-v4|";
    const keys = [];
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key && key.startsWith(prefix)) keys.push(key);
    }
    keys.forEach((key) => sessionStorage.removeItem(key));
  };

  const loadLinks = async (reset = false) => {
    if (!props.databasePath || loadingRef.current) return;
    if (!reset && !hasMoreRef.current) return;

    loadingRef.current = true;
    setLoading(true);
    const version = versionRef.current;
    const search = normalizeSearch(props.searchText);
    const pageNumber = reset ? 0 : pageRef.current;
    const cacheKey = getPageCacheKey(search, pageNumber);

    try {
      // Use pages saved during this visit, but never rely on old saved
      // pages that previously stopped scrolling prematurely.
      let pageData = null;
      const saved = sessionStorage.getItem(cacheKey);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed.matches) &&
              typeof parsed.hasMore === "boolean" &&
              parsed.cursor && parsed.cursor.key &&
              !(pageNumber === 0 && parsed.matches.length < PAGE_SIZE && parsed.hasMore === false)) {
            pageData = parsed;
          } else {
            sessionStorage.removeItem(cacheKey);
          }
        } catch (error) {
          sessionStorage.removeItem(cacheKey);
        }
      }

      if (!pageData) {
        let query = firebase.database()
          .ref(props.databasePath)
          .orderByChild("createdAt");

        const previousCursor = reset ? null : cursorRef.current;
        if (previousCursor) {
          query = query.endAt(previousCursor.value, previousCursor.key);
        }

        // Ask for one extra result to know whether another page exists.
        // A continuing query also includes the cursor record.
        query = query.limitToLast(PAGE_SIZE + (previousCursor ? 2 : 1));
        const snapshot = await query.once("value");
        if (version !== versionRef.current) return;

        let fetched = [];
        snapshot.forEach((child) => {
          fetched.push({ id: child.key, ...child.val() });
        });
        fetched.reverse();

        if (previousCursor) {
          fetched = fetched.filter((item) => item.id !== previousCursor.key);
        }

        const moreAvailable = fetched.length > PAGE_SIZE;
        const fetchedPage = fetched.slice(0, PAGE_SIZE);
        const lastItem = fetchedPage[fetchedPage.length - 1];

        pageData = {
          matches: fetchedPage.filter((item) => linkMatchesSearch(item, search)),
          cursor: lastItem
            ? { key: lastItem.id, value: lastItem.createdAt === undefined ? null : lastItem.createdAt }
            : null,
          hasMore: moreAvailable
        };

        // Do not cache an empty last page. Another fetch can still check it.
        if (fetchedPage.length > 0) {
          sessionStorage.setItem(cacheKey, JSON.stringify(pageData));
        }
        console.log("DATE PAGE = " + JSON.stringify({
          page: pageNumber, fetched: fetchedPage.length,
          matched: pageData.matches.length, hasMore: moreAvailable
        }));
      }

      if (version !== versionRef.current) return;

      cursorRef.current = pageData.cursor;
      const updated = removeDuplicateLinks(reset
        ? pageData.matches
        : [...linksRef.current, ...pageData.matches]);
      linksRef.current = updated;
      setLinks(updated);
      hasMoreRef.current = pageData.hasMore;
      setHasMore(pageData.hasMore);
      pageRef.current = pageNumber + 1;
    } catch (error) {
      if (version === versionRef.current) {
        console.log("Firebase date paging error:", error);
        // A failed query must not be shown as 'No more results'.
        hasMoreRef.current = false;
        setHasMore(false);
      }
    } finally {
      if (version === versionRef.current) {
        loadingRef.current = false;
        setLoading(false);
      }
    }
  };

  const getTotalCount = async () => {
    if (!props.databasePath) return;
    const version = versionRef.current;
    const search = normalizeSearch(props.searchText);
    try {
      const snapshot = await firebase.database()
        .ref(props.databasePath).once("value");
      if (version !== versionRef.current) return;
      let count = 0;
      snapshot.forEach((child) => {
        if (linkMatchesSearch(child.val(), search)) count++;
      });
      sessionStorage.setItem(getCountCacheKey(search), String(count));
      if (props.onLinksCountChange) props.onLinksCountChange(count);
      if (props.onLinksCountChange2) props.onLinksCountChange2(count);
    } catch (error) {
      console.log("Firebase date count error:", error);
    }
  };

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

    // Refresh the cached date pages whenever this component resets.
    // This prevents an old one-link page from hiding the other records.
    clearDateCache();
    if (props.databasePath) {
      getTotalCount();
      loadLinks(true);
    }
    return () => { versionRef.current += 1; };
  }, [props.searchText, props.uid, props.theSortBy,
      props.databasePath, props.linksRefresh,
      props.descriptionRefresh, props.searchRefresh]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting &&
          !loadingRef.current && hasMoreRef.current) {
        loadLinks(false);
      }
    }, { root: null, rootMargin: "200px", threshold: 0 });
    const loader = loaderRef.current;
    if (loader) observer.observe(loader);
    return () => { if (loader) observer.unobserve(loader); };
  }, [loading, hasMore, props.searchText, props.databasePath]);

  const removeDeletedLinkFromSessionStorage = (search, id) => {
    clearDateCache();
  };

  const sessionRemoveLink = (id) => {
    removeDeletedLinkFromSessionStorage(normalizeSearch(props.searchText), id);
    linksRef.current = linksRef.current.filter((link) => link.id !== id);
    setLinks(linksRef.current);
    if (props.setLinksCount) props.setLinksCount(props.linksCount - 1);
  };

  const clearVisibilityCacheOnly = () => {
    const prefix = "urilinks|visibility|" + (props.uid || "") + "|" +
      (props.databasePath || "") + "|";
    const keys = [];
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key && key.startsWith(prefix)) keys.push(key);
    }
    keys.forEach((key) => sessionStorage.removeItem(key));
  };

  const clearVisibilityCache = async () => {
    clearVisibilityCacheOnly();
    clearDateCache();
    versionRef.current += 1;
    cursorRef.current = null;
    pageRef.current = 0;
    linksRef.current = [];
    loadingRef.current = false;
    hasMoreRef.current = true;
    setLinks([]);
    setLoading(false);
    setHasMore(true);
    getTotalCount();
    await loadLinks(true);
  };

  const removeLinkFromDisplayedList = (id) => {
    linksRef.current = linksRef.current.filter((link) => link.id !== id);
    setLinks(linksRef.current);
    clearDateCache();
    if (props.setLinksCount) props.setLinksCount(props.linksCount - 1);
  };

  return (
    <div>
      <div>
        {links.map((link, index) => {
          // Wait for the owner check before hiding private links.
          if (!ownerReady) return null;
          if (!isOwner && link.showpublic === 0) return null;
          return (
            <div id={link.id} key={link.id}
              className="border-bottom-1t padding-left-1t- padding-top-1t tw-pt-[0.5rem]">
              <LinkListItem
                sessionRemoveLink={sessionRemoveLink}
                scrollContainerRef={props.scrollContainerRef}
                link={link}
                rt={rt}
                {...link}
                index={index}
                signup={props.signup.signup}
                idexists={props.idexists}
                theSortBy={props.theSortBy}
                clearVisibilityCache={clearVisibilityCacheOnly}
                removeLinkFromDisplayedList={removeLinkFromDisplayedList}
                stopScrolling3={props.stopScrolling3}
                selectedLinkIds={props.selectedLinkIds}
                handleSelectLink={props.handleSelectLink}
              />
            </div>
          );
        })}
      </div>
      {loading && <p>Loading...</p>}
      {!loading && !hasMore && links.length === 0 &&
        <p>No results found.</p>}
      <div ref={loaderRef} style={{ height: "20px" }} />
      {!hasMore && links.length > 0 && <p>No more results.</p>}
    </div>
  );
};

const mapStateToProps = (state) => ({ signup: state.signup });
export default connect(mapStateToProps)(InfiniteScrollNewDateandTime);












// import React, { useEffect, useRef, useState } from "react";
// import { connect } from "react-redux";
// import firebase from "firebase/app";
// import "firebase/database";

// import LinkListItem from "./LinkListItem";

// const PAGE_SIZE = 20;

// const params = new URLSearchParams(window.location.search);
// const rt = params.get("x");

// const InfiniteScrollNewDateandTime = (props) => {
//   console.log("abc InfiniteScrollNewDateandTime");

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

//   const databasePath2 =
//     `${props.databasePath.replace(/\/links$/, "")}/gud/gud/uid`;

//   useEffect(() => {
//     if (!props.databasePath) return;

//     firebase.database().ref(databasePath2).once("value")
//       .then((snapshot) => {
//         setOwnerUid(snapshot.val());

//         const isO =
//           !!snapshot.val() &&
//           (!!props.auth &&
//             !!props.auth.uid &&
//             snapshot.val() === props.auth.uid);

//         setIsOwner(isO);
//       });
//   }, [props.databasePath, databasePath2]);

//   // const isOwner =
//   //   !!ownerUid ||
//   //   (!!props.auth &&
//   //   !!props.auth.uid &&
//   //   ownerUid === props.auth.uid);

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
//         "InfiniteScrollNewDescription, props.theSortBy=" +
//           props.theSortBy
//       );

//       let query;

//       // CHANGED: Sort by date and time instead of description.
//       query = firebase
//         .database()
//         .ref(props.databasePath)
//         .orderByChild("createdAt");

//       // SEARCH
//       // if (search) {
//       //   query = query.startAt(search).endAt(search + "\uf8ff");
//       // }

//       /*
//        * If this is another page,
//        * begin where the previous page stopped.
//        */

//       // CHANGED: endAt retrieves older records.
//       if (!reset && cursorRef.current) {
//         query = query.endAt(
//           cursorRef.current.value,
//           cursorRef.current.key
//         );
//       }

//       /*
//        * We request one extra item.
//        *
//        * The extra item helps determine whether
//        * another page may exist.
//        */

//       // CHANGED: limitToLast retrieves the newest records.
//       query = query.limitToLast(
//         PAGE_SIZE + (!reset && cursorRef.current ? 2 : 1)
//       );

//       const snapshot = await query.once("value");

//       // let results = [];
//       // snapshot.forEach((child) => {
//       //   const item = child.val();
//       //
//       //   if (
//       //     item.description &&
//       //     item.description.includes(search)
//       //   ) {
//       //     results.push({
//       //       id: child.key,
//       //       ...item,
//       //     });
//       //   }
//       // });

//       let allFetched = [];

//       snapshot.forEach((child) => {
//         allFetched.push({
//           id: child.key,
//           ...child.val(),
//         });
//       });

//       // CHANGED: Firebase returns ascending order.
//       // Reverse to newest first.
//       allFetched.reverse();

//       if (!reset && cursorRef.current) {
//         allFetched = allFetched.filter(
//           (item) => item.id !== cursorRef.current.key
//         );
//       }

//       const moreAvailable = allFetched.length > PAGE_SIZE;

//       const fetchedPage = allFetched.slice(0, PAGE_SIZE);

//       let matches;

//       matches = fetchedPage.filter(
//         (item) =>
//           item.description &&
//           item.description.toLowerCase().includes(search)
//       );

//       if (fetchedPage.length > 0) {
//         const lastItem = fetchedPage[fetchedPage.length - 1];

//         // CHANGED: Cursor now uses createdAt.
//         cursorRef.current = {
//           key: lastItem.id,
//           value: lastItem.createdAt,
//         };
//       }

//       console.log(
//         "InfiniteScrollDescription, matches=" +
//           JSON.stringify(matches)
//       );

//       // if (reset) {
//       //   setLinks(matches);
//       // } else {
//       //   setLinks((previousLinks) => [
//       //     ...previousLinks,
//       //     ...matches
//       //   ]);
//       // }

//       // CHANGED: Sort all displayed links newest first.
//       if (reset) {
//         setLinks(
//           matches.sort(
//             (a, b) => b.createdAt - a.createdAt
//           )
//         );
//       } else {
//         setLinks((previousLinks) =>
//           [...previousLinks, ...matches].sort(
//             (a, b) => b.createdAt - a.createdAt
//           )
//         );
//       }

//       setHasMore(moreAvailable);
//     } catch (error) {
//       console.log("Firebase search error:", error);
//     }

//     setLoading(false);
//   };

//   const getTotalCount = async () => {
//     const search = props.searchText.trim().toLowerCase();

//     const snapshot = await firebase
//       .database()
//       .ref(props.databasePath)
//       .once("value");

//     let count = 0;

//     snapshot.forEach((child) => {
//       const item = child.val();

//       if (
//         item.description &&
//         item.description.toLowerCase().includes(search)
//       ) {
//         count++;
//       }
//     });

//     if (props.onLinksCountChange) {
//       props.onLinksCountChange(count);
//     }
//   };

//   useEffect(() => {
//     cursorRef.current = null;

//     setLinks([]);
//     setHasMore(true);

//     getTotalCount();
//     loadLinks(true);
//   }, [
//     props.searchText,
//     props.uid,
//     props.linksRefresh,
//     props.searchRefresh
//   ]);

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
//       }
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


//   const removeDeletedLinkFromSessionStorage = (search, id) => {
//     const baseKey = getCacheBaseKey(search);

//     for (let i = 0; i < sessionStorage.length; i++) {
//       const key = sessionStorage.key(i);

//       if (
//         key &&
//         key.startsWith(baseKey + "|page|")
//       ) {
//         const cachedString =
//           sessionStorage.getItem(key);

//         if (!cachedString) continue;

//         try {
//           const cachedPage =
//             JSON.parse(cachedString);

//           if (Array.isArray(cachedPage.matches)) {
//             cachedPage.matches =
//               cachedPage.matches.filter(
//                 (link) => link.id !== id
//               );

//             sessionStorage.setItem(
//               key,
//               JSON.stringify(cachedPage)
//             );
//           }
//         } catch (error) {
//           console.log(
//             "Error updating sessionStorage:",
//             error
//           );
//         }
//       }
//     }

//     // Remove the cached count because it is now outdated.
//     const countKey = getCountCacheKey(search);

//     sessionStorage.removeItem(countKey);
//   };

//   const sessionRemoveLink = (id) => {
//     console.log(
//       "inifinteScrollNewDescription.js, sessionRemoveLink, about to call sessionStorage.clear()"
//     );

//     //normalizeSearch(props.searchText)
//     //sessionStorage.clear()

//     const search =
//       normalizeSearch(props.searchText);

//     removeDeletedLinkFromSessionStorage(
//       search,
//       id
//     );

//     props.setLinksCount(props.linksCount - 1);
//   };

//   const clearVisibilityCacheOnly = () => {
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

//   const removeLinkFromDisplayedList = (id) => {
//     setLinks((previousLinks) =>
//       previousLinks.filter((link) => link.id !== id)
//     );

//     if (props.setLinksCount) {
//       props.setLinksCount(props.linksCount - 1);
//     }
//   };

//   return (
//     <div>
//       <div>
//         {links && links.length === 0
//           ? null
//           : links.map((link, index) => {
//               if (
//                 !isOwner &&
//                 link.showpublic === 0
//               ) {
//                 //props.onLinksCountChange2(props.linksCount-1)
//                 return null;
//               }

//               return (
//                 <div
//                   id={link.id}
//                   key={link.id}
//                   className="border-bottom-1t padding-left-1t- padding-top-1t tw-pt-[0.5rem]"
//                 >
//                   <LinkListItem
//                     sessionRemoveLink={sessionRemoveLink}
//                     scrollContainerRef={props.scrollContainerRef}
//                     link={link}
//                     rt={rt}
//                     key={link.id}
//                     {...link}

//                     //linkStatuses = {props.linkStatuses}
//                     //linkStatus={props.linkStatus}

//                     index={index}
//                     signup={props.signup.signup}
//                     idexists={props.idexists}
//                     theSortBy={props.theSortBy}

//                     // videoId={props.videoId}
//                     // playInPlaceVideo={props.playInPlaceVideo}

//                     clearVisibilityCache={clearVisibilityCacheOnly}
//                     removeLinkFromDisplayedList={
//                       removeLinkFromDisplayedList
//                     }
//                     stopScrolling3={props.stopScrolling3}
//                     selectedLinkIds={props.selectedLinkIds}
//                     handleSelectLink={props.handleSelectLink}
//                   />
//                 </div>
//               );
//             })}
//       </div>

//       {loading && <p>Loading...</p>}

//       {/* {!loading && links.length === 0 && <p>No results found.</p>} */}

//       {!loading && !hasMore && links.length === 0 && (
//         <p>No results found.</p>
//       )}

//       <div
//         ref={loaderRef}
//         style={{ height: "20px" }}
//       />

//       {!hasMore && links.length > 0 && (
//         <p>No more results.</p>
//       )}
//     </div>
//   );
// };

// const mapStateToProps = (state) => {
//   return {
//     signup: state.signup,
//   };
// };

// export default connect(mapStateToProps)(
//   InfiniteScrollNewDateandTime
// );
