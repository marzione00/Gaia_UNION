---
id: m12
titolo: La frenata registrata
sottotitolo: Sei secondi e mezzo di velocità di un rover in frenata, letti per trovare il tempo di reazione, la decelerazione e lo spazio di arresto
tipo: dati
livello: applica
minuti: 35
luogo: sito:abbandonato
concetti: tempo di reazione e distanza di arresto; decelerazione e segno dell'accelerazione; grafico velocità-tempo e area del trapezio; moti a tratti; accelerazione media; relazione fra velocità e spostamento
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafi «Tempi di reazione, frenata e sicurezza stradale» e «Grafici del moto: pendenze e aree»; i dati della prova sono di fantasia
c-mu: 4.013/g
---
## La pista di prova {#pista}

L'avamposto abbandonato sulla piana a nord ha ancora un lungo piazzale di cemento, costruito dalla prima spedizione per l'atterraggio delle navette. Bruno Ferraz lo usa come pista di prova per le frenate dei rover. Un rover carico viaggia a velocità costante; a un segnale luminoso posto a lato della pista, l'autista frena con tutta la forza. Un sensore di bordo registra la velocità ogni mezzo secondo, a partire dall'istante in cui si accende il segnale.

## I dati {#dati}

| $t$ (s) | 0,0 | 0,5 | 1,0 | 1,5 | 2,0 | 2,5 | 3,0 | 3,5 | 4,0 | 4,5 | 5,0 | 5,5 | 6,0 | 6,5 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $v$ (m/s) | 20,0 | 20,0 | 19,9 | 18,1 | 16,0 | 14,1 | 12,0 | 10,0 | 8,0 | 6,1 | 4,0 | 2,0 | 0,1 | 0,0 |

Il sensore ha un'incertezza di circa un decimo di metro al secondo.

## Tre tratti {#tratti}

Il grafico velocità-tempo mostra tre tratti. Nel primo, fino a circa un secondo, la velocità resta a 20 m/s: è il tempo di reazione dell'autista, più il tempo che l'impianto frenante impiega a entrare in azione. Il valore a un secondo, 19,9 m/s, suggerisce che la frenata sia cominciata poco prima, intorno a 0,9 secondi. Nel secondo tratto, da un secondo e mezzo a cinque secondi e mezzo, la velocità scende in modo quasi perfettamente lineare. Nel terzo, dopo sei secondi, il rover è fermo.

Fra il primo e il secondo tratto c'è un passaggio breve, fra 0,9 e 1,5 secondi, in cui la decelerazione cresce: i freni impiegano qualche decimo di secondo a raggiungere la pressione piena. Il moto del rover è quindi un moto a tratti: uniforme, poi con accelerazione variabile per un istante, poi uniformemente decelerato.

## La decelerazione {#decelerazione}

Nel tratto lineare, la retta dei minimi quadrati sui nove punti fra 1,5 e 5,5 secondi ha una pendenza di circa $-4{,}01$ m/s². I residui sono tutti di qualche centesimo di metro al secondo, entro l'incertezza del sensore. La decelerazione è costante, e il modello del moto uniformemente decelerato descrive bene la frenata.

Il valore è vicino a quello previsto per un'aderenza di 0,5 fra le ruote e il cemento: $0{,}5 \times {{g|2}} \approx 4{,}01$ m/s². Ricavando il coefficiente di aderenza dalla decelerazione misurata si ottiene circa {{mu|2}}. Bruno annota il valore nel registro della sicurezza come aderenza del rover carico su cemento asciutto.

La retta del tratto lineare, prolungata, taglia l'asse dei tempi a 6,0 secondi: l'istante dell'arresto, in accordo con il dato a 6,0 secondi, 0,1 m/s, che è zero entro l'incertezza. Prolungata all'indietro fino alla velocità iniziale di 20 m/s, la retta arriva a circa un secondo: è l'istante in cui una frenata istantanea avrebbe dovuto cominciare per dare lo stesso arresto. È un buon modo di definire il tempo di reazione efficace, che include la fase di salita della pressione nei freni.

## Lo spazio di arresto {#spazio}

Lo spazio percorso dall'accensione del segnale all'arresto è l'area sotto il grafico velocità-tempo. Con i dati a intervalli di mezzo secondo, l'area si calcola con la regola dei trapezi: ogni striscia fra due misure successive è un trapezio con basi uguali alle due velocità e altezza mezzo secondo. La somma dei tredici trapezi vale circa 70,2 metri.

