import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import OnlineStatus2 from "./OnlineStatus2";
import { connect } from "react-redux";
import { withRouter } from "react-router-dom";

import firebase from "firebase/app";
import "firebase/database";

const PAGE_SIZE = 20;

const FollowersContainer = (props) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);
  const scrollRef = useRef(null);

  const lastDisplayNameRef = useRef(null);
  const lastUidRef = useRef(null);

  const [currentUser, setCurrentUser] = useState(null);

  /*
    Build a Set containing only
    the UIDs of people following me.
  */
  const followerUidSet = useMemo(() => {
    return new Set(
      (props.follower || []).map((follower) => {
        return follower.uid;
      })
    );
  }, [props.follower]);


  const loadUsers = async () => {
    if (loading || !hasMore) {
      return;
    }

    setLoading(true);

    try {
      let query = firebase
        .database()
        .ref("users")
        .orderByChild("gud/gud/displayname");

      if (lastDisplayNameRef.current === null) {
        query = query.limitToFirst(
          PAGE_SIZE + 1
        );
      } else {
        query = query
          .startAt(
            lastDisplayNameRef.current,
            lastUidRef.current
          )
          .limitToFirst(
            PAGE_SIZE + 1
          );
      }

      const snapshot =
        await query.once("value");

      const rawUsers = [];

      snapshot.forEach(
        (childSnapshot) => {

          const uid =
            childSnapshot.key;

          const userData =
            childSnapshot.val();

          /*
            startAt() includes the
            previous record again.
          */
          if (
            lastUidRef.current !== null &&
            uid === lastUidRef.current
          ) {
            return;
          }

          rawUsers.push({
            uid: uid,
            userData: userData,
          });
        }
      );


      const moreAvailable =
        rawUsers.length > PAGE_SIZE;


      const pageRecords =
        rawUsers.slice(
          0,
          PAGE_SIZE
        );


      const pageUsers = [];


      pageRecords.forEach(
        (record) => {

          const uid =
            record.uid;

          const userData =
            record.userData || {};


          /*
            Do not display myself.
          */
          if (uid === props.uid) {
            return;
          }


          /*
            IMPORTANT:

            Skip every user who
            is not following me.
          */
          if (
            !followerUidSet.has(uid)
          ) {
            return;
          }


          const gud =
            userData.gud &&
            userData.gud.gud
              ? userData.gud.gud
              : userData.gud || {};


          const displayName =
            gud.displayname || "";


          const photoUrl =
            gud.photourl ||
            "/default-profile.png";


          const email =
            gud.email || "";


          pageUsers.push({

            gud: {
              ...gud,
              uid: uid,
            },

            displayName:
              displayName,

            photoUrl:
              photoUrl,

            email:
              email,

            isFollower:
              true,

            isMatch:
              "is follower",

          });

        }
      );


      /*
        Cursor must be based on
        pageRecords, not pageUsers.

        pageUsers contains only
        followers.
      */
      if (
        pageRecords.length > 0
      ) {

        const lastRecord =
          pageRecords[
            pageRecords.length - 1
          ];


        const lastUserData =
          lastRecord.userData || {};


        const lastGud =
          lastUserData.gud &&
          lastUserData.gud.gud
            ? lastUserData.gud.gud
            : lastUserData.gud || {};


        lastDisplayNameRef.current =
          lastGud.displayname || "";


        lastUidRef.current =
          lastRecord.uid;

      }


      setUsers(
        (previousUsers) => {

          return [
            ...previousUsers,
            ...pageUsers,
          ];

        }
      );


      setHasMore(
        moreAvailable
      );

    } catch (error) {

      console.log(
        "Error loading followers:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
        const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
          setCurrentUser(user);
        });
    
        return () => {
          unsubscribe();
        };
      }, []);
  


  /*
    Reload when the follower list
    becomes available or changes.
  */
  useEffect(() => {

    setUsers([]);

    lastDisplayNameRef.current =
      null;

    lastUidRef.current =
      null;

    setHasMore(true);


    if (
      followerUidSet.size > 0
    ) {
      loadUsers();
    }

  }, [followerUidSet]);

 /*
    Infinite scroll.
  */
  useEffect(() => {

    const loader =
      loaderRef.current;

    const scrollContainer =
      scrollRef.current;


    if (
      !loader ||
      !scrollContainer
    ) {
      return;
    }


    const observer =
      new IntersectionObserver(
        (entries) => {

          if (
            entries[0].isIntersecting &&
            !loading &&
            hasMore
          ) {

            loadUsers();

          }

        },
        {
          root: scrollContainer,
          rootMargin: "100px",
          threshold: 0,
        }
      );


    observer.observe(loader);


    return () => {
      observer.disconnect();
    };

  }, [
    loading,
    hasMore,
    followerUidSet,
  ]);


  // Match the height of the working following list when available.
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const followingContainer = document.querySelector(
      ".scrollable-div1 .scrollable-div3"
    );

    const updateScrollHeight = () => {
      const top = scrollContainer.getBoundingClientRect().top;
      const availableHeight = Math.max(0, window.innerHeight - top - 16);
      const followingHeight = followingContainer
        ? followingContainer.clientHeight
        : 0;

      // scrollContainer.style.maxHeight = `${
      //   followingHeight > 0
      //     ? Math.min(followingHeight, availableHeight)
      //     : availableHeight
      // }px`;

          scrollContainer.style.height = `${
             followingHeight > 0
              ? followingHeight
              : availableHeight
          }px`;

          scrollContainer.style.maxHeight = scrollContainer.style.height;


    };

    updateScrollHeight();
    window.addEventListener("resize", updateScrollHeight);

    const resizeObserver =
      typeof ResizeObserver !== "undefined" && followingContainer
        ? new ResizeObserver(updateScrollHeight)
        : null;

    if (resizeObserver) resizeObserver.observe(followingContainer);

    return () => {
      window.removeEventListener("resize", updateScrollHeight);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  // Temporary test followers for vertical scrolling.
  // Change 20 to 0 to disable test followers.
  const testUsers = []; // Test users disabled.

  /*
  const testUsers = Array.from({ length: 20 }, (_, i) => ({
    gud: {
      uid: `test-follower-${i + 1}`,
      displayname: `Test User ${i + 1}`,
    },
    displayName: `Test User ${i + 1}`,
    photoUrl: "/default-profile.png",
    email: `TestUser${i + 1}@example.com`,
    isFollower: true,
    isMatch: "is follower",
    isTestUser: true,
  }));
  */

  return (
    <div>

      <div
        ref={scrollRef}
        className="scrollable-div3"
        style={{
          overflowY: "auto",
          minHeight: 0,
          scrollbarWidth: "auto",
        }}
      >

        <div className="liststylenone- cursor-pointer interline tw-mt-[0px]">

          {[...users, ...testUsers].map((item) => {

            if (
              props.auth.uid !==
              item.gud.uid
            ) {

            return (

                <div
                  key={item.gud.uid}

                  onClick={(event) => {
                    if (!item.isTestUser) {
                      props.handleClick3(2, event);
                    }
                  }}

                  className="
                    tw-bg-[rgba(219,87,5,1)]
                    tw-text-[white]
                    tw-flex tw-flex-row tw-items-center tw-flex-wrap
                    tw-pl-[1rem]
                    tw-mb-[0.5rem]
                    tw-pt-[0.5rem] tw-pb-[0.5rem]
                  "

                  data-item-id={
                    props.uid +
                    ";" +
                    item.gud.uid +
                    ";" +
                    // (
                    //   props.theuser
                    //     ? props.theuser.displayName
                    //     : "name"
                    // ) +
                    // ";" +
                     (currentUser && currentUser.email
                      ? currentUser.email.split("@")[0]
                      : "ttjohninvest4") +
                        ";" +
                    item.displayName +
                    ";" +
                    item.photoUrl +
                    ";" +
                    item.email +
                    ";" +
                    // (
                    //   props.theuser
                    //     ? props.theuser.email
                    //     : "ph@ph.com"
                    // ) +
                    // ";" +
                     (currentUser && currentUser.email
                      ? currentUser.email
                      : "ttjohninvest@gmail.com") +
                        ";" +
                    item.isMatch +
                    ";" +
                    "" +
                    ";" +
                    (!currentUser?"yes":"no")
                  }
                >

                  <img
                    src={item.photoUrl}
                    width="42"
                    height="42"

                    className="
                      borderRadius50-
                      circular-img-
                    "

                    style={{
                      borderRadius:
                        "50%",
                    }}

                    onError={(e) => {

                      e.currentTarget.onerror =
                        null;

                      e.currentTarget.src =
                        "/default-profile.png";

                    }}
                  />


                  <span
                    className="
                      tw-ml-[1rem]
                      ip
                      flexrowtt0-
                    "

                    title="
                      Open his or her page
                      and see links or
                      request chat with
                      the person that is
                      following me.
                    "
                  >

                    {item.displayName}


                    <span>

                      <span className="ip-">

                        {" "} - Follower

                      </span>


                      <span className="ip-">

                        {!item.isTestUser && (
                          <OnlineStatus2 userId={item.gud.uid} />
                        )}

                      </span>

                    </span>

                  </span>

                </div>

              )

            } else {

              return null;

            }

          })}


          {hasMore && (

            <div
              ref={loaderRef}

              style={{
                height: "30px",
              }}
            />

          )}


          {loading && (

            <div className="tw-pt-[0.5rem] tw-pb-[0.5rem]">

              Loading...

            </div>

          )}

        </div>

      </div>

    </div>
  );
};


