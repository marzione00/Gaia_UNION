---
id: m02
titolo: Cadere in un'aria densa
sottotitolo: Le due leggi della resistenza di un fluido, la velocità limite e un metodo per calcolare il moto a piccoli passi, provati dal traliccio della stazione meteorologica
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: resistenza viscosa; resistenza quadratica; velocità limite; calcolo per passi; forze di contatto e forze di campo
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi «Resistenza del mezzo e velocità limite» e «Resistenza del mezzo: ripresa e calcolo per passi»; G. G. Stokes, On the Effect of the Internal Friction of Fluids on the Motion of Pendulums, Transactions of the Cambridge Philosophical Society 9 (1851); O. Reynolds, An Experimental Investigation of the Circumstances which Determine whether the Motion of Water shall be Direct or Sinuous, Philosophical Transactions of the Royal Society 174 (1883); R. Gunn, G. D. Kinzer, The Terminal Velocity of Fall for Water Droplets in Stagnant Air, Journal of Meteorology 6 (1949)
c-rho: pPa*0.029/(8.314*T)
c-kp: 0.5*pPa*0.029/(8.314*T)*0.5
c-vt: sqrt(80*g/(0.5*pPa*0.029/(8.314*T)*0.5))
c-vte: sqrt(2*80*9.80665/(1.2*0.5))
c-hh: 80*g/(0.5*pPa*0.029/(8.314*T)*0.5)/(2*9.80665)
c-tau: sqrt(80*g/(0.5*pPa*0.029/(8.314*T)*0.5))/g
c-re: pPa*0.029/(8.314*T)*8*0.5/2.05e-5/1e6
c-vs: 2*(1e-5)^2*1000*g/(9*2.05e-5)
c-fr: 0.5*pPa*0.029/(8.314*T)*1.5*10^2
c-fre: 0.5*1.2*1.5*10^2
c-rat: pPa*0.029/(8.314*T)/1.2
c-nu: 2.05e-5/(pPa*0.029/(8.314*T))
---
## Il traliccio {#traliccio}

La stazione meteorologica, sul promontorio a nord del porto, ha un traliccio d'acciaio alto trenta metri, con anemometri e termometri a diverse quote. Tomás Ortega lo usa anche per un esperimento che mostra ai visitatori appena arrivati dalla Terra. Dalla piattaforma in cima lascia cadere, uno dopo l'altro, una biglia d'acciaio, una pallina da tennis e un pallone di plastica sottile. La biglia arriva a terra per prima, la pallina molto dopo, e il pallone scende con la lentezza di una foglia, oscillando. Sulla Terra le tre cadute durerebbero, a parte il pallone, poco più di due secondi e mezzo ciascuna. Qui l'aria, con una densità di circa {{rho|0}} chilogrammi al metro cubo, circa {{rat|0}} volte quella dell'aria terrestre al livello del mare, frena tutto ciò che si muove.

Il modulo spiega da che cosa dipende la forza che un fluido esercita su un corpo in moto, perché ogni corpo che cade raggiunge una velocità massima, e come si calcola il moto quando le formule della cinematica smettono di funzionare.

## La forza di un fluido {#fluido}

Un corpo che si muove in un fluido, aria o acqua, subisce una forza di contatto opposta alla sua velocità rispetto al fluido: la resistenza del mezzo. La forza nasce in due modi. Il fluido ha una viscosità, un attrito interno fra i suoi strati, e il corpo trascina con sé il fluido più vicino, che a sua volta trascina quello più lontano. Il corpo, inoltre, deve spostare il fluido che incontra, mettendolo in moto, e il fluido spinto in avanti e di lato reagisce sul corpo, per il terzo principio.

Secondo quale dei due meccanismi prevale, la resistenza segue due leggi diverse. A velocità basse, per corpi piccoli e fluidi molto viscosi, prevale la viscosità, e la forza è proporzionale alla velocità. A velocità alte, per corpi grandi e fluidi poco viscosi, prevale il fluido spostato, e la forza è proporzionale al quadrato della velocità. Il criterio che separa i due regimi è un numero puro, il numero di Reynolds, che Osborne Reynolds introdusse nel 1883 studiando il moto dell'acqua nei tubi:

$$ Re = \frac{\rho\, v\, L}{\eta} , $$

dove $\rho$ è la densità del fluido, $v$ la velocità, $L$ la dimensione del corpo e $\eta$ la viscosità del fluido. Per $Re$ molto minore di 1 la resistenza è viscosa; per $Re$ di qualche migliaio o più è quadratica; in mezzo, le due si mescolano.

## La resistenza viscosa {#viscosa}

Per una sfera di raggio $r$ in regime viscoso, George Gabriel Stokes ricavò nel 1851 una formula esatta:

$$ F = 6\pi\,\eta\, r\, v . $$

