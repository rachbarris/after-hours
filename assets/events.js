// Upcoming classes and events. Add, edit, or remove entries here; dates that
// have passed drop off the site automatically. Leave a field as "" if it isn't
// known yet.
//
// honor: shown under the title, e.g. "Rosh Chodesh Shevat" -> "In honor of Rosh Chodesh Shevat".
//
// rsvp: the Google Form behind the RSVP button, so people can RSVP right on the
// page. "form" is the long id in the form's link; the entry numbers come from
// the form's pre-filled link. Without rsvp, the button opens "signup" instead.
// gift: the optional "gift of any amount" question; forms without it show no gift section.
var EVENTS = [
  { date: "2027-01-06", title: "The Moonlight Shift", honor: "Rosh Chodesh Shevat", kind: "", time: "8:00pm-8:50pm (home by 9!)", place: "Address shared upon RSVP", teacher: "", topic: "",
    signup: "https://docs.google.com/forms/d/e/1FAIpQLSfNElEo0aXcuK4euMXVMAaMLesJJXpIqNvQEPLSXYO4Vs1Sdw/viewform",
    rsvp: { form: "1FAIpQLSfNElEo0aXcuK4euMXVMAaMLesJJXpIqNvQEPLSXYO4Vs1Sdw", name: "entry.1303972338", email: "entry.1117826406", first: "entry.2045363639", ideas: "entry.1792170449", gift: "entry.533831568" } },
  { date: "2027-02-03", title: "The Moonlight Shift", honor: "Rosh Chodesh Adar I", kind: "", time: "8:00pm-8:50pm (home by 9!)", place: "Address shared upon RSVP", teacher: "", topic: "",
    signup: "https://docs.google.com/forms/d/e/1FAIpQLSdroYDh65l5sYYlzgjzja9uuT6zIRcFZp5SdwzlmxNJdDXJtA/viewform",
    rsvp: { form: "1FAIpQLSdroYDh65l5sYYlzgjzja9uuT6zIRcFZp5SdwzlmxNJdDXJtA", name: "entry.1303972338", email: "entry.1117826406", first: "entry.2045363639", ideas: "entry.1792170449" } },
  { date: "2027-03-09", title: "The Moonlight Shift", honor: "Rosh Chodesh Adar II", kind: "", time: "8:00pm-8:50pm (home by 9!)", place: "Address shared upon RSVP", teacher: "", topic: "",
    signup: "https://docs.google.com/forms/d/e/1FAIpQLSfjrwiLN5BxrI5WaneZUr41z2yXwZQ2zOM7t74SFUO3V0NeHw/viewform",
    rsvp: { form: "1FAIpQLSfjrwiLN5BxrI5WaneZUr41z2yXwZQ2zOM7t74SFUO3V0NeHw", name: "entry.1303972338", email: "entry.1117826406", first: "entry.2045363639", ideas: "entry.1792170449" } },
  { date: "2027-05-05", title: "The Moonlight Shift", honor: "Rosh Chodesh Iyar", kind: "", time: "8:00pm-8:50pm (home by 9!)", place: "Address shared upon RSVP", teacher: "", topic: "",
    signup: "https://docs.google.com/forms/d/e/1FAIpQLSffME9RO_u529XfGFLcpwQI-F5alxdQpmwnQNYJUXDubCcEGQ/viewform",
    rsvp: { form: "1FAIpQLSffME9RO_u529XfGFLcpwQI-F5alxdQpmwnQNYJUXDubCcEGQ", name: "entry.1303972338", email: "entry.1117826406", first: "entry.2045363639", ideas: "entry.1792170449" } },
  { date: "2027-06-02", title: "The Moonlight Shift", honor: "Rosh Chodesh Sivan", kind: "", time: "8:00pm-8:50pm (home by 9!)", place: "Address shared upon RSVP", teacher: "", topic: "",
    signup: "https://docs.google.com/forms/d/e/1FAIpQLSdRanKZAVebIeqGi52Hjha5AVwagm1NCZQG-h98IRyRJ7SaTg/viewform",
    rsvp: { form: "1FAIpQLSdRanKZAVebIeqGi52Hjha5AVwagm1NCZQG-h98IRyRJ7SaTg", name: "entry.1303972338", email: "entry.1117826406", first: "entry.2045363639", ideas: "entry.1792170449" } }
];

