---
id: m08
titolo: Il doppio della velocità
sottotitolo: L'errore di chi pensa che raddoppiando la velocità raddoppino anche lo spazio di frenata e l'energia, ricostruito accanto al relitto di un rover finito in un crepaccio
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: energia cinetica; teorema dell'energia cinetica; lavoro delle forze dissipative; costo energetico
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafi [«Prima di cominciare»](unit:physics-08#apertura) e [«Energia cinetica e teorema lavoro–energia»](unit:physics-08#s-3-3); rapporto della colonia {{colonia}} sull'incidente della pista del ghiacciaio
c-d5: 5^2/(2*0.15*g)
c-d10: 10^2/(2*0.15*g)
c-k5: 0.5*3000*5^2/1000
c-k10: 0.5*3000*10^2/1000
c-ve: sqrt(10^2-2*0.15*g*30)
c-de5: 5^2/(2*0.15*9.80665)
c-de10: 10^2/(2*0.15*9.80665)
---
## Il relitto nel crepaccio {#relitto}

Lungo la pista che scende dal ghiacciaio verso la colonia, poco prima di una curva stretta, un rover da trasporto è incastrato di traverso in un crepaccio, il muso nel ghiaccio e le ruote posteriori sospese nel vuoto. L'autista ne uscì con una spalla lussata, e il rover è rimasto lì come avvertimento. Il rapporto dell'incidente, firmato da Rafael Mendes, ricostruisce l'errore che lo causò, e Rafael lo racconta a ogni nuova squadra che percorre la pista.

## Il ragionamento dell'autista {#ragionamento}

Sulla pista del ghiacciaio la velocità consentita è di cinque metri al secondo, e i cartelli avvertono che per fermarsi servono circa dieci metri. L'autista, in ritardo, scendeva a dieci metri al secondo, il doppio. Sapeva di avere bisogno di più spazio per fermarsi, e aveva fatto un conto rapido: al doppio della velocità, il doppio dello spazio, cioè venti metri. Quando vide il crepaccio aperto di traverso sulla pista, a una trentina di metri, frenò con tutta la forza, sicuro di avere margine. Il rover arrivò al crepaccio ancora in movimento.

Il ragionamento è plausibile. Molte grandezze crescono in proporzione: a velocità doppia, nello stesso tempo, si percorre il doppio della strada. Immaginare che anche lo spazio di frenata segua la stessa regola è naturale.

## Dove sta l'errore {#errore}

Il conto giusto usa il teorema dell'energia cinetica. Durante la frenata, l'unica forza che compie lavoro sul rover è l'attrito fra le ruote e il ghiaccio, una forza costante di intensità $\mu\, m g$, opposta al moto. Il suo lavoro, lungo lo spazio di frenata $d$, vale $-\mu\, m g\, d$, e deve annullare l'energia cinetica iniziale:

$$ -\mu\, m g\, d = 0 - \tfrac12\, m\, v^2 \qquad\Rightarrow\qquad d = \frac{v^2}{2\mu g} . $$

Lo spazio di frenata è proporzionale al quadrato della velocità, perché l'energia cinetica da dissipare è proporzionale al quadrato della velocità, mentre la forza di attrito, che la dissipa, è la stessa a ogni velocità. Con un coefficiente di attrito di circa 0,15 fra le ruote e il ghiaccio della pista, a cinque metri al secondo lo spazio vale circa {{d5|1}} m, il valore dei cartelli. A dieci metri al secondo vale circa {{d10|1}} m: quattro volte tanto, il doppio di quanto l'autista aveva previsto, e più della distanza dal crepaccio.

Il rapporto aggiunge un dettaglio che rende l'errore più evidente. Con trenta metri a disposizione, il rover ha dissipato soltanto una parte della sua energia cinetica: arrivato al crepaccio dopo una frenata lunga quanto la distanza disponibile, aveva ancora una velocità di circa {{ve|1}} m/s, abbastanza per cadere dentro.

## L'energia e non la velocità {#energia}

La stessa confusione compare nella pianificazione dei consumi. Un rover di tre tonnellate che viaggia a cinque metri al secondo ha un'energia cinetica di circa {{k5|1}} kJ; a dieci metri al secondo ne ha circa {{k10|0}}, quattro volte di più. Ogni volta che il rover si ferma, quell'energia va dissipata dai freni, e ogni volta che riparte va fornita dal motore. Su un percorso con molte fermate, raddoppiare la velocità di crociera quadruplica l'energia spesa per accelerare e frenare. Il capitolo introduttivo del libro della galassia propone lo stesso errore con una navetta: chi prevede un consumo doppio per una velocità doppia sottovaluta l'energia cinetica di un fattore due.

L'errore nasce dal confondere due grandezze diverse. La velocità cresce in proporzione al tempo di accelerazione, se la forza è costante; l'energia cinetica cresce in proporzione allo spazio di accelerazione. Raddoppiare la velocità con la stessa forza richiede il doppio del tempo e quattro volte lo spazio, e lo stesso vale, all'inverso, per fermarsi.

## Il pianeta e la Terra {#terra}

Su {{pianeta}}, con una gravità minore di quella terrestre, la forza di attrito a parità di coefficiente è più piccola, e gli spazi di frenata sono più lunghi. Lo stesso rover, sullo stesso ghiaccio, sulla Terra si fermerebbe in circa {{de5|1}} m da cinque metri al secondo e in circa {{de10|1}} m da dieci. Le squadre appena arrivate dalla Terra, abituate agli spazi di frenata terrestri, tendono a sottovalutare quelli del pianeta di più del dieci per cento, e i cartelli della pista lo ricordano.

## Il tempo di reazione {#reazione}

Il rapporto di Rafael aggiunge un secondo effetto, che peggiora le cose. Prima di frenare, un autista impiega circa un secondo per vedere l'ostacolo, capire che cosa sta succedendo e premere il freno, e in quel secondo il rover continua alla velocità iniziale. A cinque metri al secondo, il tempo di reazione aggiunge cinque metri allo spazio di frenata; a dieci metri al secondo, dieci. Lo spazio di reazione cresce in proporzione alla velocità, lo spazio di frenata con il suo quadrato, e lo spazio di arresto complessivo è la somma dei due. Per il rover del crepaccio, partito a dieci metri al secondo, lo spazio di arresto completo era di circa cinquanta metri, contro i trenta disponibili.

La somma dei due termini spiega anche perché l'errore dell'autista sembra ragionevole a velocità basse. A velocità molto basse domina lo spazio di reazione, proporzionale alla velocità, e la regola del doppio funziona quasi; a velocità alte domina lo spazio di frenata, e la regola del doppio sottostima lo spazio sempre di più. L'intuizione costruita guidando piano, in un cortile, tradisce sulla pista del ghiacciaio.

## Come lo si evita {#regola}

La regola che Rafael insegna alle squadre è breve: lo spazio di frenata cresce con il quadrato della velocità. Per raddoppiare la velocità con la stessa sicurezza, la visibilità davanti al rover deve quadruplicare. I cartelli della pista del ghiacciaio, dopo l'incidente, riportano tre numeri invece di uno: dieci metri a cinque metri al secondo, ventitré metri a sette e mezzo, quaranta metri a dieci.

## Esercizi {#esercizi}

::: esercizio Il triplo della velocità [base]
Quanto spazio serve al rover per fermarsi sul ghiaccio della pista da 15 m/s?
>>> soluzione
Nove volte lo spazio a 5 m/s: circa $9 \times {{d5|1}} \approx 91$ m.
:::

::: esercizio La velocità al crepaccio [medio]
Verifica il valore della velocità del rover al crepaccio con il teorema dell'energia cinetica, per una frenata di 30 m da 10 m/s. Quale velocità avrebbe avuto il rover se il crepaccio fosse stato a 20 m?
>>> soluzione
$v^2 = 10^2 - 2 \times 0{,}15 \times {{g|2}} \times 30 \approx 25{,}6$, quindi $v \approx 5{,}1$ m/s. Con 20 m, $v^2 \approx 50{,}4$ e $v \approx 7{,}1$ m/s: l'attrito avrebbe agito per un tratto più breve.
:::
