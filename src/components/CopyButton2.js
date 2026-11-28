import React, { useState } from 'react';
import { demoUid } from "../firebase/demoUid";

const CopyButton2 = (props) => {
  const [isCopied, setIsCopied] = useState(false);
  //const textToCopy = "text being copied to the clipboard";

    const isMobile = () => {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    return regex.test(navigator.userAgent);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(props.textToCopy);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <button 
    className={`button-2 ${isMobile() === false ? "" : ""}`}
    //disabled={new URLSearchParams(window.location.search).get("x") === "readonly"}
    //disabled={new URLSearchParams(window.location.search).get("id") === demoUid}
    onClick={handleCopy}>
     
    {`${isCopied?"URL Copied":(props.readonly)?"Copy":"Copy" }`}
    </button>
  );
};

export default CopyButton2;