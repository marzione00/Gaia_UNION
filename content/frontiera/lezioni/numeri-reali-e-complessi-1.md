---
unit: numeri-reali-e-complessi-1
titolo: Completezza dei numeri reali
sottotitolo: Perché le frazioni non bastano a misurare, e che cosa si aggiunge per passare ai numeri reali
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Diagonale del quadrato e numeri irrazionali
Una piastrella quadrata ha il lato di un metro. Quanto è lunga la diagonale? Un metro lungo e pieghevole la misura benissimo. Esiste una frazione che dica esattamente quel numero?
:::

Le frazioni sono fittissime: fra due qualsiasi ce n'è sempre un'altra. Sembra impossibile che lascino posti vuoti. Eppure la diagonale cade in uno di quei posti, e i pitagorici, che lo scoprirono, ne furono sconvolti. I numeri reali nascono per riempire i buchi, e tutta l'analisi si appoggia su questo fatto. Senza, un'equazione semplice può restare senza soluzione, un massimo può mancare, una somma che si stabilizza può dirigersi verso il nulla.

## L'idea in parole {#idea}

::: idea Un indirizzo che si precisa per sempre
Un numero reale è un punto della retta, e lo si raggiunge stringendo. Sta fra $1$ e $2$; fra $1{,}4$ e $1{,}5$; fra $1{,}41$ e $1{,}42$; ogni cifra in più divide per dieci l'intervallo. Le frazioni danno i pali della recinzione. La **completezza** garantisce che, comunque si stringa, dentro resta sempre un punto.
:::

Si pensi a un indirizzo postale scritto a pezzi: paese, città, via, numero civico, piano, porta. Ogni pezzo restringe la zona, e alla fine c'è una sola casa.

L'analogia ha due limiti.

- Un indirizzo postale finisce. Quello di un numero come $\sqrt2$ continua senza termine e senza ripetersi.
- Un postino può arrivare a un terreno vuoto. Sulla retta reale è vietato: a ogni indirizzo ben costruito corrisponde un abitante. Con le sole frazioni molti indirizzi portano a un terreno vuoto.

## L'esperimento guidato {#esperimento}

::: previsione Successione di frazioni con limite irrazionale
Si calcola $\left(1+\tfrac1n\right)^n$ per $n=1$, $2$, $3$ e così via. Ogni valore è una frazione. Che cosa fanno questi valori?
( ) Crescono oltre ogni limite.
( ) Si avvicinano a $1$, perché la base si avvicina a $1$.
( ) Si avvicinano a una frazione.
(x) Si avvicinano a un numero che nessuna frazione esprime.
>>> esito
Il numero è $e=2{,}71828\dots$. Ogni termine è una frazione, crescono tutti e restano sotto $3$, eppure il punto a cui tendono è fuori dalle frazioni. Un mondo fatto di sole frazioni avrebbe qui una successione che si stringe attorno a un posto vuoto.
:::

::: laboratorio successioni
{"termine":"(1+1/n)^n","limite":2.7183,"eps":0.2,"quanti":40}
---
La linea verde è il valore proposto, la fascia è larga $\varepsilon$ per parte. Stringi la fascia: da quale indice i punti restano dentro? Prova poi a proporre $2{,}6$ oppure $3$ e guarda che cosa succede con una fascia stretta.
:::

Con $\varepsilon=0{,}2$ bastano pochi termini, con $\varepsilon=0{,}01$ più di cento. Con un valore sbagliato la fascia larga inganna e quella stretta smaschera: prima o poi i punti ne escono tutti. Il numero a cui tende una successione è quello che resiste a ogni fascia, per quanto sottile. La stazione sulle successioni farà di questa frase una definizione.

## Il formalismo {#formalismo}

Gli insiemi di numeri si allargano ogni volta che un'operazione resta senza risposta.

