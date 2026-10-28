import { apiInitializer } from "discourse/lib/api";
import { i18n } from "discourse-i18n";
import TlProgressSummary from "../components/tl-progress-summary.gjs";
import TlProgressSummaryCard from "../components/tl-progress-summary-card.gjs";

export default apiInitializer((api) => {
  const currentUser = api.getCurrentUser();
  if (!currentUser) {
    return;
  }

  // Inject progress into user summary stats section
  api.renderInOutlet("user-summary-stat", TlProgressSummary);

  // Inject progress into user card (before badges)
  api.renderInOutlet("user-card-before-badges", TlProgressSummaryCard);

  // Add sidebar link to own progress page
  api.addCommunitySectionLink({
    name: "trustlevel",
    route: "user.trustlevel",
    models: [currentUser.username],
    text: i18n("trustlevel_display.title"),
    icon: "chart-bar",
  });
});
