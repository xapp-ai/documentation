// The help sidebar, by what a business owner is trying to do.
// Page URLs come from the file paths under help/, not from this file, so moving an entry
// between sections never changes a URL. Pages under /docs (the partner and agent guides)
// are linked here so owners and partners find them from the help pages too.
//
// Adding a page: put it in the section that matches the task, one id per line. If it is a
// main guide for its section, link it from help/index.md (the /help/ home) too.
// The type: "link" entries point at /docs pages: renaming one of those pages means updating
// its href here.

const doc = (id, label) => ({ type: "doc", id, label });

const sidebars = {
  help: [
    doc("index", "Help Home"),
    {
      type: "category",
      label: "Getting Started",
      link: { type: "doc", id: "getting-started" },
      items: [
        doc("studio/getting-started", "Your Studio Home"),
        doc("studio/assistant", "Studio Assistant"),
        doc("studio/competitor-map", "Competitor Map"),
        doc("features", "All Features"),
        doc("use-cases", "Use Cases"),
        doc("technology", "How the AI Works"),
        {
          type: "category",
          label: "Install on Your Website",
          link: { type: "doc", id: "install" },
          // Same order as help/install.md: WordPress (featured), site builders A–Z, hosted pages, then developer guides
          items: [
            "install/wordpress",
            "install/drupal",
            "install/duda",
            "install/framer",
            "install/godaddy",
            "install/hubspot",
            "install/joomla",
            "install/shopify",
            "install/site123",
            "install/squarespace",
            "install/webflow",
            "install/weebly",
            "install/wix",
            "install/zyro",
            "install/voolt",
            "install/landing-page",
            "install/javascript",
        "install/embed-form",
            "install/react",
            "install/vue",
            "install/angular",
            "install/svelte",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Leads",
      items: [
        doc("leads/lead-capture", "Lead Capture"),
        doc("leads/lead-lifecycle", "Lead Lifecycle and Stages"),
        doc("leads/lead-origin", "Lead Origin"),
        doc("leads/test-leads", "Test Leads"),
        doc("leads/revenue-and-roi", "Revenue and ROI"),
        doc("leads/lead-alerts", "Lead Alerts"),
        doc("leads/email-settings", "Email Settings"),
        doc("leads/monthly-recap", "Monthly Recap"),
        doc("transcripts/phone-calls", "Phone Call Transcripts"),
        doc("get-more-leads", "Get More Leads"),
      ],
    },
    {
      type: "category",
      label: "Booking and Availability",
      items: [
        doc("get-xapp-ai", "Book Online (get.xapp.ai)"),
        doc("channels/reserve-with-google", "Reserve with Google"),
        doc("channels/booking-page-form", "Booking Page Form and Links"),
        doc("channels/booking-page-trust-signals", "Booking Page Trust Signals"),
        doc("availability/bookings-and-availability", "Bookings & Availability"),
        doc("availability/holidays-and-time-off", "Holidays & Time Off"),
        doc("availability/availability-check-in", "Availability Check-In"),
        doc("availability/calendar-preview", "Calendar Preview"),
        doc("guides/create-google-business-profile", "Create a Google Business Profile"),
      ],
    },
    {
      type: "category",
      label: "Widgets and Channels",
      items: [
        doc("channels/widget-settings", "Widget Settings and Plans"),
        doc("channels/chat-widget", "Website Chat"),
        doc("live-chat/overview", "Live Chat"),
        doc("channels/form-widget", "Contact & Scheduling Form"),
        doc("channels/booking-assist", "Booking Assist"),
        doc("forms/address-fields", "Form Address Fields"),
        doc("channels/intelligent-search", "Intelligent Search"),
      ],
    },
    {
      type: "category",
      label: "Integrations",
      link: { type: "doc", id: "integrations" },
      items: [
        doc("integrations/call-connect", "Call Connect"),
        {
          type: "category",
          label: "Field Service Software",
          items: [
            doc("integrations/integration-fieldpulse", "FieldPulse"),
            doc("integrations/integration-housecall-pro", "Housecall Pro"),
            {
              type: "category",
              label: "Jobber",
              link: { type: "doc", id: "integrations/integration-jobber" },
              items: [doc("integrations/jobber/how-to-upgrade-request", "Upgrade a Request to a Job or Quote")],
            },
            doc("integrations/integration-serviceminder", "ServiceMinder"),
            doc("integrations/integration-service-titan", "ServiceTitan"),
          ],
        },
        doc("integrations/integration-calendar", "Google Calendar and Outlook"),
        {
          type: "category",
          label: "CRM",
          items: [
            doc("integrations/integration-gohighlevel", "GoHighLevel"),
            doc("integrations/integration-lacrm", "Less Annoying CRM"),
            doc("integrations/integration-leadperfection", "LeadPerfection"),
            doc("integrations/integration-opta", "Opta"),
          ],
        },
        {
          type: "category",
          label: "Ads and Analytics",
          items: [
            doc("integrations/integration-ga4", "Google Analytics 4"),
            doc("integrations/integration-meta", "Meta (Facebook)"),
          ],
        },
        {
          type: "category",
          label: "Webhooks and Automation",
          items: [
            doc("integrations/integration-webhook", "Webhook"),
            doc("integrations/integration-zapier", "Zapier"),
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Traffic and Reports",
      link: { type: "doc", id: "traffic/overview" },
      items: [
        doc("traffic/caught-vs-missed", "Caught vs Missed"),
        doc("traffic/action-bar-clicks", "Action Bar Clicks"),
        doc("traffic/filter-by-device", "Filter Traffic"),
        doc("traffic/agent-readiness", "Agent Readiness"),
        doc("traffic/agentic-readiness", "Agentic Readiness"),
      ],
    },
    {
      type: "category",
      label: "Organization Settings",
      items: [
        doc("organization/settings", "Organization Settings"),
        doc("organization/agency-client-map", "Agency Client Map"),
        doc("organization/agentic-readiness", "Agentic Readiness"),
      ],
    },
    {
      type: "category",
      label: "AI Assistants and Agents",
      items: [
        doc("ai/business-description", "Business Description"),
        doc("ai/high-value-lead", "High Value Lead"),
        doc("ai/ai-faqs", "AI FAQs"),
        {
          type: "category",
          label: "XAPP Analyst",
          link: { type: "doc", id: "analyst" },
          items: [
            doc("analyst/getting-access", "Getting Access"),
            doc("analyst/sample-queries", "Sample Queries & Reports"),
            doc("analyst/update-availability", "Update Availability"),
            doc("analyst/studio-tools", "Studio Assistant Tools"),
          ],
        },
        { type: "link", label: "AI Agent Discovery", href: "/docs/ai-agents/ai-agent-discovery" },
      ],
    },
    {
      type: "category",
      label: "The Right Pro",
      link: { type: "doc", id: "the-right-pro/index" },
      items: [
        doc("the-right-pro/claim-your-page", "Claim Your Page"),
        doc("the-right-pro/your-activity", "Your Activity"),
        doc("the-right-pro/edit-your-page", "Edit Your Page"),
        doc("the-right-pro/ai-readiness-score", "AI Readiness Score"),
        doc("the-right-pro/pro-rank", "Pro Rank"),
        doc("the-right-pro/weekly-digest", "Weekly Digest"),
      ],
    },
    {
      type: "category",
      label: "Partner API",
      items: [
        { type: "link", label: "Partner Integration", href: "/docs/partners/partner-integration" },
        { type: "link", label: "Partner API Keys", href: "/docs/partners/partner-api-keys" },
        { type: "link", label: "Availability API", href: "/docs/partners/availability-api" },
        { type: "link", label: "Partner Tools", href: "/docs/partners/partner-tools" },
        { type: "link", label: "White-Label Branding", href: "/docs/partners/white-label-branding" },
      ],
    },
    {
      type: "category",
      label: "Help and FAQs",
      items: [
        {
          type: "category",
          label: "FAQs",
          link: { type: "doc", id: "faqs" },
          items: [
            "faqs/how-can-i-find-your-pricing",
            "faqs/how-do-i-update-my-subscription",
            "faqs/how-do-i-cancel-my-subscription",
            "faqs/what-happens-after-cancellation",
            "faqs/how-do-i-delete-my-app",
            "faqs/how-do-i-delete-my-organization",
            "faqs/how-do-i-delete-my-data",
          ],
        },
        doc("support", "Support"),
        {
          type: "category",
          label: "Videos",
          items: ["videos/chat", "videos/search", "videos/gbm"],
        },
        {
          type: "category",
          label: "Training Series",
          items: [
            "training-series/welcome",
            "training-series/crawling",
            "training-series/content",
            "training-series/styling-chat",
            "training-series/deployment",
            "training-series/metrics",
          ],
        },
      ],
    },
  ],
};

module.exports = sidebars;
