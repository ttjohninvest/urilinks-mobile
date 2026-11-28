import React, { useEffect, useState, useRef } from "react";
import { connect } from "react-redux";
import { withRouter } from "react-router-dom";
//import firebase from "firebase";
import firebase from "firebase/app";
import "firebase/auth"; // If using authentication
//import 'firebase/firestore';   // If using Firestore
import "firebase/database"; // If using Realtime Database
import "firebase/storage"; // If using Storage

import StorageSizes from "./StorageSizes";

const TeirsPayment3 = (props) => {
  const currentUser = firebase.auth().currentUser;
  const [clientSecret, setClientSecret] = useState("");
  const [pti, setPti] = useState(process.env.PTI);
  const [theUserId, setTheUserId] = useState(
    (currentUser ? currentUser.uid : "") +
      (props.theplan && props.theplan.customerId
        ? props.theplan.customerId
        : ""),
  );

  const [isFree, setIsFree] = useState(false);
  const [isBasic, setIsBasic] = useState(false);
  const [isStandard, setIsStandard] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const goToHomePage = () => {
    props.history.push("/"); // Navigates back one step in the history
  };

  useEffect(() => {
    console.log("TeirsPayment3.js, theUserId=" + theUserId);
    //console.log("in TeirsPayment3, firebase.auth().currentUser.uid="+firebase.auth().currentUser.uid)
    console.log("props.uid=" + props.uid);
    // Check if the navigation action is 'POP'
    if (props.history.action === "POP") {
      console.log("Navigated using back or forward button");
      // Perform actions based on back/forward navigation
      props.history.push("/");
    }
  }, [props.history.action]);

  useEffect(() => {
    console.log("the following should be the uid:");
    console.log(
      "firebase.auth().currentUser.uid=" + (currentUser ? currentUser.uid : ""),
    );
    // console.log(
    //   "3 TeirsPayment3, props.theplan.customerId=" + props.theplan.customerId
    // );
    //setTheUserId(firebase.auth().currentUser.uid+props.theplan.customerId)
  }, []);

  useEffect(() => {
    console.log("4 theUserId=" + theUserId);
    console.log(
      "4 TeirsPayment3, props.theplan.customerId=" + props.theplan.customerId,
    );

    fetch("https://urilinks-project-client-secret-api.vercel.app", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ customerId: props.customerId.customerId }), //JSON.stringify({ customerId: props.customerId.customerId }),
    })
      .then((res) => {
        return res.json();
        // //console.log("data.clientSecret="+JSON.stringify(data)) //.clientSecret)
      })
      .then((data) => {
        console.log(data);
        setClientSecret(data.clientSecret);
      })
      .catch((error) =>
        console.error("There was a problem with the fetch operation:", error),
      );
  }, []);

  const initializedRef = useRef(false);
  if (!initializedRef.current) {
    // This code runs only once, before the first render
    // Perform checks or setup here

    initializedRef.current = true;
    if (props.history.action === "POP") {
      console.log("Navigated using back or forward button");
      // Perform actions based on back/forward navigation

      props.history.push("/");
    }
  }

  return (
    <div className="body1 tw-flex tw-flex-row tw-items-center tw-justify-between tw-flex-wrap">
      {props.theplan.plan.replace(/"/g, "") === "free" &&
      props.links.length <= StorageSizes.free ? (
        <stripe-pricing-table
          pricing-table-id="prctbl_1RuZObK6yDYe5WAxMmd2DrLm"
          client-reference-id={theUserId}
          publishable-key="pk_live_51Rme3iK6yDYe5WAxsw3uoH0G3h8C5AbUXynAMdLB8O3XxVOZiL4CRKUahRL7eXotjyX67shBaBRLFeETO6Bo3Ier00LRPKKOaR"
        ></stripe-pricing-table>
      ) : !!props.theplan.plan &&
        props.theplan.plan.replace(/"/g, "") === "basic" &&
        props.links.length <= StorageSizes.basic ? (
        <stripe-pricing-table
          pricing-table-id="prctbl_1RuZQOK6yDYe5WAxcLSWEECi"
          client-reference-id={theUserId}
          publishable-key="pk_live_51Rme3iK6yDYe5WAxsw3uoH0G3h8C5AbUXynAMdLB8O3XxVOZiL4CRKUahRL7eXotjyX67shBaBRLFeETO6Bo3Ier00LRPKKOaR"
        ></stripe-pricing-table>
      ) : !!props.theplan.plan &&
        props.theplan.plan.replace(/"/g, "") === "standard" &&
        props.links.length <= StorageSizes.standard ? (
        <stripe-pricing-table
          pricing-table-id="prctbl_1RuZROK6yDYe5WAxUamTm64X"
          client-reference-id={theUserId}
          publishable-key="pk_live_51Rme3iK6yDYe5WAxsw3uoH0G3h8C5AbUXynAMdLB8O3XxVOZiL4CRKUahRL7eXotjyX67shBaBRLFeETO6Bo3Ier00LRPKKOaR"
        ></stripe-pricing-table>
      ) : !!props.theplan.plan &&
        props.theplan.plan.replace(/"/g, "") === "premium" &&
        props.links.length <= StorageSizes.premium ? (
        <div>
          Thank you. You are on the premium plan which is the highest plan.
        </div>
      ) : !!props.theplan.plan &&
        props.theplan.plan.replace(/"/g, "") === "free" ? (
        <div>
          <div className="tw-ml-[1rem]">
            You are on the free plan. You may store up to {StorageSizes.free}{" "}
            links, <span>You have stored {props.links.length} links.</span>
          </div>
          <div>
            <button
              className="button-2w tw-inline-block tw-ml-[1rem] cursor-pointer"
              onClick={goToHomePage}
            >
              goto the home page
            </button>
          </div>
        </div>
      ) : !!props.theplan.plan &&
        props.theplan.plan.replace(/"/g, "") === "basic" ? (
        <div>
          <div className="tw-ml-[1rem]">
            You are on the basic plan. You may store up to {StorageSizes.basic}{" "}
            links, <span>You have stored {props.links.length} links.</span>
          </div>
          <div>
            <button
              className="button-2w tw-inline-block tw-ml-[1rem] cursor-pointer"
              onClick={goToHomePage}
            >
              goto the home page
            </button>
          </div>
        </div>
      ) : !!props.theplan.plan &&
        props.theplan.plan.replace(/"/g, "") === "standard" ? (
        <div>
          <div className="tw-ml-[1rem]">
            You are on the standard plan. You may store up to{" "}
            {StorageSizes.standard} links,{" "}
            <span>You have stored {props.links.length} links.</span>
          </div>
          <div>
            <button
              className="button-2w tw-inline-block tw-ml-[1rem] cursor-pointer"
              onClick={goToHomePage}
            >
              goto the home page
            </button>
          </div>
        </div>
      ) : !!props.theplan.plan &&
        props.theplan.plan.replace(/"/g, "") === "premium" ? (
        <div>
          <div className="tw-ml-[1rem]">
            You are on the premium plan. You may store up to{" "}
            {StorageSizes.premium} links,{" "}
            <span>You have stored {props.links.length} links.</span>
          </div>
          <div>
            <button
              className="button-2w tw-inline-block tw-ml-[1rem] cursor-pointer"
              onClick={goToHomePage}
            >
              goto the home page
            </button>
          </div>
        </div>
      ) : (
        <div>
          <button
            className="button-2w tw-inline-block tw-ml-[1rem] cursor-pointer"
            onClick={goToHomePage}
          >
            goto the home page
          </button>
        </div>
      )}
    </div>
  );
};

const mapStateToProps = (state) => ({
  customerId: state.customerId,
  uid: state.uid,
  theplan: state.theplan,
  links: state.links,
});

// const mapDispatchToProps = (dispatch) => ({
//   startAddLink: (link) => dispatch(startAddLink(link)),
// });

export default withRouter(connect(mapStateToProps, undefined)(TeirsPayment3));

//export default TeirsPayment3;
//props.plan.replace(/"/g, "") !== "premium" ?
