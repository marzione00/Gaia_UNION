---
id: m05
titolo: La vasca delle terrazze di Zada
sottotitolo: Una vasca di travertino a forma di calotta sferica, svuotata a secchiate misurate, conferma un modello di terzo grado per il volume in funzione della profondità; la domanda su quando la vasca è piena a metà porta a un'equazione senza radici razionali, con tre radici reali di cui una sola ha senso
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:travertino
concetti: zeri di un polinomio; criterio delle radici razionali; regola dei segni di Cartesio; regola di Ruffini; grafico qualitativo di un polinomio
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafo «Radici razionali e fattori quadratici», con il sottoparagrafo «Un criterio da usare entro i suoi limiti», ed esercizio svolto A.04; per il volume della calotta sferica, il capitolo «Geometria elementare»; le misure della vasca sono di fantasia
---
## Una vasca da misurare {#vasca}

Le Terrazze di Zada sono sette vasche di travertino a gradini, scese l'una dall'altra lungo il pendio. L'acqua che sgorga dal sottosuolo, carica di anidride carbonica, ha sciolto il calcare lungo il cammino, e lo restituisce quando perde il gas, depositandolo soprattutto sui bordi. Tiberio Sangalli vuole usare la vasca più alta come serbatoio di riserva per l'avamposto, e chiede alla classe di {{colonia}} quanta acqua contiene e come il volume dipende dal livello. Graziella Ingrassia arriva con una pompa a mano tarata, che solleva esattamente mezzo metro cubo ogni cento colpi, e con un'asta graduata.

## Primo passo: la forma {#forma}

Il fondo della vasca è liscio e incurvato, e la classe prova a descriverlo come una calotta sferica, una fetta di sfera tagliata da un piano. Il bordo dell'acqua, quando la vasca è piena, è un cerchio di 4,47 m di diametro, e la profondità al centro è 1,00 m. Ilde Vaccari ricorda il metodo della corda e della freccia: con il raggio del cerchio $a$ e la profondità $H$, il raggio della sfera è
$$R=\frac{a^2+H^2}{2H}=\frac{2{,}235^2+1}{2}\approx\frac{5{,}00+1}{2}=3{,}0\ \text{m}.$$
Per una calotta di altezza $h$ su una sfera di raggio $R$, la geometria dà il volume, che qui si assume:
$$V(h)=\frac{\pi h^2\,(3R-h)}{3}=\frac{\pi h^2\,(9-h)}{3}.$$
È un polinomio di terzo grado nella profondità $h$, valido per $0\le h\le1$, cioè finché il livello resta dentro la vasca. A vasca piena $V(1)=\tfrac{8\pi}3\approx8{,}38$ m³.

## Secondo passo: la prova con la pompa {#pompa}

Un modello va controllato. La classe svuota la vasca a tappe di 2,0 m³, quattrocento colpi di pompa ciascuna, e dopo ogni tappa misura la profondità al centro. Per confronto, Ilde calcola la profondità prevista risolvendo $V(h)=$ volume rimasto, con qualche tentativo e la regola di Ruffini per valutare il polinomio.

| Volume tolto (m³) | 0 | 2,0 | 4,0 | 6,0 | 8,0 |
|---|---|---|---|---|---|
| Volume rimasto (m³) | 8,38 | 6,38 | 4,38 | 2,38 | 0,38 |
| Profondità misurata (m) | 1,00 | 0,87 | 0,71 | 0,52 | 0,20 |
| Profondità prevista (m) | 1,00 | 0,87 | 0,71 | 0,52 | 0,20 |

Misure e previsioni coincidono al centimetro. Tiberio chiede perché i primi due metri cubi abbassino il livello di soli 13 cm e gli ultimi due di più di 30. Graziella risponde con la forma: in alto la vasca è larga, e un metro cubo vi forma uno strato sottile; in fondo è stretta, e lo stesso volume occupa uno strato spesso.

