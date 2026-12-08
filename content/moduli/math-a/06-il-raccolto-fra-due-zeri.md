---
id: m06
titolo: Il raccolto fra due zeri
sottotitolo: Nelle serre della colonia il raccolto per metro quadrato dipende dalla densità delle piante: due zeri, il bancale vuoto e quello troppo affollato, bastano a stimare dove sta il massimo di un modello di secondo grado; un modello di terzo grado sposta il massimo, una disequazione indica le densità convenienti e la stima finale del raccolto porta con sé un margine
tipo: stima
livello: applica
minuti: 35
luogo: sito:serre
concetti: zeri di un polinomio; ricostruzione di un polinomio dai suoi zeri; grafico qualitativo di un polinomio; disequazioni polinomiali; termine principale e comportamento lontano
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafo «Molteplicità e cambiamento di segno»; capitolo «Disequazioni», paragrafo «Quadratiche: fattori, vertice e discriminante»; i modelli del raccolto sono di fantasia
---
## Quante piante per metro quadrato {#serre}

Nelle Domus vitreae Verri otto coltivatori producono una parte del cibo di {{colonia}}. La stella dà a questa distanza un flusso pari a {{flux|2}} volte quello terrestre, e lampade a luce rossa e blu integrano quella che manca. L'anno del pianeta conta {{year|0}} giorni terrestri, e il calendario delle semine segue le sue stagioni. Per la nuova stagione i coltivatori devono decidere la densità di semina di una varietà di legume: poche piante lasciano luce inutilizzata, troppe si fanno ombra e si contendono l'acqua. Graziella Ingrassia propone alla classe di stimare la densità migliore e il raccolto atteso.

## Due zeri e un vertice {#vertice}

I coltivatori sanno due cose dalle stagioni passate. Senza piante, ovviamente, il raccolto è zero. Con circa 30 piante per metro quadrato i bancali diventano così fitti che le piante crescono esili e non producono quasi nulla. Il raccolto per metro quadrato $Y$, in funzione della densità $n$, ha dunque due zeri, 0 e 30, e il modello più semplice con quei due zeri è una parabola:
$$Y(n)=c\,n\,(30-n).$$
Ilde Vaccari osserva che la parabola è simmetrica rispetto alla retta verticale che passa per il suo vertice, e i due zeri sono simmetrici rispetto a quella retta. Il vertice sta quindi a metà fra gli zeri, in $n=15$. Senza alcun calcolo di massimo, i due zeri danno la densità migliore secondo il modello.

Per fissare la costante serve un valore. In una prova dell'anno scorso, con 10 piante per metro quadrato, il raccolto fu di 4,0 kg/m². Quindi $c\cdot10\cdot20=4{,}0$, $c=0{,}02$, e il massimo vale $Y(15)=0{,}02\cdot15\cdot15=4{,}5$ kg/m².

## Le densità convenienti {#convenienti}

Il raccolto ripaga l'acqua e l'energia delle lampade se supera 3 kg/m². La condizione è una disequazione di secondo grado:
$$0{,}02\,n\,(30-n)\ge3\iff n^2-30n+150\le0.$$
Le radici della quadratica sono $15\pm\sqrt{75}$, circa 6,3 e 23,7. Il polinomio $n^2-30n+150$, con coefficiente principale positivo, è negativo fra le radici: le densità convenienti vanno da circa 6 a circa 24 piante per metro quadrato. L'intervallo è simmetrico attorno a 15, come il vertice.

## Un modello di terzo grado {#cubico}

Orsola Zanetti, passata dalle serre a ritirare un carico di pannelli, ricorda che anni prima i coltivatori di una serra ora chiusa usavano un modello diverso, perché la parabola dava troppo raccolto alle densità alte. Il loro modello aveva un terzo zero, a 60 piante, fuori dall'intervallo utile:
$$Y_3(n)=k\,n\,(n-30)(n-60).$$
Fra 0 e 30 i fattori $n-30$ e $n-60$ sono entrambi negativi, il loro prodotto è positivo, e con $k>0$ il raccolto è positivo; in 30 si annulla. Fra 30 e 60 il modello darebbe un raccolto negativo, privo di senso: il modello vale soltanto fra 0 e 30.

Ilde chiede se anche qui il massimo stia a metà, in 15. Graziella propone di tabulare $n(n-30)(n-60)$:

| $n$ | 10 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|
| $n(n-30)(n-60)$ | 10 000 | 10 368 | 10 387 | 10 304 | 10 125 |

Il massimo sta vicino a 13 piante, prima della metà. Il terzo zero, lontano a destra, sbilancia la curva: la gobba fra 0 e 30 è più ripida a sinistra e più dolce a destra. Con un polinomio di terzo grado i due zeri dicono fra quali valori cercare il massimo, e la sua posizione esatta richiede un calcolo in più. Con lo stesso valore di prova, $Y_3(10)=4{,}0$, si ottiene $k=4{,}0/10\,000=0{,}0004$, e il massimo vale circa $0{,}0004\cdot10\,387\approx4{,}2$ kg/m².

