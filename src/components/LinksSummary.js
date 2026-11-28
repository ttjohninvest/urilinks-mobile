import React from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import numeral from "numeral";
import selectLinks from "../selectors/links";
import selectLinksTotal from "../selectors/links-total";

export const LinksSummary = (props) => {
  const linkWord = props.linkCount === 1 ? "Uri/Url Link" : "Uri/Url Links";
  const formattedLinksTotal = numeral(props.linksTotal / 100).format("$0,0.00");

  return (
    <div>
      {props.signup.signup === true ? (
        <div className="tw-flex tw-flex-row tw-items-center minWidth">
          {/* <div id="link-summary-id" className="tw-text-[1rem] margin-right-1 borderRadius55 tw-pointer-events-auto"><span className="tw-inline-block tw-font-bold">{props.linkCount}</span> <span className="tw-inline-block tw-ml-[1rem]"> Link(s) Found</span></div> */}

          <Link
            className="button-2w tw-inline-block tw-text-[1rem] tw-bg-[rgba(219,87,5,1)] tw-pointer-events-auto  minWidth"
            to="/create"
          >
            Add Link
          </Link>
        </div>
      ) : (
        <div className="tw-flex tw-flex-row tw-items-center minWidth">
          {/* <div id="link-summary-id" className="tw-text-[1rem] margin-right-1 borderRadius55 tw-pointer-events-none"><span className="tw-inline-block tw-font-bold">{props.linkCount}</span><span className="tw-inline-block margin-left-11-"> Link(s) Found</span></div> */}

          <Link
            className="button-2w tw-inline-block tw-text-[1rem] tw-bg-[rgba(219,87,5,1)] tw-pointer-events-none minWidth"
            to="/create"
          >
            Add Link
          </Link>
        </div>
      )}
    </div>
  );
};

const mapStateToProps = (state) => {
  const visibleLinks = selectLinks(state.links, state.filters);

  return {
    linkCount: visibleLinks.length,
    linksTotal: selectLinksTotal(visibleLinks),
    signup: state.signup,
  };
};

// const mapStateToProps = (state) => ({
//    linkCount: visibleLinks.length,
//     linksTotal: selectLinksTotal(visibleLinks),
//   signup: state.signup
// });

export default connect(mapStateToProps, undefined)(LinksSummary);
