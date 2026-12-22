---
id: m02
titolo: Le scelte delle serre di Ismo
sottotitolo: Capitolo applicativo sui vincoli e sulle misure dello scarto, a partire dal piano di semina di una serra; la regione delle scelte ammesse costruita con semipiani, la sua convessità, l'ottimo in un vertice con un certificato che lo dimostra, l'aiuola di area massima, tre modi di misurare uno spostamento e la scelta fra mediana e media
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: regioni ammissibili e convessità; programmazione lineare e certificati; disuguaglianza fra media aritmetica e media geometrica; norme e distanze; mediana e media come scelte ottime; grandezze, unità e scale
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Una regione costruita con semipiani», «Il segmento che rimane dentro», «Le disuguaglianze che nascono da un quadrato», «Tre modi di misurare lo stesso spostamento» e «Una sede centrale: mediana oppure media»; i dati della serra sono di fantasia
---
## Il piano di semina {#piano}

Alle Domus vitreae Ismo nove coltivatori producono una parte del cibo della colonia {{colonia}}. La stella dà a questa distanza poco meno dell'energia che la Terra riceve dal Sole, e la luce entra nelle serre filtrata dai pannelli; l'acqua, invece, viene dal ghiaccio estratto nella miniera, ed è la risorsa più preziosa. Per la prossima stagione i coltivatori devono decidere quanta superficie dedicare ai fagioli e quanta alle patate, e Romilda Ferracuti porta i loro numeri in classe.

Fosca Benvenuti comincia dalle unità. Le superfici si misurano in decine di metri quadrati: $x$ per i fagioli, $y$ per le patate. Ogni decina di metri quadrati di fagioli consuma 200 litri d'acqua al giorno, ogni decina di patate 100 litri, e l'impianto ne fornisce al più 1000: in centinaia di litri, $2x+y\le10$. La superficie libera è di 70 m², quindi $x+y\le7$. I fagioli richiedono un'ora di lavoro alla settimana per decina di metri quadrati, le patate tre ore, e i coltivatori possono dedicarne 18: $x+3y\le18$. Le superfici, infine, sono positive o nulle. Ogni decina di metri quadrati di fagioli produce 3000 calorie alimentari alla settimana, ogni decina di patate 4000, e i coltivatori vogliono il raccolto più nutriente.

## Una regione costruita con semipiani {#regione}

La retta $2x+y=10$ divide il piano in due parti, e i punti che rispettano il vincolo dell'acqua sono quelli dalla parte dell'origine, compresa la retta stessa: un semipiano. Ogni vincolo seleziona un semipiano, e le scelte ammesse sono i punti che stanno in tutti, cioè l'intersezione. La classe la disegna e trova un poligono con cinque vertici: $(0;0)$, $(5;0)$, $(3;4)$, $(1{,}5;5{,}5)$ e $(0;6)$. Il vertice $(3;4)$ si ottiene risolvendo insieme $2x+y=10$ e $x+y=7$, il vertice $(1{,}5;5{,}5)$ risolvendo $x+y=7$ e $x+3y=18$.

Fosca osserva che un punto interno lascia qualche risorsa inutilizzata, mentre un punto su un lato la esaurisce. Un vincolo che vale con l'uguaglianza in una scelta si dice attivo in quella scelta. Nel vertice $(3;4)$ sono attivi l'acqua e la superficie, nel vertice $(1{,}5;5{,}5)$ la superficie e il lavoro. La regione contiene infiniti piani di semina, perché le superfici possono variare con continuità, e provarli tutti è impossibile. Il resto del capitolo mostra che la forma della regione e quella dell'obiettivo riducono la ricerca a cinque punti, e che un solo calcolo basta a dimostrare che la scelta trovata è la migliore.

## Il segmento che resta dentro {#convessita}

