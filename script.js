// Initialize Lucide Icons
lucide.createIcons();

// Data
const skillsData = [
    {
        category: "Backend", i18nCategory: "skills.category.Backend",
        icon: "server",
        skills: ["ASP.NET Core", "C#", "EF Core", "REST APIs", "Clean Architecture", "SignalR", "JWT"]
    },
    {
        category: "Frontend", i18nCategory: "skills.category.Frontend",
        icon: "layout",
        skills: ["Angular", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]
    },
    {
        category: "Database", i18nCategory: "skills.category.Database",
        icon: "database",
        skills: ["SQL Server", "Relational Design", "Optimization"]
    },
    {
        category: "Tools & DevOps", i18nCategory: "skills.category.ToolsDevOps",
        icon: "wrench",
        skills: ["Git", "GitHub", "Azure", "Swagger", "Postman"]
    }
];

const projectsData = [
    {
        title: "E-Commerce Angular App",
        i18nTitle: "proj.1.title",
        description: "A full-featured e-commerce platform with cart management, secure checkout, and user profiles.",
        i18nDesc: "proj.1.desc",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80",
        tech: ["Angular", "TypeScript", "ASP.NET Core", "SQL Server"],
        github: "https://github.com/MahmoudMostafa5/angular.js"
    },
    {
        title: "El Baraka Herbs",
        i18nTitle: "proj.2.title",
        description: "A website for an import and export company specializing in aromatic and medicinal plants, featuring a control panel for the website owner to add, modify, or delete any product.",
        i18nDesc: "proj.2.desc",
        image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=600&q=80",
        tech: ["HTML/CSS", "JavaScript", "ASP.NET Core"],
        github: "",
        live: "https://elbarakaherbs.com/"
    },
    {
        title: "Cairo Herbs",
        i18nTitle: "proj.3.title",
        description: "A website for an import and export company specializing in aromatic and medicinal plants, featuring a control panel for the website owner to add, modify, or delete any product.",
        i18nDesc: "proj.3.desc",
        image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80",
        tech: ["HTML/CSS", "JavaScript", "ASP.NET Core"],
        github: "",
        live: "https://cairoherbs.com/"
    },
    {
        title: "Ayurveda Herbs",
        i18nTitle: "proj.4.title",
        description: "A website for an import and export company specializing in aromatic and medicinal plants, featuring a control panel for the website owner to add, modify, or delete any product.",
        i18nDesc: "proj.4.desc",
        image: "https://images.unsplash.com/photo-1496309732348-3627f3f040ee?auto=format&fit=crop&w=600&q=80",
        tech: ["HTML/CSS", "JavaScript", "ASP.NET Core"],
        github: "",
        live: "https://ayurvedaherbs.com/"
    },
    {
        title: "Breaking News Portal",
        i18nTitle: "proj.5.title",
        description: "High-performance news aggregation portal with real-time updates and categorical filtering.",
        i18nDesc: "proj.5.desc",
        image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=600&q=80",
        tech: ["ASP.NET Core MVC", "EF Core", "SQL Server"],
        github: "https://github.com/MahmoudMostafa5/BreakingNews"
    },
    {
        title: "Real-Time Chat App",
        i18nTitle: "proj.6.title",
        description: "A secure messaging application featuring real-time communication and typing indicators.",
        i18nDesc: "proj.6.desc",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=600&q=80",
        tech: ["SignalR", "Angular", "C#"],
        github: "https://github.com/MahmoudMostafa5/SignalR-Chat-withDB"
    },
    {
        title: "RESTful Movies API",
        i18nTitle: "proj.7.title",
        description: "A robust backend API for managing movie collections, reviews, and user ratings.",
        i18nDesc: "proj.7.desc",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80",
        tech: ["ASP.NET Core Web API", "JWT", "Swagger"],
        github: "https://github.com/MahmoudMostafa5/Movies-Api"
    },
    {
        title: "Company Management System",
        i18nTitle: "proj.8.title",
        description: "Enterprise solution for tracking employee metrics, departments, and payroll logic.",
        i18nDesc: "proj.8.desc",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
        tech: ["ASP.NET Core", "Clean Architecture"],
        github: "https://github.com/MahmoudMostafa5/Company-System"
    },
    {
        title: "Clothing Store App",
        i18nTitle: "proj.9.title",
        description: "Modern retail application with responsive UI, product filtering, and inventory management.",
        i18nDesc: "proj.9.desc",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80",
        tech: ["Angular", "Bootstrap", "C#"],
        github: "https://github.com/MahmoudMostafa5/ECommerceDotNet-with-database"
    }
];

// Render Skills
const skillsContainer = document.getElementById('skills-container');
if (skillsContainer) {
    skillsData.forEach(group => {
        const card = document.createElement('div');
        card.className = "bg-card border border-border p-6 rounded-2xl hover:border-border/80 transition-colors";
        
        const skillTags = group.skills.map(skill => 
            `<span class="px-3 py-1 bg-background border border-border text-xs rounded-full text-text-muted hover:text-text-main transition-colors cursor-default">${skill}</span>`
        ).join('');

        card.innerHTML = `
            <div class="flex items-center gap-3 mb-4">
                <div class="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
                    <i data-lucide="${group.icon}" class="w-5 h-5"></i>
                </div>
                <h3 class="text-lg font-semibold" data-i18n="${group.i18nCategory}">${group.category}</h3>
            </div>
            <div class="flex flex-wrap gap-2">
                ${skillTags}
            </div>
        `;
        skillsContainer.appendChild(card);
    });
}

// Render Projects
const projectsContainer = document.getElementById('projects-container');
if (projectsContainer) {
    projectsData.forEach(project => {
        const card = document.createElement('div');
        card.className = "group bg-card border border-border rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 flex flex-col";
        
        const techTags = project.tech.map(t => 
            `<span class="text-xs font-medium text-blue-400 bg-blue-500/10 px-2 py-1 rounded-md">${t}</span>`
        ).join('');

        card.innerHTML = `
            <div class="h-48 w-full project-image-container relative bg-border">
                <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover" loading="lazy">
                <div class="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>
            <div class="p-6 flex flex-col flex-grow">
                <h3 class="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors" data-i18n="${project.i18nTitle}">${project.title}</h3>
                <p class="text-text-muted text-sm mb-6 flex-grow line-clamp-3" data-i18n="${project.i18nDesc}">${project.description}</p>
                
                <div class="flex flex-wrap gap-2 mb-6">
                    ${techTags}
                </div>
                
                <div class="pt-4 border-t border-border mt-auto flex items-center justify-between">
                    ${project.github && project.github !== '#' ? `
                    <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-main transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg> <span data-i18n="proj.sourceCode">Source Code</span>
                    </a>` : '<div></div>'}
                    ${project.live ? `
                    <a href="${project.live}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
                        <span data-i18n="proj.liveDemo">Live Demo</span> <i data-lucide="external-link" class="w-4 h-4"></i>
                    </a>` : '<div></div>'}
                </div>
            </div>
        `;
        projectsContainer.appendChild(card);
    });
}

// Re-initialize icons for dynamically added content
lucide.createIcons();

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Navbar Background on Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('shadow-lg', 'shadow-background/5');
        navbar.classList.replace('bg-background/80', 'bg-background/95');
    } else {
        navbar.classList.remove('shadow-lg', 'shadow-background/5');
        navbar.classList.replace('bg-background/95', 'bg-background/80');
    }
});

// Intersection Observer for Reveal Animations
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// Theme Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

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
