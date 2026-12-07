export type CaseStudyCategory =
  | "E-Commerce & Marketplaces"
  | "SaaS & Operations"
  | "Workflow Automation";

export type DeliverablePill =
  | "BRD / SRS"
  | "User Stories"
  | "BPMN"
  | "UAT"
  | "Wireframes";

export interface CaseStudy {
  id: string;
  code: string;
  title: string;
  category: CaseStudyCategory;
  businessProblem: string;
  baApproachAndScope: string;
  featuredDeliverables: [DeliverablePill, DeliverablePill];
  deliverables: DeliverablePill[];
  drawer: {
    problemStatement: string;
    requirementArtifacts: string[];
    stakeholderGroups: string[];
    businessRulesResolved: string[];
    functionalScopeDelivered: string[];
  };
}

export interface DomainStrength {
  title: string;
  description: string;
  artifacts: string;
}

export interface MethodologyStep {
  step: string;
  title: string;
  summary: string;
  outputs: string[];
}

export const CODEVERSE_URLS = {
  contact: "https://www.codeverselab.com/contact",
  portfolio: "https://www.codeverselab.com/portfolio",
} as const;

export const CATEGORY_TABS: ReadonlyArray<"All" | CaseStudyCategory> = [
  "All",
  "E-Commerce & Marketplaces",
  "SaaS & Operations",
  "Workflow Automation",
];

