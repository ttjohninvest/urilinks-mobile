import React, { useEffect, useRef, useState } from "react";

import { connect } from "react-redux";

import firebase from "firebase/app";
import "firebase/database";

import LinkListItem from "./LinkListItem";

const PAGE_SIZE = 20;

const params = new URLSearchParams(window.location.search);

const rt = params.get("x");

const InfiniteScrollNewHashTag = (props) => {
  console.log("abc InfiniteScrollNewHashTag");
  console.log("abc InfiniteScrollNewHashTag, props.databasePath="+props.databasePath);
  console.log("abc InfiniteScrollNewHashTag, props.uid="+props.uid);

  const [links, setLinks] = useState([]);

  const [loading, setLoading] = useState(false);

  const [hasMore, setHasMore] = useState(true);
   const [ownerUid, setOwnerUid] = useState(null);
   const [isOwner, setIsOwner] = useState(false);

  /*
   * Used specifically for hashtag
   * searches.
   */
  const [noMoreHashtags, setNoMoreHashtags] = useState(false);

  /*
   * Keeps track of where the previous
   * Firebase query stopped.
   */
  const cursorRef = useRef(null);

  /*
   * Keeps track of cached page number.
   */
  const pageRef = useRef(0);

  /*
   * Prevent duplicate loads before
   * React updates loading state.
   */
  const loadingRef = useRef(false);

  // Do not update React state after this component has unmounted.
  const mountedRef = useRef(false);



const databasePath2 = `${props.databasePath.replace(/\/links$/, "")}/gud/gud/uid`;
  
  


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


useEffect(() => {
  if (!props.auth || !props.auth.uid) {
    console.log("Waiting for Redux authentication UID");
    return;
  }

  console.log("AUTH UID READY =", props.auth.uid);

  if (!props.databasePath) return;
  if (!databasePath2) return;

  firebase
    .database()
    .ref(databasePath2)
    .once("value")
    .then((snapshot) => {
      const uid = snapshot.val();

      setOwnerUid(uid);

      const isO =
        !!uid &&
        !!props.auth &&
        !!props.auth.uid &&
        uid === props.auth.uid;

      setIsOwner(isO);
    })
    .catch((error) => {
      console.log("ERROR CHECKING LINK OWNER =", error);
    });

}, [props.auth && props.auth.uid, props.databasePath, databasePath2]);







// const isOwner =
//   !!ownerUid ||
//   (!!props.auth &&
//   !!props.auth.uid &&
//   ownerUid === props.auth.uid);

  // console.log("IniniteScrollNewHashTag.js, !!ownerUid="+!!ownerUid)
  // console.log("IniniteScrollNewHashTag.js, !!props.auth="+!!props.auth)
  // console.log("IniniteScrollNewHashTag.js, !!props.auth.uid="+!!props.auth.uid)
  // console.log("IniniteScrollNewHashTag.js, ownerUid === props.auth.uid="+ownerUid === props.auth.uid)
  
console.log("IniniteScrollNewHashTag.js, isOwner="+isOwner)


  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);

  /*
   * IntersectionObserver watches this.
   */
  const loaderRef = useRef(null);

  /*
   * Keeps the current complete list
   * available immediately.
   */
  const linksRef = useRef([]);

  /*
   * Normalize search text.
   */
  const normalizeSearch = (value) => {
    return (value || "").trim().replace(/\s+/g, " ").toLowerCase();
  };

  /*
   * Match only hashtags found in the note.
   */
 const linkMatchesSearch = (item, search) => {
  const note = normalizeSearch(item && item.note);
  const hashtag = normalizeSearch(search);

  if (!hashtag || hashtag.charAt(0) !== "#") {
    return false;
  }

  const hashtags = note.match(/#[^\s#]+/g) || [];

  return hashtags.some((item) => item.startsWith(hashtag));
};

  /*
   * Get the expected number of links
   * for the clicked hashtag.
   */
  const getHashtagExpectedCount = () => {
    if (props.theSortBy !== "hashtag") {
      return 0;
    }

    const currentSearch = normalizeSearch(props.searchText);

    const savedSearch = normalizeSearch(
      window.sessionStorage.getItem("hashtagSearchTerm"),
    );

    if (currentSearch !== savedSearch) {
      return 0;
    }

    const count = parseInt(
      window.sessionStorage.getItem("hashtagExpectedCount"),
      10,
    );

    if (Number.isNaN(count)) {
      return 0;
    }

    return count;
  };

  /*
   * Prevent duplicate links.
   */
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

  /*
   * Check whether all hashtag links
   * have been found.
   */
  const checkHashtagComplete = (foundLinks) => {
    if (props.theSortBy !== "hashtag") {
      return false;
    }

    const expectedCount = getHashtagExpectedCount();

    console.log("Hashtag expected count=", expectedCount);

    console.log("Hashtag links found=", foundLinks.length);

    if (expectedCount > 0 && foundLinks.length >= expectedCount) {
      console.log("All expected hashtag links found");

      setNoMoreHashtags(true);

      setHasMore(false);

      return true;
    }

    return false;
  };

  /*
   * Unique cache key.
   */
  const getCacheBaseKey = (search) => {
    return [
      "urilinks",
      "note-hashtags-v1",
      props.uid || "",
      props.databasePath || "",
      props.theSortBy || "",
      search,
      props.descriptionRefresh || 0,
      props.searchRefresh || 0,
    ].join("|");
  };

  /*
   * Cache key for one page.
   */
  const getPageCacheKey = (search, pageNumber) => {
    return getCacheBaseKey(search) + "|page|" + pageNumber;
  };

  /*
   * Cache key for total count.
   */
  const getCountCacheKey = (search) => {
    return getCacheBaseKey(search) + "|count";
  };

  const loadLinks = async (reset = false) => {
    console.log("InfinitScrollNewHashTag, LoadLinks(), 1, loading links from cache")
    if (loadingRef.current) {
      return;
    }
 console.log("InfinitScrollNewHashTag, LoadLinks(), 2")
    if (!reset && !hasMore) {
      return;
    }
     console.log("InfinitScrollNewHashTag, LoadLinks(), 3")

    if (!reset && props.theSortBy === "hashtag" && noMoreHashtags) {
      return;
    }
 console.log("InfinitScrollNewHashTag, LoadLinks(), 4")
    loadingRef.current = true;

    setLoading(true);
 console.log("InfinitScrollNewHashTag, LoadLinks(), 5")
    try {
      
      console.log("InfinitScrollNewHashTag, LoadLinks(), 6, props.searchText="+props.searchText)
      const search = normalizeSearch(props.searchText);

      const pageNumber = reset ? 0 : pageRef.current;

      const cacheKey = getPageCacheKey(search, pageNumber);

      /*
       * CHECK SESSION CACHE FIRST
       */

      const cachedString = window.sessionStorage.getItem(cacheKey);

      if (cachedString) {
  try {
    const cachedPage = JSON.parse(cachedString);

    const cachedMatches = Array.isArray(cachedPage.matches)
      ? cachedPage.matches
      : [];

       console.log("InfinitScrollNewHashTag, LoadLinks(), 7")

    // If showing all links and the cache is empty,
    // remove the bad cache and continue to Firebase.
    if (search === "" && cachedMatches.length === 0) {
      console.log("CACHE EMPTY - GETTING LINKS FROM FIREBASE");
      console.log("InfinitScrollNewHashTag, LoadLinks(), 8")
      window.sessionStorage.removeItem(cacheKey);
    } else {
       console.log("InfinitScrollNewHashTag, LoadLinks(), 9")
      console.log(
        "InfiniteScrollNew: using cached page " + pageNumber
      );

      cursorRef.current = cachedPage.cursor || null;

      let updatedLinks;

      if (reset) {
        console.log("InfinitScrollNewHashTag, LoadLinks(), 10, links, cachedMatches="+JSON.stringify(cachedMatches))
        updatedLinks = removeDuplicateLinks(cachedMatches);
        console.log("InfinitScrollNewHashTag, LoadLinks(), 11, links, updatedLinks="+JSON.stringify(updatedLinks))
        
      } else {
        updatedLinks = removeDuplicateLinks([
          ...linksRef.current,
          ...cachedMatches,
        ]);
        console.log("InfinitScrollNewHashTag, LoadLinks(), 12, rem dup links, updatedLinks="+JSON.stringify(updatedLinks))
        
      }

      linksRef.current = updatedLinks;
      console.log("InfinitScrollNewHashTag, LoadLinks(), 13, setLinks(updatedlinks), updatedLinks="+JSON.stringify(updatedLinks))
        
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
      console.log("InfinitScrollNewHashTag, LoadLinks(), 14 loading links from database")
      /*
       * NOT CACHED - GET FROM FIREBASE
       */

      console.log(
        "InfiniteScrollNewNoteHashtags: getting Firebase page=" + pageNumber,
      );

      let query = firebase
        .database()
        .ref(props.databasePath)
        .orderByChild("note");

      /*
       * Continue from previous cursor.
       */
      if (!reset && cursorRef.current) {
        query = query.startAt(cursorRef.current.value, cursorRef.current.key);
      }

      /*
       * Request extra records.
       */
      query = query.limitToFirst(
        PAGE_SIZE + (!reset && cursorRef.current ? 2 : 1),
      );

      const snapshot = await query.once("value");
      console.log("InfinitScrollNewHashTag, LoadLinks(), 15, snapshot")

      //  
      //const links = snapshot.val();

      //   if (!links || Object.keys(links).length === 0) {
      //     props.onLinksCountChange(0); //we just needed to set linksCount to 0 so it shows the user no links
      //    were found, otherwise the old count remained there
      //     return;
      //   }



      const links = snapshot.val();

if (!links || Object.keys(links).length === 0) {
  console.log("HASHTAG FIREBASE PAGE EMPTY");

  if (!mountedRef.current) {
    return;
  }

  setHasMore(false);
  setNoMoreHashtags(true);

  if (reset) {
    linksRef.current = [];
    setLinks([]);

    if (props.onLinksCountChange) {
      props.onLinksCountChange(0);
    }
  }

  return;
}





        

      if (!mountedRef.current) {
        return;
      }

      let allFetched = [];

      snapshot.forEach((child) => {
        allFetched.push({
          id: child.key,
          ...child.val(),
        });
      });

      console.log("InfinitScrollNewHashTag, LoadLinks(), 16, links, snapshot, allFetched="+JSON.stringify(allFetched))
        
      /*
       * startAt includes previous
       * cursor record.
       */
      if (!reset && cursorRef.current) {
        allFetched = allFetched.filter(
          (item) => item.id !== cursorRef.current.key,
        );
      }

      const moreAvailable = allFetched.length > PAGE_SIZE;

      const fetchedPage = allFetched.slice(0, PAGE_SIZE);

      /*
       * Search hashtags in note only.
       */
      const matches = fetchedPage.filter((item) =>
        linkMatchesSearch(item, search),
      );

      /*
       * Save cursor.
       */
      if (fetchedPage.length > 0) {
        const lastItem = fetchedPage[fetchedPage.length - 1];

        cursorRef.current = {
          key: lastItem.id,
          value: lastItem.note,
        };
      } else {
        cursorRef.current = null;
      }

      console.log(
        "InfiniteScrollNewNoteHashtags, matches=" + JSON.stringify(matches),
      );

      /*
       * SAVE PAGE IN SESSION CACHE
       */

      const pageToCache = {
        matches: matches,
        cursor: cursorRef.current,
        hasMore: moreAvailable,
      };

      window.sessionStorage.setItem(cacheKey, JSON.stringify(pageToCache));

      /*
       * BUILD COMPLETE RESULTS LIST
       */

      let updatedLinks;

      if (reset) {
        updatedLinks = removeDuplicateLinks(matches);
      } else {
        updatedLinks = removeDuplicateLinks([...linksRef.current, ...matches]);
      }

      linksRef.current = updatedLinks;

      setLinks(updatedLinks);

      const hashtagComplete = checkHashtagComplete(updatedLinks);

      if (hashtagComplete === false) {
        setHasMore(moreAvailable);
      }

      pageRef.current = pageNumber + 1;
    } catch (error) {
      console.log("Firebase note hashtag search error:", error);
    } finally {
      loadingRef.current = false;

      if (mountedRef.current) {
        setLoading(false);
      }
    }
  };
  /*
   * GET TOTAL COUNT
   */
  const getTotalCount = async () => {
    const search = normalizeSearch(props.searchText);

    console.log("HASHTAG COUNT DEBUG =", JSON.stringify({
  search: search,
  expectedCount: getHashtagExpectedCount(),
  cachedCount: sessionStorage.getItem(getCountCacheKey(search)),
}));

    /*
     * For a hashtag search,
     * SeeHashTagsPage may already
     * know the exact count.
     */
    if (false && props.theSortBy === "hashtag") {
      const expectedCount = getHashtagExpectedCount();

      if (expectedCount > 0) {
        console.log("Using hashtag item.count=", expectedCount);

        if (props.onLinksCountChange) {
          props.onLinksCountChange(expectedCount);
        }

        return;
      }
    }

    const countCacheKey = getCountCacheKey(search);

    /*
     * Check session cache first.
     */
    const cachedCount = window.sessionStorage.getItem(countCacheKey);

    if (cachedCount !== null) {
      console.log(
        "InfiniteScrollNewNoteHashtags: using cached count=" + cachedCount,
      );

      if (props.onLinksCountChange) {
        props.onLinksCountChange(parseInt(cachedCount, 10));
      }

      return;
    }

    /*
     * Not cached.
     */
    const snapshot = await firebase
      .database()
      .ref(props.databasePath)
      .once("value");

    if (!mountedRef.current) {
      return;
    }

    let count = 0;

    snapshot.forEach((child) => {
      const item = child.val();

      /*
       * Search hashtags
       * in note only.
       */
      if (linkMatchesSearch(item, search)) {
        count++;
      }
    });

    window.sessionStorage.setItem(countCacheKey, count.toString());

    if (props.onLinksCountChange) {
      props.onLinksCountChange(count);
    }
  };

  /*
   * Start a new search.
   */
  useEffect(() => {
    cursorRef.current = null;

    pageRef.current = 0;

    linksRef.current = [];

    setLinks([]);

    setHasMore(true);

    setNoMoreHashtags(false);

    if (props.onLinksCountChange) {
      props.onLinksCountChange(0);
    }

    getTotalCount();

    loadLinks(true);
  }, [
    props.searchText,
    props.uid,
    props.theSortBy,
    props.linksRefresh,
    props.descriptionRefresh,
    props.searchRefresh
  ]);

  /*
   * Infinite scroll.
   */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];

        if (
          firstEntry.isIntersecting &&
          !loadingRef.current &&
          hasMore &&
          !noMoreHashtags
        ) {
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
  }, [loading, hasMore, noMoreHashtags, props.searchText]);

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
    console.log("InfiniteScrollNewNoteHashtags, sessionRemoveLink");

    const search = normalizeSearch(props.searchText);

    removeDeletedLinkFromSessionStorage(search, id);

    props.setLinksCount(props.linksCount - 1);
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

    cursorRef.current = null;

    pageRef.current = 0;

    setLinks([]);

    setHasMore(true);

    await getTotalCount(true);

    await loadLinks(true, true);
  };

  const removeLinkFromDisplayedList = (id) => {
    setLinks((previousLinks) => previousLinks.filter((link) => link.id !== id));

    if (props.setLinksCount) {
      props.setLinksCount(props.linksCount - 1);
    }
  };

  console.log("abc InfiniteScrollNewHashTag, just before return ( statement, Links="+JSON.stringify(links));
  console.log("abc InfiniteScrollNewHashTag, just before return ( statement, Links.length="+links.length);

  return (
    <div>
      <div>
        {links && links.length === 0
          ? null
          : links.map((link, index) => {
                if (!isOwner && link.showpublic === 0
              ) {
                //props.onLinksCountChange2(props.linksCount-1)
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
  };
};

export default connect(mapStateToProps)(InfiniteScrollNewHashTag);
