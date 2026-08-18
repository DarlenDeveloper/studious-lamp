PROJECT: Uganda Investment Authority — Investment Facilitation Management Platform Demo

Build a polished, interactive web-platform demo using Next.js.

The platform will demonstrate how the Uganda Investment Authority can manage foreign-investor onboarding, case facilitation, government-agency coordination, documentation, tasks, progress and administrative oversight.

This demo will focus on two user roles:

1. UIA Administrator
2. Case Facilitator

The investor-facing mobile application is outside the scope of this web demo.

PLATFORM PURPOSE

The system centralises the investor-onboarding process and enables UIA teams to:

* Register and monitor investor cases.
* Assign investors to case facilitators.
* Track onboarding progress.
* Coordinate requests involving URSB, URA, immigration, banks, insurance providers and other relevant organisations.
* Monitor outstanding investor documents.
* Track facilitator tasks and deadlines.
* Identify delayed or at-risk cases.
* Prepare progress reports.
* Review organisation-wide performance.
* Manage escalations and administrative activity.

All names, statistics, case references and performance figures must be labelled or treated as illustrative demo data.

ENTRY EXPERIENCE

Create a premium UIA-branded welcome page.

The page should contain:

* Official UIA logo.
* Heading: “Investment Facilitation Management Platform”
* Supporting text: “A unified workspace for managing investor onboarding, agency coordination and case progress.”
* Secure portal indicator.
* Primary button: “Access demonstration”
* Clean institutional illustration or subtle abstract background.
* No generic stock-dashboard imagery.

Use the official UIA visual direction:

* Primary red: #DD183B
* Dark red: #CC1939
* Information blue: #55BCEA
* UIA yellow: #FADD01
* Dark text: #111827
* Secondary text: #667085
* Background: #F8FAFC
* Cards: #FFFFFF
* Borders: #E2E7EC
* Success green: #167A52

Use Poppins for headings and Inter for interface text.

CHOOSE ACCOUNT TYPE

After selecting “Access demonstration”, show a dedicated account-type selection page.

Heading:

“Choose your account type”

Supporting text:

“Select a demonstration role to explore the appropriate UIA workspace.”

Display two large account cards.

ACCOUNT 1 — UIA ADMINISTRATOR

Icon:
Administrative shield, organisation or government-building icon.

Title:
“UIA Administrator”

Description:
“Access an organisation-wide overview of investor cases, facilitator workloads, agency performance, escalations and platform activity.”

Capabilities:

* View all investor cases.
* Monitor onboarding performance.
* Manage facilitator workloads.
* Review agency-response performance.
* Monitor risks and escalations.
* Access reports and audit activity.

Demo user:

* Name: David Kato
* Role: UIA Administrator

Button:
“Continue as Administrator”

ACCOUNT 2 — CASE FACILITATOR

Icon:
Professional user, briefcase or case-management icon.

Title:
“Case Facilitator”

Description:
“Manage assigned investor cases, daily tasks, documents, agency requests, deadlines and progress updates.”

Capabilities:

* View assigned investor cases.
* Manage daily tasks.
* Track required documents.
* Follow up with government agencies.
* Update investor progress.
* Identify cases requiring attention.

Demo user:

* Name: Sarah Nakato
* Role: Case Facilitator

Button:
“Continue as Facilitator”

ACCOUNT-SELECTION BEHAVIOUR

* Selecting a card should visibly activate it.
* Only one role may be selected at a time.
* The continue button should remain disabled until a role is selected.
* Show hover, focus, selected, pressed and disabled states.
* Store the selected role locally for the demo.
* No real authentication backend is required.
* Add a small “Demo environment” badge.
* Do not request real passwords or personal information.

After selection, show a short loading state:

“Preparing your workspace…”

Then redirect to the appropriate dashboard.

UIA ADMINISTRATOR DASHBOARD

The administrator dashboard provides an organisation-wide strategic view.

It should answer:

* How many investors are being supported?
* How many cases are active or completed?
* Where are investors experiencing delays?
* Which facilitators have excessive workloads?
* Which agencies have outstanding requests?
* Which cases require escalation?

Administrator navigation:

* Executive Overview
* Investor Portfolio
* Case Management
* Facilitators
* Agency Coordination
* Compliance
* Reports & Analytics
* Users & Access
* Audit Logs
* System Settings

Main administrator metrics:

* Investor profiles: 148
* Active cases: 96
* Completed onboarding: 38
* Cases at risk: 14
* Average completion: 71%

Main dashboard sections:

1. Investor onboarding funnel

Display the distribution of investors through:

* Profiles created
* Profile approved
* URSB registration
* URA registration
* Banking and compliance
* Onboarding completed

Highlight the stage with the largest delay.

2. Case health

Display:

* On track
* Needs attention
* At risk
* Escalated

Allow the administrator to select a segment and filter related information.

3. Facilitator workload

Show a table containing:

* Facilitator name
* Active cases
* Pending tasks
* Average case completion
* Capacity
* Workload status

Use capacity bars and status labels such as:

* Available
* Balanced
* High workload
* Near capacity

4. Agency performance

Show:

* Agency name
* Open requests
* Average response time
* Percentage within target
* Performance trend

Include URSB, URA, immigration, banking partners and insurance partners.

5. Escalations requiring attention

Show:

* Investor
* Issue
* Assigned facilitator
* Age of escalation
* Priority
* Required action

6. Cases by investment sector

