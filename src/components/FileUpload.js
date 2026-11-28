import React from "react";
import { connect } from "react-redux";
//import firebase from "firebase";
import firebase from "firebase/app";
import "firebase/auth"; // If using authentication
//import 'firebase/firestore';   // If using Firestore
import "firebase/database"; // If using Realtime Database
import "firebase/storage"; // If using Storage
import { storage } from "../firebase/firebase";
import setStorageUrl from "../actions/storage";
//import { getStorage, ref, getDownloadURL } from "firebase/storage";

import { demoUid } from "../firebase/demoUid";

class FileUpload extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      progress: 0,
    };

    // this.handleEvent1 = this.handleEvent1.bind(this);
    // this.handleEvent2 = this.handleEvent2.bind(this);
    // this.handleEvent3 = this.handleEvent3.bind(this);
  }

  formHandler = (e) => {
    e.preventDefault();

    console.log("in formHandler");
    const file = e.target[0].files[0];

    console.log("file.type=" + file.type);
    if (file.type !== "text/html") return false;
    //const uploadField = document.getElementById("file");

    //if (file.size > 102130) {
    //10000000
    if (file.size > 10000000) {
      //about 100kb
      alert(
        "The bookmarks file," +
          file.name +
          ", is too big. A bookmark file needs to be under 10mb.",
      );
      //this.value = "";
      return;
    }

    this.uploadFiles(file);
  };

  uploadFiles = (file) => {
  
    let user;
    let uid;
    let uploadTask;
    if (this.props.signup.signup === true) {
      user = firebase.auth().currentUser;
      uid = user.uid;
      uploadTask = storage.ref(`files/${uid}/${file.name}`).put(file);
    } else {
      uploadTask = storage
        .ref(`files/${demoUid}/${file.name}`)
        .put(file);
      uid = demoUid;
    }

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        //
        const prog = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100,
        );
        //setProgress(prog);
        this.setState({ progress: prog });
      },
      (error) => console.log(error),
      () => {
        storage
          .ref("files")
          .child(uid + "/" + file.name)
          .getDownloadURL()
          .then((url) => {
            //use this url in FetchBookmarks.js
            console.log("url=" + url);
            //this url needs to be put in redux
            this.props.setStorageUrl(url);
            console.log("html is file successfully uploaded");
            this.props.setCheckDidUpload();
          });
      },
    );
  };

  render() {
    return (
      <div className="tw-text-center">
        <form onSubmit={this.formHandler}>
          <input
            className="button-2"
            id="real-file"
            type="file"
            accept=".html"
            //hidden="hidden"
            //hidden
          />
          {/* <label htmlFor="real-file" className="button-2">Choose File</label> */}
          {/* <span id="file-name">No file chosen</span> */}
          {/* <span id="file-name"></span> */}
          <button type="submit" className="button-2 tw-ml-[10rem] tw-inline-block">
            start upload (stage 1)
          </button>
        </form>

        <hr />
        <h2>uploading done {this.state.progress}%</h2>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  signup: state.signup,
});

const mapDispatchToProps = (dispatch) => ({
  setStorageUrl: (url) => dispatch(setStorageUrl(url)),
});

export default connect(mapStateToProps, mapDispatchToProps)(FileUpload);
