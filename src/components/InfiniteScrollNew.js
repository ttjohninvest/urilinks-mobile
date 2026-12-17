import React, { useEffect, useRef, useState } from "react";

import { connect } from "react-redux";

import firebase from "firebase/app";

import "firebase/database";

import LinkListItem from "./LinkListItem";

const PAGE_SIZE = 20;

// const params = new URLSearchParams(window.location.search);

// const rt = params.get("x");

const InfiniteScrollNew = (props) => {
  const databasePath2 = props.databasePath
    ? `${props.databasePath.replace(/\/links$/, "")}/gud/gud/uid`
    : null;

  const params = new URLSearchParams(window.location.search);

  const rt = params.get("x");

  console.log("abc InfiniteScrollNew");

  console.log("abc InfiniteScrollNew, props.auth.uid=" + props.auth.uid);

  console.log("abc InfiniteScrollNew, props.uid=" + props.uid);

  console.log(
    "abc InfiniteScrollNew, props.databasePath=" + props.databasePath,
  );

  console.log("abc InfiniteScrollNew, props.uid=" + props.uid);

  const [links, setLinks] = useState([]);

  console.log("ALL LINKS RENDER COUNT =", links.length);

  const [loading, setLoading] = useState(false);

  const [hasMore, setHasMore] = useState(true);

  const cursorRef = useRef(null);

  const pageRef = useRef(0);

  const loadingRef = useRef(false);

  const loaderRef = useRef(null);

  const linksRef = useRef([]);
  const requestVersionRef = useRef(0);
  // A small live query detects when the actual links node is removed.
  // This protects the list even if a parent refresh does not reach this component.
  const [databaseIsEmpty, setDatabaseIsEmpty] = useState(false);
  const databaseIsEmptyRef = useRef(false);

  const [ownerUid, setOwnerUid] = useState(null);

  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    if (!props.databasePath) return;

    let active = true;
    const firstLinkQuery = firebase
      .database()
      .ref(props.databasePath)
      .orderByKey()
      .limitToFirst(1);

    const handleLinksChanged = (snapshot) => {
      if (!active) return;

      const empty = !snapshot.exists();
      databaseIsEmptyRef.current = empty;
      setDatabaseIsEmpty(empty);

      if (empty) {
        // Invalidate every pending page/count request before clearing state.
        requestVersionRef.current += 1;
        loadingRef.current = false;
        cursorRef.current = null;
        pageRef.current = 0;
        linksRef.current = [];
        setLinks([]);
        setLoading(false);
        setHasMore(false);

        // Old cached pages must never restore records deleted in Firebase.
        const cachePrefix =
          [
            "urilinks",
            "description-v2",
            props.uid || "",
            props.databasePath || "",
          ].join("|") + "|";
        Object.keys(sessionStorage).forEach((key) => {
          if (key.startsWith(cachePrefix)) {
            sessionStorage.removeItem(key);
          }
        });

        if (props.onLinksCountChange) props.onLinksCountChange(0);
        if (props.onLinksCountChange2) props.onLinksCountChange2(0);
        console.log("ALL LINKS DATABASE EMPTY - display cleared");
      }
    };

    const handleWatchError = (error) => {
      console.log("All links empty check error:", error);
    };

    // Batch deletion removes individual children while the links node
    // still exists. The empty-list watcher alone cannot detect that.
    const linksNodeRef = firebase.database().ref(props.databasePath);
    const handleLinkRemoved = (snapshot) => {
      if (!active) return;

      const deletedId = snapshot.key;

      // Prevent a page request started before deletion from restoring
      // an older copy of this link.
      requestVersionRef.current += 1;
      loadingRef.current = false;
      setLoading(false);

      // Invalidate cached pages and count: deleting a link changes
      // the boundaries between pages.
      const cachePrefix =
        [
          "urilinks",
          "description-v2",
          props.uid || "",
          props.databasePath || "",
        ].join("|") + "|";
      Object.keys(sessionStorage).forEach((key) => {
        if (key.startsWith(cachePrefix)) {
          sessionStorage.removeItem(key);
        }
      });

      // Remove only the deleted link. Keep the other displayed links
      // and their order until the usual linksRefresh reload completes.
      const remaining = linksRef.current.filter(
        (link) => link.id !== deletedId,
      );
      linksRef.current = remaining;
      setLinks(remaining);

      console.log("ALL LINKS CHILD REMOVED =", deletedId);
    };

    firstLinkQuery.on("value", handleLinksChanged, handleWatchError);
    linksNodeRef.on("child_removed", handleLinkRemoved, handleWatchError);

    return () => {
      active = false;
      firstLinkQuery.off("value", handleLinksChanged);
      linksNodeRef.off("child_removed", handleLinkRemoved);
    };
  }, [props.databasePath, props.uid]);

  useEffect(() => {
    if (!props.databasePath) return;

    firebase
      .database()
      .ref(databasePath2)
      .once("value")

      .then((snapshot) => {
        setOwnerUid(snapshot.val());

        const isO =
          !!snapshot.val() &&
          !!props.auth &&
          !!props.auth.uid &&
          snapshot.val() === props.auth.uid;

        setIsOwner(isO);
      });
  }, [props.databasePath, databasePath2]);

  // const isOwner =

  //   !!ownerUid ||

  //   (!!props.auth &&

  //   !!props.auth.uid &&

  //   ownerUid === props.auth.uid);

  const normalizeSearch = (value) => {
    return (value || "").trim().replace(/\s+/g, " ").toLowerCase();
  };

  const linkMatchesSearch = (item, search) => {
    const description = normalizeSearch(item && item.description);

    return description.includes(search);
  };

  const removeDuplicateLinks = (array) => {
    const ids = new Set();

    return array.filter((link) => {
      if (!link || !link.id) {
        return false;
      }

      if (ids.has(link.id)) {
        return false;
      }

      ids.add(link.id);

      return true;
    });
  };

  const getCacheBaseKey = (search) => {
    return [
      "urilinks",

      "description-v2",

      props.uid || "",

      props.databasePath || "",

      props.theSortBy || "",

      search,

      props.descriptionRefresh || 0,

      props.searchRefresh || 0,
      props.linksRefresh || 0,
    ].join("|");
  };

  const getPageCacheKey = (search, pageNumber) => {
    return getCacheBaseKey(search) + "|page|" + pageNumber;
  };

  const getCountCacheKey = (search) => {
    return getCacheBaseKey(search) + "|count";
  };

  const loadLinks = async (reset = false) => {
    if (!props.databasePath || databaseIsEmptyRef.current) return;
    const requestVersion = requestVersionRef.current;

    console.log(
      "LOAD LINKS CALLED",

      JSON.stringify({
        uid: props.uid,

        databasePath: props.databasePath,

        reset: reset,

        loading: loadingRef.current,
      }),
    );

    if (loadingRef.current) {
      return;
    }

    if (!reset && !hasMore) {
      return;
    }

    loadingRef.current = true;

    setLoading(true);

    try {
      const search = normalizeSearch(props.searchText);

      const pageNumber = reset ? 0 : pageRef.current;

      const cacheKey = getPageCacheKey(search, pageNumber);

      const cachedString = window.sessionStorage.getItem(cacheKey);

      // if (cachedString) {

      //   try {

      //     const cachedPage = JSON.parse(cachedString);

      //     console.log(

      //       "InfiniteScrollNewDescription: using cached page " + pageNumber,

      //     );

      //     cursorRef.current = cachedPage.cursor || null;

      //     const cachedMatches = Array.isArray(cachedPage.matches)

      //       ? cachedPage.matches

      //       : [];

      //     let updatedLinks;

      //     if (reset) {

      //       updatedLinks = removeDuplicateLinks(cachedMatches);

      //     } else {

      //       updatedLinks = removeDuplicateLinks([

      //         ...linksRef.current,

      //         ...cachedMatches,

      //       ]);

      //     }

      //     linksRef.current = updatedLinks;

      //     setLinks(updatedLinks);

      //     setHasMore(cachedPage.hasMore);

      //     pageRef.current = pageNumber + 1;

      //     return;

      //   } catch (error) {

      //     console.log("Description cache read error:", error);

      //     window.sessionStorage.removeItem(cacheKey);

      //   }

      // }

      if (cachedString) {
        try {
          const cachedPage = JSON.parse(cachedString);

          const cachedMatches = Array.isArray(cachedPage.matches)
            ? cachedPage.matches
            : [];

          // If showing all links and the cache is empty,

          // remove the bad cache and continue to Firebase.

          if (search === "" && cachedMatches.length === 0) {
            console.log("CACHE EMPTY - GETTING LINKS FROM FIREBASE");

            window.sessionStorage.removeItem(cacheKey);
          } else {
            console.log("InfiniteScrollNew: using cached page " + pageNumber);

            cursorRef.current = cachedPage.cursor || null;

            let updatedLinks;

            if (reset) {
              updatedLinks = removeDuplicateLinks(cachedMatches);
            } else {
              updatedLinks = removeDuplicateLinks([
                ...linksRef.current,

                ...cachedMatches,
              ]);
            }

            // Ignore cached results from requests started before deletion.
            if (
              requestVersion !== requestVersionRef.current ||
              databaseIsEmptyRef.current
            )
              return;

            linksRef.current = updatedLinks;

            setLinks(updatedLinks);

            setHasMore(cachedPage.hasMore);

            pageRef.current = pageNumber + 1;

            return;
          }
        } catch (error) {
          console.log("Cache read error:", error);

          window.sessionStorage.removeItem(cacheKey);
        }
      }

      console.log(
        "InfiniteScrollNewDescription: getting Firebase page=" + pageNumber,
      );

      let query = firebase

        .database()

        .ref(props.databasePath)

        .orderByChild("description");

      if (!reset && cursorRef.current) {
        query = query.startAt(cursorRef.current.value, cursorRef.current.key);
      }

      query = query.limitToFirst(
        PAGE_SIZE + (!reset && cursorRef.current ? 2 : 1),
      );

      const snapshot = await query.once("value");
      // An earlier request must not restore deleted or outdated links.
      if (
        requestVersion !== requestVersionRef.current ||
        databaseIsEmptyRef.current
      )
        return;

      console.log("ALL LINKS SNAPSHOT EXISTS =", snapshot.exists());

      console.log("ALL LINKS SNAPSHOT COUNT =", snapshot.numChildren());

      if (!snapshot.exists()) {
        cursorRef.current = null;
        pageRef.current = 0;
        linksRef.current = [];

        setLinks([]);

        setHasMore(false);

        setLoading(false);

        if (props.onLinksCountChange2) props.onLinksCountChange2(0);

        return;
      }

      let allFetched = [];

      snapshot.forEach((child) => {
        allFetched.push({
          id: child.key,

          ...child.val(),
        });
      });

      if (!reset && cursorRef.current) {
        allFetched = allFetched.filter(
          (item) => item.id !== cursorRef.current.key,
        );
      }

      const moreAvailable = allFetched.length > PAGE_SIZE;

      const fetchedPage = allFetched.slice(0, PAGE_SIZE);

      const matches = fetchedPage.filter((item) =>
        linkMatchesSearch(item, search),
      );

      if (fetchedPage.length > 0) {
        const lastItem = fetchedPage[fetchedPage.length - 1];

        cursorRef.current = {
          key: lastItem.id,

          value: lastItem.description || "",
        };
      } else {
        cursorRef.current = null;
      }

      const pageToCache = {
        matches: matches,

        cursor: cursorRef.current,

        hasMore: moreAvailable,
      };

      if (
        requestVersion !== requestVersionRef.current ||
        databaseIsEmptyRef.current
      )
        return;
      window.sessionStorage.setItem(cacheKey, JSON.stringify(pageToCache));

      let updatedLinks;

      if (reset) {
        updatedLinks = removeDuplicateLinks(matches);
      } else {
        updatedLinks = removeDuplicateLinks([...linksRef.current, ...matches]);
      }

      //

      linksRef.current = updatedLinks;

      console.log("ALL LINKS UPDATED COUNT =", updatedLinks.length);

      console.log("ALL LINKS UPDATED DATA =", JSON.stringify(updatedLinks));

      setLinks(updatedLinks);

      console.log("ALL LINKS setLinks CALLED");

      setHasMore(moreAvailable);

      pageRef.current = pageNumber + 1;
    } catch (error) {
      console.log("Firebase description search error:", error);
    } finally {
      if (requestVersion === requestVersionRef.current) {
        loadingRef.current = false;
        setLoading(false);
      }
    }
  };

  const getTotalCount = async () => {
    if (!props.databasePath) return;
    const requestVersion = requestVersionRef.current;

    const search = normalizeSearch(props.searchText);

    const countCacheKey = getCountCacheKey(search);

    const cachedCount = window.sessionStorage.getItem(countCacheKey);

    // if (cachedCount !== null) {

    //   console.log(

    //     "InfiniteScrollNewDescription: using cached count=" + cachedCount,

    //   );

    //   if (props.onLinksCountChange) {

    //     props.onLinksCountChange(parseInt(cachedCount, 10));

    //   }

    //   return;

    // }

    if (cachedCount !== null) {
      const count = parseInt(cachedCount, 10);

      console.log("InfiniteScrollNewDescription: using cached count=" + count);

      if (props.onLinksCountChange) {
        props.onLinksCountChange(count);
      }

      if (props.onLinksCountChange2) {
        props.onLinksCountChange2(count);
      }

      return;
    }

    const snapshot = await firebase

      .database()

      .ref(props.databasePath)

      .once("value");

    if (requestVersion !== requestVersionRef.current) return;

    let count = 0;

    snapshot.forEach((child) => {
      const item = child.val();

      if (linkMatchesSearch(item, search)) {
        count++;
      }
    });

    window.sessionStorage.setItem(countCacheKey, count.toString());

    if (props.onLinksCountChange) {
      props.onLinksCountChange(count);
    }

    if (count === 0) {
      cursorRef.current = null;
      pageRef.current = 0;
      linksRef.current = [];

      setLinks([]);

      setHasMore(false);

      setLoading(false);

      if (props.onLinksCountChange2) props.onLinksCountChange2(0);
    } else if (props.onLinksCountChange2) props.onLinksCountChange2(count);
  };

  //   const getTotalCount = async () => {

  //   const search = normalizeSearch(props.searchText);

  //   const countCacheKey = getCountCacheKey(search);

  //   const cachedCount = window.sessionStorage.getItem(countCacheKey);

  //   if (cachedCount !== null) {

  //     console.log(

  //       "InfiniteScrollNewDescription: using cached count=" + cachedCount

  //     );

  //     let count = parseInt(cachedCount, 10);

  //     if (props.onLinksCountChange) {

  //       props.onLinksCountChange(count);

  //     }

  //   //   if (count === 0) {

  //   //     setLinks([]);

  //   //     setHasMore(false);

  //   //     setLoading(false);

  //   //     props.onLinksCountChange2(0)

  //   //   } else

  //   //   props.onLinksCountChange2(count)

  //   //   return count;

  //   // }

  //   const snapshot = await firebase

  //     .database()

  //     .ref(props.databasePath)

  //     .once("value");

  //   count = 0;

  //   snapshot.forEach((child) => {

  //     const item = child.val();

  //     if (linkMatchesSearch(item, search)) {

  //       count++;

  //     }

  //   });

  //   window.sessionStorage.setItem(countCacheKey, count.toString());

  //   if (props.onLinksCountChange) {

  //     props.onLinksCountChange(count);

  //   }

  //   if (count === 0) {

  //     setLinks([]);

  //     setHasMore(false);

  //     setLoading(false);

  //     props.onLinksCountChange2(0)

  //   } else props.onLinksCountChange2(count)

  //   return count;

  // };

  useEffect(() => {
    // Invalidate older Firebase reads before resetting state.
    requestVersionRef.current += 1;
    loadingRef.current = false;

    cursorRef.current = null;

    pageRef.current = 0;

    linksRef.current = [];

    setLinks([]);

    setHasMore(true);

    if (props.databasePath && !databaseIsEmptyRef.current) {
      getTotalCount();
      loadLinks(true);
    } else if (databaseIsEmptyRef.current) {
      setHasMore(false);
    }
    return () => {
      requestVersionRef.current += 1;
    };
  }, [
    props.searchText,

    props.uid,

    props.theSortBy,

    props.linksRefresh,

    props.descriptionRefresh,

    props.searchRefresh,

    props.databasePath,
    databaseIsEmpty,
  ]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];

        if (firstEntry.isIntersecting && !loadingRef.current && hasMore) {
          loadLinks(false);
        }
      },

      {
        root: null,

        rootMargin: "200px",

        threshold: 0,
      },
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
  }, [loading, hasMore, props.searchText]);

  const removeDeletedLinkFromSessionStorage = (search, id) => {
    const baseKey = getCacheBaseKey(search);

    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);

      if (key && key.startsWith(baseKey + "|page|")) {
        const cachedString = sessionStorage.getItem(key);

        if (!cachedString) {
          continue;
        }

        try {
          const cachedPage = JSON.parse(cachedString);

          if (Array.isArray(cachedPage.matches)) {
            cachedPage.matches = cachedPage.matches.filter(
              (link) => link.id !== id,
            );

            sessionStorage.setItem(key, JSON.stringify(cachedPage));
          }
        } catch (error) {
          console.log("Error updating sessionStorage:", error);
        }
      }
    }

    const countKey = getCountCacheKey(search);

    sessionStorage.removeItem(countKey);
  };

  const sessionRemoveLink = (id) => {
    console.log("InfiniteScrollNewDescription, sessionRemoveLink");

    const search = normalizeSearch(props.searchText);

    removeDeletedLinkFromSessionStorage(search, id);

    props.setLinksCount(props.linksCount - 1);
  };

  console.log("InfiniteScrollNew\.js, props.uid=" + props.uid);

  console.log("InfiniteScrollNew\.js, props.uid2=" + props.uid2);

  console.log(
    "InfiniteScrollNew\.js, just before return (, LENGTH OF LINKS=" +
      links.length,
  );

  console.log(
    "InfiniteScrollNew\.js, just before return (, LINKS=" +
      JSON.stringify(links),
  );


  console.log("LINK PRIVACY COUNTS =", JSON.stringify({
  total: links.length,
  public: links.filter(link => link.showpublic === 1).length,
  private: links.filter(link => link.showpublic === 0).length
}));

  console.log("CURRENT PAGE UID CHECK =", JSON.stringify({
  urlId: new URLSearchParams(window.location.search).get("id"),
  databasePath: props.databasePath,
  authUid: props.auth.uid
}));

  

  console.log("LINK DISPLAY CHECK =", JSON.stringify({
  source: params.get("source"),
  databasePath: props.databasePath,
  isOwner: isOwner,
  databaseIsEmpty: databaseIsEmptyRef.current,
  linksCount: links.length,
  publicLinks: links.filter(
    link => link.showpublic !== 0
  ).length
}));

  return (
    <div>
      <div>
        {links && links.length === 0
          ? null
          : links.map((link, index) => {
              console.log("RENDERING LINK =", link.description);

              console.log(
                "LINK VISIBILITY CHECK =",
                JSON.stringify({
                  rt: rt,

                  showpublic: link.showpublic,

                  hidden: rt === "readonly" && link.showpublic === 0,

                  isOwner: isOwner,
                }),
              );

              console.log("SHOWPUBLIC CHECK =", JSON.stringify({
  description: link.description,
  showpublic: link.showpublic,
  type: typeof link.showpublic,
  isOwner: isOwner
}));

              if (!isOwner && link.showpublic === 0) {
                //props.onLinksCountChange2(props.linksCount-1)

                return null;
              }

              return (
                <div
                  id={link.id}
                  key={link.id}
                  //className="border-bottom-1t padding-left-1t- padding-top-1t tw-pt-[0.5rem] margin-right-1"
                          style={{
                               
    //width: "calc(100% - 1rem)",
    borderRadius: "1rem",
    backgroundColor: "white",
    padding: "1rem 0",
    marginLeft: 0,
    marginRight: 0,
    marginBottom: "1rem",
    boxSizing: "border-box",
  }}
                >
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
                    stopScrolling3={props.stopScrolling3}
                    selectedLinkIds={props.selectedLinkIds}
                    handleSelectLink={props.handleSelectLink}
                  />
                </div>
              );
            })}
      </div>

      {loading && <p>Loading...</p>}

      {!loading && !hasMore && links.length === 0 && <p>No results found.</p>}

      <div
        ref={loaderRef}
        style={{
          height: "20px",
        }}
      />

      {!hasMore && links.length > 0 && <p>No more results.</p>}
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    signup: state.signup,

    auth: state.auth,

    gud: state.gud,
  };
};

