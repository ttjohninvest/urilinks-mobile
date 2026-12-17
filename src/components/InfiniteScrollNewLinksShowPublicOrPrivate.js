
import React, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";
import firebase from "firebase/app";
import "firebase/database";

import LinkListItem from "./LinkListItem";

const PAGE_SIZE = 20;

const params = new URLSearchParams(window.location.search);
const rt = params.get("x");

const InfiniteScrollNewLinksShowPublicOrPrivate = (props) => {
  console.log("abc InfiniteScrollNewLinksShowPublicOrPrivate");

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
  const expectedCountRef = useRef(null);
  const loadedCountRef = useRef(0);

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

        setIsOwner(
          !!ownerUid &&
          !!authUid &&
          ownerUid === authUid
        );

        setOwnerReady(true);
      })
      .catch((error) => {
        if (!active) return;

        console.log("Visibility owner lookup error:", error);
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

  const getVisibility = () => {
    return Number(props.visibility);
  };

  const linkMatches = (item, search) => {
    if (!item || !item.description) return false;

    const description = normalizeSearch(item.description);

    return (
      Number(item.showpublic) === getVisibility() &&
      description.includes(search)
    );
  };

  const removeDuplicateLinks = (items) => {
    const ids = new Set();

    return items.filter((item) => {
      if (!item || !item.id || ids.has(item.id)) {
        return false;
      }

      ids.add(item.id);
      return true;
    });
  };

  const getCacheBaseKey = (search) => {
    return [
      "urilinks",
      "visibility",
      props.uid || "",
      props.databasePath || "",
      props.theSortBy || "",
      getVisibility(),
      search,
      props.descriptionRefresh || 0,
      props.searchRefresh || 0
    ].join("|");
  };

  const getCountCacheKey = (search) => {
    return getCacheBaseKey(search) + "|count";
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

  /*
   * Count matching public or private links.
   */

  const getTotalCount = async () => {
    if (!props.databasePath || !ownerReady) return;

    const version = versionRef.current;
    const search = normalizeSearch(props.searchText);

    if (!isOwner) {
      expectedCountRef.current = 0;

      if (props.onLinksCountChange) {
        props.onLinksCountChange(0);
      }

      if (props.onLinksCountChange2) {
        props.onLinksCountChange2(0);
      }

      return;
    }

    try {
      const snapshot = await firebase
        .database()
        .ref(props.databasePath)
        .once("value");

      if (version !== versionRef.current) return;

      let count = 0;

      snapshot.forEach((child) => {
        if (linkMatches(child.val(), search)) {
          count++;
        }
      });

      expectedCountRef.current = count;

      sessionStorage.setItem(
        getCountCacheKey(search),
        String(count)
      );

      if (props.onLinksCountChange) {
        props.onLinksCountChange(count);
      }

      if (props.onLinksCountChange2) {
        props.onLinksCountChange2(count);
      }

      console.log(
        "VISIBILITY COUNT = " +
        JSON.stringify({
          visibility: getVisibility(),
          count: count
        })
      );
    } catch (error) {
      console.log("Firebase visibility count error:", error);
    }
  };

  /*
   * Retrieve 20 matching links per page.
   * Preserve alphabetical order.
   */

  const loadLinks = async (reset = false) => {
    if (!props.databasePath) return;
    if (!ownerReady || !isOwner) return;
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
       * Continue fetching until 20 matching links
       * have been collected or Firebase has no
       * more records.
       */

      while (
        matches.length < PAGE_SIZE &&
        moreAvailable
      ) {
        let query = firebase
          .database()
          .ref(props.databasePath)
          .orderByChild("description");

        if (cursor) {
          query = query.startAt(
            cursor.value,
            cursor.key
          );
        }

        /*
         * Request 20 records plus one look-ahead.
         * Include one extra for the previous cursor.
         */

        const requestCount =
          PAGE_SIZE + (cursor ? 2 : 1);

        query = query.limitToFirst(requestCount);

        const snapshot = await query.once("value");

        if (version !== versionRef.current) return;

        let fetched = [];

        snapshot.forEach((child) => {
          fetched.push({
            id: child.key,
            ...child.val()
          });
        });

        /*
         * Firebase includes the previous cursor.
         * Remove it to prevent duplicate links.
         */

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

          cursor = {
            key: item.id,
            value: item.description === undefined
              ? null
              : item.description
          };

          if (linkMatches(item, search)) {
            matches.push(item);
          }

          if (matches.length === PAGE_SIZE) {
            break;
          }
        }

        /*
         * Continue when Firebase has records
         * that have not yet been examined.
         */

        moreAvailable =
          processed < batch.length ||
          hasExtraRecord;

        if (processed === 0) {
          moreAvailable = false;
        }
      }

      if (version !== versionRef.current) return;

      cursorRef.current = cursor;

      const updatedLinks = removeDuplicateLinks(
        reset
          ? matches
          : [...linksRef.current, ...matches]
      );

      linksRef.current = updatedLinks;
      setLinks(updatedLinks);

      loadedCountRef.current = updatedLinks.length;

      /*
       * When the known count has been reached,
       * there is no need to request more pages.
       */

      if (
        expectedCountRef.current !== null &&
        updatedLinks.length >= expectedCountRef.current
      ) {
        moreAvailable = false;
      }

      hasMoreRef.current = moreAvailable;
      setHasMore(moreAvailable);

      pageRef.current = pageNumber + 1;

      console.log(
        "VISIBILITY PAGE = " +
        JSON.stringify({
          page: pageNumber + 1,
          visibility: getVisibility(),
          matches: matches.length,
          totalDisplayed: updatedLinks.length,
          hasMore: moreAvailable
        })
      );
    } catch (error) {
      if (version === versionRef.current) {
        console.log(
          "Firebase visibility paging error:",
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

  /*
   * Reset and reload the selected
   * public/private list.
   */

  const resetAndReload = async () => {
    versionRef.current += 1;

    cursorRef.current = null;
    pageRef.current = 0;
    linksRef.current = [];

    loadingRef.current = false;
    hasMoreRef.current = true;

    expectedCountRef.current = null;
    loadedCountRef.current = 0;

    setLinks([]);
    setLoading(false);
    setHasMore(true);
    setLoadError(false);

    if (props.databasePath && ownerReady && isOwner) {
      getTotalCount();
      await loadLinks(true);
    }
  };

  /*
   * Called when public/private link
   * visibility changes.
   */

  const clearVisibilityCache = async () => {
    clearVisibilityCacheOnly();

    await resetAndReload();
  };

  /*
   * Reset pagination whenever search,
   * visibility, user, or links change.
   */

  useEffect(() => {
    versionRef.current += 1;

    cursorRef.current = null;
    pageRef.current = 0;
    linksRef.current = [];

    loadingRef.current = false;
    hasMoreRef.current = true;

    expectedCountRef.current = null;
    loadedCountRef.current = 0;

    setLinks([]);
    setLoading(false);
    setHasMore(true);
    setLoadError(false);

    /*
     * Clear old saved pages after a
     * links refresh.
     */

    clearVisibilityCacheOnly();

    if (props.databasePath && ownerReady && isOwner) {
      getTotalCount();
      loadLinks(true);
    } else if (ownerReady && !isOwner) {
      hasMoreRef.current = false;
      setHasMore(false);

      if (props.onLinksCountChange) {
        props.onLinksCountChange(0);
      }

      if (props.onLinksCountChange2) {
        props.onLinksCountChange2(0);
      }
    }

    return () => {
      versionRef.current += 1;
    };
  }, [
    props.searchText,
    props.uid,
    props.visibility,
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
   * Load the next 20 matching public
   * or private links when the loader
   * becomes visible.
   */

  useEffect(() => {
    if (!ownerReady || !isOwner || loadError) {
      return;
    }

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
    isOwner,
    props.searchText,
    props.visibility,
    props.databasePath
  ]);

  /*
   * Remove deleted links from the
   * displayed list and saved cache.
   */

  const removeDeletedLinkFromSessionStorage = (
    search,
    id
  ) => {
    clearVisibilityCacheOnly();
  };

  const sessionRemoveLink = (id) => {
    console.log(
      "InfiniteScrollNewLinksShowPublicOrPrivate, sessionRemoveLink"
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

    loadedCountRef.current = linksRef.current.length;

    /*
     * The old total count is no longer
     * reliable after removing a link.
     */

    expectedCountRef.current = null;

    if (props.setLinksCount) {
      props.setLinksCount(props.linksCount - 1);
    }
  };

  /*
   * Remove a link immediately from
   * the displayed list.
   */

  const removeLinkFromDisplayedList = (id) => {
    linksRef.current = linksRef.current.filter(
      (link) => link.id !== id
    );

    setLinks(linksRef.current);

    loadedCountRef.current = linksRef.current.length;

    expectedCountRef.current = null;

    clearVisibilityCacheOnly();

    if (props.setLinksCount) {
      props.setLinksCount(props.linksCount - 1);
    }
  };

  /*
   * Render only the selected
   * public/private links.
   */

  return (
    <div>
      <div>
        {links.map((link, index) => {
          /*
           * Preserve the original
           * owner-only display rule.
           */

          if (!ownerReady || !isOwner) {
            return null;
          }

          if (
            Number(link.showpublic) !==
            Number(props.visibility)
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
                clearVisibilityCache={
                  clearVisibilityCacheOnly
                }
                removeLinkFromDisplayedList={
                  removeLinkFromDisplayedList
                }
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
                stopScrolling3={props.stopScrolling3}
                selectedLinkIds={props.selectedLinkIds}
                handleSelectLink={props.handleSelectLink}
              />
            </div>
          );
        })}
      </div>

      {loading && <p>Loading...</p>}

      {!loading &&
        !hasMore &&
        links.length === 0 &&
        !loadError &&
        ownerReady &&
        isOwner && (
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
  InfiniteScrollNewLinksShowPublicOrPrivate
);
