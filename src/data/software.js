export const software = [
  {
    id: 'audit-standards-slm',
    name: 'Audit Standards SLM (Local LoRA + BM25 RAG)',
    tagline: 'Offline 531 MB Qwen2.5-0.5B small language model grounded in the 2024 Global Internal Audit Standards.',
    description: 'An end-to-end local AI pipeline fine-tuned with LoRA on 4 GB VRAM, quantized to Q8_0 GGUF for Ollama, and paired with a zero-dependency Python stdlib BM25 retriever (CLI and Web UI). Keeps confidential audit queries completely offline while grounding citations in extracted Requirements and Essential Conditions. Independent engineering project, not affiliated with or endorsed by The IIA.',
    category: 'Audit Intelligence',
    techStack: ['Qwen2.5-0.5B LoRA', 'Q8_0 GGUF (531 MB)', 'Ollama', 'Zero-Dep BM25 RAG', 'Python 3.10+ Stdlib'],
    githubUrl: 'https://github.com/majidrajpar/audit-standards-slm',
    downloadUrl: 'https://ollama.com/majid1234/audit-standards-slm',
    downloadLabel: 'Pull on Ollama (531 MB)',
    isPublic: true,
    status: 'Open Source',
    keyFeatures: [
      'Local LoRA fine-tuning pipeline (PEFT + CUDA PyTorch) tailored for 4 GB consumer GPUs',
      'Quantized 531 MB Q8_0 GGUF published to Ollama (ollama pull majid1234/audit-standards-slm)',
      'Zero-dependency audit_rag_app.py (CLI + local Web UI) using pure-Python BM25 over Standards KB',
      'Strict local execution with zero cloud API calls or external telemetry'
    ]
  },
  {
    id: 'packaging-plant-audit-model',
    name: 'Industrial Packaging Plant Audit Master Model',
    tagline: '100% continuous controls monitoring & yield analytics model for corrugated manufacturing.',
    description: 'A production-grade, macro-free 10-tab institutional Excel model covering 35 granular audit procedures across 7 operational domains (Raw Paper Logistics, Corrugator Wet/Dry End, Converting & Printing, Scrap Baling & Mass Balance, Tooling & Asset Longevity, Warehouse & Dispatch, Boiler House & EHS Continuity). Connects trench-level sensor and PLC feeds directly to 5 Fiduciary Assurance Pillars with an automated Critical Override Governance Protocol.',
    category: 'Fieldwork Workbench',
    techStack: ['10 Excel (.xlsx) Tabs', '442 Active Formulas', 'Deterministic Telemetry', 'Mass Balance Auditing', 'Critical Override Protocol'],
    downloadUrl: '/downloads/Packaging_Plant_Audit_Master_Model_Overview.md',
    downloadLabel: 'Download Overview (.md)',
    isPublic: true,
    status: 'Institutional Model',
    keyFeatures: [
      'Self-contained 10-tab workbook with 442 formula cells, dynamic cross-sheet aggregation, and zero macro dependencies',
      '35 granular audit test procedures across 7 operational domains from inbound weighbridge RS-232 feeds to high-pressure steam boilers',
      'Five Fiduciary Assurance Pillars: Margin Truthfulness, Asset Longevity, Mass Balance & Anti-Theft, Catastrophic Continuity, Customer Spec Integrity',
      'Automated Critical Override Governance Protocol: mathematically collapses Overall Opinion upon any Ineffective Critical control failure'
    ]
  },
  {
    id: 'pos-cashier-till-fraud-detector',
    name: 'POS Cashier & Till Fraud Detection Model',
    tagline: 'Automated forensic analytics testing electronic journal logs across 4 fraud engines.',
    description: 'A production-grade, macro-free 8-sheet Excel model analyzing raw POS electronic journal exports. Detects post-settlement voids, pre-tender item cancellations, off-hours no-sale drawer kicks, and supervisor PIN concurrency anomalies. Features a ranked cashier risk scorecard and prioritized CCTV investigation queue.',
    category: 'Fieldwork Workbench',
    techStack: ['8 Excel (.xlsx) Sheets', '2,009 Active Formulas', 'Deterministic Forensic Engines', 'Z-Score Anomaly Benchmarking', 'CCTV Video Queue'],
    downloadUrl: '/downloads/POS_Cashier_Till_Fraud_Detector_Overview.md',
    downloadLabel: 'Download Overview (.md)',
    isPublic: true,
    status: 'Institutional Model',
    keyFeatures: [
      '4 automated forensic engines: Post-settlement void latency, pre-tender item cancellations, no-sale kicks, supervisor PIN concurrency',
      '2,009 active formula cells running strictly on native Excel formulas with zero macro security dependencies',
      'Automatic Z-Score outlier detection isolating cashiers exceeding +2.5 standard deviations above branch mean',
      'Prioritized CCTV Review Queue with exact transaction IDs and surveillance camera timestamps',
      'Ready-to-use schemas for Oracle Micros Simphony, NCR Aloha, Toast, Revel, and Square POS exports'
    ]
  },
  {
    id: 'ccm-anomaly-field-toolkit',
    name: 'Continuous Controls Monitoring (CCM) Field Audit Toolkit',
    tagline: 'Enterprise-grade continuous audit testing model across 5 ERP exception engines.',
    description: 'Replaces retrospective 20-invoice samples with 100% population testing across Split POs, Dormant Vendor resuscitation, 7-layer duplicate invoice string normalization, Off-hours journal entries, and Round-sum advisory fees. Paired with a 715-row synthetic corporate stress pack and ERP data request specifications.',
    category: 'Fieldwork Workbench',
    techStack: ['9 Excel (.xlsx) Tabs', '715-Row Stress Pack', '5 ERP Exception Engines', 'Automated EBITDA Quantification', 'IT Data Request Spec'],
    downloadUrl: '/downloads/Auditor_Anomaly_Testing_Template_Overview.md',
    downloadLabel: 'Download Overview (.md)',
    isPublic: true,
    status: 'Field Toolkit',
    keyFeatures: [
      '5 deterministic exception engines testing 100% of subledger records with automated EBITDA exposure quantification',
      'Audit Stress Test Data Pack with 715 synthetic corporate transactions and 205 benchmarked exception ground truths',
      '7-layer invoice normalization stripping punctuation, hyphens, and whitespace to catch split billing fraud',
      'Ready-to-issue IT Data Request Specification for SAP ECC/S4HANA, Oracle Cloud ERP, and NetSuite',
      'Fieldwork Cheat Sheet and Anomaly Triage Rubric defining immediate audit escalation protocols'
    ]
  },
  {
    id: 'cloud-kitchen-erm-ccm-suite',
    name: 'Cloud Kitchen & F&B ERM + CCM Suite',
    tagline: '18-file white-label governance, KRI tracking & order-to-cash assurance architecture.',
    description: 'A complete white-label Enterprise Risk Management (ERM) and Continuous Controls Monitoring (CCM) toolkit for multi-brand cloud kitchens, QSR networks, and food-tech operators. Replaces sample-based compliance checks with 100% population 3-way delivery aggregator remittance matching (FI-002), theoretical-vs-actual BOM recipe yield telemetry (OP-003), and unannounced physical line-walk verification.',
    category: 'Fieldwork Workbench',
    techStack: ['7 Excel (.xlsx) Engines', '7 Word (.docx) Packs', 'COSO ERM / ISO 31000', '3-Way O2C CCM', 'BOM Yield Telemetry'],
    internalUrl: '/contact/',
    internalLabel: 'Suite Inventory & Tiers',
    isPublic: true,
    status: 'Governance Architecture',
    keyFeatures: [
      '18 unlocked working files: Board ERM Policy, 12-Month Implementation Manual, 7 Excel registries, and 5 executive reporting packs',
      'Automated 3-way Order-to-Cash delivery aggregator remittance & refund deduction reconciliation schema (FI-002 / FI-KRI-06)',
      'Theoretical-vs-actual recipe BOM inventory yield tracking and rebalanced kitchen KPI scorecards (OP-003 / OPS-KRI-06)'
    ]
  },
  {
    id: 'gl-outlier-engine',
    name: 'GL Outlier Engine',
    tagline: 'Zero-dependency, local-first Continuous Controls Monitoring (CCM) and forensic ledger audit engine in Rust.',
    description: 'Compiled native Rust binary that scans 100% of journal entries, vendor disbursements, and purchase orders in milliseconds with zero cloud egress. Combines a low-memory streaming parser, automatic schema mapping, and operational noise dampening to isolate structuring, SoD breaches, and fuzzy duplicates.',
    category: 'Forensic Analytics',
    techStack: ['Rust', 'Streaming CSV Parser', 'Benford Law', 'CLI / JSON', 'Zero Cloud Egress'],
    githubUrl: 'https://github.com/majidrajpar/gl-outlier-engine',
    downloadUrl: 'https://github.com/majidrajpar/gl-outlier-engine/releases',
    downloadLabel: 'Download Binary',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      'Low-memory streaming parser evaluating multi-million row ERP and GL extracts locally with zero cloud egress',
      'Deterministic rule engines for Nigrini-grade Benford testing, split PO structuring, SoD breaches, and fuzzy duplicate payments',
      'Operational noise dampening and eligibility gates to prevent alert fatigue from routine business transactions',
      'CLI executive risk summary, structured JSON output, and CI/CD exit codes for automated pipeline gating'
    ]
  },
  {
    id: 'sap-payment-watch',
    name: 'SAP Payment Watch',
    tagline: 'Zero-dependency Python rules engine screening contractor payment lines for suspicious patterns.',
    description: 'Reads paid vendor lines from SAP CSV extracts (SQVI, CDS view, RFC_READ_TABLE) or OData entities using only the Python standard library. Evaluates 27 deterministic procurement and payment rules, writes an exception register and scored case queue, and flags stacked high-risk indicators.',
    category: 'Forensic Analytics',
    techStack: ['Python Stdlib', 'SAP ECC / S4HANA', 'OData / CSV', '27 Forensic Rules', 'MIT License'],
    githubUrl: 'https://github.com/majidrajpar/sap-payment-watch',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      'Zero external dependencies: runs on the Python standard library against flat CSV extracts or live SAP OData entities',
      '27 deterministic rules covering split approvals, over-PO/over-certificate billing, early retention release, shared bank/tax IDs, and same-user entry/release',
      'Outputs both a line-level exception register (exceptions.csv) and a weighted, prioritized case queue (cases.csv)',
      'Includes a seeded synthetic stress-test generator (make_dirty_payments.py) scaling to 500,000+ rows with planted ground-truth cases'
    ]
  },
  {
    id: 'inventory-audit',
    name: 'Inventory Audit',
    tagline: 'Local inventory audit of Excel stock and movement sheets with column mapping and fileable workpapers.',
    description: 'Local CLI and localhost web workbench for reviewing Excel stock-on-hand and inventory-movement workbooks. Runs 12 deterministic inventory tests, builds an item-location movement bridge, and writes a structured multi-sheet Excel workpaper with explicit scope and disposition tracking.',
    category: 'Fieldwork Workbench',
    techStack: ['Python', 'Excel (.xlsx/.xlsm)', 'Localhost UI', '12 Inventory Tests', 'MIT License'],
    githubUrl: 'https://github.com/majidrajpar/inventory-audit',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      '12 deterministic tests covering negative QOH, extended-value arithmetic, orphan stock/movements, multi-cost items, wash movements, and month-end spikes',
      'Separates lines received, lines not run (missing required fields), lines tested, and flags without treating unrun rows as clean',
      'Localhost column-mapping web UI and folder-mode CLI producing Cover, Populations, Flags, Bridge, Month-end, and Not run tabs',
      'Explicitly documents out-of-scope procedures (physical count attendance, ledger tie-out, NRV, cutoff) in the workpaper'
    ]
  },
  {
    id: 'caats',
    name: 'CAAT Payment Tests',
    tagline: 'Reusable Python Computer-Assisted Audit Techniques (CAATs) library with sector rule packs.',
    description: 'Local Streamlit workbench and CLI running reusable payment audit rules across CSV and Excel extracts. Ships with General, Restaurant, and Construction rule packs and exports a 6-sheet review workbook with coverage tracking and a clean-sample control check.',
    category: 'Fieldwork Workbench',
    techStack: ['Python', 'Streamlit', 'CLI', 'Excel Workpapers', 'MIT License'],
    githubUrl: 'https://github.com/majidrajpar/caats',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      'Sector-specific rule packs: General (duplicates, splits, weekend/round-sum, shared bank), Restaurant (multi-outlet suppliers, petty-limit repeats), and Construction (over-certificate, retention diversion)',
      'Coverage sheet records exactly which rules ran based on mapped columns so unmapped fields never generate false blanks',
      'Exports a 6-sheet Excel workbook (Run, Summary, Coverage, Exceptions, Clean sample, Source) with blank reviewer dispositions',
      'Includes a fixed clean-sample pull (default 25 lines) to check what deterministic rules miss'
    ]
  },
  {
    id: 'itgc-audit-engine',
    name: 'ITGC Audit Engine',
    tagline: 'Local-first IT General Controls (ITGC) automated testing engine and board-ready Excel workpaper generator.',
    description: 'Runs 100% population testing across 9 core SOX/PCAOB ITGC controls covering Access to Programs & Data, Change Management, and Computer Operations. Features a sectioned web workbench with per-dataset upload tabs, pre-flight IPE validation with SHA-256 hashing and schema-drift self-healing, and outputs a multi-tab Excel workpaper with 4 native board-pack charts. Unuploaded datasets are cleanly excluded and documented as Data was not provided.',
    category: 'Forensic Analytics',
    techStack: ['Python', 'FastAPI', 'Pandas', 'OpenPyXL', 'Docker', 'MIT License'],
    githubUrl: 'https://github.com/majidrajpar/itgc-audit-engine',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      '9 deterministic ITGC controls (APD-01 to CO-01) with operational-reality guards for rehires, garden leave, break-glass accounts, standard changes, CI/CD service principals, and monitoring bots',
      'Pre-flight IPE gate computing SHA-256 file hashes, auto-healing common enterprise column aliases, quarantining malformed keys, and defending against Excel formula injection',
      'Generates a board-ready Excel workpaper with Executive_Summary, 4 native charts, Control_Matrix hyperlinks, IPE_Check, and per-control exception tabs with management remediation columns',
      'Dockerized one-command local launch (start.ps1 / start.sh) with immediate cleanup of uploaded CSVs and a 50-hypothesis dirty-data verification suite'
    ]
  },
  {
    id: 'vendor-screener',
    name: 'Vendor Master & Related-Party Screener',
    tagline: 'Air-gapped vendor master hygiene, employee-vendor collusion, and local sanctions screening engine.',
    description: 'Screens 100% of ERP vendor master records locally with zero cloud egress across 4 core controls: Employee-Vendor Collusion (VM-01), Shell & Split-Vendor Clustering with 15-digit UAE TRN validation (VM-02), Local Sanctions & Watchlist Screening (VM-03), and Vendor Master Governance (VM-04). Includes a dark-rail tabbed web workbench, schema-drift self-healing, and outputs a board-ready Excel workpaper with 4 native charts.',
    category: 'Forensic Analytics',
    techStack: ['Python', 'FastAPI', 'Pandas', 'OpenPyXL', 'Docker', 'MIT License'],
    githubUrl: 'https://github.com/majidrajpar/vendor-screener',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      'Cross-joins ERP vendor master against HR employee master to flag exact IBAN/phone/national ID collusion and fuzzy name/address matches',
      'Detects shell and split-vendor clusters sharing IBANs, TRNs, phones, or addresses, personal free-mail B2B domains, invalid 15-digit UAE TRNs, and expired trade licenses',
      'Air-gapped exact and fuzzy screening against locally supplied OFAC, UN, or UAE EOCN watchlists, plus dormant-vendor bank-change governance',
      'Dockerized local workbench with pre-flight SHA-256 IPE checks, formula-injection defense, 40-hypothesis verification suite, and 4 native Excel board-pack charts'
    ]
  },
  {
    id: 'clothing-pos-returns',
    name: 'Retail POS Returns Risk Engine',
    tagline: 'Machine-learning and rules-based POS return and refund risk scoring pipeline with board-ready Excel audit workpapers.',
    description: 'Scores 100% of retail POS return lines using prior SKU-size return history, customer return behavior, and tender patterns with a strict 14-day temporal embargo to prevent data leakage. Reconciles dirty, unlabelled till extracts (separating scored lines from quarantined rejects) and generates an executive Excel audit workpaper with store-level charts and remediation columns.',
    category: 'Forensic Analytics',
    techStack: ['Python', 'Scikit-Learn', 'Pandas', 'OpenPyXL', 'MIT License'],
    githubUrl: 'https://github.com/majidrajpar/clothing-pos-returns',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      'Trains and evaluates return-risk scoring on 57,000+ transaction lines with 14-day temporal embargo and guest-history isolation (top-decile return rate 42.0% vs 16.2% baseline)',
      'Reconciles dirty unlabelled till extracts cleanly into scored risk queues and quarantined reject registers with AED exposure quantification',
      'Generates a board-ready Excel workpaper (Executive_Summary with 2 native charts + Risk_Queue with formula-injection defense and remediation columns)',
      'Verified by an 18-hypothesis falsifiable test suite covering temporal leakage, reconciliation, charts, and adversarial payloads'
    ]
  },
  {
    id: 'model-risk-management',
    name: 'Model Risk Management (MRM) Starter Kit',
    tagline: 'SR 11-7 and Board-aligned 17-sheet Model Risk Management Excel governance workbook and automated builder.',
    description: 'A structured, macro-free Model Risk Management governance framework built for Audit Committees, CROs, and Heads of AI/Data Governance. Automates generation of a 17-sheet workbook containing 1,526 live formulas across model inventory, materiality and complexity risk tiering, independent validation tracking, findings remediation, change logs, and an executive dashboard.',
    category: 'Governance & Risk',
    techStack: ['Python', 'OpenPyXL', 'SR 11-7', 'Board Governance', '1,526 Live Formulas'],
    isPublic: false,
    status: 'Private / Advisory Access',
    keyFeatures: [
      '17 interconnected sheets covering Mandate, Model Inventory, Risk Tiering, Validations, Findings, Changes, Limitations, Monitoring, RACI, Policy, and Annual Plan',
      '1,526 auditable Excel formulas with 10 named parameters (materiality/complexity weights, tier cutoffs, residual risk matrix) and 3 executive dashboard charts',
      'Zero external dependencies or macros: cleanly auditable and ready for Audit Committee presentation or regulatory inspection',
      'Reproducible Python builder (build_mrm.py) driven by structured JSON governance definitions'
    ]
  },
  {
    id: 'invoice-audit-engine',
    name: 'Invoice Audit Engine',
    tagline: 'Air-gapped 100% continuous controls monitoring & invoice document audit analytics.',
    description: 'An on-premise document audit engine for accounts payable and procurement teams. Runs 100% locally with zero cloud API dependencies to protect confidential vendor pricing. Extracts printed invoices and thermal till receipts via local OCR, reconciles 3-way line item arithmetic, flags VAT billed without a valid Tax Registration Number (TRN), and generates an executive 5-tab Excel audit register.',
    category: 'Forensic Analytics',
    techStack: ['Python', 'RapidOCR', 'OpenCV', 'ONNX Runtime', 'OpenPyXL', 'Standalone EXE'],
    isPublic: false,
    status: 'Private / Advisory Access',
    keyFeatures: [
      '100% air-gapped on-premise execution with zero cloud telemetry or vendor pricing data leakage',
      'Three-way mathematical verification: Qty × Rate == Line Total, Sum(Lines) == Subtotal, Subtotal - Discount + Tax == Total',
      'Statutory tax compliance gate detecting VAT charged without valid TRN / VAT identification',
      'Zero-install Windows x64 standalone executable with automated multi-tab Excel register generation'
    ]
  },
  {
    id: 'payroll-forensic-variance-engine',
    name: 'Payroll Forensic Variance & Integrity Engine',
    tagline: '100% continuous controls monitoring & collusion detection across comparative payroll registers.',
    description: 'Replaces retrospective sample-based payroll audits with 100% comparative population reconciliation across consecutive periods. Resolves heterogeneous, uncleaned payroll registers from SAP, Oracle HCM, Workday, and legacy ERPs using deterministic fuzzy schema mapping. Deterministically flags ghost employees, post-termination salary leakage, duplicate IBAN clustering indicative of payroll clerk collusion, unapproved off-cycle salary spikes, and statutory tax discrepancies. Outputs execution telemetry alongside an automated, macro-free multi-tab Excel audit workpaper ready for Audit Committee presentation.',
    category: 'Forensic Analytics',
    techStack: ['Python', 'Pandas', 'OpenPyXL', 'Rich', 'Fuzzy Normalization', 'Deterministic Heuristics'],
    isPublic: false,
    status: 'Private / Advisory Access',
    keyFeatures: [
      'Performs 100% comparative population reconciliation between consecutive payroll months to isolate ghost employees, unrecorded terminations, and unapproved joiners.',
      'Resolves dirty, non-standard column headers across SAP, Oracle HCM, Workday, and legacy exports using deterministic fuzzy schema normalization.',
      'Uncovers payroll clerk and supervisor collusion networks by clustering duplicate bank IBANs, national identification numbers, and shared payout accounts.',
      'Isolates post-termination cash leakage by cross-referencing separation effective dates against subsequent active disbursement registers.',
      'Generates an institutional-grade, macro-free Excel audit workpaper with frozen panes, color-coded risk tiers, and structured variance schedules.'
    ]
  },
  {
    id: 'auditdesk',
    name: 'AuditDesk',
    tagline: 'Privacy-first, zero-dependency fieldwork & forensic workbench for internal auditors.',
    description: 'A modular, high-performance command-line and local workbench built to replace fragile audit spreadsheets. Conducts 100% population computer-assisted audit techniques (CAATs), statistical AICPA sampling, and generates standardized IIA-aligned working papers without external cloud dependencies.',
    category: 'Fieldwork Workbench',
    techStack: ['Python', 'Polars', 'CLI', 'Markdown Engine'],
    githubUrl: 'https://github.com/majidrajpar/auditdesk',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      '100% population substantive testing replacing manual 25-sample substantive testing',
      'AICPA-compliant monetary-unit and classical variables sampling calculation',
      'Deterministic working paper generation structured for IIA Standard 2300',
      'Zero-telemetry local execution ensuring full compliance with GDPR and banking secrecy'
    ]
  },
  {
    id: 'boardlite',
    name: 'BoardLite',
    tagline: 'Local browser-based dashboard for CSV and Excel files with zero server or BI license overhead.',
    description: 'A lightweight, MIT-licensed local analytics workbench for teams that do not need enterprise BI licensing or hosted infrastructure. Open or drop multiple CSV and Excel workbooks directly in the browser, define one-hop table relationships, and build KPI cards, tables, and bar or line charts while keeping all source files strictly on the machine.',
    category: 'Fieldwork Workbench',
    techStack: ['TypeScript', 'Vite', 'CSV / XLSX', 'Browser Local', 'Zero-Server'],
    githubUrl: 'https://github.com/majidrajpar/boardlite',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      'Multi-file CSV and Excel ingestion up to 50,000 data rows and 100 columns with strict deterministic type parsing',
      'One-hop table relationships and saved column measures (count, sum, avg, min, max) across tiles',
      'Combined page-level and tile-level filtering with one-click Excel export (one sheet per tile)',
      'Read-only URL-hash link sharing and JSON layout restore that transfer report definitions without uploading row data'
    ]
  },
  {
    id: 'thirdeye-vendor-risk',
    name: 'ThirdEye: Vendor Risk Scanner',
    tagline: 'AI-assisted vendor intelligence and accounts payable anomaly detection.',
    description: 'Automated forensic scanner designed for internal audit and risk management teams to uncover hidden procurement risks across high-volume ERP transaction data. Detects potential shell vendors, employee-vendor address conflicts, bank account alterations, and split-invoice purchase order circumventions.',
    category: 'Forensic Analytics',
    techStack: ['Python', 'Pandas', 'Scikit-Learn', 'Fuzzy Matching'],
    isPublic: false,
    status: 'Private / Advisory Access',
    keyFeatures: [
      'Automated cross-matching between vendor master records and payroll databases',
      'Segregation of duties (SOD) conflict discovery in requisition-to-check workflows',
      'Sequential invoice clustering to identify purchase order threshold splitting',
      'Exportable audit finding summaries mapped against COSO control deficiencies'
    ]
  },
  {
    id: 'zk-whistleblower',
    name: 'ZK Whistleblower',
    tagline: 'Sovereign whistleblowing intake platform with zero-server cryptographic anonymity.',
    description: 'A sovereign, self-hosted ethics intake platform engineered for enterprises that require a secure reporting channel without routing sensitive disclosures through third-party multi-tenant SaaS providers. Features encrypted intake tokens, role-based investigator access, and Audit Committee briefing exports.',
    category: 'Compliance & Ethics',
    techStack: ['TypeScript', 'Node.js', 'Docker', 'SQLite / PostgreSQL'],
    githubUrl: 'https://github.com/majidrajpar/zk-whistleblower',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      'Cryptographically secure two-way anonymous dialogue for whistleblower intake',
      'Self-contained Docker container deployment requiring zero ongoing cloud licenses',
      'Role-based triage interface routing disclosures directly to Audit Committee chairs',
      'Audit log immutability ensuring tamper-evident investigation record tracking'
    ]
  },
  {
    id: 'roleforge',
    name: 'RoleForge: Audit Agent Architecture',
    tagline: '31 production-grade agentic roles for CrewAI, LangChain, and LangGraph.',
    description: 'A comprehensive library of hardened agent specifications designed for complex governance, risk, and internal audit automation. Bridges the gap between generic LLM prompts and deterministic, audit-standard execution traces across forensic investigation and compliance review.',
    category: 'Agentic Frameworks',
    techStack: ['Python', 'LangGraph', 'CrewAI', 'LangChain'],
    githubUrl: 'https://github.com/majidrajpar/roleforge',
    internalUrl: '/roleforge/',
    isPublic: true,
    status: 'Production / Platform',
    keyFeatures: [
      'Hardened system prompts with few-shot reasoning for audit finding severity classification',
      'Pre-configured multi-agent roles: Risk Assessor, Forensic Analyst, and CAE Synthesizer',
      'Standardized schema definitions ensuring verifiable JSON / Markdown deliverable structures',
      'Benchmarked against international accounting scandal case studies'
    ]
  },
  {
    id: 'auditpatterns',
    name: 'AuditPatterns',
    tagline: 'Explainable population triage and anomaly clustering for internal auditors.',
    description: 'The algorithmic triage layer engineered to sit directly upstream of audit verification. Ingests full transaction populations, applies unsupervised anomaly clustering, and ranks high-risk sub-populations with deterministic explanations before substantive audit sampling begins.',
    category: 'Audit Intelligence',
    techStack: ['Python', 'Isolation Forest', 'Polars', 'Vector Triage'],
    githubUrl: 'https://github.com/majidrajpar/auditpatterns',
    isPublic: false,
    status: 'Private / Advisory Access',
    keyFeatures: [
      'Unsupervised population triage isolating multi-dimensional outlier clusters',
      'Rule-assisted isolation trees preventing black-box opacity in working papers',
      'Direct integration with AuditDesk fieldwork working paper pipelines',
      'Available under confidential retained advisory engagements and enterprise advisory'
    ]
  },
  {
    id: 'local-pdf-editor',
    name: 'Local PDF Editor',
    tagline: '100% offline browser-based PDF editor for redaction, signing, and page reordering.',
    description: 'A zero-egress, client-side PDF editor powered by pdf-lib and pdfjs-dist. Enables auditors and legal teams to reorder, rotate, or delete pages, draw opaque black redaction boxes, add text overlays, and embed PNG signatures entirely in the browser with zero external network requests.',
    category: 'Compliance & Ethics',
    techStack: ['JavaScript', 'pdf-lib', 'pdfjs-dist', 'Zero Cloud Egress', 'MIT License'],
    githubUrl: 'https://github.com/majidrajpar/local-pdf-editor',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      'Page navigation, reordering (move up / move down), 90-degree rotation, and deletion',
      'Opaque black redaction boxes and configurable text overlays for workpaper sanitization',
      'Draw and embed PNG signatures locally without uploading sensitive documents',
      'Exports edited PDFs directly in-browser with zero external network requests'
    ]
  },
  {
    id: 'local-utilities',
    name: 'Local Utilities Suite',
    tagline: 'Five zero-dependency, local-first utility apps for PDFs, subscriptions, receipts, and follow-ups.',
    description: 'A self-contained local web dashboard bundling five privacy-first utilities: PDF merge/split/metadata stripping (local-pdf-utility), bank/card CSV recurring charge & price-hike auditing (sub-auditor), receipt normalization (receipt-normalizer), timezone matching (tz-matcher), and a SQLite follow-up tracker (followup-tracker).',
    category: 'Fieldwork Workbench',
    techStack: ['HTML / JS', 'Python', 'SQLite', 'Zero Cloud Egress', 'MIT License'],
    githubUrl: 'https://github.com/majidrajpar/local-utilities',
    isPublic: true,
    status: 'Production / Open Source',
    keyFeatures: [
      'local-pdf-utility: merge, split, extract pages, and strip metadata from PDFs in-browser',
      'sub-auditor: audit bank and card CSV exports for recurring charges and silent price hikes',
      'receipt-normalizer: extract date, merchant, tax, and total from receipts into standardized CSV',
      'followup-tracker: track who owes whom what, and by when, in a local SQLite database'
    ]
  }
];
