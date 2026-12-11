/* Storefront Index — render, filter, motion, drawer.
   Motion is transform/opacity only and is skipped for reduced-motion users. */
(function () {
  "use strict";

  var DATA = window.STOREFRONTS || [];
  var GROUPS = window.STOREFRONT_GROUPS || {};
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var elShowcases = document.getElementById("showcases");
  var emptyState = document.getElementById("emptyState");
  var state = { cat: "all", city: "all" };
  var selection = {}; // business id -> item index
  var lastFocus = null;
  var activeBusiness = null;

  /* ---------- helpers ---------- */
  function esc(v) {
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function initials(name) {
    return name
      .replace(/[^A-Za-z' ]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map(function (w) { return w.charAt(0).toUpperCase(); })
      .join("");
  }
  function maps(q) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  }
  function intentFor(cat) {
    return cat === "auto" ? "quote" : cat === "fashion" ? "order" : "booking";
  }
  function ctaFor(cat) {
    return cat === "auto" ? "Request this quote" : cat === "fashion" ? "Send this inquiry" : "Book this service";
  }

  /* ---------- render ---------- */
  function render() {
    var html = "";
    DATA.forEach(function (b) {
      var items = b.items;
      var first = items[0];
      var primaryIsLink = b.primary.type === "link";
      var secondaryIsLink = b.secondary.type === "link";

      var primaryAttrs = primaryIsLink
        ? 'href="' + esc(b.primary.href) + '" target="_blank" rel="noopener noreferrer"'
        : 'type="button" data-drawer="' + b.id + '"';
      var primaryTag = primaryIsLink ? "a" : "button";

      var secondaryAttrs = secondaryIsLink
        ? 'href="' + esc(b.secondary.href) + '" target="_blank" rel="noopener noreferrer"'
        : 'type="button" data-focus-menu="' + b.id + '"';
      var secondaryTag = secondaryIsLink ? "a" : "button";

      var direct = '<a class="direct" href="' + maps(b.mapsQuery) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="direct__icon" aria-hidden="true">↗</span><span><b>Maps</b><i>Directions</i></span></a>';

      if (b.whatsapp) {
        direct += '<a class="direct" href="' + esc(b.whatsapp) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="direct__icon" aria-hidden="true">✆</span><span><b>WhatsApp</b><i>Chat now</i></span></a>';
      }
      if (b.instagram) {
        direct += '<a class="direct" href="' + esc(b.instagram) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="direct__icon" aria-hidden="true">◎</span><span><b>Instagram</b><i>Style gallery</i></span></a>';
      }
      direct += '<button class="direct" type="button" data-drawer="' + b.id + '" data-intent="inquiry">' +
        '<span class="direct__icon" aria-hidden="true">✉</span><span><b>Inquiry</b><i>' + esc(b.contactLabel) + '</i></span></button>';

      var tiers = items.map(function (it, i) {
        return '<button class="tier' + (i === 0 ? " is-active" : "") + '" type="button" data-tier="' + i + '" aria-pressed="' + (i === 0) + '">' +
          '<span class="tier__idx mono">0' + (i + 1) + '</span>' +
          '<span class="tier__name">' + esc(it.name) + '</span>' +
          '<span class="tier__price mono">' + esc(it.price) + '</span>' +
          '<span class="tier__bar" aria-hidden="true"></span>' +
          '</button>';
      }).join("");

      var huds = b.hud.map(function (h, i) {
        return '<div class="hud hud--' + (i + 1) + '">' +
          '<span class="hud__dot" aria-hidden="true"></span>' +
          '<span class="mono hud__k">' + esc(h.k) + '</span>' +
          '<strong class="hud__v">' + esc(h.v) + '</strong>' +
          '</div>';
      }).join("");

      html +=
        '<section class="showcase showcase--' + b.theme + '" id="' + b.id + '" data-id="' + b.id + '" data-cat="' + b.category + '" data-city="' + b.city + '" aria-labelledby="title-' + b.id + '">' +
          '<div class="showcase__ambient" aria-hidden="true"></div>' +
          '<div class="showcase__rules" aria-hidden="true"><span></span><span></span><span></span></div>' +
          '<div class="shell">' +
            '<div class="showcase__grid">' +
              '<div class="showcase__head">' +
                '<div class="showcase__meta">' +
                  '<span class="mono showcase__num">' + b.n + '</span>' +
                  '<span class="rule-v" aria-hidden="true"></span>' +
                  '<span class="mono">' + esc(b.categoryLabel) + '</span>' +
                  '<span class="dot" aria-hidden="true"></span>' +
                  '<span class="mono">' + esc(b.cityLabel) + '</span>' +
                  (b.opening === "24 / 7" ? '<span class="pill pill--live"><i aria-hidden="true"></i>Open 24h</span>' : "") +
                '</div>' +
                '<h2 class="display showcase__title split-lines" id="title-' + b.id + '">' +
                  b.headline.map(function (line) {
                    return '<span class="line"><span class="line__inner">' + line + '</span></span>';
                  }).join("") +
                '</h2>' +
              '</div>' +
              '<div class="showcase__aside">' +
                '<p class="lede">' + esc(b.lede) + '</p>' +
                '<dl class="spec">' +
                  '<div class="spec__row"><dt class="mono">Location</dt><dd>' + esc(b.location) + '</dd></div>' +
                  '<div class="spec__row"><dt class="mono">Hours</dt><dd>' + esc(b.hours) + '</dd></div>' +
                '</dl>' +
              '</div>' +
            '</div>' +

            '<div class="stage" data-stage>' +
              '<div class="stage__huds">' + huds + '</div>' +
              '<div class="stage__frame">' +
                '<div class="stage__inner">' +
                  '<div class="stage__top"><span class="mono">Storefront preview</span><span class="mono">' + b.n + ' / 10</span></div>' +
                  '<div class="stage__art">' + window.ART[b.art]() + '</div>' +
                  '<div class="stage__caption">' +
                    '<span class="monogram" aria-hidden="true">' + initials(b.name) + '</span>' +
                    '<div class="stage__names"><strong>' + esc(b.name) + '</strong>' +
                    '<span class="mono">' + esc(b.categoryLabel) + ' · ' + esc(b.cityLabel) + '</span></div>' +
                  '</div>' +
                  '<div class="stage__telemetry mono"><span>' + esc(b.priceLabel) + '</span><b data-telemetry>' + esc(first.price) + '</b></div>' +
                '</div>' +
                '<div class="stage__grain" aria-hidden="true"></div>' +
              '</div>' +
            '</div>' +

            '<div class="panel">' +
              '<div class="panel__menu" id="menu-' + b.id + '" tabindex="-1">' +
                '<div class="panel__head">' +
                  '<span class="mono">' + (b.category === "fashion" ? "The catalog" : b.category === "auto" ? "Service menu" : "Price tiers") + '</span>' +
                  '<span class="mono panel__hint">Tap a tier</span>' +
                '</div>' +
                '<div class="switcher" role="group" aria-label="' + esc(b.categoryLabel) + ' options">' + tiers + '</div>' +
                '<div class="readout" data-readout aria-live="polite">' +
                  '<div class="readout__main">' +
                    '<span class="mono readout__label">' + esc(b.priceLabel) + ' <em class="readout__tag" data-r-tag>' + esc(first.name) + '</em></span>' +
                    '<strong class="readout__price" data-r-price>' + esc(first.price) + '</strong>' +
                    '<span class="readout__detail" data-r-detail>' + esc(first.detail) + '</span>' +
                  '</div>' +
                  '<div class="readout__side">' +
                    '<span class="mono">' + esc(b.durationLabel) + '</span>' +
                    '<strong data-r-duration>' + esc(first.duration) + '</strong>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="panel__actions">' +
                '<' + primaryTag + ' class="btn btn--solid btn--wide magnetic" ' + primaryAttrs + '>' +
                  esc(b.primary.label) + ' <span aria-hidden="true">↗</span></' + primaryTag + '>' +
                '<' + secondaryTag + ' class="btn btn--ghost btn--wide magnetic" ' + secondaryAttrs + '>' +
                  esc(b.secondary.label) + ' <span aria-hidden="true">↘</span></' + secondaryTag + '>' +
                '<div class="directs">' + direct + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>';
    });
    elShowcases.innerHTML = html;
  }

  /* ---------- ticking line ---------- */
  function renderTicker() {
    var track = document.getElementById("tickerTrack");
    if (!track) return;
    var names = DATA.map(function (b) { return b.name; });
    var row = names.concat(names);
    var inner = "";
    for (var pass = 0; pass < 2; pass++) {
      inner += '<div class="ticker__group">';
      row.forEach(function (n) {
        inner += '<span class="ticker__item"><i aria-hidden="true">✦</i>' + esc(n) + '</span>';
      });
      inner += '</div>';
    }
    track.innerHTML = inner;
  }

  function renderJump() {
    var sel = document.getElementById("quickJump");
    if (!sel) return;
    var groups = { ife: "Ife", ibadan: "Ibadan", lagos: "Lagos" };
    Object.keys(groups).forEach(function (city) {
      var og = document.createElement("optgroup");
      og.label = groups[city];
      DATA.filter(function (b) { return b.city === city; }).forEach(function (b) {
        var opt = document.createElement("option");
        opt.value = b.id;
        opt.textContent = b.n + " — " + b.name;
        og.appendChild(opt);
      });
      sel.appendChild(og);
    });
    sel.addEventListener("change", function () {
      if (!sel.value) return;
      var target = document.getElementById(sel.value);
      if (!target) return;
      var b = DATA.find(function (x) { return x.id === sel.value; });
      if (b) resetFiltersIfNeeded(b);
      target.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "start" });
      target.classList.add("is-focus");
      setTimeout(function () { target.classList.remove("is-focus"); }, 1600);
      sel.value = "";
    });
  }

  function resetFiltersIfNeeded(b) {
    var needsReset = (state.cat !== "all" && state.cat !== b.category) || (state.city !== "all" && state.city !== b.city);
    if (needsReset) {
      state = { cat: "all", city: "all" };
      syncFilters();
      applyFilters(true);
    }
  }

  /* ---------- filtering ---------- */
  function applyFilters(instant) {
    var shown = 0;
    document.querySelectorAll(".showcase").forEach(function (sec) {
      var visible = (state.cat === "all" || sec.dataset.cat === state.cat) &&
        (state.city === "all" || sec.dataset.city === state.city);
      if (visible) {
        sec.hidden = false;
        shown++;
        if (!instant && window.gsap && !reduced.matches) {
          window.gsap.fromTo(sec, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", clearProps: "opacity,transform" });
        }
      } else {
        sec.hidden = true;
      }
    });
    emptyState.hidden = shown !== 0;
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  function syncFilters() {
    document.querySelectorAll(".chip").forEach(function (chip) {
      var on = state[chip.dataset.filter] === chip.dataset.value;
      chip.classList.toggle("is-active", on);
      chip.setAttribute("aria-pressed", String(on));
    });
  }

  function initFilters() {
    document.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        state[chip.dataset.filter] = chip.dataset.value;
        syncFilters();
        applyFilters(false);
      });
    });
    document.querySelectorAll("[data-reset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state = { cat: "all", city: "all" };
        syncFilters();
        applyFilters(false);
      });
    });
  }

  /* ---------- service switcher ---------- */
  function initSwitchers() {
    document.querySelectorAll(".showcase").forEach(function (sec) {
      var id = sec.dataset.id;
      selection[id] = 0;
      var tiers = sec.querySelectorAll(".tier");
      var priceEl = sec.querySelector("[data-r-price]");
      var detailEl = sec.querySelector("[data-r-detail]");
      var durationEl = sec.querySelector("[data-r-duration]");
      var tagEl = sec.querySelector("[data-r-tag]");
      var telemetry = sec.querySelector("[data-telemetry]");
      var b = DATA.find(function (x) { return x.id === id; });
      if (!b) return;

      tiers.forEach(function (tier) {
        tier.addEventListener("click", function () {
          var idx = Number(tier.dataset.tier);
          if (idx === selection[id]) return;
          selection[id] = idx;
          var item = b.items[idx];
          tiers.forEach(function (t) {
            var active = t === tier;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-pressed", String(active));
          });
          if (priceEl) priceEl.textContent = item.price;
          if (detailEl) detailEl.textContent = item.detail;
          if (durationEl) durationEl.textContent = item.duration;
          if (tagEl) tagEl.textContent = item.name;
          if (telemetry) telemetry.textContent = item.price;
          var readout = sec.querySelector("[data-readout]");
          if (readout && window.gsap && !reduced.matches) {
            window.gsap.fromTo(readout, { opacity: 0.25, y: 8 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" });
          }
        });
      });

      sec.querySelectorAll("[data-focus-menu]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var menu = document.getElementById("menu-" + id);
          if (!menu) return;
          menu.scrollIntoView({ behavior: reduced.matches ? "auto" : "smooth", block: "center" });
          menu.classList.remove("is-flash");
          void menu.offsetWidth;
          menu.classList.add("is-flash");
          var active = menu.querySelector(".tier.is-active") || menu.querySelector(".tier");
          if (active) setTimeout(function () { active.focus({ preventScroll: true }); }, reduced.matches ? 0 : 520);
        });
      });
    });
  }

  /* ---------- drawer ---------- */
  var scrim = document.getElementById("scrim");
  var drawer = document.getElementById("drawer");
  var form = document.getElementById("requestForm");
  var statusEl = document.getElementById("formStatus");
  var fields = {
    business: document.getElementById("fieldBusiness"),
    businessId: document.getElementById("fieldBusinessId"),
    selection: document.getElementById("fieldSelection"),
    intent: document.getElementById("fieldIntent"),
    name: document.getElementById("fieldName"),
    contact: document.getElementById("fieldContact"),
    date: document.getElementById("fieldDate"),
    slot: document.getElementById("fieldSlot"),
    notes: document.getElementById("fieldNotes"),
    website: document.getElementById("fieldWebsite")
  };
  var drawerKicker = document.getElementById("drawerKicker");
  var drawerBusiness = document.getElementById("drawerBusiness");
  var drawerTitle = document.getElementById("drawerTitle");
  var drawerSelection = document.getElementById("drawerSelection");
  var drawerSelectionName = document.getElementById("drawerSelectionName");
  var drawerSelectionMeta = document.getElementById("drawerSelectionMeta");
  var submitBtn = document.getElementById("formSubmit");

  function openDrawer(id, intent) {
    lastFocus = document.activeElement;
    var b = DATA.find(function (x) { return x.id === id; });
    var item = null;
    if (b) {
      var idx = selection[b.id] || 0;
      item = b.items[idx];
      activeBusiness = b;
      var mode = intent || intentFor(b.category);
      drawerKicker.textContent = mode === "quote" ? "Quote request" : mode === "order" ? "Order inquiry" : mode === "booking" ? "Booking request" : "Inquiry";
      drawerBusiness.textContent = b.name + " · " + b.cityLabel;
      drawerTitle.textContent = mode === "quote" ? "Tell us about the vehicle." : mode === "order" ? "Ask about this piece." : mode === "booking" ? "Choose a chair, we hold it." : "Start a conversation.";
      drawerSelection.hidden = false;
      drawerSelectionName.textContent = item.name;
      drawerSelectionMeta.textContent = item.price + " · " + item.duration;
      fields.business.value = b.name;
      fields.businessId.value = b.id;
      fields.selection.value = item.name + " — " + item.price + " / " + item.duration;
      fields.intent.value = mode;
      submitBtn.innerHTML = ctaFor(b.category) + ' <span aria-hidden="true">↗</span>';
    } else {
      activeBusiness = null;
      drawerKicker.textContent = "New storefront";
      drawerBusiness.textContent = "Storefront Index · Studio";
      drawerTitle.textContent = "Start with the business.";
      drawerSelection.hidden = true;
      fields.business.value = "";
      fields.businessId.value = "";
      fields.selection.value = "";
      fields.intent.value = "inquiry";
      submitBtn.innerHTML = 'Start the conversation <span aria-hidden="true">↗</span>';
    }
    statusEl.textContent = "";
    statusEl.classList.remove("is-ok", "is-warn");
    scrim.hidden = false;
    drawer.classList.add("is-open");
    drawer.removeAttribute("inert");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    window.requestAnimationFrame(function () {
      scrim.classList.add("is-open");
      var firstField = drawer.querySelector("input:not([type=hidden]):not(#fieldWebsite)");
      if (firstField) firstField.focus();
      else drawer.querySelector("#drawerClose").focus();
    });
    if (window.gsap && !reduced.matches) {
      window.gsap.fromTo(".drawer__body > *", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.04, ease: "power2.out" });
    }
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    scrim.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawer.setAttribute("inert", "");
    document.body.classList.remove("is-locked");
    setTimeout(function () { scrim.hidden = true; }, reduced.matches ? 0 : 380);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function initDrawer() {
    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-drawer]");
      if (!trigger) return;
      e.preventDefault();
      var id = trigger.getAttribute("data-drawer");
      openDrawer(id === "general" ? null : id, trigger.getAttribute("data-intent"));
    });
    document.getElementById("drawerClose").addEventListener("click", closeDrawer);
    scrim.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) {
      if (!drawer.classList.contains("is-open")) return;
      if (e.key === "Escape") { closeDrawer(); return; }
      if (e.key !== "Tab") return;
      var focusables = drawer.querySelectorAll('a[href], button:not([disabled]), input:not([type=hidden]):not([tabindex="-1"]), select, textarea');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statusEl.classList.remove("is-ok", "is-warn");
      if (fields.website.value) return; // honeypot
      if (!form.checkValidity()) {
        form.reportValidity();
        statusEl.textContent = "Add your name and a contact number so the business can reply.";
        statusEl.classList.add("is-warn");
        return;
      }
      var payload = {
        business: fields.business.value || "Storefront Index",
        businessId: fields.businessId.value,
        selection: fields.selection.value,
        intent: fields.intent.value,
        name: fields.name.value.trim(),
        contact: fields.contact.value.trim(),
        date: fields.date.value,
        slot: fields.slot.value,
        notes: fields.notes.value.trim()
      };
      var cfg = window.STOREFRONTS_CONFIG || {};
      submitBtn.disabled = true;
      if (cfg.endpoint) {
        fetch(cfg.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        })
          .then(function (res) {
            if (!res.ok) throw new Error("Request failed");
            statusEl.textContent = "Request sent. The business will reply on the contact you gave.";
            statusEl.classList.add("is-ok");
            form.reset();
            fields.business.value = activeBusiness ? activeBusiness.name : "";
          })
          .catch(function () {
            statusEl.textContent = "Could not send. Try the WhatsApp or Maps action for this business.";
            statusEl.classList.add("is-warn");
          })
          .then(function () { submitBtn.disabled = false; });
      } else {
        setTimeout(function () {
          statusEl.textContent = "Preview mode — nothing was sent. Connect a form endpoint to receive requests for " + (payload.business) + ".";
          statusEl.classList.add("is-ok");
          submitBtn.disabled = false;
        }, 420);
      }
    });
  }

  /* ---------- turnstile (optional, no keys in repo) ---------- */
  function initTurnstile() {
    var cfg = window.STOREFRONTS_CONFIG || {};
    if (!cfg.turnstileSiteKey) {
      var mount = document.getElementById("turnstileMount");
      if (mount) mount.hidden = true;
      return;
    }
    var mount = document.getElementById("turnstileMount");
    mount.dataset.sitekey = cfg.turnstileSiteKey;
    mount.classList.add("cf-turnstile");
    mount.innerHTML = "";
    var s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    s.async = true;
    s.defer = true;
    document.head.appendChild(s);
  }

  /* ---------- motion ---------- */
  function initMotion() {
    var gsap = window.gsap;
    if (!gsap) return;
    var useMotion = !reduced.matches;
    if (!useMotion) return;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    var hero = gsap.timeline({ defaults: { ease: "expo.out" } });
    hero.from(".hero__title .line__inner", { yPercent: 118, duration: 1.25, stagger: 0.11 }, 0.15)
      .from(".hero__meta > *", { y: 14, opacity: 0, duration: 0.7, stagger: 0.07 }, 0.2)
      .from(".hero__stage .hero-card", { y: 40, opacity: 0, rotate: -6, duration: 1.1, stagger: 0.12 }, 0.5)
      .from(".hero__foot .reveal > *, .hero__stats", { y: 22, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.7);

    gsap.fromTo(".hero__glow", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.4, ease: "power2.out" });
    gsap.to(".hero__stage", {
      yPercent: -8,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".hero__title", {
      yPercent: 6,
      opacity: 0.35,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    if (window.ScrollTrigger) {
      gsap.utils.toArray(".showcase__title, .studio h2, .footer__title").forEach(function (title) {
        gsap.from(title.querySelectorAll(".line__inner"), {
          yPercent: 115,
          duration: 1.05,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: title, start: "top 88%", once: true }
        });
      });

      gsap.utils.toArray(".stage").forEach(function (stage) {
        var frame = stage.querySelector(".stage__frame");
        gsap.fromTo(frame,
          { scale: 0.9, rotateX: 9, y: 48 },
          {
            scale: 1, rotateX: 0, y: 0, ease: "none",
            scrollTrigger: { trigger: stage, start: "top 95%", end: "top 42%", scrub: 0.7 }
          });
        gsap.from(stage.querySelectorAll(".hud"), {
          y: 26, opacity: 0, duration: 0.8, ease: "power2.out", stagger: 0.1,
          scrollTrigger: { trigger: stage, start: "top 78%", once: true }
        });
        gsap.from(frame.querySelectorAll(".stage__caption, .stage__telemetry, .stage__top"), {
          opacity: 0, duration: 0.8, stagger: 0.08,
          scrollTrigger: { trigger: stage, start: "top 70%", once: true }
        });
      });

      gsap.utils.toArray(".showcase__meta, .showcase__aside, .panel").forEach(function (block) {
        gsap.from(block, {
          y: 24, opacity: 0, duration: 0.8, ease: "power2.out",
          scrollTrigger: { trigger: block, start: "top 90%", once: true }
        });
      });
    }

    /* magnetic buttons, fine pointers only */
    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll(".magnetic").forEach(function (btn) {
        var xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
        var yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });
        btn.addEventListener("pointermove", function (e) {
          var r = btn.getBoundingClientRect();
          xTo((e.clientX - r.left - r.width / 2) * 0.14);
          yTo((e.clientY - r.top - r.height / 2) * 0.2);
        });
        btn.addEventListener("pointerleave", function () { xTo(0); yTo(0); });
      });
    }

    reduced.addEventListener("change", function () {
      if (reduced.matches) {
        document.querySelectorAll("[data-stage] .stage__frame").forEach(function (f) { f.style.transform = ""; });
        if (window.ScrollTrigger) window.ScrollTrigger.getAll().forEach(function (t) { t.kill(); });
      }
    });
  }

  /* ---------- header state ---------- */
  function initHeader() {
    var nav = document.querySelector(".nav");
    var onScroll = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- boot ---------- */
  render();
  renderTicker();
  renderJump();
  initFilters();
  applyFilters(true);
  initSwitchers();
  initDrawer();
  initTurnstile();
  initHeader();
  initMotion();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