## Un dato che distingue {#dato}

Ilde cerca nei registri un dato che i due modelli prevedano in modo diverso. Due stagioni fa un bancale fu seminato per errore a 20 piante per metro quadrato, e diede 3,4 kg/m². La parabola prevede $0{,}02\cdot20\cdot10=4{,}0$ kg/m², il modello di terzo grado $0{,}0004\cdot20\cdot(-10)\cdot(-40)=3{,}2$ kg/m². Il dato sta più vicino al secondo. Graziella avverte che un solo bancale, in una stagione diversa, resta un indizio, perché il raccolto varia anche per la luce, l'acqua e i parassiti. L'indizio, comunque, va nella direzione della prudenza, verso densità un po' più basse di 15.

## La stima del raccolto {#stima}

I bancali coltivati a legume misurano 600 m² in tutto. Con la parabola e la densità di 15 piante, la stima è $600\cdot4{,}5=2700$ kg; con il modello di terzo grado e 13 piante, $600\cdot4{,}2\approx2500$ kg. Graziella chiede di quale fidarsi. Nessuno dei due modelli è dimostrato: entrambi passano per gli stessi due zeri e per la stessa prova a 10 piante, e differiscono dove mancano dati. La classe scrive al consiglio una stima fra 2400 e 2800 kg, con una densità fra 13 e 15 piante per metro quadrato, e propone di seminare due bancali di prova a 13 e a 17 piante per distinguere i modelli alla fine della stagione.

Ilde nota un vantaggio pratico: con entrambi i modelli, scendere da 15 a 13 piante cambia il raccolto di poco, perché vicino al massimo la curva è quasi piatta. La scelta della densità è robusta anche se il modello è incerto, mentre la stima del raccolto totale lo è meno.

## Il raccolto di una stagione lunga {#stagione}

Graziella ricorda alla classe che una stagione di questo pianeta dura molto più di una stagione terrestre, perché l'anno conta quasi duemila giorni. Il modello del raccolto riguarda una sola semina, e i coltivatori ne fanno più d'una in un anno. Con tre semine all'anno sugli stessi 600 m² e una densità di 14 piante, il raccolto annuo stimato con la parabola è circa $3\cdot600\cdot0{,}02\cdot14\cdot16\approx8000$ kg, con il modello di terzo grado circa $3\cdot600\cdot0{,}0004\cdot14\cdot16\cdot46\approx7400$ kg. Ilde osserva che l'incertezza si moltiplica insieme al raccolto: la differenza fra i due modelli passa da circa 200 kg per semina a circa 600 kg all'anno.

## Che cosa resta {#bilancio}

Due zeri e un valore determinano una parabola, e il suo vertice sta a metà fra gli zeri. Una disequazione di secondo grado, risolta con le radici e il segno del coefficiente principale, indica l'intervallo in cui il modello supera una soglia. Con un polinomio di terzo grado il massimo fra due zeri non sta a metà, e va cercato con una tabella o con un calcolo. Modelli diversi che concordano sui dati noti possono differire altrove, e la stima che ne viene va data con un intervallo. I coltivatori seminano a 14 piante per metro quadrato, con due bancali di prova.

## Domande di controllo {#controllo}

::: esercizio Una parabola dai suoi zeri [medio]
Un raccolto è nullo a 0 e a 24 piante per metro quadrato, e vale 3,2 kg/m² a 8 piante. Scrivi il modello parabolico, trova la densità migliore e il raccolto massimo.
>>> soluzione
$Y=c\,n(24-n)$; $c\cdot8\cdot16=3{,}2$ dà $c=0{,}025$. Massimo a metà fra gli zeri, $n=12$: $Y=0{,}025\cdot144=3{,}6$ kg/m².
:::

::: esercizio La soglia [medio]
Con il modello $Y=0{,}025\,n(24-n)$, per quali densità il raccolto supera 2,5 kg/m²?
>>> soluzione
$0{,}025\,n(24-n)\ge2{,}5\iff n^2-24n+100\le0$. Radici $12\pm\sqrt{44}$, circa 5,4 e 18,6: densità fra circa 5 e 19 piante.
:::

::: esercizio Il terzo zero più vicino [medio]
Con il modello $n(n-30)(n-40)$, calcola i valori per $n=10$, 12 e 14 e indica dove sta all'incirca il massimo fra 0 e 30.
>>> soluzione
$10\cdot(-20)(-30)=6000$; $12\cdot(-18)(-28)=6048$; $14\cdot(-16)(-26)=5824$. Il massimo sta vicino a 11 o 12 piante: con il terzo zero più vicino, la gobba si sposta ancora più a sinistra.
:::

::: esercizio Il vertice da due zeri [medio]
Una parabola ha zeri 4 e 18 e vale 21 nel suo vertice. Scrivi il polinomio.
>>> soluzione
Vertice a metà, in 11: $P(x)=c\,(x-4)(18-x)$, con $c\cdot7\cdot7=21$, $c=\tfrac37$. $P(x)=\tfrac37(x-4)(18-x)$.
:::
