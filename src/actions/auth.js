import { firebase, googleAuthProvider } from "../firebase/firebase";

import { history } from "../routers/AppRouter";
import { decrementSignupCount } from "./thesignupcount";
import setSignup from "./signup";

export const login = (uid) => ({
  type: "LOGIN",
  uid,
});

// export const startLogin = () => {
//   console.log("startLogin");

//   return () => {
//     return firebase
//       .auth()
//       .setPersistence(
//         firebase.auth.Auth.Persistence.SESSION
//       )
//       .then(() => {
//         return firebase
//           .auth()
//           .signInWithPopup(googleAuthProvider);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   };
// };


// export const startLogin = () => {
//   console.log("startLogin");

//   return (dispatch, getState) => {
//     return firebase
//       .auth()
//       .setPersistence(firebase.auth.Auth.Persistence.SESSION)
//       .then(() => {
//         return firebase.auth().signInWithPopup(googleAuthProvider);
//       })
//       .then((result) => {

//         // Check if the user exists before continuing
//         if (!result || !result.user || !result.user.uid) {
//           console.log("LOGIN FAILED: User is null or undefined");
//           return;
//         }

//         console.log("LOGIN RESULT USER =", result.user.uid);

//         console.log(
//           "FIREBASE USER AFTER LOGIN =",
//           firebase.auth().currentUser
//             ? firebase.auth().currentUser.uid
//             : "No authenticated user"
//         );

//         // Login was successful
//         dispatch(login(result.user.uid));

//         dispatch(setSignup({ signup: true }));

//         history.replace("/dashboard?signup=signup&z2=1");

//         console.log(
//           "REDUX UID AFTER LOGIN =",
//           getState().auth.uid
//         );

//       })
//       .catch((error) => {
//         console.log("LOGIN ERROR =", error);
//       });
//   };
// };




export const startLogin = () => {
  console.log("startLogin");

  return (dispatch, getState) => {
    return firebase
      .auth()
      .setPersistence(firebase.auth.Auth.Persistence.SESSION)
      .then(() => {
        return firebase.auth().signInWithPopup(googleAuthProvider);
      })
      .then(async (result) => {

        // Check if the user exists before continuing
        if (!result || !result.user || !result.user.uid) {
          console.log("LOGIN FAILED: User is null or undefined");
          return;
        }

        const uid = result.user.uid;

        console.log("LOGIN RESULT USER =", uid);

        console.log(
          "FIREBASE USER AFTER LOGIN =",
          firebase.auth().currentUser
            ? firebase.auth().currentUser.uid
            : "No authenticated user"
        );

        

        // Check whether theplan already exists.
        const theplanRef = firebase
          .database()
          .ref(`users/${uid}/theplan`);

        const snapshot = await theplanRef.once("value");

        // Create the free plan if it does not exist.
        if (!snapshot.exists()) {
          await theplanRef.set({
            customerId: "",
            plan: "free",
            subscriptionId: "",
            uid: uid
          });

          console.log("NEW USER THEPLAN CREATED =", uid);
        } else {
          console.log("EXISTING USER THEPLAN PRESERVED =", uid);
        }

        // Login was successful.
        dispatch(login(uid));

        console.log(
  "FIREBASE PROJECT ID =",
  firebase.app().options.projectId
);

console.log(
  "FIREBASE AUTH UID =",
  firebase.auth().currentUser
    ? firebase.auth().currentUser.uid
    : "none"
);

        dispatch(setSignup({ signup: true }));

        //history.replace("/dashboard?signup=signup&z2=1");

        window.location.href = window.location.origin + "/dashboard?signup=signup&z2=1";


        console.log(
          "REDUX UID AFTER LOGIN =",
          getState().auth.uid
        );

      })
      .catch((error) => {
        console.log("LOGIN ERROR =", error);
      });
  };
};








export const logout = () => {
  console.log("SSSSSSSSSSSSSSSSSSSSSS, in actions/auth.js/logout function");
  return {
    type: "LOGOUT",
    uid: "",
  };
};

export const startLogout = () => {
  return (dispatch, getState) => {
    return firebase
      .auth()
      .signOut()
      .then(() => {
        console.log("FIREBASE SIGNOUT SUCCESS");

                sessionStorage.clear();


        dispatch(logout());

        console.log(
          "REDUX UID AFTER CLEAR =",
          getState().auth.uid
        );
      });
  };
};


