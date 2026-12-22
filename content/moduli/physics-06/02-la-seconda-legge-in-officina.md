---
id: m02
titolo: La seconda legge in officina
sottotitolo: Un rover tirato da un argano, un dinamometro e un cronometro: come la forza risultante, la massa e l'accelerazione si legano in una sola equazione vettoriale
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:avamposto
concetti: secondo principio della dinamica; massa inerziale; forza come vettore e risultante; diagramma di corpo libero; forza normale; attrito statico e dinamico; tensione di fili e funi; peso e massa; strategia per risolvere un problema di dinamica
fonti: Libro della galassia, capitolo «Forze e leggi di Newton», paragrafi «Secondo principio: forza, massa e accelerazione», «Il diagramma di corpo libero», «Le forze che incontrerai più spesso» e «Risolvere un problema di dinamica»; le prove dell'officina sono di fantasia
c-fr: 0.05*800*g
c-a1: (2000-fr)/800
c-nn: 60*g+200*sin(30*pi/180)
c-fa: 0.4*nn
c-fx: 200*cos(30*pi/180)
c-cm: 0.4*g
---
## La prova sul piazzale {#prova}

Nell'officina dell'avamposto abitato, a qualche chilometro da {{colonia}}, i rover vengono riparati, caricati e collaudati. Yusuf Demir vuole verificare i motori di un argano nuovo, che serve a tirare i rover fuori dalla sabbia. Sul piazzale di cemento davanti all'officina aggancia l'argano a un rover vuoto, di 800 chilogrammi, con un cavo in cui ha inserito un dinamometro, uno strumento che misura la tensione del cavo. Fa partire l'argano con una tensione costante e misura con un sensore la velocità del rover ogni mezzo secondo. Poi ripete la prova con tensioni diverse, e con il rover carico.

Le prove danno un risultato che Yusuf conosce da sempre, e che rivede ogni volta con piacere, perché lo può mostrare a chiunque con pochi strumenti: l'accelerazione del rover è proporzionale alla forza risultante che agisce su di lui, ed è inversamente proporzionale alla sua massa. Raddoppiando la forza netta, l'accelerazione raddoppia; raddoppiando la massa, l'accelerazione si dimezza. È il secondo principio della dinamica.

## Il secondo principio {#secondo}

In forma vettoriale, il secondo principio si scrive

$$ \vec F_\text{ris} = m\,\vec a , $$

dove $\vec F_\text{ris}$ è la somma vettoriale di tutte le forze che agiscono sul corpo, $m$ la sua massa e $\vec a$ la sua accelerazione. L'equazione contiene tre informazioni. L'accelerazione ha la stessa direzione e lo stesso verso della forza risultante. Il modulo dell'accelerazione è proporzionale a quello della forza. Il fattore di proporzionalità è l'inverso della massa: a parità di forza, un corpo più massiccio accelera di meno.

