import database, { firebase } from "../firebase/firebase";

// Record errors without making the original operation wait for the log write.
// A logging failure is reported to the console, not thrown back to the caller.
export const logActionError = (error, filename, functionName, uid) => {
  try {
    const currentUser = firebase.auth().currentUser;
    const resolvedUid =
      uid !== undefined && uid !== null && uid !== ""
        ? uid
        : currentUser && currentUser.uid
        ? currentUser.uid
        : "";

    const entry = {
      uid: String(resolvedUid),
      filename: String(filename),
      functionName: String(functionName),
      message: error && error.message ? String(error.message) : String(error),
      errorName: error && error.name ? String(error.name) : "Error",
      errorCode: error && error.code ? String(error.code) : "",
      stack: error && error.stack ? String(error.stack) : "",
      timestamp: Date.now(),
    };

    database.ref("users/errorlogs").push(entry).catch((loggingError) => {
      console.error("Unable to write users/errorlogs:", loggingError);
    });
  } catch (loggingError) {
    console.error("Unable to prepare users/errorlogs entry:", loggingError);
  }
};
