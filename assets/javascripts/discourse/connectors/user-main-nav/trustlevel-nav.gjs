import Component from "@glimmer/component";
import { LinkTo } from "@ember/routing";
import { service } from "@ember/service";
import dIcon from "discourse/ui-kit/helpers/d-icon";
import { i18n } from "discourse-i18n";
import { canViewTrustLevelProgress } from "../../lib/trustlevel-visibility.js";

export default class TrustLevelNav extends Component {
  @service currentUser;
  @service siteSettings;

  get visible() {
    return canViewTrustLevelProgress({
      user: this.args.model,
      currentUser: this.currentUser,
      siteSettings: this.siteSettings,
    });
  }

  <template>
    {{#if this.visible}}
      <li class="user-main-nav-outlet trustlevel-nav">
        <LinkTo @model={{@model.username}} @route="user.trustlevel">
          {{dIcon "chart-bar"}}
          <span>{{i18n "trustlevel_display.title"}}</span>
        </LinkTo>
      </li>
    {{/if}}
  </template>
}
