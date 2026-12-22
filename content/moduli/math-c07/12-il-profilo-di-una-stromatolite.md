---
id: m12
titolo: Il profilo di una stromatolite
sottotitolo: Nove misure del profilo di una cupola costruita da microrganismi lungo la riva; una parabola e una mezza ellisse passano per gli stessi tre punti, gli scarti dicono quale delle due descrive la forma, e l'equazione dell'ellisse controlla le misure una per una
tipo: dati
livello: applica
minuti: 35
luogo: raro:stromatoliti
concetti: ellisse, fuochi e semiassi; parabola, fuoco e direttrice; eccentricità; luogo geometrico; coordinate cartesiane
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Parabola: equidistanza da punto e retta» ed «Ellisse: somma di distanze costante», con il sottoparagrafo «Leggere semiassi e fuochi»; i dati sono di fantasia, arrotondati al centimetro
---
## Le cupole della riva {#cupole}

Le Crustae Velul sono trentaquattro cupole stratificate, alte fino a 1,8 metri, lungo la riva e in parte sommerse. Le costruiscono tappeti di microrganismi fotosintetici: crescono verso la luce, intrappolano granuli di sedimento e fanno precipitare carbonato, uno strato sottile sopra l'altro. Sulla Terra le stromatoliti più antiche hanno circa 3,4 miliardi di anni e sono fra le prime tracce della vita; i cianobatteri che le costruiscono liberano ossigeno, e organismi simili hanno riempito di ossigeno l'atmosfera terrestre circa 2,4 miliardi di anni fa.

Saverio Lambertini, il botanico dell'avamposto di {{colonia}}, vuole confrontare la forma delle cupole con quella di stromatoliti di altri luoghi, e chiede a Fulvio Gherardesca di misurare il profilo di una cupola emersa. Fulvio tende un filo orizzontale sopra la cupola, da un lato all'altro della base, e con un'asta graduata misura l'altezza della superficie ogni 30 centimetri.

## I dati {#dati}

L'origine è il centro della base, l'asse $x$ è orizzontale lungo il filo, l'asse $y$ verticale. La base è larga 2,4 metri e la cupola è alta 1,25 metri.

| $x$ (m) | −1,2 | −0,9 | −0,6 | −0,3 | 0 | 0,3 | 0,6 | 0,9 | 1,2 |
|---|---|---|---|---|---|---|---|---|---|
| $y$ (m) | 0 | 0,83 | 1,09 | 1,20 | 1,25 | 1,22 | 1,07 | 0,81 | 0 |

Il profilo è quasi simmetrico, con piccole differenze fra i due lati dovute alle irregolarità della crescita e agli errori di lettura dell'asta, circa un centimetro.

## Due modelli per tre punti {#modelli}

Saverio propone due forme: una parabola con il vertice in cima, e una mezza ellisse con il centro nel centro della base. Entrambe si possono far passare per i tre punti più semplici: la cima $(0;1{,}25)$ e i due estremi della base $(\pm1{,}2;0)$.

La parabola con vertice $(0;1{,}25)$ e asse verticale ha equazione $y=1{,}25-kx^2$; passando per $(1{,}2;0)$ deve valere $1{,}44k=1{,}25$, quindi
$$y=1{,}25\left(1-\frac{x^2}{1{,}44}\right).$$

La mezza ellisse con centro nell'origine, semiasse orizzontale $a=1{,}2$ e semiasse verticale $b=1{,}25$ ha equazione $x^2/1{,}44+y^2/1{,}5625=1$, con $y\ge0$, cioè
$$y=1{,}25\sqrt{1-\frac{x^2}{1{,}44}}.$$
Le due curve coincidono nei tre punti scelti e differiscono negli altri.

## Gli scarti {#scarti}

Fulvio calcola, per ogni misura, la differenza fra il valore misurato e quello previsto dai due modelli. Con la parabola gli scarti sono, da sinistra a destra nei punti interni, circa $+0{,}28$, $+0{,}15$, $+0{,}03$, $+0{,}05$, $+0{,}13$ e $+0{,}26$ metri: tutti positivi, e grandi vicino ai bordi. La cupola è più «piena» della parabola: ai lati sale più in fretta. Con la mezza ellisse gli scarti sono $+0{,}003$, $+0{,}007$, $-0{,}01$, $+0{,}01$, $-0{,}013$ e $-0{,}017$ metri: piccoli, dell'ordine dell'errore di lettura, e di segno alterno.

La differenza fra le due forme è visibile anche senza calcoli. Una parabola, ai bordi, scende con una pendenza finita; una mezza ellisse scende verticalmente, perché agli estremi dell'asse appoggiato alla base la tangente è perpendicolare a quell'asse. La cupola misurata ha i fianchi quasi verticali vicino alla base: un indizio della forma ellittica, che gli scarti confermano.

## L'equazione come controllo {#controllo-misure}

Fulvio usa l'equazione dell'ellisse per un controllo diverso: per ogni punto misurato calcola $x^2/1{,}44+y^2/1{,}5625$, che per un punto esattamente sull'ellisse deve valere 1. Ottiene valori fra 0,98 e 1,02. Il punto $(0{,}6;1{,}09)$, per esempio, dà $0{,}25+0{,}76\approx1{,}01$. Gli scostamenti di qualche centesimo corrispondono a errori di un centimetro sulle altezze, coerenti con la precisione dell'asta.