Il calcolo con il modello a due tratti dà lo stesso risultato. Durante il tempo di reazione efficace, un secondo a 20 m/s, il rover percorre 20 metri. Durante la frenata, con la relazione senza il tempo, percorre $20^2/(2 \times 4{,}01) \approx 49{,}9$ metri. In tutto 69,9 metri, a tre decimi di metro dal calcolo con i trapezi. Il modello è confermato, e permette di prevedere lo spazio di arresto ad altre velocità senza ripetere la prova.

## Che cosa dicono i dati {#conclusioni}

La prova ha separato le due parti dell'arresto con i dati, invece di supporle. Il tempo di reazione efficace, un secondo, è dentro i valori usuali per un autista attento che aspetta un segnale; nella guida reale, quando l'ostacolo è inatteso, il tempo è più lungo, spesso di un secondo e mezzo o più. La decelerazione, circa quattro metri al secondo quadrato, è quella consentita dall'aderenza sul cemento del pianeta. Lo spazio di arresto da 72 km/h, circa settanta metri, è quello che il modulo sull'incidente del relitto aveva calcolato; ora è misurato.

Bruno ripete la prova sulla pista di terra battuta, asciutta e bagnata, e costruisce una tabella delle aderenze per il corso di guida. Ogni riga della tabella nasce da un grafico come questo, con la stessa lettura: la pendenza dà la decelerazione, l'area dà lo spazio, il tratto piano iniziale dà il tempo di reazione.

## La tabella del corso di guida {#tabella}

Con i due numeri ricavati dalla prova, un tempo di reazione efficace e una decelerazione, Bruno costruisce la tabella che i futuri autisti della colonia devono imparare. Per l'ostacolo inatteso usa un tempo di reazione di un secondo e mezzo, mezzo secondo in più di quello misurato con il segnale luminoso; per la decelerazione usa il valore misurato sul cemento asciutto e quello misurato, con una seconda prova, sulla terra battuta bagnata.

A 30 km/h la distanza di arresto vale circa 21 metri sull'asciutto e circa 27 sul bagnato; a 50 km/h circa 45 e 61 metri; a 70 km/h circa 76 e 108 metri. La tabella mostra a colpo d'occhio quanto cresce in fretta la distanza: la velocità poco più che raddoppia, da 30 a 70 km/h, e la distanza di arresto sul bagnato quadruplica. La colonna del bagnato è la più importante, perché è quella che gli autisti, abituati alla pista asciutta, tendono a sottovalutare.

Ogni numero della tabella porta con sé le ipotesi da cui viene: un rover carico, pneumatici in buono stato, un autista attento. Bruno lo scrive in fondo alla tabella, insieme alla data della prova, perché nessuno scambi la tabella per una legge di natura: è il risultato di una misura, e va rifatta quando cambiano i rover o le piste.

## Domande di controllo {#controllo}

::: esercizio Da 54 km/h [medio]
Con il tempo di reazione efficace di 1,0 s e la decelerazione misurata di 4,01 m/s², quanto spazio serve per fermarsi partendo da 54 km/h?
>>> soluzione
54 km/h sono 15 m/s. Reazione: 15 m. Frenata: $15^2/(2 \times 4{,}01) \approx 28{,}1$ m. In tutto circa 43 m.
:::

::: esercizio Un autista distratto [base]
Se il tempo di reazione efficace fosse di 2,0 s invece di 1,0 s, di quanto aumenterebbe lo spazio di arresto da 20 m/s?
>>> soluzione
La distanza di reazione passerebbe da 20 a 40 m; la frenata resterebbe di circa 50 m. Lo spazio di arresto aumenterebbe di 20 m, da circa 70 a circa 90 m.
:::

::: esercizio Dalla tabella [medio]
Con un tempo di reazione di 1,5 s e una decelerazione sul bagnato di 2,4 m/s², verifica la distanza di arresto a 50 km/h riportata nella tabella del corso di guida.
>>> soluzione
50 km/h sono circa 13,9 m/s. Reazione: circa 20,8 m. Frenata: $13{,}9^2/(2 \times 2{,}4) \approx 40{,}2$ m. Arresto: circa 61 m, come nella tabella.
:::
