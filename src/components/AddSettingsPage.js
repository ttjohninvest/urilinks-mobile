import React from "react";
import { connect } from "react-redux";
import SettingsForm from "./SettingsForm";
import { withRouter } from 'react-router-dom';
import { startAddSettings } from "../actions/settings";



export const AddSettingsPage = (props) => {

  const goBack = () => {
    props.history.goBack(); // Navigates back one step in the history
  };

  const  onSubmit = (settings) => {
     console.log("in onSubmit, settings="+JSON.stringify())
    
     props.startAddSettings(settings);
     props.history.push("/");//0000010
    
     
  };

  return (
    <div>
     
      
      <div className="page-header">
      <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
          <h1 className="page-header__title">Add Settings</h1>
        </div>
      </div>
      <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
        <SettingsForm onSubmit={onSubmit} />
        <div><button className="button-style-1- button" onClick={goBack}>Go Back</button></div>
      </div>
     
      
    </div>
  );
 
    
  }


const mapDispatchToProps = (dispatch) => ({
  startAddSettings: (settings) => dispatch(startAddSettings(settings)),
});


export default withRouter(connect(undefined, mapDispatchToProps)(AddSettingsPage));


