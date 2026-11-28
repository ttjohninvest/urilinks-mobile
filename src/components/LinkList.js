const LIST_ALL_PUBLIC_LINKS = false; //I commented the code out to fix the space between alignment
const LIST_ALL_PUBLIC_LINKS_PEOPLE = false; //I commented the code out to fix the space between alignment
const DISPLAY_THIS_MANY_LINKS = 400;
import React, { useState, useEffect, useRef } from "react";
import { connect, useSelector } from "react-redux";
import firebase from "firebase/app";
import StickyFixed from "./StickyFixed";

import InfiniteScrollNewDescription from "./InfiniteScrollNewDescription"; //search by link text from the whole list of links
import InfiniteScrollNewNoteText from "./InfiniteScrollNewNoteText"; //search by link text from the whole list of links
import InfiniteScrollNewHashTag from "./InfiniteScrollNewHashTag"; //search by link text from the whole list of links
import InfiniteScrollNewDateandTime from "./InfiniteScrollNewDateandTime";
import InfiniteScrollNewSortByViews from "./InfiniteScrollNewSortByViews";
import InfiniteScrollNewSortByLikes from "./InfiniteScrollNewSortByLikes";
import InfiniteScrollNewSortByTopTen from "./InfiniteScrollNewSortByTopTen";
import InfiniteScrollNewSortByAdsAffiliateLinkPresent from "./InfiniteScrollNewSortByAdsAffiliateLinkPresent";
import InfiniteScrollNewSortByAdsAlpha from "./InfiniteScrollNewSortByAdsAlpha";
import InfiniteScrollNewSortByProductsAlpha from "./InfiniteScrollNewSortByProductsAlpha";

import InfiniteScrollNew from "./InfiniteScrollNew"; //using whole list of links

import MyInfiniteScroll from "./MyInfiniteScroll";
import MyInfiniteScroll2 from "./MyInfiniteScroll2";
import MyInfiniteScroll4 from "./MyInfiniteScroll4";
import { startRemoveLink, removeLink } from "../actions/links";
import { Link } from "react-router-dom";
import numeral from "numeral";
//import cathedral from "../assets/images/cathedral-mehmet-turgut-kirkgoz-1.png";
import selectLinksTotal from "../selectors/links-total";
import LinkListItem from "./LinkListItem";


import selectLinks from "../selectors/links";
import selectLinks2 from "../selectors/links2";

import LinksSummary from "./LinksSummary";
import AddLinkPage from "./AddlinkPage";
//import printerImage from "../assets/images/printer_image.png";
import { v4 } from "uuid";
import LoadingPage from "./LoadingPage";
import StorageSizes from "./StorageSizes";
import { setIsInfinitescroll } from "./../actions/isinfinitescroll";
import InfiniteScrollNewLinksShowPublicOrPrivate from "./InfiniteScrollNewLinksShowPublicOrPrivate";

// const params = new URLSearchParams(window.location.search);
// const rt = params.get("x");
// const z = params.get("z");
// const z2 = params.get("z2");
// const linkid = params.get("p");

