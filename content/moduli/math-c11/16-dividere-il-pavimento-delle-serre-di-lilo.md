---
id: m16
titolo: Dividere il pavimento delle serre di Lilo
sottotitolo: La colonia vuole dividere il pavimento di una serra abbandonata fra quattro laboratori; un trapezio rettangolo si taglia in tre rettangoli e un triangolo di area uguale, i perimetri e gli angoli acuti mostrano che area uguale non basta all'equità, e la misura delle terre, dalle centurie romane ai catasti, si rivela una questione di geometria e di accordo
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: aree dei poligoni; teorema di Pitagora; dati sufficienti e costruzioni ausiliarie; similitudine e rapporto di scala
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Aree: ricondurre a forme conosciute» e «Dati sufficienti e costruzioni ausiliarie», con l'esempio «Area di un trapezio»; le misure della serra sono di fantasia
---
## Una serra da riusare {#serra}

Le Domus vitreae Lilo furono abbandonate sedici anni fa, quando un fungo parassita distrusse tre raccolti di fila. La stella, con un flusso pari a {{flux|2}} volte quello terrestre, obbligava a illuminare le colture con lampade, e l'energia costava più del raccolto. Fra i telai sfondati qualche pianta sopravvive, inselvatichita. La struttura, però, è ancora sana, e il consiglio di {{colonia}} vuole sigillarla di nuovo e dividerne il pavimento fra quattro laboratori: la falegnameria, la riparazione delle tute, l'officina elettrica e il laboratorio della scuola.

Ersilia Mancuso chiede alla classe di proporre una divisione «giusta», e di spiegare all'assemblea che cosa la geometria può garantire e che cosa no.

## Il pavimento {#pavimento}

Il pavimento è un trapezio rettangolo. Il lato lungo, lungo la parete di vetro esposta alla stella, misura 40 m; il lato opposto, parallelo, 24 m; la parete di fondo, perpendicolare ai due, 30 m; il quarto lato è obliquo. La sua area è la semisomma delle basi per l'altezza:
$$K=\frac{40+24}{2}\cdot30=960\ \text{m}^2.$$
Il lato obliquo si ricava con Pitagora: la differenza delle basi, 16 m, e l'altezza, 30 m, sono i cateti di un triangolo rettangolo, e l'ipotenusa vale $\sqrt{256+900}=\sqrt{1156}=34$ m.

Ogni laboratorio deve ricevere un quarto dell'area, 240 m².

## Una divisione in quattro parti uguali {#divisione}

Damiano Casadei propone tagli perpendicolari alle basi, paralleli alla parete di fondo. Il trapezio si scompone in un rettangolo di 24 m per 30 m, di area 720 m², e in un triangolo rettangolo con cateti 16 m e 30 m, di area 240 m². Il triangolo ha già l'area giusta. Il rettangolo, diviso in tre strisce larghe 8 m, dà tre rettangoli di 8 m per 30 m, ciascuno di 240 m². Quattro parti uguali con tre tagli dritti: la geometria del trapezio si presta.

Le recinzioni interne, tre tratti di 30 m, misurano 90 m. Le quattro parti, però, hanno perimetri diversi: ogni rettangolo misura $2\cdot(8+30)=76$ m, il triangolo $16+30+34=80$ m. A parità di area il triangolo richiede più bordo, e ha un angolo acuto, di circa $28°$, dove una scrivania o un bancone non entrano.

## Tagli paralleli alla parete di vetro {#paralleli}

Un membro dell'assemblea propone tagli paralleli alla parete di vetro, in modo che ogni laboratorio abbia una striscia che attraversa tutta la serra. Ersilia mostra che il calcolo è più difficile. Una striscia di profondità $y$ a partire dalla parete di vetro è un trapezio con la base lunga 40 m e la base corta che si accorcia di 16 m ogni 30 m di profondità, cioè vale $40-\tfrac{16}{30}y$. La prima striscia deve avere area 240 m², e la condizione diventa un'equazione di secondo grado in $y$, $\tfrac12\left(40+40-\tfrac{16}{30}y\right)y=240$, con la soluzione utile $y\approx6{,}3$ m. Le strisce successive sono sempre più profonde, perché il pavimento si restringe: la quarta, quella vicina alla parete di fondo, raggiunge circa 9,1 m. Anche questa divisione è corretta, e ogni striscia ha accesso ai due lati, ma soltanto la prima riceve la luce diretta.

## Area uguale, valore diverso {#valore}

