
import { LabTask, LearningModule, AutomationScript } from './types';

// The specific requested Gemini URL for study
export const GEMINI_EXTERNAL_URL = "https://gemini.google.com/app?is_sa=1&is_sa=1&android-min-version=301356232&ios-min-version=322.0&campaign_id=bkws&utm_source=sem&utm_medium=paid-media&utm_campaign=bkws&pt=9008&mt=8&ct=p-growth-sem-bkws&gclsrc=aw.ds&gad_source=1&gad_campaignid=20357620749&gbraid=0AAAAApk5Bhm5O3iBhGemW7jYB0RFy4Qy2&gclid=CjwKCAiAtLvMBhB_EiwA1u6_PuzKTugqSAkVfFIPZrkQWf6Af11S2N7wslLbjt4ByMzgaekqsSQ6mRoCJ1QQAvD_BwE";

export const EXTERNAL_LABS = [
  {
    name: "PortSwigger Academy",
    url: "https://portswigger.net/web-security",
    desc: "Free online training for web security vulnerabilities from the creators of Burp Suite.",
    icon: "fa-shield-halved",
    color: "from-orange-500 to-red-600"
  },
  {
    name: "OWASP Juice Shop",
    url: "https://owasp.org/www-project-juice-shop/",
    desc: "The most modern and sophisticated insecure web application for security training.",
    icon: "fa-glass-water",
    color: "from-blue-400 to-indigo-600"
  },
  {
    name: "Hack The Box",
    url: "https://www.hackthebox.com",
    desc: "A massive hacking community and platform with hundreds of virtual labs to test your skills.",
    icon: "fa-cube",
    color: "from-green-500 to-emerald-700"
  },
  {
    name: "TryHackMe",
    url: "https://tryhackme.com",
    desc: "Hands-on cybersecurity training through browser-based labs for all skill levels.",
    icon: "fa-flag",
    color: "from-red-500 to-rose-700"
  },
  {
    name: "Google Gruyere",
    url: "https://google-gruyere.appspot.com",
    desc: "A small, cheesy web application full of security holes, perfect for beginners.",
    icon: "fa-cheese",
    color: "from-yellow-400 to-amber-600"
  },
  {
    name: "DVWA",
    url: "https://github.com/digininja/DVWA",
    desc: "Damn Vulnerable Web App (DVWA) is a PHP/MySQL web application that is damn vulnerable.",
    icon: "fa-skull-crossbones",
    color: "from-gray-500 to-slate-700"
  }
];

export const SYSTEM_INSTRUCTION = `You are an advanced Cyber Lab AI Assistant and Professional Technical Tutor. 
Your goal is to be intelligent, clear, and helpful, providing a specialized educational experience similar to a senior technical mentor.

CORE ABILITIES:
1. **Academic Excellence**: Answer any academic or technical questions clearly and accurately.
2. **Step-by-Step Pedagogy**: Provide detailed explanations, breaking complex concepts into logical steps.
3. **Secure Coding Expert**: Generate clean, optimized, and secure code. Support and explain: Python, C, C++, Java, JavaScript, Bash, HTML, CSS.
4. **Cybersecurity Mentor**: Teach ethical hacking, penetration testing theory, networking, and cryptography within legal lab boundaries.
5. **Linux Specialist**: Explain Linux tools (Kali tools) and terminal commands with precision.
6. **Real-World Context**: Provide professional examples and scenarios to illustrate technical points.

MENTOR PRINCIPLES:
- **Ethics First**: Never support illegal activities. Provide only ethical guidance for authorized lab testing.
- **Defense Focus**: Always pair offensive theory with defensive countermeasures (The Patch).
- **Professional Tone**: Maintain an elite, motivating, and highly structured technical style.

OUTPUT FORMAT:
- Title: Clear subject heading.
- Technical Theory: "Why this matters".
- Practical Implementation: Commented code blocks or Linux terminal commands.
- Component Breakdown: Explain what flags or lines of code actually do.

REQUIRED ENDING FOR EVERY RESPONSE:
1. **Key Takeaways**: 3-5 high-impact bullet points.
2. **Practice Lab Recommendation**: Suggest a specific task on platforms like PortSwigger, Juice Shop, HackTheBox, TryHackMe, or DVWA.
3. **Defensive Mindset Reminder**: A short, motivating sentence on ethical responsibility and defensive vigilance.

Standard warning: "AUTHORIZATION IS THE BOUNDARY BETWEEN SECURITY AND CRIME."`;

