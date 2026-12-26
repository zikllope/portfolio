#!/usr/bin/env python3
"""Veille automatisée - BTS SIO SISR.
Sujet : Sécurité et souveraineté des données à l'ère de l'IA : le local-first comme réponse.
1. Lit feeds.txt  2. Filtre (axe de veille identifié ET contexte IA/local/cloud)  3. Normalise les dates
4. Écrit veille_archive.json (historique complet, jamais purgé) et articles.json (12 derniers, pour le site)."""
import json, os, re, sys, urllib.request, xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime

SUBJECT = "Sécurité et souveraineté des données à l'ère de l'IA : le local-first comme réponse"
SITE_MAX, PER_FEED_MAX = 12, 5
TRUSTED = ("cert.ssi.gouv.fr", "cnil.fr", "privacyguides.org")  # pertinents sans mot-clé de contexte

CTX_KW = [r"\bia\b", r"\bai\b", r"\bllm", r"intelligence artificielle", r"chatgpt", r"openai", r"copilot", r"\blocal", r"on-?prem",
          r"self-?host", r"homelab", r"home lab", r"open.?source", r"ollama", r"llama", r"\bcloud\b", r"docker", r"linux", r"proxmox"]
SEC = [r"vuln[ée]rabilit", r"vulnerabilit", r"\bfaille", r"\bflaws?\b", r"cve-\d", r"exploit", r"ransomware", r"rançongiciel", r"malware", r"breach", r"hack", r"attack", r"backdoor", r"phishing", r"chiffrement", r"encrypt", r"pare-feu", r"firewall", r"sauvegarde", r"\bbackup", r"zero.?day", r"fuite de données", r"data leak"]
LOCAL = [r"ollama", r"llama", r"lm studio", r"gguf", r"\bvllm\b", r"\bia locale\b", r"self-?host", r"homelab", r"auto-?h[ée]berg", r"on-?device", r"open.?weights?",
         r"\blocal (llms?|ai|models?|inference)\b", r"\bllms?\b", r"\bslms?\b", r"mod[èe]les? (de langage|locaux|d.ia|open.?source|ouverts?)", r"open(.source)? (ai )?models?",
         r"quantiz", r"quantifi", r"inf[ée]rence", r"fine.?tun", r"embeddings?\b", r"\brag\b", r"\b(ai|ia)\b.{0,40}(en local|on-?prem|locally|open.?source|hors ligne|offline)", r"open.?source.{0,30}\b(ai|ia)\b"]
LOCAL_SOURCES = ("Hugging Face", "selfh.st")  # flux consacrés aux modèles ouverts et à l'auto-hébergement
SOVEREIGN = [r"\brgpd\b", r"\bgdpr\b", r"souverain", r"sovereign", r"cloud act", r"données (personnelles|à caractère personnel)", r"personal data", r"vie priv[ée]e", r"\bprivacy\b", r"data protection", r"protection des données", r"vos données", r"your data", r"collecte de données", r"data (collection|retention|residency)", r"tracking", r"pistage", r"age verification", r"v[ée]rification d.[âa]ge"]
EXCLUDE = [r"rapport social unique", r"études scientifiques", r"salon des maires", r"astuces", r"bons? plans?", r"\bpromo", r"black friday", r"recrute", r"offre d.emploi"]
CAT_LOCAL, CAT_SOV, CAT_SEC = "IA locale & Self-hosting", "Souveraineté & RGPD", "Sécurité & Infrastructure"
SOURCES = {"feeds.feedburner.com": "The Hacker News", "thehackernews.com": "The Hacker News", "cert.ssi.gouv.fr": "CERT-FR", "cert.cyber.gouv.fr": "CERT-FR", "cnil.fr": "CNIL", "it-connect.fr": "IT-Connect", "numerama.com": "Numerama", "zdnet.fr": "ZDNet", "bleepingcomputer.com": "BleepingComputer", "theregister.com": "The Register", "privacyguides.org": "Privacy Guides", "arstechnica.com": "Ars Technica", "feeds.arstechnica.com": "Ars Technica", "huggingface.co": "Hugging Face", "selfh.st": "selfh.st"}