export default connect(mapStateToProps)(InfiniteScrollNew);

// import React, { useEffect, useRef, useState } from "react";

// import { connect } from "react-redux";

// import firebase from "firebase/app";

// import "firebase/database";

// import LinkListItem from "./LinkListItem";

// const PAGE_SIZE = 20;

// // const params = new URLSearchParams(window.location.search);

// // const rt = params.get("x");

// const InfiniteScrollNew = (props) => {
//   const databasePath2 = props.databasePath
//     ? `${props.databasePath.replace(/\/links$/, "")}/gud/gud/uid`
//     : null;

//   const params = new URLSearchParams(window.location.search);

//   const rt = params.get("x");

//   console.log("abc InfiniteScrollNew");

//   console.log("abc InfiniteScrollNew, props.auth.uid="+props.auth.uid);

//   console.log("abc InfiniteScrollNew, props.uid="+props.uid);

//   console.log(

//     "abc InfiniteScrollNew, props.databasePath=" + props.databasePath,

//   );

//   console.log("abc InfiniteScrollNew, props.uid=" + props.uid);

//   const [links, setLinks] = useState([]);

//   console.log("ALL LINKS RENDER COUNT =", links.length);

//   const [loading, setLoading] = useState(false);

//   const [hasMore, setHasMore] = useState(true);

