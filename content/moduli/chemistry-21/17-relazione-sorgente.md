---
id: m17
titolo: Relazione di campo sulla Polla azzurra
sottotitolo: Una consegna di scrittura scientifica con dati veri e una griglia di valutazione
tipo: relazione
livello: approfondisci
minuti: 90
luogo: sito:avamposto
concetti: neutralità; dipendenza del prodotto ionico dalla temperatura; pH e pOH; equilibri dei carbonati e precipitazione del calcare; misura del pH con l'elettrodo a vetro; legge di Henry
fonti: IUPAC, Measurement of pH. Definition, standards, and procedures, Pure and Applied Chemistry 74 (2002) 2169-2200; A. V. Bandura, S. N. Lvov, Journal of Physical and Chemical Reference Data 35 (2006) 15-30; i dati della sorgente sono di fantasia, costruiti sul modello delle acque neutre a cloruro di Yellowstone
c-pk92: 12.417+(92-90)*(12.252-12.417)/10
c-pn92: pk92/2
c-poh: pk92-7.9
c-rat: round(10^(7.9-poh)/100)*100
---
## La consegna {#consegna}

L'avamposto abitato più vicino alla colonia ospita il laboratorio di campo, dove i tecnici scrivono le relazioni che finiscono nell'archivio di {{colonia}}. Hana Rautio affida agli studenti una relazione di campo sulla Polla azzurra, una delle sorgenti della famiglia dei geyser descritte nel registro delle sorgenti. La relazione deve rispondere a una domanda precisa: *l'acqua della Polla azzurra è acida, neutra o basica alla temperatura a cui esce, e perché il suo pH cambia quando la si porta in laboratorio?*

La relazione è lunga da 800 a 1200 parole, più tabelle e grafici, ed è scritta per un lettore che conosce la chimica di base ma non ha partecipato al campionamento.

## I dati {#dati}

I dati sono stati raccolti da una squadra del laboratorio in una mattina senza vento.

| Grandezza | Valore | Note |
|---|---|---|
| Temperatura alla bocca | 92 °C | termometro a resistenza, incertezza 0,5 °C |
| pH alla bocca | 7,9 | elettrodo a vetro con compensazione automatica della temperatura, tarato con due tamponi a 25 °C |
| pH in laboratorio, fiala chiusa, a 25 °C | 8,4 | misura dopo il raffreddamento, a fiala appena aperta |
| pH in laboratorio, fiala aperta da un'ora, a 25 °C | 8,9 | la fiala è rimasta aperta all'aria del laboratorio, filtrata |
| Alcalinità | 1,8 mmol/L | titolazione con acido cloridrico fino a pH 4,5 |
| Cloruro | 520 mg/L | analisi di laboratorio |
| Solfato | 45 mg/L | analisi di laboratorio |
| Silice | 310 mg/L | come $\mathrm{SiO_2}$; in soluzione è acido silicico, un acido debole |

Il prodotto ionico dell'acqua vale $10^{-12{,}42}$ a 90 °C e $10^{-12{,}25}$ a 100 °C; per 92 °C si può interpolare linearmente.

## La struttura richiesta {#struttura}

