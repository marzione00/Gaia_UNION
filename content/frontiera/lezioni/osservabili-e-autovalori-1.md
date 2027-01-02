---
unit: osservabili-e-autovalori-1
titolo: Grandezze e valori misurati
sottotitolo: Due valori possibili, e una media che nessuno legge mai
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Esperimento di Stern e Gerlach
A Francoforte, nel $1922$, Otto Stern e Walther Gerlach mandano atomi d'argento attraverso un magnete e li raccolgono su una lastra. Ogni atomo è una piccola calamita, puntata in una direzione qualunque. Il magnete devia di più chi punta in su, meno chi è inclinato, al contrario chi punta in giù. Ci si aspetta una striscia continua. Sulla lastra compaiono due segni separati, e in mezzo niente. Dove sono finiti gli atomi inclinati?
:::

Finora le nostre misure rispondevano con un nome: $0$ o $1$, più o meno, passa o si ferma. Un fisico vuole numeri: un'energia, un campo, una posizione. In questa stazione attacchiamo un numero a ogni risposta. Sembra poco. Ne escono la media, l'incertezza, e la ragione per cui le grandezze quantistiche si scrivono come matrici.

## L'idea in parole {#idea}

::: idea Una bilancia con due tacche
Una bilancia difettosa segna soltanto $0$ chili oppure $1$ chilo. Ci metti sopra mezzo chilo di farina: a volte segna $0$, a volte $1$, metà e metà. Con un quarto di chilo segna $1$ una volta su quattro. Una lettura sola non dice quasi nulla. La **media** di molte letture dà il peso giusto, che è un numero mai apparso sul quadrante.
:::

Il magnete di Stern e Gerlach è quella bilancia. L'inclinazione dell'atomo decide **quanto spesso** va in su, e la deviazione, quando accade, è sempre la stessa.

L'analogia ha due limiti.

- La farina pesa mezzo chilo anche senza bilancia. Per l'atomo inclinato, prima della misura, un valore lungo quell'asse manca.
- La farina si può ripesare. L'atomo, dopo la lettura, punta nella direzione della risposta: per la media servono atomi nuovi.

## L'esperimento guidato {#esperimento}

Uno strumento scrive $+1$ quando il qubit risponde lungo il suo asse, $-1$ quando risponde dalla parte opposta. Lo stato è a $60°$ dall'asse, sulla sfera di Bloch.

::: previsione Media campionaria di duecento letture
Quanto vale, più o meno, la media di duecento letture?
( ) $1$, perché lo stato è più vicino a $+1$.
(x) $0{,}5$
( ) $0{,}75$
( ) $0$
>>> esito
Il $75\%$ delle letture dà $+1$ e il $25\%$ dà $-1$: $0{,}75-0{,}25=0{,}5$. È il coseno di $60°$. Su duecento letture se ne contano circa $150$ e $50$, con qualche unità di scarto.
:::

::: laboratorio grandezze
{"vista":"letture","stato":60,"asse":0,"quante":200}
---
Gira l'asse dello strumento finché la deviazione prevista è zero: dove si trova? Poi portalo a $90°$ dallo stato. Aumenta le copie misurate: che cosa si avvicina alla media prevista, e che cosa resta uguale?
:::

Sull'asse compaiono sempre e soltanto due colonne. Cambia la loro altezza. La linea della media scorre nel vuoto fra le due.

## Il formalismo {#formalismo}

::: definizione Grandezza
Una **grandezza**, o osservabile, è una domanda completa con un numero reale scritto su ogni risposta: una base ortonormale $\ket{b_1},\ket{b_2},\dots$ e i valori $a_1,a_2,\dots$. Lo strumento risponde $a_k$ con probabilità $p_k=|\braket{b_k}\psi|^2$, e lascia il sistema in $\ket{b_k}$.
:::

::: lettura L'esperimento di Stern e Gerlach
{"w":440,"h":210,"items":[{"t":"rect","p":[16,88,62,44],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[47,115],"s":"forno","size":14.5,"c":"muted"},{"t":"line","p":[78,110,140,110],"c":"force","w":2.6},{"t":"rect","p":[140,54,96,30],"c":"force2","vuoto":true,"r":4,"parte":"m"},{"t":"rect","p":[140,136,96,30],"c":"force2","vuoto":true,"r":4,"parte":"m"},{"t":"text","p":[188,74],"s":"magnete","size":14.5,"c":"force2","parte":"m"},{"t":"arrow","p":[140,110,306,66],"c":"force","w":2.4,"parte":"d"},{"t":"arrow","p":[140,110,306,154],"c":"force","w":2.4,"parte":"d"},{"t":"line","p":[312,26,312,194],"c":"ax","w":3},{"t":"circle","p":[322,64,7],"c":"force","parte":"d"},{"t":"circle","p":[322,156,7],"c":"force","parte":"d"},{"t":"text","p":[334,69],"s":"+1","size":15,"c":"force","a":"start","parte":"d"},{"t":"text","p":[334,161],"s":"−1","size":15,"c":"force","a":"start","parte":"d"},{"t":"rect","p":[372,58,12,104],"c":"muted","r":5,"parte":"a"},{"t":"text","p":[378,184],"s":"atteso","size":14,"c":"muted","parte":"a"}]}
---
$$\parte{d}{a}\in\{+1,-1\},\qquad p_\pm=\frac{1\pm\cos\theta}2$$

