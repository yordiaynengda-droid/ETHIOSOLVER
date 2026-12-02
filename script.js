// =====================================
// ETHIO SOLVER - VERSION 1.0
// JavaScript functionality
// =====================================

// LANGUAGE TRANSLATIONS

const translations = {
  en: {
    navHome: "Home",
    navJobs: "Find Jobs",
    navBusinesses: "Businesses",
    navPost: "Post Listing",
    postFree: "Post for free",

    heroEyebrow: "MADE FOR ETHIOPIA 🇪🇹",
    heroTitle: "Your next opportunity starts here.",
    heroText: "Find work, discover local businesses, and create new opportunities — all in one place.",

    searchPlaceholder: "Search jobs, businesses or locations...",
    searchButton: "Search",
    exploreJobs: "Explore jobs",
    exploreBusinesses: "Explore businesses",

    startHere: "START HERE",
    whatLooking: "What are you looking for?",
    choosePath: "Choose a path to get started.",

    findJobTitle: "Find a job",
    findJobDesc: "Explore work and internship opportunities.",
    browseJobs: "Browse jobs →",

    discoverBusinessTitle: "Discover businesses",
    discoverBusinessDesc: "Find local shops, services and businesses.",
    browseBusinesses: "Browse businesses →",

    postOpportunityTitle: "Post an opportunity",
    postOpportunityDesc: "Share a vacancy or introduce your business.",
    createListing: "Create a listing →",

    latest: "LATEST",
    featuredJobs: "Featured job opportunities",
    viewAllJobs: "View all jobs →",

    freeToStart: "Free to get started",
    freeToStartDesc: "No listing or application fees in this demo.",

    localFocus: "Focused on Ethiopia",
    localFocusDesc: "Designed around local opportunities and communities.",

    saferConnections: "Safer connections",
    saferConnectionsDesc: "Review listings carefully and report suspicious activity.",

    opportunities: "OPPORTUNITIES",
    findYourNextJob: "Find your next job",
    jobsIntro: "Search sample vacancies by title, company or city.",
    postAJob: "Post a job",

    jobSearchPlaceholder: "Job title, company or city",
    allTypes: "All types",
    demoNote: "Demo content only. These are not verified, live vacancies.",

    localDirectory: "LOCAL DIRECTORY",
    discoverLocalBusinesses: "Discover local businesses",
    businessIntro: "Explore sample businesses and services in Ethiopia.",
    addBusiness: "Add a business",

    businessSearchPlaceholder: "Business name, category or city",
    demoBusinessNote: "Demo profiles only. Contact details are not provided.",

    shareOpportunity: "SHARE AN OPPORTUNITY",
    createListingHeading: "Create a listing",
    createListingIntro: "Help people find your job vacancy or business.",

    listingType: "What would you like to post?",
    jobVacancy: "Job vacancy",
    businessProfile: "Business profile",
    titleName: "Job title or business name",

    cityLocation: "City or location",
    employmentType: "Employment type",
    description: "Description",

    demoFormHint: "This prototype saves listings only in this browser. It does not publish them online.",
    previewListing: "Preview listing",

    footerText: "Connecting people, jobs and businesses across Ethiopia.",
    demoPrototype: "Prototype demonstration"
  },

  am: {
    navHome: "መነሻ",
    navJobs: "ሥራ ፈልግ",
    navBusinesses: "ንግዶች",
    navPost: "ማስታወቂያ አውጣ",
    postFree: "በነፃ አስታውቅ",

    heroEyebrow: "ለኢትዮጵያ የተዘጋጀ 🇪🇹",
    heroTitle: "ቀጣዩ ዕድልዎ እዚህ ይጀምራል።",
    heroText: "ሥራ ያግኙ፣ የአካባቢ ንግዶችን ይወቁ፣ አዳዲስ ዕድሎችንም ይፍጠሩ።",

    searchPlaceholder: "ሥራ፣ ንግድ ወይም አካባቢ ይፈልጉ...",
    searchButton: "ፈልግ",
    exploreJobs: "ሥራዎችን ይመልከቱ",
    exploreBusinesses: "ንግዶችን ይመልከቱ",

    startHere: "ከዚህ ይጀምሩ",
    whatLooking: "ምን ይፈልጋሉ?",
    choosePath: "ለመጀመር አንዱን ይምረጡ።",

    findJobTitle: "ሥራ ይፈልጉ",
    findJobDesc: "የሥራና የልምምድ ዕድሎችን ያስሱ።",
    browseJobs: "ሥራዎችን ይመልከቱ →",

    discoverBusinessTitle: "ንግዶችን ያግኙ",
    discoverBusinessDesc: "የአካባቢ ሱቆችንና አገልግሎቶችን ያግኙ።",
    browseBusinesses: "ንግዶችን ይመልከቱ →",

    postOpportunityTitle: "ዕድል ያስታውቁ",
    postOpportunityDesc: "የሥራ ማስታወቂያ ወይም ንግድዎን ያቅርቡ።",
    createListing: "ማስታወቂያ ይፍጠሩ →",

    latest: "አዲስ",
    featuredJobs: "የሥራ ዕድሎች",
    viewAllJobs: "ሁሉንም ይመልከቱ →",

    freeToStart: "መጀመር በነፃ",
    freeToStartDesc: "በዚህ ሙከራ ውስጥ የማስታወቂያ ወይም የማመልከቻ ክፍያ የለም።",

    localFocus: "በኢትዮጵያ ላይ ያተኮረ",
    localFocusDesc: "ለአካባቢያዊ ዕድሎችና ማህበረሰቦች የተዘጋጀ።",

    saferConnections: "ደህንነቱ የተጠበቀ ግንኙነት",
    saferConnectionsDesc: "ማስታወቂያዎችን ያረጋግጡ፤ አጠራጣሪ ነገሮችን ያሳውቁ።",

    opportunities: "ዕድሎች",
    findYourNextJob: "ቀጣዩን ሥራዎን ያግኙ",
    jobsIntro: "በሥራ ስም፣ በድርጅት ወይም በከተማ ይፈልጉ።",
    postAJob: "ሥራ ያስታውቁ",

    jobSearchPlaceholder: "የሥራ ስም፣ ድርጅት ወይም ከተማ",
    allTypes: "ሁሉም ዓይነቶች",
    demoNote: "የሙከራ መረጃ ብቻ ነው። እነዚህ የተረጋገጡ እውነተኛ ሥራዎች አይደሉም።",

    localDirectory: "የአካባቢ ማውጫ",
    discoverLocalBusinesses: "የአካባቢ ንግዶችን ያግኙ",
    businessIntro: "በኢትዮጵያ ያሉ የሙከራ ንግዶችንና አገልግሎቶችን ያስሱ።",
    addBusiness: "ንግድ ያክሉ",

    businessSearchPlaceholder: "የንግድ ስም፣ ዘርፍ ወይም ከተማ",
    demoBusinessNote: "የሙከራ መገለጫዎች ብቻ ናቸው። የመገኛ መረጃ አልተሰጠም።",

    shareOpportunity: "ዕድል ያጋሩ",
    createListingHeading: "ማስታወቂያ ይፍጠሩ",
    createListingIntro: "ሰዎች የሥራ ዕድልዎን ወይም ንግድዎን እንዲያገኙ ያግዙ።",

    listingType: "ምን ማስታወቅ ይፈልጋሉ?",
    jobVacancy: "የሥራ ማስታወቂያ",
    businessProfile: "የንግድ መገለጫ",
    titleName: "የሥራ ስም ወይም የንግድ ስም",

    cityLocation: "ከተማ ወይም አካባቢ",
    employmentType: "የቅጥር ዓይነት",
    description: "መግለጫ",

    demoFormHint: "ይህ ሙከራ ማስታወቂያዎችን በዚህ አሳሽ ውስጥ ብቻ ያስቀምጣል። በመስመር ላይ አያትምም።",
    previewListing: "ማስታወቂያውን ቅድመ ይመልከቱ",

    footerText: "በመላው ኢትዮጵያ ሰዎችን፣ ሥራዎችንና ንግዶችን እናገናኛለን።",
    demoPrototype: "የሙከራ ስሪት"
  }
};


