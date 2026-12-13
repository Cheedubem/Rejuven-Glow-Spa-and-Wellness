/* ==========================================================================
   Rejuven Glow main script (no libraries needed)

   Sections, in order:
   1. Helpers and WhatsApp links
   2. Booking sheet (open, close, validate, send to WhatsApp)
   3. Price list tabs and treatment selection
   4. Open now status (hours come from settings.js)
   5. Motion: scroll reveals, count-up numbers, parallax
   6. Contact details and photo slots (from settings.js)
   7. Blog: list, filter, search, article pages (posts come from posts.js)
   8. Page routing (#home, #services, #about, #blog, #contact)
   9. Reviews slider, newsletter form, floating buttons
   ========================================================================== */

(function () {
  var SITE = window.SITE || {};
  var WA_NUMBER = SITE.whatsapp;
  var BRAND = SITE.brand || "Rejuven Glow";
  var $ = function (s, r) {
    return (r || document).querySelector(s);
  };
  var $$ = function (s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var yr = $("#yr");
  if (yr) yr.textContent = new Date().getFullYear();
  $$("[data-wa]").forEach(function (a) {
    a.href =
      "https://wa.me/" +
      WA_NUMBER +
      "?text=" +
      encodeURIComponent("Hello " + BRAND + ", I would like to book an appointment.");
    a.target = "_blank";
    a.rel = "noopener";
  });

  function go(id) {
    var t = document.getElementById(id);
    if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  $$("[data-go]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      go(a.getAttribute("data-go"));
    });
  });

  // tabs
  var tabs = $$(".tab");
  function showTab(id, focus) {
    tabs.forEach(function (t) {
      var on = t.id === "tab-" + id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    $$(".panel-list").forEach(function (p) {
      p.hidden = p.id !== "p-" + id;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () {
      showTab(t.id.slice(4));
    });
    t.addEventListener("keydown", function (e) {
      var n =
        e.key === "ArrowRight"
          ? (i + 1) % tabs.length
          : e.key === "ArrowLeft"
            ? (i - 1 + tabs.length) % tabs.length
            : -1;
      if (n >= 0) {
        e.preventDefault();
        showTab(tabs[n].id.slice(4), true);
      }
    });
  });
  $$(".tile").forEach(function (t) {
    t.addEventListener("click", function () {
      showTab(t.getAttribute("data-tab"));
      location.hash = "services";
    });
  });

  // selection and service list
  var rows = $$(".row"),
    select = $("#f-service"),
    groups = {};
  rows.forEach(function (r) {
    var g = r.getAttribute("data-cat");
    if (!groups[g]) {
      groups[g] = document.createElement("optgroup");
      groups[g].label = g;
      select.appendChild(groups[g]);
    }
    var o = document.createElement("option");
    o.value = r.getAttribute("data-name");
    o.textContent = r.getAttribute("data-name") + " (" + r.getAttribute("data-price") + ")";
    groups[g].appendChild(o);
  });
  function choose(name) {
    rows.forEach(function (r) {
      r.setAttribute("aria-pressed", r.getAttribute("data-name") === name ? "true" : "false");
    });
    select.value = name || "";
  }
  rows.forEach(function (r) {
    r.addEventListener("click", function () {
      choose(r.getAttribute("data-name"));
    });
  });

  // open-now status and today marker (Lagos time)
  (function () {
    var sched = SITE.hours;
    var names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    function fmt(h) {
      return (h % 12 === 0 ? 12 : h % 12) + (h < 12 ? "am" : "pm");
    }
    try {
      var o = {};
      new Intl.DateTimeFormat("en-GB", {
        timeZone: SITE.timezone || "Africa/Lagos",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
      })
        .formatToParts(new Date())
        .forEach(function (x) {
          o[x.type] = x.value;
        });
      var d = names.indexOf(o.weekday),
        h = (parseInt(o.hour, 10) % 24) + parseInt(o.minute, 10) / 60;
      if (d < 0) return;
      $$(".day").forEach(function (x) {
        x.classList.toggle("today", +x.getAttribute("data-d") === d);
      });
      var t = sched[d],
        text,
        sub,
        on = false;
      if (t && h >= t[0] && h < t[1]) {
        on = true;
        text = "Open now";
        sub = "Until " + fmt(t[1]);
      } else {
        var k = t && h < t[0] ? 0 : 1,
          nd = (d + k) % 7;
        while (!sched[nd]) {
          k++;
          nd = (d + k) % 7;
        }
        text = "Closed now";
        sub = "Opens " + (k === 0 ? "today" : k === 1 ? "tomorrow" : names[nd]) + " " + fmt(sched[nd][0]);
      }
      $$("[data-live-main]").forEach(function (e) {
        e.textContent = text;
      });
      $$("[data-live-sub]").forEach(function (e) {
        e.textContent = sub;
      });
      $$("[data-live-dot]").forEach(function (e) {
        e.classList.toggle("on", on);
      });
      $$("[data-live-cap]").forEach(function (e) {
        e.textContent = text + ". " + sub + ".";
      });
    } catch (e) {}
  })();

  // motion: reveal, timeline draw, count-up, gentle parallax
  (function () {
    if (reduce || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    $$(".rv, .draw").forEach(function (e) {
      e.classList.add("pre");
      io.observe(e);
    });
    $$("[data-n]").forEach(function (el) {
      var end = +el.getAttribute("data-n"),
        suf = el.getAttribute("data-s") || "",
        done = false;
      new IntersectionObserver(
        function (es) {
          if (!es[0].isIntersecting || done) return;
          done = true;
          var t0 = performance.now();
          (function tick(now) {
            var p = Math.min(1, (now - t0) / 1300);
            el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
            if (p < 1) requestAnimationFrame(tick);
          })(t0);
        },
        { threshold: 0.5 },
      ).observe(el);
    });
    var art = document.querySelector(".scene-wrap");
    if (art)
      window.addEventListener(
        "scroll",
        function () {
          var y = Math.min(window.scrollY, 700);
          art.style.transform = "translateY(" + (y * 0.05).toFixed(1) + "px)";
        },
        { passive: true },
      );
  })();
  // sheet
  var sheet = $("#sheet"),
    lastFocus = null;
  function openSheet() {
    lastFocus = document.activeElement;
    sheet.hidden = false;
    document.body.style.overflow = "hidden";
    $("#sent").hidden = true;
    $("#status").textContent = "";
    setTimeout(function () {
      $("#f-name").focus();
    }, 30);
  }
  function closeSheet() {
    sheet.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$("[data-book]").forEach(function (b) {
    b.addEventListener("click", openSheet);
  });
  $("#close").addEventListener("click", closeSheet);
  sheet.addEventListener("click", function (e) {
    if (e.target === sheet) closeSheet();
  });
  document.addEventListener("keydown", function (e) {
    if (sheet.hidden) return;
    if (e.key === "Escape") {
      closeSheet();
      return;
    }
    if (e.key === "Tab") {
      var f = $$("button, input, select, textarea, a[href]", sheet).filter(function (x) {
        return !x.closest("[hidden]") && !x.disabled;
      });
      if (!f.length) return;
      var first = f[0],
        last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // form
  var date = $("#f-date");
  (function () {
    var d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    date.min = d.toISOString().split("T")[0];
  })();
  function flag(el, bad) {
    el.closest(".field").classList.toggle("bad", bad);
    el.setAttribute("aria-invalid", bad ? "true" : "false");
  }
  function validate() {
    var n = $("#f-name"),
      p = $("#f-phone");
    var b1 = n.value.trim().length < 2,
      b2 = !/^[+()\d\s-]{10,16}$/.test(p.value.trim()),
      b3 = !select.value,
      b4 = !date.value || date.value < date.min;
    flag(n, b1);
    flag(p, b2);
    flag(select, b3);
    flag(date, b4);
    return !(b1 || b2 || b3 || b4);
  }
  $("#bform").addEventListener("input", function (e) {
    var f = e.target.closest(".field");
    if (f && f.classList.contains("bad")) validate();
    if (e.target === select) choose(select.value);
  });
  $("#bform").addEventListener("submit", function (e) {
    e.preventDefault();
    var st = $("#status");
    st.textContent = "";
    if (!validate()) {
      st.textContent = "Fix the highlighted fields and try again.";
      var bad = $(".field.bad input, .field.bad select");
      if (bad) bad.focus();
      return;
    }
    var lines = [
      "Hello " + BRAND + ", I would like to request a booking.",
      "Name: " + $("#f-name").value.trim(),
      "Phone: " + $("#f-phone").value.trim(),
      "Treatment: " + select.value,
      "Preferred date: " + date.value,
      "Preferred time: " + $("#f-time").value,
    ];
    var notes = $("#f-notes").value.trim();
    if (notes) lines.push("Notes: " + notes);
    $("#wa-open").href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    $("#sent").hidden = false;
    $("#wa-open").focus();
  });

  // ------- contact details from js/settings.js -------
  $$("[data-site]").forEach(function (el) {
    var v = (SITE.contact || {})[el.getAttribute("data-site")];
    if (v) el.textContent = v;
  });
  // ------- photo slots: paste an image URL to replace a placeholder -------
  var IMAGES = SITE.images || {};
  $$("[data-img]").forEach(function (el) {
    var u = IMAGES[el.getAttribute("data-img")];
    if (!u) return;
    var im = document.createElement("img");
    im.src = u;
    im.alt = "";
    im.loading = "lazy";
    el.insertBefore(im, el.firstChild);
    el.classList.add("has-img");
  });
  // ------- mini blog and routing -------
  var POSTS = window.POSTS || [];
  var CHECK =
    '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var ILL = window.ILLUSTRATIONS || {};
  var TONE = {
    "Skin care": "t-skin",
    Massage: "t-massage",
    Wellness: "t-well",
    "Spa life": "t-spa",
    "Body care": "t-body",
  };
  var GLYPH = {
    "Skin care": '<circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="6"/>',
    Massage: '<path d="M5 18q9-10 19 0t19 0M5 32q9-10 19 0t19 0"/>',
    Wellness: '<path d="M24 42C10 34 8 18 24 6c16 12 14 28 0 36z"/><path d="M24 42V16"/>',
    "Spa life": '<path d="M10 20h22v8a11 11 0 0 1-22 0z"/><path d="M32 22h3a4 4 0 0 1 0 8h-3"/>',
    "Body care": '<circle cx="24" cy="24" r="16"/><path d="M14 28q10 8 20 0"/>',
  };
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function thumb(p) {
    if (p.img)
      return (
        '<div class="thumb ' + TONE[p.cat] + '"><img src="' + esc(p.img) + '" alt="" loading="lazy"></div>'
      );
    var seen = POSTS.filter(function (x) {
      return x.cat === p.cat && POSTS.indexOf(x) < POSTS.indexOf(p);
    }).length;
    return (
      '<div class="thumb ' +
      TONE[p.cat] +
      (seen % 2 ? " flip" : "") +
      '" role="img" aria-label="Illustration for ' +
      esc(p.title) +
      '">' +
      (ILL[p.cat] || "") +
      "</div>"
    );
  }
  function card(p) {
    return (
      '<a class="post rv" href="#post-' +
      p.slug +
      '">' +
      thumb(p) +
      '<span class="pcat">' +
      esc(p.cat) +
      "</span><h3>" +
      esc(p.title) +
      "</h3><p>" +
      esc(p.ex) +
      '</p><span class="pmeta"><span>' +
      esc(p.date) +
      "</span><span>" +
      esc(p.read) +
      "</span></span></a>"
    );
  }
  var homePosts = $("#home-posts");
  if (homePosts) homePosts.innerHTML = POSTS.slice(0, 3).map(card).join("");
  var chipsEl = $("#chips"),
    grid = $("#grid"),
    feat = $("#feat"),
    activeCat = "All",
    qEl = $("#q"),
    query = "";
  function renderList() {
    var list = POSTS.filter(function (p) {
      return (
        (activeCat === "All" || p.cat === activeCat) &&
        (!query || (p.title + " " + p.ex + " " + p.cat).toLowerCase().indexOf(query) >= 0)
      );
    });
    feat.innerHTML = "";
    var rest = list;
    if (activeCat === "All" && !query && list.length) {
      var f = list[0];
      rest = list.slice(1);
      feat.innerHTML =
        '<a class="feat-post" href="#post-' +
        f.slug +
        '">' +
        thumb(f) +
        '<div><span class="pcat" style="margin-top:0">' +
        esc(f.cat) +
        "</span><h3>" +
        esc(f.title) +
        "</h3><p>" +
        esc(f.ex) +
        '</p><span class="pmeta"><span>' +
        esc(f.date) +
        "</span><span>" +
        esc(f.read) +
        "</span></span></div></a>";
    }
    grid.innerHTML =
      rest.length || feat.innerHTML
        ? rest.map(card).join("")
        : '<p class="muted">No articles match. Try another word.</p>';
  }
  if (qEl)
    qEl.addEventListener("input", function () {
      query = qEl.value.trim().toLowerCase();
      renderList();
    });
  if (chipsEl) {
    var cats = ["All"];
    POSTS.forEach(function (p) {
      if (cats.indexOf(p.cat) < 0) cats.push(p.cat);
    });
    chipsEl.innerHTML = cats
      .map(function (c) {
        return (
          '<button type="button" class="chip" aria-pressed="' +
          (c === "All") +
          '" data-c="' +
          c +
          '">' +
          c +
          "</button>"
        );
      })
      .join("");
    chipsEl.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      activeCat = b.getAttribute("data-c");
      $$(".chip", chipsEl).forEach(function (x) {
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      renderList();
    });
    renderList();
  }
  function bodyHtml(items) {
    return items
      .map(function (t) {
        if (t.indexOf("## ") === 0) return "<h2>" + esc(t.slice(3)) + "</h2>";
        if (t.indexOf("> ") === 0) return "<blockquote>" + esc(t.slice(2)) + "</blockquote>";
        return "<p>" + esc(t) + "</p>";
      })
      .join("");
  }
  function pn(p) {
    var i = POSTS.indexOf(p),
      a = POSTS[i - 1],
      b = POSTS[i + 1];
    return (
      (a
        ? '<a href="#post-' + a.slug + '"><small>Newer</small><span>' + esc(a.title) + "</span></a>"
        : "<span></span>") +
      (b
        ? '<a class="r" href="#post-' + b.slug + '"><small>Older</small><span>' + esc(b.title) + "</span></a>"
        : "<span></span>")
    );
  }
  function renderPost(slug) {
    var p = POSTS.filter(function (x) {
      return x.slug === slug;
    })[0];
    if (!p) return false;
    $("#art").innerHTML =
      '<a class="back" href="#blog">All articles</a><span class="pcat" style="margin-top:0">' +
      esc(p.cat) +
      "</span><h1>" +
      esc(p.title) +
      '</h1><div class="pmeta"><span>' +
      esc(p.date) +
      "</span><span>" +
      esc(p.read) +
      "</span></div>" +
      thumb(p) +
      bodyHtml(p.body) +
      '<div class="take"><h3>Key takeaways</h3><ul>' +
      p.take
        .map(function (t) {
          return "<li>" + CHECK + "<span>" + esc(t) + "</span></li>";
        })
        .join("") +
      '</ul></div><div class="art-cta"><div><h3>Ready to try it?</h3><p>Request a slot and we confirm on WhatsApp.</p></div><button type="button" class="btn" data-book>Book appointment</button></div><div class="pn">' +
      pn(p) +
      "</div>";
    $("#related").innerHTML = POSTS.filter(function (x) {
      return x.slug !== slug;
    })
      .slice(0, 3)
      .map(card)
      .join("");
    document.title = p.title + " | Rejuven Glow";
    return true;
  }
  var root = document.documentElement;
  /* Stop the browser restoring an old scroll position on reload; we start at the top. */
  try {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  } catch (e) {}
  var viewsEl = $$(".view");
  function route() {
    var h = "";
    try {
      h = decodeURIComponent(location.hash.slice(1));
    } catch (e) {}
    var name = h.split("-")[0] || "home",
      ok = false;
    if (name === "insights") {
      location.replace("#blog");
      return;
    }
    if (h.indexOf("post-") === 0) {
      name = "post";
      ok = renderPost(h.slice(5));
      if (!ok) name = "blog";
    }
    if (
      !viewsEl.some(function (v) {
        return v.getAttribute("data-view") === name;
      })
    )
      name = "home";
    viewsEl.forEach(function (v) {
      var on = v.getAttribute("data-view") === name;
      v.hidden = !on;
      if (on && name !== "post") document.title = v.getAttribute("data-title");
    });
    $$("[data-nav]").forEach(function (a) {
      var on = a.getAttribute("data-nav") === (name === "post" ? "blog" : name);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    /* Jump straight to the top. The page has "scroll-behavior: smooth", which would
       otherwise animate this and look like the page sliding up from the bottom. */
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    root.style.scrollBehavior = "";
    if (!reduce && "IntersectionObserver" in window) {
      requestAnimationFrame(function () {
        $$(".rv:not(.pre)").forEach(function (e) {
          if (!e.closest("[hidden]")) {
            e.classList.add("pre");
            revealIO.observe(e);
          }
        });
      });
    }
  }
  var revealIO =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (es) {
            es.forEach(function (en) {
              if (en.isIntersecting) {
                en.target.classList.add("in");
                revealIO.unobserve(en.target);
              }
            });
          },
          { threshold: 0.12 },
        )
      : null;
  var burger = $("#burger"),
    mnav = $("#mnav");
  var mt;
  function menu(open) {
    clearTimeout(mt);
    if (!open && !mnav.hidden && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      mnav.classList.add("closing");
      mt = setTimeout(function () {
        mnav.hidden = true;
        mnav.classList.remove("closing");
      }, 210);
    } else {
      mnav.classList.remove("closing");
      if (open) mnav.style.setProperty("--mtop", $(".top").getBoundingClientRect().bottom + "px");
      mnav.hidden = !open;
    }
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  burger.addEventListener("click", function () {
    menu(mnav.hidden);
  });
  mnav.addEventListener("click", function (e) {
    if (e.target.closest("a")) menu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !mnav.hidden) {
      menu(false);
      burger.focus();
    }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 760) menu(false);
  });
  var prog = $("#prog"),
    topEl = $(".top");
  $$(".nl").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var i = $("input", f),
        m = $(".nl-msg", f);
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value)) {
        m.textContent = "Please enter a valid email address.";
        m.className = "nl-msg err";
        i.focus();
        return;
      }
      m.textContent = "Thank you for subscribing.";
      m.className = "nl-msg ok";
      i.value = "";
    });
  });
  function progress() {
    var v = $(".view[data-view=post]");
    if (!v || v.hidden) {
      prog.style.transform = "scaleX(0)";
    } else {
      var a = $("#art"),
        r = a.getBoundingClientRect(),
        t = r.height - innerHeight * 0.6;
      prog.style.transform = "scaleX(" + Math.max(0, Math.min(1, -r.top / (t > 0 ? t : 1))) + ")";
    }
    topEl.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", progress, { passive: true });
  var vs = $$(".v2-s"),
    vd = $$(".dots .dot"),
    vi = 0,
    vt;
  function vshow(n) {
    vi = (n + vs.length) % vs.length;
    vs.forEach(function (x, k) {
      x.classList.toggle("on", k === vi);
    });
    vd.forEach(function (x, k) {
      x.classList.toggle("on", k === vi);
    });
  }
  function vauto() {
    clearInterval(vt);
    if (!reduce)
      vt = setInterval(function () {
        vshow(vi + 1);
      }, 7000);
  }
  if (vs.length) {
    $("#v2n").addEventListener("click", function () {
      vshow(vi + 1);
      vauto();
    });
    $("#v2p").addEventListener("click", function () {
      vshow(vi - 1);
      vauto();
    });
    vd.forEach(function (d, k) {
      d.addEventListener("click", function () {
        vshow(k);
        vauto();
      });
    });
    var vsec = $(".voice2");
    vsec.addEventListener("mouseenter", function () {
      clearInterval(vt);
    });
    vsec.addEventListener("mouseleave", vauto);
    vauto();
  }
  var qbT = $("#qb-t"),
    qbD = $("#qb-d"),
    fS = $("#f-service"),
    fD = $("#f-date");
  if (qbT && fS) {
    $$("option", fS).forEach(function (o) {
      if (o.value) {
        var c = o.cloneNode(true);
        qbT.appendChild(c);
      }
    });
    if (qbD) {
      qbD.min = new Date().toISOString().slice(0, 10);
    }
    $("#qb-go").addEventListener("click", function () {
      if (qbT.value) {
        fS.value = qbT.value;
        fS.dispatchEvent(new Event("change", { bubbles: true }));
      }
      if (qbD && qbD.value && fD) {
        fD.value = qbD.value;
        fD.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
  }
  var sb = $("#spot-book");
  if (sb && fS)
    sb.addEventListener("click", function () {
      $$("option", fS).forEach(function (o) {
        if (o.value && o.value.indexOf("Glow Facial") === 0) {
          fS.value = o.value;
          fS.dispatchEvent(new Event("change", { bubbles: true }));
        }
      });
    });
  $$("[data-directions]").forEach(function (a) {
    var S = window.SITE || {},
      addr = (S.contact && S.contact.address) || "Abuja, Nigeria";
    a.href = S.mapsUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(addr);
    a.target = "_blank";
    a.rel = "noopener";
  });
  var up = $("#totop");
  function fabState() {
    up.classList.toggle("on", window.scrollY > 500);
  }
  window.addEventListener("scroll", fabState, { passive: true });
  window.addEventListener("resize", fabState);
  up.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
  /* Theme: saved choice > device setting */
  var root = document.documentElement;
  try {
    var savedTheme = localStorage.getItem("rg-theme");
    if (savedTheme) root.setAttribute("data-theme", savedTheme);
  } catch (e) {}
  function curTheme() {
    return (
      root.getAttribute("data-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    );
  }
  function syncTheme() {
    var t = curTheme();
    $$("[data-theme-toggle]").forEach(function (x) {
      x.setAttribute("data-mode", t);
      x.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }
  $$("[data-theme-toggle]").forEach(function (x) {
    x.addEventListener("click", function () {
      var n = curTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", n);
      try {
        localStorage.setItem("rg-theme", n);
      } catch (e) {}
      syncTheme();
    });
  });
  try {
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncTheme);
  } catch (e) {}
  syncTheme();
  fabState();
  progress();
  window.addEventListener("hashchange", route);
  route();
  /* Page is built: reveal the footer and floating buttons (kept hidden until now so they never flash at the top). */
  root.classList.add("ready");
})();
