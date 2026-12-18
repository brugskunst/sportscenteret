(function () {
  "use strict";

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }

  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });

  /* ---------- Brand marquee: duplicate the logos for a seamless loop ---------- */
  var track = document.querySelector(".marquee-track");
  if (track && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    Array.prototype.forEach.call(track.children, function (item) {
      var clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  }

  /* ---------- Year in footer ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Language: English / Norsk ---------- */
  var no = {
    skip: "Hopp til innholdet",
    menu: "Meny",
    navServices: "Tjenester",
    navRental: "Utleie",
    navSocial: "Sosiale medier",
    navContact: "Kontakt",
    heroAlt: "Sportscenteret-bygget i Longyearbyen, med fjell i bakgrunnen",
    heroLead: "Det beste innen sport- og friluftsutstyr siden 1995",
    getInTouch: "Ta kontakt",
    brandsLabel: "Merker vi fører",
    binocularsTitle: "Kikkerter",
    binocularsText: "Se det andre går glipp av. Utforsk hele utvalget vårt av optikk, termisk utstyr og kikkertsikter i alle prisklasser.",
    outdoorsTitle: "Friluftsliv og sport",
    outdoorsText: "Gjør deg klar for naturen. Turutstyr, skiutstyr og friluftsutstyr av høy kvalitet for alle årstider på Svalbard.",
    bicyclesTitle: "Sykler",
    bicyclesText: "Sykler for alle. Utforsk utvalget vårt av vanlige sykler og elsykler for barn og voksne, i alle prisklasser.",
    protectionTitle: "Personlig beskyttelse",
    protectionText: "Vær forberedt på det uventede. Vi tilbyr nødvendig isbjørnbeskyttelse, blant annet våpen, signalpistoler og snubletråd.",
    firearmTitle: "Lei våpen",
    firearmP1: "Vi leier ut våpen, signalpistoler, snubletråd og mer.",
    firearmP2: "For å leie våpen til isbjørnbeskyttelse må du først søke via <a href=\"https://www.sysselmesteren.no/\" rel=\"noopener\">Sysselmesterens nettside</a>.",
    firearmP3: "Se priser for personlig beskyttelse under, og <a href=\"#contact\">kontakt oss</a> for bestilling.",
    tableCaption: "Leiepriser for personlig beskyttelse",
    thType: "Type",
    thPrice: "Leiepris",
    thLoss: "Tap av sluttstykke / magasin",
    modernRifle: "Moderne lett rifle",
    flaregun: "Signalpistol",
    tripwire: "Snubletrådsett",
    p400: "400 NOK / dag",
    p2000: "2000 NOK / uke",
    p500: "500 NOK / dag",
    p2500: "2500 NOK / uke",
    p300: "300 NOK / dag",
    p1500: "1500 NOK / uke",
    p30: "30 NOK / dag",
    p150: "150 NOK / uke",
    notApplicable: "Ikke aktuelt",
    emailBooking: "Send oss e-post for bestilling",
    gearTitle: "Lei sykler, pulker, ski og mer",
    gearP1: "Vi leier ut sykler, pulker og ski. Hva som er ledig, varierer med sesong og etterspørsel.",
    gearList: "Se hele listen over utleietilbud.",
    gearP2: "Ta kontakt for å bestille til ditt neste eventyr.",
    socialTitle: "Finn oss på Facebook",
    socialText: "Besøk <a href=\"https://www.facebook.com/sportscenteret\" rel=\"noopener\">Facebook-siden vår</a> for oppdatert informasjon og eksklusive tilbud!",
    facebookAlt: "Bilde fra Sportscenterets Facebook-side",
    hoursTitle: "Åpningstider",
    monFri: "Man – fre",
    saturday: "Lørdag",
    sunday: "Søndag",
    closed: "Stengt",
    directTitle: "Direkte",
    locationTitle: "Adresse",
    mapAlt: "Kart som viser Sportscenteret på Elvesletta Nord i Longyearbyen",
    openMap: "Åpne i Google Maps"
  };

  var html = document.documentElement;
  var langButton = document.querySelector(".lang-toggle");
  var textEls = document.querySelectorAll("[data-i18n]");
  var altEls = document.querySelectorAll("[data-i18n-alt]");
  var labelEls = document.querySelectorAll("[data-i18n-label]");

  // Remember the English originals from the HTML
  var en = {};
  textEls.forEach(function (el) { en[el.dataset.i18n] = el.innerHTML; });
  altEls.forEach(function (el) { en[el.dataset.i18nAlt] = el.alt; });
  labelEls.forEach(function (el) { en[el.dataset.i18nLabel] = el.getAttribute("aria-label"); });

  var meta = {
    en: { title: "Sportscenteret Svalbard", button: "Norsk", buttonLang: "no", target: "no" },
    no: { title: "Sportscenteret Svalbard", button: "English", buttonLang: "en", target: "en" }
  };

  function setLang(lang) {
    var dict = lang === "no" ? no : en;
    html.lang = lang;
    textEls.forEach(function (el) {
      var v = dict[el.dataset.i18n];
      if (v != null) el.innerHTML = v;
    });
    altEls.forEach(function (el) {
      var v = dict[el.dataset.i18nAlt];
      if (v != null) el.alt = v;
    });
    labelEls.forEach(function (el) {
      var v = dict[el.dataset.i18nLabel];
      if (v != null) el.setAttribute("aria-label", v);
    });
    langButton.textContent = meta[lang].button;
    langButton.lang = meta[lang].buttonLang;
    langButton.dataset.langTarget = meta[lang].target;
    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode */ }
  }

  langButton.addEventListener("click", function () {
    setLang(langButton.dataset.langTarget);
  });

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) { /* ignore */ }
  var initial = saved || ((navigator.language || "").toLowerCase().match(/^(nb|nn|no)/) ? "no" : "en");
  if (initial === "no") setLang("no");
})();
