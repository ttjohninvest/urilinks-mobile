import React from "react";
//import PropTypes from 'prop-types';
import firebase from "firebase/app";
import database from "./../firebase/firebase";

import { formatRelative } from "date-fns";

const formatDate = (date) => {
  let formattedDate = "";
  if (date) {
    // Convert the date in words relative to the current date
    formattedDate = formatRelative(date, new Date());
    // Uppercase the first letter
    formattedDate =
      formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
  }
  return formattedDate;
};

// const Message = ({
//   createdAt = null,
//   text = '',
//   displayName2 = '',
//   displayName1 = '',
//   photoURL = '',
//   chatsetting = ''
// }) => {

//   const deleteSingleChat = async (uid2, dn2, uid1, dn1) => {
//   try {
//     //await firebase.
//     database
//       .ref(`chat/messages/${uid2}/${dn2}/${uid1}/${dn1}`)
//       .remove();

//     console.log("Chat deleted");
//   } catch (error) {
//     console.log("Error deleting chat:", error);
//   }
// };

const Message = (props) => {
  if (!props.text) return null;
console.log("props.createdAt =", props.createdAt);
  //const date = new Date(props.createdAt);

  //const sentTime = date.toLocaleString();

  return (
    <div
      //className="px-4 py-4 rounded-md hover:bg-gray-50 dark:hover:bg-coolDark-600 overflow-hidden flex items-start"
      className="message"
    >
      {props.photoURL ? (
        <img
          //src={props.photoURL}
          src={props.photoURL}
          alt="Avatar"
          className="tw-inline-block rounded-full- mr-4- tw-w-[40px] tw-h-[40px] tw-rounded-full tw-mr-[12px] tw-object-cover"
          width={45}
          height={45}
          onLoad={() => console.log("profile image loaded")}
          //onError={() => console.log("profile image failed")}
          onError={(e) => {
            e.currentTarget.src = "/default-profile.png";
          }}
        />
      ) : null}
      <div>
        <div className="tw-flex tw-items-center tw-mb-[4px] tw-mt-[15px]">
          
          {props.displayName2}

        </div>
        <p className="tw-m-0 tw-leading-[1.5] tw-text-[#374151]">{props.text}</p>
        {props.createdAt && <p className="italicText tw-text-[0.8rem]">{new Date(props.createdAt).toLocaleString()}</p>}
      </div>
    </div>
  );
};

// Message.propTypes = {
//   text: PropTypes.string,
//   createdAt: PropTypes.number,
//   displayName: PropTypes.string,
//   photoURL: PropTypes.string,
// };

export default Message;

// import React from 'react';

// import { formatRelative } from 'date-fns';

// const formatDate = date => {
//   let formattedDate = '';
//   if (date) {
//     // Convert the date in words relative to the current date
//     formattedDate = formatRelative(date, new Date());
//     // Uppercase the first letter
//     formattedDate =
//       formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
//   }
//   return formattedDate;
// };

// const Message = ({
//   createdAt = null,
//   text = '',
//   displayName = '',
//   photoURL = '',
// }) => {
//   if (!text) return null;

//   return (
//     <div className="px-4 py-4 rounded-md hover:bg-gray-50 dark:hover:bg-coolDark-600 overflow-hidden flex items-start">
//       {photoURL ? (
//         <img
//           src={photoURL}
//           alt="Avatar"
//           className="rounded-full mr-4"
//           width={45}
//           height={45}
//         />
//       ) : null}
//       <div>
//         <div className="flex items-center mb-1">
//           {displayName ? (
//             <p className="mr-2 text-primary-500">{displayName}</p>
//           ) : null}
//           {createdAt?.seconds ? (
//             <span className="text-gray-500 text-xs">
//               {formatDate(new Date(createdAt.seconds * 1000))}
//             </span>
//           ) : null}
//         </div>
//         <p>{text}</p>
//       </div>
//     </div>
//   );
// };

// export default Message;

// import React from 'react';
// import PropTypes from 'prop-types';
// import { formatRelative } from 'date-fns';

// const formatDate = date => {
//   let formattedDate = '';
//   if (date) {
//     // Convert the date in words relative to the current date
//     formattedDate = formatRelative(date, new Date());
//     // Uppercase the first letter
//     formattedDate =
//       formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
//   }
//   return formattedDate;
// };

// const Message = ({
//   createdAt = null,
//   text = '',
//   displayName = '',
//   photoURL = '',
// }) => {
//   if (!text) return null;

//   return (
//     <div className="px-4 py-4 rounded-md hover:bg-gray-50 dark:hover:bg-coolDark-600 overflow-hidden flex items-start">
//       {photoURL ? (
//         <img
//           src={photoURL}
//           alt="Avatar"
//           className="rounded-full mr-4"
//           width={45}
//           height={45}
//         />
//       ) : null}
//       <div>
//         <div className="flex items-center mb-1">
//           {displayName ? (
//             <p className="mr-2 text-primary-500">{displayName}</p>
//           ) : null}
//           {createdAt?.seconds ? (
//             <span className="text-gray-500 text-xs">
//               {formatDate(new Date(createdAt.seconds * 1000))}
//             </span>
//           ) : null}
//         </div>
//         <p>{text}</p>
//       </div>
//     </div>
//   );
// };

// Message.propTypes = {
//   text: PropTypes.string,
//   createdAt: PropTypes.shape({
//     seconds: PropTypes.number,
//   }),
//   displayName: PropTypes.string,
//   photoURL: PropTypes.string,
// };

// export default Message;