[m] magnete : un campo più intenso da una parte, che spinge le calamite
[d] le due macchie : le sole posizioni trovate, qualunque fosse l'inclinazione
[a] striscia attesa : ciò che avrebbero disegnato calamite ordinarie
:::

Molti sistemi a due stati portano numeri diversi sulle stesse due risposte.

| grandezza | su $\ket0$ | su $\ket1$ |
|---|---|---|
| $Z$, la direzione | $+1$ | $-1$ |
| il bit | $0$ | $1$ |
| l'energia di un circuito | $0$ | $hf$ |
| il momento di uno spin | $+\tfrac\hbar2$ | $-\tfrac\hbar2$ |

Sono la stessa domanda con unità diverse: ogni riga si ottiene dalla prima con una moltiplicazione e una somma. Per esempio, il bit vale $\tfrac{1-Z}2$.

**Media e deviazione.** Di tante letture interessano due numeri.

$$\langle A\rangle=\sum_kp_k\,a_k,\qquad \Delta A=\sqrt{\sum_kp_k\,(a_k-\langle A\rangle)^2}.$$

La media dice dove sta il centro, la deviazione quanto le letture se ne allontanano. Sono le definizioni consuete della statistica; di quantistico c'è l'origine delle probabilità.

::: legge Media di una grandezza a due valori
Se i valori sono $+1$ e $-1$ e lo stato forma sulla sfera un angolo $\theta$ con l'asse,

$$\langle A\rangle=\cos\theta,\qquad \Delta A=\sin\theta.$$
:::

Quando $\theta=0$ la risposta è certa, e $\Delta A=0$. Quando $\theta=90°$ l'incertezza è massima. La media è la proiezione dello stato sull'asse: ciò che la fisica di prima pensava di leggere in un colpo solo.

Uno stato in cui $\Delta A=0$ si chiama **autostato** di $A$, e il valore che dà sempre è il suo **autovalore**. I nomi vengono dall'algebra lineare, e la prossima lezione spiega perché.

::: approfondimento Scoperta dello spin
Stern e Gerlach volevano mettere alla prova una regola dell'atomo di Bohr, e pensarono di averla confermata. L'argento, però, secondo quella regola avrebbe dovuto dare un numero diverso di macchie. Nel $1925$ George Uhlenbeck e Samuel Goudsmit proposero che ogni elettrone avesse un momento proprio, lo **spin**, con due soli valori lungo qualunque asse. Le due macchie erano la prima fotografia di un qubit.
:::

## Le dimostrazioni {#dimostrazione}

**La media è un coseno.** Con $p_\pm=\tfrac{1\pm\cos\theta}2$ si ha $\langle A\rangle=p_+-p_-=\cos\theta$. Poiché $a_k^2=1$ sempre, la media dei quadrati è $1$, e $(\Delta A)^2=\langle A^2\rangle-\langle A\rangle^2=1-\cos^2\theta=\sin^2\theta$. $\square$

**Due valori qualunque.** Se i valori sono $a>b$ e la media è $\mu$, allora $(\Delta A)^2=(a-\mu)(\mu-b)$. Infatti $p_a=\tfrac{\mu-b}{a-b}$ e $p_b=\tfrac{a-\mu}{a-b}$, quindi

$$p_a(a-\mu)^2+p_b(\mu-b)^2=\frac{(a-\mu)(\mu-b)\bigl[(a-\mu)+(\mu-b)\bigr]}{a-b}=(a-\mu)(\mu-b).\qquad\square$$

**Deviazione zero vuol dire autostato.** La somma $\sum_kp_k(a_k-\langle A\rangle)^2$ ha termini mai negativi. È zero solo se ogni risposta possibile ha lo stesso valore, cioè se lo strumento scrive sempre lo stesso numero. $\square$

## Esempi svolti {#esempi}

::: esempio Energia media di un qubit
Un circuito superconduttore ha due livelli separati da $hf$ con $f=5$ gigahertz. Il qubit è in $\tfrac{\sqrt3}2\ket0+\tfrac12\ket1$. Quali energie si leggono? Quanto valgono la media e la deviazione?

