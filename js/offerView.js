// Kundens vy av en offert från iziOffert: izisettle.com/izioffert/offerter/#<kod>.
//
// Koden står efter "#" och skickas därför aldrig till GitHub Pages. Den läses
// här och skickas i anropets innehåll (inte i adressen) till iziOfferts
// Cloudflare Worker, som svarar med offerten och tar emot kundens beslut.
//
// Koden "demo" visar alltid en exempeloffert, och besluten sparas då bara
// i den här fliken. Lokalt (127.0.0.1/localhost) används Workern från
// `npm run dev` i izikit-backend/izioffert-api.

const PRODUCTION_API = "https://izioffert-api.izikit.workers.dev";
const API_BASE = ["127.0.0.1", "localhost"].includes(location.hostname)
  ? "http://127.0.0.1:8787"
  : PRODUCTION_API;

const kr = new Intl.NumberFormat("sv-SE", {
  style: "currency",
  currency: "SEK",
  maximumFractionDigits: 0,
});
const hoursFormat = new Intl.NumberFormat("sv-SE", { maximumFractionDigits: 1 });
const dateFormat = new Intl.DateTimeFormat("sv-SE", { day: "numeric", month: "long", year: "numeric" });
const dateTimeFormat = new Intl.DateTimeFormat("sv-SE", {
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
});

const TERMS = {
  HF17: "Hantverkarformuläret 17",
  ABS18: "ABS 18",
};

/** Text från servern hamnar alltid i sidan via den här, aldrig rått. */
function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// ── Data ────────────────────────────────────────────────────────────────────

const DEMO_OFFER = {
  number: "1042",
  status: "sent",
  company: { name: "Snickeri Karlsson AB", initials: "SK", phone: "070-123 45 67", email: "info@exempel.se" },
  customer: { name: "Lena Ström", address: "Björkvägen 12, Kungsbacka" },
  title: "Golv vardagsrum",
  createdAt: "2026-11-28",
  validUntil: "2026-12-28",
  terms: "HF17",
  isPrivateCustomer: true,
  fixedPrice: true,
  included: ["Rivning av gammal parkett", "Ny ekparkett, 24 kvm", "Nya vita golvlister", "Allt material"],
  assumptions: ["Bortforsling av gamla golvet ingår inte", "Förutsätter plant undergolv", "Rummet är tomt när vi börjar"],
  lines: [
    { kind: "labor", title: "Rivning golv 24,4 kvm", amount: 2000 },
    { kind: "labor", title: "Parkettläggning 24,4 kvm", amount: 5400, hours: 9.8 },
    { kind: "labor", title: "Golvlist 19 lpm", amount: 1600 },
    { kind: "material", title: "Ekparkett 26,4 kvm", amount: 16600 },
    { kind: "material", title: "Underlagsmatta 24,4 kvm", amount: 1000 },
    { kind: "material", title: "Golvlist vit 21 lpm", amount: 1600 },
    { kind: "other", title: "Servicebil 2 dagar", amount: 1100 },
  ],
  totals: { totalInclVAT: 29300, rot: 2700, customerPays: 26600 },
  decision: null,
};

const DEMO_KEY = "izioffert.demo.decision";

const isDemo = (code) => code === "demo" || !API_BASE;

async function loadOffer(code) {
  if (isDemo(code)) {
    if (code !== "demo") return { error: "not-found" };
    const saved = sessionStorage.getItem(DEMO_KEY);
    const decision = saved ? JSON.parse(saved) : null;
    return { offer: { ...DEMO_OFFER, decision, status: decision?.status ?? "sent" } };
  }
  const response = await fetch(`${API_BASE}/offer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code }),
  });
  if (response.status === 404) return { error: "not-found" };
  if (!response.ok) return { error: "server" };
  return { offer: await response.json() };
}

const DECISION_STATUS = { accept: "accepted", decline: "declined" };

/** `kind` är "accept", "decline" eller "question". */
async function sendDecision(code, kind, fields) {
  if (isDemo(code)) {
    const at = new Date().toISOString();
    if (kind !== "question") {
      sessionStorage.setItem(DEMO_KEY, JSON.stringify({ status: DECISION_STATUS[kind], at, ...fields }));
    }
    return { ok: true, at };
  }
  const response = await fetch(`${API_BASE}/offer/${kind === "question" ? "question" : "decision"}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code, kind, ...fields }),
  });
  if (response.ok) return { ok: true, ...(await response.json()) };
  // 409: redan besvarad eller utgången, t.ex. i en annan flik.
  return { ok: false, conflict: response.status === 409 };
}

