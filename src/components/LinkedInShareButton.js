import React from 'react'

class LinkedInShareButton extends React.Component{
  constructor(props){
    super(props);
    this.state = {
     url : this.props.url
    }
  }

  render(){
    let encodedURL = encodeURI(this.state.url);
    return(
      <div className="tw-ml-[1rem]"><a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedURL}&source=LinkedIn`} className="tw-text-[1rem] tw-no-underline"><img className="tw-h-[2rem] tw-w-[7rem]" src="/images/linkedinlogo.png" title="share on linkedin" target="_blank"/></a></div>
    )
  }
}

export default LinkedInShareButton;