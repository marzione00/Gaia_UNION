---
id: m12
titolo: Il quoziente delle serre di Line
sottotitolo: Due giornate di misure dei gas in una camera di coltura chiusa, con le piante nutrite una volta con ammonio e una volta con nitrato; il rapporto fra l'ossigeno prodotto e l'anidride carbonica assorbita, il modello con le reazioni bilanciate che ne spiega la differenza, la carica che sposta l'acidità della soluzione e il bilancio fra il giorno e la notte
tipo: dati
livello: applica
minuti: 40
luogo: sito:serre
concetti: matrice di composizione e bilanciamento; vettore stechiometrico e nucleo; bilancio della carica; quantità conservate e nucleo sinistro; flussi stazionari e nucleo destro
fonti: Matematica di base, dispensa del corso, argomento avanzato P10 «Reti, conservazione e strategie», paragrafi «Le colonne sono specie, le righe sono elementi» e «Le colonne diventano reazioni»; le misure della camera di coltura sono di fantasia
---
## La camera chiusa {#camera}

Nelle serre di Line, dove lavorano sette coltivatori della colonia {{colonia}}, Guendalina Carandini ha una camera di coltura a tenuta, con un volume di due metri cubi, in cui crescono piantine di una varietà di lattuga. Due sensori misurano ogni due ore la quantità di anidride carbonica e di ossigeno nell'aria della camera. Guendalina vuole sapere se le piante crescano meglio con l'azoto fornito come ione ammonio o come ione nitrato, e ha condotto due prove identiche, cambiando soltanto il sale disciolto nella soluzione nutritiva. Rosalinda Sanfelice ha chiesto i dati per la classe: sono un esempio raro di misure in cui un bilancio di atomi si legge direttamente.

## I dati {#dati}

Le tabelle riportano le quantità di gas nella camera, in millimoli, durante le otto ore di luce di ciascuna prova.

| ore di luce | prova con ammonio: CO₂ | prova con ammonio: O₂ | prova con nitrato: CO₂ | prova con nitrato: O₂ |
|---|---|---|---|---|
| 0 | 1250 | 25 000 | 1250 | 25 000 |
| 2 | 1131 | 25 128 | 1136 | 25 156 |
| 4 | 1009 | 25 261 | 1019 | 25 318 |
| 6 | 892 | 25 388 | 905 | 25 474 |
| 8 | 770 | 25 518 | 790 | 25 632 |

Nella prova con ammonio, in otto ore la camera perde 480 millimoli di anidride carbonica e guadagna 518 millimoli di ossigeno. Nella prova con nitrato perde 460 millimoli di anidride carbonica e guadagna 632 millimoli di ossigeno. Il rapporto fra ossigeno prodotto e anidride carbonica assorbita si chiama quoziente fotosintetico, e vale $518/480\approx1{,}08$ nella prima prova e $632/460\approx1{,}37$ nella seconda. Corradino Scarpellini calcola anche la retta dei minimi quadrati dell'ossigeno in funzione dell'anidride carbonica: le pendenze sono $-1{,}08$ e $-1{,}37$, e gli incrementi di ogni intervallo di due ore restano vicini a quello medio, con scarti di poche millimoli. Le misure sono regolari, e la differenza fra le due prove è molto più grande della loro dispersione.

## Il modello più semplice {#modello}

Il primo modello è la fotosintesi scritta per un solo atomo di carbonio, con gli zuccheri rappresentati dalla formula $\mathrm{CH_2O}$:
$$\mathrm{CO_2}+\mathrm{H_2O}\longrightarrow\mathrm{CH_2O}+\mathrm{O_2}.$$
La matrice di composizione con le righe del carbonio, dell'idrogeno e dell'ossigeno ha nucleo di dimensione uno, generato da $(-1,-1,1,1)$: per ogni molecola di anidride carbonica assorbita si libera una molecola di ossigeno. Il modello prevede un quoziente uguale a 1. La prova con ammonio dà 1,08, poco sopra; quella con nitrato dà 1,37, molto sopra. Serve un modello che spieghi entrambe le cose.

## L'azoto del nitrato {#nitrato}

Oltre agli zuccheri, le piante contengono proteine, e le proteine contengono azoto, che nelle cellule si trova in una forma ridotta, legato all'idrogeno, come nello ione ammonio. Se l'azoto arriva già come ammonio, la pianta lo incorpora senza bisogno di altre trasformazioni. Se arriva come nitrato, deve prima ridurlo, e la riduzione libera ossigeno. Con le specie $\mathrm{NO_3^-}$, $\mathrm H^+$, $\mathrm{H_2O}$, $\mathrm{NH_4^+}$, $\mathrm{O_2}$ e le righe dell'azoto, dell'idrogeno, dell'ossigeno e della carica, il nucleo della matrice di composizione è generato da $(-1,-2,-1,1,2)$:
$$\mathrm{NO_3^-}+2\,\mathrm H^++\mathrm{H_2O}\longrightarrow\mathrm{NH_4^+}+2\,\mathrm{O_2}.$$
Il controllo è rapido: un atomo di azoto per parte; quattro atomi di idrogeno a sinistra, $2+2$, e quattro a destra; quattro atomi di ossigeno a sinistra, $3+1$, e quattro a destra; carica $-1+2=+1$ a sinistra e $+1$ a destra. Ogni ione nitrato ridotto libera due molecole di ossigeno.

