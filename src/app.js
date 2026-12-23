console.log = () => {};
//
console.log("in app.js in react")
import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import { Provider } from "react-redux";
import AppRouter, { history } from "./routers/AppRouter";

import DesktopReference from "./components/DesktopReference";

import { demoUid } from "./firebase/demoUid";

import {
  startSetFollowing,
  startSetFollower,
  startSetFollowingNewLinks,
} from "./actions/following";

import { startSetIsonline } from "./actions/isonline";
import { startSetChat } from "./actions/ischat";
import setSignup from "./actions/signup";

/////////////////start
//put these in express server because it needs fs
// const router = require('./routers/AppRouter').default;
// const Sitemap = require('react-router-sitemap').default;
// function generateSitemap() {
//   return (
//     new Sitemap(router)
//       .build('https://urilinks.com')
//       .save('./sitemap.xml')
//   );
// }
// generateSitemap();
////////////end

import store from "./store";

import {
  startSetLinks,
  startSetLinksNew,
  startAddLink
} from "./actions/links";

import { startSetLinks2 } from "./actions/links2";
import { startSetPeople } from "./actions/people";
import { startLogout } from "./actions/auth";
import { startSetGoogleUserData } from "./actions/googleuserdata";

import { startSetLinksFileDate } from "./actions/linksfiledate";
import { getSettings } from "./actions/settings";
import { getTheplan, getTheplan2 } from "./actions/theplan";

import {
  getThetotalstars,
  getThetotalstars2
} from "./actions/thetotalstars";

import { startSetUsers } from "./actions/users";
import { startSetIsInfinitescroll } from "./actions/isinfinitescroll";

import {
  getThetotalloggedout,
  getThetotalloggedout2,
} from "./actions/thetotalloggedout";

import {
  getThesharablelink,
  getThesharablelink2,
} from "./actions/thesharablelink";

import { getTheuserscount2 } from "./actions/theuserscount";

import {
  getThesignupcount,
  getThesignupcount2,
} from "./actions/thesignupcount";

import {
  getTheuserscounti,
  getTheuserscounti2,
} from "./actions/theuserscounti";

import {
  getThehashtagsisopen,
  getThehashtagsisopen2,
} from "./actions/thehashtagsisopen";

import {
  getTheothersisopen,
  getTheothersisopen2,
} from "./actions/theothersisopen";

import {
  getTheloggedin,
  getTheloggedin2
} from "./actions/theloggedin";

import {
  getTheupdatedate,
  getTheupdatedate2
} from "./actions/theupdatedate";

import { login, logout } from "./actions/auth";
import { setSettings } from "./actions/settings";
import { getCustomerId } from "./actions/customerid";
import { getSubscriptionId } from "./actions/subscriptionid";

import "normalize.css/normalize.css";
import "./styles/styles.scss";
import "./styles/tailwind.generated.css";
import "react-dates/lib/css/_datepicker.css";

import { firebase } from "./firebase/firebase";
import LoadingPage from "./components/LoadingPage";
import CatFetcher from "./components/CatFetcher";

//alert("imports done")

let hasRendered = false;

const renderApp = (store) => {
  console.log("about to render the app");

  ReactDOM.render(
    <Provider store={store}>
      <AppRouter />
    </Provider>,
    document.getElementById("app"),
  );
};

let id3 = null;

const params = new URLSearchParams(window.location.search);
const signup = params.get("signup");
const isDemonstration = params.get("demonstration") === "yes";

let id2;
let id = params.get("id");

id2 = id;

let z2 = params.get("z2");

console.log("1 z2=" + z2);
console.log("1 signup=" + signup);
console.log("1 id=" + id);

let x10 = params.get("x");

let theStore = store.getState();

console.log(
  "theStore.theplan.plan=" + theStore.theplan.plan
);

store.subscribe(() => {
  console.log(
    "A,theStore=" + JSON.stringify(theStore)
  );
});

store
  .dispatch(getTheuserscount2())
  .then(() => {})
  .catch((error) => {
    console.log("app.js,theuserscount, error", error);
  });

console.log("app.js, 0th one abc");

// Wait for Firebase Authentication before choosing
// which section of App.js should run.

// firebase.auth().signOut().then(() => {
//   console.log("FIREBASE SIGNED OUT");
//   console.log(
//     "CURRENT USER =",
//     firebase.auth().currentUser
//   );
// });

