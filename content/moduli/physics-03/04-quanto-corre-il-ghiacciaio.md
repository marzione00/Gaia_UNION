---
id: m04
titolo: Quanto corre il ghiacciaio
sottotitolo: Cinque paline piantate fra i seracchi, un mese di misure con la stazione totale e la verifica che il ghiaccio scorre a velocità costante
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:seracchi
concetti: moto rettilineo uniforme; velocità media; retta dei minimi quadrati per la legge oraria; grafico posizione-tempo e pendenza; unità di velocità e conversioni; modelli e dominio di validità
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafo «Casi di studio e attività sperimentali»; L. Agassiz, Système glaciaire (1847), sulle misure del ghiacciaio dell'Unteraar; W. S. B. Paterson e K. M. Cuffey, The Physics of Glaciers, 4ª edizione (2010); I. Joughin e altri, Further summer speedup of Jakobshavn Isbræ, The Cryosphere 8 (2014) 209; le misure sono di fantasia
c-vy: 0.11004*365
c-vg: 0.11004*year
c-ts: 2000/0.11004/365
---
## Le paline fra i seracchi {#paline}

A monte della colonia il ghiacciaio scende da un altopiano attraverso una gola, e nella parte più ripida si spezza in seracchi, blocchi e torri di ghiaccio separati da crepacci. Mirela Popescu, la glaciologa della colonia, vuole sapere quanto velocemente scorre il ghiaccio in quel punto, perché il fronte del ghiacciaio avanza verso il deposito dei rover. All'inizio di un mese pianta cinque paline di alluminio in una fila trasversale, da una sponda all'altra della lingua di ghiaccio, nei tratti piani fra un crepaccio e l'altro. Ogni cinque giorni misura la posizione di ciascuna palina con la stazione totale, piazzata su un pilastro di roccia sulla sponda.

L'idea non è nuova. Negli anni Quaranta dell'Ottocento il naturalista svizzero Louis Agassiz piantò una fila di pali attraverso il ghiacciaio dell'Unteraar, nelle Alpi bernesi, e scoprì che dopo qualche tempo la fila si era incurvata: il ghiaccio al centro della lingua scorreva più velocemente di quello vicino alle sponde. Il ghiaccio si comporta come un fluido molto viscoso, frenato dalle pareti della valle.

## La misura {#misura}

Per ogni palina la stazione totale dà tre coordinate. Mirela le trasforma in una sola posizione, la distanza percorsa lungo la direzione di scorrimento del ghiacciaio, misurata da dove la palina si trovava il primo giorno. Il ghiaccio, nel tratto misurato, scorre in linea quasi retta, e la descrizione a una dimensione basta. L'incertezza della stazione totale su una distanza di qualche centinaio di metri è di qualche millimetro; Mirela la stima in 4 millimetri per ogni posizione, tenendo conto anche dell'inclinazione delle paline, che il vento e la neve spostano un poco.

Per la palina centrale, la terza, il quaderno riporta:

| Giorno | 0 | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|---|
| Posizione (m) | 0,000 | 0,548 | 1,102 | 1,651 | 2,196 | 2,752 | 3,301 |

## L'analisi {#analisi}

Il grafico posizione-tempo dei sette punti è, a occhio, una retta. La retta dei minimi quadrati ha una pendenza di 0,1100 m al giorno e un'intercetta di mezzo millimetro, compatibile con zero. I residui, cioè le differenze fra le posizioni misurate e quelle della retta, valgono fra $-4$ e $+2$ millimetri, e la loro deviazione standard, circa 2 millimetri, è un poco minore dell'incertezza stimata per ogni misura. I residui cambiano segno senza regolarità, senza crescere con il tempo e senza formare un arco. Entro le incertezze, la palina si è mossa di moto uniforme per tutto il mese.

L'incertezza della pendenza, con sette punti distribuiti su trenta giorni e 4 millimetri di incertezza ciascuno, vale circa 0,15 millimetri al giorno. La velocità del ghiaccio al centro della lingua si scrive quindi

$$ v = (0{,}1100 \pm 0{,}0002)\ \mathrm{m/giorno} . $$

In unità più adatte ai ghiacciai, sono circa {{vy|0}} metri all'anno terrestre, oppure circa {{vg|1}} metri in un anno di {{pianeta}}, che dura {{year|0}} giorni terrestri.

## Da dove viene l'incertezza della pendenza {#incertezza}

Il valore di 0,15 millimetri al giorno non è un'impressione. Per una retta dei minimi quadrati con incertezze uguali $\sigma$ su tutte le posizioni, l'incertezza della pendenza vale

$$ \sigma_v = \frac{\sigma}{\sqrt{\sum_i (t_i - \bar t)^2}} . $$