// =====================================
// SAMPLE JOBS AND BUSINESSES
// =====================================

const sampleJobs = [
  {
    title: "Junior Graphic Designer",
    company: "Demo Creative Studio",
    city: "Addis Ababa",
    type: "Full-time",
    category: "Design"
  },
  {
    title: "Junior Accountant",
    company: "Demo Business Group",
    city: "Hawassa",
    type: "Full-time",
    category: "Finance"
  },
  {
    title: "Software Development Intern",
    company: "Demo Technology Hub",
    city: "Addis Ababa",
    type: "Internship",
    category: "Technology"
  },
  {
    title: "Sales Assistant",
    company: "Demo Retail Company",
    city: "Bahir Dar",
    type: "Part-time",
    category: "Sales"
  },
  {
    title: "Customer Support Assistant",
    company: "Demo Service Center",
    city: "Adama",
    type: "Full-time",
    category: "Customer Service"
  }
];

const sampleBusinesses = [
  {
    name: "Demo Coffee House",
    category: "Food & Beverage",
    city: "Addis Ababa",
    description: "A sample local coffee business profile."
  },
  {
    name: "Demo Digital Studio",
    category: "Technology & Design",
    city: "Hawassa",
    description: "A sample digital design and technology service."
  },
  {
    name: "Demo Clothing Shop",
    category: "Retail",
    city: "Bahir Dar",
    description: "A sample clothing and accessories shop."
  },
  {
    name: "Demo Repair Workshop",
    category: "Services",
    city: "Adama",
    description: "A sample local repair service profile."
  }
];


