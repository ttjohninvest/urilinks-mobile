import React, { useState } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import Header2 from "./Header2";
//import './HamburgerMenu.css'; // Make sure to create this CSS file

const HamburgerMenu = (props) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const scrolldown = () => {
    //this scrolls the results into view, the first and subsequent result is shown
    (document.querySelector("#before-before-link-summary-id") || document.createElement("div")).scrollIntoView({
      behavior: "smooth",
    });
  };

  const logoutit = () => {
    //sessionStorage.setItem('hasRefreshed', 'false');
    //const hasRefreshed = sessionStorage.getItem('hasRefreshed');
    props.setHasrefreshed({ hasrefreshed: false });
    //props.setTheplan({subscriptionId:"",plan:"free",customerId:""})
    props.startLogout();
  };

  const cancelsubscription = () => {
    //alert("cancelSubscription, plan:"+props.theplan.plan.replace(/"/g, ""))
    try {
      if (
        confirm("Press Cancel to cancel the deletion of your account.") == true
      ) {
        //console.log("plan="+props.theplan.plan.replace(/"/g, ""))
        //if(true) {
        if (!!props.theplan.plan && props.theplan.plan.replace(/"/g, "") === "free") {
          props.startDeleteAccount();
          logoutit();
        } else {
          //alert(props.theplan.customerId+", "+props.theplan.subscriptionId)
          const theemail = {
            email: props.email,
            customerId: props.theplan.customerId,
            subscriptionId: props.theplan.subscriptionId,
          };

          fetch("https://urilinks-project-vercel-stripe-canc.vercel.app", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(theemail),
          })
            .then((response) => response.json())
            .then((data) => {
              console.log("Success:");

              props.startDeleteAccount();
              logoutit();
            })
            .catch((error) => {
              console.log("cancel subscription error=" + error);
            });
        }
      } else {
        alert("Canceled the deletion of the account");
        console.log("Canceled the Deletion of the Account");
      }
    } catch (error) {
      alert("an error occurred: 10002222");
      console.log("an error occurred: 10002222, error=" + error);
    }
    //
  };

  return (
    <div className="">
      <div className="hamburger-menu">
        <button
          className="tw-cursor-pointer tw-flex tw-flex-col tw-justify-around tw-h-[24px] tw-w-[30px]"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <div className={isOpen ? "line line1 open" : "line line1"}></div>
          <div className={isOpen ? "line line2 open" : "line line2"}></div>
          <div className={isOpen ? "line line3 open" : "line line3"}></div>
        </button>

        <nav className={isOpen ? "menu-links open" : "menu-links"}>
          <ul>
            <li>
              {props.signup.signup === false && (
                <Link
                  className="tw-no-underline tw-text-[white] cursor-pointer"
                  to="/signup"
                  title=""
                >
                  login (for free page)
                </Link>
              )}
            </li>

            {/* <li>
              <Link
                className="tw-no-underline color-white-1- cursor-pointer"
                to="/dashboard"
                title="refresh"
              >
                urilinks (link to links tool)
              </Link>
            </li> */}

            <li>
              <Link className="header__title- tw-no-underline" to="/use">
                <span
                  className="margin-right-1-ib- color-white-1- cursor-pointer"
                  title="How to use this website"
                >
                  usage
                </span>
              </Link>
            </li>
            <li>
              <Link
                className="header__title- tw-no-underline"
                to="/termsandprivacy"
              >
                <span
                  className="ib- color-white-1- cursor-pointer"
                  title="terms, conditions and privacy policy"
                >
                  legal
                </span>
              </Link>
            </li>
            <li>
              {props.theplan.plan.replace(/"/g, "") !== "premium" &&
                props.signup.signup === true && (
                  <Link className="header__title" to="/teirspayment3">
                    <span
                      className="ib- tw-text-[1rem]"
                      title="please select a plan, basic ($4.99/year), standard ($9.99/year) or premium ($14.99/year)"
                    >
                      plans
                    </span>
                  </Link>
                )}
            </li>
            {/* <li>
              {" "}
              {true && (
                <span
                  id="scrolldownid"
                  className="header__title- padding-top-11- cursor-pointer color-white-1- cursor-pointer tw-no-underline"
                  onClick={scrolldown}
                  title="scroll to search section"
                >
                  search
                </span>
              )}
            </li> */}

            <li></li>
            <li>
              <Link className="header__title- tw-no-underline" to="/ideas">
                <span
                  className="ib- color-white-1- cursor-pointer"
                  title="some ideas for hash tags"
                >
                  ideas
                </span>
              </Link>
            </li>

            {/* <li>
              {props.signup.signup === true ? (
                <span className="hide-">
                  <a
                    className="header__title- tw-no-underline tw-pointer-events-auto"
                    href="https://urilinks-project-urls-to-tabs-html.vercel.app"
                    target="_blank"
                  >
                    <span
                      className="ib- color-white-1- cursor-pointer"
                      title="Retrieves a list of of urls from any given url. This list of urls may be converted into a bookmarks.html that gets written to the Downloads folder in this application for uploading into this application as bookmarks through the link bookmarks uploader."
                    >
                      (get page urls for bookmarks file)
                    </span>
                  </a>
                </span>
              ) : (
                <span className="hide-">
                  <a
                    className="header__title- tw-no-underline tw-pointer-events-none"
                    href="https://urilinks-project-urls-to-tabs-html.vercel.app"
                    target="_blank"
                  >
                    <span
                      className="ib- color-white-1- cursor-pointer"
                      title="Retrieves a list of of urls from any given url. This list of urls may be converted into a bookmarks.html that gets written to the Downloads folder in this application for uploading into this application as bookmarks through the link bookmarks uploader."
                    >
                      (get page urls for bookmarks file)
                    </span>
                  </a>
                </span>
              )}
            </li>
            <li>
              {" "}
              {props.signup.signup === true ? (
                <span className="tw-pointer-events-auto hide-">
                  <Link
                    className="header__title- tw-no-underline tw-pointer-events-auto"
                    to="/bookmarksmanager"
                  >
                    <span
                      className="ib- color-white-1- cursor-pointer tw-pointer-events-auto"
                      title="bookmarks get renamed to links"
                    >
                      (Bookmarks File Uploader)
                    </span>
                  </Link>
                </span>
              ) : (
                <span className="tw-pointer-events-none margin-right-1 hide-">
                  <Link
                    className="header__title- tw-no-underline tw-pointer-events-none"
                    to="/bookmarksmanager"
                  >
                    <span
                      className="ib- color-white-1- cursor-pointer tw-pointer-events-none"
                      title="tool to upload bookmarks.html from chrome, opera, firefox, or brave browser or the boomarks.html file generated through the use of the link get page urls for bookmarks file."
                    >
                      (Bookmarks File Uploader)
                    </span>
                  </Link>
                </span>
              )}
            </li> */}

            <li>
              {props.signup.signup === true ? (
                <button
                  className="button-3 button--link tw-inline-block cursor-pointer"
                  onClick={logoutit}
                >
                  exit
                </button>
              ) : (
                ""
              )}
            </li>
            <li>
              {props.signup.signup === true ? (
                <div className="margin-top-1111a-">
                  <button
                    title = "delete account"
                    className="button-3 button--link tw-inline-block text-size-3- color-white-1- cursor-pointer"
                    onClick={cancelsubscription}
                  >
                    delete
                  </button>
                </div>
              ) : (
                ""
              )}
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

//export default HamburgerMenu;

const mapStateToProps = (state) => ({
  settings: state.settings,
  signup: state.signup,
  email: state.email,
  theplan: state.theplan,
  subscriptionId: state.subscriptionId,
  customerId: state.customerId,
});

const mapDispatchToProps = (dispatch) => ({
  startLogout: () => {
    dispatch(startLogout())
      .then(() => console.log("SSSSSSSSSSSSSSSSSSSSSSSSSSSdispatch then"))
      .catch((error) =>
        console.log("SSSSSSSSSSSSSSSSSSSSSSSSS dispatch, error" + error)
      );
  },
  setLinks: (links) => dispatch(setLinks(links)),
  setHasrefreshed: (hasrefreshed) => dispatch(setHasrefreshed(hasrefreshed)),
  startAddPhotourl: (photourl) => dispatch(startAddPhotourl(photourl)),
  startAddEmail: (email) => dispatch(startAddEmail(email)),
  startDeleteAccount: (email) => dispatch(startDeleteAccount(email)),
  setTheplan: (theplan) => dispatch(setTheplan(theplan)),
});

export default connect(mapStateToProps, mapDispatchToProps)(HamburgerMenu);
