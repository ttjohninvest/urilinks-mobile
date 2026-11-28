import React from 'react'
////
class MessengerButton extends React.Component{
  constructor(props){
    super(props);
    this.state = {
     
    }
  }

  render(){
   
    return(
      <div className=" tw-mt-[0.5rem]">
        <a href={`https://messenger.com`} className="tw-text-[1rem] tw-no-underline" target="_blank">
        <img className="tw-inline-block tw-h-[1.5rem] tw-w-[3rem]" src="/images/messenger.png" title="open facebook messenger" /></a></div>
    )
  }
}

export default MessengerButton;