Se due piani di semina sono entrambi ammessi, lo è anche ogni piano intermedio, ottenuto per esempio dividendo la superficie a metà fra i due. Romilda chiede di dimostrarlo. I punti del segmento fra $P$ e $Q$ si scrivono $(1-t)P+tQ$, con $t$ fra 0 e 1: sono medie pesate dei due estremi. Se $P$ e $Q$ soddisfano $2x+y\le10$, la stessa media pesata dei due membri dà $(1-t)\cdot10+t\cdot10=10$, e la disuguaglianza resta vera. Un semipiano è quindi convesso, cioè contiene il segmento fra due suoi punti qualsiasi, e un'intersezione di insiemi convessi è convessa. La forma della regione deriva dal modo in cui i vincoli sono stati combinati.

## L'ottimo in un vertice {#ottimo}

Il raccolto vale $G=3x+4y$ migliaia di calorie alla settimana. Le scelte con lo stesso raccolto stanno su una retta $3x+4y=c$, e aumentando $c$ la retta si sposta parallela a sé stessa. L'ultimo punto della regione toccato dalle rette di livello è il migliore. La classe calcola $G$ nei vertici: 0, 15, 25, 26,5 e 24. Il massimo è nel vertice $(1{,}5;5{,}5)$: 15 m² di fagioli e 55 m² di patate, con 26 500 calorie alla settimana.

Agenore Mancinelli, che dalla miniera fornisce l'acqua alle serre, chiede come si possa essere sicuri che nessun altro piano faccia meglio, senza provarli tutti. Romilda mostra un certificato. Si moltiplica il vincolo della superficie per 2,5 e quello del lavoro per 0,5, e si sommano:
$$2{,}5\,(x+y)+0{,}5\,(x+3y)=3x+4y\le2{,}5\cdot7+0{,}5\cdot18=26{,}5.$$
I moltiplicatori sono positivi, quindi le disuguaglianze conservano il verso, e la somma dà esattamente il raccolto. Ogni piano ammesso ha dunque un raccolto al più di 26,5, e il vertice lo raggiunge. Il certificato si controlla in pochi secondi, anche da chi non ha visto come è stato trovato.

I moltiplicatori hanno anche un significato. Ogni decina di metri quadrati di superficie in più varrebbe 2,5 migliaia di calorie, ogni ora di lavoro in più 0,5; l'acqua, che nel vertice ottimo avanza, ha moltiplicatore zero, perché un litro in più lascerebbe invariato il raccolto migliore. Cercare i moltiplicatori che danno il limite più stretto è un secondo problema, legato al primo, che la teoria della programmazione lineare chiama problema duale.

Fosca nota un'ultima cosa: le superfici sono numeri reali, ma le aiuole si costruiscono in moduli. Qui l'ottimo, con 15 e 55 m², si costruisce senza difficoltà. In altri problemi il vertice migliore può avere coordinate scomode, e arrotondarle può violare un vincolo.

