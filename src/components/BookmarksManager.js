import React, { useState } from "react";
//import { Navigate } from "react-router-dom";

import { connect } from "react-redux";
//import { withRouter, Navigate } from "react-router-dom";
import { withRouter, Redirect } from "react-router-dom";
import { Link } from "react-router-dom";
import FileUpload from "./FileUpload";

import { setSettings } from "../actions/settings";

class BookmarksManager extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      didUpload: false,
      hashtag: "#",
      selectedOption: "usefoldernames",
    };
  }

  componentDidMount() {
    //window.document.getElementById("uploadbookmarksfile").textContent=""
  }

  handleRadioChange = (event) => {
    const value = event.target.value;
    this.setState({ selectedOption: value });
  };

  onHashtagChange = (e) => {
    const hashtag = e.target.value;

    if (
      e.target.value.trim().length === 1 &&
      e.target.value.trim().match(/^[ -~]$/) &&
      e.target.value.trim() === "#"
    ) {
      let v = "";
      if (!!e.target.value === false) v = "";
      else v = e.target.value.trim();
      //this.props.setTextFilter(v);
      this.setState({ hashtag: v });
      this.props.setSettings({
        settingsOption1: "",
        settingsOption2: "",
        group: v,
      });
    } else if (e.target.value.trim().length > 1) {
      let v = "";
      if (!!e.target.value === false) v = "";
      else v = e.target.value.trim();
      //this.props.setTextFilter(v);
      this.setState({ hashtag: v });
      this.props.setSettings({
        settingsOption1: "",
        settingsOption2: "",
        group: v,
      });
    }
  };

  setCheckDidUpload = () => {
    this.setState({ didUpload: true });
    // return <Navigate to="/fetchbookmarks" />;
    //useNavigate("/fetchbookmarks")
    if (this.state.didUpload === false) {
      //console.log("upload did not happen")
    } else {
      //console.log("upload did happen")
    }
  };
  //this.state.didUpload===false
  render() {
    return (
      <div>
        {true ? (
          <ol>
            <li>
              From the browser, export (download) your bookmarks file and then
              choose and upload your bookmarks file in step 2.
            </li>
            <li>
              <FileUpload setCheckDidUpload={this.setCheckDidUpload} />
            </li>

            {this.state.didUpload ? (
              <div>
                <li className="">
                  <input
                    type="radio"
                    id="option1"
                    name="group1"
                    value="usefoldernames"
                    checked={this.state.selectedOption === "usefoldernames"}
                    onChange={this.handleRadioChange}
                  />
                  <label
                    htmlFor="option1"
                    title="this is for importing bookmarks that were exported from a browser"
                  >
                    {" "}
                    click to convert folder names to hashtags
                  </label>{" "}
                </li>

                {/* <li className="">
                  <input
                    type="radio"
                    id="option2"
                    name="group1"
                    value="usedomainnames"
                    checked={this.state.selectedOption === "usedomainnames"}
                    onChange={this.handleRadioChange}
                  />
                  <label
                    htmlFor="option2"
                    title="this one is or get page urls for bookmarks.html file which was not written from a browser export."
                  >
                    {" "}
                    convert domain names to hashtags
                  </label>{" "}
                  
                </li> */}
              </div>
            ) : (
              ""
            )}

            {/* <Link className="header__title" to={{ pathname: "/fetchbookmarks", state: { selectedOption: this.state.selectedOption } }} > */}
            <Link
              className="header__title"
              to={`/fetchbookmarks/${this.state.selectedOption}`}
            >
              {this.state.didUpload ? (
                <div>
                  <li>
                    <span className="tw-inline-block tw-text-[black] tw-font-[lighter] tw-text-[1rem] tw-ml-[1rem]">
                      click to prepare bookmarks file (stage 2)
                      {/* import bookmarks */}
                    </span>
                  </li>
                </div>
              ) : (
                ""
              )}
            </Link>
          </ol>
        ) : (
          <Redirect to="/fetchbookmarks" />
        )}
      </div>
    );
  }
}

//export default BookmarksManager;
const mapStateToProps = (state) => ({
  settings: state.settings,
});

const mapDispatchToProps = (dispatch) => ({
  setSettings: (settings) => dispatch(setSettings(settings)),
});

export default connect(mapStateToProps, mapDispatchToProps)(BookmarksManager);
