import React, { useEffect, useState, useRef } from "react";

import { connect } from "react-redux";
import { withRouter } from "react-router-dom";

import { setTextFilter, sortByHashTag } from "../actions/filters";

import InfiniteScrollNewHashtags from "./InfiniteScrollNewHashtags";

export const SeeHashTagsPage = (props) => {
  const [uniqueData, setUniqueData] = useState([]);

  const scrollInterval4 = useRef(null);

  const buttonRef4 = useRef(null);

  const scrolldownref8 = useRef(null);

  const scrollupref8 = useRef(null);

  /*
   * Build the displayed list
   * whenever Redux hashtags change.
   */
  useEffect(() => {
    console.log(
      "SeeHashTagsPage props.hashtags=",
      JSON.stringify(props.hashtags),
    );

    if (!Array.isArray(props.hashtags)) {
      setUniqueData([]);

      return;
    }

    const hashtags = [...props.hashtags];

    hashtags.sort((a, b) => {
      const valA = (a.matchesstring || "").toLowerCase();

      const valB = (b.matchesstring || "").toLowerCase();

      if (valA < valB) {
        return -1;
      }

      if (valA > valB) {
        return 1;
      }

      return 0;
    });

    setUniqueData(hashtags);
  }, [props.hashtags]);

  /*
   * Clicking a hashtag automatically
   * starts a hashtag search.
   */
  const handleClick = (event) => {
    const clickedElement = event.target;

    const listItem = clickedElement.closest("[data-item-id]");

    if (!listItem) {
      return;
    }

    const itemId = listItem.dataset.itemId;

    console.log(
  "CLICKED HASHTAG ORIGINAL DATA =",JSON.stringify(
  props.hashtags.filter((item) => {
    return (
      item &&
      JSON.stringify(item)
        .toLowerCase()
        .includes(itemId.toLowerCase())
    );
  }))
);

    if (!itemId) {
      return;
    }

    /*
     * Find the complete hashtag object.
     *
     * Example:
     *
     * {
     *   matchesstring: "#love",
     *   count: 3
     * }
     */
    const item = uniqueData.find(
      (hashtag) => hashtag && hashtag.matchesstring === itemId,
    );

    /*
     * Save item.count so the component
     * that searches the links knows
     * exactly how many links it should find.
     */
    if (item && item.count !== undefined) {
      window.sessionStorage.setItem("hashtagExpectedCount", String(item.count));

      window.sessionStorage.setItem("hashtagSearchTerm", itemId);

      console.log("HASHTAG CLICKED =", itemId);

      console.log("EXPECTED LINK COUNT =", item.count);
    } else {
      /*
       * Safety:
       * do not leave an old count behind.
       */
      window.sessionStorage.removeItem("hashtagExpectedCount");

      window.sessionStorage.removeItem("hashtagSearchTerm");
    }

    /*
     * Put the clicked hashtag
     * in the search box.
     */
    const termElement = window.document.getElementById("termid");

    if (termElement) {
      termElement.value = itemId;
    }

    /*
     * Change search mode
     * to hashtag.
     */
    const modeElement = window.document.getElementById("mode");

    if (modeElement) {
      modeElement.value = "hashtag";

      modeElement.dispatchEvent(
        new Event("change", {
          bubbles: true,
        }),
      );
    }

    /*
     * Update Redux.
     */
    if (typeof props.changeSortBy === "function") {
      props.changeSortBy("hashtag", 1);
    }

    props.setTextFilter(itemId);

    /*
     * Let the mode change finish
     * and then run the search.
     */
    setTimeout(() => {
      if (typeof props.search === "function") {
        //props.search();
        props.search(itemId);
      }
    }, 0);
  };
  // const handleClick = (
  //   event
  // ) => {

  //   const clickedElement =
  //     event.target;

  //   const listItem =
  //     clickedElement.closest(
  //       "[data-item-id]"
  //     );

  //   if (
  //     !listItem
  //   ) {

  //     return;

  //   }

  //   const itemId =
  //     listItem.dataset.itemId;

  //   if (
  //     !itemId
  //   ) {

  //     return;

  //   }

  //   /*
  //    * Put the clicked hashtag
  //    * in the search box.
  //    */
  //   const termElement =
  //     window.document
  //       .getElementById(
  //         "termid"
  //       );

  //   if (
  //     termElement
  //   ) {

  //     termElement.value =
  //       itemId;

  //   }

  //   /*
  //    * Change the search mode
  //    * to hashtag.
  //    */
  //   const modeElement =
  //     window.document
  //       .getElementById(
  //         "mode"
  //       );

  //   if (
  //     modeElement
  //   ) {

  //     modeElement.value =
  //       "hashtag";

  //     modeElement.dispatchEvent(
  //       new Event(
  //         "change",
  //         {
  //           bubbles:
  //             true,
  //         }
  //       )
  //     );

  //   }

  //   /*
  //    * Update the Redux search
  //    * settings.
  //    */
  //   if (
  //     typeof props.changeSortBy ===
  //     "function"
  //   ) {

  //     props.changeSortBy(
  //       "hashtag",
  //       1
  //     );

  //   }

  //   props.setTextFilter(
  //     itemId
  //   );

  //   /*
  //    * Let the mode change finish,
  //    * then automatically run search.
  //    */
  //   setTimeout(
  //     () => {

  //       if (
  //         typeof props.search ===
  //         "function"
  //       ) {

  //         props.search();

  //       }

  //     },
  //     0
  //   );

  // };

  const startScrollingUp4 = () => {
    if (buttonRef4.current) {
      buttonRef4.current.click();
    }

    if (scrollInterval4.current) {
      return;
    }

    scrollInterval4.current = setInterval(() => {
      const element = document.getElementById("ls3");

      if (!element) {
        return;
      }

      element.scrollBy({
        top: 1,

        left: 0,

        behavior: "auto",
      });

      if (
        element.scrollTop + element.clientHeight >=
        element.scrollHeight - 2
      ) {
        if (buttonRef4.current) {
          buttonRef4.current.click();
        }

        if (scrolldownref8.current) {
          scrolldownref8.current.click();
        }
      }
    }, 40);
  };

  const stopScrolling4 = () => {
    clearInterval(scrollInterval4.current);

    scrollInterval4.current = null;
  };

  const startScrollingDown4 = () => {
    if (buttonRef4.current) {
      buttonRef4.current.click();
    }

    if (scrollInterval4.current) {
      return;
    }

    scrollInterval4.current = setInterval(() => {
      const element = document.getElementById("ls3");

      if (!element) {
        return;
      }

      element.scrollBy({
        top: -1,

        left: 0,

        behavior: "auto",
      });

      if (element.scrollTop <= 2) {
        if (buttonRef4.current) {
          buttonRef4.current.click();
        }

        if (scrollupref8.current) {
          scrollupref8.current.click();
        }
      }
    }, 40);
  };

  /*
   * Stop auto scrolling if
   * the component closes.
   */
  useEffect(() => {
    return () => {
      if (scrollInterval4.current) {
        clearInterval(scrollInterval4.current);
      }
    };
  }, []);

  const isMobile = () => {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

    return regex.test(navigator.userAgent);
  };

  console.log(
  "BALLOON ART DATA =",JSON.stringify(
  uniqueData.filter(
    (item) =>
      item &&
      JSON.stringify(item).toLowerCase().includes("balloonart")
  )
));

  console.log(
  "BALLOON ART ORIGINAL COUNTS =",JSON.stringify(
  uniqueData
    .filter(
      (item) =>
        item &&
        item.matchesstring &&
        item.matchesstring.trim().toLowerCase() === "#balloonart"
    )
    .map((item) => ({
      hashtag: item.matchesstring,
      count: item.count,
    })))
);

   const combinedHashtags = Array.from(
  uniqueData.reduce((map, item) => {
    if (!item || !item.matchesstring) return map;

    const key = item.matchesstring.trim().toLowerCase();

    if (map.has(key)) {
      const existing = map.get(key);

      //existing.count += Number(item.count) || 0;
      existing.count += 1;
    } else {
      map.set(key, {
        ...item,
        matchesstring: item.matchesstring.trim(),
        //count: Number(item.count) || 0,
        count:1,
      });
    }

    return map;
  }, new Map()).values()
);

  return (
    <div
      className="position-absolute- z-index99- tw-bg-[white]"
      // style={{
      //   width: "420px",
      //   height: "700px",

      //   /*
      //    * Changed from scroll to hidden.
      //    * This removes the OUTER
      //    * scrollbar.
      //    */
      //   overflowY: "hidden",

      //   overflowX: "hidden",

      //   boxSizing: "border-box",

      //   border: "1px solid #f0a060",
      // }}





        style={{
    width: "100%",
    maxWidth: "100%",
     marginLeft: "-1rem",
    paddingLeft: "0",
    boxSizing: "border-box",
    overflowX: "hidden",
  }}
    >
      <InfiniteScrollNewHashtags uid={props.auth.uid} />

      <div className="margin-top-1- tw-ml-[1rem]">
        <div className="page-header-2">
          <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
            <h2 className="page-header__title borderRadius55">
              <span className="text-black"
              title="click on a hashtag and see results"
              style={{fontSize:"1rem"}}
              >Hashtags Menu</span>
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
              title="Scroll Up"
              onClick={startScrollingUp4}
              className="button-2 widthxpx1-"
            >
              <span>Up</span>
            </button>

            <button
              ref={scrolldownref8}
              title="Scroll Down."
              onClick={startScrollingDown4}
              className="button-2 tw-inline-block tw-ml-[1rem] widthxpx1-"
            >
              <span>Dn</span>
            </button>

              <button
              ref={buttonRef4}
              title="Stop Scroll."
              onClick={stopScrolling4}
              className="button-2 tw-inline-block tw-ml-[1rem]"
            >
              <span>Stop</span>
            </button>

            <button
              className={`button-2 ib ${
                isMobile() === false ? "margin-left-11" : "margin-top-1"
              } widthxpx1-`}
              onClick={props.handleClose3}
              title="Close"
            >
              Close
            </button>
          </div>
        </div>

        {combinedHashtags.length}

        {`${combinedHashtags.length === 1 ? " hashtag" : " hashtags"}`}

        <div
          id="ls3"
          className={`content-containerht ${
            isMobile() === true ? "widthhashtagcolumn" : "widthx1- width100-"
          } borderLightOrange padding-bottom-1`}
          style={{
            width: "100%",

            /*
             * Changed from 300px
             * to 450px.
             */
            height: "450px",

            /*
             * Keep this scrollbar.
             * This is the hashtag
             * list scrollbar.
             */
            overflowY: "scroll",

            overflowX: "hidden",

            boxSizing: "border-box",
          }}
        >
          <div className="liststylenone cursor-pointer" 
           style={{
            marginTop: "0",
            marginBottom: "0",
            paddingTop: "0",
            marginLeft: "1rem"
          }}
          onClick={handleClick}>
            {combinedHashtags.map(
              (item, index) =>
                !!item &&
                !!item.matchesstring && (
                  <div
                    //key={item.matchesstring || index}
                    key={`${item.matchesstring}-${index}`}
                    data-item-id={item.matchesstring}
                      style={{
                        maxWidth: "100%",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                      title={item.matchesstring}
                  >
                    {item.matchesstring}

                    {" ("}

                    {item.count}

                    {")"}
                  </div>
                ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  hashtags: state.hashtags,

  auth: state.auth,
});

const mapDispatchToProps = (dispatch) => ({
  setTextFilter: (text) => dispatch(setTextFilter(text)),

  sortByHashTag: () => dispatch(sortByHashTag()),
});

export default withRouter(
  connect(mapStateToProps, mapDispatchToProps)(SeeHashTagsPage),
);

// import React, {
//   useEffect,
//   useState,
//   useRef,
// } from "react";

// import { connect } from "react-redux";
// import { withRouter } from "react-router-dom";

// import {
//   setTextFilter,
//   sortByHashTag,
// } from "../actions/filters";

// import InfiniteScrollNewHashtags
//   from "./InfiniteScrollNewHashtags";

// export const SeeHashTagsPage = (
//   props
// ) => {

//   const [
//     uniqueData,
//     setUniqueData,
//   ] = useState([]);

//   const scrollInterval4 =
//     useRef(null);

//   const buttonRef4 =
//     useRef(null);

//   const scrolldownref8 =
//     useRef(null);

//   const scrollupref8 =
//     useRef(null);

//   /*
//    * Build the displayed list
//    * whenever Redux hashtags change.
//    */
//   useEffect(() => {

//     console.log(
//       "SeeHashTagsPage props.hashtags=",
//       JSON.stringify(
//         props.hashtags
//       )
//     );

//     if (
//       !Array.isArray(
//         props.hashtags
//       )
//     ) {

//       setUniqueData(
//         []
//       );

//       return;

//     }

//     const hashtags =
//       [
//         ...props.hashtags,
//       ];

//     hashtags.sort(
//       (a, b) => {

//         const valA =
//           (
//             a.matchesstring ||
//             ""
//           ).toLowerCase();

//         const valB =
//           (
//             b.matchesstring ||
//             ""
//           ).toLowerCase();

//         if (
//           valA <
//           valB
//         ) {

//           return -1;

//         }

//         if (
//           valA >
//           valB
//         ) {

//           return 1;

//         }

//         return 0;

//       }
//     );

//     setUniqueData(
//       hashtags
//     );

//   }, [
//     props.hashtags,
//   ]);

//   /*
//    * Clicking a hashtag automatically
//    * starts a hashtag search.
//    */
//   const handleClick = (
//     event
//   ) => {

//     const clickedElement =
//       event.target;

//     const listItem =
//       clickedElement.closest(
//         "[data-item-id]"
//       );

//     if (
//       !listItem
//     ) {

//       return;

//     }

//     const itemId =
//       listItem.dataset.itemId;

//     if (
//       !itemId
//     ) {

//       return;

//     }

//     /*
//      * Put the clicked hashtag
//      * in the search box.
//      */
//     const termElement =
//       window.document
//         .getElementById(
//           "termid"
//         );

//     if (
//       termElement
//     ) {

//       termElement.value =
//         itemId;

//     }

//     /*
//      * Change the search mode
//      * to hashtag.
//      */
//     const modeElement =
//       window.document
//         .getElementById(
//           "mode"
//         );

//     if (
//       modeElement
//     ) {

//       modeElement.value =
//         "hashtag";

//       modeElement.dispatchEvent(
//         new Event(
//           "change",
//           {
//             bubbles:
//               true,
//           }
//         )
//       );

//     }

//     /*
//      * Update the Redux search
//      * settings.
//      */
//     if (
//       typeof props.changeSortBy ===
//       "function"
//     ) {

//       props.changeSortBy(
//         "hashtag",
//         1
//       );

//     }

//     props.setTextFilter(
//       itemId
//     );

//     /*
//      * Let the mode change finish,
//      * then automatically run search.
//      */
//     setTimeout(
//       () => {

//         if (
//           typeof props.search ===
//           "function"
//         ) {

//           props.search();

//         }

//       },
//       0
//     );

//   };

//   const startScrollingUp4 =
//     () => {

//       if (
//         buttonRef4.current
//       ) {

//         buttonRef4.current.click();

//       }

//       if (
//         scrollInterval4.current
//       ) {

//         return;

//       }

//       scrollInterval4.current =
//         setInterval(
//           () => {

//             const element =
//               document.getElementById(
//                 "ls3"
//               );

//             if (
//               !element
//             ) {

//               return;

//             }

//             element.scrollBy({

//               top: 1,

//               left: 0,

//               behavior:
//                 "auto",

//             });

//             if (
//               element.scrollTop +
//                 element.clientHeight >=
//               element.scrollHeight -
//                 2
//             ) {

//               if (
//                 buttonRef4.current
//               ) {

//                 buttonRef4.current.click();

//               }

//               if (
//                 scrolldownref8.current
//               ) {

//                 scrolldownref8.current.click();

//               }

//             }

//           },
//           40
//         );

//     };

//   const stopScrolling4 =
//     () => {

//       clearInterval(
//         scrollInterval4.current
//       );

//       scrollInterval4.current =
//         null;

//     };

//   const startScrollingDown4 =
//     () => {

//       if (
//         buttonRef4.current
//       ) {

//         buttonRef4.current.click();

//       }

//       if (
//         scrollInterval4.current
//       ) {

//         return;

//       }

//       scrollInterval4.current =
//         setInterval(
//           () => {

//             const element =
//               document.getElementById(
//                 "ls3"
//               );

//             if (
//               !element
//             ) {

//               return;

//             }

//             element.scrollBy({

//               top: -1,

//               left: 0,

//               behavior:
//                 "auto",

//             });

//             if (
//               element.scrollTop <=
//               2
//             ) {

//               if (
//                 buttonRef4.current
//               ) {

//                 buttonRef4.current.click();

//               }

//               if (
//                 scrollupref8.current
//               ) {

//                 scrollupref8.current.click();

//               }

//             }

//           },
//           40
//         );

//     };

//   /*
//    * Stop auto scrolling if
//    * the component closes.
//    */
//   useEffect(() => {

//     return () => {

//       if (
//         scrollInterval4.current
//       ) {

//         clearInterval(
//           scrollInterval4.current
//         );

//       }

//     };

//   }, []);

//   const isMobile =
//     () => {

//       const regex =
//         /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

//       return regex.test(
//         navigator.userAgent
//       );

//     };

//   return (

//     <div
//       className=
//         "position-absolute z-index99 opaque100"

//         style={{
//   width: "420px",
//   height: "700px",
//   overflowY: "scroll",
//   overflowX: "hidden",
//   boxSizing: "border-box",
//   border: "1px solid #f0a060"
// }}
//     >

//       <InfiniteScrollNewHashtags
//         uid={
//           props.auth.uid
//         }
//       />

//       <div
//         className=
//           "margin-top-1- margin-left-11"
//       >

//         <div
//           className=
//             "page-header-2"
//         >

//           <div
//             className=
//               "content-container"
//           >

//             <h2
//               className=
//                 "page-header__title borderRadius55"
//             >

//               <span
//                 className=
//                   "color-purple color-black-2"
//               >

//                 Hashtags

//               </span>

//             </h2>

//           </div>

//         </div>

//         <div>

//           <div
//             className=
//               "margin-left-11- margin-bottom-1 margin-top-1"

//             style={{

//               position:
//                 "sticky",

//               top: 0,

//             }}
//           >

//             <button
//               ref={
//                 scrollupref8
//               }

//               title=
//                 "Click the button to begin auto scroll."

//               onClick={
//                 startScrollingUp4
//               }

//               className=
//                 "button-2 widthxpx1"
//             >

//               <span>
//                 ScrollUp
//               </span>

//             </button>

//             <button
//               ref={
//                 buttonRef4
//               }

//               title=
//                 "Click the button to stop auto scroll."

//               onClick={
//                 stopScrolling4
//               }

//               className=
//                 "button-2 ib margin-left-11"
//             >

//               <span>
//                 Stop
//               </span>

//             </button>

//             <button
//               ref={
//                 scrolldownref8
//               }

//               title=
//                 "Click the button to begin auto scroll."

//               onClick={
//                 startScrollingDown4
//               }

//               className=
//                 "button-2 ib margin-left-11 widthxpx1"
//             >

//               <span>
//                 ScrollDn
//               </span>

//             </button>

//             <button
//               className={`button-2 ib ${
//                 isMobile() ===
//                 false
//                   ? "margin-left-11"
//                   : "margin-top-1"
//               } widthxpx1`}

//               onClick={
//                 props.handleClose3
//               }
//             >

//               Close

//             </button>

//           </div>

//         </div>

//         {uniqueData.length}

//         {`${
//           uniqueData.length ===
//           1
//             ? " hashtag"
//             : " hashtags"
//         }`}

//         <div
//           id="ls3"

//           className={`content-containerht ${
//             isMobile() ===
//             true
//               ? "widthhashtagcolumn"
//               : "widthx1"
//           } borderLightOrange padding-bottom-1`}

//           style={{

//             width:
//               "100%",

//             height:
//               "300px",

//             overflowY:
//               "scroll",

//             overflowX:
//               "hidden",

//             boxSizing:
//               "border-box",

//           }}
//         >

//           <ul
//             className=
//               "liststylenone cursor-pointer"

//             onClick={
//               handleClick
//             }
//           >

//             {uniqueData.map(
//               (
//                 item,
//                 index
//               ) =>

//                 !!item &&
//                 !!item.matchesstring && (

//                   <li
//                     key={
//                       item.matchesstring ||
//                       index
//                     }

//                     data-item-id={
//                       item.matchesstring
//                     }
//                   >

//                     {
//                       item.matchesstring
//                     }

//                     {" ("}

//                     {
//                       item.count
//                     }

//                     {")"}

//                   </li>

//                 )

//             )}

//           </ul>

//         </div>

//       </div>

//     </div>

//   );

// };

// const mapStateToProps = (
//   state
// ) => ({

//   hashtags:
//     state.hashtags,

//   auth:
//     state.auth,

// });

// const mapDispatchToProps = (
//   dispatch
// ) => ({

//   setTextFilter:
//     (
//       text
//     ) =>
//       dispatch(
//         setTextFilter(
//           text
//         )
//       ),

//   sortByHashTag:
//     () =>
//       dispatch(
//         sortByHashTag()
//       ),

// });

// export default withRouter(

//   connect(
//     mapStateToProps,
//     mapDispatchToProps
//   )(
//     SeeHashTagsPage
//   )

// );
