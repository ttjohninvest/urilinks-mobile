import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import moment from "moment";
import numeral from "numeral";

const LinkListItemFileDate = ({ id, description, Url, note, amount, createdAt, faviconURL }) => {
  console.log("PPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPP faviconURL="+faviconURL)
  const myRef = useRef(null);

  const storeScrollPosition = () => {
    window.localStorage.setItem("scrollPosition",window.scrollY)
    // window.localStorage.setItem("scrollY",window.scrollY)
    //you need to call dispatch(setSetit(false)) here
  }
 

  return (
    <div className="tw-mb-[1rem] rounded-tl-lg-1- rounded-tr-lg-1-">
      <div className="border-blue- tw-bg-[white]">
        <div className="tw-flex tw-justify-between tw-flex-wrap tw-items-[left] border-green-">
          <div className="border-orange-">
          <div className="tw-flex tw-flex-row tw-items-center tw-m-[1rem]"><div><img className="tw-rounded-full tw-mt-[1rem]" width="16" height="16" src={faviconURL} /></div>
            <div className="tw-pl-[1rem] tw-pb-[1rem]">
              <a
                ref={myRef}
                className="tw-no-underline tw-text-[1rem] tw-text-[#13253b]"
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
          <div className="border-orange-">
            <h3 className="">
              <Link className="tw-no-underline  tw-text-[1rem]" to={`/edit/${id}`}>
                <div>
                  <span  className="tw-pr-[1rem] tw-inline-block tw-ml-[1rem] tw-pb-[1rem]" >edit or remove</span>
                </div>
              </Link>
            </h3>
          </div>
        </div>

        <div className="list-item__sub-title- tw-pl-[0.5rem] tw-text-[1rem]">
          Entered: {moment(createdAt).format("MMMM Do, YYYY, h:mm:ss a")}
        </div>
      </div>
      <div className="list-item__data-  tw-text-[1rem] tw-font-normal tw-bg-[white] tw-pb-[1rem] tw-pl-[1rem]  tw-text-[#13253b] tw-text-[1rem]">{note}</div>
    </div>
  );
};

export default LinkListItemFileDate;


