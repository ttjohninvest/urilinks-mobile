import React from 'react'

class FBShareButton2 extends React.Component{
  constructor(props){
    super(props);
    this.state = {
     url : this.props.url
    }
  }

  render(){
    let encodedURL = encodeURI(this.state.url);
    return(
      <div><a href={`https://facebook.com/sharer/sharer.php?u=${encodedURL}`} className="tw-text-[1rem] tw-no-underline" target="_blank"><img className="tw-h-[1.5rem] tw-w-[3rem]" src="/images/facebooklogo.png" title="share on facebook" /></a></div>
    )
  }
}

export default FBShareButton2;