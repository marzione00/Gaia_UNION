---
id: m17
titolo: Il campo magnetico in una notte d'aurora
sottotitolo: Consegna per una relazione di campo, con i dati del magnetometro sul masso, la struttura richiesta e la griglia di valutazione
tipo: relazione
livello: approfondisci
minuti: 60
luogo: raro:masso
concetti: campo magnetico e forza di Lorentz; componenti cartesiane; coordinate polari e angoli di rotta; somma e differenza di vettori; prodotto vettoriale; incertezza delle misure vettoriali; sistemi di riferimento
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafi «Prodotto vettoriale: orientazione, area e rotazione» e «Misure vettoriali, risoluzione e incertezza»; IAGA, convenzioni degli osservatori geomagnetici per le componenti X, Y, Z; i dati sono di fantasia
c-qh: sqrt(21400^2+5300^2)
c-qf: sqrt(qh^2+38900^2)
c-qd: atan(5300/21400)*180/pi
c-qi: atan(38900/qh)*180/pi
---
## La consegna {#consegna}

Lontano dalle strutture metalliche della colonia, su un grande masso isolato nella pianura, la squadra tecnica ha installato un magnetometro a tre assi. Lo strumento misura ogni secondo le tre componenti del campo magnetico del pianeta, con un'incertezza di circa 2 nanotesla su ciascuna. Il masso è stato scelto perché la roccia non contiene minerali magnetici e perché il rover più vicino si ferma a cinquecento metri.

Durante la notte del 14 del mese scorso il cielo si è acceso di un'aurora intensa, visibile da tutta la colonia. La relazione richiesta deve rispondere a una domanda precisa: come è cambiato il vettore campo magnetico durante l'aurora, in modulo e direzione, rispetto a una notte tranquilla? Deve inoltre proporre un'interpretazione fisica del cambiamento, nei limiti di quello che i dati permettono di dire.

## I dati {#dati}

Il magnetometro usa la convenzione degli osservatori geomagnetici terrestri: la componente $X$ è diretta verso il nord geografico, la componente $Y$ verso est, la componente $Z$ verso il basso. La tabella riporta i valori medi su dieci minuti.

| Momento | $X$ (nT) | $Y$ (nT) | $Z$ (nT) | Note |
|---|---|---|---|---|
| Notte tranquilla, ore 23.00 | 21 400 | 5 300 | 38 900 | cielo sereno, nessuna aurora |
| Inizio dell'aurora, ore 22.40 | 21 380 | 5 330 | 38 910 | archi deboli a nord |
| Massimo dell'aurora, ore 23.20 | 20 950 | 5 610 | 39 020 | corone e tende in movimento |
| Fine dell'aurora, ore 0.30 | 21 300 | 5 380 | 38 930 | bagliori diffusi |

La notte tranquilla è di tre giorni prima. Lo strumento è stato tarato prima dell'installazione con una bobina di riferimento; la sua deriva, controllata a ogni visita, è stata finora inferiore a 1 nT al mese.

## La struttura richiesta {#struttura}

La relazione deve avere sei sezioni, in quest'ordine.

1. **Domanda.** Una o due frasi che riformulano la domanda della consegna.
2. **Metodo.** Lo strumento, il luogo, la convenzione degli assi, come sono stati ottenuti i valori medi e le loro incertezze.
3. **Risultati.** Per ciascuno dei quattro momenti: componente orizzontale $H = \sqrt{X^2 + Y^2}$, modulo totale $F$, declinazione $D = \arctan(Y/X)$ e inclinazione $I = \arctan(Z/H)$, in una tabella con le unità. Per il massimo dell'aurora, il vettore variazione $\Delta\vec B$ rispetto alla notte tranquilla, con il suo modulo.
4. **Analisi.** Quanto cambiano modulo e direzione; quale componente cambia di più; se le variazioni superano le incertezze.
5. **Interpretazione.** Una spiegazione fisica plausibile, con i limiti dichiarati.
6. **Limiti e proposte.** Almeno due limiti della misura e una proposta concreta per migliorarla.

## Indicazioni per la scrittura {#scrittura}

Per la notte tranquilla i valori attesi sono, come controllo, $H \approx {{qh|0}}$ nT, $F \approx {{qf|0}}$ nT, una declinazione di circa {{qd|1}} gradi verso est e un'inclinazione di circa {{qi|1}} gradi verso il basso. Il diario del primo equipaggio riporta una declinazione di circa quattordici gradi misurata con le bussole, e il confronto va commentato.

Le incertezze delle grandezze derivate si stimano con la propagazione: per il modulo $F$, con incertezze uguali e indipendenti di 2 nT sulle tre componenti, l'incertezza vale circa 2 nT, perché ogni componente entra pesata dal proprio coseno direttore e la somma dei quadrati dei coseni vale uno. Per la declinazione, un errore di 2 nT sulla componente $Y$ con $H$ di circa 22 000 nT sposta l'angolo di circa $2/22\,000$ radianti, cioè di circa 0,005 gradi. Queste stime vanno scritte esplicitamente, perché decidono se le variazioni osservate sono significative.