// =====================================
// APPLICATION STATE
// =====================================

let currentLanguage = "en";
let userListings = [];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];


// =====================================
// PAGE NAVIGATION
// =====================================

function setPage(page) {
  $$(".page").forEach(section => {
    section.classList.toggle(
      "active",
      section.id === `${page}Page`
    );
  });

  $$(".nav-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  $("#mobileNav").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (page === "jobs") {
    renderJobs();
  }

  if (page === "businesses") {
    renderBusinesses();
  }
}

function navigateFromEvent(event) {
  const target = event.target.closest("[data-page]");

  if (target) {
    setPage(target.dataset.page);
  }
}

document.addEventListener("click", navigateFromEvent);


// =====================================
// SECURITY: ESCAPE DISPLAYED TEXT
// =====================================

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}


// =====================================
// CREATE JOB CARDS
// =====================================

function makeJobCard(job) {
  return `
    <article class="listing-card">

      <div class="listing-top">
        <span class="tag">
          ${escapeHTML(job.type || "Opportunity")}
        </span>

        <span class="listing-meta">
          ${escapeHTML(job.category || "General")}
        </span>
      </div>

      <h3>${escapeHTML(job.title)}</h3>

      <p>${escapeHTML(job.company || "Community listing")}</p>

      <div class="listing-meta">
        <span>⌖ ${escapeHTML(job.city)}</span>
      </div>

      <span class="demo-label">
        Sample listing · Not a verified vacancy
      </span>

    </article>
  `;
}


// =====================================
// CREATE BUSINESS CARDS
// =====================================

function makeBusinessCard(business) {
  return `
    <article class="listing-card">

      <div class="listing-top">
        <span class="tag">
          ${escapeHTML(business.category || "Business")}
        </span>

        <span aria-hidden="true">◇</span>
      </div>

      <h3>${escapeHTML(business.name)}</h3>

      <p>
        ${escapeHTML(business.description || "Business profile")}
      </p>

      <div class="listing-meta">
        <span>⌖ ${escapeHTML(business.city)}</span>
      </div>

      <span class="demo-label">
        Sample profile · Not a verified business
      </span>

    </article>
  `;
}


// =====================================
// DISPLAY JOBS
// =====================================

function renderJobs() {
  const query = ($("#jobSearch")?.value || "")
    .toLowerCase()
    .trim();

  const type = $("#jobTypeFilter")?.value || "";

  const allJobs = [
    ...userListings.filter(item => item.kind === "job"),
    ...sampleJobs
  ];

  const filtered = allJobs.filter(job => {
    const searchableText = `
      ${job.title}
      ${job.company}
      ${job.city}
      ${job.category}
    `.toLowerCase();

    return (
      searchableText.includes(query) &&
      (!type || job.type === type)
    );
  });

  $("#jobList").innerHTML = filtered.length
    ? filtered.map(makeJobCard).join("")
    : `<p class="demo-note">No matching jobs found. Try another search.</p>`;
}


