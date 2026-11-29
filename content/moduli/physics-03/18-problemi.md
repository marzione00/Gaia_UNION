---
id: m18
titolo: Problemi di moto su {{pianeta}}
sottotitolo: Sedici problemi su tre livelli, dalle conversioni di velocità agli orari di un binario unico e alla retta dei minimi quadrati
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: unità di velocità e conversioni; posizione e origine sulla retta; spostamento e distanza percorsa sulla retta; velocità media; moto rettilineo uniforme; grafico posizione-tempo e pendenza; grafico velocità-tempo e area; incontro e sorpasso di due corpi; moto relativo sulla retta; campionamento e differenze finite; rumore e derivata numerica; retta dei minimi quadrati per la legge oraria; limite e derivata; moti uniformi del suono e della luce
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», sezione «Esercizi»; problemi originali scritti per questo pianeta
c-cs: sqrt(1.34*8.314*T/0.04025)
c-dg: cs*4.2
c-lt: 150e9*0.342/299792458/60
---
## Prima di risolvere {#uso}

Ogni problema chiede prima di tutto di fissare un'origine, un verso positivo e un'origine dei tempi, anche quando il testo non lo dice. Al livello base basta una legge oraria; al livello intermedio ne servono due, o un grafico da leggere; al livello avanzato bisogna scegliere il modello o stimare un'incertezza. Le velocità sono in metri al secondo o in chilometri all'ora: conviene passare a una sola unità prima di calcolare. La velocità del suono nell'aria del pianeta vale circa {{cs|0}} m/s.

## Livello base {#base}

::: esercizio Conversioni [base]
Esprimi in metri al secondo 54 km/h e in chilometri all'ora 2,5 m/s.
>>> soluzione
$54/3{,}6 = 15$ m/s e $2{,}5 \times 3{,}6 = 9$ km/h.
:::

::: esercizio Una legge oraria [base]
Un rover parte dalla posizione $x_0 = -200$ m e si muove nel verso positivo a 8 m/s. Scrivi la legge oraria e trova quando passa per l'origine.
>>> soluzione
$x(t) = -200 + 8t$, con $x$ in metri e $t$ in secondi. Passa per l'origine quando $8t = 200$, cioè a $t = 25$ s.
:::

::: esercizio Leggere una pendenza [base]
Nel grafico posizione-tempo di un carrello, la retta passa per i punti $(10\ \mathrm{s},\ 40\ \mathrm{m})$ e $(30\ \mathrm{s},\ 10\ \mathrm{m})$. Quanto vale la velocità? In che verso si muove il carrello?
>>> soluzione
$v = (10 - 40)/(30 - 10) = -1{,}5$ m/s: il carrello si muove nel verso negativo, verso l'origine.
:::

::: esercizio Il boato [base]
Il boato di un geyser arriva 4,2 s dopo la colonna di vapore. Quanto dista il geyser?
>>> soluzione
$d = {{cs|0}} \times 4{,}2 \approx {{dg|0}}$ m.
:::

::: esercizio Spostamento e distanza [base]
Un operaio va dalla posizione 30 m alla posizione 90 m, poi torna alla posizione 50 m. Calcola spostamento e distanza percorsa.
>>> soluzione
Lo spostamento vale $50 - 30 = 20$ m; la distanza percorsa vale $60 + 40 = 100$ m.
:::

## Livello intermedio {#intermedio}

::: esercizio Andata lenta, ritorno veloce [medio]
Un rover va al deposito a 12 km/h e torna a 36 km/h sulla stessa pista. Quanto vale la velocità scalare media del viaggio?
>>> soluzione
Con distanze uguali vale la media armonica: $2 \times 12 \times 36/(12 + 36) = 18$ km/h, molto meno della media aritmetica di 24 km/h.
:::

::: esercizio Due treni sul binario [medio]
Due treni partono insieme dalle estremità di un binario lungo 3,6 km, a 7 m/s e 5 m/s, l'uno verso l'altro. Dove e quando si incontrano?
>>> soluzione
Si avvicinano a 12 m/s, e si incontrano dopo $3600/12 = 300$ s, a $7 \times 300 = 2100$ m dalla partenza del primo treno.
:::

