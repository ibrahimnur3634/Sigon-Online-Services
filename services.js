const SIGON_SERVICE_CATEGORIES = [
    { id: 'all', label: 'All services' },
    { id: 'web-tech', label: 'Web & technology' },
    { id: 'business-creative', label: 'Business & creative' },
    { id: 'documents-admin', label: 'Documents & admin' },
    { id: 'applications-learning', label: 'Applications & learning' },
    { id: 'connectivity-support', label: 'Connectivity & support' }
];

const SIGON_SERVICES = [
    {
        name: 'Web Design and Development',
        category: 'web-tech',
        description: 'Modern, responsive websites designed to help individuals and businesses share their work online.',
        keywords: 'website web development responsive landing page',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8m-4-3v3M3 9h18m-14-2h.01M10 7h.01"/></svg>'
    },
    {
        name: 'Data and Cloud Services',
        category: 'web-tech',
        description: 'Help organizing digital files, using cloud storage and making everyday data easier to manage.',
        keywords: 'cloud storage files backup data organization',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18.5h10a4 4 0 0 0 .4-8A6 6 0 0 0 6 9.5a4.5 4.5 0 0 0 1 9Z"/><path d="M12 12v7m-3-3 3 3 3-3"/></svg>'
    },
    {
        name: 'Document Services',
        category: 'documents-admin',
        description: 'Document typing, editing, formatting and conversion support for personal and business needs.',
        keywords: 'documents typing editing formatting pdf letters',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h7l5 5v12H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/><path d="M14 3.5v5h5M9 13h7m-7 4h7"/></svg>'
    },
    {
        name: 'Internet Services',
        category: 'connectivity-support',
        description: 'Practical guidance with internet access, connectivity troubleshooting and essential online tools.',
        keywords: 'internet wifi connectivity online access',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9a14 14 0 0 1 18 0M6.5 12.5a8.5 8.5 0 0 1 11 0M10 16a3.1 3.1 0 0 1 4 0"/><path d="M12 20h.01"/></svg>'
    },
    {
        name: 'Digital Marketing',
        category: 'business-creative',
        description: 'Digital campaign and content support to help your business communicate with its audience.',
        keywords: 'marketing social media campaigns content promotion',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13V8a2 2 0 0 1 2-2h2l9-3v16l-9-3H6a2 2 0 0 1-2-2Z"/><path d="m8 16 1.5 5h3L11 16m8-8 3-2m-3 7h4"/></svg>'
    },
    {
        name: 'E-commerce Solutions',
        category: 'business-creative',
        description: 'Online shop planning and setup support to help present products and services on the web.',
        keywords: 'ecommerce online store shop products sales',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2A2 2 0 0 0 9.2 17h8.9a2 2 0 0 0 1.9-1.4L22 9H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg>'
    },
    {
        name: 'Printing and Scanning',
        category: 'documents-admin',
        description: 'Printing and scanning assistance for clear, useful paper and digital document copies.',
        keywords: 'print printing scan scanning copies photocopy',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 8V3h10v5m-10 9H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7zM17 11h.01"/></svg>'
    },
    {
        name: 'M-PESA Services',
        category: 'connectivity-support',
        description: 'Guidance with digital M-PESA service tasks and understanding the steps involved.',
        keywords: 'mpesa mobile money safaricom digital payments',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M10 5.5h4m-5 10 2 2 4-5m-3 5h.01"/></svg>'
    },
    {
        name: 'Online Support',
        category: 'connectivity-support',
        description: 'Friendly, practical help with everyday online tasks and navigating digital services.',
        keywords: 'online help support guidance digital assistance',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19l1.1-4.1A7.5 7.5 0 1 1 20 11.5Z"/><path d="M9 10a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3h.01"/></svg>'
    },
    {
        name: 'IT Consultation',
        category: 'web-tech',
        description: 'Talk through a technology question and get practical recommendations for your needs.',
        keywords: 'IT consultation technology advice systems',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1a1.8 1.8 0 1 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 1 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3H3.7a1.8 1.8 0 1 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 1 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 1 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3Z"/></svg>'
    },
    {
        name: 'Graphic Design',
        category: 'business-creative',
        description: 'Thoughtful digital graphics for promotions, events and your business identity.',
        keywords: 'graphic design flyers posters logo visual',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.5-3.3 1.8 1.8 0 0 1 1.4-3h.6a4 4 0 0 0 4-4c0-4.3-4-7.7-9-7.7Z"/><path d="M7.5 11h.01M10 7.5h.01m5 0h.01m2.5 3.5h.01"/></svg>'
    },
    {
        name: 'Computer Services',
        category: 'web-tech',
        description: 'Help with computer setup, common software tasks and basic troubleshooting.',
        keywords: 'computer laptop setup troubleshooting software',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="13" rx="2"/><path d="M2 20h20l-2-4H4l-2 4Zm8-4v4m4-4v4"/></svg>'
    },
    {
        name: 'CV and Resume Writing',
        category: 'applications-learning',
        description: 'Clear, well-structured CVs and resumes shaped around your experience and career goals.',
        keywords: 'cv resume curriculum vitae career job application',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="9" r="2.5"/><path d="M8.5 16c.8-2.7 6.2-2.7 7 0m-6-10h.01"/></svg>'
    },
    {
        name: 'Online Applications',
        category: 'applications-learning',
        description: 'Guidance preparing information and navigating selected online application processes.',
        keywords: 'online applications forms ecitizen government registrations',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M9 13l2 2 4-4m-6 7h6"/></svg>'
    },
    {
        name: 'Academic Support',
        category: 'applications-learning',
        description: 'Support with education-related forms, document preparation and online learning tasks.',
        keywords: 'academic education school student helb kuccps',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3.5 3 8.5 3 12 0v-5m4-2v6"/></svg>'
    },
    {
        name: 'Business Solutions',
        category: 'business-creative',
        description: 'Digital and document support for business setup, organization and day-to-day needs.',
        keywords: 'business small business planning registration solutions',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-13 5h18m-11 0v2h4v-2"/></svg>'
    },
    {
        name: 'Data Entry',
        category: 'documents-admin',
        description: 'Accurate data entry and tidy spreadsheet organization based on the information you provide.',
        keywords: 'data entry spreadsheet records typing organize',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16m6-16v16M6 7h.01M12 7h.01M18 7h.01"/></svg>'
    },
    {
        name: 'Other Digital Services',
        category: 'connectivity-support',
        description: 'Have another digital task in mind? Tell us what you need and we will confirm if we can help.',
        keywords: 'other custom digital services request quote',
        icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 16v.01M9.5 9a2.5 2.5 0 1 1 4.4 1.6c-1 1-1.9 1.2-1.9 2.9"/></svg>'
    }
];

