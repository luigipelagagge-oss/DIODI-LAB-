# DIODI-LAB

DIODI-LAB è un **laboratorio virtuale interattivo** per lo studio delle applicazioni non lineari degli amplificatori operazionali, progettato per le attività didattiche di elettronica delle **classi quarta e quinta ITIS**.

Le simulazioni sono realizzate con **HTML, CSS e JavaScript** e non richiedono pacchetti o dipendenze esterne. Le pagine affiancano alle dispense utilizzate a lezione schemi elettrici, modelli equivalenti, formule, grafici e strumenti interattivi. Il progetto è utilizzabile alla LIM, in laboratorio e per lo studio individuale.

## Moduli disponibili

| Modulo | Pagina | Argomenti |
|---|---|---|
| Limitatori attivi e raddrizzatori di precisione | `limitatori.html` | Limitatori e raddrizzatori a singola e doppia semionda, modelli equivalenti, animazioni |
| Comparatore a singola soglia | `comparatore-singola-soglia.html` | Configurazioni invertente e non invertente, soglia programmabile, trasferimento e oscilloscopio |
| Comparatore a finestra | `comparatori-a-finestra.html` | Classificazione rispetto a due soglie |
| Trigger di Schmitt | `trigger-di-schmitt.html` | Comparatori con isteresi |
| Generatore astabile | `generatore-astabile.html` | Onda quadra, duty cycle, simulazione e progetto guidato |
| Generatore di onda triangolare | `generatore-onda-triangolare.html` | Trigger di Schmitt e integratore, onda triangolare e dente di sega |
| Circuito monostabile | `circuito-monostabile.html` | Generazione di un impulso di durata controllata |
| Amplificatore non invertente | `amplificatore-non-invertente.html` | Retroazione negativa, guadagno `1 + R2/R1`, tre dimostrazioni, simulatore, esercizio svolto e motore di esercizi parametrici |
| Amplificatore sommatore | `amplificatore-sommatore.html` | Sommatori invertente e non invertente, Noise Gain, confronto con banda GBW e Slew Rate |

La pagina `index.html` costituisce l'accesso principale al laboratorio; i moduli possono essere aperti anche autonomamente.

## Amplificatore non invertente

La pagina `amplificatore-non-invertente.html` è dedicata all'amplificatore operazionale in configurazione non invertente: il segnale di ingresso è applicato al morsetto non invertente (+), mentre la rete `R1`-`R2` riporta una frazione della tensione di uscita sul morsetto invertente (−), realizzando la retroazione negativa.

Contenuti della pagina:

- **Schema elettrico fondamentale** con ingressi, rete di retroazione e uscita, affiancato dalle caratteristiche in zona lineare: segnale in fase, guadagno minimo unitario, resistenza di ingresso elevatissima e assenza di massa virtuale.
- **Guadagno in zona lineare:** `Av = Vout / Vin = 1 + R2 / R1`, con guadagno sempre maggiore o uguale a 1 e uscita in fase con l'ingresso.
- **Tre dimostrazioni della formula:** metodo del cortocircuito virtuale, calcolo resistivo diretto e teoria della reazione.
- **Laboratorio virtuale in tempo reale:** segnale sinusoidale, triangolare o continuo manuale, regolazione di `R1`, `R2`, ampiezza e saturazione, oscilloscopio con ingresso e uscita, caratteristica di trasferimento e preset Buffer, Amplificatore e Saturazione.
- **Esercizio svolto di riferimento** con la dispensa `AmpOpLineari_5.pdf` (5 pagine), accessibile tramite i pulsanti **Apri PDF** e **Scarica**.
- **Motore di esercizi parametrici:** ogni scheda genera valori diversi di `R1`, `R2`, ampiezza d'ingresso e alimentazione e propone cinque domande su guadagno, ampiezza di picco, saturazione, fattore di retroazione e banda passante. La verifica delle risposte usa una tolleranza e segnala i valori attesi, la soluzione guidata mostra tutti i passaggi, il pulsante **Carica nel simulatore** trasferisce i dati al laboratorio e **Stampa scheda** produce un foglio con le righe per le risposte. I progressi restano salvati solo nel browser, senza invio di dati.
- **Stampa o salvataggio in PDF** dei contenuti teorici.

