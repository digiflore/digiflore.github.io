// ==========================================
// HEADER DIGIFLORE
// ==========================================

class DigifloreHeader extends HTMLElement {
  async connectedCallback() {
    try {
      const response = await fetch("/components/header.html");

      if (!response.ok) {
        throw new Error("Impossible de charger le header");
      }

      this.innerHTML = await response.text();
    } catch (error) {
      console.error("Erreur lors du chargement du header :", error);
    }
  }
}

customElements.define("digiflore-header", DigifloreHeader);

// ==========================================
// FOOTER DIGIFLORE
// ==========================================

class DigifloreFooter extends HTMLElement {
  async connectedCallback() {
    try {
      const response = await fetch("/components/footer.html");

      if (!response.ok) {
        throw new Error("Impossible de charger le footer");
      }

      this.innerHTML = await response.text();
    } catch (error) {
      console.error("Erreur lors du chargement du footer :", error);
    }
  }
}

customElements.define("digiflore-footer", DigifloreFooter);
