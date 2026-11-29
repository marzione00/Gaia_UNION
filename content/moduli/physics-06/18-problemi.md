---
id: m18
titolo: Problemi di dinamica su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal peso di una cassa ai convogli di rimorchi, dai piani inclinati con attrito alla velocità limite nell'atmosfera rarefatta
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: peso e massa; forza come vettore e risultante; secondo principio della dinamica; forza elastica e legge di Hooke; attrito statico e dinamico; peso apparente; piano inclinato con attrito; tensione di fili e funi; sistemi di corpi collegati; resistenza del mezzo; diagramma di corpo libero; strategia per risolvere un problema di dinamica
fonti: Libro della galassia, capitolo «Forze e leggi di Newton», paragrafo [«Esercizi»](unit:physics-06#esercizi); problemi originali scritti per questo pianeta
c-q1: 25*g
c-q3: 800*0.045
c-q3m: 800*0.045/g
c-q4s: 0.5*40*g
c-q4d: 0.4*40*g
c-q5: 60*(g+1.2)
c-q6a: g*sin(15*pi/180)
c-q6t: sqrt(6/(g*sin(15*pi/180)))
c-q7n: 20*g-100*sin(pi/6)
c-q7a: (100*cos(pi/6)-0.3*(20*g-100*sin(pi/6)))/20
c-q8a: g*2/8
c-q8t: 2*5*3*g/8
c-q10a: 0.7*g
c-q10d: 400/(2*0.7*g)
c-q10e: 400/(2*0.7*9.80665)
c-q11: g*(sin(25*pi/180)-0.25*cos(25*pi/180))
c-q12a: 10*g*(sin(35*pi/180)-0.4*cos(35*pi/180))
c-q12b: 10*g*(sin(35*pi/180)+0.4*cos(35*pi/180))
c-q13a: g*(2-0.2*4)/6
c-q13t: 2*(g-g*(2-0.2*4)/6)
c-q14: sqrt(2*80*g/(0.07*0.5))
c-q14e: sqrt(2*80*9.80665/(1.2*0.5))
c-q15f: 1500*0.8+0.05*1500*g
c-q15a: 600*(0.8+0.05*g)
c-q15b: 300*(0.8+0.05*g)
---
## Come affrontarli {#uso}

Ogni problema si risolve con il metodo del foglio dell'officina: scegliere il corpo, disegnarne il diagramma di corpo libero, fissare gli assi, scrivere il secondo principio per ciascun asse, risolvere e controllare. Dove il testo tace, si usa l'accelerazione di gravità di {{pianeta}}, {{g|2}} m/s², e si trascurano le masse di fili e carrucole. I problemi di base richiedono una sola legge; quelli di livello medio ne combinano due o tre; quelli avanzati chiedono di decidere che cosa succede prima di calcolare quanto.

## Livello base {#base}

::: esercizio La cassa di terriccio [base]
Una cassa di terriccio ha una massa di 25 kg. Quanto pesa su {{pianeta}}? Quale sarebbe la sua massa sulla Terra?
>>> soluzione
$P = 25 \times {{g|2}} \approx {{q1|0}}$ N. La massa resta 25 kg su qualunque pianeta.
:::

::: esercizio Due funi perpendicolari [base]
Due funi tirano un carrello di 5 kg, una verso est con 30 N, l'altra verso nord con 40 N. Trascurando gli attriti, quanto vale l'accelerazione del carrello, e in quale direzione?
>>> soluzione
La risultante vale $\sqrt{30^2 + 40^2} = 50$ N, e l'accelerazione $50/5 = 10$ m/s², in una direzione che forma con l'est un angolo di circa 53 gradi verso nord.
:::

::: esercizio La molla del banco [base]
Una molla di costante 800 N/m è allungata di 4,5 cm. Quanto vale la forza elastica? Quale massa, appesa alla molla su {{pianeta}}, produce lo stesso allungamento?
>>> soluzione
$F = 800 \times 0{,}045 = {{q3|0}}$ N. La massa è ${{q3|0}}/{{g|2}} \approx {{q3m|2}}$ kg.
:::

::: esercizio Spostare una cassa [base]
Una cassa di 40 kg poggia su un pavimento piano, con coefficienti di attrito statico 0,5 e dinamico 0,4. Quale forza orizzontale minima la mette in moto? Quale forza la mantiene in moto a velocità costante?
>>> soluzione
Per metterla in moto serve più di $0{,}5 \times 40 \times {{g|2}} \approx {{q4s|0}}$ N. Per mantenerla a velocità costante basta l'attrito dinamico, circa {{q4d|0}} N.
:::

::: esercizio L'ascensore della torre [base]
Una persona di 60 kg sale nell'ascensore della torre di controllo, che parte verso l'alto con un'accelerazione di 1,2 m/s². Quanto vale la forza del pavimento sulla persona?
>>> soluzione
$N = m\,(g + a) = 60 \times ({{g|2}} + 1{,}2) \approx {{q5|0}}$ N.
:::

## Livello medio {#medio}

::: esercizio Lo scivolo liscio [medio]
Un pacco scivola senza attrito lungo uno scivolo inclinato di 15 gradi, partendo da fermo. Quanto vale l'accelerazione? Quanto tempo impiega a percorrere 3 m?
>>> soluzione
$a = g \sin 15^\circ \approx {{q6a|2}}$ m/s². Da $3 = \tfrac12 a t^2$ si ottiene $t \approx {{q6t|2}}$ s.
:::

::: esercizio La fune obliqua [medio]
Una slitta di 20 kg viene tirata su un terreno piano con una fune inclinata di 30 gradi sopra l'orizzontale, con una tensione di 100 N. Il coefficiente di attrito dinamico vale 0,3. Quanto vale l'accelerazione?
>>> soluzione
La forza normale vale $20\,g - 100 \sin 30^\circ \approx {{q7n|1}}$ N, perché la fune solleva in parte la slitta. L'attrito vale $0{,}3\,N$, e l'accelerazione è $a = (100\cos 30^\circ - 0{,}3\,N)/20 \approx {{q7a|2}}$ m/s².
:::

::: esercizio La carrucola del magazzino [medio]
Due sacchi, di 5 e di 3 kg, pendono dai capi di una fune che passa su una carrucola. Calcola l'accelerazione dei sacchi e la tensione della fune.
>>> soluzione
$a = g\,(5 - 3)/(5 + 3) \approx {{q8a|2}}$ m/s². $T = 2 \times 5 \times 3\,g/(5 + 3) \approx {{q8t|1}}$ N.
:::

::: esercizio Due blocchi a contatto [medio]
Due blocchi, di 6 e di 4 kg, sono appoggiati uno accanto all'altro su un pavimento liscio. Una forza orizzontale di 50 N spinge il blocco da 6 kg, che a sua volta spinge l'altro. Quanto vale la forza di contatto fra i due blocchi?
>>> soluzione
L'accelerazione comune è $50/10 = 5$ m/s². Sul blocco da 4 kg agisce soltanto la forza di contatto, che vale $4 \times 5 = 20$ N.
:::

::: esercizio La frenata del rover [medio]
Un rover di 1200 kg viaggia a 20 m/s su roccia asciutta e frena bloccando le ruote, con un coefficiente di attrito dinamico di 0,7. Quanto spazio percorre prima di fermarsi? Lo spazio sarebbe maggiore o minore sulla Terra?
>>> soluzione
La decelerazione vale $0{,}7\,g \approx {{q10a|2}}$ m/s², indipendente dalla massa. Lo spazio è $v^2/(2a) \approx {{q10d|1}}$ m. Sulla Terra, con una gravità maggiore, la forza normale e quindi l'attrito sono maggiori, e lo spazio scende a circa {{q10e|1}} m.
:::

## Livello avanzato {#avanzato}

::: esercizio Scivola o resta? [avanzato]
Un blocco è appoggiato su un piano inclinato di 25 gradi, con coefficienti di attrito statico 0,3 e dinamico 0,25. Il blocco resta fermo? Se scivola, con quale accelerazione?
>>> soluzione
Resta fermo se $\tan 25^\circ \le 0{,}3$. La tangente vale circa 0,466, quindi il blocco scivola, con $a = g(\sin 25^\circ - 0{,}25\cos 25^\circ) \approx {{q11|2}}$ m/s².
:::

::: esercizio Trattenere e spingere sulla rampa [avanzato]
Una cassa di 10 kg poggia su una rampa inclinata di 35 gradi, con coefficiente di attrito statico 0,4. Si applica una forza parallela alla rampa, diretta verso l'alto. Per quali valori della forza la cassa resta ferma?
>>> soluzione
Il valore minimo trattiene la cassa con l'attrito diretto verso l'alto: $F_\text{min} = m g(\sin 35^\circ - 0{,}4\cos 35^\circ) \approx {{q12a|1}}$ N. Il valore massimo vince l'attrito diretto verso il basso: $F_\text{max} = m g(\sin 35^\circ + 0{,}4\cos 35^\circ) \approx {{q12b|1}}$ N. Fra i due valori l'attrito statico assume il valore che serve all'equilibrio.
:::

::: esercizio Il blocco sul tavolo e il peso appeso [avanzato]
Un blocco di 4 kg scivola su un tavolo orizzontale, con coefficiente di attrito dinamico 0,2, tirato da una fune che passa su una carrucola al bordo del tavolo e regge un peso di 2 kg. Calcola l'accelerazione e la tensione della fune.
>>> soluzione
Per il sistema, lungo la fune: $6\,a = 2\,g - 0{,}2 \times 4\,g$, da cui $a \approx {{q13a|2}}$ m/s². Per il peso appeso: $2\,g - T = 2\,a$, da cui $T \approx {{q13t|1}}$ N.
:::

::: esercizio La velocità limite nell'aria sottile [avanzato]
Un corpo di 80 kg cade nell'atmosfera di {{pianeta}}, dove la densità dell'aria vicino al suolo vale circa 0,07 kg/m³. La resistenza dell'aria vale $\tfrac12 \rho\, C A\, v^2$, con $C A = 0{,}5$ m². Quanto vale la velocità limite? E sulla Terra, con una densità di 1,2 kg/m³?
>>> soluzione
La velocità limite si raggiunge quando la resistenza uguaglia il peso: $v = \sqrt{2 m g/(\rho\,C A)} \approx {{q14|0}}$ m/s su {{pianeta}}, contro circa {{q14e|0}} m/s sulla Terra. L'aria sottile frena poco, e un paracadute dovrebbe essere molto più grande di uno terrestre.
:::

::: esercizio Il convoglio di rimorchi [avanzato]
Un rover di 900 kg traina due rimorchi di 300 kg ciascuno, agganciati in fila, e accelera con 0,8 m/s². La resistenza al rotolamento vale il 5 per cento del peso per ogni mezzo. Calcola la forza di trazione complessiva che il terreno esercita sulle ruote motrici e la tensione in ciascuno dei due ganci.
>>> soluzione
Per l'intero convoglio di 1500 kg: $F = 1500 \times 0{,}8 + 0{,}05 \times 1500\,g \approx {{q15f|0}}$ N. Il primo gancio traina entrambi i rimorchi: $T_1 = 600\,(0{,}8 + 0{,}05\,g) \approx {{q15a|0}}$ N. Il secondo ne traina uno solo: $T_2 \approx {{q15b|0}}$ N.
:::
