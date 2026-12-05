---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dagli intervalli alle tavole di verità, dai controesempi alle dimostrazioni, dalle unità di misura alle percentuali composte con i numeri del pianeta
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: insiemi numerici; frazioni e operazioni; ordine delle operazioni; insiemi e intervalli; unione, intersezione e differenza; proposizioni ed enunciati aperti; connettivi e tavole di verità; implicazione e doppia implicazione; inversa e contronominale; condizioni necessarie e sufficienti; quantificatori; negazione con quantificatori; controesempio; dimostrazione diretta; dimostrazione per assurdo; espressioni e dominio; trasformazioni equivalenti; unità di misura e analisi dimensionale; percentuali e variazioni successive
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Ripasso e collegamenti» e «Quesiti a scelta multipla»; problemi originali scritti per questo pianeta
c-mm: co2*0.044+(1-co2)*0.028
c-hs: 8.314*T/(mm*g)
c-mon: year/30
c-rem: 0.97^mon
c-som: 100-3*mon
c-pc: 100*co2
---
## I dati {#dati}

Alcuni problemi usano i dati del pianeta di {{colonia}}: temperatura media al suolo {{T|1}} K, gravità {{g|2}} m/s², anno di {{year|1}} giorni terrestri, atmosfera composta per circa l'{{pc|0}}% di anidride carbonica, con massa molare 0,044 kg/mol, e per il resto di azoto, con massa molare 0,028 kg/mol. La costante dei gas vale $R=8{,}314$ J/(mol·K).

## Come verificare un risultato {#verifica}

I problemi di questo pianeta chiedono soprattutto di giudicare frasi, e il controllo più utile è cercare il caso estremo. Per una proposizione universale si provano lo zero, l'uno, i numeri negativi, gli estremi degli intervalli: se un controesempio esiste, spesso si nasconde lì. Per un'equivalenza si controlla che valga in entrambi i versi. Per un calcolo con le unità si scrivono le unità accanto a ogni numero e si verifica che il risultato abbia quelle della grandezza cercata. Per una catena di percentuali si moltiplicano i fattori e si controlla che il risultato finale sia plausibile, mai negativo e mai superiore al massimo possibile.

## Livello base {#base}

::: esercizio Tre operazioni [base]
Siano $A=[-3,4)$ e $B=(1,6]$. Scrivi $A\cap B$, $A\cup B$ e $A\setminus B$.
>>> soluzione
$A\cap B=(1,4)$: 1 è escluso da $B$, 4 da $A$. $A\cup B=[-3,6]$. $A\setminus B=[-3,1]$: 1 resta, perché appartiene ad $A$ e non a $B$.
:::

::: esercizio Proposizione o no [base]
Quali sono proposizioni? (a) «7 è un numero primo»; (b) «$x+2=5$»; (c) «Che ore sono?»; (d) «per ogni reale $x$, $x^2\ge0$».
>>> soluzione
(a) è una proposizione vera; (d) è una proposizione vera. (b) è un enunciato aperto, che diventa vero per $x=3$; (c) è una domanda, priva di valore di verità.
:::

::: esercizio Due negazioni [base]
Nega «ogni sensore della stazione è tarato» e «esiste una notte senza vento».
>>> soluzione
«Esiste almeno un sensore della stazione che non è tarato»; «ogni notte c'è vento». La negazione scambia i quantificatori e nega la proprietà.
:::

::: esercizio Frazioni e segni [base]
Calcola $\frac23-\frac38$ e $-(-2)^3+3\cdot2^2$.
>>> soluzione
$\frac{16}{24}-\frac{9}{24}=\frac{7}{24}$. Poi $(-2)^3=-8$, quindi $-(-8)=8$; $3\cdot2^2=3\cdot4=12$; il totale è 20.
:::

::: esercizio Due conversioni [base]
Converti 54 km/h in metri al secondo e 2,5 m² in centimetri quadrati.
>>> soluzione
$54/3{,}6=15$ m/s. $2{,}5\cdot10\,000=25\,000$ cm², perché un metro quadrato contiene $100^2$ centimetri quadrati.
:::

## Livello medio {#medio}

::: esercizio La contronominale con la tavola [medio]
Compila la tavola di verità di $P\Rightarrow Q$ e di $\neg Q\Rightarrow\neg P$ e mostra che coincidono. Fai lo stesso per $Q\Rightarrow P$ e mostra che differisce.
>>> soluzione
$P\Rightarrow Q$ è falsa soltanto nella riga $P$ vera, $Q$ falsa; $\neg Q\Rightarrow\neg P$ è falsa soltanto quando $\neg Q$ è vera e $\neg P$ è falsa, cioè nella stessa riga. $Q\Rightarrow P$ è falsa nella riga $Q$ vera, $P$ falsa, che è diversa: le due tavole differiscono in due righe.
:::

