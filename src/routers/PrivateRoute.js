
// import React from "react";
// import { connect } from "react-redux";
// import { Route, Redirect, withRouter } from "react-router-dom";

// // Decrypt recipient email
// function decrypt(text, key) {
//   if (text === null) return null;

//   return String.fromCharCode(
//     ...text.match(/.{1,2}/g).map(
//       (e, i) =>
//         parseInt(e, 16) ^
//         (key.charCodeAt(i % key.length) % 255)
//     )
//   );
// }

// export const PrivateRoute = ({
//   signup,
//   isAuthenticated,
//   auth,
//   component: Component,
//   stopScrolling2,
//   scrollInterval2,
//   ...rest
// }) => {

//   // Track PrivateRoute instance
//   const privateRouteInstanceId = React.useRef(
//     Math.random().toString(36).substring(2, 8)
//   );

//   console.log(
//     "PrivateRoute INSTANCE =",
//     privateRouteInstanceId.current
//   );

//   React.useEffect(() => {
//     console.log(
//       "MOUNT PrivateRoute INSTANCE =",
//       privateRouteInstanceId.current
//     );

//     return () => {
//       console.log(
//         "UNMOUNT PrivateRoute INSTANCE =",
//         privateRouteInstanceId.current
//       );
//     };
//   }, []);

//   // Read URL parameters
//   const params = new URLSearchParams(window.location.search);

//   const z10 = params.get("z10");
//   const recipientemail = decrypt(z10, "125434");
//   const bookmarks = params.get("bookmarks");
//   const isReadonly = params.get("x") === "readonly";

//   // Debugging
//   console.log("PRIVATE ROUTE isAuthenticated =", isAuthenticated);
//   console.log("PRIVATE ROUTE isReadonly =", isReadonly);
//   console.log("PRIVATE ROUTE signup =", signup);
//   console.log("PRIVATE ROUTE URL =", window.location.href);

//   return (
//     <Route
//       {...rest}
//       render={(props) => {
//         const allowed = isAuthenticated || isReadonly;

//         console.log("PRIVATE ROUTE MATCHED =", props.match);
//         console.log("PRIVATE ROUTE ALLOWED =", allowed);


     


//         if (allowed) {
//           console.log("PRIVATE ROUTE RENDERING LinkDashboardPage");

//           return (
//             <div>
//               <Component
//                 {...props}
//                 isFormOpen={isAuthenticated && !isReadonly}
//                 isreadonly={isReadonly}
//                 bookmarks={bookmarks}
//                 recipientemail={recipientemail}
//                 stopScrolling2={stopScrolling2}
//                 scrollInterval2={scrollInterval2}
//               />
//             </div>
//           );
//         }

//         console.log("PRIVATE ROUTE REDIRECTING TO /");
//         //alert("Redirect to / is going to be called")

//         return <Redirect to="/" />;
//       }}
//     />
//   );
// };

// const mapStateToProps = (state) => ({
//   isAuthenticated: !!state.auth.uid,
//   auth: state.auth,
// });

// export default withRouter(
//   connect(mapStateToProps)(PrivateRoute)
// );


import React from "react";
import { connect } from "react-redux";
import { Route, Redirect, withRouter } from "react-router-dom";
import { firebase } from "../firebase/firebase";

// Decrypt recipient email
function decrypt(text, key) {
  if (text === null || !text) return null;

  const pairs = text.match(/.{1,2}/g);

  if (!pairs) return null;

  return String.fromCharCode(
    ...pairs.map(
      (e, i) =>
        parseInt(e, 16) ^
        (key.charCodeAt(i % key.length) % 255)
    )
  );
}

