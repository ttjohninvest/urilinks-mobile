import React, { useState } from 'react';

const CopyButton3 = (props) => {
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
    <div>
    <button 
    className={`button-2 ${isMobile() === false ? "" : ""}`}
    onClick={handleCopy}>
    {`${isCopied?"URL Copied":(props.readonly)?"Copy":"Copy" }`}
    </button>
    </div>
  );
};

export default CopyButton3;