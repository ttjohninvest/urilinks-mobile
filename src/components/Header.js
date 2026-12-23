import Constants from "./Constants";
import ConstantsLanguage from "./ConstantsLanguage";
import React, { useState, useEffect, useCallback, useRef } from "react";

import { useDispatch } from "react-redux";
import database from "../firebase/firebase";
import ClickableList from "./ClickableList";
import OthersButton from "./OthersButton";
import ChatNotifications from "./ChatNotifications";
import { startAddIsonline } from "../actions/isonline";
import moment from "moment";

import firebase from "firebase/app";
import "firebase/auth";
import "firebase/database";
import "firebase/storage";

import { Link } from "react-router-dom";
import { connect } from "react-redux";
import { startLogout } from "../actions/auth";
import { setLinks } from "../actions/links";

import redarrow from "../assets/images/red-arrow.jpg";
import cathedral from "../assets/images/cathedral-mehmet-turgut-kirkgoz-1.png";
import logo from "../assets/images/logo-orange-u.png";
import logo2 from "../assets/images/logo-urilinks.png";
import myprofile from "../assets/images/myprofile.png";
import signature from "../assets/images/signature.png";

import XShareButton from "./XShareButton";
import setHasrefreshed from "../actions/hasrefreshed";
import { startAddPhotourl } from "../actions/photourl";
import { startAddBmok } from "../actions/bmok";
import { startAddGoogleUserData } from "../actions/googleuserdata";
import { startDeleteAccount } from "../actions/email";
import { setTheplan2 } from "../actions/theplan";
import { setBmok2 } from "../actions/bmok";
import { setGoogleUserData } from "../actions/googleuserdata";
import { setPhotourl } from "../actions/photourl";
import setSignup from "../actions/signup";

import HeaderAccountMenu from "./HeaderAccountMenu";

import {
  incrementTotalLoggedOutClickCount,
  incrementTotalLoggedOutClickCount2,
} from "../actions/thetotalloggedout";

import { setTextFilter, sortByDescription } from "../actions/filters";

const useClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }

      handler(event);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, handler]);
};

import { setNewFollowingLinks } from "../actions/following";

const Dropdown = ({ trigger, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const closeDropdown = () => setIsOpen(false);

  useClickOutside(dropdownRef, closeDropdown);

  console.log("HEADER PATH =", window.location.pathname);

  console.log("IS CHAT PAGE =", window.location.pathname.startsWith("/chat/"));

  console.log(
    "SHOULD SHOW LOGOUT =",
    !window.location.pathname.startsWith("/chat/"),
  );

  console.log("HEADER AUTH UID AFTER LOGOUT =", props.auth.uid);

  console.log("HEADER SIGNUP AFTER LOGOUT =", props.signup.signup);

  return (
    <div className="relative" ref={dropdownRef}>
      <div onClick={toggleDropdown} className="cursor-pointer">
        {trigger}
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white shadow-lg rounded z-10 min-w-max">
          {children}
        </div>
      )}
    </div>
  );
};

export const Header = (props) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mobileHeaderRef = useRef(null);
  const mobileMenuButtonRef = useRef(null);

  useClickOutside(mobileHeaderRef, () => setMobileMenuOpen(false));

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);

        if (mobileMenuButtonRef.current) {
          mobileMenuButtonRef.current.focus();
        }
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => document.removeEventListener("keydown", handleEscape);
  }, [mobileMenuOpen]);

  const closeMobileMenuOnSelection = (event) => {
    const target = event.target.closest("a, button");

    if (
      target &&
      [
        "uploadbookmarksfile",
        "manual",
        "termsandprivacy",
        "header-add-link",
        "header-email-sharable-link",
        "header-gmail-contacts",
        "header-batch-delete-links",
        "header-delete-all-links",
        "subscribe",
        "friendlylogin",
        "friendlylogout",
        "closechatsession",
        "closemanual",
      ].indexOf(target.id) !== -1
    ) {
      setMobileMenuOpen(false);
    }
  };

  console.log("HEADER SIGNUP AFTER RELOAD =", props.signup);

  console.log("HEADER AUTH UID AFTER RELOAD =", props.auth.uid);

  const [deleteAccountError, setDeleteAccountError] = useState(false);

  const [photoURL, setPhotoURL] = useState("");
  const [inviewport, setInviewport] = useState(false);
  const [toggledUse, setToggledUse] = useState(false);
  const [uid, setUid] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [theplan, setTheplan] = useState("");
  const [bmok, setBmok] = useState(false);
  const [updateLoggedOut, setUpdateLoggedOut] = useState(false);

  const [profileImage, setProfileImage] = useState(
    "/images/default-profile.png",
  );

  const [language, setLanguage] = useState(ConstantsLanguage.en);

  const [linksUpdateDateTime, setLinksUpdateDateTime] = useState(
    new Date(props.theupdatedate.updatedate).toLocaleDateString() +
      " at " +
      new Date(props.theupdatedate.updatedate).toLocaleTimeString() +
      " " +
      new Date(props.theupdatedate.updatedate).toLocaleDateString(undefined, {
        weekday: "long",
      }),
  );

  const [lengthOf2, setLengthOf2] = useState(0);
  const [resultArray2, setResultArray2] = useState([]);

  const ideas = () => {};

  const params = new URLSearchParams(window.location.search);

  const signup = params.get("signup");
  const x = params.get("x");
  const isDemonstrationPage = x === "readonly";
  const x1 = params.get("x1");
  const dn = params.get("dn");
  const purl2 = params.get("purl");
  const z10 = params.get("z10");
  const ni = params.get("ni");

  const baseUrl = window.location.origin;

  const [sharedPhotoURL, setSharedPhotoURL] = useState("");

useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (x === "readonly" && id) {
    database
      .ref(`users/${id}/gud/gud/photourl`)
      .once("value")
      .then((snapshot) => {
        setSharedPhotoURL(snapshot.val() || "");
      })
      .catch((error) => {
        console.log(error);
      });
  }
}, [x]);

  function decrypt(text, key) {
    if (text === null) return null;

    return String.fromCharCode(
      ...text
        .match(/.{1,2}/g)
        .map(
          (e, i) => parseInt(e, 16) ^ (key.charCodeAt(i % key.length) % 255),
        ),
    );
  }

  const downloadLinksHTML = () => {
    if (!props.auth) {
      return;
    }

    firebase
      .database()
      .ref("users/" + props.auth.uid + "/links")
      .once("value")
      .then((snapshot) => {
        const data = snapshot.val();

        if (!data) {
          alert("There are no links to download.");
          return;
        }

        const escapeHTML = (text) => {
          if (text === undefined || text === null) {
            return "";
          }

          return String(text)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
        };

        const links = Object.keys(data).map((id) => {
          return {
            id: id,
            ...data[id],
          };
        });

        let html = "";

        html += "<!DOCTYPE NETSCAPE-Bookmark-file-1>\n";
        html += "<!-- This is an automatically generated file.\n";
        html += "     It will be read and overwritten.\n";
        html += "     DO NOT EDIT! -->\n";

        html +=
          '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">\n';

        html += "<TITLE>Bookmarks</TITLE>\n";
        html += "<H1>Bookmarks</H1>\n";
        html += "<DL><p>\n";

        links.forEach((link) => {
          const url = link.Url || link.url || "";

          const description = link.description || url || "Bookmark";

          const note = link.note || "";

          if (!url) {
            return;
          }

          let addDate = Math.floor(Date.now() / 1000);

          if (link.createdAt) {
            addDate = Math.floor(Number(link.createdAt) / 1000);
          }

          html +=
            '    <DT><A HREF="' +
            escapeHTML(url) +
            '" ADD_DATE="' +
            addDate +
            '" URILINKS_NOTE="' +
            escapeHTML(note) +
            '">' +
            escapeHTML(description) +
            "</A>\n";
        });

        html += "</DL><p>\n";

        const blob = new Blob([html], {
          type: "text/html;charset=utf-8;",
        });

        const downloadUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = downloadUrl;
        a.download = "urilinks-bookmarks.html";

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        URL.revokeObjectURL(downloadUrl);
      })
      .catch((error) => {
        console.log("Error downloading links:", error);

        alert("There was an error downloading the bookmarks.");
      });
  };

  const downloadLinksCSV = () => {
    const user = firebase.auth().currentUser;

    if (!user) {
      return;
    }

    firebase
      .database()
      .ref("users/" + user.uid + "/links")
      .once("value")
      .then((snapshot) => {
        const linksObject = snapshot.val();

        if (!linksObject) {
          return;
        }

        const rows = [];

        rows.push([
          "description",
          "Url",
          "note",
          "foldername",
          "addescription",
          "adUrl",
          "showpublic",
          "frequency",
          "createdAt",
        ]);

        Object.keys(linksObject).forEach((id) => {
          const link = linksObject[id];

          rows.push([
            link.description || "",
            link.Url || "",
            link.note || "",
            link.foldername || "",
            link.addescription || "",
            link.adUrl || "",
            link.showpublic || 0,
            link.frequency || 0,
            link.createdAt || "",
          ]);
        });

        const escapeCSV = (value) => {
          const text = String(value);

          return '"' + text.replace(/"/g, '""') + '"';
        };

        const csv = rows
          .map((row) => row.map((value) => escapeCSV(value)).join(","))
          .join("\r\n");

        const blob = new Blob([csv], {
          type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = url;
        a.download = "urilinks-links.csv";

        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        URL.revokeObjectURL(url);
      })
      .catch((error) => {
        console.log("Error downloading links:", error);
      });
  };

  const closeChatSession = () => {
    window.close();
  };

  const z11 = decrypt(z10, "125434");

  useEffect(() => {
    console.log("Header.js, props.gud=" + JSON.stringify(props.gud));

    console.log("Header.js, props.auth=" + JSON.stringify(props.auth));

    console.log("Header.js, props.ischat=" + JSON.stringify(props.ischat));

    console.log("Header.js, isonline ids=" + JSON.stringify(props.isonline));

    console.log("Header.js, follower ids=" + JSON.stringify(props.follower));

    console.log("Header.js, following ids=" + JSON.stringify(props.following));

    console.log(
      "Header.js, newfollowinglinks ids=" +
        JSON.stringify(props.newfollowinglinks),
    );

    console.log("Header.js, props.users=" + JSON.stringify(props.users));

    const handleWindowClose = (event) => {
      sessionStorage.setItem("isClosing", "true");
    };

  //   const handleUnload = () => {
  //     if (sessionStorage.getItem("isClosing") === "true") {
  //       Object.keys(sessionStorage).forEach((key) => {
  //         if (key.indexOf("urilinks|") === 0) {
  //           sessionStorage.removeItem(key);
  //         }
  //       });

  //       console.log("Tab closed");

  //       if (props.theloggedin.loggedin === 1) {
  //         logoutit();
  //       }
  //     }

  //     sessionStorage.removeItem("isClosing");

  //     Object.keys(sessionStorage).forEach((key) => {
  //       if (key.indexOf("urilinks|") === 0) {
  //         sessionStorage.removeItem(key);
  //       }
  //     });
  //   };

  //   window.addEventListener("beforeunload", handleWindowClose);

  //   window.addEventListener("unload", handleUnload);

  //   return () => {
  //     window.removeEventListener("beforeunload", handleWindowClose);

  //     window.removeEventListener("unload", handleUnload);
  //   };
  // }, []);

   const handleUnload = () => {
      if (sessionStorage.getItem("isClosing") === "true") {
        Object.keys(sessionStorage).forEach((key) => {
          if (key.indexOf("urilinks|") === 0) {
            sessionStorage.removeItem(key);
          }
        });
        // Perform cleanup or API call (e.g., logout)
        // Use navigator.sendBeacon for reliable data transmission
        console.log("Tab closed");
        //alert("props.theloggedin.loggedin=" + props.theloggedin.loggedin);
        if (props.theloggedin.loggedin === 1) {
          logoutit();
        }
      }
      sessionStorage.removeItem("isClosing");
      Object.keys(sessionStorage).forEach((key) => {
        //this won't remove the logged in session, sessionStorage.clear() does, which was causing the refresh problem
        if (key.indexOf("urilinks|") === 0) {
          sessionStorage.removeItem(key);
        }
      });
    };

    //window.onbeforeunload = null;
    window.addEventListener("beforeunload", handleWindowClose);
    window.addEventListener("unload", handleUnload);

    return () => {
      window.removeEventListener("beforeunload", handleWindowClose);
      window.removeEventListener("unload", handleUnload);
    };
  }, []);

 

  function slowScrollDown(distance, duration) {
    const startingY = window.pageYOffset;
    const targetY = startingY + distance;
    const startTime = performance.now();

    function animate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }

  const isInMeArray = () => {
    const mearray = [
      "gRbBUvzvvpUG1Bk7q9ZoJETLWKa2",
      "m8f0YMF5bucp9uhblPZhM8CTjq12",
      "zIK65gVpE9RPpHFZprjblMGJ2KB3",
      "D9LSg6elood8Yc5gd5oDMp3JNAQ2",
      "WJGHkWycjKQxPK83Fi4zqx53bCl1",
      "W4XCM1PRqtZeAzCZ0ALlEFrIwaw1",
      "Gj6I5M7qf8ODZCsFqC3zAuFTXgx2",
    ];

    let val = false;

    mearray.forEach((id) => {
      if (uid === id) val = true;
    });

    return val;
  };

  console.log("Header.js, signup=" + signup);
  console.log("Header.js, x=" + x);

  const setPhotoURLdb = (uid, photoURL) => {
    console.log("setPhotoURLdb, Header.js, photoURL=" + photoURL);

    props.startAddPhotourl(uid, {
      photourl: photoURL,
    });

    console.log("Header.js, done calling startAddPhotourl");
  };

  const setBmokdb = (uid, bmok) => {
    console.log("setBmokdb, Header.js, bmok=" + bmok);

    props.startAddBmok(uid, {
      bmok: bmok,
    });

    console.log("Header.js, done calling startAddBmok");
  };

  const setGoogleUserDatadb = (gud) => {
    console.log(
      "before calling props.startAddGoogleUserData, gud=" + JSON.stringify(gud),
    );

    props.startAddGoogleUserData({
      gud: gud,
    });

    console.log("Header.js, done calling startGoogleUserData");
  };

  // Calculate new links using props.following.

  useEffect(() => {
    const users = Array.isArray(props.users) ? props.users : [];

    const following = Array.isArray(props.following) ? props.following : [];

    const newFollowingLinks = Array.isArray(props.newfollowinglinks)
      ? props.newfollowinglinks
      : [];

    const seen = new Set();

    const result = following
      .filter((item) => {
        if (
          !item ||
          !item.uid ||
          item.uid === props.auth.uid ||
          seen.has(item.uid)
        ) {
          return false;
        }

        seen.add(item.uid);

        return true;
      })
      .map((item) => {
        const user = users.find(
          (entry) => entry && entry.gud && entry.gud.uid === item.uid,
        );

        const email = item.email || "";

        const displayname = email.split("@")[0] || item.uid;

        const notifications = newFollowingLinks.filter(
          (entry) => entry && entry.uid === item.uid,
        );

        const hasNewLinks =
          notifications.length > 0
            ? notifications.some((entry) => entry.newlinks === "yes")
            : item.newlinks === "yes" ||
              (item.newlinks && item.newlinks.newlinks === "yes");

        return {
          ...user,

          gud: {
            uid: item.uid,
            email: email,
            displayname: displayname,
            theatname: "@" + displayname,
            photourl: "",
            ...(user && user.gud),
          },

          isMatch: "is following ",
          newlinks: hasNewLinks ? "yes" : "no",
        };
      });

    result.sort((a, b) =>
      String(a.gud.displayname || "")
        .toLowerCase()
        .localeCompare(String(b.gud.displayname || "").toLowerCase()),
    );

    const count = result.filter((item) => item.newlinks === "yes").length;

    setResultArray2(result);
    setLengthOf2(count);

    console.log("MOBILE HEADER following = " + JSON.stringify(following));

    console.log(
      "MOBILE HEADER newfollowinglinks = " + JSON.stringify(newFollowingLinks),
    );

    console.log("MOBILE HEADER lengthOf2 = " + count);
  }, [props.users, props.following, props.newfollowinglinks, props.auth.uid]);

  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        startAddIsonline(user.uid);

        console.log("Header.js, user=" + JSON.stringify(user));

        console.log("Header, photoURL=" + user.photoURL);

        const purl = user.photoURL;
        const bmok = user.bmok;
        const dn = user.displayName;

        const gud = {
          photourl: purl,
          displayname: dn,
          theatname: "@" + (dn || "").replace(/\s+/g, ""),
          email: user.email,
          uid: user.uid,
        };

        console.log("Header.js, useEffect, gud=" + JSON.stringify(gud));

        setPhotoURL(purl);
        setPhotoURLdb(user.uid, purl);

        const ttbmok = true;

        if (bmok === undefined) {
          setBmok(ttbmok);
        } else {
          setBmok(bmok);
        }

        if (bmok === undefined) {
          setBmokdb(user.uid, ttbmok);
        } else {
          setBmokdb(user.uid, bmok);
        }

        setGoogleUserDatadb(gud);
        setUid(gud.uid);
        setName(gud.displayname);
        setEmail(user.email);

        if (props.theplan.plan === "basic") {
          setTheplan("on basic plan");
        } else if (props.theplan.plan === "standard") {
          setTheplan("on standard plan");
        } else if (props.theplan.plan === "premium") {
          setTheplan("on premium plan");
        } else {
          setTheplan("free");
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const scrolldown = () => {
    !!document.querySelector("#before-before-link-summary-id") &&
      (
        document.querySelector("#before-before-link-summary-id") ||
        document.createElement("div")
      ).scrollIntoView({
        behavior: "smooth",
      });

    (
      window.document.getElementById("termid") || document.createElement("div")
    ).focus();
  };

  const scrolldown2 = () => {
    !!document.querySelector("#before-before-link-summary-id") &&
      (
        document.querySelector("#before-before-link-summary-id") ||
        document.createElement("div")
      ).scrollIntoView({
        behavior: "smooth",
      });

    (
      window.document.getElementById("addlinkid") ||
      document.createElement("div")
    ).focus();
  };

  const handleUpdate = useCallback(() => {
    try {
      console.log("incrementTotalLoggedOutClickCount success 2");

      let x = {
        totalloggedout: props.thetotalloggedout.totalloggedout,
      };

      database
        .ref("users/thetotalloggedout")
        .update({
          totalloggedout: parseInt(x.totalloggedout) + 1,
        })
        .then(() => {
          console.log("incrementTotalLoggedOutClickCount success 3");
        })
        .catch((error) => {
          console.log(
            "error incrementTotalLoggedOutClickCount, error=" + error,
          );
        });
    } catch (error) {
      console.error("Update failed:", error);
    }
  }, []);

  const handleUpdate2 = useCallback(() => {
    try {
      const user = firebase.auth().currentUser;

      if (!user) {
        console.log("handleUpdate2: No user logged in");

        return;
      }

      database
        .ref(`users/${user.uid}/theloggedin`)
        .update({
          loggedin: 0,
        })
        .then(() => {
          console.log("handleUpdate2 success");
        })
        .catch((error) => {
          console.log("handleUpdate2 error:", error);
        });
    } catch (error) {
      console.error("Update failed:", error);
    }
  }, []);
  const dlogoutit = async () => {
    console.log("in dlogoutit");

    try {
      props.setHasrefreshed({
        hasrefreshed: false,
      });

      setTheplan2({
        customerId: "",
        plan: "free",
        subscriptionId: "",
        uid: "",
      });

      props.setTextFilter("");
      props.sortByDescription();

      setPhotourl("");
      setGoogleUserData({});
      setBmok2(true);

      setSignup(false);

      props.setSignup({
        signup: false,
      });

      setLinks([]);

      props.clearUsers();
      props.clearFollowing();
      props.clearFollower();

      if (typeof props.stopScrolling2 === "function") {
        props.stopScrolling2();
      }

      const user = firebase.auth().currentUser;
      const uid = user.uid;

      if (user) {
        const userStatusRef = firebase
          .database()
          .ref(`users/${user.uid}/online`);

        console.log("SETTING OFFLINE BEFORE LOGOUT");

        await userStatusRef.set(false);

        console.log("OFFLINE WRITE FINISHED");
      }

      sessionStorage.clear();

      console.log("BEFORE startLogout and startDeleteAccount");

      console.log("about to call props.startDeleteAccount(" + uid + ")");

      await props.startDeleteAccount(uid);

      console.log("about to call props.startLogout");

      await props.startLogout();

      console.log("AFTER startLogout and props.startDeleteAccount");

      console.log("FIREBASE USER AFTER LOGOUT =", firebase.auth().currentUser);

      sessionStorage.clear();

      window.location.href =
        window.location.origin +
        "/dashboard?x=readonly&id=XLFFo8DQ7LZh8oR8CnvBGInpjsZ2";
    } catch (e) {
      console.log("dlogoutit failed, e=" + e);
    }
  };

   const logoutit = async () => {
    console.log("LOGOUTIT WAS CALLED");
console.trace("LOGOUTIT CALL STACK");
    try {
      //handleUpdate();

      //handleUpdate2();

      props.setHasrefreshed({ hasrefreshed: false });

      setTheplan2({
        customerId: "",
        plan: "free",
        subscriptionId: "",
        uid: "",
      });
      props.setTextFilter("");
      props.sortByDescription();
      setPhotourl("");
      setGoogleUserData({});
      setBmok2(true);

      setSignup(false);
      props.setSignup({ signup: false });

      setLinks([]);
      // dispatch({ type: "CLEAR_USERS" });
      // dispatch({ type: "CLEAR_FOLLOWING" });
      // dispatch({ type: "CLEAR_FOLLOWER" });

      props.clearUsers();
      props.clearFollowing();
      props.clearFollower();

      //props.stopScrolling2();
      if (typeof props.stopScrolling2 === "function") {
        props.stopScrolling2();
      }

      const user = firebase.auth().currentUser;

      if (user) {
        const userStatusRef = firebase
          .database()
          .ref(`users/${user.uid}/online`);

        console.log("SETTING OFFLINE BEFORE LOGOUT");

        await userStatusRef.set(false);

        console.log("OFFLINE WRITE FINISHED");
      }
      sessionStorage.clear();
     

console.log("BEFORE startLogout");


      await props.startLogout();

      console.log("AFTER startLogout");


console.log(
  "FIREBASE USER AFTER LOGOUT =",
  firebase.auth().currentUser
);

      sessionStorage.clear();

      window.location.replace(
        "/dashboard?x=readonly&id=XLFFo8DQ7LZh8oR8CnvBGInpjsZ2",
      );
    } catch (e) {
      console.log("logoutit failed, e=" + e);
    }
  };

  const clearUserCache = (uid) => {
    Object.keys(sessionStorage).forEach((key) => {
      if (key.startsWith("urilinks|") && key.includes(uid)) {
        sessionStorage.removeItem(key);
      }
    });

    console.log("Cache cleared for user:", uid);
  };

  const cancelsubscription = () => {
    try {
      if (
        confirm(
          "***WARNING*** PLEASE READ!! Press Cancel to abort the deletion of your account.",
        ) == true
      ) {
        if (
          confirm(
            "***WARNING*** PLEASE READ!! Press Cancel to abort the deletion of your account.",
          ) == true
        ) {
          if (
            confirm(
              "***WARNING*** PLEASE READ!! Press Cancel to abort the deletion of your account.",
            ) == true
          ) {
            if (
              props.theplan.plan &&
              props.theplan.plan.replace(/"/g, "") === "free"
            ) {
              console.log("cancelsubscription, free plan part");

              dlogoutit();
            } else {
              console.log("cancelsubscription, paid plan part");

              const theemail = {
                email: props.email,
                customerId: props.theplan.customerId,
                subscriptionId: props.theplan.subscriptionId,
              };

              if (props.theplan.customerId) {
                fetch(
                  "https://urilinks-project-vercel-stripe-canc.vercel.app",
                  {
                    method: "POST",

                    headers: {
                      "Content-Type": "application/json",
                    },

                    body: JSON.stringify(theemail),
                  },
                )
                  .then((response) => response.json())
                  .then((data) => {
                    console.log("Success, Subscription Canceled");

                    dlogoutit();
                  })
                  .catch((error) => {
                    console.log("cancel subscription error=" + error);
                  });
              } else {
                dlogoutit();
              }
            }
          }
        }
      } else {
        alert("Canceled the deletion of the account");

        console.log("Canceled the Deletion of the Account");
      }
    } catch (error) {
      alert("an error occurred: 10002222");

      console.log("an error occurred: 10002222, error=" + error);
    }
  };

  function isMobile() {
    const regex =
      /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

    return regex.test(navigator.userAgent);
  }

  const setToggledUsea = () => {
    setToggledUse(!toggleUse);
  };

  const okToShow = () => {};

  const hashtagsPage = (event) => {
    event.preventDefault();

    window.open(baseUrl + "/displayhashtags?signup=signup", "_blank");
  };

  const otherPage = (id, event) => {
    console.log("otherPage, id=" + id);

    window.open(
      baseUrl + "/dashboard?signup=0&x=readonly&source=shared&id=" + id,
      "_blank",
    );
  };

  const goToPage = (newfollowinglinks) => {};

  console.log("UPLOAD BUTTON signup =", props.signup.signup);

  console.log("UPLOAD BUTTON bmok =", bmok);

  console.log("UPLOAD BUTTON auth.uid =", props.auth.uid);

  const deleteAllHandler = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete everything under all?",
    );

    if (!confirmed) return;

    try {
      console.log("Deleting everything under all...");

      await firebase.database().ref("all").remove();

      console.log("Successfully deleted the entire all key");

      alert("Everything under all has been deleted.");
    } catch (error) {
      console.log("deleteAllHandler ERROR =", error);

      alert("Unable to delete all: " + error.message);
    }
  };

  console.log("HEADER RENDER signup =", props.signup.signup);

  console.log("HEADER RENDER auth.uid =", props.auth.uid);

  return (
    <div className="">
      <style>{`
        .uri-mobile-header {
          position: relative;
          z-index: 1001;
          background-color: #DB5705 !important;
          color: white;
        }

        .uri-mobile-menu {
          background-color: #DB5705 !important;
          color: white;
        }

        .uri-mobile-header img {
          margin-right: 0;
        }

        .uri-mobile-menu .urilinks-header-menu-items {
          display: flex !important;
          flex-direction: column;
          align-items: stretch !important;
          gap: 0 !important;
          width: 100%;
        }

        .uri-mobile-menu .urilinks-header-menu-items > a,
        .uri-mobile-menu .urilinks-header-menu-items > button {
          display: block;
          width: 100%;
          text-align: left;
          padding: 10px 12px !important;
          min-height: 44px;
          margin: 0;
          white-space: normal;
          color: white !important;
          background-color: transparent !important;
          text-decoration: none !important;
          border-bottom: 1px solid rgba(255,255,255,.22);
        }

        .uri-mobile-menu .urilinks-header-menu-items > a > span,
        .uri-mobile-menu .urilinks-header-menu-items > button > span {
          color: white !important;
          background: transparent !important;
        }

        .uri-mobile-menu .urilinks-header-menu-items > :empty {
          display: none;
        }

        .uri-mobile-menu-toggle:focus-visible {
          outline: 2px solid white !important;
        }
      `}</style>

      <div id="top">
        {!deleteAccountError ? (
          <header
            className="tw-bg-[#DB5705] uri-mobile-header"
            ref={mobileHeaderRef}
            style={{
              width: "100%",
              backgroundColor: "#DB5705",
              boxSizing: "border-box",
              color: "white",
              padding: "8px 14px",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.16)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
                flexWrap: "nowrap",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  minWidth: 0,
                  flex: "1 1 auto",
                }}
              >
                <img
                  className="rounded-full-1 tw-cursor-default"
                  src={logo}
                  width="36"
                  height="36"
                  alt="Logo"
                />

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    minWidth: 0,
                  }}
                >
                  <span
                    className="tw-text-[white] tw-cursor-default"
                    style={{
                      fontWeight: "700",
                      fontSize: "16px",
                      lineHeight: "18px",
                    }}
                  >
                    🌺 urilinks
                  </span>

                  {ni !== "1" && ni !== "2" && ni !== "3" && (
                    <span
                      id="linksupdate"
                      className="tw-text-[white]"
                      style={{
                        fontSize: "11px",
                        opacity: "0.92",
                        marginTop: "2px",
                      }}
                      title="To see what links were added, select Date (Latest First) from the drop down menu to see the update(s). They will appear first."
                    >
                      {!!props.theupdatedate.updatedate === true
                        ? "Link(s) updated " + linksUpdateDateTime
                        : ""}
                    </span>
                  )}
                </div>
              </div>

              {props.auth.uid || signup === "0" || x === "readonly" ? (
                <img
                  //src={photoURL}
                  src={x === "readonly" ? (sharedPhotoURL || myprofile) : photoURL}
                  width="34"
                  height="34"
                  style={{
                    borderRadius: "50%",
                    flex: "0 0 auto",
                  }}
                  className="profile-picture-ring"
                  title={name + ", " + email + ", " + theplan}
                  alt="Profile"
                />
              ) : (
                <img
                  src={myprofile}
                  width="34"
                  height="34"
                  style={{
                    borderRadius: "50%",
                    flex: "0 0 auto",
                  }}
                  title={name}
                  alt="Profile"
                  onError={(e) => {
                    e.target.src = "/images/default-profile.png";
                  }}
                />
              )}

              <button
                ref={mobileMenuButtonRef}
                type="button"
                className="uri-mobile-menu-toggle"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="uri-mobile-header-menu"
                onClick={() => setMobileMenuOpen((previous) => !previous)}
                style={{
                  background: "transparent",
                  color: "white",
                  border: 0,
                  width: "44px",
                  height: "44px",
                  flex: "0 0 44px",
                  fontSize: "26px",
                  cursor: "pointer",
                }}
              >
                {mobileMenuOpen ? "×" : "☰"}
              </button>
            </div>

            {/* New links notification outside mobile menu */}

            {props.auth.uid &&
              x !== "readonly" &&
              ni !== "1" &&
              ni !== "2" &&
              !window.location.pathname.startsWith("/chat/") && (
                <div
                  style={{
                    display: lengthOf2 > 0 ? "flex" : "none",
                    justifyContent: "center",
                    marginTop: "8px",
                  }}
                >
                  <OthersButton
                    whichone={1}
                    buttonText={"New links from others are ready"}
                    lengthOf2={lengthOf2}
                    resultArray2={resultArray2}
                    email={
                      !!firebase.auth().currentUser === true
                        ? firebase.auth().currentUser.email
                        : ""
                    }
                    uid={props.auth.uid}
                  />
                </div>
              )}

            <div
              id="uri-mobile-header-menu"
              className="uri-mobile-menu"
              onClick={closeMobileMenuOnSelection}
              style={{
                backgroundColor: "#DB5705",
                marginTop: mobileMenuOpen ? "8px" : 0,
                paddingTop: "7px",
                borderTop: "1px solid rgba(255,255,255,0.22)",
                display: mobileMenuOpen ? "flex" : "none",
                flexDirection: "column",
                alignItems: "stretch",
                gap: 0,
                maxHeight: "65vh",
                overflowY: "auto",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  flex: "0 1 auto",
                  flexWrap: "wrap",
                }}
              >
                {console.log("HEADER CHAT ni =", ni)}

                {console.log("HEADER CHAT signup =", props.signup.signup)}

                {console.log(
                  "HEADER CHAT pathname =",
                  window.location.pathname,
                )}

                {ni !== "3" && props.auth.uid && (
                  <div>
                    <ChatNotifications chatsetting={1} />
                  </div>
                )}

                {dn !== null && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "7px",
                      padding: "3px 8px",
                      borderRadius: "16px",
                      background: "rgba(255,255,255,0.12)",
                    }}
                  >
                    <span
                      className="tw-text-[white]"
                      style={{
                        fontSize: "12px",
                      }}
                    >
                      {dn + "'s links page"}
                    </span>

                    <img
                      src={purl2}
                      width="30"
                      height="30"
                      style={{
                        borderRadius: "50%",
                      }}
                      className="profile-picture-ring"
                      title={z10 !== null ? z11 : ""}
                      alt="picture"
                    />
                  </div>
                )}
              </div>

              <div
                className="urilinks-header-menu-items"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  flexWrap: "wrap",
                }}
              >
                {console.log(
                  "upload bookmarks part, props.signup.signup=" +
                    props.signup.signup,
                )}

                {props.auth.uid &&
                bmok === true &&
                !window.location.pathname.startsWith("/chat/") &&
                new URLSearchParams(window.location.search).get(
                  "hideColumn1",
                ) !== "1" ? (
                  <span></span>
                ) : ni === "1" || ni === "2" || ni === "3" ? (
                  <div></div>
                ) : !window.location.pathname.startsWith("/chat/") &&
                  new URLSearchParams(window.location.search).get(
                    "hideColumn1",
                  ) !== "1" ? (
                  <span></span>
                ) : (
                  <div></div>
                )}

                {/* {ni !== "1" && ni !== "2" && ni !== "3" && (
                  <Link
                    id="manual"
                    className="tw-no-underline button-2"
                    to="/manual"
                   // target="_blank"
                  >
                    <span
                      style={{
                        color: "white",
                        position: "relative",
                        top: "2px",
                      }}
                      title="Click to see the urilinks manual"
                    >
                      Manual
                    </span>
                  </Link>
                )} */}

                {ni !== "1" && ni !== "2" && ni !== "3" && (
                  <HeaderAccountMenu
                    signup={!!props.auth.uid}
                    onDeleteAccount={cancelsubscription}
                    downloadLinksCSV={downloadLinksCSV}
                    downloadLinksHTML={downloadLinksHTML}
                  />
                )}

                {ni !== "1" && ni !== "2" && ni !== "3" && (
                  <Link
                    id="termsandprivacy"
                    className="ib tw-no-underline button-2"
                    to="/termsandprivacy"
                    target="_blank"
                    style={{
                      marginLeft: "-0.5rem",
                    }}
                  >
                    <span
                      className="button-2"
                      title="Click to see terms and privacy"
                    >
                      ❒ kind terms
                    </span>
                  </Link>
                )}

                {!!props.auth.uid &&
                  x !== "readonly" &&
                  window.location.pathname === "/dashboard" &&
                  ni !== "1" &&
                  ni !== "2" &&
                  ni !== "3" &&
                  new URLSearchParams(window.location.search).get(
                    "hideColumn1",
                  ) !== "1" && (
                    <button
                      type="button"
                      id="header-add-link"
                      className={`${
                        isDemonstrationPage
                          ? "tw-pointer-events-none"
                          : "tw-pointer-events-auto"
                      } button-2`}
                      onClick={() =>
                        window.dispatchEvent(
                          new Event("urilinks-open-add-link"),
                        )
                      }
                    >
                      <span
                        style={{
                          color: "white",
                          position: "relative",
                          top: "2px",
                        }}
                      >
                        Add A Link
                      </span>
                    </button>
                  )}

                {/* {window.location.pathname === "/dashboard" &&
                  ni !== "1" &&
                  ni !== "2" &&
                  ni !== "3" &&
                  new URLSearchParams(window.location.search).get(
                    "hideColumn1",
                  ) !== "1" && (
                    <button
                      type="button"
                      id="header-email-sharable-link"
                      className={`${
                        isDemonstrationPage
                          ? "tw-pointer-events-none"
                          : "tw-pointer-events-auto"
                      } button-2`}
                      title="Email your sharable link to share with others. Email recipient sees readonly page"
                      onClick={() =>
                        window.dispatchEvent(
                          new Event("urilinks-open-share-email"),
                        )
                      }
                    >
                      <span
                        style={{
                          color: "white",
                          position: "relative",
                          top: "2px",
                        }}
                      >
                        Email your sharable link
                      </span>
                    </button>
                  )} */}

                {/* {window.location.pathname === "/dashboard" &&
                  ni !== "1" &&
                  ni !== "2" &&
                  ni !== "3" &&
                  new URLSearchParams(window.location.search).get(
                    "hideColumn1",
                  ) !== "1" && (
                    <button
                      type="button"
                      id="header-gmail-contacts"
                      className={`${
                        isDemonstrationPage
                          ? "tw-pointer-events-none"
                          : "tw-pointer-events-auto"
                      } button-2`}
                      title="Get my Gmail contacts"
                      onClick={() =>
                        window.dispatchEvent(
                          new Event("urilinks-get-gmail-contacts"),
                        )
                      }
                    >
                      <span
                        style={{
                          color: "white",
                          position: "relative",
                          top: "2px",
                        }}
                      >
                        Get my gmail contacts
                      </span>
                    </button>
                  )} */}

                {/* {window.location.pathname === "/dashboard" &&
                  ni !== "1" &&
                  ni !== "2" &&
                  ni !== "3" &&
                  new URLSearchParams(window.location.search).get(
                    "hideColumn1",
                  ) !== "1" && (
                    <button
                      type="button"
                      id="header-batch-delete-links"
                      className={`${
                        isDemonstrationPage
                          ? "tw-pointer-events-none"
                          : "tw-pointer-events-auto"
                      } button-2`}
                      title="Batch delete selected links"
                      onClick={() =>
                        window.dispatchEvent(
                          new Event("urilinks-batch-delete-links"),
                        )
                      }
                    >
                      <span
                        style={{
                          color: "white",
                          position: "relative",
                          top: "2px",
                        }}
                      >
                        Batch delete selected links
                      </span>
                    </button>
                  )} */}

                {/* {window.location.pathname === "/dashboard" &&
                  ni !== "1" &&
                  ni !== "2" &&
                  ni !== "3" &&
                  new URLSearchParams(window.location.search).get(
                    "hideColumn1",
                  ) !== "1" && (
                    <button
                      type="button"
                      id="header-delete-all-links"
                      className={`${
                        isDemonstrationPage
                          ? "tw-pointer-events-none"
                          : "tw-pointer-events-auto"
                      } button-2`}
                      title="Delete all links"
                      onClick={() =>
                        window.dispatchEvent(
                          new Event("urilinks-delete-all-links"),
                        )
                      }
                    >
                      <span
                        style={{
                          color: "white",
                          position: "relative",
                          top: "2px",
                        }}
                      >
                        Delete all links
                      </span>
                    </button>
                  )} */}

                {console.log(
                  "Header.js, 1 props.theplan.plan=" + props.theplan.plan,
                )}

                {console.log("Header.js, 1 !!props.theplan=" + !!props.theplan)}

                {console.log("Header.js, 1 props.auth.uid=" + props.auth.uid)}

                {props.theplan &&
                  props.theplan.plan.replace(/"/g, "") !== "premium" &&
                  props.auth.uid &&
                  true && (
                    <Link
                      id="subscribe"
                      className="header__title- button-2 padding-left-4x- padding-right-4x-"
                      to="/teirspayment3"
                    >
                      <span
                        className="tw-text-[1rem] tw-text-[white]"
                        title="Thank you. All credit card processing is handled through stripe.com and they comply with PCI DSS. Please click to subscribe."
                      >
                        Subscribe (stripe.com)
                      </span>
                    </Link>
                  )}
              </div>

              <div
                className="urilinks-header-menu-items"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  flexWrap: "wrap",
                }}
              >
                {console.log("HEADER AUTH UID =", props.auth.uid)}

                {console.log("HEADER SIGNUP =", props.signup.signup)}

                {console.log("HEADER URL =", window.location.href)}

                {(!props.auth.uid ||
                  new URLSearchParams(window.location.search).get("x") ===
                    "readonly") &&
                  ni !== "1" &&
                  ni !== "2" &&
                  ni !== "3" &&
                  new URLSearchParams(window.location.search).get(
                    "hideColumn1",
                  ) !== "1" &&
                  window.location.pathname !== "/manual" && (
                    <Link
                      id="friendlylogin"
                      className="tw-no-underline button-2"
                      to="/login"
                      title="The first 25 links are free. plan $4.99 stores up to 100 links; plan $9.99 stores up to 200 links; plan $14.99 stores up to 400 links"
                    >
                      <span
                        style={{
                          color: "white",
                          position: "relative",
                          top: "2px",
                        }}
                      >
                        🐋 friendly login
                      </span>
                    </Link>
                  )}

                {console.log("HEADER SIGNUP =", props.signup.signup)}

                {console.log(
                  "HEADER SIGNUP OBJECT =",
                  JSON.stringify(props.signup),
                )}

                {console.log("HEADER AFTER SIGNUP LOG")}

                {!!props.auth.uid &&
                  new URLSearchParams(window.location.search).get("x") !==
                    "readonly" &&
                  new URLSearchParams(window.location.search).get(
                    "hideColumn1",
                  ) !== "1" &&
                  !window.location.pathname.startsWith("/chat/") && (
                    <button
                      id="friendlylogout"
                      className="tw-no-underline button-2"
                      onClick={logoutit}
                    >
                      <span
                        style={{
                          color: "white",
                          position: "relative",
                          top: "2px",
                        }}
                      >
                        ◧ friendly logout
                      </span>
                    </button>
                  )}

                {window.location.pathname.startsWith("/chat/") && (
                  <button
                    id="closechatsession"
                    className="button button--link- button-2h padding-left-4x padding-right-4x tw-inline-block tw-text-[1.25rem] tw-text-[white] cursor-pointer"
                    onClick={closeChatSession}
                  >
                    ◧ Close Chat Session
                  </button>
                )}

                {new URLSearchParams(window.location.search).get(
                  "hideColumn1",
                ) === "1" && (
                  <button
                    id="closechatsession"
                    className="button-2 cursor-pointer"
                    onClick={closeChatSession}
                  >
                    ◧ Close
                  </button>
                )}

                {window.location.pathname === "/manual" && (
                  <button
                    type="button"
                    id="closemanual"
                    className="tw-no-underline button-2"
                    onClick={() => window.close()}
                  >
                    <span
                      style={{
                        color: "white",
                        position: "relative",
                        top: "5px",
                      }}
                    >
                      ◧ Close Manual
                    </span>
                  </button>
                )}
              </div>
            </div>
          </header>
        ) : (
          "Timeout error: To delete your accout, you will need to logout, relogin and then immediately delete the account."
        )}
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  links: state.links,
  auth: state.auth,
  theupdatedate: state.theupdatedate,
  settings: state.settings,
  signup: state.signup,
  email: state.email,
  theplan: state.theplan,
  subscriptionId: state.subscriptionId,
  customerId: state.customerId,
  thesignupcount: state.thesignupcount,
  thetotalloggedout: state.thetotalloggedout,
  theloggedin: state.theloggedin,
  following: state.following,
  follower: state.follower,
  newfollowinglinks: state.newfollowinglinks,
  users: state.users,
  isonline: state.isonline,
  gud: state.gud,
  ischat: state.ischat,
});

