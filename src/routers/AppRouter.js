import React, { useRef } from "react";

import {
  Router,
  Route,
  Switch,
  Link,
  NavLink,
  Redirect,
} from "react-router-dom";
import Header from "../components/Header";
import createHistory from "history/createBrowserHistory";
import Manual from "./../components/Manual";
import CatFetcher from "./../components/CatFetcher";
import DogFetcher from "./../components/DogFetcher";
import ChatComponent from "./../components/ChatComponent";
import SendEmailPage2 from "../components/SendEmailPage2";
import LinkDashboardPage from "../components/LinkDashboardPage";
import LinkSettingsPage from "../components/LinkSettingsPage";
import LinkHashtagsPage from "../components/LinkHashtagsPage";
import AddSettingsPage from "../components/AddSettingsPage";
//import AddLinkPage from "../components/AddLinkPage";
import AddLinkPage from "../components/AddlinkPage";
import ShortCuts from "../components/ShortCuts";
import EditLinkPage from "../components/EditLinkPage";
import Signup from "../components/Signup";
//import TermsAndPrivacy from "../components/TermsAndPrivacy";
import TermsAndPrivacyPolicy from "../components/TermsAndPrivacyPolicy";
import UriLinksLegal from "../components/UriLinksLegal";

import { demoUid } from "../firebase/demoUid";

//
import Benefits from "../components/Benefits";
//import LinkSettingsPage from "../components/LinkSettingsPage";
import NotFoundPage from "../components/NotFoundPage";
import LoginPage from "../components/LoginPage";
import IdeasPage from "../components/IdeasPage";
//import TeirsPayment3 from "../components/TeirsPayment3";
import Simple from "../components/Simple";

import { firebase } from "../firebase/firebase";

//import SimpleTest from "../components/SimpleTest";
//import SimpleTest2 from "../components/SimpleTest2";

// import BasicPlan from "../components/BasicPlan";
// import StandardPlan from "../components/StandardPlan";
// import PremiumPlan from "../components/PremiumPlan";

import BookmarksManager from "../components/BookmarksManager";
import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";
import FetchBookmarks from "../components/FetchBookmarks";
import AddLinkPageFileDate from "../components/AddLinkPageFileDate";

export const history = createHistory();

//const AppRouter = (props) => (
const AppRouter = (props) => {

  console.log("LoginPage =", typeof LoginPage);
console.log("NotFoundPage =", typeof NotFoundPage);
console.log("LinkDashboardPage =", typeof LinkDashboardPage);

console.log("LoginPage details =", JSON.stringify(LoginPage));



  console.log("APP ROUTER RENDER");
  const scrollInterval2 = useRef(null);

  const stopScrolling2 = () => {
    console.log("STOPPING AUTO-SCROLL, interval =", scrollInterval2.current);

    clearInterval(scrollInterval2.current);
    scrollInterval2.current = null;
  };

  return (
    <Router history={history}>
      <div>
        <div style={{ position: "sticky", top: 0, zIndex: 9999 }}>
          <Header
            stopScrolling2={stopScrolling2}
            scrollInterval2={scrollInterval2}
          />
        </div>
        <Switch>
          {/* <PublicRoute
          path="/"
          signup={props.signup}
          component={LoginPage}
          exact={true}
        /> */}

          <Route
            exact
            path="/"
            render={() => (
              <Redirect to={`/dashboard?x=readonly&id=${demoUid}`} />
            )}
          />

          {/* <Route exact path="/login" component={LoginPage} /> */}

          <Route
            exact
            path="/login"
            render={(routeProps) =>  <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        width: "100%",
      }}
    ><LoginPage {...routeProps} /></div>}
          />

          {console.log("ABOUT TO RENDER PRIVATE ROUTE")}
          {/* <Redirect
            to={`/dashboard?x=readonly&id=${demoUid}`}
          /> */}
          <PrivateRoute
            path="/dashboard"
            signup={props.signup}
            component={LinkDashboardPage}
            componentProps={{ theValue: true }}
            stopScrolling2={stopScrolling2}
            scrollInterval2={scrollInterval2}
          />

          <PrivateRoute
            path="/displayhashtags"
            signup={props.signup}
            component={LinkHashtagsPage}
            //componentProps={{ theValue: true }}
          />

          <PrivateRoute
            path="/signup"
            signup={props.signup}
            component={Signup}
            componentProps={{ theValue2: true }}
          />
          <PrivateRoute
            path="/teirspayment3"
            //path="/simple"
            signup={props.signup}
            //component={TeirsPayment3}
            component={Simple}
          />

          {/* <PrivateRoute
          path="/basicplan"
          //path="/simple"
          signup={props.signup}
          //component={TeirsPayment3}
          component={BasicPlan}
        />

          <PrivateRoute
          path="/standardplan"
          //path="/simple"
          signup={props.signup}
          //component={TeirsPayment3}
          component={StandardPlan}
        />

          <PrivateRoute
          path="/premiumplan"
          //path="/simple"
          signup={props.signup}
          //component={TeirsPayment3}
          component={PremiumPlan}
        /> */}

          <PrivateRoute
            path="/settings"
            signup={props.signup}
            component={AddSettingsPage}
          />
          <PrivateRoute
            path="/termsandprivacy"
            signup={props.signup}
            //component={TermsAndPrivacy}
            //component={TermsAndPrivacyPolicy}
            component={UriLinksLegal}
          />
{/* 
          <PrivateRoute
            path="/manual"
            signup={props.signup}
            x1="usage"
            component={Manual}
          /> */}

          <Route
  exact
  path="/manual"
  component={Manual}
/>

          <PrivateRoute
            path="/use"
            signup={props.signup}
            x1="usage"
            component={Benefits}
          />

          <PrivateRoute
            path="/cats/:a"
            signup={props.signup}
            x1="usage"
            component={CatFetcher}
          />

          <PrivateRoute
            path="/dogs"
            signup={props.signup}
            x1="usage"
            component={DogFetcher}
          />

          <PrivateRoute
            //path="/chat/:id2/:name2/:id/:name1/:ni"
            path="/chat/:id2/:name2/:id/:name1"
            //path="/chat/:id2/:id"
            signup={props.signup}
            x1="usage"
            component={ChatComponent}
          />

          <PrivateRoute
            path="/openemailform"
            signup={props.signup}
            x1="usage"
            component={SendEmailPage2}
          />

          <PrivateRoute
            path="/shortcuts"
            signup={props.signup}
            x1="usage"
            component={ShortCuts}
          />

          {/* <PrivateRoute path="/settings" component={LinkSettingsPage} /> */}
          <PrivateRoute
            path="/create"
            signup={props.signup}
            x="1"
            component={AddLinkPage}
          />
          <PrivateRoute
            path="/createfiledate"
            signup={props.signup}
            component={AddLinkPageFileDate}
          />
          <PrivateRoute
            path="/edit/:id"
            signup={props.signup}
            component={EditLinkPage}
          />

          {/* <PrivateRoute
          path="/other2/:id"
          signup={props.signup}
          component={LinkDashboardPage}
          componentProps={{ theValue: true }}
        /> */}
          <PrivateRoute
            path="/ideas"
            signup={props.signup}
            component={IdeasPage}
          />

          <PrivateRoute
            path="/fetchbookmarks/:option"
            signup={props.signup}
            component={FetchBookmarks}
          />
          <PrivateRoute
            path="/bookmarksmanager"
            signup={props.signup}
            component={BookmarksManager}
          />
          <Route signup={props.signup} component={NotFoundPage} />
        </Switch>
      </div>
    </Router>
  );
};

export default AppRouter;
