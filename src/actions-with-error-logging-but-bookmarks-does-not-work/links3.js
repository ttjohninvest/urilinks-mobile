import { logActionError } from "./errorLogger";
import { v4 } from "uuid";
import database from "../firebase/firebase";
import setHashTags2 from "./hashtags2";
import setHashTags2WithCount2 from "./hashtags2withcount2";

// ADD_LINK
export const addLink3 = (link) => ({
  type: "ADD_LINK3",
  link,
});

export const startAddLink3 = (linkData = {}) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
    const {
      longname = "",
      description = "",
      Url = "",
      yturl = "",
      note = "",
      foldername = "",
      amount = 0,
      createdAt = 0,
      faviconURL = "",
    } = linkData;
    const link = {
      longname,
      description,
      Url,
      yturl,
      note,
      foldername,
      amount,
      createdAt,
      faviconURL,
    };

    //////
    //return false;

    console.log("startAddLink, link=" + JSON.stringify(link));
    if(link !== null && link !== undefined && link !== "")
    return database
      .ref(`users/${uid}/links`)
      .push(link)
      .then((ref) => {
        dispatch(
          addLink3({
            id: ref.key,
            ...link,
          }),
        );
        return true;
      })
      .catch((error) => {
      logActionError(error, "links3.js", "startAddLink3", typeof uid !== "undefined" ? uid : undefined);
        console.log("error adding link data in firebase, error=" + error);
        return false;
      });
  };
};

// REMOVE_LINK
export const removeLink3 = ({ id } = {}) => ({
  type: "REMOVE_LINK3",
  id,
});

export const startRemoveLink3 = ({ id } = {}) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
if(id !== null && id !== undefined && id !== "")
    return database
      .ref(`users/${uid}/links/${id}`)
      .remove()
      .then(() => {
        dispatch(removeLink3({ id }));
      })
      .catch((error) => {
      logActionError(error, "links3.js", "startRemoveLink3", typeof uid !== "undefined" ? uid : undefined);
        console.log("error removing link data in firebase, error=" + error);
      });
  };
};

// EDIT_LINK
export const editLink3 = (id, updates) => ({
  type: "EDIT_LINK3",
  id,
  updates,
});

export const startEditLink3 = (id, updates) => {
  return (dispatch, getState) => {
    const uid = getState().auth.uid;
if(id !== null && id !== undefined && id !== "")
    return database
      .ref(`users/${uid}/links/${id}`)
      .update(updates)
      .then(() => {
        dispatch(editLink(id, updates));
      })
      .catch((error) => {
      logActionError(error, "links3.js", "startEditLink3", typeof uid !== "undefined" ? uid : undefined);
        console.log("error editing link data in firebase, error=" + error);
      });
  };
};

export const setLinks3 = (links) => ({
  type: "SET_LINKS3",
  links,
});

export const setLinksAll3 = (links) => ({
  type: "SET_LINKS_ALL3",
  links,
});

const extractHashtags = (text) => {
  console.log("extractHashTags, text=" + text);
  const regex = /#([a-zA-Z0-9_]+)/g;
  const hashtags = [];
  let match;

  while ((match = regex.exec(text)) !== null) {
    hashtags.push(match[0]);
  }
  console.log("hashtags=" + JSON.stringify(hashtags));
  return hashtags;
};

const removeDuplicates = (stringArray) => {
  const stringifiedArray = stringArray.join(" ");
  const lcstring = !!stringifiedArray && stringifiedArray.toLowerCase();
  const lcStringArray = lcstring.split(" ");
  return [...new Set(lcStringArray)];
};

const countTimesEachHashTagIsUsed = (hashtags) => {
  const length = hashtags.length;
  let newArray = [];

  hashtags.forEach((hashtag) => {
    let count = 0;
    hashtags.forEach((hashtag2) => {
      if (hashtag === hashtag2) {
        count = count + 1;
      }
    });
    newArray.push({ hashtag: hashtag, count: count, longname: "" });
  });
  return newArray;
};

const seen = (hashtag, theSeenArray) => {
  let boolvalue = false;
  theSeenArray.forEach((h1) => {
    if (hashtag === h1) {
      boolvalue = true;
    }
  });
  return boolvalue;
};

//   async function fetchDataForIds(idArray,dispatch) {
//     console.log("in fetchDataForIds")
//     const promises = idArray.map(uid => {
//          return database.ref(`users/${uid}`).once("value")

//   });

