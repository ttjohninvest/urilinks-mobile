
import React,{useState,useEffect,useRef} from "react";
import { connect } from "react-redux";
import LinkListItemFileDate from "./LinkListItemFileDate";
import LinkListItem2FileDate from "./LinkListItem2FileDate";
import selectLinksFileDate from "../selectors/linksfiledate";
import LinksSummaryFileDate from "./LinksSummaryFileDate";

////
export const LinkListFileDate = (props) => {
  const [selectedOption, setSelectedOption] = useState("option1")
  
  const myRef = useRef()

  const handleOptionChange = (event) => {
    console.log("handleOptionChange, event.target.value="+event.target.value)
      setSelectedOption(event.target.value)

      if(event.target.value==="option1")
       window.localStorage.setItem("whichOptionFileDate","option1")
      else if(event.target.value==="option2")
       window.localStorage.setItem("whichOptionFileDate","option2")
      else window.localStorage.setItem("whichOptionFileDate","option1")
    
  };

//   window.addEventListener("beforeunload",(event)=>{
//     return null;
// })
// and

 
 useEffect(()=>{
    window.onbeforeunload=null;
  },[])
  

  useEffect(()=>{
    const option = window.localStorage.getItem("whichOptionFileDate")
    if(option) setSelectedOption(option)
  },[])

  useEffect(()=>{
  
    const element = myRef.current;

    if (element) {
      element.addEventListener("click", handleOptionChange);

      // Cleanup function to remove the event listener
      return () => {
        element.removeEventListener("click", handleOptionChange);
      };
    }
  },[])


  return (
    <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%] tw-bg-[#D3D3D3] tw-mt-[1rem]">
      
      <div id="before-link-summary-id" className="flexrow2b tw-mb-[1rem]">
        {/* <div className="show-for-desktop tw-ml-[1rem]"></div> */}
        {/* <div className="tw-flex tw-justify-between"> */}
          <LinksSummaryFileDate />
              <div className="margin-bottom5-">
                <label className="tw-flex tw-flex-row tw-items-center tw-flex-wrap">
                  <input
                    ref={myRef}
                    className="tw-inline-block"
                    type="radio"
                    value="option1"
                    checked={selectedOption === "option1"}
                    onChange={handleOptionChange}
                  />
                  <div className="the-inline-block- tw-ml-[1rem] tw-mr-[1rem]">links list with details filedate</div>
                </label>
              </div>
              <div className="tw-ml-[0.5rem]">
                <label className="tw-flex tw-flex-row tw-items-center tw-flex-wrap">
                  <input
                    ref={myRef}
                    className="tw-inline-block"
                    type="radio"
                    value="option2"
                    checked={selectedOption === "option2"}
                    onChange={handleOptionChange}
                  />
                  <div className="the-inline-block- tw-ml-[1rem] margin-bottom5-">links list with out details filedate</div>
                </label>
              </div>
            
              
            {/* </div> */}
      </div>
     
     
      {selectedOption === "option1" ? (
        <div className="list-body border-green-">
          {props.linksfiledate.length === 0 ? (
            <div className="list-item list-item--message">
              <span>0 links found</span>
            </div>
          ) : (
            props.linksfiledate.map((linkfiledate) => {
              return <LinkListItemFileDate key={linkfiledate.id} {...linkfiledate} />;
            })
          )}
        </div>
      ) : (
        <div className="list-body margin-top-11-">
          {props.linksfiledate.length === 0 ? (
            <div className="list-item list-item--message">
              <span>0 links found filedate</span>
            </div>
          ) : (
            props.linksfiledate.map((linkfiledate) => {
              return <LinkListItem2FileDate key={linkfiledate.id} {...linkfiledate} />;
            })
          )}
        </div>
      )}
    </div>
  );

  
};

const mapStateToProps = (state) => {
  return {
    linksfiledate: selectLinksFileDate(state.linksfiledate, state.filtersfiledate),
  };
};


export default connect(mapStateToProps)(LinkListFileDate);