//   const cursorRef = useRef(null);

//   const pageRef = useRef(0);

//   const loadingRef = useRef(false);

//   const loaderRef = useRef(null);

//   const linksRef = useRef([]);
//   const requestVersionRef = useRef(0);
//   // A small live query detects when the actual links node is removed.
//   // This protects the list even if a parent refresh does not reach this component.
//   const [databaseIsEmpty, setDatabaseIsEmpty] = useState(false);
//   const databaseIsEmptyRef = useRef(false);

//    const [ownerUid, setOwnerUid] = useState(null);

//    const [isOwner, setIsOwner] = useState(false);

//   useEffect(() => {
//     if (!props.databasePath) return;

//     let active = true;
//     const firstLinkQuery = firebase.database()
//       .ref(props.databasePath)
//       .orderByKey()
//       .limitToFirst(1);

//     const handleLinksChanged = (snapshot) => {
//       if (!active) return;

//       const empty = !snapshot.exists();
//       databaseIsEmptyRef.current = empty;
//       setDatabaseIsEmpty(empty);

//       if (empty) {
//         // Invalidate every pending page/count request before clearing state.
//         requestVersionRef.current += 1;
//         loadingRef.current = false;
//         cursorRef.current = null;
//         pageRef.current = 0;
//         linksRef.current = [];
//         setLinks([]);
//         setLoading(false);
//         setHasMore(false);

