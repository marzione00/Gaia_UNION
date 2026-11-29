---
id: m01
titolo: Quando la velocità cambia
sottotitolo: Il carrello del molo di {{colonia}}, una tabella di velocità e la grandezza che misura quanto rapidamente cambiano
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: accelerazione media; accelerazione istantanea; moto uniformemente accelerato; legge della velocità; decelerazione e segno dell'accelerazione; grafico velocità-tempo e area del trapezio; caduta libera e accelerazione di gravità
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafi «Moto uniformemente accelerato» e «Grafici del moto: pendenze e aree»; la scena del molo è di fantasia
c-am: 1.2
c-sc: 0.5*6*5+6*1
c-ac: (100/3.6)/10
c-ag: g/9.80665
c-v3: g*3
c-vk: v3*3.6
---
## Il carrello del molo {#molo}

Il molo di {{colonia}} si allunga per duecento metri dentro la laguna, e sul molo corre un binario. Un carrello elettrico porta le casse dalle barche ai magazzini. Ilse Varga, l'ingegnera che cura gli impianti di trasporto della colonia, deve verificare che il carrello acceleri come previsto dal costruttore, senza strappi che farebbero scivolare le casse. Fissa al carrello un tachimetro che registra la velocità ogni secondo, e lo fa partire da fermo.

Il registro della prova contiene una tabella:

| $t$ (s) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $v$ (m/s) | 0,0 | 1,2 | 2,4 | 3,6 | 4,8 | 6,0 | 6,0 | 6,0 |

Per cinque secondi la velocità cresce, sempre della stessa quantità ogni secondo; poi resta costante. Il carrello ha raggiunto la sua velocità di marcia. Questo capitolo introduce la grandezza che descrive il primo tratto, l'accelerazione, e il moto in cui l'accelerazione è costante.

## L'accelerazione media {#media}

Fra due istanti, la variazione della velocità divisa per la durata dell'intervallo si chiama accelerazione media:

$$ a_m = \frac{\Delta v}{\Delta t} = \frac{v_2 - v_1}{t_2 - t_1} . $$

Fra 0 e 5 secondi il carrello passa da 0 a 6,0 m/s, e l'accelerazione media vale $6{,}0/5 = 1{,}2$ metri al secondo per ogni secondo. L'unità si scrive m/s², metri al secondo quadrato, e conviene leggerla nel modo più concreto: un'accelerazione di 1,2 m/s² significa che la velocità aumenta di 1,2 m/s in ogni secondo. Fra 5 e 7 secondi la velocità non cambia, e l'accelerazione media è nulla.

