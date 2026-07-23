// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.petacurechicago.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.petacurechicago.com/","title_tag":"Dog Grooming Chicago Salon | Pet-A-Cure Chicago","meta_description":"Veterinarian-recommended all-breed dog grooming salon in Chicago. Professional pet grooming services by appointment in Logan Square since 2004."},{"page_url":"https://www.petacurechicago.com/about-us","title_tag":"All-Breed Dog Grooming Chicago | Pet-A-Cure","meta_description":"Learn about Pet-A-Cure, an all-breed dog grooming salon in Chicago using natural products and essential oils for dogs. CPR certified groomers since 2004."},{"page_url":"https://www.petacurechicago.com/grooming","title_tag":"Pet Grooming Services & Nail Trim Chicago | Pet-A-Cure","meta_description":"Full pet grooming services, walk-in nail trims, spa facials and more in Chicago. Book dog grooming appointments at Pet-A-Cure on Diversey Ave."},{"page_url":"https://www.petacurechicago.com/contact-us","title_tag":"Dog Grooming Appointments Chicago | Pet-A-Cure","meta_description":"Contact Pet-A-Cure in Chicago to book dog grooming appointments or request a quote. Call, email, or visit our Logan Square dog grooming salon."}],"keywords":["Dog Grooming Chicago","Pet Grooming Services","All-Breed Dog Grooming","Dog Grooming Salon Chicago","Natural Dog Grooming Products","Chicago Dog Spa","Essential Oils for Dogs","Dog Grooming Appointments","Nail Trim Chicago","CPR Certified Dog Groomer"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "PetGrooming",
  "@id": "https://www.petacurechicago.com/#localbusiness",
  "name": "Pet-A-Cure",
  "url": "https://www.petacurechicago.com/",
  "description": "Pet-A-Cure is a veterinarian recommended all-breed dog grooming salon in Chicago, providing professional grooming services in an intimate, safe, and caring environment since 2004.",
  "image": [
    "https://static.wixstatic.com/media/036d78_8d08f93ac6504d49905acc0f52e33995~mv2_d_1545_2048_s_2.jpg/v1/fill/w_214,h_298,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Ginny%20with%20bows_JPG.jpg",
    "https://static.wixstatic.com/media/036d78_9c68558671a0446dad40680886d565b6~mv2.jpg/v1/fill/w_214,h_298,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Mac_JPG.jpg"
  ],
  "telephone": "+1-773-384-7666",
  "email": "petacurechicago@gmail.com",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2949 W Diversey Ave",
    "addressLocality": "Chicago",
    "addressRegion": "IL",
    "postalCode": "60647",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 41.931,
    "longitude": -87.703
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Chicago, IL"
  },
  "foundingDate": "2004",
  "founder": {
    "@type": "Person",
    "name": "Jennifer Holzman",
    "description": "Owner and Head Pet Stylist at Pet-A-Cure, a professional all-breed dog grooming salon in Chicago."
  },
  "sameAs": [
    "https://www.facebook.com/",
    "https://www.instagram.com/"
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "17:00"
    }
  ],
  "paymentAccepted": [
    "Cash",
    "Credit Card",
    "Debit Card"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Dog Grooming Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Full Grooming Session",
        "description": "All-breed dog grooming sessions by appointment only, including blueberry vanilla spa facial, aromatherapy & hydrotherapy bath, conditioning, blow dry, nail trim and filing, paw pad hair trim, sanitary tidy, ear cleaning, ear hair removal when necessary, anal sac expression when necessary, and a complimentary handmade fashion collar cover."
      },
      {
        "@type": "Offer",
        "name": "Walk-in Nail Trim/Filing",
        "description": "Walk-in nail trim and filing service for dogs; no appointment necessary."
      },
      {
        "@type": "Offer",
        "name": "Teeth Brushing",
        "description": "Dog teeth brushing service with light scaling included if necessary and if the dog will tolerate it."
      },
      {
        "@type": "Offer",
        "name": "Deshedding Treatment",
        "description": "Two-step deshedding treatment with shampoo and conditioner to safely and effectively remove excess hair."
      },
      {
        "@type": "Offer",
        "name": "Hot Oil Treatment",
        "description": "Conditioning hot oil treatment for dogs with dry or irritated skin."
      },
      {
        "@type": "Offer",
        "name": "Ultimate Paw Soother",
        "description": "Paw care treatment to soothe and condition dogs' paws."
      },
      {
        "@type": "Offer",
        "name": "Ear Cleaning",
        "description": "Walk-in ear cleaning service for dogs."
      },
      {
        "@type": "Offer",
        "name": "Anal Sac Expression",
        "description": "Walk-in anal sac expression service for dogs when necessary."
      }
    ]
  },
  "serviceArea": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Chicago",
      "addressRegion": "IL",
      "addressCountry": "US"
    }
  },
  "subjectOf": {
    "@type": "WebPage",
    "@id": "https://www.petacurechicago.com/#webpage",
    "url": "https://www.petacurechicago.com/",
    "name": "Pet-A-Cure | Professional All-Breed Dog Grooming in Chicago",
    "description": "Veterinarian recommended all-breed dog grooming salon in Chicago offering full grooming sessions, walk-in nail trims, deshedding treatments, teeth brushing, and more.",
    "inLanguage": "en",
    "isPartOf": {
      "@type": "WebSite",
      "@id": "https://www.petacurechicago.com/#website",
      "url": "https://www.petacurechicago.com/",
      "name": "Pet-A-Cure",
      "publisher": {
        "@id": "https://www.petacurechicago.com/#localbusiness"
      }
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