//         // Old cached pages must never restore records deleted in Firebase.
//         const cachePrefix = [
//           "urilinks", "description-v2", props.uid || "",
//           props.databasePath || ""
//         ].join("|") + "|";
//         Object.keys(sessionStorage).forEach((key) => {
//           if (key.startsWith(cachePrefix)) {
//             sessionStorage.removeItem(key);
//           }
//         });

//         if (props.onLinksCountChange) props.onLinksCountChange(0);
//         if (props.onLinksCountChange2) props.onLinksCountChange2(0);
//         console.log("ALL LINKS DATABASE EMPTY - display cleared");
//       }
//     };

//     const handleWatchError = (error) => {
//       console.log("All links empty check error:", error);
//     };

//     firstLinkQuery.on("value", handleLinksChanged, handleWatchError);

//     return () => {
//       active = false;
//       firstLinkQuery.off("value", handleLinksChanged);
//     };
//   }, [props.databasePath, props.uid]);

// useEffect(() => {

//   if (!props.databasePath) return;

//   firebase.database().ref(databasePath2).once("value")

//     .then((snapshot) => {

//       setOwnerUid(snapshot.val());

//         const isO =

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

//   const normalizeSearch = (value) => {

//     return (value || "").trim().replace(/\s+/g, " ").toLowerCase();