## Terzo passo: quando la vasca è piena a metà {#meta}

Tiberio vuole un segno sull'asta che indichi la metà del volume. Metà di $\tfrac{8\pi}3$ è $\tfrac{4\pi}3$, e l'equazione è
$$\frac{\pi h^2(9-h)}3=\frac{4\pi}3,\qquad h^3-9h^2+4=0.$$
Ilde applica il criterio delle radici razionali: coefficiente principale 1, termine noto 4, candidati $\pm1$, $\pm2$, $\pm4$. Con Ruffini: $P(1)=-4$, $P(-1)=-6$, $P(2)=-24$, $P(-2)=-40$, $P(4)=-76$, $P(-4)=-204$. Nessun candidato annulla il polinomio: le radici, se ci sono, sono irrazionali.

La regola di Cartesio aiuta a contarle. I coefficienti diversi da zero, 1, $-9$ e 4, hanno segni $+$, $-$, $+$: due variazioni, quindi due radici positive o nessuna. Per $P(-h)=-h^3-9h^2+4$ i segni sono $-$, $-$, $+$: una variazione, quindi esattamente una radice negativa.

I valori decidono. $P(0)=4$ e $P(1)=-4$: il segno cambia fra 0 e 1, e lì c'è una radice. $P(8)=-60$ e $P(9)=4$: un'altra radice fra 8 e 9. Le radici positive sono due, e con quella negativa, fra $-1$ e $-\tfrac12$, sono tre: un polinomio di terzo grado non ne può avere di più.

## Quarto passo: scegliere la radice giusta {#scelta}

Delle tre radici una sola ha senso. La radice negativa è una profondità impossibile. La radice fra 8 e 9 supera il diametro della sfera, 6 m, e la formula della calotta vale soltanto per $0\le h\le2R$; per la vasca vale anzi soltanto fino a 1 m. Resta la radice fra 0 e 1, che Ilde stringe dimezzando l'intervallo: $P(0{,}5)=1{,}875$, positivo, quindi la radice sta fra 0,5 e 1; $P(0{,}75)\approx-0{,}64$, fra 0,5 e 0,75; $P(0{,}625)\approx0{,}73$, fra 0,625 e 0,75; $P(0{,}7)\approx-0{,}07$ e $P(0{,}69)\approx0{,}04$. La radice vale circa 0,69 m.

La vasca è piena a metà quando l'acqua al centro è profonda 69 cm, molto più della metà della profondità massima. Lo stesso motivo di prima: la metà superiore del volume sta in uno strato largo e sottile.

## Gli zeri del modello {#zeri}

Graziella chiede di leggere il polinomio del volume con gli strumenti della lezione sul fondale. Scritto in fattori, $V(h)=\tfrac\pi3\,h^2\,(9-h)$ ha uno zero doppio in $h=0$ e uno zero semplice in $h=9$. Lo zero doppio ha un significato fisico: vicino al fondo il volume cresce come il quadrato della profondità, perché il primo velo d'acqua forma un disco sottile il cui raggio cresce con la radice della profondità, e il grafico del volume parte tangente all'asse. Lo zero in $h=9$, invece, appartiene soltanto al polinomio: corrisponde a una calotta più alta della sfera intera, priva di significato. Il termine principale, $-\tfrac\pi3h^3$, è negativo, e fa scendere il polinomio per $h$ grandi; anche questo riguarda la formula e non la vasca, perché il volume reale non diminuisce mai quando la profondità cresce. Il modello descrive la vasca fra 0 e 1 m, e soltanto lì le sue proprietà vanno lette come proprietà dell'acqua.

## Una vasca più grande, con la stessa forma {#simile}

