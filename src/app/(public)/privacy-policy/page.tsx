import React from 'react';
import { Metadata } from 'next';
import {
  LegalDocumentShell,
  type LegalSection,
} from '../_components/LegalDocumentShell';

export const metadata: Metadata = {
  title: 'Privacy Policy | NotoLoop',
  description:
    'Privacy Policy explaining how Dynabizz Technologies collects, uses, stores, shares, and protects personal data on NotoLoop.',
};

const PLAIN_ENGLISH_SUMMARY = [
  'We only collect information needed to run your student account, deliver notes, handle payouts, and power the AI Study Tutor.',
  'We never sell your personal data to advertisers or data brokers.',
  'Private notes and tutor chats stay private — they are not used to train general AI models without separate opt-in consent.',
  'You can ask to view, correct, or delete your personal information anytime at support@notoloop.com.',
];

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'resp',
    number: '1',
    group: 'Overview & Data We Collect',
    title: 'Who is responsible for your personal data?',
    paragraphs: [
      'This Privacy Policy describes how Dynabizz Technologies collects, uses, stores, shares and protects personal data when operating Notoloop. Dynabizz Technologies is the operator and, where applicable, the data fiduciary/controller responsible for personal data processed through Notoloop. Its registered address is Uttara, Dhaka, Bangladesh. Privacy contact: support@notoloop.com.',
      'Where Notoloop uses a service provider to process personal data on its behalf, that provider acts as a processor/service provider under the relevant contract and is permitted to process the information only for authorised service purposes and subject to appropriate safeguards. Notoloop remains responsible for its own legal obligations under applicable law.',
    ],
  },
  {
    id: 'scope',
    number: '2',
    group: 'Overview & Data We Collect',
    title: 'Scope of this Policy',
    paragraphs: [
      'This Policy applies to the Notoloop website, applications, account registration, student profiles, notes marketplace, AI Study Tutor, AI Summary, AI Quiz Generator, learning-progress tools, groups, chat, support and related services. It does not apply to independent third-party websites or services that have their own privacy policies.',
    ],
  },
  {
    id: 'collect',
    number: '3',
    group: 'Overview & Data We Collect',
    title: 'Personal data we collect',
    paragraphs: [
      'The information collected depends on the features you use and the choices you make. Forms and systems collect only fields required for a stated purpose.',
    ],
    table: {
      headers: ['Category', 'Examples', 'Why it may be processed'],
      rows: [
        [
          'Account and identity',
          'Full name, username, email, mobile number, password hash, date/year of birth or age band, study level, institution, verification status.',
          'Create and secure accounts; verify contact details and eligibility; personalise the student experience; communicate service messages.',
        ],
        [
          'Academic profile',
          'Institution, programme, subjects, courses, semester, academic interests and optional learning goals.',
          'Organise Notes; tailor explanations, search, quizzes and recommendations.',
        ],
        [
          'Notes and documents',
          'Uploaded files, purchased Notes, listing descriptions, titles, tags, previews, creator details, file metadata and access permissions.',
          'Operate the Notes library and marketplace; deliver purchases; retrieve authorised source material for AI Features; prevent infringement and fraud.',
        ],
        [
          'AI interactions',
          'Prompts, questions, uploaded source excerpts, generated responses, summaries, quizzes, feedback and interaction metadata.',
          'Generate AI responses; maintain chat history; improve service quality; detect abuse and troubleshoot errors.',
        ],
        [
          'Learning activity',
          'Quiz attempts, answers, scores, topic-level results, saved summaries, learning progress and recommendations.',
          'Show progress; identify learning gaps; recommend revision and study activities.',
        ],
        [
          'Community information',
          'Group membership, posts, comments, messages, reports, reactions, shared files and profile visibility settings.',
          'Enable collaboration, communication, moderation and safety.',
        ],
        [
          'Transactions',
          'Order ID, purchased item, price, currency, platform fee, payment status, refund/chargeback status, seller payout status and limited payment identifiers.',
          'Process purchases, payouts, refunds, accounting, fraud prevention and customer support.',
        ],
        [
          'Device and usage data',
          'IP address, browser/device type, operating system, logs, session identifiers, timestamps, approximate region and feature usage.',
          'Secure the Platform; diagnose faults; prevent abuse; understand reliability and improve usability.',
        ],
        [
          'Support and verification',
          'Support tickets, correspondence, complaint details, age/guardian verification results and evidence voluntarily provided.',
          'Resolve user requests, protect minors, investigate disputes and meet legal obligations.',
        ],
      ],
    },
  },
  {
    id: 'how-collect',
    number: '4',
    group: 'Overview & Data We Collect',
    title: 'How we collect data',
    bullets: [
      {
        text: 'From you directly when you register, complete your profile, upload or purchase Notes, use AI Features, join a group, post a message, submit a support request or contact us.',
      },
      {
        text: 'Automatically from your browser or device through essential cookies, session technologies, security logs and similar tools, subject to your cookie choices and applicable law.',
      },
      {
        text: 'From payment gateways and financial institutions, which may confirm payment, refund, chargeback or payout status.',
      },
      {
        text: 'From other Users when they interact with you, report content, purchase a listing or include you in a group or shared learning activity.',
      },
      {
        text: 'From institutions, parents or guardians, identity/verification services or other sources where necessary and lawful to verify eligibility, consent, affiliation or a reported issue.',
      },
    ],
  },
  {
    id: 'legal-grounds',
    number: '5',
    group: 'How We Use Data & Consent',
    title: 'Why we use data and the legal grounds',
    paragraphs: [
      'Notoloop identifies and documents the applicable legal ground for each processing activity. Depending on the facts and applicable law, this may include informed consent, steps requested by you or performance of a contract, a permitted legitimate interest applied proportionately, compliance with a legal obligation, protection of vital interests or the establishment/defence of legal claims. Notoloop does not treat a general acceptance of the Terms as blanket consent for optional processing.',
    ],
    table: {
      headers: ['Purpose', 'Typical data', 'Legal ground / control'],
      rows: [
        [
          'Create and administer an account',
          'Identity, contact, authentication and profile data.',
          'Steps requested before registration and performance of the account/service contract; consent where required.',
        ],
        [
          'Provide marketplace and digital delivery',
          'Listing data, order details, buyer/seller account identifiers and access entitlements.',
          'Contract performance; legal obligations; specific consent where required.',
        ],
        [
          'Generate AI tutor responses, summaries and quizzes',
          'Prompts, authorised notes/excerpts, study context and output history.',
          'Feature-specific, informed AI processing notice and consent where required; performance of the AI service requested by the User.',
        ],
        [
          'Personalise learning and progress',
          'Academic profile, quiz outcomes, topic-level results and preferences.',
          'User-requested service and, for optional profiling, separate consent or another lawful ground with an opt-out.',
        ],
        [
          'Operate groups and community features',
          'Posts, messages, group membership and reports.',
          'Performance of the requested community service; legitimate interests in safety and moderation where permitted.',
        ],
        [
          'Security, fraud prevention and abuse detection',
          'Device identifiers, security logs, transaction signals and reports.',
          'Legitimate interest in protecting Users and the Platform, subject to necessity and proportionality; legal obligation where applicable.',
        ],
        [
          'Support, complaints and dispute handling',
          'Correspondence, account and transaction information.',
          'Contract performance, legitimate interests and legal claims.',
        ],
        [
          'Legal, tax and regulatory compliance',
          'Records required by law.',
          'Compliance with legal obligations.',
        ],
        [
          'Optional news, offers and marketing',
          'Email/mobile contact, preferences and campaign interactions.',
          'Separate opt-in consent where required; opt-out at any time.',
        ],
      ],
    },
  },
  {
    id: 'consent',
    number: '6',
    group: 'How We Use Data & Consent',
    title: 'Consent, preferences and withdrawal',
    paragraphs: [
      'Where Notoloop relies on consent, it makes the request specific, informed, freely given, clear and capable of being withdrawn. Optional marketing, non-essential cookies, optional profiling and AI processing notices are not bundled into an unavoidable acceptance of general Terms. Notoloop retains evidence of consent, including the wording shown, the date/time, the account, the affirmative action and any later withdrawal.',
      'You may withdraw consent through account settings where available or by contacting support@notoloop.com. Withdrawal does not invalidate processing lawfully carried out before withdrawal. If a feature requires the data or processing permission you withdraw, that feature may no longer be available to you.',
    ],
  },
  {
    id: 'children',
    number: '7',
    group: 'How We Use Data & Consent',
    title: 'Children and parental/guardian consent',
    paragraphs: [
      'For purposes of the Bangladesh Children Act, 2013, a person under 18 is a child. The Personal Data Protection Act, 2026 also addresses processing of children’s personal data and requires consent from a parent, lawful guardian or person authorised to make the relevant decision, together with protection of the child’s rights and interests.',
      'Notoloop will not knowingly process a child’s personal data for account-based services without appropriate parental or lawful-guardian consent where required by law. The service uses age-appropriate explanations, minimises collection, restricts public visibility and limits direct messaging, marketplace selling, purchases and other higher-risk features for minors. Notoloop may request proof of authority and may suspend or remove an account if adequate consent cannot be verified.',
      'A parent or guardian may contact support@notoloop.com to review the child’s data, correct it, request deletion or withdraw consent, subject to legal exceptions and the rights of others.',
    ],
  },
  {
    id: 'ai-processing',
    number: '8',
    group: 'AI, Marketplace & Sharing',
    title: 'How AI processing works',
    paragraphs: [
      'When you use an AI Feature, Notoloop may process your prompt, relevant conversation context and the Notes or excerpts you ask the AI to use. The Platform may send the minimum necessary inputs to an approved AI model provider to generate a response. AI providers may process inputs and outputs as service providers under their own service terms and applicable data-processing commitments.',
      'Notoloop applies server-side access controls before retrieving or submitting Notes. Private Notes, purchased Notes and public/approved learning resources are separated by access policy so a User cannot retrieve or ask AI questions about another User’s private or unpaid content.',
      'Notoloop’s privacy standard is not to use private Notes, identifiable AI prompts, tutor histories or personal learning records to train general-purpose foundation models unless the User first gives separate, optional and informed consent. Notoloop may use aggregated or properly de-identified service metrics to understand performance and improve the Platform.',
      'AI outputs may be stored in your account history so you can revisit them. You may request to delete chats or learning records by contacting us, subject to lawful retention requirements. Do not submit passwords, government identity numbers, financial account credentials, medical records or other highly sensitive information unless a feature requires it and Notoloop has provided a suitable notice and lawful basis.',
    ],
  },
  {
    id: 'marketplace-privacy',
    number: '9',
    group: 'AI, Marketplace & Sharing',
    title: 'Marketplace privacy and visibility',
    paragraphs: [
      'A public sale listing may show the Note title, description, subject, institution/course tags, price, preview and the Creator name or display name. Listings do not reveal the Creator’s private email address, phone number or other account details unless the Creator expressly chooses to publish them and the setting is lawful.',
      'A private personal Note is not made available to other Users merely because it is stored in Notoloop. A purchased Note may be delivered to the purchasing account and processed for the Buyer’s AI study features only while the Buyer has the required entitlement. Notoloop maintains and enforces server-side entitlement records for each file, preview and retrieval operation.',
    ],
  },
  {
    id: 'sharing',
    number: '10',
    group: 'AI, Marketplace & Sharing',
    title: 'When we share personal data',
    paragraphs: [
      'Notoloop does not sell personal data for money. We may share the minimum information reasonably necessary with the following recipients for the purposes described in this Policy:',
    ],
    bullets: [
      { text: 'Cloud hosting, storage, database, backup, content-delivery and security providers.' },
      { text: 'AI model and document-processing providers when a User activates an AI Feature.' },
      {
        text: 'Payment gateways, banks, mobile financial service providers and payout providers to process transactions and refunds.',
      },
      { text: 'Email, SMS, OTP, push notification, customer-support and ticketing providers.' },
      {
        text: 'Analytics and monitoring providers, subject to the cookie and consent choices applicable to the relevant technology.',
      },
      {
        text: 'Creators and Buyers to the limited extent necessary to display a listing, complete a purchase, manage a dispute or deliver a licensed Note.',
      },
      { text: 'Professional advisers, auditors, insurers and regulators where necessary and lawful.' },
      {
        text: 'Law enforcement, courts or public authorities where required by a valid legal process or necessary to protect rights, safety or the Platform.',
      },
    ],
    closingParagraphs: [
      'Notoloop uses written processor or service-provider terms, due diligence and access restrictions appropriate to the nature of the processing.',
    ],
  },
  {
    id: 'transfers',
    number: '11',
    group: 'AI, Marketplace & Sharing',
    title: 'International and cross-border transfers',
    paragraphs: [
      'Notoloop is intended to operate from Bangladesh and may use cloud, AI, communications or payment providers located in other countries. Before a cross-border transfer, Notoloop identifies the data categories, recipient, processing purpose, destination, security controls and lawful transfer condition, and provides information and obtains consent where required by applicable law.',
      'The Bangladesh Personal Data Protection Act, 2026 contains provisions governing classification, storage and transfer of personal data outside Bangladesh, including conditions relating to consent, service contracts, destination safeguards and certain categories of sensitive data. Where users are located in the European Economic Area, the United Kingdom or another jurisdiction with extra-territorial privacy laws, additional notices and transfer safeguards apply where required.',
    ],
  },
  {
    id: 'cookies',
    number: '12',
    group: 'AI, Marketplace & Sharing',
    title: 'Cookies and similar technologies',
    paragraphs: [
      'Notoloop may use cookies, local storage, pixels, SDKs and similar technologies for essential account functions, authentication, security, preference storage, analytics and marketing. Essential technologies may be required to operate the Platform. Non-essential analytics or advertising technologies remain disabled unless valid choice/consent is obtained where required.',
    ],
    table: {
      headers: ['Cookie / technology type', 'Purpose', 'User control'],
      rows: [
        [
          'Strictly necessary',
          'Login, session management, security, load balancing, fraud prevention and consent preference storage.',
          'Required for the website to function; cannot generally be disabled through the cookie banner.',
        ],
        [
          'Preferences',
          'Remember language, study level, display and other selected settings.',
          'Can be controlled through account or browser settings where available.',
        ],
        [
          'Analytics / performance',
          'Understand page performance, feature usage, errors and service reliability.',
          'Enabled only in accordance with applicable consent requirements; allow rejection or withdrawal.',
        ],
        [
          'Advertising / attribution',
          'Measure campaigns or personalise promotions, if introduced.',
          'Not activated without appropriate notice, consent and a clear opt-out where required.',
        ],
      ],
    },
  },
  {
    id: 'security',
    number: '13',
    group: 'Security, Retention & Rights',
    title: 'Security measures',
    paragraphs: [
      'Notoloop maintains technical and organisational safeguards proportionate to the type, sensitivity, volume and risks of the personal data processed, including:',
    ],
    bullets: [
      { text: 'Encryption in transit and at rest for appropriate data stores, with protected key management.' },
      {
        text: 'Role-based access control, least privilege, multi-factor authentication for privileged accounts and periodic access reviews.',
      },
      {
        text: 'Separation of production, staging and development environments; synthetic or masked test data where practical.',
      },
      {
        text: 'Secure development practices, code review, dependency and vulnerability scanning, patch management and penetration testing appropriate to risk.',
      },
      { text: 'Backups, recovery testing, monitoring, logging, alerting and incident response procedures.' },
      {
        text: 'File-upload scanning, content-type validation, access-controlled object storage and expiring download links where appropriate.',
      },
      {
        text: 'Processor due diligence, contractual security requirements, confidentiality obligations and sub-processor oversight.',
      },
      {
        text: 'Staff and moderator training, confidentiality commitments and documented procedures for support access.',
      },
    ],
    closingParagraphs: [
      'No online service can guarantee absolute security. Users should use strong passwords, keep account credentials private and report suspected compromise promptly.',
    ],
  },
  {
    id: 'breaches',
    number: '14',
    group: 'Security, Retention & Rights',
    title: 'Personal data breaches and security incidents',
    paragraphs: [
      'Notoloop maintains a documented incident-response process to detect, investigate, contain, remediate and record suspected personal data breaches. Where applicable law requires notification to the relevant authority or affected individuals, Notoloop will follow the prescribed form, manner and timing. The Bangladesh Personal Data Protection Act, 2026 provides for notification to the Authority where a breach may cause significant harm.',
      'If a breach is likely to create a material risk to your rights or interests, Notoloop will provide information about the nature of the incident, likely consequences, mitigation steps and recommended protective actions, subject to law-enforcement restrictions and other lawful limitations.',
    ],
  },
  {
    id: 'retention',
    number: '15',
    group: 'Security, Retention & Rights',
    title: 'Data retention and deletion',
    paragraphs: [
      'Notoloop retains personal data only for as long as reasonably necessary for the purpose for which it was collected, to provide the Services, fulfil a transaction, maintain security, resolve disputes, enforce agreements and comply with applicable law.',
    ],
    table: {
      headers: ['Data category', 'Retention approach', 'Operational note'],
      rows: [
        [
          'Account/profile data',
          'While the account is active; after closure, delete or de-identify within 60–90 days unless an exception applies.',
          'Preserve only minimum records for disputes, fraud prevention and legal obligations.',
        ],
        [
          'Private Notes and uploaded files',
          'Until the User deletes them or closes the account; remove active copies within 30–60 days after a valid deletion request where no retention exception applies.',
          'Backup copies may remain for a limited, documented backup cycle of up to 90 days.',
        ],
        [
          'AI chats, prompts and outputs',
          'Default history period of 12 months, or until the User deletes the conversation, subject to feature settings and lawful retention.',
          'Separate request logs may follow documented AI vendor retention controls.',
        ],
        [
          'Quiz attempts and learning progress',
          'While the account is active or until the User deletes the relevant record; export/delete through account tools where feasible.',
          'De-identified aggregate statistics may be retained if re-identification is not reasonably possible.',
        ],
        [
          'Marketplace and payment records',
          'For the period required by applicable accounting, tax, payment, consumer and dispute laws.',
          'Full payment credentials are not retained unless specifically authorised and compliant.',
        ],
        [
          'Security and access logs',
          'Default 12 months, longer only where needed for an active incident or legal hold.',
          'Logs restrict access and avoid unnecessarily recording passwords or full prompts.',
        ],
        [
          'Support and complaint records',
          'Default 3 years after closure, unless a longer period is required for a dispute or law.',
          'Retain only relevant correspondence and evidence.',
        ],
        [
          'Consent and processing records',
          'For the period required by applicable law and for as long as needed to demonstrate the consent or lawful basis.',
          'Maintain versioned records of notices, choices, withdrawals and processing purposes.',
        ],
      ],
    },
  },
  {
    id: 'rights',
    number: '16',
    group: 'Security, Retention & Rights',
    title: 'Your privacy rights and how to exercise them',
    paragraphs: [
      'Subject to applicable law, identity verification and lawful exceptions, you may request:',
    ],
    bullets: [
      {
        text: 'Access to personal data processed about you and information about its purpose, categories, recipients, retention and relevant transfers.',
      },
      {
        text: 'A copy of your personal data in a concise and understandable format and, where applicable, portability of the data.',
      },
      { text: 'Correction, completion or updating of inaccurate, incomplete or misleading personal data.' },
      { text: 'Withdrawal of consent, in whole or in part, for processing that relies on consent.' },
      { text: 'Deletion or erasure of personal data where the legal conditions are met.' },
      {
        text: 'Restriction or cessation of processing or an automated decision where applicable law provides such a right.',
      },
      { text: 'An explanation of an automated decision or profiling where required by law.' },
      {
        text: 'An opportunity to complain to Notoloop and, where available under law, to the relevant regulator or court.',
      },
    ],
    closingParagraphs: [
      'Submit a request to support@notoloop.com with the subject "Privacy Rights Request". Include the email or username associated with your account, the right you wish to exercise, a clear description of the relevant data and a preferred response method. Notoloop may ask for reasonable information to verify your identity or authority, but will not request excessive identity documents.',
      'Notoloop will acknowledge and handle requests within the time limits required by applicable law and regulations. If a request is refused or limited, Notoloop will explain the reason and any available review or complaint route, except where law prohibits disclosure.',
    ],
  },
  {
    id: 'automated',
    number: '17',
    group: 'Updates & Contact',
    title: 'Automated decisions and profiling',
    paragraphs: [
      'Notoloop may use automated processes to recommend Notes, select practice questions, estimate topic-level learning progress, detect fraud or moderate content. These processes support the learning experience and platform safety, and do not make high-impact decisions about a student’s admission, formal grades, employment or access to essential services. Where applicable law requires it, Notoloop provides notice, information about the main factors, and a way to request human review or contest an automated decision.',
    ],
  },
  {
    id: 'marketing',
    number: '18',
    group: 'Updates & Contact',
    title: 'Marketing and service communications',
    paragraphs: [
      'Notoloop may send essential messages about account verification, security, purchases, refunds, policy changes and support requests. These are service communications and may continue even if you opt out of marketing. Promotional emails, SMS or push messages are sent only where a lawful basis exists and where required consent has been obtained. You can unsubscribe using the link in the message or contact support@notoloop.com.',
    ],
  },
  {
    id: 'third-party',
    number: '19',
    group: 'Updates & Contact',
    title: 'Third-party websites and services',
    paragraphs: [
      'The Platform may link to third-party websites or embed services. This Policy does not govern their independent collection or use of data. Review their privacy notices and settings before providing information.',
    ],
  },
  {
    id: 'changes',
    number: '20',
    group: 'Updates & Contact',
    title: 'Changes to this Privacy Policy',
    paragraphs: [
      'Notoloop may update this Policy when its practices, features, providers or legal obligations change. The current version and effective date are posted on the Platform. Material changes are communicated through reasonable channels, and where a change requires fresh consent, Notoloop will obtain it before commencing the new processing.',
    ],
  },
  {
    id: 'complaints',
    number: '21',
    group: 'Updates & Contact',
    title: 'Complaints and regulatory contact',
    paragraphs: [
      'Please contact support@notoloop.com first so Notoloop can investigate. You may also have the right to complain to the competent data protection authority or other regulator under the laws that apply to you. Notoloop will not prevent or penalise a person for exercising a lawful privacy right.',
    ],
  },
  {
    id: 'contacts',
    number: '22',
    group: 'Updates & Contact',
    title: 'Privacy contact details',
    table: {
      headers: ['Contact purpose', 'Details'],
      rows: [
        ['Data fiduciary / controller', 'Dynabizz Technologies'],
        ['Postal address', 'Uttara, Dhaka, Bangladesh'],
        ['Privacy requests / data protection contact', 'support@notoloop.com'],
        ['General support', 'support@notoloop.com'],
        ['Copyright / takedown notices', 'support@notoloop.com'],
      ],
    },
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentShell
      activeDoc="privacy"
      title="Privacy Policy"
      subtitle="We only collect what we need to run Notoloop, keep your academic files and chats protected, and give students and parents clear control over personal data."
      effectiveDate="6 December 2026"
      lastUpdated="7 November 2026"
      operatorLine="Dynabizz Technologies · Uttara, Dhaka"
      plainEnglishTitle="Your privacy at a glance"
      plainEnglishPoints={PLAIN_ENGLISH_SUMMARY}
      searchPlaceholder='Search privacy policy (e.g. "cookies", "AI", "delete")'
      sections={PRIVACY_SECTIONS}
    />
  );
}
