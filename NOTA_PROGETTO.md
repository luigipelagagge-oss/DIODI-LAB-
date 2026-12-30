# DIODI-LAB · Nota di continuità del progetto

**Contesto:** Luigi Pelagagge, materiali per la formazione e la didattica di elettronica analogica, classi quarta e quinta ITIS. Le dispense del Modulo 1 fanno riferimento all’a.s. 2026-27.

## Obiettivo

Sviluppare un percorso unitario sulle applicazioni non lineari degli Op-Amp, con pagine HTML autonome e interattive collegate alle dispense PDF già utilizzate a lezione. Le pagine devono essere chiare alla LIM, matematicamente corrette e utili allo studente, non semplici esercizi-trabocchetto.

## Decisioni consolidate

1. **Modifiche minime:** non riscrivere spiegazioni, formule, schemi o simulazioni corretti. Intervenire solo per errori sostanziali o problemi di leggibilità/funzionamento.
2. **File sullo stesso livello:** HTML e PDF sono nella stessa directory del progetto; usare `href` relativi e preservare i nomi originali.
3. **Dispense:** riquadro con titolo, nome del PDF, pulsanti `Apri PDF` e `Scarica`, in analogia a `limitatori.html`.
4. **Comparatori come argomento unitario:** tre pagine (singola soglia, finestra, Trigger di Schmitt) e più lezioni, ma accesso alle dispense delle lezioni 4-6 centralizzato nella pagina del comparatore a singola soglia; evitare duplicazioni.
5. **Layout didattico:** controlli e forme d'onda devono poter essere osservati durante la regolazione dei parametri.
6. **GitHub Pages:** mantenere i nomi HTML per non dover modificare inutilmente `index.html`; se la pagina pubblicata appare vecchia, provare prima `Ctrl + Shift + R`.

## Lavoro svolto nella conversazione

- **`generatore-astabile.html`:** individuato un secondo blocco CSS che forzava una disposizione poco leggibile. Preparata una variante con schema/controlli a sinistra e oscilloscopio a destra, poi aggiunto il collegamento alla dispensa `Generatori_di_onda_quadra__Astable_.pdf` (7 pagine).
- **`limitatori.html`:** utilizzato come riferimento grafico e funzionale per i riquadri PDF.
- **`comparatore-singola-soglia.html`:** analizzate le quattro sezioni (principio, configurazioni, trasferimento, laboratorio). Preparata una versione con i PDF delle lezioni 4, 5 e 6: `Comparatori_a_FINESTRA (1).pdf` (7 pagine), `Trigger_di_Schmitt (2).pdf` (6 pagine), `Robustezza_di_sistema_e_immunit_a_ai_disturbi (1).pdf` (4 pagine). Il successivo problema di visualizzazione sul sito è stato risolto con ricaricamento forzato, senza nuovo commit.
- **`generatore-onda-triangolare.html`:** aggiunto il riquadro per `Generatori_di_onda_triangolare.pdf` (7 pagine), lasciando invariati teoria, simulatore, progetto guidato e quiz. La sintassi JavaScript della variante è stata controllata; non è stata svolta una verifica visiva nel browser.
- **`index.html`:** integrato il modulo Amplificatore non invertente con voce di menu, riquadro iframe, classi CSS e gestione della modalità, sul modello dei moduli lineari esistenti. Pubblicato con il commit `7ea834a` su `main` e verificato su GitHub Pages. L'utente ha poi aggiunto nello stesso modo il modulo Amplificatore sommatore (modalità `summing`), con `amplificatore-sommatore.html` e le dispense `AmpOpLineari_6.pdf` e `AmpOpLineari_7.pdf`.
- **`README.md`:** aggiunte le sezioni Amplificatore non invertente e Amplificatore sommatore, le rispettive voci nella tabella dei moduli, l'elenco delle pagine delle applicazioni lineari nella struttura del repository e il collegamento corretto alla nota di progetto. Verificati i conteggi delle pagine delle dispense: `AmpOpLineari_5.pdf` (5), `AmpOpLineari_6.pdf` (4), `AmpOpLineari_7.pdf` (4).
- **`amplificatore-non-invertente.html`:** aggiunta la sezione 5 con un motore di esercizi parametrici. Ogni scheda genera `R1`, `R2`, ampiezza e alimentazione casuali, propone cinque domande su guadagno, ampiezza di picco, saturazione, fattore di retroazione e banda passante del &mu;A741, verifica le risposte con tolleranza, mostra la soluzione guidata, carica i valori nel simulatore e stampa un foglio con le righe per le risposte. Il generatore alterna casi lineari e saturi, evita il caso limite esatto e salva i progressi solo in `localStorage`; le risposte accettano punto o virgola. Aggiunta la voce **5. Esercizi** nel menu della pagina e aggiornato il README.
- **Manutenzione del repository:** rimossi i file di backup `index.old`, `amplificatore-sommatore.old` e `buffer-reazione-negativa_old.html` (la cronologia Git li conserva); rinominata `NOTA_PROGETTO.md aggiornata.md` in `NOTA_PROGETTO.md` e aggiornato il collegamento nel README. Aggiunto `verifica-collegamenti.py`, che controlla i riferimenti locali delle pagine HTML, decodifica i nomi con spazi e parentesi e termina con codice 1 se trova file mancanti; il controllo è documentato tra i passi di pubblicazione.

