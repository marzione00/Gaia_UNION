---
unit: successioni-e-serie-numeriche-2
titolo: Limite di una successione
sottotitolo: La definizione che toglie ogni ambiguità, e i teoremi che permettono di usarla poco
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Significato operativo di un limite
«La temperatura del forno tende a $200$ gradi.» Un tecnico chiede: «Fra quanto tempo starà entro un grado, e ci resterà?». E poi: «Entro un decimo? Entro un millesimo?». Che cosa bisogna saper rispondere perché la prima frase sia vera?
:::

Per quasi due secoli il calcolo infinitesimale funzionò appoggiandosi a frasi come «quantità infinitamente piccole» e «avvicinarsi quanto si vuole». I risultati erano giusti e i dubbi aumentavano. La soluzione arrivò nell'Ottocento con Cauchy e Weierstrass, e consiste nel trasformare quella conversazione con il tecnico in una definizione: a ogni tolleranza richiesta, un tempo dal quale la promessa è mantenuta per sempre.

## L'idea in parole {#idea}

::: idea Un gioco a due
Uno sceglie la tolleranza $\varepsilon$, piccola a piacere. L'altro risponde con un indice $N$ e garantisce che da lì in poi tutti i termini distano dal limite meno di $\varepsilon$. Se il secondo ha una risposta per qualunque richiesta, il limite è quello. Se esiste una sola tolleranza che lo mette in difficoltà, il limite proposto è sbagliato.
:::

È il modo in cui si scrive un contratto di fornitura: il cliente fissa la qualità, il fornitore dichiara da quando la rispetta. Il contratto vale se copre tutte le qualità possibili e tutti i giorni successivi.

L'analogia ha due limiti.

- In un contratto si tollera qualche eccezione. Qui dopo $N$ le eccezioni sono vietate; prima di $N$ è permesso tutto.
- Il fornitore vuole consegnare presto. Alla definizione basta un $N$ qualunque che funzioni, anche enorme. Trovare il più piccolo è un problema a parte, utile quando si calcola.

## L'esperimento guidato {#esperimento}

::: previsione Dipendenza di $N$ dalla tolleranza
Per $a_n=\tfrac1{\sqrt n}$ la tolleranza $0{,}1$ richiede $N=101$. Quale indice serve per la tolleranza $0{,}01$?
( ) Circa $200$
( ) Circa $1000$
(x) Circa $10\,000$
( ) Circa $100\,000$
>>> esito
$\tfrac1{\sqrt n}<0{,}01$ significa $n>10\,000$. Il legame fra $\varepsilon$ e $N$ dice quanto è veloce la convergenza: qui $N\approx\tfrac1{\varepsilon^2}$, lo stesso andamento dell'errore di un sondaggio. Per $\tfrac1{2^n}$ basterebbero tre o quattro passi in più.
:::

::: laboratorio successioni
{"termine":"1+(-1)^n/n","limite":1,"eps":0.2,"quanti":40,"scelte":[{"nome":"1 + (−1)ⁿ/n","termine":"1+(-1)^n/n","limite":1},{"nome":"(−1)ⁿ","termine":"(-1)^n","limite":1},{"nome":"ln n / n","termine":"ln(n)/n","limite":0}]}
---
Gioca la parte di chi sceglie $\varepsilon$. Per la prima successione l'indice $N$ esiste sempre? Passa alla seconda, che vale $1$ un termine sì e uno no: con quale $\varepsilon$ la proposta $L=1$ fallisce?
:::

La prima si avvicina a $1$ saltando da un lato all'altro: avvicinarsi sempre dalla stessa parte è facoltativo. La seconda torna sul valore $1$ infinite volte, e altrettante se ne allontana di $2$: per $\varepsilon<2$ nessun indice la trattiene. La terza sale fino a $n=3$ e poi scende a zero lentamente. Il comportamento iniziale è irrilevante, conta quello definitivo.

## Il formalismo {#formalismo}

::: definizione Limite di una successione
$a_n\to L$ se per ogni $\varepsilon>0$ esiste un indice $N$ tale che $|a_n-L|<\varepsilon$ per tutti gli $n\ge N$. Si scrive $a_n\to+\infty$ se per ogni $M$ esiste $N$ tale che $a_n>M$ per tutti gli $n\ge N$.
:::

