"""Lit le flux de la chaîne SIXAARVISUEL TV et écrit videos.json (utilisé par le site).
Lancé automatiquement par GitHub (.github/workflows/videos.yml)."""
import json, re, sys, urllib.request, html

CHAINE = "UC85oV9xYcBbvKtCwGNAa80w"
URL = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHAINE}"

def lire():
    req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(req, timeout=30).read().decode("utf-8")

def analyser(xml):
    videos = []
    for e in re.findall(r"<entry>(.*?)</entry>", xml, re.S):
        vid = re.search(r"<yt:videoId>(.*?)</yt:videoId>", e)
        tit = re.search(r"<title>(.*?)</title>", e, re.S)
        pub = re.search(r"<published>(.*?)</published>", e)
        lien = re.search(r'<link rel="alternate" href="(.*?)"', e)
        if not vid or not tit:
            continue
        videos.append({
            "id": vid.group(1),
            "titre": html.unescape(tit.group(1)).strip(),
            "date": pub.group(1)[:10] if pub else "",
            "court": bool(lien and "/shorts/" in lien.group(1)),
        })
    return videos

if __name__ == "__main__":
    v = analyser(lire())
    if not v:
        sys.exit("Aucune vidéo lue : videos.json n'est pas modifié.")
    with open("videos.json", "w", encoding="utf-8") as f:
        json.dump({"chaine": CHAINE, "videos": v}, f, ensure_ascii=False, indent=1)
    print(len(v), "vidéos")
