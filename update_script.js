const fs = require('fs');

let script = fs.readFileSync('script.js', 'utf-8');

const replacements = [
    [
        'category: "Backend",',
        'category: "Backend", i18nCategory: "skills.category.Backend",'
    ],
    [
        'category: "Frontend",',
        'category: "Frontend", i18nCategory: "skills.category.Frontend",'
    ],
    [
        'category: "Database",',
        'category: "Database", i18nCategory: "skills.category.Database",'
    ],
    [
        'category: "Tools & DevOps",',
        'category: "Tools & DevOps", i18nCategory: "skills.category.ToolsDevOps",'
    ],
    [
        'title: "E-Commerce Angular App",\n        description: "A full-featured e-commerce platform with cart management, secure checkout, and user profiles.",',
        'title: "E-Commerce Angular App",\n        i18nTitle: "proj.1.title",\n        description: "A full-featured e-commerce platform with cart management, secure checkout, and user profiles.",\n        i18nDesc: "proj.1.desc",'
    ],
    [
        'title: "El Baraka Herbs",\n        description: "A website for an import and export company specializing in aromatic and medicinal plants, featuring a control panel for the website owner to add, modify, or delete any product.",',
        'title: "El Baraka Herbs",\n        i18nTitle: "proj.2.title",\n        description: "A website for an import and export company specializing in aromatic and medicinal plants, featuring a control panel for the website owner to add, modify, or delete any product.",\n        i18nDesc: "proj.2.desc",'
    ],
    [
        'title: "Cairo Herbs",\n        description: "A website for an import and export company specializing in aromatic and medicinal plants, featuring a control panel for the website owner to add, modify, or delete any product.",',
        'title: "Cairo Herbs",\n        i18nTitle: "proj.3.title",\n        description: "A website for an import and export company specializing in aromatic and medicinal plants, featuring a control panel for the website owner to add, modify, or delete any product.",\n        i18nDesc: "proj.3.desc",'
    ],
    [
        'title: "Ayurveda Herbs",\n        description: "A website for an import and export company specializing in aromatic and medicinal plants, featuring a control panel for the website owner to add, modify, or delete any product.",',
        'title: "Ayurveda Herbs",\n        i18nTitle: "proj.4.title",\n        description: "A website for an import and export company specializing in aromatic and medicinal plants, featuring a control panel for the website owner to add, modify, or delete any product.",\n        i18nDesc: "proj.4.desc",'
    ],
    [
        'title: "Breaking News Portal",\n        description: "High-performance news aggregation portal with real-time updates and categorical filtering.",',
        'title: "Breaking News Portal",\n        i18nTitle: "proj.5.title",\n        description: "High-performance news aggregation portal with real-time updates and categorical filtering.",\n        i18nDesc: "proj.5.desc",'
    ],
    [
        'title: "Real-Time Chat App",\n        description: "A secure messaging application featuring real-time communication and typing indicators.",',
        'title: "Real-Time Chat App",\n        i18nTitle: "proj.6.title",\n        description: "A secure messaging application featuring real-time communication and typing indicators.",\n        i18nDesc: "proj.6.desc",'
    ],
    [
        'title: "RESTful Movies API",\n        description: "A robust backend API for managing movie collections, reviews, and user ratings.",',
        'title: "RESTful Movies API",\n        i18nTitle: "proj.7.title",\n        description: "A robust backend API for managing movie collections, reviews, and user ratings.",\n        i18nDesc: "proj.7.desc",'
    ],
    [
        'title: "Company Management System",\n        description: "Enterprise solution for tracking employee metrics, departments, and payroll logic.",',
        'title: "Company Management System",\n        i18nTitle: "proj.8.title",\n        description: "Enterprise solution for tracking employee metrics, departments, and payroll logic.",\n        i18nDesc: "proj.8.desc",'
    ],
    [
        'title: "Clothing Store App",\n        description: "Modern retail application with responsive UI, product filtering, and inventory management.",',
        'title: "Clothing Store App",\n        i18nTitle: "proj.9.title",\n        description: "Modern retail application with responsive UI, product filtering, and inventory management.",\n        i18nDesc: "proj.9.desc",'
    ],
    [
        '<h3 class="text-lg font-semibold">${group.category}</h3>',
        '<h3 class="text-lg font-semibold" data-i18n="${group.i18nCategory}">${group.category}</h3>'
    ],
    [
        '<h3 class="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">${project.title}</h3>',
        '<h3 class="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors" data-i18n="${project.i18nTitle}">${project.title}</h3>'
    ],
    [
        '<p class="text-text-muted text-sm mb-6 flex-grow line-clamp-3">${project.description}</p>',
        '<p class="text-text-muted text-sm mb-6 flex-grow line-clamp-3" data-i18n="${project.i18nDesc}">${project.description}</p>'
    ],
    [
        'Source Code',
        '<span data-i18n="proj.sourceCode">Source Code</span>'
    ],
    [
        'Live Demo',
        '<span data-i18n="proj.liveDemo">Live Demo</span>'
    ]
];

for (const [oldStr, newStr] of replacements) {
    script = script.replace(oldStr, newStr);
}

// Append language logic
const langLogic = `
// Language Translation Logic
let currentLang = localStorage.getItem('lang') || 'en';

function applyLanguage(lang) {
    const isArabic = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    
    // Update button text
    const langToggleBtn = document.getElementById('lang-toggle');
    if (langToggleBtn) {
        langToggleBtn.textContent = isArabic ? 'EN' : 'AR';
    }

    // Update translations
    if (translations && translations[lang]) {
        const dict = translations[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.innerHTML = dict[key];
            }
        });
    }
}

// Initialize Language
applyLanguage(currentLang);

// Toggle Language
const langToggleBtn = document.getElementById('lang-toggle');
if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        localStorage.setItem('lang', currentLang);
        applyLanguage(currentLang);
    });
}
`;

script += langLogic;

fs.writeFileSync('script.js', script, 'utf-8');
console.log("Done updating script.js");