::: lettura Quattro simboli, quattro ruoli
{"w":412,"h":234,"items":[{"t":"poly","pts":[[44,86],[392,86],[392,138],[44,138]],"close":true,"fill":true,"c":"body"},{"t":"line","p":[44,112,392,112],"c":"force3","w":2,"dash":true,"parte":"l"},{"t":"line","p":[44,86,392,86],"c":"force2","w":1.8,"parte":"e"},{"t":"line","p":[44,138,392,138],"c":"force2","w":1.8,"parte":"e"},{"t":"line","p":[44,204,392,204],"c":"muted","w":1.4},{"t":"circle","p":[64,110.4,4.8],"c":"force4","parte":"a"},{"t":"circle","p":[84,171.0,4.8],"c":"force4","parte":"a"},{"t":"circle","p":[104,143.8,4.8],"c":"force4","parte":"a"},{"t":"circle","p":[124,88.4,4.8],"c":"force4","parte":"a"},{"t":"circle","p":[144,78.1,4.8],"c":"force4","parte":"a"},{"t":"circle","p":[164,110.4,4.8],"c":"force","parte":"a"},{"t":"circle","p":[184,134.3,4.8],"c":"force","parte":"a"},{"t":"circle","p":[204,124.7,4.8],"c":"force","parte":"a"},{"t":"circle","p":[224,103.4,4.8],"c":"force","parte":"a"},{"t":"circle","p":[244,98.9,4.8],"c":"force","parte":"a"},{"t":"circle","p":[264,111.0,4.8],"c":"force","parte":"a"},{"t":"circle","p":[284,120.4,4.8],"c":"force","parte":"a"},{"t":"circle","p":[304,117.0,4.8],"c":"force","parte":"a"},{"t":"circle","p":[324,108.9,4.8],"c":"force","parte":"a"},{"t":"circle","p":[344,107.0,4.8],"c":"force","parte":"a"},{"t":"circle","p":[364,111.5,4.8],"c":"force","parte":"a"},{"t":"line","p":[164,14,164,204],"c":"accent","w":2.2,"dash":true,"parte":"n"},{"t":"text","p":[164,224],"s":"N","size":18,"i":true,"c":"accent","parte":"n"},{"t":"text","p":[34,118],"s":"L","size":18,"i":true,"c":"force3","a":"end","parte":"l"},{"t":"arrow","p":[384,112,384,87],"c":"force2","w":2,"parte":"e"},{"t":"text","p":[374,105],"s":"ε","size":17,"i":true,"c":"force2","a":"end","parte":"e"}]}
---
$$|\parte{a}{a_n}-\parte{l}{L}|<\parte{e}{\varepsilon}\qquad\text{per ogni }n\ge\parte{n}{N}$$

[e] $\varepsilon$ : la tolleranza, scelta da chi mette alla prova
[n] $N$ : la risposta: da qui in poi la promessa vale sempre
[a] $a_n$ : i termini: prima di $N$ liberi, dopo dentro la fascia
[l] $L$ : il limite, al centro della fascia
:::

La definizione si usa di rado in modo diretto. Con essa si dimostrano alcune regole, e poi si usano le regole.

::: legge Algebra dei limiti
Se $a_n\to a$ e $b_n\to b$: $a_n+b_n\to a+b$; $a_nb_n\to ab$; $\tfrac{a_n}{b_n}\to\tfrac ab$ se $b\neq0$. Se $a_n\le c_n\le b_n$ e $a=b$, allora $c_n\to a$: è il **teorema del confronto**.
:::

Le regole tacciono sulle **forme indeterminate**, $\tfrac00$, $\tfrac\infty\infty$, $\infty-\infty$, $0\cdot\infty$, $1^\infty$: lì il risultato dipende dal caso, e bisogna trasformare l'espressione.

::: legge Convergenza delle successioni monotone
Una successione crescente e limitata superiormente converge, e il suo limite è l'estremo superiore dei valori.
:::

Questo teorema dice che un limite esiste prima di conoscerlo. Una sua conseguenza per le serie: con addendi positivi, le somme parziali crescono, quindi la serie converge se e soltanto se resta sotto un tetto.

