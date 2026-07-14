export type Metric = {
  value: string;
  label: string;
  context?: string;
};

export type Insight = {
  title: string;
  body: string;
};

export type Solution = {
  title: string;
  description: string;
};

export type WorkCategory = "Product Design" | "AI Campaign Studio" | "Design Operation";

export type CaseStudy = {
  id: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  role: string;
  timeline: string;
  team: string;
  status: string;
  industry: string;
  description: string;
  impact: string;
  tags: string[];
  featured: boolean;
  workCategory: WorkCategory;
  challenge: string;
  process: string[];
  insights: Insight[];
  solutions: Solution[];
  metrics: Metric[];
  quote?: { text: string; attribution: string };
  reflection: string[];
  // AI Campaign Studio framework fields
  scope?: string;
  goals?: string[];
  audience?: string;
  opportunity?: string;
  strategicDirection?: string;
  bigIdea?: string;
  creativeDirection?: string;
  designSystem?: {
    visualIdentity: {
      logo?: string;
      color?: string;
      typography?: string;
      graphicElements?: string;
    };
    applications: string[];
  };
  production?: {
    human: string[];
    ai: string[];
  };
  outcomeDeliverables?: string[];
  modelDirection?: {
    name?: string;
    age?: string;
    look?: string;
    aura?: string;
    fashionIdentity?: string;
  };
  images?: {
    thumbnail?: string;
    hero?: string;
    brand?: string;
    model?: string;
    campaign?: string[];
    product?: string;
  };
};

