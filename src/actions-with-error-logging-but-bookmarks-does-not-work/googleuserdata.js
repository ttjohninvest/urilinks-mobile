import { logActionError } from "./errorLogger";

import database from "../firebase/firebase";
import {v4} from "uuid"

export const getGoogleUserData = () => {
  console.log("actions/getGoogleUserData")
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
  console.log("actions/getPhotourl, uid="+uid)
  let s
   return database
      .ref(`users/${uid}/gud`)
      .once("value")
      .then((snapshot) => {
        
       let gud
        console.log("action/getSettings from db, snapshot.val()="+JSON.stringify(snapshot.val()))
        gud = snapshot.val()

         if(gud === undefined || gud === null)
                    dispatch(setGoogleUserData({gud:{}}));
                else dispatch(setGoogleUserData(gud));
       
      }).catch((error) => { logActionError(error, "googleuserdata.js", "getGoogleUserData", typeof uid !== "undefined" ? uid : undefined); throw error; })
    }
};


export const addGoogleUserData = (gud) => ({
  type: "ADD_GOOGLEUSERDATA",
  gud,
});

// export const startAddGoogleUserData = (gud = {}) => {
//   const gud2 = gud
//   console.log("startAddGoogleUserData, gud2="+JSON.stringify(gud2))

//   return (dispatch, getState) => { //0
//     const uid = getState().auth.uid;
  
//     database
//       .ref(`users/${uid}/gud/gud`)
//       .once("value")
//       .then((snapshot) => { //1
//         if(snapshot.val() !== null) {
//         console.log("startAddGoogleUserData, snapshot.val()="+JSON.stringify(snapshot.val()))
//         console.log("startAddGoogleUserData, snapshot.val().theatname="+snapshot.val().theatname)
//         console.log("startAddGoogleUserData, gud2.gud.theatname="+gud2.gud.theatname)
//         if(snapshot.val().theatname !== gud2.gud.theatname) {
//             console.log("!==, startAddGoogleUserData")
//             return database
//               .ref(`users/${uid}/gud`)
//               .update(gud2)
//               .then(() => { //2
//                console.log("actions/gud.js, startAddGoogleUserData, just before the call to dispatch to add google user Data to redux, gud="+JSON.stringify(gud))
//               dispatch(
//                 addGoogleUserData({
//                 ...gud2,
//               }))
//             }) //2

//   } else {
//     //append the guid to the user name
//     //
//     console.log("===, startAddGoogleUserData")
//     gud2.gud.theatname = gud2.gud.theatname+v4()
//     console.log("startAddGoogleUserData, gud2.gud.theatname="+gud2.gud.theatname)
//     return database
//               .ref(`users/${uid}/gud`)
//               .update(gud2)
//               .then(() => { //2
//                console.log("actions/gud.js, startAddGoogleUserData, just before the call to dispatch to add google user Data to redux, gud="+JSON.stringify(gud))
//               dispatch(
//                 addGoogleUserData({
//                 ...gud2,
//               }))
//             }) //2
//   }

//       } else {
//            return database
//               .ref(`users/${uid}/gud`)
//               .update(gud2)
//               .then(() => { //2
//                console.log("actions/gud.js, startAddGoogleUserData, just before the call to dispatch to add google user Data to redux, gud="+JSON.stringify(gud))
//               dispatch(
//                 addGoogleUserData({
//                 ...gud2,
//               }))
//             }) //2
//       }
//   }) //1
// } //0
// }


//this one writes to users/uid and all/users/uid
// export const startAddGoogleUserData = (gud = {}) => {
//   const gud2 = {
//     ...gud,
//     gud: gud.gud ? { ...gud.gud } : {}
//   };

//   console.log(
//     "startAddGoogleUserData, gud2=" + JSON.stringify(gud2)
//   );

//   return async (dispatch, getState) => {
//     const uid = getState().auth.uid;

//     if (!uid) {
//       throw new Error("UID is missing");
//     }

//     try {
//       const gudRef = database.ref(`users/${uid}/gud/gud`);

//       const snapshot = await gudRef.once("value");

//       if (snapshot.val() !== null) {
//         if (snapshot.val().theatname === gud2.gud.theatname) {
//           gud2.gud.theatname =
//             gud2.gud.theatname + v4();
//         }
//       }

