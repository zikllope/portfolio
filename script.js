/* Portfolio BTS SIO SISR — Mathias Alcide */

const LOGO = "assets/logo-toit-et-joie.png";

const E5 = {
  pat: "Gérer le patrimoine informatique",
  inc: "Répondre aux incidents et aux demandes d'assistance",
  web: "Développer la présence en ligne",
  prj: "Travailler en mode projet",
  srv: "Mettre à disposition un service informatique",
  dev: "Organiser son développement professionnel"
};

const MODALS = {
  company: {
    company: true,
    title: "Toit et Joie – Poste Habitat",
    logo: LOGO,
    badge: "Stage de première année · 01/06/2026 au 03/07/2026",
    context: "Stage de 5 semaines à temps plein au sein du pôle informatique, en collaboration avec l'équipe Support utilisateur (N1/N2) puis l'équipe Réseau & Systèmes. Outils rencontrés : Active Directory, RSAT, Windows 11 Pro, FreshService, MDM, ToIP 3CX, pare-feu.",
    missions: [
      "Déploiement du softphone 3CX et installation réseau du nouveau service CRC",
      "Administration Windows 11, RSAT, Active Directory et dépannage BitLocker",
      "Participation à la campagne de sensibilisation au phishing (filtrage, Microsoft 365)"
    ],
    skills: [E5.pat, E5.inc, E5.prj, E5.srv, E5.dev]
  },
  "stage-3cx": {
    title: "Déploiement de la téléphonie ToIP 3CX & aménagement réseau CRC",
    badge: "Stage (Entreprise)",
    desc: "Participation à la transition vers la téléphonie sur IP (softphone 3CX) pour remplacer les téléphones fixes, puis installation réseau complète du nouveau service CRC (Centre de Relation Client).",
    tech: ["ToIP 3CX", "Switching RJ45", "Brassage réseau", "Service CRC", "FreshService"],
    missions: [
      "Activer et raccorder les prises RJ45 au niveau des switchs de brassage",
      "Installer et configurer le client 3CX sur les postes",
      "Résoudre les incidents : micro bloqué, flux audio dans les casques, notifications en arrière-plan",
      "Rédiger la procédure interne et le guide utilisateur, former le personnel d'accueil",
      "Installer les postes du CRC : câblage, branchements, vérification de la connectivité, déploiement des logiciels"
    ],
    skills: [E5.pat, E5.inc, E5.prj, E5.srv]
  },
  "stage-mdm": {
    title: "Lancement de l'enrôlement d'une flotte de 60 iPhone (MDM & VPP)",
    badge: "Stage (Entreprise)",
    desc: "Début d'une campagne terminée en deuxième année : préparation, enrôlement et profils de sécurité pour 60 smartphones Apple d'entreprise, avec diagnostic d'un incident empêchant l'installation des applications professionnelles.",
    tech: ["MDM", "Apple VPP", "Microsoft Authenticator", "MFA", "Flotte mobile"],
    missions: [
      "Attribuer les profils MDM et les licences VPP aux téléphones",
      "Diagnostiquer l'absence d'Outlook et Edge : rupture de synchronisation de la licence VPP, puis rétablir les flux",
      "Déployer l'authentification multifacteur via Microsoft Authenticator",
      "Mettre à jour la base de données de suivi de la flotte"
    ],
    skills: [E5.pat, E5.inc, E5.srv, E5.dev]
  },
  "stage-win": {
    title: "Administration Windows 11, RSAT, Active Directory & dépannage BitLocker",
    badge: "Stage (Entreprise)",
    desc: "Enrôlement de postes Windows 11 Pro au domaine Active Directory et dépannage d'un poste bloqué par le chiffrement BitLocker.",
    tech: ["Windows 11 Pro", "Active Directory", "RSAT", "GPO", "BitLocker", "FreshService"],
    missions: [
      "Intégrer les postes au domaine via RSAT et appliquer les GPO",
      "Rédiger et mettre à jour la procédure d'enrôlement interne",
      "Créer un média Windows 11 bootable, réinstaller depuis le serveur de déploiement et réintégrer le poste au domaine",
      "Diagnostiquer le parc Lenovo et gérer les retours sous garantie via FreshService"
    ],
    skills: [E5.pat, E5.inc, E5.srv]
  },
  "stage-phishing": {
    title: "Cybersécurité opérationnelle & campagne anti-phishing",
    badge: "Stage (Entreprise)",
    desc: "Participation à la campagne de sensibilisation à l'ingénierie sociale menée avec un prestataire.",
    tech: ["Pare-feu", "Microsoft 365 / Exchange Online", "Filtrage de flux", "Anti-phishing"],
    missions: [
      "Paramétrer les règles de filtrage du pare-feu pour autoriser les flux de test",
      "Whitelister les domaines de simulation sur les passerelles de messagerie Microsoft 365",
      "Suivre les remontées d'incidents et sensibiliser les collaborateurs"
    ],
    skills: [E5.pat, E5.dev]
  },
  "s2-sup": {
    title: "Script de supervision réseau",
    badge: "Stage 2e année · 16/11/2026 au 18/12/2026",
    desc: "Développement d’un script qui teste en continu des équipements et services, alerte et journalise.",
    tech: ["PowerShell", "Python", "Ping", "Automatisation"],
    missions: ["Écrire avec l’aide de l’IA, et comprendre, des scripts en PowerShell et en Python", "Surveiller en continu routeur, switchs, serveurs, DNS et accès Internet", "Afficher une notification après 4 délais dépassés consécutifs", "Enregistrer les événements dans un fichier texte", "Faciliter l’analyse des interruptions réseau"],
    skills: [E5.pat, E5.inc]
  },
  "s2-ana": {
    title: "Analyse des interruptions réseau",
    badge: "Stage 2e année · 16/11/2026 au 18/12/2026",
    desc: "Participation à la recherche de l’origine de coupures affectant les communications et certaines applications du service client.",
    tech: ["Wireshark", "Diagnostic", "Tests réseau"],
    missions: ["Participer à la recherche de l’origine des interruptions", "Réaliser des tests réseau et analyser des captures Wireshark", "Collecter des éléments pour distinguer une cause interne d’une cause chez un prestataire", "Fournir aux intervenants des éléments techniques ; la solution n’était pas trouvée à la fin du stage"],
    skills: [E5.inc]
  },
  "s2-mig": {
    title: "Participation à une migration entre data centers",
    badge: "Stage 2e année · 16/11/2026 au 18/12/2026",
    desc: "Tests, vérifications et observation d’une migration, avec maintien de l’accès aux services.",
    tech: ["DNS", "VPN", "Continuité de service"],
    missions: ["Préparer et tester sur un poste la bascule vers un autre DNS, puis les consignes aux utilisateurs", "Tester le réseau et la résolution DNS", "Tester les connexions VPN, y compris via Wi-Fi comme solution temporaire", "Vérifier que les collaborateurs, sur site ou à distance, pouvaient continuer à travailler", "Transmettre les consignes pour maintenir l’accès aux services"],
    skills: [E5.pat, E5.prj, E5.srv]
  },
  "s2-iph": {
    title: "Préparation d’iPhone et support informatique",
    badge: "Stage 2e année · 16/11/2026 au 18/12/2026",
    desc: "Préparation d’environ 60 iPhone et interventions de support sur les postes.",
    tech: ["iPhone", "Support", "SAV HP"],
    missions: ["Terminer la campagne des 60 iPhone : mises à jour iOS, configuration, remise", "Contacter les collaborateurs et planifier les remises", "Récupérer et réinitialiser les anciens appareils", "Préparer des iPhone 16e pour des collaborateurs internes", "Remplacer un téléphone défaillant et réinitialiser l’ancien", "Diagnostiquer des postes et demander des interventions sous garantie au SAV HP"],
    skills: [E5.pat, E5.inc, E5.srv]
  },
  "proj-rag": {
    title: "Moteur RAG local",
    badge: "Personnel",
    desc: "Une IA qui répond à partir de mes propres documents, sans les envoyer dans le cloud.",
    tech: ["RAG", "ChromaDB", "BGE-M3", "Reranker"],
    missions: ["Vectoriser les documents avec BGE-M3 et les stocker dans ChromaDB", "Retrouver les passages proches puis les reclasser avec un reranker", "Répondre « Information absente des documents » si rien n’est pertinent"],
    skills: ["RAG", "ChromaDB", "BGE-M3", "Reranker"]
  },
  "proj-api": {
    title: "API IA avec FastAPI",
    badge: "Personnel",
    desc: "L’interface qui permet d’interroger mon système d’IA locale depuis une autre application.",
    tech: ["Python", "FastAPI", "Docker"],
    missions: ["Exposer le moteur RAG par une API FastAPI", "Exécuter l’API dans un conteneur Docker", "Relier l’API à Ollama sur la même machine"],
    skills: ["Python", "FastAPI", "Docker"]
  },
  "proj-agents": {
    title: "Orchestration d’agents IA avec Hermes",
    badge: "Personnel",
    desc: "Organisation d’agents IA avec Hermes, en complément de mes modèles locaux.",
    tech: ["Agents IA", "Hermes", "LLM"],
    missions: ["Orchestrer des agents IA avec Hermes"],
    skills: ["Agents IA", "Hermes", "LLM"]
  },
  "proj-llm": {
    title: "Plateforme de modèles LLM locaux",
    badge: "Personnel",
    desc: "Des modèles de langage hébergés chez moi avec Ollama.",
    tech: ["Ollama", "LLM", "Linux"],
    missions: ["Héberger des modèles avec Ollama", "Utiliser qwen2.5-coder:7b, deepseek-r1:8b, dolphin-mistral:7b et bge-m3", "Adapter le choix des modèles aux ressources de la machine"],
    skills: ["Ollama", "LLM", "Linux"]
  },
  "proj-homelab": {
    title: "Infrastructure du homelab",
    badge: "Personnel",
    desc: "Deux anciennes tours remises en état sous Linux, qui hébergent mes services d’IA.",
    tech: ["Debian / Ubuntu", "Docker Compose", "UFW", "SSH"],
    missions: ["Remettre en état deux tours et installer Linux", "Déployer les services avec Docker Compose", "Sécuriser l’accès (pare-feu UFW, SSH)", "Documenter et maintenir les services"],
    skills: ["Debian / Ubuntu", "Docker Compose", "UFW", "SSH"]
  },
  "proj-jarvis": {
    title: "Projet Jarvis",
    badge: "Personnel",
    desc: "Projet personnel autour de l’intelligence artificielle.",
    tech: ["IA", "Projet personnel"],
    missions: ["Présentation détaillée à venir"],
    skills: ["IA", "Projet personnel"]
  },
  "proj-veille": {
    title: "Veille technologique automatisée",
    badge: "Personnel",
    desc: "Collecte, tri et publication quotidienne d’articles depuis des flux RSS.",
    tech: ["Python", "RSS", "GitHub Actions"],
    missions: ["Lire les flux et normaliser les dates", "Filtrer et classer les articles par axe", "Archiver et publier automatiquement chaque jour"],
    skills: ["Python", "RSS", "GitHub Actions"]
  },
  "proj-supervision": {
    title: "Script de supervision réseau",
    badge: "Stage 2e année",
    desc: "Ping en continu, alerte après plusieurs échecs et journal des coupures.",
    tech: ["PowerShell", "Python", "Réseau"],
    missions: ["Écrire avec l’aide de l’IA, et comprendre, des scripts de supervision", "Alerter après 4 délais dépassés consécutifs", "Enregistrer les événements dans un fichier texte"],
    skills: ["PowerShell", "Python", "Réseau"]
  },
  "proj-portfolio": {
    title: "Portfolio web personnel",
    badge: "Personnel",
    desc: "Ce site : mes stages, mes projets, mon tableau E5 et ma veille.",
    tech: ["HTML / CSS", "JavaScript", "GitHub Pages"],
    missions: ["Concevoir et faire évoluer le site", "Le publier avec GitHub Pages", "Y afficher la veille mise à jour chaque jour"],
    skills: ["HTML / CSS", "JavaScript", "GitHub Pages"]
  },
  "proj-tp": {
    title: "Travaux pratiques BTS SIO",
    badge: "Formation BTS",
    desc: "Windows Server, serveur d’IA sécurisé, PowerShell, réseau, GLPI et cybersécurité.",
    tech: ["Windows Server", "Linux", "Réseau", "Cybersécurité"],
    missions: ["Maquette Windows Server 2025 : AD DS, DNS, DHCP, serveur de fichiers", "Serveur d’IA sécurisé : SSH par clé, Ollama, plan d’adressage par VLAN", "Script PowerShell de création de comptes Active Directory depuis un CSV", "VLAN, trunking 802.1Q et routage inter-VLAN sous Cisco Packet Tracer", "Installation de GLPI sous Debian", "Conception d’une architecture PKI et DMZ"],
    skills: ["Windows Server", "Linux", "Réseau", "Cybersécurité"]
  }
};