// =====================================
// DISPLAY BUSINESSES
// =====================================

function renderBusinesses() {
  const query = ($("#businessSearch")?.value || "")
    .toLowerCase()
    .trim();

  const allBusinesses = [
    ...userListings.filter(item => item.kind === "business"),
    ...sampleBusinesses
  ];

  const filtered = allBusinesses.filter(item => {
    const searchableText = `
      ${item.name}
      ${item.category}
      ${item.city}
      ${item.description}
    `.toLowerCase();

    return searchableText.includes(query);
  });

  $("#businessList").innerHTML = filtered.length
    ? filtered.map(makeBusinessCard).join("")
    : `<p class="demo-note">No matching businesses found. Try another search.</p>`;
}


// =====================================
// HOME PAGE FEATURED JOBS
// =====================================

function renderHomeJobs() {
  $("#homeJobList").innerHTML = sampleJobs
    .slice(0, 3)
    .map(makeJobCard)
    .join("");
}


// =====================================
// LANGUAGE SWITCHING
// =====================================

function applyTranslations() {
  const dict = translations[currentLanguage];

  document.documentElement.lang =
    currentLanguage === "am" ? "am" : "en";

  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (dict[key]) {
      element.textContent = dict[key];
    }
  });

  $$("[data-i18n-placeholder]").forEach(element => {
    const key = element.dataset.i18nPlaceholder;

    if (dict[key]) {
      element.placeholder = dict[key];
    }
  });

  $("#languageToggle").textContent =
    currentLanguage === "en" ? "አማ" : "EN";
}

$("#languageToggle").addEventListener("click", () => {
  currentLanguage =
    currentLanguage === "en" ? "am" : "en";

  applyTranslations();
});


// =====================================
// MOBILE MENU
// =====================================

$("#menuToggle").addEventListener("click", () => {
  const open = $("#mobileNav").classList.toggle("open");

  $("#menuToggle").setAttribute(
    "aria-expanded",
    String(open)
  );
});


// =====================================
// SEARCH AND FILTERS
// =====================================

$("#jobSearch").addEventListener("input", renderJobs);

$("#jobTypeFilter").addEventListener("change", renderJobs);

$("#businessSearch").addEventListener("input", renderBusinesses);

$("#homeSearchButton").addEventListener("click", () => {
  const query = $("#homeSearch").value.trim();

  $("#jobSearch").value = query;
  $("#businessSearch").value = query;

  setPage("jobs");
});

$("#homeSearch").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    $("#homeSearchButton").click();
  }
});


// =====================================
// LISTING FORM
// =====================================

$("#listingType").addEventListener("change", () => {
  $("#jobTypeRow").hidden =
    $("#listingType").value !== "job";
});

$("#listingForm").addEventListener("submit", event => {
  event.preventDefault();

  const kind = $("#listingType").value;
  const title = $("#listingTitle").value.trim();
  const city = $("#listingLocation").value.trim();
  const description = $("#listingDescription").value.trim();

  const item = {
    kind,
    title,
    name: title,
    company: kind === "job" ? "Community submission" : "",
    city,
    description,
    category: kind === "job" ? "General" : "Local business",
    type: kind === "job"
      ? $("#listingJobType").value
      : "Business"
  };

  userListings.unshift(item);

  $("#formFeedback").textContent =
    currentLanguage === "am"
      ? "ማስታወቂያዎ በዚህ አሳሽ ውስጥ በሙከራ ተቀምጧል። በመስመር ላይ አልታተመም።"
      : "Your listing was added to this browser's demo session. It has not been published online.";

  $("#listingForm").reset();

  $("#jobTypeRow").hidden = false;
});


// =====================================
// INITIALIZE WEBSITE
// =====================================

$("#year").textContent = new Date().getFullYear();

renderHomeJobs();
renderJobs();
renderBusinesses();
applyTranslations();