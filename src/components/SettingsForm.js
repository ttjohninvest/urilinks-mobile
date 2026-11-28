import React, { useState, useEffect, useRef } from "react";
import database from "../firebase/firebase";
import { connect } from "react-redux";


////
export const SettingsForm = (props) => {
  const [selectedOption1, setSelectedOption1] = useState(props.settings.selectedOption1);
  const [selectedOption2, setSelectedOption2] = useState(props.settings.selectedOption2);

  const myRef1 = useRef();
  const myRef2 = useRef();
  
  const handleOptionChange1 = (event) => {
    console.log(
      "handleOptionChange1, event.target.value=" + event.target.value
    );
    if (selectedOption1 === "option1") {
      window.localStorage.setItem("whichOptionS1", "");
      console.log(
        "handleOptionChange1, whichOptionS1=" + window.localStorage.getItem("whichOptionS1")
      );
      setSelectedOption1("");
    } else {
      window.localStorage.setItem("whichOptionS1", "option1");
      console.log(
        "handleOptionChange1, whichOptionS1=" + window.localStorage.getItem("whichOptionS1")
      );
      setSelectedOption1(event.target.value);
    }
  };

  const handleOptionChange2 = (event) => {
    console.log(
      "handleOptionChange2, event.target.value=" + event.target.value
    );
    if (selectedOption2 === "option2") {
      window.localStorage.setItem("whichOptionS2", "");
      console.log(
        "handleOptionChange1, whichOptionS2=" + window.localStorage.getItem("whichOptionS2")
      );
      setSelectedOption2("");
    } else {
      window.localStorage.setItem("whichOptionS2", "option2");
      console.log(
        "handleOptionChange1, whichOptionS2=" + window.localStorage.getItem("whichOptionS2")
      );
      setSelectedOption2(event.target.value);
    }
  };

  useEffect(()=>{
    console.log("props.settings.selectedOption1",props.settings.selectedOption1)
        
        setSelectedOption1(selectedOption1)
        setSelectedOption2(selectedOption2)

      
       
  },[])

  useEffect(() => {
    const element = myRef1.current;

    if (element) {
      element.addEventListener("click", handleOptionChange1);

      // Cleanup function to remove the event listener
      return () => {
        element.removeEventListener("click", handleOptionChange1);
      };
    }
  }, []);

  useEffect(() => {
    const element = myRef2.current;

    if (element) {
      element.addEventListener("click", handleOptionChange2);

      // Cleanup function to remove the event listener
      return () => {
        element.removeEventListener("click", handleOptionChange2);
      };
    }
  }, []);

  const onSubmit = (e) => {
    console.log("onSubmit");
    // console.log("onSubmit");
    e.preventDefault();
    //createAt
    props.onSubmit({
      selectedOption1,
      selectedOption2  
    });
  };

  return (
    <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%] tw-bg-[#D3D3D3]">
      <div className="list-header list-header__flex- border-green- tw-mb-[1rem]">
        <div className="show-for-desktop">Settings Page</div>
        <form className="form" onSubmit={onSubmit}>
          <div className="tw-flex tw-justify-between">
            <div>
              <label className="tw-flex tw-flex-row tw-items-center tw-flex-wrap">
                <input
                  ref={myRef1}
                  className="tw-inline-block"
                  type="checkbox"
                  value="option1"
                  checked={selectedOption1 === "option1"}
                  onChange={handleOptionChange1}
                />
                <span className="tw-inline-block tw-ml-[1rem] tw-mr-[1rem]">
                  checked means to let the public see your links
                </span>
              </label>
            </div>
           
          </div>

          <div>
            <button className="button">Save Settings</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    settings: state.settings,
  };
};

export default connect(mapStateToProps)(SettingsForm);
