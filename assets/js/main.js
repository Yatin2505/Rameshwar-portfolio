/* Rameshwar Dharamlal Katre — Portfolio scripts
   Language toggle (Hindi default / English), mobile nav, header shadow, active link, footer year */

(function () {
  "use strict";

  /* ---------- English translations (Hindi is written inline in HTML) ---------- */
  var EN = {
    /* Shared */
    "brand.name": "Rameshwar Dharamlal Katre",
    "brand.sub": "Social Worker and BJP Karyakarta",
    "topbar.region": "Baihar and Paraswada, District Balaghat, Madhya Pradesh",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.work": "Work",
    "nav.updates": "Updates",
    "nav.media": "Media",
    "nav.contact": "Contact",
    "footer.tagline": "A dedicated social worker from Baihar and Paraswada, Balaghat (M.P.), serving the people with commitment.",
    "footer.pages": "Pages",
    "footer.connect": "Connect",
    "footer.disclaimer": "This is the personal website of Rameshwar Dharamlal Katre. It is not the official portal of any government, party or organisation.",
    "footer.disclaimerLink": "Read the disclaimer",
    "footer.name": "Rameshwar Dharamlal Katre",
    "footer.rights": "All rights reserved.",
    "footer.made": "Personal portfolio",
    "cta.title": "Together, let us build a stronger region",
    "cta.text": "Have a public issue or a suggestion? Reach out directly.",
    "cta.btn": "Contact",

    /* Home */
    "hero.nameEn": "Rameshwar Dharamlal Katre",
    "hero.lede": "A social worker from Baihar and Paraswada, always ready to serve the people.",
    "hero.btnAbout": "Know More",
    "hero.btnContact": "Get in Touch",
    "hero.cap": "BJP karyakarta, Baihar and Paraswada",
    "q1": "Vasudhaiva Kutumbakam",
    "q2": "My Village, My Tirtha",
    "q3": "Nation First, Dedication is the Resolve",
    "intro.title": "Service to the people, a life's resolve",
    "intro.p1": "Rameshwar Dharamlal Katre is a social worker from the Baihar and Paraswada areas of Balaghat district, Madhya Pradesh. He is associated with the Bharatiya Janata Party and works among the people at the grassroots level.",
    "intro.p2": "Staying connected with the people of his village and region, understanding their problems and helping wherever possible is the foundation of his public life.",
    "intro.more": "Read the full profile",
    "stat1.num": "2",
    "stat1.lbl": "Assembly areas: Baihar and Paraswada",
    "stat2.num": "2,800+",
    "stat2.lbl": "Social media family",
    "stat3.num": "1",
    "stat3.lbl": "Resolve: Nation First",
    "stat4.num": "BJP",
    "stat4.lbl": "Bharatiya Janata Party",
    "focus.title": "Main areas of work",
    "focus.sub": "Continuous work for service, organisation and youth.",
    "f1t": "Social Service",
    "f1d": "Standing with the people in every joy and sorrow, from public issues to personal support.",
    "f2t": "Organisation",
    "f2d": "An active BJP karyakarta strengthening the party up to booth level in Baihar and Paraswada.",
    "f3t": "Youth and Sports",
    "f3d": "Taking youth forward through sports events, cultural programmes and community activities.",
    "focus.more": "View All Work",
    "home.updatesTitle": "Latest Updates",
    "home.updatesSub": "A glimpse of recent activities in the region.",
    "home.updatesMore": "View All Updates",
    "quote.text": "My village, my tirtha. Nation first, dedication is the resolve.",
    "quote.cite": "Rameshwar Dharamlal Katre",

    /* About */
    "about.title": "A life dedicated to the people",
    "about.lead": "Rameshwar Dharamlal Katre is a social worker and political karyakarta from the Baihar and Paraswada areas of Balaghat district, Madhya Pradesh.",
    "about.p1": "Rameshwar Dharamlal Katre is a social worker and political karyakarta from the Baihar and Paraswada areas of Balaghat district, Madhya Pradesh. He is associated with the Bharatiya Janata Party (BJP) and works among the people at the grassroots level.",
    "about.p2": "His public life rests on a simple belief: to remain connected with the people of his village and region, to understand their problems, and to help wherever possible. From social work to youth and sports activities, he takes part in the everyday life of the community.",
    "about.p3": "With the mantra of 'Nation First' and 'Vasudhaiva Kutumbakam', he continues his journey of service and dedication for the region.",
    "about.factsTitle": "At a Glance",
    "fact.name.l": "Name",
    "fact.name.v": "Rameshwar Dharamlal Katre",
    "fact.region.l": "Region",
    "fact.region.v": "Baihar and Paraswada",
    "fact.org.l": "Organisation",
    "fact.org.v": "Bharatiya Janata Party (BJP)",
    "fact.role.l": "Role",
    "fact.role.v": "Social Worker and Karyakarta",
    "fact.base.l": "Base",
    "fact.base.v": "Balaghat, Madhya Pradesh",
    "fact.lang.l": "Language",
    "fact.lang.v": "Hindi",
    "about.valuesTitle": "Values and Vision",
    "v1t": "Nation First",
    "v1d": "'Rashtra Sarvopari': the nation is supreme, and dedication is the resolve.",
    "v2t": "One World Family",
    "v2d": "'Vasudhaiva Kutumbakam': the whole world is one family; service has no boundaries.",
    "v3t": "My Village, My Tirtha",
    "v3d": "'Mera Gaon, Mera Tirth': the village and its people are the first place of worship.",
    "v4t": "Dedication is the Resolve",
    "v4d": "'Samarpan Hi Sankalp': devotion to the people is the foundation of every effort.",
    "about.journeyTitle": "The Journey",
    "about.journeySub": "Phases of a public life built on service.",
    "j1t": "Beginning of Social Service",
    "j1d": "Starting from his own village and area, standing with the people in their needs and problems.",
    "j2t": "Joining the Party Organisation",
    "j2d": "Active participation in BJP activities and campaigns in Baihar and Paraswada.",
    "j3t": "Youth and Sports",
    "j3d": "Promoting sports events and youth programmes to channel the energy of the new generation.",
    "j4t": "Public Contact and Solutions",
    "j4d": "Staying directly connected with the public and taking local issues to the right platform.",
    "j5t": "Today's Resolve",
    "j5d": "Continuing on the path of service with the mantra 'Nation First' and a spirit of dedication.",
    "quote2.text": "Vasudhaiva Kutumbakam: service is the true dharma.",
    "quote2.cite": "Rameshwar Dharamlal Katre",

    /* Work */
    "work.title": "Service and Resolve",
    "work.lead": "The areas where he works and the issues he is committed to.",
    "issues.title": "Key Issues",
    "issues.sub": "The situation and the resolve: what needs attention.",
    "issue.problem": "Situation",
    "issue.resolve": "Resolve",
    "is1t": "Education",
    "is1p": "The quality of government schools and children's learning needs urgent attention.",
    "is1s": "Every child should get a good education, and youth should get the right path to move ahead.",
    "is2t": "Health",
    "is2p": "Access to treatment and health facilities in villages is still limited.",
    "is2s": "Raising a consistent voice for health camps, awareness and better access to hospitals.",
    "is3t": "Youth and Sports",
    "is3p": "Young people have few opportunities in sports and employment.",
    "is3s": "Increasing sports competitions, youth meets and skill opportunities.",
    "is4t": "Rural Development",
    "is4p": "Villages still lack roads, water and basic facilities.",
    "is4s": "Taking rural issues to the right platform and supporting them until a solution.",
    "is5t": "Women's Empowerment",
    "is5p": "Women need more support for safety, education and self-reliance.",
    "is5s": "Collective efforts for women's groups, self-employment and safety.",
    "work.areasTitle": "Areas of Service",
    "a1t": "Social Service and Public Help",
    "a1d": "Standing with the people in every joy and sorrow, and helping them reach solutions to public issues.",
    "a2t": "BJP Organisation",
    "a2d": "Strengthening the party at the booth and mandal level and participating in every campaign with dedication.",
    "a3t": "Youth, Sports and Culture",
    "a3d": "Supporting sports events, cultural programmes and youth gatherings that bring the community together.",
    "a4t": "Rural Development",
    "a4d": "Raising village-level issues and working for basic facilities in the rural areas of Baihar and Paraswada.",
    "a5t": "Farmers and Labourers",
    "a5d": "Standing with the farming and labour families of the region and raising their concerns at the right level.",
    "a6t": "Public Dialogue",
    "a6d": "Constant contact with the public through meetings, visits and social media, and sharing every update.",
    "work.approachTitle": "Working Style",
    "ap1t": "Direct Dialogue",
    "ap1d": "Meeting people and listening to their problems directly.",
    "ap2t": "Local Solutions",
    "ap2d": "Finding practical solutions to local problems at the local level.",
    "ap3t": "Service as Sanskar",
    "ap3d": "Service is not a favour, but a culture and a duty.",
    "work.note": "Note: This portfolio gives a general introduction. Detailed achievements and positions will be added soon.",

    /* Updates */
    "updates.title": "Activities and Updates",
    "updates.lead": "A glimpse of everyday work and events in the region.",
    "updates.note": "Dates and photos will be added to each post soon.",
    "updates.listTitle": "Recent Activities",
    "u1tag": "Youth and Sports",
    "u1t": "Youth sports events",
    "u1d": "Encouraging young people through cricket and football competitions in the region.",
    "u2tag": "Public Contact",
    "u2t": "Public contact in villages",
    "u2d": "Direct dialogue with people at village programmes and public meetings.",
    "u3tag": "Social Service",
    "u3t": "Community programmes",
    "u3d": "Taking part in social programmes and community events.",
    "u4tag": "BJP",
    "u4t": "Party programmes",
    "u4d": "An active role in BJP programmes and campaigns.",
    "post.ig": "View on Instagram",
    "updates.upcomingTitle": "Upcoming Events",
    "updates.upcomingText": "No upcoming events are listed yet. Information will be added here as soon as it is confirmed.",
    "updates.followTitle": "Daily updates on Instagram",
    "updates.followText": "See the latest reels, photos and activities on the Instagram profile.",
    "updates.followBtn": "Open Instagram",

    /* Media */
    "media.title": "Media and Social",
    "media.lead": "See everyday work and events on social media.",
    "media.socialTitle": "Social Media",
    "media.followers": "followers",
    "media.igDesc": "Daily reels, photos and updates from the region.",
    "media.fbDesc": "Connect with the community on Facebook.",
    "media.igBtn": "Open Instagram",
    "media.fbBtn": "Open Facebook",
    "media.pressTitle": "Press and News",
    "media.pressText": "No press links or news items are listed yet. For press enquiries, please get in touch.",
    "media.galleryTitle": "Work Gallery",
    "media.gallerySub": "Photos will be added soon. These categories are ready:",
    "media.g1": "Social Service",
    "media.g2": "Youth and Sports",
    "media.g3": "Village Visits",
    "media.g4": "Party Programmes",

    /* Contact */
    "contact.title": "Let's talk",
    "contact.lead": "Use the details below for any public issue, suggestion or invitation.",
    "contact.detailsTitle": "Contact Details",
    "c.phone.l": "Phone / WhatsApp",
    "c.phone.v": "Coming soon",
    "c.email.l": "Email",
    "c.email.v": "Coming soon",
    "c.area.l": "Area of Work",
    "c.area.v": "Baihar and Paraswada, District Balaghat, Madhya Pradesh",
    "c.social.l": "Social Media",
    "c.social.v": "Connect on Instagram and Facebook",
    "contact.whyTitle": "What to Contact For",
    "contact.why1": "To share a public issue or suggestion",
    "contact.why2": "Invitation for a programme or event",
    "contact.why3": "Media enquiries",
    "contact.why4": "For volunteering or support",
    "contact.note": "For the latest updates, follow the social media profiles.",

    /* Disclaimer */
    "disc.title": "Disclaimer and Privacy",
    "disc.lead": "Important information about this website.",
    "disc.s1t": "About this website",
    "disc.s1p": "This is the personal website of Rameshwar Dharamlal Katre. It is not the official portal of any government, political party or organisation. The information here is only for introduction.",
    "disc.s2t": "Accuracy of information",
    "disc.s2p": "The information on this website is based on public sources and available details. Please get in touch for any correction or change in a fact.",
    "disc.s3t": "Photos and material",
    "disc.s3p": "Permission for photos and material used on the website will be taken from the concerned person. No one's photo will be used without permission.",
    "disc.s4t": "Note on elections",
    "disc.s4p": "During elections, the rules and guidelines of the Election Commission of India apply. The content of the website will be reviewed at that time.",
    "disc.s5t": "Privacy",
    "disc.s5p": "This website does not automatically collect any personal information from you. Information sent for contact will be used only to reply.",
    "disc.s6t": "Corrections and contact",
    "disc.s6p": "To report any wrong or old information, write to us through the contact page."
  };

  /* ---------- Language ---------- */
  var STORAGE_KEY = "rk_portfolio_lang";
  var originals = {};

  function collectOriginals() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!(key in originals)) originals[key] = el.innerHTML;
    });
  }

  function applyLang(lang) {
    var isEn = lang === "en";
    document.documentElement.lang = isEn ? "en" : "hi";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (isEn) {
        if (Object.prototype.hasOwnProperty.call(EN, key)) el.innerHTML = EN[key];
      } else if (originals[key] !== undefined) {
        el.innerHTML = originals[key];
      }
    });
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = isEn ? "हिं" : "EN";
      btn.setAttribute("aria-label", isEn ? "भाषा बदलें: हिंदी में देखें" : "Switch language: view in English");
    }
    var toggle = document.getElementById("navToggle");
    if (toggle) toggle.setAttribute("aria-label", isEn ? "Menu" : "मेन्यू");
    try { localStorage.setItem(STORAGE_KEY, isEn ? "en" : "hi"); } catch (e) { /* ignore */ }
  }

  var saved = "hi";
  try { saved = localStorage.getItem(STORAGE_KEY) || "hi"; } catch (e) { /* ignore */ }

  function initLang() {
    collectOriginals();
    if (saved === "en") applyLang("en");
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = saved === "en" ? "हिं" : "EN";
      btn.addEventListener("click", function () {
        var cur = document.documentElement.lang === "en" ? "hi" : "en";
        applyLang(cur);
      });
    }
  }

  /* ---------- Mobile nav ---------- */
  function initNav() {
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    if (!toggle || !links) return;

    function close() {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---------- Header shadow ---------- */
  function initHeader() {
    var header = document.getElementById("siteHeader");
    if (!header) return;
    function onScroll() {
      header.classList.toggle("scrolled", window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Active nav link ---------- */
  function initActiveNav() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll('.nav-links a[href], .footer-links a[href]').forEach(function (a) {
      if (a.getAttribute("href") === path) {
        a.classList.add("active");
        a.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLang();
    initNav();
    initHeader();
    initActiveNav();
    initYear();
  });
})();
