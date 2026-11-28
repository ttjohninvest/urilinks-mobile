import { logActionError } from "./errorLogger";
import database from "../firebase/firebase";
import subscriptionid from "../reducers/subscriptionid";



// SET_SETTINGS
export const setThehashtagsisopen = (thehashtagsisopen) => ({
  type: "SET_THEHASHTAGSISOPEN",
  thehashtagsisopen,
});

export const startAddThehashtagsisopen = (thehashtagsisopenData = {}) => {
  console.log(
    "startAddThehashtagsisopen, thehashtagsisopenData=" +
      JSON.stringify(thehashtagsisopenData)
  );

  return (dispatch, getState) => {
    const uid = getState().auth.uid;

    // Do not write to Firebase without a valid user ID.
    if (!uid || uid === "undefined") {
      console.log(
        "startAddThehashtagsisopen stopped: invalid uid =", uid
      );
      return Promise.resolve();
    }

    return database
      .ref(`users/${uid}/thehashtagsisopen`)
      .update(thehashtagsisopenData)
      .then(() => {
        console.log("startAddThehashtagsisopen: Firebase update completed");

        dispatch(addThehashtagsisopen(thehashtagsisopenData));
      })
      .catch((error) => {
      logActionError(error, "thehashtagsisopen.js", "startAddThehashtagsisopen", typeof uid !== "undefined" ? uid : undefined);
        console.log("startAddThehashtagsisopen error =", error);
        throw error;
      });
  };
};

export const getThehashtagsisopen2 = (uid) => {
  console.log("actions/getThehashtagsisopen2");
  return (dispatch, getState) => {
    //const uid = getState().auth.uid;
    console.log("actions/getThehashtagsisopen2, uid=" + uid);
    let s;
    return database
     
      .ref(`users/${uid}/thehashtagsisopen`)
      .once("value")
      .then((snapshot) => {
        let thehashtagsisopen
       
        console.log(
          "action/getThehashtagsisopen2 from db, snapshot.val()=" + JSON.stringify(snapshot.val())
        );

        let zhashtagsisopen={
           hashtagsisopen:0
        }

         dispatch(startAddThehashtagsisopen(zhashtagsisopen)) //always reinitialize it if it was open when the program was closed

        // if (snapshot.val() === null) {
        //   //theplan = "free";
        //   dispatch(startAddThehashtagsisopen(zhashtagsisopen))
        // } else {
        //   //theplan=snapshot.val();
        //   //zplan=snapshot.val();
        //   dispatch(addThehashtagsisopen(snapshot.val()));
        // }
       
      }).catch((error) => { logActionError(error, "thehashtagsisopen.js", "getThehashtagsisopen2", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

export const getThehashtagsisopen = (uid) => {
  console.log("actions/getThehashtagsisopen, uid="+uid);
  return (dispatch, getState) => {
    //const uid = getState().auth.uid;
    console.log("actions/getThehashtagsisopen, uid=" + uid);
    let s;
    return database
      //.ref(`users/${uid}/theplan/plan`)
      .ref(`users/${uid}/thehashtagsisopen`)
      .once("value")
      .then((snapshot) => {
       
        console.log(
          "11 action/getThehashtagsisopen from db, snapshot.val()=" + JSON.stringify(snapshot.val())
        );

        let zhashtagsisopen={
           hashtagsisopen:0
        }
////
        dispatch(startAddThehashtagsisopen(zhashtagsisopen)) //always reinitialize it if it was open when the program was closed

        // if (snapshot.val() === null) {
        //   //theplan = "free";
        //   dispatch(startAddThehashtagsisopen(zhashtagsisopen))
        // } else {
        //   //theplan=snapshot.val();
        //   //zplan=snapshot.val();
        //   //console.log("app.js, zplan="+JSON.stringify(zplan))
        //   dispatch(addThehashtagsisopen(snapshot.val()));
        // }
        
      }).catch((error) => { logActionError(error, "thehashtagsisopen.js", "getThehashtagsisopen", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};




// REMOVE_SETTINGS
export const removeThehashtagsisopen = () => ({
  type: "REMOVE_THEHASHTAGSISOPEN",
});

export const startRemoveThehashtagsisopen = () => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/thehashtagsisopen`)
      .remove()
      .then(() => {
        dispatch(removeThehashtagsisopen());
      }).catch((error) => { logActionError(error, "thehashtagsisopen.js", "startRemoveThehashtagsisopen", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// EDIT_LINK
export const editThehashtagsisopen = (updates) => ({
  type: "EDIT_THEHASHTAGSISOPEN",
  updates,
});

export const startEditThehastagsisopen = (updates) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/thehashtagsisopen`)
      .update(updates)
      .then(() => {
        dispatch(editThehashtagsisopen(updates));
      }).catch((error) => { logActionError(error, "thehashtagsisopen.js", "startEditThehastagsisopen", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};


export const addThehashtagsisopen = (thehashtagsisopen) => ({
  type: "ADD_THEHASHTAGSISOPEN",
  thehashtagsisopen,
});

export const incrementHashtagsIsOpenClickCount2 = (thehashtagsisopen) => ({
  type: "INCREMENT_HASHTAGS_ISOPEN_COUNT",
  thehashtagsisopen,
});

export const decrementHashtagsIsOpenClickCount2 = (thehashtagsisopen) => ({
  type: "DECREMENT_HASHTAGS_ISOPEN_COUNT",
  thehashtagsisopen,
});

export const incrementHashtagsIsOpenClickCount = (x) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    // alert("incrementClickCount, uid="+uid)
    //update(dbRef, { value: increment(1) });
    return database
      .ref(`users/${uid}/thehashtagsisopen`)
      .update({hashtagsisopen:parseInt(x.hashtagsisopen)+1}) //{showpublic:0}
      .then(() => {
        //alert("success")
        //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
        dispatch(incrementHashtagsIsOpenClickCount2({hashtagsisopen:parseInt(x.hashtagsisopen)+1}));
       
      })
      .catch((error) => {
      logActionError(error, "thehashtagsisopen.js", "incrementHashtagsIsOpenClickCount", typeof uid !== "undefined" ? uid : undefined);
        console.log("error removing link data in firebase, error=" + error);
      });
  };
};

export const decrementHashtagsIsOpenClickCount = (x) => {
  //alert("incrementLinkClickCount, id="+id+", frequency="+frequency)
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    //update(dbRef, { value: increment(1) });
    return database
      .ref(`users/${uid}/thehashtagsisopen`)
      .update({hashtagsisopen:parseInt(x.hashtagsisopen)-1}) //{showpublic:0}
      //.update({totalstars:4}) 
      .then(() => {
        //alert("success")
        //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
        dispatch(decrementHashtagsIsOpenClickCount2({hashtagsisopen:parseInt(x.hashtagsisopen)-1}));
      })
      .catch((error) => {
      logActionError(error, "thehashtagsisopen.js", "decrementHashtagsIsOpenClickCount", typeof uid !== "undefined" ? uid : undefined);
        console.log("error removing link data in firebase, error=" + error);
      });
  };
};