Più in basso lungo il pendio c'è una vasca con la stessa forma, ma con tutte le lunghezze moltiplicate per 1,5: il bordo è largo circa 6,7 m e la profondità al centro è 1,5 m. Per due solidi simili i volumi stanno nel rapporto $1{,}5^3\approx3{,}4$, e la vasca grande contiene circa $3{,}4\cdot8{,}38\approx28$ m³. Il segno della metà, per la similitudine, si sposta nello stesso rapporto delle lunghezze: $1{,}5\cdot0{,}69\approx1{,}04$ m. Ilde verifica con l'equazione della vasca grande, che ha $R=4{,}5$ m, e trova lo stesso valore: la similitudine evita di risolvere una seconda equazione di terzo grado.

## Un controllo con il secchio {#secchio}

Prima di lasciare le terrazze, Ilde propone un ultimo controllo, indipendente dalla pompa. Riempie un secchio tarato da dieci litri con l'acqua della vasca piena, venti volte, e misura di quanto è sceso il livello: 3,0 cm. Il modello prevede che, partendo dalla vasca piena, togliere 0,2 m³ abbassi il livello di circa $0{,}2/(\pi\cdot5{,}0)\approx0{,}013$ m, perché vicino al bordo la superficie dell'acqua è un disco di circa 15,7 m² e il volume tolto è quasi uno strato cilindrico. Lo scarto fra 1,3 cm previsti e 3,0 cm misurati è troppo grande, e la classe scopre la ragione: durante la prova la sorgente era chiusa, ma la vasca perdeva acqua da una fessura sul bordo. Il controllo, invece di smentire il modello, aveva rivelato una perdita.

## Che cosa resta {#bilancio}

Un modello di volume per una vasca a calotta è un polinomio di terzo grado nella profondità, e va controllato con misure indipendenti. Un'equazione di terzo grado può essere priva di radici razionali; il criterio lo rivela, e la regola di Cartesio, con qualche valore, dice quante radici reali ci sono e dove stanno. Fra le radici di un'equazione, il problema sceglie quelle che appartengono al dominio in cui il modello vale. Sull'asta della vasca Tiberio incide un segno a 69 cm, e accanto la scritta «metà».

## Domande di controllo {#controllo}

::: esercizio Il volume a metà profondità [medio]
Quanta acqua contiene la vasca quando la profondità al centro è 0,5 m? Che frazione del volume pieno è?
>>> soluzione
$V(0{,}5)=\tfrac{\pi\cdot0{,}25\cdot8{,}5}{3}\approx2{,}23$ m³, circa il 27% di 8,38 m³.
:::

::: esercizio Un quarto del volume [medio]
Scrivi l'equazione per la profondità a cui la vasca contiene un quarto del volume pieno, e indica fra quali decimi di metro sta la radice utile.
>>> soluzione
$\pi h^2(9-h)/3=2\pi/3$, cioè $h^3-9h^2+2=0$. $P(0{,}4)=0{,}064-1{,}44+2>0$, $P(0{,}5)=0{,}125-2{,}25+2<0$: la radice sta fra 0,4 e 0,5 m.
:::

::: esercizio Il raggio della sfera [medio]
Un'altra vasca ha il bordo largo 6,0 m e la profondità al centro di 0,9 m. Calcola il raggio della sfera e il volume a vasca piena.
>>> soluzione
$a=3{,}0$, $R=\tfrac{9+0{,}81}{1{,}8}\approx5{,}45$ m. $V=\tfrac{\pi\cdot0{,}81\cdot(16{,}35-0{,}9)}{3}\approx13{,}1$ m³.
:::

::: esercizio Il polinomio del volume [medio]
Scrivi gli zeri di $V(h)=\tfrac\pi3h^2(9-h)$ con le loro molteplicità e indica quale ha un significato per la vasca.
>>> soluzione
Zero doppio in 0, zero semplice in 9. Lo zero doppio corrisponde alla vasca vuota, con il volume che cresce come $h^2$; lo zero in 9 cade fuori dal dominio $0\le h\le1$ e riguarda soltanto la formula.
:::
