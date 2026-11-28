import React, { useEffect, useState } from "react";
import AddLinkPage from "./AddlinkPage";

const AddALinkButton = (props) => {
  const [isDisplayed, setIsDisplayed] = useState(false);

  const isMobile = () => {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    return regex.test(navigator.userAgent);
  };

  const handleClose = () => {
    setIsDisplayed(false);
  };

  const handleDisplay = () => {
    setIsDisplayed(true);
  };

  // The Add A Link button in Header.js opens the form in column 2.
  useEffect(() => {
    const openFromHeader = () => {
      setIsDisplayed(true);
    };

    window.addEventListener("urilinks-open-add-link", openFromHeader);
    return () => {    window.removeEventListener("urilinks-open-add-link", openFromHeader);
    };
  }, []);

  return (
     <div className={props.hideButton ? "" : "margin-left-11"}>
    
      {!props.hideButton && !isDisplayed && (
        <button
          className={`${
            !!props.x === true && props.x === 100 ? "pointereventsnone" : ""
          } button-2 ${
            isMobile() === true ? "margin-left-11 width295 margin-top-1" : ""
          } bg-shade-1`}
          onClick={handleDisplay}
        >
          Add A Link
        </button>
      )}
      {isDisplayed && (
        <div className={`tw-w-full tw-min-w-0`}>
          <AddLinkPage x={props.x} handleClose2={handleClose} />
        </div>
      )}
    </div>
  );
};

export default AddALinkButton;





// import React, { useState } from "react";
// import AddLinkPage from "./AddlinkPage";

// const AddALinkButton = (props) => {
//   const [isDisplayed, setIsDisplayed] = useState(false);
//   //const textToCopy = "text being copied to the clipboard";

//   const isMobile = () => {
//     const regex =
//       /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
//     return regex.test(navigator.userAgent);
//   };

//   const handleClose = () => {
//     setIsDisplayed(false);
//     //  !!document.querySelector("#before-before-link-summary-id") &&
//     //   document.querySelector("#before-before-link-summary-id").scrollIntoView({
//     //     behavior: "smooth",
//     //   });
//   };

//   const handleDisplay = () => {
//     try {
//       setIsDisplayed(true);
//     } catch (err) {
//       console.error("Failed to display:", err);
//     }
//   };

//   return (
    
//     <div className="margin-left-11"> 
//       {isDisplayed === false && <button
//         className={`${!!props.x === true && props.x === 100 ? "pointereventsnone" : ""} button-2 ${isMobile() === true ? "margin-left-11 width295 margin-top-1" : "" } bg-shade-1`}
//         onClick={handleDisplay}
//       >
//         {/* {isDisplayed ? "Displayed" : "Add A Link"} */}
//         Add A Link
//       </button>}
//       {isDisplayed === true && (
//         <div>
//           <AddLinkPage x={props.x} handleClose2={handleClose} />
//         </div>
//       )}
//     </div>
//   );
// };

// export default AddALinkButton;
