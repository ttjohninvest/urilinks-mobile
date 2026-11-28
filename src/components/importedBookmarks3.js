import Constants from "./Constants"
import React, { useState, useEffect } from "react";
//import { history } from "../routers/AppRouter";
import { connect } from "react-redux";
import { withRouter } from "react-router-dom";
import printerImage from "../assets/images/printer_image.png";
import StorageSizes from "./StorageSizes";

const ImportedBookmarks = (props) => {
  const [max, setMax] = useState(0);

 const baseUrl = window.location.origin;




  const goToHomePage = () => {
    props.history.push("/"); // Navigates back one step in the history
  };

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
   // props.history.push("/"); //0000010
    //window.location.reload();
    //window.location.href = baseUrl + "?signup=signup";
    clearLinksCache()
     window.location.href =
  baseUrl + "/dashboard?signup=signup&bookmarks=refreshed";
  };

  const printIt = () => {
    const oldTitle = document.title;
    document.title = "urilinks new links";
    window.print();
    document.title = oldTitle;
  };

  return (
    <div className="tw-flex tw-justify-center tw-items-center tw-h-[100vh] tw-absolute tw-top-[15rem]">
      <div className="tw-flex tw-flex-col tw-justify-center tw-items-center tw-w-[300px] tw-flex-wrap tw-p-[1rem]">
        {props.rl === 0 ? (
          <div className="tw-mt-[1rem]">
            Bookmarks were not uploaded because they may have been already
            uploaded.
          </div>
        ) : props.max === props.rl ? (
          <div className="tw-mt-[1rem] tw-font-bold">
            Successfully imported all unique bookmarks.{" "}
            {`${props.rl} of ${props.max}`}
          </div>
        ) : (
          <div>
            The limit of {StorageSizes.premium} has been completed.
            {/* Imported {`${props.rl} of ${props.max}`}` bookmarks. The limit is
            {max} bookmarks */}
          </div>
        )}

        {/* {props.max===props.rl?<div>Successfully imported all of the bookmarks. {`${props.rl} of ${props.max}`}</div>
: <div>Imported {`${props.rl} of ${props.max}`}` bookmarks. The limit is 500 bookmarks</div>} */}
        <div className="tw-flex tw-flex-row tw-w-[82rem] tw-flex-wrap">
          {props.max === props.rl ? (
            <div className="tw-w-[20rem] tw-ml-[1rem] tw-h-[40rem] tw-text-left">
              <div className="tw-mt-[1rem]">
                <button
                  className="button-2"
                  onClick={returnAndRefresh}
                >
                  Return and Refresh
                </button>
              </div>

              <div className="tw-mt-[1rem]">
                <button
                  className="button-2"
                  onClick={goToHomePage}
                >
                  Return
                </button>
              </div>
            </div>
          ) : (
            <div className="tw-mt-[1rem]">
              <button
                className="button-2"
                onClick={goToHomePage}
              >
                Return
              </button>
            </div>
          )}

          {props.max === props.rl && (
            <div className="tw-w-[40rem] tw-ml-[1rem] tw-mt-[1rem]">
              {/* {(props.rl>0) &&<div onClick={printIt} className="tw-mt-[1rem] cursor-pointer" title="You may print this list to the printer."><img src={printerImage} width="32" height="32" style={{borderRadius:'50%'}}/></div>} */}
              {props.rl > 0 && (
                <div className="tw-mt-[1rem]">
                  These are the bookmarks that were added:
                </div>
              )}
              <ul className="tw-h-[500px] tw-overflow-y-auto">
                {props.result.map((r, i) => (
                  <li>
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
  auth: state.auth,
});

export default withRouter(
  connect(mapStateToProps, mapStateToProps)(ImportedBookmarks3),
);
