import { chatKey, chatIndexUpdates, chatDisplayName, chatUrl, useChatSubmittedName } from "../firebase/chatStorage";
import React, { useState, useEffect, useCallback, useRef } from "react";

import { connect } from "react-redux";
import database from "./../firebase/firebase";
import firebase from "firebase/app";

const PAGE_SIZE = 20;

const ChatNotificationRow = ({ chat, ownName, onOpen, onRemove }) => {
  const senderName = useChatSubmittedName(chat.uid2);
  return (
    <div className="chat-dropdown-item" onClick={() => onOpen(chat.uid2, senderName, chat.uid1, ownName)}>
      <span className="tw-text-[black]" style={{ overflowWrap: "anywhere" }}>{senderName}</span>
      <button type="button" className="chat-delete-button" onClick={(e) => {
        e.stopPropagation();
        onRemove(chat.uid2, senderName, chat.uid1, ownName);
      }}>X</button>
    </div>
  );
};

const ChatNotifications = (props) => {
  const ownName = useChatSubmittedName(props.auth.uid);
  const [uniqueChats, setUniqueChats] = useState([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [chatDropdownOpen, setChatDropdownOpen] = useState(false);

  const [selectedChatName, setSelectedChatName] = useState(
    "Received chat session request from",
  );

  const dropdownRef = useRef(null);

  const openNewTabWithCustomTitleType = (url, type, customTitle) => {
    const newWindow = window.open(url, type);

    if (newWindow) {
      newWindow.addEventListener("load", () => {
        newWindow.document.title = customTitle;
      });
    }
  };

  const handleChange = (uid2, dn2, uid1, dn) => {
    console.log(uid2);
    console.log(dn2);
    console.log(uid1);
    console.log(dn);

    openNewTabWithCustomTitleType(
      chatUrl(uid2, uid1, dn2, dn, 1),
      "_blank",
      "urilinks-chat",
    );
  };

  // Filter chat notifications and remove duplicates.

  useEffect(() => {
    const filteredChats = (Array.isArray(props.ischat) ? props.ischat : []).filter(
      (n) => n && n.uid2 && n.uid1 === props.auth.uid
    );

    const updatedChats = filteredChats.filter(
      (chat, index, array) =>
        index === array.findIndex((item) => item.uid2 === chat.uid2),
    );

    setUniqueChats(updatedChats);

    console.log("CHAT auth.uid =", props.auth.uid);

    console.log("CHAT ischat =", JSON.stringify(props.ischat));

    console.log("CHAT filteredChats =", JSON.stringify(filteredChats));

    console.log("CHAT uniqueChats =", JSON.stringify(updatedChats));
  }, [props.ischat, props.auth.uid]);

  // Reset pagination when the authenticated user changes.

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [props.auth.uid]);

  // Display the next 20 unique chats.

  const loadMoreChats = useCallback(() => {
    setVisibleCount((previousCount) => {
      if (previousCount >= uniqueChats.length) {
        return previousCount;
      }

      return Math.min(previousCount + PAGE_SIZE, uniqueChats.length);
    });
  }, [uniqueChats.length]);

  // Infinite scrolling.

  const handleScroll = useCallback(
    (e) => {
      const dropdown = e.currentTarget;

      const distanceFromBottom =
        dropdown.scrollHeight - dropdown.scrollTop - dropdown.clientHeight;

      if (distanceFromBottom <= 40) {
        loadMoreChats();
      }
    },
    [loadMoreChats],
  );

  // Display additional chats if the dropdown
  // does not contain enough items to scroll.

  useEffect(() => {
    const dropdown = dropdownRef.current;

    if (
      chatDropdownOpen &&
      dropdown &&
      dropdown.clientHeight > 0 &&
      dropdown.scrollHeight <= dropdown.clientHeight &&
      visibleCount < uniqueChats.length
    ) {
      loadMoreChats();
    }
  }, [chatDropdownOpen, visibleCount, uniqueChats.length, loadMoreChats]);

  const removeChatNotification = (uid2, dn2, uid1, dn1) => {
    const confirmation = window.prompt(
      "To delete this chat with " + dn2 + ", type exactly: delete chat",
    );

    if (confirmation !== "delete chat") {
      alert("Chat was not deleted.");
      return;
    }

    const chatPath = `chat/messages/${chatKey(uid2, uid1)}`;

    const deletionPath = `chat/deleted/${chatKey(uid2, uid1)}`;

    const updates = chatIndexUpdates(uid2, uid1, null);

    // Remove the chat messages.

    updates[chatPath] = null;

    // Save a separate notice for the other participant.

    updates[deletionPath] = {
      deletedBy: chatDisplayName(dn1),
      deletedByUid: props.auth.uid,
      deletedAt: firebase.database.ServerValue.TIMESTAMP,
    };

    // Both changes are sent as one atomic update.

    database
      .ref()
      .update(updates)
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
    <div className="tw-relative" style={{ width: "430px", maxWidth: "calc(100vw - 40px)" }}>
      <button
        type="button"
        className="chat-dropdown-button"
        onClick={() => {
          if (!chatDropdownOpen) {
            setVisibleCount(PAGE_SIZE);
          }

          setChatDropdownOpen(!chatDropdownOpen);
        }}
      >
        {"(" + uniqueChats.length + ") " + selectedChatName}

        <span>▼</span>
      </button>

      {chatDropdownOpen && (
        <div
          className="chat-dropdown-list"
          ref={dropdownRef}
          onScroll={handleScroll}
          style={{ position: "relative", top: "auto", height: "auto", maxHeight: "min(400px, 45vh)", overflowY: "auto" }}
        >
          {uniqueChats.slice(0, visibleCount).map((n) => (
            <ChatNotificationRow key={n.uid2} chat={n} ownName={ownName}
              onOpen={(uid2, senderName, uid1, recipientName) => {
                setSelectedChatName(senderName);
                setChatDropdownOpen(false);
                handleChange(uid2, senderName, uid1, recipientName);
              }}
              onRemove={removeChatNotification}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const mapStateToProps = (state) => ({
  auth: state.auth,
  ischat: state.ischat,
});

export default connect(mapStateToProps, undefined)(ChatNotifications);

// import React, { useState, useEffect, useCallback, useRef } from "react";
// import { connect } from "react-redux";
// import database from "./../firebase/firebase";
// import firebase from "firebase/app"

// const ChatNotifications = (props) => {
//   const [selectedChat, setSelectedChat] = useState("");
//   const [uniqueChats, setUniqueChats] = useState([]);
//   const [photoUrl, setPhotoUrl] = useState(null);

//   const [chatDropdownOpen, setChatDropdownOpen] = useState(false);
//   const [selectedChatName, setSelectedChatName] = useState("Received chat session request from");

// //   useEffect(() => {
// //   const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
// //     if (user && user.photoURL) {
// //       setPhotoUrl(user.photoURL);
// //     }
// //   });

// //   return unsubscribe;
// // }, []);

// const openNewTabWithCustomTitleType = (url, type, customTitle) => {
//   const newWindow = window.open(url, type);

//   if (newWindow) {
//     // Option 1: Using addEventListener (Recommended)
//     newWindow.addEventListener('load', () => {
//       newWindow.document.title = customTitle
//     });

//     // Option 2: Using setTimeout (Fallback if load event is unreliable)
//     // setTimeout(() => {
//     //   if (newWindow && !newWindow.closed) {
//     //     newWindow.document.title = customTitle;
//     //   }
//     // }, 500);
//   }
// };

//   const handleChange = (uid2, dn2, uid1, dn) => {
//     console.log(uid2);
//     console.log(dn2);
//     console.log(uid1);
//     console.log(dn);
//     //   alert(uid2);
//     //   alert(dn2);
//     //   alert(uid1);
//     //   alert(dn);

//     //openNewTabWithCustomTitleType(`/chat/${uid2}/${dn2.split("@")[0]}/${uid1}/${dn}/?ni=3&chatsetting=1`, "_blank", "urilinks-chat")

//    openNewTabWithCustomTitleType(
//   `/chat/${uid2}/${dn2.split("@")[0]}/${uid1}/${dn}/?ni=3&chatsetting=1&signup=signup`,
//   "_blank",
//   "urilinks-chat"
// );

//   };

//   const filteredChats = props.ischat.filter((n) => n.uid1 === props.auth.uid);

//   console.log("CHAT auth.uid =", props.auth.uid);
// console.log("CHAT ischat =", JSON.stringify(props.ischat));
// console.log("CHAT filteredChats =", JSON.stringify(filteredChats));
// console.log("CHAT uniqueChats =", JSON.stringify(uniqueChats));

//   // useEffect(() => {
//   //   const uniqueChats = filteredChats.filter(
//   //     (chat, index, array) =>
//   //       index === array.findIndex((item) => item.uid2 === chat.uid2),
//   //   );
//   //   setUniqueChats(uniqueChats);
//   // }, []);

//   useEffect(() => {
//   const updatedChats = filteredChats.filter(
//     (chat, index, array) =>
//       index === array.findIndex(
//         (item) => item.uid2 === chat.uid2
//       )
//   );

//   setUniqueChats(updatedChats);
// }, [props.ischat, props.auth.uid]);

// const removeChatNotification = (uid2, dn2, uid1, dn1) => {
//   const confirmation = window.prompt(
//     "To delete this chat with " + dn2 + ", type exactly: delete chat"
//   );

//   if (confirmation !== "delete chat") {
//     alert("Chat was not deleted.");
//     return;
//   }

//   const chatPath =
//     `chat/messages/${uid2}/${dn2.split("@")[0]}/${uid1}/${dn1}`;

//   const deletionPath =
//     `chat/deleted/${uid2}/${dn2.split("@")[0]}/${uid1}/${dn1}`;

//   const updates = {};

//   // Remove the chat messages.
//   updates[chatPath] = null;

//   // Save a separate notice for the other participant.
//   updates[deletionPath] = {
//     deletedBy: dn1,
//     deletedByUid: props.auth.uid,
//     deletedAt: firebase.database.ServerValue.TIMESTAMP,
//   };

//   // Both changes are sent as one atomic update.
//   database.ref().update(updates)
//     .then(() => {
//       alert("The chat with " + dn2 + " is removed.");
//       console.log("Chat deleted and notice saved.");
//     })
//     .catch((error) => {
//       console.log("Error deleting chat:", error);
//     });
// };

//   return (
//     <div className="tw-relative tw-w-[430px] tw-ml-[1rem]">
//       <button
//         type="button"
//         className="chat-dropdown-button"
//         onClick={() => setChatDropdownOpen(!chatDropdownOpen)}
//       >
//         {"("+uniqueChats.length+")"+" "+selectedChatName}
//         <span>▼</span>
//       </button>
//       {chatDropdownOpen && (
//         <div className="chat-dropdown-list">
//           {uniqueChats.map((n) => (
//             <div
//               key={n.uid2}
//               className="chat-dropdown-item"
//               onClick={() => {
//                 setSelectedChatName(n.dn2);
//                 setChatDropdownOpen(false);

//                 handleChange(n.uid2, n.dn2, n.uid1, n.dn);
//               }}
//             >
//               <span className="tw-text-[black]">{n.dn2+", "+n.uid2}</span>

//               <button
//                 type="button"
//                 className="chat-delete-button"
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   removeChatNotification(n.uid2, n.dn2, n.uid1, n.dn);
//                 }}
//               >
//                 X
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// const mapStateToProps = (state) => ({
//   auth: state.auth,
//   ischat: state.ischat,
// });

// export default connect(mapStateToProps, undefined)(ChatNotifications);
