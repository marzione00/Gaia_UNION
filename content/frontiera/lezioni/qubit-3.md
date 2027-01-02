---
unit: qubit-3
titolo: Misura lungo un asse
sottotitolo: Prevedere ogni risultato con proiezioni e rotazioni
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Identificazione di tre sorgenti
Tre scatole emettono un qubit ogni volta che si preme un pulsante. La prima emette sempre $\ket{+}$, la seconda sempre $\ket{-}$. La terza lancia una moneta ed emette $\ket{0}$ oppure $\ket{1}$. Chi misura nella base computazionale ottiene da tutte e tre metà $0$ e metà $1$. Le etichette si sono staccate: come si riconoscono le scatole?
:::

La misura abituale pone a tutti i qubit la stessa domanda, e a quella domanda le tre scatole rispondono nello stesso modo. Premere il pulsante altre mille volte serve a poco. Bisogna cambiare domanda.

Sulla sfera degli stati cambiare domanda significa cambiare asse. Questa lezione insegna a prevedere il risultato di una misura lungo un asse qualunque, e a seguire le porte come rotazioni. Con questi due strumenti ogni circuito su un qubit si risolve con un disegno e poche righe di conto.

## L'idea in parole {#idea}

::: idea Una domanda ha due risposte e un asse
Misurare un qubit significa scegliere un diametro della sfera. I due estremi sono le due risposte possibili. Quanto più lo stato è vicino a un estremo, tanto più probabile è quella risposta. Dopo la misura lo stato **è** l'estremo che è uscito.
:::

Si può pensare all'ombra di un'asta su un righello. L'asta è lo stato, il righello è l'asse scelto. Se l'asta è parallela al righello l'ombra è lunga quanto l'asta, e la risposta è sicura. Se è perpendicolare l'ombra si riduce a un punto, e le due risposte sono ugualmente probabili. In tutti i casi intermedi la lunghezza dell'ombra misura lo sbilanciamento.

L'analogia ha due limiti.

- L'ombra si vede tutta in una volta. Una misura restituisce soltanto uno dei due estremi, e la lunghezza dell'ombra si ricostruisce ripetendo l'esperimento molte volte.
- L'asta resta dov'è quando si guarda la sua ombra. Lo stato salta su uno dei due estremi, e la direzione che aveva prima è perduta.

## L'esperimento guidato {#esperimento}

Lo stato iniziale del laboratorio ha $\theta=60°$ e $\varphi=0°$. Una misura lungo $z$ darebbe $\ket{0}$ con probabilità del $75\%$.

::: previsione Misure successive lungo assi diversi
Si misura prima lungo $x$, poi lungo $z$. Con quale probabilità la seconda misura dà $\ket{0}$?
( ) $75\%$, come se la prima misura non ci fosse stata.
( ) $93{,}3\%$
(x) $50\%$
( ) $25\%$
>>> esito
La prima misura porta lo stato in $\ket{+}$, con probabilità del $93{,}3\%$, oppure in $\ket{-}$. Entrambi stanno sull'equatore, dove la misura lungo $z$ dà metà e metà. La seconda risposta dipende soltanto da dove la prima misura ha lasciato lo stato, e l'inclinazione di $60°$ è dimenticata.
:::

::: laboratorio bloch
{"theta":60,"phi":0}
---
Premi «Misura lungo x», poi più volte «Misura lungo z»: che cosa succede dopo la prima delle misure lungo $z$? Usa «Prepara di nuovo lo stato» e ripeti la prova alcune volte, scambiando l'ordine delle due misure.
:::

Scambiando l'ordine le frequenze cambiano. Misurando prima lungo $z$ e poi lungo $x$, la seconda misura dà metà e metà, mentre da sola avrebbe dato $\ket{+}$ nel $93{,}3\%$ dei casi. Due domande su assi diversi si disturbano a vicenda, e l'ordine in cui si pongono fa parte dell'esperimento. Con gli oggetti di ogni giorno l'ordine è indifferente: si può misurare prima il peso di un libro e poi la sua lunghezza, o il contrario.

## Il formalismo {#formalismo}

