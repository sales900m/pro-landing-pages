window.PRICES = {
  "live-wallpaper-vault":   { amount: "6.99",   item: "Lifetime Live Wallpaper Vault - 4K Phone Desktop Tablet" },
  "kids-interactive-books": { amount: "9.99",   item: "Kids Interactive Learning Books Bundle" },
  "kids-story-books":       { amount: "12.99",  item: "Printable Illustrated Kids Story Books Bundle" },
  "recipes-diet-books":     { amount: "14.99",  item: "Global Recipes Diet and Healthy Food Books Package" },
  "planners-journals":      { amount: "11.99",  item: "Complete Planners and Journals Package" },
  "ai-prompts-pack":        { amount: "19.99",  item: "AI Prompts Pack - Image and Trending Video Prompts" },
  "wall-art-vault":         { amount: "9.99",   item: "Lifetime Wall Art Designs Vault" },
  "clipart-vault":          { amount: "9.99",   item: "Lifetime Clipart Designs Vault" },
  "custom-live-wallpaper":  { amount: "14.99",  item: "Custom Live Wallpaper Service" },
  "seo-service":            { amount: "746.40", sar: "2,799", sarWas: "7,000", item: "Complete SEO Service - 2799 SAR package" },
  "seo-audit-report":       { amount: "66.67",  sar: "250",   item: "SEO Audit Report - 250 SAR" },
  "backlink-service":       { amount: "239.73", sar: "899",   sarWas: "3,000", item: "Complete Backlink Service - 899 SAR package" },
  "backlink-report":        { amount: "40.00",  sar: "150",   item: "Backlink Report - 150 SAR" },
  "app-development":        { amount: "199.00", item: "App Development Booking Deposit (from 999 USD total)" },
  "wordpress-website":      { amount: "299.00", item: "Complete WordPress Website Service" },
  "whatsapp-github-store":  { amount: "149.00", item: "WhatsApp Ordering Website on GitHub Hosting" },
  "ebook-creation":         { amount: "199.00", item: "Complete Printable Ebook Creation - 50 Pages" },
  "branding-identity":      { amount: "249.00", item: "Restaurant Store Branding and Full Identity" }
};
window.PAYPAL_BUSINESS = "sales700m@gmail.com";
window.CONTACT_EMAIL = "sales700m@gmail.com";
(function () {
  function apply() {
    document.querySelectorAll("[data-price]").forEach(function (el) {
      var p = window.PRICES[el.getAttribute("data-price")];
      if (p) el.textContent = "$" + p.amount;
    });
    document.querySelectorAll("[data-price-sar]").forEach(function (el) {
      var p = window.PRICES[el.getAttribute("data-price-sar")];
      if (p && p.sar) el.textContent = p.sar;
    });
    document.querySelectorAll("[data-price-sar-was]").forEach(function (el) {
      var p = window.PRICES[el.getAttribute("data-price-sar-was")];
      if (p && p.sarWas) el.textContent = p.sarWas;
    });
    document.querySelectorAll("form[data-paypal]").forEach(function (f) {
      var p = window.PRICES[f.getAttribute("data-paypal")];
      if (!p) return;
      var set = function (n, v) { var i = f.querySelector('input[name="' + n + '"]'); if (i) i.value = v; };
      set("business", window.PAYPAL_BUSINESS);
      set("amount", p.amount);
      set("item_name", p.item);
      set("currency_code", "USD");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
