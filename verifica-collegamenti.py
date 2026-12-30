#!/usr/bin/env python3
"""Verifica i collegamenti locali delle pagine HTML di DIODI-LAB.

Il controllo analizza gli attributi href e src delle pagine HTML nella cartella
del progetto, decodifica i nomi con spazi o parentesi (ad esempio %20) e
segnala i file mancanti. I collegamenti esterni, gli indirizzi assoluti e le
ancore interne non vengono verificati.

Uso:
    python3 verifica-collegamenti.py            # controlla tutte le pagine HTML
    python3 verifica-collegamenti.py index.html # controlla solo i file indicati

Codice di uscita: 0 se tutti i collegamenti locali esistono, 1 se manca almeno
un file. Il risultato lo rende utilizzabile anche in una pipeline di
pubblicazione.
"""

from __future__ import annotations

import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

# Estensioni considerate risorse locali del progetto.
ESTENSIONI = {
    ".pdf", ".html", ".htm", ".jpeg", ".jpg", ".png", ".gif", ".svg",
    ".mp3", ".wav", ".ogg", ".css", ".js", ".json", ".txt", ".md",
}

# Valori di href/src che non corrispondono a file del progetto.
PREFISSI_IGNORATI = ("http://", "https://", "//", "mailto:", "tel:", "data:", "javascript:")


def estrai_riferimenti(testo: str) -> list[str]:
    """Restituisce i valori degli attributi href e src presenti nel testo."""
    riferimenti: list[str] = []
    for attributo in ('href="', "href='", 'src="', "src='"):
        quote = attributo[-1]
        parti = testo.split(attributo)[1:]
        for parte in parti:
            valore = parte.split(quote, 1)[0].strip()
            if valore:
                riferimenti.append(valore)
    return riferimenti


def risorsa_locale(riferimento: str) -> Path | None:
    """Converte un riferimento in percorso locale, oppure None se va ignorato."""
    if riferimento.startswith("#") or riferimento.startswith(PREFISSI_IGNORATI):
        return None
    percorso = unquote(urlsplit(riferimento).path)
    if not percorso or percorso.startswith("/"):
        return None
    if Path(percorso).suffix.lower() not in ESTENSIONI:
        return None
    return Path(percorso)


def controlla_pagina(pagina: Path) -> list[tuple[str, str]]:
    """Restituisce l'elenco di (riferimento, file mancante) per una pagina."""
    testo = pagina.read_text(encoding="utf-8", errors="replace")
    mancanti: list[tuple[str, str]] = []
    visti: set[str] = set()
    for riferimento in estrai_riferimenti(testo):
        if riferimento in visti:
            continue
        visti.add(riferimento)
        risorsa = risorsa_locale(riferimento)
        if risorsa is None:
            continue
        if not (pagina.parent / risorsa).exists():
            mancanti.append((riferimento, str(risorsa)))
    return mancanti


def main(argv: list[str]) -> int:
    cartella = Path(__file__).resolve().parent
    if len(argv) > 1:
        pagine = [Path(a).resolve() for a in argv[1:]]
    else:
        pagine = sorted(p for p in cartella.glob("*.html"))
    if not pagine:
        print("Nessuna pagina HTML da controllare.")
        return 0

    totale_mancanti = 0
    for pagina in pagine:
        if not pagina.exists():
            print(f"File non trovato: {pagina}")
            totale_mancanti += 1
            continue
        mancanti = controlla_pagina(pagina)
        if mancanti:
            totale_mancanti += len(mancanti)
            print(f"\n{pagina.name}")
            for riferimento, risorsa in mancanti:
                print(f"  MANCANTE  {riferimento}  ->  {risorsa}")

    print()
    if totale_mancanti:
        print(f"Collegamenti non validi: {totale_mancanti}. Correggere i riferimenti segnalati.")
        return 1
    print(f"Collegamenti locali verificati: nessun file mancante in {len(pagine)} pagine.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