Guendalina ha misurato anche il nitrato consumato nella seconda prova: la soluzione ne ha perso 70 millimoli. Il modello prevede quindi $2\cdot70=140$ millimoli di ossigeno in più rispetto alla sola fotosintesi, e un quoziente
$$\frac{460+140}{460}\approx1{,}30.$$
Il rapporto fra carbonio fissato e azoto assorbito, $460/70\approx6{,}6$, dice che la pianta ha incorporato un atomo di azoto ogni sei o sette atomi di carbonio, come il modello presuppone quando attribuisce tutto il nitrato scomparso alla crescita.

## Lo scarto che resta {#scarto}

Il modello spiega la differenza fra le due prove: 1,30 contro 1,00, cioè 0,30, mentre le misure danno $1{,}37-1{,}08=0{,}29$. Restano però circa 0,07 o 0,08 di troppo in entrambe le prove. Rosalinda chiede alla classe di trovare un'ipotesi che agisca allo stesso modo nelle due prove. La risposta più semplice riguarda la formula $\mathrm{CH_2O}$: la biomassa vera contiene anche grassi e proteine, più ricchi di idrogeno e più poveri di ossigeno degli zuccheri. Per costruirli la pianta deve liberare ancora un po' di ossigeno per ogni atomo di carbonio. L'effetto non dipende dalla forma dell'azoto, e quindi sposta allo stesso modo entrambi i quozienti. Un modello più preciso userebbe una formula media della biomassa misurata in laboratorio.

## La carica e l'acidità {#carica}

Il registro di Guendalina riporta anche il pH della soluzione nutritiva: durante la prova con ammonio è sceso, durante quella con nitrato è salito. Il bilancio della carica lo spiega. Nella prova con ammonio la pianta assorbe ioni positivi e li trasforma in azoto legato nella biomassa, che è neutra: per mantenere la carica, la radice rilascia ioni idrogeno, e la soluzione diventa più acida. Nella prova con nitrato, la riduzione consuma due ioni idrogeno per ogni nitrato, e l'incorporazione dell'ammonio così formato ne restituisce uno: il bilancio netto è un ione idrogeno consumato per ogni nitrato, e la soluzione diventa meno acida. Senza la riga della carica nella matrice di composizione, questo effetto resterebbe invisibile.

## Il giorno e la notte {#notte}

Nelle quasi sedici ore di buio che seguono la luce, le piante continuano a respirare, e la camera fa il percorso inverso. Nella prova con ammonio la notte aggiunge 150 millimoli di anidride carbonica e toglie 155 millimoli di ossigeno. Con la matrice stechiometrica $S$ che ha come colonne la fotosintesi e la respirazione, una opposta all'altra, il bilancio di un giorno intero è $n=n_0+S\xi$, e conta soltanto la differenza fra i due avanzamenti. Il bilancio netto della giornata è di 330 millimoli di anidride carbonica assorbite e 363 di ossigeno prodotte: le piante sono cresciute.

Corradino osserva che, se la fotosintesi e la respirazione procedessero alla stessa velocità media, la composizione dell'aria resterebbe costante pur con entrambe le reazioni attive: è il nucleo destro della matrice $S$, generato da $(1,1)$. Una pianta adulta, che non cresce più, si avvicina a questa situazione; le piantine della camera ne sono lontane. Le quantità conservate, invece, valgono in ogni caso: nella camera chiusa il numero totale di atomi di carbonio, contati nell'aria, nella soluzione e nella biomassa, resta lo stesso, e il carbonio che manca dall'aria si ritrova nelle foglie.

## Domande sui dati {#esercizi}

::: esercizio Il quoziente intervallo per intervallo [base]
Calcola il quoziente fotosintetico per ciascun intervallo di due ore della prova con nitrato. Quale intervallo si discosta di più dalla media?
>>> soluzione
Gli incrementi sono 156/114, 162/117, 156/114 e 158/115, cioè circa 1,37; 1,38; 1,37; 1,37. Tutti gli intervalli sono vicini alla media di 1,37; il secondo è il più lontano, di appena un centesimo.
:::

::: esercizio Il nitrato previsto [medio]
Se il quoziente con nitrato fosse 1,30 esatto secondo il modello semplice, quante millimoli di nitrato avrebbero dovuto essere ridotte per 460 millimoli di carbonio fissato? E se si attribuisse al nitrato tutto lo scarto osservato, con quoziente 1,37?
>>> soluzione
L'ossigeno in più è $0{,}30\cdot460=138$ millimoli, cioè 69 millimoli di nitrato, in accordo con le 70 misurate. Con quoziente 1,37 l'ossigeno in più sarebbe $0{,}37\cdot460\approx170$ millimoli, cioè circa 85 millimoli di nitrato: più di quanto la soluzione ne abbia perso. Lo scarto residuo va quindi attribuito ad altro, per esempio alla composizione della biomassa.
:::

::: esercizio Il bilancio della carica [medio]
Scrivi la reazione netta che descrive l'assorbimento di uno ione nitrato e la sua incorporazione come azoto legato, rappresentato da $\mathrm{NH_3}$, e verifica che consumi un solo ione idrogeno.
>>> soluzione
Sommando $\mathrm{NO_3^-}+2\,\mathrm H^++\mathrm{H_2O}\to\mathrm{NH_4^+}+2\,\mathrm O_2$ e $\mathrm{NH_4^+}\to\mathrm{NH_3}+\mathrm H^+$ si ottiene $\mathrm{NO_3^-}+\mathrm H^++\mathrm{H_2O}\to\mathrm{NH_3}+2\,\mathrm O_2$. Azoto: 1 e 1; idrogeno: $1+2=3$ e 3; ossigeno: $3+1=4$ e 4; carica: $-1+1=0$ e 0. Si consuma un ione idrogeno per ogni nitrato.
:::