::: figura calcolo-math-p02
{"w":560,"h":380,"items":[{"t":"poly","pts":[[52.0,340.0],[310.51,340.0],[207.11,166.67],[129.55,101.67],[52.0,80.0]],"c":"body","w":2,"fill":1,"close":1},{"t":"arrow","p":[48,340.0,552,340.0],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52.0,344,52.0,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,374.0],"s":"x, fagioli (decine di m²)","c":"ax","size":13,"a":"end"},{"t":"text","p":[61.0,22],"s":"y, patate (decine di m²)","c":"ax","size":13,"a":"start"},{"t":"line","p":[155.4,340.0,155.4,345.0],"c":"ax"},{"t":"text","p":[155.4,359.0],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[258.81,340.0,258.81,345.0],"c":"ax"},{"t":"text","p":[258.81,359.0],"s":"4","c":"muted","size":12,"a":"middle"},{"t":"line","p":[362.21,340.0,362.21,345.0],"c":"ax"},{"t":"text","p":[362.21,359.0],"s":"6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[465.62,340.0,465.62,345.0],"c":"ax"},{"t":"text","p":[465.62,359.0],"s":"8","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47.0,253.33,52.0,253.33],"c":"ax"},{"t":"text","p":[43.0,257.33],"s":"2","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,166.67,52.0,166.67],"c":"ax"},{"t":"text","p":[43.0,170.67],"s":"4","c":"muted","size":12,"a":"end"},{"t":"line","p":[47.0,80.0,52.0,80.0],"c":"ax"},{"t":"text","p":[43.0,84.0],"s":"6","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52.0,340.0],[310.51,340.0],[207.11,166.67],[129.55,101.67],[52.0,80.0],[52.0,340.0]],"c":"force2","w":2.4},{"t":"poly","pts":[[52.0,210.0],[258.81,340.0]],"c":"muted","w":1.6,"dash":1},{"t":"text","p":[263.81,330.0],"s":"12","c":"muted","size":12,"a":"start"},{"t":"poly","pts":[[52.0,123.33],[396.68,340.0]],"c":"muted","w":1.6,"dash":1},{"t":"text","p":[401.68,330.0],"s":"20","c":"muted","size":12,"a":"start"},{"t":"poly","pts":[[52.0,52.92],[508.7,340.0]],"c":"force","w":2.4},{"t":"text","p":[513.7,330.0],"s":"26,5","c":"force","size":12,"a":"start"},{"t":"circle","p":[310.51,340.0,4.5],"c":"force2"},{"t":"circle","p":[207.11,166.67,4.5],"c":"force2"},{"t":"circle","p":[129.55,101.67,4.5],"c":"force"},{"t":"circle","p":[52.0,80.0,4.5],"c":"force2"},{"t":"text","p":[139.55,93.67],"s":"(1,5; 5,5)","c":"force","size":13,"a":"start"},{"t":"text","p":[197.11,174.67],"s":"(3; 4)","c":"force2","size":12,"a":"end"}]}
---
La regione ammessa del piano di semina, con i suoi cinque vertici, e tre rette di livello del raccolto $3x+4y$. L'ultima retta che tocca la regione passa per $(1{,}5;5{,}5)$, dove il raccolto vale 26,5.
:::

## L'aiuola di area massima {#aiuola}

Per una nuova aiuola rettangolare i coltivatori hanno 20 m di bordo in materiale isolante, e vogliono l'area più grande possibile. Con lati $a$ e $b$, si ha $a+b=10$, e l'area è $ab$. Romilda usa un quadrato: $(\sqrt a-\sqrt b)^2\ge0$ dà $a+b\ge2\sqrt{ab}$, cioè
$$\frac{a+b}{2}\ge\sqrt{ab},$$
la disuguaglianza fra la media aritmetica e la media geometrica di due numeri non negativi, con l'uguaglianza soltanto quando $a=b$. Con $a+b=10$ si ottiene $ab\le25$, raggiunto dal quadrato di lato 5 m. Fosca fa notare che il ragionamento ha evitato di provare rettangoli diversi: una disuguaglianza valida per ogni coppia ha risolto il problema in una riga.

## Tre modi di misurare uno spostamento {#norme}

Lamberto Lucchesini sta programmando il robot che controlla le piante, e deve stimare i tempi dei suoi spostamenti. Fra un sensore e il successivo il robot deve spostarsi di 5 m in una direzione e di 12 m nella direzione perpendicolare. In linea retta lo spostamento misura $\sqrt{5^2+12^2}=13$ m: è la norma euclidea. Ma nelle serre il robot può muoversi soltanto lungo i corridoi, paralleli ai due lati, e deve percorrere $5+12=17$ m: è la norma della somma dei valori assoluti. Il braccio che regola i rubinetti, infine, ha due motori indipendenti che si muovono insieme alla stessa velocità, e il tempo dipende dalla coordinata più lunga, 12: è la norma del massimo.

