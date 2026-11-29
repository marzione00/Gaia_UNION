---
id: m12
titolo: Il registro del cielo
sottotitolo: Al cippo della prima spedizione, che riporta il valore di g misurato con un pendolo, l'astronoma della base confronta quel numero con i periodi e i raggi di sei oggetti in orbita, ricava la costante della terza legge di Keplero, trova l'oggetto che la viola e pesa il pianeta
tipo: dati
livello: applica
minuti: 40
luogo: minore:cippo
concetti: terza legge di Keplero; periodo orbitale; orbite ellittiche, paraboliche e iperboliche; orbita sincrona; orbite basse; velocità orbitale circolare
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafi «Le tre leggi di Keplero» e «Satelliti artificiali e missioni spaziali»; le misure sono di fantasia, costruite per l'esercizio a partire dai dati del pianeta
c-r1: R+100
c-t1: 2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))/60*1.0004
c-r2: R+800
c-t2: 2*pi*sqrt(((R+800)*1000)^3/(g*(R*1000)^2))/60*0.9996
c-r3: R+5000
c-t3: 2*pi*sqrt(((R+5000)*1000)^3/(g*(R*1000)^2))/3600*1.0002
c-r4: R+20000
c-t4: 2*pi*sqrt(((R+20000)*1000)^3/(g*(R*1000)^2))/3600*0.9998
c-r5: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-t5: dayH*1.0001
c-rf: R+12000
c-pf: R+300
c-af: R+6150
c-tf: 2*pi*sqrt(((R+6150)*1000)^3/(g*(R*1000)^2))/3600
c-k1: 4*pi^2*((R+100)*1000)^3/(t1*60)^2/1e14
c-k4: 4*pi^2*((R+20000)*1000)^3/(t4*3600)^2/1e14
c-kf: 4*pi^2*((R+12000)*1000)^3/(tf*3600)^2/1e14
c-gm: g*(R*1000)^2/1e14
c-mm: g*(R*1000)^2/6.674e-11/1e24
c-rho: g*(R*1000)^2/6.674e-11/(4/3*pi*(R*1000)^3)
c-gr: g*(R*1000)^2/(R*1000)^2
---
## Il cippo {#cippo}

Sul pianoro a sud di {{colonia}} c'è un cippo di pietre a secco, alto più di un metro, con la targa del primo equipaggio sceso sul pianeta. Accanto ai nomi, la targa riporta una misura: qui l'equipaggio fece oscillare un pendolo lungo un metro, ne cronometrò il periodo e ricavò la gravità del luogo, {{g|2}} metri al secondo quadrato. Adaeze Okafor porta qui gli studenti della colonia una volta all'anno, e quest'anno ha portato anche un foglio: il registro dell'antenna di inseguimento, con i raggi e i periodi di sei oggetti che girano attorno al pianeta. La domanda che pone a Dmitri Volkov è semplice: il cielo e il pendolo raccontano lo stesso pianeta?

## La tabella {#tabella}

Le distanze sono misurate dal centro del pianeta. Per i primi cinque oggetti le orbite sono quasi circolari e la tabella riporta il raggio; per il sesto, un frammento della navetta schiantata negli anni della fondazione, il registro riporta la distanza massima. I periodi sono ricavati dall'inseguimento con l'antenna e contengono piccoli errori di misura.

| oggetto | distanza dal centro (km) | periodo |
|:---|---:|---:|
| stazione orbitale | {{r1|0}} | {{t1|2}} min |
| satellite di mappatura | {{r2|0}} | {{t2|2}} min |
| satellite di navigazione | {{r3|0}} | {{t3|3}} h |
| ripetitore | {{r4|0}} | {{t4|3}} h |
| satellite sincrono | {{r5|0}} | {{t5|3}} h |
| frammento della navetta | {{rf|0}} (massima) | {{tf|3}} h |

## Il metodo {#metodo}

La terza legge di Keplero, nella forma che Newton le diede, lega il periodo $T$ e il raggio $r$ di un'orbita circolare alla massa del corpo centrale:

$$\frac{r^3}{T^2} = \frac{GM}{4\pi^2}.$$

Il rapporto a sinistra, quindi, dipende soltanto dal pianeta. Se si calcola $4\pi^2 r^3/T^2$ per ciascun oggetto, con il raggio in metri e il periodo in secondi, si dovrebbe ottenere sempre lo stesso numero, il parametro gravitazionale $GM$ del pianeta. Dmitri comincia dalla stazione orbitale: con $r = {{r1|0}}$ km e $T = {{t1|2}}$ minuti, trova $GM \approx {{k1|3}} \times 10^{14}$ m³/s². Per il ripetitore, a una distanza quattro volte maggiore e con un periodo di molte ore, trova $GM \approx {{k4|3}} \times 10^{14}$ m³/s². I due valori differiscono di circa un millesimo, quanto ci si aspetta dagli errori dei periodi.

Un modo più visibile di eseguire lo stesso controllo è un grafico. Se si riportano in ascissa i logaritmi dei raggi e in ordinata i logaritmi dei periodi, i punti di un sistema che obbedisce alla terza legge stanno su una retta di pendenza 3/2: un raggio dieci volte maggiore dà un periodo circa trentadue volte maggiore. Sulla carta millimetrata logaritmica che Adaeze ha portato, i primi cinque punti stanno sulla retta a meno dello spessore della matita.

## La riga che non torna {#riga}