(function initModals() {
  const modal = document.getElementById("modal");
  const body = document.getElementById("modal-body");
  const panel = modal.querySelector(".modal-panel");
  let last = null;

  const el = (t, c, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x) e.textContent = x;
    return e;
  };

  const block = (title, items, cls) => {
    const s = el("div", "modal-block");
    s.appendChild(el("h4", "", title));
    const u = el("ul", cls || "modal-list");
    items.forEach((i) => u.appendChild(el("li", "", i)));
    s.appendChild(u);
    return s;
  };

  function render(d, src) {
    body.textContent = "";
    if (src && !d.company) {
      const hero = el("div", "modal-hero");
      const hi = el("img");
      hi.src = src;
      hi.alt = "";
      hero.appendChild(hi);
      body.appendChild(hero);
    }
    if (d.company) {
      const h = el("div", "modal-company");
      const im = el("img");
      im.src = d.logo;
      im.alt = "Logo " + d.title;
      im.width = 120;
      im.height = 80;
      h.appendChild(im);
      body.appendChild(h);
    }
    body.appendChild(el("span", "modal-badge", d.badge));
    const t = el("h3", "modal-title", d.title);
    t.id = "modal-title";
    body.appendChild(t);
    const intro = d.company
      ? block("Contexte du stage", [d.context], "modal-list plain")
      : block("Description", [d.desc], "modal-list plain");
    body.appendChild(intro);
    if (d.tech) {
      const s = el("div", "modal-block");
      s.appendChild(el("h4", "", "Technologies utilisées"));
      const r = el("div", "tags-row");
      d.tech.forEach((x) => r.appendChild(el("span", "tag", x)));
      s.appendChild(r);
      body.appendChild(s);
    }
    body.appendChild(block("Missions réalisées", d.missions));
    (d.sections || []).forEach((sec) => {
      const b = el("div", "modal-block");
      b.appendChild(el("h4", "", sec.title));
      if (sec.text) b.appendChild(el("p", "modal-text", sec.text));
      if (sec.diagram) b.appendChild(el("pre", "modal-diagram", sec.diagram));
      if (sec.items) { const u = el(sec.ordered ? "ol" : "ul", "modal-list"); sec.items.forEach((i) => u.appendChild(el("li", "", i))); b.appendChild(u); }
      body.appendChild(b);
    });
    body.appendChild(block(d.company ? "Compétences acquises" : "Compétences développées", d.skills));
  }

  function open(id, trigger) {
    const d = MODALS[id];
    if (!d) return;
    last = trigger;
    const mi = trigger && trigger.querySelector ? trigger.querySelector(".pcard-media img") : null;
    render(d, mi ? mi.src : null);
    if (trigger && trigger.getBoundingClientRect) {
      const r = trigger.getBoundingClientRect();
      const p = panel.getBoundingClientRect();
      panel.style.transformOrigin = (r.left + r.width / 2 - p.left) + "px " + (r.top + r.height / 2 - p.top) + "px";
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    body.parentElement.scrollTop = 0;
    panel.focus({ preventScroll: true });
  }

  function close() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (last) last.focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-modal]").forEach((c) => {
    c.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      open(c.dataset.modal, c);
    });
    c.addEventListener("keydown", (e) => {
      if (c.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        open(c.dataset.modal, c);
      }
    });
  });

  modal.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", close));

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      const f = [...panel.querySelectorAll("button,a[href]")];
      if (!f.length) {
        e.preventDefault();
        return;
      }
      const a = document.activeElement;
      const first = f[0];
      const lastEl = f[f.length - 1];
      if (e.shiftKey && (a === first || a === panel)) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && a === lastEl) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();

function formatVeilleDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

function renderVeilleArticles(articles, targetId = "veille-articles") {
  const container = document.getElementById(targetId);
  if (!container) return;
  container.innerHTML = "";

  articles.forEach((art) => {
    const card = document.createElement("div");
    card.className = "veille-card";
    card.setAttribute("data-category", art.category);

    const header = document.createElement("div");
    header.className = "v-date";
    const dateLabel = formatVeilleDate(art.date);
    header.textContent = dateLabel ? `${dateLabel} · ${art.source}` : `${art.source} · ${art.category}`;

    const h4 = document.createElement("h4");
    const link = document.createElement("a");
    link.href = art.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = art.title;
    h4.appendChild(link);

    const p = document.createElement("p");
    p.textContent = art.summary;

    const tagsRow = document.createElement("div");
    tagsRow.className = "tags-row";
    if (Array.isArray(art.tags)) {
      art.tags.forEach((t) => {
        const tagSpan = document.createElement("span");
        tagSpan.className = "tag";
        tagSpan.textContent = t;
        tagsRow.appendChild(tagSpan);
      });
    }

    card.appendChild(header);
    card.appendChild(h4);
    card.appendChild(p);
    card.appendChild(tagsRow);
    container.appendChild(card);
  });
}

const VEILLE_VISIBLE = 6;
let veilleArticles = [];
let veilleCategorie = "all";
let veilleTout = false;

