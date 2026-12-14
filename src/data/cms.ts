export type PublicationStatus = 'verified' | 'pending_verification' | 'draft';

export interface ServiceDomain {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  editorialHeadline: string;
  editorialAccent: string;
  annotationCode: string;
  ctaLabel: string;
  tagline: string;
  summary: string;
  overview: string;
  challengesAddressed: string[];
  capabilities: string[];
  useCases: string[];
  relevantTechnologies: string[];
  potentialBenefits: string[];
  visualType:
    | 'middleware'
    | 'integration'
    | 'cybersecurity'
    | 'ai'
    | 'cloud'
    | 'devops';
}

export interface TechnologyProfile {
  id: string;
  name: string;
  domain: string;
  editorialTag: string;
  annotationCode: string;
  capabilityDescription: string;
  detailedSummary: string;
  relatedServiceSlug: string;
  relatedServiceTitle: string;
  businessApplications: string[];
  architecturalFocus: string[];
  isOfficialPartnershipClaimed: false;
}

export interface IndustrySector {
  id: string;
  name: string;
  code: string;
  editorialStatement: string;
  tagline: string;
  overview: string;
  representativeRequirements: string;
  challenges: string[];
  icaCapabilities: string[];
  relatedServiceSlugs: string[];
}

export interface WhyIcaPillar {
  id: string;
  number: string;
  title: string;
  description: string;
  engineeringFocus: string;
}

export interface ClientEntity {
  id: string;
  name: string;
  industry: string;
  relationshipType: 'direct' | 'subcontracted' | 'pending_classification';
  status: PublicationStatus;
  authorizedForPublicDisplay: boolean;
  governanceNote?: string;
}

export interface CredentialEntity {
  id: string;
  category:
    | 'corporate_registration'
    | 'vendor_relationship'
    | 'certification'
    | 'technology_expertise';
  title: string;
  issuer: string;
  status: PublicationStatus;
  verifiedReference?: string;
  publicSummary: string;
  governanceBoundary: string;
}

export const SITE_SETTINGS = {
  brandName: 'ICA Corp',
  legalName: 'ICA Corp',
  domain: 'https://icacorp.com',
  heroHeadline: 'Technology that moves enterprises forward.',
  heroSubheadline:
    'ICA Corp helps organizations build, integrate, secure and modernize their digital ecosystems through enterprise engineering, intelligent automation and dependable technology solutions.',
  primaryCta: 'Discuss Your Project',
  secondaryCta: 'Explore Our Services',
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Technologies', href: '/technologies' },
    { label: 'Industries', href: '/industries' },
    { label: 'Contact', href: '/contact' },
  ],
  enquiryChannels: {
    formEnabled: true,
    corporateEmailStatus: 'pending_confirmation' as PublicationStatus,
    corporateEmailNote:
      'Direct business enquiries are routed securely through our enquiry desk while official domain mailbox designations undergo final confirmation.',
  },
} as const;