Il principio d'inerzia ne è un caso particolare: se la risultante è nulla, l'accelerazione è nulla, e la velocità resta costante. L'unità di forza, il newton, è definita proprio da questa equazione: un newton è la forza risultante che dà a un chilogrammo un'accelerazione di un metro al secondo quadrato, e $1\ \mathrm{N} = 1\ \mathrm{kg \cdot m/s^2}$. Il libro della galassia discute il principio nel paragrafo sul [secondo principio](unit:physics-06#secondo-principio).

## La massa come inerzia {#massa}

La massa che compare nel secondo principio si chiama massa inerziale: misura quanto un corpo resiste a cambiare velocità. Si può misurare senza bilance, con la sola dinamica. Yusuf lo mostra ai ragazzi della scuola con un carrello su rotaie quasi senza attrito: tirando con la stessa forza nota un carrello vuoto e lo stesso carrello con un carico, e misurando le due accelerazioni, il rapporto fra le accelerazioni dà l'inverso del rapporto fra le masse. Il metodo funziona allo stesso modo su qualunque pianeta e anche nello spazio, dove una bilancia comune non funziona, perché tutto a bordo cade insieme. Gli astronauti in orbita misurano la propria massa proprio così, con un sedile collegato a una molla che oscilla con un periodo che dipende dalla massa.

## Il diagramma delle forze {#diagramma}

Per applicare il secondo principio a un corpo bisogna conoscere tutte le forze che agiscono su di esso, e soltanto quelle. Lo strumento è il diagramma di corpo libero: si disegna il corpo isolato da tutto il resto, come un punto o una sagoma semplice, e si disegnano come frecce tutte le forze che gli altri corpi esercitano su di lui. Per ogni freccia si dice quale corpo la esercita. Le forze che il corpo esercita sugli altri non vanno nel suo diagramma.

Nel caso del rover sul piazzale, il diagramma contiene quattro forze. Il peso, $m\vec g$, verticale verso il basso, esercitato dal pianeta. La reazione del suolo, perpendicolare al suolo, verso l'alto, chiamata forza normale. La tensione del cavo, orizzontale, nel verso dell'argano. La resistenza al rotolamento, orizzontale, contraria al moto, dovuta alla deformazione degli pneumatici e del suolo. Con l'asse $x$ orizzontale verso l'argano e l'asse $y$ verticale, il secondo principio si scrive componente per componente. In verticale l'accelerazione è nulla, e la normale equilibra il peso. In orizzontale la tensione meno la resistenza dà la massa per l'accelerazione.

::: figura libro-corpo-libero
{"w":560,"h":330,"items":[
{"t":"rect","p":[200,150,120,70],"c":"body","s":"blocco"},
{"t":"arrow","p":[260,150,260,70],"c":"force2","s":"N","off":[16,6]},
{"t":"arrow","p":[260,220,260,305],"c":"force4","s":"P","off":[18,-6]},
{"t":"arrow","p":[320,185,423.9,125],"c":"force","s":"T","off":[12,-4]},
{"t":"line","p":[320,185,423.9,185],"c":"force","dash":true,"w":1.4},{"t":"line","p":[423.9,185,423.9,125],"c":"force","dash":true,"w":1.4},
{"t":"text","p":[380,204],"s":"T","sub":"x","c":"force","v":true,"size":14},{"t":"text","p":[440,160],"s":"T","sub":"y","c":"force","v":true,"size":14},
{"t":"arc","p":[320,185],"r":42,"a":[0,30],"s":"θ","c":"muted"},
{"t":"arrow","p":[60,300,120,300],"c":"muted","w":1.4,"head":8},{"t":"text","p":[128,305],"s":"x","c":"muted","size":13,"a":"start"},
{"t":"arrow","p":[60,300,60,240],"c":"muted","w":1.4,"head":8},{"t":"text","p":[60,230],"s":"y","c":"muted","size":13}
]}
---
Diagramma di corpo libero di un blocco tirato da una fune inclinata di un angolo $\theta$ su un pavimento liscio: peso $\vect P$, reazione normale $\vect N$ e tensione $\vect T$, scomposta nelle componenti $T_x=T\cos\theta$ e $T_y=T\sin\theta$.
:::

## I numeri della prova {#numeri}

Con il rover vuoto, di 800 chilogrammi, l'argano tira con 2000 N. La resistenza al rotolamento sul cemento vale circa il 5 per cento della forza normale: con la gravità del pianeta, circa $0{,}05 \times 800 \times {{g|2}} \approx {{fr|0}}$ N. La forza risultante vale quindi circa $2000 - {{fr|0}}$ N, e l'accelerazione

$$ a = \frac{2000 - {{fr|0}}}{800}\ \mathrm{m/s^2} \approx {{a1|2}}\ \mathrm{m/s^2} . $$

Il sensore misura 2,03 m/s², entro l'uno per cento dalla previsione. La prova con il rover carico, di 1600 chilogrammi, dà un'accelerazione di meno della metà, perché anche la resistenza al rotolamento raddoppia e la forza netta diminuisce.

## La forza normale non è sempre il peso {#normale}

Un errore comune consiste nel credere che la forza normale sia sempre uguale al peso. È vero soltanto per un corpo appoggiato su un piano orizzontale, quando nessun'altra forza ha una componente verticale e il corpo non accelera in verticale. Yusuf lo mostra con una cassa di attrezzi di 60 chilogrammi che un meccanico spinge sul pavimento dell'officina con un'asta inclinata di 30 gradi verso il basso, con una forza di 200 N. La spinta ha una componente orizzontale, che fa avanzare la cassa, e una componente verticale verso il basso, che la schiaccia contro il pavimento. La normale vale allora il peso più la componente verticale della spinta, circa $60 \times {{g|2}} + 200\sin 30^\circ \approx {{nn|0}}$ N.

L'aumento della normale ha una conseguenza pratica. L'attrito che il pavimento oppone allo scivolamento della cassa è proporzionale alla forza normale: con un coefficiente di attrito dinamico di 0,4, vale circa {{fa|0}} N. La componente orizzontale della spinta, circa {{fx|0}} N, è minore dell'attrito: la cassa, se è ferma, resta ferma, e se è già in moto rallenta. Se il meccanico tirasse la cassa con una fune inclinata verso l'alto, invece di spingerla verso il basso, la normale diminuirebbe, l'attrito con lei, e la cassa scorrerebbe più facilmente. Per questo i carichi pesanti si tirano, più che spingerli.

## L'attrito {#attrito}

L'attrito fra due superfici asciutte ha due regimi. Finché la cassa è ferma, l'attrito statico si adatta alla forza applicata e la equilibra, fino a un valore massimo pari al coefficiente di attrito statico per la forza normale. Oltre quel valore la cassa comincia a scivolare, e l'attrito diventa dinamico, con un valore pari al coefficiente di attrito dinamico per la normale, di solito un poco minore del massimo statico. Per questo una cassa pesante è più difficile da mettere in moto che da mantenere in moto. Il coefficiente di attrito dipende dalle due superfici, e si misura: un modulo di questo pianeta lo misura per la sabbia delle dune.

L'attrito è il motivo per cui l'esperienza quotidiana sembra contraddire il principio d'inerzia. Un carrello spinto e lasciato si ferma perché l'attrito lo frena, mentre la spinta, finito il contatto con la mano, è semplicemente cessata. L'attrito è anche ciò che permette di camminare, di frenare e di curvare: senza attrito fra le scarpe e il suolo, nessuno potrebbe spingersi in avanti.

## Peso e bilance {#bilance}

Una bilancia pesapersone misura la forza con cui la persona preme sulla piattaforma, cioè, per il terzo principio, la forza normale che la piattaforma esercita sulla persona. Se la persona è ferma, la normale equilibra il peso, e la bilancia segna il peso. Le bilance comuni sono tarate per mostrare una massa, dividendo la forza misurata per la gravità terrestre standard. Portata su {{pianeta}}, una bilancia tarata sulla Terra mostra per una persona di 70 chilogrammi un valore di circa $70 \times {{g|2}}/9{,}81$, cioè circa 65 chilogrammi: segna correttamente il peso, ma lo traduce in massa con la gravità sbagliata. Le bilance della colonia sono tarate con la gravità del pianeta, e segnano la massa giusta.

::: figura libro-ascensore
{"w":520,"h":330,"items":[
{"t":"rect","p":[140,30,240,280],"c":"muted","r":6},
{"t":"rect","p":[200,255,120,14],"c":"ax","s":""},{"t":"text","p":[260,292],"s":"bilancia","c":"muted","size":12},
{"t":"rect","p":[225,150,70,105],"c":"body","s":"m"},
{"t":"arrow","p":[245,150,245,80],"c":"force2","s":"N","off":[-18,6]},
{"t":"arrow","p":[280,200,280,282],"c":"force4","s":"P","off":[18,-14]},
{"t":"arrow","p":[440,230,440,140],"c":"force3","s":"a","off":[16,10]},
{"t":"text","p":[440,260],"s":"accelerazione","c":"muted","size":12},
{"t":"text","p":[440,276],"s":"della cabina","c":"muted","size":12}
]}
---
Una persona su una bilancia in un ascensore che accelera verso l'alto. Sulla persona agiscono il peso $\vect P$ e la reazione normale $\vect N$ della bilancia; la bilancia indica il modulo di $\vect N$.
:::

## Una cassa sul cassone {#cassone}

Un caso che in officina si presenta ogni giorno mostra l'attrito statico al lavoro in una forma meno ovvia. Il trasportatore della colonia carica sul cassone una cassa di 120 chilogrammi, appoggiata senza cinghie, e parte. La cassa parte con il trasportatore, e la domanda è quale forza la trascina: il cassone si muove sotto la cassa, e l'unica forza orizzontale che il cassone può esercitare su di essa è l'attrito.

Il diagramma di corpo libero della cassa contiene tre forze: il peso, verso il basso; la forza normale del cassone, verso l'alto; l'attrito statico, orizzontale, nel verso dell'accelerazione del trasportatore. In questo caso l'attrito spinge la cassa in avanti, e il suo verso dipende dal moto relativo che impedisce: senza attrito la cassa resterebbe indietro rispetto al cassone, e l'attrito si oppone a quello scivolamento all'indietro.

Perché la cassa acceleri insieme al trasportatore, il secondo principio richiede un attrito pari a $m\,a$. L'attrito statico, però, ha un massimo, $\mu_s\,m\,g$. La cassa resta ferma sul cassone soltanto se $m\,a \le \mu_s\,m\,g$, cioè se l'accelerazione del trasportatore resta sotto $\mu_s\,g$. La massa della cassa scompare dal risultato: una cassa leggera e una pesante, con le stesse superfici, scivolano alla stessa accelerazione. Con un coefficiente statico di 0,4 fra il legno della cassa e la lamiera del cassone, l'accelerazione massima vale circa {{cm|2}} m/s².

Il trasportatore, a pieno carico, accelera al massimo con circa 1,5 m/s², e la cassa resta al suo posto. Una frenata d'emergenza, però, decelera il mezzo con 5 o 6 m/s², ben oltre il limite, e la cassa scivolerebbe in avanti verso la cabina. Per questo il regolamento dell'officina impone le cinghie su ogni carico, qualunque sia la sua massa.

## Una strategia {#strategia}

Il lavoro di Yusuf con i problemi di dinamica segue sempre gli stessi passi, che vale la pena fissare. Scegliere il corpo da studiare e isolarlo. Disegnare il diagramma di corpo libero, con tutte le forze esercitate sul corpo dagli altri corpi, dicendo per ciascuna chi la esercita. Scegliere gli assi, di solito uno lungo la direzione dell'accelerazione. Scrivere il secondo principio per ogni componente. Risolvere, e controllare il risultato con le unità e con un caso limite. Il paragrafo del libro sulla [strategia per i problemi di dinamica](unit:physics-06#strategia) aggiunge esempi.

## Domande di controllo {#controllo}

::: esercizio Il rover carico [medio]
Con il rover carico di 1600 kg, lo stesso argano a 2000 N e la stessa resistenza al rotolamento del 5 per cento della normale, quale accelerazione si ottiene sul pianeta?
>>> soluzione
La resistenza vale $0{,}05 \times 1600 \times {{g|2}} \approx 733$ N; la forza netta circa 1267 N; l'accelerazione circa $1267/1600 \approx 0{,}79$ m/s², meno della metà di quella del rover vuoto.
:::

::: esercizio Tirare invece di spingere [medio]
La cassa di 60 kg viene tirata con una fune inclinata di 30° verso l'alto, con la stessa forza di 200 N. Calcola la normale, l'attrito dinamico con coefficiente 0,4 e l'accelerazione della cassa.
>>> soluzione
La normale vale $60 \times {{g|2}} - 200\sin 30^\circ \approx 450$ N; l'attrito circa 180 N; la componente orizzontale della forza circa 173 N. La forza netta è negativa: la cassa, se ferma, resta ferma, e se è in moto rallenta. Tirare aiuta, ma con 200 N non basta.
:::
