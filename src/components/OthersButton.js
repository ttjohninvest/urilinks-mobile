import React, { useState, useEffect, useCallback } from "react";
import { connect } from "react-redux";
import { withRouter } from "react-router-dom";
import { createPortal } from "react-dom";

import SeeFollowingPage from "./SeeFollowingPage";

import {
  incrementOthersIsOpenClickCount,
  decrementOthersIsOpenClickCount,
} from "../actions/theothersisopen";

const PAGE_SIZE = 20;

const OthersButton = (props) => {
  const [isDisplayed, setIsDisplayed] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [props.uid, props.whichone]);

  const loadMorePeople = useCallback((total) => {
    setVisibleCount((previousCount) =>
      previousCount < total
        ? Math.min(previousCount + PAGE_SIZE, total)
        : previousCount,
    );
  }, []);

  const isMobile = () => {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

    return regex.test(navigator.userAgent);
  };

  const storeScrollPosition4 = (othersisopen) => {
    let x1 = 0;

    if (
      othersisopen === undefined ||
      othersisopen === null ||
      othersisopen === "NaN"
    ) {
      x1 = 0;
    } else {
      x1 = othersisopen;
    }

    if (x1 === 0) {
      props.incrementOthersIsOpenClickCount({
        othersisopen: 0,
      });
    } else {
      props.decrementOthersIsOpenClickCount({
        othersisopen: 1,
      });
    }

    window.localStorage.setItem("scrollPosition", window.scrollY);
  };

  const handleClose = () => {
    storeScrollPosition4(props.theothersisopen.othersisopen);

    setIsDisplayed(false);
    setVisibleCount(PAGE_SIZE);
  };

  const handleDisplay = () => {
    if (isDisplayed) return;

    try {
      storeScrollPosition4(props.theothersisopen.othersisopen);

      setVisibleCount(PAGE_SIZE);
      setIsDisplayed(true);
    } catch (err) {
      console.error("Failed to display:", err);
    }
  };

  return (
    <div style={{ display: "inline" }}>
      <button
        title={`${
          props.buttonText === "New links from others are ready"
            ? "(" +
              props.lengthOf2 +
              ") These are ones that you are following that have new links ready for you to see."
            : "See the ones you are following. You are following " +
              props.lengthOf +
              " people."
        }`}
        className={`ib margin-left-11 height48 button-2w- button-2 ${
          isMobile() === false ? "" : "width295 margin-top-1"
        }`}
        onClick={handleDisplay}
      >
        <span className="tw-inline-block">
          <span
            id="numberofnotificationsready"
            className="tw-inline-block margin-left-11-"
          >
            {props.buttonText === "New links from others are ready" ? (
              <span>
                {props.lengthOf2 > 0 && (
                  <span>
                    ({props.lengthOf2})&nbsp;New links from others are ready
                  </span>
                )}
              </span>
            ) : (
              <span>
                <span>({props.lengthOf})&nbsp;</span>
                <span>{props.buttonText}</span>
              </span>
            )}
          </span>
        </span>
      </button>

      {isDisplayed === true &&
        createPortal(
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              zIndex: 2147483647,
            }}
          >
            <SeeFollowingPage
              resultArray2={props.resultArray2}
              lengthOf2={props.lengthOf2}
              resultArray={props.resultArray}
              lengthOf={props.lengthOf}
              whichone={props.whichone}
              email={props.email}
              uid={props.uid}
              name2={props.name2}
              elementRef2={props.elementRef2}
              changeSortBy={() => props.changeSortBy("others", 1)}
              handleClose3={handleClose}
              visibleCount={visibleCount}
              onLoadMore={loadMorePeople}
            />
          </div>,
          document.body,
        )}
    </div>
  );
};

const mapStateToProps = (state) => ({
  theothersisopen: state.theothersisopen,
  signup: state.signup,
  users: state.users,
  following: state.following,
  newfollowinglinks: state.newfollowinglinks,
});

const mapDispatchToProps = (dispatch, props) => ({
  incrementOthersIsOpenClickCount: (data) =>
    dispatch(incrementOthersIsOpenClickCount(data)),

  decrementOthersIsOpenClickCount: (data) =>
    dispatch(decrementOthersIsOpenClickCount(data)),
});

export default withRouter(
  connect(mapStateToProps, mapDispatchToProps)(OthersButton),
);