Con i sette giorni di misura, da 0 a 30, il tempo medio vale 15 giorni, e la somma dei quadrati degli scarti dei tempi vale $15^2 + 10^2 + 5^2 + 0 + 5^2 + 10^2 + 15^2 = 700$ giorni². La radice vale circa 26,5 giorni, e 4 millimetri divisi per 26,5 giorni danno circa 0,15 millimetri al giorno.

La formula dice anche come migliorare la misura. L'incertezza della pendenza diminuisce se le misure sono più precise, se sono più numerose e soprattutto se sono distribuite su un intervallo di tempo più lungo, perché gli scarti dei tempi entrano al quadrato. Raddoppiare la durata della campagna, a parità di numero di misure, dimezza l'incertezza; raddoppiare il numero di misure nello stesso mese la riduce soltanto di circa il trenta per cento. Per questo Mirela preferisce misurare poche volte per molto tempo, piuttosto che molte volte per poco.

## Il profilo trasversale {#profilo}

Le cinque paline, analizzate allo stesso modo, danno cinque velocità:

| Palina | 1 (sponda sinistra) | 2 | 3 (centro) | 4 | 5 (sponda destra) |
|---|---|---|---|---|---|
| Velocità (m/giorno) | 0,031 | 0,083 | 0,110 | 0,087 | 0,028 |

Il profilo è quello che aveva visto Agassiz: massimo al centro, minimo vicino alle sponde, quasi simmetrico. Ogni palina si muove di moto uniforme, ma con una velocità diversa dalle altre. Dopo un mese la fila, che il primo giorno era diritta, è diventata un arco, con il centro più avanti di oltre due metri rispetto alle estremità. Mirela fotografa l'arco dal pilastro: è la prova visiva che il ghiacciaio scorre come un fluido.

## Il confronto con la Terra {#terra}

I ghiacciai terrestri delle valli alpine scorrono di solito di qualche decina fino a qualche centinaio di metri all'anno; i più rapidi, le lingue che sfociano in mare in Groenlandia, superano la decina di chilometri all'anno, e quello di Jakobshavn ha raggiunto nell'estate del 2012 circa 17 chilometri all'anno, più di quaranta metri al giorno. Il ghiacciaio della colonia, con una quarantina di metri all'anno, è lento. Le ragioni sono due. Il ghiaccio, a {{Tc|0}} gradi in media alla superficie, è molto freddo e quindi molto più rigido del ghiaccio alpino, che sta vicino al punto di fusione. E alla base del ghiacciaio manca l'acqua di fusione che sulla Terra lubrifica il letto e fa scivolare la massa sulla roccia: un ghiacciaio di questo tipo scorre quasi soltanto per deformazione interna.

## I limiti del moto uniforme {#limiti}

Il moto uniforme descrive bene un mese di misure. Su tempi più lunghi Mirela si aspetta cambiamenti. L'inverno del pianeta è lungo e freddo, perché l'asse è inclinato di più di venti gradi, e il ghiaccio più freddo dovrebbe rallentare; la neve che si accumula sull'altopiano aumenta lo spessore e la pendenza, e dovrebbe accelerarlo. Per questo il programma prevede di ripetere la misura per un anno intero del pianeta, e di confrontare le pendenze di mese in mese. Un modello va giudicato nel suo dominio di validità: qui, un mese e la parte centrale della gola.

Il fronte del ghiacciaio sta a circa due chilometri dal deposito dei rover. A {{vy|0}} metri all'anno, se il fronte avanzasse con la velocità del ghiaccio al centro e senza fondere, lo raggiungerebbe in circa {{ts|0}} anni terrestri. Il fronte, però, perde ghiaccio per sublimazione e per crolli, e avanza più lentamente del ghiaccio che lo alimenta: la stima è un limite superiore della velocità di avanzamento, e quindi un limite inferiore del tempo.

## Domande di controllo {#controllo}

::: esercizio L'arco delle paline [base]
Dopo 30 giorni, di quanto è più avanti la palina centrale rispetto alla palina 1? Esprimi la velocità della palina 1 in centimetri al giorno.
>>> soluzione
La palina centrale si sposta di $0{,}110 \times 30 = 3{,}30$ m, la palina 1 di $0{,}031 \times 30 \approx 0{,}93$ m: la differenza è di circa 2,4 m. La palina 1 si muove a 3,1 cm al giorno.
:::

::: esercizio Due misure soltanto [medio]
Se Mirela avesse misurato la palina centrale soltanto il primo e l'ultimo giorno, con 4 mm di incertezza ciascuna volta, quale incertezza avrebbe avuto sulla velocità? Che cosa avrebbe perso, oltre alla precisione?
>>> soluzione
$\sqrt 2 \times 0{,}004/30 \approx 0{,}00019$ m al giorno, un poco più dell'incertezza ottenuta con la retta, circa 0,00015 m al giorno. Avrebbe perso soprattutto la verifica del modello: con due punti ogni moto sembra uniforme, e i residui non si possono calcolare.
:::
