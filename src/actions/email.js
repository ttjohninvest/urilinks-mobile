
//import database from "../firebase/firebase";
import { firebase } from "../firebase/firebase";

//import { removeAllData } from "./links";


export const getFollowerEmail = (uid,id) => {
  console.log("actions/getFollowerEmail")
  console.log("user uid="+uid)
        console.log("follower of user uid id="+id)
  
    //const uid = getState().auth.uid;
   console.log("about to call the datbase to get follower email address")
   return firebase.database()
      .ref(`users/${uid}/follower/D9LSg6elood8Yc5gd5oDMp3JNAQ2`) //${id}`)
      .once("value")
      .then((snapshot) => {
        
       let email
        console.log("action/getSettings from db, snapshot.val()="+JSON.stringify(snapshot.val()))
        email = snapshot.val().email

        
        console.log("2 follower email="+email) //this is the email to mail to

        //SendEmail()
       
      }).catch((e)=>{
        console.log("database read error, e ="+JSON.stringify(e))
      })
    
};

export const getEmail = () => {
  console.log("actions/getEmail")
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
  console.log("actions/getEmail, uid="+uid)
  let s
   return firebase.database()
      .ref(`users/${uid}/email`)
      .once("value")
      .then((snapshot) => {
        
       let email
        console.log("action/getSettings from db, snapshot.val()="+JSON.stringify(snapshot.val()))
        email = snapshot.val()

         if(email === undefined || email === null)
                    dispatch(setEmail({email:""}));
                else dispatch(setEmail(email));
       
      })
    }
};


export const addEmail = (email) => ({
  type: "ADD_EMAIL",
  email,
});


export const startAddEmail = (email = {}) => {
  console.log("actions/email.js, startAddEmail, email="+JSON.stringify(email))
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
  
    return firebase.database()
      .ref(`users/${uid}/email`)
      .update(email)
      .then(() => {
        console.log("actions/email.js, startAddEmail, just before the call to dispatch to add settingsData to redux, photpurl="+JSON.stringify(email))
        dispatch(
          addEmail({
            ...email,
          })
        );
      });
  };
};

export const removeEmail = () => ({
  type: "REMOVE_SETTINGS",
});

export const removeAccount = () => ({
  type: "ADD_EMAIL",
});

export const startRemoveEmail = () => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return firebase.database()
      .ref(`users/${uid}/email`)
      .remove()
      .then(() => {
        dispatch(removeEmail());
      });
  };
};

// export const startDeleteAccount = () => {
//   // return (dispatch, getState) => {
//   //   const uid = getState().auth.uid;

   
//     //removeAllData()

//     return (dispatch, getState) => {
//     const uid = getState().auth.uid;
//     console.log("startDeleteAccount, uid="+uid)
//     return database
//       .ref(`users/${uid}`)
//       .remove() //{showpublic:0}
//       .then(() => {
//         //alert("success")
//         console.log("account "+uid+ " deleted")
     
//       })
//       .catch((error) => {
//         console.log("error deleting account "+uid+", error=" + error);
//       });
//   };

//     //if the uid is "" then the entire database of users, will be erased without the following if condition
//     // if(!!uid !== false && uid.length===28) //user id's have 28 characters (numbers and letters). The protects the database.
//     //  return database
//     //   .ref(`users/${uid}`)
//     //   .remove()
//     //   .then(() => {
//     //     dispatch(removeAccount());
//     //   }).catch(()=>{
//     //     console.log("in actions/email.js, failed to remove the user account,"+uid+", from the firebase realtime database")
//     //   })

      
//   //};
// };


// export const startDeleteAccount = () => {
//   return async (dispatch, getState) => {
//     const uid = getState().auth.uid;

//     if (!uid) {
//       console.log("startDeleteAccount ERROR: UID is missing");
//       return;
//     }

//     console.log("startDeleteAccount, uid=" + uid);

//     const userRef = database.ref(`users/${uid}`);
//     const onlineRef = database.ref(`users/${uid}/online`);

//     try {
//       // Cancel the pending disconnect write.
//       await onlineRef.onDisconnect().cancel();

//       console.log("Canceled onDisconnect for UID =", uid);

//       // Remove the entire user's database record.
//       await userRef.remove();

//       console.log("Account " + uid + " deleted");

//     } catch (error) {
//       console.log(
//         "Error deleting account " + uid,
//         error
//       );
//       throw error;
//     }
//   };
// };


export const startDeleteUserChats = (uid) => {
  return async (dispatch) => {
    if (!uid) {
      throw new Error("startDeleteUserChats: UID is missing");
    }

    console.log("Deleting chat records for UID =", uid);

    try {
      const messagesRef = firebase.database().ref("chat/messages");
      const snapshot = await messagesRef.once("value");

      if (!snapshot.exists()) {
        console.log("No chat records found");
        return;
      }

      const updates = {};

      snapshot.forEach((userSnapshot) => {
        const firstUid = userSnapshot.key;

        // Delete conversations stored under this user's UID.
        if (firstUid === uid) {
          updates[`chat/messages/${firstUid}`] = null;
          return;
        }

        // Find conversations where the deleted user
        // appears as the other participant.
        userSnapshot.forEach((nameSnapshot) => {
          nameSnapshot.forEach((otherUserSnapshot) => {
            if (otherUserSnapshot.key === uid) {
              updates[
                `chat/messages/${firstUid}/${nameSnapshot.key}/${uid}`
              ] = null;
            }
          });
        });
      });

      if (Object.keys(updates).length > 0) {
        await firebase.database().ref().update(updates);
      }

      console.log(
        "Finished deleting chat records for UID =",
        uid
      );

    } catch (error) {
      console.log("startDeleteUserChats ERROR =", error);
      throw error;
    }
  };
};


