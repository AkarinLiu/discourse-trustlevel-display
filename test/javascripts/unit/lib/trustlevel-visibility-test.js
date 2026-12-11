import { module, test } from "qunit";
import { canViewTrustLevelProgress } from "discourse/plugins/discourse-trustlevel-display/discourse/lib/trustlevel-visibility";

module("Unit | Lib | trustlevel-visibility", function () {
  const owner = { id: 1, username: "owner" };
  const otherUser = { id: 2, username: "other" };
  const staffUser = { id: 3, username: "staff", staff: true };

  function settings(overrides = {}) {
    return {
      trustlevel_display_enabled: true,
      trustlevel_display_visibility: "only_self",
      ...overrides,
    };
  }

  test("hides progress when the plugin is disabled", function (assert) {
    assert.false(
      canViewTrustLevelProgress({
        user: owner,
        currentUser: owner,
        siteSettings: settings({ trustlevel_display_enabled: false }),
      })
    );
  });

  test("hides progress from anonymous visitors", function (assert) {
    assert.false(
      canViewTrustLevelProgress({
        user: owner,
        currentUser: null,
        siteSettings: settings(),
      })
    );
  });

  test("shows progress to the profile owner", function (assert) {
    assert.true(
      canViewTrustLevelProgress({
        user: owner,
        currentUser: owner,
        siteSettings: settings(),
      })
    );
  });

  test("shows progress to staff", function (assert) {
    assert.true(
      canViewTrustLevelProgress({
        user: owner,
        currentUser: staffUser,
        siteSettings: settings(),
      })
    );
  });

  test("hides progress from others when visibility is only_self", function (assert) {
    assert.false(
      canViewTrustLevelProgress({
        user: owner,
        currentUser: otherUser,
        siteSettings: settings(),
      })
    );
  });

  test("shows progress to others when visibility is everyone", function (assert) {
    assert.true(
      canViewTrustLevelProgress({
        user: owner,
        currentUser: otherUser,
        siteSettings: settings({ trustlevel_display_visibility: "everyone" }),
      })
    );
  });

  test("hides progress for hidden profiles", function (assert) {
    assert.false(
      canViewTrustLevelProgress({
        user: { ...owner, profile_hidden: true },
        currentUser: otherUser,
        siteSettings: settings({ trustlevel_display_visibility: "everyone" }),
      })
    );
  });

  test("still shows progress for hidden profiles to staff", function (assert) {
    assert.true(
      canViewTrustLevelProgress({
        user: { ...owner, profile_hidden: true },
        currentUser: staffUser,
        siteSettings: settings(),
      })
    );
  });
});