export const cases: CaseStudy[] = [
  {
    id: "valuation-app",
    title: "Valuation App",
    tagline: "Turning a fragmented, paper-based process into a single guided platform that cut valuation time by 70%.",
    category: "Enterprise Tool · Automotive",
    year: "2025",
    role: "Lead Product Designer",
    timeline: "6 months",
    team: "1 PM, 2 Engineers, 1 QA",
    status: "Shipped",
    industry: "Automotive · Fleet & Asset Management",
    description:
      "Guided vehicle assessment workflow with photo documentation and real-time pricing intelligence. Built role-based collaboration across assessor, reviewer, and approver roles to reduce disputes and accelerate decisions.",
    impact: "70% faster valuations (90 min → 28 min) · NPS 72 · 45% fewer disputes",
    tags: ["Enterprise", "Automotive", "Workflow Design"],
    featured: true,
    workCategory: "Product Design",

    challenge:
      "Assessment teams were fragmented across spreadsheets, email chains, and manual lookups. Without a single platform, valuations were slow, error-prone, and left no audit trail. When disputes arose, no one could explain the reasoning behind a valuation — which hurt credibility with customers and created compliance exposure.",

    process: [
      "8 user interviews with automotive assessors, fleet managers, and insurance adjusters",
      "Workflow analysis — observed real assessors performing valuations using existing tools",
      "Competitive review of 4 competitor valuation platforms",
      "Data analysis of historical valuation errors and bottlenecks",
      "Stakeholder workshops with Product, Engineering, Compliance, and Customer Success",
    ],

    insights: [
      {
        title: "Assessment is non-linear, not a form wizard",
        body: "Assessors collect data, pause to research comparable vehicles, revisit photos, adjust their assessment, then finalize. Current tools forced a rigid step-by-step path — which users constantly worked around by taking notes outside the app. The real workflow needed stages, not form fields.",
      },
      {
        title: "Photos are a valuation tool, not a gallery",
        body: "Assessors don't just want to view photos — they need to organize, annotate, and compare them. A simple gallery meant missed damage, forgotten condition details, and re-photographs. We needed a photo editor, not a photo viewer.",
      },
      {
        title: "Pricing intelligence must be contextual",
        body: "Assessors wanted pricing data but didn't want to leave the assessment interface to find it. Switching apps broke focus. More importantly: if pricing data is contextless, users don't trust it. They need to see *why* a price was recommended — not just what it is.",
      },
      {
        title: "Role clarity matters more than visibility",
        body: "Giving everyone visibility into a valuation wasn't enough. Reviewers needed a different interface than assessors. Approvers needed even less. Without role-specific views, everyone saw everything — and made slower, less confident decisions.",
      },
    ],

    solutions: [
      {
        title: "Guided intake with progressive disclosure",
        description:
          "A step-by-step intake form that adapts to vehicle type and condition. Shows the 5 most important fields first — VIN auto-fills make/model/year, damage flag skips irrelevant sections — so core assessment takes 2 minutes instead of 10.",
      },
      {
        title: "Photo-centric condition assessment",
        description:
          "A structured photo editor with guided capture prompts by vehicle section (exterior, interior, engine, documents), inline annotation tools for marking damage, and a side-by-side comparison mode. Turned photo management from a chore into a core part of assessment.",
      },
      {
        title: "Embedded pricing intelligence",
        description:
          "Comparable vehicle data and a price range visualization embedded directly into the assessment view — with a factor breakdown showing what drove the recommendation. Assessors no longer leave the interface to check market data.",
      },
      {
        title: "Role-based collaboration views",
        description:
          "Three distinct interfaces: Assessor (full details + tools), Reviewer (flagged issues + photo highlights + pricing summary), Approver (executive summary + confidence score + approval checklist). Each role sees exactly what they need to act — nothing more.",
      },
      {
        title: "Automatic audit documentation",
        description:
          "Every action — photos added, notes written, pricing consulted, approvals signed — automatically captured in a timestamped audit record. Zero extra work for users, complete protection for the business, and a transparency asset for customers.",
      },
    ],

    metrics: [
      { value: "70%", label: "Faster valuations", context: "90 min → 28 min" },
      { value: "87%", label: "Adoption rate", context: "within 3 months" },
      { value: "45%", label: "Fewer disputes", context: "in first 6 months" },
      { value: "72", label: "NPS score", context: "vs. 45 baseline" },
      { value: "2×", label: "Team capacity", context: "same headcount" },
      { value: "$150K", label: "Cost savings", context: "year one" },
    ],

    quote: {
      text: "I used to spend 30 minutes organizing photos. Now the app prompts me and it takes 3 minutes. I can actually focus on the assessment instead of fighting the tool.",
      attribution: "Vehicle Assessor",
    },

    reflection: [
      "Non-linear workflows are essential for knowledge work — assessors don't follow rigid steps. Good design respects how professionals actually work.",
      "Embedding pricing intelligence directly was more valuable than building a separate research tool. Users gravitate toward frictionless workflows.",
      "Role-based views scale better than customization — three distinct workflows were faster to build and easier for new users to learn.",
      "Transparency builds trust faster than guarantees. Showing pricing factors and research sources created more confidence than claiming accuracy.",
    ],
  },

  {
    id: "kraft-heinz",
    title: "Kraft Heinz Digital Defect Reporting",
    tagline: "Replacing paper shift reports with a mobile-first system that cut critical response time from 12 hours to 15 minutes.",
    category: "Operations · Manufacturing",
    year: "2025",
    role: "Product Designer",
    timeline: "4 months",
    team: "1 PM, 3 Engineers, Quality Assurance Manager, 5 Field Supervisors",
    status: "Shipped · 8 sites · Expanding",
    industry: "Food & Beverage Manufacturing · Quality & Compliance",
    description:
      "Replaced paper-based defect reporting with a mobile-first system for factory floor workers. Designed real-time escalation for critical equipment failures and smart categorization across 8 sites.",
    impact: "90% reduction in critical response time (12h → 15min) · $500K+ saved · 92% adoption in 2 months",
    tags: ["Mobile", "Manufacturing", "Operations"],
    featured: true,
    workCategory: "Product Design",

    challenge:
      "Every shift, supervisors handwrote defect reports during a fast-paced production floor environment — then manually transcribed them into spreadsheets at shift end. By the time managers saw the data, it was 2–3 weeks old. Critical equipment failures took 12+ hours to reach maintenance. And compliance documentation lived in physical binders.",

    process: [
      "Field observations — spent 2 shifts at 3 manufacturing sites watching supervisors work",
      "7 user interviews: supervisors, quality managers, maintenance leads, plant managers",
      "Process audit — traced a single defect report from handwritten form to resolution (14 days)",
      "System analysis of current spreadsheets, maintenance tracking, and compliance storage",
      "Competitive review of manufacturing QA systems in pharma and food production",
    ],

    insights: [
      {
        title: "Time-in-motion: 90 seconds is the ceiling",
        body: "Supervisors cannot step away from the production line for 10+ minutes to write a detailed report. The more detailed a report needed to be, the more supervisors avoided filling it out completely. We designed every interaction for speed and one-handed operation — large touch targets, pre-filled fields, minimal typing.",
      },
      {
        title: "A photo beats a thousand words of description",
        body: "When supervisors described defects in words, quality teams had questions. When supervisors showed photos, the issue was immediately clear. Adding a photo added only 30 seconds to report time but eliminated days of back-and-forth clarification.",
      },
      {
        title: "Free-text categorization produces garbage data",
        body: "The same equipment failure was categorized differently by different supervisors. Without consistent data, trends were invisible. We replaced free-text with guided categorization — dropdown with definitions and examples — so all 8 sites produced aggregatable data.",
      },
      {
        title: "Critical issues need routing, not approval workflows",
        body: "Equipment failures took 12+ hours to reach maintenance because reports had to go through manual review. The fix wasn't a faster approval workflow — it was eliminating approval entirely for critical issues and routing them directly to maintenance with a 30-minute acknowledgment requirement.",
      },
    ],

    solutions: [
      {
        title: "90-second guided capture form",
        description:
          "Auto-fills supervisor name, facility, date, shift, and line from login context. Guided category dropdowns with definitions prevent inconsistency. Progressive disclosure shows 3 critical fields first, expands only if needed. Validated before submit to ensure completeness.",
      },
      {
        title: "Native photo documentation",
        description:
          "Built-in camera integration — single tap opens camera mid-report. Guided framing, optional annotation tool, and up to 3 photos per report. Photos sync automatically and attach to the audit record without extra steps from the user.",
      },
      {
        title: "Smart severity-based routing",
        description:
          "Equipment Failure and Safety Concerns route immediately to maintenance/plant manager. Process and quality issues go to the daily quality digest. No manual handling, no delays. The right person sees the right report without filtering through everything.",
      },
      {
        title: "Red alert queue for maintenance",
        description:
          "A dedicated dashboard showing only unacknowledged critical issues. Maintenance leads must acknowledge within 30 minutes — tracked. Shows time since report, photo, severity. Cannot be dismissed without entering an investigation plan.",
      },
      {
        title: "Supervisor feedback loop",
        description:
          "Daily summary emails showing yesterday's reports and resolution status. When an issue is resolved, supervisor gets notified. This created a feedback loop that motivated thoroughness — supervisors felt heard, not just obligated.",
      },
    ],

    metrics: [
      { value: "90%", label: "Faster critical response", context: "12h → 15 min" },
      { value: "92%", label: "Supervisor adoption", context: "within 2 months" },
      { value: "$500K+", label: "Saved year one", context: "from reduced downtime" },
      { value: "5 days → 4h", label: "Audit prep time", context: "compliance improvement" },
      { value: "95%", label: "Report completeness", context: "vs. 60% on paper" },
      { value: "8 sites", label: "Live rollout", context: "12 more expanding" },
    ],

    quote: {
      text: "We hear about problems through the grapevine, not through official channels. Sometimes we fix something the supervisor already reported but we never got the message.",
      attribution: "Maintenance Lead, pre-launch",
    },

    reflection: [
      "Speed wins adoption faster than features — supervisors loved the 90-second capture, and adoption was fast. Advanced analytics can come later.",
      "Real-time escalation for critical issues was more valuable than any dashboard feature. When equipment is down, you need response time, not insights.",
      "Field observations revealed what interviews could not: time-in-motion constraints were more important than feature richness.",
      "Compliance and transparency are features — the audit trail was designed as regulatory requirement but adopted as proof that the company takes supervisor feedback seriously.",
    ],
  },

  {
    id: "auction-app",
    title: "Vehicle Auction Bidding Platform",
    tagline: "Replicating the psychology of live auctions on mobile — driving 18% higher prices and 3.2× more bidders.",
    category: "Consumer · Automotive",
    year: "2024",
    role: "Product Designer",
    timeline: "3 months",
    team: "1 PM, 2 Engineers, Auction Operations Team",
    status: "Shipped · Live",
    industry: "Automotive · Auctions & Trading",
    description:
      "Replicated live auction psychology in a mobile app for 500+ simultaneous bidders. Designed real-time bidding interface with transparent bid history, competitor visibility, and countdown mechanics.",
    impact: "18% higher prices vs. online auctions · 3.2× more bidders · 12 states",
    tags: ["Mobile", "Real-time", "Consumer"],
    featured: true,
    workCategory: "Product Design",

    challenge:
      "Live vehicle auctions drove competitive behavior that online-only platforms couldn't replicate. In-person auctions required travel; purely online auctions felt flat, lacked urgency, and produced lower prices. The challenge was to understand what made live auctions psychologically compelling — and translate those dynamics to mobile.",

    process: [
      "Attended 3 live vehicle auctions to observe bidding psychology and behavior",
      "8 interviews with dealers on bidding strategy, decision triggers, and pain points",
      "Competitive analysis of eBay Motors, Copart, and specialist auction platforms",
      "Prototype testing with dealers in simulated live auction scenarios",
      "Collaboration with auctioneers to understand how live auction mechanics work",
    ],

    insights: [
      {
        title: "Competition drives prices — but only if it's visible",
        body: "Live auctions work because bidders see each other. The visibility of competition creates urgency and triggers competitive instinct. Online auctions hide this — you see a number, not a rival. We needed to show the competition without exposing identities.",
      },
      {
        title: "Speed in bidding is a feature, not a convenience",
        body: "In a live auction, hesitation costs you the lot. If placing a bid takes 5 taps, dealers lose. Every second shaved off bid placement increases willingness to bid. We designed the entire interface around one-tap bidding as the primary action.",
      },
      {
        title: "Transparency about process builds trust faster than claims",
        body: "Dealers wanted to see bid history — not to hide it. Showing all bids, even losing ones, built confidence in the integrity of the auction. Platforms that hid bid history were seen as untrustworthy.",
      },
    ],

    solutions: [
      {
        title: "Real-time bidding screen with one-tap bid",
        description:
          "Current price prominent. Bid increment pre-filled. Single button to place bid. Countdown timer visible. No modals, no confirmation dialogs — dealers can bid in under 2 seconds from any point in the app.",
      },
      {
        title: "Transparent competition feed",
        description:
          "Live bid history showing bidder initials, price, and timestamp for every bid. Not anonymous — dealers can see who's competing. This created the same 'who's bidding against me?' tension that drives live auction prices.",
      },
      {
        title: "Quick vehicle lookup without losing your place",
        description:
          "Tap any vehicle to see full specs and photos in a slide-up drawer without navigating away from the active auction. Dealers can research while staying ready to bid.",
      },
      {
        title: "Winning/losing outcome clarity",
        description:
          "Clear win/loss state immediately after auction close. Won: confirmation, next steps, payment. Lost: by how much, who won, similar upcoming vehicles. Feedback that teaches rather than just informs.",
      },
    ],

    metrics: [
      { value: "18%", label: "Higher prices", context: "vs. online-only auctions" },
      { value: "3.2×", label: "More bidders", context: "vs. pre-launch baseline" },
      { value: "500+", label: "Active bidders", context: "within 3 months" },
      { value: "12", label: "States live", context: "market expansion" },
      { value: "74", label: "NPS score", context: "dealer satisfaction" },
    ],

    reflection: [
      "Live auctions succeed because of the psychology of competition, not just mechanics. Designing for emotion — urgency, rivalry, transparency — was more important than designing for function.",
      "Speed matters in competitive situations. Shaving seconds off bid placement was more valuable than adding features.",
      "Dealers wanted to see their competition, not hide it. Transparency built trust better than any marketing message.",
    ],
  },

  {
    id: "teleservice",
    title: "Teleservice — CBS Service Retention Platform",
    tagline: "Designing a 6-touchpoint Customer Bring-back System that drives $120M+ per year in workshop revenue for BMW Group across 4 markets.",
    category: "Enterprise Platform · Automotive Aftersales",
    year: "2024",
    role: "Lead Product Designer",
    timeline: "5 months",
    team: "1 PM, 3 Engineers, BMW NSC Aftersales Teams",
    status: "Live · 4 BMW NSC markets · 265 dealer entries",
    industry: "Automotive Aftersales · BMW Group",
    description:
      "Designed the end-to-end CBS (Customer Bring-back System) Teleservice platform — a 6-touchpoint, 85-day cadence spanning eDM, SMS, and call centre outreach, wired through WeCRM. Built the booking flow, dispatcher dashboard, and automated notification sequences that converted 61% of contactable VINs into workshop visits.",
    impact: "$120M+ rolling 12-month revenue · 38,213 workshop visits in one quarter · 61% VIN-to-visit conversion",
    tags: ["Enterprise", "Automotive", "CRM", "Retention"],
    featured: false,
    workCategory: "Product Design",

    challenge:
      "BMW Group identified a critical commercial leak: roughly 1 in 7 active customers was lost each year to silent attrition — not because the relationship failed in one moment, but because the signals were never connected. Service reminders fired late or to the wrong channel. The call centre operated without visibility into campaign status. By the time a customer was flagged as lapsed, they had already booked elsewhere. The question was not whether to build a retention cadence, but how to design one customers would actually respond to.",

    process: [
      "Mapped the full CBS cadence — 6 touchpoints across 85 days — across BMW NSC teams in Australia, New Zealand, Indonesia, and Singapore",
      "Audited existing outbound communication channels: eDM open rates, SMS response rates, call centre drop-in performance",
      "Identified conversion drop-off points across the cadence by analysing prior-period VIN cohort data",
      "Shadowed call centre agents handling Day 6 outbound calls and inbound bookings",
      "Customer journey mapping from CBS notification → booking → workshop visit",
      "Beta testing of the booking flow and dispatcher dashboard at pilot dealerships",
    ],

    insights: [
      {
        title: "Customers are not lost in one moment — they are lost between disconnected moments",
        body: "A poor service experience was captured in a survey. But the survey sat in a separate vendor's system. Marketing fired 'We look forward to your next visit' three weeks later. The customer didn't come back. The system never connected the signal to the record. Fixing this required more than a better reminder — it required a connected cadence.",
      },
      {
        title: "The 85-day window is a commercial asset, not a deadline",
        body: "Analysis showed that customers who hadn't returned within 85 days had a steep drop-off in lifetime retention. Each touchpoint in the cadence served a distinct conversion role: Day 2 eDM captured early responders (35.7% of revenue), Day 30 SMS re-engaged the middle cohort (35.4%), and the Day 6 call reached customers who hadn't opened either. Designing for the full cadence — not just the notification — was what made the revenue attributable.",
      },
      {
        title: "The phone call is the most expensive touchpoint — and the most effective for hard cases",
        body: "Day 6 outbound calls cost more per contact than SMS or eDM, but they converted customers who had ignored 2 prior digital messages. The call centre was not a fallback — it was a precision instrument for customers with high lifetime value who hadn't responded to automation.",
      },
      {
        title: "61% conversion only held if the booking step was frictionless",
        body: "Customer intent at the point of contact was high — they just needed to book. Every added step in the booking flow reduced conversion. We designed the booking path to complete in under 90 seconds: service type, time slot, VIN pre-filled. Customers could book from an SMS link at midnight for a 7am appointment.",
      },
    ],

    solutions: [
      {
        title: "6-touchpoint CBS cadence design",
        description:
          "Designed the full 85-day customer notification sequence: Day 2 eDM service notification, Day 4 eDM reminder, Day 6 call centre drop-in, Day 30 SMS notification, Day 70 service overdue eDM. Each touchpoint designed for its channel and conversion role. Revenue attributed to every stage of the cadence — $35.3M in a single quarter.",
      },
      {
        title: "90-second booking flow",
        description:
          "Available 24/7 via eDM deep-link, SMS, or MyBMW App. VIN pre-filled from CBS cohort. Service type selected in one tap. Time slot shown with real availability. Confirmed by SMS. Customers who booked within 90 seconds of receiving the notification drove the highest workshop visit rates.",
      },
      {
        title: "Real-time dispatcher dashboard",
        description:
          "Live view of all CBS-attributed appointments, vehicle status, and technician assignments. Dispatchers see capacity by day and bay in real time. Smart routing matches service type to specialist technicians — reducing reassignments and improving first-time-fix rates.",
      },
      {
        title: "Always-on call centre integration",
        description:
          "WeCRM Call Centre module wired into the full cadence — outbound or inbound at any point across the 85 days. Agents receive the customer's CBS touchpoint history before the call. Enables consultative outreach rather than cold calling — 'I see your service is due, let's get that booked for you.'",
      },
    ],

    metrics: [
      { value: "$120M+", label: "Rolling 12-month revenue", context: "attributed to CBS cadence" },
      { value: "$35.3M", label: "Revenue in one quarter", context: "BMW Group CBS preliminary" },
      { value: "61%", label: "VIN-to-visit conversion", context: "38,213 of 62,842 VINs booked" },
      { value: "144,291", label: "Notifications sent", context: "one quarter · +5% vs 2024" },
      { value: "4", label: "BMW NSC markets live", context: "AU, NZ, Indonesia, Singapore" },
      { value: "265", label: "Dealer entries integrated", context: "156 BMW · 107 MINI" },
    ],

    quote: {
      text: "At $300,000 lifetime value per customer, a dealer with 2,000 active customers is losing $90 million in lifetime revenue through its door every year. Most of it is recoverable — if you can see it happening.",
      attribution: "Easyserv, BMW Group Partnership Presentation, May 2026",
    },

    reflection: [
      "The design brief was not 'make a booking flow' — it was 'stop the invisible churn.' Framing it as a retention problem, not a booking problem, changed every design decision that followed.",
      "Revenue attributability was a design requirement. Each touchpoint needed to be distinct enough that conversion could be traced back to it — which shaped timing, channel, and message across the full cadence.",
      "The 90-second booking flow only mattered because it was the last step of a 30-day nurture path. Design context for a feature is as important as the feature itself.",
      "Designing for 4 NSC markets with different DMS systems taught us that integration-layer constraints must be surfaced in discovery, not discovered after wireframes are approved.",
    ],
  },

  {
    id: "easyserv-ecosystem",
    title: "Easyserv Ecosystem — Design Leadership Across Markets",
    tagline: "Leading design across a 10-product automotive CRM ecosystem, 4 live markets, and 265 BMW & MINI dealerships — balancing one unified platform with the reality that Australia, Indonesia, and Singapore need fundamentally different UX.",
    category: "Ecosystem Design · Design Leadership",
    year: "2022–2026",
    role: "Lead Product Designer (Ecosystem)",
    timeline: "4 years · Ongoing",
    team: "3–5 Senior Designers · Multiple Engineering pods · NSC stakeholder teams",
    status: "Live · 4 BMW NSC markets · Expanding",
    industry: "Automotive CRM · Multi-product Platform",
    description:
      "Led design across the full Easyserv product ecosystem — WeCRM, EasyBook, EasyVHC, Comms Hub, Command Centre, BI & Analytics, Leads Management, and more — managing senior designers across markets, making market-specific UX decisions in direct collaboration with POs and NSC stakeholders, and owning the design system that kept 10+ products coherent at scale.",
    impact: "265 dealerships integrated · 4 NSC markets · $120M+ annual revenue attributed to platform design · 10+ products delivered",
    tags: ["Design Leadership", "Ecosystem", "Multi-market", "Design System", "Automotive"],
    featured: true,
    workCategory: "Product Design",

    challenge:
      "The Easyserv platform is not one product — it is a connected suite of 10+ tools serving BMW & MINI dealerships across Australia, New Zealand, Indonesia, and Singapore, with expansion into Vietnam, India, and the Middle East. Each product had its own user, workflow, and business goal. Each market had different digital maturity, DMS infrastructure, communication channel preferences, and OEM compliance requirements. The design challenge was threefold: keep the ecosystem coherent so customers experienced one brand and one relationship across every touchpoint; make the right UX decisions for each market without fragmenting the platform into unmaintainable forks; and build the design operations model that allowed a small team of senior designers to deliver at this scale without bottlenecks.",

    process: [
      "Mapped the full two-loop customer journey (Sales Loop + Aftersales Loop) across all products before designing any individual screen — ecosystem coherence first",
      "NSC stakeholder sessions per market with MDs, POs, and BMW/MINI regional leads to surface market-specific constraints and deployment context",
      "Shadowed dealer floor staff, call centre agents, and service advisors in AU, ID, and SG to identify where the platform diverged from real workflows",
      "Designed and maintained a dual-brand design system in Figma — BMW and MINI visual tokens, shared component library, market localisation layer",
      "Established weekly cross-product design critique cadence — senior designers presented work-in-progress; I gave direct craft and ecosystem-coherence feedback",
      "Documented universal patterns vs. market-specific patterns to guide allocation decisions and prevent redundant design work across the team",
    ],

    insights: [
      {
        title: "Ecosystem coherence is a design decision, not a technical one",
        body: "The biggest risk in a multi-product platform is not inconsistent components — it is inconsistent mental models. If EasyBook and the Comms Hub feel like different products, the dealer has to context-switch. I established the DRIVE framework (Data, Relationship, Intelligence, Visibility, Experience) as the design north star across all 10+ products so every team was solving for the same customer outcome, regardless of which module they were building.",
      },
      {
        title: "Australia and Indonesia share a platform but not a UX problem",
        body: "AU dealers expected self-serve analytics, automated journeys, and BSI compliance workflows built for high digital literacy. Indonesia's 57 dealers had service advisors on the workshop floor who needed tablet-first, guided, low-cognitive-load flows — with WhatsApp as the primary customer channel, not email. One platform; two UX models. Designing the market localisation layer of the design system to accommodate this without forking was the most architecturally important decision I made.",
      },
      {
        title: "Senior designer ownership beats task assignment",
        body: "With 3–5 senior designers covering 10+ products across multiple markets, individual task assignment creates a bottleneck. I restructured the team around product ownership: each senior designer owned end-to-end design quality for their area (EasyVHC, Comms Hub, BI Analytics) including discovery, delivery, and post-launch monitoring. I owned the bar, not the screens. This unlocked parallel delivery across products and built designer capability faster than project-by-project assignment.",
      },
      {
        title: "Design allocation across markets only works with a mature design system",
        body: "To have senior designers flex across 2–3 markets without duplicating work, the design system had to carry the market context — not the designer. A designer working on EasyBook for AU and then NZ could adapt market-specific flows (DMS integration patterns, booking confirmation language, NSC brand requirements) as a layer on top of shared components. Without this, every market deployment would require a full redesign.",
      },
    ],

    solutions: [
      {
        title: "DRIVE principles as ecosystem design north star",
        description:
          "Established five guiding principles — Data (one source of truth), Relationship (continuity across Sales and Aftersales), Intelligence (AI-surfaced next actions), Visibility (network-level to dealer-level), Experience (lifetime value, not transactions) — applied as a design review filter across all 10+ products. When a proposed design fragmented the customer record or reset context between loops, it failed the framework and went back to iteration.",
      },
      {
        title: "Market-specific UX decisions made in direct PO/NSC collaboration",
        description:
          "For each market deployment, I worked directly with the Managing Director and NSC product lead to determine which UX model applied. AU: automated cadence with AI-ranked lead queues and BSI compliance tracking. Indonesia: guided tablet-first VHC flows, WhatsApp-first comms, simplified dashboards. Singapore: BMW brand-standard review layer for all customer-facing assets, premium service journey fidelity. These decisions were documented as market UX briefs that guided senior designers through each deployment without re-litigating context each time.",
      },
      {
        title: "Senior designer ownership model with cross-product critique",
        description:
          "Each senior designer owned end-to-end quality for their product area — including market adaptation, design system contribution, and post-launch metric monitoring. Weekly cross-product critique gave me visibility into quality and ecosystem coherence without becoming a delivery bottleneck. Design allocation across markets was managed at the sprint level — designers flexed to where load required, briefed via market UX briefs rather than full discovery restarts.",
      },
      {
        title: "Dual-brand design system with market localisation layer",
        description:
          "Built and maintained a Figma component library covering all 10+ products — shared base components with BMW and MINI visual tokens at the top layer, and a market localisation layer for channel patterns (WhatsApp flows for ID, MyBMW App deep-link patterns for AU/SG, NSC brand compliance overrides for SG). Partnered with front-end engineering to keep the Figma library in sync with code — every component had a dev handoff note and live production status.",
      },
      {
        title: "AI integrated into design process for research, prototyping, and documentation",
        description:
          "Used AI tools throughout the design workflow: synthesising qualitative feedback from multi-market dealer onboarding sessions and NSC reviews (research synthesis that would take a week, done in hours); generating rapid concept prototypes for stakeholder alignment before committing design resources; AI-assisted design spec generation for engineering handoff. Documented these workflows and shared them across the design team to standardise AI-assisted methods.",
      },
    ],

    metrics: [
      { value: "4", label: "NSC markets live", context: "AU, NZ, Indonesia, Singapore" },
      { value: "265", label: "Dealerships integrated", context: "156 BMW · 107 MINI" },
      { value: "10+", label: "Products designed", context: "across sales and aftersales loops" },
      { value: "$120M+", label: "Revenue attributed", context: "rolling 12 months, CBS cadence" },
      { value: "61%", label: "VIN-to-visit conversion", context: "platform-enabled booking cadence" },
      { value: "17", label: "Automated CRM journeys", context: "$9.7M+ projected monthly revenue" },
    ],

    quote: {
      text: "At $300,000 lifetime value per customer, a dealer losing 1 in 7 customers per year is watching $90M walk out the door. The design of a service reminder is a revenue decision.",
      attribution: "Easyserv BMW Group Partnership Presentation, May 2026",
    },

    reflection: [
      "Managing design across an ecosystem means designing the system by which design happens — not just the screens. The most impactful work was often invisible: a critique that raised the bar, a stakeholder workshop that aligned a PO and NSC before a wireframe was drawn, or a design system token that prevented three future markets from re-solving the same problem.",
      "The universal vs. market-specific distinction was the hardest call to get right. The DRIVE principles, the two-loop model, and the component library were truly universal. The communication channel priority, DMS integration patterns, and brand expression were genuinely market-specific. Conflating the two created either over-engineered universals or fragmented forks.",
      "Senior designers produce better work when they own outcomes, not tasks. Assigning a designer to a screen and assigning them to a product area are different jobs. The second one scales; the first one creates a manager bottleneck.",
      "Revenue attribution changed how stakeholders perceived design. When the teleservice notification cadence could be traced to $120M+ annually, conversations about design tradeoffs shifted from aesthetic preferences to commercial decisions. That framing made every UX argument easier to have.",
    ],
  },

  {
    id: "osb",
    title: "OSB — Online Vehicle Sales Browser",
    tagline: "Giving dealerships a competitive advantage over generic marketplaces — and turning browsers into prepared buyers.",
    category: "Enterprise Tool · Automotive Retail",
    year: "2024",
    role: "Lead Product Designer",
    timeline: "4 months",
    team: "1 PM, 2 Engineers, Dealership Management (8 locations)",
    status: "Shipped at 8 dealerships",
    industry: "Automotive Retail · Vehicle Sales",
    description:
      "Built a dealership-specific vehicle shopping platform with smart inventory filtering and configuration tool as lead qualification.",
    impact: "60% of leads from OSB (was 15%) · Sales cycle 8 weeks → 5 weeks · 64% config-to-contact rate",
    tags: ["Enterprise", "E-commerce", "Automotive"],
    featured: false,
    workCategory: "Product Design",

    challenge:
      "Dealership websites were invisible compared to Autotrader or manufacturer sites. Customers researched elsewhere, arrived at dealerships unprepared, and sales teams had no insight into customer preferences before a visit. The dealership's real advantage — their actual inventory, expertise, and relationships — was invisible online.",

    process: [
      "12 customer interviews at various purchase stages (browsing, deciding, post-purchase)",
      "Dealer staff interviews (sales, inventory managers, general managers)",
      "Competitive analysis of Autotrader, manufacturer sites, and dealer platforms",
      "Journey mapping from first search to dealership visit",
      "Iterative prototype testing at pilot dealerships",
    ],

    insights: [
      {
        title: "Dealerships need to compete on specificity, not breadth",
        body: "Customers go to Autotrader for breadth. They should come to a dealership's OSB for specificity — this exact car, from this dealership, with these options, at this price. A generic shopping experience competes with Autotrader and loses. A specific one wins on trust and local relationship.",
      },
      {
        title: "Configuration creates psychological commitment",
        body: "Customers who configured a vehicle — chose color, options, accessories — had 5× higher conversion than those who just browsed. The act of configuration created ownership feeling and increased urgency to follow through.",
      },
      {
        title: "Transparency beats marketing",
        body: "Showing real inventory, real prices, real availability built trust faster than any headline claim. Customers who arrived after configuring online were prepared, pre-qualified, and 3 weeks closer to buying than a cold walk-in.",
      },
    ],

    solutions: [
      {
        title: "Real-time inventory showcase",
        description:
          "Visual grid showing all current vehicles with consistent information. Smart filters (type, price, features, availability) that narrow from full inventory to relevant options in 2–3 taps. Inventory synced daily to prevent 'that car isn't actually available' disappointment.",
      },
      {
        title: "Vehicle comparison engine",
        description:
          "Side-by-side comparison of 2–4 vehicles on every spec that matters to the customer's decision. Highlights meaningful differences rather than listing everything. Helps customers narrow choice and arrive with a clear preference.",
      },
      {
        title: "Configuration-as-lead-qualification",
        description:
          "Let customers build their ideal vehicle with real-time pricing. Configuration creates psychological commitment. 64% of customers who configured contacted the dealership within 7 days. Sales team receives the configuration before the call — walk-in is already qualified.",
      },
      {
        title: "Flexible contact pathways",
        description:
          "Chat, schedule appointment, call, or email — customer chooses. Each pathway passes the vehicle context automatically so the sales team never asks 'which car were you interested in?' Multiple contact methods reduced drop-off for customers with different preferences.",
      },
    ],

    metrics: [
      { value: "60%", label: "Leads from OSB", context: "up from 15%" },
      { value: "5 wks", label: "Sales cycle", context: "down from 8 weeks" },
      { value: "64%", label: "Config-to-contact", context: "configuration to dealership contact" },
      { value: "8", label: "Dealerships live", context: "pilot locations" },
    ],

    reflection: [
      "Dealerships needed to compete on specificity — their actual inventory, accurately shown — not try to out-Autotrader Autotrader.",
      "Configuration created psychological commitment more powerfully than any sales messaging. Let the product do the persuading.",
      "Transparency (real inventory, real prices) builds trust faster than any headline claim. We succeeded by making the dealership's job easier — better leads, prepared customers.",
    ],
  },

  {
    id: "ai-workflow",
    title: "AI Workflow for Product Teams",
    tagline: "Designing a shared framework so the whole team could use AI reliably — instead of everyone reinventing the wheel.",
    category: "Internal Tool · Process Design",
    year: "2024",
    role: "Product Designer",
    timeline: "6 weeks",
    team: "PM, Designer, Developer, QA (cross-functional)",
    status: "Adopted · Team-wide",
    industry: "SaaS · AI-assisted Design Operations",
    description:
      "Designed a shared AI workflow framework for cross-functional product teams — PM, Designer, Developer, and QA. Established a common mental model and review process so teams could use AI tools reliably at scale.",
    impact: "Adopted across full product team · Reduced output rework · Shared knowledge base published",
    tags: ["AI", "Process Design", "Team Tools"],
    featured: false,
    workCategory: "Product Design",

    challenge:
      "The team started using AI tools independently — each person with different approaches, different prompts, different expectations. Results were inconsistent. Some people over-trusted output and used it without review; others got frustrated and avoided AI entirely. There was no shared standard, no common mental model, and no agreed-upon process for reviewing AI output quality.",

    process: [
      "Observed team members working with AI tools across different roles",
      "Short interviews with PM, developer, QA to map current usage patterns",
      "Identified where AI output was being over-trusted or under-trusted",
      "Research on AI workflow frameworks across design and engineering teams",
      "Iterated with team members on the draft process before publishing",
    ],

    insights: [
      {
        title: "The team had no shared mental model for AI",
        body: "Each person had a different idea of what AI was good for, how reliable it was, and when to trust the output. Without alignment on the fundamentals, every person was solving the same problems independently. We needed one guiding principle everyone could agree on.",
      },
      {
        title: "Over-trust and under-trust are equally harmful",
        body: "Some team members used AI output directly without reviewing it — risking mistakes. Others avoided AI because they had been burned. Both patterns came from the same source: no clear process for evaluating output quality.",
      },
      {
        title: "AI workflow needs to be principle-based, not tool-specific",
        body: "Any process designed around one specific AI tool would be obsolete in months. The framework needed to be durable — principle-based, adaptable to new tools, and easy for new team members to pick up regardless of their AI familiarity.",
      },
    ],

    solutions: [
      {
        title: "One guiding principle: AI is a first draft tool",
        description:
          "Established the team's shared mental model: AI generates the first draft; humans make the final decision. This single principle resolved the over-trust/under-trust tension. It validated using AI while defining where human judgment is non-negotiable.",
      },
      {
        title: "Role-specific prompt templates",
        description:
          "Each role (PM, Designer, Developer, QA) received task-specific prompt templates with built-in context structure. Templates ensured consistent output quality by standardizing how context, constraints, and goals were communicated to AI tools.",
      },
      {
        title: "Shared review checklist",
        description:
          "A lightweight quality checklist for evaluating AI output before use — covers factual accuracy, tone alignment, completeness, and edge cases. Embedded into the workflow at the review step so it became habit, not extra work.",
      },
      {
        title: "Living knowledge page",
        description:
          "Published a shared knowledge page (not a static doc) that the team updates as they learn. Captures what works, what to avoid, and example prompts per task type. Designed to evolve with the tools rather than become outdated.",
      },
    ],

    metrics: [
      { value: "1", label: "Shared framework", context: "adopted team-wide" },
      { value: "4", label: "Roles covered", context: "PM, Design, Dev, QA" },
      { value: "↓", label: "Output rework", context: "less time rewriting AI drafts" },
      { value: "∞", label: "Living document", context: "continuously updated" },
    ],

    reflection: [
      "Reframing AI as a product design problem — 'how do we design a system for reliable output?' — unlocked team buy-in faster than a productivity pitch.",
      "One principle (AI = first draft) was worth more than 10 guidelines. Simple enough to remember, clear enough to apply.",
      "Designing for uncertainty: the framework is intentionally principle-based, not tool-specific, so it stays useful as AI tools evolve.",
    ],
  },

  {
    id: "crm-communication-hub",
    title: "CRM Communication Hub",
    tagline: "Designing the AI-powered connective layer between sales and aftersales — one thread, every channel, every loop.",
    category: "Enterprise Platform · CRM",
    year: "2024",
    role: "Design Lead",
    timeline: "2-week sprint",
    team: "1 PM, 1 Engineering Lead, 3 Engineers, 1 Subject Matter Expert",
    status: "Shipped · WeCRM Core",
    industry: "Automotive · CRM & Customer Communications",
    description:
      "Designed the Comms Hub — the central communications layer inside WeCRM that connects the sales loop and aftersales loop through one unified agent workspace. Consolidates phone, email, SMS, live chat, and social into a single AI-powered interface so every customer interaction — from lead to service recall — flows through one thread.",
    impact: "20–40% AHT reduction · $184K AUD annual savings (10 agents) · Sales and aftersales unified in one thread",
    tags: ["Enterprise", "CRM", "AI", "Omnichannel"],
    featured: true,
    workCategory: "Product Design",

    challenge:
      "The Easyserv platform powers two distinct customer loops — the Sales Loop (lead capture to vehicle delivery) and the Aftersales Loop (booking, service, lifecycle retention) — but they were communicating with customers through disconnected channels. Agents in the aftersales call centre had no visibility into what the sales team had promised. SMS reminders fired without knowing if the customer had already booked via the app. A poor post-service survey response sat in a separate vendor's system while marketing simultaneously sent 'We look forward to your next visit.' Every disconnected moment eroded the relationship silently. The platform needed a connective communications layer — one thread that could carry every channel, across both loops, against a single customer profile.",

    process: [
      "Shadowed 6 customer service agents through full shifts, mapping every application switch during live interactions",
      "Interviewed agents, team leads, and CRM administrators across 3 dealership groups",
      "Analyzed AHT data — broke down time spent on tool-switching vs. actual customer resolution",
      "Mapped all active communication channels and how data flowed between systems",
      "Ran co-design workshop with agents to define the 'perfect single screen'",
      "Rapid prototype testing across 2 sprint cycles with live agent feedback",
    ],

    insights: [
      {
        title: "Tab-switching was the AHT culprit — not conversation length",
        body: "Agents averaged 8–12 application switches per interaction. By the time they located customer history and re-opened the active conversation, 3–5 minutes had passed. The conversation itself took 4 minutes. The interface was the bottleneck, not the agent.",
      },
      {
        title: "Not all channels are equally urgent — but the inbox treated them that way",
        body: "A Facebook comment from 3 days ago sat in the same queue as a phone call waiting for 2 minutes. Without priority signals, agents guessed — and customers with urgent issues fell through. Channel-aware triage was the missing layer.",
      },
      {
        title: "Agents started every call without customer context",
        body: "With history split across CRM, email threads, and phone logs, agents re-asked questions customers had already answered. 'Let me put you on hold while I find your file' was the most common complaint agents heard. Context needed to appear automatically before an agent picked up.",
      },
      {
        title: "Manual data entry was creating compounding errors",
        body: "After each interaction, agents manually logged outcomes in up to 4 systems. Copy-paste errors, missed fields, and out-of-sync records meant supervisors were working from inaccurate data. Agents didn't trust the data they were looking at.",
      },
      {
        title: "Supervisors were flying blind in real time",
        body: "Queue depth, agent availability, and escalation risk were only visible through end-of-day reports. Supervisors had no way to intervene before a situation escalated. They managed by walking the floor — not a scalable model.",
      },
    ],

    solutions: [
      {
        title: "Unified omnichannel conversation panel",
        description:
          "A single workspace consolidating phone, email, SMS, live chat, and social. All active conversations visible in one sidebar, sorted by urgency — not recency. One screen replaced 5 applications. Agents never need to leave the Hub to handle any channel.",
      },
      {
        title: "AI-powered smart prioritization",
        description:
          "Conversations ranked by channel urgency, wait time, and sentiment signals. Live phone calls surface above social comments. Flagged keywords elevate emotional or escalation-risk interactions. Agents work in the right order by default — no manual triage.",
      },
      {
        title: "Customer 360 context sidebar",
        description:
          "Full customer profile — vehicle history, service records, interaction timeline, and open cases — loads automatically when a conversation is selected. Agents know who they're talking to and what's happened before they say hello. Eliminates the 'let me look that up' delay.",
      },
      {
        title: "AI-assisted response and auto-logging",
        description:
          "AI suggests responses based on conversation context and past resolution patterns. Agents review, edit, and send — AI is the first draft, not the final word. Interaction outcomes are logged automatically, eliminating post-call manual entry and keeping records accurate.",
      },
      {
        title: "Real-time supervisor monitoring dashboard",
        description:
          "Live view of all agents, queue depth, active escalations, and average handle time. Supervisors can see which conversations are at risk before they escalate. Integrated coaching notes and direct escalation tools replaced the floor-walking model.",
      },
    ],

    metrics: [
      { value: "20–40%", label: "AHT reduction", context: "per agent interaction" },
      { value: "$184K", label: "Annual savings", context: "AUD for 10-agent team" },
      { value: "0", label: "Application switches", context: "all channels in one screen" },
      { value: "5→1", label: "Systems unified", context: "phone, email, SMS, chat, social" },
      { value: "2 weeks", label: "Sprint delivery", context: "concept to shipped design" },
    ],

    quote: {
      text: "I used to have 6 tabs open for every call. Now I open one screen and everything I need is already there.",
      attribution: "CRM Agent, post-launch feedback",
    },

    reflection: [
      "The interface was the bottleneck — agents were skilled; the tools were slowing them down. Removing friction often beats adding features.",
      "AI value in support tools is highest when it handles the invisible work — context retrieval, logging, prioritization — freeing agents to focus on the conversation.",
      "A 2-week sprint forced ruthless scope decisions. The most impactful features (unified panel + context sidebar) were both among the first designed.",
      "Supervisors are stakeholders who rarely get dedicated UI. Building the monitoring dashboard unlocked organizational buy-in faster than any agent feature.",
    ],
  },

  {
    id: "bi-portal",
    title: "BI Portal — Dealer Admin Dashboard",
    tagline: "Building the OEM-grade reporting layer that gives BMW dealer networks accurate, real-time visibility from national level down to a single invoice.",
    category: "Enterprise Tool · Business Intelligence",
    year: "2024",
    role: "Lead Product Designer",
    timeline: "4 months",
    team: "1 PM, 2 Engineers, BMW NSC Operations & Dealer Network Teams",
    status: "Shipped · BMW/MINI Australia · Expanding to SE Asia",
    industry: "Automotive · BMW Group Dealer Network",
    description:
      "Designed the BI Portal — the reporting and analytics layer of the Easyserv RMSP platform for BMW Group. Unified Workshop Throughput, Sold Hours, A&L Sales, Trade Club data, and DMS invoice feeds into a single portal with national, regional, and dealer-level drill-down. Replaces the patchwork of DMS exports, spreadsheets, and third-party reporting tools BMW dealers were previously navigating.",
    impact: "265 dealer entries across 4 NSCs · National → dealer drill-down in one portal · Workshop TO, retention rate and lapsed customer KPIs live",
    tags: ["Enterprise", "Dashboard", "Automotive", "Data"],
    featured: false,
    workCategory: "Product Design",

    challenge:
      "BMW Group's RMSP (Retail Management Support Programme) required OEM-grade reporting across its dealer network — Workshop Throughput, Sold Hours, A&L Sales, Service Retention Rate, and Lost and Lapsed Customers — but the data was scattered across DMS systems, spreadsheets, and third-party reporting vendors. NSC teams couldn't benchmark across markets. Regional managers couldn't compare cluster performance. Dealership admins were manually cross-referencing DMS exports with Trade Club records to answer questions that should take seconds. The existing tools provided data. The BI Portal needed to provide decisions.",

    process: [
      "Stakeholder interviews with BMW dealer network operations managers and regional administrators",
      "Mapped existing data flows across 3 legacy reporting systems used by the dealer network",
      "Workshop with dealership admins to identify the 10 questions they ask every week that take the longest to answer",
      "Competitive analysis of dealer management system reporting tools",
      "Iterative wireframe review with regional and dealership-level stakeholders",
      "Pilot testing with 4 selected dealerships across different regions",
    ],

    insights: [
      {
        title: "The same data question took 30 minutes because the data was in 3 places",
        body: "Regional managers wanted to know parts sell-through by cluster or dealer. The data existed — but required pulling from a DMS export, cross-referencing a Trade Club spreadsheet, and manually matching invoice numbers. We needed to bring all three into one query.",
      },
      {
        title: "Dealers and regions need different views of the same data",
        body: "A dealership admin needs transaction-level detail — a single invoice, a single customer. A regional manager needs aggregate performance across a cluster. Both needed to be in the same platform, with a filter system that could handle the zoom.",
      },
      {
        title: "Trust in data depends on audit trail visibility",
        body: "Admins frequently disputed customer records — wrong ABN, wrong customer type, wrong Trade Club number. Without a visible edit history, there was no way to trace a change or correct errors confidently. An audit trail was a trust requirement, not just a compliance feature.",
      },
      {
        title: "The filter hierarchy matters as much as the data itself",
        body: "Filtering by Region > Cluster > Dealer > Make was the natural mental model for operations. A flat multi-select filter was faster to build but harder to use. We designed the hierarchy first — the interface became much simpler after.",
      },
    ],

    solutions: [
      {
        title: "Hierarchical region-cluster-dealer filter system",
        description:
          "Cascading filters let users drill from all-Australia down to a specific dealership or brand in seconds. Region → Cluster → Dealer → Make — matching the mental model of how the business is structured. Selections persist across report tabs so context isn't lost when switching views.",
      },
      {
        title: "Trade Club member management with inline editing",
        description:
          "Search, filter, and edit Trade Club member data — Trade Club number, ABN, customer type — directly in the portal. Changes saved immediately with full audit trail. Replaced a workflow that required exporting spreadsheets, editing, and re-importing.",
      },
      {
        title: "Invoice detail view with member linkage",
        description:
          "Each invoice shows full transaction data — vehicle VIN, part numbers, quantities, dealer cost vs. sale price — alongside the linked Trade Club member information. Admins can verify and correct member linkage without leaving the record.",
      },
      {
        title: "Role-aware access by region and dealer",
        description:
          "System administrators see all regions. Regional managers see their cluster. Dealership admins see only their location. Each role's default view loads their scope automatically — no manual filtering required when you log in.",
      },
      {
        title: "Audit trail on every record",
        description:
          "Every change to a customer record, ABN, or Trade Club number is logged with the editor's name, timestamp, and before/after values. Disputed records can be resolved in minutes instead of days. Trust in data improves when changes are traceable.",
      },
    ],

    metrics: [
      { value: "265", label: "Dealer entries", context: "BMW + MINI across 4 NSC markets" },
      { value: "4", label: "NSC markets live", context: "AU, NZ, Indonesia, Singapore" },
      { value: "OEM-grade", label: "Reporting standard", context: "Workshop TO, Sold Hours, A&L Sales" },
      { value: "NSC → dealer", label: "Drill-down levels", context: "national to single invoice" },
      { value: "Integrated", label: "DMS + Xtime + MIS", context: "RMSP external system feeds" },
    ],

    reflection: [
      "The filter hierarchy — NSC → Region → Cluster → Dealer — was the most important design decision. Getting it right made every other interface decision easier.",
      "OEM clients benchmark across markets in ways dealership tools don't anticipate. Designing for NSC-level visibility from day one saved significant rework.",
      "Audit trails are trust features — admins adopted the system faster once they knew they could trace and reverse any change.",
      "Building for two distinct user levels (NSC ops vs. dealership admin) required clear role scoping from day one, not retrofitted permissions.",
    ],
  },

  {
    id: "crm-call-centre",
    title: "CRM Call Centre Reports",
    tagline: "Designing the performance reporting layer for an always-on automotive call centre — where Day 6 outbound alone drives $4.1M per quarter.",
    category: "Enterprise Tool · CRM · Reporting",
    year: "2024",
    role: "Product Designer",
    timeline: "3 months",
    team: "1 PM, 2 Engineers, Call Centre Operations Managers",
    status: "Shipped · WeCRM Platform · BMW Group CBS",
    industry: "Automotive · Contact Centre Operations",
    description:
      "Designed the reporting suite for the WeCRM Call Centre module — the always-on outbound/inbound arm of the BMW Group CBS Teleservice cadence. Built Outstanding Cases live tracking, Agent Leaderboard TV display, and multi-dealership performance reporting to give managers real-time visibility into an operation that touches $4.1M+ of quarterly revenue.",
    impact: "$4.1M attributed to Day 6 outbound calls per quarter · 61% VIN-to-visit conversion · Live queue visibility across 20+ dealerships",
    tags: ["Enterprise", "CRM", "Reporting", "Dashboard"],
    featured: false,
    workCategory: "Product Design",

    challenge:
      "The WeCRM Call Centre sits at the centre of the BMW Group CBS Teleservice cadence — handling outbound Day 6 calls to customers who didn't respond to the first two digital touchpoints, plus inbound bookings at any point across the 85-day window. This is not a passive support function: Day 6 outbound alone is attributed to $4.1M in workshop revenue per quarter. But the managers running these operations had no real-time visibility into queue depth, agent performance, or which dealerships were converting. Reporting arrived by spreadsheet, daily, after the shift had already ended.",

    process: [
      "Interviewed call centre managers and team leads at 5 dealership groups",
      "Observed a full shift at 2 call centres — mapped how managers currently tracked agent performance",
      "Identified the 4 report types used most frequently and the decisions they enabled",
      "Reviewed existing reporting tools and export workflows",
      "Designed and iterated on report layouts with operations managers",
    ],

    insights: [
      {
        title: "Outstanding cases were only visible after the shift ended",
        body: "Service due reminders, overdue reminders, and smart protect cases were logged in real time but only reported on at end of day. Managers couldn't see queue health or identify cases at risk of slipping. A live view was the highest-priority need.",
      },
      {
        title: "Agent performance data was motivating — but only when visible",
        body: "Outbound call targets improved significantly at sites that posted leaderboards. Agents responded to visible, real-time feedback. The existing reporting tool only showed performance daily in email reports — the motivational impact was lost.",
      },
      {
        title: "Dealership filtering was essential — not optional",
        body: "Network operations managers needed to compare performance across 20+ dealerships in the same view. Dealership-level managers only wanted their own data. One report structure needed to serve both, with filtering as the control.",
      },
    ],

    solutions: [
      {
        title: "Outstanding Cases live view",
        description:
          "Real-time count of all open service cases by category — First Complimentary Inspection, Service Due, Service Overdue, SmartProtect — broken down by dealership. Filterable by campaign date range and dealer. Updates live throughout the shift, giving managers actionable queue visibility for the first time.",
      },
      {
        title: "Agent Leaderboard — TV display mode",
        description:
          "Performance display designed for floor TV screens. Shows each agent's daily booking count, weekly bookings, touchpoint rates, and dials for the day — color-coded by performance against target. Built for continuous visibility, not manager-only reporting. Proved motivational impact within the first week.",
      },
      {
        title: "Outbound Calls performance report",
        description:
          "Date-range and dealership-filterable report covering SDR rates, touchpoint rates, dials, and bookings by agent. Exportable for payroll and coaching conversations. Replaced manual spreadsheet tracking with a consistent, comparable dataset across the full dealer network.",
      },
      {
        title: "Report categories with clear navigation",
        description:
          "Organised reports into clearly named categories — Outstanding Cases, Agent Leaderboard, Contact Centre Results — so managers find the right report without searching. Each category designed for a specific decision, not general data exploration.",
      },
    ],

    metrics: [
      { value: "$4.1M", label: "Per quarter from Day 6 calls", context: "CBS cadence attribution" },
      { value: "61%", label: "VIN-to-visit conversion", context: "call centre contribution" },
      { value: "Live", label: "Queue visibility", context: "replaced end-of-day reporting" },
      { value: "20+", label: "Dealerships tracked", context: "across BMW dealer network" },
      { value: "TV-ready", label: "Leaderboard display", context: "floor-visible agent performance" },
    ],

    reflection: [
      "Reporting is not neutral — when you make performance visible in real time, people behave differently. The leaderboard didn't just report results; it changed them.",
      "Designing for TV display was an unusual constraint that pushed extreme clarity — large type, high contrast, at-a-glance scanability. Those principles improved all report views, not just the leaderboard.",
      "Connecting the reporting tool to the CBS revenue cadence changed how managers thought about the call centre. It wasn't a support function — it was a $4.1M-per-quarter revenue operation. That framing changed every design priority.",
    ],
  },

  {
    id: "crm-social-ads",
    title: "WeCRM Social Ads",
    tagline: "Designing an end-to-end social advertising workflow for automotive dealerships — from brief to launch in a single managed pipeline.",
    category: "Enterprise Tool · CRM · Marketing",
    year: "2023",
    role: "Product Designer",
    timeline: "3 months",
    team: "1 PM, 2 Engineers, MINI Dealership Marketing Teams",
    status: "Shipped · WeCRM Platform v1.0.1",
    industry: "Automotive · Dealer Marketing",
    description:
      "End-to-end social advertising management tool within WeCRM — enabling MINI and BMW dealerships to request, review, approve, and launch paid social campaigns across Facebook, Instagram, and YouTube with a structured pipeline workflow.",
    impact: "Full campaign lifecycle in one platform · Consistent approval workflow across dealerships · Multi-channel management without leaving CRM",
    tags: ["Enterprise", "CRM", "Marketing", "Social"],
    featured: false,
    workCategory: "Product Design",

    challenge:
      "MINI and BMW dealerships were managing social ad campaigns through fragmented communication — briefing agencies by email, approving creative over chat, and tracking campaign status in spreadsheets. There was no single view of what was live, what was pending, or what needed attention. Marketing managers at each dealership had different processes, making network-wide campaign support impossible to scale.",

    process: [
      "Interviewed marketing managers at 4 MINI dealerships on their current campaign workflow",
      "Mapped the full lifecycle of a social ad campaign — from brief to launch — and identified every handoff point",
      "Identified where delays and errors were most common (approval stage was the biggest gap)",
      "Reviewed the broader WeCRM marketing module to understand placement in the existing information architecture",
      "Designed and tested with dealership marketing stakeholders across 2 rounds of iteration",
    ],

    insights: [
      {
        title: "Campaigns stalled at the approval stage — not the creative stage",
        body: "Most delays weren't in briefing or production — they were in the approval loop. Approvals happened via email threads, were easy to lose, and had no SLA. Building approval into the platform with a clear status model was the highest-leverage intervention.",
      },
      {
        title: "Dealerships needed visibility, not control, over campaign status",
        body: "Dealership admins didn't want to manage media buying — they wanted to know the status of their campaigns at a glance. The design needed to surface status clearly, not expose complexity. Pipeline stages replaced the detail-heavy workflows used internally.",
      },
      {
        title: "Multi-platform management felt like juggling without a common language",
        body: "Facebook, Instagram, and YouTube campaigns were tracked separately, with no unified view. Dealerships lost track of what was live. A single list view with platform icons and status indicators made the full campaign portfolio scannable in seconds.",
      },
    ],

    solutions: [
      {
        title: "Campaign pipeline with clear status workflow",
        description:
          "Seven distinct campaign states — Draft → Review → Approval → Preflight Check → Launching → Launched → Completed — give every stakeholder a clear understanding of where a campaign is and what happens next. Status is visible in the list view without opening a campaign.",
      },
      {
        title: "Multi-channel campaign list view",
        description:
          "Unified table listing all campaigns regardless of channel (Facebook, Instagram, YouTube), with platform identity, status, launch date, and Google Account visible at a glance. Sortable, filterable, and searchable. Replaced the multi-spreadsheet workflow entirely.",
      },
      {
        title: "Create and Request actions for dealer vs. agency roles",
        description:
          "Two distinct actions: Create (for agency/admin users building campaigns) and Request (for dealership users submitting briefs). Role-aware entry points ensure the right people start the right workflow — without exposing irrelevant options.",
      },
      {
        title: "Integrated into WeCRM Marketing module",
        description:
          "Social Ads lives alongside Campaign Gallery, Campaign Manager, Calendar, Pipeline, and List Builder in the Marketing section. Dealership teams manage their entire marketing operation in one platform — campaign strategy, execution, and social ads without switching tools.",
      },
    ],

    metrics: [
      { value: "7", label: "Pipeline stages", context: "Draft to Completed" },
      { value: "3", label: "Platforms unified", context: "Facebook, Instagram, YouTube" },
      { value: "1", label: "Platform", context: "full campaign lifecycle in WeCRM" },
      { value: "100+", label: "Campaigns managed", context: "per dealership, paginated list" },
    ],

    reflection: [
      "Status pipelines work when the stages reflect real organizational handoffs — not ideal process. We mapped the actual workflow first, then named the stages.",
      "Role-aware entry points (Create vs. Request) removed confusion at the start of the workflow, where most UX errors happen.",
      "Integrating into an existing platform means designing for context as much as for function — where does this live, and what do users expect when they get here?",
    ],
  },

  {
    id: "aria-command-centre",
    title: "Aria Command Centre",
    tagline: "Designing a real-time operations dashboard where enterprise teams can see everything, miss nothing, and act in seconds.",
    category: "AI Platform · Enterprise",
    year: "2023",
    role: "Product Designer",
    timeline: "5 months",
    team: "1 PM, 4 Engineers, Enterprise Client Team",
    status: "Shipped · April 2026",
    industry: "Enterprise SaaS · AI-assisted Operations",
    description:
      "Designed the command centre dashboard for an enterprise AI orchestration platform. Brought real-time agent monitoring, alert escalation, and operational decision support into a single operator interface.",
    impact: "0 → 1 product launch · Shipped April 2026 · Used by enterprise operations teams",
    tags: ["AI", "Dashboard", "Enterprise"],
    featured: false,
    workCategory: "Product Design",

    challenge:
      "Enterprise operations teams used many different tools — emails, ticketing systems, spreadsheets — but nothing showed the full operational picture in one place. By the time teams noticed a problem, it had already escalated. No product in the market solved this. We were building from zero.",

    process: [
      "Stakeholder sessions with SiliconStack product team and enterprise clients",
      "Discovery interviews focused on real-time decision-making needs",
      "Mapping information hierarchy: what matters now vs. what can wait",
      "Wireframe review with enterprise client operations managers",
      "Iterative design using 3 core design principles as decision filters",
    ],

    insights: [
      {
        title: "Enterprise users want density with clarity",
        body: "Operations managers need to see a lot of information, but they need it organized so patterns are immediately visible. High-density UIs aren't a problem for expert users — confusion is. We optimized for scannability, not simplicity.",
      },
      {
        title: "Control is a feeling, not just a feature",
        body: "The name 'Command Centre' set a strong expectation: every screen should feel like the user has control over their operational environment. This became a filter for every design decision — if a feature felt passive or observational, it needed to become actionable.",
      },
      {
        title: "5-second clarity is the design standard",
        body: "Operations managers are interrupted constantly. When they open the dashboard, they need to understand the system status in under 5 seconds. This meant ruthless prioritization of what's visible at first glance vs. what requires a drill-down.",
      },
    ],

    solutions: [
      {
        title: "Overview dashboard: status at a glance",
        description:
          "Key operational metrics, Aria AI insights, and alert counts on a single overview screen. Designed to communicate system health in under 5 seconds. Color-coded severity system (green/yellow/red) provides instant orientation without reading.",
      },
      {
        title: "Live status feed with severity triage",
        description:
          "Real-time feed of operational events, sorted by severity. Critical items persist at top until acknowledged. Each event shows context, severity, time, and Aria's suggested action — so operators act immediately rather than investigating first.",
      },
      {
        title: "Alert detail with Aria AI suggestions",
        description:
          "Full view of any alert with supporting context, historical pattern, and Aria's recommended next steps. AI assistance is surfaced as suggestions, not decisions — maintaining operator control while reducing cognitive load.",
      },
      {
        title: "Aria insights panel",
        description:
          "AI-detected patterns and proactive recommendations that go beyond individual alerts. Aria surfaces trends operators might miss across multiple data streams — presented as insights rather than noise, with clear indicators of confidence level.",
      },
    ],

    metrics: [
      { value: "0→1", label: "Product launch", context: "built from concept to shipped" },
      { value: "5", label: "Core screens", context: "shipped at launch" },
      { value: "< 5s", label: "Status clarity", context: "design target achieved" },
      { value: "✓", label: "Enterprise clients", context: "aligned and adopted" },
    ],

    reflection: [
      "Enterprise users trust tools that show a lot of information — but show it clearly. Density and clarity aren't opposites.",
      "The word 'Command' sets a strong expectation. Every screen needs to give users a sense of control, not just visibility.",
      "Doing stakeholder alignment sessions before design work saved significant rework. The brief was the design.",
    ],
  },
  {
    id: "crumb-app",
    title: "Crumb.",
    tagline: "An AI-assisted brand identity for a morning bakery built around warmth, playfulness, and the ritual of a good start.",
    category: "Brand Identity · Campaign Design",
    year: "2024",
    role: "Brand Designer & Creative Director",
    timeline: "3 weeks",
    team: "Solo (AI-assisted)",
    status: "Concept",
    industry: "Food & Beverage · Retail",
    description:
      "Full brand identity for Crumb. — a bakery and coffee brand. Campaign concept 'Good mornings have layers' expressed through Cooper Black typography, a warm yellow-to-hot-pink palette, and a complete system spanning logo, packaging, and apparel.",
    impact: "End-to-end brand system from identity to packaging — delivered in 3 weeks using AI-assisted creative tools",
    tags: ["Brand Identity", "Campaign", "AI-Assisted", "Packaging"],
    featured: false,
    workCategory: "AI Campaign Studio",

    // Framework fields
    scope: "Branding / Campaign / Packaging",
    challenge:
      "A new bakery brand needed to feel playful and warm without sliding into cliché. The morning ritual — coffee, pastries, the optimism of 8am — had to become a personality, not just a product category. Existing breakfast brands either leaned too corporate or too childish; Crumb. needed to occupy the joyful middle ground.",
    goals: [
      "Build a distinctive visual identity that feels joyful without being childish",
      "Develop a campaign concept rooted in the morning ritual",
      "Design a complete packaging system from cups to apparel",
    ],
    audience:
      "Urban coffee and bakery regulars, 25–38, who treat their morning stop as a small daily ritual — not just a transaction.",
    opportunity:
      "Most breakfast brands either go premium-minimal or fast-food-loud. The 'joyful warmth' space — playful but considered, expressive but not noisy — was unoccupied.",
    strategicDirection:
      "Make the morning ritual feel like a celebration, not a commodity.",
    bigIdea: "Good mornings have layers.",
    creativeDirection:
      "Cooper Black warmth meets irreverent hot pink energy — nostalgic but not retro, joyful but not childish. Warm yellow and orange build the base; hot pink breaks the predictability.",
    designSystem: {
      visualIdentity: {
        logo: "Bubble-letter wordmark 'Crumb.' in Cooper Black with a croissant icon nested in the dot",
        color: "Warm yellow (primary) · Orange and hot pink (expressive accents) · Cream and brown (neutrals)",
        typography: "Cooper Black — warm, confident, a little retro",
        graphicElements: "Bespoke icon set: croissants, coffee cups, stars, badges — crafted to match the Cooper Black weight",
      },
      applications: ["Packaging (cups, carriers)", "Apparel (aprons)", "Social content"],
    },
    production: {
      human: ["Strategy", "Creative Direction", "Quality Control"],
      ai: ["Concept Exploration", "Visual Production", "Asset Generation"],
    },
    outcomeDeliverables: [
      "Logo system",
      "Brand guide",
      "Cup and carrier packaging",
      "Apron design",
      "Campaign key visual",
    ],

    // Required fields (kept for list view)
    process: [],
    insights: [],
    solutions: [],
    metrics: [
      { value: "3 wks", label: "Concept to full system", context: "identity + packaging + apparel" },
      { value: "4", label: "Deliverable surfaces", context: "logo, brand guide, packaging, apparel" },
    ],
    reflection: [
      "The most important AI-assisted design skill is knowing which output to trust. Speed is the easy gain — judgment is still irreplaceable.",
      "Cooper Black was the right call not because it tested well, but because it held the brand's personality under pressure — on a cup, on an apron, at thumbnail size.",
      "Brand playfulness is harder to calibrate than brand seriousness. Hot pink was the risk that paid off.",
    ],
  },

  {
    id: "elsi-activewear",
    title: "Elsi Activewear",
    tagline: "A luxury wellness campaign reframing fitness as self-cultivation — not self-punishment.",
    category: "Campaign Design · Art Direction",
    year: "2025",
    role: "Creative Director & Campaign Designer",
    timeline: "4 weeks",
    team: "Solo (AI-assisted)",
    status: "Concept",
    industry: "Fashion · Wellness",
    description:
      "'Move With Intention' — a Summer 2025 campaign for Elsi, a luxury activewear brand, built around the idea that women who move from self-care move differently. Covers brand direction, visual language, photography art direction, packaging, and video prompts.",
    impact: "Full campaign system: brand language, art direction, packaging, and video concept — delivered as a portfolio-ready creative brief",
    tags: ["Campaign", "Art Direction", "Brand", "AI-Assisted", "Fashion"],
    featured: false,
    workCategory: "AI Campaign Studio",

    // Framework fields
    scope: "Campaign / Art Direction / Packaging",
    challenge:
      "The luxury activewear market is crowded with performance-first messaging: speed, power, results. Elsi needed a position that resonated with women who work out as a form of self-care — not self-optimisation. The campaign had to feel genuinely different, not just aesthetically premium.",
    goals: [
      "Create a campaign position genuinely differentiated from performance-driven competitors",
      "Define a visual language for quiet luxury activewear",
      "Deliver a production-ready creative brief including art direction and packaging",
    ],
    audience:
      "Women 25–40 who practice fitness as self-care and self-expression — yoga, pilates, casual gym — not athletes chasing metrics.",
    opportunity:
      "No luxury activewear brand was speaking to the self-cultivation mindset. The space between athletic performance and lifestyle casualwear was unoccupied.",
    strategicDirection:
      "Fitness as presence, not performance — movement as a form of self-care.",
    bigIdea: "Move With Intention.",
    creativeDirection:
      "Warm neutrals — Studio Olive, Warm Nude, Buff. Editorial photography with natural light and tonal styling. Quiet confidence over aspirational hustle.",
    designSystem: {
      visualIdentity: {
        logo: "Editorial serif wordmark — clean Elsi logotype with refined tracking",
        color: "Studio Olive · Warm Nude · Buff · Natural — warm earth tones anchoring a tonal palette",
        typography: "Editorial serif for headlines · Clean sans for product details",
        graphicElements: "Minimal negative space composition, tonal layering, fabric texture close-ups",
      },
      applications: ["Packaging (Summer 2025 unboxing)", "Social (campaign imagery)", "Merchandise (apparel direction)", "Video prompts"],
    },
    production: {
      human: ["Strategy", "Creative Direction", "Quality Control"],
      ai: ["Concept Exploration", "Visual Production", "Asset Generation", "Video Prompt Writing"],
    },
    outcomeDeliverables: [
      "Brand language system",
      "Photography art direction guide",
      "Summer 2025 packaging concept",
      "Campaign video prompts",
    ],

    modelDirection: {
      name: "Lila Hawthorne",
      age: "26",
      look: "Warm, natural, athletic but soft — tennis court or outdoor setting, golden afternoon light",
      aura: "Self-possessed, moves with ease. Not striving — inhabiting. Graceful without being posed.",
      fashionIdentity: "Luxury activewear editorial, natural light photography, quiet California aesthetic",
    },

    // Required fields (kept for list view)
    process: [],
    insights: [],
    solutions: [],
    metrics: [
      { value: "4 wks", label: "Concept to full brief", context: "brand + campaign + packaging + video" },
      { value: "5", label: "Deliverables", context: "brand guide, art direction, packaging, video prompts, visual language" },
    ],
    reflection: [
      "The campaign's strongest insight came from rejecting the category convention, not refining it. 'Move With Intention' only emerged after deciding performance language was fundamentally wrong for this brand.",
      "Quiet luxury campaigns live or die by photography direction. Art direction notes are a design deliverable — not a handoff note.",
      "AI tools changed the pace of creative direction: territory exploration that used to take weeks compressed to days.",
    ],
    images: {
      thumbnail: "/projects/elsi-activewear/thumbnail.png",
      hero: "/projects/elsi-activewear/hero.png",
      brand: "/projects/elsi-activewear/brand.png",
      model: "/projects/elsi-activewear/model.png",
      campaign: [
        "/projects/elsi-activewear/campaign-1.png",
        "/projects/elsi-activewear/campaign-2.png",
      ],
      product: "/projects/elsi-activewear/product.png",
    },
  },

  {
    id: "oniee-beauty",
    title: "Oniee Beauty",
    tagline: "An AI studio campaign for a Korean-inspired retinol serum brand built for a new generation of skincare consumers.",
    category: "Campaign Design · Product Branding",
    year: "2025",
    role: "Creative Director & Campaign Designer",
    timeline: "3 weeks",
    team: "Solo (AI-assisted)",
    status: "Concept",
    industry: "Beauty · Skincare",
    description:
      "'New Generations' — an AI studio campaign for Oniee, a Korean-influenced skincare brand. Covers campaign concept, model direction, product photography art direction, and packaging design for the RETINAL 0.05% Renewing Serum.",
    impact: "Full AI studio campaign: concept, model brief, product art direction, and packaging — delivered as a production-ready creative package",
    tags: ["Campaign", "Beauty", "AI Studio", "Packaging", "Art Direction"],
    featured: false,
    workCategory: "AI Campaign Studio",

    // Framework fields
    scope: "Campaign / Product Branding / Packaging",
    challenge:
      "The retinol skincare market communicates through clinical authority and before/after transformation — messaging built for older consumers correcting damage. Oniee needed a campaign that made retinol feel approachable and aspirational for Gen Z and younger millennials who prioritise skin health over correction.",
    goals: [
      "Reframe retinol as approachable for a younger, ingredient-aware audience",
      "Establish Oniee as a gentle-science skincare brand",
      "Produce a full campaign without a physical photoshoot using AI studio tools",
    ],
    audience:
      "Gen Z and younger millennials, ingredient-literate, approaching retinol for the first time. Prioritise skin health over correction.",
    opportunity:
      "No skincare brand was making entry-level retinol feel aspirational to the next generation. The 'gentle science' gap was open.",
    strategicDirection:
      "Retinol for the generation that reads ingredient lists.",
    bigIdea: "New Generations.",
    creativeDirection:
      "Soft clinical whites, sky blue backgrounds, warm skin tones. Gentle yet powerful — the precision of science expressed with human warmth.",
    designSystem: {
      visualIdentity: {
        logo: "Minimal 'Oniee' wordmark — clean, modern, approachable",
        color: "White · Soft lavender · Sky blue · Warm skin tones",
        typography: "Clean modern sans — legible and clinical without being cold",
        graphicElements: "Product-forward composition, close-up skin texture, ingredient callouts on pack",
      },
      applications: ["Packaging (RETINAL 0.05% pump bottle)", "Social (AI campaign imagery)", "Website (product photography)"],
    },
    production: {
      human: ["Strategy", "Creative Direction", "Quality Control"],
      ai: ["Model Direction", "Visual Production", "Asset Generation", "Campaign Imagery"],
    },
    outcomeDeliverables: [
      "'New Generations' campaign concept",
      "AI model direction brief",
      "RETINAL serum packaging design",
      "Campaign art direction guide",
    ],

    modelDirection: {
      name: "Aya Vermeer",
      age: "24",
      look: "170cm · 48kg · Soft Classic proportions, delicate shoulders, refined waistline, graceful posture",
      aura: "Quiet confidence. Elegant but approachable. Embodies modern minimalism — soft spoken, emotionally restrained, naturally photogenic.",
      fashionIdentity: "Luxury activewear, skincare campaigns, quiet luxury editorials, Scandinavian-Japanese minimalism",
    },

    // Required fields (kept for list view)
    process: [],
    insights: [],
    solutions: [],
    metrics: [
      { value: "3 wks", label: "Concept to campaign", context: "concept + model direction + packaging + imagery" },
      { value: "AI", label: "Studio production", context: "full campaign imagery without physical shoot" },
    ],
    reflection: [
      "Writing model direction as a design artifact — not a casual reference note — was the difference between generic AI output and on-brand campaign imagery.",
      "The decision to feature Panthenol and Bakuchiol on the front label wasn't aesthetic — it was a trust signal for ingredient-literate consumers.",
      "AI studio campaigns compress timeline but amplify the importance of clear creative direction. Vague briefs produce vague images, at scale.",
    ],
    images: {
      thumbnail: "/projects/oniee-beauty/thumbnail.png",
      hero: "/projects/oniee-beauty/hero.png",
      brand: "/projects/oniee-beauty/brand.png",
      campaign: [
        "/projects/oniee-beauty/campaign.png",
        "/projects/oniee-beauty/hero-2.png",
      ],
      product: "/projects/oniee-beauty/product.png",
    },
  },
  {
    id: "mekong-heritage-coffee",
    title: "Mekong Heritage Coffee",
    tagline: "A complete AI-built specialty coffee brand — from market research to launch-ready assets — proving that one designer and the right tools can build what used to take an agency.",
    category: "Brand Identity · Campaign · Packaging",
    year: "2026",
    role: "Creative Director & Brand Strategist",
    timeline: "6 weeks",
    team: "Solo (AI-assisted)",
    status: "Concept",
    industry: "Specialty Coffee · Food & Beverage",
    description:
      "End-to-end AI-assisted brand build for a premium Vietnamese specialty coffee brand rooted in Mekong region heritage. Covers market research, brand strategy, visual identity, packaging, café experience, model direction, and campaign imagery — produced using Claude, Midjourney, Figma, and Sora.",
    impact: "Full brand from research to launch-ready assets in 6 weeks · AI tool cost ~$350 · Equivalent outsource value 15–25M VND",
    tags: ["Brand Identity", "Campaign", "Packaging", "AI Studio", "Strategy"],
    featured: false,
    workCategory: "AI Campaign Studio",

    // Framework fields
    scope: "Branding / Campaign / Packaging / Content",
    challenge:
      "Vietnam's coffee market is dominated by commodity players — Highlands, Trung Nguyên, Phúc Long — none of whom own the 'authentic premium heritage' positioning. A new specialty coffee brand needed to enter the market with a full brand system, premium packaging, and launch-ready campaign content. The constraint: one person, no agency, six weeks.",
    goals: [
      "Build a complete specialty coffee brand identity grounded in Vietnamese Mekong heritage",
      "Design premium packaging that earns shelf presence at a 180,000–280,000 VND price point",
      "Demonstrate AI-assisted production as a scalable, solo brand-building methodology",
    ],
    audience:
      "Urban Vietnamese professionals, 25–45, Ho Chi Minh City, Hanoi, Da Nang. Upper-middle income (20–30M VND/month). Health-conscious, sustainability-aware, willing to spend 50,000–100,000 VND per specialty coffee. Reads ingredient labels. Cares about origin.",
    opportunity:
      "Specialty coffee is growing at 7.32% CAGR — faster than the general market. No competitor fully owns authentic heritage + modern aesthetics + sustainability. The 'premium traceable Vietnamese coffee' position was unoccupied.",
    strategicDirection:
      "Premium Vietnamese specialty coffee for the generation that reads ingredient labels — not the one that drinks to wake up.",
    bigIdea: "Heritage Roasted.",
    creativeDirection:
      "Mekong river landscape motif meets editorial restraint. Deep Coffee Earth, Mekong Blue, Copper Sun accent. Cormorant Garamond for heritage weight. Montserrat for modern precision. Campaign photography: warm natural light, Vietnamese urban professional, morning ritual in a quiet modern space.",
    designSystem: {
      visualIdentity: {
        logo: "Arch icon featuring Mekong river, coffee plant, and rising sun in minimal line art. 'MEKONG HERITAGE COFFEE · HERITAGE ROASTED' wordmark — vertical, horizontal, and icon-only variants",
        color: "Coffee Earth (#4A2C1C) · Mekong Blue · Copper Sun · River Sand · Heritage Green",
        typography: "Cormorant Garamond (heritage, editorial headlines) · Montserrat Regular (body, clean, modern)",
        graphicElements: "Minimalist icon system — mountain/river landscape, coffee botanical, single origin origin labels",
      },
      applications: ["Packaging (250g stand-up pouch, Gia Lai single origin)", "Hand tag", "Coffee cup", "Shop signage", "Emboss / deboss"],
    },
    production: {
      human: ["Strategy", "Creative Direction", "Quality Control"],
      ai: ["Market Research (Claude)", "Brand Strategy (Claude)", "Visual Identity (Midjourney)", "Packaging (Midjourney)", "Campaign Imagery (AI model direction)", "Video Scripts (Claude + Sora)"],
    },
    modelDirection: {
      name: "Minh Khang",
      age: "26",
      look: "Vietnamese male · Clean, modern professional · Black casual shirt · Natural warm skin tone · Confident but approachable",
      aura: "Health-conscious urban professional. Values quality and ethical sourcing. Quiet confidence — not aspirational hustle. Belongs in a modern café, not a boardroom.",
      fashionIdentity: "Minimal Vietnamese contemporary — clean basics, quality materials, understated. Morning ritual aesthetic. Specialty coffee culture, not fast fashion.",
    },
    outcomeDeliverables: [
      "Brand guidelines (logo, colour, typography, do's & don'ts)",
      "Logo system — vertical, horizontal, icon-only, single colour",
      "Packaging design — 250g stand-up pouch (Gia Lai single origin)",
      "Campaign key visual — café lifestyle hero shot",
      "AI model portraits — campaign and social use",
      "Model profile brief — reusable across campaign seasons",
    ],

    // Required fields (kept for list view)
    process: [],
    insights: [],
    solutions: [],
    metrics: [
      { value: "6 wks", label: "Research to launch-ready", context: "strategy + identity + packaging + campaign" },
      { value: "~$350", label: "AI tool investment", context: "Claude, Midjourney, Sora, Figma" },
      { value: "25M VND", label: "Equivalent agency value", context: "if outsourced to a design studio" },
    ],
    reflection: [
      "Market research first changed everything. Understanding the 7.32% specialty coffee growth before touching a single design tool meant every visual decision was anchored in a real consumer shift.",
      "The brand name 'Mekong Heritage' gave the design system its backbone — the river motif, the earth palette, the heritage serif all emerged from committing to the geographic story rather than generic 'premium coffee' cues.",
      "AI model direction proved that a written brief is as valuable as a casting call. Minh Khang's character — health-conscious, quietly confident, morning ritual mindset — produced consistent imagery because the brief was specific enough to be generative.",
    ],
  },
];

export function getCaseStudy(id: string): CaseStudy | undefined {
  return cases.find((c) => c.id === id);
}
