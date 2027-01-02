---
unit: deutsch-jozsa-e-bernstein-vazirani-2
titolo: Algoritmo di Deutsch-Jozsa
sottotitolo: Che cosa fanno molte H insieme, e una certezza con una domanda sola
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Certezza sul tipo di una funzione
Una funzione $f$ prende $20$ bit e restituisce $0$ o $1$. Ti garantiscono che appartiene a uno di due tipi: vale lo stesso per tutti gli ingressi, oppure vale $0$ esattamente per metà e $1$ per l'altra metà. Chiedi il valore in $500\,000$ ingressi, e trovi sempre $0$. Puoi concludere che è costante?
:::

Con certezza, no. Gli ingressi sono $2^{20}=1\,048\,576$, e la metà è $524\,288$: tutti gli $0$ visti finora potrebbero stare in quella metà. Serve una domanda in più della metà, cioè $524\,289$, per escludere ogni dubbio. L'algoritmo di Deutsch e Jozsa, del 1992, ne usa una.

## L'idea in parole {#idea}

::: idea Mille persone su una pedana
Mille persone stanno su una pedana appoggiata al centro. Se tutte si spostano di un passo dalla stessa parte la pedana si inclina con violenza. Se metà va a destra e metà a sinistra resta in equilibrio perfetto. Per sapere quale dei due casi si è verificato basta guardare la pedana, senza seguire nessuno.
:::

I passi sono i segni $(-1)^{f(x)}$, la pedana è l'ampiezza di una sola configurazione, quella con tutti zeri. Se i segni sono concordi l'ampiezza vale $\pm1$; se si pareggiano vale esattamente zero.

L'analogia ha due limiti.

- Una pedana quasi in equilibrio si inclina poco, e lo si vede. Un'ampiezza piccola si manifesta soltanto come un risultato raro.
- Sulla pedana ci sono mille persone. Qui i segni sono $2^n$, e li portano $n$ qubit.

## L'esperimento guidato {#esperimento}

Il laboratorio ha tre qubit di ingresso e quindi otto valori di $f$. In alto si scelgono i valori toccando le caselle, sotto si vede che cosa si legge alla fine, con la sua probabilità.

::: previsione Funzione con un solo valore unitario
Questa $f$ vale $1$ in un ingresso solo degli otto, quindi non mantiene la promessa. Con quale probabilità si legge $000$?
( ) Zero, perché $f$ è diversa da una costante.
( ) $\tfrac78$, cioè la quota degli zeri.
(x) $\tfrac9{16}$.
( ) Uno, perché $f$ è quasi costante.
>>> esito
Sette segni sono $+$ e uno è $-$: la media vale $\tfrac{7-1}8=\tfrac34$, e la probabilità è il suo quadrato, $\tfrac9{16}$. Una lettura diversa da $000$ smaschera la funzione, e può richiedere qualche tentativo.
:::

::: laboratorio oracolo
{"vista":"jozsa","valori":[0,1,1,0,1,0,0,1]}
---
Parti dalla funzione proposta, che è divisa a metà: si legge sempre la stessa terna? Trova un'altra funzione divisa a metà che dia più letture possibili. Poi prova con due, tre e quattro valori a $1$ e segui la probabilità di $000$.
:::

La casella $000$ sente soltanto **quanti** segni sono negativi. Le altre sette caselle sentono anche **dove** sono.

## Il formalismo {#formalismo}

Una $H$ su un qubit porta $\ket x$ in $\tfrac1{\sqrt2}\bigl(\ket0+(-1)^x\ket1\bigr)$, cioè dà il segno meno alla sola coppia in cui si parte da $1$ e si arriva a $1$. Con $n$ qubit i segni si moltiplicano, uno per filo.

::: definizione Prodotto scalare modulo $2$
Per due stringhe di $n$ bit, $x\cdot y=x_{n-1}y_{n-1}\oplus\dots\oplus x_0y_0$. Vale $0$ se i posti in cui entrambe hanno un $1$ sono in numero pari, $1$ se sono in numero dispari.
:::

Per esempio $110\cdot011=1$, perché soltanto il posto centrale è acceso in entrambe. Con questa scrittura una $H$ per filo si riassume in una formula:

$$H^{\otimes n}\ket x=\frac1{\sqrt{2^n}}\sum_y(-1)^{x\cdot y}\ket y.$$

