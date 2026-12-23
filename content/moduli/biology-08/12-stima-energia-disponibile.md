---
id: m12
titolo: Quanta vita può sostenere un pianeta
sottotitolo: Stima dell'energia chimica disponibile e della biomassa che ne deriva
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: fototrofi e chemiotrofi; autotrofi ed eterotrofi; energia di Gibbs; metabolismo
fonti: T. M. Hoehler, B. B. Jørgensen, Nature Reviews Microbiology 11, 83 (2013); A. M. Shaw, Astrochemistry, §8.3; Libro della galassia, capitolo «Energia, enzimi e catalisi», sezione Metabolismo ed energia
c-gr: g/9.81
c-fluxp: 100*flux
---

Il frammento di meteorite ferroso lungo la pista orientale di {{colonia}} serve a Ilse Brandt come punto di partenza per la stima che chiude la prima metà del corso.

La domanda è quanta vita un ambiente possa sostenere, e la risposta passa per l'energia.

## La catena del conto {#catena}

La stima procede in quattro passi.

**Primo passo.** Si identifica la reazione che fornisce energia, con i suoi reagenti.

**Secondo passo.** Si calcola l'energia liberata per mole di reagente limitante.

**Terzo passo.** Si stima la velocità con cui quel reagente arriva nell'ambiente.

**Quarto passo.** Si divide la potenza così ottenuta per il fabbisogno di un organismo.

Il passo più incerto è il terzo, perché dipende dalla geologia invece che dalla chimica.

## La reazione su questo pianeta {#reazione}

{{pianeta}} ha un'atmosfera di {{pBar|4}} bar in prevalenza di anidride carbonica, nessuna acqua liquida in superficie e idrogeno prodotto dall'alterazione delle rocce in profondità.

La reazione candidata è la metanogenesi:

$$\mathrm{CO_2} + 4\,\mathrm{H_2} \longrightarrow \mathrm{CH_4} + 2\,\mathrm{H_2O}$$

con energia di Gibbs standard di meno 193 chilojoule per mole di anidride carbonica a venticinque gradi, riferita alle specie disciolte a una mole per litro.

Nelle condizioni della falda profonda, con idrogeno a 0,8 millimoli per litro, anidride carbonica a 12 millimoli per litro e metano a 0,05 millimoli per litro, a quaranta gradi, il quoziente di reazione vale

$$Q = \frac{5\times10^{-5}}{1{,}2\times10^{-2} \times (8\times10^{-4})^4} = 1{,}0\times10^{10} ,$$

e la variazione effettiva

$$\Delta G = -193 + 8{,}314\times10^{-3} \times 313 \times \ln(1{,}0\times10^{10}) = -193 + 60 = -133 \ \text{kJ/mol} .$$

Il valore resta ampiamente negativo, quindi la reazione è disponibile come fonte di energia.

## Quanto idrogeno arriva {#idrogeno}

Il reagente limitante è l'idrogeno, prodotto dalla serpentinizzazione, cioè dall'ossidazione del ferro dei silicati da parte dell'acqua.

Il tasso di produzione si stima dalla velocità con cui l'acqua penetra nella crosta e dalla quantità di ferro disponibile.

| Grandezza | Valore stimato per questo pianeta |
|---|---|
| area della crosta interessata | 2,0×10¹² m² |
| profondità della zona di reazione | 3 km |
| contenuto di ferro ossidabile | 4 % in massa |
| velocità di avanzamento della reazione | 0,2 mm/anno |
| idrogeno prodotto per metro cubo di roccia | 90 mol |

La produzione annua risulta

$$n = 2{,}0\times10^{12} \times 2{,}0\times10^{-4} \times 90 = 3{,}6\times10^{10} \ \text{mol/anno} ,$$

dove il secondo fattore è lo spessore di roccia alterato in un anno.

## La potenza disponibile {#potenza}

Con quattro moli di idrogeno per mole di anidride carbonica e 133 chilojoule liberati per mole di anidride carbonica:

$$P = \frac{3{,}6\times10^{10}}{4} \times 133\,000 = 1{,}2\times10^{15} \ \text{J/anno} ,$$

cioè

$$\frac{1{,}2\times10^{15}}{3{,}16\times10^{7}} = 3{,}8\times10^{7} \ \text{W} ,$$

trentotto megawatt per l'intero pianeta.

Il confronto con la luce ricevuta è istruttivo: {{pianeta}} intercetta il {{fluxp|1}} per cento del flusso terrestre, cioè circa 854 watt per metro quadrato, per una potenza totale di $8{,}4\times10^{16}$ watt sulla sezione del pianeta.

L'energia chimica disponibile vale quindi una parte su due miliardi di quella luminosa, e questa sproporzione è generale: la chemiosintesi lavora con bilanci minuscoli rispetto alla fotosintesi.

## Quanta biomassa {#biomassa}

L'ultimo passo richiede il fabbisogno di un organismo.

