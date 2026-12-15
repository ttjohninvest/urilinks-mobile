import { useEffect, useState } from "react";
import database from "./firebase";
import { normalizeSubmittedName } from "../features/submittedName/nameUtils";

// Keep exactly the four-level path introduced by the privacy migration.
export const chatKey = (initiatorUid, recipientUid) =>
  `${initiatorUid}/uid/${recipientUid}/uid`;

export const chatIndexUpdates = (initiatorUid, recipientUid, value) => ({
  [`chat/inbox/${recipientUid}/${initiatorUid}`]: value,
  [`chat/outbox/${initiatorUid}/${recipientUid}`]: value
});

// Existing inbox/outbox rules do not allow @ in display names.
export const chatDisplayName = (value) => {
  const name = typeof value === "string" ? value.trim() : "";
  return name && name !== "uid" && !name.includes("@")
    ? name : "Name not submitted";
};

// Names are query values, never Firebase keys or URL path segments.
export const chatUrl = (id2, id, submittedName2, submittedName1, setting) => {
  const params = new URLSearchParams({
    ni: "3", chatsetting: String(setting), signup: "signup",
    submittedName2: chatDisplayName(submittedName2),
    submittedName1: chatDisplayName(submittedName1)
  });
  return `/chat/${encodeURIComponent(id2)}/uid/${encodeURIComponent(id)}/uid/?${params.toString()}`;
};

// Read the submitted name by UID, never from the URL or old display name.
export const useChatSubmittedName = (uid) => {
  const [profile, setProfile] = useState({ uid: null, name: "" });

  useEffect(() => {
    if (!uid) return undefined;
    let active = true;
    const ref = database.ref(`users/${uid}/gud/gud/submittedName`);
    const onValue = (snapshot) => {
      if (active) {
        setProfile({ uid, name: normalizeSubmittedName(snapshot.val()) });
      }
    };
    const onError = (error) => {
      if (active) setProfile({ uid, name: "" });
      console.log("Unable to read chat submittedName:", uid, error);
    };
    ref.on("value", onValue, onError);
    return () => {
      active = false;
      ref.off("value", onValue);
    };
  }, [uid]);

  return profile.uid === uid && profile.name
    ? profile.name : "Name not submitted";
};
