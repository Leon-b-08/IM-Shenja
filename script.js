/* ============================================================
   IM »SHENJA« — INTERAKTIONEN
   Navigation · Modal · Schreibmaschine · Mappen · Waage
   ============================================================ */

(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     QUELLDOKUMENTE — Metadaten
     Mapping: ID → { id, datum, beschreibung }
     --------------------------------------------------------- */
  const DOCS = {
    bstu_000003: {
      id: "BStU MfS — Blatt 000003",
      datum: "10.03.1981",
      caption: "Verpflichtungserklärung. Shenja verpflichtet sich handschriftlich, über alle ihr bekannten kriminellen und staatsfeindlichen Handlungen zu berichten — psychologische Bindung und juristisches Beweismittel zugleich."
    },
    bstu_000012: {
      id: "BStU MfS — Blatt 000012",
      datum: "OPK »Schlange«",
      caption: "Operative Personenkontrolle der Mutter. Sie versuchte über Mittelsmänner (Lind, Danitz), die Kinder in den Westen zu bringen — vom MfS systematisch vereitelt."
    },
    bstu_000013: {
      id: "BStU MfS — Blatt 000013",
      datum: "OPK »Schlange« · S. 2",
      caption: "Fortsetzung der Personenkontrolle. Die Akte dokumentiert die Schleusungs­versuche und die daraus resultierende Drucksituation für Ute."
    },
    bstu_000019: {
      id: "BStU MfS — Blatt 000019",
      datum: "OPK »Schlange« · Abschluss",
      caption: "Abschluss der OPK. Die Konstellation BRD-Mutter wird zum dauerhaften Druckmittel und Anknüpfungspunkt für die Anwerbung Utes."
    },
    bstu_000028: {
      id: "BStU MfS — Blatt 000028",
      datum: "13.10.1981",
      caption: "Bericht über Mitschülerinnen. Zwei EOS-Schülerinnen geraten ins Visier — eine wegen Kirchenkontakten, eine wegen Besuchen der Jungen Gemeinde."
    },
    bstu_000029: {
      id: "BStU MfS — Blatt 000029",
      datum: "13.10.1981 · S. 2",
      caption: "Fortsetzung des Berichts. Harmlose Freizeit­aktivitäten Jugendlicher werden detailliert als sicherheits­relevant protokolliert."
    },
    bstu_000030: {
      id: "BStU MfS — Blatt 000030",
      datum: "Delegierungsvorschlag",
      caption: "Delegierungsvorschlag aus dem schulischen Umfeld. Grundlage für die Kandidaten­auswahl: Leistungen, politisches Engagement, soziale Stellung."
    },
    bstu_000036: {
      id: "BStU MfS — Blatt 000036",
      datum: "Zeugnis / Gesamteinschätzung",
      caption: "Gesamteinschätzung der Schülerin. Fleiß, FDJ-Aktivität und Offenheit prägen das Profil — aus MfS-Sicht eine Idealkandidatin."
    },
    bstu_000038: {
      id: "BStU MfS — Blatt 000038",
      datum: "IM-Bericht »Thomas«",
      caption: "Ein bereits laufender IM liefert zusätzliche Einschätzungen über Ute. Die Recherche wird arbeitsteilig auf mehrere Quellen verteilt."
    },
    bstu_000039: {
      id: "BStU MfS — Blatt 000039",
      datum: "24.11.1980",
      caption: "Erstkontakt im Direktorenzimmer. Der Direktor bestellt Ute vor, verlässt dann den Raum — zwei MfS-Offiziere warten bereits."
    },
    bstu_000040: {
      id: "BStU MfS — Blatt 000040",
      datum: "Kontaktaufnahme · S. 2",
      caption: "Protokoll der ersten Aussprache. Ute wird auf das Gespräch zur Verschwiegenheit verpflichtet."
    },
    bstu_000041: {
      id: "BStU MfS — Blatt 000041",
      datum: "Folgetreffen",
      caption: "Vereinbarung des Folgetreffens — Jugendherberge in A-Dorf, 15:00 Uhr. Konspirative Treffpunkte werden etabliert."
    },
    bstu_000072: {
      id: "BStU MfS — Blatt 000072",
      datum: "Juni 1983",
      caption: "Einschätzung des Seminarleiters durch Shenja: karrieristisch, politisch unflexibel. Identifikation mit dem MfS-Auftrag wird in den Formulierungen sichtbar."
    },
    bstu_000082: {
      id: "BStU MfS — Blatt I/000082",
      datum: "Trefftätigkeit 1981",
      caption: "Neun dokumentierte Treffen mit Major Menzel — mündlich und schriftlich, in Pkws und konspirativen Wohnungen. Berichterstattung gilt als »zuverlässig und auftragsgemäß«."
    },
    bstu_000084: {
      id: "BStU MfS — Blatt 000084",
      datum: "Dresden",
      caption: "Misslungene Kontaktaufnahmen in Dresden. Nach dem Umzug erscheint Shenja nicht zu zwei vereinbarten Treffen — passiver Widerstand ohne offene Konfrontation."
    },
    bstu_000088: {
      id: "BStU MfS — Blatt 000088",
      datum: "Kontaktbrief Harnack",
      caption: "Schreiben des Führungsoffiziers Harnack. Versuch, den Kontakt nach dem Umzug wieder herzustellen."
    },
    bstu_000091: {
      id: "BStU MfS — Blatt 000091",
      datum: "Antwortbrief Shenja",
      caption: "Shenjas Antwortbrief. Sie gibt vor, von keinen Kontaktversuchen zu wissen: »Wann? Wo? Wie wurde versucht, Kontakt aufzunehmen?« — strategisches Ausweichen."
    },
    bstu_000101: {
      id: "BStU MfS — Blatt II/000101",
      datum: "Treffbericht · privat",
      caption: "Shenja lebt mit einem Lehrer zusammen, hat ein Kleinkind. Sie musste dem Partner von den Treffen erzählen — selbst dieses Privatdetail fließt in die Akte."
    },
    bstu_000196: {
      id: "BStU MfS — Blatt II/000196",
      datum: "07.11.1986",
      caption: "Letzter Treffbericht. Heirat mit hauptamtlichem MfS-Mitarbeiter beendet die IM-Tätigkeit. Reaktion: »leicht deprimiert und sehr überrascht«."
    },
    bstu_000197: {
      id: "BStU MfS — Blatt II/000197",
      datum: "07.11.1986 · S. 2",
      caption: "Abschluss-Vermerk. Nach knapp sechs Jahren endet die operative Nutzung der inoffiziellen Mitarbeiterin »Shenja«."
    }
  };

  /* ---------------------------------------------------------
     1. KAPITEL-NAVIGATION
     --------------------------------------------------------- */
  const tabs = document.querySelectorAll(".tab");
  const chapters = document.querySelectorAll(".chapter");

  function showChapter(id) {
    chapters.forEach(ch => ch.classList.toggle("active", ch.id === id));
    tabs.forEach(t => t.classList.toggle("active", t.dataset.target === id));
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });

    // Kapitel-spezifische Effekte
    if (id === "chapter-1") runTypewriterTitle();
    if (id === "chapter-6") runTypewriterClosing();
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => showChapter(tab.dataset.target));
  });

  // Pfeiltasten ↔ Kapitel
  document.addEventListener("keydown", e => {
    if (e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const list = Array.from(tabs);
      const current = list.findIndex(t => t.classList.contains("active"));
      const next = e.key === "ArrowRight"
        ? Math.min(list.length - 1, current + 1)
        : Math.max(0, current - 1);
      if (next !== current) showChapter(list[next].dataset.target);
    }
  });

  /* ---------------------------------------------------------
     2. SCHREIBMASCHINEN-EFFEKT (wiederverwendbar)
     --------------------------------------------------------- */
  function typewrite(el, text, speed = 38, done) {
    if (reducedMotion) {
      el.textContent = text;
      if (done) done();
      return;
    }
    el.textContent = "";
    el.classList.add("typewriter");
    let i = 0;
    const tick = () => {
      if (i >= text.length) {
        el.classList.remove("typewriter");
        if (done) done();
        return;
      }
      el.textContent += text.charAt(i++);
      // Längere Pause bei Satzzeichen
      const ch = text.charAt(i - 1);
      const delay = ".,;:!?".includes(ch) ? speed * 6 : speed;
      setTimeout(tick, delay);
    };
    tick();
  }

  function runTypewriterTitle() {
    const lines = document.querySelectorAll(".title-line");
    if (!lines.length) return;
    // Reset
    lines.forEach(l => { l.textContent = ""; l.classList.remove("typewriter"); });

    let idx = 0;
    const next = () => {
      if (idx >= lines.length) return;
      const el = lines[idx];
      const text = el.dataset.type || "";
      typewrite(el, text, 55, () => {
        idx++;
        setTimeout(next, 240);
      });
    };
    next();
  }

  function runTypewriterClosing() {
    const el = document.querySelector(".closing__text");
    if (!el) return;
    const text = el.dataset.type || "";
    // Nur einmal animieren
    if (el.dataset.done === "1") { el.textContent = text; return; }
    typewrite(el, text, 26, () => { el.dataset.done = "1"; });
  }

  // Initialer Lauf für Kapitel 1
  runTypewriterTitle();

  /* ---------------------------------------------------------
     3. MODAL-SYSTEM (Quelldokumente)
     --------------------------------------------------------- */
  const modal     = document.getElementById("modal");
  const modalImg  = document.getElementById("modal-img");
  const modalId   = document.getElementById("modal-id");
  const modalDate = document.getElementById("modal-date");
  const modalCap  = document.getElementById("modal-caption");

  function openDoc(docKey) {
    const meta = DOCS[docKey];
    if (!meta) return;
    modalImg.src = `docs/${docKey}.jpg`;
    modalImg.alt = `Originaldokument ${meta.id}`;
    modalId.textContent   = meta.id;
    modalDate.textContent = meta.datum;
    modalCap.textContent  = meta.caption;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeDoc() {
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // Fallback für nicht geladene Bilder → vergilbtes Papier mit Hinweis
  modalImg.addEventListener("error", () => {
    modalImg.removeAttribute("src");
    modalImg.alt = "(Originaldokument folgt — bitte Datei in /docs/ ablegen)";
  });

  modal.querySelectorAll("[data-close]").forEach(el => {
    el.addEventListener("click", closeDoc);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") closeDoc();
  });

  // Alle Elemente mit data-doc → Modal öffnen
  document.querySelectorAll("[data-doc]").forEach(el => {
    el.addEventListener("click", e => {
      // Innerhalb der Mappen: Klick auf CTA-Bereich öffnet Modal,
      // sonst nur aufklappen.
      if (el.classList.contains("folder")) return; // separat behandelt
      e.stopPropagation();
      openDoc(el.dataset.doc);
    });
  });

  /* ---------------------------------------------------------
     4. MAPPEN AUFKLAPPEN (Kapitel 4)
     Erster Klick: aufklappen. Zweiter Klick: Modal öffnen.
     --------------------------------------------------------- */
  document.querySelectorAll(".folder").forEach(folder => {
    folder.addEventListener("click", () => {
      const open = folder.getAttribute("aria-expanded") === "true";
      if (!open) {
        // Andere Mappen schließen
        document.querySelectorAll(".folder").forEach(f => f.setAttribute("aria-expanded", "false"));
        folder.setAttribute("aria-expanded", "true");
      } else {
        // Beim erneuten Klick auf geöffnete Mappe → Modal
        openDoc(folder.dataset.doc);
      }
    });
  });

  /* ---------------------------------------------------------
     5. INTERAKTIVE WAAGE — Argumente verschieben
     --------------------------------------------------------- */
  const ARGUMENTS = [
    { id: "a1",  text: "Bei der Anwerbung 16 Jahre alt" },
    { id: "a2",  text: "Aufgewachsen im staatlichen Kinderheim" },
    { id: "a3",  text: "Mutter in der BRD — vom MfS als Druckmittel genutzt" },
    { id: "a4",  text: "EOS-Platz und Studium hängen vom Staat ab" },
    { id: "a5",  text: "Erstgespräch ohne Erwachsenen ihres Vertrauens" },
    { id: "a6",  text: "Erfahrene MfS-Offiziere gegenüber einer 16-Jährigen" },
    { id: "a7",  text: "Berichtet über Mitschülerinnen wegen Kirchenkontakten" },
    { id: "a8",  text: "Charakterisiert ihren Dozenten detailliert und negativ" },
    { id: "a9",  text: "Setzt die Tätigkeit über knapp 6 Jahre fort" },
    { id: "a10", text: "Liefert Eigeninitiative in Berichten ohne Auftrag" },
    { id: "a11", text: "Reagiert auf das Ende der Tätigkeit »leicht deprimiert«" },
    { id: "a12", text: "Schreibt einen taktischen Ausweich-Brief an Harnack" }
  ];

  const state = {};
  ARGUMENTS.forEach(a => state[a.id] = "pool");

  const poolList   = document.getElementById("pool-list");
  const opferList  = document.getElementById("list-opfer");
  const taeterList = document.getElementById("list-taeter");
  const countOpfer  = document.getElementById("count-opfer");
  const countTaeter = document.getElementById("count-taeter");
  const beam        = document.getElementById("beam");
  const pointer     = document.getElementById("bar-pointer");
  const verdictText = document.getElementById("verdict-text");
  const resetBtn    = document.getElementById("verdict-reset");

  function makeBlock(arg) {
    const li = document.createElement("div");
    li.className = "block";
    li.dataset.id = arg.id;
    li.draggable = true;

    const text = document.createElement("span");
    text.className = "block__text";
    text.textContent = arg.text;
    li.appendChild(text);

    const actions = document.createElement("div");
    actions.className = "block__actions";

    if (state[arg.id] === "pool") {
      // Im Pool: zwei Pfeile
      const toOpfer = document.createElement("button");
      toOpfer.type = "button";
      toOpfer.className = "block__btn block__btn--l";
      toOpfer.innerHTML = "◀";
      toOpfer.title = "Auf Opfer-Schale legen";
      toOpfer.addEventListener("click", e => { e.stopPropagation(); move(arg.id, "opfer"); });
      actions.appendChild(toOpfer);

      const toTaeter = document.createElement("button");
      toTaeter.type = "button";
      toTaeter.className = "block__btn block__btn--r";
      toTaeter.innerHTML = "▶";
      toTaeter.title = "Auf Täterin-Schale legen";
      toTaeter.addEventListener("click", e => { e.stopPropagation(); move(arg.id, "taeter"); });
      actions.appendChild(toTaeter);
    } else {
      // Auf einer Schale: zurück-Button
      const back = document.createElement("button");
      back.type = "button";
      back.className = "block__btn block__btn--back";
      back.innerHTML = "↩";
      back.title = "Zurück in den Pool";
      back.addEventListener("click", e => { e.stopPropagation(); move(arg.id, "pool"); });
      actions.appendChild(back);
    }

    li.appendChild(actions);

    // Drag-and-Drop
    li.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", arg.id);
      e.dataTransfer.effectAllowed = "move";
      li.classList.add("dragging");
    });
    li.addEventListener("dragend", () => li.classList.remove("dragging"));

    return li;
  }

  function render() {
    if (!poolList) return;
    poolList.innerHTML   = "";
    opferList.innerHTML  = "";
    taeterList.innerHTML = "";

    ARGUMENTS.forEach(arg => {
      const target =
        state[arg.id] === "opfer"  ? opferList  :
        state[arg.id] === "taeter" ? taeterList : poolList;
      target.appendChild(makeBlock(arg));
    });

    update();
  }

  function update() {
    const o = Object.values(state).filter(v => v === "opfer").length;
    const t = Object.values(state).filter(v => v === "taeter").length;
    countOpfer.textContent  = o;
    countTaeter.textContent = t;

    // Waage neigen: max ±10deg
    const diff = t - o;
    const tilt = Math.max(-10, Math.min(10, diff * 1.8));
    beam.style.transform = `rotate(${tilt}deg)`;

    // Pointer 0–100% (0 = ganz Opfer, 100 = ganz Täterin)
    const maxBlocks = ARGUMENTS.length;
    const total = o + t;
    const ratio = total === 0 ? 0 : (t - o) / Math.max(maxBlocks, 1);
    const percent = 50 + ratio * 50;
    pointer.style.left = `${percent}%`;

    // Urteilstext
    let text;
    if (total === 0) {
      text = "Lege Argumente auf die Waage, um dein Urteil zu bilden.";
    } else if (o === t) {
      text = `Ausgeglichen — beide Seiten wiegen gleich schwer (${o} gegen ${t}).`;
    } else if (o > t) {
      const strength = (o - t) >= 4 ? "deutlich " : "";
      text = `Dein Urteil tendiert ${strength}zu OPFER (${o} gegen ${t}).`;
    } else {
      const strength = (t - o) >= 4 ? "deutlich " : "";
      text = `Dein Urteil tendiert ${strength}zu TÄTERIN (${o} gegen ${t}).`;
    }
    if (total === ARGUMENTS.length) {
      text += " — Alle Argumente sind verteilt.";
    }
    verdictText.textContent = text;
  }

  function move(id, target) {
    state[id] = target;
    render();
  }

  // Drop-Zonen
  function setupDropZone(el) {
    if (!el) return;
    el.addEventListener("dragover", e => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      el.classList.add("drop-active");
    });
    el.addEventListener("dragleave", () => el.classList.remove("drop-active"));
    el.addEventListener("drop", e => {
      e.preventDefault();
      el.classList.remove("drop-active");
      const id = e.dataTransfer.getData("text/plain");
      if (id && state[id] !== undefined) move(id, el.dataset.drop);
    });
  }
  setupDropZone(poolList);
  setupDropZone(opferList);
  setupDropZone(taeterList);
  // Auch die Pans selbst als Drop-Targets (großzügigere Trefferfläche)
  document.querySelectorAll(".pan").forEach(pan => {
    pan.addEventListener("dragover", e => {
      e.preventDefault();
      pan.classList.add("drop-active");
    });
    pan.addEventListener("dragleave", () => pan.classList.remove("drop-active"));
    pan.addEventListener("drop", e => {
      e.preventDefault();
      pan.classList.remove("drop-active");
      const id = e.dataTransfer.getData("text/plain");
      if (id && state[id] !== undefined) move(id, pan.dataset.side);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      ARGUMENTS.forEach(a => state[a.id] = "pool");
      render();
    });
  }

  render();

  /* ---------------------------------------------------------
     6. SANFTES EINBLENDEN BEIM KAPITEL-WECHSEL
     --------------------------------------------------------- */
  if (!reducedMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
      });
    }, { threshold: .15 });
    document.querySelectorAll(".timeline__item, .act, .folder, .link, .key, .pan")
      .forEach(el => observer.observe(el));
  }

})();