function afficherVeille() {
  if (!veilleArticles.length) return;
  const liste = veilleArticles.filter((a) => veilleCategorie === "all" || a.category === veilleCategorie);
  renderVeilleArticles(veilleTout ? liste : liste.slice(0, VEILLE_VISIBLE));
  const bouton = document.getElementById("veille-more");
  bouton.hidden = liste.length <= VEILLE_VISIBLE;
  bouton.textContent = veilleTout ? "Réduire la liste" : `Voir tous les articles (${liste.length})`;
}

function filterVeille(category) {
  veilleCategorie = category;
  veilleTout = false;
  document.querySelectorAll("[data-veille-filter]").forEach((btn) => {
    const active = btn.getAttribute("data-veille-filter") === category;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  afficherVeille();
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-veille-filter]").forEach((btn) => {
    btn.addEventListener("click", () => filterVeille(btn.getAttribute("data-veille-filter")));
  });
  document.getElementById("veille-more").addEventListener("click", () => {
    veilleTout = !veilleTout;
    afficherVeille();
    if (!veilleTout) document.getElementById("veille-articles").scrollIntoView({ block: "nearest" });
  });

  fetch("veille_archive.json")
    .then((res) => {
      if (!res.ok) throw new Error("Fichier veille_archive.json indisponible");
      return res.json();
    })
    .then((data) => {
      veilleArticles = data.articles.filter((a) => !a.hors_sujet);
      const badge = document.getElementById("veille-sync-badge");
      if (badge && data.last_updated) badge.textContent = `Actualisé le ${formatVeilleDate(data.last_updated)}`;
      afficherVeille();
    })
    .catch((err) => console.log("Mode affichage statique actif :", err.message));
});

