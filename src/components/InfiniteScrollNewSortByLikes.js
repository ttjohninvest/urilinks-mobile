
import React, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import firebase from "firebase/app";
import "firebase/database";

import LinkListItem from "./LinkListItem";

const PAGE_SIZE = 20;

const params = new URLSearchParams(window.location.search);
const rt = params.get("x");

const InfiniteScrollNewSortByLikes = (props) => {
  console.log("abc InfiniteScrollNewSortByLikes");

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

        console.log("Likes owner lookup error:", error);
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
    // Include links with zero likes.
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

  const sortByLikes = (items) => {
    return [...items].sort((a, b) => {
      const likesA = Number(a.likes) || 0;
      const likesB = Number(b.likes) || 0;

      return likesB - likesA;
    });
  };

  const clearLikesCache = () => {
    const prefix = "urilinks|likes-";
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
       * Retrieve links until 20 matching,
       * visible links have been collected,
       * or Firebase has no more records.
       */

      while (
        matches.length < PAGE_SIZE &&
        moreAvailable
      ) {
        /*
         * CHANGED:
         * Removed startAt(1).
         *
         * Firebase now retrieves links
         * with zero likes as well.
         */

        let query = firebase
          .database()
          .ref(props.databasePath)
          .orderByChild("likes");

        /*
         * Continue toward records with
         * fewer likes.
         *
         * endAt includes the cursor.
         */

        if (cursor) {
          query = query.endAt(
            cursor.value,
            cursor.key
          );
        }

        /*
         * Request 20 records plus one extra
         * to determine whether more exist.
         *
         * Include another record when
         * continuing from a cursor.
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
         * Reverse for highest likes first.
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

        /*
         * Process at most 20 Firebase
         * records in this batch.
         *
         * The additional record is used
         * to check for another batch.
         */

        const batch = fetched.slice(0, PAGE_SIZE);

        const hasExtraRecord =
          fetched.length > PAGE_SIZE;

        let processed = 0;

        for (let i = 0; i < batch.length; i++) {
          const item = batch[i];

          processed++;

          /*
           * IMPORTANT:
           * Preserve zero in the cursor.
           *
           * Missing likes are represented
           * by null in Firebase sorting.
           */

          cursor = {
            key: item.id,
            value: item.likes === undefined
              ? null
              : item.likes
          };

          if (linkMatches(item, search)) {
            matches.push(item);
          }

          if (matches.length === PAGE_SIZE) {
            break;
          }
        }

        /*
         * Continue if unprocessed records
         * remain or another batch exists.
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

      /*
       * CHANGED:
       * Descending likes, including zero.
       */

      const sortedLinks = sortByLikes(updatedLinks);

      linksRef.current = sortedLinks;
      setLinks(sortedLinks);

      hasMoreRef.current = moreAvailable;
      setHasMore(moreAvailable);

      pageRef.current = pageNumber + 1;

      console.log(
        "LIKES PAGE = " +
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
          "Firebase likes paging error:",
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
        // Count links with zero likes too.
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
        "Firebase likes count error:",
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

    clearLikesCache();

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
    clearLikesCache();
  };

  const sessionRemoveLink = (id) => {
    console.log(
      "InfiniteScrollNewSortByLikes, sessionRemoveLink"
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
    clearLikesCache();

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

    clearLikesCache();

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
  InfiniteScrollNewSortByLikes
);









// works likes = 0 not showing
// import React, { useEffect, useRef, useState } from "react";
// import { connect } from "react-redux";
// import firebase from "firebase/app";
// import "firebase/database";
// import LinkListItem from "./LinkListItem";

// const PAGE_SIZE = 20;

// const params = new URLSearchParams(window.location.search);
// const rt = params.get("x");

// const InfiniteScrollNewDateandTime = (props) => {
//   const [links, setLinks] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);
//   const [isOwner, setIsOwner] = useState(false);
//   const [ownerReady, setOwnerReady] = useState(false);
//   const [loadError, setLoadError] = useState(false);

//   const cursorRef = useRef(null);
//   const pageRef = useRef(0);
//   const loadingRef = useRef(false);
//   const loaderRef = useRef(null);
//   const linksRef = useRef([]);
//   const versionRef = useRef(0);
//   const hasMoreRef = useRef(true);

//   const databasePath2 = props.databasePath
//     ? `${props.databasePath.replace(/\/links$/, "")}/gud/gud/uid`
//     : null;

//   const authUid = props.auth && props.auth.uid;

//   useEffect(() => {
//     let active = true;

//     setOwnerReady(false);
//     setIsOwner(false);

//     if (!databasePath2) {
//       return;
//     }

//     firebase.database().ref(databasePath2).once("value")
//       .then((snapshot) => {
//         if (!active) return;

//         const ownerUid = snapshot.val();

//         const isO =
//           !!ownerUid &&
//           !!authUid &&
//           ownerUid === authUid;

//         setIsOwner(isO);
//         setOwnerReady(true);
//       })
//       .catch((error) => {
//         if (!active) return;

//         console.log("Date owner lookup error:", error);
//         setOwnerReady(true);
//       });

//     return () => {
//       active = false;
//     };
//   }, [databasePath2, authUid]);

//   const normalizeSearch = (value) => {
//     return (value || "")
//       .trim()
//       .replace(/\s+/g, " ")
//       .toLowerCase();
//   };

//   const linkMatchesSearch = (item, search) => {
//     const description = normalizeSearch(
//       item && item.description
//     );

//     return !!description && description.includes(search);
//   };

//   const linkIsVisible = (item) => {
//     return isOwner || item.showpublic !== 0;
//   };

//   const linkMatches = (item, search) => {
//     return (
//       linkMatchesSearch(item, search) &&
//       linkIsVisible(item)
//     );
//   };

//   const removeDuplicateLinks = (array) => {
//     const ids = new Set();

//     return array.filter((link) => {
//       if (!link || !link.id) return false;
//       if (ids.has(link.id)) return false;

//       ids.add(link.id);
//       return true;
//     });
//   };

//   const clearDateCache = () => {
//     const prefix = "urilinks|date-time-";
//     const keys = [];

//     for (let i = 0; i < sessionStorage.length; i++) {
//       const key = sessionStorage.key(i);

//       if (key && key.startsWith(prefix)) {
//         keys.push(key);
//       }
//     }

//     keys.forEach((key) => {
//       sessionStorage.removeItem(key);
//     });
//   };

//   const loadLinks = async (reset = false) => {
//     if (!props.databasePath) return;
//     if (!ownerReady) return;
//     if (loadingRef.current) return;
//     if (!reset && !hasMoreRef.current) return;

//     loadingRef.current = true;
//     setLoading(true);
//     setLoadError(false);

//     const version = versionRef.current;
//     const search = normalizeSearch(props.searchText);
//     const pageNumber = reset ? 0 : pageRef.current;

//     try {
//       const matches = [];

//       let cursor = reset ? null : cursorRef.current;
//       let moreAvailable = true;

//       /*
//        * Continue retrieving Firebase records
//        * until 20 matching, visible links have
//        * been collected.
//        */

//       while (
//         matches.length < PAGE_SIZE &&
//         moreAvailable
//       ) {
//         let query = firebase
//           .database()
//           .ref(props.databasePath)
//           .orderByChild("createdAt");

//         /*
//          * Fetch records older than the cursor.
//          * endAt includes the cursor record.
//          */

//         if (cursor) {
//           query = query.endAt(
//             cursor.value,
//             cursor.key
//           );
//         }

//         /*
//          * Retrieve 20 records plus one extra
//          * to determine whether older records exist.
//          *
//          * When there is a cursor, retrieve
//          * another record because Firebase
//          * includes the cursor itself.
//          */

//         const requestCount =
//           PAGE_SIZE + (cursor ? 2 : 1);

//         query = query.limitToLast(requestCount);

//         const snapshot = await query.once("value");

//         if (version !== versionRef.current) {
//           return;
//         }

//         let fetched = [];

//         snapshot.forEach((child) => {
//           fetched.push({
//             id: child.key,
//             ...child.val()
//           });
//         });

//         /*
//          * Firebase returns ascending order.
//          * Reverse for newest first.
//          */

//         fetched.reverse();

//         if (cursor) {
//           fetched = fetched.filter(
//             (item) => item.id !== cursor.key
//           );
//         }

//         if (fetched.length === 0) {
//           moreAvailable = false;
//           break;
//         }

//         /*
//          * Process a maximum of 20 Firebase
//          * records during this request.
//          *
//          * The extra record is a look-ahead.
//          */

//         const batch = fetched.slice(0, PAGE_SIZE);

//         const hasExtraRecord =
//           fetched.length > PAGE_SIZE;

//         let processed = 0;

//         for (let i = 0; i < batch.length; i++) {
//           const item = batch[i];

//           processed++;

//           /*
//            * Save the cursor for the last
//            * record actually examined.
//            */

//           cursor = {
//             key: item.id,
//             value: item.createdAt === undefined
//               ? null
//               : item.createdAt
//           };

//           if (linkMatches(item, search)) {
//             matches.push(item);
//           }

//           if (matches.length === PAGE_SIZE) {
//             break;
//           }
//         }

//         /*
//          * If 20 matching links were found,
//          * stop this page.
//          *
//          * Otherwise retrieve another batch
//          * if older records remain.
//          */

//         moreAvailable =
//           processed < batch.length ||
//           hasExtraRecord;

//         if (processed === 0) {
//           moreAvailable = false;
//         }
//       }

//       if (version !== versionRef.current) {
//         return;
//       }

//       cursorRef.current = cursor;

//       const updatedLinks = removeDuplicateLinks(
//         reset
//           ? matches
//           : [...linksRef.current, ...matches]
//       );

//       /*
//        * Firebase queries were retrieved in
//        * descending date order.
//        * Appending preserves that order.
//        */

//       linksRef.current = updatedLinks;
//       setLinks(updatedLinks);

//       hasMoreRef.current = moreAvailable;
//       setHasMore(moreAvailable);

//       pageRef.current = pageNumber + 1;

//       console.log(
//         "DATE PAGE = " +
//         JSON.stringify({
//           page: pageNumber + 1,
//           matches: matches.length,
//           totalDisplayed: updatedLinks.length,
//           hasMore: moreAvailable,
//           cursor: cursorRef.current
//         })
//       );
//     } catch (error) {
//       if (version === versionRef.current) {
//         console.log(
//           "Firebase date paging error:",
//           error
//         );

//         setLoadError(true);
//       }
//     } finally {
//       if (version === versionRef.current) {
//         loadingRef.current = false;
//         setLoading(false);
//       }
//     }
//   };

//   const getTotalCount = async () => {
//     if (!props.databasePath || !ownerReady) return;

//     const version = versionRef.current;
//     const search = normalizeSearch(props.searchText);

//     try {
//       const snapshot = await firebase
//         .database()
//         .ref(props.databasePath)
//         .once("value");

//       if (version !== versionRef.current) {
//         return;
//       }

//       let count = 0;

//       snapshot.forEach((child) => {
//         const item = child.val();

//         if (linkMatches(item, search)) {
//           count++;
//         }
//       });

//       if (props.onLinksCountChange) {
//         props.onLinksCountChange(count);
//       }

//       if (props.onLinksCountChange2) {
//         props.onLinksCountChange2(count);
//       }
//     } catch (error) {
//       console.log(
//         "Firebase date count error:",
//         error
//       );
//     }
//   };

//   /*
//    * Reset pagination when the search,
//    * user, or link list changes.
//    */

//   useEffect(() => {
//     versionRef.current += 1;

//     cursorRef.current = null;
//     pageRef.current = 0;
//     linksRef.current = [];

//     loadingRef.current = false;
//     hasMoreRef.current = true;

//     setLinks([]);
//     setLoading(false);
//     setHasMore(true);
//     setLoadError(false);

//     clearDateCache();

//     if (props.databasePath && ownerReady) {
//       getTotalCount();
//       loadLinks(true);
//     }

//     return () => {
//       versionRef.current += 1;
//     };
//   }, [
//     props.searchText,
//     props.uid,
//     props.theSortBy,
//     props.databasePath,
//     props.linksRefresh,
//     props.descriptionRefresh,
//     props.searchRefresh,
//     ownerReady,
//     isOwner
//   ]);

//   /*
//    * Infinite scrolling.
//    *
//    * Load the next 20 matching links
//    * when the loader enters the viewport.
//    */

//   useEffect(() => {
//     if (!ownerReady || loadError) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         const firstEntry = entries[0];

//         if (
//           firstEntry.isIntersecting &&
//           !loadingRef.current &&
//           hasMoreRef.current
//         ) {
//           loadLinks(false);
//         }
//       },
//       {
//         root: null,
//         rootMargin: "200px",
//         threshold: 0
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
//   }, [
//     loading,
//     hasMore,
//     loadError,
//     ownerReady,
//     props.searchText,
//     props.databasePath
//   ]);

//   const removeDeletedLinkFromSessionStorage = (
//     search,
//     id
//   ) => {
//     clearDateCache();
//   };

//   const sessionRemoveLink = (id) => {
//     console.log(
//       "InfiniteScrollNewDateandTime, sessionRemoveLink"
//     );

//     const search = normalizeSearch(props.searchText);

//     removeDeletedLinkFromSessionStorage(
//       search,
//       id
//     );

//     linksRef.current = linksRef.current.filter(
//       (link) => link.id !== id
//     );

//     setLinks(linksRef.current);

//     if (props.setLinksCount) {
//       props.setLinksCount(props.linksCount - 1);
//     }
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
//     clearDateCache();

//     versionRef.current += 1;

//     cursorRef.current = null;
//     pageRef.current = 0;
//     linksRef.current = [];

//     loadingRef.current = false;
//     hasMoreRef.current = true;

//     setLinks([]);
//     setLoading(false);
//     setHasMore(true);
//     setLoadError(false);

//     if (props.databasePath && ownerReady) {
//       getTotalCount();
//       await loadLinks(true);
//     }
//   };

//   const removeLinkFromDisplayedList = (id) => {
//     linksRef.current = linksRef.current.filter(
//       (link) => link.id !== id
//     );

//     setLinks(linksRef.current);

//     clearDateCache();

//     if (props.setLinksCount) {
//       props.setLinksCount(props.linksCount - 1);
//     }
//   };

//   return (
//     <div>
//       <div>
//         {links.map((link, index) => {
//           if (!ownerReady) return null;

//           if (
//             !isOwner &&
//             link.showpublic === 0
//           ) {
//             return null;
//           }

//           return (
//             <div
//               id={link.id}
//               key={link.id}
//               className="border-bottom-1t padding-left-1t- padding-top-1t tw-pt-[0.5rem]"
//             >
//               <LinkListItem
//                 sessionRemoveLink={sessionRemoveLink}
//                 scrollContainerRef={
//                   props.scrollContainerRef
//                 }
//                 link={link}
//                 rt={rt}
//                 {...link}
//                 index={index}
//                 signup={props.signup.signup}
//                 idexists={props.idexists}
//                 theSortBy={props.theSortBy}
//                 clearVisibilityCache={
//                   clearVisibilityCacheOnly
//                 }
//                 removeLinkFromDisplayedList={
//                   removeLinkFromDisplayedList
//                 }
//                 stopScrolling3={
//                   props.stopScrolling3
//                 }
//                 selectedLinkIds={
//                   props.selectedLinkIds
//                 }
//                 handleSelectLink={
//                   props.handleSelectLink
//                 }
//               />
//             </div>
//           );
//         })}
//       </div>

//       {loading && <p>Loading...</p>}

//       {!loading &&
//         !hasMore &&
//         links.length === 0 &&
//         !loadError && (
//           <p>No results found.</p>
//         )}

//       {loadError && (
//         <p>
//           Unable to load links. Please try again.
//         </p>
//       )}

//       <div
//         ref={loaderRef}
//         style={{ height: "20px" }}
//       />

//       {!loading &&
//         !hasMore &&
//         links.length > 0 &&
//         !loadError && (
//           <p>No more results.</p>
//         )}
//     </div>
//   );
// };

// const mapStateToProps = (state) => {
//   return {
//     signup: state.signup
//   };
// };

// export default connect(mapStateToProps)(
//   InfiniteScrollNewDateandTime
// );

