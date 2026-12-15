export const UNSUBMITTED_NAME = "Name not submitted";

export function displayedName(profile) {
  const name = profile && profile.submittedName;
  if (typeof name !== "string") return UNSUBMITTED_NAME;
  const trimmed = name.trim();
  return trimmed && trimmed.length <= 80 && !/[;\x00-\x1f\x7f]/.test(trimmed)
    ? trimmed
    : UNSUBMITTED_NAME;
}

export function currentProfileName(gud, currentUser) {
  const profile = gud && gud.gud;
  return currentUser && profile && profile.uid === currentUser.uid
    ? displayedName(profile)
    : UNSUBMITTED_NAME;
}
