import React, { useState } from "react";
import AddLinkPage from "./AddlinkPage";

const useButtons = false;

const Simple3 = () => {
  const [showComponent, setShowComponent] = useState(false);

  const handleClick = (event) => {
    event.preventDefault();

    setShowComponent(true);
  };

  return (
    <div>
      <div
        className={`website-background-color ${
          useButtons === true ? "width30p" : "width30pt"
        } theHeight flexrowzc2 border-b-5 margin-left-n-19 font-roboto text-size-16 font-weight-500`}
        title="You are welcome to use this Internet Links Organizer Dashboard to add, view, delete and share your links with others." //"You are welcome to use Internet Links Management Tool to add, view, delete and share your urls with others"
      >
        <span>Internet Links Organizer Dashboard (Add New Link Page)</span>
      </div>

      <div className="minWidth- tw-bg-[#B7C9E2]">
        <a
          id="adlinkid"
          href="#"
          className="cursor-pointer tw-flex tw-justify-center tw-items-center tw-w-[100%] tw-text-center minWidth- alignCenter button-2w- b1xw1 tw-block tw-cursor-pointer tw-inline-block tw-text-[1rem] bg-color-1- tw-bg-[white] tw-bg-[white] tw-pointer-events-auto tw-w-[100%]  tw-text-[black] border5-"
          onClick={handleClick}
        >
          Add New Url Link
        </a>

        {showComponent && <AddLinkPage />}
      </div>
    </div>
  );
};

export default Simple3;