//   };

//   const linkMatchesSearch = (item, search) => {

//     const description = normalizeSearch(item && item.description);

//     return description.includes(search);

//   };

//   const removeDuplicateLinks = (array) => {

//     const ids = new Set();

//     return array.filter((link) => {

//       if (!link || !link.id) {

//         return false;

//       }

//       if (ids.has(link.id)) {

//         return false;

//       }

//       ids.add(link.id);

//       return true;

//     });

//   };

//   const getCacheBaseKey = (search) => {

//     return [

//       "urilinks",

//       "description-v2",

//       props.uid || "",

//       props.databasePath || "",

//       props.theSortBy || "",

//       search,

//       props.descriptionRefresh || 0,

//       props.searchRefresh || 0,
//       props.linksRefresh || 0,

//     ].join("|");

//   };

//   const getPageCacheKey = (search, pageNumber) => {

//     return getCacheBaseKey(search) + "|page|" + pageNumber;

//   };

//   const getCountCacheKey = (search) => {

//     return getCacheBaseKey(search) + "|count";

//   };

//   const loadLinks = async (reset = false) => {
//     if (!props.databasePath || databaseIsEmptyRef.current) return;
//     const requestVersion = requestVersionRef.current;

//     console.log(

//       "LOAD LINKS CALLED",