// ── Vyn ─────────────────────────────────────────────────────────────────────

class OfferView extends HTMLElement {
  #code = "";
  #offer = null;
  #mode = "view"; // view | accept | decline | question | question-sent

  connectedCallback() {
    this.#load();
    window.addEventListener("hashchange", () => this.#load());
  }

  async #load() {
    this.#code = decodeURIComponent(location.hash.slice(1)).trim();
    this.#mode = "view";
    if (!this.#code) {
      this.#renderMessage("Länken saknar offertkod", "Kontrollera att du öppnat hela länken från mejlet eller sms:et.");
      return;
    }
    this.innerHTML = `<p class="offer-loading" role="status">Hämtar offerten …</p>`;
    let result;
    try {
      result = await loadOffer(this.#code);
    } catch {
      result = { error: "server" };
    }
    if (result.error === "not-found") {
      this.#renderMessage(
        "Offerten hittades inte",
        "Länken kan vara felskriven eller ofullständig. Fråga den som skickade offerten om en ny länk.",
      );
      return;
    }
    if (result.error) {
      this.#renderMessage("Offerten kunde inte hämtas", "Försök igen om en stund.");
      return;
    }
    this.#offer = result.offer;
    this.#render();
  }

  #renderMessage(title, text) {
    this.innerHTML = `
      <section class="offer-card offer-message" aria-labelledby="offer-message-title">
        <h1 id="offer-message-title" tabindex="-1">${esc(title)}</h1>
        <p>${esc(text)}</p>
      </section>`;
    this.querySelector("h1")?.focus();
  }

  #isExpired() {
    const o = this.#offer;
    return o.status === "sent" && o.validUntil && new Date(o.validUntil + "T23:59:59") < new Date();
  }

  #render(focusSelector = null) {
    const o = this.#offer;
    const c = o.company;
    const price = o.isPrivateCustomer ? o.totals.customerPays : o.totals.totalInclVAT;
    const priceNote = o.isPrivateCustomer
      ? `efter ROT-avdrag${o.fixedPrice ? " · fast pris" : ""} · inkl. moms`
      : `inkl. moms${o.fixedPrice ? " · fast pris" : ""}`;

    this.innerHTML = `
      <article class="offer" aria-labelledby="offer-title">
        <header class="offer-sender">
          <span class="offer-sender__mark" aria-hidden="true">${esc(c.initials)}</span>
          <p><strong>${esc(c.name)}</strong> har skickat en offert till dig</p>
        </header>

        ${isDemo(this.#code) ? `<p class="offer-demo" role="note">Exempeloffert: inget skickas till hantverkaren.</p>` : ""}
        ${this.#statusBanner()}

        <section class="offer-card offer-price">
          <h1 id="offer-title" tabindex="-1">${esc(o.title)}</h1>
          <p class="offer-muted">${esc(o.customer.address)} · Offert nr ${esc(o.number)}</p>
          <p class="offer-price__amount">${kr.format(price)}</p>
          <p class="offer-muted">${priceNote}</p>
        </section>

        ${this.#list("Det här ingår", o.included, "✓", "offer-list--included")}
        ${this.#list("Bra att veta", o.assumptions, "i", "offer-list--assumptions")}

        <details class="offer-card offer-details">
          <summary>Visa alla rader</summary>
          ${this.#lines()}
        </details>

        ${this.#actions()}

        <footer class="offer-footer">
          <p class="offer-muted">
            Villkor: ${esc(TERMS[o.terms] ?? o.terms)}.
            ${o.validUntil ? `Giltig till ${dateFormat.format(new Date(o.validUntil))}.` : ""}
          </p>
          <p class="offer-muted">
            Frågor? ${c.phone ? `Ring <a href="tel:${esc(c.phone.replaceAll(" ", ""))}">${esc(c.phone)}</a>` : ""}
            ${c.email ? ` eller mejla <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ""}
          </p>
          <p class="offer-footer__made">Skapad med <a href="../">iziOffert</a></p>
        </footer>
      </article>`;

    this.#bind();
    if (focusSelector) this.querySelector(focusSelector)?.focus();
  }

  #statusBanner() {
    const o = this.#offer;
    const d = o.decision;
    if (o.status === "accepted" && d) {
      return `
        <section class="offer-banner offer-banner--accepted" role="status" aria-labelledby="offer-banner-title">
          <h2 id="offer-banner-title" tabindex="-1"><span aria-hidden="true">✓ </span>Offerten är godkänd</h2>
          <p>${esc(dateTimeFormat.format(new Date(d.at)))} av ${esc(d.name)}. ${esc(o.company.name)} har fått besked och hör av sig om startdatum.</p>
          <button type="button" class="offer-button offer-button--secondary" data-action="print">Skriv ut eller spara som PDF</button>
        </section>`;
    }
    if (o.status === "declined") {
      return `
        <section class="offer-banner offer-banner--declined" role="status" aria-labelledby="offer-banner-title">
          <h2 id="offer-banner-title" tabindex="-1"><span aria-hidden="true">✕ </span>Du har avböjt offerten</h2>
          <p>${esc(o.company.name)} har fått besked. Ångrar du dig går det bra att kontakta dem.</p>
        </section>`;
    }
    if (o.status === "superseded") {
      return `
        <section class="offer-banner offer-banner--info" role="status">
          <h2 id="offer-banner-title" tabindex="-1">Det finns en nyare version</h2>
          <p>Den här offerten är ersatt. Använd länken i det senaste meddelandet från ${esc(o.company.name)}.</p>
        </section>`;
    }
    if (o.status === "expired" || this.#isExpired()) {
      return `
        <section class="offer-banner offer-banner--info" role="status">
          <h2 id="offer-banner-title" tabindex="-1">Offerten har gått ut</h2>
          <p>Kontakta ${esc(o.company.name)} om du vill ha en ny offert.</p>
        </section>`;
    }
    return "";
  }

  #list(title, items, icon, modifier) {
    if (!items?.length) return "";
    return `
      <section class="offer-card ${modifier}">
        <h2>${esc(title)}</h2>
        <ul class="offer-list">
          ${items.map((item) => `<li><span class="offer-list__icon" aria-hidden="true">${icon}</span>${esc(item)}</li>`).join("")}
        </ul>
      </section>`;
  }

  #lines() {
    const o = this.#offer;
    // Timmar finns bara när hantverkaren valt att visa dem.
    const hours = (line) =>
      typeof line.hours === "number" ? ` <span class="offer-muted">· ${hoursFormat.format(line.hours)} h</span>` : "";
    const group = (kind, title) => {
      const rows = o.lines.filter((line) => line.kind === kind);
      if (!rows.length) return "";
      return `
        <h3>${title}</h3>
        <table class="offer-table">
          <tbody>
            ${rows.map((line) => `<tr><td>${esc(line.title)}${hours(line)}</td><td>${kr.format(line.amount)}</td></tr>`).join("")}
          </tbody>
        </table>`;
    };
    return `
      ${group("labor", "Arbete")}
      ${group("material", "Material")}
      ${group("other", "Övrigt")}
      <table class="offer-table offer-table--totals">
        <tbody>
          <tr><td>Totalt inkl. moms</td><td>${kr.format(o.totals.totalInclVAT)}</td></tr>
          ${o.isPrivateCustomer ? `<tr><td>ROT-avdrag</td><td>−${kr.format(o.totals.rot)}</td></tr>` : ""}
          <tr class="offer-table__sum"><td>Att betala</td><td>${kr.format(o.isPrivateCustomer ? o.totals.customerPays : o.totals.totalInclVAT)}</td></tr>
        </tbody>
      </table>
      <p class="offer-muted">Belopp inkl. moms. ${o.isPrivateCustomer ? "ROT-avdraget gäller arbetet och förutsätter att du har utrymme kvar för året." : ""}</p>`;
  }

  #actions() {
    const o = this.#offer;
    if (o.status !== "sent" || this.#isExpired()) return "";

    if (this.#mode === "accept") {
      return `
        <form class="offer-card offer-form" data-form="accept" novalidate aria-labelledby="accept-title">
          <h2 id="accept-title" tabindex="-1">Bekräfta att du godkänner</h2>
          <label for="accept-name">Ditt namn</label>
          <input id="accept-name" name="name" type="text" autocomplete="name" required aria-describedby="accept-name-error" />
          <p id="accept-name-error" class="offer-error" hidden>Skriv ditt namn.</p>
          <label class="offer-check">
            <input name="terms" type="checkbox" required aria-describedby="accept-terms-error" />
            <span>Jag har läst offerten och villkoren (${esc(TERMS[o.terms] ?? o.terms)})</span>
          </label>
          <p id="accept-terms-error" class="offer-error" hidden>Bekräfta att du läst villkoren.</p>
          <button type="submit" class="offer-button">Godkänn ${kr.format(o.isPrivateCustomer ? o.totals.customerPays : o.totals.totalInclVAT)}</button>
          <button type="button" class="offer-button offer-button--secondary" data-action="back">Tillbaka</button>
        </form>`;
    }
    if (this.#mode === "decline") {
      return `
        <form class="offer-card offer-form" data-form="decline" aria-labelledby="decline-title">
          <h2 id="decline-title" tabindex="-1">Avböj offerten</h2>
          <label for="decline-reason">Vill du berätta varför? (frivilligt)</label>
          <textarea id="decline-reason" name="message" rows="3"></textarea>
          <button type="submit" class="offer-button offer-button--danger">Avböj offerten</button>
          <button type="button" class="offer-button offer-button--secondary" data-action="back">Tillbaka</button>
        </form>`;
    }
    if (this.#mode === "question") {
      return `
        <form class="offer-card offer-form" data-form="question" novalidate aria-labelledby="question-title">
          <h2 id="question-title" tabindex="-1">Ställ en fråga</h2>
          <label for="question-text">Din fråga till ${esc(o.company.name)}</label>
          <textarea id="question-text" name="message" rows="4" required aria-describedby="question-error"></textarea>
          <p id="question-error" class="offer-error" hidden>Skriv din fråga först.</p>
          <button type="submit" class="offer-button">Skicka frågan</button>
          <button type="button" class="offer-button offer-button--secondary" data-action="back">Tillbaka</button>
        </form>`;
    }
    const sent =
      this.#mode === "question-sent"
        ? `<p class="offer-note" role="status" tabindex="-1" id="question-sent">Frågan är skickad. ${esc(o.company.name)} svarar dig direkt.</p>`
        : "";
    return `
      <section class="offer-actions" aria-label="Svara på offerten">
        ${sent}
        <button type="button" class="offer-button" data-action="accept">Godkänn offerten</button>
        <div class="offer-actions__row">
          <button type="button" class="offer-button offer-button--secondary" data-action="question">Ställ en fråga</button>
          <button type="button" class="offer-button offer-button--secondary" data-action="decline">Avböj</button>
        </div>
      </section>`;
  }

  #bind() {
    this.querySelectorAll("[data-action]").forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.action;
        if (action === "print") return window.print();
        this.#mode = action === "back" ? "view" : action;
        // Fokus direkt i första fältet, vars etikett berättar var man är.
        const focus = { accept: "#accept-name", decline: "#decline-reason", question: "#question-text" }[action];
        this.#render(focus ?? "[data-action='accept']");
      });
    });

    const form = this.querySelector("[data-form]");
    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      this.#submit(form);
    });
    // Felet försvinner så fort fältet ändras.
    form?.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("input", () => this.#showError(field, false));
    });
  }

  #showError(field, visible) {
    const id = field.getAttribute("aria-describedby");
    const message = id && this.querySelector(`#${id}`);
    if (!message) return;
    message.hidden = !visible;
    field.setAttribute("aria-invalid", visible ? "true" : "false");
  }

  async #submit(form) {
    const kind = form.dataset.form;
    const data = new FormData(form);
    let fields = {};

    if (kind === "accept") {
      const name = String(data.get("name") ?? "").trim();
      const nameField = form.querySelector("[name=name]");
      const termsField = form.querySelector("[name=terms]");
      this.#showError(nameField, !name);
      this.#showError(termsField, !termsField.checked);
      if (!name) return nameField.focus();
      if (!termsField.checked) return termsField.focus();
      fields = { name };
    } else {
      const message = String(data.get("message") ?? "").trim();
      if (kind === "question" && !message) {
        const field = form.querySelector("[name=message]");
        this.#showError(field, true);
        return field.focus();
      }
      fields = { message };
    }

    const submit = form.querySelector("[type=submit]");
    submit.disabled = true;
    submit.textContent = "Skickar …";
    const result = await sendDecision(this.#code, kind, fields).catch(() => ({ ok: false }));
    if (!result.ok && result.conflict) {
      // Offerten har ändrats sedan sidan laddades: visa hur den ser ut nu.
      await this.#load();
      return;
    }
    if (!result.ok) {
      submit.disabled = false;
      submit.textContent = "Försök igen";
      return;
    }

    if (kind === "question") {
      this.#mode = "question-sent";
      this.#render("#question-sent");
      return;
    }
    const status = DECISION_STATUS[kind];
    this.#offer = {
      ...this.#offer,
      status,
      decision: { status, at: result.at ?? new Date().toISOString(), ...fields },
    };
    this.#mode = "view";
    this.#render("#offer-banner-title");
  }
}

customElements.define("offer-view", OfferView);
