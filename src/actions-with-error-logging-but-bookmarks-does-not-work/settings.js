import { logActionError } from "./errorLogger";

import database from "../firebase/firebase";

export const getSettings = () => {
  console.log("actions/getSettings")
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
  console.log("actions/getSettings, uid="+uid)
  let s
   return database
      .ref(`users/${uid}/settings`)
      .once("value")
      .then((snapshot) => {
        
       let settings
        console.log("action/getSettings from db, snapshot.val()="+JSON.stringify(snapshot.val()))
        settings = snapshot.val()
//         if(settings===null) {
//         settings = {
//           ...snapshot.val()
//         }
//         }
//         else if(settings.plan === undefined) {
//  settings = {
//   ...snapshot.val()
         
//         }
//         }
       
        //dispatch(setSettings(snapshot.val()));
        //dispatch(setSettings(settings));
         if(settings === undefined || settings === null)
                    dispatch(setSettings({
  settingsOption1:"",
  settingsOption2:"",
  group:"",
  photoURL:"",
  plan:"free"
}));
                else dispatch(setSettings(settings));
       
      }).catch((error) => { logActionError(error, "settings.js", "getSettings", typeof uid !== "undefined" ? uid : undefined); throw error; })
    }
};

// ADD_LINK
export const addSettings = (settings) => ({
  type: "ADD_SETTINGS",
  settings,
});


export const startAddSettings = (settingsData = {}) => {
  console.log("startAddSettings, settingsData="+JSON.stringify(settingsData))
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
  
    return database
      .ref(`users/${uid}/settings`)
      //.push(settingsData)
      .update(settingsData)
      .then(() => {
        console.log("in startAddSettings, just before the call to dispatch to add settingsData to redux")
        dispatch(
          addSettings({
            ...settingsData,
          })
        );
      }).catch((error) => { logActionError(error, "settings.js", "startAddSettings", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// REMOVE_SETTINGS
export const removeSettings = () => ({
  type: "REMOVE_SETTINGS",
});

export const startRemoveSettings = () => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/settings`)
      .remove()
      .then(() => {
        dispatch(removeSettings());
      }).catch((error) => { logActionError(error, "settings.js", "startRemoveSettings", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// EDIT_LINK
export const editSettings = (updates) => ({
  type: "EDIT_SETTINGS",
  updates,
});

export const startEditSettings = (updates) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/settings`)
      .update(updates)
      .then(() => {
        dispatch(editSettings(updates));
      }).catch((error) => { logActionError(error, "settings.js", "startEditSettings", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// SET_SETTINGS
export const setSettings = (settings) => ({
  type: "SET_SETTINGS",
  settings,
});

//this puts the links array in the global redux store to be used to list the output
export const startSetSettings = () => {
  
  return (dispatch, getState) => {
    
    const uid = getState().auth.uid;
    
    return database
      .ref(`users/${uid}/settings`)
      .once("value")
      .then((snapshot) => {
        console.log("on startup, startSetSettings, about to call dispatch(setSettings(settings));, settings="+JSON.stringify(snapshot));
        console.log("on startup, startSetSettings, about to call dispatch(setSettings(settings));, snapshot.selectionOption1="+snapshot.selectedOption1);
        console.log("on startup, startSetSettings, about to call dispatch(setSettings(settings));, snapshot.selectionOption2="+snapshot.selectedOption2);
        const xy1 = JSON.parse(JSON.stringify(snapshot))
        let xy
        if(xy1) {
          console.log(xy1.selectedOption1)
          console.log(xy1.selectedOption2)
          xy={
            selectedOption1:xy1.selectedOption1,
            selectedOption2:xy1.selectedOption2
          }
        } else {
          xy={
            selectedOption1:"",
            selectedOption2:""
          }
        }
       
        dispatch(setSettings(xy))
      
      }).catch(error=>(logActionError(error, "settings.js", "startSetSettings", typeof uid !== "undefined" ? uid : undefined), console.log("error="+error)));
  };

};

