import React from 'react'

class FBShareButton extends React.Component{
  constructor(props){
    super(props);
    this.state = {
     url : this.props.url
    }
  }

  render(){
    let encodedURL = encodeURI(this.state.url);
    return(
      <div className="padding-top-55-"><a href={`https://facebook.com/sharer/sharer.php?u=${encodedURL}`} 
      className="tw-text-[1rem] tw-no-underline tw-inline-block" target="_blank">
        <img className="tw-inline-block tw-h-[1.5rem] tw-w-[3rem] margin-left-n-11 tw-mt-[1rem]" src="/images/facebooklogo.png" title="share link on facebook" /></a></div>
    )
  }
}

export default FBShareButton;