import { logActionError } from "./errorLogger";
import database from "../firebase/firebase";
import subscriptionid from "../reducers/subscriptionid";

// ADD_LINK
export const addTheplan = (theplan) => ({
  type: "ADD_THEPLAN",
  theplan,
});

// SET_SETTINGS
export const setTheplan = (theplan) => ({
  type: "SET_THEPLAN",
  theplan,
});

export const setTheplan2 = (theplan) => ({
  type: "SET_THEPLAN",
  theplan,
});


export const startAddTheplan = (theplanData = {}) => {
  console.log(
    "startAddTheplan, theplanData=" +
      JSON.stringify(theplanData)
  );

  return (dispatch, getState) => {
    const uid = getState().auth.uid;

    if (typeof uid !== "string" || !uid.trim() || uid === "undefined") {
      console.log("startAddTheplan BLOCKED. Invalid UID =", uid);
      return Promise.resolve();
    }

    return database
      .ref(`users/${uid}/theplan`)
      .update(theplanData)
      .then(() => {
        console.log("startAddTheplan: Firebase update completed");

        dispatch(addTheplan(theplanData));
      })
      .catch((error) => {
      logActionError(error, "theplan.js", "startAddTheplan", typeof uid !== "undefined" ? uid : undefined);
        console.log("startAddTheplan error =", error);
        throw error;
      });
  };
};

export const getTheplan2 = (uid) => {
  console.log("actions/getTheplan2");
  return (dispatch, getState) => {
    //const uid = getState().auth.uid;
    console.log("actions/getTheplan2, uid=" + uid);
    let s;
    return database
     
      .ref(`users/${uid}/theplan`)
      .once("value")
      .then((snapshot) => {
        let theplan
       
        console.log(
          "action/getTheplan2 from db, snapshot.val()=" + JSON.stringify(snapshot.val())
        );

        let zplan={
          customerId:"",
          plan:"free",
          subscriptionId:"",
          uid:uid
        }

        if (snapshot.val() === null) {
          //theplan = "free";
          dispatch(startAddTheplan(zplan))
        } else {
          //theplan=snapshot.val();
          //zplan=snapshot.val();
          dispatch(addTheplan(snapshot.val()));
        }
       
      }).catch((error) => { logActionError(error, "theplan.js", "getTheplan2", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};




// export const getTheplan = (uid) => {
//   console.log("actions/getTheplan, uid="+uid);
//   return (dispatch, getState) => {
//     //const uid = getState().auth.uid;
//     console.log("actions/getTheplan, uid=" + uid);
//     let s;
//     return database
//       //.ref(`users/${uid}/theplan/plan`)
//       .ref(`users/${uid}/theplan`)
//       .once("value")
//       .then((snapshot) => {
       
//         console.log(
//           "11 action/getTheplan from db, snapshot.val()=" + JSON.stringify(snapshot.val())
//         );

//         let zplan={
//           customerId:"",
//           plan:"free",
//           subscriptionId:"",
//           uid:uid
//         }
// //
//         if (snapshot.val() === null) {
//           //theplan = "free";
//           dispatch(startAddTheplan(zplan))
//         } else {
//           //theplan=snapshot.val();
//           //zplan=snapshot.val();
//           //console.log("app.js, zplan="+JSON.stringify(zplan))
//           dispatch(addTheplan(snapshot.val()));
//         }
        
//       });
//   };
// };


export const getTheplan = (uid) => {
  console.log("getTheplan UID = " + uid);

  return async (dispatch) => {
    try {
      if (!uid) {
        throw new Error("getTheplan: UID is missing");
      }

      const theplanRef = database.ref(`users/${uid}/theplan`);

      const snapshot = await theplanRef.once("value");

      if (snapshot.exists()) {
        console.log("getTheplan: Existing plan found");

        const existingPlan = snapshot.val();

        dispatch(addTheplan(existingPlan));

        return existingPlan;
      }

      const newPlan = {
        customerId: "",
        plan: "free",
        subscriptionId: "",
        uid: uid
      };

      console.log("getTheplan: Writing new plan");

      await theplanRef.set(newPlan);

      console.log("getTheplan: New plan saved successfully");

      dispatch(addTheplan(newPlan));

      return newPlan;

    } catch (error) {
      logActionError(error, "theplan.js", "getTheplan", typeof uid !== "undefined" ? uid : undefined);
      console.error("getTheplan ERROR:", error);
      throw error;
    }
  };
};









// REMOVE_SETTINGS
export const removeTheplan = () => ({
  type: "REMOVE_THEPLAN",
});

export const startRemoveTheplan = () => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/theplan`)
      .remove()
      .then(() => {
        dispatch(removeTheplan());
      }).catch((error) => { logActionError(error, "theplan.js", "startRemoveTheplan", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// EDIT_LINK
export const editTheplan = (updates) => ({
  type: "EDIT_THEPLAN",
  updates,
});

export const startEditTheplan = (updates) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/theplan`)
      .update(updates)
      .then(() => {
        dispatch(editTheplan(updates));
      }).catch((error) => { logActionError(error, "theplan.js", "startEditTheplan", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};



//this puts the links array in the global redux store to be used to list the output
// export const startSetTheplan = () => {

//   return (dispatch, getState) => {

//     const uid = getState().auth.uid;

//     return database
//       .ref(`users/${uid}/theplan`)
//       .once("value")
//       .then((snapshot) => {
//         console.log("on startup, startSetTheplan, about to call dispatch(setTheplan(settings));, theplan="+JSON.stringify(snapshot));
//         const xy1 = JSON.parse(JSON.stringify(snapshot))
//         let xy
//         if(xy1) {
//           console.log(xy1.selectedOption1)
//           console.log(xy1.selectedOption2)
//           xy={
//             selectedOption1:xy1.selectedOption1,
//             selectedOption2:xy1.selectedOption2
//           }
//         } else {
//           xy={
//             selectedOption1:"",
//             selectedOption2:""
//           }
//         }

//         dispatch(setSettings(xy))

//       }).catch(error=>console.log("error="+error));
//   };

// };