var RSVP_THANKS = "You’re in! We’ll send location information closer to the date. After all, we’re always home by 9.";
var GIFT_QUESTION = ["The Moonlight Shift is free and open to all! A gift of any amount helps us pay our expert Torah teachers appropriately and allows us to keep the quality of the experience high.", "Let’s work together to keep this going for a long, long time!"];
var GIFT_AMOUNTS = ["$18", "$36", "$72", "$100"];  // must match the form's choices exactly
var VENMO_USERNAME = "Rachel-Abboudi-1";
var ZELLE_ID = "rachelabboudi@gmail.com";
var RSVP_IDEAS_QUESTION = "We are working hard to build programming that reflects what the women in Riverdale are craving. Tell us a little bit about the kind of Torah you enjoy learning and what kind of experiences you’d like to see more of in Riverdale. The sky is the limit!";

(function () {
  var MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  function parse(iso) {
    var p = iso.split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function upcoming() {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    return EVENTS
      .filter(function (e) { return parse(e.date) >= today; })
      .sort(function (a, b) { return parse(a.date) - parse(b.date); });
  }

  // Where the site's pages live relative to this page (the home page vs. pages in a folder).
  var ROOT = (function () {
    var s = document.querySelector('script[src$="assets/events.js"]');
    return s ? s.getAttribute("src").replace("assets/events.js", "") : "";
  })();

  function giftFields(id) {
    var choices = GIFT_AMOUNTS.map(function (a) {
      return '<label class="choice"><input type="radio" name="' + id + '-gift" value="' + a + '"> ' + a + "</label>";
    }).join("");
    return '<fieldset class="field gift"><legend class="q">' + GIFT_QUESTION.map(esc).join("<br>") + "</legend>" +
      '<div class="gift-choices">' + choices +
        '<label class="choice other"><input type="radio" name="' + id + '-gift" value="other"> Other:</label>' +
        '<span class="money"><span>$</span><input type="number" id="' + id + '-gift-other" min="1" step="1" inputmode="numeric" aria-label="Other gift amount"></span>' +
      "</div></fieldset>";
  }

  function rsvpForm(e, id) {
    return '<div class="rsvp" id="' + id + '" hidden>' +
      '<form novalidate data-date="' + e.date + '">' +
        '<div class="field"><label class="q" for="' + id + '-name">Name (First and Last) <span class="req">*</span></label>' +
          '<input type="text" id="' + id + '-name" autocomplete="name"></div>' +
        '<div class="field"><label class="q" for="' + id + '-email">Email <span class="req">*</span></label>' +
          '<input type="email" id="' + id + '-email" autocomplete="email"></div>' +
        '<fieldset class="field"><legend class="q">Is this your first time participating in The After Hours Beit Midrash? <span class="req">*</span></legend>' +
          '<label class="choice"><input type="radio" name="' + id + '-first" value="Yes"> Yes</label>' +
          '<label class="choice"><input type="radio" name="' + id + '-first" value="No"> No</label></fieldset>' +
        '<div class="field"><label class="q" for="' + id + '-ideas">' + esc(RSVP_IDEAS_QUESTION) + "</label>" +
          '<textarea id="' + id + '-ideas"></textarea></div>' +
        (e.rsvp.gift ? giftFields(id) : "") +
        '<p class="sponsor-link">Want to sponsor a whole evening? <a href="' + ROOT + 'moonlight/index.html">See sponsorship options</a></p>' +
        '<button type="submit" class="btn">Send my RSVP</button>' +
        '<p class="err" role="alert"></p>' +
      "</form>" +
      '<div class="rsvp-done" hidden><p class="thanks">' + esc(RSVP_THANKS) + "</p>" +
        '<div class="rsvp-pay" hidden>' +
          '<p>Thank you for your gift of <strong class="gift-amt"></strong>! You can send it now:</p>' +
          '<a class="btn venmo-pay" href="https://venmo.com/" target="_blank" rel="noopener">Pay with Venmo</a>' +
          '<p class="zelle-intro">Or in your bank’s app, send it by Zelle to:</p>' +
          '<div class="zelle-row"><span class="zelle-id">' + esc(ZELLE_ID) + '</span><button type="button" class="btn ghost copy-zelle">Copy</button></div>' +
          '<p class="copied" aria-live="polite"></p>' +
          '<p class="memo">Please add “Moonlight Shift” in the memo.</p>' +
        "</div>" +
      "</div>" +
    "</div>";
  }

  function card(e, where) {
    var d = parse(e.date);
    var id = "rsvp-" + where + "-" + e.date;
    // One detail per line, so phrases like "(home by 9!)" never split awkwardly.
    var lines = [DAYS[d.getDay()] + ", " + d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })];
    if (e.time) lines.push(e.time);
    if (e.place) lines.push(e.place);
    if (e.teacher) lines.push("With " + e.teacher);
    var button = e.rsvp
      ? '<button type="button" class="btn rsvp-open" aria-expanded="false" aria-controls="' + id + '">RSVP</button>'
      : e.signup ? '<a class="btn" href="' + esc(e.signup) + '" target="_blank" rel="noopener">RSVP</a>' : "";
    return '<div class="card event">' +
      '<div class="date-badge"><span class="mon">' + MONTHS[d.getMonth()] + '</span><span class="day">' + d.getDate() + "</span></div>" +
      "<div>" +
        "<h3>" + esc(e.title) + (e.topic ? ": " + esc(e.topic) : "") + "</h3>" +
        (e.honor ? '<p class="honor">In honor of ' + esc(e.honor) + "</p>" : "") +
        '<p class="meta">' + lines.map(esc).join("<br>") + "</p>" +
        (e.kind ? '<p class="meta">' + esc(e.kind) + "</p>" : "") +
        button +
      "</div>" +
      (e.rsvp ? rsvpForm(e, id) : "") +
    "</div>";
  }

  function showPayment(box, e, amount) {
    var pay = box.querySelector(".rsvp-pay");
    var note = "Moonlight Shift gift" + (e.honor ? " – " + e.honor : "");
    pay.querySelector(".gift-amt").textContent = "$" + amount.toLocaleString("en-US");
    var venmo = pay.querySelector(".venmo-pay");
    venmo.href = "https://venmo.com/?txn=pay&audience=private&recipients=" + encodeURIComponent(VENMO_USERNAME) +
      "&amount=" + amount + "&note=" + encodeURIComponent(note);
    venmo.textContent = "Pay $" + amount.toLocaleString("en-US") + " with Venmo";
    pay.hidden = false;
  }

  function byDate(date) {
    for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].date === date) return EVENTS[i];
  }

  // Opens the RSVP form inside the card, and sends it to the event's Google Form.
  function wire(root) {
    root.querySelectorAll(".rsvp-open").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var box = document.getElementById(btn.getAttribute("aria-controls"));
        box.hidden = !box.hidden;
        btn.setAttribute("aria-expanded", box.hidden ? "false" : "true");
        btn.textContent = box.hidden ? "RSVP" : "Close";
        if (!box.hidden) box.querySelector("input").focus();
      });
    });
    // Typing an "Other" amount picks "Other"; picking "Other" moves to the amount box.
    root.querySelectorAll(".gift").forEach(function (gift) {
      var other = gift.querySelector('input[value="other"]'), amount = gift.querySelector('input[type="number"]');
      amount.addEventListener("focus", function () { other.checked = true; });
      other.addEventListener("change", function () { amount.focus(); });
    });
    root.querySelectorAll(".copy-zelle").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var row = btn.parentNode, copied = row.parentNode.querySelector(".copied");
        var done = function () { copied.textContent = "Copied! Paste it into Zelle."; };
        var fallback = function () {
          var r = document.createRange(); r.selectNodeContents(row.querySelector(".zelle-id"));
          var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
          try { if (document.execCommand("copy")) { done(); return; } } catch (x) {}
          copied.textContent = "Selected. Press and hold (or Ctrl+C) to copy.";
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ZELLE_ID).then(done, fallback);
        else fallback();
      });
    });
    root.querySelectorAll(".rsvp form").forEach(function (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var e = byDate(form.getAttribute("data-date"));
        var box = form.parentNode, id = box.id;
        var err = form.querySelector(".err");
        var name = document.getElementById(id + "-name").value.trim();
        var email = document.getElementById(id + "-email").value.trim();
        var first = form.querySelector('input[name="' + id + '-first"]:checked');
        var ideas = document.getElementById(id + "-ideas").value.trim();
        var giftPick = form.querySelector('input[name="' + id + '-gift"]:checked');
        var giftOther = document.getElementById(id + "-gift-other");
        var giftAmount = 0;
        if (giftPick) giftAmount = giftPick.value === "other" ? Math.round(Number(giftOther.value)) : Number(giftPick.value.replace("$", ""));
        var missing = [];
        if (!name) missing.push("your name");
        if (!/^\S+@\S+\.\S+$/.test(email)) missing.push("a valid email");
        if (!first) missing.push("whether this is your first time");
        if (giftPick && !(giftAmount > 0)) missing.push("your gift amount");
        if (missing.length) { err.textContent = "Please add " + missing.join(", ") + "."; return; }
        err.textContent = "";

        var data = new URLSearchParams();
        data.append(e.rsvp.name, name);
        data.append(e.rsvp.email, email);
        data.append(e.rsvp.first, first.value);
        data.append(e.rsvp.ideas, ideas);
        if (e.rsvp.gift && giftPick) {
          if (giftPick.value === "other") {
            data.append(e.rsvp.gift, "__other_option__");
            data.append(e.rsvp.gift + ".other_option_response", String(giftAmount));
          } else {
            data.append(e.rsvp.gift, giftPick.value);
          }
        }
        var send = form.querySelector('button[type="submit"]');
        send.disabled = true;
        send.textContent = "Sending…";
        fetch("https://docs.google.com/forms/d/e/" + e.rsvp.form + "/formResponse", { method: "POST", mode: "no-cors", body: data })
          .then(function () {
            form.hidden = true;
            box.querySelector(".rsvp-done").hidden = false;
            if (giftAmount > 0) showPayment(box, e, giftAmount);
            var opener = box.parentNode.querySelector(".rsvp-open");
            if (opener) { opener.textContent = "RSVP sent"; opener.disabled = true; }
          })
          .catch(function () {
            send.disabled = false;
            send.textContent = "Send my RSVP";
            err.textContent = "Your RSVP didn’t go through. Please try again, or email us at theafterhoursbeitmidrash@gmail.com.";
          });
      });
    });
  }

  var list = document.getElementById("events-list");
  if (list) {
    var all = upcoming();
    list.innerHTML = all.length ? all.map(function (e) { return card(e, "list"); }).join("")
      : '<p class="center muted">New dates are coming soon. Follow us on Instagram to hear first.</p>';
    wire(list);
  }
  var next = document.getElementById("next-event");
  if (next) {
    var n = upcoming()[0];
    next.innerHTML = n ? card(n, "next") : '<p class="center muted">New dates are coming soon.</p>';
    wire(next);
  }
})();