::: esercizio Necessaria o sufficiente [medio]
Per $x$ reale: (a) $x>5$ rispetto a $x>2$; (b) $|x|=3$ rispetto a $x=3$; (c) $x^2<4$ rispetto a $-2<x<2$.
>>> soluzione
(a) Sufficiente, senza essere necessaria: $x=3$ soddisfa $x>2$ e non $x>5$. (b) Necessaria, senza essere sufficiente: $x=-3$ ha $|x|=3$. (c) Necessaria e sufficiente: le due condizioni descrivono lo stesso insieme.
:::

::: esercizio Il controesempio [medio]
Smentisci «per ogni naturale $n\ge1$, $n^2+n+1$ è primo».
>>> soluzione
Per $n=1,2,3$ si ottengono 3, 7, 13, tutti primi. Per $n=4$ si ottiene $16+4+1=21=3\cdot7$, che è composto. Tre casi favorevoli non bastavano.
:::

::: esercizio Aumento e sconto [medio]
Un prezzo aumenta del 25% e poi scende del 20%. Qual è la variazione complessiva? Dopo un calo del 20%, quale aumento riporta al valore iniziale?
>>> soluzione
$1{,}25\cdot0{,}8=1$: il prezzo torna al valore iniziale. Dopo un calo del 20% serve un fattore $1/0{,}8=1{,}25$, cioè un aumento del 25%.
:::

::: esercizio Senza perdere soluzioni [medio]
Risolvi $x(x-4)=3x$.
>>> soluzione
$x^2-4x-3x=0$, cioè $x(x-7)=0$: $x=0$ oppure $x=7$. Dividendo per $x$ si otterrebbe soltanto $x-4=3$, e la soluzione $x=0$ andrebbe persa.
:::

## Livello avanzato {#avanzato}

::: esercizio Tre interi consecutivi [avanzato]
Dimostra che la somma di tre interi consecutivi è sempre un multiplo di 3.
>>> soluzione
Tre interi consecutivi si scrivono $n-1$, $n$, $n+1$ con $n$ intero. La somma è $3n$, un multiplo di 3 per ogni $n$. La scrittura con il numero centrale semplifica il calcolo.
:::

::: esercizio Razionale per irrazionale [avanzato]
Dimostra per assurdo che, se $r$ è razionale diverso da zero e $s$ è irrazionale, il prodotto $rs$ è irrazionale.
>>> soluzione
Supponiamo $rs=q$ razionale. Poiché $r\neq0$, si ha $s=q/r$, quoziente di due razionali con divisore diverso da zero, quindi razionale: contraddizione con l'ipotesi che $s$ sia irrazionale. Senza la condizione $r\neq0$ l'enunciato cadrebbe, perché $0\cdot s=0$ è razionale.
:::

::: esercizio L'ordine dei quantificatori [avanzato]
Decidi se sono vere, su $x$ e $y$ reali: (a) $\forall x\ \exists y:\ y>x^2$; (b) $\exists y\ \forall x:\ y>x^2$. Scrivi la negazione di (b).
>>> soluzione
(a) È vera: dato $x$, basta $y=x^2+1$. (b) È falsa: per un $y$ fissato, $x=\sqrt{|y|}+1$ dà $x^2>y$. La negazione di (b) è $\forall y\ \exists x:\ y\le x^2$, che è vera.
:::

::: esercizio Le unità dell'altezza di scala [avanzato]
L'altezza di scala di un'atmosfera è $H=RT/(Mg)$, con $M$ la massa molare media. Verifica che $H$ è una lunghezza e calcolala per il pianeta.
>>> soluzione
Le unità sono $\frac{\text{J/(mol·K)}\cdot\text{K}}{(\text{kg/mol})\cdot(\text{m/s}^2)}=\frac{\text{J}}{\text{kg·m/s}^2}=\frac{\text{N·m}}{\text{N}}=\text{m}$. La massa molare media è $M\approx{{mm|4}}$ kg/mol, e $H\approx8{,}314\cdot{{T|1}}/({{mm|4}}\cdot{{g|2}})\approx{{hs|0}}$ m.
:::

::: esercizio Una perdita per un anno [avanzato]
Un magazzino perde il 3% della scorta ogni trenta giorni. Quale frazione resta dopo un anno del pianeta? Quale risultato darebbe la somma delle percentuali?
>>> soluzione
In un anno ci sono circa {{mon|1}} periodi di trenta giorni, e resta una frazione $0{,}97$ elevata alla {{mon|1}}, cioè circa {{rem|3}}. Sommando le perdite si direbbe che resta circa il {{som|0}}% della scorta, un valore troppo basso, perché ogni perdita si applica a una scorta già ridotta.
:::
