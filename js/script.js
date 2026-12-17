/* ==========================================================
   TECHNOVA - plain JavaScript (no libraries)
   1. Fest settings (edit CONFIG to rebrand)
   2. Mobile navigation menu
   3. Live countdown timer
   4. Registration form validation
   5. Contact form validation
   ========================================================== */

/* ---------- 1. CONFIG: change these values to rebrand the site ---------- */
var CONFIG = {
  festName: "TECHNOVA",
  collegeName: "GSSS Institute of Engineering and Technology for Women",
  department: "Department of Computer Science and Engineering",
  // PLACEHOLDER dates - replace with the official fest dates (year, month 0-11, day, hour, minute)
  startDate: new Date(2027, 2, 12, 9, 0, 0),   // 12 March 2027, 9:00 AM
  endDate:   new Date(2027, 2, 13, 17, 0, 0),  // 13 March 2027
  venue: "College Campus, Mysuru (venue to be confirmed)"
};

var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function formatDateRange(a, b) {
  return a.getDate() + "\u2013" + b.getDate() + " " + MONTHS[b.getMonth()] + " " + b.getFullYear();
}

// Fill every element that has a data-fest="..." attribute from CONFIG
function applyConfig() {
  var values = {
    name: CONFIG.festName,
    college: CONFIG.collegeName,
    department: CONFIG.department,
    date: formatDateRange(CONFIG.startDate, CONFIG.endDate),
    venue: CONFIG.venue
  };
  document.querySelectorAll("[data-fest]").forEach(function (el) {
    var key = el.getAttribute("data-fest");
    if (values[key]) { el.textContent = values[key]; }
  });
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- 2. Mobile navigation menu ---------- */
function initNavigation() {
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("nav-menu");
  var header = document.querySelector(".site-header");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "\u2715" : "\u2630";
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "\u2630";
      });
    });
  }
  window.addEventListener("scroll", function () {
    if (header) { header.classList.toggle("scrolled", window.scrollY > 10); }
  });
}

/* ---------- 3. Live countdown timer ---------- */
function initCountdown() {
  var box = document.getElementById("countdown");
  if (!box) { return; }
  var ids = { d: "cd-days", h: "cd-hours", m: "cd-mins", s: "cd-secs" };

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function tick() {
    var diff = CONFIG.startDate.getTime() - Date.now();
    if (diff <= 0) {
      box.innerHTML = '<p class="chip" style="grid-column:1/-1;justify-content:center">The fest has started \u2013 welcome to ' + CONFIG.festName + '!</p>';
      clearInterval(timer);
      return;
    }
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var mins = Math.floor((diff % 3600000) / 60000);
    var secs = Math.floor((diff % 60000) / 1000);
    document.getElementById(ids.d).textContent = days;
    document.getElementById(ids.h).textContent = pad(hours);
    document.getElementById(ids.m).textContent = pad(mins);
    document.getElementById(ids.s).textContent = pad(secs);
  }
  var timer = setInterval(tick, 1000);
  tick();
}