Il modulo è raggiungibile dal menu di `index.html` alla voce **Amplificatore non invertente**, accanto agli altri moduli sulle applicazioni lineari dell'amplificatore operazionale, e può essere aperto anche autonomamente.

## Amplificatore sommatore

La pagina `amplificatore-sommatore.html` tratta il sommatore di tensione nelle due topologie **invertente** e **non invertente**, con schemi, formule, confronto tra i modelli e laboratorio interattivo.

Contenuti della pagina:

- **Configurazioni del sommatore di tensione:** sommatore invertente con ingressi su `R1` e `R2` e retroazione `Rf`, sommatore non invertente con interazione Millman, con le relative espressioni della tensione di uscita.
- **Dimostrazioni analitiche e Noise Gain:** metodo del cortocircuito virtuale, calcolo resistivo diretto e ruolo del noise gain sulla stabilità del circuito.
- **Confronto critico, banda GBW e Slew Rate:** limiti in frequenza e in pendenza riferiti all'operazionale μA741, con distinzione tra comportamento ideale e reale.
- **Esercizio completo e analisi comparativa:** esercizio sul sommatore come media di due segnali con la dispensa `AmpOpLineari_6.pdf` (4 pagine) e approfondimento sulla stabilità dei sistemi con `AmpOpLineari_7.pdf` (4 pagine), entrambi accessibili con **Apri PDF** e **Scarica**.
- **Laboratorio virtuale e oscilloscopio:** due segnali sinusoidali, triangolari o continui, in fase o in opposizione, scelta della topologia, modello ideale o μA741 reale con GBW e Slew Rate, regolazione di resistenze, frequenza, ampiezze e saturazione, oscilloscopio e caratteristica di trasferimento, con preset Media, Opposizione, Non invertente, Saturazione e Slew Rate.
- **Stampa o salvataggio in PDF** dei contenuti teorici.

Il modulo è raggiungibile dal menu di `index.html` alla voce **Amplificatore sommatore** e può essere aperto anche autonomamente.

## Buffer e diagrammi di Bode

Oltre ai moduli dedicati agli amplificatori, il laboratorio comprende due pagine di supporto sulle applicazioni lineari.

- **Buffer e reazione negativa** (`buffer-reazione-negativa.html`): percorso che dalla reazione negativa e dalla formula di Black arriva al principio del cortocircuito virtuale e al buffer come inseguitore di tensione a guadagno unitario. La pagina tratta l'effetto di carico e l'adattamento di impedenza, il passaggio dal modello ideale al comportamento reale di TL081 e μA741, la verifica di un buffer tra sorgente e carico con bilancio di tensione, corrente, potenza e banda, un questionario di sei domande e la dispensa `BufferUnitario.pdf` (4 pagine), accessibile con **Apri PDF** e **Scarica**.
- **Diagrammi di Bode** (`diagrammi-di-bode-collaudo.html`): simulatore per costruire la funzione di trasferimento e tracciarne i diagrammi, con tabella dei contributi e somma algebrica dei fattori, richiami sui fattori elementari in forma normalizzata, regole di tracciamento rapido, fattori del secondo ordine e classi di smorzamento ζ.

Entrambe le pagine sono raggiungibili dal menu di `index.html`, alle voci **Buffer · reazione negativa** e **Diagrammi di Bode**, e possono essere aperte anche autonomamente.

## Apertura del laboratorio

Clonare il repository:

```bash
git clone https://github.com/luigipelagagge-oss/DIODI-LAB-.git
cd DIODI-LAB-
```

Avviare un server locale dalla cartella del progetto:

```bash
python3 -m http.server 8000
```

Aprire nel browser `http://localhost:8000/index.html`.

In alternativa, le pagine HTML possono essere aperte direttamente nel browser. Il server locale è consigliato per consultare correttamente tutte le risorse del progetto.

## Struttura del repository

I file sono organizzati allo **stesso livello** nella directory del progetto:

