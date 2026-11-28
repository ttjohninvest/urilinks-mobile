import React, { useEffect, useState } from "react";
//import firebase from "firebase";
import firebase from "firebase/app";
import "firebase/auth"; // If using authentication
//import 'firebase/firestore';   // If using Firestore
import "firebase/database"; // If using Realtime Database
import "firebase/storage"; // If using Storage

import { demoUid } from "../firebase/demoUid";

import { connect } from "react-redux";

import EmailSharableLinkForm from "./EmailSharableLinkForm";
import { startAddLink, emailSharableLink } from "../actions/links";
import { withRouter } from "react-router-dom";
import TeirsPayment3 from "./TeirsPayment3";
import StorageSizes from "./StorageSizes";
//uiuhff
export const AddLinkPage2 = (props) => {
  const [count, setCount] = useState(0);
  const [userId, setUserId] = useState("");
  const [maximumPage, setMaximumPage] = useState(false);
  const [errorDialog, setErrorDialog] = useState(false);
  //const history = useHistory();

  const getPlanMax = () => {
    let max = StorageSizes.free;
    //props.settings.plan
    if (props.auth.uid === "D9LSg6elood8Yc5gd5oDMp3JNAQ2")
      max = StorageSizes.mine;
    else if (
      !!props.theplan.plan &&
      props.theplan.plan.replace(/"/g, "") === "free"
    ) {
      max = StorageSizes.free;
    } else if (
      !!props.theplan.plan &&
      props.theplan.plan.replace(/"/g, "") === "basic"
    ) {
      max = StorageSizes.basic;
    } else if (
      !!props.theplan.plan &&
      props.theplan.plan.replace(/"/g, "") === "standard"
    ) {
      max = StorageSizes.standard;
    } else if (!!props.theplan.plan === false) {
      max = StorageSizes.free;
    } else {
      //premium
      max = StorageSizes.premium;
    }

    console.log("AddLinkPage.js, bookmarks, max=" + max);
    return max;
  };

  const goBack = () => {
    props.history.goBack(); // Navigates back one step in the history
  };

  useEffect(() => {
    console.log("getPlanMax()=" + getPlanMax());
    const fetchData = async () => {
      try {
      
        const db = firebase.database();
     
        let snapshot;
        if (props.signup.signup === true) {
          const user = firebase.auth().currentUser;
          if (!user) {
            console.log("No user is currently logged in.");
            setUserId("");
            setCount(0);
            return;
          }

          const uid = user.uid;
          setUserId(uid);
          console.log("User ID:", uid);
          snapshot = await db.ref(`/users/${uid}/links`).once("value");
        } else {
          
          setUserId(demoUid);
          snapshot = await db
            .ref(`/users/${demoUid}/links`)
            .once("value");
        }

        if (snapshot.exists()) {
          const data = snapshot.val();
          const count = Object.keys(data).length;
          console.log("count=" + count);
          setCount(count);
        } else {
          console.log("else part, count=" + 0);
          setCount(0);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setCount(-1); // Indicate an error
      }
    };

    fetchData();
  }, []);

  const isityt = (url) => {
    if (!!url === true && url.includes("youtube")) {
      //https://www.youtube.com/watch?v=L9ervwr0qq0&list=RDL9ervwr0qq0&start_radio=1
      //   //get the id
      let ytid;
      if (!!url === true && url.includes("shorts")) {
        let a = url.split("/");
        let i = a.length - 1;
        ytid = a[i];
      } else {
        if (!!url === true) {
          let a = url.split("v=");
          if (!!a[1] === true && a[1].includes("&")) {
            let b = a[1].split("&");
            ytid = b[0];
          } else {
            ytid = a[1];
          }
        }
      }

      console.log("ytid=" + ytid);
      return "https://img.youtube.com/vi/" + ytid + "/mqdefault.jpg";
      // //setVisityt(ytid)
      //return "https://img.youtube.com/vi/K8LLF-46FN8/mqdefault.jpg" //yturl
    }

    return "";
  };

  const onSubmit = (link) => {
    console.log("in onSubmit");
    //if(props.signup.signup === true) {
    const user = firebase.auth().currentUser;
    // if (count < 250 || (count < 10000 && (
    //   user.uid === "D9LSg6elood8Yc5gd5oDMp3JNAQ2"
    //)
    // ) {
    //if (count < getPlanMax() && (count < 5000 )) {
    if (count < getPlanMax()) {
      //if (count < 10) {
      //if (true) {
      link.foldername = link.description;
      link.yturl = isityt(link.Url);
      console.log("A link.yturl=" + link.yturl);

      const r = props.emailSharableLink(link);
      if (r === false) {
        setErrorDialog(true);
        console.log("VVVVVVVVVVVVV returned false");
      } else {
        props.history.push("/"); //0000010
      }
    } else {
      console.log("maximum links reached");
      setMaximumPage(true);
    }
  };

  return (
    <div>
      {errorDialog ? (
        <div>
          Notice: firebase realtime database has thrown an exception (memmory
          exceeded)
        </div>
      ) : (
        true && (
          <div>
            <div className="page-header">
              <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
                <h1 className="page-header__title">
                  <span className="tw-text-[white] tw-text-[black]">
                    Email Sharable Link Form
                  </span>
                </h1>
              </div>
            </div>
            <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
              <EmailSharableLinkForm onSubmit={onSubmit} makereadonly={false} />
            </div>
          </div>
        )
      )}
    </div>
  );
};

const mapStateToProps = (state) => ({
  auth: state.auth,
  theplan: state.theplan,
  signup: state.signup,
});

const mapDispatchToProps = (dispatch) => ({
  startAddLink: (v, link) => dispatch(startAddLink(v, link)),
});

export default withRouter(
  connect(mapStateToProps, mapDispatchToProps)(AddLinkPage2),
);