//       JSON.stringify({

//         uid: props.uid,

//         databasePath: props.databasePath,

//         reset: reset,

//         loading: loadingRef.current,

//       }),

//     );

//     if (loadingRef.current) {

//       return;

//     }

//     if (!reset && !hasMore) {

//       return;

//     }

//     loadingRef.current = true;

//     setLoading(true);

//     try {

//       const search = normalizeSearch(props.searchText);

//       const pageNumber = reset ? 0 : pageRef.current;

//       const cacheKey = getPageCacheKey(search, pageNumber);

//       const cachedString = window.sessionStorage.getItem(cacheKey);

//       // if (cachedString) {

//       //   try {

//       //     const cachedPage = JSON.parse(cachedString);

//       //     console.log(

//       //       "InfiniteScrollNewDescription: using cached page " + pageNumber,

//       //     );

//       //     cursorRef.current = cachedPage.cursor || null;

//       //     const cachedMatches = Array.isArray(cachedPage.matches)

//       //       ? cachedPage.matches

//       //       : [];

//       //     let updatedLinks;

//       //     if (reset) {

//       //       updatedLinks = removeDuplicateLinks(cachedMatches);

//       //     } else {

//       //       updatedLinks = removeDuplicateLinks([

//       //         ...linksRef.current,

//       //         ...cachedMatches,

//       //       ]);

//       //     }

//       //     linksRef.current = updatedLinks;

//       //     setLinks(updatedLinks);

//       //     setHasMore(cachedPage.hasMore);

//       //     pageRef.current = pageNumber + 1;

//       //     return;

//       //   } catch (error) {

//       //     console.log("Description cache read error:", error);

//       //     window.sessionStorage.removeItem(cacheKey);

//       //   }

//       // }

//       if (cachedString) {

//         try {

//           const cachedPage = JSON.parse(cachedString);

//           const cachedMatches = Array.isArray(cachedPage.matches)

//             ? cachedPage.matches

//             : [];

//           // If showing all links and the cache is empty,

//           // remove the bad cache and continue to Firebase.

//           if (search === "" && cachedMatches.length === 0) {

//             console.log("CACHE EMPTY - GETTING LINKS FROM FIREBASE");

//             window.sessionStorage.removeItem(cacheKey);

//           } else {

//             console.log("InfiniteScrollNew: using cached page " + pageNumber);

//             cursorRef.current = cachedPage.cursor || null;

//             let updatedLinks;

//             if (reset) {

//               updatedLinks = removeDuplicateLinks(cachedMatches);

//             } else {

//               updatedLinks = removeDuplicateLinks([

//                 ...linksRef.current,

//                 ...cachedMatches,

//               ]);

//             }

//             // Ignore cached results from requests started before deletion.
//             if (requestVersion !== requestVersionRef.current ||
//                 databaseIsEmptyRef.current) return;

//             linksRef.current = updatedLinks;

//             setLinks(updatedLinks);

//             setHasMore(cachedPage.hasMore);

//             pageRef.current = pageNumber + 1;

//             return;

//           }

//         } catch (error) {

//           console.log("Cache read error:", error);

//           window.sessionStorage.removeItem(cacheKey);

//         }

//       }

//       console.log(

//         "InfiniteScrollNewDescription: getting Firebase page=" + pageNumber,

//       );

//       let query = firebase

//         .database()

//         .ref(props.databasePath)

//         .orderByChild("description");

//       if (!reset && cursorRef.current) {

//         query = query.startAt(cursorRef.current.value, cursorRef.current.key);

//       }

//       query = query.limitToFirst(

//         PAGE_SIZE + (!reset && cursorRef.current ? 2 : 1),