const mapStateToProps = (state) => ({
  auth: state.auth,
});


export default withRouter(
  connect(
    mapStateToProps,
    undefined
  )(
    FollowersContainer
  )
);

























// import React, {
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";

// import OnlineStatus2 from "./OnlineStatus2";
// import { connect } from "react-redux";
// import { withRouter } from "react-router-dom";

// import firebase from "firebase/app";
// import "firebase/database";

// const PAGE_SIZE = 20;

// const FollowersContainer = (props) => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);

//   const loaderRef = useRef(null);
//   const scrollRef = useRef(null);

//   const lastDisplayNameRef = useRef(null);
//   const lastUidRef = useRef(null);

//   const [currentUser, setCurrentUser] = useState(null);

//   /*
//     Build a Set containing only
//     the UIDs of people following me.
//   */
//   const followerUidSet = useMemo(() => {
//     return new Set(
//       (props.follower || []).map((follower) => {
//         return follower.uid;
//       })
//     );
//   }, [props.follower]);


//   const loadUsers = async () => {
//     if (loading || !hasMore) {
//       return;
//     }

//     setLoading(true);

//     try {
//       let query = firebase
//         .database()
//         .ref("users")
//         .orderByChild("gud/gud/displayname");

//       if (lastDisplayNameRef.current === null) {
//         query = query.limitToFirst(
//           PAGE_SIZE + 1
//         );
//       } else {
//         query = query
//           .startAt(
//             lastDisplayNameRef.current,
//             lastUidRef.current
//           )
//           .limitToFirst(
//             PAGE_SIZE + 1
//           );
//       }

