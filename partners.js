(function () {
  var style = document.createElement("style");
  style.textContent = `
    #partners-section {
      background: #0a0a0a;
      padding: 80px 24px;
      font-family: 'Inter', sans-serif;
      border-top: 1px solid rgba(255,255,255,0.08);
    }
    #partners-section .partners-inner {
      max-width: 1100px;
      margin: 0 auto;
    }
    #partners-section .partners-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: rgba(255,255,255,0.45);
      margin-bottom: 12px;
    }
    #partners-section .partners-heading {
      font-size: clamp(28px, 4vw, 42px);
      font-weight: 700;
      color: #ffffff;
      margin: 0 0 56px 0;
      line-height: 1.15;
    }
    #partners-section .partners-grid {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 32px 48px;
    }
    #partners-section .partner-card {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 28px 40px;
      border-radius: 16px;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      transition: border-color 0.25s, background 0.25s;
      min-width: 190px;
    }
    #partners-section .partner-card:hover {
      background: rgba(255,255,255,0.07);
      border-color: rgba(255,255,255,0.18);
    }
    #partners-section .partner-card img {
      height: 48px;
      width: auto;
      max-width: 160px;
      object-fit: contain;
      transition: filter 0.25s;
      display: block;
    }
    #partners-section .partner-card.logo-s img {
      height: 60px;
    }
  `;
  document.head.appendChild(style);

  function buildSection() {
    var section = document.createElement("section");
    section.id = "partners-section";
    section.innerHTML = `
      <div class="partners-inner">
        <p class="partners-label">Trusted by</p>
        <h2 class="partners-heading">Our Partners</h2>
        <div class="partners-grid">
          <div class="partner-card">
            <img src="/images/playmistic-logo.png" alt="Playmistic" />
          </div>
          <div class="partner-card logo-s">
            <img src="/images/sstreet-logo.png" alt="S Street" />
          </div>
          <div class="partner-card">
            <img src="/images/nordic-studio-logo.webp" alt="Nordic Studio" />
          </div>
        </div>
      </div>
    `;
    return section;
  }

  function inject() {
    if (document.getElementById("partners-section")) return;

    var footer = document.querySelector("footer");
    if (footer) {
      footer.parentNode.insertBefore(buildSection(), footer);
      return;
    }

    var root = document.getElementById("root");
    if (root && root.children.length) {
      root.appendChild(buildSection());
      return;
    }

    setTimeout(inject, 150);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(inject, 300); });
  } else {
    setTimeout(inject, 300);
  }
})();
