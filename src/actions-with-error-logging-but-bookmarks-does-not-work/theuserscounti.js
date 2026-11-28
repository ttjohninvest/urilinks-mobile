import { logActionError } from "./errorLogger";
import database from "../firebase/firebase";
import subscriptionid from "../reducers/subscriptionid";

// SET_SETTINGS
export const setTheuserscounti = (theuserscounti) => ({
  type: "SET_THEUSERSCOUNTI",
  theuserscounti,
});

export const startAddTheuserscounti = (theuserscountiData = {}) => {
  console.log(
    "startAddTheuserscounti, theuserscountiData=" +
      JSON.stringify(theuserscountiData)
  );

  return (dispatch, getState) => {
    const uid = getState().auth.uid;

    if (typeof uid !== "string" || !uid.trim() || uid === "undefined") {
      console.log("BLOCKED Firebase write. Invalid UID =", uid);
      return Promise.resolve();
    }

    return database
      .ref(`users/${uid}/theuserscounti`)
      .update(theuserscountiData)
      .then(() => {
        console.log("startAddTheuserscounti: Firebase update completed");

        dispatch(addTheuserscounti(theuserscountiData));
      })
      .catch((error) => {
      logActionError(error, "theuserscounti.js", "startAddTheuserscounti", typeof uid !== "undefined" ? uid : undefined);
        console.log("startAddTheuserscounti error =", error);
        throw error;
      });
  };
};

export const getTheuserscounti = (uid) => {
  console.log("actions/getTheuserscounti");
  //const uid = getState().auth.uid;
  return (dispatch, getState) => {
    //const uid = getState().auth.uid;
    let s;
    return database

      .ref(`users/${uid}/theuserscounti`)
      .once("value")
      .then((snapshot) => {
        let zuserscounti = {
          userscounti: 0,
        };

        if (snapshot.val() === null) {
          //theplan = "free";
          dispatch(startAddTheuserscounti(zuserscounti));
        } else {
          //theplan=snapshot.val();

          let x = snapshot.val();
          if (x.userscounti === undefined || x.userscounti === null)
            x.userscount = 0;
          else x.userscounti += 1;
          console.log(
            "updating userscounti,zuserscounti.userscounti=" +
              JSON.stringify(x),
          );
          //incrementUsersClickCounti(uid,zuserscounti) //update the database

          return database
            .ref(`users/${uid}/theuserscounti`)
            .update(x) //{showpublic:0}
            .then(() => {
              dispatch(addTheuserscounti(x));
            })
            .catch((error) => {
      logActionError(error, "theuserscounti.js", "getTheuserscounti", typeof uid !== "undefined" ? uid : undefined);
              console.log(
                "error removing link data in firebase, error=" + error,
              );
            });
        }
      }).catch((error) => { logActionError(error, "theuserscounti.js", "getTheuserscounti", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

export const getTheuserscounti2 = () => {
  console.log("actions/getTheuserscounti2");

  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    let s;
    return database

      .ref(`users/${uid}/theuserscounti`)
      .once("value")
      .then((snapshot) => {
        let zuserscounti = {
          userscounti: 0,
        };

        if (snapshot.val() === null) {
          //theplan = "free";
          dispatch(startAddTheuserscounti(zuserscounti));
        } else {
          //theplan=snapshot.val();
          //zplan=snapshot.val();
          dispatch(addTheuserscounti(snapshot.val()));
        }

        // if (snapshot.val() === null) {

        // } else {

        //   dispatch(addTheuserscounti(snapshot.val()));
        // }
      }).catch((error) => { logActionError(error, "theuserscounti.js", "getTheuserscounti2", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// REMOVE_SETTINGS
export const removeTheuserscounti = () => ({
  type: "REMOVE_THEUSERSCOUNTI",
});

export const startRemoveTheuserscounti = () => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/theuserscounti`)
      .remove()
      .then(() => {
        dispatch(removeTheuserscounti());
      }).catch((error) => { logActionError(error, "theuserscounti.js", "startRemoveTheuserscounti", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// EDIT_LINK
export const editTheuserscounti = (updates) => ({
  type: "EDIT_THEUSERSCOUNTI",
  updates,
});

export const startEditTheuserscounti = (updates) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/theuserscounti`)
      .update(updates)
      .then(() => {
        dispatch(editTheuserscounti(updates));
      }).catch((error) => { logActionError(error, "theuserscounti.js", "startEditTheuserscounti", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

export const addTheuserscounti = (theuserscounti) => ({
  type: "ADD_THEUSERSCOUNTI",
  theuserscounti,
});

export const incrementUsersClickCounti2 = (theuserscounti) => ({
  type: "INCREMENT_USERS_COUNTI",
  theuserscounti,
});

export const decrementUsersClickCounti2 = (theuserscounti) => ({
  type: "DECREMENT_USERS_COUNTI",
  theuserscounti,
});

export const incrementUsersClickCounti = (uid, x) => {
  return (dispatch, getState) => {
    //const uid = getState().auth.uid;
    // alert("incrementClickCount, uid="+uid)
    //update(dbRef, { value: increment(1) });
    return database
      .ref(`users/${uid}/theuserscount`)
      .update({ userscounti: parseInt(x.userscounti) + 1 }) //{showpublic:0}
      .then(() => {
        //alert("success")
        //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
        dispatch(
          incrementUsersClickCounti2({
            userscounti: parseInt(x.userscounti) + 1,
          }),
        );
      })
      .catch((error) => {
      logActionError(error, "theuserscounti.js", "incrementUsersClickCounti", typeof uid !== "undefined" ? uid : undefined);
        console.log("error removing link data in firebase, error=" + error);
      });
  };
};

// export const incrementUsersClickCounti = (uid,x) => {
//     console.log("incrementUsersClickCounti called, uid="+uid)
//     console.log("incrementUsersClickCounti called, x="+JSON.stringify(x))
//   return (dispatch, getState) => {
//     //const uid = getState().auth.uid;
//     // alert("incrementClickCount, uid="+uid)
//     //update(dbRef, { value: increment(1) });
//     return database
//       .ref(`users/${uid}/theuserscounti`)
//       .update({userscounti:parseInt(x.userscounti)+1}) //{showpublic:0}
//       .then(() => {
//         //alert("success")
//         //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
//         console.log("incrementUsersClickCounti, increment succeeded")
//         console.log("incrementUsersClickCounti, uid="+uid)
//         console.log("incrementUsersClickCounti, x="+JSON.stringify(x))
//         dispatch(incrementUsersClickCounti2({userscounti:parseInt(x.userscounti)+1}));

//       })
//       .catch((error) => {
//         console.log("incrementUsersClickCounti, error incrementing link data in firebase, error=" + error);
//       });
//   };
// //console.log("incrementUsersClickCounti called")
// };

export const decrementUsersCounti = (x) => {
  //alert("incrementLinkClickCount, id="+id+", frequency="+frequency)
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    //update(dbRef, { value: increment(1) });
    return (
      database
        .ref(`users/${uid}/theuserscounti`)
        .update({ userscounti: parseInt(x.userscounti) - 1 }) //{showpublic:0}
        //.update({userscounti:4})
        .then(() => {
          //alert("success")
          //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
          dispatch(
            decrementUsersClickCounti2({
              userscounti: parseInt(x.userscounti) - 1,
            }),
          );
        })
        .catch((error) => {
      logActionError(error, "theuserscounti.js", "decrementUsersCounti", typeof uid !== "undefined" ? uid : undefined);
          console.log("error removing link data in firebase, error=" + error);
        })
    );
  };
};