export const SERVICES: ServiceDomain[] = [
  {
    slug: 'middleware-modernization',
    index: '01',
    title: 'Middleware & Modernization',
    shortTitle: 'Middleware',
    editorialHeadline: 'Old systems.',
    editorialAccent: 'New possibilities.',
    annotationCode: 'ARCH // 01 — LEGACY TO MODULAR',
    ctaLabel: 'Explore modernization',
    tagline: 'Modernize legacy platforms without losing the systems your business depends on.',
    summary:
      'Connect, orchestrate, and modernize mission-critical enterprise application environments without disrupting operational continuity.',
    overview:
      'Enterprise landscapes rarely start from a blank slate. ICA Corp designs resilient middleware layers and phased modernization pathways that unlock legacy data, standardize service orchestration, and extend the lifecycle of core business systems.',
    challengesAddressed: [
      'Tightly coupled legacy applications that slow product and process delivery',
      'Fragmented point-to-point interfaces across core and departmental software',
      'High operational risk during monolithic platform transitions',
      'Inconsistent message routing and transactional reliability across systems',
    ],
    capabilities: [
      'Middleware architecture design and governance',
      'Incremental application modernization and refactoring',
      'Message-oriented middleware and asynchronous event brokering',
      'Enterprise service orchestration and workflow coordination',
      'Legacy system interoperability and adapter engineering',
      'Middleware deployment, tuning, and lifecycle management',
    ],
    useCases: [
      'Decoupling core operational databases from customer-facing web and mobile channels',
      'Modernizing legacy Java or Oracle-backed workflows into modular service tiers',
      'Establishing reliable message queuing between high-volume back-office platforms',
    ],
    relevantTechnologies: ['Java Spring Boot', 'MuleSoft', 'Oracle APEX', 'Google Cloud'],
    potentialBenefits: [
      'Reduced integration fragility and lower maintenance overhead',
      'Controlled, low-risk modernization aligned to business priorities',
      'Improved cross-system visibility and operational throughput',
    ],
    visualType: 'middleware',
  },
  {
    slug: 'enterprise-integration',
    index: '02',
    title: 'Enterprise Integration',
    shortTitle: 'Integration',
    editorialHeadline: 'Everything.',
    editorialAccent: 'Connected.',
    annotationCode: 'SYNC // 02 — API & EVENT FABRIC',
    ctaLabel: 'Explore integration',
    tagline: 'Bring applications, data, and workflows into one connected ecosystem.',
    summary:
      'Enable seamless connectivity between enterprise applications, cloud platforms, third-party services, and operational workflows.',
    overview:
      'Modern enterprises rely on specialized platforms across CRM, ERP, finance, and operations. ICA Corp builds API-led and event-driven integration fabrics that eliminate data silos and keep distributed systems synchronized reliably.',
    challengesAddressed: [
      'Disconnected SaaS, CRM, and on-premises systems causing manual reconciliation',
      'Inconsistent API contracts, versioning gaps, and brittle custom scripts',
      'Delayed data synchronization across operational and reporting environments',
      'Complex third-party partner and vendor onboarding cycles',
    ],
    capabilities: [
      'API-led connectivity, design, and lifecycle management',
      'Cross-application and hybrid cloud integration engineering',
      'Enterprise system connectivity across ERP, CRM, and core platforms',
      'Near-real-time data synchronization and transformation pipelines',
      'Third-party platform and partner ecosystem integration',
      'Automated integration testing, error handling, and observability',
    ],
    useCases: [
      'Connecting Salesforce CRM workflows with back-office billing and fulfillment systems',
      'Building governed API gateways for internal teams and external partners',
      'Consolidating multi-system customer and operational records across departments',
    ],
    relevantTechnologies: ['MuleSoft', 'Salesforce', 'Java Spring Boot', 'Oracle APEX'],
    potentialBenefits: [
      'Faster onboarding of new business applications and vendor platforms',
      'Consistent, trustworthy operational data across teams',
      'Reusable API assets that accelerate future engineering initiatives',
    ],
    visualType: 'integration',
  },
  {
    slug: 'cybersecurity',
    index: '03',
    title: 'Cybersecurity',
    shortTitle: 'Cybersecurity',
    editorialHeadline: 'Resilience',
    editorialAccent: 'by design.',
    annotationCode: 'SEC // 03 — BOUNDARY & HARDENING',
    ctaLabel: 'Explore security engineering',
    tagline: 'Embed security architecture into every layer from identity to runtime.',
    summary:
      'Support organizations in designing, hardening, and maintaining resilient, security-conscious technology environments.',
    overview:
      'Security is most effective when embedded into architecture and engineering practices from day one. ICA Corp applies defense-in-depth engineering, access governance, and secure coding standards across applications, APIs, and cloud infrastructure.',
    challengesAddressed: [
      'Expanding attack surfaces across hybrid cloud and API-connected platforms',
      'Inconsistent identity, role, and access controls across enterprise tools',
      'Security vulnerabilities introduced during rapid release cycles',
      'Unstandardized configuration baselines across servers and cloud workloads',
    ],
    capabilities: [
      'Application and infrastructure security engineering',
      'Technical security architecture reviews and posture assessments',
      'Identity and access management (IAM) integration and least-privilege design',
      'System configuration hardening and secrets management',
      'Secure software development lifecycle (SDLC) practices',
      'API authentication, authorization, and boundary protection',
    ],
    useCases: [
      'Hardening cloud workloads, API gateways, and enterprise web applications',
      'Centralizing authentication and role-based access across internal business apps',
      'Establishing repeatable security checks within automated CI/CD pipelines',
    ],
    relevantTechnologies: ['Google Cloud', 'Java Spring Boot', 'Cloud & DevOps Technologies'],
    potentialBenefits: [
      'Reduced exposure to common application and configuration risks',
      'Clearer access governance across user and service identities',
      'Stronger operational confidence across enterprise digital ecosystems',
    ],
    visualType: 'cybersecurity',
  },
  {
    slug: 'ai-automation',
    index: '04',
    title: 'Artificial Intelligence & Automation',
    shortTitle: 'AI & Automation',
    editorialHeadline: 'Less repetition.',
    editorialAccent: 'More intelligence.',
    annotationCode: 'INTEL // 04 — APPLIED WORKFLOWS',
    ctaLabel: 'Explore AI & automation',
    tagline: 'Make everyday operations smarter through intelligent automation and applied AI.',
    summary:
      'Incorporate responsible artificial intelligence and intelligent workflow automation into business operations and enterprise systems.',
    overview:
      'ICA Corp approaches AI with engineering discipline—focusing on measurable operational utility, clean data pipelines, human-in-the-loop controls, and seamless integration into existing enterprise software rather than isolated experiments.',
    challengesAddressed: [
      'Manual, repetitive document handling and multi-step operational bottlenecks',
      'Institutional knowledge scattered across repositories and unstructured files',
      'Disjointed AI pilots that fail to integrate with enterprise workflows',
      'Lack of governance, validation, and reliability in automated decision support',
    ],
    capabilities: [
      'Enterprise AI integration into existing business applications',
      'Intelligent workflow orchestration and process automation',
      'AI-enabled enterprise tools and decision-support interfaces',
      'Automated document classification, extraction, and information processing',
      'Structured enterprise knowledge management and retrieval architectures',
      'AI-assisted operational workflows with human review safeguards',
    ],
    useCases: [
      'Automating document intake, validation, and routing into core business systems',
      'Enabling rapid knowledge retrieval across technical and operational documentation',
      'Streamlining cross-departmental service requests through intelligent workflow triggers',
    ],
    relevantTechnologies: ['Google Cloud', 'Java Spring Boot', 'Salesforce', 'MuleSoft'],
    potentialBenefits: [
      'Reduced manual processing time across high-volume operational tasks',
      'Faster access to relevant organizational knowledge for teams',
      'Scalable automation integrated cleanly with existing systems of record',
    ],
    visualType: 'ai',
  },
  {
    slug: 'cloud-computing',
    index: '05',
    title: 'Cloud Computing',
    shortTitle: 'Cloud Computing',
    editorialHeadline: 'Built beyond',
    editorialAccent: 'boundaries.',
    annotationCode: 'CLOUD // 05 — ELASTIC FOUNDATIONS',
    ctaLabel: 'Explore cloud architecture',
    tagline: 'Build resilient, scalable infrastructure for evolving enterprise needs.',
    summary:
      'Architect, migrate, and optimize cloud-based technology environments built for reliability, performance, and adaptability.',
    overview:
      'Whether transitioning legacy workloads or building cloud-native applications from scratch, ICA Corp designs cloud foundations that balance performance, operational control, security posture, and long-term cost clarity.',
    challengesAddressed: [
      'On-premises infrastructure constraints limiting scalability and agility',
      'Complex workload migrations requiring minimal operational disruption',
      'Unpredictable cloud resource utilization and architectural sprawl',
      'Need for resilient multi-zone availability and structured recovery patterns',
    ],
    capabilities: [
      'Enterprise cloud architecture and landing zone design',
      'Phased cloud migration planning and workload execution',
      'Cloud-native application development and service decomposition',
      'Managed infrastructure deployment and environment standardization',
      'Cloud environment governance, monitoring, and ongoing management',
      'Workload scalability and resource efficiency optimization',
    ],
    useCases: [
      'Migrating core business applications to modern cloud-native infrastructure',
      'Designing scalable compute and data environments on Google Cloud',
      'Standardizing multi-environment topologies for development, staging, and production',
    ],
    relevantTechnologies: ['Google Cloud', 'Cloud & DevOps Technologies', 'Java Spring Boot'],
    potentialBenefits: [
      'Improved infrastructure elasticity to match changing business demand',
      'Higher reliability and cleaner environment governance',
      'Modern foundation ready for integration and AI initiatives',
    ],
    visualType: 'cloud',
  },
  {
    slug: 'devops-infrastructure',
    index: '06',
    title: 'DevOps & Infrastructure Engineering',
    shortTitle: 'DevOps',
    editorialHeadline: 'Ship with',
    editorialAccent: 'certainty.',
    annotationCode: 'OPS // 06 — CONTINUOUS DELIVERY',
    ctaLabel: 'Explore DevOps engineering',
    tagline: 'Turn complex deployments into repeatable, observable delivery pipelines.',
    summary:
      'Elevate software delivery velocity, infrastructure reliability, and operational visibility across engineering lifecycles.',
    overview:
      'Dependable enterprise software demands disciplined delivery engineering. ICA Corp establishes automated CI/CD workflows, containerized environments, infrastructure-as-code practices, and observability stacks that keep deployments repeatable and systems transparent.',
    challengesAddressed: [
      'Manual, error-prone release processes slowing engineering delivery',
      'Configuration drift between development, staging, and production environments',
      'Limited visibility into system health, latency, and failure root causes',
      'Bottlenecks in provisioning and scaling application infrastructure',
    ],
    capabilities: [
      'Continuous integration and continuous deployment (CI/CD) pipelines',
      'Infrastructure automation and repeatable environment provisioning',
      'Containerization and orchestration engineering',
      'Multi-stage environment management and release governance',
      'Full-stack monitoring, logging, and operational observability',
      'Deployment optimization and structured rollback engineering',
    ],
    useCases: [
      'Automating build, test, security scanning, and staged deployment pipelines',
      'Containerizing enterprise microservices for consistent cross-environment runs',
      'Establishing centralized telemetry and alerting for production services',
    ],
    relevantTechnologies: ['Cloud & DevOps Technologies', 'Google Cloud', 'Java Spring Boot'],
    potentialBenefits: [
      'Faster, lower-risk software releases with repeatable verification',
      'Consistent infrastructure behavior from local development to production',
      'Shorter incident diagnosis cycles through structured observability',
    ],
    visualType: 'devops',
  },
];

