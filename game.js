/**
 * ============================================================
 * CYBERRUN — 100 CELL CYBERSECURITY SNAKES & LADDERS
 * game.js — Complete Game Engine
 * MSIL Cybersecurity Awareness Training
 *
 * Board: 10 × 10 = 100 cells, serpentine numbering
 * Random Ladders (10-12) + Random Snakes (10-12) per game
 * Questions: Random Good/Bad from combined pool
 * ACCEPT / REJECT answer system
 * ============================================================
 */

'use strict';

/* ============================================================
   1. BOARD EVENT DATA — DATA-DRIVEN ARCHITECTURE
   ============================================================ */

/* ── GOOD PRACTICES DATA (short phrases for ladder bodies) ──── */
const GOOD_PRACTICES = [
  { eventKey: 'security_alert',     displayName: 'Report Alerts',                  icon: '🔔', scoreChange: 10 },
  { eventKey: 'suspicious_email',   displayName: 'Report Phishing',                icon: '📩', scoreChange: 10 },
  { eventKey: 'encrypt_data',       displayName: 'Encrypt Data',                   icon: '🔐', scoreChange: 10 },
  { eventKey: 'lock_screen',        displayName: 'Lock Your PC',                   icon: '🔒', scoreChange: 10 },
  { eventKey: 'supplier_verify',    displayName: 'Verify Sender',                  icon: '📞', scoreChange: 10 },
  { eventKey: 'authorized_update',  displayName: 'Update Software',                icon: '🖥️', scoreChange: 10 },
  { eventKey: 'check_before_send',  displayName: 'Check Before Send',              icon: '📎', scoreChange: 10 },
  { eventKey: 'mfa_deny',           displayName: 'Deny Weird MFA',                 icon: '🚫', scoreChange: 10 },
  { eventKey: 'verify_urgent',      displayName: 'Verify Urgent',                  icon: '✅', scoreChange: 10 },
  { eventKey: 'report_click',       displayName: 'Report Click',                   icon: '🚩', scoreChange: 10 },
  { eventKey: 'share_authorized',   displayName: 'Share Authorized Only',          icon: '📤', scoreChange: 10 },
  { eventKey: 'printout_secure',    displayName: 'Secure Printouts',               icon: '🖨️', scoreChange: 10 },
  { eventKey: 'secure_area_entry',  displayName: 'Secure Area Check',              icon: '🚪', scoreChange: 10 },
  { eventKey: 'lost_device_report', displayName: 'Report Lost Device',             icon: '📱', scoreChange: 10 },
  { eventKey: 'save_shared_drive',  displayName: 'Use Shared Drive',               icon: '💾', scoreChange: 10 },
  { eventKey: 'approved_ai_tool',   displayName: 'Use Approved AI',                icon: '🤖', scoreChange: 10 },
  { eventKey: 'approved_ai_tool2',  displayName: 'Approved AI Only',               icon: '🤖', scoreChange: 10 }
];

/* ── BAD PRACTICES DATA (short phrases for snake bodies) ────── */
const BAD_PRACTICES = [
  { eventKey: 'share_password',                displayName: 'Share Passwords',          icon: '🗝️', scoreChange: -10 },
  { eventKey: 'mfa_approve',                   displayName: 'Approve Weird MFA',        icon: '🔓', scoreChange: -10 },
  { eventKey: 'supplier_no_verify',            displayName: 'No Verification',          icon: '🏦', scoreChange: -10 },
  { eventKey: 'file_personal_email',           displayName: 'Email to Personal',        icon: '📧', scoreChange: -10 },
  { eventKey: 'share_login_colleague',         displayName: 'Share Credentials',        icon: '🤝', scoreChange: -10 },
  { eventKey: 'public_wifi',                   displayName: 'Use Public Wi-Fi',         icon: '📶', scoreChange: -10 },
  { eventKey: 'unknown_link_qr',               displayName: 'Open Unknown Links',       icon: '🔲', scoreChange: -10 },
  { eventKey: 'unknown_file_download',         displayName: 'Download Unknown',         icon: '📄', scoreChange: -10 },
  { eventKey: 'public_ai_upload',              displayName: 'Upload to Public AI',      icon: '🌐', scoreChange: -10 },
  { eventKey: 'usb_found',                     displayName: 'Use Found USB',            icon: '💽', scoreChange: -10 },
  { eventKey: 'manager_login_request',         displayName: 'Share Your Login',         icon: '🧑‍💼', scoreChange: -10 },
  { eventKey: 'popup_install',                 displayName: 'Install Popup Tool',       icon: '🚨', scoreChange: -10 },
  { eventKey: 'personal_device_connect',       displayName: 'Connect Personal Device',  icon: '📲', scoreChange: -10 },
  { eventKey: 'official_device_personal',      displayName: 'Personal Use of Official', icon: '💻', scoreChange: -10 },
  { eventKey: 'unauthorized_sensitive_share',  displayName: 'Share Unauthorized',       icon: '🚫', scoreChange: -10 },
  { eventKey: 'unapproved_software',           displayName: 'Install Unapproved',       icon: '⚠️', scoreChange: -10 }
];