Il circuito di Deutsch e Jozsa è quello della [lezione precedente](unit:deutsch-jozsa-e-bernstein-vazirani-1), con $n$ fili di ingresso al posto di uno: $H$ su tutti, la scatola una volta, $H$ su tutti, lettura.

::: lettura La somma dei segni
{"w":440,"h":164,"items":[{"t":"text","p":[16,18],"s":"costante","size":14.5,"c":"force","a":"start","parte":"c"},{"t":"arrow","p":[30,59,30,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[57,59,57,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[84,59,84,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[111,59,111,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[138,59,138,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[165,59,165,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[192,59,192,29],"c":"force","w":2.4,"parte":"c"},{"t":"arrow","p":[219,59,219,29],"c":"force","w":2.4,"parte":"c"},{"t":"text","p":[262,50],"s":"=","size":20,"c":"ax"},{"t":"arrow","p":[300,76,300,12],"c":"force2","w":5,"parte":"s"},{"t":"text","p":[376,50],"s":"1","size":20,"c":"force2","parte":"s"},{"t":"text","p":[16,98],"s":"divisa a metà","size":14.5,"c":"accent","a":"start","parte":"b"},{"t":"arrow","p":[30,139,30,109],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[57,109,57,139],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[84,109,84,139],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[111,139,111,109],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[138,109,138,139],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[165,139,165,109],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[192,139,192,109],"c":"accent","w":2.4,"parte":"b"},{"t":"arrow","p":[219,109,219,139],"c":"accent","w":2.4,"parte":"b"},{"t":"text","p":[262,130],"s":"=","size":20,"c":"ax"},{"t":"text","p":[300,131],"s":"0","size":22,"c":"force2","parte":"s"},{"t":"text","p":[376,130],"s":"0","size":20,"c":"force2","parte":"s"},{"t":"text","p":[376,14],"s":"000 esce con","size":13.5,"c":"muted"}]}
---
$$P(0\cdots0)=\parte{s}{\Bigl(\frac1{2^n}\sum_x(-1)^{f(x)}\Bigr)^2}=\begin{cases}\parte{c}{1}&\parte{c}{f\text{ costante}}\\\parte{b}{0}&\parte{b}{f\text{ divisa a metà}}\end{cases}$$

[c] $f$ costante : segni tutti concordi, e si legge sempre $0\cdots0$
[b] $f$ divisa a metà : tanti segni più quanti meno, e $0\cdots0$ non esce mai
[s] la somma : la sola quantità che si legge, uguale per tutti gli ordini dei valori
:::

::: legge Algoritmo di Deutsch-Jozsa
Si sa che $f$, su $n$ bit, è costante oppure divisa a metà. Una domanda alla scatola e $2n+2$ altre porte decidono con certezza. Senza porte quantistiche, per avere la certezza servono nel caso peggiore $2^{n-1}+1$ domande.
:::

**Il resto delle letture.** Le altre configurazioni hanno ciascuna la propria somma, con segni in più:

$$\widehat f(y)=\frac1{2^n}\sum_x(-1)^{f(x)\oplus x\cdot y},\qquad P(y)=\widehat f(y)^2.$$

Il numero $\widehat f(y)$ misura quanto $f$ somiglia alla parità $x\cdot y$: vale $\pm1$ se coincidono sempre o mai, $0$ se coincidono metà delle volte. L'insieme di questi $2^n$ numeri è la **trasformata di Walsh** di $f$, usata da decenni nella teoria dei codici e nei cifrari.

::: approfondimento Algoritmi casuali e vantaggio reale
Il confronto fra $1$ e $2^{n-1}+1$ riguarda chi pretende la certezza. Accettando un piccolo rischio, una macchina ordinaria sceglie ingressi a caso. Se $f$ è divisa a metà, dopo $k$ domande le risposte sono tutte uguali con probabilità di circa $2^{1-k}$: con $k=21$ il rischio è uno su un milione, qualunque sia $n$. Venti domande contro una sono un guadagno modesto. Il risultato di Deutsch e Jozsa separa le macchine quantistiche da quelle che non sbagliano mai; per separarle da quelle che possono tirare monete serve il problema di Simon, [due lezioni più avanti](unit:deutsch-jozsa-e-bernstein-vazirani-4).
:::

## Le dimostrazioni {#dimostrazione}

**Molte H.** Per un qubit $H\ket{x_k}=\tfrac1{\sqrt2}\sum_{y_k}(-1)^{x_ky_k}\ket{y_k}$, dove $y_k$ vale $0$ o $1$. Il prodotto degli $n$ stati, svolto, contiene ogni stringa $y$ una volta. Il suo coefficiente è $\tfrac1{\sqrt{2^n}}$ per il prodotto dei segni $(-1)^{x_ky_k}$, che è $(-1)^{x\cdot y}$ perché conta soltanto se gli esponenti accesi sono pari o dispari. $\square$

**L'algoritmo.** Dopo la scatola l'ingresso è $\tfrac1{\sqrt{2^n}}\sum_x(-1)^{f(x)}\ket x$. Applicando la formula a ogni $\ket x$ si trova

$$\frac1{2^n}\sum_y\Bigl(\sum_x(-1)^{f(x)}(-1)^{x\cdot y}\Bigr)\ket y.$$

Per $y=0\cdots0$ il prodotto $x\cdot y$ è sempre $0$ e resta la somma dei segni: $\pm2^n$ se $f$ è costante, $0$ se è divisa a metà. $\square$

**Il limite ordinario.** Supponiamo che un metodo sicuro si fermi dopo $2^{n-1}$ domande. Un avversario risponde sempre $0$. Le risposte sono compatibili con $f=0$, e anche con la funzione che vale $0$ sugli ingressi chiesti e $1$ su tutti gli altri, che è divisa a metà. Il metodo dà la stessa conclusione nei due casi, e in uno sbaglia. $\square$

## Esempi svolti {#esempi}

::: esempio Funzione di due bit divisa a metà
$f$ ha due bit e valori $f=(0,1,1,0)$ per $x=00,01,10,11$. Quale coppia si legge?

**I segni.** $+,-,-,+$.

**Le somme.** Per $y=00$: $1-1-1+1=0$. Per $y=01$ si cambia segno a $x=01$ e $x=11$: $1+1-1-1=0$. Per $y=10$ si cambia a $x=10$ e $11$: $1-1+1-1=0$. Per $y=11$ si cambia a $x=01$ e $10$: $1+1+1+1=4$.

**La lettura.** Si legge sempre $11$. La funzione è infatti $x_1\oplus x_0=x\cdot11$, e la lettura la nomina.
:::

::: esempio Rivelazione di un guasto
Un circuito dovrebbe dare sempre $0$ su $30$ bit. Il guasto che si teme lo fa sbagliare su esattamente metà degli ingressi. Con quante prove a caso, su una macchina ordinaria, il rischio di non accorgersene scende sotto uno su un miliardo?

**Una prova.** Un ingresso a caso rivela il guasto metà delle volte.

**Molte prove.** Dopo $k$ prove il guasto è sfuggito con probabilità $2^{-k}$, e $2^{-30}\approx0{,}93\cdot10^{-9}$: bastano $30$.

**La lettura.** Trenta prove di una scatola ordinaria sono poca cosa. Nella pratica nessuno sceglierebbe qui una macchina quantistica.
:::

::: esempio Probabilità fuori dalla promessa
Su $n$ bit, $f$ vale $1$ in $m$ ingressi. Quale probabilità ha la lettura $0\cdots0$? Che cosa si sa se la si legge, senza nessuna promessa?

**La somma.** $(2^n-m)-m=2^n-2m$, quindi $P=\Bigl(1-\dfrac{2m}{2^n}\Bigr)^2$.

**Un valore.** Con un quarto di uno, $m=2^n/4$ e $P=\tfrac14$.

**La lettura.** Leggere $0\cdots0$ esclude soltanto il caso $m=2^{n-1}$. La promessa fa parte del problema, e senza di essa la risposta cambia significato.
:::

```python Tutte le letture di una funzione, e il metodo con le monete
from random import Random

def letture(f):
    """Probabilità di ogni lettura: trasformata di Walsh dei segni, al quadrato."""
    a, d = [(-1) ** v / len(f) for v in f], 1
    while d < len(a):
        for i in range(len(a)):
            if not i & d:                      # una H sul qubit di peso d
                a[i], a[i | d] = a[i] + a[i | d], a[i] - a[i | d]
        d *= 2
    return [x * x for x in a]

casi = {"costante": [1] * 8, "parità": [0, 1, 1, 0, 1, 0, 0, 1],
        "mezzi a caso": [0, 0, 0, 1, 0, 1, 1, 1], "un solo uno": [0, 0, 0, 0, 0, 1, 0, 0]}
for nome, f in casi.items():
    print(f"{nome:15}", " ".join(f"{p:.4f}" for p in letture(f)))

r = Random(1)
f = [k % 2 for k in range(1024)]              # divisa a metà, dieci bit
for k in (2, 5, 10):
    sviste = sum(len({f[r.randrange(1024)] for _ in range(k)}) == 1 for _ in range(100_000))
    print(f"{k:2} domande a caso: scambiata per costante {sviste / 1e5:.4f}, attesa {2 ** (1 - k):.4f}")
>>> uscita
costante        1.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000
parità          0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 0.0000 1.0000
mezzi a caso    0.0000 0.2500 0.2500 0.0000 0.2500 0.0000 0.0000 0.2500
un solo uno     0.5625 0.0625 0.0625 0.0625 0.0625 0.0625 0.0625 0.0625
 2 domande a caso: scambiata per costante 0.5001, attesa 0.5000
 5 domande a caso: scambiata per costante 0.0626, attesa 0.0625
10 domande a caso: scambiata per costante 0.0018, attesa 0.0020
```

La prima colonna è la probabilità di leggere $000$: uno per la costante, zero per le due funzioni divise a metà. Ogni riga ha somma $1$.

## Gli errori tipici {#errori}

::: errore Vantaggio esteso agli algoritmi casuali
Lo è rispetto alle macchine a cui è vietato sbagliare. Una macchina ordinaria che sceglie ingressi a caso risponde con venti domande e un rischio trascurabile.
:::

::: errore Lettura di un solo qubit
La risposta «costante» richiede che siano a zero **tutti** gli $n$ qubit. Una funzione divisa a metà può lasciare a zero molti di essi, come $f(x)=x_0$, che dà sempre $0\cdots01$.
:::

::: errore Applicazione senza la promessa
Se $f$ può essere qualunque, leggere $0\cdots0$ dice poco: capita spesso con le funzioni quasi costanti. Una lettura diversa, invece, dimostra sempre che $f$ è variabile.
:::

## Esercizi {#esercizi}

::: esercizio Segni di una trasformata di Hadamard [base]
Scrivi $H^{\otimes3}\ket{101}$. Quali configurazioni hanno il segno meno?
>>> soluzione
**La regola.** Il segno è $(-1)^{101\cdot y}=(-1)^{y_2+y_0}$: conta soltanto se il primo e l'ultimo bit di $y$ sono diversi.
---
**L'elenco.** Meno per $001$, $011$, $100$, $110$; più per $000$, $010$, $101$, $111$. Ogni termine ha modulo $\tfrac1{\sqrt8}$.
:::

::: esercizio Funzione con tre valori unitari [base]
$f$ su tre bit vale $1$ in tre ingressi. Con quale probabilità si legge $000$? E se gli uno sono cinque?
>>> soluzione
**Tre.** La media dei segni è $\tfrac{5-3}8=\tfrac14$: probabilità $\tfrac1{16}$.
---
**Cinque.** La media è $\tfrac{3-5}8=-\tfrac14$: la probabilità è la stessa. Scambiare gli $0$ con gli $1$ cambia un segno comune.
:::

::: esercizio Spettro del prodotto di due bit [medio]
Sia $f(x_1,x_0)=x_1x_0$. Calcola la probabilità delle quattro letture. A quale parità somiglia di più questa funzione?
>>> soluzione
**I segni.** $+,+,+,-$.
---
**Le somme.** $y=00$: $2$. $y=01$: $1-1+1+1=2$. $y=10$: $1+1-1+1=2$. $y=11$: $1-1-1-1=-2$.
---
**La risposta.** Ogni lettura ha probabilità $\tfrac14$: $f$ è alla stessa distanza da tutte le parità. Funzioni di questo tipo sono preziose nei cifrari, perché nessuna regola lineare le approssima bene.
:::

::: esercizio Rischio di un algoritmo casuale [medio]
Una macchina ordinaria fa $k$ domande a caso a una funzione divisa a metà e dichiara «costante» se le risposte sono tutte uguali. Dimostra che sbaglia con probabilità $2^{1-k}$, se gli ingressi possono ripetersi. Con quante domande il rischio scende sotto l'$1\%$?
>>> soluzione
**Il conto.** La prima risposta è qualunque. Ognuna delle altre $k-1$ è uguale a quella con probabilità $\tfrac12$: in tutto $\left(\tfrac12\right)^{k-1}=2^{1-k}$.
---
**L'un per cento.** $2^{1-k}<0{,}01$ chiede $2^{k-1}>100$, cioè $k-1\ge7$: bastano $8$ domande, con rischio $\tfrac1{128}\approx0{,}8\%$.
:::

::: esercizio Identità di Parseval e letture certe [avanzato]
Dimostra che la somma di tutte le $\widehat f(y)^2$ è $1$. Poi mostra che se una stringa $y$ esce con certezza, allora $f(x)=x\cdot y$ per tutti gli $x$, oppure $f(x)=x\cdot y\oplus1$ per tutti gli $x$.
>>> soluzione
**La somma.** $\widehat f(y)$ sono le ampiezze finali, e le porte conservano la lunghezza dello stato: la somma dei quadrati è $1$.
---
**La certezza.** $|\widehat f(y)|=1$ significa che la media di $2^n$ numeri uguali a $\pm1$ vale $\pm1$. Succede soltanto se sono tutti uguali fra loro.
---
**La conclusione.** $f(x)\oplus x\cdot y$ è quindi costante: vale $0$ sempre, oppure $1$ sempre. Con $y=0\cdots0$ si ritrova il caso di $f$ costante. $\square$
:::

## Hai capito? {#domande}

::: domanda Conclusione da una lettura non nulla
Sai che $f$ è costante oppure divisa a metà, e leggi $0100$. Che cosa concludi?
(x) Che $f$ è divisa a metà, con certezza. | Una costante dà sempre $0000$.
( ) Che $f$ vale $1$ nell'ingresso $0100$. | La stringa nasce dalle ultime $H$, e nessuno l'ha scelta come ingresso.
( ) Che $f$ è probabilmente divisa a metà. | Una costante dà $0100$ con probabilità zero, e la conclusione è certa.
:::

::: domanda Formulazione corretta del vantaggio
Qual è il modo corretto di descrivere il vantaggio?
(x) Una domanda contro $2^{n-1}+1$ per avere la certezza, poche decine se si accetta un piccolo rischio. | I due confronti rispondono a pretese diverse.
( ) Nessun vantaggio, perché le macchine ordinarie possono tirare monete. | Resta la certezza con una domanda sola.
( ) Una domanda contro $2^{n-1}+1$, per qualunque macchina ordinaria. | Con le scelte casuali ne bastano poche decine.
:::

::: domanda Ampiezza della configurazione nulla
Due funzioni su tre bit valgono $1$ in quattro ingressi, ma in posti diversi. Che cosa hanno in comune le loro letture?
( ) Nulla, perché ogni funzione ha letture sue. | La casella $000$ dipende soltanto da quanti sono gli uno.
(x) $000$ non esce per nessuna delle due. | La somma dei segni è zero in entrambi i casi.
( ) Le probabilità di tutte le terne. | Le altre somme dipendono dai posti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $H$ su ogni filo dà a $\ket y$ il segno $(-1)^{x\cdot y}$, la parità dei bit in comune.
- L'ampiezza di $0\cdots0$ è la media dei segni: $\pm1$ per una costante, $0$ per una funzione divisa a metà.
- Una domanda contro $2^{n-1}+1$ per avere la certezza; con le monete il distacco si riduce a poche decine.
- Ogni lettura $y$ misura la somiglianza fra $f$ e la parità $x\cdot y$.
:::

**Prima di questa lezione**: [Algoritmo di Deutsch](unit:deutsch-jozsa-e-bernstein-vazirani-1); [Parallelismo quantistico](unit:porte-a-piu-qubit-4).

**Dopo questa lezione**: [Algoritmo di Bernstein-Vazirani](unit:deutsch-jozsa-e-bernstein-vazirani-3).

**Per approfondire**: D. Deutsch, R. Jozsa, «Rapid solution of problems by quantum computation», 1992; M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, sezione 1.4.
