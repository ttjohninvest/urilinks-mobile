import { chatKey, chatIndexUpdates, chatDisplayName, useChatSubmittedName } from "../firebase/chatStorage";
import React, { useEffect, useState, useRef } from "react";
//import PropTypes from 'prop-types';
//import firebase from 'firebase/app';
//import 'firebase/database'; // Import the Realtime Database SDK
import { firebase } from "../firebase/firebase";
import database from "./../firebase/firebase";
import { useRtdbQuery } from "./../chat/hooks"; // Replaced Firestore hook with RTDB hook
// Components
import Message from "./Message";

let channelRenderCount = 0;

//const Channel = ({ user = null }) => {
const ChannelContent = (props) => {
  channelRenderCount++;

console.log("CHANNEL RENDER COUNT =", channelRenderCount);
  const [language, setLanguage] = useState("en");
  const [photourl, setPhotourl] = useState(null);
  const [profilePhotoURL, setProfilePhotoURL] = useState(null);
  const [deletedNotice, setDeletedNotice] = useState("");
  // console.log("Channel, user="+JSON.stringify(user))
  //const theurl=`chat/messages/${props.id2}/${submittedName2}/${props.id}/${submittedName1}/3`

  //const params = new URLSearchParams(window.location.search);
  const chatsetting = props.chatsetting; //params.get("chatsetting");

  const name2 = "uid";
  const name1 = "uid";
  const submittedName2 = useChatSubmittedName(props.id2);
  const submittedName1 = useChatSubmittedName(props.id);
  const theurl = `chat/messages/${chatKey(props.id2, props.id)}`;

  console.log("Channel, theurl=" + theurl);
  //const messagesRef= database.ref(`chat/messages/${props.id2}/${props.id}`)



  // const messagesRef = database.ref(theurl);
  // // // Realtime Database query replacing Firestore query
  // const messages = useRtdbQuery(
  //   messagesRef.orderByChild("createdAt").limitToLast(100),
  // );

  const messagesRef = React.useMemo(() => {
  return database.ref(theurl);
}, [theurl]);

const messagesQuery = React.useMemo(() => {
  return messagesRef.orderByChild("createdAt").limitToLast(100);
}, [messagesRef]);

const messages = useRtdbQuery(messagesQuery);

// Always give the message display a safe array.
const messageList = Array.isArray(messages)
  ? messages
  : messages && Array.isArray(messages.messages)
    ? messages.messages
    : [];






  //alert("messages="+JSON.stringify(messages))
  //alert("messages.messages="+JSON.stringify(messages.messages))
  const [newMessage, setNewMessage] = useState("");
  const inputRef = useRef();
  const bottomListRef = useRef();

  /*
 sp: {
    selectChat: "",
    messagePlaceholder: "",
    send: "",
    deleteChat: "",
    titlepart1: "",
    titlepart2: "",
    titlepart3: "",
    titlepart4: ""
  }
  */

  const text = {
    en: {
      selectChat: "Select a chat",
      messagePlaceholder: "Enter a message",
      send: "Send",
      deleteChat: "Delete Chat",
      titlepart1: "Welcome to urilinks chat. ",
      titlepart2: "and",
      titlepart3: "are in communication. You can still send a message to ",
      titlepart4: " if the other person is not online.",
    },

    ja: {
      selectChat: "チャットを選択",
      messagePlaceholder: "メッセージを入力",
      send: "送信",
      deleteChat: "チャットを削除",
      titlepart1: "「urilinksチャットへようこそ。",
      titlepart2: "と",
      titlepart3: "は通信中です。相手がオンラインでなくても、",
      titlepart4: "にメッセージを送信できます。」",
    },

    es: {
      selectChat: "Seleccionar un chat",
      messagePlaceholder: "Escriba un mensaje",
      send: "Enviar",
      deleteChat: "Eliminar chat",
      titlepart1: "Bienvenido al chat de urilinks. ",
      titlepart2: "y",
      titlepart3: "Están en comunicación. Puedes seguir enviando un mensaje a ",
      titlepart4: "No está conectado.",
    },

    fr: {
      selectChat: "Sélectionner une discussion",
      messagePlaceholder: "Entrez un message",
      send: "Envoyer",
      deleteChat: "Supprimer la discussion",
      titlepart1: "Bienvenue sur le chat UriLinks. ",
      titlepart2: "et",
      titlepart3:
        "sont en communication. Vous pouvez toujours envoyer un message à ",
      titlepart4: " si l’autre personne n’est pas en ligne.",
    },
  };

  const t = text[language] || text.en;

  const {
    uid,
    displayName,
    //,
    photoUrl,
  } = props.user || {};

 
useEffect(() => {
  let stoppedUserId = "";
  let stoppedName = "";

  const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
    if (!user || (user.uid !== props.id2 && user.uid !== props.id)) return;

    stoppedUserId = user.uid || "";
    stoppedName = user.uid === props.id2 ? submittedName2 : submittedName1;
  });

  const handleBeforeUnload = () => {
    if (!stoppedUserId || !theurl) return;

    const messageRef = firebase.database().ref(theurl).push();
    if (!messageRef) return;

    Promise.resolve(messageRef.set({
      uid: stoppedUserId,
      name: stoppedName,
      text: stoppedName + " stopped the chat session.",
      createdAt: firebase.database.ServerValue.TIMESTAMP,
      systemMessage: true,
    })).catch((error) => {
      console.log("Unable to send chat closing message:", error);
    });
  };

  window.addEventListener("beforeunload", handleBeforeUnload);

  return () => {
    window.removeEventListener("beforeunload", handleBeforeUnload);
    unsubscribe();
  };
}, [theurl, props.id2, props.id, submittedName2, submittedName1]);


  

  useEffect(() => {
    let disconnectRef = null;
    let currentUser = null;
    let isDeleted = false;
    let initialNoticeLoaded = false;
    let effectActive = true;

    const deletionRef = database.ref(
      `chat/deleted/${chatKey(props.id2, props.id)}`,
    );

    const registerDisconnect = () => {
      if (
        !effectActive ||
        !initialNoticeLoaded ||
        !currentUser ||
        isDeleted ||
        disconnectRef
      ) {
        return;
      }

      if (currentUser.uid !== props.id2 && currentUser.uid !== props.id) return;

      const stoppedName = currentUser.uid === props.id2 ? submittedName2 : submittedName1;

      disconnectRef = database.ref(theurl).push();
      const registeredRef = disconnectRef;
      if (!registeredRef) return;

      registeredRef
        .onDisconnect()
        .set({
          uid: currentUser.uid,
          name: stoppedName,
          text: stoppedName + " stopped the chat session.",
          createdAt: firebase.database.ServerValue.TIMESTAMP,
          systemMessage: true,
        })
        .then(() => {
          if (isDeleted || !effectActive) {
            return registeredRef.onDisconnect().cancel();
          }
        })
        .catch((error) => {
          console.log("Disconnect registration error:", error);
        });
    };

    const handleDeletion = (snapshot) => {
      if (!effectActive) return;

      initialNoticeLoaded = true;
      isDeleted = !!snapshot && typeof snapshot.exists === "function" && snapshot.exists();

      if (isDeleted) {
        const notice = typeof snapshot.val === "function" ? snapshot.val() : null;
        const deletedBy = notice && notice.deletedBy ? notice.deletedBy : "Someone";

        setDeletedNotice(deletedBy + " has deleted this chat session.");

        if (disconnectRef) {
          disconnectRef
            .onDisconnect()
            .cancel()
            .catch((error) => {
              console.log("Unable to cancel disconnect:", error);
            });
        }
      } else {
        setDeletedNotice("");
        registerDisconnect();
      }
    };

    const handleDeletionError = (error) => {
      console.log("Unable to read chat deletion status:", error);
    };
    deletionRef.on("value", handleDeletion, handleDeletionError);

    const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
      currentUser = user;
      registerDisconnect();
    });

    return () => {
      effectActive = false;

      deletionRef.off("value", handleDeletion);

      if (disconnectRef) {
        disconnectRef
          .onDisconnect()
          .cancel()
          .catch((error) => {
            console.log("Disconnect cleanup error:", error);
          });
      }

      unsubscribe();
    };
  }, [theurl, props.id2, props.id, submittedName2, submittedName1]);  useEffect(() => {
    const authUser = firebase.auth().currentUser;
    console.log(
      "firebase.auth().currentUser.photoURL=" +
        (authUser && authUser.photoURL ? authUser.photoURL : "No photo URL"),
    );
    //console.log("messages="+JSON.stringify(messages))
    //alert("messages="+JSON.stringify(messages))
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef]);

  useEffect(() => {
    if (bottomListRef.current && typeof bottomListRef.current.scrollIntoView === "function") {
      bottomListRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messageList.length]);

  const saveProfilePictureToStorage = async (user) => {
    if (!user || !user.uid || !user.photoURL) return null;

    try {
      const response = await fetch(user.photoURL);
      if (!response.ok) return null;

      const blob = await response.blob();

      const storageRef = firebase
        .storage()
        .ref()
        .child(`profilePictures/${user.uid}.jpg`);

      await storageRef.put(blob);

      const downloadURL = await storageRef.getDownloadURL();

      console.log("Stored profile picture URL =", downloadURL);
      //alert("Stored profile picture URL =", downloadURL)

      return downloadURL;
    } catch (error) {
      console.log("Error saving profile picture:", error);
      return null;
    }
  };

  useEffect(() => {
    let active = true;
    const unsubscribe = firebase.auth().onAuthStateChanged(async (user) => {
      if (!user || !user.uid) {
        if (active) setPhotourl("/default-profile.png");
        return;
      }

      const storedPhotoURL = await saveProfilePictureToStorage(user);
      if (!active) return;

      if (storedPhotoURL) {
        setPhotourl(storedPhotoURL);
        try {
          await database.ref(`users/${user.uid}/profilePhotoURL`).set(storedPhotoURL);
        } catch (error) {
          console.log("Unable to store profile photo URL:", error);
        }
      } else {
        setPhotourl("/default-profile.png");
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const handleOnChange = (e) => {
    setNewMessage(e && e.target && typeof e.target.value === "string" ? e.target.value : "");
  };

  const handleOnSubmit = (e) => {
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    console.log("handleSubmit");
    const trimmedMessage = typeof newMessage === "string" ? newMessage.trim() : "";
    if (trimmedMessage) {
      const structure = {
        text: trimmedMessage,
        createdAt: firebase.database.ServerValue.TIMESTAMP,
        uid2: props.id2,
        //displayName2: firebase.auth().currentUser.displayName, //props.name2,
        displayName2: chatDisplayName(submittedName2),
        uid1: props.id,
        displayName1: chatDisplayName(submittedName1),
        photoURL: photourl, //,
        //t:t
      };

      console.log("structure=" + JSON.stringify(structure));

      const authUser = firebase.auth().currentUser;
      if (!authUser || (authUser.uid !== props.id2 && authUser.uid !== props.id)) return;
      const messageKey = messagesRef.push().key;
      const index = {
        uid2: props.id2, uid1: props.id,
        dn2: chatDisplayName(submittedName2), dn: chatDisplayName(submittedName1)
      };
      database.ref().update({
        [theurl + "/" + messageKey]: structure,
        ...chatIndexUpdates(props.id2, props.id, index)
      }).then(() => {
        setNewMessage((current) => current.trim() === trimmedMessage ? "" : current);
      }).catch((error) => {
        console.log("Unable to send chat message:", error);
        alert("The chat message was not sent. Please try again.");
      });
      // Scroll down to the bottom of the list
      if (bottomListRef.current && typeof bottomListRef.current.scrollIntoView === "function") {
        bottomListRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }
  };
  //alert("chatsetting="+chatsetting)
  //const welcomemessage2 = `${t.titlepart1} ${submittedName2} ${t.titlepart2} ${submittedName1} ${t.titlepart3} ${submittedName1} ${t.titlepart4}`;
  //const welcomemessage1 = `${t.titlepart1} ${submittedName1} ${t.titlepart2} ${submittedName2} ${t.titlepart3} ${submittedName2} ${t.titlepart4}`;

  return (
    <div className="flex flex-col h-full">
      {deletedNotice && (
        <div
          style={{
            backgroundColor: "#fff3cd",
            color: "#664d03",
            padding: "12px",
            textAlign: "center",
            fontWeight: "bold"
            
          }}
        >
          {deletedNotice}
        </div>
      )}
      <div className="overflow-auto h-full">
        <div className="py-4 max-w-screen-lg mx-auto">
          <div className="border-b dark:border-gray-600 border-gray-200 py-8 mb-4">


            {/* <div className="font-bold text-3xl text-center tw-fixed tw-top-0 tw-left-0 tw-w-[100%] tw-z-[1000] tw-opacity-[1] tw-bg-[#f8d86e] tw-h-[60px]">
               */}

               <div className="font-bold text-3xl text-center tw-fixed tw-top-[0px] tw-left-0 tw-w-[100%] tw-z-[1000] tw-opacity-[1] tw-bg-[#f8d86e] tw-h-[60px]"
               style={{ top: "65px" }}
               >
              
              {/*<p className="mb-1 tw-ml-[1rem]">{`${chatsetting === "2" ? welcomemessage2 : welcomemessage1}`}</p>*/}

              {chatsetting === "2" ? (
                <p className="mb-1 tw-ml-[1rem]">
                  <span>
                    {t.titlepart1}{" "}
                    <span style={{ color: "green" }}>{submittedName1}</span>{" "}
                    {t.titlepart2}{" "}
                    <span style={{ color: "green" }}>{submittedName2}</span>{" "}
                    {t.titlepart3}{" "}
                    <span style={{ color: "green" }}>{submittedName2}</span>{" "}
                    {t.titlepart4}
                  </span>
                </p>
              ) : (
                <p className="mb-1 tw-ml-[1rem]">
                  <span>
                    {t.titlepart1}{" "}
                    <span style={{ color: "green" }}>{submittedName2}</span>{" "}
                    {t.titlepart2}{" "}
                    <span style={{ color: "green" }}>{submittedName1} </span>
                    {t.titlepart3}{" "}
                    <span style={{ color: "green" }}>{submittedName1} </span>
                    {t.titlepart4}
                  </span>
                </p>
              )}

              <p className="tw-pl-[0.5rem] tw-bg-[#f8d86e] tw-mb-[1rem] language-dropdown">
                <select
                  className="outline-none custom-select2"
                  value={language}
                  onChange={(e) => setLanguage(e && e.target && e.target.value ? e.target.value : "en")}
                >
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="fr">French</option>
                  <option value="ja">日本語</option>
                </select>
              </p>
            </div>
            {/* <p className="text-gray-400 text-center">
              This is the beginning of this chat.
            </p> */}
          </div>
          <ul style={{ listStyle: "none" }}>
            {messageList.map((message, i) => (
                <li key={i}>
                  <Message {...(message || {})} chatsetting={props.chatsetting} />
                </li>
              ))}
          </ul>
          <div ref={bottomListRef} />
        </div>
      </div>
      {/* <div className="mb-6 mx-4"> */}
      <div
  className="mb-6 mx-4"
  style={{
    position: "fixed",
    bottom: "0px",
    left: "0px",
    right: "0px",
    zIndex: 1000
  }}
>
        <form
          onSubmit={handleOnSubmit}
          className="flex flex-row bg-gray-200 dark:bg-coolDark-400 rounded-md px-4 py-3 z-10 max-w-screen-lg mx-auto dark:text-white shadow-md"
        >
          {chatsetting === "2" ? (
            <input
              ref={inputRef}
              type="text"
              value={newMessage}
              onChange={handleOnChange}
              placeholder="Type your message here..."
              className="tw-inline-block flex-1- bg-transparent- outline-none channel-input tw-mt-[1rem]"
              maxLength={1000}
            />
          ) : (
            <input
              ref={inputRef}
              type="text"
              value={newMessage}
              onChange={handleOnChange}
              placeholder="Type your message here..."
              className="tw-inline-block flex-1- bg-transparent- outline-none channel-input"
              maxLength={1000}
            />
          )}

          <button
            type="submit"
            disabled={!newMessage}
            //className="tw-uppercase font-semibold text-sm tracking-wider text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
            className="button-2"
            style={{ width: "100%", marginTop: "4px" }}
          >
            {t.send}
          </button>
        </form>
      </div>
    </div>
  );
};

// Keep the Firebase hooks in ChannelContent mounted in a consistent order.
// Without all four required path values, do not create a Firebase database reference.
const Channel = (props) => {
  if (!props || !props.id2 || !props.name2 || !props.id || !props.name1) {
    return <div>Chat information is unavailable.</div>;
  }
  return <ChannelContent {...props} />;
};

// Channel.propTypes = {
//   user: PropTypes.shape({
//     uid: PropTypes.string,
//     displayName: PropTypes.string,
//     photoURL: PropTypes.string,
//   }),
// };

export default Channel;