(() => {
  const archive = new URL("../homepage-archief.html", document.currentScript.src);
  const olderSections = new Set([
    "beginselen", "effectverkenner", "help-elkaar", "kennis", "meedenken", "nieuwsbrief",
    "onderzoek", "themas", "transparantie", "werkwijze", "voc-community-title", "voc-investigate-title",
  ]);
  const onArchive = location.pathname === archive.pathname;
  const currentSections = new Set(["opening", "stephan", "dossiers", "publieke-macht", "plato", "ontdek-plato"]);

  function routeOldSection() {
    if (!onArchive && olderSections.has(location.hash.slice(1))) {
      archive.search = location.search;
      archive.hash = location.hash;
      location.replace(archive.href);
    }
  }

  function focusInitialSection() {
    const id = location.hash.slice(1);
    if (!(onArchive ? olderSections : currentSections).has(id)) return;
    function scrollToSection() {
      const target = document.getElementById(id);
      if (!target) return false;
      target.scrollIntoView({ behavior: "instant" });
      return true;
    }
    if (scrollToSection()) return;
    const root = document.getElementById("root");
    if (!root) return;
    const observer = new MutationObserver(() => {
      if (scrollToSection()) observer.disconnect();
    });
    observer.observe(root, { childList: true, subtree: true });
  }

  routeOldSection();
  if (!onArchive) window.addEventListener("hashchange", routeOldSection);
  focusInitialSection();
})();