export const startDeleteUserAiVoiceUsage = (uid) => {
  return async (dispatch) => {
    if (!uid) {
      throw new Error(
        "startDeleteUserAiVoiceUsage: UID is missing"
      );
    }

    console.log("Deleting AI voice usage for UID =", uid);

    try {
      const usageRef = firebase.database().ref(`aiVoiceUsage/${uid}`);

      await usageRef.remove();

      console.log(
        "Deleted AI voice usage for UID =", uid
      );

    } catch (error) {
      console.log(
        "startDeleteUserAiVoiceUsage ERROR =", error
      );
      throw error;
    }
  };
};

//startDeleteUserAiVoiceActiveCalls
export const startDeleteUserAiVoiceActiveCalls = (uid) => {
  return async (dispatch) => {
    if (!uid) {
      throw new Error(
        "startDeleteUserAiVoiceActiveCalls: UID is missing"
      );
    }

    console.log("Deleting AI voice active calls usage for UID =", uid);

    try {
      const usageRef = firebase.database().ref(`aiVoiceActiveCalls/${uid}`);

      await usageRef.remove();

      console.log(
        "Deleted AI voice active calls for UID =", uid
      );

    } catch (error) {
      console.log(
        "startDeleteUserAiVoiceActiveCalls ERROR =", error
      );
      throw error;
    }
  };
};


// export const startDeleteAccount = () => {
//   return async (dispatch, getState) => {
//     const uid = getState().auth.uid;

//     if (!uid) {
//       console.log("startDeleteAccount ERROR: UID is missing");
//       return;
//     }

//     console.log("startDeleteAccount, uid=" + uid);

//     const userRef = database.ref(`users/${uid}`);
//     //const allUserRef = database.ref(`all/users/${uid}`);
//     const onlineRef = database.ref(`users/${uid}/online`);

//     try {
//       // Cancel the pending disconnect write.
//       await onlineRef.onDisconnect().cancel();

//       // Delete the user's chat records.
//       await dispatch(startDeleteUserChats(uid));

//       console.log("Deleted chat records for UID =", uid);

//       await dispatch(startDeleteUserAiVoiceUsage(uid))

//       console.log("Deleted AiVoiceUsage records for UID =", uid);

//       await dispatch(startDeleteUserAiVoiceActiveCalls(uid))

//       console.log("Deleted AiVoiceActiveCalls records for UID =", uid);



//       // Delete the user's main database record.
//       await userRef.remove();

//       // Delete the user's record under all/users.
//       //await allUserRef.remove();

//       console.log("Account " + uid + " deleted successfully");

//     } catch (error) {
//       console.log(
//         "Error deleting account " + uid,
//         error
//       );
//       throw error;
//     }
//   };
// };

export const startDeleteAccount = (uid) => {
  console.log("in startDeleteAccount, uid="+uid)
  return async (dispatch, getState) => {
    //const uid = getState().auth.uid;

    if (!uid) {
      console.log("startDeleteAccount ERROR: UID is missing");
      return;
    }

    console.log("startDeleteAccount, uid=" + uid);

    const userRef = firebase.database().ref(`users/${uid}`);
    const onlineRef = firebase.database().ref(`users/${uid}/online`);

    try {
      // FIRST: Cancel the pending disconnect write.
      await onlineRef.onDisconnect().cancel();

      console.log("ON DISCONNECT CANCELLED =", uid);

      // SECOND: Delete the user's main database record.
      return userRef.remove().then(async () => {
        console.log("DATABASE RECORD DELETED =", uid);

        // Delete the user's chat records.
        await dispatch(startDeleteUserChats(uid));

        console.log("Deleted chat records for UID =", uid);

        // Delete AI voice usage records.
        await dispatch(startDeleteUserAiVoiceUsage(uid));

        console.log("Deleted AiVoiceUsage records for UID =", uid);

        // Delete active AI voice calls.
        await dispatch(startDeleteUserAiVoiceActiveCalls(uid));

        console.log("Deleted AiVoiceActiveCalls records for UID =", uid);

        console.log("Account " + uid + " deleted successfully");
      });

    } catch (error) {
      console.error(
        "Error deleting account " + uid,
        error
      );
      throw error;
    }
  };
};




// EDIT_LINK
export const editEmail = (updates) => ({
  type: "EDIT_EMAIL",
  updates,
});

export const startEditEmail = (updates) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return firebase.database()
      .ref(`users/${uid}/email`)
      .update(updates)
      .then(() => {
        dispatch(editEmail(updates));
      });
  };
};

// SET_SETTINGS
export const setEmail = (email) => ({
  type: "SET_EMAIL",
  email,
});

//this puts the links array in the global redux store to be used to list the output
export const startSetEmail = () => {
  
  return (dispatch, getState) => {
    
    const uid = getState().auth.uid;
    
    return firebase.database()
      .ref(`users/${uid}/email`)
      .once("value")
      .then((snapshot) => {
          
        let email
        //console.log("action/getSettings from db, snapshot.val()="+JSON.stringify(snapshot.val()))
        //console.log("action/getSettings from db, snapshot.val().plan="+snapshot.val().plan)

        console.log(
          "action/getTheplan from db, snapshot.val()=" + snapshot.val()
        );

        //theplan = JSON.stringify(snapshot.val())//JSON.parse(JSON.stringify(snapshot.val()))
        //

        if (snapshot.val() === null) {
          email = "";
        } else if (snapshot.val() === undefined) {
          email = "";
        } else {
          email=snapshot.val();
        }
       
        dispatch(setEmail(email))
      
      }).catch(error=>console.log("error="+error));
  };

};

