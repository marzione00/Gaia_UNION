---
id: m13
titolo: Un serbatoio doppio per la miniera Raten
sottotitolo: Caso di approfondimento sul riuso di una miniera abbandonata, dove serve un serbatoio cubico di volume doppio rispetto a quelli rimasti; tre soluzioni a confronto, lo spigolo esatto che riga e compasso non costruiscono, le frazioni che lo approssimano, il metodo di Newton che lo calcola e la tolleranza dell'officina che decide quanta precisione serve
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: impossibilità della duplicazione del cubo; metodo di Newton in due distanze; frazioni continue e convergenti; polinomio minimo e coniugati algebrici
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Il cubo doppio e un ostacolo di grado tre», «Sollevare una radice da una cifra alla successiva» e «La correzione di Newton attraverso due distanze»; il progetto di riuso e i vincoli della sala pompe sono di fantasia
---
## Serbatoi rimasti nella miniera {#serbatoi}

La miniera Raten fu chiusa ventidue anni fa, quando il filone di rame e di ferro si esaurì. Il costo di portare il minerale oltre la velocità di fuga del pianeta, 13,4 chilometri al secondo, aveva già superato il valore del carico. Nelle gallerie sono rimasti container, macchine ferme e una fila di serbatoi cubici d'acciaio, ciascuno con lo spigolo interno di 1,60 metri. La colonia {{colonia}} vuole trasformare la sala pompe della miniera in una riserva d'acqua per le serre, e Fausto Caporaso ha ricevuto l'incarico di progettarla.

Il piano idrico prevede una riserva di almeno $2\cdot1{,}6^3=8{,}192$ metri cubi, il doppio di un serbatoio esistente. La sala pompe impone due vincoli: il soffitto è a 2,40 metri, e lo spazio libero fra due pilastri è largo 2,20 metri in entrambe le direzioni. Fausto porta il problema alla classe di Ermelinda Saporiti, che riconosce subito la versione da officina del problema di Delo.

## Tre soluzioni {#opzioni}

La classe elenca tre soluzioni. La prima è collegare due serbatoi esistenti con un tubo: il volume è esattamente doppio, senza alcuna costruzione nuova. Ma due cubi di 1,60 metri affiancati occupano 3,20 metri in una direzione, più della larghezza disponibile, e impilati raggiungono 3,20 metri d'altezza, oltre il soffitto. La seconda è un serbatoio con la stessa base dei vecchi e altezza doppia, 3,20 metri: il volume è doppio con misure razionali, ma anche questo serbatoio supera il soffitto.

La terza è un nuovo serbatoio cubico, con spigolo $\ell$ tale che $\ell^3=8{,}192$, cioè $\ell=1{,}6\sqrt[3]2$. Il cubo è anche la forma che, a parità di volume, richiede meno lamiera: fra le scatole a base quadrata con lo stesso volume, la superficie è minima quando l'altezza è uguale al lato. Kesiro calcola che lo spigolo dovrebbe essere poco più di due metri, compatibile sia con il soffitto sia con la distanza fra i pilastri. La terza soluzione è la sola che rispetta tutti i vincoli, e il problema diventa: quanto deve essere lungo, in millimetri, lo spigolo?

## Uno spigolo che non si costruisce {#delo}

Kesiro ricorda che la duplicazione del cubo è impossibile. Ermelinda precisa che cosa dice il teorema. Il numero $\sqrt[3]2$ ha polinomio minimo $x^3-2$, di grado 3, e una lunghezza costruibile con riga e compasso ha grado potenza di 2. L'officina della colonia però lavora con altri strumenti. Taglia le lamiere con una macchina a controllo numerico che legge una lunghezza scritta in millimetri, con una tolleranza di un millimetro. Il teorema dice che lo spigolo esatto non si ottiene con un numero finito di mosse di riga e compasso; all'officina basta un numero decimale abbastanza vicino.

Il polinomio $x^3-2$ ha tre radici: una reale, $\sqrt[3]2\approx1{,}26$, e due complesse coniugate, ottenute moltiplicando la radice reale per le radici cubiche non reali dell'unità. Le tre radici sono i coniugati algebrici di $\sqrt[3]2$, e soltanto una è una lunghezza. Il calcolo deve trovare quella.

## Frazioni per lo spigolo {#frazioni}

Una prima strada sono le frazioni. La frazione continua di $\sqrt[3]2$ comincia con i termini 1, 3, 1, 5, 1, 1, 4, e i suoi convergenti sono
$$1,\quad\frac43,\quad\frac54,\quad\frac{29}{23},\quad\frac{34}{27},\quad\frac{63}{50},\quad\frac{286}{227},\ \dots$$
A differenza della radice di due, i termini non si ripetono periodicamente, perché $\sqrt[3]2$ ha grado 3, e manca anche una regola semplice che generi i convergenti uno dall'altro. La classe li ricava da un valore decimale di $\sqrt[3]2$ calcolato in precedenza.

Con $5/4$ lo spigolo sarebbe 2,000 metri e il volume 8,000 metri cubi, il 2,3 per cento in meno del richiesto: inaccettabile, perché il piano idrico chiede almeno il doppio. Con $29/23$ lo spigolo sarebbe circa 2,0174 metri, un millimetro e mezzo più del necessario. Con $63/50=1{,}26$ lo spigolo è $1{,}6\cdot1{,}26=2{,}016$ metri, e il cubo di $1{,}26$ è $2{,}000376$: il volume supera quello richiesto di meno di due decimillesimi. Lo spigolo esatto è circa 2,01587 metri, e la frazione $63/50$ sbaglia di poco più di un decimo di millimetro.

