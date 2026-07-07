import { ServiceDetail } from '../types';

export const servicesData: ServiceDetail[] = [
  {
    id: 'income-tax',
    title: 'Income Tax Consultancy',
    category: 'Taxation & FBR compliance',
    shortDescription: 'Comprehensive assistance for FBR NTN Registration, Active Taxpayer List (ATL) maintenance, and annual income tax filing for Individuals, Freelancers, and Corporates.',
    overview: 'In Pakistan, complying with the Federal Board of Revenue (FBR) is critical for individuals and corporate entities alike. Our team manages your tax filing end-to-end. We ensure that you benefit from legal tax exemptions, claim eligible tax credits (e.g., IT export tax credit under Section 154A of the Income Tax Ordinance), and maintain active taxpayer status (ATL) to avoid penal withholding tax rates.',
    benefits: [
      'Avoid high withholding taxes on bank transactions, property purchases, and vehicle registration.',
      'Comply with FBR audits and respond to notices with official legal standing.',
      'Claim maximum available tax credits and refunds on foreign income, school fees, and investments.',
      'Essential for securing Chamber of Commerce memberships and corporate contracts.',
      'Dedicated guidance for freelancers on tax exemptions and active status.'
    ],
    process: [
      'Initial Assessment: We analyze your income streams, foreign earnings, and eligible deductions.',
      'Document Collection: Gathering bank statements, asset lists, withholding certificates, and expense proofs.',
      'NTN Registration: In case you do not have an NTN, we register you on the Iris portal.',
      'Computation & Draft: Our senior consultants prepare your tax computation and share it for approval.',
      'Filing & Verification: We file the return on Iris and ensure your ATL status is immediately activated.'
    ],
    requiredDocuments: [
      'Copy of CNIC (Computerized National Identity Card)',
      '12-month Bank Statement (July 1 to June 30 of the respective tax year)',
      'Tax Withholding Certificates (from banks, utility companies, or employer)',
      'Proof of assets in your name (property documents, vehicle registration, etc.)',
      'For freelancers: Proof of foreign remittances or contract letters.'
    ],
    timeline: '3 to 5 business days (ATL updates are usually processed weekly by FBR).',
    priceEst: 'Starting from PKR 5,000 for salaried/freelancer returns',
    faqs: [
      {
        question: 'Who is required to file Income Tax Returns in Pakistan?',
        answer: 'Any individual earning more than PKR 600,000 annually, or any person owning a vehicle above 1000cc, real estate of a certain size, or holding a commercial electricity connection must file their income tax return under Section 114 of the Income Tax Ordinance, 2001.'
      },
      {
        question: 'What is the tax rate for IT freelancers in Pakistan?',
        answer: 'IT exports and IT-enabled services are subject to a reduced withholding tax of 1% on foreign inward remittances under Section 154A, which serves as a final tax, provided the taxpayer is registered with the Pakistan Software Export Board (PSEB) and files their tax return.'
      }
    ]
  },
  {
    id: 'sales-tax',
    title: 'Sales Tax Registration & Filing',
    category: 'Taxation & FBR compliance',
    shortDescription: 'Obtain your STRN and handle monthly sales tax returns for FBR (Goods) and Provincial Authorities (PRA, SRB, KPRA, BRA) for Services.',
    overview: 'Sales tax in Pakistan is divided between the federal level (managed by FBR for goods) and the provincial level (for services). We assist in Sales Tax Registration (STRN) and manage the complex task of compiling purchase/sales invoices, reconciling input and output tax, and submitting compliant monthly returns to PRA (Punjab), SRB (Sindh), KPRA (KPK), and BRA (Balochistan).',
    benefits: [
      'Legally execute B2B sales and participate in government/corporate tenders.',
      'Claim input tax adjustments to offset sales tax liabilities on raw materials.',
      'Ensure zero penalties or notices from federal and provincial tax bureaus.',
      'Expand reach to major distributors who strictly buy from active STRN holders.'
    ],
    process: [
      'Prerequisite Check: Ensure the business holds an active NTN and valid bank account.',
      'Authority Selection: Identify whether registration is required with FBR, PRA, SRB, or KPRA.',
      'Application Submission: Upload business premises proof, utility bills, and bio-metric verification.',
      'STRN Issuance: Secure the STRN registration certificate.',
      'Monthly Filings: Timely invoice entry, input tax reconciliation, and return submission before the monthly deadline (usually the 15th-18th of each month).'
    ],
    requiredDocuments: [
      'CNIC copies of partners or directors',
      'Proof of business ownership or Rent Agreement of the premises',
      'Latest commercial utility bill (Electricity or Gas)',
      'Business Bank Account Maintenance Certificate',
      'Photos of the business premises (including GPS tags if required)'
    ],
    timeline: '7 to 10 working days, subject to biometric and physical verification (if conducted by authorities).',
    priceEst: 'Monthly compliance packages start from PKR 15,000',
    faqs: [
      {
        question: 'What is the standard Sales Tax rate in Pakistan?',
        answer: 'The standard federal sales tax rate on goods is 18%. Provincial services sales tax rates vary by province (typically between 13% and 16%, with reduced rates for specific sectors).'
      },
      {
        question: 'Is STRN mandatory for all businesses?',
        answer: 'It is mandatory for manufacturers, wholesalers, distributors, importers, exporters, and service providers operating above specific revenue thresholds, or those dealing with corporate clients.'
      }
    ]
  },
  {
    id: 'company-registration',
    title: 'Company Registration (SECP)',
    category: 'Corporate Setup',
    shortDescription: 'Establish your Private Limited Company, Single Member Company (SMC), LLP, or Partnership Firm legally with SECP.',
    overview: 'Incorporating a company under the Securities and Exchange Commission of Pakistan (SECP) builds outstanding corporate credibility. We provide complete end-to-end registration services. This includes name reservation, drafting Memorandums of Association (MoA) and Articles of Association (AoA), digital signature certificates, and obtaining the official Incorporation Certificate, NTN, and SECP corporate login.',
    benefits: [
      'Limited Liability protection protecting personal assets from business debt.',
      'Unmatched credibility with institutional investors, banks, and foreign clients.',
      'Perpetual succession—the company continues to exist independently of founders.',
      'Access to corporate bank accounts and foreign remittance channels.',
      'Ability to register with Chamber of Commerce and custom WebOC systems.'
    ],
    process: [
      'Structure Consultation: Decide between SMC, Private Limited, LLP, or Partnership.',
      'Name Reservation: Submit 3 preferred names to SECP for check and approval.',
      'Documentation Drafting: Preparing the MoA, AoA, and Form 1 / Form 21 / Form 29 equivalents.',
      'Submission: Uploading documents to the SECP e-Services portal and paying corporate fees.',
      'Incorporation: SECP reviews and issues the Certificate of Incorporation along with corporate NTN.'
    ],
    requiredDocuments: [
      'Proposed company names (3 options)',
      'CNIC copies of all directors (minimum 1 for SMC, minimum 2 for Private Limited)',
      'Registered office address of the company',
      'Authorized and Paid-up Capital details',
      'Email address and phone number registered in the name of each director'
    ],
    timeline: '5 to 7 working days once all documentation and fees are submitted.',
    priceEst: 'SMC starting from PKR 18,000 | Private Ltd starting from PKR 22,000 (inclusive of government fees)',
    faqs: [
      {
        question: 'What is a Single Member Company (SMC)?',
        answer: 'An SMC is a Private Limited Company with only one director/shareholder. It offers the same benefits of corporate limited liability while allowing a sole entrepreneur to retain 100% control.'
      },
      {
        question: 'What is the minimum authorized capital required to register a company?',
        answer: 'There is no high legal minimum capital requirement under SECP; most startups incorporate with an authorized capital of PKR 100,000, which keeps government registration fees very low.'
      }
    ]
  },
  {
    id: 'import-export',
    title: 'Import & Export Consultancy (WeBOC)',
    category: 'International Trade',
    shortDescription: 'Obtain your Import & Export License and get registered with the FBR WeBOC digital customs clearance system.',
    overview: 'To legally import or export goods in Pakistan, businesses must obtain an import/export license and register with WebOC (Web-Based One Customs), the official digital system of Pakistan Customs. We handle the entire application process, including coordination with customs authorities, chamber verification, and configuration of your import-export credentials.',
    benefits: [
      'Access global markets and establish direct trade lanes for your business.',
      'Clear customs smoothly without clearing agents taking advantage of unverified traders.',
      'Avoid high demurrage fees at ports caused by documentation delays.',
      'Directly link import-export transactions to your business bank account for smooth FX clearing.'
    ],
    process: [
      'Prerequisite Audit: Ensure company holds active NTN, STRN, and Chamber Membership.',
      'WeBOC Registration: Submitting application on the custom portal.',
      'Biometric & Verification: Managing biometric verification at the designated customs office.',
      'Profile Activation: Obtaining WeBOC login credentials and testing portal access.',
      'Post-Compliance setup: Guiding on customs tariffs, trade agreements, and bank contracts.'
    ],
    requiredDocuments: [
      'Original CNIC and physical presence for biometrics',
      'Incorporation Certificate / Partnership Deed and NTN/STRN Certificates',
      'Chamber of Commerce Membership Certificate',
      'Bank Account Maintenance Certificate showing "Import/Export" status',
      'Ownership or rent deed of office premises with latest utility bill'
    ],
    timeline: '10 to 14 business days, subject to biometric scheduling at customs office.',
    priceEst: 'Consultation and complete WeBOC setup PKR 25,000',
    faqs: [
      {
        question: 'What is WeBOC?',
        answer: 'WeBOC stands for Web-Based One Customs. It is the standardized, web-based software developed by Pakistan Customs to handle clearing of import and export cargoes digitally.'
      },
      {
        question: 'Can a Sole Proprietor register for WeBOC?',
        answer: 'Yes, sole proprietors can register for WeBOC, provided they have a valid NTN, Sales Tax Registration (STRN), and a Chamber of Commerce membership.'
      }
    ]
  },
  {
    id: 'chamber-registration',
    title: 'Chamber of Commerce Registration',
    category: 'Corporate Setup',
    shortDescription: 'Secure your membership with KCCI, LCCI, ICCI, or RCCI to validate your business status and unlock institutional benefits.',
    overview: 'Membership in a recognized Chamber of Commerce (such as LCCI in Lahore, KCCI in Karachi, ICCI in Islamabad, or RCCI in Rawalpindi) is highly prestigious and legally required for applying for an import/export license (WeBOC) and visas for international business travel. We facilitate your complete application, certificate acquisition, and renewals.',
    benefits: [
      'Mandatory prerequisite for WeBOC import/export setup.',
      'Receive official visa recommendation letters for business travel worldwide.',
      'Network with fellow industrialists and participate in official trade delegations.',
      'Arbitrate commercial disputes and receive official trade certifications.'
    ],
    process: [
      'Chamber Choice: Select the Chamber based on your physical office address.',
      'Proposer & Seconder: We secure the mandatory signatures of two active chamber members.',
      'Application Filing: Submitting application forms alongside proof of business existence.',
      'Fee Payment: Depositing the appropriate class-based membership fee.',
      'Certificate Issuance: Receiving the physical Chamber Membership Certificate.'
    ],
    requiredDocuments: [
      'Active NTN and STRN certificates',
      'Copy of CNIC of the proprietor/partners/directors',
      'Rent agreement or property proof of the business premises',
      'Letterhead of the business',
      'Latest paid utility bill'
    ],
    timeline: '4 to 6 business days.',
    priceEst: 'PKR 12,000 to PKR 18,000 depending on the Chamber and business class (Associate vs Corporate)',
    faqs: [
      {
        question: 'What is the difference between Corporate and Associate membership?',
        answer: 'Associate membership is designed for Sole Proprietorships and Partnerships, while Corporate membership is reserved for SECP Private/Public Limited companies with higher capitalization.'
      },
      {
        question: 'Is Chamber Membership renewed annually?',
        answer: 'Yes, Chamber of Commerce membership in Pakistan expires on 31st March every year and must be renewed by paying the nominal renewal fee before this deadline.'
      }
    ]
  },
  {
    id: 'bookkeeping-accounting',
    title: 'Bookkeeping, Accounting & Audit Support',
    category: 'Financial Management',
    shortDescription: 'Ensure high financial accuracy with professional cloud bookkeeping, payroll, tax ledger management, and annual audit support.',
    overview: 'Accurate financial statements are the backbone of any healthy enterprise. We assign dedicated accountants to manage your daily bookkeeping (using QuickBooks, Xero, or custom secure sheets). We manage monthly payroll, draft professional balance sheets, income statements, and cash flows, and coordinate with certified auditors to certify your yearly financials.',
    benefits: [
      'Always have investor-ready and loan-compliant financial statements on hand.',
      'Detect operational leakages, optimize overheads, and improve cash-flow management.',
      'Perfect alignment between your actual bank balances and reported FBR figures.',
      'Complete stress-free preparation for corporate annual audits.'
    ],
    process: [
      'System Setup: Configuring your account ledger hierarchy on professional accounting platforms.',
      'Data Integration: Syncing invoice flows, bank transactions, and payroll data.',
      'Monthly Reconciliation: Reconciling all accounts, tax credits, and payables.',
      'Financial Reporting: Generating monthly P&L, Balance Sheet, and Trial Balances.',
      'Audit Coordination: Facilitating external auditors for annual certification.'
    ],
    requiredDocuments: [
      'Bank statements of all business accounts',
      'Sales and purchase invoices',
      'Expense vouchers, utility bills, and salary sheets',
      'Prior year tax returns and audited statements (if applicable)'
    ],
    timeline: 'Ongoing monthly retainer | Project-based setup in 5 to 7 days.',
    priceEst: 'Retainers starting from PKR 20,000 / month',
    faqs: [
      {
        question: 'Do you offer online/cloud bookkeeping for remote software houses?',
        answer: 'Yes! We specialize in supporting software houses, e-commerce stores, and startups using QuickBooks, Xero, and specialized digital wallets with fully remote, secure portal access.'
      },
      {
        question: 'Why are audited financial statements required?',
        answer: 'SECP regulations mandate that Private Limited companies with capital above a certain threshold, or those applying for bank loans and government contracts, must submit certified audited accounts compiled by a registered Chartered Accountant.'
      }
    ]
  },
  {
    id: 'corporate-compliance',
    title: 'Corporate Compliance & Trademarks (IPO)',
    category: 'Legal & Intellectual Property',
    shortDescription: 'File annual returns (Form A & Form 29) to SECP and protect your brand with Trademark registration under IPO Pakistan.',
    overview: 'Corporate compliance guarantees that your company remains in "Active" status with the SECP, avoiding heavy late-filing fines. Simultaneously, protecting your intellectual property is paramount. We handle the submission of mandatory corporate forms and run complete trademark searches to register your logo, brand name, and slogan with the Intellectual Property Organization (IPO) of Pakistan.',
    benefits: [
      'Maintain an immaculate corporate standing on SECP registries.',
      'Prevent other businesses from copying or stealing your brand name and logo.',
      'Build long-term enterprise brand equity and secure your intellectual capital.',
      'Safeguard your e-commerce store from listing hijackers on Amazon or Daraz.'
    ],
    process: [
      'SECP Return Submissions: We compile and file Form A (annual return) and Form 29 (director/officer details) on the anniversary of incorporation.',
      'Trademark Search: We conduct a comprehensive search on the IPO Pakistan trademark database.',
      'Application Drafting: Submitting TM-1 application forms with specific nice classification codes.',
      'Defense & Follow-up: Managing responses to trademark examiner objections or public opposition.',
      'Registration: Acquiring the physical Trademark Registration Certificate.'
    ],
    requiredDocuments: [
      'SECP login details and company NTN',
      'For Trademark: High-resolution copy of your brand logo and slogan',
      'Date of first use of the trademark in Pakistan',
      'CNIC of the applicant or resolution of board'
    ],
    timeline: 'SECP forms are filed in 2 days. Trademark registration takes 12 to 18 months due to legal journal publications.',
    priceEst: 'SECP Compliance: PKR 8,000 | Trademark setup: PKR 15,000 (excluding IPO challan fees)',
    faqs: [
      {
        question: 'What is SECP Form 29?',
        answer: 'Form 29 is a mandatory document filed with the SECP that lists the current directors, chief executive, company secretary, and auditors of a company. It must be filed whenever there is a change or annually.'
      },
      {
        question: 'How long does a trademark registration last in Pakistan?',
        answer: 'Once registered under IPO Pakistan, a trademark is valid for 10 years from the date of application and can be renewed indefinitely for subsequent 10-year periods.'
      }
    ]
  },
  {
    id: 'social-media',
    title: 'Digital & Social Media Marketing',
    category: 'Business Growth',
    shortDescription: 'Premium branding, social media business account setups, content creation, and targeted lead generation on Facebook, Instagram, and LinkedIn.',
    overview: 'Compliance and setup are only the first steps; actual growth requires premium customer acquisition. Our dynamic digital division designs cohesive brand guidelines, manages high-end social accounts, and runs highly targeted paid performance campaigns. We focus on real ROI (Return on Ad Spend) for software houses, e-commerce brands, real estate firms, and manufacturers in Pakistan.',
    benefits: [
      'Establish a world-class corporate presence on LinkedIn, Facebook, and Instagram.',
      'Generate consistent, qualified B2B leads and local/international e-commerce sales.',
      'Receive professionally styled custom graphics, high-end videos, and copywriting.',
      'Free up internal resources by outsourcing comprehensive social customer support.'
    ],
    process: [
      'Brand Audit: Reviewing current digital footprints and competitive landscapes.',
      'Content Strategy: Drafting custom monthly content calendars with precise brand tone.',
      'Creative Design: Generating clean, luxury graphics and engaging micro-video scripts.',
      'Campaign Launch: Deploying advanced target audiences on Meta Ad Manager and LinkedIn Ads.',
      'Reporting & Optimization: Monthly analytical reports detailing cost per lead/acquisition.'
    ],
    requiredDocuments: [
      'Access to current social media handles or fresh page details',
      'Brief questionnaire on target market and product catalog',
      'Vector logo files (if available; otherwise we can design one!)'
    ],
    timeline: 'Ongoing monthly retainer | Initial onboarding completed in 5 to 7 days.',
    priceEst: 'Custom organic and paid growth packages from PKR 30,000 / month',
    faqs: [
      {
        question: 'Can you handle B2B lead generation for software houses?',
        answer: 'Yes! We specialize in B2B marketing on LinkedIn and Meta, crafting professional content that attracts international clients looking for premium outsourcing services in Pakistan.'
      },
      {
        question: 'Do your marketing services include ad budget?',
        answer: 'No, our management fees cover strategy, content creation, graphic design, and ad setup. The actual ad budget is paid directly to platforms like Meta or Google via your corporate card.'
      }
    ]
  }
];