export const DOMAIN_STRENGTHS: DomainStrength[] = [
  {
    title: "Requirements Architecture",
    description:
      "Translating ambiguous commercial goals into unambiguous BRDs, SRS documents, acceptance criteria, and edge-case matrices before engineering starts.",
    artifacts: "BRD / SRS · Functional Specs · Data Contracts",
  },
  {
    title: "Stakeholder Alignment",
    description:
      "Facilitating structured elicitation across founders, operations leads, and engineering squads so scope trade-offs and release boundaries are settled early.",
    artifacts: "User Story Mapping · Scope Sign-Off · UAT Governance",
  },
  {
    title: "Process Optimization",
    description:
      "Mapping current-state bottlenecks and designing future-state operational flows that eliminate manual reconciliation across inventory, billing, and messaging.",
    artifacts: "BPMN 2.0 Flows · Exception Handling · State Machines",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "fresh-fish-meat-ecommerce",
    code: "ENG-01",
    title: "Fresh Fish & Meat E-Commerce Discovery",
    category: "E-Commerce & Marketplaces",
    businessProblem:
      "Perishable protein fulfillment suffered from weight-variance pricing disputes, uncoordinated cold-chain dispatch windows, and checkout drop-offs around cut preferences.",
    baApproachAndScope:
      "Mapped end-to-end catch-to-doorstep fulfillment flows, specified variable-weight cart pricing rules, and structured slot-based cold-chain dispatch in the SRS.",
    featuredDeliverables: ["BRD / SRS", "BPMN"],
    deliverables: ["BRD / SRS", "BPMN", "User Stories", "Wireframes", "UAT"],
    drawer: {
      problemStatement:
        "Ordering fresh fish and meat online differs fundamentally from standard packaged retail: actual cut weights vary from listed nominal weights, stock degrades rapidly across daily batches, and customers expect custom preparation instructions alongside guaranteed delivery windows. Without formalized requirements, operations teams relied on manual phone confirmations after checkout.",
      requirementArtifacts: [
        "Business Requirements Document (BRD) defining perishable catalog taxonomy, cut-type modifiers, and cold-chain SLA rules",
        "Software Requirements Specification (SRS) detailing variable-weight pricing tolerances and pre-authorization vs. final-capture billing states",
        "BPMN 2.0 order-to-dispatch swimlane covering storefront, butcher prep station, cold-storage packing, and last-mile rider handoff",
        "Low-fidelity checkout and cut-selector wireframes plus UAT acceptance scripts for slot cutoff and out-of-stock substitutions",
      ],
      stakeholderGroups: [
        "Founders & Merchandising Lead",
        "Butchery & Cold-Chain Fulfillment Supervisors",
        "Last-Mile Dispatch Coordinators",
        "Full-Stack Engineering & QA Team",
      ],
      businessRulesResolved: [
        "Variable weight reconciliation: defined exact rounding rules and pre-capture buffer behavior when packed net weight differs from ordered weight",
        "Batch freshness & slot cutoffs: enforced automated order cutoff windows tied to morning/evening procurement batches so unavailable cuts cannot enter active carts",
        "Substitution consent workflow: specified customer fallback preferences (approve alternate cut, partial fulfill, or auto-refund) prior to kitchen prep",
      ],
      functionalScopeDelivered: [
        "Cut-style, cleaning preference, and weight-tier storefront product configurator",
        "Time-slot delivery scheduler linked to zone capacity and cold-chain cutoff rules",
        "Prep-station picking queue with batch traceability and weight-adjustment triggers",
        "Automated order status transitions across confirmation, cleaning/packing, and rider dispatch",
      ],
    },
  },
  {
    id: "second-hand-vehicle-marketplace",
    code: "ENG-02",
    title: "Second-Hand Vehicle Marketplace Scoping",
    category: "E-Commerce & Marketplaces",
    businessProblem:
      "Two-sided used-vehicle trading stalled because unverified seller listings, inconsistent inspection records, and unstructured buyer inquiries eroded marketplace trust.",
    baApproachAndScope:
      "Architected multi-role listing moderation workflows, standardized vehicle inspection checklists, and scoped escrow-ready inquiry and test-drive state transitions.",
    featuredDeliverables: ["BRD / SRS", "User Stories"],
    deliverables: ["BRD / SRS", "User Stories", "BPMN", "Wireframes", "UAT"],
    drawer: {
      problemStatement:
        "Used-vehicle marketplaces fail when listings lack consistent provenance data or when dealers and private sellers follow incompatible onboarding paths. Engineering needed a unified specification reconciling verified inspection scoring, VIN/registration validation, and controlled buyer-seller negotiation.",
      requirementArtifacts: [
        "Multi-actor BRD & SRS separating private seller, verified dealership, inspector, and buyer permission matrices",
        "Prioritized Agile user story backlog organized around listing ingestion, inspection grading, search facets, and lead routing",
        "BPMN moderation & inspection approval workflow detailing rejection reasons, re-submission loops, and badge issuance",
        "Annotated wireframes for structured vehicle spec sheets, comparison views, and UAT test scenarios for search filtering",
      ],
      stakeholderGroups: [
        "Marketplace Operations & Trust/Safety Team",
        "Field Vehicle Inspection Partners",
        "Partner Dealership Representatives",
        "Product Design & Engineering Squad",
      ],
      businessRulesResolved: [
        "Duplicate & stale listing prevention: enforced registration/VIN uniqueness checks and mandatory periodic availability re-verification",
        "Inspection-gated visibility: separated uninspected draft listings from marketplace-verified inventory with clear condition-report disclosures",
        "Dealer vs. private seller quotas: parameterized listing limits, document verification requirements, and inquiry routing priority per account tier",
      ],
      functionalScopeDelivered: [
        "Guided multi-step vehicle listing flow with structured make/model/trim taxonomy and document upload",
        "Standardized inspection report module mapping mechanical, exterior, and ownership checkpoints",
        "Faceted vehicle discovery filters (body type, fuel, transmission, inspection status, location radius)",
        "Buyer test-drive scheduling and moderated inquiry pipeline with lead-status tracking",
      ],
    },
  },
  {
    id: "fitness-studio-saas",
    code: "ENG-03",
    title: "Fitness Studio Operations & Member Retention System",
    category: "SaaS & Operations",
    businessProblem:
      "Multi-branch fitness operators juggled fragmented spreadsheets for class capacity, recurring memberships, freeze requests, and trainer payroll reconciliation.",
    baApproachAndScope:
      "Consolidated multi-tenant studio operations into a unified SaaS specification covering membership lifecycles, waitlist auto-promotion, and trainer attendance tracking.",
    featuredDeliverables: ["User Stories", "Wireframes"],
    deliverables: ["BRD / SRS", "User Stories", "BPMN", "Wireframes", "UAT"],
    drawer: {
      problemStatement:
        "Growing fitness studios outgrow standalone booking tools when membership freezes, class pack expiries, multi-location access, and trainer session payouts interact. Every manual exception created front-desk bottlenecks and billing discrepancies across branches.",
      requirementArtifacts: [
        "Multi-tenant SaaS BRD & SRS defining tenant isolation, branch-level schedules, and role-based access control (Admin, Front Desk, Coach, Member)",
        "Membership state-transition specification covering trial, active, paused/frozen, grace-period, cancelled, and renewal states",
        "User story map for class scheduling, waitlist promotion, check-in QR validation, and retention follow-up triggers",
        "Booking calendar wireframes and comprehensive UAT edge-case pack for recurring billing proration and late-cancel penalties",
      ],
      stakeholderGroups: [
        "SaaS Founders & Product Management",
        "Pilot Gym Owners & Front-Desk Managers",
        "Head Coaches & Class Instructors",
        "Backend Billing & Frontend Engineering Teams",
      ],
      businessRulesResolved: [
        "Membership freeze & billing alignment: specified how mid-cycle freezes extend billing anchor dates and restrict class check-ins during pause windows",
        "Waitlist auto-promotion cutoff: defined time-bound promotion rules so open spots fill automatically without penalizing members notified too close to class start",
        "Cross-branch entitlement checks: separated single-studio passes from all-access tiers at check-in and booking validation time",
      ],
      functionalScopeDelivered: [
        "Recurring class & personal-training timetable with capacity caps and automated waitlist promotion",
        "Member lifecycle engine supporting freezes, upgrades, class-pack credit deductions, and expiry alerts",
        "Front-desk check-in console and coach roster view tracking attendance and session payouts",
        "Retention risk flags surfacing inactive member cohorts for structured staff outreach",
      ],
    },
  },
  {
    id: "bar-inventory-operations",
    code: "ENG-04",
    title: "Bar & Inventory Operations Workflow",
    category: "SaaS & Operations",
    businessProblem:
      "Hospitality venues lacked visibility into pouring-unit shrinkage because bulk bottle purchases, cocktail recipe deductions, and shift-end stocktakes used mismatched units.",
    baApproachAndScope:
      "Designed unit-of-measure conversion models, recipe-level POS depletion logic, and variance audit workflows across receiving, bar well transfers, and shift close.",
    featuredDeliverables: ["BPMN", "UAT"],
    deliverables: ["BRD / SRS", "BPMN", "User Stories", "UAT"],
    drawer: {
      problemStatement:
        "Bar inventory breaks when suppliers invoice by the case or bottle while bartenders pour by the ounce or milliliter across multi-ingredient recipes. Without strict unit conversion and shift-level transfer rules, variance reports fail to distinguish legitimate pours from spillage, comps, or shrinkage.",
      requirementArtifacts: [
        "Operational BRD & SRS specifying SKU hierarchy, unit-of-measure (UoM) conversion tables (case → bottle → ml/oz), and recipe bill-of-materials",
        "BPMN 2.0 stock-movement workflows covering vendor receiving, storeroom-to-well requisitions, POS depletion, and blind shift counts",
        "User stories for purchase-order discrepancy logging, par-level reorder alerts, and manager variance sign-off",
        "UAT reconciliation scenarios validating partial-bottle weight/volume estimates and voided-drink stock restoration",
      ],
      stakeholderGroups: [
        "Hospitality Operations Directors",
        "Head Bartenders & Bar Managers",
        "Procurement & Storeroom Clerks",
        "Engineering & POS Integration Developers",
      ],
      businessRulesResolved: [
        "Multi-tier unit conversion: standardized base-unit inventory ledgers so fractional cocktail pours reconcile cleanly against whole-bottle stocktakes",
        "Void vs. wastage accounting: separated pre-pour ticket cancellations (restores stock) from post-pour voids or spillages (logged as authorized waste)",
        "Blind count governance: hid expected theoretical quantities during staff stocktakes to prevent estimation bias prior to manager variance review",
      ],
      functionalScopeDelivered: [
        "Recipe-linked inventory ledger supporting multi-ingredient cocktails and modifier pours",
        "Purchase-order receiving workflow with partial-delivery and unit-cost variance capture",
        "Guided mobile/tablet shift stocktake flow with par-level reorder threshold alerts",
        "Manager variance audit log categorizing theoretical vs. actual usage across shifts",
      ],
    },
  },
  {
    id: "automated-whatsapp-crm",
    code: "ENG-05",
    title: "Automated WhatsApp CRM & Messaging Flows",
    category: "Workflow Automation",
    businessProblem:
      "High-volume inbound customer inquiries on WhatsApp dropped between automated bot replies and human agents, causing missed leads and policy-compliance risks.",
    baApproachAndScope:
      "Modeled conversational state trees, 24-hour WhatsApp Business session window rules, template approval gates, and seamless bot-to-agent CRM handoff protocols.",
    featuredDeliverables: ["BPMN", "BRD / SRS"],
    deliverables: ["BRD / SRS", "BPMN", "User Stories", "Wireframes", "UAT"],
    drawer: {
      problemStatement:
        "Scaling customer communication on WhatsApp requires balancing automated lead qualification with strict Meta Business API session policies and live agent intervention. Ad-hoc bot builders created dead-end loops, duplicate CRM records, and unlogged human overrides.",
      requirementArtifacts: [
        "Automation & Integration SRS detailing WhatsApp Business API webhook events, 24-hour customer-care window tracking, and template category constraints",
        "BPMN conversational orchestration & escalation diagrams mapping keyword triggers, qualification branches, SLA timers, and human takeover",
        "User stories for shared agent inbox, contact deduplication, opt-out compliance, and CRM pipeline stage syncing",
        "Flow-builder and agent-inbox wireframes plus UAT test matrix covering webhook retries, expired sessions, and opt-out enforcement",
      ],
      stakeholderGroups: [
        "Agency Growth & CRM Strategy Leads",
        "Client Sales & Customer Support Teams",
        "WhatsApp API & Backend Integration Engineers",
        "QA & Compliance Reviewers",
      ],
      businessRulesResolved: [
        "24-hour session window compliance: enforced automatic switches from free-form replies to pre-approved template messages once the customer care window expires",
        "Bot-to-human collision prevention: locked automated flow progression the moment a human agent claims a thread, with explicit resume/resolve states",
        "Opt-out & idempotency rules: immediately suppressed outbound campaigns upon STOP/unsubscribe keywords and deduplicated retried webhook payloads",
      ],
      functionalScopeDelivered: [
        "Rule-driven conversational intake flows capturing structured lead qualification attributes",
        "Unified team inbox with instant bot pause, agent assignment, and internal context notes",
        "CRM contact & deal synchronization triggered by conversation milestones",
        "Template-message scheduler respecting opt-in status and session-window validation",
      ],
    },
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: "01",
    title: "Discovery & Elicitation",
    summary:
      "Conduct structured stakeholder interviews, workflow shadowing, and current-state audits to surface root operational bottlenecks before proposing features.",
    outputs: ["Stakeholder Matrix", "As-Is Workflow Audit", "Scope Boundaries"],
  },
  {
    step: "02",
    title: "Requirement Architecture",
    summary:
      "Formalize business logic, data rules, user roles, and edge-case matrices into clear BRDs, SRS specifications, and BPMN 2.0 process diagrams.",
    outputs: ["BRD / SRS", "BPMN 2.0 Diagrams", "Business Rule Catalog"],
  },
  {
    step: "03",
    title: "Agile Backlog & Prototyping",
    summary:
      "Decompose approved specifications into sprint-ready user stories, Gherkin-style acceptance criteria, and annotated low-fidelity wireframes with design and engineering.",
    outputs: ["Story Mapping", "Acceptance Criteria", "Functional Wireframes"],
  },
  {
    step: "04",
    title: "UAT & Launch Sign-off",
    summary:
      "Lead structured User Acceptance Testing against documented requirements, validate edge-case behavior in staging, and sign off on production readiness.",
    outputs: ["UAT Test Scripts", "Defect Triage", "Release Sign-Off"],
  },
];