La forza dipende dalla viscosità del fluido e dalla dimensione della sfera, mentre la densità del fluido è assente dalla formula. È una conseguenza sorprendente, che su {{pianeta}} ha un effetto osservabile. La viscosità di un gas, come James Clerk Maxwell dimostrò alla metà dell'Ottocento, dipende pochissimo dalla pressione: l'atmosfera del pianeta, pur essendo decine di volte più densa di quella terrestre, ha una viscosità di circa $2 \times 10^{-5}$ Pa·s, quasi la stessa dell'aria della Terra. Le goccioline delle nubi, con un raggio di un centesimo di millimetro, cadono in regime viscoso, e la loro velocità limite, circa {{vs|3}} m/s, è molto vicina a quella delle goccioline delle nubi terrestri, poco più di un centimetro al secondo. Le nubi del pianeta galleggiano come quelle della Terra.

## La resistenza quadratica {#quadratica}

Per un corpo più grande o più veloce, la resistenza è quadratica, e si scrive

$$ F = \tfrac12\,\rho\, C\, A\, v^2 , $$

dove $A$ è l'area della sezione del corpo perpendicolare al moto e $C$, il coefficiente di resistenza, è un numero puro che dipende dalla forma: circa 0,5 per una sfera, circa 1 per un corpo umano in piedi, più di 1 per un paracadute aperto, poco più di 0,04 per un profilo affusolato. Qui la densità del fluido compare, e conta più di ogni altra cosa.

Un rover della colonia, con una sezione efficace $C A$ di 1,5 metri quadrati, che viaggia a 10 m/s, subisce una resistenza di circa {{fr|0}} N, contro i circa {{fre|0}} N che subirebbe sulla Terra alla stessa velocità. Per questo i rover del porto viaggiano lentamente, raramente oltre i 30 chilometri all'ora, e hanno la forma di un uovo schiacciato: ogni riduzione del coefficiente di forma si traduce in energia risparmiata.

## La velocità limite {#limite}

Un corpo che cade da fermo parte senza resistenza, perché la sua velocità è nulla, e accelera con l'accelerazione di gravità. Man mano che la velocità cresce, cresce anche la resistenza, che si oppone al peso, e l'accelerazione diminuisce. Quando la resistenza diventa uguale al peso, la risultante si annulla, e il corpo prosegue a velocità costante: è la velocità limite. In regime quadratico la si ottiene uguagliando le due forze,

$$ m g = \tfrac12\,\rho\, C A\, v_\ell^2 \qquad\Rightarrow\qquad v_\ell = \sqrt{\frac{2 m g}{\rho\, C A}} . $$

Per una persona di 80 chilogrammi, in posizione distesa, con $C A$ di circa 0,5 metri quadrati, la velocità limite su {{pianeta}} vale circa {{vt|1}} m/s; sulla Terra la stessa persona raggiungerebbe circa {{vte|0}} m/s. La differenza ha conseguenze pratiche. Una persona che cade da un dirupo sulla costa del pianeta arriva al suolo, al massimo, con la velocità che sulla Terra raggiungerebbe saltando da circa {{hh|1}} metri. Il numero di Reynolds di quella caduta, circa {{re|1}} milioni, conferma che il regime è quadratico.

La velocità limite cresce con la radice della massa e diminuisce con la radice della sezione. Per corpi della stessa forma e dello stesso materiale, la massa cresce con il cubo delle dimensioni e la sezione con il quadrato, quindi la velocità limite cresce con la radice delle dimensioni: un sasso grande cade più veloce di un sasso piccolo. A decidere è il rapporto fra la massa e la sezione, e per questo, dal traliccio, la biglia d'acciaio, piccola e densa, vince sulla pallina da tennis, più grande e quasi vuota. Galileo aveva ragione a sostenere che tutti i corpi cadono con la stessa accelerazione, ma la sua affermazione riguarda il vuoto, e su {{pianeta}} il vuoto è lontanissimo.

## Quanto in fretta si arriva al limite {#tempo}

Un corpo che cade raggiunge la velocità limite in un tempo dell'ordine di $v_\ell/g$, il tempo che impiegherebbe a raggiungerla in caduta libera. Per la persona dell'esempio questo tempo vale circa {{tau|2}} s: dopo un paio di secondi la caduta è già quasi uniforme. Sulla Terra il tempo caratteristico è di oltre cinque secondi, e un paracadutista impiega una decina di secondi per avvicinarsi alla velocità limite.

Le gocce di pioggia della Terra, studiate con grande precisione da Ross Gunn e Gilbert Kinzer nel 1949, raggiungono la velocità limite dopo pochi metri di caduta, e le più grandi, di cinque o sei millimetri, cadono a circa nove metri al secondo. Su {{pianeta}} una goccia di due millimetri cade a circa un metro al secondo, e la pioggia, vista dal porto, sembra scendere al rallentatore.

## Il calcolo per passi {#passi}

