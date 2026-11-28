const BRANDS = {
  izisettle: {
    image: "../images/izisettle_header.svg",
    alt: "iziSettle - settle your expenses easy",
  },
  izicup: {
    image: "../images/izicup_header.svg",
    alt: "iziCup - predict matches easy",
  },
  izioffert: {
    image: "../images/izioffert_header.svg",
    alt: "iziOffert - create quotes easy",
  },
};

class BrandHeader extends HTMLElement {
  static get observedAttributes() {
    return ["izicup", "izioffert"];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(_name, oldValue, newValue) {
    if (oldValue !== newValue && this.isConnected) {
      this.render();
    }
  }

  get app() {
    if (this.hasAttribute("izioffert")) return "izioffert";
    if (this.hasAttribute("izicup")) return "izicup";
    return "izisettle";
  }

  render() {
    const brand = BRANDS[this.app];
    const section = document.createElement("section");
    section.className = "brand-header";

    const title = document.createElement("h1");
    title.className = "brand-header__title";

    const image = document.createElement("img");
    image.className = "brand-header__image";
    image.src = new URL(brand.image, import.meta.url).href;
    image.alt = brand.alt;
    title.append(image);
    section.append(title);
    this.replaceChildren(section);
  }
}

customElements.define("brand-header", BrandHeader);
