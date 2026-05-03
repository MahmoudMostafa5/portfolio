const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf-8');

const replacements = [
    // Include translations.js
    ['<script src="script.js"></script>', '<script src="translations.js"></script>\n    <script src="script.js"></script>'],
    
    // <html> dir
    ['<html lang="en" class="scroll-smooth">', '<html lang="en" dir="ltr" class="scroll-smooth">'],

    // Navbar
    ['<a href="#about" class="hover:text-text-main transition-colors">About</a>', '<a href="#about" class="hover:text-text-main transition-colors" data-i18n="nav.about">About</a>'],
    ['<a href="#skills" class="hover:text-text-main transition-colors">Skills</a>', '<a href="#skills" class="hover:text-text-main transition-colors" data-i18n="nav.skills">Skills</a>'],
    ['<a href="#experience" class="hover:text-text-main transition-colors">Experience</a>', '<a href="#experience" class="hover:text-text-main transition-colors" data-i18n="nav.experience">Experience</a>'],
    ['<a href="#education" class="hover:text-text-main transition-colors">Education</a>', '<a href="#education" class="hover:text-text-main transition-colors" data-i18n="nav.education">Education</a>'],
    ['<a href="#certifications" class="hover:text-text-main transition-colors">Certifications</a>', '<a href="#certifications" class="hover:text-text-main transition-colors" data-i18n="nav.certifications">Certifications</a>'],
    ['<a href="#projects" class="hover:text-text-main transition-colors">Projects</a>', '<a href="#projects" class="hover:text-text-main transition-colors" data-i18n="nav.projects">Projects</a>'],
    ['<a href="#contact" class="hover:text-text-main transition-colors">Contact</a>', '<a href="#contact" class="hover:text-text-main transition-colors" data-i18n="nav.contact">Contact</a>'],

    ['<a href="#about" class="hover:text-text-main transition-colors mobile-link">About</a>', '<a href="#about" class="hover:text-text-main transition-colors mobile-link" data-i18n="nav.about">About</a>'],
    ['<a href="#skills" class="hover:text-text-main transition-colors mobile-link">Skills</a>', '<a href="#skills" class="hover:text-text-main transition-colors mobile-link" data-i18n="nav.skills">Skills</a>'],
    ['<a href="#experience" class="hover:text-text-main transition-colors mobile-link">Experience</a>', '<a href="#experience" class="hover:text-text-main transition-colors mobile-link" data-i18n="nav.experience">Experience</a>'],
    ['<a href="#education" class="hover:text-text-main transition-colors mobile-link">Education</a>', '<a href="#education" class="hover:text-text-main transition-colors mobile-link" data-i18n="nav.education">Education</a>'],
    ['<a href="#certifications" class="hover:text-text-main transition-colors mobile-link">Certifications</a>', '<a href="#certifications" class="hover:text-text-main transition-colors mobile-link" data-i18n="nav.certifications">Certifications</a>'],
    ['<a href="#projects" class="hover:text-text-main transition-colors mobile-link">Projects</a>', '<a href="#projects" class="hover:text-text-main transition-colors mobile-link" data-i18n="nav.projects">Projects</a>'],
    ['<a href="#contact" class="hover:text-text-main transition-colors mobile-link">Contact</a>', '<a href="#contact" class="hover:text-text-main transition-colors mobile-link" data-i18n="nav.contact">Contact</a>'],

    // Lang Toggle Button
    ['<!-- Theme Toggle Button -->', '<!-- Lang Toggle Button -->\n                <button id="lang-toggle" class="text-sm font-medium text-text-muted hover:text-text-main p-2 rounded-lg bg-card border border-border hover:bg-card-hover transition-all w-12 h-10 flex items-center justify-center" aria-label="Toggle Language">\n                    AR\n                </button>\n\n                <!-- Theme Toggle Button -->'],

    // Hero
    ['<span>Available for new opportunities</span>', '<span data-i18n="hero.available">Available for new opportunities</span>'],
    ['Hi, I\'m', '<span data-i18n="hero.hi">Hi, I\'m</span>'],
    ['>Mahmoud Mostafa</span>', ' data-i18n="hero.name">Mahmoud Mostafa</span>'],
    ['Full-Stack Developer | ASP.NET Core & Angular', '<span data-i18n="hero.title">Full-Stack Developer | ASP.NET Core & Angular</span>'],
    ['View Projects <i', '<span data-i18n="hero.viewProjects">View Projects</span> <i'],
    ['Contact Me\n                </a>', '<span data-i18n="hero.contactMe">Contact Me</span>\n                </a>'],

    // About
    ['<h2 class="text-3xl font-bold mb-6">About Me</h2>', '<h2 class="text-3xl font-bold mb-6" data-i18n="about.title">About Me</h2>'],
    ['I am a Full-Stack Developer with 1.5+ years of experience building scalable web applications using <strong class="text-text-main font-medium">ASP.NET Core, Angular, Entity Framework Core, and SQL Server</strong>. I focus on clean architecture, SOLID principles, and building secure, maintainable systems. My expertise includes RESTful APIs, SignalR for real-time functionality, and robust JWT Authentication.', '<span data-i18n="about.description">I am a Full-Stack Developer with 1.5+ years of experience building scalable web applications using <strong class="text-text-main font-medium">ASP.NET Core, Angular, Entity Framework Core, and SQL Server</strong>. I focus on clean architecture, SOLID principles, and building secure, maintainable systems. My expertise includes RESTful APIs, SignalR for real-time functionality, and robust JWT Authentication.</span>'],

    // Skills
    ['<h2 class="text-3xl font-bold mb-2">Technical Skills</h2>', '<h2 class="text-3xl font-bold mb-2" data-i18n="skills.title">Technical Skills</h2>'],
    ['<p class="text-text-muted">Technologies and tools I work with.</p>', '<p class="text-text-muted" data-i18n="skills.subtitle">Technologies and tools I work with.</p>'],

    // Experience
    ['<h2 class="text-3xl font-bold mb-2">Experience</h2>', '<h2 class="text-3xl font-bold mb-2" data-i18n="exp.title">Experience</h2>'],
    ['<p class="text-text-muted">My professional journey.</p>', '<p class="text-text-muted" data-i18n="exp.subtitle">My professional journey.</p>'],
    ['border-l ', 'border-s '],
    ['ml-4', 'ms-4'],
    ['ml-6', 'ms-6'],
    ['pl-8', 'ps-8'],
    ['-left-[9px]', '-start-[9px]'],
    ['<h3 class="text-xl font-semibold">Full-Stack .NET Developer</h3>', '<h3 class="text-xl font-semibold" data-i18n="exp.role1.title">Full-Stack .NET Developer</h3>'],
    ['<p class="text-blue-400 font-medium">CCS Company</p>', '<p class="text-blue-400 font-medium" data-i18n="exp.role1.company">CCS Company</p>'],
    ['>Oct 2024 – Mar 2026</span>', ' data-i18n="exp.role1.date">Oct 2024 – Mar 2026</span>'],
    ['Built robust CRUD systems with secure JWT authentication.</li>', '<span data-i18n="exp.role1.bullet1">Built robust CRUD systems with secure JWT authentication.</span></li>'],
    ['Designed and optimized scalable relational databases.</li>', '<span data-i18n="exp.role1.bullet2">Designed and optimized scalable relational databases.</span></li>'],
    ['Delivered responsive, mobile-first frontend systems using Angular.</li>', '<span data-i18n="exp.role1.bullet3">Delivered responsive, mobile-first frontend systems using Angular.</span></li>'],
    ['Mentored and trained junior developers on best practices.</li>', '<span data-i18n="exp.role1.bullet4">Mentored and trained junior developers on best practices.</span></li>'],

    // Education
    ['<h2 class="text-3xl font-bold mb-2">Education</h2>', '<h2 class="text-3xl font-bold mb-2" data-i18n="edu.title">Education</h2>'],
    ['<p class="text-text-muted">My academic background.</p>', '<p class="text-text-muted" data-i18n="edu.subtitle">My academic background.</p>'],
    ['<h3 class="text-xl font-semibold">Bachelor of Computer and Artificial Intelligence</h3>', '<h3 class="text-xl font-semibold" data-i18n="edu.deg1.title">Bachelor of Computer and Artificial Intelligence</h3>'],
    ['<p class="text-blue-400 font-medium">Beni-Suef University</p>', '<p class="text-blue-400 font-medium" data-i18n="edu.deg1.school">Beni-Suef University</p>'],
    ['>Sept 2019 – June 2023</span>', ' data-i18n="edu.deg1.date">Sept 2019 – June 2023</span>'],
    ['<p class="text-text-muted">GPA: 3.1 / 4.0 (Very Good)</p>', '<p class="text-text-muted" data-i18n="edu.deg1.gpa">GPA: 3.1 / 4.0 (Very Good)</p>'],

    // Certifications
    ['<h2 class="text-3xl font-bold mb-2">Certifications & Training</h2>', '<h2 class="text-3xl font-bold mb-2" data-i18n="cert.title">Certifications & Training</h2>'],
    ['<p class="text-text-muted">Professional courses and programs.</p>', '<p class="text-text-muted" data-i18n="cert.subtitle">Professional courses and programs.</p>'],
    ['<h3 class="text-lg font-semibold mb-2">Instructor Training Program</h3>', '<h3 class="text-lg font-semibold mb-2" data-i18n="cert.1.title">Instructor Training Program</h3>'],
    ['<p class="text-text-muted text-sm mb-4">Computer Qualifying Center</p>', '<p class="text-text-muted text-sm mb-4" data-i18n="cert.1.issuer">Computer Qualifying Center</p>'],
    ['<h3 class="text-lg font-semibold mb-2">ASP.NET Full-Stack Development</h3>\n                    <p class="text-text-muted text-sm mb-4">ITI for Students</p>', '<h3 class="text-lg font-semibold mb-2" data-i18n="cert.2.title">ASP.NET Full-Stack Development</h3>\n                    <p class="text-text-muted text-sm mb-4" data-i18n="cert.2.issuer">ITI for Students</p>'],
    ['<h3 class="text-lg font-semibold mb-2">ASP.NET Full-Stack Development</h3>\n                    <p class="text-text-muted text-sm mb-4">Route Academy</p>', '<h3 class="text-lg font-semibold mb-2" data-i18n="cert.3.title">ASP.NET Full-Stack Development</h3>\n                    <p class="text-text-muted text-sm mb-4" data-i18n="cert.3.issuer">Route Academy</p>'],

    // Projects
    ['<h2 class="text-3xl font-bold mb-2">Featured Projects</h2>', '<h2 class="text-3xl font-bold mb-2" data-i18n="proj.title">Featured Projects</h2>'],
    ['<p class="text-text-muted">A selection of my recent work.</p>', '<p class="text-text-muted" data-i18n="proj.subtitle">A selection of my recent work.</p>'],

    // Contact
    ['<h2 class="text-3xl font-bold mb-6">Let\'s Connect</h2>', '<h2 class="text-3xl font-bold mb-6" data-i18n="contact.title">Let\'s Connect</h2>'],
    ['<p class="text-text-muted mb-10">I\'m currently looking for new opportunities. Whether you have a question or just want to say hi, I\'ll try my best to get back to you!</p>', '<p class="text-text-muted mb-10" data-i18n="contact.subtitle">I\'m currently looking for new opportunities. Whether you have a question or just want to say hi, I\'ll try my best to get back to you!</p>'],
    ['<span>Email Me</span>', '<span data-i18n="contact.email">Email Me</span>'],
    ['<span>Call Me</span>', '<span data-i18n="contact.call">Call Me</span>'],
    ['<span>WhatsApp</span>', '<span data-i18n="contact.whatsapp">WhatsApp</span>'],

    // Footer
    ['<p>&copy; 2026 Mahmoud Mostafa.</p>', '<p data-i18n="footer.text">&copy; 2026 Mahmoud Mostafa.</p>'],

    // Right to logical end
    ['right-6', 'end-6'],
];

for (const [oldStr, newStr] of replacements) {
    html = html.replace(oldStr, newStr);
}

fs.writeFileSync('index.html', html, 'utf-8');
console.log("Done updating index.html");
