(function (global) {
  "use strict";

  function render(container, reference) {
    container.textContent = "";
    var text = String(reference || "");
    var expression = /\bhttps?:\/\/[^\s<>"']+/gi;
    var previousEnd = 0;
    var match;
    while ((match = expression.exec(text))) {
      container.appendChild(document.createTextNode(text.slice(previousEnd, match.index)));
      var parsed;
      try { parsed = new URL(match[0]); } catch (_error) { parsed = null; }
      if (parsed && (parsed.protocol === "https:" || parsed.protocol === "http:")) {
        var link = document.createElement("a");
        link.href = parsed.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Abrir fuente (" + parsed.hostname + ")";
        link.title = parsed.href;
        link.setAttribute("aria-label", "Abrir fuente en " + parsed.hostname + " (nueva pestaña)");
        container.appendChild(link);
      } else {
        container.appendChild(document.createTextNode(match[0]));
      }
      previousEnd = expression.lastIndex;
    }
    container.appendChild(document.createTextNode(text.slice(previousEnd)));
  }

  global.MedRepasoReferences = { render: render };
})(window);
