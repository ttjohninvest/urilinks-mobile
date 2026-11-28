import React, { useEffect, useMemo, useRef, useState } from "react";

import OnlineStatus2 from "./OnlineStatus2";

import { connect } from "react-redux";
import { withRouter } from "react-router-dom";

import firebase from "firebase/app";
import "firebase/database";

const PAGE_SIZE = 20;

const FollowingContainer = (props) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loaderRef = useRef(null);
  const scrollRef = useRef(null);

  const lastDisplayNameRef = useRef(null);
  const lastUidRef = useRef(null);

  const [currentUser, setCurrentUser] = useState(null);

  /*
    props.following example:

    [
      {
        uid: "D9LSg6elood8Yc5gd5oDMp3JNAQ2",
        email: "johmcg64@gmail.com"
      }
    ]
  */
  const followingUidSet = useMemo(() => {
    return new Set(
      (props.following || []).map((following) => {
        return following.uid;
      }),
    );
  }, [props.following]);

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
        query = query.limitToFirst(PAGE_SIZE + 1);
      } else {
        query = query
          .startAt(lastDisplayNameRef.current, lastUidRef.current)
          .limitToFirst(PAGE_SIZE + 1);
      }

      const snapshot = await query.once("value");

      const rawUsers = [];

      snapshot.forEach((childSnapshot) => {
        const uid = childSnapshot.key;

        const userData = childSnapshot.val();

        /*
          startAt() includes the previous
          last record again.
        */
        if (lastUidRef.current !== null && uid === lastUidRef.current) {
          return;
        }

        rawUsers.push({
          uid: uid,
          userData: userData,
        });
      });

      const moreAvailable = rawUsers.length > PAGE_SIZE;

      const pageRecords = rawUsers.slice(0, PAGE_SIZE);

      const pageUsers = [];

      pageRecords.forEach((record) => {
        const uid = record.uid;

        const userData = record.userData || {};

        /*
          Do not display logged-in user.
        */
        if (uid === props.uid) {
          return;
        }

        /*
          ONLY display users that
          the current user is following.
        */
        if (!followingUidSet.has(uid)) {
          return;
        }

        /*
          Your Redux/Firebase structure
          can contain:

          userData.gud.gud

          or:

          userData.gud
        */
        const gud =
          userData.gud && userData.gud.gud
            ? userData.gud.gud
            : userData.gud || {};

        const displayName = gud.displayname || "";

        const photoUrl = gud.photourl || "/default-profile.png";

        const email = gud.email || "";

        pageUsers.push({
          gud: {
            ...gud,
            uid: uid,
          },

          displayName: displayName,

          photoUrl: photoUrl,

          email: email,

          isFollowing: true,

          isMatch: "is following ",
        });
      });

      /*
        Save cursor for next Firebase page.
      */
      if (pageRecords.length > 0) {
        const lastRecord = pageRecords[pageRecords.length - 1];

        const lastUserData = lastRecord.userData || {};

        const lastGud =
          lastUserData.gud && lastUserData.gud.gud
            ? lastUserData.gud.gud
            : lastUserData.gud || {};

        lastDisplayNameRef.current = lastGud.displayname || "";

        lastUidRef.current = lastRecord.uid;
      }

      setUsers((previousUsers) => {
        return [...previousUsers, ...pageUsers];
      });

      setHasMore(moreAvailable);
    } catch (error) {
      console.log("Error loading users:", error);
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
    Load first page.
  */
  useEffect(() => {
    setUsers([]);

    lastDisplayNameRef.current = null;

    lastUidRef.current = null;

    setHasMore(true);

    loadUsers();
  }, []);

    /*
    Infinite scroll.
  */
  useEffect(() => {
    const loader = loaderRef.current;

    const scrollContainer = scrollRef.current;

    if (!loader || !scrollContainer) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && hasMore) {
          loadUsers();
        }
      },
      {
        root: scrollContainer,
        rootMargin: "100px",
        threshold: 0,
      },
    );

    observer.observe(loader);

    return () => {
      observer.disconnect();
    };
  }, [loading, hasMore]);

  // Test users disabled.
  const testUsers = [];

  /*
  const testUsers = Array.from({ length: 20 }, (_, i) => ({
    gud: {
      uid: `test-user-${i + 1}`,
      displayname: `Test User ${i + 1}`,
    },

    displayName: `Test User ${i + 1}`,

    photoUrl: "/default-profile.png",

    email: `TestUser${i + 1}@example.com`,

    isFollowing: true,

    isMatch: "is following ",

    isTestUser: true,
  }));
  */

  return (
    <div>
      <div ref={scrollRef} className="scrollable-div3">
        <div
          className="
          liststylenone-
          cursor-pointer
          interline
          tw-mt-[0px]
        "
        >
          {[...users, ...testUsers].map((item) => {
            if (props.auth.uid !== item.gud.uid) {
              return (
                <div
                  key={item.gud.uid}
                  onClick={(event) => {
                    if (!item.isTestUser) {
                      props.handleClick2(2, event);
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
                      : "ttjohninvest4@gmail.com") +
                    ";" +
                    item.isMatch +
                    ";" +
                    (!currentUser ? "yes" : "no")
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
                      borderRadius: "50%",
                    }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;

                      e.currentTarget.src = "/default-profile.png";
                    }}
                  />

                  <span
                    className="
                      tw-ml-[1rem]
                      ip-
                      flexrowtt0-
                    "
                    title="
                      Open his or her page
                      and see links or
                      request chat with
                      the person that I
                      am following.
                    "
                  >
                    {item.displayName}

                    <span>
                      <span className="ib-"> - Following</span>

                      <span className="ib- ">
                        {!item.isTestUser && (
                          <OnlineStatus2 userId={item.gud.uid} />
                        )}
                      </span>
                    </span>
                  </span>
                </div>
              );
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
  connect(mapStateToProps, undefined)(FollowingContainer),
);






























// import React, { useEffect, useMemo, useRef, useState } from "react";

// import OnlineStatus2 from "./OnlineStatus2";

// import { connect } from "react-redux";
// import { withRouter } from "react-router-dom";

// import firebase from "firebase/app";
// import "firebase/database";

// const PAGE_SIZE = 20;

// const FollowingContainer = (props) => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);

//   const loaderRef = useRef(null);
//   const scrollRef = useRef(null);

//   const lastDisplayNameRef = useRef(null);
//   const lastUidRef = useRef(null);

//   const [currentUser, setCurrentUser] = useState(null);

//   /*
//     props.following example:

//     [
//       {
//         uid: "D9LSg6elood8Yc5gd5oDMp3JNAQ2",
//         email: "johmcg64@gmail.com"
//       }
//     ]
//   */
//   const followingUidSet = useMemo(() => {
//     return new Set(
//       (props.following || []).map((following) => {
//         return following.uid;
//       }),
//     );
//   }, [props.following]);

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
//         query = query.limitToFirst(PAGE_SIZE + 1);
//       } else {
//         query = query
//           .startAt(lastDisplayNameRef.current, lastUidRef.current)
//           .limitToFirst(PAGE_SIZE + 1);
//       }

//       const snapshot = await query.once("value");

//       const rawUsers = [];

//       snapshot.forEach((childSnapshot) => {
//         const uid = childSnapshot.key;

//         const userData = childSnapshot.val();

//         /*
//           startAt() includes the previous
//           last record again.
//         */
//         if (lastUidRef.current !== null && uid === lastUidRef.current) {
//           return;
//         }

//         rawUsers.push({
//           uid: uid,
//           userData: userData,
//         });
//       });

//       const moreAvailable = rawUsers.length > PAGE_SIZE;

//       const pageRecords = rawUsers.slice(0, PAGE_SIZE);

//       const pageUsers = [];

//       pageRecords.forEach((record) => {
//         const uid = record.uid;

//         const userData = record.userData || {};

//         /*
//           Do not display logged-in user.
//         */
//         if (uid === props.uid) {
//           return;
//         }

//         /*
//           ONLY display users that
//           the current user is following.
//         */
//         if (!followingUidSet.has(uid)) {
//           return;
//         }

//         /*
//           Your Redux/Firebase structure
//           can contain:

//           userData.gud.gud

//           or:

//           userData.gud
//         */
//         const gud =
//           userData.gud && userData.gud.gud
//             ? userData.gud.gud
//             : userData.gud || {};

//         const displayName = gud.displayname || "";

//         const photoUrl = gud.photourl || "/default-profile.png";

//         const email = gud.email || "";

//         pageUsers.push({
//           gud: {
//             ...gud,
//             uid: uid,
//           },

//           displayName: displayName,

//           photoUrl: photoUrl,

//           email: email,

//           isFollowing: true,

//           isMatch: "is following ",
//         });
//       });

//       /*
//         Save cursor for next Firebase page.
//       */
//       if (pageRecords.length > 0) {
//         const lastRecord = pageRecords[pageRecords.length - 1];

//         const lastUserData = lastRecord.userData || {};

//         const lastGud =
//           lastUserData.gud && lastUserData.gud.gud
//             ? lastUserData.gud.gud
//             : lastUserData.gud || {};

//         lastDisplayNameRef.current = lastGud.displayname || "";

//         lastUidRef.current = lastRecord.uid;
//       }

//       setUsers((previousUsers) => {
//         return [...previousUsers, ...pageUsers];
//       });

//       setHasMore(moreAvailable);
//     } catch (error) {
//       console.log("Error loading users:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
//       setCurrentUser(user);
//     });

//     return () => {
//       unsubscribe();
//     };
//   }, []);

//   /*
//     Load first page.
//   */
//   useEffect(() => {
//     setUsers([]);

//     lastDisplayNameRef.current = null;

//     lastUidRef.current = null;

//     setHasMore(true);

//     loadUsers();
//   }, []);

//   /*
//     Infinite scroll.
//   */
//   useEffect(() => {
//     const loader = loaderRef.current;

//     const scrollContainer = scrollRef.current;

//     if (!loader || !scrollContainer) {
//       return;
//     }

//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting && !loading && hasMore) {
//           loadUsers();
//         }
//       },
//       {
//         root: scrollContainer,
//         rootMargin: "100px",
//         threshold: 0,
//       },
//     );

//     observer.observe(loader);

//     return () => {
//       observer.disconnect();
//     };
//   }, [loading, hasMore]);

//   return (
//     <div>
//       <div ref={scrollRef} className="scrollable-div3">
//         <div
//           className="
//           liststylenone-
//           cursor-pointer
//           interline
//           tw-mt-[0px]
//         "
//         >
//           {users.map((item) => {
//             if (props.auth.uid !== item.gud.uid) {
//               return (
//                 <div
//                   key={item.gud.uid}
//                   onClick={(event) => props.handleClick2(2, event)}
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
//                     (currentUser && currentUser.email
//                       ? currentUser.email.split("@")[0]
//                       : "ttjohninvest4") +
//                     ";" +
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
//                     (currentUser && currentUser.email
//                       ? currentUser.email
//                       : "ttjohninvest4@gmail.com") +
//                     ";" +
//                     item.isMatch +
//                     ";" +
//                     (!currentUser ? "yes" : "no")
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
//                       borderRadius: "50%",
//                     }}
//                     onError={(e) => {
//                       e.currentTarget.onerror = null;

//                       e.currentTarget.src = "/default-profile.png";
//                     }}
//                   />

//                   <span
//                     className="
//                       tw-ml-[1rem]
//                       ip-
//                       flexrowtt0-
//                     "
//                     title="
//                       Open his or her page
//                       and see links or
//                       request chat with
//                       the person that I
//                       am following.
//                     "
//                   >
//                     {item.displayName}

//                     <span>
//                       <span className="ib-"> - Following</span>

//                       <span className="ib- ">
//                         <OnlineStatus2 userId={item.gud.uid} />
//                       </span>
//                     </span>
//                   </span>
//                 </div>
//               );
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
//             <div className="tw-pt-[0.5rem] tw-pb-[0.5rem]">Loading...</div>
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
//   connect(mapStateToProps, undefined)(FollowingContainer),
// );