| Insieme | Nasce per | Che cosa manca ancora |
|---|---|---|
| naturali $\mathbb N$ | contare | $3-5$ |
| interi $\mathbb Z$ | sottrarre | $3:5$ |
| razionali $\mathbb Q$ | dividere | la diagonale del quadrato |
| reali $\mathbb R$ | misurare e passare al limite | $\sqrt{-1}$ |
| complessi $\mathbb C$ | risolvere ogni equazione polinomiale | l'ordine |

::: definizione Razionali e irrazionali
Un numero è **razionale** se è il quoziente di due interi. In cifre decimali la sua scrittura termina oppure si ripete da un certo punto in poi. Un numero reale privo di questa proprietà è **irrazionale**.
:::

::: legge Proprietà degli intervalli incapsulati
Si prendano intervalli chiusi, ciascuno contenuto nel precedente, con lunghezze che si riducono verso zero. Esiste un numero reale, e uno solo, che appartiene a tutti. È la **proprietà degli intervalli incapsulati**.
:::

::: lettura Scrivere un numero è stringere
{"w":420,"h":212,"items":[{"t":"line","p":[46,44,374,44],"c":"force","w":3.4,"parte":"u"},{"t":"line","p":[46.0,35,46.0,53],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[78.8,39,78.8,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[111.6,39,111.6,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[144.4,39,144.4,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[177.2,39,177.2,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[210.0,39,210.0,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[242.8,39,242.8,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[275.6,39,275.6,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[308.4,39,308.4,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[341.2,39,341.2,49],"c":"force","w":1.8,"parte":"u"},{"t":"line","p":[374.0,35,374.0,53],"c":"force","w":1.8,"parte":"u"},{"t":"text","p":[46,28],"s":"1","size":15,"c":"force","parte":"u"},{"t":"text","p":[374,28],"s":"2","size":15,"c":"force","parte":"u"},{"t":"circle","p":[181.9,44,5],"c":"force4"},{"t":"line","p":[177.2,55,103.7,82],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[210.0,55,301.8,82],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[46,118,374,118],"c":"force2","w":3.4,"parte":"d"},{"t":"line","p":[46.0,109,46.0,127],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[78.8,113,78.8,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[111.6,113,111.6,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[144.4,113,144.4,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[177.2,113,177.2,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[210.0,113,210.0,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[242.8,113,242.8,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[275.6,113,275.6,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[308.4,113,308.4,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[341.2,113,341.2,123],"c":"force2","w":1.8,"parte":"d"},{"t":"line","p":[374.0,109,374.0,127],"c":"force2","w":1.8,"parte":"d"},{"t":"text","p":[46,102],"s":"1,4","size":15,"c":"force2","parte":"d"},{"t":"text","p":[374,102],"s":"1,5","size":15,"c":"force2","parte":"d"},{"t":"circle","p":[92.6,118,5],"c":"force4"},{"t":"line","p":[78.8,129,60.4,156],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[111.6,129,258.5,156],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[46,192,374,192],"c":"force3","w":3.4,"parte":"c"},{"t":"line","p":[46.0,183,46.0,201],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[78.8,187,78.8,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[111.6,187,111.6,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[144.4,187,144.4,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[177.2,187,177.2,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[210.0,187,210.0,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[242.8,187,242.8,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[275.6,187,275.6,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[308.4,187,308.4,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[341.2,187,341.2,197],"c":"force3","w":1.8,"parte":"c"},{"t":"line","p":[374.0,183,374.0,201],"c":"force3","w":1.8,"parte":"c"},{"t":"text","p":[46,176],"s":"1,41","size":15,"c":"force3","parte":"c"},{"t":"text","p":[374,176],"s":"1,42","size":15,"c":"force3","parte":"c"},{"t":"circle","p":[184.2,192,5],"c":"force4"},{"t":"text","p":[180,18],"s":"√2","size":17,"c":"force4"}]}
---
$$\sqrt2=\parte{u}{1}+\parte{d}{\frac4{10}}+\parte{c}{\frac1{100}}+\frac4{1000}+\dots$$

[u] $1$ : il numero sta fra $1$ e $2$
[d] $\tfrac4{10}$ : sta fra $1{,}4$ e $1{,}5$, perché $1{,}4^2=1{,}96$ e $1{,}5^2=2{,}25$
[c] $\tfrac1{100}$ : sta fra $1{,}41$ e $1{,}42$
:::

La distanza fra due punti della retta è il **valore assoluto** della differenza, $|a-b|$. La disuguaglianza $|x-a|<\varepsilon$ dice che $x$ sta fra $a-\varepsilon$ e $a+\varepsilon$: è la fascia del laboratorio, scritta con i simboli, e tornerà in ogni lezione di analisi. Vale anche la **disuguaglianza triangolare**, $|a+b|\le|a|+|b|$: andare da un punto a un altro passando per un terzo allunga la strada, oppure la lascia uguale.

Un irrazionale si può comunque nominare con precisione: attraverso un'equazione, come $\sqrt2$, un procedimento che ne produce le cifre, o una figura. La sua scrittura decimale infinita è soltanto una delle descrizioni possibili.

::: approfondimento Non numerabilità dei reali
Le frazioni si possono mettere in fila e numerare: prima quelle con numeratore e denominatore di somma $2$, poi di somma $3$, e così via. I reali no. Georg Cantor lo dimostrò con un'idea che si racconta in tre righe. Supponiamo di avere un elenco di tutti i numeri fra $0$ e $1$, scritti in cifre. Si costruisce un numero la cui prima cifra è diversa dalla prima cifra del primo numero, la seconda diversa dalla seconda del secondo, e così via, usando solo le cifre $4$ e $5$. Questo numero differisce da ciascuno di quelli elencati, quindi l'elenco era incompleto. Gli infiniti sono di grandezze diverse, e quello dei reali è più grande di quello delle frazioni. La stessa idea, applicata ai programmi, dimostrerà che esistono problemi che nessun calcolatore risolve.
:::

## Le dimostrazioni {#dimostrazione}

**$\sqrt2$ è irrazionale.** Supponiamo $\sqrt2=\tfrac pq$ con la frazione ridotta ai minimi termini. Allora $p^2=2q^2$, quindi $p^2$ è pari, e anche $p$ lo è: $p=2k$. Sostituendo, $4k^2=2q^2$, cioè $q^2=2k^2$, e anche $q$ è pari. La frazione si poteva semplificare per $2$, contro l'ipotesi. $\square$

**Una scrittura che si ripete è una frazione.** Sia $x=0{,}272727\dots$. Moltiplicando per $100$ il periodo si allinea: $100x-x=27$, quindi $x=\tfrac{27}{99}=\tfrac3{11}$. Lo stesso vale per ogni periodo. Viceversa, dividendo $p$ per $q$ i resti possibili sono $q$: dopo al più $q$ passi un resto ricompare, e da lì le cifre si ripetono. $\square$

## Esempi svolti {#esempi}

::: esempio Metodo babilonese per le radici
Un metodo antico di quasi quattromila anni: per $\sqrt2$, se $x$ è troppo grande allora $\tfrac2x$ è troppo piccolo, e la loro media va meglio di entrambi.

**Partenza.** $x=\tfrac32$. Allora $\tfrac2x=\tfrac43$, e la media è $\tfrac{17}{12}\approx 1{,}41667$.

**Secondo giro.** $\tfrac{577}{408}\approx 1{,}4142157$: cinque decimali giusti.

**Terzo giro.** $\tfrac{665857}{470832}$: undici decimali giusti. Ogni valore è una frazione, il numero cercato resta fuori da tutte.
:::

::: esempio Doppia scrittura di un numero decimale
Molti sentono che $0{,}999\dots$ sia un poco meno di $1$. Quanto meno?

**Il conto.** Se $x=0{,}999\dots$, allora $10x-x=9$, quindi $x=1$.

**Gli intervalli.** Il numero sta fra $0{,}9$ e $1$, fra $0{,}99$ e $1$, e così via. Per completezza il punto comune è uno solo, e $1$ appartiene a tutti.

**La lettura.** Un numero può avere due scritture decimali. Il numero è il punto, le cifre sono il suo indirizzo.
:::

::: esempio Propagazione di un errore di misura
Una lunghezza è $x=12{,}4$ cm con un errore al massimo di $0{,}05$; un'altra è $y=7{,}8$ cm con lo stesso errore. Quanto può sbagliare la somma? E la differenza?

**In simboli.** Se $a$ e $b$ sono i valori veri, $|x-a|\le 0{,}05$ e $|y-b|\le 0{,}05$.

**La somma.** $|(x+y)-(a+b)|\le|x-a|+|y-b|\le 0{,}1$.

**La differenza.** Lo stesso limite, $0{,}1$: gli errori si sommano anche quando le misure si sottraggono. Su una differenza di $4{,}6$ cm pesa più che su una somma di $20{,}2$.
:::

Il programma applica il metodo antico con frazioni esatte e stampa quanto ogni quadrato supera $2$.

```python Radici di due con frazioni
from fractions import Fraction

x = Fraction(3, 2)
for giro in range(5):
    eccesso = x * x - 2
    cifre = len(str(x.denominator))
    print(f"giro {giro}: denominatore di {cifre:2} cifre, eccesso {float(eccesso):.1e}")
    x = (x + 2 / x) / 2
>>> uscita
giro 0: denominatore di  1 cifre, eccesso 2.5e-01
giro 1: denominatore di  2 cifre, eccesso 6.9e-03
giro 2: denominatore di  3 cifre, eccesso 6.0e-06
giro 3: denominatore di  6 cifre, eccesso 4.5e-12
giro 4: denominatore di 12 cifre, eccesso 2.5e-24
```

Le cifre giuste raddoppiano a ogni giro, e l'eccesso non arriva mai a zero.

## Gli errori tipici {#errori}

::: errore Uguaglianza al posto di un'approssimazione
$\sqrt2=1{,}41$ è falso, $\sqrt2\approx 1{,}41$ è vero. In un calcolo lungo conviene tenere $\sqrt2$ fino in fondo e arrotondare una volta sola.
:::

::: errore Densità confusa con completezza
Fra due frazioni ce n'è sempre un'altra, e i buchi restano. La densità riguarda le coppie, la completezza riguarda i processi che si stringono senza fine.
:::

::: errore Radice di un quadrato e valore assoluto
$\sqrt{x^2}=|x|$. Con $x=-3$ vale $3$. Scrivere $\sqrt{x^2}=x$ funziona a metà della retta.
:::

## Esercizi {#esercizi}

::: esercizio Frazione generatrice di un numero periodico [base]
Scrivi come frazione $0{,}454545\dots$ e $0{,}1666\dots$.
>>> soluzione
**Il primo.** $100x-x=45$, quindi $x=\tfrac{45}{99}=\tfrac5{11}$.
---
**Il secondo.** $100x-10x=16{,}666\dots-1{,}666\dots=15$, quindi $x=\tfrac{15}{90}=\tfrac16$.
:::

::: esercizio Disuguaglianze con il valore assoluto [base]
Descrivi come intervalli gli $x$ per cui $|x-3|<0{,}5$ e quelli per cui $|2x+1|\le 5$.
>>> soluzione
**Il primo.** Distanza da $3$ minore di $0{,}5$: $2{,}5<x<3{,}5$.
---
**Il secondo.** $-5\le 2x+1\le 5$, quindi $-3\le x\le 2$. È la zona a distanza al più $\tfrac52$ da $-\tfrac12$.
:::

::: esercizio Somma di razionali e irrazionali [medio]
La somma di un razionale e un irrazionale può essere razionale? E la somma di due irrazionali?
>>> soluzione
**La prima.** Se $r+x=s$ con $r$ e $s$ razionali, allora $x=s-r$ è razionale. Quindi mai.
---
**La seconda.** Sì: $\sqrt2+(3-\sqrt2)=3$. Può anche essere irrazionale, come $\sqrt2+\sqrt2$.
:::

::: esercizio Irrazionalità di $\sqrt3$ [medio]
Dimostra che $\sqrt3$ è irrazionale. Dove si inceppa la dimostrazione se si prova con $\sqrt4$?
>>> soluzione
**Il fatto che serve.** Se $3$ divide $p^2$, divide $p$: un numero che dà resto $1$ o $2$ ha il quadrato che dà resto $1$.
---
**La dimostrazione.** $p^2=3q^2$ dà $p=3k$, poi $q^2=3k^2$, e anche $q$ è multiplo di $3$: la frazione si poteva semplificare.
---
**Con quattro.** Da $p^2=4q^2$ segue soltanto che $p$ è pari: $2^2$ è divisibile per $4$ e $2$ no. Il passo si ferma, come deve, perché $\sqrt4=2$.
:::

::: esercizio Teorema di approssimazione di Dirichlet [avanzato]
Dimostra che per ogni reale $x$ e ogni intero positivo $N$ esiste una frazione $\tfrac pq$ con $1\le q\le N$ e $\left|x-\tfrac pq\right|\le\tfrac1{qN}$.
>>> soluzione
**Le parti decimali.** Si considerano le parti decimali di $0,x,2x,\dots,Nx$: sono $N+1$ numeri fra $0$ e $1$.
---
**I cassetti.** Si divide $[0,1)$ in $N$ parti uguali. Due di quei numeri cadono nella stessa parte: le parti decimali di $ix$ e $jx$, con $i<j$, distano meno di $\tfrac1N$.
---
**La frazione.** Con $q=j-i$ esiste un intero $p$ per cui $|qx-p|<\tfrac1N$. Dividendo per $q$ si conclude.
---
**Un esempio.** Per $\pi$ e $N=7$ si trova $\tfrac{22}7$, con errore $0{,}0013$, molto meno di $\tfrac1{49}\approx 0{,}02$.
:::

## Hai capito? {#domande}

::: domanda Riconoscimento di un numero razionale
Quale di questi numeri è razionale?
( ) $\sqrt{10}$ | $10$ è privo di radice intera, e la sua radice è irrazionale.
(x) $0{,}123123123\dots$ | Le cifre si ripetono: vale $\tfrac{123}{999}=\tfrac{41}{333}$.
( ) $0{,}101001000100001\dots$ | C'è una regola, e i blocchi di zeri si allungano: nessun periodo.
:::

::: domanda Proprietà esclusive dei reali
Quale affermazione è vera per i reali e falsa per i razionali?
( ) Fra due numeri diversi ce n'è sempre un altro. | Vale in entrambi: basta la media.
( ) Ogni numero diverso da zero ha un inverso. | Vale in entrambi.
(x) Intervalli chiusi, uno dentro l'altro e sempre più corti, hanno un punto in comune. | Con le frazioni gli intervalli attorno a $\sqrt2$ si stringono su un posto vuoto.
:::

::: domanda Disuguaglianza triangolare
$|x-2|<0{,}1$ e $|y-2|<0{,}1$. Quanto possono distare al massimo $x$ e $y$?
(x) Meno di $0{,}2$. | $|x-y|\le|x-2|+|2-y|$: si passa per il centro.
( ) Meno di $0{,}1$. | Possono stare ai due lati opposti di $2$.
( ) Meno di $0{,}01$. | Le distanze si sommano; il prodotto è un'altra cosa.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Le frazioni sono fittissime e lasciano buchi; $\sqrt2$, $\pi$ ed $e$ stanno nei buchi.
- Una scrittura decimale che termina o si ripete è una frazione, e viceversa.
- Completezza: ogni processo che si stringe trova un punto.
- $|x-a|<\varepsilon$ è la fascia attorno ad $a$, il mattone di tutta l'analisi.
:::

**Dopo questa lezione**: [Estremo superiore e assioma di completezza](unit:numeri-reali-e-complessi-2).

**Per approfondire**: R. Courant e H. Robbins, *Che cos'è la matematica?*, il capitolo 2; T. Dantzig, *Il numero, linguaggio della scienza*.
