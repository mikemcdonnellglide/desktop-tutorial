/**
 * Glide Marketing — Content Brief Generator Embed Script
 *
 * Usage: Add this to your website:
 *
 *   <div id="glide-content-brief"></div>
 *   <script src="https://your-api-domain.com/embed.js"
 *           data-api="https://your-api-domain.com"></script>
 *
 * The widget will be loaded inside an iframe for style isolation.
 */
(function () {
  const script = document.currentScript;
  const apiUrl = script.getAttribute("data-api") || "";
  const targetId = script.getAttribute("data-target") || "glide-content-brief";
  const target = document.getElementById(targetId);

  if (!target) {
    console.error("[Glide CBG] Target element not found:", targetId);
    return;
  }

  const iframe = document.createElement("iframe");
  iframe.src = `${apiUrl}/index.html`;
  iframe.style.width = "100%";
  iframe.style.border = "none";
  iframe.style.borderRadius = "10px";
  iframe.style.overflow = "hidden";
  iframe.style.minHeight = "800px";
  iframe.setAttribute("title", "Content Brief Generator");
  iframe.setAttribute("loading", "lazy");

  // Auto-resize iframe to content height
  window.addEventListener("message", function (e) {
    if (e.data && e.data.type === "cbg-resize") {
      iframe.style.height = e.data.height + "px";
    }
  });

  // Pass the API URL into the iframe once loaded
  iframe.onload = function () {
    iframe.contentWindow.postMessage({ type: "cbg-init", apiUrl }, "*");
  };

  target.appendChild(iframe);
})();