Una **sottosuccessione** si ottiene scegliendo infiniti termini nell'ordine in cui si trovano, per esempio quelli di posto pari. Se una successione tende a $L$, tutte le sue sottosuccessioni tendono a $L$. Letta al contrario, questa frase è lo strumento più rapido per escludere un limite: basta trovare due sottosuccessioni che vanno in posti diversi. Per $(-1)^n$ i termini pari danno $1$ e quelli dispari $-1$, e la discussione è finita.

Per le forme indeterminate con potenze la mossa da provare per prima è raccogliere il termine che cresce di più. In $\tfrac{4n^3-n}{2n^3+7n^2}$ si raccoglie $n^3$ sopra e sotto, e resta $\tfrac{4-1/n^2}{2+7/n}\to2$. Le quantità trascurate sono sparite perché, divise per quella dominante, tendono a zero.

| Risultato | Che cosa chiede | Che cosa dà |
|---|---|---|
| confronto | due successioni che stringono | il limite |
| monotona limitata | un verso e un tetto | l'esistenza |
| Bolzano-Weierstrass | soltanto un recinto | una sottosuccessione che converge |
| criterio di Cauchy | termini vicini fra loro | l'esistenza, senza conoscere il limite |

::: approfondimento Successioni di Cauchy
Una successione è **di Cauchy** se per ogni $\varepsilon$ esiste un $N$ oltre il quale due termini qualsiasi distano meno di $\varepsilon$. Il limite è assente dalla frase: si guardano soltanto i termini fra loro. Nei numeri reali ogni successione di Cauchy converge, e questa proprietà equivale alla completezza. Fra le sole frazioni fallisce: i valori $1$; $1{,}4$; $1{,}41$; $1{,}414$ si stringono fra loro e puntano a un buco. Il criterio ha un uso molto concreto. Un programma che cerca una soluzione per tentativi si ferma quando due tentativi successivi quasi coincidono, perché la soluzione gli è ignota. La regola chiede di più, che **tutti** i termini seguenti siano vicini, e la serie armonica mostra il pericolo: i suoi passi diventano minuscoli e la somma continua ad allontanarsi.
:::

## Le dimostrazioni {#dimostrazione}

**Il limite è unico.** Se fossero due, $L\neq M$, si prenda $\varepsilon=\tfrac{|L-M|}2$. Da un certo punto in poi $|a_n-L|<\varepsilon$ e $|a_n-M|<\varepsilon$, quindi $|L-M|\le|L-a_n|+|a_n-M|<2\varepsilon=|L-M|$: assurdo. $\square$

**La somma.** Dato $\varepsilon$, si chiede ad $a_n$ la tolleranza $\tfrac\varepsilon2$ e si ottiene $N_1$, lo stesso a $b_n$ e si ottiene $N_2$. Oltre il maggiore dei due, $|a_n+b_n-a-b|\le|a_n-a|+|b_n-b|<\varepsilon$. $\square$

**Monotona e limitata.** Sia $s=\sup\{a_n\}$. Dato $\varepsilon$, qualche termine $a_N$ supera $s-\varepsilon$. La successione cresce, quindi per $n\ge N$ si ha $s-\varepsilon<a_N\le a_n\le s$. $\square$

**Bolzano-Weierstrass.** La successione sta in un intervallo. Lo si divide a metà: in una delle due metà cadono infiniti termini. Si ripete. Gli intervalli incastrati stringono un punto $c$, e scegliendo un termine in ciascuno, con indici crescenti, si ottiene una sottosuccessione che tende a $c$. $\square$

## Esempi svolti {#esempi}

::: esempio Verifica di un limite con la definizione
Dimostrare che $\tfrac{2n+1}{n+3}\to2$ e trovare $N$ per $\varepsilon=0{,}01$.

**La distanza.** $\left|\tfrac{2n+1}{n+3}-2\right|=\tfrac5{n+3}$.

**La condizione.** $\tfrac5{n+3}<\varepsilon$ equivale a $n>\tfrac5\varepsilon-3$: un indice esiste per ogni $\varepsilon$.

**Il numero.** Con $0{,}01$: $n>497$, quindi $N=498$.
:::

::: esempio Convergenza della successione di Nepero
Mostrare che $a_n=\left(1+\tfrac1n\right)^n$ converge.