Un asse si indica con un vettore $\vers{m}$ di lunghezza $1$, e lo stato con il suo punto sulla sfera, il vettore $\vers{n}$. I due risultati si chiamano «più», l'estremo dalla parte di $\vers{m}$, e «meno», l'estremo opposto.

::: lettura La regola della proiezione
{"w":400,"h":290,"items":[{"t":"circle","p":[200,146,110],"c":"body"},{"t":"line","p":[200,256,200,146],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[200,146,200,36],"c":"accent","w":2.6,"parte":"m"},{"t":"text","p":[180,58],"s":"m","size":20,"i":true,"b":true,"c":"accent","parte":"m"},{"t":"arrow","p":[200,146,286.7,78.3],"c":"force","w":3.4,"parte":"n"},{"t":"text","p":[304.7,80.3],"s":"n","size":20,"i":true,"b":true,"c":"force","parte":"n"},{"t":"line","p":[286.7,78.3,200,78.3],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[200,146,200,78.3],"c":"force3","w":5,"parte":"p"},{"t":"text","p":[166,117.1],"s":"n · m","size":17,"i":true,"c":"force3","parte":"p"},{"t":"text","p":[200,24],"s":"esito +","size":14,"c":"muted"},{"t":"text","p":[200,278],"s":"esito −","size":14,"c":"muted"}]}
---
$$p_{\pm}=\frac{1\pm\parte{p}{\parte{n}{\vers{n}}\cdot\parte{m}{\vers{m}}}}{2}$$

La figura mostra il piano che contiene lo stato e l'asse. Le coordinate di $\vers{n}$ sono $(\sin\theta\cos\varphi,\;\sin\theta\sin\varphi,\;\cos\theta)$.
[n] $\vers{n}$ : il punto dello stato sulla sfera
[m] $\vers{m}$ : l'asse della misura, un vettore di lunghezza $1$
[p] $\vers{n}\cdot\vers{m}$ : la proiezione dello stato sull'asse, cioè il coseno dell'angolo che formano, fra $-1$ e $1$
:::

Le tre misure più usate corrispondono ai tre assi della sfera.

| Asse | Risultato «più» | Risultato «meno» | Probabilità del «più» |
|---|---|---|---|
| $z$ | $\ket{0}$ | $\ket{1}$ | $\tfrac{1+z}{2}$ |
| $x$ | $\ket{+}$ | $\ket{-}$ | $\tfrac{1+x}{2}$ |
| $y$ | $\ket{i}$ | $\ket{-i}$ | $\tfrac{1+y}{2}$ |

**Le porte sono rotazioni.** Ogni porta su un qubit ruota la sfera attorno a un asse. Conviene ricordare l'effetto sulle coordinate.

| Porta | Asse | Angolo | $(x,y,z)$ diventa |
|---|---|---|---|
| $X$ | $x$ | $180°$ | $(x,-y,-z)$ |
| $Y$ | $y$ | $180°$ | $(-x,y,-z)$ |
| $Z$ | $z$ | $180°$ | $(-x,-y,z)$ |
| $H$ | bisettrice fra $x$ e $z$ | $180°$ | $(z,-y,x)$ |
| $S$ | $z$ | $90°$ | $(-y,x,z)$ |
| $T$ | $z$ | $45°$ | $\left(\tfrac{x-y}{\sqrt2},\tfrac{x+y}{\sqrt2},z\right)$ |

La ragione è nella lezione precedente. Una porta conserva i prodotti interni fra gli stati, quindi conserva le probabilità e gli angoli sulla sfera: è un movimento rigido. Ogni rotazione lascia fermi due punti opposti, gli estremi del suo asse, che sono gli autovettori della matrice. Per $Z$, $S$ e $T$ sono $\ket{0}$ e $\ket{1}$; per $X$ sono $\ket{+}$ e $\ket{-}$; per $H$ si trovano a metà strada fra l'asse $z$ e l'asse $x$.

**Misurare lungo $x$ con uno strumento che misura lungo $z$.** Molti dispositivi sanno distinguere soltanto $\ket{0}$ da $\ket{1}$. Il rimedio consiste nel ruotare lo stato prima della misura, in modo che l'asse desiderato finisca su $z$. La porta $H$ scambia $x$ con $z$: applicare $H$ e misurare lungo $z$ equivale a misurare lungo $x$, dove $0$ significa $\ket{+}$ e $1$ significa $\ket{-}$.

