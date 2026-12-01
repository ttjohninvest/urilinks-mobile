import Constants from "./Constants";

import React, { useEffect, useState } from "react";
//import firebase from "firebase";
import { firebase } from "../firebase/firebase";
import { connect } from "react-redux";
import LinkFormFileDate from "./LinkFormFileDate";
import { startAddLinkFileDate } from "../actions/linksfiledate";
import { withRouter } from "react-router-dom";

import { demoUid } from "../firebase/demoUid";

export const AddLinkPageFileDate = (props) => {
  const [count, setCount] = useState(0);
  const [userId, setUserId] = useState("");
  const [maximumPage, setMaximumPage] = useState(false);
  const [errorDialog, setErrorDialog] = useState(false);
  //const history = useHistory();

 
  const baseUrl = window.location.origin;

  const goBack = () => {
    props.history.goBack(); // Navigates back one step in the history
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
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

          const db = firebase.database();
          const snapshot = await db
            .ref(`/users/${uid}/linksfiledate`)
            .once("value");
          if (snapshot.exists()) {
            const data = snapshot.val();
            const count = Object.keys(data).length;
            console.log("count=" + count);
            setCount(count);
          } else {
            console.log("else part, count=" + 0);
            setCount(0);
          }
        } else {
          setUserId("");

          const db = firebase.database();
          const snapshot = await db
            .ref(`/users/${demoUid}/linksfiledate`)
            .once("value");
          if (snapshot.exists()) {
            const data = snapshot.val();
            const count = Object.keys(data).length;
            console.log("count=" + count);
            setCount(count);
          } else {
            console.log("else part, count=" + 0);
            setCount(0);
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setCount(-1); // Indicate an error
      }
    };

    fetchData();
  }, []);

  const onSubmit = (link) => {
    console.log("in onSubmit");
    if (count < 500) {
      const r = props.startAddLinkFileDate(link);
      if (r === false) {
        setErrorDialog(true);
        console.log("VVVVVVVVVVVVV returned false");
      } else {
        props.history.push("/");
        //window.location.reload();
        window.location.href = baseUrl + "?signup=signup";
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
      ) : !maximumPage ? (
        <div>
          <div className="page-header">
            <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
              <h1 className="page-header__title">Add Link FileDate</h1>
            </div>
          </div>
          <div className="tw-mt-0 tw-mr-auto tw-mb-0 tw-ml-auto tw-pt-0 tw-pr-[1rem] tw-pb-0 tw-pl-[1rem] tw-min-w-[100%]">
            <LinkFormFileDate onSubmit={onSubmit} />
          </div>
        </div>
      ) : (
        <div className="content-container- tw-flex tw-flex-col tw-justify-center tw-items-center tw-min-h-[100vh]">
          {/* <div>The maximum number of links that can be added is 500</div> */}
          <div>
            <button className="button-style-1- button" onClick={goBack}>
              Go Back
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const mapDispatchToProps = (dispatch) => ({
  startAddLinkFileDate: (link) => dispatch(startAddLinkFileDate(link)),
});

export default withRouter(
  connect(undefined, mapDispatchToProps)(AddLinkPageFileDate),
);