export const TECHNOLOGIES: TechnologyProfile[] = [
  {
    id: 'mulesoft',
    name: 'MuleSoft',
    domain: 'Enterprise Integration',
    editorialTag: 'Enterprise integration',
    annotationCode: 'TECH // 01',
    capabilityDescription:
      'API-led enterprise connectivity, system orchestration, and governed integration across hybrid application landscapes.',
    detailedSummary:
      'Using MuleSoft Anypoint patterns, ICA Corp structures reusable System, Process, and Experience APIs that decouple enterprise backends from rapidly evolving digital channels.',
    relatedServiceSlug: 'enterprise-integration',
    relatedServiceTitle: 'Enterprise Integration',
    businessApplications: [
      'Multi-system synchronization across ERP, CRM, and billing engines',
      'Governed enterprise API gateways and partner connectivity',
      'Legacy system wrapping via standardized REST and event interfaces',
    ],
    architecturalFocus: [
      'Three-tier API-led connectivity architecture',
      'Policy enforcement, throttling, and contract governance',
      'Resilient error handling and dead-letter recovery',
    ],
    isOfficialPartnershipClaimed: false,
  },
  {
    id: 'java-spring-boot',
    name: 'Java Spring Boot',
    domain: 'Application Engineering',
    editorialTag: 'Application engineering',
    annotationCode: 'TECH // 02',
    capabilityDescription:
      'High-reliability enterprise backend services, modular microservices, and transactional API engineering.',
    detailedSummary:
      'Java Spring Boot underpins mission-critical backend systems. ICA Corp engineers clean, testable, production-hardened microservices, domain APIs, and integration adapters built for long-term maintainability.',
    relatedServiceSlug: 'middleware-modernization',
    relatedServiceTitle: 'Middleware & Modernization',
    businessApplications: [
      'Core enterprise backend APIs and domain microservices',
      'High-throughput middleware services and message consumers',
      'Secure enterprise authentication and integration adapters',
    ],
    architecturalFocus: [
      'Modular domain-driven service boundaries',
      'Container-ready, cloud-native runtime configuration',
      'Automated unit, contract, and integration testing',
    ],
    isOfficialPartnershipClaimed: false,
  },
  {
    id: 'oracle-apex',
    name: 'Oracle APEX',
    domain: 'Enterprise Applications',
    editorialTag: 'Intelligent enterprise applications',
    annotationCode: 'TECH // 03',
    capabilityDescription:
      'Rapid, data-centric enterprise web applications and internal business systems built directly on Oracle database foundations.',
    detailedSummary:
      'ICA Corp leverages Oracle APEX to deliver responsive, database-driven enterprise portals, operational dashboards, and workflow applications with clean governance and rapid iteration cycles.',
    relatedServiceSlug: 'middleware-modernization',
    relatedServiceTitle: 'Middleware & Modernization',
    businessApplications: [
      'Enterprise operational portals and reporting suites',
      'Legacy Oracle Forms modernization into modern web interfaces',
      'Departmental workflow and approval management systems',
    ],
    architecturalFocus: [
      'Database-native security and role governance',
      'RESTful data service exposure for external integration',
      'High-efficiency low-code application delivery',
    ],
    isOfficialPartnershipClaimed: false,
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    domain: 'CRM & Business Platforms',
    editorialTag: 'Connected customer ecosystems',
    annotationCode: 'TECH // 04',
    capabilityDescription:
      'Enterprise customer relationship platforms, custom business workflows, and integrated commercial ecosystems.',
    detailedSummary:
      'ICA Corp supports organizations in tailoring, extending, and integrating Salesforce environments so customer, service, and operational data flow seamlessly across the broader enterprise stack.',
    relatedServiceSlug: 'enterprise-integration',
    relatedServiceTitle: 'Enterprise Integration',
    businessApplications: [
      'Unified customer lifecycle and service operations platforms',
      'Bidirectional CRM integration with ERP and financial systems',
      'Custom workflow automation and role-tailored enterprise workspaces',
    ],
    architecturalFocus: [
      'Clean data modeling and governed integration patterns',
      'Event-driven synchronization with external enterprise APIs',
      'Maintainable platform customization and release discipline',
    ],
    isOfficialPartnershipClaimed: false,
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    domain: 'Cloud Computing',
    editorialTag: 'Cloud infrastructure',
    annotationCode: 'TECH // 05',
    capabilityDescription:
      'Scalable cloud infrastructure, managed compute environments, data platforms, and cloud-native application hosting.',
    detailedSummary:
      'ICA Corp engineers cloud architectures, workload migrations, and modern containerized deployments on Google Cloud. Technical proficiency is presented distinctly from formal partnership designations pending stakeholder verification.',
    relatedServiceSlug: 'cloud-computing',
    relatedServiceTitle: 'Cloud Computing',
    businessApplications: [
      'Cloud-native enterprise workload hosting and scaling',
      'Structured environment separation across dev, staging, and production',
      'Modern data pipelines and AI-enabled cloud workflows',
    ],
    architecturalFocus: [
      'Network isolation, IAM least-privilege, and perimeter controls',
      'Managed container and serverless compute topologies',
      'Cost-aware, observable cloud infrastructure design',
    ],
    isOfficialPartnershipClaimed: false,
  },
  {
    id: 'cloud-devops',
    name: 'Cloud & DevOps Technologies',
    domain: 'Infrastructure Engineering',
    editorialTag: 'Delivery. Automation. Scale.',
    annotationCode: 'TECH // 06',
    capabilityDescription:
      'Automated CI/CD delivery pipelines, containerization, infrastructure automation, and operational observability.',
    detailedSummary:
      'Across cloud and hybrid infrastructures, ICA Corp implements automated release engineering, containerized runtime environments, and telemetry tooling to ensure dependable software delivery.',
    relatedServiceSlug: 'devops-infrastructure',
    relatedServiceTitle: 'DevOps & Infrastructure Engineering',
    businessApplications: [
      'Zero-downtime deployment pipelines and rollback workflows',
      'Containerized service packaging and environment parity',
      'Centralized operational monitoring and performance alerting',
    ],
    architecturalFocus: [
      'Repeatable infrastructure-as-code workflows',
      'Automated quality, build, and security verification gates',
      'Resilient observability and incident readiness',
    ],
    isOfficialPartnershipClaimed: false,
  },
];