- `index.html`: pagina principale e interfaccia di accesso ai moduli.
- `limitatori.html`: limitatori attivi e raddrizzatori di precisione.
- `comparatore-singola-soglia.html`: comparatore a soglia singola.
- `comparatori-a-finestra.html`: comparatore a finestra.
- `trigger-di-schmitt.html`: Trigger di Schmitt.
- `generatore-astabile.html`: generatore di onda quadra.
- `generatore-onda-triangolare.html`: generatore di onda triangolare.
- `circuito-monostabile.html`: circuito monostabile.
- `buffer-reazione-negativa.html`: buffer e inseguitore di tensione.
- `amplificatore-invertente.html`: amplificatore invertente.
- `amplificatore-non-invertente.html`: amplificatore non invertente.
- `amplificatore-sommatore.html`: sommatore di tensione invertente e non invertente.
- `diagrammi-di-bode-collaudo.html`: diagrammi di Bode e collaudo in frequenza.
- `verifica-collegamenti.py`: script di controllo dei collegamenti locali delle pagine HTML.
- `*.pdf`: dispense, schede operative e risoluzioni delle attività.
- `*.jpeg`: immagini didattiche e materiali teorici.
- `*.mp3`: descrizioni audio associate alle attività.

## Dispense stampabili

L'accesso alle dispense avviene tramite riquadri con **Apri PDF** e **Scarica**. I collegamenti sono relativi alla cartella corrente: è necessario conservare il nome esatto di ogni file, comprese maiuscole, spazi e parentesi.

| Lezione | Dispensa PDF | Punto di accesso |
|---|---|---|
| 4 · Comparatori a finestra | `Comparatori_a_FINESTRA (1).pdf` | Comparatore a singola soglia |
| 5 · Trigger di Schmitt | `Trigger_di_Schmitt (2).pdf` | Comparatore a singola soglia |
| 6 · Robustezza e immunità ai disturbi | `Robustezza_di_sistema_e_immunit_a_ai_disturbi (1).pdf` | Comparatore a singola soglia |
| 7 · Generatori di onda quadra | `Generatori_di_onda_quadra__Astable_.pdf` | Generatore astabile |
| 8 · Generatori di onda triangolare | `Generatori_di_onda_triangolare.pdf` | Generatore triangolare |

I comparatori costituiscono **un unico argomento distribuito su tre pagine**. Per evitare duplicazioni, i PDF delle lezioni 4-6 sono raccolti nella pagina del comparatore a singola soglia. Le altre pagine possono rimandare a questa raccolta.

`limitatori.html` contiene anche i collegamenti alle dispense delle lezioni sui limitatori e sui raddrizzatori. I relativi file PDF devono rimanere disponibili nel repository.

## Criteri didattici e di manutenzione

- Preservare i contenuti, le formule e gli schemi già corretti; modificare soltanto errori effettivi o problemi di leggibilità.
- Usare colori coerenti tra circuiti, grafici, formule e controlli.
- Consentire di osservare le forme d'onda durante la regolazione dei parametri, evitando colonne troppo strette.
- Curare la leggibilità su desktop, LIM e schermi ridotti.
- Evitare la duplicazione delle dispense e mantenere i nomi delle pagine per non interrompere i collegamenti da `index.html`.
- Distinguere chiaramente i modelli didattici ideali dal comportamento dei componenti reali.

## Riepilogo delle pagine per la verifica in classe

Tabella di controllo per l'uso in aula: per ogni pagina sono indicati il modulo, la dispensa collegata e gli elementi da provare. Le pagine possono essere aperte dal menu di `index.html` oppure direttamente, con il server locale attivo.