1. **Titolo**, informativo: dice che cosa è stato misurato e dove.
2. **Sommario** di cinque righe al massimo, con la domanda, il metodo e la risposta principale.
3. **Introduzione**: perché la domanda è interessante; la definizione di neutralità; il legame fra prodotto ionico e temperatura, con un rinvio al paragrafo [L'acqua che si ionizza da sola](unit:chemistry-21#kw) del libro.
4. **Metodi**: come sono stati raccolti e conservati i campioni, quali strumenti sono stati usati e come sono stati tarati. Il lettore deve poter ripetere la misura.
5. **Risultati**: i dati in una tabella, con le unità e le incertezze, e i calcoli principali. I risultati si separano dalle interpretazioni.
6. **Discussione**: la risposta alla domanda, il confronto fra le tre misure di pH, le cause delle differenze, i limiti della misura.
7. **Conclusioni** in poche righe, con eventuali proposte per misure future.
8. **Fonti** consultate, nel formato usato dall'archivio della colonia.

## Indicazioni per la scrittura {#scrittura}

Una relazione scientifica si giudica dalla precisione prima che dallo stile. Alcune regole aiutano.

Ogni valore di pH va accompagnato dalla temperatura a cui è stato misurato. La frase «l'acqua ha pH 7,9 ed è quindi basica» è incompleta; la frase «a 92 °C l'acqua ha pH 7,9, mentre la neutralità a quella temperatura corrisponde a pH {{pn92|2}}; l'acqua è quindi basica» contiene tutte le informazioni necessarie.

Le cifre significative devono corrispondere alla precisione della misura. Un pH-metro di campo dà il pH con una o due cifre decimali; scrivere 7,8941 suggerisce una precisione che lo strumento non ha.

I metodi si raccontano al passato e in modo impersonale o alla prima persona plurale, purché la scelta resti coerente: «il campione è stato raccolto» oppure «abbiamo raccolto il campione». Le interpretazioni si distinguono dai fatti con verbi come «suggerisce», «è compatibile con», «indica».

La discussione deve considerare spiegazioni alternative. Per la differenza fra il pH alla bocca e quello in laboratorio ci sono almeno due cause possibili, il cambiamento di temperatura e la perdita di anidride carbonica, e i dati permettono di separarle in parte: il confronto fra fiala chiusa e fiala aperta isola l'effetto del gas.

## La griglia di valutazione {#griglia}

| Criterio | Che cosa si osserva | Punti |
|---|---|---|
| Risposta alla domanda | La relazione dice chiaramente se l'acqua è acida, neutra o basica alla bocca, con il confronto corretto con la neutralità a 92 °C | 4 |
| Uso dei dati | Tutti i dati rilevanti compaiono in una tabella con unità e incertezze; i calcoli sono verificabili | 3 |
| Interpretazione delle differenze di pH | Le due cause sono distinte e discusse con i dati delle due fiale | 4 |
| Metodi | Un lettore esterno potrebbe ripetere il campionamento e la misura | 3 |
| Limiti e proposte | Sono indicati almeno due limiti della misura e una proposta concreta | 2 |
| Chiarezza e struttura | Le sezioni seguono la struttura richiesta; fatti e interpretazioni sono separati | 2 |
| Fonti | Le fonti sono pertinenti e citate in modo uniforme | 2 |

Il punteggio massimo è 20. Una relazione sufficiente ne ottiene almeno 12, e deve comunque rispondere correttamente alla domanda.

## Gli errori che la griglia penalizza {#errori}

Le relazioni degli anni precedenti contengono errori ricorrenti, che Hana elenca per gli studenti.

- Confrontare il pH misurato a 92 °C con il valore 7, invece che con la neutralità a quella temperatura.
- Attribuire tutta la differenza fra campo e laboratorio alla temperatura, senza usare il dato della fiala aperta.
- Riportare la compensazione automatica della temperatura come se correggesse il pH del campione, mentre corregge soltanto la risposta dell'elettrodo.
- Mescolare nella sezione dei risultati misure e interpretazioni.
- Citare valori del prodotto ionico senza indicarne la fonte.

## Domande di controllo {#controllo}

::: esercizio Il confronto giusto [medio]
Calcola il pH neutro a 92 °C con l'interpolazione suggerita e il rapporto fra ione idrossido e ione ossonio nell'acqua della Polla azzurra alla bocca.
>>> soluzione
$\mathrm{p}K_\mathrm{w}$ a 92 °C vale circa ${{pk92|2}}$, quindi il pH neutro è circa {{pn92|2}}. Con pH 7,9 il pOH è circa {{poh|2}}, e il rapporto $[\mathrm{OH^-}]/[\mathrm{H_3O^+}] = 10^{7{,}9 - {{poh|2}}}$ vale circa {{rat|0}}: l'acqua è nettamente basica.
:::

::: esercizio Separare le due cause [avanzato]
Usa le tre misure di pH per scrivere due frasi della discussione: una sull'effetto del raffreddamento a fiala chiusa, una sull'effetto della perdita di gas a fiala aperta.
>>> soluzione
Una formulazione possibile: «Nel raffreddamento a fiala chiusa, senza scambi di gas, il pH è passato da 7,9 a 8,4, un cambiamento dovuto alla variazione con la temperatura del prodotto ionico e delle costanti degli acidi deboli disciolti, l'acido carbonico e soprattutto l'acido silicico, abbondante in quest'acqua. Lasciando la fiala aperta per un'ora il pH è salito ancora a 8,9: l'acqua ha perso anidride carbonica, l'acido della coppia con l'idrogenocarbonato, come accade nelle terrazze di travertino.»
:::