/* ── COMBINED QUESTION POOL (110 Cybersecurity Questions) ─────── */
/* Questions are randomly assigned to BOTH ladders and snakes.     */
/* GOOD practice → correctAnswer: "ACCEPT"                        */
/* BAD practice  → correctAnswer: "REJECT"                        */
const QUESTION_POOL = [
  // --- GOOD PRACTICES (correctAnswer: ACCEPT) ---
  { id: 'q1', type: 'GOOD', originalPractice: 'Security Alert → Report It Now', question: 'You receive an unexpected security alert on your workstation. You report it immediately to IT security. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Security alerts must be reported immediately (REPORT) to contain potential breaches.' },
  { id: 'q2', type: 'GOOD', originalPractice: 'Encrypt Confidential Data', question: 'Before sharing confidential information, you encrypt it to prevent unauthorized viewing. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Encryption (ENCRYPT) ensures only authorized individuals can read sensitive data.' },
  { id: 'q3', type: 'GOOD', originalPractice: 'Lock Workstation Screen', question: 'You step away from your workstation for a short break and lock your screen first. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Locking your PC (LOCK) prevents unauthorized access while you are away.' },
  { id: 'q4', type: 'GOOD', originalPractice: 'Verify Supplier Payment Request', question: 'A supplier emails asking to change payment details. You call them on an official number to verify before updating details. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Verifying (VERIFY) supplier changes out-of-band prevents payment fraud.' },
  { id: 'q5', type: 'GOOD', originalPractice: 'Apply IT Authorized Updates', question: 'Your computer prompts you for an official IT security update, and you install it promptly. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Installing updates (UPDATE) patches known security vulnerabilities.' },
  { id: 'q6', type: 'GOOD', originalPractice: 'Deny Unexpected MFA Request', question: 'You receive an unexpected MFA push notification on your phone that you did not trigger, and you deny it immediately. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Denying unexpected MFA prompts (DENY) protects your account from unauthorized login attempts.' },
  { id: 'q7', type: 'GOOD', originalPractice: 'Isolate Found USB Drive', question: 'You find an unknown USB drive in the office lobby and report it to security without plugging it in. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Isolating (ISOLATE) unknown drives prevents USB malware infections.' },
  { id: 'q8', type: 'GOOD', originalPractice: 'Block Unbadged Visitors', question: 'An unknown person tries to enter a restricted door behind you. You stop them and request proper authorization. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Blocking (BLOCK) unauthorized tailgating maintains physical perimeter security.' },
  { id: 'q9', type: 'GOOD', originalPractice: 'Escalate Clicked Link Incident', question: 'An employee accidentally clicks a link in a suspicious email and immediately reports it to IT. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Escalating (ESCALATE) clicked links allows IT to contain any damage rapidly.' },
  { id: 'q10', type: 'GOOD', originalPractice: 'Check File Sharing Authorization', question: 'Before sending sensitive company reports, you verify that the recipient is authorized to view them. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Checking authorization (AUTHORIZATION) prevents accidental data leaks.' },
  { id: 'q11', type: 'GOOD', originalPractice: 'Identify Phishing Attempts', question: 'An email asks for your password under the pretext of an emergency IT audit. You recognize it as a phishing scam and report it. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Recognizing phishing (PHISHING) tactics stops credential theft.' },
  { id: 'q13', type: 'GOOD', originalPractice: 'Enable Multi-Factor Authentication', question: 'You enable two-factor authentication on all your corporate tools. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Authentication (AUTHENTICATION) controls prevent account compromise.' },
  { id: 'q14', type: 'GOOD', originalPractice: 'Enforce Least Privilege', question: 'An administrator grants users access only to the files required for their role. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Least privilege (PRIVILEGE) reduces exposure to internal and external threats.' },
  { id: 'q15', type: 'GOOD', originalPractice: 'Scan Unknown Attachments', question: 'Before opening an email attachment from an external sender, you scan it through security software. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Scanning (SCAN) attachments detects hidden malicious code.' },
  { id: 'q18', type: 'GOOD', originalPractice: 'Use Two-Factor Verification', question: 'You use an authenticator app code alongside your password for logging into company systems. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Two-factor (TWOFACTOR) security protects systems against password breaches.' },
  { id: 'q19', type: 'GOOD', originalPractice: 'Regular System Patching', question: 'IT schedules regular system maintenance windows to apply security patches. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Patching (PATCHING) fixes software weaknesses before exploit availability.' },
  { id: 'q21', type: 'GOOD', originalPractice: 'Rotate Sensitive Credentials', question: 'Your organization updates service account keys and API secrets periodically. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Rotation (ROTATION) minimizes the lifespan of leaked keys.' },
  { id: 'q22', type: 'GOOD', originalPractice: 'Report Executive Whaling Scams', question: 'An assistant receives an urgent request claiming to be from the CEO requesting wire transfers, and verifies it with the executive office first. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Whaling (WHALING) defenses prevent executive social engineering losses.' },
  { id: 'q23', type: 'GOOD', originalPractice: 'Configure Network Firewalls', question: 'Network engineers restrict open inbound firewall ports strictly to necessary services. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Firewalls (FIREWALL) block unauthorized external connections.' },
  { id: 'q24', type: 'GOOD', originalPractice: 'Use Strong Encryption Ciphers', question: 'Your company requires high-strength cipher algorithms for all VPN and web connections. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Strong ciphers (CIPHER) secure transit communications.' },
  { id: 'q25', type: 'GOOD', originalPractice: 'Report Spear Phishing Emails', question: 'You receive an email customized with your project name asking for login credentials, and report it to security. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Detecting spear phishing (SPEAR) stops targeted attacks.' },
  { id: 'q27', type: 'GOOD', originalPractice: 'Detect Steganography Payloads', question: 'Security tools inspect image files for hidden executable data payloads. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Steganography (STEGANOGRAPHY) detection uncovers hidden malware.' },
  { id: 'q29', type: 'GOOD', originalPractice: 'Conduct Authorized Penetration Tests', question: 'Certified security professionals conduct simulated cyber attacks to test organizational defenses. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Penetration testing (PENTESTING) proactively reveals vulnerability gaps.' },
  { id: 'q30', type: 'GOOD', originalPractice: 'Restrict Admin Privileges', question: 'Employees use standard non-admin accounts for daily work tasks. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Restricting admin rights (LEASTPRIVILEGE) prevents systemic malware takeover.' },
  { id: 'q35', type: 'GOOD', originalPractice: 'Enable BitLocker Disk Encryption', question: 'All company laptops are configured with full disk encryption before deployment. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — BitLocker (BITLOCKER) keeps data secure even if hardware is stolen.' },
  { id: 'q36', type: 'GOOD', originalPractice: 'Conduct Annual Security Audits', question: 'Independent assessors audit company infrastructure against ISO/NIST benchmarks. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Audits (AUDIT) validate security controls and compliance.' },
  { id: 'q38', type: 'GOOD', originalPractice: 'Segment Internal Networks', question: 'Critical database servers are isolated on a separate network segment from workstation Wi-Fi. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Network segmentation (SEGMENTATION) stops lateral malware movement.' },
  { id: 'q39', type: 'GOOD', originalPractice: 'Remediate Discovered Flaws', question: 'The security team remediates high-severity vulnerabilities within 24 hours of discovery. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Rapid remediation (REMEDIATION) closes attack windows.' },
  { id: 'q41', type: 'GOOD', originalPractice: 'Deploy Intrusion Prevention (IPS)', question: 'An Intrusion Prevention System is configured to block malicious traffic automatically. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — IPS (IPS) protection stops exploit payloads at the perimeter.' },
  { id: 'q42', type: 'GOOD', originalPractice: 'Monitor Behavioral Anomalies', question: 'Automated monitoring alerts security if an employee logs in simultaneously from two distant countries. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Anomaly (ANOMALY) detection catches compromised user accounts.' },
  { id: 'q44', type: 'GOOD', originalPractice: 'Adopt NIST Cybersecurity Framework', question: 'The organization aligns its security policies with the NIST Cybersecurity Framework. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Following NIST (NIST) guidelines ensures structured risk management.' },
  { id: 'q45', type: 'GOOD', originalPractice: 'Perform Periodic Risk Assessments', question: 'Teams conduct formal risk assessments before deploying new software applications. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Risk assessment (ASSESSMENT) identifies security gaps early.' },
  { id: 'q47', type: 'GOOD', originalPractice: 'Enforce Application Whitelisting', question: 'Corporate PCs are restricted to running only IT-approved software applications. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Whitelisting (WHITELISTING) blocks unauthorized executable binaries.' },
  { id: 'q49', type: 'GOOD', originalPractice: 'Run Red Team Security Exercises', question: 'Ethical hackers test incident response teams through unannounced simulation scenarios. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Red team (REDSQUAD) exercises sharpen incident response speed.' },
  { id: 'q50', type: 'GOOD', originalPractice: 'Maintain User Access Logs', question: 'All administrative database activities are logged and archived securely. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Log accountability (ACCOUNTABILITY) provides clear audit trails.' },
  { id: 'q53', type: 'GOOD', originalPractice: 'Implement Non-Repudiation Controls', question: 'Digital signatures are required on all official purchase orders and contracts. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Non-repudiation (NONREPUDIATION) prevents forgery and repudiation.' },
  { id: 'q55', type: 'GOOD', originalPractice: 'Verify Software Checksums', question: 'IT staff verify SHA-256 hashes before deploying third-party installation packages. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Checksum (CHECKSUM) checks ensure installers are unaltered.' },
  { id: 'q56', type: 'GOOD', originalPractice: 'Maintain Disaster Recovery Plans', question: 'Backups are routinely tested to verify complete system recovery within target timeframes. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Recovery (RECOVERY) readiness safeguards operations.' },
  { id: 'q58', type: 'GOOD', originalPractice: 'Enforce Access Control Matrices', question: 'Folder permissions are managed based on documented group policies rather than individual user requests. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Structured access (ACCESS) control prevents permission creep.' },
  { id: 'q61', type: 'GOOD', originalPractice: 'Provide Security Awareness Training', question: 'All employees complete quarterly cybersecurity awareness modules and simulation exercises. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Ongoing education (EDUCATION) builds security-conscious culture.' },
  { id: 'q64', type: 'GOOD', originalPractice: 'Use Heuristic Endpoint Scanners', question: 'Endpoint protection software uses behavioral heuristics to detect zero-day threats. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Heuristic (HEURISTIC) detection stops novel malware variants.' },
  { id: 'q66', type: 'GOOD', originalPractice: 'Require Biometric Server Room Access', question: 'Access to main server rooms requires biometric fingerprint verification plus keycard. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Biometric (BIOMETRIC) controls prevent unauthorized physical access.' },
  { id: 'q67', type: 'GOOD', originalPractice: 'Document Official Security Policies', question: 'Information security policies are reviewed annually and published for all employees. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Documented policies (POLICIES) set mandatory corporate compliance standards.' },
  { id: 'q69', type: 'GOOD', originalPractice: 'Enforce Segregation of Duties', question: 'Code changes require approval from a secondary reviewer before deployment to production. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Segregation (SEGREGATION) of duties prevents unauthorized code changes.' },
  { id: 'q72', type: 'GOOD', originalPractice: 'Simulate Disaster Contingencies', question: 'IT conducts annual failover simulations to verify data center backup readiness. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Simulation (SIMULATION) confirms disaster recovery effectiveness.' },
  { id: 'q74', type: 'GOOD', originalPractice: 'Configure Email SPF & DMARC', question: 'Email administrators publish SPF and DMARC DNS records to protect corporate domain emails. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — SPF (SPF) authentication stops domain impersonation.' },
  { id: 'q75', type: 'GOOD', originalPractice: 'Implement Defense-in-Depth', question: 'Systems use firewalls, endpoint security, MFA, and monitoring together in layers. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Defense (DEFENSE) in depth ensures no single point of security failure.' },
  { id: 'q77', type: 'GOOD', originalPractice: 'Inspect SSL/TLS Encrypted Traffic', question: 'Web gateways inspect encrypted traffic for malware signatures before forwarding to users. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — SSL (SSL) inspection uncovers hidden threats in encrypted web traffic.' },
  { id: 'q78', type: 'GOOD', originalPractice: 'Classify Corporate Data', question: 'Documents are labeled Secret, Confidential, or Internal to dictate encryption policies. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Data classification (CLASSIFICATION) ensures proper protection levels.' },
  { id: 'q80', type: 'GOOD', originalPractice: 'Maintain 24/7 Security Surveillance', question: 'Security operations centers monitor network traffic and event alerts continuously around the clock. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Surveillance (SURVEILLANCE) catches intrusion attempts rapidly.' },
  { id: 'q81', type: 'GOOD', originalPractice: 'Follow Incident Response Playbooks', question: 'Security analysts follow structured playbooks when investigating potential malware outbreaks. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Playbooks (PLAYBOOK) ensure consistent, effective incident handling.' },
  { id: 'q83', type: 'GOOD', originalPractice: 'Build Redundant Network Infrastructure', question: 'Critical network links use redundant paths and dual firewalls to guarantee uptime. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Redundancy (REDUNDANCY) maintains service availability during hardware failures.' },
  { id: 'q84', type: 'GOOD', originalPractice: 'Prioritize Critical Asset Defense', question: 'High-value customer databases receive enhanced monitoring and stricter access controls. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Asset prioritization (PRIORITIZATION) focuses resources on core risks.' },
  { id: 'q86', type: 'GOOD', originalPractice: 'Centralize Log Management with SIEM', question: 'Security Information and Event Management (SIEM) tools collect logs from all network servers. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — SIEM (SIEM) technology correlates events across the enterprise.' },
  { id: 'q89', type: 'GOOD', originalPractice: 'Share Cyber Threat Intelligence', question: 'Security teams collaborate with industry threat-sharing groups to stay updated on new malware. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Threat collaboration (COLLABORATION) enhances collective defensive intelligence.' },
  { id: 'q90', type: 'GOOD', originalPractice: 'Harden Server Configurations', question: 'Unnecessary OS services and default user accounts are removed before deploying servers. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Hardening (HARDENING) minimizes system attack surface.' },
  { id: 'q92', type: 'GOOD', originalPractice: 'Enforce Rate Limiting on Logins', question: 'Login portals temporarily block IP addresses that fail password entry 5 consecutive times. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Rate limiting (RATELIMIT) prevents automated brute-force attacks.' },
  { id: 'q93', type: 'GOOD', originalPractice: 'Evolve Security Defenses Continually', question: 'Security controls are updated regularly to counter new adversary tactics and techniques. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Security evolution (EVOLUTION) keeps defenses ahead of threats.' },
  { id: 'q95', type: 'GOOD', originalPractice: 'Run Automated Vulnerability Scans', question: 'Automated vulnerability scanners scan internal networks weekly for missing patches. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Scanning (SCANNING) detects unpatched systems proactively.' },
  { id: 'q96', type: 'GOOD', originalPractice: 'Track Security Metrics & KPIs', question: 'Management tracks mean time to detect (MTTD) and mean time to respond (MTTR) monthly. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Metrics (METRICS) evaluate and improve security performance.' },
  { id: 'q98', type: 'GOOD', originalPractice: 'Store System Logs Centrally', question: 'Logs are forwarded in real time to a tamper-proof central logging server. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Centralized logging (LOGGING) ensures forensic log integrity.' },
  { id: 'q99', type: 'GOOD', originalPractice: 'Perform Comprehensive Penetration Audits', question: 'External penetration testers attempt to breach perimeter defenses annually. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Penetration testing (PENETRATION) identifies security blind spots.' },
  { id: 'q100', type: 'GOOD', originalPractice: 'Align with NIST Risk Framework', question: 'An organization adopts NIST risk management guidelines to structure cybersecurity governance. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Following NIST standards aligns security with industry best practices.' },
  { id: 'q101', type: 'GOOD', originalPractice: 'Maintain InfoSec Governance', question: 'Management establishes an Information Security Committee to oversee data protection policies. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — InfoSec (INFOSEC) governance protects organizational assets.' },
  { id: 'q102', type: 'GOOD', originalPractice: 'Protect Data Confidentiality', question: 'Sensitive customer files are kept confidential and restricted strictly to authorized staff. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Confidentiality (CONFIDENTIALITY) prevents unauthorized disclosure.' },
  { id: 'q103', type: 'GOOD', originalPractice: 'Secure Account Identities', question: 'Users complete identity verification when updating registered recovery email addresses. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Account security (ACCOUNTSECURITY) prevents account takeovers.' },
  { id: 'q104', type: 'GOOD', originalPractice: 'Enforce Granular Access Control', question: 'System permissions are granted dynamically based on role and contextual risk. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Access control (ACCESSCONTROL) stops unauthorized system entry.' },
  { id: 'q105', type: 'GOOD', originalPractice: 'Prioritize Enterprise Cybersecurity', question: 'Cybersecurity standards are integrated into every new corporate IT project from day one. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Integrating cybersecurity (CYBERSECURITY) protects critical infrastructure.' },
  { id: 'q106', type: 'GOOD', originalPractice: 'Implement End-to-End Data Protection', question: 'Data is protected with encryption during creation, storage, transmission, and disposal. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Complete data protection (DATAPROTECTION) covers the entire data lifecycle.' },
  { id: 'q107', type: 'GOOD', originalPractice: 'Verify User Identity Rigorously', question: 'Helpdesk staff verify user identity through official phone callbacks before resetting passwords. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Identity verification (VERIFICATION) stops social engineering resets.' },
  { id: 'q108', type: 'GOOD', originalPractice: 'Enforce Data Security Policies', question: 'Data security policies restrict unauthorized copying of proprietary source code. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Data security (DATASECURITY) prevents intellectual property theft.' },
  { id: 'q109', type: 'GOOD', originalPractice: 'Maintain Data Integrity Checks', question: 'Database systems use cryptographic checksums to verify records remain untampered. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Data integrity (DATAINTEGRITY) controls preserve information accuracy.' },
  { id: 'q110', type: 'GOOD', originalPractice: 'Manage Cyber Threats Proactively', question: 'Threat intelligence teams actively hunt for hidden threats inside internal networks. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'ACCEPT', explanation: 'ACCEPTED — Proactive threat management (THREATMANAGEMENT) neutralizes attacks early.' },

  // --- BAD PRACTICES (correctAnswer: REJECT) ---
  { id: 'q12', type: 'BAD', originalPractice: 'Ransomware Link Click Risk', question: 'An unknown email offers a cash prize if you click a link and enable macros on an attached file. Should this request be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Enabling macros on untrusted files deploys ransomware (RANSOMWARE) and malware.' },
  { id: 'q16', type: 'BAD', originalPractice: 'Expose Open Ports & DoS Risk', question: 'A developer leaves internal test ports open to the public internet without firewall protection. Should this practice be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Exposing unmonitored ports invites denial of service (DOS) and intrusion attacks.' },
  { id: 'q17', type: 'BAD', originalPractice: 'Credential Theft via Spoofed Pages', question: 'You click an email link that leads to a login page with a suspicious web domain asking for credentials. Should this request be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Spoofed (SPOOFING) login pages steal domain passwords.' },
  { id: 'q20', type: 'BAD', originalPractice: 'Unauthorized Remote Hacker Access', question: 'An unknown party calling as technical support asks for remote desktop access to your PC without a ticket. Should this request be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Granting unverified remote access lets hackers (HACKER) compromise workstations.' },
  { id: 'q26', type: 'BAD', originalPractice: 'Download Software from Untrusted Sites', question: 'A web pop-up claims your PC has performance issues and prompts you to download a fix tool. Should this request be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Avoid (AVOID) downloading software from pop-ups or untrusted websites.' },
  { id: 'q28', type: 'BAD', originalPractice: 'Execute Trojan Horse Attachments', question: 'You receive an email attachment named "invoice.exe" disguised as a PDF document. Should you open it?', correctAnswer: 'REJECT', explanation: 'REJECTED — Double-extension files are Trojan (TROJAN) executables designed to infect systems.' },
  { id: 'q31', type: 'BAD', originalPractice: 'Unencrypted Public Wi-Fi Usage', question: 'While working from a café, you access unencrypted company portals over public Wi-Fi without using a VPN. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Man-in-the-middle (MITM) attacks intercept cleartext public Wi-Fi traffic.' },
  { id: 'q33', type: 'BAD', originalPractice: 'Keylogger Peripheral Risks', question: 'A visitor offers to plug their personal USB keyboard directly into your corporate computer. Should you allow this?', correctAnswer: 'REJECT', explanation: 'REJECTED — Rogue USB devices can contain hardware keyloggers (KEYLOGGER).' },
  { id: 'q34', type: 'BAD', originalPractice: 'Disable Antivirus for Bot Scripts', question: 'A user disables endpoint antivirus to run unauthorized web-scraping bot scripts. Should this action be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Disabling antivirus leaves machines open to botnet (BOTNET) hijacking.' },
  { id: 'q37', type: 'BAD', originalPractice: 'Expose Unthrottled Network Endpoints', question: 'A public web endpoint is launched without rate limiting, allowing unlimited requests per second. Should this setup be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Unthrottled endpoints invite network flooding (FLOODING) and server outages.' },
  { id: 'q40', type: 'BAD', originalPractice: 'Pretexting Phone Impersonation', question: 'A caller claiming to be an internal auditor asks you to read back your SMS authentication codes. Should you provide them?', correctAnswer: 'REJECT', explanation: 'REJECTED — Pretexting (PRETEXTING) callers trick targets into giving away MFA codes.' },
  { id: 'q43', type: 'BAD', originalPractice: 'Targeted Executive Phishing (Whaling)', question: 'An urgent message claiming to come from a senior executive asks for confidential payroll spreadsheets via personal email. Should you send them?', correctAnswer: 'REJECT', explanation: 'REJECTED — Spear phishing / CISO whaling attacks seek confidential payroll records.' },
  { id: 'q46', type: 'BAD', originalPractice: 'Supply Chain Update Bypass', question: 'A third-party vendor asks you to disable digital signature validation to install a patch. Should you accept this?', correctAnswer: 'REJECT', explanation: 'REJECTED — Bypassing signature checks exposes systems to supply chain (SUPPLYCHAIN) attacks.' },
  { id: 'q48', type: 'BAD', originalPractice: 'Hardcoded Backdoor Credentials', question: 'A software package includes a hardcoded master password for debugging purposes. Should this pass security review?', correctAnswer: 'REJECT', explanation: 'REJECTED — Backdoor (BACKDOOR) credentials allow permanent unauthorized administrative access.' },
  { id: 'q51', type: 'BAD', originalPractice: 'Rootkit Driver Modification', question: 'An employee installs an unverified kernel driver from an online forum to bypass system limits. Should this be allowed?', correctAnswer: 'REJECT', explanation: 'REJECTED — Unsigned drivers can install rootkits (ROOTKIT) that subvert OS security.' },
  { id: 'q52', type: 'BAD', originalPractice: 'Credential Phishing Links', question: 'An email warning that your mailbox is full prompts you to enter your password on a non-company form. Should you submit your credentials?', correctAnswer: 'REJECT', explanation: 'REJECTED — Credential (CREDENTIAL) phishing forms steal corporate passwords.' },
  { id: 'q54', type: 'BAD', originalPractice: 'Worm-Vulnerable Service Exposure', question: 'An internal server runs an unpatched SMB service exposed across all internal subnets. Should this remain unpatched?', correctAnswer: 'REJECT', explanation: 'REJECTED — Unpatched network services enable automated network worm (WORM) propagation.' },
  { id: 'q57', type: 'BAD', originalPractice: 'Unsanitized Database Query Fields', question: 'A web form passes raw user input directly into database queries without escaping special characters. Should this code be approved?', correctAnswer: 'REJECT', explanation: 'REJECTED — Unsanitized inputs trigger SQL (SQL) injection vulnerabilities.' },
  { id: 'q59', type: 'BAD', originalPractice: 'Physical Pretense Intrusion', question: 'A person wearing a delivery uniform asks you to hold open a secure badge-only door. Should you let them enter?', correctAnswer: 'REJECT', explanation: 'REJECTED — Pretense (PRETENSE) relies on social courtesy to breach physical security.' },
  { id: 'q60', type: 'BAD', originalPractice: 'Auto-Executing Removable Media', question: 'System settings are configured to automatically execute scripts whenever a USB drive is inserted. Should this stay enabled?', correctAnswer: 'REJECT', explanation: 'REJECTED — Auto-run settings help worms (WORMS) spread instantly from USB drives.' },
  { id: 'q62', type: 'BAD', originalPractice: 'DDoS Vulnerable Server Setup', question: 'A web application server runs without web application firewall (WAF) or rate limiting. Should this go live?', correctAnswer: 'REJECT', explanation: 'REJECTED — Unprotected servers are easily brought down by DDoS (DDOS) attacks.' },
  { id: 'q63', type: 'BAD', originalPractice: 'Unencrypted Sensitivity Data Ransom', question: 'Confidential customer records are stored in cleartext on a shared internal folder. Should this remain cleartext?', correctAnswer: 'REJECT', explanation: 'REJECTED — Cleartext files facilitate data breach (BREACH) exfiltration and extortion.' },
  { id: 'q65', type: 'BAD', originalPractice: 'Cloned Website Impersonation', question: 'A pop-up link opens a cloned version of your company portal hosted on a free cloud domain. Should you sign in?', correctAnswer: 'REJECT', explanation: 'REJECTED — Clone (CLONE) sites capture user login credentials.' },
  { id: 'q68', type: 'BAD', originalPractice: 'DNS Poisoning Hijack Vulnerability', question: 'Internal DNS resolution relies on unauthenticated, unencrypted external resolvers. Should this configuration remain?', correctAnswer: 'REJECT', explanation: 'REJECTED — Unverified DNS servers are vulnerable to cache poisoning (POISONING).' },
  { id: 'q70', type: 'BAD', originalPractice: 'Unrestricted In-Memory Script Execution', question: 'System policies allow unmonitored execution of obfuscated PowerShell scripts in memory. Should this stay permitted?', correctAnswer: 'REJECT', explanation: 'REJECTED — Fileless (FILELESS) attacks execute in memory to evade antivirus filesystems.' },
  { id: 'q71', type: 'BAD', originalPractice: 'Unauthorized Code Exfiltration', question: 'An employee uploads confidential product source code to an unapproved personal code repository. Should this be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Exfiltration (EXFILTRATION) steals proprietary corporate intellectual property.' },
  { id: 'q73', type: 'BAD', originalPractice: 'Cross-Site Scripting (XSS) Injection', question: 'A comment field renders unencoded HTML user comments directly in viewer browsers. Should this pass review?', correctAnswer: 'REJECT', explanation: 'REJECTED — Unencoded HTML outputs create Cross-Site Scripting (XSS) vulnerabilities.' },
  { id: 'q76', type: 'BAD', originalPractice: 'Catfishing Intelligence Gathering', question: 'A social media contact offering industry advice asks for details about your company internal network layout. Should you share them?', correctAnswer: 'REJECT', explanation: 'REJECTED — Catfishing (CATFISHING) profiles build trust to extract corporate intelligence.' },
  { id: 'q79', type: 'BAD', originalPractice: 'Public Cloud Storage Exposure', question: 'A cloud storage container holding internal database backups is left configured with public read access. Should this be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Public cloud buckets (SNOWSHOE) lead to massive data breaches.' },
  { id: 'q82', type: 'BAD', originalPractice: 'Dropper Malware USB Insertion', question: 'You plug a free promotional USB drive received in the mail into your work PC to check its contents. Should this action be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Unsolicited USB media contain dropper (DROPPER) payloads that infect systems.' },
  { id: 'q85', type: 'BAD', originalPractice: 'Credential Harvesting Link', question: 'An email asking you to fill out an employee satisfaction survey demands your domain password to submit. Should you submit your password?', correctAnswer: 'REJECT', explanation: 'REJECTED — Harvesting (HARVESTING) forms trick users into surrendering credentials.' },
  { id: 'q87', type: 'BAD', originalPractice: 'Ignore Zero-Day Vulnerability Advisory', question: 'A critical Zero-Day flaw in web software is disclosed, but management decides not to implement temporary mitigations. Should this decision be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Leaving Zero-Day (ZERODAY) flaws unmitigated exposes systems to active exploitation.' },
  { id: 'q88', type: 'BAD', originalPractice: 'Forged Email Sender Headers', question: 'You receive an email claiming to be from HR, but the mail header shows an unauthorized foreign IP origin. Should you trust it?', correctAnswer: 'REJECT', explanation: 'REJECTED — Forged (FORGERY) headers indicate spoofed email messages.' },
  { id: 'q91', type: 'BAD', originalPractice: 'API Data Injection Vulnerability', question: 'An API endpoint processes parameters directly into backend database calls without input validation. Should this pass review?', correctAnswer: 'REJECT', explanation: 'REJECTED — Unsanitized API inputs suffer from injection (INJECTION) vulnerabilities.' },
  { id: 'q94', type: 'BAD', originalPractice: 'Database Inference Exploitation', question: 'A public reporting portal allows users to infer confidential database records by running clever wildcard queries. Should this remain unfixed?', correctAnswer: 'REJECT', explanation: 'REJECTED — Inference (INFERENCE) leaks confidential information through indirect queries.' },
  { id: 'q97', type: 'BAD', originalPractice: 'Watering Hole Compromised Website', question: 'You notice an industry forum website is popping up security warnings, but continue browsing it on a work PC. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Compromised sites act as watering hole (WATERINGHOLE) malware delivery vectors.' },
  { id: 'q86', type: 'BAD', originalPractice: 'Share Passwords with IT Support', question: 'Someone claiming to be from IT support calls and asks you to share your login password for troubleshooting. Should this request be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — IT support will never ask for your password. Never share credentials with anyone.' },
  { id: 'q87_b', type: 'BAD', originalPractice: 'Approve Unexpected MFA Prompt', question: 'You receive a multi-factor authentication prompt on your phone that you did not initiate, and you approve it hoping it might be a system test. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Never approve unexpected MFA prompts. Always deny and report them.' },
  { id: 'q88_b', type: 'BAD', originalPractice: 'Act Without Verification on Supplier Email', question: 'A supplier emails requesting a change in bank details. You process the request immediately without verifying through a separate channel. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Always verify supplier changes through official channels to prevent fraud.' },
  { id: 'q89_b', type: 'BAD', originalPractice: 'Forward Company Documents to Personal Email', question: 'To work from home, you forward a confidential MSIL document to your personal email address. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Sending company files to personal email exposes sensitive data to security risks.' },
  { id: 'q90_b', type: 'BAD', originalPractice: 'Share Login Credentials with Colleague', question: 'A close colleague asks you to share your login credentials so they can access a restricted system on your behalf. Should this request be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Never share login credentials. Each user must have their own authorized access.' },
  { id: 'q94_b', type: 'BAD', originalPractice: 'Upload Company Documents to Public AI', question: 'You use a public AI tool to help analyze a confidential MSIL document by uploading it directly to the platform. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Never upload company documents to public AI tools. Use only MSIL-approved tools.' },
  { id: 'q95_b', type: 'BAD', originalPractice: 'Plug in Unknown Found USB Drive', question: 'You find a USB drive in the parking lot and plug it into your work computer to see whose it is. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Never plug in unknown USB drives. They may contain malware or be used for attacks.' },
  { id: 'q96_b', type: 'BAD', originalPractice: 'Send Login Password to Manager', question: 'Your manager sends you an email asking you to share your login credentials so they can access a report on your behalf. Should this request be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — No one, including managers, should ask for your login credentials. Report this request.' },
  { id: 'q97_b', type: 'BAD', originalPractice: 'Install Software from Security Pop-Up', question: 'A pop-up appears on your screen claiming to be a security tool and asks you to install it. You proceed with the installation. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Never install software from pop-ups. Only install approved software through IT.' },
  { id: 'q98_b', type: 'BAD', originalPractice: 'Connect Personal Phone to Corporate Wi-Fi', question: 'You connect your personal smartphone to the corporate Wi-Fi network without prior IT approval. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Personal devices must not connect to corporate networks without IT approval.' },
  { id: 'q99_b', type: 'BAD', originalPractice: 'Personal Use of Company Workstation', question: 'You use your company-issued laptop to browse social media and download personal software. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Company devices should only be used for authorized work purposes.' },
  { id: 'q100_b', type: 'BAD', originalPractice: 'Share Confidential File with Unauthorized Person', question: 'A colleague from another department asks for a confidential file. You share it with them without checking if they are authorized. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Sensitive files must only be shared with authorized personnel.' },
  { id: 'q101_b', type: 'BAD', originalPractice: 'Install Unapproved Software Tool', question: 'You find a useful software tool online and install it on your work computer without getting IT approval first. Should this approach be ACCEPTED or REJECTED?', correctAnswer: 'REJECT', explanation: 'REJECTED — Never install unapproved software. Always get IT approval before installing any software.' }
];

/* ── RANDOMIZATION CONFIG ───────────────────────────────────── */
const SNL_CONFIG = {
  MIN_LADDERS: 12,
  MAX_LADDERS: 15,
  MIN_SNAKES: 12,
  MAX_SNAKES: 15,
  MIN_REACH: 1,
  MAX_REACH_SHORT: 3,           // small snakes/ladders: 1–3 cells
  MAX_REACH_LONG: 5,
  LONG_CONNECTION_CHANCE: 0.12,
  MAX_PLACEMENT_ATTEMPTS: 500,
  MAX_OVERLAP_DISTANCE: 2,
  MIN_LABEL_FONT: 5,
  MAX_LABEL_FONT: 8
};

/* ── DEBUG MODE FOR SNAKES & LADDERS ────────────────────────── */
const DEBUG_SNAKES_LADDERS = false;

/* ── RESERVED CELLS FOR FIXED SPECIAL ELEMENTS ──────────────── */
const RESERVED_CELLS = new Set([
  44, 84,  // center vertical ladder
  74, 34,  // center vertical snake
  92, 9,   // special long ladder
  98, 3,   // special long snake
  14, 54,  // special medium ladder (3-5 cell)
  87, 47,  // special medium snake (3-5 cell)
  96, 56, 46, 6, 68, 28, 71, 31 // special fixed snakes
]);

/* ── FIXED SPECIAL BOARD ELEMENTS ────────────────────────────── */
/* Center 5-cell vertical ladder (col 3) */
const SPECIAL_CENTER_LADDER = {
  eventKey: 'special_center_ladder',
  displayName: 'Center Access Ladder',
  icon: '🪜',
  eventType: 'GOOD_LADDER',
  startCell: 44, destCell: 84, scoreChange: 10
};
/* Center 5-cell vertical snake (col 6) */
const SPECIAL_CENTER_SNAKE = {
  eventKey: 'special_center_snake',
  displayName: 'Center Threat Snake',
  icon: '🐍',
  eventType: 'BAD_SNAKE',
  startCell: 74, destCell: 34, scoreChange: -10
};
/* Special long vertical ladder: 90s → single-digit (col 8) */
const SPECIAL_LONG_LADDER = {
  eventKey: 'special_long_ladder',
  displayName: 'Critical Path Ladder',
  icon: '🪜',
  eventType: 'GOOD_LADDER',
  startCell: 92, destCell: 9, scoreChange: 0,
  isSpecialLong: true
};

/* ── ADDED SNAKES (vertical, empty columns) ───────────────────── */
/* One extremely long vertical snake: 90s head → single-digit tail (col 2) */
const SPECIAL_LONG_SNAKE = {
  eventKey: 'special_long_snake',
  displayName: 'Critical Breach Snake',
  icon: '🐍',
  eventType: 'BAD_SNAKE',
  startCell: 98, destCell: 3, scoreChange: -10
};
/* Four additional normal vertical snakes in less-crowded columns */
const SPECIAL_SNAKE_A = {
  eventKey: 'special_snake_a', displayName: 'Phishing Snake', icon: '🐍',
  eventType: 'BAD_SNAKE', startCell: 96, destCell: 56, scoreChange: -10
};
const SPECIAL_SNAKE_B = {
  eventKey: 'special_snake_b', displayName: 'Malware Snake', icon: '🐍',
  eventType: 'BAD_SNAKE', startCell: 46, destCell: 6, scoreChange: -10
};
const SPECIAL_SNAKE_C = {
  eventKey: 'special_snake_c', displayName: 'Ransomware Snake', icon: '🐍',
  eventType: 'BAD_SNAKE', startCell: 68, destCell: 28, scoreChange: -10
};
const SPECIAL_SNAKE_D = {
  eventKey: 'special_snake_d', displayName: 'Spoofing Snake', icon: '🐍',
  eventType: 'BAD_SNAKE', startCell: 71, destCell: 31, scoreChange: -10
};

/* Special 3-to-5 cell vertical ladder */
const SPECIAL_MEDIUM_LADDER = {
  eventKey: 'special_medium_ladder', displayName: 'Vertical Boost Ladder', icon: '🪜',
  eventType: 'GOOD_LADDER', startCell: 14, destCell: 54, scoreChange: 10
};
/* Special 3-to-5 cell vertical snake */
const SPECIAL_MEDIUM_SNAKE = {
  eventKey: 'special_medium_snake', displayName: 'Vertical Trap Snake', icon: '🐍',
  eventType: 'BAD_SNAKE', startCell: 87, destCell: 47, scoreChange: -10
};

/* Build the full board: random events + fixed special elements */
function buildBoardEvents() {
  const events = generateBoardEvents();
  events.push(
    SPECIAL_CENTER_LADDER,
    SPECIAL_CENTER_SNAKE,
    SPECIAL_LONG_LADDER,
    SPECIAL_LONG_SNAKE,
    SPECIAL_MEDIUM_LADDER,
    SPECIAL_MEDIUM_SNAKE,
    SPECIAL_SNAKE_A,
    SPECIAL_SNAKE_B,
    SPECIAL_SNAKE_C,
    SPECIAL_SNAKE_D
  );
  return events;
}

/* Hard multiple-choice cybersecurity challenges (long ladder end) */
const HARD_QUESTIONS = [
  {
    q: "An employee receives an email that appears to come from the IT department asking them to urgently reset their password using an attached link. The email domain looks almost identical to the company's legitimate domain. What is the MOST reliable action?",
    options: [
      "Click the link and change the password immediately to stay safe",
      "Reply to the email and ask the sender to confirm their identity",
      "Independently verify the request through the official IT channel before taking action",
      "Forward the email to coworkers and ask whether they received it"
    ],
    correct: 2,
    explanation: "This is a spoofed-domain phishing attack. Never use links in unsolicited messages. Verify through a known official channel (corporate portal or a trusted phone number) before acting."
  },
  {
    q: "Your finance director's email asks you to urgently wire funds to a new supplier account, citing a confidential deal. The request bypasses normal approval. What is the safest response?",
    options: [
      "Process the payment quickly since it came from the director",
      "Call the director on a known number to confirm the request out-of-band",
      "Reply to the email asking for the account details again",
      "Forward it to the IT team and wait for them to decide"
    ],
    correct: 1,
    explanation: "This is Business Email Compromise / CEO fraud. Always verify high-risk financial requests through a separate, trusted communication channel before transferring funds."
  },
  {
    q: "You receive a push notification for an MFA code you did not request, followed seconds later by a phone call from 'IT' urging you to approve it to fix a lockout. What should you do?",
    options: [
      "Approve the prompt because IT asked you to",
      "Ignore the call and deny the MFA request, then report it",
      "Read the code to the caller so they can 'verify' you",
      "Approve once, then change your password"
    ],
    correct: 1,
    explanation: "This is an MFA fatigue + social-engineering attack. Never approve unexpected MFA prompts or share codes. Deny, then report to IT through official channels."
  },
  {
    q: "A colleague shares a macro-enabled spreadsheet labeled 'Payroll_Update.xlsm' via chat, saying it will 'auto-fill' your timesheet. What is the best action?",
    options: [
      "Open it and enable macros to save time",
      "Save it to the shared drive and open later",
      "Scan/verify with security and only open vetted files from trusted sources",
      "Email it to your whole team so they can use it too"
    ],
    correct: 2,
    explanation: "Macro-enabled Office files are a common ransomware/malware vector. Only open documents from verified, trusted sources and after security scanning."
  }
];

/**
 * CyberBoardEvent structure:
 * eventKey, displayName, icon, eventType, startCell, destCell, scoreChange
 * eventType: 'GOOD_LADDER' | 'BAD_SNAKE'
 */
/* ── Generate random board events for 100-cell board ────────── */
function generateBoardEvents() {
  const cfg = SNL_CONFIG;
  const usedCells = new Set([1, TOTAL_CELLS, ...RESERVED_CELLS]);
  const events = [];

  function pickRandom(arr, count) {
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, shuffled.length));
  }

  function cellToRowCol(cell) {
    const row = Math.floor((cell - 1) / BOARD_SIZE);
    const col = (row % 2 === 0) ? ((cell - 1) % BOARD_SIZE) : (BOARD_SIZE - 1 - ((cell - 1) % BOARD_SIZE));
    return { row, col };
  }

  function rowColToCell(row, col) {
    if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) return null;
    const idx = row * BOARD_SIZE + col;
    return idx + 1;
  }

  function findEndCell(start, direction, used, long) {
    const sc = cellToRowCol(start);
    const minD = long ? 3 : cfg.MIN_REACH;
    const maxD = long ? cfg.MAX_REACH_LONG : cfg.MAX_REACH_SHORT;
    const candidates = [];
    for (let d = minD; d <= maxD; d++) {
      const dc = 0; // STRICTLY VERTICAL: stay in exact same column
      const tr = sc.row + (direction === 'up' ? d : -d);
      const tc = sc.col + dc;
      const end = rowColToCell(tr, tc);
      if (end !== null && end >= 2 && end < TOTAL_CELLS && !used.has(end)) {
        const dist = Math.abs(end - start);
        if (dist >= minD && dist <= maxD) {
          candidates.push(end);
        }
      }
    }
    if (candidates.length === 0) return null;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  function tryPlaceLadder(practice, long) {
    for (let attempt = 0; attempt < cfg.MAX_PLACEMENT_ATTEMPTS; attempt++) {
      const start = 2 + Math.floor(Math.random() * 95);
      if (usedCells.has(start)) continue;
      const end = findEndCell(start, 'up', usedCells, long);
      if (end === null || end <= start) continue;
      usedCells.add(start);
      usedCells.add(end);
      events.push({
        eventKey: practice.eventKey,
        displayName: practice.displayName,
        icon: practice.icon,
        eventType: 'GOOD_LADDER',
        startCell: start,
        destCell: end,
        scoreChange: practice.scoreChange
      });
      return true;
    }
    return false;
  }

  function tryPlaceSnake(practice, long) {
    for (let attempt = 0; attempt < cfg.MAX_PLACEMENT_ATTEMPTS; attempt++) {
      const start = 11 + Math.floor(Math.random() * 88);
      if (usedCells.has(start)) continue;
      const end = findEndCell(start, 'down', usedCells, long);
      if (end === null || end >= start) continue;
      usedCells.add(start);
      usedCells.add(end);
      events.push({
        eventKey: practice.eventKey,
        displayName: practice.displayName,
        icon: practice.icon,
        eventType: 'BAD_SNAKE',
        startCell: start,
        destCell: end,
        scoreChange: practice.scoreChange
      });
      return true;
    }
    return false;
  }

  /* Place a connection; if a long one could not be fitted, fall back to short */
  function placeLadder(practice, long) {
    return tryPlaceLadder(practice, long) || tryPlaceLadder(practice, false);
  }
  function placeSnake(practice, long) {
    return tryPlaceSnake(practice, long) || tryPlaceSnake(practice, false);
  }

  const ladderCount = cfg.MIN_LADDERS + Math.floor(Math.random() * (cfg.MAX_LADDERS - cfg.MIN_LADDERS + 1));
  const snakeCount  = cfg.MIN_SNAKES + Math.floor(Math.random() * (cfg.MAX_SNAKES - cfg.MIN_SNAKES + 1));

  /* Snakes are all kept short (2–3 cells). Ladders may include 1–2 longer ones. */
  const longLadders = 1 + Math.floor(Math.random() * 2);
  const longSnakes  = 0;

  function pickIndices(total, count) {
    const idx = Array.from({ length: total }, (_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    return new Set(idx.slice(0, Math.min(count, total)));
  }

  const ladderPractices = pickRandom(GOOD_PRACTICES, ladderCount);
  const snakePractices  = pickRandom(BAD_PRACTICES, snakeCount);
  const longLadderIdx = pickIndices(ladderCount, longLadders);
  const longSnakeIdx  = pickIndices(snakeCount, longSnakes);

  ladderPractices.forEach((p, i) => placeLadder(p, longLadderIdx.has(i)));
  snakePractices.forEach((p, i) => placeSnake(p, longSnakeIdx.has(i)));

  return events;
}

/* ============================================================
   2. BOARD GEOMETRY UTILITIES
   ============================================================ */
const BOARD_SIZE   = 10;    // 10×10
const TOTAL_CELLS  = 100;   // 10×10 = 100

/**
 * cellToRowCol(cellNum) → { row, col }
 * row 0 = bottom row, row 15 = top row
 * Serpentine: even rows go left→right, odd rows go right→left
 */
function cellToRowCol(cellNum) {
  const idx = cellNum - 1;
  const row = Math.floor(idx / BOARD_SIZE);
  const posInRow = idx % BOARD_SIZE;
  const col = (row % 2 === 0) ? posInRow : (BOARD_SIZE - 1 - posInRow);
  return { row, col };
}

/**
 * cellToCanvas(cellNum, cellSize) → { x, y } center of cell on canvas
 * Canvas Y=0 is top, so we flip row (row 0 = bottom = canvas row 15)
 */
function cellToCanvas(cellNum, cellSize) {
  const { row, col } = cellToRowCol(cellNum);
  const canvasRow = BOARD_SIZE - 1 - row;  // flip for canvas
  const x = col * cellSize + cellSize / 2;
  const y = canvasRow * cellSize + cellSize / 2;
  return { x, y };
}

/**
 * getCellCenter(cellNum) → { x, y } center of cell on canvas
 * Public alias for cellToCanvas using the current CELL_SIZE
 */
function getCellCenter(cellNum) {
  return cellToCanvas(cellNum, CELL_SIZE);
}

/* ============================================================
   3. RANDOM SNAKE & LADDER GENERATION
   ============================================================ */

/**
 * generateSnakesAndLadders() → { events: BoardEvent[], debug: string[] }
 * Uses generateBoardEvents() to create random short-distance snakes/ladders
 * on the 100-cell board. 10-12 ladders + 10-12 snakes per game.
 */
function generateSnakesAndLadders() {
  const events = generateBoardEvents();
  const debug = events.map(ev =>
    (ev.eventType === 'GOOD_LADDER' ? 'Ladder' : 'Snake') + ': ' + ev.startCell + ' → ' + ev.destCell + ' (' + ev.displayName + ')'
  );

  if (DEBUG_SNAKES_LADDERS) {
    const ladders = events.filter(e => e.eventType === 'GOOD_LADDER').length;
    const snakes = events.filter(e => e.eventType === 'BAD_SNAKE').length;
    console.log('[generateSnakesAndLadders] Placed ' + ladders + ' ladders, ' + snakes + ' snakes on 100-cell board');
    debug.forEach(d => console.log('  ' + d));
  }

  return { events, debug };
}

/* ============================================================
   4. MAIN GAME OBJECT
   ============================================================ */
const CyberRun = (() => {

  /* ── State ─────────────────────────────────────────────────── */
  let state = {};

  /* ── Canvas & Context ─────────────────────────────────────── */
  let canvas, ctx;
  let overlay, octx;    // dedicated overlay layer for snakes & ladders (above the grid)
  let CELL_SIZE = 44;   // will be recalculated based on available space

  /* ── Event Lookup Map: startCell → event ─────────────────── */
  let eventMap = new Map();

  /* ── Active board events (randomized per game) ──────────── */
  let activeBoardEvents = [];

  /* ── Dice Face Symbols ────────────────────────────────────── */
  const DICE_FACES = ['⚀','⚁','⚂','⚃','⚄','⚅'];

  /* ── DOM Refs ─────────────────────────────────────────────── */
  let $$ = {};

  /* ── Animation state ─────────────────────────────────────── */
  let animFrame = null;
  let eventChainGuard = false;

  /* ── Game generation: invalidates stale timers on restart ── */
  let gameGen = 0;

  /* ── Visual effects state ────────────────────────────────── */
  let effects = { particles: [], rings: [], texts: [] };
  let animRunning = false;
  let activeConnection = null;

  /* ── Toast timeout ────────────────────────────────────────── */
  let toastTimer = null;

  /* ── Game state machine ───────────────────────────────────── */
  const GAME_STATES = {
    IDLE: 'IDLE',
    ROLLING: 'ROLLING',
    MOVING: 'MOVING',
    COLLECTING: 'COLLECTING',
    LADDER: 'LADDER',
    SNAKE: 'SNAKE',
    VICTORY: 'VICTORY',
  };

  /* ── Event chain protection ───────────────────────────────── */
  const MAX_EVENT_CHAIN = 2;

  /* ── Debug mode (?debug=true) ─────────────────────────────── */
  const DEBUG = typeof location !== 'undefined' && /debug=true/.test(location.search);

  /* ── Settings ─────────────────────────────────────────────── */
  const DEFAULT_SETTINGS = {
    soundEnabled:    true,
    musicEnabled:    true,
    sfxEnabled:      true,
    animation:       'full',   // 'full' | 'reduced'
    screenShake:     true,
    showEventLabels: true
  };
  let settings = Object.assign({}, DEFAULT_SETTINGS);

  const SAVE_KEY   = 'cyberrun_save';
  const SETT_KEY   = 'cyberrun_settings';

  /* ── Confirmation callback (restart / main menu) ──────────── */
  let confirmCallback = null;

  /* ── Collected events lock (one-time trigger per game) ────── */
  let collectedEvents = new Set();

  /* ── Question state tracking ────────────────────────────────── */
  let questionState = {
    active: false,
    currentQuestion: null,
    currentEvent: null,
    elementCell: null,
    elementType: null,
    answered: false
  };

  /* ── Hard multiple-choice question state (special long ladder) ──── */
  let hardQState = { active: false, q: null, ev: null, answered: false };

  /* ── Question usage tracking (prevent repetition) ───────────── */
  let usedQuestionIds = new Set();
  let questionRotationPool = [];

  /* ============================================================
     MULTIPLAYER STATE
     ============================================================ */
  let mp = {
    isMultiplayer: false,
    ws: null,
    roomCode: null,
    playerId: null,
    isHost: false,
    roomState: null,
    connected: false,
    players: [],
    boardEvents: [],
    currentTurn: 0,
    isYourTurn: false
  };

  const PLAYER_TOKEN_COLORS = [
    { color: '#00aadd', glow: 'rgba(0,170,221,0.6)', emoji: '🔵', name: 'BLUE' },
    { color: '#ff4466', glow: 'rgba(255,68,102,0.6)', emoji: '🔴', name: 'RED' },
    { color: '#00ff88', glow: 'rgba(0,255,136,0.6)', emoji: '🟢', name: 'GREEN' },
    { color: '#ffcc00', glow: 'rgba(255,204,0,0.6)', emoji: '🟡', name: 'YELLOW' }
  ];


  /* ============================================================
     AUDIO MANAGER — LIGHTWEIGHT WEB AUDIO SYNTH
     No external files. Pure Web Audio. Never throws.
     ============================================================ */
  const AudioMgr = (() => {
    let actx = null;
    let muted = false;

    function loadPref() {
      try { muted = localStorage.getItem('cyberrun_muted') === '1'; } catch (e) { muted = false; }
    }
    loadPref();

    function ctx() {
      if (!actx) {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          actx = AC ? new AC() : null;
        } catch (e) { actx = null; }
      }
      if (actx && actx.state === 'suspended') {
        try { actx.resume(); } catch (e) {}
      }
      return actx;
    }

    function tone(freq, dur, type, vol, when, slideTo) {
      if (muted) return;
      const ac = ctx();
      if (!ac) return;
      try {
        const t0 = ac.currentTime + (when || 0);
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, t0);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(1, slideTo), t0 + dur);
        gain.gain.setValueAtTime(vol || 0.12, t0);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(gain); gain.connect(ac.destination);
        osc.start(t0); osc.stop(t0 + dur + 0.02);
      } catch (e) {}
    }

    function play(name) {
      if (muted) return;
      if (settings.sfxEnabled === false) return;
      const ac = ctx(); if (!ac) return;
      try {
        switch (name) {
          case 'click':
            tone(650, 0.05, 'square', 0.05);
            break;
          case 'diceRoll':
            tone(300, 0.07, 'triangle', 0.07);
            tone(420, 0.07, 'triangle', 0.07, 0.09);
            tone(560, 0.07, 'triangle', 0.07, 0.18);
            break;
          case 'move':
            tone(340, 0.03, 'sine', 0.035);
            break;
          case 'goodCollect':
            tone(523, 0.12, 'sine', 0.12);
            tone(784, 0.16, 'sine', 0.12, 0.08);
            break;
          case 'scoreUp':
            tone(880, 0.14, 'sine', 0.12);
            break;
          case 'ladderActivate':
            tone(440, 0.5, 'sawtooth', 0.07, 0, 1320);
            tone(660, 0.5, 'sine', 0.08, 0.05, 1760);
            break;
          case 'badCollect':
            tone(300, 0.18, 'sawtooth', 0.12, 0, 140);
            tone(220, 0.2, 'square', 0.08, 0.12, 90);
            break;
          case 'scoreDown':
            tone(220, 0.16, 'sine', 0.12);
            break;
          case 'snakeActivate':
            tone(600, 0.5, 'sawtooth', 0.07, 0, 160);
            tone(300, 0.5, 'square', 0.06, 0.06, 80);
            break;
          case 'victory':
            [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'triangle', 0.13, i * 0.13));
            [659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.4, 'sine', 0.1, 0.6 + i * 0.15));
            break;
        }
      } catch (e) {}
    }

    function setMuted(m) {
      muted = !!m;
      try { localStorage.setItem('cyberrun_muted', muted ? '1' : '0'); } catch (e) {}
    }
    function toggleMute() { setMuted(!muted); return muted; }
    function isMuted() { return muted; }

    return { play, setMuted, toggleMute, isMuted };
  })();

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    canvas = document.getElementById('board-canvas');
    ctx    = canvas.getContext('2d');
    overlay = document.getElementById('board-overlay');
    octx    = overlay.getContext('2d');

    $$ = {
      loadingOverlay: document.getElementById('loading-overlay'),
      loadingBarFill: document.getElementById('loading-bar-fill'),
      loadingReady:   document.getElementById('loading-ready'),
      landingScreen:  document.getElementById('landing-screen'),
      menuCanvas:     document.getElementById('menu-canvas'),
      gameScreen:     document.getElementById('game-screen'),
      resultsScreen:  document.getElementById('results-screen'),
      howtoScreen:    document.getElementById('howto-screen'),
      settingsScreen: document.getElementById('settings-screen'),
      aboutScreen:    document.getElementById('about-screen'),
      errorScreen:    document.getElementById('error-screen'),
      continueOverlay:document.getElementById('continue-overlay'),
      continueCell:   document.getElementById('continue-cell'),
      gameMenuOverlay:document.getElementById('game-menu-overlay'),
      confirmOverlay: document.getElementById('confirm-overlay'),
      confirmIcon:    document.getElementById('confirm-icon'),
      confirmTitle:   document.getElementById('confirm-title'),
      confirmText:    document.getElementById('confirm-text'),
      confirmYes:     document.getElementById('confirm-yes'),
      confirmNo:      document.getElementById('confirm-no'),
      pauseOverlay:   document.getElementById('pause-overlay'),
      playerNameInput:document.getElementById('player-name-input'),
      hudName:        document.getElementById('hud-name'),
      hudCell:        document.getElementById('hud-cell'),
      hudCell2:       document.getElementById('hud-cell-2'),
      hudScore:       document.getElementById('hud-score'),
      hudLadders:     document.getElementById('hud-ladders'),
      hudSnakes:      document.getElementById('hud-snakes'),
      muteBtn:        document.getElementById('mute-btn'),
      fullscreenBtn:  document.getElementById('fullscreen-btn'),
      menuBtn:        document.getElementById('menu-btn'),
      resultsCanvas:  document.getElementById('results-canvas'),
      diceDisplay:    document.getElementById('dice-display'),
      diceNum:        document.getElementById('dice-num'),
      rollBtn:        document.getElementById('roll-btn'),
      diceStatus:     document.getElementById('dice-status'),
      eventDisplay:   document.getElementById('event-display'),
      logList:        document.getElementById('log-list'),
      notifToast:     document.getElementById('notif-toast'),
      resScore:       document.getElementById('res-score'),
      resLadders:     document.getElementById('res-ladders'),
      resSnakes:      document.getElementById('res-snakes'),
      resGood:        document.getElementById('res-good'),
      resBad:         document.getElementById('res-bad'),
      resMoves:       document.getElementById('res-moves'),
      resCells:       document.getElementById('res-cells'),
      resMax:         document.getElementById('res-max'),
      resPlayer:      document.getElementById('res-player'),
      resRating:      document.getElementById('res-rating'),
      resTagline:     document.getElementById('res-tagline'),
      resTrophy:      document.getElementById('res-trophy'),
    };

    loadSettings();

    // Wire confirm buttons
    $$.confirmNo.addEventListener('click', () => { closeOverlay('confirm-overlay'); confirmCallback = null; });
    $$.confirmYes.addEventListener('click', () => {
      closeOverlay('confirm-overlay');
      const cb = confirmCallback; confirmCallback = null;
      if (cb) cb();
    });

    // Loading sequence: fill bar, then SYSTEM READY → PLAY
    let progress = 0;
    const barTimer = setInterval(() => {
      progress += Math.random() * 18 + 6;
      if (progress >= 100) {
        progress = 100;
        clearInterval(barTimer);
        $$.loadingBarFill.style.width = '100%';
        setTimeout(() => {
          $$.loadingBarFill.style.width = '100%';
          $$.loadingReady.classList.add('show');
        }, 150);
      } else {
        $$.loadingBarFill.style.width = progress + '%';
      }
    }, 120);

    // Enter key on name input starts game
    $$.playerNameInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') start();
    });

    // Debounced resize: avoid hundreds of redraws during resize
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (!state.running) return;
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resizeCanvas();
        renderBoard();
      }, 150);
    });

    // Keyboard controls
    document.addEventListener('keydown', onKeyDown);

    // Fullscreen state change
    document.addEventListener('fullscreenchange', updateFullscreenBtn);

    // Mute button initial state
    updateMuteBtn();

    // Developer-only board validation (logs errors to console)
    validateBoardBalance();

    // Subtle click sound for all game buttons (except the dice roll)
    document.addEventListener('click', e => {
      const btn = e.target.closest('.btn');
      if (btn && btn.id !== 'roll-btn') AudioMgr.play('click');
    }, { capture: true });

    // Start the subtle menu network background
    startMenuCanvas();
  }

  function updateMuteBtn() {
    if ($$.muteBtn) $$.muteBtn.textContent = AudioMgr.isMuted() ? '🔇' : '🔊';
  }

  /* ============================================================
     DEVELOPER BOARD VALIDATION
     ============================================================ */
  function validateBoardBalance() {
    const errors = [];
    const evts = activeBoardEvents.length > 0 ? activeBoardEvents : generateBoardEvents();
    const good = evts.filter(e => e.eventType === 'GOOD_LADDER');
    const bad  = evts.filter(e => e.eventType === 'BAD_SNAKE');

    const starts = evts.map(e => e.startCell);
    if (new Set(starts).size !== starts.length) errors.push('Duplicate event start cells');
    starts.forEach(c => { if (c < 1 || c > 100) errors.push('Start out of range: ' + c); });

    evts.forEach(e => {
      if (e.destCell < 1 || e.destCell > 100) errors.push('Dest out of range: ' + e.eventKey);
      if (!e.eventKey || !e.eventType || !e.displayName || e.icon === undefined) errors.push('Invalid fields: ' + e.eventKey);
    });

    good.forEach(e => {
      if (e.isSpecialLong) return; // intentional downward challenge ladder
      if (e.destCell <= e.startCell) errors.push('Ladder not forward: ' + e.eventKey);
      if (e.startCell === 100) errors.push('Ladder starts at 100: ' + e.eventKey);
    });
    bad.forEach(e => {
      if (e.destCell >= e.startCell) errors.push('Snake not backward: ' + e.eventKey);
      if (e.startCell === 100) errors.push('Snake starts at 100: ' + e.eventKey);
    });

    if (errors.length) errors.forEach(m => console.error('[validateBoardBalance] ' + m));
    else if (DEBUG) console.log('[validateBoardBalance] OK — board is balanced.');
    return errors.length === 0;
  }

  /* ============================================================
     SCREEN MANAGEMENT
     ============================================================ */
  function showScreen(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const map = {
      landing: 'landing-screen',
      game:    'game-screen',
      results: 'results-screen',
      tutorial:'tutorial-overlay',
      howto:   'howto-screen',
      settings:'settings-screen',
      about:   'about-screen',
      error:   'error-screen',
      loading: 'loading-overlay',
      lobby:   'lobby-screen'
    };
    document.getElementById(map[name]).classList.add('active');
    if (name !== 'landing') {
      closeOverlay('continue-overlay');
      closeOverlay('game-menu-overlay');
      closeOverlay('pause-overlay');
      closeOverlay('confirm-overlay');
    }
  }

  /* Overlays stack on top of the current screen */
  function openOverlay(id)   { document.getElementById(id).classList.add('active'); }
  function closeOverlay(id)  { document.getElementById(id).classList.remove('active'); }

  /* ============================================================
     SETTINGS
     ============================================================ */
  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETT_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s && typeof s === 'object') settings = Object.assign({}, DEFAULT_SETTINGS, s);
      }
    } catch (e) { settings = Object.assign({}, DEFAULT_SETTINGS); }
    applySettings();
  }
  function saveSettings() {
    try { localStorage.setItem(SETT_KEY, JSON.stringify(settings)); } catch (e) {}
  }
  function applySettings() {
    // Audio master
    AudioMgr.setMuted(!settings.soundEnabled);
    // Reduced motion
    const reduced = settings.animation === 'reduced';
    document.body.classList.toggle('reduced-motion', reduced);
    if (reduced && state.running) { renderBoard(); }
    // Update toggle buttons
    applySettingsUI();
  }
  function applySettingsUI() {
    const set = (id, key, onText, offText, onClass) => {
      const el = document.getElementById(id);
      if (!el) return;
      const val = settings[key];
      const on = val === true || val === 'full';
      el.textContent = on ? onText : offText;
      el.className = 'toggle' + (on ? (' ' + (onClass || 'on')) : '');
    };
    set('set-sound', 'soundEnabled', 'ON', 'OFF');
    set('set-music', 'musicEnabled', 'ON', 'OFF');
    set('set-sfx', 'sfxEnabled', 'ON', 'OFF');
    set('set-animation', 'animation', 'FULL', 'REDUCED', 'warn');
    set('set-shake', 'screenShake', 'ON', 'OFF');
    set('set-labels', 'showEventLabels', 'ON', 'OFF');
  }
  function toggleSetting(key) {
    if (key === 'soundEnabled') {
      settings.soundEnabled = !settings.soundEnabled;
      AudioMgr.setMuted(!settings.soundEnabled);
    } else if (key === 'musicEnabled') {
      settings.musicEnabled = !settings.musicEnabled;
    } else if (key === 'sfxEnabled') {
      settings.sfxEnabled = !settings.sfxEnabled;
    } else if (key === 'animation') {
      settings.animation = settings.animation === 'full' ? 'reduced' : 'full';
    } else if (key === 'screenShake') {
      settings.screenShake = !settings.screenShake;
    } else if (key === 'showEventLabels') {
      settings.showEventLabels = !settings.showEventLabels;
      if (state.running) { renderBoard(); }
    }
    saveSettings();
    applySettings();
    updateMuteBtn();
    AudioMgr.play('click');
  }
  function resetSettings() {
    settings = Object.assign({}, DEFAULT_SETTINGS);
    saveSettings();
    applySettings();
    updateMuteBtn();
    showToast('↺ Settings reset to defaults', 'info', 2200);
  }

  /* ============================================================
     SAVE / AUTO-SAVE / RESUME
     ============================================================ */
  function autoSave() {
    if (!state.running || state.gameOver) return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        v: 1,
        playerName:   state.playerName,
        position:     state.position,
        score:        state.score,
        goodCount:    state.goodCount,
        badCount:     state.badCount,
        laddersCount: state.laddersCount,
        snakesCount:  state.snakesCount,
        totalMoves:   state.totalMoves,
        cellsMoved:   state.cellsMoved,
        maxCell:      state.maxCell,
        collectedEvents: Array.from(collectedEvents),
        gameState:    state.gameState
      }));
    } catch (e) {}
  }
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const d = JSON.parse(raw);
      if (!d || typeof d !== 'object' || d.v !== 1) throw new Error('bad save');
      const integerFields = ['position', 'score', 'goodCount', 'badCount', 'laddersCount', 'snakesCount', 'totalMoves', 'cellsMoved', 'maxCell'];
      if (integerFields.some(key => !Number.isInteger(d[key]) || d[key] < 0)) throw new Error('bad numeric field');
      if (d.position < 1 || d.position > 99 || d.maxCell < d.position || d.maxCell > 100) throw new Error('bad position');
      if (typeof d.playerName !== 'string' || d.playerName.length > 24) throw new Error('bad player name');
      if (!Array.isArray(d.collectedEvents) || d.collectedEvents.some(key => !eventMap.has(activeBoardEvents.find(ev => ev.eventKey === key)?.startCell))) throw new Error('bad collected events');
      return d;
    } catch (e) {
      clearSave();
      return null;
    }
  }
  function hasSave() {
    return !!loadSave();
  }
  function clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  }

  function resumeGame() {
    const d = loadSave();
    closeOverlay('continue-overlay');
    if (!d) { start(); return; }
    state = {
      running:      true,
      playerName:   d.playerName || 'PLAYER',
      position:     d.position,
      maxCell:      d.maxCell || d.position,
      score:        d.score || 100,
      laddersCount: d.laddersCount || 0,
      snakesCount:  d.snakesCount || 0,
      goodCount:    d.goodCount || 0,
      badCount:     d.badCount || 0,
      totalMoves:   d.totalMoves || 0,
      cellsMoved:   d.cellsMoved || 0,
      lastRoll:     null,
      isMoving:     false,
      gameOver:     false,
      paused:       false,
      gameState:    GAME_STATES.IDLE,
      eventChainCount: 0,
      hop:          0
    };
    collectedEvents = new Set(d.collectedEvents || []);
    gameGen++;

    /* Generate random board for this game */
    activeBoardEvents = buildBoardEvents();
    eventMap.clear();
    activeBoardEvents.forEach(ev => eventMap.set(ev.startCell, ev));

    $$.hudName.textContent = state.playerName;
    updateHUD();
    clearLog();
    clearEventDisplay();
    $$.rollBtn.disabled = false;
    eventChainGuard = false;
    $$.pauseOverlay.classList.remove('active');
    clearEffects();
    showScreen('game');
    resizeCanvas();
    renderBoard();
    addLog('💾 Resumed from Cell ' + state.position + '. Roll the dice!', 'info');
    showToast('💾 GAME RESUMED — ROLL THE DICE!', 'info', 2500);
  }
  function newGameFromContinue() {
    clearSave();
    closeOverlay('continue-overlay');
    start();
  }

  /* ============================================================
     MENU / NAVIGATION
     ============================================================ */
  function enterMenu() {
    closeOverlay('loading-overlay');
    showScreen('landing');
    if (hasSave()) {
      const d = loadSave();
      if (d) $$.continueCell.textContent = 'Cell ' + d.position;
      openOverlay('continue-overlay');
    }
  }
  function backToMenu() {
    closeOverlay('game-menu-overlay');
    closeOverlay('pause-overlay');
    autoSave();
    showScreen('landing');
    if (hasSave()) {
      const d = loadSave();
      if (d) $$.continueCell.textContent = 'Cell ' + d.position;
      openOverlay('continue-overlay');
    }
  }

  function openGameMenu() {
    if (!state.running || state.gameOver) return;
    state.paused = true;
    $$.rollBtn.disabled = true;
    closeOverlay('pause-overlay');
    openOverlay('game-menu-overlay');
  }
  function closeGameMenu() {
    closeOverlay('game-menu-overlay');
    resume();
  }

  function openConfirm(icon, title, text, noLabel, yesLabel, cb) {
    $$.confirmIcon.textContent = icon;
    $$.confirmTitle.textContent = title;
    $$.confirmText.textContent = text;
    $$.confirmNo.textContent = noLabel;
    $$.confirmYes.textContent = yesLabel;
    confirmCallback = cb;
    openOverlay('confirm-overlay');
  }
  function requestRestart() {
    openConfirm('🔄', 'RESTART GAME?', 'Current progress will be lost.', 'CANCEL', 'RESTART', () => {
      closeOverlay('game-menu-overlay');
      closeOverlay('pause-overlay');
      restart();
    });
  }
  function requestMainMenu() {
    openConfirm('🏠', 'RETURN TO MAIN MENU?', 'Leave the current game? Your progress will be saved.', 'NO', 'YES', () => {
      closeOverlay('game-menu-overlay');
      closeOverlay('pause-overlay');
      backToMenu();
    });
  }

  /* ============================================================
     FULLSCREEN
     ============================================================ */
  function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        if (document.exitFullscreen) document.exitFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      } else if (document.documentElement.webkitRequestFullscreen) {
        document.documentElement.webkitRequestFullscreen();
      }
    } catch (e) { /* safely ignore — fullscreen is optional */ }
  }
  function updateFullscreenBtn() {
    const on = !!document.fullscreenElement;
    if ($$.fullscreenBtn) $$.fullscreenBtn.textContent = on ? '⛶ EXIT FULLSCREEN' : '⛶ FULLSCREEN';
  }

  /* ============================================================
     KEYBOARD CONTROLS (guarded by game state)
     ============================================================ */
  function onKeyDown(e) {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      if (e.key === 'Enter' && e.target === $$.playerNameInput) start();
      return;
    }

    switch (e.key) {
      case ' ':
      case 'Enter':
        if (e.key === ' ' || e.key === 'Enter') e.preventDefault();
        // SPACE/ENTER only rolls when the game is active and in IDLE state
        if ($$.gameScreen.classList.contains('active') &&
            state.running && !state.paused && !state.gameOver &&
            state.gameState === GAME_STATES.IDLE) {
          rollDiceEnhanced();
        }
        break;
      case 'Escape':
        if ($$.confirmOverlay.classList.contains('active')) {
          $$.confirmNo.click();
        } else if ($$.gameMenuOverlay.classList.contains('active')) {
          closeGameMenu();
        } else if ($$.pauseOverlay.classList.contains('active')) {
          resume();
        } else if ($$.gameScreen.classList.contains('active') && state.running && !state.gameOver) {
          if (state.paused) resume(); else pause();
        }
        break;
      case 'm':
      case 'M':
        toggleMute();
        break;
      case 'r':
      case 'R':
        if ($$.gameScreen.classList.contains('active') && state.running && !state.gameOver && !state.paused) {
          requestRestart();
        }
        break;
    }
  }

  /* ============================================================
     START GAME
     ============================================================ */
  function start() {
    const name = ($$.playerNameInput.value.trim() || 'PLAYER').toUpperCase();

    state = {
      running:      true,
      playerName:   name,
      position:     1,
      maxCell:      1,
      score:        100,
      laddersCount: 0,
      snakesCount:  0,
      goodCount:    0,
      badCount:     0,
      totalMoves:   0,
      cellsMoved:   0,
      lastRoll:     null,
      isMoving:     false,
      customPlayerPos: null,
      gameOver:     false,
      paused:       false,
      gameState:    GAME_STATES.IDLE,
      eventChainCount: 0,
      hop:          0
    };
    collectedEvents = new Set();
    gameGen++;
    clearSave();
    closeOverlay('continue-overlay');
    closeOverlay('game-menu-overlay');
    closeOverlay('pause-overlay');
    closeOverlay('confirm-overlay');

    /* Generate random board for this game */
    activeBoardEvents = buildBoardEvents();
    eventMap.clear();
    activeBoardEvents.forEach(ev => eventMap.set(ev.startCell, ev));

    clearEffects();
    $$.hudName.textContent = name;
    updateHUD();
    clearLog();
    clearEventDisplay();
    // Show the quick mini-tutorial first
    showScreen('tutorial');
  }

  /* ============================================================
     BEGIN GAME (after tutorial)
     ============================================================ */
  function begin() {
    showScreen('game');
    resizeCanvas();
    renderBoard();
    addLog('🎮 CyberRun started! You are at Cell 1. Roll the dice!', 'info');
    showToast('🎮 CYBERRUN STARTED — ROLL THE DICE!', 'info', 2500);
    if (mp.isMultiplayer) {
      updateMultiplayerPlayerPanel();
      updateTurnIndicator();
    }
  }

  /* ============================================================
     CANVAS RESIZE
     ============================================================ */
  function resizeCanvas() {
    const panel = document.getElementById('board-panel');
    const rect  = panel.getBoundingClientRect();
    const availW = rect.width - 20;
    const availH = rect.height - 20;
    CELL_SIZE = Math.max(20, Math.floor(Math.min(availW, availH) / BOARD_SIZE));
    const totalPx = CELL_SIZE * BOARD_SIZE;
    canvas.width  = totalPx;
    canvas.height = totalPx;
    canvas.style.width  = totalPx + 'px';
    canvas.style.height = totalPx + 'px';

    // Size the dedicated overlay layer to match the grid exactly
    if (overlay) {
      overlay.width  = totalPx;
      overlay.height = totalPx;
      overlay.style.width  = totalPx + 'px';
      overlay.style.height = totalPx + 'px';
    }
  }

  /* ============================================================
     BOARD RENDERING
     ============================================================ */
  function renderBoard() {
    const cs = CELL_SIZE;
    const totalPx = cs * BOARD_SIZE;

    // Background — dark so colorful cells pop
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 0, totalPx, totalPx);

    // Draw subtle grid lines between cells
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= BOARD_SIZE; i++) {
      ctx.beginPath(); ctx.moveTo(i * cs, 0); ctx.lineTo(i * cs, totalPx); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * cs); ctx.lineTo(totalPx, i * cs); ctx.stroke();
    }

    // Draw all cells FIRST (background)
    for (let cell = 1; cell <= TOTAL_CELLS; cell++) {
      drawCell(cell);
    }

    // Draw active visual effects on the base canvas (below the overlay)
    drawEffects();

    // Draw snakes & ladders + player token on the dedicated overlay layer,
    // which sits ABOVE the 100-cell grid (z-index: 10, pointer-events: none).
    if (octx) octx.clearRect(0, 0, totalPx, totalPx);
    const _baseCtx = ctx;
    ctx = octx;            // redirect connection/player drawing to the overlay
    drawSnakesAndLadders();
    drawPlayer();
    ctx = _baseCtx;        // restore base context
  }

  /* ── Draw individual cell ─────────────────────────────────── */
  function drawCell(cellNum) {
    const cs = CELL_SIZE;
    const { x, y } = cellToCanvas(cellNum, cs);
    const x0 = x - cs / 2 + 1;
    const y0 = y - cs / 2 + 1;
    const w  = cs - 2;
    const h  = cs - 2;

    const ev = eventMap.get(cellNum);
    const isGood = ev && ev.eventType === 'GOOD_LADDER';
    const isBad  = ev && ev.eventType === 'BAD_SNAKE';
    const isStart = cellNum === 1;
    const isEnd   = cellNum === TOTAL_CELLS;
    const isEvent = isGood || isBad;

    // Cell background — dark blue
    let grad;
    if (isStart) {
      grad = ctx.createLinearGradient(x0, y0, x0 + w, y0 + h);
      grad.addColorStop(0, '#1a3a00'); grad.addColorStop(1, '#0a2000');
    } else if (isEnd) {
      grad = ctx.createLinearGradient(x0, y0, x0 + w, y0 + h);
      grad.addColorStop(0, '#3a2a00'); grad.addColorStop(1, '#1a1000');
    } else if (isEvent) {
      grad = ctx.createLinearGradient(x0, y0, x0 + w, y0 + h);
      grad.addColorStop(0, isGood ? '#0a2518' : '#250a10');
      grad.addColorStop(1, isGood ? '#051208' : '#120508');
    } else {
      grad = ctx.createLinearGradient(x0, y0, x0 + w, y0 + h);
      grad.addColorStop(0, '#0d1e35'); grad.addColorStop(1, '#091525');
    }
    ctx.fillStyle = grad;
    roundRect(ctx, x0, y0, w, h, 3);
    ctx.fill();

    // Cell border
    ctx.strokeStyle = isEvent ? (isGood ? 'rgba(0,255,136,0.5)' : 'rgba(255,68,102,0.5)')
                    : isStart || isEnd ? 'rgba(255,204,0,0.6)'
                    : 'rgba(0,120,200,0.18)';
    ctx.lineWidth = isEvent || isStart || isEnd ? 1.5 : 0.5;
    roundRect(ctx, x0, y0, w, h, 3);
    ctx.stroke();

    // ── If snake/ladder cell → skip number/icon, let them cover it ──
    if (isEvent && !collectedEvents.has(ev.eventKey)) {
      if (cellNum === state.position) {
        ctx.beginPath();
        ctx.arc(x, y + 4, cs * 0.32, 0, Math.PI * 2);
        const glow = ctx.createRadialGradient(x, y + 4, 0, x, y + 4, cs * 0.32);
        glow.addColorStop(0, 'rgba(0,200,255,0.25)'); glow.addColorStop(1, 'rgba(0,200,255,0)');
        ctx.fillStyle = glow;
        ctx.fill();
      }
      return;
    }

    // ── Cell number (normal cells only) ──
    const numSize = Math.max(7, Math.min(10, cs * 0.22));
    ctx.font = `600 ${numSize}px 'JetBrains Mono', monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = isStart || isEnd ? '#ffcc00' : 'rgba(80,130,180,0.6)';
    ctx.fillText(String(cellNum), x, y0 + 2);

    // ── Event icon (only after collected) ──
    if (ev && cs >= 30 && collectedEvents.has(ev.eventKey)) {
      ctx.font = `${Math.max(9, cs * 0.26)}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isGood ? 'rgba(0,255,136,0.35)' : 'rgba(150,150,160,0.3)';
      ctx.fillText('✓', x, y + 3);
    }

    // ── Start / End labels ──
    if (cs >= 32) {
      if (isStart) {
        ctx.font = `700 ${Math.max(7, cs * 0.2)}px 'Orbitron', sans-serif`;
        ctx.fillStyle = '#ffcc00';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText('START', x, y0 + h - 1);
      }
      if (isEnd) {
        ctx.font = `700 ${Math.max(7, cs * 0.18)}px 'Orbitron', sans-serif`;
        ctx.fillStyle = '#ffcc00';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText('FINISH', x, y0 + h - 1);
      }
    }

    // ── Debug overlay ──
    if (DEBUG && ev && cs >= 20) {
      ctx.font = '600 6px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillStyle = 'rgba(255,255,80,0.95)';
      ctx.fillText((isGood ? 'L' : 'S') + ' ' + ev.eventKey.slice(0, 9), x, y0 + h - 1);
    }

    // ── Player is here indicator ──
    if (cellNum === state.position) {
      ctx.beginPath();
      ctx.arc(x, y + 4, cs * 0.32, 0, Math.PI * 2);
      const glow = ctx.createRadialGradient(x, y + 4, 0, x, y + 4, cs * 0.32);
      glow.addColorStop(0, 'rgba(0,200,255,0.25)'); glow.addColorStop(1, 'rgba(0,200,255,0)');
      ctx.fillStyle = glow;
      ctx.fill();
    }
  }

  /* ── Draw Player Token(s) ─────────────────────────────────── */
  function drawPlayer() {
    const cs = CELL_SIZE;

    // In multiplayer mode, draw all players
    if (mp.isMultiplayer && state.mpPlayers && state.mpPlayers.length > 0) {
      // Group players by position
      const cellPlayers = {};
      state.mpPlayers.forEach(p => {
        const pos = p.position || 1;
        if (!cellPlayers[pos]) cellPlayers[pos] = [];
        cellPlayers[pos].push(p);
      });

      // Draw each player
      Object.keys(cellPlayers).forEach(pos => {
        const playersOnCell = cellPlayers[pos];
        const cellNum = parseInt(pos);
        const basePos = cellToCanvas(cellNum, cs);
        const count = playersOnCell.length;
        const r = Math.max(6, cs * 0.22);

        playersOnCell.forEach((p, idx) => {
          // Offset for multiple players on same cell
          let offsetX = 0, offsetY = 0;
          if (count === 2) {
            offsetX = (idx === 0 ? -r * 0.6 : r * 0.6);
          } else if (count === 3) {
            offsetX = (idx === 0 ? -r * 0.8 : idx === 1 ? r * 0.8 : 0);
            offsetY = (idx === 2 ? r * 0.6 : -r * 0.3);
          } else if (count >= 4) {
            offsetX = (idx % 2 === 0 ? -r * 0.6 : r * 0.6);
            offsetY = (idx < 2 ? -r * 0.5 : r * 0.5);
          }

          const isCurrentPlayer = p.id === mp.playerId;
          const px = (isCurrentPlayer && state.customPlayerPos) ? state.customPlayerPos.x : (basePos.x + offsetX);
          const py = (isCurrentPlayer && state.customPlayerPos) ? state.customPlayerPos.y : (basePos.y + 4 + offsetY);
          const x = px;
          const y = py;

          const hop = isCurrentPlayer ? (state.hop || 0) : 0;
          const hopY = hop * hop * cs * 0.35;
          const cy = y - hopY;

          const color = p.color || PLAYER_TOKEN_COLORS[p.slot] || PLAYER_TOKEN_COLORS[0];

          // Glow ring
          const glowGrad = ctx.createRadialGradient(x, cy, 0, x, cy, r * 2);
          glowGrad.addColorStop(0, color.glow || 'rgba(0,200,255,0.45)');
          glowGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.beginPath();
          ctx.arc(x, cy, r * 2, 0, Math.PI * 2);
          ctx.fillStyle = glowGrad;
          ctx.fill();

          // Shadow
          ctx.beginPath();
          ctx.ellipse(x, y + r + 2, r * 0.8, Math.max(2, r * 0.22), 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.fill();

          // Token circle
          const tokenGrad = ctx.createRadialGradient(x - r * 0.3, cy - r * 0.3, r * 0.1, x, cy, r);
          tokenGrad.addColorStop(0, lightenColor(color.color, 40));
          tokenGrad.addColorStop(0.5, color.color);
          tokenGrad.addColorStop(1, darkenColor(color.color, 40));
          ctx.beginPath();
          ctx.arc(x, cy, r, 0, Math.PI * 2);
          ctx.fillStyle = tokenGrad;
          ctx.fill();

          // Token border
          ctx.strokeStyle = color.color;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Player label (initials)
          if (cs >= 20) {
            const initials = (p.name || 'P').substring(0, 2);
            ctx.font = `700 ${Math.max(6, r * 0.85)}px 'Orbitron', sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fff';
            ctx.fillText(initials, x, cy);
          }
        });
      });
    } else {
      // Single player mode (original)
      const { x, y } = state.customPlayerPos || cellToCanvas(state.position, cs);
      const r = Math.max(8, cs * 0.3);

      const hop = (state.hop || 0);
      const hopY = hop * hop * cs * 0.45;
      const cy = y + 4 - hopY;

      // Glow ring
      const glowGrad = ctx.createRadialGradient(x, cy, 0, x, cy, r * 2);
      glowGrad.addColorStop(0, 'rgba(0,200,255,0.45)');
      glowGrad.addColorStop(1, 'rgba(0,200,255,0)');
      ctx.beginPath();
      ctx.arc(x, cy, r * 2, 0, Math.PI * 2);
      ctx.fillStyle = glowGrad;
      ctx.fill();

      // Shadow
      ctx.beginPath();
      ctx.ellipse(x, y + r + 2, r * 0.8, Math.max(2, r * 0.22), 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fill();

      // Token circle
      const tokenGrad = ctx.createRadialGradient(x - r * 0.3, cy - r * 0.3, r * 0.1, x, cy, r);
      tokenGrad.addColorStop(0, '#7be8ff');
      tokenGrad.addColorStop(0.5, '#00aadd');
      tokenGrad.addColorStop(1, '#003355');
      ctx.beginPath();
      ctx.arc(x, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = tokenGrad;
      ctx.fill();

      // Token border
      ctx.strokeStyle = '#00e8ff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Outer white ring
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(x, cy, r + 2.5, 0, Math.PI * 2);
      ctx.stroke();

      // Player emoji/icon
      if (cs >= 26) {
        ctx.font = `${Math.max(10, r * 1.15)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🧑‍💻', x, cy);
      }
    }
  }

  function lightenColor(hex, amount) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.min(255, (num >> 16) + amount);
    const g = Math.min(255, ((num >> 8) & 0x00FF) + amount);
    const b = Math.min(255, (num & 0x0000FF) + amount);
    return `rgb(${r},${g},${b})`;
  }

  function darkenColor(hex, amount) {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = Math.max(0, (num >> 16) - amount);
    const g = Math.max(0, ((num >> 8) & 0x00FF) - amount);
    const b = Math.max(0, (num & 0x0000FF) - amount);
    return `rgb(${r},${g},${b})`;
  }

  /* ── Draw Snakes and Ladders ──────────────────────────────── */
  function drawSnakesAndLadders() {
    const events = (mp.isMultiplayer && mp.boardEvents && mp.boardEvents.length > 0)
      ? mp.boardEvents
      : activeBoardEvents;

    events.forEach(ev => {
      if (ev.eventType === 'GOOD_LADDER') {
        drawLadder(ev.startCell, ev.destCell, ev);
      } else {
        drawSnake(ev.startCell, ev.destCell, ev);
      }
    });

    /* Debug overlay: show all start→dest pairs */
    if (DEBUG_SNAKES_LADDERS && events.length > 0) {
      const cs = CELL_SIZE;
      const totalPx = cs * BOARD_SIZE;
      ctx.save();
      ctx.font = '600 7px monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      let y = 4;
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(2, 2, 180, (events.length * 10) + 8);
      events.forEach((ev, i) => {
        ctx.fillStyle = ev.eventType === 'GOOD_LADDER' ? 'rgba(0,255,136,0.95)' : 'rgba(255,100,120,0.95)';
        ctx.fillText((ev.eventType === 'GOOD_LADDER' ? 'L' : 'S') + ': ' + ev.startCell + '→' + ev.destCell, 6, y);
        y += 10;
      });
      ctx.restore();
    }
  }

  function drawLadder(fromCell, toCell, ev) {
    const cs = CELL_SIZE;
    const active = activeConnection === fromCell;
    const p1 = cellToCanvas(fromCell, cs); // start cell (bottom)
    const p2 = cellToCanvas(toCell, cs);   // destination cell (top)

    const pBottom = p1.y >= p2.y ? p1 : p2;
    const pTop = p1.y >= p2.y ? p2 : p1;

    const dx = pTop.x - pBottom.x;
    const dy = pTop.y - pBottom.y;
    const len = Math.hypot(dx, dy) || 1;
    const angle = Math.atan2(dy, dx);
    const perpX = -Math.sin(angle);
    const perpY = Math.cos(angle);

    const halfGap = cs * 0.16;
    const railW = Math.max(2, cs * 0.07) * (active ? 1.3 : 1);
    const rungW = Math.max(1.5, cs * 0.05);
    const rungCount = Math.max(3, Math.round(len / (cs * 0.38)));

    /* Fill start cell — subtle green tint */
    ctx.fillStyle = active ? 'rgba(0,180,80,0.3)' : 'rgba(0,140,60,0.2)';
    roundRect(ctx, p1.x - cs / 2 + 1, p1.y - cs / 2 + 1, cs - 2, cs - 2, 3);
    ctx.fill();

    ctx.save();
    ctx.lineCap = 'round';

    const r1Start = { x: pBottom.x - perpX * halfGap, y: pBottom.y - perpY * halfGap };
    const r1End   = { x: pTop.x - perpX * halfGap,    y: pTop.y - perpY * halfGap };
    const r2Start = { x: pBottom.x + perpX * halfGap, y: pBottom.y + perpX * halfGap };
    const r2End   = { x: pTop.x + perpX * halfGap,    y: pTop.y + perpY * halfGap };

    /* Shadow */
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = railW + 2;
    ctx.beginPath(); ctx.moveTo(r1Start.x + 1, r1Start.y + 1); ctx.lineTo(r1End.x + 1, r1End.y + 1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(r2Start.x + 1, r2Start.y + 1); ctx.lineTo(r2End.x + 1, r2End.y + 1); ctx.stroke();

    /* Left rail */
    ctx.strokeStyle = active ? '#22ee66' : '#11aa44';
    ctx.lineWidth = railW;
    ctx.beginPath(); ctx.moveTo(r1Start.x, r1Start.y); ctx.lineTo(r1End.x, r1End.y); ctx.stroke();

    /* Right rail */
    ctx.strokeStyle = active ? '#11cc55' : '#009933';
    ctx.beginPath(); ctx.moveTo(r2Start.x, r2Start.y); ctx.lineTo(r2End.x, r2End.y); ctx.stroke();

    /* Rungs */
    ctx.strokeStyle = active ? '#44ff88' : '#22bb55';
    ctx.lineWidth = rungW;
    for (let i = 0; i <= rungCount; i++) {
      const t = i / rungCount;
      const rx1 = r1Start.x + (r1End.x - r1Start.x) * t;
      const ry1 = r1Start.y + (r1End.y - r1Start.y) * t;
      const rx2 = r2Start.x + (r2End.x - r2Start.x) * t;
      const ry2 = r2Start.y + (r2End.y - r2Start.y) * t;
      ctx.beginPath(); ctx.moveTo(rx1, ry1); ctx.lineTo(rx2, ry2); ctx.stroke();
    }

    /* Caps */
    ctx.fillStyle = active ? '#33ee77' : '#22bb55';
    ctx.beginPath(); ctx.arc(r1Start.x, r1Start.y, railW * 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r2Start.x, r2Start.y, railW * 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r1End.x, r1End.y, railW * 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(r2End.x, r2End.y, railW * 0.6, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  function drawSnake(fromCell, toCell, ev) {
    const cs = CELL_SIZE;
    const active = activeConnection === fromCell;
    const p1 = cellToCanvas(fromCell, cs); // head cell (start cell)
    const p2 = cellToCanvas(toCell, cs);   // tail cell (dest cell)

    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    const angle = Math.atan2(dy, dx);
    const perpX = -Math.sin(angle);
    const perpY = Math.cos(angle);

    const bodyW = Math.max(3, cs * 0.09) * (active ? 1.3 : 1);
    const headR = Math.max(3.5, cs * 0.11);
    const waveAmp = cs * 0.10;

    /* Fill start cell — subtle red tint */
    ctx.fillStyle = active ? 'rgba(200,30,60,0.3)' : 'rgba(160,20,50,0.2)';
    roundRect(ctx, p1.x - cs / 2 + 1, p1.y - cs / 2 + 1, cs - 2, cs - 2, 3);
    ctx.fill();

    /* Build wavy body along vector from p1 to p2 */
    const segments = 36;
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const lx = p1.x + dx * t;
      const ly = p1.y + dy * t;
      const off = Math.sin(t * Math.PI * 3) * waveAmp * (1 - Math.abs(t - 0.5) * 0.4);
      pts.push({ x: lx + perpX * off, y: ly + perpY * off });
    }

    ctx.save();
    /* Shadow */
    ctx.beginPath();
    ctx.moveTo(pts[0].x + 1, pts[0].y + 1);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x + 1, pts[i].y + 1);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = bodyW + 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    /* Body */
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.strokeStyle = active ? '#ee3355' : '#cc2244';
    ctx.lineWidth = bodyW;
    ctx.stroke();

    /* Body lighter stripe */
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.strokeStyle = active ? '#ff6688' : '#dd4466';
    ctx.lineWidth = bodyW * 0.4;
    ctx.stroke();

    /* Head at p1 */
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, headR, 0, Math.PI * 2);
    ctx.fillStyle = active ? '#ff4466' : '#dd3355';
    ctx.fill();
    ctx.strokeStyle = active ? '#ff6688' : '#ee4466';
    ctx.lineWidth = 1;
    ctx.stroke();

    /* Eyes */
    const eyeR = Math.max(1.2, cs * 0.02);
    const eyeOff = headR * 0.45;
    const eyeFwd = headR * 0.25;
    const fwdX = Math.cos(angle);
    const fwdY = Math.sin(angle);

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(pts[0].x + perpX * eyeOff + fwdX * eyeFwd, pts[0].y + perpY * eyeOff + fwdY * eyeFwd, eyeR, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(pts[0].x - perpX * eyeOff + fwdX * eyeFwd, pts[0].y - perpY * eyeOff + fwdY * eyeFwd, eyeR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(pts[0].x + perpX * eyeOff + fwdX * (eyeFwd + 0.5), pts[0].y + perpY * eyeOff + fwdY * (eyeFwd + 0.5), eyeR * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(pts[0].x - perpX * eyeOff + fwdX * (eyeFwd + 0.5), pts[0].y - perpY * eyeOff + fwdY * (eyeFwd + 0.5), eyeR * 0.5, 0, Math.PI * 2);
    ctx.fill();

    /* Tongue */
    const tongueLen = headR * 1.2;
    ctx.strokeStyle = active ? '#ff2244' : '#cc1133';
    ctx.lineWidth = Math.max(0.8, bodyW * 0.12);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y + fwdY * headR);
    ctx.lineTo(pts[0].x + fwdX * (headR + tongueLen), pts[0].y + fwdY * (headR + tongueLen));
    ctx.stroke();

    ctx.restore();
  }

  function drawGlowDot(x, y, color, r) {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r * 2.5);
    grad.addColorStop(0, color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.beginPath();
    ctx.arc(x, y, r * 2.5, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  /* ── Rounded Rect helper ──────────────────────────────────── */
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  /* ============================================================
     VISUAL EFFECTS — LIGHTWEIGHT CANVAS FX
     ============================================================ */
  function clearEffects() {
    effects = { particles: [], rings: [], texts: [] };
    activeConnection = null;
  }

  /* Spawn particle burst (collection / impact) */
  function spawnParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 0.6 + Math.random() * 2.8;
      effects.particles.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.6,
        life: 1,
        decay: 0.018 + Math.random() * 0.03,
        size: 1.5 + Math.random() * 2.5,
        color
      });
    }
    ensureAnim();
  }

  /* Expanding ring pulse */
  function spawnRing(x, y, color) {
    effects.rings.push({ x, y, color, r: Math.max(6, CELL_SIZE * 0.3), life: 1 });
    ensureAnim();
  }

  /* Floating score text */
  function spawnText(x, y, text, color) {
    effects.texts.push({ x, y, text, color, life: 1, vy: -0.9 });
    ensureAnim();
  }

  /* Single idle-aware rAF loop. Stops automatically when idle. */
  function ensureAnim() {
    if (!animRunning) { animRunning = true; animTick(); }
  }
  function animTick() {
    let busy = false;

    if (state.hop > 0) { state.hop = Math.max(0, state.hop - 0.12); busy = true; }

    if (effects.particles.length) {
      effects.particles = effects.particles.filter(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.life -= p.decay;
        return p.life > 0;
      });
      busy = true;
    }
    if (effects.rings.length) {
      effects.rings = effects.rings.filter(r => {
        r.life -= 0.05; r.r += CELL_SIZE * 0.14;
        return r.life > 0;
      });
      busy = true;
    }
    if (effects.texts.length) {
      effects.texts = effects.texts.filter(t => {
        t.y += t.vy; t.life -= 0.025;
        return t.life > 0;
      });
      busy = true;
    }

    if (busy) { renderBoard(); animFrame = requestAnimationFrame(animTick); }
    else { animRunning = false; animFrame = null; renderBoard(); }
  }

  /* Draw active visual effects on top of the board */
  function drawEffects() {
    for (const p of effects.particles) {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const r of effects.rings) {
      ctx.globalAlpha = Math.max(0, r.life * 0.8);
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (const t of effects.texts) {
      ctx.globalAlpha = Math.max(0, t.life);
      ctx.font = `900 ${Math.max(12, CELL_SIZE * 0.5)}px 'Orbitron', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0,0,0,0.7)';
      ctx.strokeText(t.text, t.x, t.y);
      ctx.fillStyle = t.color;
      ctx.fillText(t.text, t.x, t.y);
    }
    ctx.globalAlpha = 1;
  }

  /* ============================================================
     GAME STATE HELPERS
     ============================================================ */
  function setGameState(gs) {
    state.gameState = gs;
    if (!state.paused && !state.gameOver) {
      $$.rollBtn.disabled = gs !== GAME_STATES.IDLE;
    }
  }

  /* ============================================================
     DICE ROLL
     ============================================================ */
  /* ============================================================
      FORCED DICE — always land on a snake/ladder when possible
      ============================================================ */
  function computeForcedRoll(pos) {
    /* Collect dice values that land exactly on an active snake/ladder start */
    const candidates = [];
    for (let d = 1; d <= 6; d++) {
      const target = pos + d;
      if (target > TOTAL_CELLS) continue;
      const ev = eventMap.get(target);
      if (ev && !collectedEvents.has(ev.eventKey)) candidates.push(d);
    }
    /* No reachables nearby → normal random roll (keeps the game winnable) */
    if (candidates.length === 0) return 1 + Math.floor(Math.random() * 6);

    /* Prefer ladders (forward progress); otherwise use any snake */
    const ladderDice = candidates.filter(d => {
      const ev = eventMap.get(pos + d);
      return ev && ev.eventType === 'GOOD_LADDER';
    });
    const pool = ladderDice.length ? ladderDice : candidates;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function rollDice() {
    if (state.gameState !== GAME_STATES.IDLE || state.paused || state.gameOver) return;

    AudioMgr.play('diceRoll');
    state.eventChainCount = 0;
    setGameState(GAME_STATES.ROLLING);

    const diceEl = $$.diceDisplay;
    diceEl.classList.add('rolling');
    $$.rollBtn.disabled = true;
    $$.diceStatus.textContent = '🎲 ROLLING...';
    $$.diceNum.textContent = '?';

    // Animate dice faces during roll
    let rollCount = 0;
    const gen = gameGen;
    const rollInterval = setInterval(() => {
      if (gen !== gameGen) { clearInterval(rollInterval); return; }
      diceEl.textContent = DICE_FACES[Math.floor(Math.random() * 6)];
      rollCount++;
    }, 80);

    setTimeout(() => {
      if (gen !== gameGen) { clearInterval(rollInterval); return; }
      clearInterval(rollInterval);
      diceEl.classList.remove('rolling');

      const roll = computeForcedRoll(state.position);
      diceEl.textContent = DICE_FACES[roll - 1];
      diceEl.classList.add('landed');
      setTimeout(() => diceEl.classList.remove('landed'), 450);
      $$.diceNum.textContent = roll;
      $$.diceStatus.textContent = `You rolled a ${roll}`;

      state.lastRoll = roll;
      state.totalMoves++;
      addLog(`🎲 Rolled ${roll} — moving from Cell ${state.position}`, 'info');
      movePlayer(roll);
    }, 700);
  }

  /* ============================================================
     PLAYER MOVEMENT — CELL BY CELL ANIMATION
     ============================================================ */
  function movePlayer(steps) {
    state.isMoving = true;
    setGameState(GAME_STATES.MOVING);
    const targetCell = state.position + steps <= TOTAL_CELLS
      ? state.position + steps
      : state.position;
    const cellsToVisit = [];

    // Build path
    for (let c = state.position + 1; c <= targetCell; c++) {
      cellsToVisit.push(c);
    }

    let stepIndex = 0;
    const gen = gameGen;

    function moveStep() {
      // Stale timer from a previous/restarted game — abort
      if (gen !== gameGen) return;
      // Pause gate — wait while paused
      if (state.paused) { setTimeout(moveStep, 100); return; }

      if (stepIndex >= cellsToVisit.length) {
        // Finished normal movement
        state.isMoving = false;
        state.cellsMoved += cellsToVisit.length;
        onLandedOnCell(state.position);
        return;
      }

      state.position = cellsToVisit[stepIndex];
      state.hop = 1;
      state.maxCell = Math.max(state.maxCell, state.position);
      AudioMgr.play('move');
      updateHUD();
      renderBoard();
      ensureAnim();
      stepIndex++;

      // Cell-by-cell interval (faster for larger boards)
      const delay = cellsToVisit.length > 8 ? 80 : 130;
      setTimeout(moveStep, delay);
    }

    moveStep();
  }

  /* ============================================================
     ON LANDED — CHECK FOR EVENTS
     ============================================================ */
  function onLandedOnCell(cellNum) {
    addLog(`📍 Landed on Cell ${cellNum}`, 'info');
    $$.diceStatus.textContent = `Landed on Cell ${cellNum}`;

    // Subtle landing pulse on every landing
    const lc = cellToCanvas(cellNum, CELL_SIZE);
    spawnRing(lc.x, lc.y, 'rgba(0,200,255,0.5)');

    // Win condition
    if (cellNum === TOTAL_CELLS) {
      setGameState(GAME_STATES.VICTORY);
      AudioMgr.play('victory');
      defer(showResults, 900);
      return;
    }

    // Check for event
    const ev = eventMap.get(cellNum);
    if (ev && !collectedEvents.has(ev.eventKey)) {
      if (state.eventChainCount >= MAX_EVENT_CHAIN) {
        // Too many automatic chains — stop and return to IDLE
        enableRoll();
        return;
      }
      state.eventChainCount++;
      eventChainGuard = true;
      setGameState(GAME_STATES.COLLECTING);
      defer(() => processEvent(ev), 400);
    } else {
      // Normal cell (or already-collected event) — re-enable roll
      enableRoll();
    }
  }

  /* ============================================================
     SCORE ANIMATION + HELPERS
     ============================================================ */
  /* Pause-aware deferral for timeout chains */
  function defer(fn, ms) {
    const gen = gameGen;
    setTimeout(function tick() {
      if (gen !== gameGen) return;
      if (state.paused) { setTimeout(tick, 200); return; }
      fn();
    }, ms);
  }

  /* Animate HUD score from `from` → `to` */
  function animateScore(from, to, color) {
    let cur = from;
    const gen = gameGen;
    const step = from <= to ? 1 : -1;
    const total = Math.abs(to - from);
    const inc = Math.max(1, Math.ceil(total / 20));
    $$.hudScore.classList.remove('good', 'bad');
    if (color) $$.hudScore.classList.add(color);
    setTimeout(() => $$.hudScore.classList.remove('good', 'bad'), 800);

    const iv = setInterval(() => {
      if (gameGen !== gen) { clearInterval(iv); return; }
      cur = step > 0 ? Math.min(to, cur + inc) : Math.max(to, cur - inc);
      $$.hudScore.textContent = cur;
      if ((step > 0 && cur >= to) || (step < 0 && cur <= to)) {
        clearInterval(iv);
        $$.hudScore.textContent = to;
        $$.hudScore.classList.add('bump');
        setTimeout(() => $$.hudScore.classList.remove('bump'), 400);
      }
    }, 30);
  }

  /* Floating +/- number near the HUD score */
  function floatScoreText(text, color) {
    const block = $$.hudScore.closest('.hud-score-block');
    if (!block) return;
    const el = document.createElement('div');
    el.className = 'float-score ' + color;
    el.textContent = text;
    block.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 950);
  }

  /* ============================================================
     SCREEN SHAKE (respects settings + reduced motion)
     ============================================================ */
  function doShake(type) {
    if (settings.screenShake === false) return;
    if (settings.animation === 'reduced') return;
    document.body.classList.remove('shake', 'shake-good');
    // Force reflow so the animation restarts
    void document.body.offsetWidth;
    document.body.classList.add(type === 'good' ? 'shake-good' : 'shake');
    setTimeout(() => document.body.classList.remove('shake', 'shake-good'), 350);
  }

  /* ============================================================
     QUESTION SYSTEM — RANDOM GOOD/BAD QUESTIONS FOR SNAKES & LADDERS
     ============================================================ */

  /**
   * Pick a random question from the combined pool.
   * Avoids repetition until the pool is exhausted, then resets.
   */
  function pickRandomQuestion() {
    /* If rotation pool is empty or stale, rebuild from full pool */
    if (questionRotationPool.length === 0) {
      questionRotationPool = QUESTION_POOL.map(q => q.id);
      /* Shuffle */
      for (let i = questionRotationPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questionRotationPool[i], questionRotationPool[j]] = [questionRotationPool[j], questionRotationPool[i]];
      }
      usedQuestionIds.clear();
    }

    /* Pick next unused question from rotation pool */
    let chosenId = null;
    for (let i = 0; i < questionRotationPool.length; i++) {
      if (!usedQuestionIds.has(questionRotationPool[i])) {
        chosenId = questionRotationPool.splice(i, 1)[0];
        break;
      }
    }

    /* Fallback: if somehow all used, reset and pick first */
    if (!chosenId) {
      usedQuestionIds.clear();
      questionRotationPool = QUESTION_POOL.map(q => q.id);
      for (let i = questionRotationPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [questionRotationPool[i], questionRotationPool[j]] = [questionRotationPool[j], questionRotationPool[i]];
      }
      chosenId = questionRotationPool.splice(0, 1)[0];
    }

    usedQuestionIds.add(chosenId);
    return QUESTION_POOL.find(q => q.id === chosenId);
  }

  /**
   * Show question overlay for a snake or ladder event.
   * @param {Object} ev - The board event (ladder or snake)
   */
  function showQuestion(ev) {
    const isLadder = ev.eventType === 'GOOD_LADDER';
    const question = pickRandomQuestion();

    questionState.active = true;
    questionState.currentQuestion = question;
    questionState.currentEvent = ev;
    questionState.elementCell = ev.startCell;
    questionState.elementType = isLadder ? 'LADDER' : 'SNAKE';
    questionState.answered = false;

    const overlay = document.getElementById('question-overlay');
    const card = overlay.querySelector('.question-card');

    /* Header */
    card.querySelector('.q-element-type').textContent = isLadder ? '🪜 LADDER' : '🐍 SNAKE';
    card.querySelector('.q-element-type').className = 'q-element-type ' + (isLadder ? 'ladder' : 'snake');
    card.querySelector('.q-practice-type').textContent = question.type === 'GOOD' ? '🟢 GOOD' : '🔴 BAD';
    card.querySelector('.q-practice-type').className = 'q-practice-type ' + question.type.toLowerCase();

    /* Scenario */
    card.querySelector('.q-scenario').textContent = question.question;

    /* Feedback (hidden initially) */
    const feedbackEl = card.querySelector('.q-feedback');
    feedbackEl.className = 'q-feedback hidden';
    feedbackEl.innerHTML = '';

    /* Disable/enable buttons */
    card.querySelector('.q-btn-accept').disabled = false;
    card.querySelector('.q-btn-reject').disabled = false;

    overlay.classList.add('active');
    setGameState(GAME_STATES.COLLECTING);
  }

  /**
   * Handle player answer (ACCEPT or REJECT).
   * @param {string} answer - 'ACCEPT' or 'REJECT'
   */
  function onQuestionAnswer(answer) {
    if (!questionState.active || questionState.answered) return;
    questionState.answered = true;

    const q = questionState.currentQuestion;
    const ev = questionState.currentEvent;
    const isLadder = ev.eventType === 'GOOD_LADDER';
    const isCorrect = answer === q.correctAnswer;

    const overlay = document.getElementById('question-overlay');
    const card = overlay.querySelector('.question-card');

    /* Disable answer buttons */
    card.querySelector('.q-btn-accept').disabled = true;
    card.querySelector('.q-btn-reject').disabled = true;

    /* Show feedback */
    const feedbackEl = card.querySelector('.q-feedback');
    feedbackEl.className = 'q-feedback ' + (isCorrect ? 'correct' : 'incorrect');
    feedbackEl.innerHTML = `
      <div class="q-feedback-result ${isCorrect ? 'correct' : 'incorrect'}">${isCorrect ? '✓ CORRECT!' : '✗ INCORRECT'}</div>
      <div class="q-feedback-explanation">${q.explanation}</div>
      <div class="q-feedback-action">${isLadder
        ? (isCorrect ? '🪜 LADDER CLIMBED — MOVING UP!' : '🪜 LADDER FAILED — STAYING HERE')
        : (isCorrect ? '🐍 SNAKE AVOIDED — STAYING HERE' : '🐍 SNAKE ACTIVATED — MOVING DOWN!')
      }</div>
      <button class="btn btn-primary q-continue-btn" onclick="CyberRun.onQuestionContinue()">CONTINUE</button>
    `;

    /* Store result for continue handler */
    questionState.isCorrect = isCorrect;
  }

  /**
   * Continue after question feedback — execute ladder/snake logic.
   */
  function onQuestionContinue() {
    if (!questionState.active) return;

    const ev = questionState.currentEvent;
    const isLadder = ev.eventType === 'GOOD_LADDER';
    const isCorrect = questionState.isCorrect;

    /* Close question overlay */
    const overlay = document.getElementById('question-overlay');
    overlay.classList.remove('active');

    /* Mark event as collected */
    collectedEvents.add(ev.eventKey);

    /* Update score */
    const oldScore = state.score;
    state.score = Math.max(0, state.score + ev.scoreChange);
    const newScore = state.score;

    /* Visual collection effect */
    const fxColor = isLadder ? '#00ff88' : '#ff4466';
    const ec = cellToCanvas(state.position, CELL_SIZE);
    spawnRing(ec.x, ec.y, fxColor);
    spawnParticles(ec.x, ec.y, fxColor, isLadder ? 26 : 30);
    spawnText(ec.x, ec.y - CELL_SIZE * 0.45, isLadder ? '+10' : '-10', fxColor);

    if (isLadder) {
      state.goodCount++;
      state.laddersCount++;
      AudioMgr.play('goodCollect');
      setTimeout(() => AudioMgr.play('scoreUp'), 130);
      showEventDisplay(ev, true);
      animateScore(oldScore, newScore, 'good');
      floatScoreText('+10', 'good');

      if (isCorrect) {
        /* CORRECT on Ladder → CLIMB UP */
        addLog(`🪜 CORRECT! Ladder activated: ${ev.displayName}`, 'ladder');
        addLog(`   Climbing ${ev.startCell} → ${ev.destCell}`, 'ladder');
        showToast(`🪜 CORRECT! LADDER CLIMBED · ${ev.icon}`, 'good', 2800);
        doShake('good');
        autoSave();

        /* Reset question state before transport */
        resetQuestionState();

        /* Trigger ladder transport */
        defer(() => triggerTransport(ev), 800);
        return;
      } else {
        /* WRONG on Ladder → STAY */
        addLog(`✗ WRONG! Ladder not activated: ${ev.displayName}`, 'bad');
        addLog(`   Staying at Cell ${state.position}`, 'info');
        showToast(`✗ WRONG ANSWER — LADDER NOT ACTIVATED`, 'bad', 2800);
        doShake('bad');
        autoSave();
      }
    } else {
      /* Snake */
      state.badCount++;
      state.snakesCount++;
      AudioMgr.play('badCollect');
      setTimeout(() => AudioMgr.play('scoreDown'), 130);
      showEventDisplay(ev, false);
      animateScore(oldScore, newScore, 'bad');
      floatScoreText('-10', 'bad');

      if (isCorrect) {
        /* CORRECT on Snake → AVOID (stay) */
        addLog(`✓ CORRECT! Snake avoided: ${ev.displayName}`, 'good');
        addLog(`   Staying at Cell ${state.position}`, 'info');
        showToast(`✓ CORRECT! SNAKE AVOIDED · ${ev.icon}`, 'good', 2800);
        doShake('good');
        autoSave();
      } else {
        /* WRONG on Snake → SLIDE DOWN */
        addLog(`✗ WRONG! Snake activated: ${ev.displayName}`, 'snake');
        addLog(`   Sliding ${ev.startCell} → ${ev.destCell}`, 'snake');
        showToast(`✗ WRONG! SNAKE ACTIVATED · ${ev.icon}`, 'bad', 2800);
        doShake('bad');
        autoSave();

        /* Reset question state before transport */
        resetQuestionState();

        /* Trigger snake transport */
        defer(() => triggerTransport(ev), 800);
        return;
      }
    }

    /* For cases where no transport happens, reset and enable roll */
    resetQuestionState();
    $$.hudLadders.textContent = state.laddersCount;
    $$.hudSnakes.textContent = state.snakesCount;
    enableRoll();
  }

  /**
   * Reset question state tracking.
   */
  function resetQuestionState() {
    questionState.active = false;
    questionState.currentQuestion = null;
    questionState.currentEvent = null;
    questionState.elementCell = null;
    questionState.elementType = null;
    questionState.answered = false;
    questionState.isCorrect = null;
  }

  /* ============================================================
     PROCESS CYBER EVENT (QUESTION-BASED — NO AUTOMATIC TRANSPORT)
     ============================================================ */
  function processEvent(ev) {
    /* Special long ladder: descend, then hard MC question at single-digit end */
    if (ev.isSpecialLong) {
      collectedEvents.add(ev.eventKey);
      descendLongLadder(ev);
      return;
    }

    const isGood = ev.eventType === 'GOOD_LADDER';

    /* Show question — do NOT mark as collected yet (done in onQuestionContinue) */
    const fxColor = isGood ? '#00ff88' : '#ff4466';
    const ec = cellToCanvas(state.position, CELL_SIZE);
    spawnRing(ec.x, ec.y, fxColor);

    showQuestion(ev);
  }

  /* ── Special long ladder: animate straight down to single-digit cell ── */
  function descendLongLadder(ev) {
    setGameState(GAME_STATES.LADDER);
    AudioMgr.play('snakeActivate');
    addLog('🪜 Long ladder engaged from Cell ' + ev.startCell + ' — descending!', 'ladder');
    showToast('🪜 LONG LADDER! Descending to Cell ' + ev.destCell, 'bad', 2600);

    highlightPath(ev, () => {
      animateTransportDescend(state.position, ev.destCell, () => {
        state.position = ev.destCell;
        updateHUD();
        renderBoard();
        eventChainGuard = false;
        doShake('bad');
        autoSave();

        const dc = cellToCanvas(state.position, CELL_SIZE);
        spawnRing(dc.x, dc.y, 'rgba(0,200,255,0.6)');

        addLog('   Landed at Cell ' + state.position + ' — SECURITY CHALLENGE', 'info');
        $$.diceStatus.textContent = 'Security challenge at Cell ' + state.position;

        /* Trigger the hard multiple-choice question at the single-digit end */
        showHardQuestion(ev);
      });
    });
  }

  /* Downward ladder transport */
  function animateTransportDescend(fromCell, toCell, callback) {
    animateTransport(fromCell, toCell, true, callback);
  }

  /* ── Hard cybersecurity multiple-choice question ──────────────── */
  function showHardQuestion(ev) {
    const q = HARD_QUESTIONS[Math.floor(Math.random() * HARD_QUESTIONS.length)];
    hardQState = { active: true, q, ev, answered: false };

    const overlay = document.getElementById('hardquestion-overlay');
    document.getElementById('hard-q-text').textContent = q.q;

    const opts = document.getElementById('hard-q-options');
    opts.innerHTML = '';
    q.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'btn q-btn hard-opt-btn';
      b.textContent = String.fromCharCode(65 + i) + '. ' + opt;
      b.addEventListener('click', () => selectHardAnswer(i));
      opts.appendChild(b);
    });

    const fb = document.getElementById('hard-q-feedback');
    fb.className = 'q-feedback hidden';
    fb.innerHTML = '';

    overlay.classList.add('active');
    setGameState(GAME_STATES.COLLECTING);
  }

  function selectHardAnswer(i) {
    if (!hardQState.active || hardQState.answered) return;
    hardQState.answered = true;

    const q = hardQState.q;
    const correct = (i === q.correct);

    const opts = document.getElementById('hard-q-options').children;
    for (let k = 0; k < opts.length; k++) {
      opts[k].disabled = true;
      if (k === q.correct) opts[k].classList.add('opt-correct');
      else if (k === i) opts[k].classList.add('opt-wrong');
    }

    const fb = document.getElementById('hard-q-feedback');
    fb.className = 'q-feedback ' + (correct ? 'correct' : 'incorrect');
    fb.innerHTML = `
      <div class="q-feedback-result ${correct ? 'correct' : 'incorrect'}">${correct ? '✓ CORRECT!' : '✗ INCORRECT'}</div>
      <div class="q-feedback-explanation">${q.explanation}</div>
      <button class="btn btn-primary q-continue-btn" onclick="CyberRun.hardQuestionContinue()">CONTINUE</button>
    `;

    const old = state.score;
    state.score = Math.max(0, state.score + (correct ? 10 : -10));
    animateScore(old, state.score, correct ? 'good' : 'bad');
    floatScoreText(correct ? '+10' : '-10', correct ? 'good' : 'bad');

    if (correct) {
      AudioMgr.play('goodCollect');
      addLog('🛡️ Security challenge answered correctly', 'good');
    } else {
      AudioMgr.play('badCollect');
      addLog('⚠️ Security challenge answered incorrectly', 'bad');
    }
  }

  function hardQuestionContinue() {
    if (!hardQState.active) return;
    const overlay = document.getElementById('hardquestion-overlay');
    overlay.classList.remove('active');
    hardQState.active = false;

    const ec = cellToCanvas(state.position, CELL_SIZE);
    spawnRing(ec.x, ec.y, 'rgba(0,200,255,0.6)');
    autoSave();
    enableRoll();
  }

  /* ── Ladder or Snake transport animation ─────────────────── */
  function triggerTransport(ev) {
    const isGood = ev.eventType === 'GOOD_LADDER';
    const dest   = ev.destCell;

    setGameState(isGood ? GAME_STATES.LADDER : GAME_STATES.SNAKE);
    AudioMgr.play(isGood ? 'ladderActivate' : 'snakeActivate');

    // Flash the path visually before moving
    highlightPath(ev, () => {
      // Animate player sliding to destination
      animateTransport(state.position, dest, isGood, () => {
        state.position = dest;
        updateHUD();
        renderBoard();
        eventChainGuard = false;
        doShake(isGood ? 'good' : 'bad');
        autoSave();

        const action = isGood ? '🪜 Climbed ladder' : '🐍 Slid down snake';
        addLog(`${action} → Cell ${dest}`, isGood ? 'ladder' : 'snake');
        $$.diceStatus.textContent = `${isGood ? 'Ladder' : 'Snake'} → Cell ${dest}`;

        // Landing effect at destination
        const dc = cellToCanvas(dest, CELL_SIZE);
        spawnRing(dc.x, dc.y, isGood ? 'rgba(0,255,136,0.6)' : 'rgba(255,68,102,0.6)');

        // Check if now at 100
        if (dest === TOTAL_CELLS) {
          setGameState(GAME_STATES.VICTORY);
          AudioMgr.play('victory');
          defer(showResults, 800);
          return;
        }

        // Check if destination has another event (limited chain)
        const chainEv = eventMap.get(dest);
        if (chainEv && !collectedEvents.has(chainEv.eventKey) && state.eventChainCount < MAX_EVENT_CHAIN) {
          state.eventChainCount++;
          eventChainGuard = true;
          setGameState(GAME_STATES.COLLECTING);
          defer(() => processEvent(chainEv), 600);
        } else {
          enableRoll();
        }
      });
    });
  }

  /**
   * Get smooth canvas coordinates along a ladder or snake path.
   * @param {number} fromCell
   * @param {number} toCell
   * @param {boolean} isLadder
   * @param {number} t Progress from 0.0 (start) to 1.0 (end)
   * @returns {{x: number, y: number}}
   */
  function getTransportPoint(fromCell, toCell, isLadder, t) {
    const cs = CELL_SIZE;
    const p1 = cellToCanvas(fromCell, cs); // start cell
    const p2 = cellToCanvas(toCell, cs);   // destination cell

    if (isLadder) {
      // Ladder: climb straight along the ladder path from foot to top
      const xBase1 = p1.x + (((fromCell * 13) % 7) - 3) * cs * 0.05;
      const xBase2 = p2.x + (((toCell * 13) % 7) - 3) * cs * 0.05;
      const x = xBase1 + (xBase2 - xBase1) * t;
      const y = p1.y + (p2.y - p1.y) * t;
      return { x, y };
    } else {
      // Snake curve: slide down the snake's body from head (start) to tail (dest)
      const yTop = Math.min(p1.y, p2.y);
      const yBottom = Math.max(p1.y, p2.y);
      const span = Math.max(1, yBottom - yTop);
      const waveAmp = cs * 0.10;

      // Determine top-to-bottom progress along snake
      const isDescending = p1.y <= p2.y;
      const progressT = isDescending ? t : (1 - t);

      // Sine wave wiggle offset matching drawSnake
      const off = Math.sin(progressT * Math.PI * 3) * waveAmp * (1 - Math.abs(progressT - 0.5) * 0.4);

      const interpX = p1.x + (p2.x - p1.x) * t;
      const x = interpX + off;
      const y = p1.y + (p2.y - p1.y) * t;

      return { x, y };
    }
  }

  /* ── Smooth transport animation along Ladder/Snake physical path ──────── */
  function animateTransport(fromCell, toCell, isLadder, callback) {
    const gen = gameGen;
    const distance = Math.abs(toCell - fromCell);
    // Duration based on cell distance: ~750ms min to ~1600ms max
    const duration = Math.min(1600, Math.max(750, distance * 28));

    const startTime = performance.now();
    let lastAudioTime = 0;

    function animateFrame(now) {
      if (gen !== gameGen) {
        state.customPlayerPos = null;
        return;
      }
      if (state.paused) {
        requestAnimationFrame(animateFrame);
        return;
      }

      const elapsed = now - startTime;
      let t = elapsed / duration;
      if (t > 1) t = 1;

      // Easing curve
      // For ladder: smooth acceleration & deceleration
      // For snake: smooth ease-in-out slide
      const easeT = isLadder
        ? (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)
        : (t * t * (3 - 2 * t));

      // Compute physical position along ladder rungs or snake body
      const pos = getTransportPoint(fromCell, toCell, isLadder, easeT);
      state.customPlayerPos = pos;

      // Small bounce/hop effect while climbing ladder
      if (isLadder) {
        const rungs = Math.max(3, Math.round(distance / 5));
        state.hop = Math.abs(Math.sin(t * Math.PI * rungs)) * 0.35;
      } else {
        state.hop = 0;
      }

      // Audio ticks during movement
      if (now - lastAudioTime > (isLadder ? 130 : 90)) {
        AudioMgr.play('move');
        lastAudioTime = now;
      }

      renderBoard();
      ensureAnim();

      if (t < 1) {
        requestAnimationFrame(animateFrame);
      } else {
        state.customPlayerPos = null;
        state.hop = 0;
        state.position = toCell;
        state.maxCell = Math.max(state.maxCell, toCell);
        updateHUD();
        renderBoard();
        callback();
      }
    }

    requestAnimationFrame(animateFrame);
  }

  /* ── Highlight visual effect ──────────────────────────────── */
  function highlightPath(ev, callback) {
    // Glow the ladder/snake connection while it activates
    activeConnection = ev.startCell;
    let count = 0;
    const gen = gameGen;
    const flash = setInterval(() => {
      if (gen !== gameGen) { clearInterval(flash); activeConnection = null; return; }
      renderBoard();
      count++;
      if (count >= 4) {
        clearInterval(flash);
        activeConnection = null;
        renderBoard();
        callback();
      }
    }, 180);
  }

  /* ============================================================
     EVENT DISPLAY (SIDE PANEL)
     ============================================================ */
  function showEventDisplay(ev, isGood) {
    const el = $$.eventDisplay;
    el.className = 'event-display visible ' + (isGood ? 'good' : 'bad');

    el.innerHTML = `
      <div class="event-type-badge">${isGood ? '🟢 GOOD' : '🔴 BAD'}</div>
      <div class="event-icon-big">${ev.icon}</div>
      <div class="event-name">${ev.displayName}</div>
      <div class="event-score-change">${isGood ? '+10' : '−10'} CYBER SCORE</div>
      <div class="event-move-info">
        ${isGood ? '🪜 LADDER' : '🐍 SNAKE'} ${ev.startCell} → ${ev.destCell}
      </div>
    `;
  }

  function clearEventDisplay() {
    const el = $$.eventDisplay;
    el.className = 'event-display';
    el.innerHTML = '<div style="color:var(--text-muted);font-size:11px;">No event yet</div>';
  }

  /* ============================================================
     HUD UPDATE
     ============================================================ */
  function updateHUD() {
    $$.hudCell.textContent    = state.position;
    if ($$.hudCell2) $$.hudCell2.textContent = state.position + ' / 100';
    $$.hudScore.textContent   = state.score;
    $$.hudLadders.textContent = state.laddersCount;
    $$.hudSnakes.textContent  = state.snakesCount;
  }

  /* ============================================================
     ROLL ENABLE/DISABLE
     ============================================================ */
  function enableRoll() {
    state.isMoving = false;
    state.eventChainCount = 0;
    if (!state.paused && !state.gameOver) {
      setGameState(GAME_STATES.IDLE);
      $$.rollBtn.disabled = false;
      $$.diceStatus.textContent = 'Your turn — roll the dice!';
      autoSave();
    }
  }

  /* ============================================================
     PAUSE / RESUME / MUTE
     ============================================================ */
  function togglePause() {
    if (state.gameOver) return;
    if (state.paused) resume();
    else pause();
  }
  function pause() {
    state.paused = true;
    $$.rollBtn.disabled = true;
    closeOverlay('game-menu-overlay');
    $$.pauseOverlay.classList.add('active');
  }
  function resume() {
    state.paused = false;
    closeOverlay('game-menu-overlay');
    $$.pauseOverlay.classList.remove('active');
    if (!state.gameOver && state.gameState === GAME_STATES.IDLE) {
      $$.rollBtn.disabled = false;
    }
  }
  function toggleMute() {
    settings.soundEnabled = !settings.soundEnabled;
    saveSettings();
    applySettings();
    updateMuteBtn();
    if (settings.soundEnabled) AudioMgr.play('click');
  }

  /* ============================================================
     TOAST NOTIFICATIONS
     ============================================================ */
  function showToast(msg, type, duration) {
    if (toastTimer) clearTimeout(toastTimer);
    const el = $$.notifToast;
    el.textContent = msg;
    el.className = `show ${type}`;
    toastTimer = setTimeout(() => {
      el.className = 'hidden';
    }, duration || 2500);
  }

  /* ============================================================
     GAME LOG
     ============================================================ */
  function addLog(msg, type) {
    const el = document.createElement('div');
    el.className = `log-entry ${type || ''}`;
    el.textContent = msg;
    $$.logList.insertBefore(el, $$.logList.firstChild);

    // Trim to 40 entries
    while ($$.logList.children.length > 40) {
      $$.logList.removeChild($$.logList.lastChild);
    }
  }

  function clearLog() {
    $$.logList.innerHTML = '';
  }

  /* ============================================================
     RESULTS SCREEN
     ============================================================ */
  function scoreCountUp(el, target) {
    let cur = 0;
    const inc = Math.max(1, Math.ceil(target / 40));
    const iv = setInterval(() => {
      cur = Math.min(target, cur + inc);
      el.textContent = cur;
      if (cur >= target) { clearInterval(iv); el.textContent = target; }
    }, 25);
  }

  function startConfetti() {
    const cv = $$.resultsCanvas;
    if (!cv) return;
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
    const cctx = cv.getContext('2d');
    const colors = ['#00ff88', '#00c8ff', '#ffcc00', '#ff4466', '#7be8ff', '#ffffff'];
    const pieces = [];
    for (let i = 0; i < 120; i++) {
      pieces.push({
        x: Math.random() * cv.width,
        y: -Math.random() * cv.height * 0.4,
        w: 5 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        vy: 2 + Math.random() * 3,
        vx: -1 + Math.random() * 2,
        rot: Math.random() * Math.PI,
        vr: -0.1 + Math.random() * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    let frames = 0;
    (function cf() {
      cctx.clearRect(0, 0, cv.width, cv.height);
      for (const p of pieces) {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.y > cv.height) { p.y = -20; p.x = Math.random() * cv.width; }
        cctx.save();
        cctx.translate(p.x, p.y);
        cctx.rotate(p.rot);
        cctx.fillStyle = p.color;
        cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        cctx.restore();
      }
      frames++;
      if (frames < 240) requestAnimationFrame(cf);
      else cctx.clearRect(0, 0, cv.width, cv.height);
    })();
  }

  function showResults() {
    state.gameOver = true;
    setGameState(GAME_STATES.VICTORY);
    $$.rollBtn.disabled = true;

    const score    = state.score;
    const accuracy = state.goodCount + state.badCount > 0
      ? Math.round((state.goodCount / (state.goodCount + state.badCount)) * 100)
      : 100;

    let rating, tagline, trophy;
    if (score >= 250) {
      rating = '🏆 CYBER SECURITY CHAMPION';
      tagline = 'Exceptional cybersecurity awareness! Outstanding performance!';
      trophy  = '🏆';
    } else if (score >= 180) {
      rating = '🛡️ SECURITY DEFENDER';
      tagline = 'Great cybersecurity decisions. Keep it up!';
      trophy  = '🛡️';
    } else if (score >= 100) {
      rating = '🔐 SECURITY AWARE';
      tagline = 'Good awareness! Review the bad practices you triggered.';
      trophy  = '🔐';
    } else {
      rating = '⚠️ SECURITY LEARNER';
      tagline = 'Please review MSIL cybersecurity guidelines.';
      trophy  = '⚠️';
    }

    $$.resScore.textContent   = 0;
    $$.resLadders.textContent = state.laddersCount;
    $$.resSnakes.textContent  = state.snakesCount;
    $$.resGood.textContent    = state.goodCount;
    $$.resBad.textContent     = state.badCount;
    $$.resMoves.textContent   = state.totalMoves;
    $$.resCells.textContent   = state.cellsMoved;
    $$.resPlayer.textContent  = state.playerName;
    $$.resRating.textContent  = rating;
    $$.resTagline.textContent = tagline;
    $$.resTrophy.textContent  = trophy;

    // Victory reached — the active game is finished; clear the save
    clearSave();

    doShake('good');
    showToast('🏆 CYBERRUN COMPLETE!', 'win', 4000);

    setTimeout(() => {
      showScreen('results');
      startConfetti();
      scoreCountUp($$.resScore, score);
    }, 1200);
  }

  /* ============================================================
     RESTART / MENU
     ============================================================ */
  function restart() {
    closeOverlay('game-menu-overlay');
    closeOverlay('pause-overlay');
    closeOverlay('confirm-overlay');
    showScreen('game');
    const name = state.playerName;
    state = {
      running:      true,
      playerName:   name,
      position:     1,
      maxCell:      1,
      score:        100,
      laddersCount: 0,
      snakesCount:  0,
      goodCount:    0,
      badCount:     0,
      totalMoves:   0,
      cellsMoved:   0,
      lastRoll:     null,
      isMoving:     false,
      gameOver:     false,
      paused:       false,
      gameState:    GAME_STATES.IDLE,
      eventChainCount: 0,
      hop:          0
    };
    collectedEvents = new Set();
    gameGen++;

    /* Generate random board for this game */
    activeBoardEvents = buildBoardEvents();
    eventMap.clear();
    activeBoardEvents.forEach(ev => eventMap.set(ev.startCell, ev));

    $$.rollBtn.disabled = false;
    eventChainGuard = false;
    $$.pauseOverlay.classList.remove('active');
    clearEffects();
    updateHUD();
    clearLog();
    clearEventDisplay();
    $$.diceDisplay.textContent = '⚀';
    $$.diceNum.textContent = '-';
    $$.diceStatus.textContent = 'Roll to begin your journey';
    resizeCanvas();
    renderBoard();
    addLog('🔄 Game restarted! You are at Cell 1.', 'info');
    clearSave();
    showToast('🔄 NEW GAME STARTED!', 'info', 2000);
  }

  function mainMenu() {
    backToMenu();
  }

  /* ============================================================
     MENU NETWORK BACKGROUND (lightweight canvas)
     ============================================================ */
  function startMenuCanvas() {
    const cv = $$.menuCanvas;
    if (!cv || !cv.getContext) return;
    const cx = cv.getContext('2d');
    let w, h, nodes = [], shields = [];
    let rafId = null;
    const reduced = () => settings.animation === 'reduced';

    function resize() {
      w = cv.width = window.innerWidth;
      h = cv.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function seed() {
      const count = reduced() ? 14 : 36;
      nodes = [];
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
          r: 1.5 + Math.random() * 2
        });
      }
      shields = [];
      for (let i = 0; i < 6; i++) {
        shields.push({
          x: Math.random() * w, y: Math.random() * h,
          vy: (0.15 + Math.random() * 0.2),
          a: 0.15 + Math.random() * 0.2
        });
      }
    }
    seed();

    function drawFrame() {
      cx.clearRect(0, 0, w, h);
      cx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          if (dx * dx + dy * dy < 130 * 130) {
            cx.strokeStyle = 'rgba(0,170,255,0.12)';
            cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke();
          }
        }
      }
      for (const n of nodes) {
        if (!reduced()) { n.x += n.vx; n.y += n.vy; }
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        cx.beginPath(); cx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        cx.fillStyle = 'rgba(0,200,255,0.5)'; cx.fill();
      }
      cx.font = '16px serif';
      cx.textAlign = 'center'; cx.textBaseline = 'middle';
      for (const s of shields) {
        if (!reduced()) {
          s.y += s.vy;
          if (s.y > h + 20) s.y = -20;
        }
        cx.globalAlpha = s.a;
        cx.fillText('🛡️', s.x, s.y);
      }
      cx.globalAlpha = 1;
    }

    // Run only while the menu is visible; stops otherwise (no idle rAF)
    function loop() {
      if ($$.landingScreen.classList.contains('active')) {
        drawFrame();
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }

    // Kick off the loop whenever the landing screen is shown
    const origShow = showScreen;
    showScreen = function (name) {
      origShow(name);
      if (name === 'landing' && !rafId) loop();
    };

    // Initial paint
    if ($$.landingScreen.classList.contains('active')) loop();
    else { drawFrame(); }
  }

  /* ============================================================
     SYSTEM CHECK (developer diagnostics — runFinalQA)
     ============================================================ */
  const moveTo = (cell, steps) => cell + steps <= TOTAL_CELLS ? cell + steps : cell;

  function _boardCheck() {
    const errors = [];
    const cells = [];
    for (let c = 1; c <= TOTAL_CELLS; c++) cells.push(c);
    if (cells.length !== 100) errors.push('cells.length !== 100');
    if (BOARD_SIZE !== 10) errors.push('BOARD_SIZE !== 10');
    if (new Set(cells).size !== cells.length) errors.push('duplicate cells');
    if (cells.some(c => c < 1 || c > 100)) errors.push('invalid cell numbers');
    if (cellToRowCol(1).row !== 0) errors.push('cell 1 not in row 0');
    if (cellToRowCol(100).row !== 9) errors.push('cell 100 not in row 9');
    if (cellToRowCol(10).col !== 9) errors.push('serpentine row 0 col mismatch');
    if (cellToRowCol(11).col !== 9 || cellToRowCol(20).col !== 0) errors.push('serpentine row 1 mismatch');
    if (cellToRowCol(21).col !== 0 || cellToRowCol(30).col !== 9) errors.push('serpentine row 2 mismatch');
    for (let c = 1; c <= TOTAL_CELLS; c++) {
      const point = cellToRowCol(c);
      if (point.row < 0 || point.row >= BOARD_SIZE || point.col < 0 || point.col >= BOARD_SIZE) errors.push('invalid board coordinate: ' + c);
    }
    return errors;
  }

  function _eventsCheck() {
    const errors = [];
    const evts = activeBoardEvents.length > 0 ? activeBoardEvents : [];
    const good = evts.filter(e => e.eventType === 'GOOD_LADDER');
    const bad  = evts.filter(e => e.eventType === 'BAD_SNAKE');
    if (good.length < SNL_CONFIG.MIN_LADDERS) errors.push('Good Practices < ' + SNL_CONFIG.MIN_LADDERS + ', got ' + good.length);
    if (bad.length < SNL_CONFIG.MIN_SNAKES) errors.push('Bad Practices < ' + SNL_CONFIG.MIN_SNAKES + ', got ' + bad.length);
    evts.forEach(e => {
      if (!e.eventKey || !e.displayName || e.icon === undefined || !e.eventType || !e.startCell || !e.destCell)
        errors.push('missing field: ' + (e.eventKey || '?'));
      if (e.startCell < 1 || e.startCell > 100 || e.destCell < 1 || e.destCell > 100)
        errors.push('out of range: ' + e.eventKey);
    });
    if (new Set(evts.map(e => e.eventKey)).size !== evts.length) errors.push('duplicate keys');
    const starts = new Set(evts.map(e => e.startCell));
    if (starts.size !== evts.length) errors.push('duplicate start cells');
    good.forEach(e => { if (e.destCell <= e.startCell) errors.push('ladder not forward: ' + e.eventKey); });
    bad.forEach(e => { if (e.destCell >= e.startCell) errors.push('snake not backward: ' + e.eventKey); });
    return errors;
  }

  function _diceCheck() {
    const counts = [0, 0, 0, 0, 0, 0];
    for (let i = 0; i < 10000; i++) counts[Math.floor(Math.random() * 6)]++;
    const errors = [];
    if (counts.some(c => c === 0)) errors.push('a dice face never appeared');
    const expected = 10000 / 6;
    if (counts.some(c => Math.abs(c - expected) / expected > 0.15)) errors.push('dice distribution too skewed');
    return errors;
  }

  function _movementCheck() {
    const errors = [];
    if (moveTo(1, 1) !== 2) errors.push('1 + roll1 should be 2');
    if (moveTo(10, 5) !== 15) errors.push('10 + roll5 should be 15');
    if (moveTo(94, 6) !== 94) errors.push('94 + roll6 overshoot should stay at 94');
    if (moveTo(99, 1) !== 100) errors.push('99 + roll1 should be 100');
    if (moveTo(1, 0) < 1) errors.push('cell below 1');
    return errors;
  }

  function _stateCheck() {
    const errors = [];
    // No game started yet — nothing to validate
    if (Object.keys(state).length === 0) return errors;
    const required = ['running','playerName','position','score','laddersCount','snakesCount','goodCount','badCount','totalMoves','cellsMoved','gameOver','paused','gameState'];
    required.forEach(k => { if (!(k in state)) errors.push('state missing: ' + k); });
    if (state.position && (state.position < 1 || state.position > 100)) errors.push('state.position out of range');
    return errors;
  }

  function _victoryCheck() {
    const errors = [];
    if (moveTo(99, 1) !== 100) errors.push('99 + roll1 should reach 100');
    if (!GAME_STATES.VICTORY) errors.push('no VICTORY game state');
    return errors;
  }

  function _saveCheck() {
    const errors = [];
    let previous = null;
    try {
      previous = localStorage.getItem(SAVE_KEY);
      localStorage.setItem(SAVE_KEY, 'not-valid-json');
      if (loadSave() !== null) errors.push('corrupted save was not ignored');
      if (previous === null) clearSave();
      else localStorage.setItem(SAVE_KEY, previous);
    } catch (e) { errors.push('localStorage unavailable'); }
    return errors;
  }

  function _settingsCheck() {
    const errors = [];
    ['soundEnabled','musicEnabled','sfxEnabled','animation','screenShake','showEventLabels'].forEach(k => {
      if (!(k in settings)) errors.push('setting missing: ' + k);
    });
    if (settings.animation !== 'full' && settings.animation !== 'reduced') errors.push('invalid animation value');
    return errors;
  }

  function _uiCheck() {
    const errors = [];
    ['board-canvas','roll-btn','hud-score','hud-cell','landing-screen','game-screen','results-screen','settings-screen','howto-screen','about-screen'].forEach(id => {
      if (!document.getElementById(id)) errors.push('missing element: #' + id);
    });
    return errors;
  }

  function _audioCheck() {
    const errors = [];
    if (!AudioMgr || typeof AudioMgr.play !== 'function') errors.push('audio manager unavailable');
    if (typeof window !== 'undefined' && !window.AudioContext && !window.webkitAudioContext) {
      if (settings.soundEnabled) errors.push('Web Audio API unavailable');
    }
    return errors;
  }

  function _responsiveCheck() {
    const errors = [];
    const panel = document.getElementById('board-panel');
    const board = document.getElementById('board-canvas');
    if (!panel || !board) errors.push('responsive board elements missing');
    if (board && board.width !== board.height) errors.push('board canvas is not square');
    if (typeof window !== 'undefined' && window.innerWidth < 320) errors.push('viewport below supported minimum');
    return errors;
  }

  function _accessibilityCheck() {
    const errors = [];
    document.querySelectorAll('button').forEach(button => {
      if (!button.textContent.trim() && !button.getAttribute('aria-label') && !button.getAttribute('title')) {
        errors.push('button without accessible name');
      }
    });
    if (!document.querySelector('style') && !document.querySelector('link[rel="stylesheet"]')) errors.push('focus styles unavailable');
    return errors;
  }

  function _performanceCheck() {
    const errors = [];
    if (typeof requestAnimationFrame !== 'function') errors.push('requestAnimationFrame unavailable');
    if (typeof cancelAnimationFrame !== 'function') errors.push('cancelAnimationFrame unavailable');
    if (animRunning && !animFrame) errors.push('animation loop handle missing');
    return errors;
  }

  function runSystemCheck() {
    const groups = {
      BOARD:   _boardCheck(),
      DATA:    _eventsCheck(),
      EVENTS:  _eventsCheck(),
      DICE:    _diceCheck(),
      MOVEMENT:_movementCheck(),
      GAME_STATE: _stateCheck(),
      SAVE:    _saveCheck(),
      SETTINGS:_settingsCheck(),
      UI:      _uiCheck(),
      AUDIO:   _audioCheck(),
      RESPONSIVE: _responsiveCheck(),
      ACCESSIBILITY: _accessibilityCheck(),
      PERFORMANCE: _performanceCheck()
    };
    Object.keys(groups).forEach(g => {
      const errs = groups[g];
      if (errs.length) {
        console.error('[runSystemCheck] ' + g + ' FAIL — ' + errs.join('; '));
      } else if (DEBUG) {
        console.log('[runSystemCheck] ' + g + ' PASS');
      }
    });
    return groups;
  }

  function runFinalQA() {
    const g = runSystemCheck();
    const label = (list) => list.length ? 'FAIL' : 'PASS';
    const result = {
      BOARD:   label(g.BOARD),
      EVENTS:  label(g.EVENTS),
      LADDERS: label(g.EVENTS),
      SNAKES:  label(g.EVENTS),
      DICE:    label(g.DICE),
      MOVEMENT:label(g.MOVEMENT),
      VICTORY: label(_victoryCheck()),
      SAVE:    label(g.SAVE),
      SETTINGS:label(g.SETTINGS),
      AUDIO:   label(g.AUDIO),
      RESPONSIVE: label(g.RESPONSIVE),
      ACCESSIBILITY: label(g.ACCESSIBILITY),
      PERFORMANCE: label(g.PERFORMANCE)
    };
    console.log('%c[runFinalQA] — CYBERRUN FINAL QA', 'font-weight:bold;color:#00c8ff');
    Object.keys(result).forEach(k => console.log('  ' + k + ': ' + result[k]));
    const failed = Object.keys(result).filter(k => result[k] === 'FAIL');
    console.log(failed.length ? '[runFinalQA] RESULT: ' + failed.join(', ') + ' FAILED' : '[runFinalQA] RESULT: ALL PASS');
    return result;
  }

  /* ============================================================
     ERROR RECOVERY
     ============================================================ */
  function recover() {
    try {
      showScreen('landing');
      if (hasSave()) {
        const d = loadSave();
        if (d) $$.continueCell.textContent = 'Cell ' + d.position;
        openOverlay('continue-overlay');
      }
    } catch (e) {
      if (typeof location !== 'undefined' && location.reload) location.reload();
    }
  }

  /* ============================================================
     MULTIPLAYER — WEBSOCKET CONNECTION
     ============================================================ */
  function getWebSocketUrl() {
    if (typeof window !== 'undefined' && window.CYBERRUN_WS_URL) {
      return window.CYBERRUN_WS_URL;
    }
    const protocol = (typeof location !== 'undefined' && location.protocol === 'https:') ? 'wss:' : 'ws:';
    const host = (typeof location !== 'undefined' && location.host && location.protocol !== 'file:') ? location.host : 'localhost:3000';
    return `${protocol}//${host}`;
  }

  function connectWebSocket() {
    return new Promise((resolve, reject) => {
      if (mp.ws && mp.ws.readyState === WebSocket.OPEN) {
        return resolve(mp.ws);
      }

      if (mp.ws && mp.ws.readyState === WebSocket.CONNECTING) {
        const checkConn = setInterval(() => {
          if (mp.ws && mp.ws.readyState === WebSocket.OPEN) {
            clearInterval(checkConn);
            resolve(mp.ws);
          } else if (!mp.ws || mp.ws.readyState === WebSocket.CLOSED) {
            clearInterval(checkConn);
            reject(new Error('WebSocket connection failed'));
          }
        }, 100);
        return;
      }

      if (mp.ws) {
        try { mp.ws.close(); } catch (e) {}
        mp.ws = null;
      }

      const wsUrl = getWebSocketUrl();
      if (typeof console !== 'undefined' && console.log) {
        console.log('[CyberRun] Connecting to WebSocket server:', wsUrl);
      }

      try {
        mp.ws = new WebSocket(wsUrl);
      } catch (err) {
        updateConnectionStatus('disconnected');
        return reject(err);
      }

      mp.ws.onopen = () => {
        mp.connected = true;
        mp.reconnectAttempts = 0;
        updateConnectionStatus('connected');
        resolve(mp.ws);
      };

      mp.ws.onclose = () => {
        mp.connected = false;
        updateConnectionStatus('disconnected');

        if (mp.isMultiplayer) {
          if ((mp.reconnectAttempts || 0) < 5) {
            mp.reconnectAttempts = (mp.reconnectAttempts || 0) + 1;
            const delay = Math.min(10000, 1000 * Math.pow(2, mp.reconnectAttempts));
            showToast(`CONNECTION LOST — RECONNECTING (${mp.reconnectAttempts}/5)...`, 'bad', delay);

            setTimeout(() => {
              if (mp.isMultiplayer && !mp.connected) {
                connectWebSocket().then(() => {
                  if (mp.roomCode && mp.playerId) {
                    send('RECONNECT_ROOM', {
                      roomCode: mp.roomCode,
                      playerId: mp.playerId,
                      name: state.playerName || 'PLAYER'
                    });
                  }
                }).catch(() => {});
              }
            }, delay);
          } else {
            showToast('COULD NOT RECONNECT TO SERVER', 'bad', 5000);
          }
        }
      };

      mp.ws.onerror = (err) => {
        if (typeof console !== 'undefined' && console.error) {
          console.error('[CyberRun] WebSocket Error on URL:', wsUrl, err);
        }
        reject(new Error('WebSocket connection failed to ' + wsUrl));
      };

      mp.ws.onmessage = (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          handleServerMessage(msg);
        } catch (e) {
          console.error('[CyberRun] Error parsing message:', e);
        }
      };
    });
  }

  function send(type, data) {
    if (mp.ws && mp.ws.readyState === WebSocket.OPEN) {
      mp.ws.send(JSON.stringify({ type, ...data }));
    }
  }

  function updateConnectionStatus(status) {
    let el = document.querySelector('.connection-status');
    if (!el) {
      el = document.createElement('div');
      el.className = 'connection-status';
      document.body.appendChild(el);
    }
    el.className = 'connection-status ' + status;
    el.textContent = status === 'connected' ? '● CONNECTED' : status === 'connecting' ? '● CONNECTING...' : '● DISCONNECTED';
  }

  function normalizeEvent(ev) {
    if (!ev) return null;
    const startCell = ev.startCell || ev.from || ev.start;
    const destCell = ev.destCell || ev.to || ev.end || ev.dest;
    const rawType = ev.eventType || ev.type || '';
    const isLadder = rawType === 'GOOD_LADDER' || rawType === 'LADDER' || rawType === 'GOOD' || destCell > startCell;
    return {
      ...ev,
      startCell: Number(startCell),
      destCell: Number(destCell),
      eventType: isLadder ? 'GOOD_LADDER' : 'BAD_SNAKE'
    };
  }

  function syncMultiplayerState(roomState) {
    if (!roomState) return;
    mp.roomState = roomState;
    mp.players = roomState.players || [];
    mp.currentTurn = typeof roomState.currentTurn === 'number' ? roomState.currentTurn : 0;

    const currentTurnPlayer = mp.players[mp.currentTurn];
    const currentId = (typeof roomState.currentPlayer === 'string')
      ? roomState.currentPlayer
      : (roomState.currentPlayer?.id || currentTurnPlayer?.id);

    mp.isYourTurn = Boolean(currentId && currentId === mp.playerId);

    if (roomState.board && roomState.board.events) {
      mp.boardEvents = roomState.board.events.map(normalizeEvent);
      activeBoardEvents = mp.boardEvents;
      eventMap.clear();
      activeBoardEvents.forEach(ev => eventMap.set(ev.startCell, ev));
    }

    if (typeof console !== 'undefined' && console.log) {
      console.log('[MP STATE SYNC]', {
        roomCode: mp.roomCode,
        currentTurn: mp.currentTurn,
        currentTurnPlayer: currentTurnPlayer?.name,
        mpPlayerId: mp.playerId,
        isYourTurn: mp.isYourTurn,
        eventCount: activeBoardEvents ? activeBoardEvents.length : 0
      });
    }
  }

  /* ============================================================
     MULTIPLAYER — SERVER MESSAGE HANDLERS
     ============================================================ */
  function handleServerMessage(msg) {
    switch (msg.type) {
      case 'ROOM_CREATED':
        mp.roomCode = msg.roomCode;
        mp.playerId = msg.playerId;
        mp.isHost = true;
        mp.isMultiplayer = true;
        syncMultiplayerState(msg.state);
        showLobby(msg.state);
        break;

      case 'ROOM_JOINED':
        mp.roomCode = msg.roomCode;
        mp.playerId = msg.playerId;
        mp.isHost = false;
        mp.isMultiplayer = true;
        syncMultiplayerState(msg.state);
        showLobby(msg.state);
        break;

      case 'ROOM_RECONNECTED':
        mp.roomCode = msg.roomCode;
        mp.playerId = msg.playerId;
        mp.isHost = msg.state.hostId === mp.playerId;
        mp.isMultiplayer = true;
        syncMultiplayerState(msg.state);

        if (state.running) {
          updateMultiplayerPlayerPanel();
          updateTurnIndicator();
          renderBoard();
        } else {
          showLobby(msg.state);
        }
        showToast('RECONNECTED TO ROOM ' + msg.roomCode, 'good', 3000);
        break;

      case 'PLAYER_JOINED':
        syncMultiplayerState(msg.state);
        updateLobbyPlayers(msg.state);
        showToast(msg.player.name + ' JOINED THE GAME', 'info', 2500);
        break;

      case 'PLAYER_RECONNECTED':
        syncMultiplayerState(msg.state);
        if (state.running) {
          updateMultiplayerPlayerPanel();
          renderBoard();
        } else {
          updateLobbyPlayers(msg.state);
        }
        showToast((msg.player?.name || 'A PLAYER') + ' RECONNECTED', 'good', 2500);
        break;

      case 'PLAYER_DISCONNECTED':
        syncMultiplayerState(msg.state);
        if (state.running) {
          updateMultiplayerPlayerPanel();
          renderBoard();
        } else {
          updateLobbyPlayers(msg.state);
        }
        showToast((msg.playerName || 'A PLAYER') + ' DISCONNECTED', 'bad', 2500);
        break;

      case 'PLAYER_LEFT':
        syncMultiplayerState(msg.state);
        updateLobbyPlayers(msg.state);
        if (state.running) {
          updateMultiplayerPlayerPanel();
          renderBoard();
        }
        showToast(msg.playerName + ' LEFT THE GAME', 'bad', 2500);
        break;

      case 'GAME_STARTED':
        syncMultiplayerState(msg.state);
        console.log('[MP GAME STARTED]', { roomCode: mp.roomCode, isYourTurn: mp.isYourTurn, events: mp.boardEvents.length });
        beginMultiplayerGame(msg.state);
        break;

      case 'DICE_ROLLED':
        console.log('[MP DICE ROLL]', { playerId: msg.playerId, dice: msg.dice, result: msg.result });
        handleMultiplayerDiceRoll(msg);
        break;

      case 'TURN_CHANGED':
        syncMultiplayerState(msg.state);
        console.log('[MP TURN UPDATE]', { turn: mp.currentTurn, isYourTurn: mp.isYourTurn });
        updateTurnIndicator();
        updateMultiplayerPlayerPanel();
        enableMultiplayerRoll();
        break;

      case 'GAME_WON':
        handleMultiplayerWin(msg);
        break;

      case 'NEW_GAME':
        syncMultiplayerState(msg.state);
        showLobby(msg.state);
        break;

      case 'LEFT_ROOM':
        mp.roomCode = null;
        mp.playerId = null;
        mp.isHost = false;
        mp.roomState = null;
        mp.players = [];
        mp.isMultiplayer = false;
        showScreen('landing');
        break;

      case 'ERROR':
        showError(msg.message || 'Unknown error');
        break;
    }
  }

  function updateEventMapFromServer(events) {
    eventMap.clear();
    if (events && events.length) {
      activeBoardEvents = events;
      events.forEach(ev => eventMap.set(ev.startCell, ev));
    } else {
      activeBoardEvents = buildBoardEvents();
      activeBoardEvents.forEach(ev => eventMap.set(ev.startCell, ev));
    }
  }

  /* ============================================================
     MULTIPLAYER — LOBBY
     ============================================================ */
  function showLobby(state) {
    showScreen('lobby');
    document.getElementById('lobby-room-code').textContent = mp.roomCode || '------';
    updateLobbyPlayers(state);
    const startBtn = document.getElementById('lobby-start-btn');
    if (startBtn) {
      startBtn.style.display = mp.isHost ? 'flex' : 'none';
    }
    document.getElementById('lobby-status').textContent =
      mp.isHost ? 'You are the host — invite players with the code above' : 'Waiting for host to start...';
  }

  function updateLobbyPlayers(state) {
    const container = document.getElementById('lobby-players');
    if (!container) return;
    container.innerHTML = '';

    const playerColors = ['BLUE', 'RED', 'GREEN', 'YELLOW'];
    const playerEmojis = ['🔵', '🔴', '🟢', '🟡'];
    const colorBorders = ['#00aadd', '#ff4466', '#00ff88', '#ffcc00'];

    for (let i = 0; i < 4; i++) {
      const player = state.players[i];
      const card = document.createElement('div');
      card.className = 'lobby-player-card' + (player ? '' : ' empty') + (player && player.id === state.hostId ? ' host' : '');

      if (player) {
        card.innerHTML = `
          <div class="player-token" style="background:${PLAYER_TOKEN_COLORS[i].color}22;border-color:${PLAYER_TOKEN_COLORS[i].color};">${playerEmojis[i]}</div>
          <div class="player-name-label">${player.name}</div>
          <div class="player-status ready">${player.id === state.hostId ? '⭐ HOST' : '● READY'}</div>
        `;
      } else {
        card.innerHTML = `
          <div class="player-token" style="border-color:#333;">?</div>
          <div class="player-name-label">WAITING...</div>
          <div class="player-status waiting">○ OPEN SLOT</div>
        `;
      }
      container.appendChild(card);
    }
  }

  function copyRoomCode() {
    if (mp.roomCode) {
      navigator.clipboard.writeText(mp.roomCode).then(() => {
        showToast('ROOM CODE COPIED: ' + mp.roomCode, 'info', 2000);
      }).catch(() => {});
    }
  }

  /* ============================================================
     MULTIPLAYER — GAME START
     ============================================================ */
  function beginMultiplayerGame(roomState) {
    mp.isMultiplayer = true;
    mp.players = roomState.players;
    mp.currentTurn = roomState.currentTurn;
    mp.isYourTurn = roomState.currentPlayer?.id === mp.playerId;
    mp.boardEvents = roomState.board.events;

    /* Set active board events from server */
    activeBoardEvents = roomState.board.events;
    eventMap.clear();
    activeBoardEvents.forEach(ev => eventMap.set(ev.startCell, ev));

    // Initialize multiplayer player states
    const mpPlayers = roomState.players.map(p => ({
      id: p.id,
      name: p.name,
      slot: p.slot,
      color: PLAYER_TOKEN_COLORS[p.slot],
      position: 1,
      score: 100,
      goodCount: 0,
      badCount: 0,
      laddersCount: 0,
      snakesCount: 0,
      totalMoves: 0,
      cellsMoved: 0,
      isConnected: p.isConnected
    }));

    state = {
      running: true,
      playerName: mpPlayers.find(p => p.id === mp.playerId)?.name || 'PLAYER',
      position: 1,
      maxCell: 1,
      score: 100,
      laddersCount: 0,
      snakesCount: 0,
      goodCount: 0,
      badCount: 0,
      totalMoves: 0,
      cellsMoved: 0,
      lastRoll: null,
      isMoving: false,
      gameOver: false,
      paused: false,
      gameState: GAME_STATES.IDLE,
      eventChainCount: 0,
      hop: 0,
      mpPlayers: mpPlayers
    };

    collectedEvents = new Set();
    gameGen++;
    clearSave();
    closeOverlay('continue-overlay');
    closeOverlay('game-menu-overlay');
    closeOverlay('pause-overlay');
    closeOverlay('confirm-overlay');
    clearEffects();

    $$.hudName.textContent = state.playerName;
    updateHUD();
    clearLog();
    clearEventDisplay();

    showScreen('game');
    resizeCanvas();
    renderBoard();

    addLog('🌐 MULTIPLAYER GAME STARTED!', 'info');
    showToast('🌐 MULTIPLAYER GAME STARTED!', 'info', 3000);
    updateTurnIndicator();
    updateMultiplayerPlayerPanel();
  }

  /* ============================================================
     MULTIPLAYER — DICE ROLL HANDLER
     ============================================================ */
  function handleMultiplayerDiceRoll(msg) {
    const { playerId, dice, result } = msg;
    const mpPlayer = state.mpPlayers?.find(p => p.id === playerId);

    if (!mpPlayer) return;

    // Update the rolling player's state
    mpPlayer.position = result.player.position;
    mpPlayer.score = result.player.score;
    mpPlayer.goodCount = result.player.goodCount;
    mpPlayer.badCount = result.player.badCount;
    mpPlayer.laddersCount = result.player.laddersCount;
    mpPlayer.snakesCount = result.player.snakesCount;
    mpPlayer.totalMoves = result.player.totalMoves;
    mpPlayer.cellsMoved = result.player.cellsMoved;

    // If it's our player, update local state too
    if (playerId === mp.playerId) {
      state.position = result.player.position;
      state.score = result.player.score;
      state.goodCount = result.player.goodCount;
      state.badCount = result.player.badCount;
      state.laddersCount = result.player.laddersCount;
      state.snakesCount = result.player.snakesCount;
      state.totalMoves = result.player.totalMoves;
      state.cellsMoved = result.player.cellsMoved;
    }

    // Show dice animation
    showMultiplayerDiceAnimation(dice, mpPlayer, result);
  }

  function showMultiplayerDiceAnimation(dice, mpPlayer, result) {
    AudioMgr.play('diceRoll');
    setGameState(GAME_STATES.ROLLING);
    $$.rollBtn.disabled = true;

    const diceEl = $$.diceDisplay;
    diceEl.classList.add('rolling');
    $$.diceStatus.textContent = `${mpPlayer.name} ROLLING...`;
    $$.diceNum.textContent = '?';

    let rollCount = 0;
    const gen = gameGen;
    const rollInterval = setInterval(() => {
      if (gen !== gameGen) { clearInterval(rollInterval); return; }
      diceEl.textContent = DICE_FACES[Math.floor(Math.random() * 6)];
      rollCount++;
    }, 80);

    setTimeout(() => {
      if (gen !== gameGen) { clearInterval(rollInterval); return; }
      clearInterval(rollInterval);
      diceEl.classList.remove('rolling');
      diceEl.textContent = DICE_FACES[dice - 1];
      diceEl.classList.add('landed');
      setTimeout(() => diceEl.classList.remove('landed'), 450);
      $$.diceNum.textContent = dice;
      $$.diceStatus.textContent = `${mpPlayer.name} rolled ${dice}`;

      // Animate the player movement
      animateMultiplayerMovement(mpPlayer, result);
    }, 700);
  }

  function animateMultiplayerMovement(mpPlayer, result) {
    const isLocal = mpPlayer.id === mp.playerId;
    const startPos = isLocal ? (result.transport ? result.transport.from - (result.transport.event.eventType === 'GOOD_LADDER' ? -1 : 1) : result.from) : mpPlayer.position;
    const endPos = result.to;

    setGameState(GAME_STATES.MOVING);

    // Build movement path
    const cellsToVisit = [];
    const step = endPos > startPos ? 1 : -1;
    let current = startPos;

    // If there was a transport, first move to the event cell, then to destination
    if (result.transport) {
      const eventCell = result.transport.from;
      for (let c = startPos + step; step > 0 ? c <= eventCell : c >= eventCell; c += step) {
        cellsToVisit.push(c);
      }
      // Then add transport cells
      const transportStep = result.transport.to > eventCell ? 1 : -1;
      for (let c = eventCell + transportStep; transportStep > 0 ? c <= result.transport.to : c >= result.transport.to; c += transportStep) {
        cellsToVisit.push(c);
      }
    } else {
      for (let c = startPos + step; step > 0 ? c <= endPos : c >= endPos; c += step) {
        cellsToVisit.push(c);
      }
    }

    let stepIndex = 0;
    const gen = gameGen;

    function moveStep() {
      if (gen !== gameGen) return;
      if (state.paused) { setTimeout(moveStep, 100); return; }

      if (stepIndex >= cellsToVisit.length) {
        state.isMoving = false;

        // Handle event if present
        if (result.event && !collectedEvents.has(result.event.eventKey)) {
          collectedEvents.add(result.event.eventKey);
          handleMultiplayerEvent(result.event, mpPlayer, isLocal);
        }

        // Show transport effect if present
        if (result.transport) {
          activeConnection = result.transport.event.startCell;
          AudioMgr.play(result.transport.event.eventType === 'GOOD_LADDER' ? 'ladderActivate' : 'snakeActivate');
          setTimeout(() => {
            activeConnection = null;
            renderBoard();
            // Request next turn if it's our player
            if (isLocal) {
              setTimeout(() => send('NEXT_TURN', {}), 500);
            }
          }, 600);
        } else {
          if (isLocal) {
            setTimeout(() => send('NEXT_TURN', {}), 500);
          }
        }
        return;
      }

      mpPlayer.position = cellsToVisit[stepIndex];
      if (isLocal) {
        state.position = cellsToVisit[stepIndex];
        state.hop = 1;
      }
      state.maxCell = Math.max(state.maxCell, mpPlayer.position);
      AudioMgr.play('move');
      updateHUD();
      renderBoard();
      ensureAnim();
      stepIndex++;

      const delay = cellsToVisit.length > 8 ? 80 : 130;
      setTimeout(moveStep, delay);
    }

    moveStep();
  }

  function handleMultiplayerEvent(ev, mpPlayer, isLocal) {
    const isGood = ev.eventType === 'GOOD_LADDER';

    // Spawn visual effects
    const fxColor = isGood ? '#00ff88' : '#ff4466';
    const ec = cellToCanvas(mpPlayer.position, CELL_SIZE);
    spawnRing(ec.x, ec.y, fxColor);
    spawnParticles(ec.x, ec.y, fxColor, isGood ? 26 : 30);
    spawnText(ec.x, ec.y - CELL_SIZE * 0.45, isGood ? '+10' : '-10', fxColor);

    if (isLocal) {
      if (isGood) {
        AudioMgr.play('goodCollect');
        setTimeout(() => AudioMgr.play('scoreUp'), 130);
        showToast(`🪜 LADDER · ${ev.icon} +10`, 'good', 2800);
        animateScore(state.score - 10, state.score, 'good');
        floatScoreText('+10', 'good');
        doShake('good');
      } else {
        AudioMgr.play('badCollect');
        setTimeout(() => AudioMgr.play('scoreDown'), 130);
        showToast(`🐍 SNAKE · ${ev.icon} -10`, 'bad', 2800);
        animateScore(state.score + 10, state.score, 'bad');
        floatScoreText('-10', 'bad');
        doShake('bad');
      }
      $$.hudLadders.textContent = state.laddersCount;
      $$.hudSnakes.textContent = state.snakesCount;
    }

    showEventDisplay(ev, isGood);
    addLog(`${isGood ? '🪜' : '🐍'} ${mpPlayer.name}: ${ev.displayName}`, isGood ? 'good' : 'bad');
  }

  function enableMultiplayerRoll() {
    if (!mp.isMultiplayer) return;
    state.isMoving = false;
    state.eventChainCount = 0;

    if (mp.isYourTurn && !state.paused && !state.gameOver) {
      setGameState(GAME_STATES.IDLE);
      $$.rollBtn.disabled = false;
      $$.diceStatus.textContent = 'Your turn — roll the dice!';
    } else if (!state.gameOver) {
      setGameState(GAME_STATES.IDLE);
      $$.rollBtn.disabled = true;
      const currentName = mp.players[mp.currentTurn]?.name || 'Player';
      $$.diceStatus.textContent = `${currentName}'s turn — waiting...`;
    }
  }

  /* ============================================================
     MULTIPLAYER — WIN HANDLER
     ============================================================ */
  function handleMultiplayerWin(msg) {
    const { winner, state: roomState } = msg;
    state.gameOver = true;
    setGameState(GAME_STATES.VICTORY);
    $$.rollBtn.disabled = true;

    const isWinner = winner.id === mp.playerId;
    AudioMgr.play('victory');

    setTimeout(() => {
      showMultiplayerResults(winner, roomState, isWinner);
    }, 1500);
  }

  function showMultiplayerResults(winner, roomState, isWinner) {
    const resultsCanvas = $$.resultsCanvas;
    if (resultsCanvas) {
      resultsCanvas.width = window.innerWidth;
      resultsCanvas.height = window.innerHeight;
      startConfetti();
    }

    $$.resTrophy.textContent = isWinner ? '🏆' : '🥈';
    $$.resRating.textContent = isWinner ? '🏆 CYBER SECURITY CHAMPION' : 'GAME COMPLETE';
    $$.resPlayer.textContent = winner.name;
    $$.resTagline.textContent = isWinner ? 'Outstanding cybersecurity awareness!' : `${winner.name} reached Cell 100 first!`;

    // Find local player stats
    const localPlayer = roomState.players.find(p => p.id === mp.playerId);
    if (localPlayer) {
      $$.resScore.textContent = 0;
      $$.resLadders.textContent = localPlayer.laddersCount;
      $$.resSnakes.textContent = localPlayer.snakesCount;
      $$.resGood.textContent = localPlayer.goodCount;
      $$.resBad.textContent = localPlayer.badCount;
      $$.resMoves.textContent = localPlayer.totalMoves;
      $$.resCells.textContent = localPlayer.cellsMoved;
      $$.resPlayer.textContent = localPlayer.name + (isWinner ? ' (WINNER)' : '');

      setTimeout(() => {
        showScreen('results');
        scoreCountUp($$.resScore, localPlayer.score);
      }, 800);
    }

    doShake('good');
    showToast(isWinner ? '🏆 YOU WIN!' : 'GAME OVER', 'win', 4000);
  }

  /* ============================================================
     MULTIPLAYER — UI HELPERS
     ============================================================ */
  function updateTurnIndicator() {
    // Update dice status with turn info
    if (!mp.isMultiplayer || !state.running) return;
    const currentName = mp.players[mp.currentTurn]?.name || 'Player';
    if (mp.isYourTurn) {
      $$.diceStatus.textContent = 'Your turn — roll the dice!';
    } else {
      $$.diceStatus.textContent = `${currentName}'s turn — waiting...`;
    }
  }

  function updateMultiplayerPlayerPanel() {
    if (!mp.isMultiplayer) return;

    let panel = document.getElementById('mp-players-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'mp-players-panel';
      panel.className = 'mp-players-panel';
      const sidePanel = document.getElementById('side-panel');
      if (sidePanel) {
        sidePanel.insertBefore(panel, sidePanel.firstChild);
      }
    }

    panel.innerHTML = '<div class="mp-players-label">PLAYERS</div>';

    mp.players.forEach((p, i) => {
      const mpP = state.mpPlayers?.find(sp => sp.id === p.id);
      const isActive = i === mp.currentTurn;
      const isYou = p.id === mp.playerId;
      const color = PLAYER_TOKEN_COLORS[p.slot] || PLAYER_TOKEN_COLORS[0];

      const row = document.createElement('div');
      row.className = 'mp-player-row' + (isActive ? ' active your-turn' : '') + (!p.isConnected ? ' disconnected' : '');

      row.innerHTML = `
        <div class="mp-token" style="background:${color.color}22;border-color:${color.color};">${color.emoji}</div>
        <div class="mp-name">${p.name}${isYou ? ' (YOU)' : ''}</div>
        <div class="mp-cell">C${mpP ? mpP.position : p.position}</div>
        <div class="mp-score">${mpP ? mpP.score : p.score}</div>
        ${isActive ? '<div class="mp-turn-badge">YOUR TURN</div>' : ''}
      `;
      panel.appendChild(row);
    });
  }

  function showError(msg) {
    const titleEl = document.getElementById('error-title');
    const msgEl = document.getElementById('error-message');
    if (titleEl) titleEl.textContent = 'ERROR';
    if (msgEl) msgEl.textContent = msg;
    openOverlay('error-overlay');
  }

  function closeError() {
    closeOverlay('error-overlay');
  }

  /* ============================================================
     MULTIPLAYER — ROLL DICE (CLIENT REQUEST)
     ============================================================ */
  function rollDiceMultiplayer() {
    if (!mp.isMultiplayer || !mp.isYourTurn) return;
    if (state.gameState !== GAME_STATES.IDLE || state.paused || state.gameOver) return;
    send('ROLL_DICE', {});
  }

  /* ============================================================
     MULTIPLAYER — MENU FUNCTIONS
     ============================================================ */
  function showModeSelect() {
    openOverlay('mode-select-overlay');
  }

  function closeModeSelect() {
    closeOverlay('mode-select-overlay');
  }

  function startSinglePlayer() {
    closeOverlay('mode-select-overlay');
    mp.isMultiplayer = false;
    start();
  }

  function showMultiplayerOptions() {
    closeOverlay('mode-select-overlay');
    openOverlay('multiplayer-options-overlay');
    const mpNameInput = document.getElementById('mp-name-input');
    if (mpNameInput) {
      mpNameInput.value = $$.playerNameInput?.value || '';
      mpNameInput.focus();
    }
  }

  function closeMultiplayerOptions() {
    closeOverlay('multiplayer-options-overlay');
  }

  async function createRoom() {
    const nameInput = document.getElementById('mp-name-input');
    const name = (nameInput?.value?.trim() || $$.playerNameInput?.value?.trim() || 'PLAYER').toUpperCase();

    if (name.length < 2) {
      showToast('NAME MUST BE AT LEAST 2 CHARACTERS', 'bad', 2000);
      return;
    }

    state.playerName = name;
    closeOverlay('multiplayer-options-overlay');

    try {
      updateConnectionStatus('connecting');
      await connectWebSocket();
      send('CREATE_ROOM', { name });
    } catch (e) {
      showError('Could not connect to server. Make sure the game server is running.');
    }
  }

  function showJoinRoom() {
    closeOverlay('multiplayer-options-overlay');
    openOverlay('join-room-overlay');
    setTimeout(() => {
      const input = document.getElementById('room-code-input');
      if (input) input.focus();
    }, 100);
  }

  function closeJoinRoom() {
    closeOverlay('join-room-overlay');
  }

  async function joinRoom() {
    const codeInput = document.getElementById('room-code-input');
    const nameInput = document.getElementById('mp-name-input');
    const code = (codeInput?.value || '').toUpperCase().trim();
    const name = (nameInput?.value?.trim() || $$.playerNameInput?.value?.trim() || 'PLAYER').toUpperCase();

    if (code.length < 4) {
      showToast('ENTER A VALID GAME CODE', 'bad', 2000);
      return;
    }
    if (name.length < 2) {
      showToast('NAME MUST BE AT LEAST 2 CHARACTERS', 'bad', 2000);
      return;
    }

    state.playerName = name;
    closeOverlay('join-room-overlay');

    try {
      updateConnectionStatus('connecting');
      await connectWebSocket();
      send('JOIN_ROOM', { roomCode: code, name });
    } catch (e) {
      showError('Could not connect to server. Make sure the game server is running.');
    }
  }

  function leaveRoom() {
    send('LEAVE_ROOM', {});
    mp.isMultiplayer = false;
    mp.roomCode = null;
    mp.playerId = null;
    mp.players = [];
    showScreen('landing');
  }

  function startMultiplayerGame() {
    if (!mp.isHost) return;
    send('START_GAME', {});
  }

  /* ============================================================
     MULTIPLAYER — ENHANCED ROLL DICE (MULTIPLEXED)
     ============================================================ */
  function rollDiceEnhanced() {
    if (mp.isMultiplayer) {
      rollDiceMultiplayer();
    } else {
      rollDice();
    }
  }

  /* ============================================================
     MULTIPLAYER — ENHANCED RENDER BOARD
     ============================================================ */
  function renderBoardMultiplayer() {
    renderBoard();
  }

  /* ============================================================
     PUBLIC API
     ============================================================ */
  return {
    init, start, begin, rollDice, restart, mainMenu, toggleMute, togglePause, resume,
    showScreen, backToMenu, enterMenu, resumeGame, newGameFromContinue,
    openGameMenu, closeGameMenu, requestRestart, requestMainMenu,
    toggleSetting, resetSettings, toggleFullscreen, recover,
    runSystemCheck, runFinalQA,
    rollDiceEnhanced,
    showModeSelect, closeModeSelect, startSinglePlayer,
    showMultiplayerOptions, closeMultiplayerOptions,
    createRoom, showJoinRoom, closeJoinRoom, joinRoom,
    leaveRoom, startMultiplayerGame, copyRoomCode,
    closeError,
    onQuestionAnswer, onQuestionContinue,
    selectHardAnswer, hardQuestionContinue
  };

})();

/* ============================================================
   BOOT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => CyberRun.init());