| Pagina | Modulo | Dispensa PDF | Verifiche in classe |
|---|---|---|---|
| `index.html` | Accesso principale e menu dei moduli | — | Apertura di ogni modulo dal menu, ritorno alle attività del banco, leggibilità su LIM e su schermo ridotto |
| `limitatori.html` | Limitatori attivi e raddrizzatori di precisione | `5aENC_mod1_2026_27 (1).pdf`, `5aENC_mod1_2026_27__2_ (1).pdf`, `5cENC_mod1_2026_27__3_ (1).pdf` | Animazioni, modelli equivalenti e riquadri delle dispense con Apri PDF e Scarica |
| `comparatore-singola-soglia.html` | Comparatore a singola soglia | `Comparatori_a_FINESTRA (1).pdf`, `Trigger_di_Schmitt (2).pdf`, `Robustezza_di_sistema_e_immunit_a_ai_disturbi (1).pdf` | Configurazioni invertente e non invertente, soglia programmabile, caratteristica di trasferimento, oscilloscopio, tre dispense |
| `comparatori-a-finestra.html` | Comparatore a finestra | — | Classificazione rispetto alle due soglie, animazione e oscilloscopio |
| `trigger-di-schmitt.html` | Trigger di Schmitt | — | Isteresi e soglie, osservazione delle forme d'onda |
| `generatore-astabile.html` | Generatore di onda quadra | `Generatori_di_onda_quadra__Astable_.pdf` | Onda quadra e duty cycle, progetto guidato, questionario e dispensa |
| `generatore-onda-triangolare.html` | Generatore di onda triangolare | `Generatori_di_onda_triangolare.pdf` | Onda triangolare e dente di sega, integratore, questionario e dispensa |
| `circuito-monostabile.html` | Circuito monostabile | `Monostabile.pdf` | Durata dell'impulso, innesco pull-down e pull-up, oscilloscopio e dispensa |
| `buffer-reazione-negativa.html` | Buffer e reazione negativa | `BufferUnitario.pdf` | Reazione negativa e cortocircuito virtuale, effetto di carico, oscilloscopio, questionario e dispensa |
| `amplificatore-invertente.html` | Amplificatore invertente | `AmpOpLineari_1.pdf` | Massa virtuale, dimostrazioni del guadagno, oscilloscopio e dispensa |
| `amplificatore-non-invertente.html` | Amplificatore non invertente | `AmpOpLineari_5.pdf` | Guadagno `1 + R2/R1`, tre dimostrazioni, caratteristica di trasferimento, dispensa e motore di esercizi parametrici |
| `amplificatore-sommatore.html` | Amplificatore sommatore | `AmpOpLineari_6.pdf`, `AmpOpLineari_7.pdf` | Sommatore invertente e non invertente, Noise Gain, GBW e Slew Rate, preset e due dispense |
| `diagrammi-di-bode-collaudo.html` | Diagrammi di Bode | — | Costruzione della funzione di trasferimento, tabella dei contributi, fattori del secondo ordine |

Le pagine senza dispensa associata sono di sola simulazione. Prima di una lezione è consigliabile aprire ciascuna pagina, provare i cursori e i preset e verificare che i riquadri PDF si aprano correttamente.

## Pubblicazione e verifica su GitHub Pages

1. Aggiornare il file HTML mantenendo il **nome originale**.
2. Conservare HTML e PDF nella directory prevista e verificare i collegamenti relativi.
3. Eseguire il controllo automatico dei collegamenti dalla cartella del progetto:

   ```bash
   python3 verifica-collegamenti.py
   ```

   Lo script analizza `href` e `src` delle pagine HTML, decodifica i nomi con spazi o parentesi e segnala i file mancanti, terminando con codice 1 in caso di errori.
4. Effettuare commit e push sul branch di pubblicazione.
5. Controllare **Settings → Pages** e l'esito dell'eventuale workflow in **Actions**.
6. Se la pagina online appare non aggiornata, eseguire prima **Ctrl + Shift + R** o aprire una finestra privata: un problema di cache è già stato risolto in questo modo, senza un nuovo commit.
7. Verificare pulsanti, cursori, preset, forme d'onda, PDF e comportamento responsive.

## Stato del lavoro e continuità

Sono state preparate versioni delle pagine del comparatore a singola soglia, del generatore astabile e del generatore triangolare con accesso alle dispense. La pubblicazione effettiva di ciascuna versione va verificata sul repository.

La pagina `index.html` include anche i moduli sulle applicazioni lineari dell'amplificatore operazionale (buffer, amplificatore invertente, amplificatore non invertente e sommatore) e i diagrammi di Bode.

Le decisioni progettuali, gli interventi effettuati e le attività ancora aperte sono documentati nella [nota di continuità del progetto](NOTA_PROGETTO.md).

I sorgenti delle dispense sono mantenuti in Overleaf, mentre GitHub conserva le versioni dei file del sito. La cronologia Copilot aiuta a riprendere le decisioni, ma non sostituisce il controllo delle versioni.
