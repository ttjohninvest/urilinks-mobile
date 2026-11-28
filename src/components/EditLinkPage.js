import Constants from "./Constants"
import React from "react";
import { connect } from "react-redux";
import firebase from "firebase/app";

import EditForm from "./EditForm";
import { startEditLink, startRemoveLink, removeLink } from "../actions/links";

  const baseUrl = window.location.origin;



export class EditLinkPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hideEditForm: false,
    };
  }

  onSubmit = async (link) => {
    //this.props.startEditLink(this.props.link.id, link);
    await this.props.startEditLink(link.id, link);

  


    
    window.location.href =
      baseUrl + "/dashboard?signup=signup&z2=2&p=" + link.id;
    

   
  }

handleClose4 = (link) => {
  window.location.href =
    baseUrl +
    "/dashboard?signup=signup&z=1&p=" +
    this.props.match.params.id;
};
  //onRemove = (value,event) => {
  onRemove = () => {
    //remove the links hash tags from the array of hashtags only if each hash tag is only used once
    //event.preventDefault()
    //this.props.hashtags
    //console.log("RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRR, value="+value)
    this.props.removeLink({ id: this.props.link.id });
    this.props.startRemoveLink({ id: this.props.link.id });
    this.props.history.push("/"); //0000010
    //window.location.reload()
    window.location.href = baseUrl + "?signup=signup";
  };
  render() {
    return (
      <div>
        {this.state.hideEditForm === false && (
          <div>
            <div className="page-header">
              <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
                <h1 className="page-header__title">
                  <span className="tw-inline-block color-purple- tw-text-[black]">
                    Edit Link 1
                  </span>
                </h1>
              </div>
            </div>
            <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
              <EditForm
                link={this.props.link}
                onSubmit={this.onSubmit}
                makereadonly={true}
                id={this.props.match.params.id}
              />
            </div>
          </div>
        )}
        <button
          className="tw-inline-block button-2 tw-ml-[1rem] tw-mb-[1rem]"
          onClick={() => this.handleClose4()}
        >
          Cancel
        </button>
      </div>
    );
  }
}

const mapStateToProps = (state, props) => ({
  filters: state.filters,
  link: state.links.find((link) => link.id === props.match.params.id),
  hashtags: state.hashtags,
});

const mapDispatchToProps = (dispatch, props) => ({
  startEditLink: (id, link) => dispatch(startEditLink(id, link)),
  startRemoveLink: (data) => dispatch(startRemoveLink(data)),
  removeLink: (data) => dispatch(removeLink(data)),
});

export default connect(mapStateToProps, mapDispatchToProps)(EditLinkPage);
