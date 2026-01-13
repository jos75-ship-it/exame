(() => {
  const pill = document.getElementById("datePill");
  if (!pill) return;

  const d = new Date();
  try {
    const fmt = new Intl.DateTimeFormat("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
    });
    pill.textContent = fmt.format(d);
  } catch {
    pill.textContent = d.toLocaleDateString("pt-BR");
  }
})();
