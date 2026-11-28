import React, { useEffect, useState, useRef } from "react";
import { v4 } from "uuid";
import { connect } from "react-redux";
//import LinkList from "./LinkList";
//import LinkListFilters from "./LinkListFilters";
import DisplayHashtags from "./DisplayHashtags";
import Simple3 from "./Simple3";
import Testit from "./Testit";
import setHasrefreshed from "../actions/hasrefreshed";
import { startLogout } from "../actions/auth";
import cathedral from "../assets/images/cathedral-mehmet-turgut-kirkgoz-1.png";

import LinkListFileDate from "./LinkListFileDate";
import LinkListFiltersFileDate from "./LinkListFiltersFileDate";
import { useSelector } from "react-redux";

//  const logoutit = () => {
//       //sessionStorage.setItem('hasRefreshed', 'false');
//       //const hasRefreshed = sessionStorage.getItem('hasRefreshed');
//       //props.setHasrefreshed({ hasrefreshed: false });
//       //props.setTheplan({subscriptionId:"",plan:"free",customerId:""})
//       props.startLogout();
//     };

const LinkHashtagsPage = (props) => {
  //const elementRef = useRef()
  const scrollableDiv = React.useRef();
  const [heightofdiv, setHeightOfDiv] = useState(0);
  const [scrollPos, setScrollPos] = useState(0);
  const [first, setFirst] = useState(true);
  const [theValue, setTheValue] = useState(false);
  const [avalue, setAvalue] = useState(0);
  const [bvalue, setBvalue] = useState(0);
  const [b, bf] = useState(1);
  const [v1, setV1] = useState(false);

  const isMobile = () => {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    return regex.test(navigator.userAgent);
  };

  useEffect(() => {
    // const handleTabClose = (event) => {
    //   //event.preventDefault();
    //   // Optional: Set a custom message (though modern browsers may ignore it)
    //   //logoutit()
    //   //props.startLogout();
    //   //return (event.returnValue = 'Are you sure you want to leave?');
    // };

    // window.addEventListener('beforeunload', handleTabClose);

    // return () => {
    //   window.removeEventListener('beforeunload', handleTabClose);
    // };

    const handleScroll = () => {
      window.localStorage.setItem("scrollPosition", window.scrollY);
      //window.localStorage.setItem("scrollY",window.scrollY)
      console.log(window.scrollY);
    };

    // Adding scroll event listener
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // useEffect(()=>{
  //   window.onbeforeunload = null;
  // },[])

  const setTheHashTagDivHeight = (h) => {
    setHeightOfDiv(h);
  };

  useEffect(() => {
    const sp = parseInt(window.localStorage.getItem("scrollPosition"));
    console.log("LinkDashboardPage.js, sp=" + sp);
    //window.scrollTo(0, sp);

    console.log(
      "LinkDashboardPage, props.settings.photoURL=" + props.settings.photoURL,
    );
    // Save scroll position before leaving
    window.addEventListener(
      "beforeunload",
      () => {
        window.localStorage.setItem("sortBy", "description");
        sessionStorage.setItem("scrollPosition", window.scrollY);
        console.log("TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT");
        console.log("TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT");
        console.log(
          "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT window.scrollY=" + window.scrollY,
        );
        setTheValue(props.theValue);
        setBvalue(!bvalue);
      },
      [],
    );

    //useEffect(()=>{

    // Restore scroll position on page load
    const savedScrollPosition = parseInt(
      sessionStorage.getItem("scrollPosition"),
    );
    setScrollPos(savedScrollPosition);
    console.log("TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT");
    console.log("TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT");
    console.log(
      "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT savedScrollPosition=" +
        savedScrollPosition,
    );
    if (savedScrollPosition) {
      //window.scrollTo(0, parseInt(savedScrollPosition));
      //sessionStorage.removeItem('scrollPosition');
    }

    return () => {
      window.removeEventListener("beforeunload", () => {
        sessionStorage.setItem("scrollPosition", window.scrollY);
      });
    };
  }, [scrollPos]);

  useEffect(() => {
    bf(b);
  }, [b]);

  const av = (c) => {
    console.log("a=(c)=>, LinkDashboardPage.js, c=" + c);
    bf(c);
  };

  const useUnload = (fn) => {
    useEffect(() => {
      const callback = fn;
      window.addEventListener("beforeunload", callback);
      window.addEventListener("unload", callback);
      return () => {
        window.removeEventListener("beforeunload", callback);
        window.removeEventListener("unload", callback);
      };
    }, [fn]);
  };

  useUnload((e) => {
    // Perform cleanup or send data before the page unloads
    console.log("Page is unloading");
    //window.localStorage.setItem("sortBy", "description");
    window.localStorage.setItem("whichOption", "option1"); //option1 (your links button), option3 (all public links button), option4 (people)
    window.localStorage.setItem("searchLinks1", "");
    window.localStorage.setItem("searchLinks2", "");
    window.localStorage.setItem("searchLinks3", "");
    window.localStorage.setItem("searchLinks4", "");
    // Example: Use navigator.sendBeacon to send data asynchronously
    //navigator.sendBeacon('/api/log', JSON.stringify({ action: 'page-unload' }));
  });

  const rerenderit = () => {
    setV1(!v1);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    if (isMobile() === true)
      window.scrollTo({
        top: 0,
        left: 100,
        behavior: "smooth",
      });
  };

  //this.setit = this.setit.bind(this);
  // const setit = (value, event) => {
  //   event.preventDefault();
  //   value="Animals"
  //   console.log("setIt, 3333333333333333333333333 value=" + value);

  //   this.props.sortByHashTag();
  //   this.props.setTextFilter(value);

  //   window.localStorage.setItem("sortBy", "hashtag");
  //   window.localStorage.setItem("searchLinks3", value);

  //   //this scrolls the results into view, the first and subsequent result is shown
  //   !!document.querySelector("#before-before-link-summary-id") &&
  //     document.querySelector("#before-before-link-summary-id").scrollIntoView({
  //       behavior: "smooth",
  //     });
  // };

  useEffect(() => {
    //window.scrollTo(0,0)
  }, []);

  return (
    <div>
      <div id="very-top-id" className="tw-bg-[#D3D3D3]">
        {/* <div className="tw-border-solid tw-border-[1px] tw-border-[black] tw-h-auto">
left column
        </div> */}
        <div className="tw-pb-[1rem]">
          {/* <Simple2 /> */}

            
            <DisplayHashtags
              setTheHashTagDivHeight={setTheHashTagDivHeight}
              b={b}
              av={av}
              rerenderit={rerenderit}
            />

          {/* {props.links.length > 0 ? (
            <LinkListFilters
              setTheHashTagDivHeight={setTheHashTagDivHeight}
              b={b}
              av={av}
              rerenderit={rerenderit}
            />
          ) :  <Simple3 />
          
          } */}
        </div>

        {/* <div className="tw-border-solid tw-border-[1px] tw-border-[black] tw-h-auto">
right column
        </div> */}
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  settings: state.settings,
  hasrefreshed: state.hasrefreshed,
  links: state.links,
  signup: state.signup
});

const mapDispatchToProps = (dispatch) => ({
  startLogout: () => {
    dispatch(startLogout())
      .then(() => console.log("startLogout"))
      .catch((error) => console.log("startLogout, error" + error));
  },
  setHasrefreshed: (hasrefreshed) => dispatch(setHasrefreshed(hasrefreshed)),
});

export default connect(mapStateToProps, mapDispatchToProps)(LinkHashtagsPage);
