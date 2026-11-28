class AppStoreLink extends HTMLElement {
  static get observedAttributes() {
    return ["language", "izicup", "izioffert"];
  }

  get iziCup() {
    return this.hasAttribute("izicup");
  }

  set iziCup(value) {
    this.toggleAttribute("izicup", Boolean(value));
  }

  // iziOffert finns inte på App Store än: märket visar "kommer snart" och
  // ingen länk.
  get iziOffert() {
    return this.hasAttribute("izioffert");
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue && this.isConnected) {
      this.render();
    }
  }
  imagePath = this.getAttribute("image-path") || "images/appstore.svg";

  getTranslations() {
    const translations = {
      en: {
        available: "Only available on iPhone",
        comingSoon: "Coming soon to iPhone",
      },
      sv: {
        available: "Endast tillgänglig på iPhone",
        comingSoon: "Kommer snart till iPhone",
      },
      de: {
        available: "Nur auf dem iPhone verfügbar",
        comingSoon: "Bald für das iPhone",
      },
    };

    const language = this.getAttribute("language") || "en";
    return translations[language] || translations.en;
  }

  render() {
    const t = this.getTranslations();

    if (this.iziOffert) {
      this.innerHTML = `
          <section class="app-store-section" aria-label="App Store">
            <div class="badge-row">
                <span class="iphone-badge" role="status">${t.comingSoon}</span>
            </div>
          </section>
      `;
      return;
    }

    this.innerHTML = `
          <section class="app-store-section" aria-label="App Store link">
            <div class="badge-row">
                <span class="iphone-badge" role="status" aria-live="polite">${t.available}</span>
            </div>

            <a
                class="app-store-link"
              ${this.iziCup ? 'href="https://apps.apple.com/us/app/izicup/id6819009012"' : 'href="https://apps.apple.com/us/app/izisettle/id6758045318"'}
              aria-label="Download ${this.iziCup ? "IziCup" : "IziSettle"} on the App Store"
            >
                <img
                src=${this.imagePath}
                alt=""
                width="200"
                height="60"
                aria-hidden="true"
                />
            </a>
          </section>
            <style>
              .app-store-section img {
              width: 200px;
              }
            </style>
    `;
  }
}
customElements.define("app-store-link", AppStoreLink);
