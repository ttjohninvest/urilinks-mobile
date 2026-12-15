export const UNSUBMITTED_NAME = "Name not submitted";

export function normalizeSubmittedName(value) {
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  return trimmed && trimmed.length <= 80 && !/[;\x00-\x1f\x7f]/.test(trimmed)
    ? trimmed : "";
}

export function displayedName(profile) {
  return normalizeSubmittedName(profile && profile.submittedName) || UNSUBMITTED_NAME;
}

export function currentProfileName(gud, currentUser) {
  const profile = gud && gud.gud;
  return currentUser && profile && profile.uid === currentUser.uid
    ? displayedName(profile)
    : UNSUBMITTED_NAME;
}