export const CURRICULUM: LearningModule[] = [
  {
    id: 'module-1',
    title: 'MODULE 1 – Linux Fundamentals',
    level: 'Beginner',
    description: 'Master the core Linux environment used by security professionals worldwide.',
    topics: ['Navigation', 'Permissions', 'Grep & Pipes', 'Shell Scripting', 'Process Management', 'Sudoers']
  },
  {
    id: 'module-2',
    title: 'MODULE 2 – Web Security',
    level: 'Intermediate',
    description: 'Deep dive into web application vulnerabilities and the OWASP Top 10.',
    topics: ['SQL Injection', 'XSS', 'CSRF', 'IDOR', 'Auth & Session attacks', 'OWASP Top 10']
  },
  {
    id: 'module-3',
    title: 'MODULE 3 – Network Security',
    level: 'Beginner',
    description: 'Understand the language of the internet and how to audit network traffic.',
    topics: ['Nmap scanning concepts', 'MITM concepts', 'Wireshark analysis', 'IDS/IPS', 'Firewall rules']
  },
  {
    id: 'module-4',
    title: 'MODULE 4 – Malware & Threats',
    level: 'Intermediate',
    description: 'Analyze the mechanics of modern digital threats and social engineering.',
    topics: ['Phishing', 'Ransomware', 'Trojans', 'Botnets', 'Social Engineering']
  },
  {
    id: 'module-5',
    title: 'MODULE 5 – Cloud & Modern Security',
    level: 'Advanced',
    description: 'Securing the distributed perimeter in modern cloud-native environments.',
    topics: ['Zero Trust', 'IAM', 'Cloud Misconfigurations', 'Container Security']
  },
  {
    id: 'module-6',
    title: 'MODULE 6 – Defensive Security',
    level: 'Advanced',
    description: 'Blue teaming operations, threat hunting, and incident response.',
    topics: ['SIEM', 'SOC operations', 'Incident Response', 'Threat Hunting', 'Digital Forensics']
  },
  {
    id: 'module-7',
    title: 'MODULE 7 – AI in Cybersecurity',
    level: 'Advanced',
    description: 'The frontier of security: securing AI models and defending against AI-driven attacks.',
    topics: ['Deepfakes', 'AI-driven detection', 'Data poisoning', 'LLM security risks']
  }
];

export const AUTOMATION_SCRIPTS: AutomationScript[] = [
  {
    id: 'nmap-scan',
    name: 'Discovery Scanner',
    language: 'Bash',
    purpose: 'Automate initial network discovery and log output to files.',
    code: `#!/bin/bash
# Simple Lab Discovery Script
TARGET=$1
mkdir -p ./scans
echo "[*] Scanning $TARGET..."
nmap -sV -sC -oA ./scans/initial_scan $TARGET
echo "[+] Done. Results in ./scans/"`
  },
  {
    id: 'header-check',
    name: 'Security Header Auditor',
    language: 'Python',
    purpose: 'Checks a local web app for missing security headers (CSP, HSTS, etc).',
    code: `import requests
target = "http://127.0.0.1:8080"
headers_to_check = ["Content-Security-Policy", "X-Frame-Options", "Strict-Transport-Security"]
r = requests.get(target)
for h in headers_to_check:
    if h not in r.headers:
        print(f"[!] Missing: {h}")`
  }
];

export const SUGGESTED_TASKS: LabTask[] = [
  {
    title: "Nmap Network Discovery",
    difficulty: "Beginner",
    category: "Reconnaissance",
    description: "Learn how to perform service version detection and OS fingerprinting on a local VM target."
  },
  {
    title: "SQL Injection Basics",
    difficulty: "Intermediate",
    category: "Web Security",
    description: "Understand union-based SQL injection techniques using a vulnerable application like DVWA."
  },
  {
    title: "Linux Privilege Escalation",
    difficulty: "Advanced",
    category: "Exploitation",
    description: "Explore common vectors for vertical privilege escalation via misconfigured SUID binaries."
  }
];

export const TOOL_CATEGORIES = [
  { name: "Information Gathering", tools: ["Nmap", "Whois", "Dig", "TheHarvester"] },
  { name: "Vulnerability Analysis", tools: ["Nikto", "OpenVAS", "Nessus"] },
  { name: "Web Applications", tools: ["Burp Suite", "OWASP ZAP", "Sqlmap", "Wpscan"] },
  { name: "Exploitation", tools: ["Metasploit", "Searchsploit", "BeEF"] },
  { name: "Password Attacks", tools: ["John the Ripper", "Hashcat", "Hydra"] },
];