const mapDispatchToProps = (dispatch) => ({
  setTextFilter: (text) => dispatch(setTextFilter(text)),

  sortByDescription: (text) => dispatch(sortByDescription(text)),

  startLogout: (data) => dispatch(startLogout(data)),

  setLinks: (links) => dispatch(setLinks(links)),

  setHasrefreshed: (hasrefreshed) => dispatch(setHasrefreshed(hasrefreshed)),

  startAddPhotourl: (photourl) => dispatch(startAddPhotourl(photourl)),

  startAddBmok: (bmok) => dispatch(startAddBmok(bmok)),

  startAddGoogleUserData: (gud) => dispatch(startAddGoogleUserData(gud)),

  startDeleteAccount: (data) => dispatch(startDeleteAccount(data)),

  setTheplan: (theplan) => dispatch(setTheplan(theplan)),

  startAddTheupdatedate: (data) => dispatch(startAddTheupdatedate(data)),

  incrementTotalLoggedOutClickCount: (data) =>
    dispatch(incrementTotalLoggedOutClickCount(data)),

  incrementTotalLoggedOutClickCount2: (data) =>
    dispatch(incrementTotalLoggedOutClickCount2(data)),

  removeAllData: (data) => dispatch(removeAllData(data)),

  setSignup: (data) => dispatch(setSignup(data)),

  clearUsers: () =>
    dispatch({
      type: "CLEAR_USERS",
    }),

  clearFollowing: () =>
    dispatch({
      type: "CLEAR_FOLLOWING",
    }),

  clearFollower: () =>
    dispatch({
      type: "CLEAR_FOLLOWER",
    }),
});

export default connect(mapStateToProps, mapDispatchToProps)(Header);
