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
              href="https://youtu.be/mKnzx7b1gJk"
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
              Watch my one-minute video tutorial.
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
// import firebase from "firebase/app";
// import "firebase/auth";
// import "firebase/database";
// import "firebase/storage";
// import setSignup from "../actions/signup";
// import { connect } from "react-redux";
// import { startLogin } from "../actions/auth";

// const LoginPage = (props) => {
//   const [innerWidth, setInnerWidth] = useState(window.innerWidth);

//   const startTheLogin = (event) => {
//     event.stopPropagation();
//     props.startLogin();
//   };

//   useEffect(() => {
//     props.setSignup({ signup: false });
//   }, []);

//   useEffect(() => {
//     const handleResize = () => setInnerWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);

//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   return (
//     <div className="welcome-page uri-login">
//       <div className="uri-login-card">
//         <div className="">
//           <img
//             className="uri-login-logo"
//             src="/images/logo-orange-u.png"
//             alt="urilinks logo"
//           />

//           <h3>urilinks.com</h3>

//           <p>Welcome. Organize your links and connect with others.</p>

//           <button
//             className="button-2"
//             onClick={(event) => startTheLogin(event)}
//           >
//             Enter
//           </button>

//           {/* YouTube video tutorial */}
//           <div
//             style={{
//               marginTop: "1.5rem",
//               textAlign: "center",
//             }}
//           >
//             <a
//               href="YOUR_YOUTUBE_VIDEO_URL"
//               target="_blank"
//               rel="noopener noreferrer"
//               style={{
//                 color: "#C75B00",
//                 fontWeight: "bold",
//                 fontSize: "1rem",
//                 textDecoration: "underline",
//                 lineHeight: "1.5",
//               }}
//             >
//               ▶ How to import your browser bookmarks
//             </a>

//             <p
//               style={{
//                 fontSize: "0.85rem",
//                 marginTop: "0.5rem",
//                 marginBottom: "0",
//               }}
//             >
//               Watch our one-minute video tutorial.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const mapDispatchToProps = (dispatch) => ({
//   startLogin: () => dispatch(startLogin()),
//   setSignup: (v) => dispatch(setSignup(v)),
// });

// export default connect(undefined, mapDispatchToProps)(LoginPage);