::: esercizio Il sorpasso [medio]
Un rover a 12 m/s si trova 480 m dietro una carovana lunga 120 m che viaggia a 8 m/s nello stesso verso. Quanto tempo impiega a superarla completamente, fino a trovarsi davanti alla testa?
>>> soluzione
Rispetto alla carovana il rover va a 4 m/s e deve percorrere $480 + 120 = 600$ m: impiega 150 s.
:::

::: esercizio Area sotto il grafico [medio]
Un rover viaggia per 40 s a 5 m/s, sta fermo per 20 s, poi torna indietro a 3 m/s per 30 s. Calcola spostamento, distanza percorsa e velocità media sull'intero intervallo.
>>> soluzione
Spostamento: $200 + 0 - 90 = 110$ m. Distanza: $200 + 90 = 290$ m. Velocità media: $110/90 \approx 1{,}22$ m/s.
:::

::: esercizio Rumore e intervallo [medio]
Le posizioni di un oggetto si leggono con un'incertezza di 2 cm. Quale incertezza ha la velocità stimata con la differenza di due posizioni separate da 0,1 s? E da 2 s?
>>> soluzione
$\sqrt 2 \times 0{,}02/0{,}1 \approx 0{,}28$ m/s; $\sqrt 2 \times 0{,}02/2 \approx 0{,}014$ m/s.
:::

::: esercizio La luce della stella [medio]
Il pianeta dista dalla sua stella {{a|3}} unità astronomiche, cioè circa $0{,}342 \times 1{,}50 \times 10^{11}$ m. Quanti minuti impiega la luce della stella ad arrivare?
>>> soluzione
$t = d/c \approx 5{,}13 \times 10^{10}/3{,}00 \times 10^8 \approx 171$ s, cioè circa {{lt|1}} minuti.
:::

## Livello avanzato {#avanzato}

::: esercizio Una retta da quattro punti [avanzato]
Un oggetto viene osservato nelle posizioni 2,1; 4,0; 5,9 e 8,0 m agli istanti 0, 1, 2 e 3 s. Calcola la velocità con la retta dei minimi quadrati e i residui.
>>> soluzione
$\bar t = 1{,}5$ s, $\bar x = 5{,}0$ m. Il numeratore vale $(-1{,}5)(-2{,}9) + (-0{,}5)(-1{,}0) + (0{,}5)(0{,}9) + (1{,}5)(3{,}0) = 9{,}8$, il denominatore 5,0: $v = 1{,}96$ m/s. L'intercetta vale $5{,}0 - 1{,}96 \times 1{,}5 = 2{,}06$ m. I residui sono $0{,}04$; $-0{,}02$; $-0{,}08$; $0{,}06$ m, piccoli e senza andamento.
:::

::: esercizio Il limite di una velocità media [avanzato]
Per la legge oraria $x = 3t^2 + 2t$, calcola la velocità media fra $t = 1$ s e $t = 1 + h$, e il suo limite per $h \to 0$.
>>> soluzione
$[3(1 + h)^2 + 2(1 + h) - 5]/h = (8h + 3h^2)/h = 8 + 3h$. Il limite vale 8 m/s.
:::

::: esercizio Un orario sul binario unico [avanzato]
Su un binario di 4800 m con un raddoppio a 2400 m, il treno A parte dalla colonia a $t = 0$ a 6 m/s. Il treno B parte dalla miniera e viaggia a 4 m/s. Entro quale istante deve partire B perché arrivi al raddoppio prima di A, così che A possa passare senza fermarsi?
>>> soluzione
A arriva al raddoppio a $2400/6 = 400$ s. B impiega $2400/4 = 600$ s, e deve arrivare prima di 400 s: deve partire prima di $t = -200$ s, cioè almeno 200 s prima di A.
:::

::: esercizio Galileo e la definizione [avanzato]
Un oggetto percorre 10 m in ogni secondo intero, ma in ogni secondo si muove a 20 m/s per mezzo secondo e resta fermo per l'altro mezzo. Il moto è uniforme secondo la definizione di Galileo? Quanto valgono le velocità medie su intervalli di 1 s e di 0,5 s?
>>> soluzione
Su intervalli di 1 s la velocità media vale sempre 10 m/s; su intervalli di 0,5 s vale 20 m/s oppure 0 a seconda dell'intervallo. Gli spazi percorsi in tempi uguali qualsiasi sono diversi, e il moto è escluso dalla definizione.
:::
