import React, { useEffect, useMemo, useRef, useState } from "react";
import OnlineStatus2 from "./OnlineStatus2";
import { connect } from "react-redux";
import { withRouter } from "react-router-dom";

import firebase from "firebase/app";
import "firebase/database";

const PAGE_SIZE = 20;

const UsersAndFollowersContainer = (props) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  const loaderRef = useRef(null);
  const scrollRef = useRef(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);

  const lastDisplayNameRef = useRef(null);
  const lastUidRef = useRef(null);

  const previousValues = React.useRef({});
  const renderCount = React.useRef(0);

  renderCount.current += 1;

  // console.log(
  //   "UsersAndFollowerContainer followerRenderCount=",
  //   renderCount.current
  // );

  const currentValues = {
    users: props.users,
    following: props.following,
    auth: props.auth,
    uid: props.uid,
    theuser: props.theuser,
  };

  // Object.keys(currentValues).forEach((key) => {
  //   if (previousValues.current[key] !== currentValues[key]) {
  //     console.log(
  //       "CHANGED:",
  //       key,
  //       "render=",
  //       renderCount.current
  //     );
  //   }
  // });

  // previousValues.current = currentValues;

  const getUserDisplayName = (userData) => {
    const gud = userData.gud || {};

    let name =
      gud.displayname ||
      gud.displayName ||
      userData.displayname ||
      userData.displayName ||
      "";

    // Handle a value such as:
    // displayname: { displayname: "John" }
    if (typeof name === "object" && name !== null) {
      name = name.displayname || name.displayName || "";
    }

    return name;
  };

  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
      setCurrentUser(user);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const followerUidSet = useMemo(() => {
    return new Set(
      (props.follower || []).map((follower) => {
        return follower.uid;
      }),
    );
  }, [props.follower]);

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

    if (!mountedRef.current) return;

    const rawUsers = [];

    snapshot.forEach((childSnapshot) => {
      const uid = childSnapshot.key;
      const userData = childSnapshot.val();

      // Skip previous page's last record.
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
    });

    const moreAvailable = rawUsers.length > PAGE_SIZE;

    const pageRecords = rawUsers.slice(0, PAGE_SIZE);

    const pageUsers = [];

    pageRecords.forEach((record) => {
      const uid = record.uid;
      const userData = record.userData || {};

      const gud =
        userData.gud && userData.gud.gud
          ? userData.gud.gud
          : userData.gud || {};

      // Do not display logged-in user.
      if (uid === props.uid) {
        return;
      }

      const isFollower = followerUidSet.has(uid);

      const isFollowing = followingUidSet.has(uid);

      const displayName = gud.displayname || "";

      const photoUrl =
        gud.photourl || "/default-profile.png";

      const email = gud.email || "";

      console.log(
        "USER:",
        uid,
        "displayName=",
        displayName,
        "gud=",
        gud
      );

      pageUsers.push({
        gud: {
          ...gud,
          uid: uid,
        },

        displayName: displayName,
        photoUrl: photoUrl,
        email: email,

        isFollower: isFollower,
        isFollowing: isFollowing,

        isMatch: isFollower
          ? "is follower"
          : "is not follower",

        isMatch2: isFollowing
          ? "is following"
          : "is not following",
      });
    });

    // Save cursor for next Firebase page.
    if (pageRecords.length > 0) {
      const lastRecord =
        pageRecords[pageRecords.length - 1];

      const lastUserData = lastRecord.userData || {};

      const lastGud =
        lastUserData.gud && lastUserData.gud.gud
          ? lastUserData.gud.gud
          : lastUserData.gud || {};

      lastDisplayNameRef.current =
        lastGud.displayname || "";

      lastUidRef.current = lastRecord.uid;
    }
 // Remove duplicate Firebase UIDs and usernames.
    setUsers((previousUsers) => {
      const existingUids = new Set();
      const existingUsernames = new Set();

      const uniqueUsers = [
        ...previousUsers,
        ...pageUsers,
      ].filter((user) => {
        const uid = user.gud.uid;

        const email = (user.email || "")
          .trim()
          .toLowerCase();

        // Username is the part before @.
        const username = email.split("@")[0];

        // Check for duplicate Firebase UID.
        if (existingUids.has(uid)) {
          console.log(
            "DUPLICATE FIREBASE UID REMOVED =",
            uid
          );

          return false;
        }

        // Check for duplicate username.
        // Do not compare empty usernames.
        if (
          username !== "" &&
          existingUsernames.has(username)
        ) {
          console.log(
            "DUPLICATE USERNAME REMOVED =",
            username,
            "UID =",
            uid
          );

          return false;
        }

        // Remember accepted UID and username.
        existingUids.add(uid);

        if (username !== "") {
          existingUsernames.add(username);
        }

        return true;
      });

      console.log(
        "setUsers NEW length =",
        uniqueUsers.length
      );

      return uniqueUsers;
    });

    setHasMore(moreAvailable);
  } catch (error) {
    console.log("Error loading users:", error);
  } finally {
    if (mountedRef.current) {
      setLoading(false);
    }
  }
};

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

  // Temporary followers for testing vertical scroll.
  /*
  const testUsers = Array.from({ length: 20 }, (_, i) => ({
    gud: {
      uid: `test-follower-${i + 1}`,
      displayname: `Test Follower ${i + 1}`,
    },
    displayName: `Test Follower ${i + 1}`,
    photoUrl: "/default-profile.png",
    email: `TestFollower${i + 1}@example.com`,
    isFollower: true,
    isFollowing: false,
    isMatch: "is follower",
    isMatch2: "is not following",
    isTestUser: true,
  }));
  */
  const testUsers = []; // Testing disabled.


  const validUsers = users.filter((user) => {
    return (
      user &&
      user.gud &&
      typeof user.gud.displayname === "string" &&
      user.gud.displayname.trim() !== ""
    );
  });

  return (
    <div>
      {/* <div className="tw-pt-[0.5rem] tw-pb-[0.5rem]">
        Users
      </div> */}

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
          {[...validUsers, ...testUsers].map((item) => {
            if (props.auth.uid !== item.gud.uid) {
              return (
                <div
                  key={item.gud.uid}
                  onClick={(event) => {
                    if (!item.isTestUser) {
                      props.handleClick3(2, event);
                    }
                  }}
                  className={`${
                    item.isFollower
                      ? "bg-color-1 color-white-1"
                      : "bg-color-1w color-black-3"
                  }
                flexrowzv
                padding-left-11
                margin-bottom-1vv
                padding-tb`}
                  data-item-id={
                    props.uid +
                    ";" +
                    item.gud.uid +
                    ";" +
                    // (props.theuser
                    //   ? props.theuser.displayName
                    //   : "name") +
                    // ";" +
                    (currentUser && currentUser.email
                      ? currentUser.email.split("@")[0]
                      : "ttjohninvest4") +
                    ";" +
                    //item.displayName +
                    item.email.split("@")[0] +
                    ";" +
                    item.photoUrl +
                    ";" +
                    item.email +
                    ";" +
                    //(props.theuser ? props.theuser.email : "ph@ph.com") +
                    //";" +
                    (currentUser && currentUser.email
                      ? currentUser.email
                      : "ttjohninvest@gmail.com") +
                    ";" +
                    item.isMatch +
                    ";" +
                    //to be able to follow back and unfollow from the 3rd column followers list put replace the following "" with item.isMatch2
                    "" + //item.isMatch2
                    ";" +
                    (!currentUser ? "yes" : "no")
                  }
                >
                  <img
                    src={item.photoUrl}
                    width="42"
                    height="42"
                    className="borderRadius50- circular-img-"
                    style={{
                      borderRadius: "50%",
                    }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;

                      e.currentTarget.src = "/default-profile.png";
                    }}
                  />

                  <span
                    className="tw-ml-[1rem] ip flexrowtt0-"
                    title="Open his or her page and see links or request chat with the person that is following me."
                  >
                    {/* {item.displayName} */}
                    {item.email.split("@")[0]}

                    {item.isFollower && (
                      <span>
                        <br />
                        <span className="ip-"> - Follower</span>
                        <span className="ip-">
                          {!item.isTestUser && (
                            <OnlineStatus2 userId={item.gud.uid} />
                          )}
                        </span>
                      </span>
                    )}

                    {/* props.theuser?<span>props.theuser.displayName</span>:"John"
                 
                 
  {item.isMatch}{" "}
  {item.gud.email},{" "}
  

  <OnlineStatus2 userId={item.gud.uid} /> */}

                    {/* {", "}
  {item.gud.theatname} */}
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
            <div className="tw-pt-[0.5rem] tw-pb-[0.5rem]">Loading...</div>
          )}
        </div>
      </div>
    </div>
  );
};

//export default UsersAndFollowersContainer;

const mapStateToProps = (state) => ({
  auth: state.auth,
});

export default withRouter(
  connect(mapStateToProps, undefined)(UsersAndFollowersContainer),
);





















































































// import React, { useEffect, useMemo, useRef, useState } from "react";
// import OnlineStatus2 from "./OnlineStatus2";
// import { connect } from "react-redux";
// import { withRouter } from "react-router-dom";

// import firebase from "firebase/app";
// import "firebase/database";

// const PAGE_SIZE = 20;

// const UsersAndFollowersContainer = (props) => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);
//   const [currentUser, setCurrentUser] = useState(null);

//   const loaderRef = useRef(null);
//   const scrollRef = useRef(null);
//   const mountedRef = useRef(false);

//   useEffect(() => {
//     mountedRef.current = true;

//     return () => {
//       mountedRef.current = false;
//     };
//   }, []);

//   const lastDisplayNameRef = useRef(null);
//   const lastUidRef = useRef(null);

//   const previousValues = React.useRef({});
//   const renderCount = React.useRef(0);

//   renderCount.current += 1;

//   // console.log(
//   //   "UsersAndFollowerContainer followerRenderCount=",
//   //   renderCount.current
//   // );

//   const currentValues = {
//     users: props.users,
//     following: props.following,
//     auth: props.auth,
//     uid: props.uid,
//     theuser: props.theuser,
//   };

//   // Object.keys(currentValues).forEach((key) => {
//   //   if (previousValues.current[key] !== currentValues[key]) {
//   //     console.log(
//   //       "CHANGED:",
//   //       key,
//   //       "render=",
//   //       renderCount.current
//   //     );
//   //   }
//   // });

//   // previousValues.current = currentValues;

//   const getUserDisplayName = (userData) => {
//     const gud = userData.gud || {};

//     let name =
//       gud.displayname ||
//       gud.displayName ||
//       userData.displayname ||
//       userData.displayName ||
//       "";

//     // Handle a value such as:
//     // displayname: { displayname: "John" }
//     if (typeof name === "object" && name !== null) {
//       name = name.displayname || name.displayName || "";
//     }

//     return name;
//   };

//   useEffect(() => {
//     const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
//       setCurrentUser(user);
//     });

//     return () => {
//       unsubscribe();
//     };
//   }, []);

//   const followerUidSet = useMemo(() => {
//     return new Set(
//       (props.follower || []).map((follower) => {
//         return follower.uid;
//       }),
//     );
//   }, [props.follower]);

//   const followingUidSet = useMemo(() => {
//     return new Set(
//       (props.following || []).map((following) => {
//         return following.uid;
//       }),
//     );
//   }, [props.following]);












 
// const loadUsers = async () => {
//   if (loading || !hasMore) {
//     return;
//   }

//   setLoading(true);

//   try {
//     let query = firebase
//       .database()
//       .ref("users")
//       .orderByChild("gud/gud/displayname");

//     if (lastDisplayNameRef.current === null) {
//       query = query.limitToFirst(PAGE_SIZE + 1);
//     } else {
//       query = query
//         .startAt(lastDisplayNameRef.current, lastUidRef.current)
//         .limitToFirst(PAGE_SIZE + 1);
//     }

//     const snapshot = await query.once("value");

//     if (!mountedRef.current) return;

//     const rawUsers = [];

//     snapshot.forEach((childSnapshot) => {
//       const uid = childSnapshot.key;
//       const userData = childSnapshot.val();

//       // Skip previous page's last record.
//       if (
//         lastUidRef.current !== null &&
//         uid === lastUidRef.current
//       ) {
//         return;
//       }

//       rawUsers.push({
//         uid: uid,
//         userData: userData,
//       });
//     });

//     const moreAvailable = rawUsers.length > PAGE_SIZE;

//     const pageRecords = rawUsers.slice(0, PAGE_SIZE);

//     const pageUsers = [];

//     pageRecords.forEach((record) => {
//       const uid = record.uid;
//       const userData = record.userData || {};

//       const gud =
//         userData.gud && userData.gud.gud
//           ? userData.gud.gud
//           : userData.gud || {};

//       // Do not display logged-in user.
//       if (uid === props.uid) {
//         return;
//       }

//       const isFollower = followerUidSet.has(uid);

//       const isFollowing = followingUidSet.has(uid);

//       const displayName = gud.displayname || "";

//       const photoUrl =
//         gud.photourl || "/default-profile.png";

//       const email = gud.email || "";

//       console.log(
//         "USER:",
//         uid,
//         "displayName=",
//         displayName,
//         "gud=",
//         gud
//       );

//       pageUsers.push({
//         gud: {
//           ...gud,
//           uid: uid,
//         },

//         displayName: displayName,
//         photoUrl: photoUrl,
//         email: email,

//         isFollower: isFollower,
//         isFollowing: isFollowing,

//         isMatch: isFollower
//           ? "is follower"
//           : "is not follower",

//         isMatch2: isFollowing
//           ? "is following"
//           : "is not following",
//       });
//     });

//     // Save cursor for next Firebase page.
//     if (pageRecords.length > 0) {
//       const lastRecord =
//         pageRecords[pageRecords.length - 1];

//       const lastUserData = lastRecord.userData || {};

//       const lastGud =
//         lastUserData.gud && lastUserData.gud.gud
//           ? lastUserData.gud.gud
//           : lastUserData.gud || {};

//       lastDisplayNameRef.current =
//         lastGud.displayname || "";

//       lastUidRef.current = lastRecord.uid;
//     }
//  // Remove duplicate Firebase UIDs and usernames.
//     setUsers((previousUsers) => {
//       const existingUids = new Set();
//       const existingUsernames = new Set();

//       const uniqueUsers = [
//         ...previousUsers,
//         ...pageUsers,
//       ].filter((user) => {
//         const uid = user.gud.uid;

//         const email = (user.email || "")
//           .trim()
//           .toLowerCase();

//         // Username is the part before @.
//         const username = email.split("@")[0];

//         // Check for duplicate Firebase UID.
//         if (existingUids.has(uid)) {
//           console.log(
//             "DUPLICATE FIREBASE UID REMOVED =",
//             uid
//           );

//           return false;
//         }

//         // Check for duplicate username.
//         // Do not compare empty usernames.
//         if (
//           username !== "" &&
//           existingUsernames.has(username)
//         ) {
//           console.log(
//             "DUPLICATE USERNAME REMOVED =",
//             username,
//             "UID =",
//             uid
//           );

//           return false;
//         }

//         // Remember accepted UID and username.
//         existingUids.add(uid);

//         if (username !== "") {
//           existingUsernames.add(username);
//         }

//         return true;
//       });

//       console.log(
//         "setUsers NEW length =",
//         uniqueUsers.length
//       );

//       return uniqueUsers;
//     });

//     setHasMore(moreAvailable);
//   } catch (error) {
//     console.log("Error loading users:", error);
//   } finally {
//     if (mountedRef.current) {
//       setLoading(false);
//     }
//   }
// };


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

//   // Match the height of the working following list when available.
//   useEffect(() => {
//     const scrollContainer = scrollRef.current;
//     if (!scrollContainer) return;

//     const followingContainer = document.querySelector(
//       ".scrollable-div1 .scrollable-div3"
//     );

//     const updateScrollHeight = () => {
//       const top = scrollContainer.getBoundingClientRect().top;
//       const availableHeight = Math.max(0, window.innerHeight - top - 16);
//       const followingHeight = followingContainer
//         ? followingContainer.clientHeight
//         : 0;

//       // scrollContainer.style.maxHeight = `${
//       //   followingHeight > 0
//       //     ? Math.min(followingHeight, availableHeight)
//       //     : availableHeight
//       // }px`;

//           scrollContainer.style.height = `${
//              followingHeight > 0
//               ? followingHeight
//               : availableHeight
//           }px`;

//           scrollContainer.style.maxHeight = scrollContainer.style.height;


//     };

//     updateScrollHeight();
//     window.addEventListener("resize", updateScrollHeight);

//     const resizeObserver =
//       typeof ResizeObserver !== "undefined" && followingContainer
//         ? new ResizeObserver(updateScrollHeight)
//         : null;

//     if (resizeObserver) resizeObserver.observe(followingContainer);

//     return () => {
//       window.removeEventListener("resize", updateScrollHeight);
//       if (resizeObserver) resizeObserver.disconnect();
//     };
//   }, []);

//   const validUsers = users.filter((user) => {
//     return (
//       user &&
//       user.gud &&
//       typeof user.gud.displayname === "string" &&
//       user.gud.displayname.trim() !== ""
//     );
//   });

//   return (
//     <div>
//       {/* <div className="tw-pt-[0.5rem] tw-pb-[0.5rem]">
//         Users
//       </div> */}

//       <div
//         ref={scrollRef}
//         className="scrollable-div3"
//         style={{
//           overflowY: "auto",
//           minHeight: 0,
//           scrollbarWidth: "auto",
//         }}
//       >
//         <div className="liststylenone- cursor-pointer interline tw-mt-[0px]">
//           {validUsers.map((item) => {
//             if (props.auth.uid !== item.gud.uid) {
//               return (
//                 <div
//                   key={item.gud.uid}
//                   onClick={(event) => props.handleClick3(2, event)}
//                   className={`${
//                     item.isFollower
//                       ? "bg-color-1 color-white-1"
//                       : "bg-color-1w color-black-3"
//                   }
//                 flexrowzv
//                 padding-left-11
//                 margin-bottom-1vv
//                 padding-tb`}
//                   data-item-id={
//                     props.uid +
//                     ";" +
//                     item.gud.uid +
//                     ";" +
//                     // (props.theuser
//                     //   ? props.theuser.displayName
//                     //   : "name") +
//                     // ";" +
//                     (currentUser && currentUser.email
//                       ? currentUser.email.split("@")[0]
//                       : "ttjohninvest4") +
//                     ";" +
//                     //item.displayName +
//                     item.email.split("@")[0] +
//                     ";" +
//                     item.photoUrl +
//                     ";" +
//                     item.email +
//                     ";" +
//                     //(props.theuser ? props.theuser.email : "ph@ph.com") +
//                     //";" +
//                     (currentUser && currentUser.email
//                       ? currentUser.email
//                       : "ttjohninvest@gmail.com") +
//                     ";" +
//                     item.isMatch +
//                     ";" +
//                     //to be able to follow back and unfollow from the 3rd column followers list put replace the following "" with item.isMatch2
//                     "" + //item.isMatch2
//                     ";" +
//                     (!currentUser ? "yes" : "no")
//                   }
//                 >
//                   <img
//                     src={item.photoUrl}
//                     width="42"
//                     height="42"
//                     className="borderRadius50- circular-img-"
//                     style={{
//                       borderRadius: "50%",
//                     }}
//                     onError={(e) => {
//                       e.currentTarget.onerror = null;

//                       e.currentTarget.src = "/default-profile.png";
//                     }}
//                   />

//                   <span
//                     className="tw-ml-[1rem] ip flexrowtt0-"
//                     title="Open his or her page and see links or request chat with the person that is following me."
//                   >
//                     {/* {item.displayName} */}
//                     {item.email.split("@")[0]}

//                     {item.isFollower && (
//                       <span>
//                         <br />
//                         <span className="ip-"> - Follower</span>
//                         <span className="ip-">
//                           <OnlineStatus2 userId={item.gud.uid} />
//                         </span>
//                       </span>
//                     )}

//                     {/* props.theuser?<span>props.theuser.displayName</span>:"John"
                 
                 
//   {item.isMatch}{" "}
//   {item.gud.email},{" "}
  

//   <OnlineStatus2 userId={item.gud.uid} /> */}

//                     {/* {", "}
//   {item.gud.theatname} */}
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

// //export default UsersAndFollowersContainer;

// const mapStateToProps = (state) => ({
//   auth: state.auth,
// });

// export default withRouter(
//   connect(mapStateToProps, undefined)(UsersAndFollowersContainer),
// );
























