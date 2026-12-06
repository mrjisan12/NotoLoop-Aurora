import React from 'react';
import { Metadata } from 'next';
import {
  LegalDocumentShell,
  type LegalSection,
} from '../_components/LegalDocumentShell';

export const metadata: Metadata = {
  title: 'Terms of Service | NotoLoop',
  description:
    'Terms of Service governing access and use of the NotoLoop website, student notes marketplace, AI Study Tutor, and community.',
};

const PLAIN_ENGLISH_SUMMARY = [
  'You keep ownership of the study notes you upload — Notoloop only needs permission to display and deliver them.',
  'Use AI Study Tutor as a revision aid, never to cheat in exams or copy someone else’s work without permission.',
  'Paid listings follow clear pricing and creator payout rules, with review available for duplicate or faulty orders.',
  'Treat fellow students respectfully and keep account logins and OTPs private.',
];

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'agreement',
    number: '1',
    group: 'Basics & Accounts',
    title: 'Agreement and acceptance',
    paragraphs: [
      'These Terms of Service (Terms) form a legally binding agreement between you and Dynabizz Technologies, the operator of Notoloop (Notoloop, we, us or our). They govern your access to and use of the Notoloop website, applications and related services (Platform or Services).',
      'By creating an account, selecting an acceptance control, purchasing or listing a note, submitting content to the AI Study Tutor, joining a group or using a feature that requires acceptance, you agree to these Terms and the Privacy Policy. If you do not agree, do not create an account or use the relevant Service.',
      'If you use Notoloop on behalf of an educational institution, organisation or another person, you confirm that you are authorised to bind that organisation or person.',
    ],
  },
  {
    id: 'operator',
    number: '2',
    group: 'Basics & Accounts',
    title: 'Who operates Notoloop and how to contact us',
    paragraphs: [
      'Notoloop is operated by Dynabizz Technologies, registered in Dhaka, Bangladesh with registration number TRAD/DNCC/003991/2025 and principal address at Uttara, Dhaka, Bangladesh.',
      'For general support, privacy requests, copyright or content complaints, or payment and marketplace disputes, contact support@notoloop.com.',
      'Notoloop monitors this channel so users can reach a responsible person without unreasonable barriers.',
    ],
  },
  {
    id: 'definitions',
    number: '3',
    group: 'Basics & Accounts',
    title: 'Definitions',
    bullets: [
      { term: '"User" or "you":', text: 'a person who visits, registers for or uses the Platform.' },
      { term: '"Student":', text: 'a User accessing the Platform primarily for education or learning.' },
      {
        term: '"Creator" or "Seller":',
        text: 'a User who uploads, lists, licenses or offers Notes or other learning materials to other Users.',
      },
      {
        term: '"Buyer":',
        text: 'a User who purchases or obtains access to paid Notes or other paid digital content.',
      },
      {
        term: '"Notes":',
        text: 'lecture notes, summaries, study guides, flashcards, question banks, presentations, worksheets and other academic materials submitted to the Platform.',
      },
      {
        term: '"User Content":',
        text: 'Notes, prompts, messages, comments, profile information, images, questions, feedback and other materials submitted or made available by a User.',
      },
      {
        term: '"AI Features":',
        text: 'AI Tutor, AI Summary, AI Quiz Generator, document question answering, study recommendations and other AI-enabled features.',
      },
      {
        term: '"Third-Party Provider":',
        text: 'a service provider that supports hosting, cloud infrastructure, payments, authentication, analytics, communications, content delivery, AI processing or other Platform operation.',
      },
    ],
  },
  {
    id: 'eligibility',
    number: '4',
    group: 'Basics & Accounts',
    title: 'Eligibility and student accounts',
    paragraphs: [
      'You must provide accurate registration information, use an email address or phone number that you control, and keep your profile information reasonably current. Notoloop may require email or phone verification before activating features or enabling transactions.',
      'Notoloop is designed for students, including students in secondary and higher education. A person under 18 years of age may use age-appropriate study features only where Notoloop has obtained and recorded verifiable consent from a parent or lawful guardian in accordance with applicable law. Notoloop may restrict a minor’s access to public profiles, direct messaging, marketplace transactions, seller payouts or other higher-risk features.',
      'A person under 18 may not independently enter into a seller agreement, receive marketplace payouts or make paid purchases unless the transaction is lawfully authorised and completed by a parent or lawful guardian or at Notoloop authority discretion. A parent or guardian who provides consent agrees to supervise the minor’s use and may contact Notoloop to review or withdraw that consent, subject to legal requirements.',
      'You must not falsely state your age, impersonate a parent or guardian, or bypass age-verification or parental-consent controls. Notoloop may suspend access while it verifies eligibility.',
    ],
  },
  {
    id: 'security',
    number: '5',
    group: 'Basics & Accounts',
    title: 'Account security and responsibilities',
    bullets: [
      {
        text: 'Keep your password, one-time passwords, recovery codes and authentication devices confidential. Do not share your account or allow another person to use it.',
      },
      { text: 'Use a strong, unique password and enable additional authentication where available.' },
      {
        text: 'Notify Notoloop promptly if you suspect unauthorised account access, payment activity, content changes or disclosure of your information.',
      },
      {
        text: 'You are responsible for activity carried out through your account unless applicable law provides otherwise or the activity resulted from a security failure attributable to Notoloop.',
      },
      {
        text: 'Notoloop may require identity, age, payment or seller verification to protect users, prevent fraud and meet legal obligations.',
      },
    ],
  },
  {
    id: 'services',
    number: '6',
    group: 'Basics & Accounts',
    title: 'Description of the Services',
    paragraphs: [
      'Notoloop may provide a student notes marketplace, personal study library, AI Study Tutor, AI-generated summaries, quizzes, learning progress, recommendations, study groups, chat, messaging, creator tools, payments and other educational features. Features may vary by country, subscription, account type, age, institution or release stage.',
      'Notoloop may introduce, update, suspend or discontinue a feature. Where a change materially affects a paid feature or a User’s ability to access purchased content, Notoloop will use reasonable efforts to provide advance notice and an appropriate remedy where required by law.',
      'Notoloop may offer free, paid, trial, subscription or institution-sponsored access. The applicable plan, limits, price, renewal terms and included features will be displayed before purchase.',
    ],
  },
  {
    id: 'ai-tutor',
    number: '7',
    group: 'AI Study Tutor & Integrity',
    title: 'AI Study Tutor and AI-generated outputs',
    paragraphs: [
      'AI Features may use machine-learning models and third-party AI service providers to generate explanations, summaries, quizzes, answers, study plans, recommendations and other outputs. AI outputs are probabilistic and may be incomplete, outdated, misleading or incorrect. A response may omit important context or misunderstand a document.',
      'Where a User asks the AI Tutor to work from personal, uploaded, purchased or institution-provided materials, Notoloop will apply access controls intended to ensure that only materials the User is authorised to use are made available to the AI retrieval process. Users must not attempt to access another person’s private Notes, prompts, learning history or restricted content.',
      'AI-generated summaries and quizzes are study aids, not guaranteed representations of a complete syllabus, official examination questions, professional advice or an institution’s marking scheme. Check important facts against course materials, textbooks, teachers and authoritative sources.',
      'Notoloop does not guarantee that AI outputs will produce a particular grade, examination result, admission outcome, scholarship or academic achievement. AI-generated citations or references should be checked against the underlying source.',
      'Users must not rely on AI outputs as a substitute for emergency, medical, legal, financial or other professional advice. Notoloop may apply usage limits, model-routing controls, content filters and automated safety measures.',
    ],
  },
  {
    id: 'integrity',
    number: '8',
    group: 'AI Study Tutor & Integrity',
    title: 'Academic integrity and responsible use',
    bullets: [
      {
        text: 'Use the AI Tutor to understand concepts, practise, revise, brainstorm and receive feedback. Do not present AI-generated work as your own where your institution prohibits it or where disclosure is required.',
      },
      {
        text: 'Do not use Notoloop to cheat in a live examination, impersonate another student, evade proctoring, obtain unauthorised examination materials or facilitate plagiarism.',
      },
      {
        text: 'Do not request or share leaked examination papers, answer keys, confidential assessment materials or restricted academic records without permission.',
      },
      {
        text: 'Follow your institution’s academic-integrity rules, citation requirements and permitted-use policies. You remain responsible for how you use AI outputs.',
      },
    ],
  },
  {
    id: 'marketplace',
    number: '9',
    group: 'Marketplace & Payments',
    title: 'Notes marketplace — platform role',
    paragraphs: [
      'Notoloop may allow independent Creators to list and license Notes to Buyers. Unless a checkout page expressly states that Notoloop is the seller, the Creator is the content provider and Notoloop acts as a marketplace and technology intermediary facilitating discovery, listing, payment processing and delivery.',
      'Creators are responsible for the accuracy, legality, originality, description, quality, price and rights associated with their Notes. Notoloop does not guarantee that every Note is complete, accurate, endorsed by a university, prepared by a qualified educator or suitable for a particular course.',
      'Notoloop may review, rank, label, recommend, restrict or remove listings and may verify selected Creators or Notes. Verification or moderation does not amount to academic accreditation, endorsement or a guarantee of accuracy.',
    ],
  },
  {
    id: 'creator-obligations',
    number: '10',
    group: 'Marketplace & Payments',
    title: 'Creator and Seller obligations',
    bullets: [
      {
        text: 'You must own the Notes or hold all permissions, licences and consents necessary to upload, publish, sell, license, display and permit AI-assisted processing of them.',
      },
      {
        text: 'Do not upload or sell scanned textbooks, paid course packs, publisher materials, lecturer slides, institutional materials, recordings, examination content or another student’s work unless you have permission or a lawful basis to do so.',
      },
      {
        text: 'Provide an accurate title, subject, course, institution, level, academic year/semester, format, description, preview, price and any known limitations.',
      },
      {
        text: 'Do not misrepresent authorship, qualifications, results, institutional affiliation or the source of Notes.',
      },
      {
        text: 'Respond reasonably to buyer issues and Notoloop content or rights enquiries. Keep your payout and tax details accurate.',
      },
      {
        text: 'Notoloop may request proof of authorship, permission, identity, age or entitlement and may pause payouts or remove a listing during a good-faith investigation.',
      },
    ],
  },
  {
    id: 'creator-licence',
    number: '11',
    group: 'Marketplace & Payments',
    title: 'Creator licence to Notoloop',
    paragraphs: [
      'You retain ownership of User Content that you own. By submitting or listing User Content, you grant Notoloop a non-exclusive, worldwide, royalty-free licence to host, store, reproduce, format, display, promote within the Platform, distribute to authorised recipients, deliver purchases, create previews or thumbnails, moderate, secure, back up and technically process that content to operate and improve the Services.',
      'For Notes that you list for sale, the licence includes making the listing and any authorised preview visible to prospective Buyers, delivering the purchased file or permitted access to a Buyer, and enabling the Buyer to use the Notes under the buyer licence described below. The licence also permits text extraction, indexing, retrieval and AI processing where needed to provide the AI Features to a User who is authorised to access those Notes.',
      'The licence does not transfer ownership of your Notes to Notoloop and does not authorise Notoloop to sell your private, unlisted Notes to other Users. Notoloop will not use private Notes or identifiable AI conversations to train general-purpose foundation models unless it first obtains a separate, optional and informed opt-in consent.',
      'When you remove a listing or close your account, Notoloop may retain copies as necessary to honour completed purchases, resolve disputes, enforce these Terms, comply with legal duties, maintain security records or complete backup deletion cycles. Any licence needed to support a completed Buyer purchase survives only to the extent necessary to provide that purchase and comply with law.',
    ],
  },
  {
    id: 'buyer-licence',
    number: '12',
    group: 'Marketplace & Payments',
    title: 'Buyer licence and permitted use',
    paragraphs: [
      'When a Buyer purchases Notes, the Buyer receives a limited, non-exclusive, non-transferable, non-sublicensable licence for personal, non-commercial study and revision, unless a different licence is displayed at checkout.',
      'You may download, view, annotate and use purchased Notes for your own learning, subject to the displayed licence. You may not resell, redistribute, publicly post, share access credentials, remove rights notices, upload the content to another marketplace, or use it to train or build a competing dataset or commercial AI product without the rights holder’s permission.',
      'Access may be limited to the account used for purchase. Notoloop may apply reasonable download limits or technical controls to reduce piracy, fraud and unauthorised sharing.',
    ],
  },
  {
    id: 'pricing-payouts',
    number: '13',
    group: 'Marketplace & Payments',
    title: 'Pricing, payments, fees, taxes and payouts',
    paragraphs: [
      'Prices, applicable taxes, platform fees, currency, subscription terms, payout conditions and any transaction charges will be shown before the relevant transaction is confirmed. The checkout page and any Creator agreement form part of the transaction terms.',
      'Payments may be handled by a third-party payment provider or financial institution. Notoloop may receive transaction identifiers, payment status, amount, currency, payer details and limited payment-method information. Full card credentials should be handled by the payment provider and not stored by Notoloop unless a separately disclosed, compliant payment arrangement applies.',
      'Creators are responsible for providing accurate payout information and for their own tax, reporting and legal obligations. Notoloop may deduct disclosed platform commissions, gateway fees, refunds, chargebacks, withholding or other amounts that are lawfully applicable.',
      'Notoloop may delay or withhold a payout where reasonably necessary to investigate suspected fraud, copyright infringement, a refund request, chargeback, legal restriction or violation of these Terms. Any such action will be proportionate and reviewed without undue delay.',
    ],
  },
  {
    id: 'refunds',
    number: '14',
    group: 'Marketplace & Payments',
    title: 'Refunds, cancellations and digital delivery',
    paragraphs: [
      'Because Notes and other digital content may be delivered immediately, a change-of-mind refund may not be available once a Buyer has accessed or downloaded the content, except where required by law or where Notoloop’s published refund rules provide otherwise.',
      'A Buyer may request review where payment was duplicated, access was not delivered, the file is materially different from its description, the listing was fraudulent, the content was removed for a rights or safety reason, or the transaction was unauthorised. Notoloop may request relevant evidence and may contact the Creator or payment provider.',
    ],
  },
  {
    id: 'community-content',
    number: '15',
    group: 'Community, Safety & IP',
    title: 'User Content, profiles and community features',
    paragraphs: [
      'You are responsible for the User Content you submit, publish, share or send. Review your privacy and audience settings before posting. Content shared in a public listing, public profile, public group or public discussion may be visible to other Users and, where indexed, to visitors or search engines.',
      'Content shared in a private group or direct conversation should be treated as accessible to members of that group or conversation, and may be reviewed by authorised moderators or support staff to investigate abuse, legal obligations or safety issues. Do not assume that a recipient cannot copy, screenshot or redistribute content.',
      'Do not publish another person’s personal information, private messages, student records, grades, identity documents, photographs or contact details without a lawful basis and appropriate permission.',
    ],
  },
  {
    id: 'conduct',
    number: '16',
    group: 'Community, Safety & IP',
    title: 'Community conduct and moderation',
    bullets: [
      {
        text: 'Be respectful. Do not harass, threaten, bully, stalk, discriminate against, exploit, impersonate or intimidate another person.',
      },
      {
        text: 'Do not post sexual exploitation material, child sexual abuse material, sexual harassment, graphic violence, hateful content, illegal material, malware, scams or content that encourages self-harm or violence.',
      },
      {
        text: 'Do not spam, manipulate ratings, create fake engagement, scrape user data, distribute unsolicited advertising or solicit students for off-platform fraud.',
      },
      {
        text: 'Do not use group chats or messages to evade marketplace payment controls, pressure minors, solicit passwords or collect unnecessary personal information.',
      },
      {
        text: 'Notoloop may use user reports, automated detection and human review to investigate content. Moderation may result in warnings, content labels, removal, feature restrictions, account suspension or termination.',
      },
    ],
  },
  {
    id: 'ip-platform',
    number: '17',
    group: 'Community, Safety & IP',
    title: 'Intellectual property in the Platform',
    paragraphs: [
      'The Platform software, interface, branding, logos, design, source code, databases, compilations, documentation and other materials owned by or licensed to Notoloop are protected by intellectual-property laws. Except for the limited right to use the Services under these Terms, no ownership or broader licence is granted to you.',
      'You must not copy, modify, reverse engineer, decompile, scrape, frame, mirror, resell or create derivative services from the Platform except where such restriction is prohibited by mandatory law or Notoloop has given written permission.',
    ],
  },
  {
    id: 'copyright',
    number: '18',
    group: 'Community, Safety & IP',
    title: 'Copyright and other rights complaints',
    paragraphs: [
      'Notoloop respects intellectual-property rights and expects Users to do the same. If you believe a listing or other content infringes copyright, privacy, publicity or another legal right, send a notice to support@notoloop.com with: (a) your name and contact details; (b) identification of the protected work or right; (c) the exact URL or listing identifier; (d) a description of the alleged infringement; (e) evidence of your authority to act; and (f) a good-faith statement that the information is accurate.',
      'Notoloop may remove or restrict access to disputed content, notify the uploader, request additional information, preserve relevant records and take action against repeat infringers. A User may submit a counter-notice with permission or lawful use. Notoloop may restore content where appropriate after review, subject to applicable law and court or authority directions.',
      'Knowingly submitting a materially false or abusive notice may result in liability. This complaint process does not replace statutory remedies under the Copyright Act, 2023 or other applicable law.',
    ],
  },
  {
    id: 'third-party',
    number: '19',
    group: 'Operations & Security',
    title: 'Third-party services and external links',
    paragraphs: [
      'The Services may integrate with or link to third-party websites, AI providers, payment gateways, cloud services, authentication tools, communication providers and educational resources. Those services may have their own terms and privacy notices. Notoloop is not responsible for independent third-party services that it does not control, but remains responsible for its own legal obligations when it engages a processor to handle personal data on its behalf.',
      'You should review the relevant provider terms before using an external service or leaving the Platform.',
    ],
  },
  {
    id: 'service-quality',
    number: '20',
    group: 'Operations & Security',
    title: 'Service quality, maintenance and support',
    paragraphs: [
      'Notoloop will use commercially reasonable efforts to operate the Platform with appropriate reliability, security, support and content-delivery practices. The Platform may be unavailable or degraded because of planned maintenance, emergency maintenance, network or cloud-provider failures, cyber incidents, third-party outages, power failures, force majeure events or circumstances outside Notoloop’s reasonable control.',
      'Notoloop will use reasonable efforts to provide advance notice of planned material maintenance and to restore affected services as soon as reasonably practicable. Notoloop may publish a status notice or send an in-product message when a significant disruption occurs.',
      'Support channels and help options are available via support@notoloop.com. Target response times (such as initial acknowledgement of critical security reports within one business day, payment issues within two business days, and general enquiries within three business days) serve as operational response targets rather than guaranteed resolution times.',
      'Any uptime or service-level guarantee applies only if it is expressly included in a separate written service-level agreement or paid institutional plan.',
    ],
  },
  {
    id: 'acceptable-tech',
    number: '21',
    group: 'Operations & Security',
    title: 'Security and acceptable use of technology',
    bullets: [
      {
        text: 'Do not attempt unauthorised access, interfere with infrastructure, probe or scan systems without permission, bypass security controls or introduce malicious code.',
      },
      {
        text: 'Do not use bots, scripts or automated collection to scrape Notes, profiles, messages, learning records or marketplace listings without written authorisation.',
      },
      {
        text: 'Do not use the Platform to train an external AI model or build a competing dataset from content, except where the rights holder has expressly authorised that use.',
      },
      {
        text: 'Notoloop may monitor service activity, rate-limit access, deploy anti-abuse controls and preserve security logs for the purposes described in the Privacy Policy.',
      },
    ],
  },
  {
    id: 'termination',
    number: '22',
    group: 'Operations & Security',
    title: 'Suspension and termination',
    paragraphs: [
      'You may stop using Notoloop at any time and request account closure through your account settings or support@notoloop.com. Account closure may not immediately delete records that Notoloop must retain for completed transactions, legal compliance, dispute resolution, security or backup processes.',
      'Notoloop may restrict, suspend or terminate an account where it reasonably believes that a User has breached these Terms, created a safety or security risk, infringed rights, engaged in fraud, failed verification, failed to pay an amount due, or where required by law or a competent authority.',
      'Where practicable, Notoloop will provide notice and an opportunity to address the issue. Immediate action may be taken where necessary to protect Users, prevent harm, preserve evidence, comply with law or stop ongoing abuse. A User may appeal a restriction by contacting support@notoloop.com.',
      'On termination, the User’s right to access the Services ends. Sections relating to content licences necessary for completed purchases, intellectual property, payment obligations, disclaimers, liability, indemnity, disputes and provisions that by their nature should survive will continue to apply.',
    ],
  },
  {
    id: 'disclaimers',
    number: '23',
    group: 'Legal Terms',
    title: 'Disclaimers',
    paragraphs: [
      'To the maximum extent permitted by law, the Platform and AI Features are provided on an "as available" basis. Notoloop does not warrant that the Services will be uninterrupted, error-free, compatible with every device, completely secure or suitable for every learning objective.',
      'Notoloop does not warrant the accuracy, originality, completeness, legality or academic value of User Content uploaded by independent Users. Users should verify course requirements, facts and citations before relying on Notes or AI outputs.',
      'Nothing in these Terms excludes a warranty, consumer right, duty or liability that cannot lawfully be excluded or limited.',
    ],
  },
  {
    id: 'liability',
    number: '24',
    group: 'Legal Terms',
    title: 'Limitation of liability',
    paragraphs: [
      'To the maximum extent permitted by applicable law, Notoloop will not be liable for indirect, incidental, special, exemplary or consequential loss, loss of profits, goodwill, opportunity, anticipated savings, data or reputation arising from use of the Platform, except where such exclusion is prohibited by law.',
      'To the maximum extent permitted by law, Notoloop’s aggregate liability for a claim relating to a paid Service will not exceed the amount paid by you to Notoloop for the affected Service during the twelve months immediately before the event giving rise to the claim. For a free Service, liability is limited to the maximum extent permitted by applicable law.',
      'The exclusions and caps above do not apply to liability that cannot lawfully be limited, including as applicable fraud, wilful misconduct, death or personal injury caused by negligence, infringement of non-excludable statutory rights, or mandatory data-protection remedies.',
    ],
  },
  {
    id: 'indemnity',
    number: '25',
    group: 'Legal Terms',
    title: 'Indemnity',
    paragraphs: [
      'You agree to reimburse and hold harmless Notoloop and its personnel against third-party claims, losses, liabilities and reasonable legal costs arising from your unlawful User Content, infringement of another person’s rights, misuse of the Services or material breach of these Terms. This indemnity applies only to the extent permitted by law and does not require you to indemnify Notoloop for losses resulting from Notoloop’s own breach, negligence, wilful misconduct or unlawful conduct.',
    ],
  },
  {
    id: 'governing-law',
    number: '26',
    group: 'Legal Terms',
    title: 'Complaints, governing law and disputes',
    paragraphs: [
      'If you have a complaint, first contact support@notoloop.com and provide your account email, order or listing reference, a description of the issue and the remedy requested. Notoloop will acknowledge and review the complaint under its published support process.',
      'These Terms are governed by the laws of Bangladesh, without depriving a consumer of any mandatory protection that applies in the consumer’s country of residence. Subject to non-waivable consumer rights and statutory complaint routes, disputes will be submitted to the competent courts of Bangladesh at Dhaka.',
      'Nothing in this clause prevents a User from approaching a regulator, consumer authority, data protection authority or court where the law permits.',
    ],
  },
  {
    id: 'changes',
    number: '27',
    group: 'Legal Terms',
    title: 'Changes to these Terms',
    paragraphs: [
      'Notoloop may update these Terms to reflect new features, legal requirements, security practices or business operations. The current version and effective date will be posted on the Platform. Where material changes are requested, Notoloop will provide reasonable advance notice through the website, email or an in-product notice where practicable.',
      'Where a change requires consent, Notoloop will request consent before applying it. Continued use after the effective date may constitute acceptance only where permitted by applicable law. If you do not agree to a material change, you may stop using the affected Service and close your account, subject to outstanding obligations.',
    ],
  },
  {
    id: 'general',
    number: '28',
    group: 'Legal Terms',
    title: 'General provisions and contact',
    paragraphs: [
      'If a provision of these Terms is invalid or unenforceable, the remaining provisions will remain in effect. Notoloop’s failure to enforce a provision is not a waiver. You may not transfer your account or rights under these Terms without Notoloop’s written consent. Notoloop may transfer its rights and obligations as part of a lawful corporate restructuring, merger or transfer of the Services, subject to applicable privacy law and notice requirements.',
      'These Terms, the Privacy Policy, checkout terms and any applicable Creator or institutional agreement form the agreement relating to the Services. If there is a conflict, mandatory law prevails; a specific paid-service or Creator agreement prevails only for the subject it expressly governs.',
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalDocumentShell
      activeDoc="terms"
      title="Terms of Service"
      subtitle="These Terms explain how Notoloop works — including sharing and buying study notes, using the AI Study Tutor responsibly, creator payouts, and community safety."
      effectiveDate="6 December 2026"
      operatorLine="Dynabizz Technologies · Reg. TRAD/DNCC/003991/2025 · Dhaka"
      plainEnglishTitle="The short version — what matters most"
      plainEnglishPoints={PLAIN_ENGLISH_SUMMARY}
      searchPlaceholder='Search terms (e.g. "refund", "AI Tutor", "payout")'
      sections={TERMS_SECTIONS}
    />
  );
}