Nell'interpretazione è utile ricordare che le aurore sono prodotte da particelle cariche che arrivano dalla stella e vengono guidate lungo le linee del campo magnetico verso le regioni polari. Su una particella di carica $q$ e velocità $\vec v$ il campo esercita la forza di Lorentz $\vec F = q\,\vec v \times \vec B$, perpendicolare sia alla velocità sia al campo: la particella non viene accelerata lungo il campo, e la componente della sua velocità perpendicolare al campo la fa girare intorno alle linee. Durante un'aurora intensa grandi correnti elettriche scorrono nell'alta atmosfera, e il magnetometro al suolo misura il campo magnetico prodotto da queste correnti, che si somma vettorialmente al campo del pianeta. La relazione può discutere in quale direzione dovrebbe scorrere una corrente orizzontale sopra il masso per produrre al suolo la variazione osservata, usando la regola della mano destra; deve però dichiarare che i dati di una sola stazione non bastano a localizzarla.

Fatti e interpretazioni vanno separati: i numeri della tabella sono fatti, la presenza e la direzione di una corrente sono ipotesi.

## La griglia di valutazione {#griglia}

| Criterio | Che cosa si osserva | Punti |
|---|---|---|
| Risposta alla domanda | La relazione dice di quanto sono cambiati modulo e direzione del campo al massimo dell'aurora, con numeri e unità | 4 |
| Calcoli vettoriali | $H$, $F$, $D$, $I$ e $\Delta\vec B$ sono calcolati correttamente, con il quadrante giusto per gli angoli | 4 |
| Incertezze | Le incertezze delle grandezze derivate sono stimate e usate per giudicare la significatività | 3 |
| Convenzioni | Gli assi e i versi sono dichiarati; la declinazione è distinta dalla rotta e dalla direzione meteorologica | 2 |
| Interpretazione | L'ipotesi delle correnti aurorali è presentata con la forza di Lorentz e con i suoi limiti | 3 |
| Limiti e proposte | Due limiti e una proposta concreta, per esempio una seconda stazione a qualche decina di chilometri | 2 |
| Chiarezza e struttura | Le sezioni seguono la struttura richiesta; tabelle e figure sono leggibili | 2 |

Il totale è di 20 punti.

## Gli errori che la griglia penalizza {#errori}

Le relazioni degli anni precedenti hanno mostrato alcuni errori ricorrenti. Il più comune è confondere la variazione del modulo con il modulo della variazione: il modulo di $\vec B$ cambia di poche decine di nanotesla, mentre il vettore $\Delta\vec B$ ha un modulo di oltre cinquecento nanotesla, perché il campo è soprattutto ruotato. Un secondo errore è calcolare la declinazione con la tangente senza controllare i segni delle componenti. Un terzo è dimenticare che $Z$ è positiva verso il basso, e attribuire all'inclinazione il segno sbagliato. Un quarto è presentare la corrente aurorale come un fatto misurato. Infine molte relazioni riportano sette cifre significative per grandezze note entro pochi nanotesla.

## Domande di controllo {#controllo}

::: esercizio La variazione al massimo [medio]
Calcola il vettore $\Delta\vec B$ fra il massimo dell'aurora e la notte tranquilla, e il suo modulo. Confrontalo con la variazione del modulo $F$, che al massimo vale circa 44 642 nT.
>>> soluzione
$\Delta\vec B = (20\,950 - 21\,400,\ 5\,610 - 5\,300,\ 39\,020 - 38\,900) = (-450,\ 310,\ 120)$ nT, con modulo $\sqrt{450^2 + 310^2 + 120^2} \approx 559$ nT. Il modulo $F$ cambia invece di circa $44\,642 - {{qf|0}} \approx -71$ nT: il campo ha soprattutto cambiato direzione.
:::

::: esercizio La forza su un protone [avanzato]
Un protone si muove verso est a 400 km/s in un campo magnetico diretto verso il basso con modulo 39 000 nT. Calcola modulo e direzione della forza di Lorentz, con carica $1{,}60 \times 10^{-19}$ C.
>>> soluzione
Con gli assi $x$ verso est, $y$ verso nord e $z$ verso l'alto, $\vec v$ è lungo $\hat\imath$ e $\vec B$ lungo $-\hat k$. Poiché $\hat\imath \times \hat k = -\hat\jmath$, il prodotto $\hat\imath \times (-\hat k)$ vale $\hat\jmath$: la forza punta verso nord. Il modulo vale $qvB = 1{,}60 \times 10^{-19} \times 4{,}0 \times 10^5 \times 3{,}9 \times 10^{-5} \approx 2{,}5 \times 10^{-18}$ N.
:::