All'assemblea la discussione si sposta presto oltre l'area. Il laboratorio della scuola vuole la luce della parete di vetro; la falegnameria vuole stare lontana dalle tute, per la polvere; l'officina elettrica ha bisogno dell'ingresso dei cavi, che sta nell'angolo acuto del triangolo. Le tre strisce rettangolari toccano tutte la parete di vetro con un lato di 8 m, mentre il triangolo la tocca con 16 m: il triangolo ha meno superficie utile e più luce.

Ersilia fa notare alla classe che la geometria ha risolto la parte del problema che le spettava: quattro parti con la stessa area, e il calcolo dei loro perimetri e dei loro angoli. Stabilire quanto valgano la luce, l'angolo scomodo o la vicinanza ai cavi è una decisione dell'assemblea. Due soluzioni possibili, entrambe discusse: assegnare il triangolo all'officina elettrica, che ha bisogno dell'angolo, o ridisegnare i tagli dando al triangolo qualche metro quadrato in più per compensare l'angolo inutilizzabile.

## Misurare per dividere {#storia}

La misura delle terre per dividerle è uno dei mestieri più antichi della geometria. Gli agrimensori romani dividevano le terre delle colonie in centurie, quadrati di venti actus di lato, circa 710 m, con un'area di circa 50 ettari; ogni centuria si suddivideva in lotti da assegnare ai coloni. Le strade e i fossi che seguivano i confini delle centurie si riconoscono ancora oggi nelle campagne della pianura padana, dove disegnano una griglia di quadrati.

In epoca moderna gli stati hanno costruito i catasti, registri che descrivono ogni particella di terreno con la sua forma, la sua area e il suo proprietario, per ripartire le imposte in modo equo. In Lombardia il catasto avviato nel 1718 ed entrato in vigore nel 1760, detto teresiano dal nome dell'imperatrice Maria Teresa, misurò i terreni con mappe dettagliate e servì da modello per altri paesi. Anche lì la geometria dava le aree, e le tabelle di stima davano il valore: un campo irrigato e un pascolo della stessa area pagavano imposte diverse.

## Una divisione verificabile {#verifica}

La classe propone un'ultima regola per l'assemblea. Ogni divisione va accompagnata da una pianta in scala, con le misure dei lati e il calcolo delle aree, perché chiunque possa controllarla. Damiano prepara la pianta in scala 1 a 200: il trapezio diventa una figura di 20 cm per 15 cm, e ogni parte, sulla carta, misura 60 cm², cioè $240\ \text{m}^2/200^2$. Un errore di un centimetro sulla pianta corrisponde a due metri sul pavimento; un errore di un centimetro quadrato corrisponde a quattro metri quadrati. Le misure si fanno sul pavimento, la pianta serve a mostrarle.

## Che cosa resta {#bilancio}

L'area di un trapezio è la semisomma delle basi per l'altezza, e un trapezio rettangolo si scompone in un rettangolo e un triangolo rettangolo. Parti con la stessa area possono avere perimetri e angoli diversi, e quindi costi di recinzione e usi diversi. La geometria garantisce l'uguaglianza delle misure; il valore di una parte, che dipende da luce, accessi e usi, si decide con un accordo. Dalle centurie romane ai catasti moderni, la misura delle terre ha sempre unito un calcolo preciso a una stima condivisa. L'assemblea assegna il triangolo all'officina elettrica, e le tre strisce per sorteggio.

## Domande di controllo {#controllo}

::: esercizio Un trapezio diverso [base]
Un pavimento a trapezio rettangolo ha basi di 30 m e 18 m e altezza 16 m. Calcola l'area, il lato obliquo e la larghezza delle strisce rettangolari se si vuole dividerlo in parti uguali al triangolo che avanza.
>>> soluzione
Area $(30+18)\cdot16/2=384$ m². Lato obliquo $\sqrt{12^2+16^2}=20$ m. Triangolo: $12\cdot16/2=96$ m², un quarto dell'area; il rettangolo di $18\cdot16=288$ m² si divide in tre strisce larghe 6 m.
:::

::: esercizio Perimetri a parità di area [base]
Un rettangolo di 240 m² ha un lato di 8 m. Un quadrato ha la stessa area. Confronta i perimetri.
>>> soluzione
Rettangolo $8\times30$: perimetro 76 m. Quadrato: lato $\sqrt{240}\approx15{,}5$ m, perimetro circa 62 m. Il quadrato richiede meno recinzione.
:::

::: esercizio La centuria [base]
Una centuria era un quadrato di circa 710 m di lato. Calcola la sua area in ettari e il lato di uno dei cento lotti quadrati uguali in cui si poteva dividere.
>>> soluzione
$710^2=504\,100$ m², circa 50 ettari. Cento lotti quadrati di lato $710/10=71$ m, ciascuno di circa mezzo ettaro.
:::