Un batterio in crescita attiva consuma fra $10^{-13}$ e $10^{-12}$ watt; uno in mantenimento, senza crescere, consuma fra $10^{-17}$ e $10^{-15}$ watt, valori misurati nei sedimenti profondi terrestri.

| Regime | Potenza per cellula (W) | Cellule sostenibili con 3,8×10⁷ W |
|---|---|---|
| crescita rapida | 1×10⁻¹² | 3,8×10¹⁹ |
| crescita lenta | 1×10⁻¹⁵ | 3,8×10²² |
| mantenimento | 1×10⁻¹⁷ | 3,8×10²⁴ |

La massa corrispondente, con $10^{-15}$ chilogrammi per cellula, va da circa quaranta tonnellate nel primo caso a circa quattro milioni di tonnellate nell'ultimo.

L'intervallo copre cinque ordini di grandezza, e questo è il limite principale della stima: il risultato dipende dal regime metabolico assunto molto più che dalla geologia.

La biosfera profonda terrestre, misurata, sta nel regime di mantenimento, con tempi di generazione stimati in secoli o millenni.

## Che cosa la stima insegna {#insegna}

Brandt chiude con tre osservazioni.

**Prima osservazione.** La domanda «è abitabile?» si traduce in «quanta energia chimica arriva, e a quale ritmo?», e la risposta si costruisce con la geologia.

**Seconda osservazione.** Le potenze in gioco sono minuscole rispetto alla luce, quindi un pianeta chemiosintetico ospita una biosfera povera anche quando è abitabile.

**Terza osservazione.** L'incertezza maggiore sta nel fabbisogno per cellula invece che nelle grandezze planetarie, quindi migliorare la stima richiede microbiologia invece di geofisica.

La terza osservazione è quella che il quaderno delle barriere registra come la lezione metodologica: in una stima a catena conviene cercare il fattore più incerto prima di raffinare gli altri.

## La stessa stima per quattro ambienti {#quattro}

Il metodo si applica a qualunque ambiente, e Brandt lo fa svolgere su tre casi oltre a questo pianeta.

| Ambiente | Reazione | Potenza stimata (W) | Cellule in mantenimento |
|---|---|---|---|
| {{pianeta}}, falda profonda | metanogenesi | 3,8×10⁷ | 3,8×10²⁴ |
| oceano sotto ghiaccio, caso tipico | ossidazione di solfuri | 1×10⁹ | 1×10²⁶ |
| crosta profonda terrestre | varie, idrogeno radiolitico | 3×10⁸ | 3×10²⁵ |
| superficie terrestre, fotosintesi | fotosintesi ossigenica | 1×10¹⁴ | fuori scala |

L'ultima riga è fuori scala, e il confronto è il punto della tabella. La fotosintesi fornisce cinque o sei ordini di grandezza più energia di qualunque sorgente chimica.

La conseguenza per l'astrobiologia è che un pianeta chemiosintetico ospita una biosfera povera, difficile da rilevare a distanza, perché le biofirme atmosferiche richiedono flussi grandi.

| Grandezza | Biosfera fotosintetica | Biosfera chemiosintetica |
|---|---|---|
| produzione primaria | 10¹⁷ g di carbonio all'anno | 10⁹-10¹¹ |
| biomassa | 10¹⁷-10¹⁸ g | 10¹³-10¹⁶ |
| tempo di generazione | giorni o anni | secoli o millenni |
| firma atmosferica | ossigeno abbondante | difficile da distinguere dal fondo |

La terza riga spiega la prima: a parità di biomassa, un rinnovo mille volte più lento produce flussi mille volte minori.

Il quaderno delle barriere annota che una biosfera chemiosintetica può essere grande in massa e invisibile in flusso, e che questa combinazione è la più difficile da rilevare.

## Domande {#esercizi}

::: esercizio Il reagente limitante [base]
Perché l'idrogeno è il reagente limitante della metanogenesi su questo pianeta?
>>> soluzione
Perché l'anidride carbonica è abbondante nell'atmosfera e nelle acque, mentre l'idrogeno viene prodotto lentamente dall'alterazione delle rocce in profondità. La velocità della reazione dipende quindi dall'apporto di idrogeno.
:::

::: esercizio La potenza per cellula [medio]
Con una potenza disponibile di 5 MW e un fabbisogno di 10⁻¹⁶ W per cellula, quante cellule si sostengono?
>>> soluzione
$5\times10^{6}/10^{-16} = 5\times10^{22}$ cellule, che con $10^{-15}$ chilogrammi ciascuna corrispondono a cinquantamila tonnellate.
:::

::: esercizio Il fattore più incerto [avanzato]
Elencare le incertezze della stima in ordine di peso e indicare quale misura le ridurrebbe.
>>> soluzione
La più pesante è il fabbisogno per cellula, che copre quattro o cinque ordini di grandezza secondo il regime metabolico, e si riduce solo misurando il consumo di microrganismi in condizioni di mantenimento, cosa difficile perché i tempi di generazione sono di secoli.
:::
