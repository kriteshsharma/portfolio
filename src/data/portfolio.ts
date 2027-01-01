export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  tag: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  status: 'ACTIVE' | 'COMPLETED' | 'FOUNDATION';
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ArchitectureNode {
  label: string;
  sublabel: string;
  tone: 'emerald' | 'cyan' | 'amber' | 'slate';
}

export interface SystemCaseStudy {
  id: string;
  code: string;
  title: string;
  context: string;
  category: 'Kubernetes & Infra' | 'Observability' | 'Cloud Migration' | 'Automation';
  summary: string;
  impact: string[];
  stack: string[];
  architecture: ArchitectureNode[];
}

export interface StackDomain {
  id: string;
  name: string;
  cliCommand: string;
  description: string;
  items: string[];
  yamlLines: string[];
}

export const PROFILE = {
  name: 'Kritesh Sharma',
  handle: 'kritesh.ops',
  title: 'Staff Engineer in Cloud Operations',
  subtitle: 'Site Reliability, DevOps & Multi-Cloud Infrastructure Engineer',
  location: 'Pune, Maharashtra, India',
  regionCode: 'ap-south-1',
  availability: 'Production Cloud Ops @ Druva',
  summary:
    'Site Reliability & Cloud Operations Engineer building resilient multi-cloud infrastructure, high-signal observability, and zero-toil operational automation across AWS, Azure, and Kubernetes. Focused on production stability, incident response & RCA, large-scale fleet migrations, and NIST-aligned security hardening.',
  linkedin: 'https://www.linkedin.com/in/kritesh-sharma-2787621b2/',
  github: 'https://github.com/kriteshsharma',
  resumeUrl:
    import.meta.env.VITE_RESUME_URL ||
    'https://drive.google.com/file/d/1bYkwcp-QmRYMPibGoYrVa0rbCkzeWl7v/view?usp=sharing',
  education: {
    institution: 'Chandigarh University',
    degree: 'B.E. in Computer Science (Specialization in AI & ML)',
    period: '2019 – 2023',
    cgpa: '7.88 / 10',
  },
  languages: ['English (Fluent)', 'Hindi (Fluent)'],
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'lambda',
    value: '723+',
    label: 'AWS Lambdas Modernized',
    detail: 'Upgraded serverless fleet to Python 3.11 runtime for lifecycle compliance & maintainability',
    tag: 'SERVERLESS',
  },
  {
    id: 'security',
    value: '+25%',
    label: 'AWS Security Hub Score',
    detail: 'Hardened cloud infrastructure & compliance controls aligned with NIST standards',
    tag: 'COMPLIANCE',
  },
  {
    id: 'migration',
    value: 'AL16 → 23',
    label: 'Production Linux Migration',
    detail: 'Migrated production server fleet from Amazon Linux 2016 to Amazon Linux 2023',
    tag: 'INFRASTRUCTURE',
  },
  {
    id: 'observability',
    value: '24/7',
    label: 'Multi-Cloud Observability',
    detail: 'Azure & AWS telemetry pipelines across Coralogix, Grafana, Datadog & PagerDuty',
    tag: 'RELIABILITY',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'druva',
    company: 'Druva',
    role: 'Staff Engineer — Cloud Operations',
    period: 'Nov 2025 – Present',
    location: 'Pune, India',
    status: 'ACTIVE',
    summary:
      'Leading production cloud operations, multi-cloud observability engineering, and high-reliability release execution across mission-critical services.',
    highlights: [
      'Implemented end-to-end Azure workload monitoring in Coralogix, engineering custom dashboards, telemetry metrics, and threshold-based alerts.',
      'Built unified Grafana and Coralogix dashboards to elevate real-time infrastructure visibility and operational health tracking.',
      'Automated monitoring and alerting workflows to eliminate manual operational toil and enforce alert consistency across environments.',
      'Engineered product-specific alert thresholds to improve signal-to-noise ratio and proactively detect service degradation before customer impact.',
      'Orchestrated production deployments, major application version upgrades, and database upgrades with strict stability guardrails.',
      'Led PagerDuty incident response, production troubleshooting, and deep Root Cause Analysis (RCA) across infrastructure and application layers.',
    ],
    stack: ['AWS', 'Azure', 'Coralogix', 'Grafana', 'PagerDuty', 'Kubernetes', 'Linux'],
  },
  {
    id: 'integrichain',
    company: 'IntegriChain',
    role: 'Site Reliability Engineer',
    period: 'Mar 2024 – Nov 2025',
    location: 'Pune, India',
    status: 'COMPLETED',
    summary:
      'Owned AWS production reliability, large-scale fleet modernization, NIST security hardening, and operational automation pipelines.',
    highlights: [
      'Migrated production Linux servers from Amazon Linux 2016 to Amazon Linux 2023, maintaining application compatibility and service uptime.',
      'Upgraded 723+ AWS Lambda functions to Python 3.11 runtime, improving runtime security, performance, and long-term maintainability.',
      'Improved AWS Security Hub posture score by 25% through systematic infrastructure hardening aligned with NIST compliance standards.',
      'Automated database backup and restoration workflows using Python and Rundeck, significantly reducing manual operational effort.',
      'Configured AWS CloudWatch and PagerDuty alerting pipelines for production AWS resources to accelerate MTTD and incident response.',
      'Implemented custom Datadog host metrics for CPU, memory, and Disk I/O, integrating automated escalations with PagerDuty.',
    ],
    stack: ['AWS', 'Amazon Linux 2023', 'Python', 'Rundeck', 'Datadog', 'CloudWatch', 'PagerDuty', 'Terraform'],
  },
  {
    id: 'nokia',
    company: 'Nokia',
    role: 'Engineering Intern',
    period: 'Internship',
    location: 'India',
    status: 'FOUNDATION',
    summary:
      'Built foundational experience in enterprise telecommunications software, Linux environments, and large-scale engineering workflows.',
    highlights: [
      'Worked within carrier-grade engineering environments, developing a strong discipline for system reliability, Linux administration, and structured troubleshooting.',
      'Collaborated across distributed engineering teams using Git, CI/CD tooling, and operational documentation standards.',
    ],
    stack: ['Linux', 'Networking', 'Git', 'Shell Scripting', 'Automation'],
  },
];