//       );

//       const snapshot = await query.once("value");
//       // An earlier request must not restore deleted or outdated links.
//       if (requestVersion !== requestVersionRef.current ||
//           databaseIsEmptyRef.current) return;

//       console.log("ALL LINKS SNAPSHOT EXISTS =", snapshot.exists());

//       console.log("ALL LINKS SNAPSHOT COUNT =", snapshot.numChildren());

//       if (!snapshot.exists()) {
//         cursorRef.current = null;
//         pageRef.current = 0;
//         linksRef.current = [];

//         setLinks([]);

//         setHasMore(false);

//         setLoading(false);

//         if (props.onLinksCountChange2) props.onLinksCountChange2(0);

//         return;

//       }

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

//       const matches = fetchedPage.filter((item) =>

//         linkMatchesSearch(item, search),

//       );

//       if (fetchedPage.length > 0) {

//         const lastItem = fetchedPage[fetchedPage.length - 1];

//         cursorRef.current = {

//           key: lastItem.id,

//           value: lastItem.description || "",

//         };

//       } else {

//         cursorRef.current = null;

//       }

//       const pageToCache = {

//         matches: matches,

//         cursor: cursorRef.current,

//         hasMore: moreAvailable,

//       };

//       if (requestVersion !== requestVersionRef.current ||
//           databaseIsEmptyRef.current) return;
//       window.sessionStorage.setItem(cacheKey, JSON.stringify(pageToCache));

//       let updatedLinks;

//       if (reset) {

//         updatedLinks = removeDuplicateLinks(matches);

//       } else {

//         updatedLinks = removeDuplicateLinks([...linksRef.current, ...matches]);

//       }

//       //

//       linksRef.current = updatedLinks;

//       console.log("ALL LINKS UPDATED COUNT =", updatedLinks.length);

//       console.log("ALL LINKS UPDATED DATA =", JSON.stringify(updatedLinks));

//       setLinks(updatedLinks);

//       console.log("ALL LINKS setLinks CALLED");

//       setHasMore(moreAvailable);

//       pageRef.current = pageNumber + 1;

//     } catch (error) {

//       console.log("Firebase description search error:", error);

//     } finally {
//       if (requestVersion === requestVersionRef.current) {
//         loadingRef.current = false;
//         setLoading(false);
//       }

//     }

//   };

// const getTotalCount = async () => {
//     if (!props.databasePath) return;
//     const requestVersion = requestVersionRef.current;

//     const search = normalizeSearch(props.searchText);

//     const countCacheKey = getCountCacheKey(search);

//     const cachedCount = window.sessionStorage.getItem(countCacheKey);

//     // if (cachedCount !== null) {

//     //   console.log(

//     //     "InfiniteScrollNewDescription: using cached count=" + cachedCount,

//     //   );

//     //   if (props.onLinksCountChange) {

//     //     props.onLinksCountChange(parseInt(cachedCount, 10));

//     //   }

//     //   return;

//     // }

//     if (cachedCount !== null) {

//       const count = parseInt(cachedCount, 10);

//       console.log("InfiniteScrollNewDescription: using cached count=" + count);

//       if (props.onLinksCountChange) {

//         props.onLinksCountChange(count);

//       }

//       if (props.onLinksCountChange2) {

//         props.onLinksCountChange2(count);

//       }

//       return;

//     }

//     const snapshot = await firebase

//       .database()

//       .ref(props.databasePath)

//       .once("value");

//     if (requestVersion !== requestVersionRef.current) return;

//     let count = 0;

//     snapshot.forEach((child) => {

//       const item = child.val();

//       if (linkMatchesSearch(item, search)) {

//         count++;

//       }

//     });

//     window.sessionStorage.setItem(countCacheKey, count.toString());

//     if (props.onLinksCountChange) {

//       props.onLinksCountChange(count);

//     }

//     if (count === 0) {
//       cursorRef.current = null;
//       pageRef.current = 0;
//       linksRef.current = [];

//       setLinks([]);

//       setHasMore(false);

//       setLoading(false);

//       if (props.onLinksCountChange2) props.onLinksCountChange2(0);

//     } else if (props.onLinksCountChange2) props.onLinksCountChange2(count);

//   };

//   //   const getTotalCount = async () => {

//   //   const search = normalizeSearch(props.searchText);

//   //   const countCacheKey = getCountCacheKey(search);

//   //   const cachedCount = window.sessionStorage.getItem(countCacheKey);

//   //   if (cachedCount !== null) {

//   //     console.log(

//   //       "InfiniteScrollNewDescription: using cached count=" + cachedCount

//   //     );

//   //     let count = parseInt(cachedCount, 10);

//   //     if (props.onLinksCountChange) {

//   //       props.onLinksCountChange(count);

//   //     }

//   //   //   if (count === 0) {

//   //   //     setLinks([]);

//   //   //     setHasMore(false);

//   //   //     setLoading(false);

//   //   //     props.onLinksCountChange2(0)

//   //   //   } else

//   //   //   props.onLinksCountChange2(count)