//this puts the links array in the global redux store to be used to list the output
//you will need to call urilinks-project-read-all-data to get the database data
export const startSetLinks3 = async (uid) => {
  console.log("startSetLinks3");
  //return (dispatch, getState) => {

  const hashtags = [];
  return await database
    .ref(`users`)
    .once("value")
    .then((snapshot) => {
      const users = snapshot.val();

      if (!users) {
        console.log("No users found.");
        res.json({ message: "no user ids" });
      }

      //const userIds = Object.keys(users);
      //console.log("All user IDs:", userIds);
      const userIds = [];
      userIds[0] = uid;
      

      /////////////////////////////////////////
      const userDataPromises = userIds.map(async (uid2) => {
        //const userDataPromises = async (uid) => {
        //if(userId===uid) {
        return await database
          .ref(`users/${uid2}/links`)
          .once("value")
          .then((snapshot) => {
            let data = snapshot.val();
            //console.log("ZZZ,userId="+userId)
            console.log("ZZZ,userId=" + uid2);
            console.log("ZZZ,data=" + JSON.stringify(data));
            if (data === null) {
              //shis check removed the null error which caused the list qll linkw list to not display at all
              data = {};
              //return { userId, data  };
              return { uid2, data };
            } else {
              //return { userId, data };
              return { uid2, data };
              //return new Promise((resolve, reject)=> { resolve("Hello, World!")})
            }
          })
          .catch((error) => {
      logActionError(error, "links3.js", "startSetLinks3", typeof uid !== "undefined" ? uid : undefined);
            //console.error(`Error reading data for user ${userId}:`, error);
            console.error(`Error reading data for user ${uid2}:`, error);
            //return { userId, error };
            return { uid2, error };
          });
        //}
      });

      let links3 = [];
      return Promise.all(userDataPromises).then((snapshot) => {
        !!snapshot === true &&
          snapshot.forEach((childSnapshot) => {
            console.log(
              "childSnapshot.data=" + JSON.stringify(childSnapshot.data),
            );
            let arrayData = Object.values(childSnapshot.data);
            console.log("1001,arrayData=" + JSON.stringify(arrayData));
            let updatedArray = arrayData.map((obj) => ({
              ...obj,
              id: v4(),
              uid: childSnapshot.userId,
            }));

            // let updatedArray = arrayData.map((obj) => {

            //     if(obj.showpublic === true) {
            //       return { ...obj, id: v4(), uid:childSnapshot.userId }
            //     }

            //   });

            links3.push(...updatedArray);
          });
        //dispatch(setLinks2(links3));
        console.log("1 the links3=" + JSON.stringify(links3, null, 2));
        return links3;
      }).catch((error) => { logActionError(error, "links3.js", "startSetLinks3", typeof uid !== "undefined" ? uid : undefined); throw error; });
    });

  //});
};

export const startSetLinksAll2 = () => {
  return (dispatch, getState) => {
    return database
      .ref(`users`)
      .once("value")
      .then((snapshot) => {
        const linksAll = [];

        snapshot.forEach((childSnapshot) => {
          return database
            .ref(`users/${childSnapshot.key}/links`)
            .once("value")
            .then((snapshot2) => {
              snapshot2.forEach((childSnapshot2) => {
                linksAll.push({
                  id: childSnapshot2.key,
                  ...childSnapshot2.val(),
                });
              });
              console.log(
                "startSetLinksAll, about to call dispatch(setLinksAll(links));",
              );
              dispatch(setLinksAll3(linksAll));
            })
            .catch((error) => (logActionError(error, "links3.js", "startSetLinksAll2", typeof uid !== "undefined" ? uid : undefined), console.log("error=" + error)));
        });
      })
      .catch((error) => (logActionError(error, "links3.js", "startSetLinksAll2", typeof uid !== "undefined" ? uid : undefined), console.log("error=" + error)));
  };
};

export const startSetLinksAll3 = () => {
  return (dispatch, getState) => {
    return database
      .ref(`users`)
      .once("value")
      .then((snapshot) => {
        const linksAll = [];

        snapshot.forEach((childSnapshot) => {
          return database
            .ref(`users/${childSnapshot.key}/links`)
            .once("value")
            .then((snapshot2) => {
              snapshot2.forEach((childSnapshot2) => {
                linksAll.push({
                  id: childSnapshot2.key,
                  ...childSnapshot2.val(),
                });
              });
              console.log(
                "startSetLinksAll, about to call dispatch(setLinksAll(links));",
              );
              dispatch(setLinksAll3(linksAll));
            })
            .catch((error) => (logActionError(error, "links3.js", "startSetLinksAll3", typeof uid !== "undefined" ? uid : undefined), console.log("error=" + error)));
        });
      })
      .catch((error) => (logActionError(error, "links3.js", "startSetLinksAll3", typeof uid !== "undefined" ? uid : undefined), console.log("error=" + error)));
  };
};
