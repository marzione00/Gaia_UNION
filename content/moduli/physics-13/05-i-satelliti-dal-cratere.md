---
id: m05
titolo: I satelliti dal cratere
sottotitolo: Un esperimento sul bordo di un cratere, dove uno studente cronometra i passaggi di tre satelliti della base sopra il meridiano, corregge i tempi per la rotazione del pianeta e ricava con la terza legge di Keplero la quota di ciascuno
tipo: esperimento
livello: applica
minuti: 45
luogo: raro:cratere
concetti: terza legge di Keplero; periodo orbitale; velocità orbitale circolare; orbite basse; orbita come caduta continua
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafi «Le tre leggi di Keplero» e «Satelliti artificiali e missioni spaziali»; misure di Dmitri Volkov, dati di fantasia costruiti per l'esercizio
c-gm: g*(R*1000)^2/1e14
c-r1: (g*(R*1000)^2*7200^2/(4*pi^2))^(1/3)/1000
c-h1: (g*(R*1000)^2*7200^2/(4*pi^2))^(1/3)/1000-R
c-da: acos(R/(R+100))*180/pi
c-ta: acos(R/(R+100))*180/pi/(360/dayH)*60
c-dc: acos(R/(R+2000))*180/pi
c-tc: acos(R/(R+2000))*180/pi/(360/dayH)
---
## Il bordo del cratere {#cratere}

A una giornata di rover da {{colonia}}, un cratere da impatto largo una trentina di chilometri ha un bordo rialzato di qualche centinaio di metri sulla pianura, libero da rilievi che coprano l'orizzonte. Dmitri Volkov vi si accampa per due notti con un piccolo telescopio montato su un treppiede, un cronometro sincronizzato con l'orologio della base e una tuta con riserve per trentasei ore. La domanda del suo esperimento è semplice: con un cronometro e la terza legge di Keplero, quanto bene si può ricavare la quota di un satellite?

## Il metodo {#metodo}

Dmitri punta il telescopio verso il meridiano, la direzione nord-sud che passa sopra la sua testa, e lo blocca. Tre satelliti della base, A, B e C, girano su orbite circolari quasi equatoriali, nello stesso verso della rotazione del pianeta. Ogni volta che uno attraversa il campo del telescopio, Dmitri ferma il cronometro e annota l'istante. Fra un passaggio e il successivo dello stesso satellite passa un tempo diverso dal periodo orbitale: mentre il satellite compie il suo giro, il pianeta, e con lui il cratere, ruota nello stesso verso, e il satellite deve percorrere un tratto in più per tornare sopra Dmitri.

Il tempo fra due passaggi, il periodo apparente, è legato al periodo orbitale vero e al giorno del pianeta da una relazione simile a quella che lega il mese lunare al giorno terrestre:

$$ \frac{1}{T_\text{app}} = \frac{1}{T} - \frac{1}{T_\text{giorno}} . $$

## I dati {#dati}

Per ogni satellite Dmitri misura cinque passaggi consecutivi e prende la media degli intervalli. La durata del giorno del pianeta è di {{dayH|2}} ore.

| satellite | intervallo medio fra due passaggi (min) | incertezza (min) |
|---|---:|---:|
| A | 90,83 | 0,02 |
| B | 99,74 | 0,02 |
| C | 136,52 | 0,02 |

## Il calcolo {#calcolo}

Dalla relazione con il giorno, Dmitri ricava i periodi veri: circa 86,40 min per A, 94,42 per B, 126,75 per C. La correzione per la rotazione del pianeta è di qualche minuto, piccola ma ben più grande dell'incertezza del cronometro: trascurarla porterebbe a errori di centinaia di chilometri sulla quota.

Poi applica la terza legge. Il raggio dell'orbita vale $r = (GM\,T^2/4\pi^2)^{1/3}$, con $GM$ del pianeta circa {{gm|3}} × 10¹⁴ m³/s², noto dalle misure della base. Sottraendo il raggio del pianeta, {{R|0}} km, ottiene le quote:

| satellite | periodo vero (min) | quota ricavata (km) | quota ufficiale (km) |
|---|---:|---:|---:|
| A | 86,40 | 101 | 100 |
| B | 94,42 | 499 | 500 |
| C | 126,75 | 2002 | 2000 |

## Il confronto {#confronto}

Le tre quote coincidono con quelle comunicate dalla sala controllo entro un paio di chilometri. Dmitri valuta l'incertezza: il raggio è proporzionale al periodo elevato a due terzi, e un errore relativo di due centesimi di minuto su un periodo di novanta minuti produce un errore relativo sul raggio di circa due terzi di quello sul periodo, cioè circa un chilometro. Gli scarti osservati sono di quest'ordine. Con un cronometro e una legge di quattro secoli fa, Dmitri ha misurato la quota di tre satelliti al chilometro.