Il controllo con l'equazione è più comodo del confronto delle altezze quando i punti sono stati misurati in posizioni irregolari: basta sostituire le coordinate, senza calcolare la curva in ogni ascissa. È il metodo dell'appartenenza a un luogo, usato a lezione per la circonferenza, applicato a misure vere.

## Una misura riassuntiva degli scarti {#rms}

Per confrontare i modelli con un solo numero, Fulvio calcola lo scarto quadratico medio: eleva al quadrato i sei scarti dei punti interni, ne fa la media e ne estrae la radice. I quadrati eliminano il segno, così scarti positivi e negativi si sommano senza compensarsi. Per la parabola la somma dei quadrati è circa 0,19 metri quadrati, la media circa 0,032 e la radice circa 0,18 metri. Per la mezza ellisse la somma è circa 0,0007, la media circa 0,00012 e la radice circa 0,011 metri.

Lo scarto quadratico medio della mezza ellisse, circa un centimetro, coincide con l'errore di lettura dell'asta: il modello spiega le misure fino al limite della loro precisione, e un modello più complicato aggiungerebbe poco. Quello della parabola, quasi venti centimetri, supera l'errore di misura di più di un ordine di grandezza, e segnala un difetto di forma. Saverio adotta questo criterio per tutte le cupole: un modello è accettabile quando il suo scarto quadratico medio è dello stesso ordine della precisione degli strumenti.

## Semiassi, fuochi, eccentricità {#parametri}

In questa ellisse il semiasse verticale, 1,25 metri, è più lungo di quello orizzontale, 1,2: l'asse maggiore è verticale, e i fuochi stanno sull'asse $y$. La distanza dei fuochi dal centro è $c=\sqrt{b^2-a^2}=\sqrt{1{,}5625-1{,}44}=0{,}35$ metri, e l'eccentricità è $e=c/b=0{,}28$: un'ellisse poco allungata, vicina a una circonferenza. Saverio annota il valore per confrontarlo con le altre cupole. Un'eccentricità che cresce con l'altezza delle cupole, se la troverà, indicherà che le stromatoliti più alte crescono soprattutto verso l'alto, verso la luce.

## Che cosa dicono i dati {#bilancio}

Due modelli che passano per gli stessi punti si distinguono negli altri punti, attraverso gli scarti: scarti tutti dello stesso segno indicano la forma sbagliata, scarti piccoli e alterni la forma giusta. Il profilo della cupola è una mezza ellisse, con i fianchi quasi verticali alla base. L'equazione dell'ellisse diventa un controllo delle misure, punto per punto, e lo scarto quadratico medio riassume gli scarti in un numero da confrontare con la precisione degli strumenti. Semiassi ed eccentricità riassumono la forma in due numeri, che Saverio confronterà con quelli delle altre trentatré cupole.

## Domande di controllo {#controllo}

::: esercizio Un punto in più [medio]
Una misura successiva dà il punto $(1{,}1;0{,}52)$. Calcola $x^2/1{,}44+y^2/1{,}5625$ e giudica se il punto è compatibile con l'ellisse.
>>> soluzione
$1{,}21/1{,}44\approx0{,}840$ e $0{,}2704/1{,}5625\approx0{,}173$: la somma è circa 1,013, entro gli scostamenti delle altre misure. Il punto è compatibile.
:::

::: esercizio La parabola ai bordi [medio]
Quale altezza prevede la parabola in $x=1{,}1$? E l'ellisse? Quale modello è più vicino alla misura del punto precedente?
>>> soluzione
La parabola dà $1{,}25(1-1{,}21/1{,}44)\approx0{,}20$ m, l'ellisse $1{,}25\sqrt{1-0{,}840}\approx0{,}50$ m. La misura, 0,52 m, è molto più vicina all'ellisse.
:::

::: esercizio Una cupola più alta [medio]
Una cupola con base larga 2,4 m e alta 1,8 m ha profilo a mezza ellisse. Trova fuochi ed eccentricità.
>>> soluzione
$a=1{,}2$ e $b=1{,}8$, con l'asse maggiore verticale. $c=\sqrt{3{,}24-1{,}44}=\sqrt{1{,}8}\approx1{,}34$ m, ed $e=c/b\approx0{,}75$: un'ellisse molto più allungata della prima.
:::

::: esercizio Uno scarto quadratico medio [medio]
Un modello lascia sei scarti di $0{,}02$, $-0{,}01$, $0{,}01$, $-0{,}02$, $0{,}01$ e $-0{,}01$ metri. Calcola lo scarto quadratico medio e confrontalo con l'errore di lettura di un centimetro.
>>> soluzione
La somma dei quadrati è $(4+1+1+4+1+1)\cdot10^{-4}=12\cdot10^{-4}$, la media $2\cdot10^{-4}$, la radice circa $0{,}014$ metri. Lo scarto, circa un centimetro e mezzo, è dello stesso ordine dell'errore di lettura: il modello è accettabile.
:::