//   //   //   return count;

//   //   // }

//   //   const snapshot = await firebase

//   //     .database()

//   //     .ref(props.databasePath)

//   //     .once("value");

//   //   count = 0;

//   //   snapshot.forEach((child) => {

//   //     const item = child.val();

//   //     if (linkMatchesSearch(item, search)) {

//   //       count++;

//   //     }

//   //   });

//   //   window.sessionStorage.setItem(countCacheKey, count.toString());

//   //   if (props.onLinksCountChange) {

//   //     props.onLinksCountChange(count);

//   //   }

//   //   if (count === 0) {

//   //     setLinks([]);

//   //     setHasMore(false);

//   //     setLoading(false);

//   //     props.onLinksCountChange2(0)

//   //   } else props.onLinksCountChange2(count)

//   //   return count;

//   // };

//   useEffect(() => {
//     // Invalidate older Firebase reads before resetting state.
//     requestVersionRef.current += 1;
//     loadingRef.current = false;

//     cursorRef.current = null;

//     pageRef.current = 0;

//     linksRef.current = [];

//     setLinks([]);

//     setHasMore(true);

//     if (props.databasePath && !databaseIsEmptyRef.current) {
//       getTotalCount();
//       loadLinks(true);
//     } else if (databaseIsEmptyRef.current) {
//       setHasMore(false);
//     }
//     return () => { requestVersionRef.current += 1; };
//   }, [

//     props.searchText,

//     props.uid,

//     props.theSortBy,

//     props.linksRefresh,

//     props.descriptionRefresh,

//     props.searchRefresh,

//     props.databasePath,
//     databaseIsEmpty,

//   ]);

//   useEffect(() => {

//     const observer = new IntersectionObserver(

//       (entries) => {

//         const firstEntry = entries[0];

//         if (firstEntry.isIntersecting && !loadingRef.current && hasMore) {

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

//   const removeDeletedLinkFromSessionStorage = (search, id) => {

//     const baseKey = getCacheBaseKey(search);

//     for (let i = 0; i < sessionStorage.length; i++) {

//       const key = sessionStorage.key(i);

//       if (key && key.startsWith(baseKey + "|page|")) {

//         const cachedString = sessionStorage.getItem(key);

//         if (!cachedString) {

//           continue;

//         }

//         try {

//           const cachedPage = JSON.parse(cachedString);

//           if (Array.isArray(cachedPage.matches)) {

//             cachedPage.matches = cachedPage.matches.filter(

//               (link) => link.id !== id,

//             );

//             sessionStorage.setItem(key, JSON.stringify(cachedPage));

//           }

//         } catch (error) {

//           console.log("Error updating sessionStorage:", error);

//         }

//       }

//     }

//     const countKey = getCountCacheKey(search);

//     sessionStorage.removeItem(countKey);

//   };

//   const sessionRemoveLink = (id) => {

//     console.log("InfiniteScrollNewDescription, sessionRemoveLink");

//     const search = normalizeSearch(props.searchText);

//     removeDeletedLinkFromSessionStorage(search, id);

//     props.setLinksCount(props.linksCount - 1);

//   };

//   console.log("InfiniteScrollNew\.js, props.uid=" + props.uid);

//   console.log("InfiniteScrollNew\.js, props.uid2=" + props.uid2);

//   console.log(

//     "InfiniteScrollNew\.js, just before return (, LENGTH OF LINKS=" +

//       links.length,

//   );

//   console.log(

//     "InfiniteScrollNew\.js, just before return (, LINKS=" +

//       JSON.stringify(links),

//   );

//   return (

//     <div>

//       <div>

//         {links && links.length === 0

//           ? null

//           : links.map((link, index) => {

//               console.log("RENDERING LINK =", link.description);

//               console.log("LINK VISIBILITY CHECK =", JSON.stringify({

//                 rt: rt,

//                 showpublic: link.showpublic,

//                 hidden: rt === "readonly" && link.showpublic === 0,

//                 isOwner: isOwner

//               }));

//               if (!isOwner && link.showpublic === 0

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

//                     {...link}

//                     index={index}

//                     signup={props.signup.signup}

//                     idexists={props.idexists}

//                     theSortBy={props.theSortBy}

//                     stopScrolling3={props.stopScrolling3}

//                     selectedLinkIds={props.selectedLinkIds}

//                     handleSelectLink={props.handleSelectLink}

//                   />

//                 </div>

//               );

//             })}

//       </div>

//       {loading && <p>Loading...</p>}

//       {!loading && !hasMore && links.length === 0 && <p>No results found.</p>}

//       <div

//         ref={loaderRef}

//         style={{

//           height: "20px",

//         }}

//       />

//       {!hasMore && links.length > 0 && <p>No more results.</p>}

//     </div>

//   );

// };

// const mapStateToProps = (state) => {

//   return {

//     signup: state.signup,

//     auth: state.auth,

//     gud: state.gud

//   };

// };

// export default connect(mapStateToProps)(InfiniteScrollNew);