Display a clean horizontal bar chart for:

* Agribusiness
* Energy
* ICT
* Manufacturing
* Tourism
* Other

7. Recent administrative activity

Include actions such as:

* Cases reassigned.
* Reports generated.
* Response targets updated.
* Facilitator accounts approved.

CASE FACILITATOR DASHBOARD

The facilitator dashboard is a personal operational workspace.

It should answer:

* Which assigned cases require attention?
* What tasks are due today?
* Which investors have missing documents?
* Which agencies have not responded?
* Which deadlines are approaching?
* What progress updates have recently occurred?

Facilitator navigation:

* Overview
* Investor Cases
* Tasks
* Documents
* Agency Requests
* Progress Reports
* Messages
* Help & Support
* Settings

Main facilitator metrics:

* Active cases: 24
* Pending actions: 11
* Agency requests: 8
* Average completion: 68%

Main dashboard sections:

1. Priority cases

Show assigned investor cases with:

* Investor name
* Case reference
* Sector
* Current onboarding stage
* Progress percentage
* Next action
* Due date
* Priority
* Overflow menu

2. Onboarding pipeline

Display assigned cases across:

* Profile review
* URSB
* URA
* Banking
* Compliance
* Completed

Highlight bottlenecks without using excessive colours.

3. Today’s tasks

Each task should contain:

* Completion checkbox
* Task title
* Investor name
* Time
* Category
* Priority
* Reschedule action

Allow checkboxes to work locally in the demo.

4. Agency-response status

Display requests awaiting responses from:

* URSB
* URA
* Banking partners
* Immigration

Show outstanding-request counts and illustrative average response times.

5. Documents requiring attention

Display:

* Investor name
* Document
* Status
* Submission date
* Required action

Possible statuses:

* Awaiting upload
* Under review
* Correction required
* Verified
* Expired

6. Recent activity

Use a timeline showing document verification, agency feedback, progress reports and scheduled investor calls.

SHARED PLATFORM FEATURES

Both dashboards must include:

* Fixed desktop sidebar.
* Responsive top navigation.
* Global search.
* Notification dropdown.
* Signed-in demo-user profile.
* Date or date-range controls.
* Consistent status chips.
* Loading skeletons.
* Empty states.
* Error states.
* Hover and focus states.
* Accessible keyboard navigation.
* “Switch account type” option in the user menu.

Selecting “Switch account type” should return the user to the account-selection page without reloading the entire application.

DEMO INTERACTIONS

The demo should feel functional even without a production backend.

Implement local interactions for:

* Choosing an account type.
* Switching between roles.
* Filtering tables.
* Searching cases.
* Opening notification menus.
* Selecting chart segments.
* Completing facilitator tasks.
* Opening case-detail drawers.
* Viewing document information in a modal.
* Opening escalation details.
* Changing date filters.
* Showing report-export options.
* Displaying toast confirmations.

Do not create fake payments, approvals or external-agency integrations.

CASE DETAIL DRAWER

Clicking an investor case should open a side drawer containing:

* Investor name.
* Case reference.
* Sector.
* Assigned facilitator.
* Current stage.
* Completion percentage.
* Next action.
* Upcoming deadline.
* Required documents.
* Recent activity.
* Agency requests.
* Risk status.

Keep the user on the dashboard instead of creating unnecessary pages.

TECHNICAL DIRECTION

Use:

* Next.js with the App Router.
* TypeScript.
* Tailwind CSS.
* Reusable React components.
* Local mock data.
* Local state or context for the selected demonstration role.
* A chart library only where charts materially improve understanding.
* Lucide icons or another single consistent outline-icon library.

Recommended route structure:

* / — UIA welcome page
* /choose-account — account-type selection
* /admin/dashboard — UIA Administrator dashboard
* /facilitator/dashboard — Case Facilitator dashboard

Protect role routes within the demo:

* An administrator role should enter the administrator dashboard.
* A facilitator role should enter the facilitator dashboard.
* Direct access without a selected role should return to account selection.

DESIGN QUALITY

The product must feel like a modern investment-management platform, not an outdated government portal.

Use:

* Large, clear headings.
* Strong information hierarchy.
* Generous whitespace.
* Thin card borders.
* Subtle shadows.
* 14–16px desktop card radii.
* An 8px spacing system.
* Responsive tables.
* Clear status labels.
* Restrained use of UIA red.
* Blue for information and active workflow states.
* Green only for verified success.
* Yellow or gold for attention and warnings.

Avoid:

* Heavy gradients.
* Glassmorphism.
* Oversized charts.
* Large red backgrounds.
* Fake investment amounts.
* Unverified government fees.
* Promotional landing-page sections.
* Random stock photographs.
* Excessive animations.
* Duplicate information across dashboards.

RESPONSIVE BEHAVIOUR

* Optimise for 1440px desktop screens.
* Support common laptop widths.
* Allow the sidebar to collapse into an icon rail.
* Allow KPI cards to wrap.
* Make large tables horizontally scrollable.
* Move secondary panels beneath primary content at narrower widths.
* Do not convert the dashboards into mobile-app screens.

FINAL DEMO EXPERIENCE

The demonstration should communicate that the UIA platform serves two connected but distinct operational levels:

* The UIA Administrator supervises the complete investment-facilitation operation.
* The Case Facilitator manages individual investors and executes the daily onboarding work.

Both users work with the same investor-case information, but they see different metrics, actions and levels of authority.