/* ---------- Shared validation helpers ---------- */
var PATTERNS = {
  name: /^[A-Za-z][A-Za-z .'-]{2,59}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  mobile: /^[6-9]\d{9}$/,
  // e.g. 4GW24CS080 : 1 digit + 2 letters + 2 digits + 2-3 letters + 3 digits
  usn: /^[1-9][A-Za-z]{2}\d{2}[A-Za-z]{2,3}\d{3}$/
};

function setFieldError(field, message) {
  var wrapper = field.closest(".field");
  var out = wrapper.querySelector(".error-msg");
  out.textContent = message;
  wrapper.classList.toggle("invalid", message !== "");
  return message === "";
}

function clearErrors(form) {
  form.querySelectorAll(".field").forEach(function (f) {
    f.classList.remove("invalid");
    var e = f.querySelector(".error-msg");
    if (e) { e.textContent = ""; }
  });
}

/* ---------- 4. Registration form validation ---------- */
function validateRegistration(form) {
  var f = form.elements;
  var ok = true;
  var focusTarget = null;

  function check(valid, field, msg) {
    var passed = setFieldError(field, valid ? "" : msg);
    if (!passed && !focusTarget) { focusTarget = field; }
    ok = ok && passed;
  }

  var name = f.fullName.value.trim();
  check(name !== "" && PATTERNS.name.test(name), f.fullName,
        name === "" ? "Full name is required." : "Enter a valid name (letters only, at least 3 characters).");

  var usn = f.usn.value.trim();
  check(usn !== "" && PATTERNS.usn.test(usn), f.usn,
        usn === "" ? "USN is required." : "Enter a valid USN, for example 4GW24CS080.");

  var college = f.college.value.trim();
  check(college.length >= 3, f.college, "College name is required.");

  check(f.department.value !== "", f.department, "Please select your department.");
  check(f.year.value !== "", f.year, "Please select your year of study.");

  var email = f.email.value.trim();
  check(email !== "" && PATTERNS.email.test(email), f.email,
        email === "" ? "Email address is required." : "Enter a valid email address.");

  var mobile = f.mobile.value.trim();
  check(mobile !== "" && PATTERNS.mobile.test(mobile), f.mobile,
        mobile === "" ? "Mobile number is required." : "Enter a valid 10-digit mobile number (starting with 6-9).");

  // radio group
  var genderChosen = form.querySelector('input[name="gender"]:checked');
  var genderField = form.querySelector('input[name="gender"]');
  check(!!genderChosen, genderField, "Please select your gender.");

  // checkbox group (at least one)
  var eventsChosen = form.querySelectorAll('input[name="events"]:checked').length;
  var eventField = form.querySelector('input[name="events"]');
  check(eventsChosen > 0, eventField, "Select at least one event.");

  if (focusTarget) { focusTarget.focus(); }
  return ok;
}

function escapeHTML(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function initRegistration() {
  var form = document.getElementById("register-form");
  if (!form) { return; }
  var success = document.getElementById("register-success");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    success.style.display = "none";
    if (!validateRegistration(form)) { return; }

    var chosen = Array.prototype.map.call(
      form.querySelectorAll('input[name="events"]:checked'),
      function (c) { return c.value; });
    var ref = "DEMO-" + Math.floor(100000 + Math.random() * 900000);

    document.getElementById("success-details").innerHTML =
      "<dt>Demo reference</dt><dd>" + ref + "</dd>" +
      "<dt>Name</dt><dd>" + escapeHTML(form.fullName.value.trim()) + "</dd>" +
      "<dt>USN</dt><dd>" + escapeHTML(form.usn.value.trim().toUpperCase()) + "</dd>" +
      "<dt>Department</dt><dd>" + escapeHTML(form.department.value) + " \u2013 " + escapeHTML(form.year.value) + "</dd>" +
      "<dt>Events</dt><dd>" + escapeHTML(chosen.join(", ")) + "</dd>";

    form.reset();            // reset first (the reset handler hides the message)
    clearErrors(form);
    success.style.display = "block";
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // clear a field's error as soon as the user edits it
  form.addEventListener("input", function (e) {
    var wrapper = e.target.closest(".field");
    if (wrapper && wrapper.classList.contains("invalid")) {
      wrapper.classList.remove("invalid");
      wrapper.querySelector(".error-msg").textContent = "";
    }
  });
  form.addEventListener("reset", function () { clearErrors(form); success.style.display = "none"; });
}

/* ---------- 5. Contact form validation ---------- */
function initContact() {
  var form = document.getElementById("contact-form");
  if (!form) { return; }
  var success = document.getElementById("contact-success");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    success.style.display = "none";
    var f = form.elements;
    var ok = true;
    var first = null;
    function check(valid, field, msg) {
      var p = setFieldError(field, valid ? "" : msg);
      if (!p && !first) { first = field; }
      ok = ok && p;
    }
    check(PATTERNS.name.test(f.cName.value.trim()), f.cName, "Enter your name (at least 3 letters).");
    check(PATTERNS.email.test(f.cEmail.value.trim()), f.cEmail, "Enter a valid email address.");
    check(f.cSubject.value.trim().length >= 4, f.cSubject, "Subject must be at least 4 characters.");
    check(f.cMessage.value.trim().length >= 15, f.cMessage, "Message must be at least 15 characters.");
    if (first) { first.focus(); return; }
    success.style.display = "block";
    form.reset();
  });

  form.addEventListener("input", function (e) {
    var wrapper = e.target.closest(".field");
    if (wrapper && wrapper.classList.contains("invalid")) {
      wrapper.classList.remove("invalid");
      wrapper.querySelector(".error-msg").textContent = "";
    }
  });
}

/* ---------- start everything ---------- */
document.addEventListener("DOMContentLoaded", function () {
  applyConfig();
  initNavigation();
  initCountdown();
  initRegistration();
  initContact();
});