Romilda spiega che tutte e tre sono norme: sono positive per ogni spostamento diverso da zero, si moltiplicano per $|\lambda|$ quando lo spostamento si moltiplica per $\lambda$, e soddisfano la disuguaglianza triangolare, per cui la misura di una somma di spostamenti non supera la somma delle misure. Quale norma usare dipende dal movimento che si vuole descrivere, e cambiare norma cambia le risposte.

## Mediana oppure media {#mediana}

L'ultima scelta riguarda un armadio per gli attrezzi, da mettere lungo il corridoio principale, dove quattro postazioni di lavoro si trovano alle distanze 0, 2, 3 e 15 m dall'ingresso. Se conta la strada totale percorsa per raggiungerlo, si minimizza $S(z)=|z|+|z-2|+|z-3|+|z-15|$. La classe accoppia i dati estremi: $|z|+|z-15|$ vale almeno 15, e vale 15 per ogni $z$ fra 0 e 15; $|z-2|+|z-3|$ vale almeno 1, e vale 1 fra 2 e 3. Le due somme sono minime insieme per ogni $z$ fra 2 e 3: la mediana dei dati, qui un intervallo, con una strada totale di 16 m.

Se invece contano i quadrati delle distanze, perché gli spostamenti lunghi stancano molto di più, la posizione migliore è la media, $(0+2+3+15)/4=5$ m. Basta un completamento del quadrato: $z^2+(z-2)^2+(z-3)^2+(z-15)^2=4z^2-40z+238=4(z-5)^2+138$, e il primo termine si annulla soltanto in $z=5$, dove la somma dei quadrati vale 138. Anche qui nessun calcolo differenziale è servito: una scrittura opportuna rende evidente il minimo. Fosca nota che la postazione a 15 m attira la media molto più della mediana. La mediana resiste a un dato lontano; la media lo segue. Nessuna delle due è la risposta giusta in assoluto: ciascuna è ottima per il criterio che si è dichiarato.

## Che cosa resta {#bilancio}

I vincoli lineari definiscono semipiani, e la loro intersezione è la regione delle scelte ammesse, che è convessa. Un obiettivo lineare raggiunge il massimo in un vertice, e una combinazione dei vincoli attivi con moltiplicatori positivi certifica che nessuna scelta fa meglio. La disuguaglianza fra la media aritmetica e quella geometrica risolve problemi di massimo senza calcoli lunghi. Uno spostamento si misura con norme diverse, secondo il movimento, e la mediana e la media sono le posizioni migliori per due criteri diversi. I coltivatori seminano 15 m² di fagioli e 55 m² di patate.

## Domande di controllo {#controllo}

::: esercizio Più acqua [medio]
Se l'impianto fornisse 1200 litri al giorno invece di 1000, l'ottimo cambierebbe? Usa il moltiplicatore dell'acqua.
>>> soluzione
Il vincolo dell'acqua diventa $2x+y\le12$ e il vertice $(1{,}5;5{,}5)$ resta ammesso, con l'acqua ancora non esaurita. Il moltiplicatore dell'acqua è zero, e il certificato con 2,5 e 0,5 vale ancora: l'ottimo resta 26,5.
:::

::: esercizio Un recinto più lungo [medio]
Con 30 m di bordo, qual è l'aiuola rettangolare di area massima? Quanto vale l'area di un rettangolo di lati 6 m e 9 m con lo stesso bordo?
>>> soluzione
$a+b=15$, quindi $ab\le56{,}25$, raggiunto dal quadrato di lato 7,5 m. Il rettangolo 6 per 9 ha area 54 m².
:::

::: esercizio Tre norme [medio]
Calcola le tre norme dello spostamento $(-8;6)$ e verifica la disuguaglianza triangolare per la norma euclidea con gli spostamenti $(-8;0)$ e $(0;6)$.
>>> soluzione
Euclidea 10, somma dei valori assoluti 14, massimo 8. Le norme dei due addendi sono 8 e 6, e $10\le8+6$.
:::
