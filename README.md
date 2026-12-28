# DIODI-LAB

DIODI-LAB è un laboratorio virtuale interattivo per lo studio delle applicazioni non lineari degli amplificatori operazionali. È progettato per attività didattiche di elettronica delle classi quarta e quinta ITIS.

Le simulazioni sono implementate con HTML, CSS e JavaScript: non richiedono installazione di pacchetti o dipendenze esterne.

## Moduli disponibili

- **Limitatori attivi e raddrizzatori di precisione** — configurazioni attive a singola e doppia semionda.
- **Comparatore a singola soglia** — confronto tra tensione di ingresso e soglia programmabile.
- **Comparatore a finestra** — classificazione del segnale rispetto a due soglie.
- **Trigger di Schmitt** — comparazione con isteresi.
- **Generatore astabile** — generazione di un segnale periodico a onda quadra.
- **Generatore di onda triangolare** — combinazione di trigger di Schmitt e integratore.
- **Circuito monostabile** — generazione di un impulso di durata controllata.

## Apertura del laboratorio

Clona il repository:

```bash
git clone https://github.com/luigipelagagge-oss/DIODI-LAB-.git
cd DIODI-LAB-
```

Avvia un server locale dalla cartella del progetto:

```bash
python3 -m http.server 8000
```

Quindi apri `http://localhost:8000/index.html` nel browser.

In alternativa, i file HTML possono essere aperti direttamente nel browser. Il server locale è consigliato per la consultazione completa delle risorse del progetto.

## Struttura del repository

- `index.html` — pagina principale e shell condivisa dei moduli.
- `limitatori.html` — limitatori attivi e raddrizzatori di precisione.
- `comparatore-singola-soglia.html` — comparatore a soglia singola.
- `comparatori-a-finestra.html` — comparatore a finestra.
- `trigger-di-schmitt.html` — trigger di Schmitt.
- `generatore-astabile.html` — generatore astabile.
- `generatore-onda-triangolare.html` — generatore di onda triangolare.
- `circuito-monostabile.html` — circuito monostabile.
- `*.pdf` — dispense, schede operative e risoluzioni delle attività.
- `*.jpeg` — immagini didattiche e materiali teorici.
- `*.mp3` — descrizione audio associata alle attività.

## Uso didattico

La pagina principale permette di passare tra i moduli mantenendo un'interfaccia coerente. I singoli moduli possono essere utilizzati anche in modo indipendente aprendo il relativo file HTML.