//       // Save Google user data.
//       await database
//         .ref(`users/${uid}/gud`)
//         .update(gud2);

//       console.log("Google user data saved, uid=" + uid);

//       // Read the complete user record.
//       const userSnapshot = await database
//         .ref(`users/${uid}`)
//         .once("value");

//       const userData = userSnapshot.val();

//       if (userData !== null) {
//         // Copy the entire user record.
//         await database
//           .ref(`all/users/${uid}`)
//           .set(userData);

//         console.log(
//           "Entire user record copied to all/users/" + uid
//         );
//       }

//       dispatch(addGoogleUserData({ ...gud2 }));

//       return gud2;

//     } catch (error) {
//       console.log(
//         "startAddGoogleUserData ERROR =",
//         error
//       );
//       throw error;
//     }
//   };
// };

//this one writes only to users/uid
export const startAddGoogleUserDataOnly = (gud = {}) => {
  const gud2 = {
    ...gud,
    gud: gud.gud ? { ...gud.gud } : {}
  };

  console.log(
    "startAddGoogleUserDataOnly, gud2=" +
    JSON.stringify(gud2)
  );

  return async (dispatch, getState) => {
    const uid = getState().auth.uid;

    if (!uid) {
      throw new Error("UID is missing");
    }

    try {
      const gudRef = database.ref(`users/${uid}/gud/gud`);

      const snapshot = await gudRef.once("value");

      if (snapshot.val() !== null) {
        if (snapshot.val().theatname === gud2.gud.theatname) {
          gud2.gud.theatname =
            gud2.gud.theatname + v4();
        }
      }

      // Write only to users/{uid}/gud.
      await database
        .ref(`users/${uid}/gud`)
        .update(gud2);

      console.log(
        "Google user data saved to users/" + uid
      );

      dispatch(addGoogleUserData({ ...gud2 }));

      return gud2;

    } catch (error) {
      logActionError(error, "googleuserdata.js", "startAddGoogleUserDataOnly", typeof uid !== "undefined" ? uid : undefined);
      console.log(
        "startAddGoogleUserDataOnly ERROR =",
        error
      );
      throw error;
    }
  };
};



export const removeGoogleUserData = () => ({
  type: "REMOVE_GOOGLEUSERDATA",
});

export const startRemoveGoogleUserData = () => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/gud`)
      .remove()
      .then(() => {
        dispatch(removeGoogleUserData());
      }).catch((error) => { logActionError(error, "googleuserdata.js", "startRemoveGoogleUserData", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// EDIT_LINK
export const editGoogleUserData = (updates) => ({
  type: "EDIT_GOOGLEUSERDATA",
  updates,
});

export const startEditGoogleUserData = (updates) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`users/${uid}/gud`)
      .update(updates)
      .then(() => {
        dispatch(editGoogleUserData(updates));
      }).catch((error) => { logActionError(error, "googleuserdata.js", "startEditGoogleUserData", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// SET_SETTINGS
export const setGoogleUserData = (gud) => ({
  type: "SET_GOOGLEUSERDATA",
  gud,
});

//this puts the links array in the global redux store to be used to list the output
export const startSetGoogleUserData = () => {
  
  return (dispatch, getState) => {
    
    const uid = getState().auth.uid;
    
    return database
      .ref(`users/${uid}/gud`)
      .once("value")
      .then((snapshot) => {
          
        let gud
        //console.log("action/getSettings from db, snapshot.val()="+JSON.stringify(snapshot.val()))
        //console.log("action/getSettings from db, snapshot.val().plan="+snapshot.val().plan)

        console.log(
          "action/getTheplan from db, snapshot.val()=" + snapshot.val()
        );

        //theplan = JSON.stringify(snapshot.val())//JSON.parse(JSON.stringify(snapshot.val()))
        //

        if (snapshot.val() === null) {
          gud = "";
        } else if (snapshot.val() === undefined) {
          gud = "";
        } else {
          gud=snapshot.val();
        }
       
        dispatch(setGoogleUserData(gud))
      
      }).catch(error=>(logActionError(error, "googleuserdata.js", "startSetGoogleUserData", typeof uid !== "undefined" ? uid : undefined), console.log("error="+error)));
  };

};