L'accelerazione è legata alla velocità come la velocità è legata alla posizione. La velocità dice quanto rapidamente cambia la posizione; l'accelerazione dice quanto rapidamente cambia la velocità. Il libro della galassia introduce le due grandezze in parallelo nel paragrafo sul [moto uniformemente accelerato](unit:physics-04#s-1-9).

## Il segno dell'accelerazione {#segno}

L'accelerazione, come la velocità, ha un segno, che dipende dal verso positivo scelto. Con il verso positivo lungo il molo verso i magazzini, il carrello che parte ha velocità positiva e crescente: l'accelerazione è positiva. Quando il carrello frena davanti ai magazzini, la velocità resta positiva e diminuisce: l'accelerazione è negativa.

Il linguaggio comune chiama decelerazione ogni frenata, ma il segno dell'accelerazione dice qualcosa di più preciso. Sul viaggio di ritorno, verso le barche, la velocità del carrello è negativa. Se il carrello accelera verso le barche, la velocità diventa sempre più negativa, e l'accelerazione è negativa; se frena prima di arrivare in fondo al molo, la velocità diventa meno negativa, e l'accelerazione è positiva. La regola semplice è questa: un oggetto aumenta la propria velocità in modulo quando velocità e accelerazione hanno lo stesso segno, e la diminuisce quando hanno segni opposti. Un'accelerazione negativa, da sola, lascia aperta la domanda se l'oggetto stia frenando.

## L'accelerazione in un istante {#istantanea}

Nella prova del carrello l'accelerazione media vale 1,2 m/s² in ogni intervallo del primo tratto, per quanto breve. In molti moti reali le cose vanno diversamente: un rover che parte su sabbia molle accelera di più quando le ruote fanno presa e di meno quando slittano. Come per la velocità, si definisce allora un'accelerazione istantanea, come limite dell'accelerazione media su intervalli sempre più brevi:

$$ a(t) = \lim_{\Delta t \to 0} \frac{v(t + \Delta t) - v(t)}{\Delta t} = \frac{dv}{dt} . $$

Nel grafico velocità-tempo l'accelerazione istantanea è la pendenza della retta tangente alla curva. Nel grafico del carrello il primo tratto è una retta con pendenza 1,2 m/s², il secondo una retta orizzontale con pendenza nulla; nel punto di passaggio, a 5 secondi, l'accelerazione cambia bruscamente. Un costruttore attento evita queste brusche variazioni, perché le casse sul carrello le sentono come uno strattone.

## Il moto uniformemente accelerato {#uniformemente}

Un moto su una retta in cui l'accelerazione è costante si chiama moto rettilineo uniformemente accelerato. Il primo tratto della prova del carrello è di questo tipo. Se l'accelerazione vale $a$ e la velocità all'istante zero vale $v_0$, in un tempo $t$ la velocità cambia di $a\,t$, e la legge della velocità si scrive

$$ v(t) = v_0 + a\,t . $$

Per il carrello, con $v_0 = 0$ e $a = 1{,}2$ m/s², la legge dà $v = 1{,}2\,t$, e riproduce la tabella fino a 5 secondi. Il grafico velocità-tempo di un moto uniformemente accelerato è una retta, con pendenza uguale all'accelerazione e intercetta uguale alla velocità iniziale: lo stesso ruolo che, nel moto uniforme, aveva il grafico posizione-tempo.

Il moto uniforme è il caso particolare con $a = 0$. Quando l'accelerazione cambia nel tempo, come all'avvio di un rover su sabbia, il moto è vario, e la legge della velocità si ricostruisce passo dopo passo, come mostra il terzo capitolo del pianeta.

## Lo spostamento sotto la retta {#area}

L'area sotto il grafico velocità-tempo dà lo spostamento anche quando la velocità cambia. Nel primo tratto della prova, fra 0 e 5 secondi, la regione sotto la retta è un triangolo di base 5 s e altezza 6,0 m/s: lo spostamento vale $\tfrac12 \times 5 \times 6{,}0 = 15$ m. Nel secondo tratto, fra 5 e 7 secondi, è un rettangolo di base 2 s e altezza 6,0 m/s: altri 12 m. In 7 secondi il carrello ha percorso 27 m. Il secondo capitolo del pianeta trasforma questa osservazione nelle leggi del moto accelerato.

Il triangolo dice anche una cosa meno ovvia. Nei primi cinque secondi il carrello ha percorso 15 m, la metà di quanto avrebbe percorso andando sempre alla velocità finale di 6,0 m/s. La velocità media del tratto accelerato è 3,0 m/s, la media fra la velocità iniziale e quella finale. Per un moto uniformemente accelerato vale sempre: la velocità media su un intervallo è la media aritmetica delle velocità agli estremi.

## Velocità e accelerazione sono grandezze diverse {#diverse}

Un errore frequente consiste nel pensare che un oggetto veloce abbia una grande accelerazione e un oggetto fermo un'accelerazione nulla. Le due grandezze sono indipendenti, e il molo offre esempi di tutte le combinazioni. Il carrello che viaggia a 6,0 m/s nel secondo tratto della prova ha una velocità grande e un'accelerazione nulla. Il carrello nell'istante della partenza ha velocità nulla e accelerazione di 1,2 m/s²: è fermo per un istante, e sta già cambiando velocità.

Un caso ancora più istruttivo viene da una pietra lanciata verso l'alto dal molo. Nel punto più alto della traiettoria la pietra è ferma per un istante: la sua velocità è nulla. La sua accelerazione, però, vale ancora {{g|2}} m/s² verso il basso, come in ogni altro istante del volo, ed è proprio quell'accelerazione che la fa ripartire verso il basso. Se nel punto più alto l'accelerazione fosse nulla, la pietra resterebbe sospesa a mezz'aria.

La velocità dice dove l'oggetto andrà nel prossimo istante; l'accelerazione dice come cambierà la velocità. Conoscere l'una non dice nulla sull'altra, così come conoscere la posizione di un oggetto non dice nulla sulla sua velocità. Per descrivere un moto accelerato servono quindi tre informazioni per ogni istante: posizione, velocità e accelerazione.

## Quanto si accelera {#quanto}

Gli ordini di grandezza aiutano a dare senso ai numeri. Un'automobile che passa da 0 a 100 km/h in 10 secondi ha un'accelerazione media di circa {{ac|1}} m/s². Un ascensore ben regolato parte con un'accelerazione di circa 1 m/s², appena percettibile. Il carrello del molo, con 1,2 m/s², sta nella stessa fascia.

Un oggetto lasciato cadere su {{pianeta}}, finché la resistenza dell'aria è trascurabile, accelera verso il basso con l'accelerazione di gravità del pianeta, {{g|2}} m/s²: dopo un secondo cade a circa 8 m/s, dopo tre secondi a circa {{v3|0}} m/s, cioè circa {{vk|0}} km/h. Sulla Terra, con 9,81 m/s², le stesse velocità si raggiungono un po' prima. Le accelerazioni si esprimono spesso come multipli dell'accelerazione di gravità terrestre standard, $g_0 = 9{,}806\,65$ m/s², indicata con la lettera g: l'accelerazione di gravità del pianeta vale circa {{ag|2}} g, e un pilota di aerei acrobatici sopporta per pochi secondi accelerazioni di parecchi g.

## Che cosa portare con sé {#portare}

L'accelerazione è il ritmo con cui cambia la velocità, e si misura in m/s². Ha un segno, legato al verso positivo; lo stesso segno della velocità indica un aumento della velocità in modulo, il segno opposto una diminuzione. Nel moto uniformemente accelerato l'accelerazione è costante, la velocità cresce linearmente nel tempo, $v = v_0 + at$, e il grafico velocità-tempo è una retta con pendenza $a$. L'area sotto quel grafico è lo spostamento.

## Domande di controllo {#controllo}

::: esercizio La frenata del carrello [base]
Davanti ai magazzini il carrello frena da 6,0 m/s a fermo in 4 s, in modo uniforme. Quanto vale l'accelerazione? Quanto spazio percorre durante la frenata?
>>> soluzione
$a = (0 - 6{,}0)/4 = -1{,}5$ m/s², negativa perché la velocità positiva diminuisce. Lo spazio è l'area del triangolo, $\tfrac12 \times 4 \times 6{,}0 = 12$ m.
:::

::: esercizio Segni [base]
Per ciascun caso indica se l'oggetto sta aumentando o diminuendo la velocità in modulo: $v = -3$ m/s e $a = -2$ m/s²; $v = 4$ m/s e $a = -1$ m/s²; $v = -5$ m/s e $a = +2$ m/s².
>>> soluzione
Primo caso: stessi segni, la velocità cresce in modulo. Secondo: segni opposti, diminuisce. Terzo: segni opposti, diminuisce.
:::