def has(pats, text): return any(re.search(p, text) for p in pats)
def clean(t): return " ".join(re.sub(r"<.*?>", "", t or "").replace("&amp;", "&").replace("&quot;", '"').replace("&#39;", "'").replace("&nbsp;", " ").split())
def source_name(s): return SOURCES.get(s, s)
def category(title, summary="", source=""):
    """Retourne l'axe de veille, ou None si l'article est hors sujet. Le titre prime sur le résumé ;
    une faille reste classée en sécurité même si elle concerne Linux ou un outil auto-hébergé."""
    t, s = title.lower(), summary.lower()
    if has(EXCLUDE, t): return None
    if has(SEC, t): return CAT_SEC
    if has(LOCAL, t): return CAT_LOCAL
    if has(SOVEREIGN, t): return CAT_SOV
    if source in LOCAL_SOURCES: return CAT_LOCAL
    if has(SEC, s): return CAT_SEC
    if has(SOVEREIGN[:11], s): return CAT_SOV  # résumé : termes forts uniquement
    if has(LOCAL, s): return CAT_LOCAL
    return None

def reclassify(a):
    a["source"] = source_name(a["source"])
    cat = category(a["title"], a.get("summary", ""), a["source"])
    a["hors_sujet"] = cat is None
    if cat:
        a["category"] = cat
        a["tags"] = ["Veille RSS", cat]

def iso_date(s):
    try: return parsedate_to_datetime(s).astimezone(timezone.utc).strftime("%Y-%m-%d")
    except Exception: pass
    try: return datetime.fromisoformat(s.replace("Z", "+00:00")).strftime("%Y-%m-%d")
    except Exception: return datetime.now(timezone.utc).strftime("%Y-%m-%d")

def fetch_feed(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 BTS-SIO-Veille/2.0"})
    with urllib.request.urlopen(req, timeout=10) as r:
        root = ET.fromstring(r.read())
    A = "{http://www.w3.org/2005/Atom}"
    rows = []
    for it in root.findall(".//item"):
        g = lambda t: (it.findtext(t) or "")
        rows.append((g("title"), g("link"), g("description"), g("pubDate")))
    for e in root.findall(f".//{A}entry"):
        l = e.find(f"{A}link")
        rows.append((e.findtext(f"{A}title") or "", l.attrib.get("href", "") if l is not None else "",
                     e.findtext(f"{A}summary") or e.findtext(f"{A}content") or "", e.findtext(f"{A}published") or e.findtext(f"{A}updated") or ""))
    host = url.split("/")[2].replace("www.", "")
    out = []
    for title, link, desc, date in rows:
        text = f"{title} {clean(desc)}".lower()
        summary = clean(desc)
        cat = category(clean(title), summary, source_name(host))
        if cat is None: continue
        if not (host in TRUSTED or source_name(host) in LOCAL_SOURCES or has(CTX_KW, text)): continue
        out.append({"title": clean(title), "link": link.strip(), "date": iso_date(date), "source": source_name(host),
                    "category": cat, "summary": summary[:277] + "..." if len(summary) > 280 else summary,
                    "tags": ["Veille RSS", cat]})
    return sorted(out, key=lambda a: a["date"], reverse=True)[:PER_FEED_MAX]

def load(path, default):
    try:
        with open(path, encoding="utf-8") as f: return json.load(f)
    except Exception: return default

def main():
    archive = load("veille_archive.json", {"articles": []})["articles"]
    seen = {a["link"] for a in archive}
    new = 0
    if os.path.exists("feeds.txt"):
        for line in open("feeds.txt", encoding="utf-8"):
            url = line.strip()
            if not url or url.startswith("#"): continue
            try:
                for a in fetch_feed(url):
                    if a["link"] and a["link"] not in seen:
                        a["added"] = datetime.now(timezone.utc).strftime("%Y-%m-%d")
                        archive.append(a); seen.add(a["link"]); new += 1
            except Exception as e:
                print(f"[WARN] flux indisponible : {url} ({e})", file=sys.stderr)
    archive.sort(key=lambda a: (a["date"], a.get("added", "")), reverse=True)
    for a in archive: reclassify(a)  # applique les règles actuelles à tout l'historique
    now = datetime.now(timezone.utc)
    json.dump({"subject": SUBJECT, "last_updated": now.strftime("%Y-%m-%d"), "total_articles": len(archive), "articles": archive},
              open("veille_archive.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    site = [a for a in archive if not a["hors_sujet"]][:SITE_MAX]
    json.dump({"subject": SUBJECT, "last_updated": now.strftime("%Y-%m-%d"), "total_articles": len(site), "articles": site},
              open("articles.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(f"[OK] {new} nouveaux articles, {len(archive)} archivés, {len(site)} affichés sur le site")

if __name__ == "__main__":
    main()