**Cresce.** Sviluppando il binomio, il termine di posto $k$ è $\tfrac1{k!}\left(1-\tfrac1n\right)\cdots\left(1-\tfrac{k-1}n\right)$: ogni parentesi cresce con $n$, e i termini aumentano di numero.

**È limitata.** Ogni termine è al più $\tfrac1{k!}\le\tfrac1{2^{k-1}}$, e la somma resta sotto $1+1+\tfrac12+\tfrac14+\dots=3$.

**La conclusione.** Il limite esiste ed è compreso fra $2$ e $3$: si chiama $e$. È il fattore di crescita di un capitale al $100\%$ annuo con interessi capitalizzati a ogni istante.
:::

::: esempio Successione definita per ricorrenza
$a_1=1$ e $a_{n+1}=\sqrt{2+a_n}$. Converge? A che cosa?

**Il tetto.** Se $a_n<2$, allora $a_{n+1}<\sqrt4=2$: si resta sempre sotto $2$.

**Il verso.** $a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)>0$: cresce.

**Il valore.** Il limite esiste e soddisfa $L=\sqrt{2+L}$, cioè $L^2-L-2=0$: $L=2$. L'ultimo passo da solo sarebbe pericoloso, perché presuppone che il limite ci sia.
:::

Il programma cerca l'indice $N$ per tre successioni e tolleranze sempre più strette.

```python Da epsilon a N
from math import e

successioni = {
    "(1 + 1/n)^n": (lambda n: (1 + 1 / n) ** n, e),
    "1 / 2^n": (lambda n: 0.5 ** n, 0),
    "(2n+1)/(n+3)": (lambda n: (2 * n + 1) / (n + 3), 2),
}
for nome, (a, L) in successioni.items():
    righe = []
    for eps in (0.3, 0.03, 0.003):
        n = 1
        while abs(a(n) - L) >= eps:
            n += 1
        righe.append(n)
    print(f"{nome:13} N = {righe}")
>>> uscita
(1 + 1/n)^n   N = [4, 45, 453]
1 / 2^n       N = [2, 6, 9]
(2n+1)/(n+3)  N = [14, 164, 1664]
```

Queste tre successioni si avvicinano sempre di più, quindi il primo indice buono vale per tutti i seguenti. Con una successione che oscilla la ricerca andrebbe fatta partendo dal fondo.

## Gli errori tipici {#errori}

::: errore Scambio dei quantificatori
«Esiste $N$ che va bene per ogni $\varepsilon$» descrive una successione che da un certo punto in poi è uguale a $L$. Nella definizione $\varepsilon$ viene prima, e $N$ può dipendere da lui.
:::

::: errore Infinito trattato come numero
$\infty-\infty$ è indeterminata: $(n+3)-n\to3$, $n^2-n\to+\infty$, $n-n^2\to-\infty$. Prima di concludere si raccoglie o si razionalizza.
:::

::: errore Limite calcolato senza averne provato l'esistenza
Con $a_{n+1}=2a_n+1$ e $a_1=1$, l'equazione $L=2L+1$ dà $L=-1$, mentre la successione vola a $+\infty$. Prima si dimostra che il limite esiste.
:::

## Esercizi {#esercizi}

::: esercizio Limiti di funzioni razionali di $n$ [base]
Calcola i limiti di $\tfrac{3n^2-n}{2n^2+5}$, $\tfrac{n+7}{n^2}$ e $\tfrac{n^3}{100n^2+1}$.
>>> soluzione
**Il metodo.** Si divide per la potenza più alta del denominatore.
---
**I valori.** $\tfrac{3-1/n}{2+5/n^2}\to\tfrac32$; $\tfrac1n+\tfrac7{n^2}\to0$; $\tfrac n{100+1/n^2}\to+\infty$.
:::

::: esercizio Teorema del confronto [base]
Trova il limite di $\tfrac{\sin n}{n}$ e quello di $\tfrac{n+\cos n}{2n}$.
>>> soluzione
**Il primo.** $-\tfrac1n\le\tfrac{\sin n}n\le\tfrac1n$: il limite è $0$.
---
**Il secondo.** $\tfrac12+\tfrac{\cos n}{2n}\to\tfrac12$.
:::