//       const snapshot =
//         await query.once("value");

//       const rawUsers = [];

//       snapshot.forEach(
//         (childSnapshot) => {

//           const uid =
//             childSnapshot.key;

//           const userData =
//             childSnapshot.val();

//           /*
//             startAt() includes the
//             previous record again.
//           */
//           if (
//             lastUidRef.current !== null &&
//             uid === lastUidRef.current
//           ) {
//             return;
//           }

//           rawUsers.push({
//             uid: uid,
//             userData: userData,
//           });
//         }
//       );


//       const moreAvailable =
//         rawUsers.length > PAGE_SIZE;


//       const pageRecords =
//         rawUsers.slice(
//           0,
//           PAGE_SIZE
//         );


//       const pageUsers = [];


//       pageRecords.forEach(
//         (record) => {

//           const uid =
//             record.uid;

//           const userData =
//             record.userData || {};


//           /*
//             Do not display myself.
//           */
//           if (uid === props.uid) {
//             return;
//           }


//           /*
//             IMPORTANT:

//             Skip every user who
//             is not following me.
//           */
//           if (
//             !followerUidSet.has(uid)
//           ) {
//             return;
//           }


//           const gud =
//             userData.gud &&
//             userData.gud.gud
//               ? userData.gud.gud
//               : userData.gud || {};


//           const displayName =
//             gud.displayname || "";


//           const photoUrl =
//             gud.photourl ||
//             "/default-profile.png";


//           const email =
//             gud.email || "";


//           pageUsers.push({

//             gud: {
//               ...gud,
//               uid: uid,
//             },

//             displayName:
//               displayName,

//             photoUrl:
//               photoUrl,

//             email:
//               email,

//             isFollower:
//               true,

//             isMatch:
//               "is follower",

//           });

//         }
//       );


//       /*
//         Cursor must be based on
//         pageRecords, not pageUsers.

//         pageUsers contains only
//         followers.
//       */
//       if (
//         pageRecords.length > 0
//       ) {

//         const lastRecord =
//           pageRecords[
//             pageRecords.length - 1
//           ];


//         const lastUserData =
//           lastRecord.userData || {};


//         const lastGud =
//           lastUserData.gud &&
//           lastUserData.gud.gud
//             ? lastUserData.gud.gud
//             : lastUserData.gud || {};


//         lastDisplayNameRef.current =
//           lastGud.displayname || "";


//         lastUidRef.current =
//           lastRecord.uid;

//       }


//       setUsers(
//         (previousUsers) => {

//           return [
//             ...previousUsers,
//             ...pageUsers,
//           ];

//         }
//       );


//       setHasMore(
//         moreAvailable
//       );

//     } catch (error) {

//       console.log(
//         "Error loading followers:",
//         error
//       );

//     } finally {

//       setLoading(false);

//     }
//   };

//   useEffect(() => {
//         const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
//           setCurrentUser(user);
//         });
    
