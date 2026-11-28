// import React from "react";

// const StickyFixed = ({ children = null }) => {
//   return (
//     <div className="tw-sticky tw-top-[125px] tw-z-[999]">
//       {children}
//     </div>
//   );
// };

// export default StickyFixed;

import React, { useState, useEffect } from "react";

const StickyFixed = ({ children = null }) => {
  const [headerBottom, setHeaderBottom] = useState(125);

  useEffect(() => {
    const updateHeaderPosition = () => {
      const header = document.querySelector("header");

      if (header) {
        setHeaderBottom(
          header.getBoundingClientRect().bottom
        );
      }
    };

    updateHeaderPosition();

    window.addEventListener("resize", updateHeaderPosition);

    const observer = new ResizeObserver(updateHeaderPosition);

    const header = document.querySelector("header");

    if (header) {
      observer.observe(header);
    }

    return () => {
      window.removeEventListener("resize", updateHeaderPosition);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className="tw-sticky tw-z-[999]"
      style={{ top: `${headerBottom}px` }}
    >
      {children}
    </div>
  );
};

export default StickyFixed;