import { MOBILE_APP_DATA } from "@/content/pricing"

export const [android, ios, both] = MOBILE_APP_DATA.platforms

export const problems = [
  ["Customer and employee records", "Give staff a searchable customer history and managers a view of assignments, with separate access for each role."],
  ["Paper forms and scattered spreadsheets", "Replace copies of the same register with one record that the team can update from a phone."],
  ["Repetitive operations", "Turn an approved job into a work order and notify the next person automatically."],
  ["Appointment clashes", "Show available staff, rooms and time slots together before reception confirms a booking."],
  ["Order and delivery tracking", "Let drivers confirm a handover so dispatch can answer customer questions without calling the driver."],
  ["Customer retention", "Let customers repeat an order or opt in to timely reminders when a service is due."],
  ["Disconnected systems", "Connect the app to existing inventory or accounting software through supported APIs."],
  ["Delayed reporting", "Update a manager’s dashboard as visits or orders are recorded, instead of waiting for an end-of-day spreadsheet."],
]

export const applications = [
  ["Android apps", "Give a dispatch team a scanner workflow tailored to the Android devices it issues."],
  ["iOS apps", "Let customers on iPhone manage memberships and receive appointment reminders."],
  ["Cross-platform apps", "Offer the same ordering journey on Android and iOS with shared application code."],
  ["Business management", "Move a job from quotation through assignment to completion with an owner for each step."],
  ["CRM", "Show sales staff the last conversation and the next follow-up for each lead."],
  ["ERP", "Connect purchasing, stock and production so teams can check material availability."],
  ["Booking and appointments", "Reserve a time slot, assign a specialist and keep a visit history."],
  ["E-commerce", "Let buyers browse products, pay through a gateway and check order status."],
  ["Delivery and logistics", "Give drivers a stop list and record delivery confirmation for dispatch."],
  ["SaaS products", "Give subscribing businesses their own workspaces and permission settings."],
  ["Startup MVPs", "Test a core journey such as listing and accepting a job before adding more features."],
  ["Employee and field management", "Send service calls to technicians and collect job notes from the field."],
]

export const platforms = ["Native Android", "Native iOS", "Cross-platform"]
export const comparison = [
  ["Best fit", "An internal fleet of Android scanners or phones", "An iPhone-first membership experience", "A customer service that needs both stores"],
  ["Audience", "Android users and managed devices", "iPhone users", "Mixed Android and iPhone audiences"],
  ["Development", "Kotlin and Jetpack Compose with testing across screen sizes", "A dedicated Apple interface and device testing", "Shared React Native screens plus platform-specific code where needed"],
  ["Device capabilities", "Direct access to supported Android hardware and vendor SDKs", "Direct access to Apple frameworks and system features", "Common features via libraries, custom native modules for gaps"],
  ["Maintenance", "Track Android versions and device differences", "Keep up with iOS releases and App Store requirements", "Update shared libraries and test releases on both platforms"],
  ["Cost drivers", "Device variety and hardware integration", "Apple-specific features and testing scope", "How much can be shared, plus native integrations and two release pipelines"],
]

export const industries = [
  ["Healthcare", "Appointment reminders and reception queues"],
  ["Logistics", "Dispatch lists and proof of delivery"],
  ["Education", "Attendance and parent updates"],
  ["Retail and e-commerce", "Stock checks and repeat purchases"],
  ["Wellness and hospitality", "Treatment bookings and room allocation"],
  ["Manufacturing", "Shift checklists and maintenance requests"],
  ["Agriculture", "Field visits and produce collection records"],
  ["Real estate", "Site visits and buyer follow-ups"],
  ["Financial services", "Document checklists and application status"],
  ["Startups", "A first release to test customer demand"],
]

export const processSteps = [
  ["Discovery and consultation", "A map of the current workflow, the people involved and the problem the app should solve."],
  ["Requirements and project estimation", "A written scope, assumptions, milestones and estimate for the agreed release."],
  ["UI/UX design and prototyping", "Screen layouts and a prototype to review before development."],
  ["Application and backend development", "Working features demonstrated in stages, including agreed integrations and admin tools."],
  ["Testing and quality assurance", "A test build for your team to try on the agreed devices and a record of issues to resolve."],
  ["Deployment and store submission", "A release build and help preparing the agreed distribution or store submission. Store approval remains with the platform."],
  ["Maintenance and improvements", "A handover and options for ongoing fixes, operating system updates and new features."],
]

export const faqs = [
  ["How much does mobile app development cost in India?", `Android development starts at ${android.price} and iOS at ${ios.price}. We quote combined platforms separately after reviewing the screens, integrations and administration tools.`],
  ["How long does it take to develop an application?", "A small first release with one user role takes less work than a product with offline records, payments and several approval levels. We propose milestones after reviewing the scope and testing needs."],
  ["Can you develop Android and iOS applications?", "Yes. We can build native applications or use a shared codebase when the two platforms need similar features."],
  ["Can you develop an app for my existing business?", "Yes. Walk us through a task your team already handles. We can plan the app around your current staff roles, records and approval steps."],
  ["Can you convert an existing website into an app?", "We first check whether your website exposes suitable APIs. We can reuse compatible accounts and content, then design mobile screens around the actions visitors use most."],
  ["Can you build an admin dashboard with my app?", "Yes. A web dashboard can let an authorised manager assign jobs, edit a catalogue and review activity without using a staff phone."],
  ["Can you integrate existing business software?", "We review its API documentation, access permissions and vendor terms before confirming which records can be read or updated."],
  ["Do you provide source code after development?", "Source code handover, ownership, repository access and any third-party licence restrictions depend on the signed agreement. Ask us to include your requirements in the proposal."],
  ["Can you develop an MVP for a startup?", "Yes. We help identify one customer problem, choose the smallest useful set of features and define what you want to learn from early users."],
  ["Do you work with international clients?", "Yes. We can work remotely, agree on meeting times across time zones and share written milestones and demonstrations. International projects receive a custom quotation."],
  ["Can you help publish applications on app stores?", "Yes. We can help prepare release builds and submissions for Google Play and the Apple App Store. Account responsibilities and fees should be agreed before submission."],
  ["Do you provide maintenance after launch?", "Maintenance is available by agreement. We define coverage, response arrangements and charges separately so you know which updates are included."],
  ["Can I see a working application before hiring you?", "Yes. Try the Spa OS web demo on this page. You can personalise it and create up to five sample bills using fictional customer details."],
  ["How can I get a project quotation?", "Use the estimate form below. Tell us who will use the app, which task matters most and which systems it needs to connect to. You can leave the platform undecided."],
]