## Stato delle pubblicazioni

Le versioni HTML sono state preparate e consegnate come file scaricabili. L'integrazione dell'amplificatore non invertente nell'`index.html` e gli aggiornamenti del `README.md` sono stati pubblicati direttamente sul branch `main` e verificati su GitHub Pages, insieme al modulo Amplificatore sommatore caricato dall'utente. Prima di nuove modifiche confrontare la versione pubblicata su GitHub con quella locale.

## Informazioni confermate dal README originale

- Repository: `https://github.com/luigipelagagge-oss/DIODI-LAB-.git`.
- Pagina iniziale: `index.html`.
- Pagine dei comparatori: `comparatore-singola-soglia.html`, `comparatori-a-finestra.html`, `trigger-di-schmitt.html`.
- È presente anche il modulo `circuito-monostabile.html`, da mantenere nella documentazione del percorso.
- Il repository comprende, oltre agli HTML e ai PDF, risorse didattiche `.jpeg` e descrizioni audio `.mp3`.
- Il laboratorio non richiede dipendenze esterne; per l'apertura completa è consigliato `python3 -m http.server 8000` e `http://localhost:8000/index.html`.

## Questioni aperte

- Verificare il layout del comparatore a singola soglia: un secondo blocco CSS può relegare l'oscilloscopio sotto i controlli.
- Valutare una navigazione comune tra le tre pagine dei comparatori, con collegamento alla sezione PDF centralizzata.
- Verificare l'effettiva pubblicazione della versione aggiornata del generatore triangolare.
- Verificare in esecuzione le pagine `comparatori-a-finestra.html`, `trigger-di-schmitt.html` e `circuito-monostabile.html`: i nomi sono confermati dal README originale, ma i loro sorgenti non sono stati esaminati in questa fase.
- Controllare i collegamenti alle risorse `.jpeg`, `.mp3` e alle dispense delle prime lezioni.
- Estendere il motore di esercizi parametrici all'amplificatore invertente e al sommatore, riusando la struttura della sezione 5 della pagina non invertente.
- Verificare in esecuzione sul sito pubblicato le pagine `amplificatore-invertente.html`, `buffer-reazione-negativa.html` e `diagrammi-di-bode-collaudo.html`.

## Istruzione di ripartenza

> Riprendiamo DIODI-LAB dalla nota di continuità e dal README. Mantieni i contenuti esistenti e modifica soltanto quanto necessario. Prima di intervenire su una pagina, usa il file HTML più recente del repository e verifica i PDF presenti nella stessa directory. Non duplicare i riferimenti ai PDF nelle pagine dei comparatori.

## Archiviazione consigliata

- `README.md` nella radice del repository: descrizione e istruzioni operative.
- `NOTA_PROGETTO.md` nella radice del repository: decisioni, stato e prossimi interventi.
- GitHub per le versioni del codice; Overleaf per i sorgenti LaTeX; PDF nel repository per la consultazione e la stampa.
