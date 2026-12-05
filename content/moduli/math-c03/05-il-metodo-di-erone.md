---
id: m05
titolo: Il metodo di Erone
sottotitolo: Laboratorio rapido presso una stazione meteorologica automatica, dove un tecnico senza calcolatrice deve ricavare la velocità del suono nell'aria rarefatta, per calcolare una radice quadrata con il metodo di Erone, contare quante cifre corrette guadagna ogni passo e controllare il risultato con un quadrato
tipo: laboratorio
livello: applica
minuti: 30
luogo: sito:stazione
concetti: metodo di Erone; stima e confronto di radicali; approssimazione e cifre significative; radice quadrata e radice n-esima
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Stima e confronto di radicali» e «Dalla forma esatta a una misura»; Erone di Alessandria, Metrica, libro I, nell'edizione di H. Schöne, Teubner, Lipsia, 1903
c-te: Teq-273.15
c-mm: co2*0.044+(1-co2)*0.028
c-aa: 1.34*8.314*T/mm
c-h1: (300+aa/300)/2
c-h2: (h1+aa/h1)/2
c-h3: (h2+aa/h2)/2
c-cs: sqrt(aa)
c-h0q: 300^2
c-h1q: h1^2
---
## Il suono nell'aria rarefatta {#suono}

La Stazione meteorologica Marsol registra una temperatura media al suolo di {{Tc|0}} °C e una pressione di appena {{pBar|3}} bar; l'effetto serra dell'aria rarefatta alza la temperatura di pochi gradi rispetto a quella di equilibrio radiativo, che sarebbe intorno a {{te|0}} °C. Tiziano Ravizza vi sale con Nora Buscaglia per tarare un anemometro a ultrasuoni, che misura il vento dal tempo che impulsi sonori impiegano a percorrere pochi centimetri. Per la taratura serve la velocità del suono nell'aria del pianeta, e la batteria della calcolatrice è scarica.

La velocità del suono in un gas dipende dalla temperatura e dalla composizione, secondo la formula
$$c=\sqrt{\frac{\gamma\,R\,T}{M}},$$
dove $T$ è la temperatura in kelvin, $R=8{,}314$ J/(mol·K) la costante dei gas, $M$ la massa molare media del gas e $\gamma$ un numero che dipende dal tipo di molecole. L'aria del pianeta è un misto di anidride carbonica e azoto, con una massa molare media di circa {{mm|4}} kg/mol, e Tiziano stima per la miscela $\gamma\approx1{,}34$. Con $T\approx{{T|0}}$ K, il radicando vale
$$a=\frac{1{,}34\cdot8{,}314\cdot{{T|1}}}{{{mm|4}}}\approx{{aa|0}}\ \text{m}^2/\text{s}^2.$$
Serve la sua radice quadrata, a mano.

## Il metodo {#metodo}

Erone di Alessandria, vissuto probabilmente nel I secolo d.C., descrisse nella Metrica un procedimento per calcolare la radice quadrata di un numero che non è un quadrato perfetto; un metodo equivalente era già noto ai matematici babilonesi. L'idea è semplice. Se $x$ è un'approssimazione di $\sqrt a$ per eccesso, allora $a/x$ è un'approssimazione per difetto, perché il prodotto dei due numeri vale proprio $a$. La radice cercata sta fra i due, e la loro media è un'approssimazione migliore:
$$x_{\text{nuovo}}=\frac12\left(x+\frac ax\right).$$
Ripetendo il passo con il nuovo valore si ottiene una successione di approssimazioni che si avvicina rapidamente a $\sqrt a$.

## Il laboratorio {#laboratorio}

Nora sceglie un valore di partenza comodo. Poiché $300^2={{h0q|0}}$ è vicino ad $a$, prende $x_0=300$. Poi esegue i passi con carta e matita, dividendo e facendo la media:

| passo | approssimazione | quadrato dell'approssimazione |
|---|---|---|
| 0 | 300 | {{h0q|0}} |
| 1 | {{h1|4}} | {{h1q|1}} |
| 2 | {{h2|6}} | |
| 3 | {{h3|6}} | |

Dopo il primo passo il quadrato dell'approssimazione è già molto vicino al radicando. Il secondo passo cambia le cifre dopo la virgola, il terzo soltanto dalla quarta cifra decimale in poi. La radice è circa {{cs|1}}, e la velocità del suono nell'aria del pianeta è quindi circa {{cs|0}} metri al secondo, meno dei 331 m/s dell'aria terrestre a 0 °C, perché l'anidride carbonica è più pesante dell'azoto e dell'ossigeno.

## Quante cifre a ogni passo {#cifre}

