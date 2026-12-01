import React from "react";

const BasicIframe = (props) => {
  return (
    <div
  style={{
    width: "calc(100% - 2rem)",
    aspectRatio: "16 / 9",
    marginTop: "14px",
    //marginLeft: "1rem",
    //marginRight: "1rem",
    borderRadius: "10px",
    overflow: "hidden"
  }}
>
    {/* // <div
    //   style={{
    //     width: "100%",
    //     aspectRatio: "16 / 9",
    //     marginTop: "14px",
    //     borderRadius: "10px",
    //     overflow: "hidden"
    //   }}
    // > */}
      <iframe
        style={{
          width: "100%",
          height: "100%",
          display: "block",
          border: "none"
        }}
        src={props.src}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
};

export default BasicIframe;