export const SYSTEM_CASE_STUDIES: SystemCaseStudy[] = [
  {
    id: 'finwise',
    code: 'SYS-01',
    title: 'FinWise — Self-Hosted Personal Finance Platform',
    context: 'Personal Engineering · Local Kubernetes (Floci)',
    category: 'Kubernetes & Infra',
    summary:
      'Containerized personal finance dashboard (FinWise) running on a local Kubernetes (Floci) cluster, featuring Nginx reverse proxy routing, TLS termination, and Gmail OAuth integration for automated financial transaction ingestion.',
    impact: [
      'Declarative Kubernetes deployment on local Floci cluster with isolated namespaces and ingress routing',
      'Nginx reverse proxy configured for clean service routing and secure HTTPS boundary',
      'Gmail OAuth 2.0 workflow for automated parsing and categorization of financial alerts',
    ],
    stack: ['Kubernetes', 'Floci', 'Docker', 'Nginx', 'Gmail OAuth', 'Helm', 'Linux'],
    architecture: [
      { label: 'Gmail OAuth', sublabel: 'Transaction Feed', tone: 'amber' },
      { label: 'Nginx Ingress', sublabel: 'TLS & Routing', tone: 'cyan' },
      { label: 'Floci K8s', sublabel: 'App & Worker Pods', tone: 'emerald' },
      { label: 'Dashboard UI', sublabel: 'Live Analytics', tone: 'slate' },
    ],
  },
  {
    id: 'observability-engine',
    code: 'SYS-02',
    title: 'Multi-Cloud Observability & Low-Noise Alerting',
    context: 'Druva · Production Cloud Operations',
    category: 'Observability',
    summary:
      'Architected Azure and AWS telemetry pipelines into Coralogix and Grafana with product-specific threshold policies, reducing alert fatigue and accelerating PagerDuty incident triage.',
    impact: [
      'Unified Coralogix and Grafana dashboards for real-time cross-cloud service visibility',
      'Automated monitoring & alerting provisioning for consistent SLO enforcement',
      'Proactive degradation detection via tuned product-specific alert thresholds',
    ],
    stack: ['Coralogix', 'Grafana', 'Azure', 'AWS', 'PagerDuty', 'Automation'],
    architecture: [
      { label: 'Azure / AWS', sublabel: 'Prod Workloads', tone: 'cyan' },
      { label: 'Coralogix', sublabel: 'Logs & Metrics', tone: 'emerald' },
      { label: 'Grafana', sublabel: 'SLO Dashboards', tone: 'slate' },
      { label: 'PagerDuty', sublabel: 'Incident & RCA', tone: 'amber' },
    ],
  },
  {
    id: 'fleet-modernization',
    code: 'SYS-03',
    title: '723+ Serverless Upgrade & NIST Hardening',
    context: 'IntegriChain · AWS Production Infrastructure',
    category: 'Cloud Migration',
    summary:
      'Executed large-scale runtime modernization across 723+ AWS Lambda functions (Python 3.11), migrated legacy Amazon Linux 2016 hosts to Amazon Linux 2023, and lifted AWS Security Hub compliance by 25%.',
    impact: [
      '723+ AWS Lambda functions upgraded cleanly to Python 3.11 with zero service regressions',
      '25% lift in AWS Security Hub compliance aligned with NIST security controls',
      'Full OS transition from Amazon Linux 2016 to Amazon Linux 2023 across production servers',
    ],
    stack: ['AWS Lambda', 'Amazon Linux 2023', 'Security Hub', 'NIST', 'Datadog', 'CloudWatch'],
    architecture: [
      { label: '723+ Lambdas', sublabel: 'Python 3.11', tone: 'emerald' },
      { label: 'AL2023 Fleet', sublabel: 'OS Hardening', tone: 'cyan' },
      { label: 'Security Hub', sublabel: '+25% NIST Score', tone: 'amber' },
      { label: 'Datadog / CW', sublabel: 'Host Telemetry', tone: 'slate' },
    ],
  },
  {
    id: 'db-dr-orchestrator',
    code: 'SYS-04',
    title: 'Automated Database Backup & Restore Pipeline',
    context: 'IntegriChain · Operational Automation',
    category: 'Automation',
    summary:
      'Replaced error-prone manual database backup and recovery procedures with deterministic Python and Rundeck runbooks, providing auditable, repeatable disaster recovery workflows.',
    impact: [
      'Self-service Rundeck jobs backed by idempotent Python automation scripts',
      'Eliminated repetitive manual DBA operational toil across environments',
      'Standardized backup verification and point-in-time restoration drills',
    ],
    stack: ['Python', 'Rundeck', 'Shell Script', 'AWS', 'Linux', 'Jenkins'],
    architecture: [
      { label: 'Rundeck', sublabel: 'Job Orchestrator', tone: 'cyan' },
      { label: 'Python Engine', sublabel: 'Backup Runbooks', tone: 'emerald' },
      { label: 'Prod DBs', sublabel: 'Encrypted Snapshots', tone: 'slate' },
      { label: 'DR Verify', sublabel: 'Audit & Alerts', tone: 'amber' },
    ],
  },
];