Nora osserva una regolarità: le cifre corrette raddoppiano, all'incirca, a ogni passo. La ragione si vede scrivendo l'errore. Se $x=\sqrt a+e$, con $e$ piccolo, il passo di Erone dà
$$x_{\text{nuovo}}-\sqrt a=\frac{e^2}{2x}.$$
L'errore nuovo è proporzionale al quadrato dell'errore vecchio. Un errore di un'unità diventa, dopo un passo, qualche millesimo; un errore di un millesimo diventa qualche milionesimo. È una convergenza molto più rapida di quella del metodo di bisezione, che restringe l'intervallo di metà a ogni passo e guadagna una cifra decimale ogni tre o quattro passi. La formula mostra anche che, partendo da un valore positivo, tutte le approssimazioni dopo il primo passo sono per eccesso, perché $e^2/(2x)$ è positivo.

Il metodo ha bisogno soltanto di divisioni e medie, e per questo è stato usato per secoli, prima delle calcolatrici. È ancora oggi, in forme raffinate, uno dei procedimenti con cui i calcolatori estraggono le radici quadrate: lo stesso schema, applicato ad altre equazioni, si chiama metodo di Newton.

## Lo stesso schema per una radice cubica {#cubica}

Prima di scendere dalla stazione, Nora prova a estendere il metodo alla radice cubica, che le serve per un altro calcolo: lo spigolo di un serbatoio cubico da 72 metri cubi. L'idea di Erone si adatta. Se $x$ è una stima di $\sqrt[3]a$, il numero $a/x^2$ sta dall'altra parte della radice, perché il prodotto $x\cdot x\cdot(a/x^2)$ vale $a$. Invece della media semplice fra $x$ e $a/x^2$ conviene una media pesata, che dà due volte peso alla stima:
$$x_{\text{nuovo}}=\frac13\left(2x+\frac a{x^2}\right).$$
Partendo da $x_0=4$, perché $4^3=64$ è vicino a 72, il primo passo dà $\tfrac13(8+4{,}5)\approx4{,}1667$, il secondo circa 4,16018 e il terzo 4,160168, che coincide con il valore della radice cubica di 72 fino all'ultima cifra scritta. Anche qui le cifre corrette raddoppiano, all'incirca, a ogni passo.

La formula con i pesi due e uno ha una giustificazione precisa: è il metodo di Newton applicato all'equazione $x^3=a$, così come il passo di Erone è il metodo di Newton applicato a $x^2=a$. Con la media semplice fra $x$ e $a/x^2$ il procedimento convergerebbe ugualmente, ma molto più lentamente, guadagnando una frazione di cifra a ogni passo. Il confronto mostra che in un algoritmo numerico la scelta dei pesi conta quanto l'idea di partenza.

## Il controllo {#controllo-risultato}

Un risultato ottenuto a mano si controlla con l'operazione inversa. Nora eleva al quadrato l'approssimazione finale, e ritrova il radicando con un errore di meno di un'unità sulle ultime cifre significative. Tiziano aggiunge un controllo fisico: la formula dice che la velocità del suono cresce come la radice quadrata della temperatura assoluta, e quindi in una giornata più calda di 10 gradi crescerebbe di circa il 2%, poco meno di 6 metri al secondo. L'anemometro della stazione dovrà tenerne conto, con una correzione che dipende dalla temperatura misurata.

## Domande di controllo {#controllo}

::: esercizio Due passi a mano [medio]
Calcola $\sqrt{10}$ con due passi del metodo di Erone partendo da $x_0=3$, e confronta con il valore 3,16228.
>>> soluzione
Primo passo: $\frac12\left(3+\frac{10}{3}\right)=\frac{19}{6}\approx3{,}16667$. Secondo passo: $\frac12\left(3{,}16667+\frac{10}{3{,}16667}\right)\approx\frac12(3{,}16667+3{,}15789)\approx3{,}16228$. Dopo due passi le cifre scritte sono tutte corrette. Partire da 3, una stima per difetto, dà comunque un primo passo per eccesso, come prevede la formula dell'errore.
:::

::: esercizio La partenza sbagliata [medio]
Che cosa accade se si calcola $\sqrt{10}$ partendo da $x_0=10$, un valore molto lontano?
>>> soluzione
I passi danno 5,5, poi circa 3,659, poi circa 3,196, poi circa 3,1624: il metodo converge anche da lontano, ma i primi passi guadagnano poco, perché la formula $e^2/(2x)$ dimezza circa l'errore finché questo è grande. Una buona stima iniziale, ottenuta con i quadrati perfetti, risparmia i passi più lenti.
:::

::: esercizio La temperatura e il suono [medio]
Se la temperatura assoluta aumenta del 4%, di quanto aumenta la velocità del suono?
>>> soluzione
La velocità è proporzionale a $\sqrt T$, quindi si moltiplica per $\sqrt{1{,}04}\approx1{,}0198$: aumenta di circa il 2%, cioè circa la metà dell'aumento percentuale della temperatura. Chi risponde 4% tratta la velocità come proporzionale alla temperatura, dimenticando la radice.
:::