function createSigonServiceCard(service) {
    const card = document.createElement('article');
    card.className = 'catalog-card';
    card.dataset.category = service.category;
    card.dataset.search = `${service.name} ${service.description} ${service.keywords}`.toLocaleLowerCase();

    const icon = document.createElement('span');
    icon.className = 'catalog-card-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = service.icon;

    const category = SIGON_SERVICE_CATEGORIES.find(item => item.id === service.category);
    const categoryLabel = document.createElement('p');
    categoryLabel.className = 'catalog-card-category';
    categoryLabel.textContent = category.label;

    const title = document.createElement('h3');
    title.textContent = service.name;

    const description = document.createElement('p');
    description.className = 'catalog-card-description';
    description.textContent = service.description;

    const enquiry = document.createElement('a');
    const message = `Hello Sigon Online Services, I would like to enquire about ${service.name}. Please share the requirements and service charge.`;
    const whatsappUrl = new URL('https://wa.me/254759240255');
    whatsappUrl.searchParams.set('text', message);
    enquiry.className = 'catalog-card-enquiry';
    enquiry.href = whatsappUrl.href;
    enquiry.target = '_blank';
    enquiry.rel = 'noopener noreferrer';
    enquiry.dataset.service = service.name;
    enquiry.setAttribute('aria-label', `Enquire about ${service.name} on WhatsApp`);
    enquiry.innerHTML = 'Enquire on WhatsApp <span aria-hidden="true">↗</span>';

    card.append(icon, categoryLabel, title, description, enquiry);
    return card;
}

function initializeSigonCatalogue() {
    const catalogue = document.getElementById('serviceCatalog');
    const search = document.getElementById('serviceSearch');
    const filters = document.getElementById('serviceFilters');
    const results = document.getElementById('serviceResults');
    const clearSearch = document.getElementById('clearServiceSearch');

    if (!catalogue || !search || !filters || !results || !clearSearch) {
        return;
    }

    let activeCategory = 'all';
    const cards = SIGON_SERVICES.map(createSigonServiceCard);
    catalogue.replaceChildren(...cards);

    function renderResults() {
        const query = search.value.trim().toLocaleLowerCase();
        let visibleCount = 0;

        cards.forEach(card => {
            const matchesCategory = activeCategory === 'all' ||
                card.dataset.category === activeCategory;
            const matchesSearch = card.dataset.search.includes(query);
            const isVisible = matchesCategory && matchesSearch;
            card.hidden = !isVisible;
            visibleCount += Number(isVisible);
        });

        results.textContent = `Showing ${visibleCount} of ${cards.length} services`;
        let emptyState = catalogue.querySelector('.catalog-empty-state');
        if (visibleCount === 0) {
            if (!emptyState) {
                emptyState = document.createElement('p');
                emptyState.className = 'catalog-empty-state';
                emptyState.textContent = 'No services match your search. Try another term or choose a different category.';
                catalogue.appendChild(emptyState);
            }
        } else if (emptyState) {
            emptyState.remove();
        }
    }

    SIGON_SERVICE_CATEGORIES.forEach(category => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'catalog-filter';
        button.textContent = category.label;
        button.setAttribute('aria-pressed', String(category.id === activeCategory));
        button.addEventListener('click', () => {
            activeCategory = category.id;
            filters.querySelectorAll('.catalog-filter').forEach(filter => {
                filter.setAttribute('aria-pressed', String(filter === button));
            });
            renderResults();
        });
        filters.appendChild(button);
    });

    search.addEventListener('input', () => {
        clearSearch.hidden = search.value.length === 0;
        renderResults();
    });

    clearSearch.addEventListener('click', () => {
        search.value = '';
        clearSearch.hidden = true;
        search.focus();
        renderResults();
    });

    renderResults();
}

initializeSigonCatalogue();
