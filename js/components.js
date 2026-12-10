/* ========================================
    components.js
    CLASSES permettant d'afficher 
    HEADER et FOOTER sans PHP ni NodeJS
   ======================================== */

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

      // Identifier la page actuelle
      const currentPath = window.location.pathname.replace(/\/$/, "") || "/";

      this.querySelectorAll(".nav-links a").forEach((link) => {
        const linkPath = new URL(link.href).pathname.replace(/\/$/, "") || "/";

        if (linkPath === currentPath) {
          link.classList.add("active");
          link.setAttribute("aria-current", "page");
        }
      });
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
