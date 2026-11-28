import React from 'react'

class MapQuestButton extends React.Component{
  constructor(props){
    super(props);
    this.state = {
     //url : this.props.url
    }
  }
 /* <a href="https://twitter.com/share?ref_src=twsrc%5Etfw" class="twitter-share-button" className="tw-text-[white] text-size-2- tw-no-underline cursor-pointer" data-show-count="false" title="Share urilinks.com to your twitter news feed">(t)</a><script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script> */
        
  render(){
    let encodedURL = encodeURI(this.state.url);
    return(
      <div className="tw-mt-[0px] tw-mr-[1rem]">
       <a href="https://www.mapquest.com/directions?scheduleType=leave-now" target="_blank" >
       <img className="tw-h-[.8rem] tw-w-[1.3rem]" src="/images/mapquestlogo.png" alt="map quest for directions" title="opens map quest for getting directions" target="_blank" />
       </a>
         </div>
    )
  }
}

export default MapQuestButton;