(function initNav() {
  const nav = document.querySelector("nav");
  const btn = nav.querySelector(".nav-toggle");
  const list = document.getElementById("nav-links");
  const setOpen = (o) => {
    list.classList.toggle("open", o);
    btn.setAttribute("aria-expanded", o);
    btn.setAttribute("aria-label", o ? "Fermer le menu" : "Ouvrir le menu");
  };
  btn.setAttribute("aria-label", "Ouvrir le menu");
  btn.addEventListener("click", () => setOpen(!list.classList.contains("open")));
  list.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && list.classList.contains("open")) {
      setOpen(false);
      btn.focus();
    }
  });

  const links = {};
  list.querySelectorAll('a[href^="#"]').forEach((a) => {
    links[a.getAttribute("href").slice(1)] = a;
  });
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = en.target.id;
        Object.values(links).forEach((a) => a.classList.remove("active"));
        if (links[id] && id !== "contact" && id !== "accueil") links[id].classList.add("active");
      }),
    { rootMargin: "-40% 0px -55% 0px" }
  );
  document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
})();

document.documentElement.classList.add("js");
(function initReveal() {
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target;
        t.classList.add("in");
        io.unobserve(t);
        setTimeout(() => {
          t.style.transitionDelay = "";
        }, 800);
      }),
    { rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".pcard,.company-card").forEach((c, i) => {
    c.classList.add("reveal");
    c.style.transitionDelay = (i % 2) * 70 + "ms";
    io.observe(c);
  });
})();