**Le letture.** $0$ nel $75\%$ dei casi, $hf=6{,}63\cdot10^{-34}\cdot5\cdot10^9\approx 3{,}3\cdot10^{-24}$ joule nel $25\%$.

**La media.** $0{,}25\,hf$. **La deviazione.** $\sqrt{0{,}75\cdot0{,}25}\,hf\approx 0{,}43\,hf$, più grande della media.

**La lettura.** Chi legge $hf$ ne trova il quadruplo della media. L'energia in più viene dallo strumento, che con il qubit scambia energia a ogni misura.
:::

::: esempio Numero di letture per una precisione assegnata
Con lo stato a $60°$ si vuole la media di $Z$ con errore tipico $0{,}01$. Quante copie servono? E con lo stato a $5°$?

**La regola.** L'errore della media di $n$ letture è $\tfrac{\Delta A}{\sqrt n}$, quindi $n=\tfrac{(\Delta A)^2}{\varepsilon^2}$.

**A $60°$.** $(\Delta A)^2=\sin^260°=0{,}75$: $7500$ copie.

**A $5°$.** $\sin^25°\approx0{,}0076$: ne bastano $76$. Vicino a un autostato le letture sono quasi tutte uguali.
:::

::: esempio Strumento con valori arbitrari
Uno strumento scrive $5$ o $-1$, e il suo asse sta a $20°$ dallo stato, sulla sfera. Quali sono media e deviazione?

**Le probabilità.** $\tfrac{1+\cos20°}2\approx 0{,}970$ e $0{,}030$.

**La media.** Il centro dei due valori è $2$ e la metà della distanza $3$: $2+3\cos20°\approx 4{,}82$.

**La deviazione.** $3\sin20°\approx 1{,}03$. Con l'altra formula: $\sqrt{(5-4{,}82)(4{,}82+1)}\approx1{,}02$, a meno degli arrotondamenti.
:::

```python La media che si avvicina
from math import cos, pi, sin, sqrt
from random import Random

valori, angolo = (1, -1), 60 * pi / 180
p = (1 + cos(angolo)) / 2
r = Random(3)

print("letture    media  errore tipico")
for n in (10, 100, 1000, 100000):
    x = [valori[0] if r.random() < p else valori[1] for _ in range(n)]
    print(f"{n:7} {sum(x) / n:8.3f} {sin(angolo) / sqrt(n):14.3f}   {sorted(set(x))}")
>>> uscita
letture    media  errore tipico
     10    0.800          0.274   [-1, 1]
    100    0.380          0.087   [-1, 1]
   1000    0.510          0.027   [-1, 1]
 100000    0.503          0.003   [-1, 1]
```

L'ultima colonna elenca i valori comparsi: due, con dieci letture come con centomila. La media converge a $0{,}5$ al ritmo di uno su radice di $n$.

## Gli errori tipici {#errori}

::: errore Media scambiata per un valore
Dire che $Z$ vale $0{,}5$ è comodo e fuorviante. Nessuna lettura dà $0{,}5$, e un conto che la usasse come valore di un singolo atomo sbaglierebbe tutto: per esempio $Z^2$ vale sempre $1$, mentre $0{,}5^2=0{,}25$.
:::

::: errore Deviazione attribuita allo strumento
$\Delta A$ resta anche con uno strumento perfetto. Un difetto dello strumento si aggiunge, e si riconosce misurando un autostato: lì la dispersione dovrebbe essere zero.
:::

::: errore Letture ripetute contate come copie
Rileggere cento volte lo stesso qubit dà cento volte lo stesso numero, con deviazione zero. La media di quelle letture è la prima risposta, ripetuta.
:::

## Esercizi {#esercizi}

::: esercizio Media per uno stato a 120 gradi [base]
Uno stato è a $120°$ dall'asse. Con quale probabilità si legge $+1$? Quanto valgono media e deviazione?
>>> soluzione
**La probabilità.** $\tfrac{1+\cos120°}2=\tfrac14$.
---
**La media** è $\cos120°=-0{,}5$, la deviazione $\sin120°\approx 0{,}866$, la stessa di $60°$.
:::

::: esercizio Stima dell'angolo dai conteggi [base]
Su $1000$ letture $+1$ è comparso $640$ volte. Stima la media, l'angolo sulla sfera e l'errore tipico della media.
>>> soluzione
**La media.** $0{,}64-0{,}36=0{,}28$.
---
**L'angolo.** $\arccos0{,}28\approx 73{,}7°$.
---
**L'errore.** $\Delta A=\sqrt{1-0{,}28^2}=0{,}96$, e $\tfrac{0{,}96}{\sqrt{1000}}\approx 0{,}03$.
:::

