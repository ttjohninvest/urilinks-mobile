import { logActionError } from "./errorLogger";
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

export const startLogin = () => {
  console.log("startLogin");

  return (dispatch, getState) => {
    return (
      firebase
        .auth()
        .setPersistence(firebase.auth.Auth.Persistence.SESSION)
        //.setPersistence(firebase.auth.Auth.Persistence.LOCAL) //if browser tab is closed, user stays logged in with this setting but a refresh causes it to work, not switch the url do demonstration page
        .then(() => {
          return firebase.auth().signInWithPopup(googleAuthProvider); //this returns a promise object whose result is passed into startlogin function
        })
        .then((result) => {
          // if (result && result.user) {
          //   history.replace("/dashboard?signup=signup&z2=1");
          // }

          console.log("LOGIN RESULT USER =", result.user.uid);
          console.log(
            "FIREBASE USER AFTER LOGIN =",
            firebase.auth().currentUser
              ? firebase.auth().currentUser.uid
              : "No authenticated user",
          );

          if (result && result.user) {
            console.log("GOOGLE LOGIN UID =", result.user.uid);

            // dispatch(login(result.user.uid));
            // history.replace("/dashboard?signup=signup&z2=1");

            dispatch(login(result.user.uid)); //this is the uid like XLFF... or D9..., 28 characters
            dispatch(setSignup({ signup: true }));

            history.replace("/dashboard?signup=signup&z2=1");

            console.log("REDUX UID AFTER LOGIN =", getState().auth.uid);
          }
        })
        .catch((error) => {
      logActionError(error, "auth.js", "startLogin", typeof uid !== "undefined" ? uid : undefined);
          console.log(error);
        })
    );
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
        dispatch(logout());

        console.log("REDUX UID AFTER CLEAR =", getState().auth.uid);
      })
      .catch((error) => {
      logActionError(error, "auth.js", "startLogout", typeof uid !== "undefined" ? uid : undefined);
        console.log("FIREBASE SIGNOUT ERROR =", error);
      });
  };
};
