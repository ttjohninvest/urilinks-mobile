import React from "react";

class MayDoInGoogleDocument extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      //url : this.props.url
    };
  }
  /* <a href="https://twitter.com/share?ref_src=twsrc%5Etfw" class="twitter-share-button" className="tw-text-[white] text-size-2- tw-no-underline cursor-pointer" data-show-count="false" title="Share urilinks.com to your twitter news feed">(t)</a><script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script> */

  render() {
    let encodedURL = encodeURI(this.state.url);
    return (
      <div className="tw-ml-[1rem] tw-mt-[0px] tw-mr-[1rem]">
        <a className="tw-no-underline tw-text-[1.10rem] tw-font-bold" href="https://docs.google.com/document/u/0/?pli=1" target="_blank">
          may do list
          {/* <img className="tw-h-[.8rem] tw-w-[1.3rem]" src="/images/googledocumentlogo.png" alt="may do list" title="may be used to keep track of a may do list" target="_blank" /> */}
        </a>
      </div>
    );
  }
}

export default MayDoInGoogleDocument;
