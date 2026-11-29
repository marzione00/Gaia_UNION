---
id: m05
titolo: Due fogli d'alluminio
sottotitolo: Esperimento sul bancone delle serre, dove due fogli d'alluminio da cucina e una pila di pellicole trasparenti diventano un condensatore piano, per verificare che la capacità cresce con l'area e cala con la distanza e per misurare la costante dielettrica della plastica
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre
concetti: condensatore piano; capacità; dielettrici e costante dielettrica; polarizzazione e campo di spostamento; condensatori in serie e in parallelo
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafo «Potenziale, conduttori, capacità e dielettrici»; i valori misurati sono di fantasia
---
## Il bancone delle serre {#bancone}

Le serre di Isse sono capannoni a tenuta dove le colture della colonia crescono sotto lampade, a un bar e a temperatura controllata. Sul bancone degli attrezzi, fra vasi e sacchi di substrato, Elisa Lombardi ha steso due fogli d'alluminio da cucina, ciascuno di 20 per 30 centimetri, una pila di pellicole trasparenti di poliestere dello spessore di un decimo di millimetro, una lastra di vetro pesante e un multimetro che fra le sue funzioni ha la misura della capacità. Vuole verificare la formula del condensatore piano con materiali che chiunque nella colonia può procurarsi.

## Il montaggio {#montaggio}

Elisa posa un foglio d'alluminio sul bancone, lo copre con una pellicola, ci appoggia sopra il secondo foglio, spostato di qualche centimetro in modo che i lembi sporgenti servano da contatti, e schiaccia tutto con la lastra di vetro. Le armature affacciate occupano un'area di 20 per 30 centimetri, cioè $A = 0{,}060$ m². Con i puntali del multimetro sui due lembi legge la capacità. Poi aggiunge una seconda pellicola, una terza, fino a cinque, misurando ogni volta.

Il multimetro misura la capacità caricando il condensatore con una piccola corrente nota e cronometrando quanto impiega la tensione a salire di una quantità fissata: con $C = Q/V$ e $Q = It$ il conto è immediato. Le tensioni in gioco sono di pochi volt, e l'esperimento è sicuro.

## Le misure {#misure}

| Pellicole | Spessore (mm) | Capacità (nF) |
|---|---|---|
| 1 | 0,10 | 15,0 |
| 2 | 0,20 | 7,6 |
| 3 | 0,30 | 5,1 |
| 4 | 0,40 | 3,9 |
| 5 | 0,50 | 3,1 |

A prima vista la capacità è inversamente proporzionale allo spessore: raddoppiando le pellicole si dimezza, quintuplicandole si riduce a circa un quinto. Per controllarlo meglio Elisa riporta la capacità in funzione dell'inverso del numero di pellicole. I punti cadono quasi su una retta, con una pendenza di circa 14,8 nF e un'intercetta di circa 0,16 nF.

L'intercetta è la capacità che resterebbe con uno spessore infinito: è la capacità parassita dei puntali e dei lembi sporgenti, che fanno da piccolo condensatore anche loro. È in parallelo con quella delle armature, e si somma a essa in ogni misura.

## La costante dielettrica {#costante}

Per una pellicola sola, la formula del condensatore piano dà

$$C = \varepsilon_r \varepsilon_0 \frac{A}{d} = \varepsilon_r \cdot \frac{8{,}854 \times 10^{-12} \cdot 0{,}060}{1{,}0 \times 10^{-4}}\ \text{F} = \varepsilon_r \cdot 5{,}31\ \text{nF}.$$

Confrontandola con la pendenza della retta, 14,8 nF, si ottiene

$$\varepsilon_r \approx \frac{14{,}8}{5{,}31} \approx 2{,}8.$$

Le tabelle danno per il poliestere una costante dielettrica di circa 3,2. Il valore misurato è più basso, ed Elisa ne cerca la ragione. I fogli d'alluminio da cucina sono stropicciati, e fra il metallo e la pellicola restano sottilissimi strati d'aria. Ogni strato d'aria è un condensatore in serie con quello di plastica, con una costante dielettrica quasi uguale a uno: la capacità complessiva scende. Uno strato d'aria complessivo di circa cinque millesimi di millimetro, venti volte più sottile della pellicola, basterebbe a spiegare la differenza. Per verificarlo Elisa ripete la prima misura premendo sul vetro con tutto il suo peso: la capacità sale a 15,9 nF, e la costante dielettrica apparente si avvicina a 3.

## L'area {#area}

Nella seconda serie di misure Elisa tiene due pellicole fra le armature e fa scorrere il foglio superiore, riducendo la parte affacciata:

| Area affacciata | Capacità (nF) |
|---|---|
| intera | 7,6 |
| tre quarti | 5,7 |
| metà | 3,8 |
| un quarto | 2,0 |

Questa volta la capacità è proporzionale all'area, con la stessa piccola intercetta di circa 0,1 nF. Le parti dei fogli che non si sovrappongono contribuiscono pochissimo, perché il campo fra le armature si concentra dove esse sono affacciate.

## Che cosa fa la plastica {#plastica}

Elisa prova infine a sostituire la pellicola con un foglio di carta dello stesso spessore e poi con un foglio di carta bagnato e strizzato. La carta asciutta dà una capacità simile a quella della plastica; quella umida una capacità molto più alta e instabile, che cala mentre la carta asciuga sotto le lampade. L'acqua ha una costante dielettrica di circa 80 a temperatura ambiente, e le sue molecole, che hanno un dipolo permanente, si orientano nel campo e lo riducono molto. La carta umida, però, lascia passare anche un po' di corrente, e il multimetro la scambia in parte per capacità: un isolante che conduce è un cattivo dielettrico.

## Una bottiglia di Leida in barattolo {#barattolo}

Prima di riporre i fogli, Elisa prova a costruire una bottiglia di Leida come quelle del Settecento. Prende un barattolo di plastica con pareti di due millimetri, del raggio di quattro centimetri, e lo fodera dentro e fuori di alluminio fino a dieci centimetri d'altezza, fondo compreso. Le due fodere sono le armature, la parete il dielettrico. L'area affacciata è circa quella del cilindro più il fondo, $2\pi rh + \pi r^2 \approx 0{,}030$ m², e con la costante dielettrica del polipropilene, circa 2,3, la formula del condensatore piano dà

$$C \approx \frac{2{,}3 \cdot 8{,}85 \times 10^{-12} \cdot 0{,}030}{0{,}0020}\ \text{F} \approx 0{,}31\ \text{nF}.$$

Il multimetro segna 0,29 nF. La formula piana va bene perché lo spessore della parete è molto minore del raggio del barattolo, e la curvatura conta poco. Caricata a diecimila volt con un piccolo generatore a strofinio, la bottiglia porterebbe circa tre microcoulomb e una quindicina di millijoule: abbastanza per una scossa secca, come quelle che spaventarono Kleist e Musschenbroek, e troppo poco per fare danni seri.

::: esercizio La parete più sottile [base]
Se Elisa usasse un barattolo identico con pareti di 1 mm, come cambierebbero capacità ed energia alla stessa tensione?
>>> soluzione
La capacità raddoppia, circa 0,6 nF, e l'energia $\frac12CV^2$ raddoppia anch'essa; la parete più sottile reggerebbe però una tensione massima dimezzata.
:::

## Riassunto {#riassunto}

Due fogli d'alluminio separati da pellicole di plastica formano un condensatore piano la cui capacità, misurata con un multimetro, risulta inversamente proporzionale allo spessore e proporzionale all'area affacciata, a meno di una piccola capacità parassita in parallelo. La pendenza della retta della capacità in funzione dell'inverso dello spessore dà la costante dielettrica della plastica, un poco inferiore al valore delle tabelle per colpa degli strati d'aria in serie fra metallo e pellicola.

## Domande di controllo {#controllo}

::: esercizio Sei pellicole [base]
Quale capacità ci si aspetta con sei pellicole, usando la pendenza e l'intercetta trovate?
>>> soluzione
$C \approx 14{,}8/6 + 0{,}16 \approx 2{,}6$ nF.
:::

::: esercizio Lo strato d'aria [medio]
Con una pellicola di 0,10 mm di costante 3,2 e uno strato d'aria complessivo di 0,005 mm, quale costante dielettrica apparente si ricava usando nella formula il solo spessore della pellicola?
>>> soluzione
I due strati sono condensatori in serie, e lo spessore equivalente di vuoto vale $0{,}10/3{,}2 + 0{,}005 \approx 0{,}036$ mm. La costante apparente è $0{,}10/0{,}036 \approx 2{,}8$, il valore misurato da Elisa.
:::

::: esercizio La capacità parassita [medio]
Perché la capacità parassita dei puntali si somma a quella delle armature, invece di combinarsi con la regola della serie?
>>> soluzione
I puntali e i lembi sono collegati agli stessi due morsetti delle armature e stanno alla stessa tensione: sono un condensatore in parallelo, e le capacità in parallelo si sommano.
:::
