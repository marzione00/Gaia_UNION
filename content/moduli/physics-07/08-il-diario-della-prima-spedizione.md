---
id: m08
titolo: Il diario della prima spedizione
sottotitolo: Dodici giorni al campo della prima spedizione, dall'atterraggio con un paracadute minuscolo alla tenda strappata dalla tempesta, letti con la resistenza dell'aria e l'attrito
tipo: diario
livello: base
minuti: 30
luogo: sito:spedizione
concetti: resistenza quadratica; velocità limite; attrito statico e soglia di scorrimento; condizione di equilibrio; forze di contatto e forze di campo
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi [«Resistenza del mezzo e velocità limite»](unit:physics-07#s-2-6-6) e [«Equilibrio e stabilità»](unit:physics-07#s-2-13); diario della prima spedizione, conservato nell'archivio di {{colonia}}; il testo del diario è di fantasia
c-rho: pPa*0.029/(8.314*T)
c-ap: 2*2000*g/(pPa*0.029/(8.314*T)*1.4*16)
c-dp: sqrt(2*2000*g/(pPa*0.029/(8.314*T)*1.4*16)/pi)*2
c-dpe: sqrt(2*2000*9.80665/(1.2*1.4*16)/pi)*2
c-ft: 0.5*pPa*0.029/(8.314*T)*1.2*6*16
c-fw: 0.5*pPa*0.029/(8.314*T)*1*0.7*9
c-al: atan(0.5*pPa*0.029/(8.314*T)*1*0.7*9/(100*g))*180/pi
c-vk: sqrt(2*0.5*g/(pPa*0.029/(8.314*T)*1.2*0.0075))
c-fs: 0.5*pPa*0.029/(8.314*T)*1.2*6*144
c-fse: 0.5*1.2*1.2*6*144
---
## Una nota sul diario {#nota}

L'archivio di {{colonia}} conserva il diario che Halvard Lindqvist, ingegnere della prima spedizione, tenne nei dodici giorni trascorsi al campo base, prima che arrivassero i moduli abitativi. Il campo è oggi un rudere sulla piana a est del porto, con le fondamenta di cemento della tenda principale e una fila di picchetti arrugginiti. Le pagine scelte per il modulo raccontano gli incontri dei primi esseri umani con l'aria densa del pianeta. Ogni pagina è seguita da un commento, scritto per i lettori di oggi.

## Giorno 1 {#g1}

*«Siamo giù. La capsula, duemila chili con noi dentro, è scesa negli ultimi due chilometri appesa a un paracadute che sulla Terra servirebbe appena a un paracadutista, e abbiamo toccato il suolo a quattro metri al secondo, più dolcemente che in qualunque prova a casa. L'atmosfera ci ha fatto da cuscino.»*

Il paracadute frena la capsula finché la resistenza eguaglia il peso: a quattro metri al secondo, con un coefficiente di resistenza di circa 1,4, la sezione necessaria vale circa {{ap|0}} metri quadrati, cioè un paracadute di circa {{dp|1}} metri di diametro. Sulla Terra, per la stessa capsula e la stessa velocità, servirebbe un paracadute di circa {{dpe|0}} metri.

## Giorno 2 {#g2}

*«Montata la tenda principale. Il vento del mare è debole, quattro metri al secondo, ma spinge sulla parete come una mano enorme. Abbiamo dovuto raddoppiare i picchetti dal lato del mare. Ogni picchetto, nel suolo di cenere compatta, regge circa quattrocento newton prima di sfilarsi.»*

La parete della tenda, di circa sei metri quadrati, con un coefficiente di resistenza di circa 1,2 per una superficie piatta esposta al vento, subisce una forza di circa {{ft|0}} N. Perché la tenda resti in equilibrio, la somma delle forze dei picchetti deve bilanciare quella del vento. Con picchetti da 400 N ne servono almeno sette, e prudenza vuole che se ne mettano di più. La forza che trattiene ogni picchetto è l'attrito statico fra il metallo e il terreno compresso: tiene finché la richiesta resta sotto la soglia.

## Giorno 4 {#g4}

*«Prima passeggiata lunga, verso la costa, con le tute refrigerate. Si cammina piegati in avanti, contro un vento di tre metri al secondo, come contro una spinta costante. Ingrid dice che le sembra di guadare un fiume.»*

Su una persona in tuta, con una sezione di circa 0,7 metri quadrati, un vento di tre metri al secondo esercita una forza di circa {{fw|0}} N. Per restare in equilibrio, chi cammina deve inclinarsi in avanti in modo che la risultante fra il peso e la spinta del vento passi per i piedi: con una massa di 100 chilogrammi, tuta compresa, l'inclinazione necessaria è di circa {{al|0}} gradi.

## Giorno 6 {#g6}

*«Mi è caduta una chiave inglese dalla scala, a cinque metri d'altezza. L'ho vista scendere, quasi con calma, e toccare terra senza rimbalzare. Sulla Terra avrei urlato per avvertire chi stava sotto.»*

Una chiave di mezzo chilo, lunga 25 centimetri, che cade di piatto con una sezione di circa 75 centimetri quadrati e un coefficiente di forma di circa 1,2, ha nell'aria del pianeta una velocità limite di circa {{vk|1}} m/s, e la raggiunge dopo pochi metri. Sulla Terra, dalla stessa altezza, arriverebbe a terra a quasi dieci metri al secondo. Una chiave che cade di punta, con una sezione molto minore, scende più veloce: la velocità limite dipende dall'orientamento.

## Giorno 7 {#g7}

*«Abbiamo provato a trascinare la cassa degli strumenti sulla sabbia nera della spiaggia, con una corda. Si stacca tirando forte e poi scivola con meno fatica, come sulla Terra. Ingrid ha legato la corda più in alto, alla maniglia sul coperchio, e la cassa si è inclinata in avanti, puntando lo spigolo nella sabbia. Abbiamo rimesso la corda in basso.»*

Il distacco faticoso e lo scivolamento più facile sono la firma della differenza fra attrito statico e dinamico, identica sul pianeta e sulla Terra, perché i coefficienti dipendono dalle superfici e non dall'aria. La corda legata in alto, invece, tira la cassa con una forza applicata sopra il punto in cui l'attrito agisce, e i due effetti insieme tendono a far ruotare la cassa in avanti, finché lo spigolo anteriore affonda. È un equilibrio di rotazione, che i moduli del pianeta lasciano ad altri capitoli: per trascinare una cassa bassa e larga conviene tirare vicino alla base.

## Giorno 9 {#g9}

*«Abbiamo fatto rotolare un fusto vuoto giù per il pendio della colata. Ha preso velocità per qualche metro e poi è sceso tranquillo, sempre alla stessa andatura, fino in fondo. Nessuno ha dovuto rincorrerlo.»*

Il fusto raggiunge una velocità limite anche rotolando: la componente del peso lungo il pendio è bilanciata dalla somma dell'attrito volvente e della resistenza dell'aria. Sulla Terra la resistenza dell'aria, per un fusto lento, sarebbe trascurabile, e il fusto accelererebbe lungo tutto il pendio.

## Giorno 12 {#g12}

*«Notte di tempesta. Il vento è salito a dodici metri al secondo. La parete della tenda principale si è strappata alle due di notte, i picchetti dal lato del mare si sono sfilati uno dopo l'altro. Nessun ferito. Domani chiediamo che i moduli abitativi siano ancorati a fondamenta di cemento.»*

A dodici metri al secondo, la forza del vento sulla parete della tenda sale a circa {{fs|0}} N, nove volte quella del secondo giorno, perché cresce con il quadrato della velocità. Nessuna fila di picchetti poteva reggerla. Sulla Terra lo stesso vento sulla stessa parete avrebbe spinto con circa {{fse|0}} N, una forza modesta. La richiesta di Lindqvist fu accolta: i moduli abitativi della colonia poggiano oggi su fondamenta di cemento, e la tenda principale del campo è ricordata dai suoi resti.

## Esercizi {#esercizi}

::: esercizio I picchetti per la tempesta [base]
Quanti picchetti da 400 N avrebbero dovuto reggere la parete della tenda nella notte di tempesta? È una soluzione praticabile?
>>> soluzione
Circa ${{fs|0}}/400$, cioè più di cinquanta picchetti, su una parete di pochi metri: una soluzione impraticabile, che giustifica la scelta delle fondamenta.
:::

::: esercizio La chiave di punta [base]
Se la chiave cade di punta, con una sezione di 7,5 centimetri quadrati invece di 75, come cambia la sua velocità limite?
>>> soluzione
La velocità limite è proporzionale a $1/\sqrt{A}$: con una sezione dieci volte minore cresce di circa $\sqrt{10} \approx 3{,}2$ volte, a parità di coefficiente di forma.
:::