//         return () => {
//           unsubscribe();
//         };
//       }, []);
  


//   /*
//     Reload when the follower list
//     becomes available or changes.
//   */
//   useEffect(() => {

//     setUsers([]);

//     lastDisplayNameRef.current =
//       null;

//     lastUidRef.current =
//       null;

//     setHasMore(true);


//     if (
//       followerUidSet.size > 0
//     ) {
//       loadUsers();
//     }

//   }, [followerUidSet]);


//   /*
//     Infinite scroll.
//   */
//   useEffect(() => {

//     const loader =
//       loaderRef.current;

//     const scrollContainer =
//       scrollRef.current;


//     if (
//       !loader ||
//       !scrollContainer
//     ) {
//       return;
//     }


//     const observer =
//       new IntersectionObserver(
//         (entries) => {

//           if (
//             entries[0].isIntersecting &&
//             !loading &&
//             hasMore
//           ) {

//             loadUsers();

//           }

//         },
//         {
//           root: scrollContainer,
//           rootMargin: "100px",
//           threshold: 0,
//         }
//       );


//     observer.observe(loader);


//     return () => {
//       observer.disconnect();
//     };

//   }, [
//     loading,
//     hasMore,
//     followerUidSet,
//   ]);


//   return (
//     <div>

//       <div
//         ref={scrollRef}
//         className="scrollable-div3"
//       >

//         <div className="liststylenone- cursor-pointer interline tw-mt-[0px]">

//           {users.map((item) => {

//             if (
//               props.auth.uid !==
//               item.gud.uid
//             ) {

//             return (

//                 <div
//                   key={item.gud.uid}

//                   onClick={(event) =>
//                     props.handleClick3(
//                       2,
//                       event
//                     )
//                   }

//                   className="
//                     tw-bg-[rgba(219,87,5,1)]
//                     tw-text-[white]
//                     tw-flex tw-flex-row tw-items-center tw-flex-wrap
//                     tw-pl-[1rem]
//                     tw-mb-[0.5rem]
//                     tw-pt-[0.5rem] tw-pb-[0.5rem]
//                   "

//                   data-item-id={
//                     props.uid +
//                     ";" +
//                     item.gud.uid +
//                     ";" +
//                     // (
//                     //   props.theuser
//                     //     ? props.theuser.displayName
//                     //     : "name"
//                     // ) +
//                     // ";" +
//                      (currentUser && currentUser.email
//                       ? currentUser.email.split("@")[0]
//                       : "ttjohninvest4") +
//                         ";" +
//                     item.displayName +
//                     ";" +
//                     item.photoUrl +
//                     ";" +
//                     item.email +
//                     ";" +
//                     // (
//                     //   props.theuser
//                     //     ? props.theuser.email
//                     //     : "ph@ph.com"
//                     // ) +
//                     // ";" +
//                      (currentUser && currentUser.email
//                       ? currentUser.email
//                       : "ttjohninvest@gmail.com") +
//                         ";" +
//                     item.isMatch +
//                     ";" +
//                     "" +
//                     ";" +
//                     (!currentUser?"yes":"no")
//                   }
//                 >

//                   <img
//                     src={item.photoUrl}
//                     width="42"
//                     height="42"

//                     className="
//                       borderRadius50-
//                       circular-img-
//                     "

//                     style={{
//                       borderRadius:
//                         "50%",
//                     }}

//                     onError={(e) => {

//                       e.currentTarget.onerror =
//                         null;

//                       e.currentTarget.src =
//                         "/default-profile.png";

//                     }}
//                   />


//                   <span
//                     className="
//                       tw-ml-[1rem]
//                       ip
//                       flexrowtt0-
//                     "

//                     title="
//                       Open his or her page
//                       and see links or
//                       request chat with
//                       the person that is
//                       following me.
//                     "
//                   >

//                     {item.displayName}


//                     <span>

//                       <span className="ip-">

//                         {" "} - Follower

//                       </span>


//                       <span className="ip-">

//                         <OnlineStatus2
//                           userId={
//                             item.gud.uid
//                           }
//                         />

//                       </span>

//                     </span>

//                   </span>

//                 </div>

//               )

//             } else {

//               return null;

//             }

//           })}


//           {hasMore && (

//             <div
//               ref={loaderRef}

//               style={{
//                 height: "30px",
//               }}
//             />

//           )}


//           {loading && (

//             <div className="tw-pt-[0.5rem] tw-pb-[0.5rem]">

//               Loading...

//             </div>

//           )}

//         </div>

//       </div>

//     </div>
//   );
// };


// const mapStateToProps = (state) => ({
//   auth: state.auth,
// });


// export default withRouter(
//   connect(
//     mapStateToProps,
//     undefined
//   )(
//     FollowersContainer
//   )
// );