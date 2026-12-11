/**
 * Whether the given viewer may open a user's trust level progress page.
 *
 * Mirrors the visibility rules enforced by the plugin controller:
 * - the viewer must be logged in;
 * - the profile owner and staff can always see the progress;
 * - everyone else can see it only when the site setting is `everyone`.
 *
 * @param {Object} options
 * @param {Object} [options.user] - The user whose profile is being viewed.
 * @param {Object} [options.currentUser] - The viewer.
 * @param {Object} [options.siteSettings] - The site settings service.
 * @returns {boolean}
 */
export function canViewTrustLevelProgress({ user, currentUser, siteSettings }) {
  if (!siteSettings?.trustlevel_display_enabled) {
    return false;
  }

  if (!user || !currentUser) {
    return false;
  }

  const isSelfOrStaff = currentUser.id === user.id || currentUser.staff;

  if (!isSelfOrStaff && user.profile_hidden) {
    return false;
  }

  if (isSelfOrStaff) {
    return true;
  }

  return siteSettings.trustlevel_display_visibility === "everyone";
}