::: esercizio Numero di uni in un registro [medio]
Dieci qubit indipendenti sono tutti a $60°$ da $\ket0$. La grandezza «numero di uno» è la somma dei dieci bit. Quali valori può assumere? Quanto valgono media e deviazione?
>>> soluzione
**I valori.** Gli interi da $0$ a $10$.
---
**La media.** Ogni bit vale $1$ con probabilità $0{,}25$: $10\cdot0{,}25=2{,}5$.
---
**La deviazione.** Le varianze di qubit indipendenti si sommano: $\sqrt{10\cdot0{,}25\cdot0{,}75}\approx 1{,}37$.
:::

::: esercizio Massimo della deviazione tipica [medio]
Uno strumento scrive $a$ o $b$, con $a>b$. Per quale media la deviazione è più grande, e quanto vale? Applica il risultato a $a=5$ e $b=-1$.
>>> soluzione
**Il massimo.** $(a-\mu)(\mu-b)$ è una parabola in $\mu$ con zeri in $a$ e $b$: è massima in mezzo, $\mu=\tfrac{a+b}2$.
---
**Il valore.** $\Delta A=\tfrac{a-b}2$. Con $5$ e $-1$: media $2$, deviazione $3$.
:::

::: esercizio Sorgenti diverse con la stessa media [avanzato]
Due sorgenti danno entrambe media zero per $Z$. La prima emette sempre $\ket+$. La seconda lancia una moneta ed emette $\ket0$ o $\ket1$. Mostra che le letture di $Z$ hanno la stessa media e la stessa deviazione. Quale altra grandezza le separa, e con quali medie?
>>> soluzione
**$Z$.** In entrambi i casi $+1$ e $-1$ sono ugualmente probabili: media $0$, deviazione $1$.
---
**$X$**, che scrive $+1$ su $\ket+$ e $-1$ su $\ket-$. Sulla prima sorgente è sempre $+1$: media $1$, deviazione $0$.
---
**Sulla seconda** sia $\ket0$ sia $\ket1$ stanno a $90°$ dall'asse $x$: media $0$, deviazione $1$. Una grandezza sola descrive uno stato in modo incompleto.
:::

## Hai capito? {#domande}

::: domanda Letture possibili e media
Uno strumento ha valori $+1$ e $-1$, e la media prevista è $0{,}2$. In una lettura può comparire $0{,}2$?
( ) Sì, è il valore più probabile. | Ha probabilità zero.
( ) Sì, ma solo con uno strumento preciso. | La precisione non aggiunge risposte possibili.
(x) No: compaiono solo $+1$, nel $60\%$ dei casi, e $-1$. | La media nasce dopo, sommando.
:::

::: domanda Rotazione dell'asse di misura
Si ruota il magnete di Stern e Gerlach di $90°$. Quante macchie si vedono, con gli stessi atomi usciti dal forno?
( ) Quattro. | Le due risposte precedenti non sono state chieste.
(x) Ancora due, allineate lungo il nuovo asse. | Due è il numero di risposte per qualunque asse.
( ) Una sola, al centro. | Vorrebbe dire una media letta in un colpo solo.
:::

::: domanda Significato di una deviazione nulla
Mille copie danno tutte la stessa lettura $-1$. Che cosa si conclude sullo stato, rispetto a quell'asse?
(x) Che è, a meno di errori piccolissimi, l'autostato di valore $-1$. | Una deviazione zero caratterizza gli autostati.
( ) Che la media è zero. | La media è $-1$.
( ) Che lo strumento è guasto. | Su un autostato è il comportamento giusto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una grandezza è una base con un numero reale su ogni risposta.
- Le letture sono sempre uno di quei numeri; la media è un'altra cosa.
- Con valori $\pm1$ la media è $\cos\theta$ e la deviazione $\sin\theta$.
- Deviazione zero significa autostato: la risposta è certa.
- L'errore della media di $n$ letture è $\tfrac{\Delta A}{\sqrt n}$.
:::

**Prima di questa lezione**: [La regola di Born](unit:misura-e-regola-di-born-2); [Varianza e principali leggi discrete](unit:variabili-discrete-2).

**Dopo questa lezione**: [Matrici associate alle grandezze](unit:osservabili-e-autovalori-2).

**Per approfondire**: J. J. Sakurai, *Meccanica quantistica moderna*, sezione 1.1; R. Feynman, *La fisica di Feynman*, volume III, capitolo 5; B. Friedrich, D. Herschbach, «Stern and Gerlach: How a Bad Cigar Helped Reorient Atomic Physics», 2003.
