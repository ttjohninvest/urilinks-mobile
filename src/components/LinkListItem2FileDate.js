import React from "react";

const LinkListItem2FileDate = ({ id, description, Url, note, amount, createdAt, faviconURL }) => {
  const storeScrollPosition = () => {
    // window.localStorage.setItem("scrollY",window.scrollY)
    // window.localStorage.setItem("scrollPosition",window.scrollY)
  }
  
  return (<div className="tw-flex tw-justify-between tw-flex-wrap tw-items-[left]">
    <div className="tw-flex tw-flex-row tw-items-center margin-5- tw-mb-[1rem] tw-bg-[white] padding-left-1111"><div className="tw-bg-[white] tw-ml-[1rem]"><img className="tw-rounded-full tw-mt-[1rem]" width="16" height="16" src={faviconURL} /></div>
    <div className="tw-bg-[white] rounded-lg-1- tw-p-[1rem] tw-mb-[1rem] padding-bottom-11-">
      <a
        className="tw-no-underline tw-text-[1rem] tw-text-[#13253b] tw-inline-block tw-mt-[1rem]"
        href={Url}
        target="_self"
        title={Url}
        onClick={storeScrollPosition}
      >
        {description}
      </a>
    </div>
  </div>
  </div>
  )
};

export default LinkListItem2FileDate;
