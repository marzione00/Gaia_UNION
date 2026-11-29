---
id: m18
titolo: Problemi di urti su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla quantità di moto di un rover al nastro che riceve sabbia, passando per carrelli che si agganciano, rimbalzi, pendoli balistici, urti nel piano e razzi
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: quantità di moto; impulso di una forza; teorema dell'impulso; forza media in un urto; conservazione della quantità di moto; centro di massa; urti elastici; urti completamente anelastici; coefficiente di restituzione; energia cinetica negli urti; urti in due dimensioni; pendolo balistico; rinculo e propulsione; equazione del razzo; sistemi a massa variabile
fonti: Libro della galassia, capitolo «Quantità di moto e urti», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-q8v: sqrt(2*g*1.2)
c-q8f: 25*sqrt(2*g*1.2)/0.02+25*g
c-q11: 3.03/0.03*sqrt(2*g*0.06)
c-q13: 2500*ln(2.5)
c-q13a: (2500*20-1000*g)/1000
c-q15: sqrt(3/g)*(1+0.7)/(1-0.7)
---
## Come affrontarli {#uso}

Per ogni problema conviene scegliere il sistema, fissare un verso positivo e decidere se le forze esterne sono trascurabili durante l'urto. Dove il testo tace, si usa l'accelerazione di gravità di {{pianeta}}, {{g|2}} m/s², e si trascurano l'attrito e la resistenza dell'aria durante gli urti.

## Livello base {#base}

::: esercizio Il rover del porto [base]
Quanto vale la quantità di moto di un rover di 1200 kg che viaggia a 5 m/s?
>>> soluzione
$p = 1200 \times 5 = 6000$ kg·m/s, nel verso del moto.
:::

::: esercizio La spinta sul carrello [base]
Una forza costante di 300 N agisce per 0,4 s su un carrello di 15 kg inizialmente fermo, senza attrito. Quanto vale l'impulso? Con quale velocità parte il carrello?
>>> soluzione
$J = 300 \times 0{,}4 = 120$ N·s, e $v = 120/15 = 8$ m/s.
:::

::: esercizio Due carrelli che si uniscono [base]
Un carrello di 2 kg a 4 m/s urta un carrello fermo di 3 kg e i due restano uniti. Con quale velocità proseguono?
>>> soluzione
$v = 2 \times 4/5 = 1{,}6$ m/s.
:::

::: esercizio Il lancio dalla zattera [base]
Una persona di 60 kg ferma su una zattera di 40 kg lancia orizzontalmente un sacco di 3 kg a 8 m/s. Con quale velocità rincula la zattera, persona compresa?
>>> soluzione
La quantità di moto resta nulla: $97\,v = 3 \times 8$, da cui $v \approx 0{,}25$ m/s nel verso opposto al lancio.
:::

::: esercizio La palla presa al volo [base]
Una palla di 0,15 kg arriva a 30 m/s e viene fermata da un guanto in 0,05 s. Quanto vale la forza media sul guanto?
>>> soluzione
$F = 0{,}15 \times 30/0{,}05 = 90$ N.
:::

## Livello medio {#medio}

::: esercizio L'urto elastico di due masse diverse [medio]
Una sfera di 1 kg a 6 m/s urta elasticamente una sfera ferma di 2 kg lungo la stessa retta. Calcola le velocità dopo l'urto e verifica la conservazione dell'energia cinetica.
>>> soluzione
$v_1' = (1 - 2)/3 \times 6 = -2$ m/s, $v_2' = 2/3 \times 6 = 4$ m/s. Energia prima: 18 J; dopo: $\tfrac12 \times 1 \times 4 + \tfrac12 \times 2 \times 16 = 2 + 16 = 18$ J.
:::

::: esercizio Il centro di massa di tre casse [medio]
Tre casse sono allineate su un molo: 2 kg nell'origine, 3 kg a 2 m, 5 kg a 5 m. Dove si trova il loro centro di massa?
>>> soluzione
$x_\text{cm} = (0 + 6 + 25)/10 = 3{,}1$ m.
:::

::: esercizio La cassa sul pavimento [medio]
Una cassa di 25 kg cade da 1,2 m su un pavimento di pietra e si ferma in 0,02 s. Quanto vale la forza media del pavimento, tenendo conto anche del peso della cassa durante l'arresto?
>>> soluzione
La cassa arriva a $\sqrt{2 g h} \approx {{q8v|2}}$ m/s. Durante l'arresto, $F - m g = m v/\Delta t$, da cui $F \approx {{q8f|0}}$ N.
:::

