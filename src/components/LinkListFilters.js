const DISPLAY_THIS_MANY_LINKS = 100;
import Constants from "./Constants";
import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import "../styles/components/_mobile-columns.scss";
import OnlineStatus from "./OnlineStatus";
import { startSetHashtagsOnly } from "../actions/links";

import InfiniteScrollNewLinksShowPublicOrPrivate from "./InfiniteScrollNewLinksShowPublicOrPrivate";
import ErrorBoundry from "./ErrorBoundry";
import { useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import GmailContacts from "./GmailContacts";
import AiChat from "./AiChat";

import { demoUid } from "../firebase/demoUid";

import "react-toastify/dist/ReactToastify.css";

const getSearchTerm = require("./getSearchTerm");
import StickyFixed from "./StickyFixed";
import ReadMore from "./ReadMore";
import LinkList from "./LinkList";
import { LinkList3 } from "./LinkList3.js";
//import honoring from "../assets/honoring/christmas-tree.png";
//import honoring from "../assets/honoring/CurtisStone.png";
//import setFrommenu from "../actions/frommenu";
import { startSetFollowing, startSetFollower } from "../actions/following";
//import KittiesButton from "./KittiesButton.js";

import CopyButton2 from "./CopyButton2";
import CopyButton3 from "./CopyButton3";
import HashTagsButton from "./HashTagsButton";
import OthersButton from "./OthersButton";
import FollowerButton from "./FollowerButton";
import FollowButton from "./FollowButton";
import ChatButton from "./ChatButton";
//import ChatComponent from "./ChatComponent"
import UnFollowButton from "./UnFollowButton";
import EmailButton from "./EmailButton";
//import AddLinkPage from "./AddlinkPage";
import AddALinkButton from "./AddALinkButton";
import SeeHashTagsPage from "./SeeHashTagsPage.js";
import SendEmailPage from "./SendEmailPage";
import ReadMoreSpan from "./ReadMoreSpan";
import { Link } from "react-router-dom";
import { connect } from "react-redux";

import cathedral from "../assets/images/cathedral-mehmet-turgut-kirkgoz-1.png";

import { DateRangePicker } from "react-dates";
import EmailForm from "./EmailForm";

import database from "../firebase/firebase";
import redarrow from "../assets/images/red-arrow.jpg";
//import firebase from "firebase";
//import firebase from "firebase/app";
import firebase from "firebase/app";

import "firebase/auth"; // If using authentication
//import 'firebase/firestore';   // If using Firestore
import "firebase/database"; // If using Realtime Database
import "firebase/storage"; // If using Storage
import StorageSizes from "./StorageSizes";
import myprofile from "../assets/images/myprofile.png";

import UsersAndFollowersContainer from "./UsersAndFollowersContainer";
import UsersAndFollowingContainer from "./UsersAndFollowingContainer";

import FollowersContainer from "./FollowersContainer";
import FollowingContainer from "./FollowingContainer";

import {
  setTextFilter,
  sortByDate,
  sortByDescription,
  sortByHashTag,
  setStartDate,
  setEndDate,
  sortByNoteText,
  sortByDateText,
  sortByViews,
  sortByLikes,
  sortByStar,
  sortByFolder,
  sortByAds,
  sortByAdsAlpha,
  sortByProductsAlpha,
  sortByPublicLinks,
  sortByPrivateLinks,
} from "../actions/filters";

import { incrementUsersClickCount } from "../actions/theuserscount";
import FollowingOnlineToasts from "./FollowingOnlineToasts";

// import {
// import ChatComponent from './ChatComponent';
// import UsersAndFollowersContainer from './UsersAndFollowersContainer';
//   decrementHandleToggle3,
// } from "../actions/links";

function ExpandableArray(props) {
  const mobileColumnsRef = useRef(null);
  const mobileMiddleRef = useRef(null);

  useLayoutEffect(() => {
    const row = mobileColumnsRef.current;
    const middle = mobileMiddleRef.current;
    if (row && middle) {
      row.scrollLeft = middle.offsetLeft;
    }
  }, []);
  const [expanded, setExpanded] = useState(props.morehashtags);
  const [uid, setUid] = useState("");
  const [email, setEmail] = useState("");
  const [emailForm, showEmailForm] = useState(false);
  const [theuser, setTheuser] = useState(firebase.auth().currentUser);
  //const [theuser, setTheuser] = useState(null);
  const [copySuccess, setCopySuccess] = useState("");
  //const [max, setMax] = useState(250);
  const [newspaper, setNewspaper] = useState(props.newspaper);
  const textAreaRef = useRef(null);
  const [photoURL, setPhotoURL] = useState("");
  const [maximum, setMaximum] = useState(0);
  const [gmail, setGmail] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  //const [sortBy, setSortBy] = useState("description");
  // const [sortBy, setSortBy] = useState("alllinks");
  const [sortBy, setSortBy] = useState("description");
  const [isForm2Open, setIsForm2Open] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [ready, setReady] = useState(false)

useEffect(() => {
  setReady(!!(props.auth && props.auth.uid));
}, [props.auth && props.auth.uid])

  // The Email button in Header.js opens the existing form in column 2.
  useEffect(() => {
    const openEmailFromHeader = () => {
      const urlParams = new URLSearchParams(window.location.search);
      if (
        props.auth.uid &&
        urlParams.get("id") === null &&
        urlParams.get("x") !== "readonly"
      ) {
        setIsFormOpen(true);
      }
    };

    window.addEventListener("urilinks-open-share-email", openEmailFromHeader);
    return () => {
      window.removeEventListener(
        "urilinks-open-share-email",
        openEmailFromHeader,
      );
    };
  }, [props.auth.uid]);
  const [openHt, setOpenHt] = useState(false);
useEffect(() => {
  if (openHt === true && mobileColumnsRef.current) {
    mobileColumnsRef.current.scrollTo({
      left: 0,
      behavior: "smooth"
    });
  }
}, [openHt]);
  const [isForm3Open, setIsForm3Open] = useState(false);
  const [activeItem, setActiveItem] = useState(0);
  const [aValue, setAValue] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [idexists, setIdexists] = useState(0);
  const [url2, setUrl2] = useState("");
  const [videoId, setVideoId] = useState("");
  const [dosearch, setDosearch] = useState(0);
  const [searchText, setSearchText] = useState("");
  //const [mode, setMode] = useState("description");
  const [mode, setMode] = useState("alllinks");
  const [uniqueData, setUniqueData] = useState([]);
  const [uniqueData3, setUniqueData3] = useState([]);
  const [lengthOf, setLengthOf] = useState(0);
  const [resultArray, setResultArray] = useState([]);
  //const [lengthOf2, setLengthOf2] = useState(0);
  //const [resultArray2, setResultArray2] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const [lengthOf3, setLengthOf3] = useState(0);
  const [resultArray3, setResultArray3] = useState([]);
  const [usersandfollowing, setUsersandfollowing] = useState(true);
  const [usersandfollowers, setUsersandfollowers] = useState(true);
  const [allLinksVisibility, setAllLinksVisibility] = useState("");
  //const [linkTextRefresh, setLinkTextRefresh] = useState(0);
  const [descriptionRefresh, setDescriptionRefresh] = useState(0);
  const [linksCount, setLinksCount] = useState(0);
  const [followingLoaded, setFollowingLoaded] = useState(false);
  const [followerLoaded, setFollowerLoaded] = useState(false);
  const [selectedLinkIds, setSelectedLinkIds] = useState([]);
  const [links, setLinks] = useState([]);
  const [linksRefresh, setLinksRefresh] = useState(0);
  const [showAIChat, setShowAIChat] = useState(false);
  const [selectedSearchMode, setSelectedSearchMode] = useState(sortBy);

  const [searchRefresh, setSearchRefresh] = useState(0);

  console.log("HOME RENDER", new Date().toLocaleTimeString());

  //const isinfinitescroll = useSelector(state => state.isinfinitescroll);

  //const [linkStatuses, setLinkStatuses] = useState({});
  //const [linkStatusesReady,setLinkStatusesReady] = useState(false)

  const fullText =
    "❤️ Benefits: (urilinks comes with a make money oportunity too) urilinks is a platform for orgainizing links to internet websites and sharing your links to internet users of your choice and providing user advertising space for you to make money by entering an optional text ad with each link. It is made with love and care. It works. It has search and sort. It is user friendy. You can share your links with one url. You can see end points of links that you have saved. If you want help, please contact tech support at 775 559 5740. Please try a user account today through friendly login. Thank you so much.";
  const charLimit = 225;
  const displayText = isExpanded ? fullText : fullText.slice(0, charLimit);

  const firstSortRender = useRef(true);
  const myRef = useRef(null);
  const elementRef2 = useRef(null);
  const elementRef20 = useRef(null);
  const scrollInterval = useRef(null);

  const scrollupref = useRef();
  const scrolldownref = useRef();
  const scrolltotopref = useRef();
  const scrolltobottomref = useRef();
  // const scrollInterval2 = useRef(null);
  const buttonRef2 = useRef(null);

  const useButtons = false; //use buttons in display of categories

  const buttonRef = useRef(null);
  const scrolldownref7 = useRef(null);

  let x = false;
  if (window.localStorage.getItem("hideinformation") === null) {
    window.localStorage.setItem("hideinformation", false);
  } else {
    window.localStorage.setItem("hideinformation", true);
    x = window.localStorage.getItem("hideinformation");
  }
  //
  const [isToggled, setIsToggled] = useState(x);

  const params = new URLSearchParams(window.location.search);

  const signup = params.get("signup");
  const rt = params.get("x");
  const readonly = rt === "readonly" ? true : false;
  const id2 = params.get("id2");
  const id = params.get("id");
  const demonstration = params.get("demonstration");
  const dn2 = params.get("dn2");
  const dn = params.get("dn"); //this value is sometimes John
  //const bookmarks = params.get("bookmarks");

  console.log("props.bookmarks=" + props.bookmarks);

  console.log("LinkListFilters.js, dn2=" + dn2);
  console.log("LinkListFilters.js, dn=" + dn);

  const z = params.get("z");
  const z2 = params.get("z2");
  const thelink = params.get("link");
  const product = params.get("product");
  console.log("LinkListFilters.js, product=" + product);
  const theSortBy2 = params.get("theSortBy");
  const linkid = params.get("p");
  //console.log("linkid="+linkid)
  const childRef = useRef(null);
  const z10 = params.get("z10");
  const z12 = params.get("z12");
  
  const isFollower = decodeURIComponent(params.get("isFollower"));
  console.log("ExpanableArray, isFollower = " + isFollower);
  const isFollowing = decodeURIComponent(params.get("isFollowing"));
  console.log("ExpanableArray, isFollowing = '" + isFollowing + "'");

  const baseUrl = window.location.origin;

  //   const isMountedRef = useRef(true);

  ///////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////

  const handleSelectLink = (id, checked) => {
    //alert("handleSelectedLink, id="+id)
    //alert("handleSelectedLink, checked="+checked)
    if (checked) {
      setSelectedLinkIds((oldIds) => [...oldIds, id]);
    } else {
      setSelectedLinkIds((oldIds) => oldIds.filter((linkId) => linkId !== id));
    }
  };

  const clearLinksCache = () => {
    Object.keys(sessionStorage).forEach((key) => {
      if (key.startsWith("urilinks|")) {
        sessionStorage.removeItem(key);
      }
    });
  };

  const deleteSelectedLinks = () => {
    console.log(
      "deleteSelectedLinks(), selectedLinkIds=",
      JSON.stringify(selectedLinkIds),
    );

    console.log("deleteSelectedLinks(), props.auth.uid=" + props.uid);

    if (selectedLinkIds.length > 0) {
      const v = confirm("Is it ok to delete the selected links?");

      if (v === true) {
        if (!props.uid) {
          return;
        }

        const updates = {};

        selectedLinkIds.forEach((id) => {
          updates[id] = null;
        });

        firebase
          .database()
          .ref("users/" + props.uid + "/links")
          .update(updates)
          .then(() => {
            console.log("deleted selected links from Firebase");

            //sessionStorage.clear();
            clearLinksCache();

            setSelectedLinkIds([]);

            setLinks((oldLinks) =>
              oldLinks.filter((item) => !selectedLinkIds.includes(item.id)),
            );

            setLinksRefresh((oldValue) => oldValue + 1);

            alert("deleted the selected links");
          })
          .catch((error) => {
            console.log("Error deleting selected links:", error);

            alert("did not delete the selected links");
          });
      }
    } else {
      alert("no links selected to delete");
    }
  };

  const deleteAllLinks = () => {
    //const user = firebase.auth().currentUser;

    if (!props.uid) {
      return;
    }

    const v = confirm("Is it ok to delete all links?");

    if (v === true) {
      firebase
        .database()
        .ref("users/" + props.uid + "/links")
        .remove()
        .then(() => {
          //sessionStorage.clear()
          clearLinksCache();
          setSelectedLinkIds([]);

          setLinksRefresh((oldValue) => oldValue + 1);

          alert("All links deleted.");
        })
        .catch((error) => {
          console.log("Error deleting links:", error);
        });
    }
  };

  // Header buttons call the existing deletion functions in this component.
  useEffect(() => {
    const isOwnDashboard = () => {
      const params2 = new URLSearchParams(window.location.search);
      return (
        !!props.auth.uid &&
        !!props.uid &&
        props.auth.uid === props.uid &&
        window.location.pathname === "/dashboard" &&
        params2.get("id") === null &&
        params2.get("x") !== "readonly" &&
        params2.get("hideColumn1") !== "1"
      );
    };

    const onBatchDeleteFromHeader = () => {
      if (isOwnDashboard()) deleteSelectedLinks();
    };
    const onDeleteAllFromHeader = () => {
      if (isOwnDashboard()) deleteAllLinks();
    };

    window.addEventListener(
      "urilinks-batch-delete-links",
      onBatchDeleteFromHeader,
    );
    window.addEventListener("urilinks-delete-all-links", onDeleteAllFromHeader);
    return () => {
      window.removeEventListener(
        "urilinks-batch-delete-links",
        onBatchDeleteFromHeader,
      );
      window.removeEventListener(
        "urilinks-delete-all-links",
        onDeleteAllFromHeader,
      );
    };
  }, [props.auth.uid, props.uid, selectedLinkIds]);

  ///////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////

  const filtersInstanceId = React.useRef(
    Math.random().toString(36).substring(2, 8),
  );

  console.log("LinkListFilters INSTANCE =", filtersInstanceId.current);

  React.useEffect(() => {
    console.log("MOUNT LinkListFilters INSTANCE =", filtersInstanceId.current);

    return () => {
      console.log(
        "UNMOUNT LinkListFilters INSTANCE =",
        filtersInstanceId.current,
      );
    };
  }, []);

  const decrypt = (text, key) => {
    if (text === null) return null;
    return String.fromCharCode(
      ...text
        .match(/.{1,2}/g)
        .map(
          (e, i) => parseInt(e, 16) ^ (key.charCodeAt(i % key.length) % 255),
        ),
    );
  };

  useEffect(() => {
    if (!props.uid) {
      setFollowingLoaded(false);
      return;
    }

    setFollowingLoaded(false);

    props.startSetFollowing(props.uid).then(() => {
      console.log("FOLLOWING IS COMPLETELY LOADED");
      setFollowingLoaded(true);
    });
  }, [props.uid]);

  useEffect(() => {
    if (!props.uid) {
      setFollowerLoaded(false);
      return;
    }

    setFollowerLoaded(false);

    props.startSetFollower(props.uid).then(() => {
      console.log("FOLLOWER IS COMPLETELY LOADED");
      setFollowerLoaded(true);
    });
  }, [props.uid]);

  useEffect(() => {
    if (props.bookmarks === "refreshed") {
      console.log("reload link text search");

      // call the function that reloads your link text search here
      //search()
      onSortChange({
        target: {
          value: "description",
        },
      });
    }
  }, [props.bookmarks]);

  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
      //setCurrentUser(user);
      setTheuser(user);
    });

    return () => unsubscribe();
  }, []);

  const getIsMatchNumber = (ra) => {
    let i = 0;
    ra.forEach((e) => {
      if (e.isMatch === "is following ") i++;
    });
    console.log("getIsMatchNumber, isMatch, i=" + i);
    return i;
  };

  const getNewLinksNumber = (ra) => {
    let i = 0;
    ra.forEach((e) => {
      if (e.isMatch === "is following " && e.newlinks === "yes") i++;
    });
    console.log("getNewLinksNumber, newLinks, i=" + i);
    return i;
  };

  const annotatearray = (array1, array2) => {
    console.log(
      "SeeFollowingPage.js, annotatearray(), array1=" + JSON.stringify(array1),
    ); //props.users [{gud:{}}]
    console.log(
      "SeeFollowingPage.js, annotatearray(), array2=" + JSON.stringify(array2),
    ); //props.following [{uid:}]
    const resultArray = array1.map((item) => ({
      ...item,
      isMatch:
        array2.some((item2) => item2.uid === item.gud.uid) === true
          ? "is following "
          : "is not following ",
      gotopageid:
        array2.some((item2) => item2.uid === item.gud.uid) === true
          ? item.gud.uid
          : "this should be the goto page user id",
    }));
    console.log(
      "SeeFollowingPage.js, annotatearray(), resultArray=" +
        JSON.stringify(resultArray),
    );
    return resultArray;
  };

  // const annotatearray3 = (array1, array2) => {
  //   console.log(
  //     "SeeFollowerPage.js, annotatearray3(), array1=" + JSON.stringify(array1),
  //   ); //props.users [{gud:{}}]
  //   console.log(
  //     "SeeFollowingPage.js, annotatearray3(), array2=" + JSON.stringify(array2),
  //   ); //props.following [{uid:}]
  //   const resultArray = array1.map((item) => ({
  //     ...item,
  //     isMatch:
  //       array2.some((item2) => item2.uid === item.gud.uid) === true
  //         ? "is following "
  //         : "is not following ",
  //     gotopageid:
  //       array2.some((item2) => item2.uid === item.gud.uid) === true
  //         ? item.gud.uid
  //         : "this should be the goto page user id",
  //   }));
  //   console.log(
  //     "SeeFollowingPage.js, annotatearray(), resultArray=" +
  //       JSON.stringify(resultArray),
  //   );
  //   return resultArray;
  // };

  //users, following, newfollowinglinks with newlinks:yes or newlinks:no
  // const annotatearray2 = (array1, array2, array3) => {
  //   console.log(
  //     "SeeFollowingPage.js, annotatearray2(), array1=" + JSON.stringify(array1),
  //   ); //props.users [{gud:{}}]
  //   console.log(
  //     "SeeFollowingPage.js, annotatearray2(), array2=" + JSON.stringify(array2),
  //   ); //props.following [{uid:}]
  //   console.log(
  //     "SeeFollowingPage.js, annotatearray2(), array3=" + JSON.stringify(array3),
  //   ); //props.newfollowingusers [{uid:, newlinks:"yes"}]
  //   const resultArray = array1.map((item) => ({
  //     ...item,
  //     isMatch:
  //       array2.some((item2) => item2.uid === item.gud.uid) === true
  //         ? "is following "
  //         : "is not following ",
  //     newlinks:
  //       array3.some(
  //         (item3) =>
  //           item3.uid === item.gud.uid &&
  //           !!item3.newlinks === true &&
  //           item3.newlinks === "yes",
  //       ) === true
  //         ? "yes"
  //         : "no",
  //   }));

  //   console.log(
  //     "SeeFollowingPage.js, annotatearray2(), resultArray=" +
  //       JSON.stringify(resultArray),
  //   );
  //   return resultArray;
  // };

  useEffect(() => {
    //whichone === 2
    const ra = annotatearray(props.users, props.following);

    setResultArray(ra);

    setLengthOf(getIsMatchNumber(ra));

    let array1 = ra; //annotatearray(props.users, props.following); //has is following information and newlinks:yes information

    let array3 = [];
    if (array1.length > 1) {
      array3 = array1.sort((a, b) => {
        const valA = a.gud.displayname.toLowerCase();
        const valB = b.gud.displayname.toLowerCase();
        if (valA < valB) return -1;
        if (valA > valB) return 1;
        return 0;
      });
    } else {
      array3 = array1;
    }

    setUniqueData(array3);

    //whichone === 2

    //whichone === 1
    // const ra2 = annotatearray2(
    //   props.users,
    //   props.following,
    //   props.newfollowinglinks,
    // );

    // setResultArray2(ra2);

    // setLengthOf2(getNewLinksNumber(ra2));
    //whichone === 1

    //whichone === 2 for follower array

    const ra3 = annotatearray(props.users, props.follower);

    // setResultArray3(ra3);

    setLengthOf3(getIsMatchNumber(ra3));

    array1 = ra3; //annotatearray(props.users, props.following); //has is following information and newlinks:yes information

    array3 = [];
    if (array1.length > 1) {
      array3 = array1.sort((a, b) => {
        const valA = a.gud.displayname.toLowerCase();
        const valB = b.gud.displayname.toLowerCase();
        if (valA < valB) return -1;
        if (valA > valB) return 1;
        return 0;
      });
    } else {
      array3 = array1;
    }

    setResultArray3(array3);
    setUniqueData3(array3);

    //whichone === 2 for follower array
  }, [props.following, props.users]);

  const handleStartScroll = (v) => {
    if (childRef.current) {
      childRef.current.startAutoScroll(v);
    }
  };

  // const handleCancelScroll = () => {
  //   if (childRef.current) {
  //     childRef.current.cancelScroll();
  //   }
  // };

  // const checkLink = async (url) => {
  //   try {
  //     const response = await fetch(
  //       "https://urilinks-project-vercel-api-5.vercel.app/check-link",
  //       {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({ url }),
  //       },
  //     );

  //     const data = await response.json();

  //     return data.message;
  //   } catch (error) {
  //     console.log("Error checking link:", error);
  //     return null;
  //   }
  // };

  // const linksKey = props.links
  //   .map((link) => link.id + ":" + link.Url)
  //   .join("|");

  // useEffect(() => {
  //   const checkDisplayedLinks = async () => {
  //     const newStatuses = {};

  //     for (const link of props.links || []) {
  //       const id = link.id;
  //       const Url = link.Url;

  //       newStatuses[id] = {
  //         status: null,
  //         result: "checking"
  //       };

  //       const status = await checkLink(Url);

  //       newStatuses[id] = status;
  //       console.log("newStatuses["+id+"].result="+newStatuses[id].result)
  //       console.log(
  //         "id=" + id,
  //         "Url=" + Url,
  //         "status=" + JSON.stringify(status)
  //       );
  //
  //     // Update React state only once
  //     setLinkStatuses(newStatuses);
  //      setLinkStatusesReady(true);
  //   };

  //   checkDisplayedLinks();

  // }, [linksKey]);

  const setit2 = (link, product) => {
    //if (!!event === true) event.preventDefault();
    console.log("setIt2, 3333333333333333333333333 link=" + link);
    console.log("setIt2, 3333333333333333333333333 product=" + product);

    (
      window.document.getElementById("termid") || document.createElement("div")
    ).value = product;
    console.log(
      "LinkListilters.js, in setit2(), setSearchText, product=" + product,
    );
    setSearchText(product);
    setMode("productsalpha");
    setDosearch(1);
    // this.props.sortByDescription();
    props.setTextFilter(product);
    //this.props.sortByDescription();
    props.sortByProductsAlpha();
    //setSortBy("productsalpha")
    //window.localStorage.setItem("sortBy", "hashtag");
    window.localStorage.setItem("sortBy", "productsalpha");
    window.localStorage.setItem("searchLinks3", product);

    //this.props.rerenderit();
  };

  useEffect(() => {
    console.log(
      "ExapandableArray, following=" + JSON.stringify(props.following),
    );
    console.log("ExapandableArray, follower=" + JSON.stringify(props.follower));
    console.log("ExpandableArray, user ids=" + JSON.stringify(props.users));
    console.log(
      "ZZZZZ, props.mappedDataShort[0]=" +
        JSON.stringify(props.mappedDataShort[0]),
    );
    console.log("ZZZZZ,z=" + z);
    console.log("ZZZZZ,z2=" + z2);
    console.log("ZZZZZ,linkid=" + linkid);
    //before-before-link-summary-id
    if (z === "1")
      if (!!document.querySelector("#before-before-link-summary-id")) {
        (
          document.querySelector("#before-before-link-summary-id") ||
          document.createElement("div")
        ).scrollIntoView({
          behavior: "smooth",
        });
      }

    // if (id !== null && id !== undefined) {
    //   if (thelink !== null && thelink !== undefined) setSearchText(product);
    //   console.log(
    //     "LinkListilters.js, useEffect call, setSearchText, product=" + product,
    //   );
    //   setit2(thelink, product);
    // }

    if (id !== null && id !== undefined) {
      if (product !== null && product !== undefined) {
        setSearchText(product);
        setit2(thelink, product);
      }
    }

    if (id !== null) setIdexists(1);
  }, []);

  // const startScrollingUp = () => {
  //   try {
  //     if (!!buttonRef === true) buttonRef.current.click();
  //   } catch (error) {
  //     console.log("error=" + error);
  //   }
  //   // Prevent multiple intervals
  //   if (scrollInterval.current) return;

  //   scrollInterval.current = setInterval(() => {
  //     try {
  //       if (!!document.getElementById("ls") === true)
  //         (document.getElementById("ls") || document.createElement("div")).scrollBy({
  //           top: 1, // Scroll 1 pixel each time
  //           left: 0,
  //           behavior: "auto",
  //         });
  //     } catch (error) {
  //       console.log("error=" + error);
  //     }

  //     //console.log((document.getElementById("ls2") || document.createElement("div")).scrollTop +
  //     //    (document.getElementById("ls2") || document.createElement("div")).clientHeight)
  //     //console.log((document.getElementById("ls2") || document.createElement("div")).scrollHeight)
  //     if (!!document.getElementById("ls") === true)
  //       if (
  //         (document.getElementById("ls") || document.createElement("div")).scrollTop +
  //           (document.getElementById("ls") || document.createElement("div")).clientHeight >=
  //         ((document.getElementById("ls") || document.createElement("div")).scrollHeight - 2 ||
  //           (document.getElementById("ls") || document.createElement("div")).scrollHeight + 2)
  //       ) {
  //         try {
  //           if (!!buttonRef === true) buttonRef.current.click();
  //         } catch (error) {
  //           console.log("error=" + error);
  //         }
  //         // try {
  //         //   if (!!scrolldownref === true)
  //         //     //auto scroll in the other direction
  //         //     scrolldownref.current.click();
  //         // } catch (error) {
  //         //   console.log("error=" + error);
  //         // }
  //       }
  //   }, 20); // Every 20 milliseconds
  // };

  const startScrollingUp = () => {
    if (!!buttonRef === true && !!buttonRef.current === true)
      buttonRef.current.click();
    // Prevent multiple intervals
    if (scrollInterval.current) return;

    scrollInterval.current = setInterval(() => {
      (document.getElementById("ls") || document.createElement("div")).scrollBy(
        {
          top: 1, // Scroll 1 pixel each time
          left: 0,
          behavior: "auto",
        },
      );

      if (!!document.getElementById("ls") === true)
        if (
          (document.getElementById("ls") || document.createElement("div"))
            .scrollTop +
            (document.getElementById("ls") || document.createElement("div"))
              .clientHeight >=
          ((document.getElementById("ls") || document.createElement("div"))
            .scrollHeight - 2 ||
            (document.getElementById("ls") || document.createElement("div"))
              .scrollHeight + 2)
        ) {
          buttonRef.current.click();
          if (!!scrolldownref7 === true && !!scrolldownref7.current === true)
            scrolldownref7.current.click();
        }
    }, 20); // Every 20 milliseconds
  };

  const stopScrolling = () => {
    clearInterval(scrollInterval.current);
    scrollInterval.current = null;
  };

  const startScrollingDown = () => {
    if (!!buttonRef === true && !!buttonRef.current === true)
      buttonRef.current.click();
    // Prevent multiple intervals
    if (scrollInterval.current) return;

    scrollInterval.current = setInterval(() => {
      (document.getElementById("ls") || document.createElement("div")).scrollBy(
        {
          top: -1, // Scroll 1 pixel each time
          left: 0,
          behavior: "auto",
        },
      );

      // Stop automatically when reaching the top
      if (!!document.getElementById("ls") === true)
        if (
          (document.getElementById("ls") || document.createElement("div"))
            .scrollTop === 0 ||
          (document.getElementById("ls") || document.createElement("div"))
            .scrollTop <= 2
        ) {
          if (!!buttonRef === true && !!buttonRef.current === true)
            buttonRef.current.click();

          //stopScrolling();
        }
    }, 20); // Every 20 milliseconds
  };

  const startWrite = () => {
    let content = "";
    for (let link of props.links) {
      content +=
        link.foldername + ", " + link.description + ", " + link.Url + "\n";
    }

    //write to express server that writes the text file
    fetch("https://urilinks-writefile-2.vercel.app", {
      method: "POST",
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
      body: content,
    })
      .then((res) => {
        //alert("returned from writing the file")
        return res.json();
        // //console.log("data.clientSecret="+JSON.stringify(data)) //.clientSecret)
      })
      .then((data) => {
        console.log(
          "returned from writing the file with writeFile, https://urilinks-project-writefile.vercel",
        );
        //setClientSecret(data.clientSecret);
      })
      .catch((error) =>
        console.error("There was a problem with the fetch operation:", error),
      );
  };

  const isMobile = () => {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    return regex.test(navigator.userAgent);
  };

  const handleChange = () => {
    //let isT = !isToggled
    setIsToggled(!isToggled);

    window.localStorage.setItem("hideinformation", isToggled);
  };

  useEffect(() => {
    console.log("AB props.links.length=" + props.links.length);
    if (
      !!props.theplan.plan &&
      props.theplan.plan.replace(/"/g, "") === "free"
    ) {
      setMaximum(StorageSizes.free);
    } else if (
      !!props.theplan.plan &&
      props.theplan.plan.replace(/"/g, "") === "basic"
    ) {
      setMaximum(StorageSizes.basic);
    } else if (
      !!props.theplan.plan &&
      props.theplan.plan.replace(/"/g, "") === "standard"
    ) {
      setMaximum(StorageSizes.standard);
    } else if (
      !!props.theplan.plan &&
      props.theplan.plan.replace(/"/g, "") === "premium"
    ) {
      setMaximum(StorageSizes.premium);
    } else if (!!props.theplan.plan === false) {
      setMaximum(StorageSizes.free);
    }

    const user = firebase.auth().currentUser;
    if (user !== null && user !== undefined) {
      setPhotoURL(user.photoURL);
    }
    if (!!props.auth.uid === true && user) {
      setUid(user.uid);
      setEmail(user.email);
      setTheuser(user);
    } else {
      setUid(demoUid);
      setEmail("");
      setTheuser(null);
    }

    const x = window.localStorage.getItem("hideinformation");
    if (x === true) {
      setIsToggled(true);
    } else {
      setIsToggled(false);
    }

    // const hasRefreshed = sessionStorage.getItem("hasRefreshed");
    // console.log(
    //   "LinkListFilters.js, should be false, hasRefreshed=" + hasRefreshed
    // );
    // if (!hasRefreshed) {
    //   //sessionStorage.setItem('hasRefreshed', 'true');
    //   console.log("LinkListFilters.js, window.location.reload()");
    //   window.location.reload();
    // }

    //if(props.signup.signup===true) setShowComponent(true)
  }, []);

  const moveIt = () => {
    //window.scrollTo(0, props.elementRef.current.offsetHeight);
  };
  //jkjsakldfja;lkfj;aslkdfj;jslkjfkdf;ja
  const toggleExpanded = () => {
    setExpanded(!expanded);
    console.log("morehashtags");
    window.localStorage.setItem("morehashtags", !expanded);
  };

  const toggleNewspaper = () => {
    setNewspaper(!newspaper);
    console.log("newspaper");
    window.localStorage.setItem("newspaper", !newspaper);
  };

  const copyToClipboard = (e) => {
    //alert(1)
    //this.textArea.select();
    const text = textAreaRef.current.innerText;
    console.log("Anchor text:", text);
    navigator.clipboard.writeText(text);
    //document.execCommand('copy');
    // This is just personal preference.
    // I prefer to not show the whole text area selected.
    //e.target.focus();
    setCopySuccess("Copied "); // + text);
    //alert(6)
    setAValue(1);
  };

  useEffect(() => {
    if (gmail !== "")
      (
        window.document.getElementById("sendgmailid") ||
        document.createElement("div")
      ).click();
  }, [gmail]);

  const getGmail = () => {
    //console.log("getGmail")
    //const ugmail = (window.document.getElementById('gmailid') || document.createElement("div")).value
    //console.log("ugmail="+ugmail)
    //setGmail(ugmail)
    setGmail("jmjohnmcgovern707@gmail.com");
  };

  const rz = (s) => {
    s = s.replace(/0/g, "");
    return s;
  };

  const sep = (hashtag) => {
    //const hashtag = "#john";

    let words;
    if (!!hashtag === true) {
      words = hashtag
        .replace(/#/, "") // Remove the leading '#'
        .replace(/([a-z])([A-Z])/g, "$1 $2") // Insert space before uppercase letters following lowercase
        .split(" "); // Split into an array of words

      console.log(words); // Output: ['I', 'Really', 'Love', 'GSAP']

      const sentence = words.join(" ");
      console.log(sentence);
      return sentence;
    }
    return "";
  };

  const isCorrectAccount = () => {
    if (uid === demoUid) return true;
    return false;
  };

  //fggdd
  const vsep = (hashtag) => {
    //const hashtag = "#IReallyLoveGSAP";
    //const hashtag = "#IReallyLoveGsap";

    let words;
    if (!!hashtag === true) {
      words = hashtag
        .replace(/#/, "") // Remove the leading '#'
        .replace(/([a-z])([A-Z])/g, "$1 $2") // Insert space before uppercase letters following lowercase
        .split(" "); // Split into an array of words

      console.log(words); // Output: ['I', 'Really', 'Love', 'GSAP']

      const sentence = words.join(" ");
      const sentence2 = sentence.substring(14);
      console.log(sentence2);
      return sentence2;
    }
    return "";
  };

  const handleSearch = () => {
    // Perform the search action here
    //console.log('Searching for:', this.state.searchTerm);
    // Example: this.props.onSearch(this.state.searchTerm);

    console.log("3search, handleSearch");
    var select = document.getElementById("mode");
    var selectedValue =
      select &&
      select.selectedIndex >= 0 &&
      select.options[select.selectedIndex]
        ? select.options[select.selectedIndex].value
        : "";
    console.log("handleSearch search, selectedValue=" + selectedValue);
    let term = (
      window.document.getElementById("termid") || document.createElement("div")
    ).value;
    let str = term.trim();
    term = str;
    //alert("selectedValue=" + selectedValue);
    if (selectedValue === "hashtag") {
      const words = term.split(/\s+/); // Split by one or more whitespace characters

      // if (term.charAt(0) !== "#") {
      //   alert("The search term needs to be a hashtag.");
      //   return;
      // }
      // if (words.length !== 1) {
      //   alert("The search term needs to be one word.");
      //   return;
      // }
    }
    //alert (term)
    props.setTextFilter(term);
  };

  const handleKeyPress = (event) => {
    //alert("handleSearch1")
    if (event.key === "Enter") {
      //alert("handleSearch2")
      handleSearch();
    }
  };

  const search2 = (z) => {
    //alert("search2")
    console.log("4search");
    props.stopScrolling2();
    //handleCancelScroll()

    //const sortBy = window.localStorage.getItem("sortBy");
    var select = document.getElementById("mode");

    //var selectedValue = (select && select.selectedIndex >= 0 && select.options[select.selectedIndex] ? select.options[select.selectedIndex].value : "");
    var selectedValue;
    if (window.localStorage.getItem("sortBy") !== "")
      selectedValue = window.localStorage.getItem("sortBy");
    else
      selectedValue =
        select &&
        select.selectedIndex >= 0 &&
        select.options[select.selectedIndex]
          ? select.options[select.selectedIndex].value
          : "";
    //console.log("search = () => {, selectedValue=" + selectedValue)
    
    let term = (
      window.document.getElementById("termid") || document.createElement("div")
    ).value.trim();
    console.log("1 selectedValue=" + selectedValue + ", term=" + term);
    //alert("1 selectedValue="+selectedValue+", term="+term)
    window.localStorage.setItem("termid", term);
    props.setTextFilter(term);

    if (
      selectedValue === "hashtag" &&
      // && sortBy === "hashtag"
      props.filters.sortBy === "hashtag"
    ) {
      // if (term !== "" && term.charAt(0) !== "#") {
      //   alert("The search term needs to be a hashtag.");
      //   return;
      // }

      if (term === "") {
        (
          window.document.getElementById("termid") ||
          document.createElement("div")
        ).value = "#";
        window.localStorage.setItem("termid", "#");
        props.setTextFilter("#");
      } else {
        window.localStorage.setItem("termid", term);
        props.setTextFilter(term);
      }
    }
  };

  //   const search = (z) => {
  //     //handleCancelScroll();
  //     console.log("1search");

  //     props.stopScrolling2();

  //     //const selectElement = document.getElementById("mode");

  // // const selectElement =
  // //   document.getElementById("mode");

  // let term

  // console.log("SEARCH STARTED");

  // const selectElement =
  //   document.getElementById("mode");

  // console.log(
  //   "mode before search =",
  //   selectElement
  //     ? selectElement.value
  //     : "missing"
  // );

  // term =
  //   window.document
  //     .getElementById("termid")
  //     .value
  //     .trim();

  // console.log("search term =", term);
  // console.log(
  //   "Redux sortBy =",
  //   props.filters.sortBy
  // );

  //     const selectedValue = selectElement.value;
  //     console.log("selectElement.value=" + selectElement.value);
  //     selectElement.value = "hashtag";
  //     selectElement.dispatchEvent(new Event("change", { bubbles: true }));
  //     selectElement.value = selectedValue;
  //     selectElement.dispatchEvent(new Event("change", { bubbles: true }));
  //     window.localStorage.setItem("sortBy", selectedValue);

  //     term = (window.document.getElementById("termid") || document.createElement("div")).value.trim();

  //     window.localStorage.setItem("termid", term);

  //     //alert(isinfinitescroll.isinfinitescroll)
  //     if (props.isinfinitescroll.isinfinitescroll === true) {
  //       // window.localStorage.setItem("sortBy", "description")

  //       //alert(term)
  //       setSearchText(term);
  //       setMode(selectedValue);
  //       setDosearch(1);
  //     } else {
  //       props.setTextFilter(term);

  //       if (
  //         selectedValue === "hashtag" &&
  //         // && sortBy === "hashtag"
  //         props.filters.sortBy === "hashtag"
  //       ) {
  //         if (term === "") {
  //           (window.document.getElementById("termid") || document.createElement("div")).value = "#";
  //           window.localStorage.setItem("termid", "#");
  //           props.setTextFilter("#");
  //         } else {
  //           window.localStorage.setItem("termid", term);
  //           props.setTextFilter(term);
  //         }

  //         //buttonRef.current.click();
  //         handleClose3();
  //         !!document.querySelector("#before-before-link-summary-id") &&
  //           document
  //             .querySelector("#before-before-link-summary-id")
  //             .scrollIntoView({
  //               behavior: "smooth",
  //             });
  //       }
  //     }
  //   };

  const search = (z) => {
    console.log("1search");
    console.log("HASHTAG SEARCH CALLED", z);
    console.log("SELECTED HASHTAG =", z);
    if (z && mobileColumnsRef.current && mobileMiddleRef.current) {
       console.log("SCROLLING TO COLUMN 2");
  mobileColumnsRef.current.scrollTo({
    left: mobileMiddleRef.current.offsetLeft,
    behavior: "smooth"
  });
}
    setSearchRefresh((previous) => previous + 1);
    props.stopScrolling2();

    const selectElement = document.getElementById("mode");
    const searchElement = document.getElementById("termid");

    if (!selectElement || !searchElement) {
      console.log("SEARCH ERROR: Missing search element");
      return;
    }

    const selectedValue = selectElement.value;
    const term = searchElement.value.trim();

    if (term === "") {
      console.log("EMPTY SEARCH - RESETTING LINKS COUNT");

      setLinksCount(0);

      console.log("CALLED setLinksCount(0)");
    }

    console.log("SEARCH BUTTON term =", term);
    console.log("SEARCH BUTTON selectedValue =", selectedValue);
    console.log("SEARCH BUTTON dosearch before =", dosearch);

    const searchModes = ["description", "notetext", "hashtag", "productsalpha"];

    const requiresSearchText = searchModes.includes(selectedValue);

    if (selectedValue === "alllinks") {
      console.log("ALL LINKS: Displaying complete list");

      setSearchText("");
      props.setTextFilter("");

      setMode("alllinks");
      setSortBy("alllinks");
      setDosearch(0);

      window.localStorage.setItem("sortBy", "alllinks");
      window.localStorage.setItem("termid", "");

      (
        document.getElementById("termid") || document.createElement("div")
      ).value = "";

      return;
    }

    window.localStorage.setItem("sortBy", selectedValue);
    window.localStorage.setItem("termid", term);

    console.log(
      "SEARCH VALUES =",
      JSON.stringify({
        clickedHashtag: z,
        searchTerm: term,
        selectedValue: selectedValue,
      }),
    );

    // Update the selected search mode.
    setSelectedSearchMode(selectedValue);

    // An empty search clears the results
    // for these four search types.
    if (requiresSearchText && term === "") {
      console.log("SEARCH EMPTY: Clearing results");

      setSearchText("");
      props.setTextFilter("");
      setMode(selectedValue);
      setSortBy(selectedValue);
      setDosearch(1);

      return;
    }

    // Start the requested search.
    console.log("STARTING SEARCH =", term);

    setSearchText(term);
    setMode(selectedValue);
    setSortBy(selectedValue);
    setDosearch(1);

    props.setTextFilter(term);

    // Update Redux sort mode when needed.
    if (selectedValue === "description") {
      props.sortByDescription();
    } else if (selectedValue === "notetext") {
      props.sortByNoteText();
    } else if (selectedValue === "hashtag") {
      props.sortByHashTag();
    } else if (selectedValue === "productsalpha") {
      props.sortByProductsAlpha();
    }

    console.log(
      "SEARCH REQUEST =",
      JSON.stringify({
        term: term,
        mode: selectedValue,
        dosearch: 1,
        uid: props.uid,
      }),
    );

    if (
      props.isinfinitescroll.isinfinitescroll !== true &&
      selectedValue === "hashtag"
    ) {
      handleClose3();

      const summary = document.querySelector("#before-before-link-summary-id");

      if (summary) {
        summary.scrollIntoView({
          behavior: "smooth",
        });
      }
    }
  };

  // useEffect(() => {

  //   search();
  // }, [sortBy]);

  useEffect(() => {
    if (firstSortRender.current) {
      firstSortRender.current = false;
      return;
    }

    search();
  }, [sortBy]);

  const changeSortBy = (sv, x) => {
    //alert("sv="+"hashtag")
    //alert("sv="+sv)
    setSortBy(sv);
    //setSortBy("hashtag")
    //handleClose3();
    if (!!x === false)
      !!document.querySelector("#before-before-link-summary-id") &&
        (
          document.querySelector("#before-before-link-summary-id") ||
          document.createElement("div")
        ).scrollIntoView({
          behavior: "smooth",
        });
  };

  const onSortChange2 = (searchTerm) => {
    props.stopScrolling2();

    window.localStorage.setItem("sortBy", "hashtag");
    props.setTextFilter(searchTerm);
    if (myRef.current) myRef.current.focus();
    // setSortBy("hashtag");
    props.sortByHashTag();
    setSortBy("hashtag");

    handleClose3();
    !!document.querySelector("#before-before-link-summary-id") &&
      (
        document.querySelector("#before-before-link-summary-id") ||
        document.createElement("div")
      ).scrollIntoView({
        behavior: "smooth",
      });
  };

  const onSortChange = (e) => {
    props.stopScrolling2();
    console.log("onSortChange called");
    console.log("event =", e);
    console.log("event target value =", e && e.target && e.target.value);
    //handleCancelScroll();
    if (
      e.target.value === "none" ||
      e.target.value === undefined ||
      e.target.value === null
    )
      return;

    console.log("onSortChange, e.target.value=" + e.target.value);

    setSelectedSearchMode(e.target.value);

    //const val = (window.document.getElementById("termid") || document.createElement("div")).value.trim();
    let val = getSearchTerm();

    if (e.target.value === "alllinks") {
      setSelectedSearchMode("alllinks");

      setSearchText("");
      props.setTextFilter("");

      setDosearch(0);
      setSortBy("alllinks");
      setMode("alllinks");

      window.localStorage.setItem("sortBy", "alllinks");
      window.localStorage.setItem("termid", "");

      (
        document.getElementById("termid") || document.createElement("div")
      ).value = "";

      return;
    }

    const searchModes = ["hashtag", "description", "productsalpha", "notetext"];

    if (searchModes.includes(e.target.value)) {
      if (val.trim() === "") {
        //setMode(e.target.value);
        //setSortBy(e.target.value);

        return;
      }

      setSearchText(val);
      setMode(e.target.value);
      setDosearch(1);
    }
    console.log("onSortChange, term=" + val);

    if (e.target.value === "showpublic") {
      console.log("1 onSortChange, e.target.value=" + e.target.value);
      setAllLinksVisibility("showpublic");
    } else if (e.target.value === "showprivate") {
      console.log("1 onSortChange, e.target.value=" + e.target.value);
      setAllLinksVisibility("showprivate");
    } else {
      setAllLinksVisibility("");
    }

    if (e.target.value === "alllinks") {
      setSelectedSearchMode("alllinks");

      setSearchText("");
      props.setTextFilter("");

      setDosearch(0);
      setSortBy("alllinks");
      setMode("alllinks");

      window.localStorage.setItem("sortBy", "alllinks");
      window.localStorage.setItem("termid", "");

      (
        document.getElementById("termid") || document.createElement("div")
      ).value = "";

      return;
    } else if (e.target.value === "description") {
      console.log("doing description code");
      window.localStorage.setItem("sortBy", "description");
      props.setTextFilter(val);
      if (myRef.current) myRef.current.focus();
      // setSortBy("description");
      props.sortByDescription();
      setSortBy("description"); //this line causes a rerender so LinkList.js run again producing the filtered links for display using selector(...)
      setDescriptionRefresh((x) => x + 1);
    } else if (e.target.value === "notetext") {
      window.localStorage.setItem("sortBy", "notetext");
      props.setTextFilter(val);
      if (myRef.current) myRef.current.focus();
      // setSortBy("notetext");
      props.sortByNoteText();
      setSortBy("notetext");
    } else if (e.target.value === "date") {
      window.localStorage.setItem("sortBy", "date");
      props.setTextFilter(val);
      if (myRef.current) myRef.current.focus();
      // setSortBy("date");
      props.sortByDateText();
      setSortBy("date");
    } else if (e.target.value === "hashtag") {
      window.localStorage.setItem("sortBy", "hashtag");
      props.setTextFilter(val);
      if (myRef.current) myRef.current.focus();
      // setSortBy("hashtag");
      props.sortByHashTag();
      setSortBy("hashtag");
    }

    // else if (e.target.value === "hashtag") {
    //   window.localStorage.setItem("sortBy", "star");
    //   props.setTextFilter(val);
    //   if (myRef.current) myRef.current.focus();
    //   // setSortBy("star");
    //   props.setTextFilter("");
    //   props.sortByStar();
    //   setSortBy("star");
    // }
    else if (e.target.value === "views") {
      //alert("views")
      window.localStorage.setItem("sortBy", "views");
      if (myRef.current) myRef.current.focus();
      (
        document.querySelector("#termid") || document.createElement("div")
      ).value = "";
      //this.props.setTextFilter("");
      props.setTextFilter("");
      //window.localStorage.setItem("sortBy", "notetext");
      //this.setState({ sortBy: "notetext" });
      // setSortBy("views");
      props.sortByViews();
      setSortBy("views");
      //alert("after call to props.sortByViews()")
      //this.setState({ sortBy: "notetext" });
    } else if (e.target.value === "likes") {
      window.localStorage.setItem("sortBy", "likes");
      if (myRef.current) myRef.current.focus();
      props.setTextFilter("");
      //props.setTextFilter("");
      (
        document.querySelector("#termid") || document.createElement("div")
      ).value = "";
      //window.localStorage.setItem("sortBy", "notetext");
      //this.setState({ sortBy: "notetext" });
      // setSortBy("likes");
      props.sortByLikes();
      setSortBy("likes");
      //alert("after call to props.sortByViews()")
      //this.setState({ sortBy: "notetext" });
    } else if (e.target.value === "star") {
      window.localStorage.setItem("sortBy", "star");
      if (myRef.current) myRef.current.focus();
      //this.props.setTextFilter("");
      props.setTextFilter("");
      (
        document.querySelector("#termid") || document.createElement("div")
      ).value = "";
      //window.localStorage.setItem("sortBy", "notetext");
      //this.setState({ sortBy: "notetext" });
      // setSortBy("star");
      props.sortByStar();
      setSortBy("star");
      //alert("after call to props.sortByViews()")
      //this.setState({ sortBy: "notetext" });
    } else if (e.target.value === "ads") {
      window.localStorage.setItem("sortBy", "ads");
      if (myRef.current) myRef.current.focus();
      //this.props.setTextFilter("");
      props.setTextFilter("");
      (
        document.querySelector("#termid") || document.createElement("div")
      ).value = "";
      //window.localStorage.setItem("sortBy", "notetext");
      //this.setState({ sortBy: "notetext" });
      // setSortBy("ads");
      props.sortByAds();
      setSortBy("ads");
      //alert("after call to props.sortByViews()")
      //this.setState({ sortBy: "notetext" });
    } else if (e.target.value === "adsalpha") {
      window.localStorage.setItem("sortBy", "adsalpha");
      if (myRef.current) myRef.current.focus();
      //this.props.setTextFilter("");
      props.setTextFilter("");
      (
        document.querySelector("#termid") || document.createElement("div")
      ).value = "";
      //window.localStorage.setItem("sortBy", "notetext");
      //this.setState({ sortBy: "notetext" });
      // setSortBy("adsalpha");
      props.sortByAdsAlpha();
      setSortBy("adsalpha");
      //alert("after call to props.sortByViews()")
      //this.setState({ sortBy: "notetext" });
    } else if (e.target.value === "productsalpha") {
      window.localStorage.setItem("sortBy", "productsalpha");
      if (myRef.current) myRef.current.focus();

      //props.setTextFilter("");
      props.setTextFilter(val);
      props.sortByProductsAlpha();
      setSortBy("productsalpha");
    } else if (e.target.value === "showpublic") {
      window.localStorage.setItem("sortBy", "showpublic");
      props.setTextFilter(val);
      if (myRef.current) myRef.current.focus();

      props.sortByPublicLinks();
      setSortBy("showpublic");
    } else if (e.target.value === "showprivate") {
      window.localStorage.setItem("sortBy", "showprivate");
      props.setTextFilter(val);
      if (myRef.current) myRef.current.focus();

      props.sortByPrivateLinks();
      setSortBy("showprivate");
    }

    //buttonRef.current.click();
    handleClose3();
    !!document.querySelector("#before-before-link-summary-id") &&
      (
        document.querySelector("#before-before-link-summary-id") ||
        document.createElement("div")
      ).scrollIntoView({
        behavior: "smooth",
      });
  };

  //  const isMobile=()=>{
  //   const regex =
  //     /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
  //   return regex.test(navigator.userAgent);
  // }

  const genVacation = (place) => {
    //const vacationdays = (window.document.getElementById("vacationdays") || document.createElement("div")).value
    //alert("genVacation,vacationdays="+vacationdays+", place="+place)
    //window.open('https://www.rutugo.com/', '_blank');
    // https://travel-planner-main-2-481e769d0baf.herokuapp.com/
    window.open(
      "https://travel-planner-main-2-481e769d0baf.herokuapp.com",
      "_blank",
    );
  };

  const handleClose = (x) => {
    setIsFormOpen(false);
    setOpenHt(false);
  };

  const setItNow = (index, ht, e) => {
    props.stopScrolling2();
    setActiveItem(index);
    props.setit(ht, e);
    // alert("about to call setFrommenu")
    // props.setFrommenu({frommenu:true})
    // //props.setFrommenu(true)
    //  alert("called setFrommenu")
    handleClose3();

    // !!document.querySelector("#before-before-link-summary-id") &&
    //   (document.querySelector("#before-before-link-summary-id") || document.createElement("div")).scrollIntoView({
    //     behavior: "smooth",
    //   });
  };

  const seeHashTags = () => {
    setIsForm3Open(true);
  };

  const addALink = () => {
    setIsForm2Open(true);
  };

  const handleClose2 = () => {
    //alert("closeLink")
    setIsForm2Open(false);
  };

  const handleClose3 = () => {
    //alert("closeLink")
    setIsForm3Open(false);
  };

  // const startScrollingUp2 = () => {
  //    console.log("STARTING startScrollingUp2");
  // console.trace();
  //   try {
  //     if (!!buttonRef2 === true && !!buttonRef2.current === true)
  //       buttonRef2.current.click();
  //   } catch (error) {
  //     console.log("error=" + error);
  //   }
  //   // Prevent multiple intervals
  //   if (props.scrollInterval2.current) return;

  //   props.scrollInterval2.current = setInterval(() => {
  //     try {
  //       if (!!document.getElementById("ls2") === true)
  //         (document.getElementById("ls2") || document.createElement("div")).scrollBy({
  //           top: 1, // Scroll 1 pixel each time
  //           left: 0,
  //           behavior: "auto",
  //         });
  //     } catch (error) {
  //       console.log("error=" + error);
  //     }

  //     //console.log((document.getElementById("ls2") || document.createElement("div")).scrollTop +
  //     //    (document.getElementById("ls2") || document.createElement("div")).clientHeight)
  //     //console.log((document.getElementById("ls2") || document.createElement("div")).scrollHeight)
  //     if (!!document.getElementById("ls2") === true)
  //       if (
  //         (document.getElementById("ls2") || document.createElement("div")).scrollTop +
  //           (document.getElementById("ls2") || document.createElement("div")).clientHeight >=
  //         ((document.getElementById("ls2") || document.createElement("div")).scrollHeight - 2 ||
  //           (document.getElementById("ls2") || document.createElement("div")).scrollHeight + 2)
  //       ) {
  //         try {
  //           if (!!buttonRef2 === true && !!buttonRef2.current === true)
  //             buttonRef2.current.click();
  //         } catch (error) {
  //           console.log("error=" + error);
  //         }
  //         try {
  //           if (!!scrolldownref === true && !!scrolldownref.current === true)
  //             //auto scroll in the other direction
  //             scrolldownref.current.click();
  //         } catch (error) {
  //           console.log("error=" + error);
  //         }
  //       }
  //   }, 20); // Every 20 milliseconds
  // };

  const startScrollingUp2 = () => {
    console.log("STARTING startScrollingUp2");

    try {
      if (buttonRef2 && buttonRef2.current) {
        buttonRef2.current.click();
      }
    } catch (error) {
      console.log("error=" + error);
    }

    // IMPORTANT:
    // Remove any old interval before starting a new one.
    if (props.scrollInterval2.current) {
      clearInterval(props.scrollInterval2.current);
      props.scrollInterval2.current = null;
    }

    props.scrollInterval2.current = setInterval(() => {
      const ls2 = document.getElementById("ls2");

      // Get the CURRENT element every time.
      if (!ls2) {
        return;
      }

      try {
        ls2.scrollBy({
          top: 1,
          left: 0,
          behavior: "auto",
        });
      } catch (error) {
        console.log("error=" + error);
      }

      // Check the CURRENT scroll values.
      if (ls2.scrollTop + ls2.clientHeight >= ls2.scrollHeight - 2) {
        try {
          if (buttonRef2 && buttonRef2.current) {
            buttonRef2.current.click();
          }
        } catch (error) {
          console.log("error=" + error);
        }

        try {
          if (scrolldownref && scrolldownref.current) {
            scrolldownref.current.click();
          }
        } catch (error) {
          console.log("error=" + error);
        }
      }
    }, 20);
  };

  const startScrollToBottom2 = () => {
    try {
      if (!!buttonRef2 === true && !!buttonRef2.current === true)
        buttonRef2.current.click();
    } catch (error) {
      console.log("error=" + error);
    }
    // Prevent multiple intervals
    if (props.scrollInterval2.current) return;

    props.scrollInterval2.current = setInterval(() => {
      try {
        if (!!document.getElementById("ls2") === true)
          (
            document.getElementById("ls2") || document.createElement("div")
          ).scrollBy({
            top: 100, // Scroll 1 pixel each time
            left: 0,
            behavior: "auto",
          });
      } catch (error) {
        console.log("error=" + error);
      }

      //console.log((document.getElementById("ls2") || document.createElement("div")).scrollTop +
      //    (document.getElementById("ls2") || document.createElement("div")).clientHeight)
      //console.log((document.getElementById("ls2") || document.createElement("div")).scrollHeight)
      if (!!document.getElementById("ls2") === true)
        if (
          (document.getElementById("ls2") || document.createElement("div"))
            .scrollTop +
            (document.getElementById("ls2") || document.createElement("div"))
              .clientHeight >=
          ((document.getElementById("ls2") || document.createElement("div"))
            .scrollHeight - 2 ||
            (document.getElementById("ls2") || document.createElement("div"))
              .scrollHeight + 2)
        ) {
          try {
            if (!!buttonRef2 === true && !!buttonRef2.current === true)
              buttonRef2.current.click();
          } catch (error) {
            console.log("error=" + error);
          }
          try {
            if (!!scrolldownref === true) {
              //scrolldownref.current.click();
            }
          } catch (error) {
            console.log("error=" + error);
          }
        }
    }, 20); // Every 20 milliseconds
  };

  // const stopScrolling2 = () => {
  //   //scrollupref.current = null
  //   clearInterval(scrollInterval2.current);
  //   scrollInterval2.current = null;
  // };

  const stopScrolling3 = () => {
    console.log("STOPPING CENTER AUTO SCROLL");

    console.log(
      "STOPPING CENTER SCROLL. interval before=",
      props.scrollInterval2.current,
    );

    clearInterval(props.scrollInterval2.current);
    props.scrollInterval2.current = null;

    console.log("interval after=", props.scrollInterval2.current);

    if (childRef.current) {
      childRef.current.cancelScroll();
    }
  };

  // const startScrollingDown2 = () => {
  //   try {
  //     if (!!buttonRef2 === true && !!buttonRef2.current === true)
  //       buttonRef2.current.click();
  //   } catch (error) {
  //     console.log("error=" + error);
  //   }
  //   // Prevent multiple intervals
  //   if (props.scrollInterval2.current) return;

  //   props.scrollInterval2.current = setInterval(() => {
  //     try {
  //       if (!!document.getElementById("ls2") === true)
  //         //auto scroll in the other direction
  //         (document.getElementById("ls2") || document.createElement("div")).scrollBy({
  //           top: -1, // Scroll 1 pixel each time
  //           left: 0,
  //           behavior: "auto",
  //         });
  //     } catch (error) {
  //       console.log("error=" + error);
  //     }

  //     // Stop automatically when reaching the top
  //     if (!!document.getElementById("ls2") === true)
  //       if (
  //         (document.getElementById("ls2") || document.createElement("div")).scrollTop === 0 ||
  //         (document.getElementById("ls2") || document.createElement("div")).scrollTop <= 2
  //       ) {
  //         try {
  //           if (!!buttonRef2 === true && !!buttonRef2.current === true)
  //             buttonRef2.current.click();
  //         } catch (error) {
  //           console.log("error=" + error);
  //         }

  //         try {
  //           if (!!scrollupref === true)
  //             if (!!scrollupref === true)
  //               if (!!scrollupref === true && !!scrollupref.current === true)
  //                 //auto scroll in the other direction
  //                 //auto scroll in the other direction
  //                 scrollupref.current.click();
  //         } catch (error) {
  //           console.log("error=" + error);
  //         }

  //         //stopScrolling();
  //       }
  //   }, 20); // Every 20 milliseconds
  // };

  const startScrollingDown2 = () => {
    console.log("STARTING startScrollingDown2");

    try {
      if (buttonRef2 && buttonRef2.current) {
        buttonRef2.current.click();
      }
    } catch (error) {
      console.log("error=" + error);
    }

    // Remove any old interval before starting a new one.
    if (props.scrollInterval2.current) {
      clearInterval(props.scrollInterval2.current);
      props.scrollInterval2.current = null;
    }

    props.scrollInterval2.current = setInterval(() => {
      const ls2 = document.getElementById("ls2");

      // Get the current element each time.
      if (!ls2) {
        return;
      }

      try {
        ls2.scrollBy({
          top: -1,
          left: 0,
          behavior: "auto",
        });
      } catch (error) {
        console.log("error=" + error);
      }

      // When we reach the top, switch directions.
      if (ls2.scrollTop <= 2) {
        try {
          if (buttonRef2 && buttonRef2.current) {
            buttonRef2.current.click();
          }
        } catch (error) {
          console.log("error=" + error);
        }

        try {
          if (scrollupref && scrollupref.current) {
            scrollupref.current.click();
          }
        } catch (error) {
          console.log("error=" + error);
        }
      }
    }, 20);
  };

  const startScrollToTop2 = () => {
    try {
      if (!!buttonRef2 === true && !!buttonRef2.current === true)
        buttonRef2.current.click();
    } catch (error) {
      console.log("error=" + error);
    }
    // Prevent multiple intervals
    if (props.scrollInterval2.current) return;

    props.scrollInterval2.current = setInterval(() => {
      try {
        if (!!document.getElementById("ls2") === true)
          //auto scroll in the other direction
          (
            document.getElementById("ls2") || document.createElement("div")
          ).scrollBy({
            top: -100, // Scroll 1 pixel each time
            left: 0,
            behavior: "auto",
          });
      } catch (error) {
        console.log("error=" + error);
      }

      // Stop automatically when reaching the top
      if (!!document.getElementById("ls2") === true)
        if (
          (document.getElementById("ls2") || document.createElement("div"))
            .scrollTop === 0 ||
          (document.getElementById("ls2") || document.createElement("div"))
            .scrollTop <= 2
        ) {
          try {
            if (!!buttonRef2 === true && !!buttonRef2.current === true)
              buttonRef2.current.click();
          } catch (error) {
            console.log("error=" + error);
          }

          try {
            if (!!scrollupref === true)
              if (!!scrollupref === true) {
                //auto scroll in the other direction
                //auto scroll in the other direction
                //scrollupref.current.click();
              }
          } catch (error) {
            console.log("error=" + error);
          }

          //stopScrolling();
        }
    }, 20); // Every 20 milliseconds
  };

  //   const playInPlaceVideo = (id, show, Url, event) => {
  //     //id is the link id, show can be 0 or 1, Url is the Url of the video to play
  //     //alert(id+", "+show+", "+Url)
  //     let newStr=Url
  //     if(Url.includes("shorts") || Url.includes("watch?v=")) {

  //       if(Url.includes("shorts")) {
  //         console.log("shorts")
  //          newStr = Url.replace("shorts", "embed");
  //       }

  //     else if(Url.includes("watch?v=")) {
  //       console.log("watch?v=")
  //        newStr = Url.replace("watch?v=", "embed/");
  //     }

  //     }

  //     //alert(newStr)
  //     console.log("playInPlaceVideo, newStr="+newStr)
  //     //alert(1)
  //     setUrl2(newStr);
  //     setVideoId(id);

  //     let x1 = 0;
  //     if (show === undefined || show === null || show === "NaN") {
  //     } else x1 = show;
  //     const x = id; //x is link id

  //     if (x1 === 1) {
  //       //props.incrementHandleToggle3({ id: x, show: 0 });

  //       // console.log("1 LinkListItem.js, videoId=" + videoId);
  //       // console.log("1 LinkListItem.js, props.id=" + props.id);
  //       // console.log("1 LinkListItem.js, show=" + show);
  //       //console.log("1 LinkListItem.js, frommenu="+props.frommenu.frommenu)

  //       if (show === 1) {

  //         //if (props.links.length === 1) {
  //         if(true) {
  //           //props.ls2element.scrollBy(0, -300);
  //           //props.ls2element.scrollTo(0,document.body.scrollHeight)
  //            if (!!document.querySelector("#ipvideo" + id)) {
  //             document.querySelector("#ipvideo" + id).scrollIntoView({
  //               behavior: "smooth", //,
  //               //block:"start"
  //             });

  //             //props.bottomElementRef.current.scrollBy(0,100)
  //             //props.scrollToBottom()
  //           }
  //         } else {
  //           if (!!document.querySelector("#ipvideo" + id)) {
  //             document.querySelector("#ipvideo" + id).scrollIntoView({
  //               behavior: "smooth", //,
  //               //block:"start"
  //             });
  //           }
  //         }
  //       }

  //     } else {
  // //props.decrementHandleToggle3({ id: x, show: 1 });

  //       !!document.querySelector(id) &&
  //         document.querySelector(id).scrollIntoView({
  //           behavior: "smooth",
  //         });
  //     }
  //   };

  const openNewTabWithCustomTitleType = (url, type, customTitle) => {
    const newWindow = window.open(url, type);

    if (newWindow) {
      // Option 1: Using addEventListener (Recommended)
      newWindow.addEventListener("load", () => {
        newWindow.document.title = customTitle;
      });

      // Option 2: Using setTimeout (Fallback if load event is unreliable)
      // setTimeout(() => {
      //   if (newWindow && !newWindow.closed) {
      //     newWindow.document.title = customTitle;
      //   }
      // }, 500);
    }
  };

  const handlerCats = () => {
    //window.open("/cats?ni=1", "_blank"); //opens react component in new browser tab using window.open("/cats") using AppRouter.js and PrivateRoute.js
    //window.open("/cats/1/?ni=1", "_self");
    openNewTabWithCustomTitleType("/cats/1/?ni=1", "_self", "urilinks-cats");
  };

  const handlerDogs = () => {
    //window.open("/cats?ni=1", "_blank");
    //window.open("/dogs?ni=2", "_self");
    openNewTabWithCustomTitleType("/dogs/1/?ni=1", "_self", "urilinks-dogs");
  };

  // console.log("LinkListFilters.js, props.links.length =", props.links.length);
  // console.log("LinkListFilters.js, linkStatuses =", JSON.stringify(linkStatuses));

  //   return (
  //     <div>

  //   {props.links.map((link) => (
  //   <div key={link.id}>//     {link.Url}
  //   </div>
  // ))}
  // </div>
  // )

  //console.log("linkStatuses="+JSON.stringify(JSON.stringify(linkStatuses)))

  const openNewTabWithCustomTitleType2 = (url, type, customTitle) => {
    const newWindow = window.open(url, type);

    if (newWindow) {
      // Option 1: Using addEventListener (Recommended)
      newWindow.addEventListener("load", () => {
        newWindow.document.title = customTitle;
      });

      // Option 2: Using setTimeout (Fallback if load event is unreliable)
      // setTimeout(() => {
      //   if (newWindow && !newWindow.closed) {
      //     newWindow.document.title = customTitle;
      //   }
      // }, 500);
    }
  };

  function encrypt(text, key) {
    return [...text]
      .map((x, i) =>
        (x.codePointAt() ^ (key.charCodeAt(i % key.length) % 255))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("");
  }

  const otherPage = (
    id2,
    id,
    dn2,
    dn,
    purl,
    email,
    theemail2,
    isMatch,
    demonstration,
  ) => {
    console.log("LinkListFilters.js, otherPage(), id2=" + id2);
    console.log("LinkListFilters.js, otherPage(), id=" + id);
    console.log("LinkListFilters.js, otherPage(), dn2=" + dn2);
    console.log("LinkListFilters.js, otherPage(), dn=" + dn);
    //alert("firebase.auth().currentUser.email="+firebase.auth().currentUser.email)
    //const z12 = encrypt(props.gud.gud.email,"125434")
    //const z12 = props.email
    const z12 = theemail2;
    //alert(props.email)

    const params = new URLSearchParams(window.location.search);

const source =
  params.get("source") === "shared" ||
  (params.get("x") === "readonly" &&
   params.get("source") !== "following")
    ? "shared"
    : "following";

    const url2 =
      baseUrl +
      "/dashboard?signup=0&x=readonly&id2=" +
      id2 +
      "&id=" +
      id +
      "&dn2=" +
      dn2 +
      "&dn=" +
      dn +
      "&purl=" +
      purl +
      "&z10=" +
      email +
      "&z12=" +
      z12 +
      "&isFollowing=" +
      isMatch.trim() +
      "&isFollower=" +
      "" +
      "&demonstration=" +
      demonstration +
      "&hideColumn1=1" +
      "&source="+source

    openNewTabWithCustomTitleType2(url2, "_blank", "urilinks-page");
  };

  const otherPage2 = (
    id2,
    id,
    dn2,
    dn,
    purl,
    email,
    theemail2,
    isMatch,
    newlinks,
  ) => {
    console.log("otherPage2(), id2=" + id2);
    console.log("otherPage2(), id=" + id);
    console.log("otherPage2(), dn2=" + dn2);
    console.log("otherPage2(), dn=" + dn);
    //alert("firebase.auth().currentUser.email="+firebase.auth().currentUser.email)
    //const z12 = encrypt(props.gud.gud.email,"125434")
    //const z12 = props.email
    const z12 = theemail2;
    //alert(props.email)

    window.open(
      //"https://urilinks.com/dashboard?signup=0&x=readonly&id2=" +
      baseUrl +
        "/dashboard?signup=0&x=readonly&id2=" +
        id2 +
        "&id=" +
        id +
        "&dn2=" +
        dn2 +
        "&dn=" +
        dn +
        "&purl=" +
        purl +
        "&z10=" +
        email +
        "&z12=" +
        z12 +
        "&isFollowing=" +
        isMatch +
        "&isFollower=" +
        "" +
        "&newlinks=" +
        newlinks,
      "_blank",
    );
  };

  const handleClick2 = (v, event) => {
    if (v === 1) {
      const clickedElement = event.target;

      const itemId = clickedElement.dataset.itemId;

      const array3 = itemId.split(";");

      const v1 = encrypt(array3[5], "125434");
      const v2 = encrypt(array3[6], "125434");

      console.log("handleClick2(), v1=" + v1);
      console.log("handleClick2(), v1=" + v1);
      setitbacktono(array3[0], array3[1])
        .then(() => {
          if (array3[0]) {
            otherPage2(
              array3[0],
              array3[1],
              array3[2],
              array3[3],
              array3[4],
              v1,
              v2,
              array3[7],
              "no",
            );
          }
        })
        .catch((e) => {
          alert("SeeFollowingPage.js, setitbacktono(), something went wrong");
        });
    } else if (v === 2) {
      //alert("in handleClick2(), v===2")
      const clickedElement = event.currentTarget;

      const itemId = clickedElement.dataset.itemId;

      console.log("itemId =", itemId);

      if (!itemId) return;

      const array3 = itemId.split(";");

      console.log("handleClick2(), array3=" + JSON.stringify(array3));
      //alert("stopit")
      console.log("handleClick, itemId=" + itemId);
      // array3[5],
      //     array3[6],

      const v1 = encrypt(array3[5], "125434");
      const v2 = encrypt(array3[6], "125434");

      console.log("handleClick2(), v1=" + v1);
      console.log("handleClick2(), v1=" + v1);

      if (array3[0]) {
        otherPage(
          array3[0],
          array3[1],
          array3[2],
          array3[3],
          array3[4],
          v1,
          v2,
          array3[7],
          array3[8],
        );
      }
    } else {
    }
  };

  const otherPagea = (
    id2,
    id,
    dn2,
    dn,
    purl,
    email,
    theemail2,
    isMatch,
    isMatch2,
    demonstration,
  ) => {
    console.log("otherPagea(), id2=" + id2);
    console.log("otherPagea(), id=" + id);
    console.log("otherPagea(), dn2=" + dn2);
    console.log("otherPagea(), dn=" + dn);
    //alert("firebase.auth().currentUser.email="+firebase.auth().currentUser.email)
    //const z12 = encrypt(props.gud.gud.email,"125434")
    //const z12 = props.email
    const z12 = theemail2;
    //alert(props.email)

    const params = new URLSearchParams(window.location.search);

const source =
  params.get("source") === "shared" ||
  (params.get("x") === "readonly" &&
   params.get("source") !== "following")
    ? "shared"
    : "following";

    const url2 =
      baseUrl +
      "/dashboard?signup=0&x=readonly&id2=" +
      id2 +
      "&id=" +
      id +
      "&dn2=" +
      dn2 +
      "&dn=" +
      dn +
      "&purl=" +
      purl +
      "&z10=" +
      email +
      "&z12=" +
      z12 +
      "&isFollower=" +
      isMatch +
      "&isFollowing=" +
      isMatch2 +
      "&demonstration=" +
      demonstration +
      "&hideColumn1=1" +
      "&source="+source

    // window.open(
    //   //"https://urilinks.com/dashboard?signup=0&x=readonly&id2=" +
    //   baseUrl+"/dashboard?signup=0&x=readonly&id2=" +
    //     id2 +
    //     "&id=" +
    //     id +
    //      "&dn2=" +
    //     dn2 +
    //     "&dn=" +
    //     dn +
    //     "&purl=" +
    //     purl +
    //     "&z10=" +
    //     email +
    //     "&z12=" +
    //     z12 +
    //     "&isFollowing=" +
    //     isMatch,
    //   "_blank"
    // );

    openNewTabWithCustomTitleType2(url2, "_blank", "urilinks-page");
  };

  const otherPage2a = (
    id2,
    id,
    dn2,
    dn,
    purl,
    email,
    theemail2,
    isMatch,
    newlinks,
  ) => {
    console.log("otherPage2a(), id2=" + id2);
    console.log("otherPage2a(), id=" + id);
    console.log("otherPage2a(), dn2=" + dn2);
    console.log("otherPage2a(), dn=" + dn);
    //alert("firebase.auth().currentUser.email="+firebase.auth().currentUser.email)
    //const z12 = encrypt(props.gud.gud.email,"125434")
    //const z12 = props.email
    const z12 = theemail2;
    //alert(props.email)

    window.open(
      //"https://urilinks.com/dashboard?signup=0&x=readonly&id2=" +
      baseUrl +
        "/dashboard?signup=0&x=readonly&id2=" +
        id2 +
        "&id=" +
        id +
        "&dn2=" +
        dn2 +
        "&dn=" +
        dn +
        "&purl=" +
        purl +
        "&z10=" +
        email +
        "&z12=" +
        z12 +
        "&isFollower=" +
        isMatch +
        "&isFollowing=" +
        "" +
        "&newlinks=" +
        newlinks,
      "_blank",
    );
  };

  const handleClick3 = (v, event) => {
    if (v === 1) {
      const clickedElement = event.target;

      const itemId = clickedElement.dataset.itemId;

      const array3 = itemId.split(";");

      setitbacktono(array3[0], array3[1])
        .then(() => {
          if (array3[0]) {
            otherPage2a(
              array3[0],
              array3[1],
              array3[2],
              array3[3],
              array3[4],
              encrypt(array3[5], "125434"),
              encrypt(array3[6], "125434"),
              array3[7],
            );
          }
        })
        .catch((e) => {
          alert("SeeFollowingPage.js, setitbacktono(), something went wrong");
        });
    } else if (v === 2) {
      const clickedElement = event.currentTarget;

      const itemId = clickedElement.dataset.itemId;

      console.log("itemId =", itemId);

      if (!itemId) return;

      const array3 = itemId.split(";");

      console.log("handleClick, itemId=" + itemId);
      // array3[5],
      //     array3[6],

      if (array3[0]) {
        otherPagea(
          array3[0],
          array3[1],
          array3[2],
          array3[3],
          array3[4],
          encrypt(array3[5], "125434"),
          encrypt(array3[6], "125434"),
          array3[7],
          array3[8],
          array3[9],
        );
      }
    } else {
    }
  };

  console.log(
    "LinkListFilters.js, before return statement, allLinksVisibility=" +
      allLinksVisibility,
  );

  console.log(
    "LinkListFilters ABOUT TO RENDER UsersAndFollowingContainer",
    "filters instance =",
    filtersInstanceId.current,
  );

  return (
    <div className="flexrowh-">
      <div>
        <FollowingOnlineToasts
          uid={
            firebase.auth().currentUser &&
            (firebase.auth().currentUser ? firebase.auth().currentUser.uid : "")
          }
        />

        <ToastContainer
          position={toast.POSITION.BOTTOM_RIGHT}
          autoClose={32000}
          newestOnTop={true}
        />
      </div>

      {/* <button
  onClick={() => {
    toast("Toast test");
  }}
>
  Test Toast
</button> */}
      <div
        className={`${!!props.auth.uid === false ? "bg-light-orange-1" : "bg-light-orange-1"}`}
      >
        <div className="">
          <div
            className={`website-background-color width30pt flexrowzc2 border-b-5font-roboto text-size-1 font-weight-500-`}
            //style={{paddingBottom:"0.5rem"}}
          >
            <div className="flexcol3-">
              <div
                className={`ib- padding-left-n-x ${isMobile() === true ? "fleur-de-leah-regular2- text-size-10-" : "fleur-de-leah-regular- text-size-10-"}`}
                title="Welcome to entertainment console; Internet Links Organizer Dashboard's Home Page (Helping Homeless Families). Please press friendly login to sign up."
              >
                Use with browser bookmarks to organize and visit links and chat with users you are following and ones following you.
              </div>
            </div>
          </div>
          {props.isinfinitescroll.isinfinitescroll === false && (
            <div className="tw-w-[376px]">
              {/* <StickyFixed>
      <div className="tw-ml-[1rem] margin-top-n-1u"
      style={{zIndex:99}}
      > */}
              <button
                title="Click the button to begin auto scroll."
                onClick={startScrollingUp}
                className="button-2 widthxpx2"
              >
                ScrollUp1
              </button>

              <button
                ref={buttonRef}
                id="stopscroll"
                title="Click the button to stop auto scroll."
                onClick={stopScrolling}
                className="button-2 tw-inline-block tw-ml-[1rem]"
              >
                Stop
              </button>

              <button
                ref={scrolldownref7}
                title="Click the button to begin auto scroll."
                onClick={startScrollingDown}
                className="tw-inline-block button-2 tw-ml-[1rem]"
              >
                ScrollDn
              </button>
              {/* </div>
          </StickyFixed> */}
            </div>
          )}
        </div>

        <div className="mobile-columns" ref={mobileColumnsRef}>
          <div className="mobile-column mobile-column-one">
            {/* 1st column 1 column */}
            {console.log(
              "DEFAULT PAGE HASHTAGS =",
              JSON.stringify({
                uid: props.uid,
                authUid: props.auth.uid,
                hashtagCount: props.mappedDataShort.length,
              }),
            )}
            {openHt === true ? (
              <div
                id="ls"
                className={`${
                  isMobile() === true ? "width30menupane" : "width30menupane2"
                } scrollable-div1`}
                style={{
                  marginLeft: "0",
                  paddingLeft: "0",
                }}
              >
                <SeeHashTagsPage
                  elementRef2={elementRef2}
                  changeSortBy={changeSortBy}
                  handleClose3={handleClose}
                  search={search}
                />
              </div>
            ) : (
              <div
                id="ls"
                className={`${isMobile() === true ? "width30menupane" : "width30menupane2"} scrollable-div1`}
                //onClick={()=>stopScrolling()}
              >
                {props.isinfinitescroll.isinfinitescroll === false ? (
                  <div className={`border-right-5`}>
                    <div
                      ref={props.ref1}
                      className={`${""} ${!!props.auth.uid === false ? "bg-white-1" : "bg-light-orange-1"} borderradius5`}
                      title={
                        !!props.auth.uid === true
                          ? "The buttons are disabled because the List All Public Links button is activated. These hastag buttons only work with your list of links"
                          : "The buttons are disabled because the List All Public Links button is activated or the People button is activated."
                      }
                    >
                      <div>
                        {props.mappedDataShort.map((s, index, arr) => {
                          //have 3 map calls and display the first column then the second column and then the thrid column
                          //if (rt === "readonly" && s.showpublic === 0) return (<div></div>)
                          if (
                            //(rt === "readonly")  &&
                            s.showpublic === 0
                            //|| s.archive === 1
                          ) {

                            return null;
                          }
                          
                            return (
                              <div key={index} className={``}>
                                {!!s.description2 === false ? null : (
                                  <div className="tw-text-[1rem] border-bottom-5z border-left-5 tw-pb-[1.5rem]">
                                    <a
                                      className={`${activeItem === index ? "the-menu-item active" : "the-menu-item"} 
                                ib margin-top-1 ${
                                  props.b == 1
                                    ? "pointereventsauto underline"
                                    : "pointereventsnone"
                                }`}
                                      style={{ whiteSpace: "pre-wrap" }}
                                      href="#"
                                      onClick={() =>
                                        setItNow(index, s.description, event)
                                      }
                                      title={`click to see results`}
                                    >
                                      <span>{s.description2}</span>
                                    </a>
                                    <br />

                                    <span
                                      className="tw-inline-block tw-ml-[1.3rem]"
                                      style={{
                                        color: "black",
                                        fontSize: ".9rem",
                                        textDecoration: "none",
                                        fontWeight: "normal",
                                        pointerEvents: "none",
                                        whiteSpace: "pre-wrap",
                                      }}
                                    >
                                      {s.matchesstring}
                                    </span>
                                  </div>
                                )}
                              </div>
                            );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    {
                      //rt !== "readonly"
                      true && (
                        <span>
                          {new URLSearchParams(window.location.search).get(
                            "hideColumn1",
                          ) !== "1" && (
                            <span>
                              <button
                                className="tw-inline-block button-2"
                                onClick={() => {
                                  setUsersandfollowing(false);
                                }}
                                title="Show only users that I am following."
                              >
                                only following
                              </button>
                              <button
                                className="tw-inline-block button-2 tw-ml-[1rem] tw-mb-[1rem]"
                                onClick={() => {
                                  setUsersandfollowing(true);
                                }}
                                title="Show Users and Following Users together."
                              >
                                both
                              </button>
                            </span>
                          )}
                        </span>
                      )
                    }
                    {console.log("1 isFollowing=" + !!isFollowing)}
                    {usersandfollowing ? (
                      <div>
                        {followingLoaded &&
                          // !!isFollowing === false &&
                          new URLSearchParams(window.location.search).get(
                            "hideColumn1",
                          ) !== "1" && (
                            <UsersAndFollowingContainer
                              following={props.following}
                              rt={rt}
                              theuser={theuser}
                              uid={props.uid}
                              handleClick2={handleClick2}
                              readonly={props.signup}
                            />
                          )}
                      </div>
                    ) : (
                      <div>
                        {followingLoaded &&
                          // !!isFollowing === false &&
                          new URLSearchParams(window.location.search).get(
                            "hideColumn1",
                          ) !== "1" && (
                            <FollowingContainer
                              following={props.following}
                              rt={rt}
                              theuser={theuser}
                              uid={props.uid}
                              handleClick2={handleClick2}
                              readonly={props.signup}
                            />
                          )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 2nd column 2 column */}
          <div className="middle-column mobile-column mobile-column-two" ref={mobileMiddleRef}>
            <div className="borderblue-">
              {isMobile() === true && (
                <div className="tw-inline-block tw-ml-[1rem] tw-mb-[1rem]">
                  {/* {props.links.length === 1
                    ? "1 link is displayed."
                    : `${props.links.length} links are displayed.`} */}
                  {props.links.length === 0
                    ? ""
                    : props.links.length === 1
                      ? "1 link is displayed"
                      : props.links.length + " links are displayed"}
                </div>
              )}
              {isMobile() === true ? (
                <div className="tw-ml-[1rem] tw-mb-[1rem] tw-flex tw-flex-col">
                  {!!props.auth.uid === true && (
                    <span>
                      <div className="">
                        {readonly === false && (
                          <div className="tw-flex tw-flex-row">
                            <fieldset className="tw-flex tw-flex-col tw-pb-[1rem] margin-bottom-1-">
                              <legend>Your Link:</legend>
                              <div className="tw-text-[1rem]">
                                <a
                                  href="#"
                                  ref={textAreaRef}
                                  className={`ib nounderline pointereventsnone borderradius55 ${isMobile() === false ? "" : "width295"}`}
                                  title="For another person to see your content, share anywhere a sharable link is accepted like instagram profile, youtube comment, facebook or email"
                                  style={{
                                    textDecoration: "none",
                                    color: "black",
                                    paddingTop: "0.5rem",
                                    paddingBottom: "0.5rem",
                                  }}
                                >
                                  {` ${baseUrl}+"/dashboard?signup=0&x=readonly&source=shared&id=`}
                                  {props.uid}
                                </a>
                              </div>
                              <div className="margin-bottom-1-">
                                <CopyButton2
                                  readonly={readonly}
                                  accountpagename={
                                    !!props.auth.uid === true &&
                                    firebase.auth().currentUser
                                      ? firebase.auth().currentUser
                                          .displayName || "John"
                                      : "John"
                                  }
                                  textToCopy={`${baseUrl}/dashboard?signup=0&x=readonly&source=shared&id=${props.uid}`}
                                />
                              </div>
                            </fieldset>
                          </div>
                        )}
                      </div>
                    </span>
                  )}
                  {!!props.auth.uid === false && (
                    <span>
                      <div className="">
                        {readonly === false && (
                          <div className="flexcol3- tw-flex tw-flex-row">
                            <fieldset className="tw-flex tw-flex-col width325- tw-pb-[1rem] margin-bottom-1-">
                              <legend>Your Link:</legend>
                              <div className="tw-text-[1rem]">
                                <a
                                  href="#"
                                  ref={textAreaRef}
                                  className={`ib nounderline pointereventsnone border5- borderLightOrange padding-all2- borderradius55 ${isMobile() === false ? "" : "width295"}`}
                                  title="For another person to see your content, share anywhere a sharable link is accepted like instagram profile, youtube comment, facebook or email"
                                  style={{
                                    textDecoration: "none",
                                    color: "black",
                                    paddingTop: "0.5rem",
                                    paddingBottom: "0.5rem",
                                  }}
                                >
                                  {` ${baseUrl}/dashboard?signup=0&x=readonly&source=shared&id=`}
                                  {props.uid}
                                </a>
                              </div>
                              <div className="margin-bottom-1-">
                                
                                <CopyButton2
                                  readonly={readonly}
                                  accountpagename={
                                    !!props.auth.uid === true &&
                                    firebase.auth().currentUser
                                      ? firebase.auth().currentUser
                                          .displayName || "John"
                                      : "John"
                                  }
                                  textToCopy={`${baseUrl}/dashboard?signup=0&x=readonly&source=shared&id=${props.uid}`}
                                />
                              </div>{" "}
                            </fieldset>
                          </div>
                        )}
                      </div>
                    </span>
                  )}

                  {!!props.auth.uid === true ||
                  (!!props.auth.uid === false && rt !== "readonly") ? (
                    <div className="">
                      {readonly === false && <div></div>}

                      {
                        //emailForm &&
                        isFormOpen && (
                          <div className="tw-mb-[1rem]">
                            <SendEmailPage
                              isreadonly={true}
                              sharablelink={`Please click to see my links: ${baseUrl}/dashboard?signup=0&x=readonly&source=shared&id=${uid}`}
                              uid={uid}
                              isFormOpen={isFormOpen}
                              handleClose={handleClose}
                            />
                          </div>
                        )
                      }
                    </div>
                  ) : (
                    <div>
                      <div className="minWidth- tw-bg-[#B7C9E2]"></div>
                      {/* <HashTagsButton
                        elementRef2={elementRef2}
                        changeSortBy={changeSortBy}
                        //onSortChange2 = {onSortChange2}
                        search={search}
                        //setOpenHt={setOpenHt}
                        setOpenHt={(value) => {
                          console.log("OPEN TAGS BUTTON CALLED =", value);
                          setOpenHt(value);
                        }}
                        //setSortBy={setSortBy}
                      /> */}
                      {/* {readonly===false && <OthersButton
                        elementRef20={elementRef20}
                        changeSortBy={changeSortBy}
                        //setSortBy={setSortBy}
                      />} */}
                    </div>
                  )}
                </div>
              ) : (
                <div className="tw-flex tw-flex-col tw-mr-[1rem]">
                  {!!props.auth.uid === true && (
                    <div>
                      <div
                        className="tw-mb-[0.5rem]"
                        //style={{ marginBottom: "1rem" }}
                      >
                        {readonly === false && (
                          <div className="tw-flex tw-flex-row tw-items-center tw-flex-wrap">
                            <div className="tw-flex tw-flex-row border-blue- tw-mt-[50px]">
                              <div>
                                <span
                                  //href="#"
                                  ref={textAreaRef}
                                  className="tw-w-[695px] tw-inline-block tw-overflow-x-hidden tw-no-underline tw-pointer-events-none borderLightOrange tw-rounded-[5px] tw-whitespace-nowrap"
                                  title="For another person to see your content, share anywhere a sharable link is accepted like instagram profile, youtube comment, facebook or email"
                                  style={{
                                    textDecoration: "none",
                                    color: "black",
                                    paddingTop: "0.15rem",
                                    //paddingBottom: "0.15rem",
                                    //paddingTop: "0.5rem",
                                    //paddingBottom: "0.5rem"
                                  }}
                                >
                                  {` ${baseUrl}/dashboard?signup=0&x=readonly&source=shared&id=`}
                                  {props.uid}
                                </span>
                              </div>
                              <div>
                                <div className="tw-flex tw-flex-row">
                                  <CopyButton3
                                    readonly={readonly}
                                    accountpagename={
                                      !!props.auth.uid === true &&
                                      firebase.auth().currentUser
                                        ? firebase.auth().currentUser
                                            .displayName || "John"
                                        : "John"
                                    }
                                    textToCopy={`${baseUrl}/dashboard?signup=0&x=readonly&source=shared&id=${props.uid}`}
                                  />

                                  {readonly === false && <div></div>}
                                </div>

                                {/* {copySuccess} */}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {!!props.auth.uid === false && (
                    <div>
                      <div className="tw-mb-[0.3rem]">
                        {readonly === false && (
                          <div className="tw-flex tw-flex-row tw-items-center tw-flex-wrap">
                            <div className="">
                              <div className="tw-flex tw-flex-row border-blue- tw-mt-[50px]">
                                <div>
                                  <span
                                    //href="#"
                                    ref={textAreaRef}
                                    className="tw-w-[495px] tw-inline-block tw-overflow-x-hidden margin-topx- borderWidth2- tw-no-underline tw-pointer-events-none borderLightOrange tw-rounded-[5px] tw-whitespace-nowrap"
                                    title="For another person to see your content, share anywhere a sharable link is accepted like instagram profile, youtube comment, facebook or email"
                                    style={{
                                      textDecoration: "none",
                                      color: "black",
                                      paddingTop: "0.5rem",
                                      paddingBottom: "0.5rem",
                                    }}
                                  >
                                    {` ${baseUrl}/dashboard?signup=0&x=readonly&source=shared&id=`}
                                    {props.uid}
                                  </span>
                                </div>
                                <CopyButton3
                                  readonly={readonly}
                                  accountpagename={
                                    !!props.auth.uid === true &&
                                    firebase.auth().currentUser
                                      ? firebase.auth().currentUser
                                          .displayName || "John"
                                      : "John"
                                  }
                                  textToCopy={`${baseUrl}/dashboard?signup=0&x=readonly&source=shared&id=${props.uid}`}
                                />
                              </div>
                              <div className="tw-flex tw-flex-row"></div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {console.log(
                    "LinkListFilters.js, !!props.auth.uid =" + !!props.auth.uid,
                  )}
                  {console.log("LinkListFilters.js, rt =" + rt)}
                  {!!props.auth.uid && id === null && rt !== "readonly" ? (
                    <div className="">
                      {console.log("LinkListFilters.js, not readonly")}
                      <div
                        id="before-before-link-summary-id"
                        // className="tw-flex tw-flex-col tw-items-start tw-gap-4- tw-gap-0"
                        className="tw-flex tw-flex-col tw-items-stretch tw-w-full tw-gap-0 tw-ml-[1rem]- tw-mr-[1rem]-"
                      >
                        {console.log(
                          "AddALinkButton, GmailContacts should display",
                        )}
                        <AddALinkButton hideButton={true} />
                        <div
                          id="gmailcontents"
                          style={{ width: "100%", minWidth: 0 }}
                          className="tw-ml-[1rem] tw-mb-[1rem] tw-mt-0 tw-overflow-y-auto"
                          style={{
                            maxHeight: "300px",
                            width: "calc(100% - 1rem)",
                            minWidth: 0,
                          }}
                        >
                          <GmailContacts hideButton={true} />
                        </div>
                      </div>

                      {isFormOpen && (
                        <div className="tw-mb-[1rem]">
                          <SendEmailPage
                            isreadonly={true}
                            sharablelink={`Please click to see my links: ${baseUrl}/dashboard?signup=0&x=readonly&source=shared&id=${uid}`}
                            uid={uid}
                            isFormOpen={isFormOpen}
                            handleClose={handleClose}
                          />
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="tw-flex tw-flex-row"></div>
                  )}
                </div>
              )}

              <div
                //id="before-before-link-summary-id"
                className=""
              >
                {isMobile() === true ? (
                  <div className="tw-flex tw-flex-col tw-justify-start border5-">
                    <div className="border5-">
                      <input
                        title="Please type or paste in what you want to find. You may enter it full or partially like this Elep for Elephant and it will find everything that starts with Elep."
                        placeholder="Search for link/s field"
                        autoFocus
                        id="termid"
                        className={`margin-left-11 width325 searchinput`}
                        //className={`width325 searchinput`}
                        type="text"
                        //value={this.state.dv}
                        //onChange={(e) => this.setState({ searchTerm: e.target.value })}
                        //onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={handleKeyPress}
                      />
                    </div>

                    <div
                      className={`margin-right-1 margin-left-11 margin-top-1 border5-`}
                    >
                      <button
                        id="buttonid"
                        className={`ib ${isMobile() === true ? "width325" : ""} button-2 color-white-1 cursor-pointer font-weight-bold borderRadius55`}
                        style={{ outline: "none" }}
                        //className="b1x1 tw-no-underline tw-text-[white] tw-block tw-cursor-pointer outline-none"

                        //onClick={this.search}
                        onClick={() => search()}
                        ////title="Searches to find entered term through the previously selected list which will appear in copper color."
                        title="Searches to find entered term. A partial search term is ok. For example if you are searching for elephant, you may enter elep as the term and it will find elephant or elephants"
                      >
                        Search
                      </button>
                    </div>

                    <div
                      className={`margin-right-1 margin-left-11 margin-top-1 border5-`}
                    >
                      <button
                        id="buttonid2"
                        className={`${isMobile() === true ? "width325" : ""} button-2 color-white-1 cursor-pointer font-weight-bold borderRadius55`}
                        style={{ visibility: "hidden", outline: "none" }}
                        //className="b1x1 tw-no-underline tw-text-[white] tw-block tw-cursor-pointer outline-none"

                        //onClick={this.search}
                        onClick={() => search2()}
                        ////title="Searches to find entered term through the previously selected list which will appear in copper color."
                        title="Searches to find entered term. A partial search term is ok. For example if you are searching for elephant, you may enter elep as the term and it will find elephant or elephants"
                      >
                        Search
                      </button>
                    </div>

                    <div
                      className={`margin-top-n-1z margin-left-11 border5- margin-top-1`}
                    >
                      <select
                        id="mode"
                        className="select outline-none borderRadius55"
                        style={{
                          paddingTop: "0.5rem",
                          paddingBottom: "0.5rem",
                        }}
                        //value={this.state.sortBy}
                        value={sortBy}
                        //value={this.props.filters.sortBy}
                        //value={window.localStorage.getItem("sortBy")}

                        onChange={onSortChange}
                        title="Select one of these before pressing the search button. Hash Tag is the mode for searching through all of the hashtags, Link Text is the mode for searching through all of the link texts, Note Text is the mode for searching through all of the note texts"
                      >
                        <optgroup label="Find:">
                          <option value="hashtag" title="search by hash tag">
                            Hashtag Search
                          </option>

                          <option
                            //selected
                            value="description"
                            title="search through the uri/url link texts"
                          >
                            Link Text Search
                          </option>

                          <option
                            value="notetext"
                            title="search through the notes"
                          >
                            Note Text Search
                          </option>
                        </optgroup>
                        <optgroup label="Link Updates:">
                          <option
                            value="date"
                            title="Results appear in date and time descending order"
                          >
                            Date And Time Sort (Descending Order) Default
                          </option>
                        </optgroup>
                        <optgroup label="Popularity:">
                          {/* <option className="tw-inline-block"
                            style={{
                              borderBottom: "1px solid #dee2e6",
                              margin: "0.5rem 0",
                            }}
                          ></option> */}
                          <option
                            value="views"
                            title="sort views into descending order"
                          >
                            Views Sort (Descending Order)
                          </option>
                          <option
                            value="likes"
                            title="sort likes into descending order"
                          >
                            Likes Sort (Descending Order)
                          </option>
                          <option value="star" title="show your top ten">
                            Star (My Top Twenty)
                          </option>
                        </optgroup>
                        {/* <optgroup label="Ads">
                          <option value="ads" title="show ads that exist">
                            Ads (Affiliate Link is Present)
                          </option>
                          <option
                            value="adsalpha"
                            title="show ads in descending order"
                          >
                            Ads (Alphabetical Order)
                          </option>
                        </optgroup> */}
                        <optgroup label="Show products for Sale">
                          <option
                            value="productsalpha"
                            title="show products in alphbetical order"
                          >
                            Products (Alphabetical Order)
                          </option>
                        </optgroup>
                      </select>
                    </div>
                    <HashTagsButton
  changeSortBy={changeSortBy}
  search={search}
  setSortBy={setSortBy}
  setOpenHt={(value) => {
    setOpenHt(value);
  }}
/>
                    {/* <button className="tw-inline-block tw-ml-[1rem] button-2" onClick={seeHashTags} title="See hashtags">See Hashtags</button> */}
                    {/* {isForm3Open && (
                      <div></div>
                      // <SeeHashTagsPage
                      //   changeSortBy={changeSortBy}
                      //   isForm3Open={isForm3Open}
                      //   handleClose3={handleClose3}
                      // />
                    )} */}
                  </div>
                 ) : <div></div>
                
                // (
                //   <div>
                //     <div
                //       className={`tw-flex tw-flex-wrap tw-items-center tw-gap-4 tw-mb-4 tw-ml-[1rem] ${rt === "readonly" ? "margin-top-145" : ""}`}
                //       style={{
                //         columnGap: "1rem",
                //         rowGap: "1rem",
                //         marginBottom: "1rem",
                //       }}
                //     >
                //       <div className="">
                //         <input
                //           title="Please type or paste in what you want to find. You may enter it full or partially like this Elep for Elephant and it will find everything that starts with Elep."
                //           placeholder={
                //             selectedSearchMode !== "alllinks"
                //               ? "Search for link/s field"
                //               : ""
                //           }
                //           autoFocus
                //           id="termid"
                //           disabled={selectedSearchMode === "alllinks"}
                //           className="width400 searchinput tw-min-h-[44px]"
                //           //className={`width325 searchinput`}
                //           type="text"
                //           //value={this.state.dv}
                //           //onChange={(e) => this.setState({ searchTerm: e.target.value })}

                //           //onChange={(e) => setSearchTerm(e.target.value)}
                //           //onKeyDown={handleKeyPress}
                //           onKeyDown={(e) => {
                //             if (e.key === "Enter") {
                //               search();
                //             }
                //           }}
                //         />
                //       </div>

                //       <div
                //         className="tw-flex tw-flex-row tw-flex-wrap tw-items-center tw-gap-4"
                //         style={{ columnGap: "1rem", rowGap: "1rem", marginTop:"1rem" }}
                //       >
                //         <div
                //           //className=`margin-left-11 ${this.isMobile()?"margin-right-1"`
                //           className=""
                //         >
                //           <button
                //             id="buttonid"
                //             //className="button-3- button-2 button--link- ib- text-size-3- tw-text-[white] cursor-pointer tw-font-bold borderRadius55"
                //             className="ib button-2 color-white-1 cursor-pointer font-weight-bold borderRadius55 tw-min-h-[44px] tw-px-4"
                //             style={{ outline: "none" }}
                //             //onClick={this.search}
                //             onClick={() => search()}
                //             //title="Searches to find entered term through the previously selected list which will appear in copper color."
                //             title="Searches to find entered term. A partial search term is ok. For example if you are searching for elephant, you may enter elep as the term and it will find elephant or elephants"
                //           >
                //             Search
                //           </button>
                //         </div>

                //         <HashTagsButton
                //           changeSortBy={changeSortBy}
                //           // onSortChange2 = {onSortChange2}
                //           search={search}
                //           setSortBy={setSortBy}
                //           //setOpenHt={setOpenHt}
                //           setOpenHt={(value) => {
                //             console.log("OPEN TAGS BUTTON CALLED =", value);
                //             setOpenHt(value);
                //           }}
                //         />
                //       </div>
                //     </div>
                //     <div>
                //       <select
                //         //defaultValue="alllinks"
                //         id="mode"
                //         className="font-light select outline-none borderRadius55 tw-ml-[1rem]  tw-min-h-[44px] width400"
                //         style={{
                //           paddingTop: "0.5rem",
                //           paddingBottom: "0.5rem",
                //           marginTop:"1rem",
                //           //width:"100%"
                //           //height:"800px"
                //         }}
                //         ////value={this.state.sortBy}
                //         //value={sortBy}
                //         value={selectedSearchMode}
                //         //value={this.props.filters.sortBy}
                //         //value={window.localStorage.getItem("sortBy")}

                //         onChange={onSortChange}
                //         title="Select one of these before pressing the search button. Hash Tag is the mode for searching through all of the hashtags, Link Text is the mode for searching through all of the link texts, Note Text is the mode for searching through all of the note texts"
                //       >
                //         <optgroup label="Find:">
                //           <option value="alllinks">
                //             &nbsp;✓ &nbsp;All Links
                //           </option>
                //         </optgroup>

                //         <optgroup label="Search:">
                //           <option value="hashtag" title="search by hash tag">
                //             &nbsp;✓ &nbsp;Hashtag Search
                //           </option>

                //           <option
                //             //selected
                //             className="font-light"
                //             value="description"
                //             title="search through the uri/url link texts"
                //           >
                //             &nbsp;✓ &nbsp;Link Text Search
                //           </option>

                //           <option
                //             value="notetext"
                //             title="search through the notes"
                //           >
                //             &nbsp;✓ &nbsp;Note Text Search
                //           </option>
                //         </optgroup>
                //         <optgroup label="Link Updates:">
                //           <option
                //             value="date"
                //             title="Results appear in date and time descending order"
                //           >
                //             &nbsp;✓ &nbsp;Date And Time Sort (Descending Order)
                //             Default
                //           </option>
                //         </optgroup>
                //         <optgroup label="Popularity:">
                //           <option
                //             value="views"
                //             title="sort views into descending order"
                //           >
                //             &nbsp;✓ &nbsp;Views Sort (Descending Order)
                //           </option>
                //           <option
                //             value="likes"
                //             title="sort likes into descending order"
                //           >
                //             &nbsp;✓ &nbsp;Likes Sort (Descending Order)
                //           </option>
                //           <option value="star" title="show your top ten">
                //             &nbsp;✓ &nbsp;Star (My Top Twenty)
                //           </option>
                //         </optgroup>
                //         {/* <optgroup label="Ads">
                //           <option value="ads" title="show ads that exist">
                //             Ads (Affiliate Link is Present)
                //           </option>
                //           <option
                //             value="adsalpha"
                //             title="show ads in descending order"
                //           >
                //             Ads (Alphabetical Order)
                //           </option>
                //         </optgroup> */}
                //         <optgroup label="Show products for Sale">
                //           <option
                //             value="productsalpha"
                //             title="show products in alphbetical order"
                //           >
                //             &nbsp;✓ &nbsp;Products (Alphabetical Order)
                //           </option>
                //         </optgroup>
                //         <optgroup label="Show public links or private links">
                //           <option value="showpublic" title="show public links">
                //             &nbsp;✓ &nbsp;Show public links
                //           </option>
                //           <option
                //             value="showprivate"
                //             title="show private links"
                //           >
                //             &nbsp;✓ &nbsp;Show private links
                //           </option>
                //         </optgroup>
                //       </select>
                //       {z10 !== null && (
                //         <div className="tw-flex tw-flex-row">
                //           {/* {!!isFollower !== true &&  <FollowButton />} */}
                //           {!!isFollowing === true &&
                //           isFollowing === "is not following" ? ( //was isFollowing !== "is following"
                //             <div className="tw-flex tw-flex-row">
                //               <FollowButton
                //                 displayName={dn}
                //                 signup={props.signup}
                //                 demonstration={demonstration}
                //               />
                //             </div>
                //           ) : !!isFollowing === true &&
                //             isFollowing === "is following" ? (
                //             <div className="tw-flex tw-flex-row">
                //               <UnFollowButton
                //                 displayName={dn}
                //                 signup={props.signup}
                //                 demonstration={demonstration}
                //               />
                             
                //               {/* <ChatButton
                //                 id2={id2}
                //                 id={id}
                //                 name2={dn2}
                //                 name1={dn}
                //                 chatsetting={2}
                //               /> */}
                //               {/* <OnlineStatus userId={id} displayName={dn}/> */}
                //             </div>
                //           ) : null}

                //           {((!!isFollower === true &&
                //             isFollower === "is follower") ||
                //             (!!isFollowing === true &&
                //               isFollowing === "is following")) && (
                //             <div className="tw-flex tw-flex-row tw-flex-nowrap tw-w-[100%]">
                //               <span className="tw-inline-block">
                //                 <ChatButton
                //                   id2={id2}
                //                   id={id}
                //                   //name2={dn2}
                //                   name2={
                //                     (decrypt(z12, "125434") || "").split("@")[0]
                //                   }
                //                   name1={dn}
                //                   chatsetting={2}
                //                   signup={props.signup}
                //                   demonstration={demonstration}
                //                 /> 
                //                 {console.log(
                //                   "Start AI Chat Firebase UID =",
                //                   firebase.auth().currentUser
                //                     ? firebase.auth().currentUser.uid
                //                     : "NO USER",
                //                 )}
                //                 <button
                //                   className={`tw-ml-[1rem] tw-mt-[1rem] button-2 tw-inline-block ${demonstration && demonstration === "yes"?"pointereventsnone":"pointereventsauto"}`}
                //                   // disabled={
                //                   //   // !firebase.auth().currentUser ||
                //                   //   // new URLSearchParams(
                //                   //   //   window.location.search,
                //                   //   // ).get("x") === "readonly"
                                    
                //                   // }
                //                   disabled="disabled"
                //                   onClick={() => setShowAIChat(true)}
                //                   style={{display:"none"}}
                //                 >
                //                   Start ai chat
                //                 </button>
                //                 <button
                //                   onClick={() => window.close()}
                //                   className="tw-ml-[1rem] button-2"
                //                   style={{display:"none"}}
                //                 >
                //                   Close this browser tab
                //                 </button>
                //                 {showAIChat && <AiChat />}
                //               </span>
                //               <span className="tw-inline-block">
                //                 <OnlineStatus userId={id} displayName={dn} />
                //               </span>
                //             </div>
                //           )}

                //           {!!isFollower === true &&
                //             isFollower === "is a follower of" && (
                //               <EmailButton z10={z10} />
                //             )}
                //         </div>
                //       )}
                //     </div>

                //     {/* {isForm3Open && (
                //       <SeeHashTagsPage
                //         changeSortBy={changeSortBy}
                //         isForm3Open={isForm3Open}
                //         handleClose3={handleClose3}
                //       />
                //     )} */}
                //   </div>
                // )
                
                }
              </div>
            </div>

            {/* in 2nd column, 2 column controls above, the list of links below */}
            <div className="scrollable-div2-">
              <div id="ef2" ref={elementRef2} className=""></div>

              <div
                id="results1"
                className={`margin-top-18- ${window.screen.height <= 1050 ? "margin-top-n-gx2" : "margin-top-n-gx-"} scrollable-div2- width825- bordergreen-`}
              >
                {console.log(
                  "LinkListFilters.js, other page, UID BEING PASSED, uid=",
                  id,
                )}
                {console.log(
                  "LinkListFilters.js, logged in user, props.uid=",
                  props.uid,
                )}
                {console.log("LINKLISTFILTERS VIEWED UID =", props.uid)}
                {console.log("LINKLISTFILTERS AUTH UID =", props.auth.uid)}
                {(rt === "readonly" || (props.auth && props.auth.uid)) && (
                <LinkList3
                  uid={id}
                  uid2={id2}
                  dosearch={dosearch}
                  searchText={searchText}
                  theSortBy={theSortBy2 ? theSortBy2 : mode}
                  //theSortBy={ mode ?  mode : theSortBy2}
                  idexists={idexists}
                  av={props.av}
                  ref={childRef}
                  handleStartScroll={handleStartScroll}
                  scrollupref={scrollupref}
                  scrolldownref={scrolldownref}
                  scrolltotopref={scrolltotopref}
                  scrolltobottomref={scrolltobottomref}
                  //scrollInterval2={scrollInterval2}
                  buttonRef2={buttonRef2}
                  startScrollingUp2={startScrollingUp2}
                  startScrollingDown2={startScrollingDown2}
                  startScrollToTop2={startScrollToTop2}
                  startScrollToBottom2={startScrollToBottom2}
                  stopScrolling2={props.stopScrolling2}
                  stopScrolling3={stopScrolling3}
                  scrollInterval2={props.scrollInterval2}
                  onSortChange={onSortChange}
                  allLinksVisibility={allLinksVisibility}
                  descriptionRefresh={descriptionRefresh}
                  linksCount={linksCount}
                  onLinksCountChange={setLinksCount}
                  selectedLinkIds={selectedLinkIds}
                  handleSelectLink={handleSelectLink}
                  linksRefresh={linksRefresh}
                  searchRefresh={searchRefresh}
                  //rt={rt}
                />
                )}
              </div>
            </div>
          </div>

          {/*3rd column 3 column */}

          {true && (
            <div className="mobile-column mobile-column-three">
              {props.isinfinitescroll.isinfinitescroll === false ? (
                <div className="scrollable-div3">
                  <div
                    style={{ borderRadius: "5px" }}
                    className={`flexcol3 borderLightOrange- ${!!props.auth.uid === false ? "margin-top-n-x2a" : "margin-top-n-x2b"} padding1 border-top-1`}
                  >
                    {!!props.auth.uid === false && (
                      <div>
                        <div className="tw-flex tw-flex-row tw-justify-center tw-items-center tw-flex-wrap">
                          {/* <img src={honoring} width="150" height="200" className="tw-inline-block" /> Christmas tree came out right with this one */}
                          {/* <img
                            src={honoring}
                            width="150"
                            height="200"
                            className="tw-inline-block"
                          /> */}
                          {/* <div className="tw-mb-[1rem]">Today, Honoring:</div>
                          <div className="tw-mb-[1rem]">Christmas Tree</div> */}
                          {/* <div className="tw-mb-[1rem]">Curtis Stone, 1948 United States Olympian</div> */}
                        </div>
                      </div>
                    )}

                    <div className="tw-mt-[1rem] tw-mb-[1rem] border-bottom-5z padding-bottom-1-">
                      <div>
                        <p>{fullText}</p>
                      </div>
                    </div>

                    <div>
                      {/* ❤️ Hi, I appreciate that you are here. Please say 'I call upon the name of Jesus Christ to save me.' This wonderful invitation is in Romans 10:13 which says that for whosoever shall call upon the name of Jesus Christ shall be saved." */}
                      🙂 URILINKS INSTRUCTIONS TO ORGANIZE, SAVE, FIND, LOOK AT
                      LINK END-POINTS AND SHARE PAGE OF LINK(S) WITH URL:
                      <br />
                      <br />
                      ✮ Use Bookmarks upload to upload a bookmarks.html file
                      that is less than 100k.
                      <br />
                      <br />
                      ✮ Use Add A Link to add 1 link.
                      <br />
                      <br />
                      ✮ To make money, use the Edit Link link to add a text ad
                      for each link you have to earn commission like from
                      clickbank.com, deep link or your own website. For as many
                      links that you have, you can ad a text ad for each one.
                      All of the commission that clickbank has for you will go
                      to you. You will find the Edit Link link with each
                      displayed link.
                      <br />
                      <br />
                      ✮ It has autoscroll.
                      <br />
                      <br />
                      ✮ If you add new links to your page, everybody that has
                      your shared page sees your new links.
                      <br />
                      <br />
                      ✮ Use the search field to add word(s) to search for.
                      <br />
                      <br />
                      ✮ Use the drop down list to the right of the search button
                      to select the type of search to find or sort by popularity
                      (hashtag, link text, note text or Date Time (Latest
                      First), Views, Likes, My Top Ten). if word(s) are entered
                      in the search field, the search will activate. A selection
                      for popularity, the sort will activate.
                      <br />
                      <br />
                      ✮ If you want a link to be findable under two different
                      hashtags, add the hashtag to the note section. The system
                      will not store duplicate link titles.
                      <br />
                      <br />
                      ✮ Use the search button to activate the search.
                      <br />
                      <br />
                      ✮ Use the left pane menu to select a link.
                      <br />
                      <br />
                      ✮ Use the content section to the right of the left pane
                      menu to see left pane menu selections and search results.
                      <br />
                      <br />
                      ✮ In the content section you can click on any of the links
                      and the website will open in a new tab for viewing.
                      <br />
                      <br />
                      ✮ Click copy to copy your sharable link. Paste it were you
                      want.
                      <br />
                      <br />
                      ✮ Click email your link to open up a form to enter
                      recipient's email address and subject line.
                      <br />
                      <br />
                      ✮ Click the ScrollUp button to start automatic scrolling
                      up.
                      <br />
                      <br />
                      ✮ Click the Stop button to stop automatic scrolling.
                      <br />
                      <br />
                      ✮ Click the ScrollDn button to start automatic scrolling
                      down.
                      <br />
                      <br />
                      ✮ Click the ScrollToTop button to quickly scroll to the
                      top.
                      <br />
                      <br />
                      ✮ Click the ScrollToBottom button to quickly scroll to the
                      bottom.
                      <br />
                      <br />
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ minWidth: "270px" }}>
                  {/* <FollowersContainer follower={props.follower} rt={rt} theuser={theuser} uid={props.uid} handleClick2={handleClick2} signup={props.signup} /> */}
                  {/* {rt !== "readonly" ? ( */}
                  {true ? (
                    <div>
                      {new URLSearchParams(window.location.search).get(
                        "hideColumn1",
                      ) !== "1" && (
                        <span>
                          <button
                            className="tw-inline-block button-2"
                            onClick={() => {
                              setUsersandfollowers(false);
                            }}
                            title="Show only users that are followers of me."
                          >
                            only followers
                          </button>
                          <button
                            className="tw-inline-block button-2 tw-ml-[1rem] tw-mb-[1rem]"
                            onClick={() => {
                              setUsersandfollowers(true);
                            }}
                            title="Show Users and Followers Users together."
                          >
                            both
                          </button>
                        </span>
                      )}
                      {console.log("COLUMN 3 followerLoaded =", followerLoaded)}
                      {console.log("COLUMN 3 followers =", props.follower)}
                      {console.log("COLUMN 3 UID =", props.uid)}
                      {usersandfollowers ? (
                        <div>
                          {followerLoaded &&
                            // !!isFollower === false &&
                            new URLSearchParams(window.location.search).get(
                              "hideColumn1",
                            ) !== "1" && (
                              <UsersAndFollowersContainer
                                following={props.following}
                                follower={props.follower}
                                rt={rt}
                                theuser={theuser}
                                uid={props.uid}
                                handleClick3={handleClick3}
                                signup={props.signup}
                              />
                            )}
                        </div>
                      ) : (
                        <div>
                          {followerLoaded &&
                            // !!isFollower === false &&
                            new URLSearchParams(window.location.search).get(
                              "hideColumn1",
                            ) !== "1" && (
                              <FollowersContainer
                                follower={props.follower}
                                rt={rt}
                                theuser={theuser}
                                uid={props.uid}
                                handleClick3={handleClick3}
                                readonly={props.signup}
                              />
                            )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div style={{ width: "270px", height: "726px" }}></div>
                  )}
                </div>
              )}
            </div>
          )}
          {/*ends 3rd column */}
        </div>
      </div>
    </div>
  );
}

export class LinkListFilters extends React.Component {
  constructor(props) {
    super(props);
    this.SHORT_HASHTAG_LENGTH = 30;
    this.elementRef = React.createRef();
    this.myRef = React.createRef();

    // let morehashtags = window.localStorage.getItem("morehashtags");
    // let np = window.localStorage.getItem("newspaper");
    //console.log("constructor, LinkListFilter, morehashtags=" + morehashtags);
    let sb = "";
    //  if(window.localStorage.getItem("sortBy")===undefined)
    //   sb="description"
    // else sb = window.localStorage.getItem("sortBy")
    this.state = {
      sortBy: "description",
      items: [],
      calendarFocused: null,
      mappedDataShort: [],
      mappedDataLong: [],
      loading: true,
      height: 0,
      hashtags: [],
      hashtags2: [],
      morehashtags:
        window.localStorage.getItem("morehashtags") === "true" ? true : false,
      newspaper: true,
      // newspaper:
      //   !!window.localStorage.getItem("newspaper") === "true" ? true : false,
      foldernamesList: [],
      isToggled: false,
      searchTerm: "", //,
    };

    this.setit = this.setit.bind(this);

    this.handleSearch = this.handleSearch.bind(this);
    this.handleKeyPress = this.handleKeyPress.bind(this);
  }

  handleSearch() {
    // Perform the search action here
    //console.log('Searching for:', this.state.searchTerm);
    // Example: this.props.onSearch(this.state.searchTerm);

    var select = document.getElementById("mode");
    var selectedValue =
      select &&
      select.selectedIndex >= 0 &&
      select.options[select.selectedIndex]
        ? select.options[select.selectedIndex].value
        : "";
    console.log("handleSearch search, selectedValue=" + selectedValue);
    let term = (
      window.document.getElementById("termid") || document.createElement("div")
    ).value;
    let str = term.trim();
    term = str;
    if (selectedValue === "hashtag") {
      const words = term.split(/\s+/); // Split by one or more whitespace characters

      // if (term.charAt(0) !== "#") {
      //   alert("The search term needs to be a hashtag.");
      //   return;
      // }
      // if (words.length !== 1) {
      //   alert("The search term needs to be one word.");
      //   return;
      // }
    }
    //alert (term)
    this.props.setTextFilter(term);
  }

  handleKeyPress(e) {
    if (e.key === "Enter") {
      this.handleSearch();
    }
  }

  scrollUp = () => {
    !!document.querySelector("#top") &&
      (
        document.querySelector("#top") || document.createElement("div")
      ).scrollIntoView({
        behavior: "smooth",
      });
  };

  scrollDown = () => {
    let d = this.getHeight();
    //window.scrollTo(0, d);
  };

  deleteHashtagLinks = () => {
    console.log("hashtag is " + this.props.filters.text);
    const hashtag = this.props.filters.text;
    if (this.props.filters.sortBy === "hashtag") {
    }
    console.log("deletes all of the hashtag links");
  };

  onDatesChange = ({ startDate, endDate }) => {
    this.props.setStartDate(startDate);
    this.props.setEndDate(endDate);
  };
  onFocusChange = (calendarFocused) => {
    this.setState(() => ({ calendarFocused }));
  };

  onTextChange = (e) => {
    console.log("e.target.value=" + e.target.value);

    if (this.props.filters.sortBy === "date") {
      window.localStorage.setItem("searchLinks1", e.target.value);
      window.localStorage.setItem("searchLinks2", "");
      window.localStorage.setItem("searchLinks3", "");
      window.localStorage.setItem("searchLinks4", "");
    } else if (this.props.filters.sortBy === "description") {
      window.localStorage.setItem("searchLinks1", "");
      window.localStorage.setItem("searchLinks2", e.target.value);
      window.localStorage.setItem("searchLinks3", "");
      window.localStorage.setItem("searchLinks4", "");
    } else if (this.props.filters.sortBy === "hashtag") {
      window.localStorage.setItem("searchLinks1", "");
      window.localStorage.setItem("searchLinks2", "");
      window.localStorage.setItem("searchLinks3", e.target.value);
      window.localStorage.setItem("searchLinks4", "");
    } else if (this.props.filters.sortBy === "notetext") {
      window.localStorage.setItem("searchLinks1", "");
      window.localStorage.setItem("searchLinks2", "");
      window.localStorage.setItem("searchLinks3", "");
      window.localStorage.setItem("searchLinks4", e.target.value);
    } else {
    }

    if (this.props.filters.sortBy === "hashtag") {
      if (
        e.target.value.trim().length === 1 &&
        e.target.value.trim().match(/^[ -~]$/) &&
        e.target.value.trim() === "#"
      ) {
        let v = "";
        if (!!e.target.value === false) v = "";
        else v = e.target.value.trim();
        this.props.setTextFilter(v);
      } else if (e.target.value.trim().length > 1) {
        let v = "";
        if (!!e.target.value === false) v = "";
        else v = e.target.value.trim();
        this.props.setTextFilter(v);
      }
    } else {
      let v = "";
      if (!!e.target.value === false) v = "";
      else v = e.target.value;
      this.props.setTextFilter(v);
    }
  };

  onFolderChange = (e) => {
    console.log("onFolderChange, e.target.value=" + e.target.value);
    //alert( "e.target.value="+e.target.value)
    this.props.setTextFilter(e.target.value);

    if (this.myRef.current) this.myRef.current.focus();
    window.localStorage.setItem("sortBy", "folder");
    //this.props.setTextFilter(e.target.value);
    this.setState({ sortBy: "folder" });

    this.props.sortByFolder();
  };

  onSortChange = (e) => {
    if (e.target.value === "none") return;

    const val = (
      window.document.getElementById("termid") || document.createElement("div")
    ).value.trim();
    //window.localStorage.setItem("termid", val);
    console.log("onSortChange=(), search term=, val=" + val);
    if (e.target.value === "description") {
      window.localStorage.setItem("sortBy", "description");
      this.props.setTextFilter(val);
      if (this.myRef.current) this.myRef.current.focus();
      this.setState({ sortBy: "description" });
      this.props.sortByDescription();
      //this.setState({ sortBy: "description" });
    } else if (e.target.value === "hashtag") {
      window.localStorage.setItem("sortBy", "hashtag");
      // if (val !== "" && val.charAt(0) !== "#") {
      //   alert("The search term needs to be a hashtag.");
      //   return;
      // }

      if (val === "") {
        //(window.document.getElementById("termid") || document.createElement("div")).value = "#"
        this.props.setTextFilter("#");
        //window.localStorage.setItem("termid", "#");
      } else {
        //window.localStorage.setItem("termid", val);
        this.props.setTextFilter(val);
      }
      if (this.myRef.current) this.myRef.current.focus();
      //this.props.setTextFilter("#");

      //window.localStorage.setItem("sortBy", "hashtag");
      this.setState({ sortBy: "hashtag" });
      this.props.sortByHashTag();
      //this.setState({ sortBy: "hashtag" });
    } else if (e.target.value === "notetext") {
      window.localStorage.setItem("sortBy", "notetext");
      if (this.myRef.current) this.myRef.current.focus();
      //this.props.setTextFilter("");
      this.props.setTextFilter(val);
      //window.localStorage.setItem("sortBy", "notetext");
      this.setState({ sortBy: "notetext" });
      this.props.sortByNoteText();
      //this.setState({ sortBy: "notetext" });
    } else if (e.target.value === "date") {
      window.localStorage.setItem("sortBy", "date");
      if (this.myRef.current) this.myRef.current.focus();

      this.props.setDateFilter("");

      this.setState({ sortBy: "date" });
      this.props.sortByDateText();
    } else if (e.target.value === "views") {
      window.localStorage.setItem("sortBy", "views");
      if (this.myRef.current) this.myRef.current.focus();
      //this.props.setTextFilter("");
      this.props.setTextFilter("");
      //window.localStorage.setItem("sortBy", "notetext");
      this.setState({ sortBy: "views" });
      this.props.sortByViews();
      //alert("after call to this.props.sortByViews()")
      //this.setState({ sortBy: "notetext" });
    } else if (e.target.value === "likes") {
      window.localStorage.setItem("sortBy", "likes");
      if (this.myRef.current) this.myRef.current.focus();
      //this.props.setTextFilter("");
      this.props.setTextFilter("");
      //window.localStorage.setItem("sortBy", "notetext");
      this.setState({ sortBy: "likes" });
      this.props.sortByLikes();
      //alert("after call to this.props.sortByViews()")
      //this.setState({ sortBy: "notetext" });
    } else if (e.target.value === "star") {
      window.localStorage.setItem("sortBy", "star");
      if (this.myRef.current) this.myRef.current.focus();
      //this.props.setTextFilter("");
      this.props.setTextFilter("");
      //window.localStorage.setItem("sortBy", "notetext");
      this.setState({ sortBy: "star" });
      this.props.sortByStar();
      //alert("after call to this.props.sortByViews()")
      //this.setState({ sortBy: "notetext" });
    }
  };

  extractHashtags = (text) => {
    console.log("extractHashTags, text=" + text);
    const regex = /#([a-zA-Z0-9_]+)/g;
    const hashtags = [];
    let match;

    while ((match = regex.exec(text)) !== null) {
      hashtags.push(match[0]);
    }
    console.log("hashtags=" + JSON.stringify(hashtags));
    return hashtags;
  };

  removeDuplicatesByKey(array, keyFunction) {
    const seen = new Set();
    return array.filter((item) => {
      const key = keyFunction(item);
      const duplicate = seen.has(key);
      seen.add(key);
      return !duplicate;
    });
  }

  isMobile() {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    return regex.test(navigator.userAgent);
  }

  componentDidMount() {
    //this.props.abc(3);
    //console.log("3, this.props.abcref=" + JSON.stringify(this.props.abcref));
    console.log("HASHTAG componentDidMount CALLED");

    const params = new URLSearchParams(window.location.search);
    const readonly = params.get("x") === "readonly";

    const uid = this.props.uid || this.props.auth.uid || demoUid;

    this.props.startSetHashtagsOnly(uid, readonly);

    console.log("HASHTAG componentDidMount CALLED done");

    console.log(
      "LinkListFilter.js, this.props.theuserscount.userscount=" +
        this.props.theuserscount.userscount,
    );
    let x3 = { userscount: this.props.theuserscount.userscount };
    console.log(
      "LinkListFilters.js, componentDidMount, this.props.auth.uid=" +
        this.props.auth.uid,
    );

    //if (true) this.props.incrementUsersClickCount(x3);

    //this.props.setTheHashTagDivHeight(this.state.height);
    const morehashtags = window.localStorage.getItem("morehashtags");

    try {
      const term = (
        window.document.getElementById("termid") ||
        document.createElement("div")
      ).value.trim();
      //const term = window.localStorage.getItem("termid");
      if (term !== "" && term.charAt(0) === "#") {
        this.setState({ sortBy: "hashtag" });
        (
          window.document.querySelector("#buttonid2") ||
          document.createElement("div")
        ).click(); //only fills the display, it does not start auto scroll
      } else if (term === "" || term.charAt(0) !== "#") {
        this.setState({ sortBy: "description" });
        //handleStartScroll()
        (
          window.document.querySelector("#buttonid2") ||
          document.createElement("div")
        ).click(); //only fills the display, it does not start auto scroll
      }
      //window.scrollTo(0,0)
    } catch (e) {
      //alert("componentDidMount,e="+e)
    }
  }

  componentWillUnmount() {}

  componentDidUpdate(prevProps) {}

  updateHeight = () => {
    const height = this.elementRef.current.offsetHeight;
    console.log("2 OOOOOOOOOOOOOOOOOOOOO height=" + height);
    this.setState({ height });
  };

  setit = (value, event) => {
    console.log("in setit, value=" + value);
    if (!!event === true) event.preventDefault();
    console.log("setIt, 3333333333333333333333333 value=" + value);

    this.props.sortByDescription();
    //this.props.sortByHashTag();

    this.props.setTextFilter(value);

    //window.localStorage.setItem("sortBy", "hashtag");
    window.localStorage.setItem("sortBy", "description");
    //window.localStorage.setItem("sortBy", "hashtag");

    window.localStorage.setItem("searchLinks3", value);

    this.props.rerenderit();
  };

  // setit2 = (link, product) => {
  //   //if (!!event === true) event.preventDefault();
  //   console.log("setIt2, 3333333333333333333333333 link=" + link);
  //   console.log("setIt2, 3333333333333333333333333 product=" + product);

  //   (window.document.getElementById("termid") || document.createElement("div")).value = product
  //   //setSearchText(product);
  //   // this.props.sortByDescription();
  //   this.props.setTextFilter(product);
  //   //this.props.sortByDescription();
  //   this.props.sortByProductsAlpha()
  //   //setSortBy("productsalpha")
  //   //window.localStorage.setItem("sortBy", "hashtag");
  //   window.localStorage.setItem("sortBy", "description");
  //   window.localStorage.setItem("searchLinks3", product);

  //   this.props.rerenderit();
  // };

  refreshIt = () => {
    //window.location.reload();
    window.location.href = baseUrl + "?signup=signup";
  };

  handleCheckboxShow = (event) => {
    this.setState({ isToggled: !this.state.isToggled });
    console.log("show dd");
  };

  search = () => {
    //alert("search")
    console.log("1 search");

    let term;

    //const sortBy = window.localStorage.getItem("sortBy");
    var select = document.getElementById("mode");
    // alert("select="+select)
    //var selectedValue = (select && select.selectedIndex >= 0 && select.options[select.selectedIndex] ? select.options[select.selectedIndex].value : "");
    var selectedValue;
    if (window.localStorage.getItem("sortBy") !== "")
      selectedValue = window.localStorage.getItem("sortBy");
    else
      selectedValue =
        select &&
        select.selectedIndex >= 0 &&
        select.options[select.selectedIndex]
          ? select.options[select.selectedIndex].value
          : "";
    //alert("2 selectedValue="+selectedValue+", term="+term)
    console.log("search = () => {, selectedValue=" + selectedValue);
    term = (
      window.document.getElementById("termid") || document.createElement("div")
    ).value.trim();
    //alert("selectedValue="+selectedValue+", term="+term)
    window.localStorage.setItem("termid", term);
    this.props.setTextFilter(term);

    if (
      selectedValue === "hashtag" &&
      // && sortBy === "hashtag"
      this.props.filters.sortBy === "hashtag"
    ) {
      // if (term !== "" && term.charAt(0) !== "#") {
      //   alert("The search term needs to be a hashtag.");
      //   return;
      // }

      if (term === "") {
        (
          window.document.getElementById("termid") ||
          document.createElement("div")
        ).value = "#";
        window.localStorage.setItem("termid", "#");
        this.props.setTextFilter("#");
      } else {
        window.localStorage.setItem("termid", term);
        this.props.setTextFilter(term);
      }
    }
    //else if (
    //   selectedValue === "views" &&
    //   // && sortBy === "hashtag"
    //   this.props.filters.sortBy === "views"
    // ) {
    //   window.localStorage.setItem("termid", "");
    //     this.props.setTextFilter("");
    // }
  };

  render() {
    return (
      <div>
        {console.log("REDUX HASHTAGS LENGTH =", this.props.hashtags.length)}
        <ErrorBoundry>
          <ExpandableArray
            auth={this.props.auth}
            isinfinitescroll={this.props.isinfinitescroll}
            stopScrolling2={this.props.stopScrolling2}
            scrollInterval2={this.props.scrollInterval2}
            mappedDataShort={this.props.hashtags}
            mappedDataLong={this.state.mappedDataLong}
            maxLength={this.SHORT_HASHTAG_LENGTH}
            ref1={this.elementRef}
            morehashtags={this.state.morehashtags}
            setit={this.setit}
            //setit2={this.setit2}
            theplan={this.props.theplan}
            plan={this.props.theplan.plan}
            newspaper={this.state.newspaper}
            signup={this.props.signup.signup}
            //uid={this.props.auth.uid}
            uid={this.props.uid || this.props.auth.uid}
            links={this.props.links}
            b={this.props.b}
            setTextFilter={this.props.setTextFilter}
            sortByDescription={this.props.sortByDescription}
            sortByHashTag={this.props.sortByHashTag}
            sortByNoteText={this.props.sortByNoteText}
            sortByDateText={this.props.sortByDateText}
            sortByViews={this.props.sortByViews}
            sortByLikes={this.props.sortByLikes}
            sortByStar={this.props.sortByStar}
            sortByAds={this.props.sortByAds}
            sortByAdsAlpha={this.props.sortByAdsAlpha}
            sortByProductsAlpha={this.props.sortByProductsAlpha}
            sortByPublicLinks={this.props.sortByPublicLinks}
            sortByPrivateLinks={this.props.sortByPrivateLinks}
            filters={this.props.filters}
            userscount={this.props.theuserscount.userscount}
            signupcount={this.props.thesignupcount.signupcount}
            userscounti={this.props.theuserscounti.userscounti}
            totalloggedout={this.props.thetotalloggedout.totalloggedout}
            users={this.props.users}
            following={this.props.following}
            follower={this.props.follower}
            newfollowinglinks={this.props.newfollowinglinks}
            bookmarks={this.props.bookmarks}
            startSetFollowing={this.props.startSetFollowing}
            startSetFollower={this.props.startSetFollower}
            startSetHashtagsOnly={this.props.startSetHashtagsOnly}
          />
        </ErrorBoundry>
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  isinfinitescroll: state.isinfinitescroll,
  filters: state.filters,
  links: state.links,
  hashtags: state.hashtags,
  setit: state.setit,
  settings: state.settings,
  theplan: state.theplan,
  signup: state.signup,
  theplan: state.theplan,
  auth: state.auth,
  theuserscount: state.theuserscount,
  thesignupcount: state.thesignupcount,
  theuserscounti: state.theuserscounti,
  thetotalloggedout: state.thetotalloggedout,
  users: state.users,
  following: state.following,
  follower: state.follower,
  newfollowinglinks: state.newfollowinglinks,
});

const mapDispatchToProps = (dispatch) => ({
  setTextFilter: (text) => dispatch(setTextFilter(text)),
  sortByHashTag: () => dispatch(sortByHashTag()),
  sortByDescription: () => dispatch(sortByDescription()),
  sortByNoteText: () => dispatch(sortByNoteText()),
  sortByDateText: () => dispatch(sortByDateText()),
  sortByViews: () => dispatch(sortByViews()),
  sortByLikes: () => dispatch(sortByLikes()),
  sortByStar: () => dispatch(sortByStar()),
  sortByFolder: () => dispatch(sortByFolder()),
  sortByDate: () => dispatch(sortByDate()),
  setStartDate: (startDate) => dispatch(setStartDate(startDate)),
  setEndDate: (endDate) => dispatch(setEndDate(endDate)),
  incrementUsersClickCount: (data) => dispatch(incrementUsersClickCount(data)),
  sortByAds: () => dispatch(sortByAds()),
  sortByAdsAlpha: () => dispatch(sortByAdsAlpha()),
  sortByProductsAlpha: () => dispatch(sortByProductsAlpha()),
  sortByPublicLinks: () => dispatch(sortByPublicLinks()),
  sortByPrivateLinks: () => dispatch(sortByPrivateLinks()),
  startSetFollowing: (data) => dispatch(startSetFollowing(data)),
  startSetFollower: (data) => dispatch(startSetFollower(data)),
  startSetHashtagsOnly: (uid, publicOnly) =>
    dispatch(startSetHashtagsOnly(uid, publicOnly)),

  //setFrommenu:(data) => dispatch(setFrommenu(data))
  // incrementHandleToggle3: (data) => dispatch(incrementHandleToggle3(data)),
  // decrementHandleToggle3: (data) => dispatch(decrementHandleToggle3(data)),
});

export default connect(mapStateToProps, mapDispatchToProps)(LinkListFilters);