::: esercizio Differenza di radici [medio]
Calcola $\lim\left(\sqrt{n^2+3n}-n\right)$.
>>> soluzione
**Razionalizzare.** Moltiplicando e dividendo per la somma: $\dfrac{3n}{\sqrt{n^2+3n}+n}$.
---
**Dividere per $n$.** $\dfrac3{\sqrt{1+3/n}+1}\to\tfrac32$.
:::

::: esercizio Convergenza del metodo babilonese [medio]
Sia $x_1=2$ e $x_{n+1}=\tfrac12\left(x_n+\tfrac2{x_n}\right)$. Dimostra che converge a $\sqrt2$.
>>> soluzione
**Sta sopra.** $x_{n+1}^2-2=\tfrac14\left(x_n-\tfrac2{x_n}\right)^2\ge0$, quindi $x_n\ge\sqrt2$ per ogni $n$.
---
**Decresce.** $x_n-x_{n+1}=\dfrac{x_n^2-2}{2x_n}\ge0$.
---
**Il limite.** Decrescente e limitata inferiormente: converge, e $L=\tfrac12\left(L+\tfrac2L\right)$ dà $L^2=2$.
:::

::: esercizio Medie di Cesàro [avanzato]
Se $a_n\to L$, dimostra che anche $m_n=\tfrac{a_1+\dots+a_n}n\to L$. Il contrario è vero?
>>> soluzione
**Dividere in due.** Dato $\varepsilon$, sia $N$ l'indice da cui $|a_k-L|<\tfrac\varepsilon2$. Allora $|m_n-L|\le\tfrac1n\sum_{k<N}|a_k-L|+\tfrac1n\sum_{k=N}^n\tfrac\varepsilon2$.
---
**La prima parte.** È un numero fisso diviso per $n$: da un certo punto in poi è minore di $\tfrac\varepsilon2$. La seconda è al più $\tfrac\varepsilon2$.
---
**Il contrario.** Falso: per $(-1)^n$ le medie tendono a $0$ e la successione oscilla. La media dimentica le oscillazioni.
:::

## Hai capito? {#domande}

::: domanda Irrilevanza dei primi termini
Si cambiano i primi mille termini di una successione che tende a $5$. Il limite:
(x) Resta $5$. | La definizione guarda soltanto ciò che accade da un certo indice in poi.
( ) Cambia, se i nuovi termini sono molto lontani da $5$. | Per ogni tolleranza basta scegliere $N$ maggiore di mille.
( ) Può sparire. | Un numero finito di termini è senza effetto.
:::

::: domanda Infiniti termini e quasi tutti i termini
Per ogni $\varepsilon$ infiniti termini distano da $L$ meno di $\varepsilon$. Allora:
( ) $a_n\to L$. | $(-1)^n$ è infinite volte uguale a $1$, senza avere limite.
(x) Una sottosuccessione tende a $L$. | Per il limite servirebbe che tutti i termini, da un certo indice, stessero nella fascia.
( ) La successione è costante. | Gli altri termini sono liberi.
:::

::: domanda Convergenza delle successioni monotone
Una successione cresce e resta sotto $10$. Che cosa si può affermare?
( ) Tende a $10$. | $10$ è un tetto, e potrebbe essercene uno più basso.
( ) Niente, senza la formula. | Crescente e limitata basta per l'esistenza.
(x) Ha un limite, minore o uguale a $10$. | Il limite è l'estremo superiore dei termini.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per ogni $\varepsilon$ un indice $N$, e da lì in poi nessuna eccezione.
- I limiti rispettano somme, prodotti, quozienti; le forme indeterminate vanno trasformate.
- Crescente e limitata: il limite esiste.
- Nelle successioni definite da se stesse, prima l'esistenza, poi l'equazione.
:::

**Prima di questa lezione**: [Serie e somme parziali](unit:successioni-e-serie-numeriche-1); [Estremo superiore e assioma di completezza](unit:numeri-reali-e-complessi-2).

**Dopo questa lezione**: [Criteri di convergenza](unit:successioni-e-serie-numeriche-3).

**Per approfondire**: M. Spivak, *Calculus*, il capitolo 22; W. Rudin, *Principi di analisi matematica*, il capitolo 3.
