import { logActionError } from "./errorLogger";
import Constants from "./../components/Constants"
import database from "../firebase/firebase";
import subscriptionid from "../reducers/subscriptionid";





  const baseUrl = window.location.origin;
  



// SET_SETTINGS
export const setThesharablelink = (thesharablelink) => ({
  type: "SET_THESHARABLELINK",
  thesharablelink,
});

export const startAddThesharablelink = (thesharablelinkData = {}) => {
  console.log(
    "startAddThesharablelink, thesharablelinkData=" +
      JSON.stringify(thesharablelinkData)
  );

  return (dispatch, getState) => {
    const uid = getState().auth.uid;

    // Prevent writing to an invalid user ID.
    if (typeof uid !== "string" || !uid.trim() || uid === "undefined") {
      console.log("startAddThesharablelink BLOCKED. Invalid UID =", uid);
      return Promise.resolve();
    }

    return database
      .ref(`users/${uid}/thesharablelink`)
      .update(thesharablelinkData)
      .then(() => {
        console.log("startAddThesharablelink: Firebase update completed");

        dispatch(addThesharablelink(thesharablelinkData));
      })
      .catch((error) => {
      logActionError(error, "thesharablelink.js", "startAddThesharablelink", typeof uid !== "undefined" ? uid : undefined);
        console.log("startAddThesharablelink error =", error);
        throw error;
      });
  };
};

export const getThesharablelink2 = (uid) => {
  console.log("actions/getThesharablelink2");
  return (dispatch, getState) => {
    //const uid = getState().auth.uid;
    console.log("actions/getThesharablelink2, uid=" + uid);
    let s;
    return database
      .ref(`users/${uid}/thesharablelink`)
      .once("value")
      .then((snapshot) => {
        let thesharablelink;

        console.log(
          "action/getThesharablelink2 from db, snapshot.val()=" +
            JSON.stringify(snapshot.val()),
        );

        let zsharablelink = {
          sharablelink:
            baseUrl+"/dashboard?signup=0&x=readonly&source=shared&id=" + uid,
        };

        if (snapshot.val() === null) {
          //theplan = "free";
          dispatch(startAddThesharablelink(zsharablelink));
        } else {
          //theplan=snapshot.val();
          //zplan=snapshot.val();
          dispatch(addThesharablelink(snapshot.val()));
        }
      }).catch((error) => { logActionError(error, "thesharablelink.js", "getThesharablelink2", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

export const getThesharablelink = (uid) => {
  console.log("actions/getThesharablelink, uid=" + uid);
  return (dispatch, getState) => {
    //const uid = getState().auth.uid;
    console.log("actions/getThesharablelink, uid=" + uid);
    let s;
    return (
      database
        //.ref(`users/${uid}/theplan/plan`)
        .ref(`users/${uid}/thesharablelink`)
        .once("value")
        .then((snapshot) => {
          console.log(
            "11 action/getThesharablelink from db, snapshot.val()=" +
              JSON.stringify(snapshot.val()),
          );

          let zsharablelink = {
            sharablelink: baseUrl + "/dashboard?signup=0&x=readonly&source=shared&id=" + uid,
          };
          ////
          if (snapshot.val() === null) {
            //theplan = "free";
            dispatch(startAddThesharablelink(zsharablelink));
          } else {
            //theplan=snapshot.val();
            //zplan=snapshot.val();
            //console.log("app.js, zplan="+JSON.stringify(zplan))
            dispatch(addThesharablelink(snapshot.val()));
          }
        }).catch((error) => { logActionError(error, "thesharablelink.js", "getThesharablelink", typeof uid !== "undefined" ? uid : undefined); throw error; })
    );
  };
};

// REMOVE_SETTINGS
export const removeThesharablelink = () => ({
  type: "REMOVE_THESHARABLELINK",
});

export const startRemoveThesharablelink = () => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/thesharablelink`)
      .remove()
      .then(() => {
        dispatch(removeThesharablelink());
      }).catch((error) => { logActionError(error, "thesharablelink.js", "startRemoveThesharablelink", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// EDIT_LINK
export const editThesharablelink = (updates) => ({
  type: "EDIT_THESHARABLELINK",
  updates,
});

export const startEditThesharablelink = (updates) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/thesharablelink`)
      .update(updates)
      .then(() => {
        dispatch(editThesharablelink(updates));
      }).catch((error) => { logActionError(error, "thesharablelink.js", "startEditThesharablelink", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

export const addThesharablelink = (thesharablelink) => ({
  type: "ADD_THESHARABLELINK",
  thesharablelink,
});

export const incrementSharableLinkClickCount2 = (thesharablelink) => ({
  type: "INCREMENT_SHARABLE_LINK_COUNT",
  thesharablelink,
});

export const decrementSharableLinkClickCount2 = (thesharablelink) => ({
  type: "DECREMENT_SHARABLE_LINK_COUNT",
  thesharablelink,
});

export const incrementSharableLinkClickCount = (x) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    // alert("incrementClickCount, uid="+uid)
    //update(dbRef, { value: increment(1) });
    return database
      .ref(`users/${uid}/thesharablelink`)
      .update({ sharablelink: parseInt(x.sharablelink) + 1 }) //{showpublic:0}
      .then(() => {
        //alert("success")
        //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
        dispatch(
          incrementSharableLinkClickCount2({
            sharablelink: parseInt(x.sharablelink) + 1,
          }),
        );
      })
      .catch((error) => {
      logActionError(error, "thesharablelink.js", "incrementSharableLinkClickCount", typeof uid !== "undefined" ? uid : undefined);
        console.log("error removing link data in firebase, error=" + error);
      });
  };
};

export const decrementSharableLinkClickCount = (x) => {
  //alert("incrementLinkClickCount, id="+id+", frequency="+frequency)
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    //update(dbRef, { value: increment(1) });
    return (
      database
        .ref(`users/${uid}/thesharablelink`)
        .update({ sharablelink: parseInt(x.sharablelink) - 1 }) //{showpublic:0}
        //.update({sharablelink:4})
        .then(() => {
          //alert("success")
          //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
          dispatch(
            decrementSharableLinkClickCount2({
              sharablelink: parseInt(x.sharablelink) - 1,
            }),
          );
        })
        .catch((error) => {
      logActionError(error, "thesharablelink.js", "decrementSharableLinkClickCount", typeof uid !== "undefined" ? uid : undefined);
          console.log("error removing link data in firebase, error=" + error);
        })
    );
  };
};