::: esercizio Il rimbalzo misurato [medio]
Una palla lasciata cadere da 2 m rimbalza fino a 1,28 m. Quanto vale il coefficiente di restituzione? Dipende dalla gravità del pianeta?
>>> soluzione
$e = \sqrt{1{,}28/2} = 0{,}8$. Il coefficiente dipende dai materiali, e il rapporto fra le altezze è lo stesso su qualunque pianeta.
:::

::: esercizio I vagoni che si inseguono [medio]
Un vagone di 6 t a 2 m/s raggiunge un vagone di 4 t che viaggia a 0,5 m/s nello stesso verso, e i due si agganciano. Con quale velocità proseguono? Quanta energia cinetica assorbono i ganci?
>>> soluzione
$v = (12\,000 + 2000)/10\,000 = 1{,}4$ m/s. Energia prima: $12\,000 + 500 = 12\,500$ J; dopo: $\tfrac12 \times 10\,000 \times 1{,}96 = 9800$ J. I ganci assorbono 2700 J, pari a $\tfrac12 \times 2400 \times 1{,}5^2$ con la massa ridotta.
:::

## Livello avanzato {#avanzato}

::: esercizio Il pendolo della stazione [avanzato]
Una sferetta di 30 g colpisce un blocco di 3 kg appeso a funi e vi resta conficcata; il blocco sale di 6 cm. Quale velocità aveva la sferetta?
>>> soluzione
Dopo l'urto, $v' = \sqrt{2 g h}$; prima, $v = (m + M)/m \times v'$, cioè $v \approx {{q11|0}}$ m/s.
:::

::: esercizio L'urto di striscio [avanzato]
Una sfera di 2 kg a 3 m/s verso est urta una sfera ferma di 2 kg. Dopo l'urto la prima si muove a 2,6 m/s in una direzione inclinata di 30 gradi verso nord rispetto all'est. Trova la velocità della seconda sfera e controlla se l'urto è elastico.
>>> soluzione
Lungo l'est: $6 = 2 \times 2{,}6\cos 30^\circ + 2\,v_x$, da cui $v_x \approx 0{,}75$ m/s. Lungo il nord: $0 = 2 \times 2{,}6 \times 0{,}5 + 2\,v_y$, da cui $v_y = -1{,}3$ m/s. La seconda sfera va a circa 1,5 m/s, 60 gradi a sud dell'est. L'energia cinetica è circa 9 J prima e dopo: l'urto è elastico, e le due sfere si allontanano ad angolo retto.
:::

::: esercizio Il razzo della stazione [avanzato]
Un razzo di 1000 kg, di cui 600 di combustibile, espelle gas a 2500 m/s al ritmo di 20 kg/s. Quale variazione di velocità raggiunge nel vuoto? Con quale accelerazione si stacca verticalmente dalla rampa su {{pianeta}}?
>>> soluzione
$\Delta v = 2500 \ln(1000/400) \approx {{q13|0}}$ m/s. La spinta vale $2500 \times 20 = 50\,000$ N, e l'accelerazione iniziale $(50\,000 - 1000\,g)/1000 \approx {{q13a|1}}$ m/s².
:::

::: esercizio Il nastro della sabbia [avanzato]
Una tramoggia scarica 5 kg di sabbia al secondo su un nastro che si muove a 1,5 m/s. Quale forza deve fornire il motore per mantenere costante la velocità? Quale potenza? Quale parte di questa potenza diventa energia cinetica della sabbia?
>>> soluzione
$F = 5 \times 1{,}5 = 7{,}5$ N, e $P = F v = 11{,}25$ W. L'energia cinetica data alla sabbia ogni secondo è $\tfrac12 \times 5 \times 1{,}5^2 \approx 5{,}6$ W, la metà: l'altra metà si dissipa nello strisciamento della sabbia sul nastro mentre accelera.
:::

::: esercizio Tutti i rimbalzi [avanzato]
Una palla con coefficiente di restituzione 0,7 viene lasciata cadere da 1,5 m su {{pianeta}}. Quanto tempo passa prima che smetta di rimbalzare, nel modello ideale?
>>> soluzione
Il tempo totale vale il tempo della prima caduta per $(1 + e)/(1 - e)$: $\sqrt{2 \times 1{,}5/g} \times 1{,}7/0{,}3 \approx {{q15|2}}$ s.
:::
