import React,{useEffect, useState} from 'react';

const LoadingPage2 = () => {

    const [isLoading,setIsLoading]=useState(true)

      useEffect(()=>{
    
       setTimeout(() => {
          setIsLoading(false);
        }, 3000); // Hide splash screen after 3 seconds
    //setIsLoading(false);
      }, []);

  return (
    <div>
  {isLoading===true?<div className="tw-items-center tw-flex tw-h-[100vh] tw-justify-center tw-w-[100vw]">
    {/* <img className="tw-h-[6rem] tw-w-[6rem]" src="/images/loader.gif" /> */}
    <img className="loader__image- tw-rounded-[10px]" height="500" src="/images/urilinks-loading.png" />
  </div>
  :<div>
  </div>}
  </div>
  
)

};

export default LoadingPage2;