firebase.auth().onAuthStateChanged((user) => {


console.log(
  "APP.JS FIREBASE PROJECT =",
  firebase.app().options.projectId
);

console.log(
  "APP.JS FIREBASE AUTH UID =",
  firebase.auth().currentUser
    ? firebase.auth().currentUser.uid
    : "none"
);

  console.log(
    "APP AUTH READY, UID =",
    user ? user.uid : "none"
  );

  // Demonstration or shared page, or no signed-in user.
  // if (
  //   isDemonstration ||
  //   id !== null ||
  //   (!user && signup !== "signup")
  // ) {

  const isReadonly = params.get("x") === "readonly";
//const isHomePage = window.location.pathname === "/";
const isHomePage =
  window.location.pathname === "/" //&& !user;


if (isHomePage && user) {
  console.log("SIGNING OUT USER ON DEMONSTRATION PAGE");

  firebase.auth().signOut().then(() => {
    store.dispatch(logout());

    console.log(
      "DEMONSTRATION FIREBASE USER =",
      firebase.auth().currentUser
    );
  });

  return;
}

console.log("app.js, isHomePage="+isHomePage)
console.log("app.js, isReadonly="+isReadonly)
console.log("app.js, isDemonstration="+isDemonstration)
console.log("app.js, id="+id)
console.log("app.js, !user="+!user)
console.log("app.js, signup="+signup)


const expr =
  isHomePage ||
  isReadonly;


  // ||
  //isReadonly ||
  //isDemonstration ||
  //id !== null ||
  //(!user && signup !== "signup")
  //true

  console.log("app.js, expr="+expr)

if (expr) {

    console.log("app.js, 1st one abc");

    window.localStorage.setItem("notloggedin", "1");

    if (id2 !== null) {
      console.log("app.js, 2nd one abc");
      //store.dispatch(login(id2));
    } else {
      console.log("app.js, 3rd one abc");

      const projectId = firebase.app().options.projectId;

      id2 = demoUid;

      console.log("DEMONSTRATION PROJECT ID =", projectId);
      console.log("DEMONSTRATION UID =", id2);

      // Do not log in the default user.
      // Use id2 only to display public links.
    }

    // Chat initialization for signed-in users occurs
    // in the authenticated branch below.

    console.log("app.js, CALLING THE FIRST RENDER");
    console.log("APP INITIALIZATION id2 =", id2);
    console.log(
      "APP INITIALIZATION auth.uid =",
      store.getState().auth.uid
    );
    console.log("APP INITIALIZATION signup =", signup);

    try {
      store

        .dispatch(startSetLinks(id2))
        .then(() => {
          store
            .dispatch(getTheplan2(id2))
            .then(() => {
              store
                .dispatch(getThetotalstars2(id2))
                .then(() => {
                  store
                    .dispatch(getTheupdatedate2(id2))
                    .then(() => {
                      store
                        .dispatch(getThehashtagsisopen2(id2))
                        .then(() => {
                          store
                            .dispatch(getThesharablelink2(id2))
                            .then(() => {
                              store
                                .dispatch(getThesignupcount2())
                                .then(() => {
                                  store
                                    .dispatch(getThetotalloggedout2())
                                    .then(() => {
                                      if (id === null) {
                                        store
                                          .dispatch(getTheuserscounti2(id2))
                                          .then(() => {
                                            store
                                              .dispatch(getTheloggedin2())
                                              .then(() => {
                                                store
                                                  .dispatch(startSetUsers())
                                                  .then(() => {
                                                    store
                                                      .dispatch(
                                                        getTheothersisopen2(id2),
                                                      )
                                                      .then(() => {
                                                        store
                                                          .dispatch(
                                                            startSetFollowing(
                                                              id2,
                                                            ),
                                                          )
                                                          .then(() => {
                                                            store
                                                              .dispatch(
                                                                startSetFollower(
                                                                  id2,
                                                                ),
                                                              )
                                                              .then(() => {
                                                                store
                                                                  .dispatch(
                                                                    startSetFollowingNewLinks(
                                                                      id2,
                                                                    ),
                                                                  )
                                                                  .then(() => {
                                                                    store
                                                                      .dispatch(
                                                                        startSetIsonline(
                                                                          id2,
                                                                        ),
                                                                      )
                                                                      .then(() => {
                                                                        // Chat notifications
                                                                        // use authenticated UID.
                                                                        return Promise.resolve();
                                                                      })
                                                                      .then(() => {
                                                                        return store
                                                                          .dispatch(
                                                                            startSetIsInfinitescroll(
                                                                              id2,
                                                                            ),
                                                                          )
                                                                          .then(() => {
                                                                            renderApp(
                                                                              store,
                                                                              signup,
                                                                            );
                                                                          })
                                                                          .catch(
                                                                            (error) => {
                                                                              console.log(
                                                                                "theplan, error",
                                                                                error,
                                                                              );
                                                                            },
                                                                          );
                                                                      })
                                                                      .catch(
                                                                        (error) => {
                                                                          console.log(
                                                                            "theplan, error",
                                                                            error,
                                                                          );
                                                                        },
                                                                      );
                                                                  })
                                                                  .catch(
                                                                    (error) => {
                                                                      console.log(
                                                                        "theplan, error",
                                                                        error,
                                                                      );
                                                                    },
                                                                  );
                                                              })
                                                              .catch((error) => {
                                                                console.log(
                                                                  "theplan, error",
                                                                  error,
                                                                );
                                                              });
                                                          })
                                                          .catch((error) => {
                                                            console.log(
                                                              "theplan, error",
                                                              error,
                                                            );
                                                          });
                                                      })
                                                      .catch((error) => {
                                                        console.log(
                                                          "theplan, error",
                                                          error,
                                                        );
                                                      });
                                                  })
                                                  .catch((error) => {
                                                    console.log(
                                                      "theplan, error",
                                                      error,
                                                    );
                                                  });
                                              })
                                              .catch((error) => {
                                                console.log(
                                                  "theplan, error",
                                                  error,
                                                );
                                              });
                                          })
                                          .catch((error) => {
                                            console.log(
                                              "thehashtagsisopen, error",
                                              error,
                                            );
                                          });
                                      } else {
                                        // Shared page
                                        renderApp(store, signup);
                                      }
                                    })
                                    .catch((error) => {
                                      console.log("theplan, error", error);
                                    });
                                })
                                .catch((error) => {
                                  console.log("theplan, error", error);
                                });
                            })
                            .catch((error) => {
                              console.log(
                                "thehashtagsisopen, error",
                                error
                              );
                            });
                        })
                        .catch((error) => {
                          console.log(
                            "thehashtagsisopen, error",
                            error
                          );
                        });
                    })
                    .catch((error) => {
                      console.log(
                        "thetotalstars, error",
                        error
                      );
                    });
                })
                .catch((error) => {
                  console.log("thetotalstars, error", error);
                });
            })
            .catch((error) => {
              console.log("theplan, error", error);
            });
        })
        .catch((error) => {
          console.log("error", error);
        });
    } catch (e) {
      console.log("app.js part 1, error=" + e);
    }

  } else {
    // Authenticated user section.

    console.log("app.js, 4th one abc");

    store.dispatch(setSignup({ signup: true }));

    try {
      console.log("app.js, 5th one abc");

      if (user) {
        console.log(
          "app.js, CALLING THE SECOND RENDER, user.uid=" +
          user.uid
        );

        console.log("app.js, 6th one abc");
        console.log(
          "logged in user=" + JSON.stringify(user)
        );

        store.dispatch(login(user.uid));

        window.localStorage.setItem("notloggedin", "0");

        store
          .dispatch(startSetLinksNew(user.uid))
          .then(() => {
             console.log("startSetLinksNew FINISHED");
  console.log("CALLING getTheplan, UID =", user.uid);
            store
              .dispatch(getTheplan(user.uid))
              .then(() => {
                store
                  .dispatch(getThetotalstars(user.uid))
                  .then(() => {
                    store
                      .dispatch(getTheupdatedate(user.uid))
                      .then(() => {
                        store
                          .dispatch(getThehashtagsisopen(user.uid))
                          .then(() => {
                            store
                              .dispatch(getThesharablelink(user.uid))
                              .then(() => {
                                store
                                  .dispatch(getTheuserscounti(user.uid))
                                  .then(() => {
                                    store
                                      .dispatch(getThesignupcount(z2))
                                      .then(() => {
                                        store
                                          .dispatch(getThetotalloggedout())
                                          .then(() => {
                                            store
                                              .dispatch(
                                                getTheloggedin(user.uid),
                                              )
                                              .then(() => {
                                                store
                                                  .dispatch(
                                                    startSetUsers(user.uid),
                                                  )
                                                  .then(() => {
                                                    store
                                                      .dispatch(
                                                        getTheothersisopen(
                                                          user.uid,
                                                        ),
                                                      )
                                                      .then(() => {
                                                        store
                                                          .dispatch(
                                                            startSetFollowing(
                                                              user.uid,
                                                            ),
                                                          )
                                                          .then(() => {
                                                            store
                                                              .dispatch(
                                                                startSetFollower(
                                                                  user.uid,
                                                                ),
                                                              )
                                                              .then(() => {
                                                                store
                                                                  .dispatch(
                                                                    startSetFollowingNewLinks(
                                                                      user.uid,
                                                                    ),
                                                                  )
                                                                  .then(() => {
                                                                    store
                                                                      .dispatch(
                                                                        startSetIsonline(
                                                                          user.uid,
                                                                        ),
                                                                      )
                                                                      .then(() => {
                                                                        return store
                                                                          .dispatch(
                                                                            startSetChat(
                                                                              user.uid,
                                                                            ),
                                                                          );
                                                                      })
                                                                      .then(() => {
                                                                        return store
                                                                          .dispatch(
                                                                            startSetIsInfinitescroll(
                                                                              user.uid,
                                                                            ),
                                                                          );
                                                                      })
                                                                      .then(() => {
                                                                        renderApp(
                                                                          store,
                                                                          signup,
                                                                        );
                                                                      })
                                                                      .catch(
                                                                        (error) => {
                                                                          console.log(
                                                                            "theplan, error",
                                                                            error,
                                                                          );
                                                                        },
                                                                      );
                                                                  })
                                                                  .catch(
                                                                    (error) => {
                                                                      console.log(
                                                                        "theplan, error",
                                                                        error,
                                                                      );
                                                                    },
                                                                  );
                                                              })
                                                              .catch(
                                                                (error) => {
                                                                  console.log(
                                                                    "theplan, error",
                                                                    error,
                                                                  );
                                                                },
                                                              );
                                                          })
                                                          .catch((error) => {
                                                            console.log(
                                                              "theplan, error",
                                                              error,
                                                            );
                                                          });
                                                      })
                                                      .catch((error) => {
                                                        console.log(
                                                          "theplan, error",
                                                          error,
                                                        );
                                                      });
                                                  })
                                                  .catch((error) => {
                                                    console.log(
                                                      "theplan, error",
                                                      error,
                                                    );
                                                  });
                                              })
                                              .catch((error) => {
                                                console.log(
                                                  "theplan, error",
                                                  error,
                                                );
                                              });
                                          })
                                          .catch((error) => {
                                            console.log(
                                              "theplan, error",
                                              error,
                                            );
                                          });
                                      })
                                      .catch((error) => {
                                        console.log(
                                          "theplan, error",
                                          error
                                        );
                                      });
                                  })
                                  .catch((error) => {
                                    console.log(
                                      "theplan, error",
                                      error
                                    );
                                  });
                              })
                              .catch((error) => {
                                console.log(
                                  "theplan, error",
                                  error
                                );
                              });
                          })
                          .catch((error) => {
                            console.log("theplan, error", error);
                          });
                      })
                      .catch((error) => {
                        console.log("theplan, error", error);
                      });
                  })
                  .catch((error) => {
                    console.log("theplan, error", error);
                  });
              })
              .catch((error) => {
                console.log("theplan, error", error);
              });
          })
          .catch((error) => {
            console.log("error", error);
          });

      } else {
        console.log("logout happened");

        store.dispatch(logout());
        renderApp(store, signup);
        history.push("/");
      }

    } catch (e) {
      console.log("app.js part 2, error=" + e);
    }
  }
});

console.log("APP.JS IS STARTING");

// ReactDOM.render(
//   <LoadingPage />,
//   document.getElementById("app")
// );

ReactDOM.render(
   <DecktopReference />,
   document.getElementById("app")
 );

//ReactDOM.render(<CatFetcher />, document.getElementById("app"));