export const PrivateRoute = ({
  signup,
  isAuthenticated,
  auth,
  component: Component,
  stopScrolling2,
  scrollInterval2,
  ...rest
}) => {

  const [authReady, setAuthReady] = React.useState(false);
  const [firebaseUser, setFirebaseUser] = React.useState(null);

  // Track PrivateRoute instance
  const privateRouteInstanceId = React.useRef(
    Math.random().toString(36).substring(2, 8)
  );

  console.log(
    "PrivateRoute INSTANCE =",
    privateRouteInstanceId.current
  );

  // Wait until Firebase has checked Authentication.
  React.useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
      console.log(
        "PRIVATE ROUTE FIREBASE UID =",
        user ? user.uid : "null"
      );

      console.log("FIREBASE PROJECT ID =", firebase.app().options.projectId);
console.log("FIREBASE AUTH DOMAIN =", firebase.app().options.authDomain);
console.log("FIREBASE AUTH PERSISTENCE CHECK =", firebase.auth().currentUser
  ? firebase.auth().currentUser.uid
  : "null");

      setFirebaseUser(user);
      setAuthReady(true);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  React.useEffect(() => {
    console.log(
      "MOUNT PrivateRoute INSTANCE =",
      privateRouteInstanceId.current
    );

    return () => {
      console.log(
        "UNMOUNT PrivateRoute INSTANCE =",
        privateRouteInstanceId.current
      );
    };
  }, []);

  // Read URL parameters
  const params = new URLSearchParams(window.location.search);

  const z10 = params.get("z10");
  const recipientemail = decrypt(z10, "125434");
  const bookmarks = params.get("bookmarks");
  const isReadonly = params.get("x") === "readonly";

  console.log("PRIVATE ROUTE isAuthenticated =", isAuthenticated);
  console.log("PRIVATE ROUTE isReadonly =", isReadonly);
  console.log("PRIVATE ROUTE signup =", signup);
  console.log("PRIVATE ROUTE URL =", window.location.href);
  console.log("PRIVATE ROUTE authReady =", authReady);

  return (
    <Route
      {...rest}
      render={(props) => {
        console.log("PRIVATE ROUTE MATCHED =", props.match);

        // Public read-only pages do not require login.
        if (isReadonly) {
          console.log("PRIVATE ROUTE: READONLY PAGE");

          return (
            <div>
              <Component
                {...props}
                isFormOpen={false}
                isreadonly={true}
                bookmarks={bookmarks}
                recipientemail={recipientemail}
                stopScrolling2={stopScrolling2}
                scrollInterval2={scrollInterval2}
              />
            </div>
          );
        }

        // Wait until Firebase Authentication is ready.
        if (!authReady) {
          console.log("PRIVATE ROUTE WAITING FOR FIREBASE AUTH");
          return null;
        }

        // Wait until Redux receives the authenticated UID.
        // if (firebaseUser && !isAuthenticated) {
        //   console.log("PRIVATE ROUTE WAITING FOR REDUX AUTH");
        //   return null;
        // }

        if (firebaseUser && auth.uid !== firebaseUser.uid) {
          console.log("PRIVATE ROUTE WAITING FOR CORRECT REDUX AUTH");
          return null;
        }

        // Verify both Firebase and Redux belong to the same user.
        const allowed =
          firebaseUser !== null &&
          isAuthenticated &&
          auth.uid === firebaseUser.uid;

        console.log("PRIVATE ROUTE ALLOWED =", allowed);

        if (allowed) {
          console.log("PRIVATE ROUTE RENDERING LinkDashboardPage");

          return (
            <div>
              <Component
                {...props}
                isFormOpen={true}
                isreadonly={false}
                bookmarks={bookmarks}
                recipientemail={recipientemail}
                stopScrolling2={stopScrolling2}
                scrollInterval2={scrollInterval2}
              />
            </div>
          );
        }

        console.log("REDIRECT DEBUG authReady =", authReady);
        console.log(
          "REDIRECT DEBUG firebaseUser =",
          firebaseUser ? firebaseUser.uid : "null"
        );
        console.log("REDIRECT DEBUG isAuthenticated =", isAuthenticated);
        console.log("REDIRECT DEBUG Redux UID =", auth.uid);
        console.log("REDIRECT DEBUG isReadonly =", isReadonly);
        console.log("REDIRECT DEBUG URL =", window.location.href);

        console.log("PRIVATE ROUTE REDIRECTING TO /");

        return <Redirect to="/" />;
      }}
    />
  );
};

const mapStateToProps = (state) => ({
  isAuthenticated: !!state.auth.uid,
  auth: state.auth,
});

export default withRouter(
  connect(mapStateToProps)(PrivateRoute)
);