## Newton e la radice cubica {#newton}

Fausto chiede un metodo che non dipenda da un valore già noto. Ermelinda propone il metodo di Newton per $f(x)=x^3-2$: dalla tangente al grafico nel punto $x$ si ricava la correzione
$$x_{\text{nuovo}}=x-\frac{x^3-2}{3x^2}=\frac{2x+2/x^2}{3}.$$
Partendo da $x_0=1{,}25$ si ottengono $x_1=1{,}26$, poi $x_2\approx1{,}2599210548$, poi $x_3\approx1{,}2599210499$, che ha già dieci cifre corrette. Le cifre giuste circa raddoppiano a ogni passo, perché l'errore nuovo è proporzionale al quadrato dell'errore vecchio. Kesiro nota che il primo passo ha prodotto proprio il convergente $63/50$.

Ermelinda ricorda che la stessa formula si può leggere con la distanza $p$-adica. Fra gli interi 5-adici, $3^3=27$ è congruo a 2 modulo 25, e la derivata $3x^2$ in $x=3$ vale 27, un numero primo con 5. Partendo da 3, la formula di Newton costruisce una radice cubica di 2 fra gli interi 5-adici: il primo passo dà $56/27$, il cui cubo differisce da 2 per $136250/19683$, un numero divisibile per $5^4$. Nei reali e fra i 5-adici la formula è la stessa; cambia la distanza in cui l'errore si eleva al quadrato. La radice 5-adica però non è una lunghezza, e per il serbatoio conta soltanto la radice reale.

## La decisione {#decisione}

Resta da scegliere la precisione. La macchina taglia con una tolleranza di un millimetro su 2016 millimetri, cioè con un errore relativo di circa cinque decimillesimi sullo spigolo e di circa un millesimo e mezzo sul volume, perché il volume dipende dal cubo dello spigolo. La saldatura delle lamiere toglie altri millimetri. Fausto decide di tagliare le lamiere a 2018 millimetri, per avere lo spigolo interno di 2016 dopo la saldatura, e di controllare il volume riempiendo il serbatoio con un contatore d'acqua.

Ermelinda fa notare la gerarchia delle precisioni. Il convergente $5/4$ è insufficiente. Il convergente $63/50$ sbaglia meno della tolleranza della macchina. Il valore di Newton con dieci cifre è inutilmente preciso: nessun utensile della colonia distingue il decimo decimale. La scelta giusta è la più semplice fra quelle che stanno dentro la tolleranza, e qui coincide con il primo passo di Newton.

## Che cosa la costruzione esatta insegna {#esatto}

Kesiro chiede se allora il teorema sulla duplicazione del cubo sia inutile. Ermelinda risponde che il teorema dice qualcosa di preciso sulla natura di $\sqrt[3]2$: è un numero di grado 3, che nessuna catena di radici quadrate raggiunge. Per questo nessun disegno con riga e compasso, per quanto ingegnoso, dà lo spigolo esatto, e chi cercasse una tale costruzione sprecherebbe il proprio tempo. Il teorema lascia invece intatta l'aritmetica: le frazioni continue e il metodo di Newton approssimano $\sqrt[3]2$ con qualunque precisione, e il problema pratico si riduce a scegliere quale precisione serve. Fausto conclude che la miniera abbandonata gli ha insegnato due mestieri, quello di chi sa che cosa non si può fare esattamente e quello di chi sa quanto serve avvicinarsi.

## Domande di controllo {#controllo}

::: esercizio Un passo di Newton [base]
Applica una volta la formula $x\mapsto(2x+2/x^2)/3$ partendo da $x=1{,}3$, e confronta il risultato con $\sqrt[3]2\approx1{,}25992$.
>>> soluzione
$1{,}3^2=1{,}69$ e $2/1{,}69\approx1{,}1834$. Si ottiene $(2{,}6+1{,}1834)/3\approx1{,}2611$, con un errore di circa $0{,}0012$ contro lo $0{,}04$ iniziale.
:::

::: esercizio La scatola a base quadrata [medio]
Una scatola chiusa ha base quadrata di lato $a$ e altezza $h$, con volume 8,192 metri cubi. Confronta la superficie del cubo di spigolo 2,016 metri con quella della scatola di base 2,2 metri per lato.
>>> soluzione
Il cubo ha superficie $6\cdot2{,}016^2\approx24{,}39$ metri quadrati. La scatola ha altezza $8{,}192/4{,}84\approx1{,}693$ metri e superficie $2\cdot4{,}84+4\cdot2{,}2\cdot1{,}693\approx24{,}58$ metri quadrati, circa lo 0,8 per cento in più.
:::

::: esercizio Lo spigolo di un serbatoio triplo [medio]
Quale spigolo dovrebbe avere un serbatoio cubico di volume triplo rispetto a quelli della miniera? Usa due passi di Newton per $x^3-3$ partendo da $1{,}4$.
>>> soluzione
La formula è $x\mapsto(2x+3/x^2)/3$. Da $1{,}4$ si ottiene circa $1{,}4435$, poi circa $1{,}44225$, vicino a $\sqrt[3]3\approx1{,}44225$. Lo spigolo è $1{,}6\cdot1{,}44225\approx2{,}308$ metri, sotto il soffitto della sala pompe ma più largo dello spazio fra i pilastri.
:::