Il moto di un corpo con resistenza quadratica ha una soluzione esatta, ma basta cambiare un poco il problema, per esempio aggiungere un vento che cambia con la quota, perché le formule diventino impossibili da risolvere a mano. Esiste però un metodo che funziona sempre: il calcolo per passi, che divide il tempo in intervalli brevi $\Delta t$ e, in ciascun intervallo, tratta l'accelerazione come costante.

Il metodo più semplice, attribuito a Leonhard Euler, usa due regole. All'inizio di ogni intervallo si calcola l'accelerazione con il secondo principio, usando la velocità di quell'istante:

$$ a_n = g - \frac{k\, v_n^2}{m} , \qquad k = \tfrac12\,\rho\,C A . $$

Poi si aggiorna la velocità, supponendo che l'accelerazione resti quella per tutto l'intervallo:

$$ v_{n+1} = v_n + a_n\,\Delta t . $$

Con $\Delta t = 0{,}25$ s, il calcolo per la persona dell'esempio, con $k$ di circa {{kp|1}} kg/m, dà la tabella seguente, confrontata con la soluzione esatta.

| tempo (s) | velocità per passi (m/s) | velocità esatta (m/s) |
|---:|---:|---:|
| 0,00 | 0,00 | 0,00 |
| 0,25 | 2,26 | 2,20 |
| 0,50 | 4,34 | 4,10 |
| 0,75 | 5,95 | 5,54 |
| 1,00 | 6,99 | 6,52 |
| 1,50 | 7,85 | 7,54 |
| 2,00 | 8,04 | 7,91 |

Il calcolo per passi riproduce l'andamento giusto: la velocità cresce in fretta all'inizio, poi sempre più lentamente, e si avvicina al limite. I valori, però, sono sistematicamente un po' troppo alti, perché in ogni intervallo il metodo usa l'accelerazione dell'inizio, che è la più grande dell'intervallo. L'errore dipende dal passo. Con $\Delta t = 0{,}05$ s, cinque volte più piccolo, la velocità a un secondo risulta 6,61 m/s, a poco più dell'uno per cento dal valore esatto. Ridurre il passo costa più calcoli e dà risultati migliori: è il compromesso di ogni calcolo numerico.

Il metodo ha un pregio che manca alle formule esatte: si adatta a qualunque forza. Tomás lo usa con un foglio di calcolo per prevedere dove cadranno le zavorre dei palloni sonda, con il vento che cambia di direzione e di intensità da una quota all'altra. Le leggi sono le stesse del modulo; cambia soltanto il modo di risolverle.

## Che cosa portare con sé {#portare}

La resistenza di un fluido è una forza di contatto opposta alla velocità del corpo rispetto al fluido. Per numeri di Reynolds piccoli è viscosa, proporzionale alla velocità, e dipende dalla viscosità e dalle dimensioni del corpo; per numeri di Reynolds grandi è quadratica, e dipende dalla densità del fluido, dalla sezione e dalla forma. Un corpo che cade raggiunge la velocità limite quando la resistenza eguaglia il peso. Quando le formule non bastano, il moto si calcola per passi, aggiornando accelerazione e velocità a intervalli brevi.

Il metodo per passi è ripreso, con altri esempi numerici, nel paragrafo [«Resistenza del mezzo: ripresa e calcolo per passi»](unit:physics-07#s-2-11).

## Domande di controllo {#controllo}

::: esercizio La biglia dal traliccio [medio]
Una biglia d'acciaio ha un raggio di 1 cm e una massa di 33 g. Con $C = 0{,}5$, quanto vale la sua velocità limite su {{pianeta}}? Raggiunge il limite prima di toccare terra, dopo trenta metri di caduta?
>>> soluzione
$A = \pi \times 0{,}01^2 \approx 3{,}14 \times 10^{-4}$ m². $v_\ell = \sqrt{2 \times 0{,}033 \times {{g|2}}/({{rho|1}} \times 0{,}5 \times 3{,}14 \times 10^{-4})} \approx 9{,}3$ m/s. Il tempo caratteristico è circa un secondo, e in quel tempo la biglia percorre pochi metri: arriva a terra quasi alla velocità limite.
:::

::: esercizio Il passo successivo [base]
Partendo dalla tabella del modulo, calcola con il metodo per passi la velocità a 0,25 s a partire da quella a 0 s, mostrando il conto.
>>> soluzione
A $t = 0$ la velocità è nulla e $a_0 = g$. Quindi $v_1 = 0 + {{g|2}} \times 0{,}25 \approx 2{,}26$ m/s.
:::

::: esercizio La gocciolina indifferente [medio]
Spiega perché la velocità di caduta di una gocciolina di nube è quasi la stessa sulla Terra e su {{pianeta}}, mentre quella di una persona è molto diversa.
>>> soluzione
La gocciolina cade in regime viscoso, dove la resistenza dipende dalla viscosità del gas, quasi uguale nei due pianeti, e resta indifferente alla densità. La persona cade in regime quadratico, dove la resistenza è proporzionale alla densità, decine di volte maggiore su {{pianeta}}.
:::
