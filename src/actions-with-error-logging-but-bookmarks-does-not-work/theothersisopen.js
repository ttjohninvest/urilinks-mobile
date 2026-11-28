import { logActionError } from "./errorLogger";
import database from "../firebase/firebase";
import subscriptionid from "../reducers/subscriptionid";



// SET_SETTINGS
export const setTheothersisopen = (theothersisopen) => ({
  type: "SET_THEHASHTAGSISOPEN",
  theothersisopen,
});

export const startAddTheothersisopen = (theothersisopenData = {}) => {
  console.log(
    "startAddTheothersisopen, theothersisopenData=" +
      JSON.stringify(theothersisopenData)
  );

  return (dispatch, getState) => {
    const uid = getState().auth.uid;

    if (typeof uid !== "string" || !uid.trim() || uid === "undefined") {
      console.log("BLOCKED Firebase write. Invalid UID =", uid);
      return Promise.resolve();
    }

    return database
      .ref(`users/${uid}/theothersisopen`)
      .update(theothersisopenData)
      .then(() => {
        console.log("startAddTheothersisopen: Firebase update completed");

        dispatch(addTheothersisopen(theothersisopenData));
      })
      .catch((error) => {
      logActionError(error, "theothersisopen.js", "startAddTheothersisopen", typeof uid !== "undefined" ? uid : undefined);
        console.log("startAddTheothersisopen error =", error);
        throw error;
      });
  };
};

export const getTheothersisopen2 = (id) => {
  console.log("actions/getTheothersisopen2");
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    console.log("actions/getTheothersisopen2, uid=" + uid);
    let s;
    return database
     
      .ref(`users/${uid}/theothersisopen`)
      .once("value")
      .then((snapshot) => {
        let theothersisopen
       
        console.log(
          "action/getTheothersisopen2 from db, snapshot.val()=" + JSON.stringify(snapshot.val())
        );

        let zothersisopen={
           othersisopen:0
        }

         dispatch(startAddTheothersisopen(zothersisopen)) //always reinitialize it if it was open when the program was closed

        // if (snapshot.val() === null) {
        //   //theplan = "free";
        //   dispatch(startAddTheothersisopen(zhashtagsisopen))
        // } else {
        //   //theplan=snapshot.val();
        //   //zplan=snapshot.val();
        //   dispatch(addTheothersisopen(snapshot.val()));
        // }
       
      }).catch((error) => { logActionError(error, "theothersisopen.js", "getTheothersisopen2", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

export const getTheothersisopen = (uid) => {
  console.log("actions/getTheothersisopen, uid="+uid);
  return (dispatch, getState) => {
    //const uid = getState().auth.uid;
    console.log("actions/getTheothersisopen, uid=" + uid);
    let s;
    return database
      //.ref(`users/${uid}/theplan/plan`)
      .ref(`users/${uid}/theothersisopen`)
      .once("value")
      .then((snapshot) => {
       
        console.log(
          "11 action/getTheothersisopen from db, snapshot.val()=" + JSON.stringify(snapshot.val())
        );

        let zothersisopen={
           othersisopen:0
        }
////
        dispatch(startAddTheothersisopen(zothersisopen)) //always reinitialize it if it was open when the program was closed

        // if (snapshot.val() === null) {
        //   //theplan = "free";
        //   dispatch(startAddTheothersisopen(zhashtagsisopen))
        // } else {
        //   //theplan=snapshot.val();
        //   //zplan=snapshot.val();
        //   //console.log("app.js, zplan="+JSON.stringify(zplan))
        //   dispatch(addTheothersisopen(snapshot.val()));
        // }
        
      }).catch((error) => { logActionError(error, "theothersisopen.js", "getTheothersisopen", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};




// REMOVE_SETTINGS
export const removeTheothersisopen = () => ({
  type: "REMOVE_THEOTHERSISOPEN",
});

export const startRemoveTheothersisopen = () => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/theothersisopen`)
      .remove()
      .then(() => {
        dispatch(removeTheothersisopen());
      }).catch((error) => { logActionError(error, "theothersisopen.js", "startRemoveTheothersisopen", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// EDIT_LINK
export const editTheothersisopen = (updates) => ({
  type: "EDIT_THEOTHERSISOPEN",
  updates,
});

export const startEditTheothersisopen = (updates) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/theothersisopen`)
      .update(updates)
      .then(() => {
        dispatch(editTheothersisopen(updates));
      }).catch((error) => { logActionError(error, "theothersisopen.js", "startEditTheothersisopen", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};


export const addTheothersisopen = (theothersisopen) => ({
  type: "ADD_THEOTHERSISOPEN",
  theothersisopen,
});

export const incrementOthersIsOpenClickCount2 = (theothersisopen) => ({
  type: "INCREMENT_OTHERS_ISOPEN_COUNT",
  theothersisopen,
});

export const decrementOthersIsOpenClickCount2 = (theothersisopen) => ({
  type: "DECREMENT_OTHERS_ISOPEN_COUNT",
  theothersisopen,
});

export const incrementOthersIsOpenClickCount = (x) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    // alert("incrementClickCount, uid="+uid)
    //update(dbRef, { value: increment(1) });
    return database
      .ref(`users/${uid}/theothersisopen`)
      .update({othersisopen:parseInt(x.othersisopen)+1}) //{showpublic:0}
      .then(() => {
        //alert("success")
        //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
        dispatch(incrementOthersIsOpenClickCount2({othersisopen:parseInt(x.othersisopen)+1}));
       
      })
      .catch((error) => {
      logActionError(error, "theothersisopen.js", "incrementOthersIsOpenClickCount", typeof uid !== "undefined" ? uid : undefined);
        console.log("error removing link data in firebase, error=" + error);
      });
  };
};

export const decrementOthersIsOpenClickCount = (x) => {
  //alert("incrementLinkClickCount, id="+id+", frequency="+frequency)
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    //update(dbRef, { value: increment(1) });
    return database
      .ref(`users/${uid}/theothersisopen`)
      .update({othersisopen:parseInt(x.othersisopen)-1}) //{showpublic:0}
      //.update({totalstars:4}) 
      .then(() => {
        //alert("success")
        //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
        dispatch(decrementOthersIsOpenClickCount2({othersisopen:parseInt(x.othersisopen)-1}));
      })
      .catch((error) => {
      logActionError(error, "theothersisopen.js", "decrementOthersIsOpenClickCount", typeof uid !== "undefined" ? uid : undefined);
        console.log("error removing link data in firebase, error=" + error);
      });
  };
};