## Una verifica della legge {#verifica}

I tre satelliti offrono anche una verifica della terza legge stessa. Dmitri calcola, per ciascuno, il rapporto fra il quadrato del periodo e il cubo del raggio, usando le quote ufficiali. I tre rapporti coincidono entro un millesimo: la legge di Keplero vale per satelliti diversi, a quote diverse, con la stessa costante, che dipende soltanto dalla massa del pianeta. È lo stesso confronto con cui Newton verificò la legge per le lune di Giove e di Saturno.

## Le fonti d'errore {#errori}

Nel quaderno, Dmitri elenca i limiti della misura. Il suo riflesso nel fermare il cronometro vale qualche decimo di secondo, ma conta poco, perché si ripete in modo simile a ogni passaggio e si cancella negli intervalli. Più importante è la forma delle orbite: se non fossero perfettamente circolari, il satellite passerebbe sopra il meridiano a quote leggermente diverse e con velocità diverse, e il periodo misurato sarebbe quello dell'ellisse, legato al semiasse maggiore e indifferente alla quota istantanea. La sala controllo conferma che le eccentricità sono di pochi millesimi. Infine, le due lune perturbano un poco le orbite, soprattutto quella di C, la più alta: l'effetto, su due notti, è sotto il chilometro.

## Luci nell'ombra {#ombra}

Un satellite si vede perché riflette la luce della stella, e di notte questa condizione si verifica soltanto in parte. Il pianeta proietta dietro di sé un'ombra lunga, e un satellite che passa sopra la testa di Dmitri a mezzanotte vi si trova dentro, alle quote di tutti e tre i satelliti: è dalla parte del pianeta opposta alla stella. Un satellite resta illuminato soltanto finché, dalla sua quota, la stella si vede ancora sopra l'orizzonte. Per il satellite A, a 100 km, questo accade finché la stella è scesa sotto l'orizzonte del cratere di meno di

$$\delta = \arccos\frac{R}{R+h} \approx {{da|1}}°,$$

cioè per circa {{ta|0}} minuti dopo il tramonto, con la rotazione del pianeta di {{dayH|1}} ore. Per il satellite C, a 2000 km, l'angolo sale a circa {{dc|0}} gradi, e la finestra si allunga a circa {{tc|1}} ore. Per questo i satelliti bassi si vedono brillare soprattutto nelle prime ore della notte e nelle ultime, e scompaiono di colpo quando entrano nell'ombra, anche a metà del cielo.

I satelliti della base, però, portano luci di posizione lampeggianti, pensate proprio per il controllo visivo dal suolo, e Dmitri le vede anche nel cuore della notte, quando la luce della stella non li raggiunge. Le luci gli permettono di cronometrare tutti i passaggi delle due notti, compresi quelli lontani dal crepuscolo. In cambio, la loro intermittenza gli impone una piccola cautela: Dmitri ferma il cronometro sul lampo più vicino al centro del campo, e l'intervallo fra due lampi, mezzo secondo, entra nell'incertezza della misura.

## Domande di controllo {#controllo}

::: esercizio La correzione per la rotazione [base]
Perché l'intervallo fra due passaggi di un satellite sopra lo stesso punto è più lungo del suo periodo orbitale, per un satellite che gira nello stesso verso del pianeta?
>>> soluzione
Perché nel frattempo il punto di osservazione si è spostato con la rotazione del pianeta, e il satellite deve percorrere un tratto in più per raggiungerlo.
:::

::: esercizio Il satellite retrogrado [medio]
Se un satellite con periodo vero di 90 minuti girasse in verso opposto alla rotazione del pianeta, il suo periodo apparente sarebbe più lungo o più breve? Calcolalo.
>>> soluzione
Più breve: il punto di osservazione gli va incontro. $1/T_\text{app} = 1/T + 1/T_\text{giorno}$, che con $T = 90$ min e un giorno di circa 1771 min dà circa 85,6 min.
:::

::: esercizio La quota dal periodo [medio]
Un satellite ha un periodo vero di 120 minuti. Quale quota ha, con il $GM$ del pianeta?
>>> soluzione
$r = (GM\,T^2/4\pi^2)^{1/3}$, circa {{r1|0}} km dal centro, cioè una quota di circa {{h1|0}} km.
:::

::: esercizio Il satellite che scompare [medio]
Dmitri vede un satellite senza luci di posizione spegnersi all'improvviso a metà del cielo, un'ora e mezza dopo il tramonto. Che cosa si può dire della sua quota?
>>> soluzione
Che è più alta di quella di A: per A la finestra di visibilità dopo il tramonto dura circa {{ta|0}} minuti, e un satellite ancora illuminato dopo un'ora e mezza deve stare abbastanza in alto da vedere la stella oltre l'orizzonte del pianeta. Il satellite si spegne quando entra nell'ombra.
:::
