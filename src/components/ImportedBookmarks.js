import Constants from "./Constants";
import React, { useState, useEffect } from "react";
//import { history } from "../routers/AppRouter";
import { connect } from "react-redux";
import { withRouter } from "react-router-dom";
import printerImage from "../assets/images/printer_image.png";
import StorageSizes from "./StorageSizes";
import { firebase } from "../firebase/firebase";

const ImportedBookmarks = (props) => {
  const [max, setMax] = useState(0);
  const [showUploadMessage, setShowUploadMessage] = useState(false);
  
  
  // const goToHomePage = () => {
  //   props.history.push("/"); //0000010 // Navigates back one step in the history
  // };

  const goToHomePage = () => {
  clearLinksCache();

  window.location.href =
    window.location.origin +
    "/dashboard?signup=signup&bookmarks=refreshed";
};

 const baseUrl = window.location.origin;

  const getPlanMax = () => {
    let max = StorageSizes.free;
    //props.settings.plan
    if (props.auth.uid === "D9LSg6elood8Yc5gd5oDMp3JNAQ2")
      max = StorageSizes.mine;
    else if (
      !!props.theplan.plan &&
      props.theplan.plan.replace(/"/g, "") === "free"
    ) {
      max = StorageSizes.free;
    } else if (
      !!props.theplan.plan &&
      props.theplan.plan.replace(/"/g, "") === "basic"
    ) {
      max = StorageSizes.basic;
    } else if (
      !!props.theplan.plan &&
      props.theplan.plan.replace(/"/g, "") === "standard"
    ) {
      max = StorageSizes.standard;
    } else if (!!props.theplan.plan === false) {
      max = StorageSizes.free;
    } else {
      //premium
      max = StorageSizes.premium;
    }
    return max;
  };

  useEffect(() => {
    setMax(getPlanMax());
  }, []);

  const clearLinksCache = () => {
    Object.keys(sessionStorage).forEach((key) => {
      if (key.indexOf("urilinks|") === 0) {
        sessionStorage.removeItem(key);
      }
    });
  };

  const returnAndRefresh = () => {
    //props.history.push("/"); //0000010
    //window.location.reload();
    //window.location.href = baseUrl + "?signup=signup";


    console.log(
  "AUTH UID BEFORE REFRESH =",
  firebase.auth().currentUser
    ? firebase.auth().currentUser.uid
    : "null"
);

//alert(1)

    clearLinksCache();

  //   alert(
  // "RETURN AND REFRESH URL =",
  // baseUrl + "/dashboard?signup=signup&bookmarks=refreshed");

console.log(
  "RETURN AND REFRESH URL = " +
  window.location.origin +
  "/dashboard?signup=signup&bookmarks=refreshed"
);


console.log(
  "PROJECT BEFORE REFRESH =",
  firebase.app().options.projectId
);

console.log(
  "AUTH DOMAIN BEFORE REFRESH =",
  firebase.app().options.authDomain
);

console.log(
  "UID BEFORE REFRESH =",
  firebase.auth().currentUser
    ? firebase.auth().currentUser.uid
    : "null"
);

//alert(1)

// alert(
//   "Bookmarks uploaded successfully!\n\n" +
//   "All uploaded bookmarks are private by default.\n\n" +
//   "To share them with others, mark them public individually or select 'Make all links public'."
// );



    window.location.href =
      window.location.origin + "/dashboard?signup=signup&bookmarks=refreshed";
  };

 

  const printIt = (e) => {
    //e.stopPropagation()
    
    const oldTitle = document.title;
    document.title = "urilinks new links";
    window.print();
    //setShowUploadMessage(false)
    document.title = oldTitle;
  };

//   return (
//     <div className="tw-flex tw-justify-center tw-items-start">
   
   
//       <div className="tw-flex tw-flex-col tw-justify-center tw-items-center tw-w-[600px] tw-flex-wrap tw-p-[1rem]">
//         {/* {props.rl === 0 ? (
//           <div className="tw-mt-[1rem]">
//             Bookmarks were not uploaded because they may have been already
//             uploaded.
//           </div>
//         ) : props.max === props.rl ? ( */}

//         {props.processingDone === false ? (
//           <div className="tw-mt-[1rem] text-3xl">Processing bookmarks...</div>
//         ) : props.rl === 0 ? (
//           <div className="tw-mt-[1rem]">
//             Bookmarks were not uploaded because they may have been already
//             uploaded.
//           </div>
//         ) : props.max === props.rl ? (
//           <div className="tw-mt-[1rem] tw-font-bold success-message">
//             Successfully imported all unique bookmarks. <span className="bg-red-500">All uploaded bookmarks are private by default.</span><br/><br/>

// You can make all your bookmarks public at once by selecting Make all links public, or change them individually by clicking the Make link public link for each bookmark. {" "}<br/><br/>
//             {`${props.rl} of ${props.max}`}
//           </div>
//         ) : (
//           <div>
//             The limit of {StorageSizes.premium} has been exceeded.
//             {/* Imported {`${props.rl} of ${props.max}`}` bookmarks. The limit is
//             {max} bookmarks */}
//           </div>
//         )}

     
//         {/* <div className="tw-flex tw-flex-row tw-w-[82rem] tw-flex-wrap print-bookmarks"
//           style={{position:"absolute",
//                 top:"200px",
//                 left: "400px"
//         }}
//         > */}
//         <div className="tw-flex tw-flex-row tw-w-[82rem] tw-flex-wrap tw-mt-[1rem] print-bookmarks">
//           {props.max === props.rl && props.processingDone === true ? (
//             <div className="tw-w-[20rem] tw-ml-[1rem] tw-h-[39rem] tw-text-left">
//               <div className="tw-mt-[1rem]">
//                 <button
//                   className="button-2"
//                   onClick={returnAndRefresh}
//                 >
//                   Return and Refresh
//                 </button>
//               </div>

//               {/* <div className="tw-mt-[1rem]">
//                 <button
//                   className="button-2"
//                   onClick={goToHomePage}
//                 >
//                   Return
//                 </button>
//               </div> */}

//               <div className="tw-mt-[1rem]">
//   <button
//     className="button-2"
//     onClick={goToHomePage}
//   >
//     Return
//   </button>
// </div>

// {props.rl > 0 && (
//   <div
//     onClick={printIt}
//     className="tw-mt-[1rem] tw-cursor-pointer"
//     title="You can print this list to the printer."
//   >
//     <img
//       src={printerImage}
//       width="64"
//       height="64"
//       style={{ borderRadius: "50%" }}
//     />
//   </div>
// )}

//             </div>
//           ) : (
//             <div className="tw-mt-[1rem]">
//               {props.processingDone === true && <button
//                 className="button-2"
//                 onClick={goToHomePage}
//               >
//                 Return
//               </button>}
//             </div>
//           )}

//           {props.max === props.rl && props.processingDone === true && (
//             <div className="tw-w-[40rem] tw-ml-[1rem] tw-mt-[1rem]">
//               {/* {(props.rl>0) &&<div onClick={(e)=>printIt(e)} className="tw-mt-[1rem] cursor-pointer" title="You can print this list to the printer."><img src={printerImage} width="64" height="64" style={{borderRadius:'50%'}}/></div>} */}
//               {props.rl > 0 && (
//                 <div className="tw-mt-[1rem]">
//                   These are the bookmarks that were added:
//                 </div>
//               )}
//               <ul className="">
//                 {props.result.map((r, i) => (
//                   <li key={i}>
//                     {r.description},{" "}
//                     <span
//                       className="tw-font-normal"
//                       title="You may use this hashtag in hashtag search to find it."
//                     >
//                       {r.note}:{r.longname}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );

// return (
//   <div className="tw-w-full tw-flex tw-justify-center tw-p-[2rem]">

//     <div className="tw-flex tw-flex-row tw-items-start tw-w-full tw-max-w-[1000px] tw-gap-[2rem]">

//       {/* Left column: Buttons and printer */}

//       <div className="tw-flex tw-flex-col tw-items-start tw-gap-[1rem] tw-w-[180px] tw-flex-shrink-0">

//         {props.max === props.rl &&
//           props.processingDone === true && (
//             <button
//               className="button-2"
//               onClick={returnAndRefresh}
//             >
//               Return and Refresh
//             </button>
//           )}

//         {props.processingDone === true && (
//           <button
//             className="button-2"
//             onClick={goToHomePage}
//           >
//             Return
//           </button>
//         )}

//         {props.max === props.rl &&
//           props.processingDone === true &&
//           props.rl > 0 && (
//             <div
//               onClick={printIt}
//               className="tw-cursor-pointer"
//               title="You can print this list to the printer."
//             >
//               <img
//                 src={printerImage}
//                 width="64"
//                 height="64"
//                 alt="Print bookmarks"
//                 style={{ borderRadius: "50%" }}
//               />
//             </div>
//           )}

//       </div>

//       {/* Right column: Message and bookmarks */}

//       <div className="tw-flex-1 tw-min-w-0 print-bookmarks">

//         {props.processingDone === false ? (

//           <div className="tw-text-xl">
//             Processing bookmarks...
//           </div>

//         ) : props.rl === 0 ? (

//           <div>
//             Bookmarks were not uploaded because
//             they may have been already uploaded.
//           </div>

//         ) : props.max === props.rl ? (

//           <div className="success-message">

//             <div className="tw-font-bold tw-text-green-700">
//               Successfully imported all unique bookmarks.
//             </div>

//             <div className="tw-mt-[1rem] tw-font-bold">
//               All uploaded bookmarks are private by default.
//             </div>

//             <div className="tw-mt-[1rem] tw-leading-relaxed">
//               You can make all your bookmarks public at once
//               by selecting <strong>Make all links public</strong>,
//               or change them individually by clicking the
//               <strong> Make link public </strong>
//               link for each bookmark.
//             </div>

//           </div>

//         ) : (

//           <div>
//             The limit of {StorageSizes.premium} has been exceeded.
//           </div>

//         )}

//         {props.max === props.rl &&
//           props.processingDone === true &&
//           props.rl > 0 && (

//             <div className="tw-mt-[1rem]">

//               <div className="tw-border-t tw-border-gray-300 tw-pt-[1rem]">

//                 <div className="tw-font-bold">
//                   These are the bookmarks that were added:
//                 </div>

//                 <div className="tw-mt-[0.5rem] tw-text-gray-600">
//                   {`${props.rl} of ${props.max} bookmarks imported`}
//                 </div>

//               </div>

//               <ul className="tw-mt-[1rem] tw-pl-[1.5rem] tw-list-disc">

//                 {props.result.map((r, i) => (
//                   <li
//                     key={i}
//                     className="tw-mb-[0.5rem] tw-break-words"
//                   >
//                     {r.description},{" "}
//                     <span
//                       className="tw-font-normal"
//                       title="You may use this hashtag in hashtag search to find it."
//                     >
//                       {r.note}:{r.longname}
//                     </span>
//                   </li>
//                 ))}

//               </ul>

//             </div>

//           )}

//       </div>

//     </div>

//   </div>
// );


return (
  <div
    style={{
      marginTop: "1rem",
      marginLeft: "1rem",
      marginRight: "1rem"
    }}
  >
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start"
      }}
    >

      {/* Left column: Buttons and printer */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "1rem",
          marginRight: "1rem",
          flexShrink: 0
        }}
      >

        {props.max === props.rl &&
          props.processingDone === true && (
            <button
              className="button-2"
              onClick={returnAndRefresh}
            >
              Return and Refresh
            </button>
          )}

        {props.processingDone === true && (
          <button
            className="button-2"
            onClick={goToHomePage}
          >
            Return
          </button>
        )}

        {props.max === props.rl &&
          props.processingDone === true &&
          props.rl > 0 && (
            <div
              onClick={printIt}
              style={{ cursor: "pointer" }}
              title="You can print this list to the printer."
            >
              <img
                src={printerImage}
                width="64"
                height="64"
                alt="Print bookmarks"
                style={{ borderRadius: "50%" }}
              />
            </div>
          )}

      </div>

      {/* Right column: Message and bookmarks */}

      <div
        className="print-bookmarks"
        style={{
          flex: 1,
          minWidth: 0
        }}
      >

        {props.processingDone === false ? (

          <div className="tw-text-xl">
            Processing bookmarks...
          </div>

        ) : props.rl === 0 ? (

          <div>
            Bookmarks were not uploaded because
            they may have been already uploaded.
          </div>

        ) : props.max === props.rl ? (

          <div className="success-message">

            <div className="tw-font-bold">
              Successfully imported all unique bookmarks.
            </div>

            <div
              className="tw-font-bold"
              style={{ marginTop: "1rem" }}
            >
              <span
                style={{
                  backgroundColor: "yellow",
                  color: "black",
                  padding: "4px"
                }}
              >
                All uploaded bookmarks are private by default.
              </span>
            </div>

            <div
              style={{
                marginTop: "1rem",
                lineHeight: "1.6"
              }}
            >
              You can make all your bookmarks public at once
              by selecting <strong>Make all links public</strong>,
              or change them individually by clicking the
              <strong> Make link public </strong>
              link for each bookmark.
            </div>

          </div>

        ) : (

          <div>
            The limit of {StorageSizes.premium} has been exceeded.
          </div>

        )}

        {props.max === props.rl &&
          props.processingDone === true &&
          props.rl > 0 && (

            <div style={{ marginTop: "1rem" }}>

              <div className="tw-font-bold">
                These are the bookmarks that were added:
              </div>

              <div style={{ marginTop: "0.5rem" }}>
                {`${props.rl} of ${props.max} bookmarks imported`}
              </div>

              <ul
                style={{
                  marginTop: "1rem",
                  paddingLeft: "1.5rem",
                  listStyleType: "disc"
                }}
              >

                {props.result.map((r, i) => (
                  <li
                    key={i}
                    style={{
                      marginBottom: "0.5rem",
                      overflowWrap: "break-word"
                    }}
                  >
                    {r.description},{" "}
                    <span
                      className="tw-font-normal"
                      title="You may use this hashtag in hashtag search to find it."
                    >
                      {r.note}:{r.longname}
                    </span>
                  </li>
                ))}

              </ul>

            </div>

          )}

      </div>

    </div>

  </div>
);

};

const mapStateToProps = (state) => ({
  theplan: state.theplan,
  auth: state.auth,
});

export default withRouter(
  connect(mapStateToProps, undefined)(ImportedBookmarks),
);
