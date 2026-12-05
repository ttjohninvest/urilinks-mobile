import React, { useEffect, useState } from "react";
import firebase from "firebase/app";
import "firebase/auth";
import "firebase/database";
import "firebase/storage";
import setSignup from "../actions/signup";
import { connect } from "react-redux";
import { startLogin } from "../actions/auth";

const LoginPage = (props) => {
  const [innerWidth, setInnerWidth] = useState(window.innerWidth);

  const startTheLogin = (event) => {
    event.stopPropagation();
    props.startLogin();
  };

  useEffect(() => {
    props.setSignup({ signup: false });
  }, []);

  useEffect(() => {
    const handleResize = () => setInnerWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="welcome-page uri-login">
      <div className="uri-login-card">
        <div className="">
          <img
            className="uri-login-logo"
            src="/images/logo-orange-u.png"
            alt="urilinks logo"
          />

          <h3>urilinks.com</h3>

          <p>Welcome. Organize your links and connect with others.</p>

          <button
            className="button-2"
            onClick={(event) => startTheLogin(event)}
          >
            Enter
          </button>

          {/* YouTube video tutorial */}
          <div
            style={{
              marginTop: "1.5rem",
              textAlign: "center",
            }}
          >
            <a
              href="YOUR_YOUTUBE_VIDEO_URL"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#C75B00",
                fontWeight: "bold",
                fontSize: "1rem",
                textDecoration: "underline",
                lineHeight: "1.5",
              }}
            >
              ▶ How to import your browser bookmarks
            </a>

            <p
              style={{
                fontSize: "0.85rem",
                marginTop: "0.5rem",
                marginBottom: "0",
              }}
            >
              Watch our one-minute video tutorial.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapDispatchToProps = (dispatch) => ({
  startLogin: () => dispatch(startLogin()),
  setSignup: (v) => dispatch(setSignup(v)),
});

export default connect(undefined, mapDispatchToProps)(LoginPage);

// import React, { useEffect, useState } from "react";
// //import firebase from "firebase";
// import firebase from "firebase/app";
// import "firebase/auth"; // If using authentication
// //import 'firebase/firestore';   // If using Firestore
// import "firebase/database"; // If using Realtime Database
// import "firebase/storage"; // If using Storage
// import setSignup from "../actions/signup";
// import { connect } from "react-redux";
// import { startLogin } from "../actions/auth";
// //import penguinSayingHello from "../assets/gifs/penguin-saying-hello.gif";

// const LoginPage = (props) => {
//   const [innerWidth, setInnerWidth] = useState(window.innerWidth);

//   const startTheLogin=(event) => {
//     event.stopPropagation()
//     props.startLogin()
//   }


//   useEffect(() => {
//   props.setSignup({ signup: false });
// }, []);

//   useEffect(() => {
//     //setInnerWidth(window.innerWidth);
//     const handleResize = () => setInnerWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   return (
//     <div className="welcome-page uri-login">
//       <div className="uri-login-card">
//         <div className="">
//           <img className="uri-login-logo" src="/images/logo-orange-u.png" alt="urilinks logo" />
//           <h3>urilinks.com</h3>
//           <p>Welcome. Organize your links and connect with others.</p>
//           <button className="button-2" onClick={(event)=>startTheLogin(event)}>
//             Enter
//           </button>
//         </div>
//       </div>
//     </div>
//     // <div className="box-layout">
//     //   <div className="tw-flex tw-flex-row tw-justify-center tw-items-center tw-flex-wrap borderRadius5 tw-opacity-[0.5]">
//     //     <div
//     //       title="Thank you. Welcome. This internet tool helps to organize bookmarks in a friendly user interface."
//     //       className="box-layout__box"
//     //     >
//     //       <h3 className="margin-left-11- tw-mt-0 tw-mr-0 tw-mb-[1rem] tw-ml-0 tw-leading-[1]">urilinks.com</h3>

//     //       <p className="tw-ml-[1rem]">Welcome, click the Enter button</p>

//     //       <button className="tw-inline-block button margin-left-11-" onClick={startLogin}>
//     //         enter button
//     //       </button>
//     //     </div>
//     //   </div>
//     // </div>
//   );
// };

// const mapDispatchToProps = (dispatch) => ({
//   startLogin: () => dispatch(startLogin()),
//   setSignup: (v) => dispatch(setSignup(v)),
// });

// //export default connect(mapStateToProps)(Signup);

// export default connect(undefined, mapDispatchToProps)(LoginPage);




















// // import React, { useEffect, useState } from "react";
// // //import firebase from "firebase";
// // import firebase from "firebase/app";
// // import "firebase/auth"; // If using authentication
// // //import 'firebase/firestore';   // If using Firestore
// // import "firebase/database"; // If using Realtime Database
// // import "firebase/storage"; // If using Storage
// // import setSignup from "../actions/signup";
// // import { connect } from "react-redux";
// // import { startLogin } from "../actions/auth";
// // //import penguinSayingHello from "../assets/gifs/penguin-saying-hello.gif";

// // const LoginPage = (props) => {
// //   const [innerWidth, setInnerWidth] = useState(window.innerWidth);

// //   const startTheLogin=(event) => {
// //     event.stopPropagation()
// //     props.startLogin()
// //   }
 

// //   useEffect(() => {
// //   props.setSignup({ signup: false });
// // }, []);

// //   useEffect(() => {
// //     //setInnerWidth(window.innerWidth);
// //     const handleResize = () => setInnerWidth(window.innerWidth);
// //     window.addEventListener("resize", handleResize);
// //     return () => window.removeEventListener("resize", handleResize);
// //   }, []);

// //   return (
// //     <div className="welcome-page tw-bg-[#FFD58080]">
// //       <div className="tw-mt-[-50px] tw-relative tw-z-[2] tw-text-center tw-top-[200px]">
// //         <div className="">
// //           <h3>urilinks.com</h3>
// //           <p title="You are welcome. Click the enter button.">Welcome</p>
// //           <button className="button-2" onClick={(event)=>startTheLogin(event)}>
// //             enter
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //     // <div className="box-layout">
// //     //   <div className="tw-flex tw-flex-row tw-justify-center tw-items-center tw-flex-wrap borderRadius5 tw-opacity-[0.5]">
// //     //     <div
// //     //       title="Thank you. Welcome. This internet tool helps to organize your bookmarks in a friendly user interface."
// //     //       className="box-layout__box"
// //     //     >
// //     //       <h3 className="margin-left-11- tw-mt-0 tw-mr-0 tw-mb-[1rem] tw-ml-0 tw-leading-[1]">urilinks.com</h3>

// //     //       <p className="tw-ml-[1rem]">Welcome, click the Enter button</p>

// //     //       <button className="tw-inline-block button margin-left-11-" onClick={startLogin}>
// //     //         enter button
// //     //       </button>
// //     //     </div>
// //     //   </div>
// //     // </div>
// //   );
// // };

// // const mapDispatchToProps = (dispatch) => ({
// //   startLogin: () => dispatch(startLogin()),
// //   setSignup: (v) => dispatch(setSignup(v)),
// // });



// // //export default connect(mapStateToProps)(Signup);

// // export default connect(undefined, mapDispatchToProps)(LoginPage);