export const LinkList = (props) => {
  console.log("ENTERED LinkList");

  console.log("REDUX AUTH OBJECT =", JSON.stringify(props.auth));

  const params = new URLSearchParams(window.location.search);
const rt = params.get("x");
const z = params.get("z");
const z2 = params.get("z2");
const linkid = params.get("p");

  console.log(
  "FIREBASE CURRENT USER =",
  firebase.auth().currentUser
    ? firebase.auth().currentUser.uid
    : "No Firebase user"
);

  console.log("DEBUG AUTH UID =", props.auth.uid);
console.log("DEBUG VIEWED UID =", props.uid);
console.log("DEBUG URL =", window.location.href);

  console.log("LINKLIST HASHTAG SEARCH =", JSON.stringify({
  uid: props.uid,
  uid2: props.uid2,
  searchText: props.searchText,
  theSortBy: props.theSortBy,
  dosearch: props.dosearch,
}));

  
  //console.log("LATEST SOURCE FILE TEST");
  console.log(
    "top LinkList.js, LinkList(), props.allLinksVisibility=" +
      props.allLinksVisibility,
  );
  const thelinks = [
    { id: 1, text: "hello 1" },
    { id: 2, text: "hello 2" },
    { id: 3, text: "hello 3" },
  ];
  const [selectedOption, setSelectedOption] = useState("option1");
    console.log("LINKLIST RENDER CONDITIONS =", JSON.stringify( {
  isinfinitescroll: props.isinfinitescroll.isinfinitescroll,
  dosearch: props.dosearch,
  theSortBy: props.theSortBy,
  selectedOption: selectedOption
}));
  const [deleteData, setDeleteData] = useState([]);
  const [first, setFirst] = useState(0);
  const [key, setKey] = useState(v4());
  const [showComponent, setShowComponent] = useState(false);
  const [bgcolor1, setBgcolor1] = useState("#b87333"); 
  const [bgcolor2, setBgcolor2] = useState("#db5705");
  const [bgcolor3, setBgcolor3] = useState("#db5705");
  const [themax, setThemax] = useState(0);
  const [maximum, setMaximum] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  //const [linksCount, setLinksCount] = useState(0);
  const [linksCount, setLinksCount] = useState(props.linksCount);
  console.log("LinkList.js, const [linksCount, linksCount="+linksCount)
  const [links, setLinks] = useState([]);
  //const [allLinksVisibility, setAllLinksVisibility] = useState("");
  const [allLinksVisibility, setAllLinksVisibility] = useState("");







console.log(
  "FIREBASE AUTH UID =",
  firebase.auth().currentUser
    ? firebase.auth().currentUser.uid
    : "No authenticated user"
);


firebase.auth().onAuthStateChanged((user) => {
  console.log(
    "LINKLIST AUTH STATE CHANGED UID =",
    user ? user.uid : "No authenticated user"
  );
});




  console.log(
    "top LinkList.js, LinkList(), after const [allLinksVisibility, set...,  allLinksVisibility=" +
      allLinksVisibility,
  );
  const [linksRefresh, setLinksRefresh] = useState(0);

  // const [selectedLinkIds, setSelectedLinkIds] = useState([]);

  const linkWord = props.linkCount === 1 ? "Uri/Url Link" : "Uri/Url Links";
  const formattedLinksTotal = numeral(props.linksTotal / 100).format("$0,0.00");
  //  const [loading, setLoading] = useState(true)
  //  const [mappedData, setMappedData] = useState([])

  const myRef = useRef();
  const bottomElementRef = useRef();
  const scrollContainerRef = useRef(null);

  // const makeAllLinksPublicA = () => {
  //   const user = firebase.auth().currentUser && firebase.auth().currentUser;

  //   if (!user) {
  //     return;
  //   }

  //   const linksRef = firebase.database().ref("users/" + user.uid + "/links");

  //   linksRef
  //     .once("value")
  //     .then((snapshot) => {
  //       const updates = {};

  //       snapshot.forEach((childSnapshot) => {
  //         updates[childSnapshot.key + "/showpublic"] = 1;
  //       });

  //       return linksRef.update(updates);
  //     })
  //     .then(() => {
  //       setAllLinksVisibility("public");

  //       //sessionStorage.clear();

  //       if (props.clearVisibilityCache) {
  //         props.clearVisibilityCache();
  //       }
  //     });
  // };

  // const makeAllLinksPrivateA = () => {
  //   const user = firebase.auth().currentUser && firebase.auth().currentUser;

  //   if (!user) {
  //     return;
  //   }

  //   const linksRef = firebase.database().ref("users/" + user.uid + "/links");

  //   linksRef
  //     .once("value")
  //     .then((snapshot) => {
  //       const updates = {};

  //       snapshot.forEach((childSnapshot) => {
  //         updates[childSnapshot.key + "/showpublic"] = 0;
  //       });

  //       return linksRef.update(updates);
  //     })
  //     .then(() => {
  //       setAllLinksVisibility("private");

  //       //sessionStorage.clear();

  //       if (props.clearVisibilityCache) {
  //         props.clearVisibilityCache();
  //       }
  //     });
  // };

  // const makeAllLinksPublic = () => {
  //   const uid = firebase.auth().currentUser && firebase.auth().currentUser.uid;

  //   if (!uid) {
  //     return;
  //   }

  //   const linksRef = firebase.database().ref("users/" + uid + "/links");

  //   linksRef
  //     .once("value")
  //     .then((snapshot) => {
  //       const updates = {};

  //       snapshot.forEach((childSnapshot) => {
  //         const id = childSnapshot.key;

  //         updates[id + "/showpublic"] = 1;
  //       });

  //       return linksRef.update(updates);
  //     })
  //     .then(() => {
  //       setAllLinksVisibility("public");

  //       if (props.clearVisibilityCache) {
  //         props.clearVisibilityCache();
  //       }
  //     });
  // };

  // const makeAllLinksPrivate = () => {
  //   const uid = firebase.auth().currentUser && firebase.auth().currentUser.uid;

  //   if (!uid) {
  //     return;
  //   }

  //   const linksRef = firebase.database().ref("users/" + uid + "/links");

  //   linksRef
  //     .once("value")
  //     .then((snapshot) => {
  //       const updates = {};

  //       snapshot.forEach((childSnapshot) => {
  //         const id = childSnapshot.key;

  //         updates[id + "/showpublic"] = 0;
  //       });

  //       return linksRef.update(updates);
  //     })
  //     .then(() => {
  //       setAllLinksVisibility("private");

  //       if (props.clearVisibilityCache) {
  //         props.clearVisibilityCache();
  //       }
  //     });
  // };

  //const [linksCount, setLinksCount] = useState(0);

  // const handleSelectLink = (id, checked) => {
  //   //alert("handleSelectedLink, id="+id)
  //   //alert("handleSelectedLink, checked="+checked)
  //   if (checked) {
  //     setSelectedLinkIds((oldIds) => [...oldIds, id]);
  //   } else {
  //     setSelectedLinkIds((oldIds) => oldIds.filter((linkId) => linkId !== id));
  //   }
  // };

  //this code updates linksCount everytime a new link is added to firebase realtime database

















useEffect(() => {
  if (!props.auth || !props.auth.uid) {
    console.log("Waiting for Redux authentication UID");
    return;
  }

  console.log("AUTH UID READY =", props.auth.uid);


}, [props.auth && props.auth.uid]);










  useEffect(() => {
    
    // if (!props.auth.uid) {
    //   setLinksCount(0);
    //   return;
    // }

    const viewedUid = props.uid || props.uid2 || props.auth.uid;

    if (!viewedUid) {
      setLinksCount(0);
      return;
    }

    const linksRef = firebase
      .database()
      .ref("users/" + viewedUid  + "/links");

    const handleValue = (snapshot) => {

      console.log("LINK COUNT DATABASE PATH =", linksRef.toString());
      console.log("LINK COUNT EXISTS =", snapshot.exists());
      console.log("LINK COUNT =", snapshot.numChildren());

      setLinksCount(snapshot.numChildren());
    };

    linksRef.on("value", handleValue);

    return () => {
      linksRef.off("value", handleValue);
    };
  }, [props.uid, props.uid2, props.auth.uid]);

  useEffect(() => {
    setAllLinksVisibility(props.allLinksVisibility);
  }, [props.allLinksVisibility]);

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

  const updateCachedShowPublic = (linkId, showpublic) => {
    const updateValue = (value) => {
      if (Array.isArray(value)) {
        return value.map((item) => updateValue(item));
      }

      if (value && typeof value === "object") {
        const updatedObject = { ...value };

        if (value.id === linkId || value.linkid === linkId) {
          console.log("Updating cached star:", linkId, showpublic);

          updatedObject.showpublic = showpublic;
        }

        Object.keys(updatedObject).forEach((property) => {
          updatedObject[property] = updateValue(updatedObject[property]);
        });

        return updatedObject;
      }

      return value;
    };

    Object.keys(sessionStorage).forEach((key) => {
      const rawValue = sessionStorage.getItem(key);

      if (!rawValue) return;

      try {
        const parsedValue = JSON.parse(rawValue);

        const updatedValue = updateValue(parsedValue);

        sessionStorage.setItem(key, JSON.stringify(updatedValue));
      } catch (error) {
        // Ignore sessionStorage values that are not JSON.
      }
    });
  };

  const clearLinksCache = () => {
    Object.keys(sessionStorage).forEach((key) => {
      if (key.startsWith("urilinks|")) {
        sessionStorage.removeItem(key);
      }
    });
  };

  const makeAllLinksPublicA = () => {
    //const user = firebase.auth().currentUser && firebase.auth().currentUser;

    // if (!user) {
    //   return;
    // }

    let a = confirm("Are you sure you want to make all of your links public?");
    if (a === true) {
      console.log("top, makeAllLinksPublicA(), refreshing links");

      const linksRef = firebase
        .database()
        .ref("users/" + props.auth.uid + "/links");

      linksRef
        .once("value")
        .then((snapshot) => {
          const updates = {};

          snapshot.forEach((childSnapshot) => {
            const id = childSnapshot.key;

            updates[id + "/showpublic"] = 1;
          });

          return linksRef.update(updates);
        })
        .then(() => {
          setAllLinksVisibility("showpublic");

          props.onSortChange({
            target: {
              //value: "showpublic",
              value:"alllinks"
            },
          });

          if (props.clearVisibilityCache) {
            props.clearVisibilityCache();
          }

          clearLinksCache();

          console.log("bottom, makeAllLinksPublicA(), refreshing links");
          setLinksRefresh((x) => x + 1);
        });
    } else {
      alert("Canceled");
    }
  };

  const makeAllLinksPrivateA = () => {
    // const user = firebase.auth().currentUser && firebase.auth().currentUser;

    // if (!user) {
    //   return;
    // }

    let a = confirm("Are you sure you want to make all of your links private?");
    if (a === true) {
      console.log("top, makeAllLinksPrivateA(), refreshing links");

      const linksRef = firebase
        .database()
        .ref("users/" + props.auth.uid + "/links");

      linksRef
        .once("value")
        .then((snapshot) => {
          const updates = {};

          snapshot.forEach((childSnapshot) => {
            const id = childSnapshot.key;

            updates[id + "/showpublic"] = 0;
          });

          return linksRef.update(updates);
        })
        .then(() => {
          setAllLinksVisibility("showprivate");

          props.onSortChange({
            target: {
              //value: "showprivate",
              value:"alllinks",
            },
          });

          if (props.clearVisibilityCache) {
            props.clearVisibilityCache();
          }

          clearLinksCache();

          console.log("bottom, makeAllLinksPrivateA(), refreshing links");
          setLinksRefresh((x) => x + 1);
        });
    } else {
      alert("Canceled");
    }
  };

  const getTotalCount = async () => {
    const snapshot = await firebase
      .database()
      .ref(`users/${props.auth.uid}/links`)
      .once("value");

    const count = snapshot.numChildren();
    console.log("LinkList.js, getTotalCount(), count=" + count);
    setTotalCount(count);

    return count;
  };

  useEffect(() => {
    getTotalCount();
  }, []);

  useEffect(() => {
    let x = getPlanMax();
    setThemax(x);
    //window.scrollTo(0,0)
    // !!document.querySelector("#ls2") &&
    //   document.querySelector("#ls2").scrollIntoView({
    //     behavior: "smooth",
    //   });
  }, []);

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
  }, []);

  //   useEffect(() => {
  //      const processedData = props.links.map((item,index) => ({
  //         id:item.id,
  //         link:item.link,
  //         index:index
  //       }));

  //       // Set the processed data and turn off loading
  //       setMappedData(processedData);
  //       setLoading(false);

  //   }, [props.links]); // Empty dependency array ensures this runs once

  // useEffect(() => {
  //   window.onbeforeunload = null;
  // }, [items]);

  //  scrollUp = () => {
  //   !!document.querySelector("#top") &&
  //     document.querySelector("#top").scrollIntoView({
  //       behavior: "smooth",
  //     });
  // };

  //   const startScrollingUp2 = () => {
  //      try {
  //     if(!!buttonRef2===true)
  //     buttonRef2.current.click();
  //    } catch(error) {
  //     console.log("error="+error)
  //   }
  //     // Prevent multiple intervals
  //     if (scrollInterval2.current) return;

  //     scrollInterval2.current = setInterval(() => {

  //       try {
  //         if(!!document.getElementById("ls2")===true)
  //  document.getElementById("ls2").scrollBy({
  //         top: 1, // Scroll 1 pixel each time
  //         left: 0,
  //         behavior: "auto",
  //       });
  //       } catch(error) {
  //         console.log("error="+error)
  //       }

  //       //console.log(document.getElementById("ls2").scrollTop +
  //       //    document.getElementById("ls2").clientHeight)
  //       //console.log(document.getElementById("ls2").scrollHeight)
  //       if(!!document.getElementById("ls2")===true)
  //       if (
  //         document.getElementById("ls2").scrollTop +
  //           document.getElementById("ls2").clientHeight >=
  //         (document.getElementById("ls2").scrollHeight-2 ||  document.getElementById("ls2").scrollHeight+2)
  //       ) {

  //         try {
  //     if(!!buttonRef2===true)
  //     buttonRef2.current.click();
  //    } catch(error) {
  //     console.log("error="+error)
  //   }
  //        try {
  //        if(!!scrolldownref===true) //auto scroll in the other direction
  //         scrolldownref.current.click()
  //        } catch(error) {
  //         console.log("error="+error)
  //        }

  //       }
  //     }, 20); // Every 20 milliseconds

  //   };

  //   const stopScrolling2 = () => {
  //     clearInterval(scrollInterval2.current);
  //     scrollInterval2.current = null;
  //   };

  //   const startScrollingDown2 = () => {
  //     try {
  //     if(!!buttonRef2===true)
  //     buttonRef2.current.click();
  //    } catch(error) {
  //     console.log("error="+error)
  //   }
  //     // Prevent multiple intervals
  //     if (scrollInterval2.current) return;

  //     scrollInterval2.current = setInterval(() => {
  //         try {
  //        if(!!document.getElementById("ls2")===true) //auto scroll in the other direction
  //          document.getElementById("ls2").scrollBy({
  //         top: -1, // Scroll 1 pixel each time
  //         left: 0,
  //         behavior: "auto",
  //       });
  //        } catch(error) {
  //         console.log("error="+error)
  //        }

  //       // Stop automatically when reaching the top
  //       if(!!document.getElementById("ls2")===true)
  //       if (document.getElementById("ls2").scrollTop === 0 || document.getElementById("ls2").scrollTop <= 2) {
  //         try {
  //     if(!!buttonRef2===true)
  //     buttonRef2.current.click();
  //    } catch(error) {
  //     console.log("error="+error)
  //   }

  //    try {
  //        if(!!scrollupref===true) //auto scroll in the other direction
  //           if(!!scrollupref===true) //auto scroll in the other direction
  //         scrollupref.current.click()
  //        } catch(error) {
  //         console.log("error="+error)
  //        }

  //         //stopScrolling();
  //       }
  //     }, 20); // Every 20 milliseconds

  //   };

  const handleClick = (event) => {
    event.preventDefault();
    //adlinkid
    //document.getElementById('adlinkid').classList.add('pointereventsnone');
    setShowComponent(true);
  };

  useEffect(() => {
    const option = window.localStorage.getItem("whichOption");
    if (option) {
      if (option === "option1" || option === "option2") setFirst(0);
      else if (option === "option3") setFirst(1);
      else if (option === "option4") setFirst(2);
      else setFirst(0);
      setSelectedOption(option);
    }
  }, []);

  useEffect(() => {
    // console.log("A,props.links="+props.links.count)
    // console.log("A,props.links2="+props.links2.count)
    const element = myRef.current;

    if (element) {
      element.addEventListener("click", handleOptionChange);

      // Cleanup function to remove the event listener
      return () => {
        element.removeEventListener("click", handleOptionChange);
      };
    }
  }, []);

  const handleOptionChange = (event) => {
    console.log("handleOptionChange, event.target.value=" + event.target.value);
    setSelectedOption(event.target.value);

    if (event.target.value === "option1") {
      window.localStorage.setItem("whichOption", "option1");
      setFirst(0);
      setBgcolor1("#b87333");
      setBgcolor2("#db5705");
      setBgcolor3("#db5705");

      props.av(1);
    } else if (event.target.value === "option2") {
      window.localStorage.setItem("whichOption", "option2");
      setFirst(0);
    } else if (event.target.value === "option3") {
      window.localStorage.setItem("whichOption", "option3");
      setFirst(1);
      console.log("1 LinkList, option3");
      console.log("an1=" + props.an1);
      console.log("props.b=" + props.b);
      setBgcolor1("#db5705");
      setBgcolor2("#b87333");
      setBgcolor3("#db5705");
      props.av(0);
    } else if (event.target.value === "option4") {
      window.localStorage.setItem("whichOption", "option4");
      setFirst(2);
      setBgcolor1("#db5705");
      setBgcolor2("#db5705");
      setBgcolor3("#b87333");
      setKey(v4()); //this causes a refresh if the People button is pressed again
      props.av(0);
    } else window.localStorage.setItem("whichOption", "option1");
  };

  function isMobile() {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
    return regex.test(navigator.userAgent);
  }

  // if(selectedOption === "option1" && loading===true) {
  //   return <LoadingPage />
  // }
  //

  const goTolinkid = () => {
    if (linkid !== null) {
      props.stopScrolling2();
      window.scrollTo(0, 0);

      const linkElement = document.querySelector("#" + linkid);
      if (linkElement) {
        linkElement.scrollIntoView({
          behavior: "smooth",
        });
      }

      //params.delete("p");
      window.scrollTo(0, window.scrollY); //without this statement, it will put the link near the top with the scroll control buttons
    }
  };

  useEffect(() => {
    console.log("AAAAA,z=" + z);
    console.log("AAAAA,z2=" + z2);
    console.log("AAAAA,linkid=" + linkid);

    //   if (z2 === "1") {

    //    console.log("in z2===2, linkid="+linkid)
    // if(!!document.querySelector("#"+linkid)) {
    //      console.log("!!document.querySelector('#'+linkid) was TRUE")
    //      goTolinkid()
    //       } else {
    //         console.log("!!document.querySelector('#'+linkid) was FALSE")
    //       }
    //     } else {
    if (z !== "1") {
      //starts automatic scrolling or auto scroll
      //props.stopScrolling2() //just in case someone clicked the scrollUp button before the 8second delay was up
      //check here to see if scroll has started because the user clicked the scollup or scrolldn button
      props.handleStartScroll(props.scrollupref.current);
    }
    // }
  }, []);

  // const deleteSelectedLinks = () => {
  //    console.log("deleteSelectedLinks(), selectedLinkIds=", JSON.stringify(selectedLinkIds));
  //    console.log("deleteSelectedLinks(), props.auth.uid="+props.auth.uid)
  //   //alert("in deleteSelectedLinks");
  //   //const user = firebase.auth().currentUser;

  //   if(selectedLinkIds.length > 0) {
  //   const v = confirm("Is it ok to delete the selected links?")
  //   if(v===true) {
  //   if (!props.auth.uid) {
  //     return;
  //   }

  //   const updates = {};

  //   selectedLinkIds.forEach((id) => {
  //     updates[id] = null;
  //   });

  //   firebase
  //     .database()
  //     .ref("users/" + props.auth.uid + "/links")
  //     .update(updates)
  //     .then(() => {
  //       setSelectedLinkIds([]);

  //       setLinks((oldLinks) =>
  //         oldLinks.filter((item) => !selectedLinkIds.includes(item.id)),
  //       );
  //       alert("deleted the selected links")
  //     })
  //     .catch((error) => {
  //       console.log("Error deleting selected links:", error);
  //       alert("did not delete the selected links")
  //     });
  //   }
  //   } else {
  //     alert("no links selected to delete")
  //   }
  // };

  // const deleteSelectedLinks = () => {
  //   console.log(
  //     "deleteSelectedLinks(), selectedLinkIds=",
  //     JSON.stringify(selectedLinkIds),
  //   );

  //   console.log("deleteSelectedLinks(), props.auth.uid=" + props.auth.uid);

  //   if (selectedLinkIds.length > 0) {
  //     const v = confirm("Is it ok to delete the selected links?");

  //     if (v === true) {
  //       if (!props.auth) {
  //         return;
  //       }

  //       const updates = {};

  //       selectedLinkIds.forEach((id) => {
  //         updates[id] = null;
  //       });

  //       firebase
  //         .database()
  //         .ref("users/" + props.auth.uid + "/links")
  //         .update(updates)
  //         .then(() => {
  //           console.log("deleted selected links from Firebase");

  //           //sessionStorage.clear();
  //           clearLinksCache()

  //           setSelectedLinkIds([]);

  //           setLinks((oldLinks) =>
  //             oldLinks.filter((item) => !selectedLinkIds.includes(item.id)),
  //           );

  //           setLinksRefresh((oldValue) => oldValue + 1);

  //           alert("deleted the selected links");
  //         })
  //         .catch((error) => {
  //           console.log("Error deleting selected links:", error);

  //           alert("did not delete the selected links");
  //         });
  //     }
  //   } else {
  //     alert("no links selected to delete");
  //   }
  // };

  //   const deleteAllLinks = () => {
  //   //const user = firebase.auth().currentUser;

  //   if (!props.auth) {
  //     return;
  //   }

  //   const v = confirm("Is it ok to delete all links?");

  //   if (v === true) {
  //     firebase
  //       .database()
  //       .ref("users/" + props.auth.uid + "/links")
  //       .remove()
  //       .then(() => {
  //         //sessionStorage.clear()
  //         clearLinksCache()
  //         setSelectedLinkIds([]);
  //         setLinksRefresh((oldValue) => oldValue + 1);
  //         //alert("All links deleted.");

  //       })
  //       .catch((error) => {
  //         console.log("Error deleting links:", error);
  //       });
  //   }
  // };

  console.log("LinkList.js, props.dosearch=" + props.dosearch);

  console.log("LinkList.js, props.theSortBy=" + props.theSortBy);

  console.log("LinkList.js, linksRefresh=" + linksRefresh);

  console.log("LinkList.js, rt = " + rt);

  console.log(
    "LinkList.js, before return ( statement, allLinksVisibility=" +
      allLinksVisibility,
  );

  console.log("DESCRIPTION SEARCH DEBUG =", {
  infiniteScroll: props.isinfinitescroll.isinfinitescroll,
  dosearch: props.dosearch,
  theSortBy: props.theSortBy,
  searchText: props.searchText
});