::: metodo Calcolo del risultato di un circuito a un qubit
1. Si scrive il punto di partenza, di solito $(0,0,1)$.
2. Si applicano le porte nell'ordine del circuito, da sinistra a destra, aggiornando le coordinate.
3. Si sceglie l'asse della misura e si legge la proiezione.
4. La probabilità del «più» è metà di uno più la proiezione. Dopo la misura lo stato è l'estremo ottenuto.
:::

Una previsione si controlla con le frequenze. Ripetendo la prova $N$ volte su qubit preparati allo stesso modo, la frequenza del «più» si discosta dalla probabilità $p$ in media di circa $\sqrt{p(1-p)/N}$. Con $p=0{,}75$ e mille prove lo scarto tipico è $0{,}014$: ci si aspetta un numero di «più» fra $710$ e $790$ quasi sempre. Per un errore dieci volte minore servono cento volte più prove.

## La dimostrazione {#dimostrazione}

::: legge Regola della proiezione
Se lo stato ha punto $\vers{n}$ e si misura lungo $\vers{m}$, la probabilità del risultato «più» è $\tfrac12(1+\vers{n}\cdot\vers{m})$.
:::

**Dimostrazione.** Siano $\theta,\varphi$ gli angoli di $\vers{n}$ e $\theta',\varphi'$ quelli di $\vers{m}$. Il risultato «più» è lo stato $\ket{m}=\cos\tfrac{\theta'}{2}\ket{0}+e^{i\varphi'}\sin\tfrac{\theta'}{2}\ket{1}$. Con $\Delta=\varphi-\varphi'$ il prodotto interno vale

$$\braket{m}{\psi}=\cos\tfrac{\theta'}{2}\cos\tfrac{\theta}{2}+e^{i\Delta}\sin\tfrac{\theta'}{2}\sin\tfrac{\theta}{2}.$$

Il quadrato del modulo di $a+e^{i\Delta}b$, con $a$ e $b$ reali, è $a^2+b^2+2ab\cos\Delta$. I tre termini si semplificano con le formule $\cos^2\tfrac{\theta}{2}=\tfrac{1+\cos\theta}{2}$, $\sin^2\tfrac{\theta}{2}=\tfrac{1-\cos\theta}{2}$ e $2\sin\tfrac{\theta}{2}\cos\tfrac{\theta}{2}=\sin\theta$:

$$a^2+b^2=\tfrac14\left[(1+\cos\theta')(1+\cos\theta)+(1-\cos\theta')(1-\cos\theta)\right]=\tfrac12(1+\cos\theta\cos\theta'),$$

$$2ab\cos\Delta=\tfrac12\sin\theta\sin\theta'\cos(\varphi-\varphi').$$

La somma è $\tfrac12\left[1+\cos\theta\cos\theta'+\sin\theta\sin\theta'\cos(\varphi-\varphi')\right]$. L'espressione fra parentesi, tolto l'$1$, è il prodotto scalare delle coordinate di $\vers{n}$ e $\vers{m}$. $\square$

Lungo $z$ si ha $\theta'=0$, e si ritrova $\tfrac{1+\cos\theta}{2}=\cos^2\tfrac{\theta}{2}=|\alpha|^2$.

::: approfondimento Misura e autovalori
La misura lungo $z$ si rappresenta con la matrice $Z$, che ha autovettori $\ket{0}$ e $\ket{1}$ con autovalori $+1$ e $-1$. Gli autovettori sono gli stati con risposta sicura, gli autovalori sono i numeri scritti sullo strumento. Il valore medio delle letture è $\bra{\psi}Z\ket{\psi}=p_+-p_-$, cioè la coordinata $z$ del punto. Lo stesso vale per $X$ e $Y$ con le altre due coordinate. Il significato geometrico degli autovettori è nella lezione [Autovettori e autovalori](unit:autovalori-1).
:::

## Esempi svolti {#esempi}

::: esempio Scelta dell'asse per distinguere le sorgenti
Applicare il metodo al problema iniziale.

**La scelta dell'asse.** Le prime due scatole emettono stati opposti lungo $x$: si misura lungo $x$.

**Le previsioni.** La prima ha proiezione $1$: risultato «più» sempre. La seconda ha proiezione $-1$: «meno» sempre. La terza emette $\ket{0}$ o $\ket{1}$, entrambi con $x=0$: metà e metà in tutti e due i casi.

**Quante prove.** Appena una scatola dà entrambi i risultati, è la terza. Se dà dieci volte lo stesso, è quasi certamente una delle prime due: la terza ci riuscirebbe con probabilità $2\cdot\left(\tfrac12\right)^{10}\approx 0{,}002$.

**L'insegnamento.** Uno stato in sovrapposizione è ben diverso da una mescolanza casuale. Per il primo esiste sempre una misura con risposta sicura. Per la mescolanza della terza scatola ogni asse dà metà e metà.
:::

::: esempio Evoluzione lungo un circuito
Calcolare la probabilità di ottenere $0$ dopo $H$, $T$, $H$, partendo da $\ket{0}$.

| Passo | Punto |
|---|---|
| inizio | $(0,0,1)$ |
| dopo $H$ | $(1,0,0)$ |
| dopo $T$ | $\left(\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2},0\right)$ |
| dopo $H$ | $\left(0,-\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2}\right)$ |

**La misura lungo $z$.** $p_0=\tfrac12\left(1+\tfrac{1}{\sqrt2}\right)\approx 0{,}854$.

**Il confronto.** È la formula $\tfrac{1+\cos\varphi}{2}$ della prima lezione, con $\varphi=45°$. Qui si è ottenuta senza scrivere alcuna ampiezza complessa.
:::

::: esempio Confronto fra matrici e rotazioni
Il programma prende mille stati casuali, applica ogni porta con la sua matrice e controlla che il punto si sposti come dice la tabella.

```python Ogni porta è una rotazione
from math import sqrt
import random

r = 1 / sqrt(2)
porte = {
    "X": ((0, 1), (1, 0)), "Y": ((0, -1j), (1j, 0)), "Z": ((1, 0), (0, -1)),
    "H": ((r, r), (r, -r)), "S": ((1, 0), (0, 1j)), "T": ((1, 0), (0, r + 1j * r)),
}
tabella = {
    "X": lambda x, y, z: (x, -y, -z), "Y": lambda x, y, z: (-x, y, -z),
    "Z": lambda x, y, z: (-x, -y, z), "H": lambda x, y, z: (z, -y, x),
    "S": lambda x, y, z: (-y, x, z), "T": lambda x, y, z: (r * (x - y), r * (x + y), z),
}

def punto(a, b):
    p = complex(a).conjugate() * b
    return 2 * p.real, 2 * p.imag, abs(a) ** 2 - abs(b) ** 2

caso, scarto = random.Random(3), {}
for _ in range(1000):
    a, b = (complex(caso.gauss(0, 1), caso.gauss(0, 1)) for _ in range(2))
    n = sqrt(abs(a) ** 2 + abs(b) ** 2)
    a, b = a / n, b / n
    for nome, ((p, q), (s, t)) in porte.items():
        prima, dopo = tabella[nome](*punto(a, b)), punto(p * a + q * b, s * a + t * b)
        scarto[nome] = max(scarto.get(nome, 0), *(abs(u - v) for u, v in zip(prima, dopo)))
print({nome: s < 1e-12 for nome, s in scarto.items()})
>>> uscita
{'X': True, 'Y': True, 'Z': True, 'H': True, 'S': True, 'T': True}
```
:::

## Gli errori tipici {#errori}

::: errore Ordine inverso delle porte nelle formule
Nel disegno di un circuito il tempo scorre da sinistra a destra. Nelle formule la prima porta applicata è la più vicina al ket, cioè la più a destra: il circuito «$H$, poi $T$» si scrive $TH\ket{\psi}$. I due ordini danno in genere risultati diversi: da $\ket{0}$, $H$ poi $T$ porta sull'equatore a $45°$, mentre $T$ poi $H$ porta in $\ket{+}$.
:::

::: errore Casualità attribuita alla porta di Hadamard
La porta $H$ è una rotazione precisa e reversibile: applicata due volte riporta al punto di partenza. Il caso entra soltanto con la misura. Dopo $H\ket{0}$ lo stato è completamente noto.
:::

::: errore Valore preesistente alla misura
Con le misure $z$, $x$, $z$ di fila la terza può contraddire la prima, benché fra le due il qubit sia rimasto isolato. La misura lungo $x$ ha creato una situazione nuova. Le risposte lungo assi perpendicolari non sono valori nascosti che si leggono uno dopo l'altro.
:::

## Esercizi {#esercizi}

::: esercizio Probabilità lungo due assi [base]
Uno stato ha $\theta=120°$ e $\varphi=0°$. Calcola la probabilità del «più» lungo $z$, lungo $x$ e lungo $y$.
>>> soluzione
**Le coordinate.** $z=\cos 120°=-\tfrac12$, $x=\sin 120°=\tfrac{\sqrt3}{2}\approx 0{,}866$, $y=0$.
---
**Lungo $z$.** $\tfrac{1-1/2}{2}=\tfrac14$.
---
**Lungo $x$.** $\tfrac{1+0{,}866}{2}\approx 0{,}933$.
---
**Lungo $y$.** $\tfrac12$: lo stato è perpendicolare a quell'asse.
:::

::: esercizio Azione delle porte sugli stati cardinali [base]
Usa la tabella delle porte per trovare $X\ket{i}$, $H\ket{i}$ e $S\ket{-}$, a meno di una fase globale.
>>> soluzione
**$X\ket{i}$.** Il punto $(0,1,0)$ diventa $(0,-1,0)$: è $\ket{-i}$.
---
**$H\ket{i}$.** $(0,1,0)$ diventa $(0,-1,0)$: di nuovo $\ket{-i}$.
---
**$S\ket{-}$.** $(-1,0,0)$ diventa $(0,-1,0)$: ancora $\ket{-i}$.
---
**L'osservazione.** Rotazioni diverse possono portare punti diversi nello stesso luogo. Una porta si riconosce dall'effetto su più stati.
:::

::: esercizio Misura lungo l'asse $y$ [medio]
Uno strumento distingue soltanto $\ket{0}$ da $\ket{1}$. Verifica che applicando prima $S^\dagger$, la rotazione di $-90°$ attorno a $z$, e poi $H$ si ottiene una misura lungo $y$.
>>> soluzione
**Lo stato $\ket{i}$.** Il punto $(0,1,0)$, ruotato di $-90°$ attorno a $z$, va in $(1,0,0)$, cioè $\ket{+}$. Con $H$ va in $(0,0,1)$, cioè $\ket{0}$.
---
**Lo stato $\ket{-i}$.** $(0,-1,0)$ va in $(-1,0,0)$, poi in $(0,0,-1)$, cioè $\ket{1}$.
---
**Uno stato qualunque.** $S^\dagger$ manda $(x,y,z)$ in $(y,-x,z)$; $H$ lo manda in $(z,x,y)$. La nuova altezza è la vecchia $y$.
---
**La conclusione.** La probabilità di leggere $0$ è $\tfrac{1+y}{2}$, quella del risultato «più» lungo $y$.
:::

::: esercizio Coniugazione con la porta di Hadamard [medio]
Dimostra con le coordinate che $H$, $Z$, $H$ equivale a $X$, e che $H$, $X$, $H$ equivale a $Z$. Che cosa si ricava per $H$, $Y$, $H$?
>>> soluzione
**Il primo circuito.** $(x,y,z)\to(z,-y,x)\to(-z,y,x)\to(x,-y,-z)$. È l'effetto di $X$.
---
**Il secondo.** $(x,y,z)\to(z,-y,x)\to(z,y,-x)\to(-x,-y,z)$. È l'effetto di $Z$.
---
**Il terzo.** $(x,y,z)\to(z,-y,x)\to(-z,-y,-x)\to(-x,y,-z)$. È l'effetto di $Y$: la rotazione è la stessa, e nelle matrici compare soltanto un segno globale, $HYH=-Y$.
---
**La regola.** Fra due $H$ gli assi $x$ e $z$ si scambiano i ruoli.
:::

::: esercizio Trascinamento di uno stato con misure ripetute [avanzato]
Si parte da $\ket{0}$ e si vuole arrivare in $\ket{1}$ usando soltanto misure. Si fanno $n$ misure lungo assi inclinati di $\tfrac{180°}{n}$, $2\cdot\tfrac{180°}{n}$ e così via, fino a $180°$. Il tentativo riesce se tutte danno «più». Calcola la probabilità per $n=1,2,3$ e per $n=90$.
>>> soluzione
**Una misura.** Se la precedente ha dato «più», lo stato forma con il nuovo asse un angolo di $\tfrac{180°}{n}$. La probabilità è $\tfrac12\left(1+\cos\tfrac{180°}{n}\right)=\cos^2\tfrac{90°}{n}$.
---
**Tutte insieme.** $P_n=\left(\cos\tfrac{90°}{n}\right)^{2n}$.
---
**I valori.** $P_1=\cos^2 90°=0$. $P_2=\left(\tfrac12\right)^2=\tfrac14$. $P_3=\left(\tfrac34\right)^3=\tfrac{27}{64}\approx 0{,}42$. $P_{90}=(\cos 1°)^{180}\approx 0{,}973$.
---
**Il significato.** Una misura sola lungo l'asse finale fallisce sempre. Molte misure ravvicinate trascinano lo stato quasi con certezza. Per la stessa ragione misurare di continuo lungo un asse fisso trattiene uno stato che tenderebbe ad allontanarsene.
:::

## Hai capito? {#domande}

::: domanda Ripetizione immediata di una misura
Una misura lungo $x$ ha dato «più». La si ripete subito. Che cosa si ottiene?
( ) «Più» o «meno» con la stessa probabilità. | Varrebbe per un asse perpendicolare. Lungo $x$ lo stato è ora $\ket{+}$, con proiezione $1$.
(x) Sicuramente «più». | La prima misura ha lasciato lo stato in $\ket{+}$, che sta sull'asse stesso.
( ) Dipende dallo stato che c'era prima della prima misura. | Quello stato è stato sostituito: la seconda misura vede soltanto $\ket{+}$.
:::

::: domanda Porta diagonale prima della misura
Un circuito termina con una porta $T$, seguita dalla misura lungo $z$. Che cosa cambia se si toglie la $T$?
(x) Nulla. | $T$ ruota attorno a $z$ e conserva l'altezza del punto, che decide le probabilità.
( ) Le probabilità cambiano di un fattore $\tfrac{1}{\sqrt2}$. | Quel fattore riguarda le coordinate $x$ e $y$, estranee a una misura lungo $z$.
( ) Il risultato diventa sicuro. | Le probabilità restano quelle di prima, qualunque esse siano.
:::

::: domanda Sovrapposizione e miscela statistica
Che cosa distingue un qubit nello stato $\ket{+}$ da uno che è $\ket{0}$ oppure $\ket{1}$ a caso?
( ) Nulla: entrambi danno metà e metà. | Lo fanno lungo $z$. Lungo $x$ il primo dà sempre «più».
( ) Il primo cambia valore di continuo fino alla misura. | Lo stato $\ket{+}$ è fermo e ben definito.
(x) Per il primo esiste una misura con risposta sicura. | Lungo $x$ la proiezione è $1$. Per la mescolanza ogni asse dà metà e metà.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una misura sceglie un asse; i due estremi sono i risultati possibili e lo stato finisce su uno dei due.
- La probabilità del «più» è $\tfrac12(1+\vers{n}\cdot\vers{m})$: metà di uno più la proiezione.
- Le porte su un qubit sono rotazioni della sfera, e l'ordine in cui si applicano conta.
- Per misurare lungo $x$ si applica $H$ prima della misura abituale; per misurare lungo $y$ si applicano $S^\dagger$ e $H$.
- Una sovrapposizione è uno stato preciso, con almeno una domanda a cui risponde con certezza.
:::

**Prima di questa lezione**: [Sfera di Bloch](unit:qubit-2).

**Dopo questa lezione**: [Interferometria di fase](unit:qubit-4), con orologi atomici, polarizzazione e ricostruzione di uno stato; [La porta di misura](unit:misura-e-regola-di-born-1), per misurare un qubit solo di un registro.

**Per approfondire**: N. D. Mermin, *Quantum Computer Science: An Introduction*, capitolo 1; M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezioni 1.3 e 4.2.
