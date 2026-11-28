import { logActionError } from "./errorLogger";
import database from "../firebase/firebase";
import subscriptionid from "../reducers/subscriptionid";

// SET_SETTINGS
export const setThesignupcount = (thesignupcount) => ({
  type: "SET_THESIGNUPCOUNT",
  thesignupcount,
});

export const startAddThesignupcount = (thesignupcountData = {}) => {
  console.log(
    "startAddThesignupcount, thesignupcountData=" +
      JSON.stringify(thesignupcountData),
  );
  return (dispatch, getState) => {
    //const uid = getState().auth.uid;

    return (
      database
        .ref(`thesignupcount`)
        //.push(settingsData)
        .update(thesignupcountData)
        .then(() => {
          console.log(
            "in startAddTheplan, just before the call to dispatch to add theplanData to redux",
          );

          dispatch(addThesignupcount(thesignupcountData));
        }).catch((error) => { logActionError(error, "thesignupcount.js", "startAddThesignupcount", typeof uid !== "undefined" ? uid : undefined); throw error; })
    );
  };
};

export const getThesignupcount2 = () => {
  return (dispatch, getState) => {
    return Promise.resolve();
  };
};

// export const getThesignupcount2 = () => {
//   console.log("actions/getThesignupcount2");
//   return (dispatch, getState) => {
   
//     return database

//       .ref(`thesignupcount`)
//       .once("value")
//       .then((snapshot) => {
//         if (snapshot.val() === null) {
//         } else {
//           dispatch(addThesignupcount(snapshot.val()));
//         }
//       });
//   };
// };


export const getThesignupcount = () => {
  return (dispatch, getState) => {
    return Promise.resolve();
  };
};

// export const getThesignupcount = (z2) => {
//   console.log("actions/getThesignupcount, z2="+z2);
//   return (dispatch, getState) => {
//     let s;
//     return database

//       .ref(`thesignupcount`)
//       .once("value")
//       .then((snapshot) => {
//         let zsignupcount = {
//           signupcount: 0,
//         };

//         if (snapshot.val() === null) {
          
//           dispatch(startAddThesignupcount(zsignupcount));
//         } else {
          
//           let x = snapshot.val();
//           //if(!!z2===true && z2!==2)
//           if(z2===null)
//           if (x.signupcount === undefined || x.signupcount === null)
//             x.signupcount = 0;
//           else x.signupcount += 1;
//           console.log(
//             "updating signupcount,zsignupcounti.signupcount=" +
//               JSON.stringify(x),
//           );

//           return database
//             .ref(`thesignupcount`)
//             .update(x) //{showpublic:0}
//             .then(() => {
//               dispatch(addThesignupcount(x));
//             })
//             .catch((error) => {
//               console.log(
//                 "error removing link data in firebase, error=" + error,
//               );
//             });
//         }
//       });
//   };
// };

// REMOVE_SETTINGS
export const removeThesignupcount = () => ({
  type: "REMOVE_THESIGNUPCOUNT",
});

export const startRemoveThesignupcount = () => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`thesignupcount`)
      .remove()
      .then(() => {
        dispatch(removeThesignupcount());
      }).catch((error) => { logActionError(error, "thesignupcount.js", "startRemoveThesignupcount", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

// EDIT_LINK
export const editThesignupcount = (updates) => ({
  type: "EDIT_THESIGNUPCOUNT",
  updates,
});

export const startEditThesignupcount = (updates) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    return database
      .ref(`thesignupcount`)
      .update(updates)
      .then(() => {
        dispatch(editThesignupcount(updates));
      }).catch((error) => { logActionError(error, "thesignupcount.js", "startEditThesignupcount", typeof uid !== "undefined" ? uid : undefined); throw error; });
  };
};

export const addThesignupcount = (thesignupcount) => ({
  type: "ADD_THESIGNUPCOUNT",
  thesignupcount,
});

export const incrementSignupClickCount2 = (thesignupcount) => ({
  type: "INCREMENT_SIGNUP_COUNT",
  thesignupcount,
});

export const decrementSignupClickCount2 = (thesignupcount) => ({
  type: "DECREMENT_SIGNUP_COUNT",
  thesignupcount,
});

export const incrementSignupClickCount = (x) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    // alert("incrementClickCount, uid="+uid)
    //update(dbRef, { value: increment(1) });
    return database
      .ref(`thesignupcount`)
      .update({ signupcount: parseInt(x.signupcount) + 1 }) //{showpublic:0}
      .then(() => {
        //alert("success")
        //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
        dispatch(
          incrementSignupClickCount2({
            signupcount: parseInt(x.signupcount) + 1,
          }),
        );
      })
      .catch((error) => {
      logActionError(error, "thesignupcount.js", "incrementSignupClickCount", typeof uid !== "undefined" ? uid : undefined);
        console.log("error removing link data in firebase, error=" + error);
      });
  };
};




// export const decrementSignupCount = (x) => {
//   console.log("actions/decrementSignupCount");
//   return (dispatch, getState) => {
   
//     database.ref(`users/thesignupcount`)
//             .update(x) 
//             .then(() => {
//               dispatch(addThesignupcount(x));
//             })
//             .catch((error) => {
//               console.log(
//                 "error decrementSignupCount, error=" + error,
//               );
//             });
        
//           }
// }

export const decrementSignupCount = (x) => {
  //alert("incrementLinkClickCount, id="+id+", frequency="+frequency)
  return (dispatch, getState) => {
    //const uid = getState().auth.uid;
    //update(dbRef, { value: increment(1) });
    return database
      .ref(`thesignupcount`)
      .update({signupcount:parseInt(x.signupcount)-0}) //{showpublic:0}
      //.update({totalstars:4}) 
      .then(() => {
        //alert("success")
        //alert("{frequency:frequency+1}"+JSON.stringify({frequency:frequency+1}))
        dispatch(decrementSignupClickCount2({signupcount:parseInt(x.signupcount)-0}));
      })
      .catch((error) => {
      logActionError(error, "thesignupcount.js", "decrementSignupCount", typeof uid !== "undefined" ? uid : undefined);
        console.log("error removing link data in firebase, error=" + error);
      });
  };
};