import React, { useState, useEffect, useCallback, useRef } from "react";
import { connect } from "react-redux";
import database from "./../firebase/firebase";
import firebase from "firebase/app"

const ChatNotifications = (props) => {
  const [selectedChat, setSelectedChat] = useState("");
  const [uniqueChats, setUniqueChats] = useState([]);
  const [photoUrl, setPhotoUrl] = useState(null);

  const [chatDropdownOpen, setChatDropdownOpen] = useState(false);
  const [selectedChatName, setSelectedChatName] = useState("Received chat session request from");

//   useEffect(() => {
//   const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
//     if (user && user.photoURL) {
//       setPhotoUrl(user.photoURL);
//     }
//   });

//   return unsubscribe;
// }, []);

const openNewTabWithCustomTitleType = (url, type, customTitle) => {
  const newWindow = window.open(url, type);
  
  if (newWindow) {
    // Option 1: Using addEventListener (Recommended)
    newWindow.addEventListener('load', () => {
      newWindow.document.title = customTitle 
    });

    // Option 2: Using setTimeout (Fallback if load event is unreliable)
    // setTimeout(() => {
    //   if (newWindow && !newWindow.closed) {
    //     newWindow.document.title = customTitle;
    //   }
    // }, 500); 
  }
};

  const handleChange = (uid2, dn2, uid1, dn) => {
    console.log(uid2);
    console.log(dn2);
    console.log(uid1);
    console.log(dn);
    //   alert(uid2);
    //   alert(dn2);
    //   alert(uid1);
    //   alert(dn);
    
    
    
    //openNewTabWithCustomTitleType(`/chat/${uid2}/${dn2.split("@")[0]}/${uid1}/${dn}/?ni=3&chatsetting=1`, "_blank", "urilinks-chat")
    
   openNewTabWithCustomTitleType(
  `/chat/${uid2}/${dn2.split("@")[0]}/${uid1}/${dn}/?ni=3&chatsetting=1&signup=signup`,
  "_blank",
  "urilinks-chat"
);



  };

  const filteredChats = props.ischat.filter((n) => n.uid1 === props.auth.uid);

  console.log("CHAT auth.uid =", props.auth.uid);
console.log("CHAT ischat =", JSON.stringify(props.ischat));
console.log("CHAT filteredChats =", JSON.stringify(filteredChats));
console.log("CHAT uniqueChats =", JSON.stringify(uniqueChats));

  // useEffect(() => {
  //   const uniqueChats = filteredChats.filter(
  //     (chat, index, array) =>
  //       index === array.findIndex((item) => item.uid2 === chat.uid2),
  //   );
  //   setUniqueChats(uniqueChats);
  // }, []);

  useEffect(() => {
  const updatedChats = filteredChats.filter(
    (chat, index, array) =>
      index === array.findIndex(
        (item) => item.uid2 === chat.uid2
      )
  );

  setUniqueChats(updatedChats);
}, [props.ischat, props.auth.uid]);

  
const removeChatNotification = (uid2, dn2, uid1, dn1) => {
  const confirmation = window.prompt(
    "To delete this chat with " + dn2 + ", type exactly: delete chat"
  );

  if (confirmation !== "delete chat") {
    alert("Chat was not deleted.");
    return;
  }

  const chatPath =
    `chat/messages/${uid2}/${dn2.split("@")[0]}/${uid1}/${dn1}`;

  const deletionPath =
    `chat/deleted/${uid2}/${dn2.split("@")[0]}/${uid1}/${dn1}`;

  const updates = {};

  // Remove the chat messages.
  updates[chatPath] = null;

  // Save a separate notice for the other participant.
  updates[deletionPath] = {
    deletedBy: dn1,
    deletedByUid: props.auth.uid,
    deletedAt: firebase.database.ServerValue.TIMESTAMP,
  };

  // Both changes are sent as one atomic update.
  database.ref().update(updates)
    .then(() => {
      alert("The chat with " + dn2 + " is removed.");
      console.log("Chat deleted and notice saved.");
    })
    .catch((error) => {
      console.log("Error deleting chat:", error);
    });
};

if (uniqueChats.length === 0) {
  return null;
}

  return (
    <div className="tw-relative tw-w-[430px] tw-ml-[1rem]">
      <button
        type="button"
        className="chat-dropdown-button"
        onClick={() => setChatDropdownOpen(!chatDropdownOpen)}
      >
        {"("+uniqueChats.length+")"+" "+selectedChatName}
        <span>▼</span>
      </button>
      {chatDropdownOpen && (
        <div className="chat-dropdown-list">
          {uniqueChats.map((n) => (
            <div
              key={n.uid2}
              className="chat-dropdown-item"
              onClick={() => {
                setSelectedChatName(n.dn2);
                setChatDropdownOpen(false);

                handleChange(n.uid2, n.dn2, n.uid1, n.dn);
              }}
            >
              <span className="tw-text-[black]">{n.dn2+", "+n.uid2}</span>

              <button
                type="button"
                className="chat-delete-button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeChatNotification(n.uid2, n.dn2, n.uid1, n.dn);
                }}
              >
                X
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // return (<div>
  //   <select
  //     className="pretty-select"
  //     onChange={(e) => {
  //       const n = uniqueChats[e.target.value];

  //       if (n) {
  //         handleChange(n.uid2, n.dn2, n.uid1, n.dn);
  //       }
  //     }}
  //   >
  //     <option value="">Select a chat</option>

  //     {uniqueChats.map((n, index) => (
  //       <option key={n.uid2} value={index}>
  //         {n.dn2}
  //       </option>
  //     ))}
  //   </select>
  //   <button
  //   type="button"
  //   onClick={() => {
  //     const n = uniqueChats[selectedChat];

  //     if (n) {
  //       removeChatNotification(n.uid2);
  //     }
  //   }}
  // >
  //   Remove
  // </button>
  // </div>
  // );
};

const mapStateToProps = (state) => ({
  auth: state.auth,
  ischat: state.ischat,
});

export default connect(mapStateToProps, undefined)(ChatNotifications);

// const handleChange = (dn, uid1, dn2, uid2) => {

//   alert(dn+" "+uid1+", "+dn2+" "+uid2)
//   console.log(dn+" "+uid1+", "+dn2+" "+uid2);

// };

// //return (
// //   <select onChange={handleChange}>
// //     <option value="">Select a chat</option>

// //     {props.ischat
// //       .filter((n) => n.uid1 === props.auth.uid)
// //       .map((n, index) => (
// //         <option key={index} value={n.uid2+";"+n.dn2+";"+n.uid1+";"+n.dn}>
// //           {n.dn2}
// //         </option>
// //       ))}
// //   </select>
// //)

// return (
//   <div>
//      <div>Select a chat</div>
//     {props.ischat
//       .filter((n) => n.uid1 === props.auth.uid)
//       .map((n, index) => (
//         <button
//           key={index}
//           onClick={() =>
//             handleChange(n.dn, n.uid1, n.dn2, n.uid2)
//           }
//         >
//           {n.dn2}
//         </button>
//       ))}
//   </div>
// )
