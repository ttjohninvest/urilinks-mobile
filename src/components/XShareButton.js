import React from 'react'

class XShareButton extends React.Component{
  constructor(props){
    super(props);
    this.state = {
     url : this.props.url
    }
  }
 /* <a href="https://twitter.com/share?ref_src=twsrc%5Etfw" class="twitter-share-button" className="tw-text-[white] text-size-2- tw-no-underline cursor-pointer" data-show-count="false" title="Share urilinks.com to your twitter news feed">(t)</a><script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script> */
        
  render(){
    let encodedURL = encodeURI(this.state.url);
    return(
      <div className="margin-top-115- margin-right-115-">
       <a href={`https://x.com/intent/post?original_referer=https%3A%2F%2Furilinks.com%2F&url=${encodedURL}`} target="_blank" >
       <img className="tw-h-[.8rem] tw-w-[1.3rem]" src="/images/xlogo.png" title="share on x.com was twitter.com" />
       </a>
         </div>
    )
  }
}

export default XShareButton;