Il sesto punto cade fuori dalla retta, spostato verso destra. Se Dmitri usa la distanza massima del frammento come raggio, trova $GM \approx {{kf|2}} \times 10^{14}$ m³/s², un valore molto più alto degli altri. Il pianeta è lo stesso, e quindi l'errore sta nel numero usato. Il frammento percorre un'ellisse, e la terza legge vale per le ellissi a patto di sostituire al raggio il semiasse maggiore, la media fra la distanza minima e la distanza massima dal centro. Il registro riporta, in una nota a margine, anche la distanza minima del frammento: {{pf|0}} km. Il semiasse maggiore vale

$$a = \frac{ {{pf|0}} + {{rf|0}} }{2} \approx {{af|0}}\ \text{km},$$

e con questo valore il sesto punto torna sulla retta. La riga che sembrava un errore dello strumento conteneva un'informazione in più: l'orbita del frammento è molto allungata, con una distanza massima quasi tripla della minima, e la legge di Keplero lo rivela da sola, prima ancora di guardare la nota.

## Dal cielo al pendolo {#pendolo}

Mediando i cinque valori delle orbite circolari, Dmitri ottiene $GM \approx {{gm|3}} \times 10^{14}$ m³/s². Con la costante di gravitazione universale, $G = 6{,}674 \times 10^{-11}$ N m²/kg², la massa del pianeta risulta

$$M = \frac{GM}{G} \approx {{mm|2}} \times 10^{24}\ \text{kg},$$

e dividendo per il volume di una sfera di raggio {{R|0}} km la densità media vale circa {{rho|0}} kg/m³, quella di un pianeta di roccia con un nucleo di ferro.

Resta la domanda di Adaeze. Il pendolo del cippo misura la gravità alla superficie, $g = GM/R^2$. Se Dmitri divide il valore di $GM$ ricavato dai satelliti per il quadrato del raggio del pianeta, ottiene {{gr|2}} m/s², lo stesso numero inciso sulla targa. Un pendolo lungo un metro, cronometrato da un equipaggio appena sceso da un'astronave, e un'antenna che insegue sei oggetti lontani decine di migliaia di chilometri danno lo stesso valore, perché misurano la stessa grandezza: l'attrazione della massa del pianeta, a distanze diverse. Questa coincidenza è il contenuto della legge di gravitazione universale, la stessa che Newton verificò confrontando l'accelerazione della Luna con quella di un sasso che cade.

## Pesare un corpo celeste con un satellite {#pesare}

Il metodo di Dmitri è il modo più preciso che l'astronomia conosca per pesare un corpo celeste: basta che qualcosa gli giri attorno. Newton lo applicò per primo ai satelliti di Giove e di Saturno, e ne ricavò le masse dei due pianeti in rapporto a quella del Sole. Per i corpi privi di lune il compito resta molto più difficile, e la loro massa si stima dalle perturbazioni che esercitano su altri corpi o sulle sonde che li sfiorano.

Due episodi del Novecento mostrano quanto valga una luna. Fino al 1978 la massa di Plutone era nota soltanto in modo molto incerto; quell'anno James Christy, all'Osservatorio navale degli Stati Uniti, scoprì il satellite Caronte su alcune lastre fotografiche, e dal periodo e dalla distanza della sua orbita si ricavò che Plutone ha una massa di appena due millesimi di quella della Terra, molto più piccola di quanto si pensasse. Nel 1993 la sonda Galileo sorvolò l'asteroide Ida e ne fotografò un satellite minuscolo, Dattilo, riconosciuto nelle immagini all'inizio del 1994: la sua orbita permise di stimare la densità di Ida, circa 2,6 grammi per centimetro cubo, quella di una roccia compatta. Un sassolino di un chilometro e mezzo bastò a pesare un asteroide lungo una sessantina di chilometri.

## Domande di controllo {#controllo}

::: esercizio La pendenza della retta [base]
Due satelliti hanno raggi orbitali nel rapporto 4 a 1. Qual è il rapporto fra i loro periodi?
>>> soluzione
Il periodo cresce come la potenza 3/2 del raggio: $4^{3/2} = 8$. Il satellite più lontano impiega otto volte di più a compiere un giro.
:::

::: esercizio L'errore di un periodo [medio]
Se il periodo di un satellite è misurato con un errore relativo dello 0,04%, quale errore relativo si commette sul valore di $GM$ ricavato dalla terza legge?
>>> soluzione
$GM$ è proporzionale a $1/T^2$, e l'errore relativo raddoppia: circa lo 0,08%.
:::

::: esercizio Un satellite a metà strada [medio]
Quale periodo avrebbe un satellite su un'orbita circolare di raggio pari al semiasse maggiore del frammento?
>>> soluzione
Lo stesso periodo del frammento, circa {{tf|2}} ore: secondo la terza legge, il periodo dipende soltanto dal semiasse maggiore, qualunque sia l'allungamento dell'ellisse.
:::

::: esercizio Una luna per pesare [medio]
Un satellite naturale gira attorno a un asteroide su un'orbita circolare di 100 km di raggio in 20 giorni. Quanto vale la massa dell'asteroide?
>>> soluzione
$M = 4\pi^2 r^3/(G T^2) = 39{,}5 \times 10^{15}/(6{,}674 \times 10^{-11} \times (1{,}728 \times 10^6)^2) \approx 2 \times 10^{14}$ kg, quella di un asteroide roccioso di cinque o sei chilometri.
:::