export const INDUSTRIES: IndustrySector[] = [
  {
    id: 'banking-financial-services',
    name: 'Banking & Financial Services',
    code: 'SECTOR // 01',
    editorialStatement: 'High-trust cores, modernized without disruption.',
    tagline: 'Resilient integration and modernization for high-trust financial ecosystems.',
    overview:
      'Financial institutions balance strict operational reliability with rapid digital evolution. ICA Corp supports financial technology environments through secure system integration, core application modernization, and workflow automation.',
    representativeRequirements: 'Secure integration, application modernization and automation',
    challenges: [
      'Connecting legacy core banking systems with modern digital channels',
      'Maintaining transactional consistency across distributed financial services',
      'Replacing manual back-office reconciliation with auditable automation',
    ],
    icaCapabilities: [
      'API-led middleware connecting core systems and customer interfaces',
      'Security-conscious Java Spring Boot backend and identity architecture',
      'Automated workflow orchestration for operational efficiency',
    ],
    relatedServiceSlugs: [
      'middleware-modernization',
      'enterprise-integration',
      'cybersecurity',
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    code: 'SECTOR // 02',
    editorialStatement: 'Interoperable infrastructure built for continuity.',
    tagline: 'Interoperable platforms and dependable digital infrastructure.',
    overview:
      'Healthcare organizations require dependable communication between clinical, administrative, and operational platforms. ICA Corp builds interoperable integration architectures and resilient cloud foundations designed around security-conscious engineering.',
    representativeRequirements:
      'System interoperability, information security and digital infrastructure',
    challenges: [
      'Fragmented clinical, scheduling, and administrative software platforms',
      'Need for dependable data exchange across departmental systems',
      'Maintaining high availability and strict access control across environments',
    ],
    icaCapabilities: [
      'Enterprise integration fabrics unifying patient and operational workflows',
      'Security-conscious access controls and hardened infrastructure',
      'Cloud modernization and automated operational deployment pipelines',
    ],
    relatedServiceSlugs: [
      'enterprise-integration',
      'cybersecurity',
      'cloud-computing',
    ],
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    code: 'SECTOR // 03',
    editorialStatement: 'Multi-property systems, unified in real time.',
    tagline: 'Connected property, guest, and enterprise operations at scale.',
    overview:
      'Multi-property hospitality groups rely on coordinated reservation, CRM, finance, and property management ecosystems. ICA Corp delivers enterprise application engineering and cross-platform integration that streamline operational visibility.',
    representativeRequirements:
      'Platform integration, enterprise applications and operational efficiency',
    challenges: [
      'Synchronizing property-level operational tools with corporate systems',
      'Consolidating guest, booking, and commercial data across platforms',
      'Modernizing internal operational portals for multi-site teams',
    ],
    icaCapabilities: [
      'CRM and enterprise platform integration across Salesforce and back-office tools',
      'Custom Oracle APEX and web-based operational management portals',
      'Automated workflow pipelines reducing manual cross-property reporting',
    ],
    relatedServiceSlugs: [
      'enterprise-integration',
      'middleware-modernization',
      'ai-automation',
    ],
  },
  {
    id: 'retail-commerce',
    name: 'Retail & Commerce',
    code: 'SECTOR // 04',
    editorialStatement: 'Commerce, inventory, and fulfillment in sync.',
    tagline: 'Coordinated commerce ecosystems from storefront to fulfillment.',
    overview:
      'Modern retail operations depend on synchronized inventory, customer, order, and partner systems. ICA Corp integrates commercial platforms and scales cloud infrastructure to support responsive omnichannel operations.',
    representativeRequirements: 'Business system connectivity and digital operations',
    challenges: [
      'Lagging inventory and order synchronization across sales channels',
      'Scaling digital platforms reliably during peak commercial demand',
      'Integrating third-party logistics, CRM, and ERP ecosystems cleanly',
    ],
    icaCapabilities: [
      'Real-time API and event integration across commerce and ERP stacks',
      'Elastic cloud architecture and DevOps release automation',
      'AI-assisted catalog, document, and operational workflow automation',
    ],
    relatedServiceSlugs: [
      'enterprise-integration',
      'cloud-computing',
      'ai-automation',
    ],
  },
  {
    id: 'government-public-sector',
    name: 'Government & Public Sector',
    code: 'SECTOR // 05',
    editorialStatement: 'Public infrastructure engineered for stability.',
    tagline: 'Dependable digital transformation and hardened public infrastructure.',
    overview:
      'Public-sector digital initiatives demand clarity, stability, and disciplined engineering governance. ICA Corp supports public-sector technology modernization through structured architecture, system interoperability, and security-conscious delivery.',
    representativeRequirements: 'Secure infrastructure and enterprise digital transformation',
    challenges: [
      'Modernizing long-standing departmental systems without service interruption',
      'Enabling structured data exchange across interconnected public agencies',
      'Maintaining clear environment governance and security configuration baselines',
    ],
    icaCapabilities: [
      'Phased middleware modernization and legacy interoperability layers',
      'Hardened cloud and DevOps infrastructure engineering',
      'Enterprise data portals and structured workflow automation',
    ],
    relatedServiceSlugs: [
      'middleware-modernization',
      'cybersecurity',
      'cloud-computing',
    ],
  },
  {
    id: 'technology-infrastructure',
    name: 'Technology & Infrastructure',
    code: 'SECTOR // 06',
    editorialStatement: 'Foundations built for velocity and reliability.',
    tagline: 'High-velocity engineering, cloud foundations, and delivery automation.',
    overview:
      'Technology and infrastructure providers require clean architecture, reliable automation, and scalable engineering capacity. ICA Corp partners with engineering leaders to strengthen backend services, cloud platforms, and CI/CD pipelines.',
    representativeRequirements:
      'Application engineering, cloud infrastructure and automation',
    challenges: [
      'Scaling engineering delivery without sacrificing system reliability',
      'Eliminating environment drift and manual deployment bottlenecks',
      'Integrating AI-assisted workflows and observability across distributed services',
    ],
    icaCapabilities: [
      'Java Spring Boot microservices and scalable API architectures',
      'Containerized cloud infrastructure and CI/CD pipeline automation',
      'Intelligent operational automation and centralized observability',
    ],
    relatedServiceSlugs: [
      'devops-infrastructure',
      'cloud-computing',
      'ai-automation',
    ],
  },
];

export const WHY_ICA_PILLARS: WhyIcaPillar[] = [
  {
    id: 'enterprise-engineering',
    number: '01',
    title: 'Enterprise-oriented engineering',
    description:
      'Every architecture is designed for real-world organizational complexity—prioritizing maintainability, clean boundaries, and long-term operational dependability over short-lived shortcuts.',
    engineeringFocus: 'Resilient systems architecture',
  },
  {
    id: 'cross-platform',
    number: '02',
    title: 'Cross-platform technical capabilities',
    description:
      'From Oracle APEX and Java Spring Boot to Salesforce, MuleSoft, and Google Cloud, our engineering spans the diverse platforms modern enterprises actually operate.',
    engineeringFocus: 'Multi-stack fluency',
  },
  {
    id: 'integration-focused',
    number: '03',
    title: 'Integration-focused solution development',
    description:
      'Rather than creating isolated software silos, we design solutions that connect cleanly into your existing applications, data flows, and business processes.',
    engineeringFocus: 'API-led & event-driven fabrics',
  },
  {
    id: 'security-conscious',
    number: '04',
    title: 'Security-conscious implementation',
    description:
      'Responsible handling of enterprise systems, identity boundaries, and environment configurations is built directly into our engineering and delivery lifecycle.',
    engineeringFocus: 'Defense-in-depth practices',
  },
  {
    id: 'collaborative',
    number: '05',
    title: 'Collaborative engagement',
    description:
      'We work transparently alongside internal IT leaders, engineering teams, and business stakeholders—communicating clearly from architectural discovery through deployment.',
    engineeringFocus: 'Aligned stakeholder delivery',
  },
  {
    id: 'adaptable',
    number: '06',
    title: 'Adaptability to evolving business requirements',
    description:
      'Technology roadmaps shift as enterprises grow. Our modular designs and iterative delivery workflows ensure your ecosystem stays adaptable as priorities evolve.',
    engineeringFocus: 'Modular, scalable foundations',
  },
];

export const CLIENT_PORTFOLIO_REGISTRY: ClientEntity[] = [
  {
    id: 'frost-bank',
    name: 'Frost Bank',
    industry: 'Banking & Financial Services',
    relationshipType: 'pending_classification',
    status: 'pending_verification',
    authorizedForPublicDisplay: false,
  },
  {
    id: 'highgate-group',
    name: 'Highgate Group',
    industry: 'Hospitality & Investment',
    relationshipType: 'pending_classification',
    status: 'pending_verification',
    authorizedForPublicDisplay: false,
  },
  {
    id: 'marriott',
    name: 'Marriott',
    industry: 'Hospitality',
    relationshipType: 'pending_classification',
    status: 'pending_verification',
    authorizedForPublicDisplay: false,
  },
  {
    id: 'wachter-inc',
    name: 'Wachter Inc.',
    industry: 'Technology & Infrastructure',
    relationshipType: 'pending_classification',
    status: 'pending_verification',
    authorizedForPublicDisplay: false,
  },
  {
    id: 'apollo-hospitals',
    name: 'Apollo Hospitals',
    industry: 'Healthcare',
    relationshipType: 'pending_classification',
    status: 'pending_verification',
    authorizedForPublicDisplay: false,
  },
  {
    id: 'cvs-health',
    name: 'CVS Health',
    industry: 'Healthcare & Retail',
    relationshipType: 'pending_classification',
    status: 'pending_verification',
    authorizedForPublicDisplay: false,
  },
  {
    id: 'govt-saudi-arabia',
    name: 'Government of Saudi Arabia',
    industry: 'Government & Public Sector',
    relationshipType: 'pending_classification',
    status: 'pending_verification',
    authorizedForPublicDisplay: false,
    governanceNote:
      'Requires explicit verification before being presented separately from Ministry of Health engagements.',
  },
  {
    id: 'moh-saudi-arabia',
    name: 'Ministry of Health, Saudi Arabia',
    industry: 'Government & Healthcare',
    relationshipType: 'pending_classification',
    status: 'pending_verification',
    authorizedForPublicDisplay: false,
    governanceNote:
      'Must not be represented as an independent engagement from Government of Saudi Arabia unless verified.',
  },
];

export function getApprovedClients(): ClientEntity[] {
  return CLIENT_PORTFOLIO_REGISTRY.filter(
    (client) => client.status === 'verified' && client.authorizedForPublicDisplay
  );
}

export const CREDENTIALS_REGISTRY: CredentialEntity[] = [
  {
    id: 'duns-registration',
    category: 'corporate_registration',
    title: 'D-U-N-S Corporate Registration',
    issuer: 'Dun & Bradstreet',
    status: 'pending_verification',
    publicSummary:
      'Corporate business registration profile maintained for enterprise vendor onboarding and organizational verification. Official D-U-N-S registration details are published upon final stakeholder confirmation.',
    governanceBoundary:
      'Business registration identifier only; does not represent a security certification or quality accreditation.',
  },
  {
    id: 'google-cloud-relationship',
    category: 'vendor_relationship',
    title: 'Google & Google Cloud Ecosystem',
    issuer: 'Google Cloud',
    status: 'pending_verification',
    publicSummary:
      'Enterprise cloud engineering and architecture capability on Google Cloud technologies. Formal partnership designation and authorized partner credentials are displayed only upon official verification.',
    governanceBoundary:
      'Technical platform proficiency is strictly distinguished from formal vendor partnership status.',
  },
  {
    id: 'enterprise-governance-readiness',
    category: 'certification',
    title: 'Security & Compliance Attestations',
    issuer: 'Independent Audit Registry',
    status: 'pending_verification',
    publicSummary:
      'Dedicated governance structure ready to publish verified information security, quality management, or compliance attestations strictly as validated by official audit records.',
    governanceBoundary:
      'No ISO, SOC 2, or regulatory certifications are claimed unless independently attested and verified.',
  },
];

export const ABOUT_CONTENT = {
  headline: 'Complex technology. Clear outcomes.',
  overview:
    'ICA Corp is an enterprise technology solutions and services organization focused on helping businesses design, develop, integrate, modernize, secure, and manage their digital ecosystems. We partner with executive and engineering leaders to turn complex, fragmented landscapes into dependable operational foundations.',
  mission: {
    status: 'proposed_pending_approval' as const,
    statement:
      'To help organizations address complex business and technology challenges through dependable engineering, seamless integration and practical innovation.',
  },
  vision: {
    status: 'proposed_pending_approval' as const,
    statement:
      'To become a trusted technology organization recognized for engineering excellence, meaningful innovation and sustainable business impact.',
  },
  coreValues: [
    {
      title: 'Integrity and accountability',
      description:
        'Transparent communication, accurate representation of capabilities, and ownership of engineering outcomes.',
    },
    {
      title: 'Engineering excellence',
      description:
        'Disciplined architecture, clean implementation, and rigorous verification across every system layer.',
    },
    {
      title: 'Client-focused collaboration',
      description:
        'Working alongside enterprise teams as approachable, dependable long-term technology collaborators.',
    },
    {
      title: 'Continuous learning',
      description:
        'Staying current with modern cloud, integration, and AI engineering practices grounded in practical utility.',
    },
    {
      title: 'Responsible innovation',
      description:
        'Adopting automation and AI thoughtfully where they deliver measurable operational value without undue risk.',
    },
    {
      title: 'Security and reliability',
      description:
        'Treating system stability, data stewardship, and access governance as non-negotiable engineering defaults.',
    },
  ],
  engagementApproach: [
    {
      step: '01',
      title: 'Discovery & Architecture Alignment',
      detail:
        'Assess existing systems, integration boundaries, security posture, and business priorities before proposing technology choices.',
    },
    {
      step: '02',
      title: 'Modular Solution Engineering',
      detail:
        'Build API-led integrations, modernized middleware, and cloud-native services with clean separation and documented standards.',
    },
    {
      step: '03',
      title: 'Verification & Hardened Delivery',
      detail:
        'Validate functional, responsive, security, and performance behavior through automated pipelines and structured stakeholder review.',
    },
    {
      step: '04',
      title: 'Operational Continuity',
      detail:
        'Support observability, maintainability, and iterative evolution as organizational requirements expand.',
    },
  ],
};
