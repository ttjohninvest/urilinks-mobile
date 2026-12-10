import React, { useEffect, useState, useRef, useMemo } from "react";

import { connect } from "react-redux";
import { withRouter } from "react-router-dom";

import { setTextFilter, sortByOthers } from "../actions/filters";

import { setitbacktono } from "../actions/links";

const PAGE_SIZE = 20;

export const SeeFollowingPage = (props) => {
  const [localVisibleCount, setLocalVisibleCount] = useState(PAGE_SIZE);

  const parentControlsPaging =
    typeof props.visibleCount === "number" &&
    typeof props.onLoadMore === "function";

  const visibleCount = parentControlsPaging
    ? props.visibleCount
    : localVisibleCount;

  const listRef = useRef(null);
  const loaderRef = useRef(null);
  const scrollInterval4 = useRef(null);
  const buttonRef4 = useRef(null);
  const scrolldownref8 = useRef(null);
  const scrollupref8 = useRef(null);
  const hasMoreRef = useRef(false);

  const baseUrl = window.location.origin;

  const authUid = (props.auth && props.auth.uid) || props.uid;

  const uniqueData = useMemo(() => {
    const source =
      props.whichone === 1 ? props.resultArray2 : props.resultArray;

    const seen = new Set();

    const users = (Array.isArray(source) ? source : []).filter((item) => {
      if (!item || !item.gud || !item.gud.uid) {
        return false;
      }

      if (item.gud.uid === authUid || seen.has(item.gud.uid)) {
        return false;
      }

      if (props.whichone === 1 && item.newlinks !== "yes") {
        return false;
      }

      seen.add(item.gud.uid);

      return true;
    });

    if (props.whichone === 2) {
      users.sort((a, b) => {
        const valA = String(a.gud.displayname || "").toLowerCase();

        const valB = String(b.gud.displayname || "").toLowerCase();

        return valA < valB ? -1 : valA > valB ? 1 : 0;
      });
    }

    return users;
  }, [props.whichone, props.resultArray, props.resultArray2, authUid]);

  const visibleUsers = uniqueData.slice(0, visibleCount);

  const hasMore = visibleCount < uniqueData.length;

  hasMoreRef.current = hasMore;

  useEffect(() => {
    setLocalVisibleCount(PAGE_SIZE);

    if (listRef.current) {
      listRef.current.scrollTop = 0;
    }
  }, [props.whichone, authUid]);

  // Infinite scroll
  useEffect(() => {
    const root = listRef.current;
    const loader = loaderRef.current;

    if (!root || !loader || !hasMore) {
      return;
    }

    let active = true;

    const loadMore = () => {
      if (!active) return;

      active = false;

      if (parentControlsPaging) {
        props.onLoadMore(uniqueData.length);
      } else {
        setLocalVisibleCount((count) =>
          Math.min(count + PAGE_SIZE, uniqueData.length),
        );
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      const checkBottom = () => {
        if (root.scrollHeight - root.scrollTop - root.clientHeight <= 100) {
          loadMore();
        }
      };

      root.addEventListener("scroll", checkBottom);

      checkBottom();

      return () => {
        active = false;

        root.removeEventListener("scroll", checkBottom);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadMore();
        }
      },
      {
        root: root,
        rootMargin: "0px 0px 100px 0px",
        threshold: 0,
      },
    );

    observer.observe(loader);

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [
    visibleCount,
    hasMore,
    uniqueData.length,
    props.whichone,
    authUid,
    parentControlsPaging,
    props.onLoadMore,
  ]);

  useEffect(() => {
    return () => {
      clearInterval(scrollInterval4.current);
      scrollInterval4.current = null;
    };
  }, []);

  function encrypt(text, key) {
    return [...text]
      .map((x, i) =>
        (x.codePointAt() ^ (key.charCodeAt(i % key.length) % 255))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("");
  }

  const openNewTabWithCustomTitleType = (url, type, customTitle) => {
    const newWindow = window.open(url, type);

    if (newWindow) {
      newWindow.addEventListener("load", () => {
        newWindow.document.title = customTitle;
      });
    }
  };

  const otherPage = (id2, id, dn2, dn, purl, email, theemail2, isMatch) => {
    console.log("SeeFollowingPage.js, otherPage(), id2=" + id2);

    console.log("SeeFollowingPage.js, otherPage(), id=" + id);

    console.log("SeeFollowingPage.js, otherPage(), dn2=" + dn2);

    console.log("SeeFollowingPage.js, otherPage(), dn=" + dn);

    const z12 = theemail2;

    const params = new URLSearchParams(window.location.search);

    const source =
      params.get("source") === "shared" ||
      (params.get("x") === "readonly" && params.get("source") !== "following")
        ? "shared"
        : "following";

    const url2 =
      baseUrl +
      "/dashboard?signup=0&x=readonly&id2=" +
      id2 +
      "&id=" +
      id +
      "&dn2=" +
      dn2 +
      "&dn=" +
      dn +
      "&purl=" +
      purl +
      "&z10=" +
      email +
      "&z12=" +
      z12 +
      "&isFollowing=" +
      isMatch +
      "&source=" +
      source;

    console.log("otherPage(), url2=" + url2);

    openNewTabWithCustomTitleType(url2, "_blank", "urilinks-page");
  };

  const otherPage2 = (
    id2,
    id,
    dn2,
    dn,
    purl,
    email,
    theemail2,
    isMatch,
    newlinks,
  ) => {
    console.log("otherPage2(), id2=" + id2);
    console.log("otherPage2(), id=" + id);
    console.log("otherPage2(), dn2=" + dn2);
    console.log("otherPage2(), dn=" + dn);

    const z12 = theemail2;

    const params = new URLSearchParams(window.location.search);

    const source =
      params.get("source") === "shared" ||
      (params.get("x") === "readonly" && params.get("source") !== "following")
        ? "shared"
        : "following";

    window.open(
      baseUrl +
        "/dashboard?signup=0&x=readonly&id2=" +
        id2 +
        "&id=" +
        id +
        "&dn2=" +
        dn2 +
        "&dn=" +
        dn +
        "&purl=" +
        purl +
        "&z10=" +
        email +
        "&z12=" +
        z12 +
        "&isFollowing=" +
        isMatch +
        "&newlinks=" +
        newlinks +
        "&source=" +
        source,
      "_blank",
    );
  };

  const handleClick = (v, event) => {
    if (v === 1) {
      const clickedElement = event.target;
      const itemId = clickedElement.dataset.itemId;

      if (!itemId) return;

      const array3 = itemId.split(";");

      setitbacktono(array3[0], array3[1])
        .then(() => {
          if (array3[0]) {
            otherPage2(
              array3[0],
              array3[1],
              array3[2],
              array3[3],
              array3[4],
              encrypt(array3[5], "125434"),
              encrypt(array3[6], "125434"),
              array3[7],
              array3[8],
            );
          }
        })
        .catch((e) => {
          alert("SeeFollowingPage.js, setitbacktono(), something went wrong");
        });
    } else if (v === 2) {
      const clickedElement = event.target;
      const itemId = clickedElement.dataset.itemId;

      if (!itemId) return;

      const array3 = itemId.split(";");

      console.log("handleClick, itemId=" + itemId);

      if (array3[0]) {
        otherPage(
          array3[0],
          array3[1],
          array3[2],
          array3[3],
          array3[4],
          encrypt(array3[5], "125434"),
          encrypt(array3[6], "125434"),
          array3[7],
        );
      }
    }
  };

  const stopScrolling4 = () => {
    clearInterval(scrollInterval4.current);

    scrollInterval4.current = null;
  };

  const startScrollingUp4 = () => {
    stopScrolling4();

    scrollInterval4.current = setInterval(() => {
      const list = listRef.current;

      if (!list) return;

      list.scrollBy({
        top: 1,
        left: 0,
        behavior: "auto",
      });

      const atBottom =
        list.scrollTop + list.clientHeight >= list.scrollHeight - 2;

      if (atBottom && !hasMoreRef.current) {
        stopScrolling4();

        if (scrolldownref8.current) {
          scrolldownref8.current.click();
        }
      }
    }, 40);
  };

  const startScrollingDown4 = () => {
    stopScrolling4();

    scrollInterval4.current = setInterval(() => {
      const list = listRef.current;

      if (!list) return;

      list.scrollBy({
        top: -1,
        left: 0,
        behavior: "auto",
      });

      if (list.scrollTop <= 2) {
        stopScrolling4();

        if (scrollupref8.current) {
          scrollupref8.current.click();
        }
      }
    }, 40);
  };

  const isMobile = () => {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

    return regex.test(navigator.userAgent);
  };

  return (
    <div className="tw-fixed tw-left-0 tw-top-0 tw-z-[99] tw-bg-[white]">
      <div className="margin-top-1- tw-ml-[1rem]">
        <div className="page-header-2">
          <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
            <h2 className="page-header__title borderRadius55">
              <span className="tw-text-[white] tw-text-[black]">
                {props.whichone === 1
                  ? "Link update notification(s)"
                  : "You are following"}
              </span>
            </h2>
          </div>
        </div>
        <div>
          <div
            className="margin-left-11- tw-mb-[1rem] tw-mt-[1rem]"
            style={{
              position: "sticky",
              top: 0,
            }}
          >
            <button
              ref={scrollupref8}
              title="Click the button to begin auto scroll."
              onClick={startScrollingUp4}
              className="button-2 tw-w-[113px]"
            >
              <span>ScrollUp</span>
            </button>

            <button
              ref={buttonRef4}
              title="Click the button to stop auto scroll."
              onClick={stopScrolling4}
              className="button-2 tw-inline-block tw-ml-[1rem]"
            >
              <span>Stop</span>
            </button>

            <button
              ref={scrolldownref8}
              title="Click the button to begin auto scroll."
              onClick={startScrollingDown4}
              className="button-2 tw-inline-block tw-ml-[1rem] tw-w-[113px]"
            >
              <span>ScrollDn</span>
            </button>

            <button
              className={`button-2 ib ${
                isMobile() === false ? "margin-left-11" : "margin-top-1"
              } widthxpx1`}
              onClick={() => props.handleClose3()}
            >
              Close
            </button>
          </div>
        </div>
        {uniqueData.length} {uniqueData.length === 1 ? "other" : "others"}
        <div
          id="ls3"
          ref={listRef}
          className={`content-containerht ${
            isMobile() === true ? "widthhashtagcolumn" : "widthx1"
          } heightx1 overflowyauto borderLightOrange overflowxhidden padding-bottom-1`}
        >
          {props.whichone === 1 ? (
            <ul
              className="liststylenone cursor-pointer interline"
              onClick={(event) => handleClick(1, event)}
            >
              {visibleUsers.map((item) => {
                if (authUid !== item.gud.uid) {
                  if (item.newlinks !== "yes") {
                    return null;
                  } else {
                    return (
                      <li
                        className={`${
                          props.whichone === 1 &&
                          item.isMatch === "is following "
                            ? "bg-color-1 color-white-1"
                            : "bg-color-1w color-black-3"
                        }`}
                        key={item.gud.uid}
                        data-item-id={
                          props.uid +
                          ";" +
                          item.gud.uid +
                          ";" +
                          props.name2 +
                          ";" +
                          item.gud.displayname +
                          ";" +
                          item.gud.photourl +
                          ";" +
                          item.gud.email +
                          ";" +
                          props.email +
                          ";" +
                          item.isMatch +
                          ";" +
                          item.newlinks
                        }
                      >
                        {props.email +
                          " " +
                          item.isMatch +
                          " " +
                          item.gud.email +
                          ", " +
                          item.gud.displayname +
                          ", " +
                          item.gud.theatname}
                      </li>
                    );
                  }
                } else {
                  return null;
                }
              })}
            </ul>
          ) : (
            <ul
              className="liststylenone cursor-pointer interline"
              onClick={(event) => handleClick(2, event)}
            >
              {visibleUsers.map((item) => {
                if (authUid !== item.gud.uid) {
                  return (
                    <li
                      className={`${
                        props.whichone === 2 && item.isMatch === "is following "
                          ? "bg-color-1 color-white-1"
                          : "bg-color-1w color-black-3"
                      }`}
                      key={item.gud.uid}
                      data-item-id={
                        props.uid +
                        ";" +
                        item.gud.uid +
                        ";" +
                        (props.email || "").split("@")[0] +
                        "2" +
                        ";" +
                        item.gud.displayname +
                        ";" +
                        item.gud.photourl +
                        ";" +
                        item.gud.email +
                        ";" +
                        props.email +
                        ";" +
                        item.isMatch
                      }
                    >
                      {props.email +
                        " " +
                        item.isMatch +
                        " " +
                        item.gud.email +
                        ", " +
                        item.gud.displayname +
                        ", " +
                        item.gud.theatname}
                    </li>
                  );
                } else {
                  return null;
                }
              })}
            </ul>
          )}

          {hasMore && (
            <div
              ref={loaderRef}
              style={{
                height: "20px",
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  users: state.users,
  auth: state.auth,
  gud: state.gud,
  following: state.following,
  newfollowinglinks: state.newfollowinglinks,
});

const mapDispatchToProps = (dispatch) => ({
  setTextFilter: (text) => dispatch(setTextFilter(text)),

  sortByOthers: () => dispatch(sortByOthers()),
});

export default withRouter(
  connect(mapStateToProps, mapDispatchToProps)(SeeFollowingPage),
);

// import Constants from "./Constants"
// import React, { useEffect, useState, useRef } from "react";
// import { connect } from "react-redux";
// import { withRouter } from "react-router-dom";
// //import Draggable from 'react-draggable';
// import firebase from "firebase/app";
// import { setTextFilter, sortByOthers } from "../actions/filters";
// import {setitbacktono} from "../actions/links"

// export const SeeFollowingPage = (props) => {
//   //const [count, setCount] = useState(0);
//   const [uniqueData, setUniqueData] = useState([]);
//   const [namedn2, setNamedn2] = useState("John")
//   const scrollInterval4 = useRef(null);
//   const buttonRef4 = useRef(null);
//   const scrolldownref8 = useRef(null);
//   const scrollupref8 = useRef(null);
//   console.log("SeeFollowingPage(), props.name2="+props.name2)
//   //const [nodeRef, setNodeRef] = useState(null);

//   const baseUrl = window.location.origin;

//   // console.log("SeeFollowingPage.js, annotatearray(), array1="+JSON.stringify(props.users)) //props.users [{gud:{}}]
//   //   console.log("SeeFollowingPage.js, annotatearray(), array2="+JSON.stringify(props.following))

//   useEffect(() => {
//     console.log("SeeFollowingPage.js, users=" + JSON.stringify(props.users));
//     console.log("SeeFollowingPage, useEffect, whichone=" + props.whichone); //1 from Header, OthersButton, to display new links ready list from
//     //the ones you are following {newlinks:"yes"} in the database, 2 comes from OthersButton in LinkListFilters.js
//   });

//   //   const removeDuplicates = (stringArray) => {
//   //   const stringifiedArray = stringArray.join(" ");
//   //   const lcstring = stringifiedArray;
//   //   const lcStringArray = lcstring.split(" ");
//   //   return [...new Set(lcStringArray)];
//   // };

//   //                        props.users, props.following
//   // const removeduplicates = (array1, array2) => {
//   //   // Filter array1 to keep only items NOT found in array2 by ID
//   //   const uArray = array1.filter(
//   //     (item) => !array2.some((other) => other.uid === item.gud.uid),
//   //   );

//   //   return uArray;
//   // };

//   // const a = (item2, item) => {
//   //   if(array2.some((item2) => item2.uid === item.gud.uid))
//   //     return "You are following "
//   //   else return "You are not following "
//   // }

//   // //props.users, props.following
//   // const annotatearray = (array1, array2) => {
//   //   console.log("SeeFollowingPage.js, annotatearray(), array1="+JSON.stringify(array1)) //props.users [{gud:{}}]
//   //   console.log("SeeFollowingPage.js, annotatearray(), array2="+JSON.stringify(array2)) //props.following [{uid:}]
//   //   const resultArray = array1.map((item) => ({
//   //     ...item,
//   //     isMatch:
//   //       array2.some((item2) => item2.uid === item.gud.uid) === true
//   //         ? "is following "
//   //         : "is not following ",
//   //     gotopageid:
//   //       array2.some((item2) => item2.uid === item.gud.uid) === true
//   //         ? item.gud.uid
//   //         : "this should be the goto page user id",

//   //   }));
//   //    console.log("SeeFollowingPage.js, annotatearray(), resultArray="+JSON.stringify(resultArray))
//   //   return resultArray;
//   // };

//   // //users, following, newfollowinglinks with newlinks:yes or newlinks:no
//   const annotatearray2 = (array1, array2, array3) => {
//     console.log("SeeFollowingPage.js, annotatearray2(), array1="+JSON.stringify(array1)) //props.users [{gud:{}}]
//     console.log("SeeFollowingPage.js, annotatearray2(), array2="+JSON.stringify(array2)) //props.following [{uid:}]
//     console.log("SeeFollowingPage.js, annotatearray2(), array3="+JSON.stringify(array3)) //props.newfollowingusers [{uid:, newlinks:"yes"}]
//     const resultArray = array1.map((item) => ({
//       ...item,
//       isMatch:
//         array2.some((item2) => item2.uid === item.gud.uid) === true
//           ? "is following "
//           : "is not following ",
//       newlinks:
//         array3.some(
//           (item3) =>
//             item3.uid === item.gud.uid &&
//             !!item3.newlinks === true &&
//             item3.newlinks === "yes",
//         ) === true
//           ? "yes"
//           : "no",
//     }));

//     console.log("SeeFollowingPage.js, annotatearray2(), resultArray="+JSON.stringify(resultArray))
//     return resultArray;
//   };

//   useEffect(() => {
//     //use the following to get a better uniqueData array, for display of the list, this is the new links ready list
//     //props.newfollowinglinks [{uid:"D9...", newlinks:{newlinks:"yes"}},{uid:"c7z...", newlinks:{newlinks:"yes"}}]

//      //alert("SeeFollowingPage.js, should be id2, uid="+props.uid)
//       console.log("SeeFollowingPage.js, should be id2, uid="+props.uid)
//     // console.log("SeeFollowingPage.js, id, id="+id)
//     //alert("SeeFollowingPage.js, should be dn2, name2="+props.name2)
//     console.log("SeeFollowingPage.js, should be dn2, name2="+props.name2)
//     // console.log("SeeFollowingPage.js, dn, dn="+dn)
// //alert("SeeFollowingPage.js, whichone="+props.whichone)
//     setNamedn2(props.name2) //loggedin user
//     // if(!!firebase.auth()===true && !!firebase.auth().currentUser===true)
//     //   setNamedn2(firebase.auth().currentUser.displayName)
//     // else setNamedn2("John")

//     if (props.whichone === 1) {
//       //newlinks:"yes"

//       // const array1 = annotatearray2(
//       //   props.users,
//       //   props.following,
//       //   props.newfollowinglinks,
//       // ); //, [gud:{... uid:"D9..."}]

//       const array1 = props.resultArray2

//       // let array3 = [];
//       // if (array1.length > 1) {
//       //     array3 = array1.sort((a, b) => {
//       //     const valA = a.gud.displayname.toLowerCase();
//       //     const valB = b.gud.displayname.toLowerCase();
//       //     if (valA < valB) return -1;
//       //     if (valA > valB) return 1;
//       //     return 0;
//       //   });
//       // } else {
//       //   array3=array1
//       // }

//       let array3 = array1

//       //console.log("setUniqueData, props.users=" + JSON.stringify(props.users));
//       console.log("whichone=1,setUniqueData, props.users=" + JSON.stringify(array3));
//       //setUniqueData(props.users);
//       setUniqueData(array3);

//       // setUniqueData(array3);
//     } else if (props.whichone === 2) {
//       //const array1 = removeduplicates(props.users, props.following)
//       //alert("SeeFollowingPage.js, annotatearray called next, props.following="+JSON.stringify(props.following))
//       const array1 = props.resultArray //annotatearray(props.users, props.following); //has is following information and newlinks:yes information

//       let array3 = [];
//       if (array1.length > 1) {
//           array3 = array1.sort((a, b) => {
//           const valA = a.gud.displayname.toLowerCase();
//           const valB = b.gud.displayname.toLowerCase();
//           if (valA < valB) return -1;
//           if (valA > valB) return 1;
//           return 0;
//         });
//       } else {
//         array3=array1
//       }

//       setUniqueData(array3);
//     }
//   }, []);

//   function encrypt(text, key) {
//     return [...text]
//       .map((x, i) =>
//         (x.codePointAt() ^ (key.charCodeAt(i % key.length) % 255))
//           .toString(16)
//           .padStart(2, "0"),
//       )
//       .join("");
//   }

//       //array3[0] is id2
//       //array3[1] is id
//       //array3[2] is id2 name
//       //array3[3] says "John"
//       //array3[4] is photourl
//       //array3[5] is email for id the other page email
//       //array3[6] is email for id2
//       //array3[7] is "is following
//       //"

//    const openNewTabWithCustomTitleType = (url, type, customTitle) => {
//   const newWindow = window.open(url, type);

//   if (newWindow) {
//     // Option 1: Using addEventListener (Recommended)
//     newWindow.addEventListener('load', () => {
//       newWindow.document.title = customTitle
//     });

//     // Option 2: Using setTimeout (Fallback if load event is unreliable)
//     // setTimeout(() => {
//     //   if (newWindow && !newWindow.closed) {
//     //     newWindow.document.title = customTitle;
//     //   }
//     // }, 500);
//   }
// };

//   const otherPage = (id2, id, dn2, dn, purl, email, theemail2, isMatch) => {
//     console.log("SeeFollowingPage.js, otherPage(), id2=" + id2);
//     console.log("SeeFollowingPage.js, otherPage(), id=" + id);
//     console.log("SeeFollowingPage.js, otherPage(), dn2=" + dn2);
//     console.log("SeeFollowingPage.js, otherPage(), dn=" + dn);
//     //alert("firebase.auth().currentUser.email="+firebase.auth().currentUser.email)
//     //const z12 = encrypt(props.gud.gud.email,"125434")
//     //const z12 = props.email
//     const z12 = theemail2;
//     //alert(props.email)

//     const params = new URLSearchParams(window.location.search);

// const source =
//   params.get("source") === "shared" ||
//   (params.get("x") === "readonly" &&
//    params.get("source") !== "following")
//     ? "shared"
//     : "following";

//     const url2= baseUrl+"/dashboard?signup=0&x=readonly&id2=" +
//         id2 +
//         "&id=" +
//         id +
//          "&dn2=" +
//         dn2 +
//         "&dn=" +
//         dn +
//         "&purl=" +
//         purl +
//         "&z10=" +
//         email +
//         "&z12=" +
//         z12 +
//         "&isFollowing=" +
//         isMatch +
//         "&source="+source

//     console.log("otherPage(), url2="+url2)

//     // window.open(
//     //   //"https://urilinks.com/dashboard?signup=0&x=readonly&id2=" +
//     //   baseUrl+"/dashboard?signup=0&x=readonly&id2=" +
//     //     id2 +
//     //     "&id=" +
//     //     id +
//     //      "&dn2=" +
//     //     dn2 +
//     //     "&dn=" +
//     //     dn +
//     //     "&purl=" +
//     //     purl +
//     //     "&z10=" +
//     //     email +
//     //     "&z12=" +
//     //     z12 +
//     //     "&isFollowing=" +
//     //     isMatch,
//     //   "_blank"
//     // );

// openNewTabWithCustomTitleType(url2,"_blank","urilinks-page")

//   };

//   const otherPage2 = (id2, id, dn2, dn, purl, email, theemail2, isMatch, newlinks) => {
//     console.log("otherPage2(), id2=" + id2);
//     console.log("otherPage2(), id=" + id);
//     console.log("otherPage2(), dn2=" + dn2);
//     console.log("otherPage2(), dn=" + dn);
//     //alert("firebase.auth().currentUser.email="+firebase.auth().currentUser.email)
//     //const z12 = encrypt(props.gud.gud.email,"125434")
//     //const z12 = props.email
//     const z12 = theemail2;
//     //alert(props.email)

//     const params = new URLSearchParams(window.location.search);

// const source =
//   params.get("source") === "shared" ||
//   (params.get("x") === "readonly" &&
//    params.get("source") !== "following")
//     ? "shared"
//     : "following";

//     window.open(
//       //"https://urilinks.com/dashboard?signup=0&x=readonly&id2=" +
//       baseUrl+"/dashboard?signup=0&x=readonly&id2=" +
//         id2 +
//         "&id=" +
//         id +
//          "&dn2=" +
//         dn2 +
//         "&dn=" +
//         dn +
//         "&purl=" +
//         purl +
//         "&z10=" +
//         email +
//         "&z12=" +
//         z12 +
//          "&isFollowing=" +
//         isMatch +
//         "&newlinks=" +
//         newlinks +
//         "&source="+source,
//       "_blank"
//     );
//   };

//   const handleClick = (v,event) => {
//     //const handleClick = (v) => {
//     // Identify the clicked element
//     if (v === 1) {
//       //1 mean pressed from Header.js

//       //I need to set newlinks back to no because the person has seen the shared link
//       const clickedElement = event.target;

//       // Extract data from data attributes
//       const itemId = clickedElement.dataset.itemId;

//                         //  props.uid+
//                         //   ";" +
//                         //   item.gud.uid +
//                         //   ";" +
//                         //   props.name2 + //"id2name" + //the one who initiated the chat
//                         //   ";" +
//                         //   item.gud.displayname + //"idname" + //item.gud.displayname currently it says John, when it should say Elf2
//                         //   ";" +
//                         //   item.gud.photourl +
//                         //   ";" +
//                         //   item.gud.email +
//                         //   ";" +
//                         //   props.email +
//                         //   ";" +
//                         //   item.newlinks

//       const array3 = itemId.split(";");

//       //setitbacktono(array3[0],props.auth.uid).then(()=>{ //it is newlinks
//       //setitbacktono(props.uid, array3[1]).then(()=>{
//       setitbacktono(array3[0], array3[1]).then(()=>{

//       if (array3[0]) {
//         otherPage2(array3[0], array3[1], array3[2], array3[3], array3[4], encrypt(array3[5],"125434"), encrypt(array3[6],"125434"), array3[7], array3[8]); //array3[6] is id of person that goes on the goto page
//       }

//       }).catch((e)=>{
//         alert("SeeFollowingPage.js, setitbacktono(), something went wrong")
//       }) //array3[0] is the id of the user

//     } else if (v === 2) {
//       //2 mean pressed from LinkListFilters.js
//       const clickedElement = event.target;

//       // Extract data from data attributes
//       const itemId = clickedElement.dataset.itemId;

// /*
//   props.uid+
//                           ";" +
//                           item.gud.uid +
//                           ";" +
//                           "id2 display nam" +
//                            ";" +
//                           item.gud.displayname +
//                           ";" +
//                           item.gud.photourl +
//                           ";" +
//                           item.gud.email +
//                           ";" +
//                           props.email +
//                           ";" +
//                           item.isMatch +
//                           ";" +
//                           item.gotopageid
// */

//       const array3 = itemId.split(";");
//       //alert("handleClick(2), array3="+JSON.stringify(array3))

//       console.log("handleClick, itemId=" + itemId);

//       if (array3[0]) {
//         otherPage(array3[0], array3[1], array3[2], array3[3], array3[4], encrypt(array3[5],"125434"), encrypt(array3[6],"125434"), array3[7]); //array3[6] is id of person that goes on the goto page
//       }

//       // props.changeSortBy("others",1);

//       // props.setTextFilter("");

//       // props.sortByOthers();
//     } else {

//     }
//   };

//   const startScrollingUp4 = () => {
//     if (!!buttonRef4 === true && !!buttonRef4.current === true)
//       buttonRef4.current.click();
//     // Prevent multiple intervals
//     if (scrollInterval4.current) return;

//     scrollInterval4.current = setInterval(() => {
//       (document.getElementById("ls3") || document.createElement("div")).scrollBy({
//         top: 1, // Scroll 1 pixel each time
//         left: 0,
//         behavior: "auto",
//       });

//       if (!!document.getElementById("ls3") === true)
//         if (
//           (document.getElementById("ls3") || document.createElement("div")).scrollTop +
//             (document.getElementById("ls3") || document.createElement("div")).clientHeight >=
//           ((document.getElementById("ls3") || document.createElement("div")).scrollHeight - 2 ||
//             (document.getElementById("ls3") || document.createElement("div")).scrollHeight + 2)
//         ) {
//           if (!!buttonRef4 === true && !!buttonRef4.current === true)
//             buttonRef4.current.click();
//           if (!!scrolldownref8 === true && !!scrolldownref8.current === true)
//             scrolldownref8.current.click();
//         }
//     }, 40); // Every 20 milliseconds
//   };

//   const stopScrolling4 = () => {
//     clearInterval(scrollInterval4.current);
//     scrollInterval4.current = null;
//   };

//   const startScrollingDown4 = () => {
//     if (!!buttonRef4 === true && !!buttonRef4.current === true)
//       buttonRef4.current.click();
//     // Prevent multiple intervals
//     if (scrollInterval4.current) return;

//     scrollInterval4.current = setInterval(() => {
//       (document.getElementById("ls3") || document.createElement("div")).scrollBy({
//         top: -1, // Scroll 1 pixel each time
//         left: 0,
//         behavior: "auto",
//       });

//       // Stop automatically when reaching the top
//       if (!!document.getElementById("ls3") === true)
//         if (
//           (document.getElementById("ls3") || document.createElement("div")).scrollTop === 0 ||
//           (document.getElementById("ls3") || document.createElement("div")).scrollTop <= 2
//         ) {
//           if (!!buttonRef4 === true && !!buttonRef4.current === true)
//             buttonRef4.current.click();
//           if (!!scrollupref8 === true && !!scrollupref8.current === true)
//             scrollupref8.current.click();

//           //stopScrolling();
//         }
//     }, 40); // Every 20 milliseconds
//   };

//   const isMobile = () => {
//     const regex =
//       /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
//     return regex.test(navigator.userAgent);
//   };

//   return (
//     // <Draggable nodeRef={nodeRef}>
//     <div
//       //ref={setNodeRef}
//       className="tw-fixed tw-left-0 tw-top-0 tw-z-[99] tw-bg-[white]"

//     >
//       <div className="margin-top-1- tw-ml-[1rem]">
//         <div className="page-header-2">
//           <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
//             <h2 className="page-header__title borderRadius55">
//               <span className="tw-text-[white] tw-text-[black]">{props.whichone===1?"Link update notification(s)":"You are following"}</span>
//             </h2>
//           </div>
//         </div>
//         <div>
//           <div
//             className="margin-left-11- tw-mb-[1rem] tw-mt-[1rem]"
//             style={{ position: "sticky", top: 0, zIndex:9999 }}
//           >
//             <button
//               ref={scrollupref8}
//               title="Click the button to begin auto scroll."
//               onClick={startScrollingUp4}
//               className="button-2 tw-w-[113px]"
//             >
//               <span>ScrollUp</span>
//             </button>

//             <button
//               ref={buttonRef4}
//               title="Click the button to stop auto scroll."
//               onClick={stopScrolling4}
//               className="button-2 tw-inline-block tw-ml-[1rem]"
//             >
//               <span>Stop</span>
//             </button>

//             <button
//               ref={scrolldownref8}
//               title="Click the button to begin auto scroll."
//               onClick={startScrollingDown4}
//               className="button-2 tw-inline-block tw-ml-[1rem] tw-w-[113px]"
//             >
//               <span>ScrollDn</span>
//             </button>
//             <button
//               className={`button-2 ib ${isMobile() === false ? "margin-left-11" : "margin-top-1"} widthxpx1`}
//               onClick={() => props.handleClose3()}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//         {uniqueData.length - 1}
//         {`${uniqueData.length - 1 > 1 ? " others" : uniqueData.length === 1 ? " others" : " others"}`}
//         <div
//           id="ls3"
//           className={`content-containerht ${
//             isMobile() === true ? "widthhashtagcolumn" : "widthx1"
//           } heightx1 overflowyauto borderLightOrange overflowxhidden padding-bottom-1`}
//         >
//           {props.whichone === 1 ? (
//             <ul
//               className="liststylenone cursor-pointer interline"
//               onClick={(event) => handleClick(1,event)}
//             >
//               {uniqueData.map((item, index) => {
//                 if (props.auth.uid !== item.gud.uid) {
//                   //this removes the logged in user from the output list
//                   //no need to display the logged in user's page

//                     if (item.newlinks !== "yes") return null;
//                     else
//                       return (
//                         <li
//                           className={`${
//                             props.whichone === 1 &&
//                             item.isMatch === "is following "
//                               ? "bg-color-1 color-white-1"
//                               : "bg-color-1w color-black-3"
//                           }
//                     `}
//                           key={index}
//                           data-item-id={
//                               props.uid+
//                           ";" +
//                           item.gud.uid +
//                           ";" +
//                           props.name2 + //"id2name" + //the one who initiated the chat
//                           ";" +
//                           item.gud.displayname + //"idname" + //item.gud.displayname currently it says John, when it should say Elf2
//                           ";" +
//                           item.gud.photourl +
//                           ";" +
//                           item.gud.email +
//                           ";" +
//                           props.email +
//                           ";" +
//                           item.isMatch +
//                           ";" +
//                           item.newlinks

//                             // item.gud.uid +
//                             // ";" +
//                             // item.gud.displayname +
//                             // ";" +
//                             // item.gud.photourl +
//                             // ";" +
//                             // item.gud.email +
//                             // ";" +
//                             // props.email +
//                             // ";" +
//                             // item.newlinks
//                           }
//                         >
//                           {props.email +
//                             " " +
//                             item.isMatch +
//                             " " +
//                             item.gud.email +
//                             ", " +
//                             item.gud.displayname +
//                             ", " +
//                             item.gud.theatname}
//                         </li>
//                       );

//                 } else {
//                   return null;
//                 }
//               })}
//             </ul>
//           ) : (
//             <ul
//               className="liststylenone cursor-pointer interline"
//               onClick={() => handleClick(2)}
//             >
//               {uniqueData.map((item, index) => {
//                 if (props.auth.uid !== item.gud.uid) {
//                   //this removes the logged in user from the output list
//                   //no need to display the logged in user's page

//                     return (
//                       <li
//                         className={`${
//                           props.whichone === 2 &&
//                           item.isMatch === "is following "
//                             ? "bg-color-1 color-white-1"
//                             : "bg-color-1w color-black-3"
//                         }
//                     `}
//                         key={index}
//                         data-item-id={
//                           props.uid+
//                           ";" +
//                           item.gud.uid +
//                           ";" +
//                           firebase.auth().currentUser.email.split("@")[0]+"2" + //props.name2 + //"id2name" + //the one who initiated the chat
//                           ";" +
//                           item.gud.displayname + //"idname" + //item.gud.displayname currently it says John, when it should say Elf2
//                           ";" +
//                           item.gud.photourl +
//                           ";" +
//                           item.gud.email +
//                           ";" +
//                           props.email +
//                           ";" +
//                           item.isMatch
//                         }
//                       >
//                         {props.email +
//                           " " +
//                           item.isMatch +
//                           " " +
//                           item.gud.email +
//                           ", " +
//                           item.gud.displayname +
//                           ", " +
//                           item.gud.theatname}
//                       </li>
//                     );

//                 } else {
//                   return null;
//                 }
//               })}
//             </ul>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// const mapStateToProps = (state) => ({
//   //hashtags: state.hashtags,
//   users: state.users,
//   auth: state.auth,
//   gud: state.gud,
//   following: state.following,
//   newfollowinglinks: state.newfollowinglinks,
// });

// const mapDispatchToProps = (dispatch) => ({
//   setTextFilter: (text) => dispatch(setTextFilter(text)),
//   sortByOthers: () => dispatch(sortByOthers()),
// });

// export default withRouter(
//   connect(mapStateToProps, mapDispatchToProps)(SeeFollowingPage),
// );