export const STACK_DOMAINS: StackDomain[] = [
  {
    id: 'cloud',
    name: 'Cloud & Infrastructure',
    cliCommand: 'kubectl get stack cloud --output=yaml',
    description: 'Multi-cloud architecture, IaC provisioning, Linux fleet hardening, and edge reverse proxies.',
    items: ['AWS', 'Microsoft Azure', 'Terraform', 'Amazon Linux 2023', 'Ubuntu / Linux', 'Windows Server', 'Nginx', "Let's Encrypt"],
    yamlLines: [
      'apiVersion: infra.kritesh.ops/v1',
      'kind: CloudPlatform',
      'spec:',
      '  providers: [aws, azure]',
      '  iac: terraform',
      '  os_fleet: [amazon-linux-2023, ubuntu-24.04, windows]',
      '  edge: [nginx, lets-encrypt-tls]',
      '  compliance: nist-security-hub',
    ],
  },
  {
    id: 'k8s',
    name: 'Containers & Orchestration',
    cliCommand: 'kubectl get stack containers --output=yaml',
    description: 'Containerized workloads, declarative Kubernetes manifests, Helm packaging, and local cluster ops.',
    items: ['Kubernetes', 'Docker', 'Helm', 'Floci (Local K8s)', 'Nginx Ingress', 'Container Hardening'],
    yamlLines: [
      'apiVersion: infra.kritesh.ops/v1',
      'kind: ContainerRuntime',
      'spec:',
      '  orchestrator: kubernetes',
      '  packaging: helm',
      '  runtime: docker',
      '  local_cluster: floci',
      '  ingress: nginx-controller',
    ],
  },
  {
    id: 'observability',
    name: 'Observability & SRE',
    cliCommand: 'kubectl get stack observability --output=yaml',
    description: 'High-signal dashboards, custom host & workload metrics, alert tuning, and PagerDuty RCA.',
    items: ['Coralogix', 'Grafana', 'AWS CloudWatch', 'Datadog', 'PagerDuty', 'Incident Response & RCA'],
    yamlLines: [
      'apiVersion: infra.kritesh.ops/v1',
      'kind: ObservabilityPipeline',
      'spec:',
      '  logs_metrics: [coralogix, grafana, datadog, cloudwatch]',
      '  incident_routing: pagerduty',
      '  alerting_strategy: product-specific-thresholds',
      '  reliability: rca-and-proactive-slo-monitoring',
    ],
  },
  {
    id: 'automation',
    name: 'Automation & Delivery',
    cliCommand: 'kubectl get stack automation --output=yaml',
    description: 'Toil reduction through Python tooling, Bash scripting, Rundeck runbooks, and CI/CD pipelines.',
    items: ['Python', 'Shell Scripting (Bash)', 'Jenkins', 'Rundeck', 'Git', 'Jira', 'Confluence'],
    yamlLines: [
      'apiVersion: infra.kritesh.ops/v1',
      'kind: OperationalAutomation',
      'spec:',
      '  languages: [python-3.11, bash]',
      '  runbooks: rundeck',
      '  ci_cd: [jenkins, git]',
      '  collaboration: [jira, confluence]',
    ],
  },
];