console.log("ALL LINKS DEBUG =", JSON.stringify({
  infiniteScroll: props.isinfinitescroll.isinfinitescroll,
  dosearch: props.dosearch,
  theSortBy: props.theSortBy,
  searchText: props.searchText
}));




  return (
    <div className="">
      {isMobile() === false && (
        <div className="">
          {props.isinfinitescroll.isinfinitescroll === true 
          && 
          linksCount >= 0 && 
          (
            <div className={`tw-ml-[1rem] tw-mt-[0.5rem] ${!!props.auth.uid?'tw-mb-[0.5rem]':'tw-mb-[1rem]'} tw-mt-0 tw-mb-0`}>Links found: {linksCount}</div>
          )}
        </div>
      )}

      {
        //props.links.length > 1
        //||
        props.isinfinitescroll.isinfinitescroll === true 
        
        //&&  linksCount > 0 
        
        && (
          <div className="tw-mt-[3px]">
 {console.log("MAKE ALL LINKS PUBLIC DEBUG =", JSON.stringify({
  authUid: props.auth.uid,
  rt: rt,
  isInfiniteScroll: props.isinfinitescroll.isinfinitescroll,
  linksCount: linksCount
}))}

            {
             
            //props.signup.signup === true &&
            props.auth.uid &&
            rt !== "readonly" && 
            (
              <div
                style={{
                  display: "flex",
                  gap: "20px",
                  alignItems: "center",
                  marginLeft: "1.35rem",
                  marginBottom: "1.65rem",
                }}
              >
                <label>
                  <input
                    type="radio"
                    name="allLinksVisibility"
                    value="public"
                    //checked={props.allLinksVisibility === "showpublic" || allLinksVisibility === "showpublic"}
                    checked={allLinksVisibility === "showpublic"}
                    onChange={() =>
                      //setAllLinksVisibilityPart("public")
                      makeAllLinksPublicA()
                    }
                  />
                  &nbsp;&nbsp; Make all links public
                </label>

                <label>
                  <input
                    type="radio"
                    name="allLinksVisibility"
                    value="private"
                    //checked={props.allLinksVisibility === "showprivate" || allLinksVisibility === "showprivate"}
                    checked={allLinksVisibility === "showprivate"}
                    onChange={() =>
                      //setAllLinksVisibilityPart("private")
                      makeAllLinksPrivateA()
                    }
                  />
                  &nbsp;&nbsp; Make all links private
                </label>
              </div>
            )}

            <StickyFixed>
              <div
                className="border-red tw-ml-[1rem] margin-top-n-1u tw-flex tw-flex-row tw-flex-nowrap"
                style={{ zIndex: 99 }}
              >
            
                <div>
                  <button
                    //id="scrollup1"
                    id="upid"
                    ref={props.scrollupref}
                    title="Scroll Up"
                    onClick={props.startScrollingUp2}
                    className="tw-inline-block button-2 widthxpx1- margin-left-11-"
                    style={{ zIndex: 99 }}
                  >
                    <span>Up</span>
                  </button>
                </div>
                <div>
                  <button
                    id="dnid"
                    ref={props.scrolldownref}
                    title="Scroll Down"
                    onClick={props.startScrollingDown2}
                    className="button-2 tw-inline-block tw-ml-[1rem] widthxpx1-"
                    style={{ zIndex: 99 }}
                  >
                    <span>Dn</span>
                  </button>
                </div>
                <div>
                  <button
                    id="stopid"
                    ref={props.buttonRef2}
                    title="Stop Scroll"
                    onClick={props.stopScrolling2}
                    className="button-2 tw-inline-block tw-ml-[1rem]"
                    style={{ zIndex: 99 }}
                  >
                    <span>Stop</span>
                  </button>
                </div>
                {props.signup.signup === true ? (
                  <div className="">
                    {/* <button id="batchdelete"
                    className="tw-ml-[1rem] button-2"
                    onClick={deleteSelectedLinks}
                    title="Batch delete selected links"
                    //disabled={selectedLinkIds.length === 0}
                  >
                    Delsel
                  </button>
                   <button id="deleteall"
                    className="tw-ml-[1rem] button-2"
                    title="Delete all links"
                    onClick={deleteAllLinks}
                    //disabled={selectedLinkIds.length === 0}
                  >
                    Delall
                  </button> */}
                  </div>
                ) : (
                  <div>
                    {/* <button
                    className="tw-ml-[1rem] button-2 tw-pointer-events-none"
                    onClick={deleteSelectedLinks}
                    //disabled={selectedLinkIds.length === 0}
                  >
                    Batch delete selected links
                  </button>
                   <button
                    className="tw-ml-[1rem] button-2 tw-pointer-events-none"
                    onClick={deleteAllLinks}
                    //disabled={selectedLinkIds.length === 0}
                  >
                    Delete all links
                  </button> */}
                  </div>
                )}

                {isMobile() === true ? (
                  <div></div>
                ) : (
                  // <div className="tw-hidden tw-mt-[1rem] tw-ml-[-0.5rem] tw-mb-[1rem]">
                  //   <div><button
                  //     ref={props.scrolltotopref}
                  //     title="Click the button to begin auto scroll."
                  //     onClick={props.startScrollToTop2}
                  //     className="button-2 tw-inline-block margin-left-11- tw-w-[113px]"
                  //     style={{ zIndex: 99 }}
                  //   >
                  //     <span>ScrollToTop</span>
                  //   </button></div>
                  //   <div><button
                  //     ref={props.scrolltobottomref}
                  //     title="Click the button to begin auto scroll."
                  //     onClick={props.startScrollToBottom2}
                  //     className="button-2 tw-inline-block margin-left-11- tw-w-[113px]"
                  //     style={{ zIndex: 99 }}
                  //   >
                  //     <span>ScrollToEnd</span>
                  //   </button></div>
                  // </div>
                  <div></div>
                  // <div>
                  //   <div><button
                  //     ref={props.scrolltotopref}
                  //     title="Click the button to begin auto scroll."
                  //     onClick={props.startScrollToTop2}
                  //     className="button-2 tw-inline-block margin-left-11- tw-w-[113px]"
                  //     style={{ zIndex: 99 }}
                  //   >
                  //     <span>ScrollToTop</span>
                  //   </button></div>
                  //   <div><button
                  //     ref={props.scrolltobottomref}
                  //     title="Click the button to begin auto scroll."
                  //     onClick={props.startScrollToBottom2}
                  //     className="button-2 tw-inline-block margin-left-11- tw-w-[113px]"
                  //     style={{ zIndex: 99 }}
                  //   >
                  //     <span>ScrollToEnd</span>
                  //   </button></div>
                  // </div>
                )}
              </div>
             
                           {/*  </StickyFixed>
                          
                          </div>
                        )
                      }
                      <div id="forvideo"></div> */}


                                  </StickyFixed>

            <div id="forvideo"></div>

                      <div className="border-left-5">
                        <div id="before-link-summary-id" className="tw-mb-[1rem]"></div>

                        <div
                        //ref={scrollContainerRef}
                        >
                          {selectedOption === "option1" && (
                            <div
                              ref={scrollContainerRef}
                              id="ls2"
                              className={`${isMobile() === true ? "scrollable-div2content" : "scrollable-div1c"}`}
                              //onClick={()=>stopScrolling2()}
                            >
                              {/* {console.log("DATABASE PATH =", `users/${props.auth.uid}/links`)} */}
                              {console.log("DATABASE PATH =", `users/${props.uid?props.uid:props.uid2}/links`)}
                              {console.log("DATABASE PATH =", `users/${props.uid || props.uid2 || props.auth.uid}/links`)}
                              {console.log("VIEWED USER UID =", props.uid)}
                              {console.log("LOGGED IN UID =", props.uid2)}
                                {console.log("LINKS props.uid =", props.uid)}
                {console.log("LINKS props.uid2 =", props.uid2)}
                {console.log("LINKS props.auth.uid =", props.auth.uid)}
                              {
                              
                                props.isinfinitescroll.isinfinitescroll === true &&
                                    props.dosearch === 1 &&
                                    props.theSortBy === "description" &&
                                    typeof props.searchText === "string" &&
                                    props.searchText.trim() !== "" ? (
                                  <InfiniteScrollNewDescription
                                    key={`${props.theSortBy}-${props.searchText}`}
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    descriptionRefresh={props.descriptionRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
                                    uid={props.auth.uid}
                                  />
                                ) : props.isinfinitescroll.isinfinitescroll === true &&
                                    props.dosearch === 1 &&
                                    props.theSortBy === "notetext" &&
                                    typeof props.searchText === "string" &&
                                    props.searchText.trim() !== "" ? (
                                  <InfiniteScrollNewNoteText
                                    key={`${props.theSortBy}-${props.searchText}`}
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : props.isinfinitescroll.isinfinitescroll === true &&
                                    props.dosearch === 1 &&
                                    props.theSortBy === "hashtag" &&
                                    typeof props.searchText === "string" &&
                                    props.searchText.trim().startsWith("#") ? (
                                  <InfiniteScrollNewHashTag
                                    key={`${props.theSortBy}-${props.searchText}`}
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    //databasePath={`users/${props.auth.uid}/links`}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : props.isinfinitescroll.isinfinitescroll === true &&
                                  props.dosearch === 1 &&
                                  props.theSortBy === "date" ? (
                                  <InfiniteScrollNewDateandTime
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : props.isinfinitescroll.isinfinitescroll === true &&
                                  props.dosearch === 1 &&
                                  props.theSortBy === "views" ? (
                                  <InfiniteScrollNewSortByViews
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : props.isinfinitescroll.isinfinitescroll === true &&
                                  props.dosearch === 1 &&
                                  props.theSortBy === "likes" ? (
                                  <InfiniteScrollNewSortByLikes
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : props.isinfinitescroll.isinfinitescroll === true &&
                                  props.dosearch === 1 &&
                                  props.theSortBy === "star" ? (
                                  <InfiniteScrollNewSortByTopTen
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : props.isinfinitescroll.isinfinitescroll === true &&
                                  props.dosearch === 1 &&
                                  props.theSortBy === "ads" ? (
                                  <InfiniteScrollNewSortByAdsAffiliateLinkPresent
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : props.isinfinitescroll.isinfinitescroll === true &&
                                  props.dosearch === 1 &&
                                  props.theSortBy === "adsalpha" ? (
                                  <InfiniteScrollNewSortByAdsAlpha
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : 
                                
                                // props.isinfinitescroll.isinfinitescroll === true &&
                                //   props.dosearch === 1 &&
                                //   props.theSortBy === "productsalpha" ? (

                                // props.isinfinitescroll.isinfinitescroll === true &&
                                // props.dosearch === 1 &&
                                // props.theSortBy === "productsalpha" &&
                                // rt !== "readonly" ? (

                                    props.isinfinitescroll.isinfinitescroll === true &&
                                    props.dosearch === 1 &&
                                    props.theSortBy === "productsalpha" &&
                                    typeof props.searchText === "string" &&
                                    props.searchText.trim() !== "" ? (


                                  <InfiniteScrollNewSortByProductsAlpha
                                    key={`${props.theSortBy}-${props.searchText}`}
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : props.isinfinitescroll.isinfinitescroll === true &&
                                  props.dosearch === 1 &&
                                  props.theSortBy === "showpublic" ? (
                                  <InfiniteScrollNewLinksShowPublicOrPrivate
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    visibility={1}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : props.isinfinitescroll.isinfinitescroll === true &&
                                  props.dosearch === 1 &&
                                  props.theSortBy === "showprivate" ? (
                                  <InfiniteScrollNewLinksShowPublicOrPrivate
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    //searchText={ props.filters.text}
                                    searchText={props.searchText}
                                    theSortBy={props.theSortBy}
                                    //theSortBy = "description"
                                    onLinksCountChange={setLinksCount}
                                    visibility={0}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : 

                                props.isinfinitescroll.isinfinitescroll === true &&
                                props.dosearch === 0 ? (
                                
                                // props.isinfinitescroll.isinfinitescroll === true &&
                                //     !(
                                //       props.dosearch === 1 &&
                                //       ["description", "notetext", "hashtag", "productsalpha"]
                                //         .includes(props.theSortBy)
                                //     ) ? ( //not the search one, infinite scrolls the whole list
                                  
                                  
                                  <InfiniteScrollNew
                                    setLinksCount={setLinksCount}
                                    onLinksCountChange2={props.onLinksCountChange}
                                    linksCount={linksCount}
                                    scrollContainerRef={scrollContainerRef}
                                    databasePath={`users/${props.uid || props.uid2 || props.auth.uid}/links`}
                                    theSortBy={props.theSortBy}
                                    onLinksCountChange={setLinksCount}
                                    linksRefresh={linksRefresh}
                                    searchRefresh={props.searchRefresh}
                                    stopScrolling3={props.stopScrolling3}
                                    selectedLinkIds={props.selectedLinkIds}
                                    handleSelectLink={props.handleSelectLink}
                                    rt={rt}
                                    auth={props.auth}
uid={props.auth.uid}
                                  />
                                ) : null

                                // props.links.length === 0
                                //   ? null
                                //   :
                                //     props.links.slice(0, themax).map((link, index) => {

                                //       if (
                                //         rt === "readonly" &&
                                //         link.showpublic === 0
                                //         //|| link.archive === 1
                                //       )
                                //         return null; //<div key={link.id + "1"}></div>;
                                //       else
                                //         return (
                                //           <div
                                //             id={link.id}
                                //             key={link.id}
                                //             className="border-bottom-1t padding-left-1t- padding-top-1t tw-pt-[0.5rem]"
                                //           >
                                //             <LinkListItem

                                //               link={link}
                                //               rt={rt}
                                //               key={link.id}
                                //               {...link}
                                //               //linkStatuses = {props.linkStatuses} //{props.linkStatues && props.linkStatuses[link.id]?props.linkStatuses[link.id].result:null}
                                //               //linkStatus={props.linkStatus}

                                //               index={index}
                                //               signup={props.signup.signup}
                                //               idexists={props.idexists}
                                //               theSortBy={props.theSortBy}
                                //               // videoId={props.videoId}
                                //               // playInPlaceVideo={props.playInPlaceVideo}
                                //             />
                                //           </div>

                                //         );
                                //})
                              }
                              <div ref={bottomElementRef} />
                            </div>
                          )}
                        </div>
                         
                      </div>
                        </div>
                        )
                      }
    </div>
  );
};
//
const mapStateToProps = (state) => {
  const visibleLinks = selectLinks(state.links, state.filters); //selectLinks calls getFilteredLinksArray in actions/links.js
  //const visibleLinks2 = selectLinks2(state.links2, state.filters);

  return {
    isinfinitescroll: state.isinfinitescroll,
    auth: state.auth,
    theplan: state.theplan,
    linkCount: visibleLinks.length,
    //linkCount2: visibleLinks2.length,
    linksTotal: selectLinksTotal(visibleLinks),
    //linksTotal2: selectLinksTotal(visibleLinks2),
    signup: state.signup,
    links: selectLinks(state.links, state.filters),
    links2: selectLinks(state.links2, state.filters),
    filters: state.filters,
  };
};

// const mapStateToProps = (state) => {
//   return {
//     links: selectLinks(state.links, state.filters),
//   };
// };

export default connect(mapStateToProps)(LinkList);
