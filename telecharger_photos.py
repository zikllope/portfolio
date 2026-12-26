"""Copie les photos listées dans photos.json vers assets/images/ et met index.html à jour.
Une référence n'est remplacée que si le téléchargement a réussi."""
import json, os, sys, urllib.request

html = open("index.html", encoding="utf-8").read()
echecs = []
for url, nom in json.load(open("photos.json")).items():
    chemin = "assets/images/" + nom
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r:
            data = r.read()
            if not r.headers.get("Content-Type", "").startswith("image/"):
                raise ValueError("la réponse n'est pas une image")
    except Exception as e:
        echecs.append(f"{nom} : {url} ({e})")
        continue
    os.makedirs(os.path.dirname(chemin), exist_ok=True)
    with open(chemin, "wb") as f:
        f.write(data)
    html = html.replace(url.replace("&", "&amp;"), chemin).replace(url, chemin)
open("index.html", "w", encoding="utf-8").write(html)
if echecs:
    sys.exit("Photos non téléchargées :\n" + "\n".join(echecs))
