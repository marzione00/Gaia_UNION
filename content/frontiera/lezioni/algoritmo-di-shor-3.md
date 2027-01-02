---
unit: algoritmo-di-shor-3
titolo: Frazioni continue ed estrazione del periodo
sottotitolo: Come si riconosce un denominatore nascosto, e come l'algoritmo si chiude
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Periodo da una sola lettura
La macchina quantistica ha lavorato su $n=21$ con nove qubit di controllo, e ha dato una lettura: $427$. Il periodo che cerchi è scritto lì dentro. Dove?
:::

[Sappiamo](unit:algoritmo-di-shor-2) che $427$ è vicino a un multiplo di $\tfrac{512}r$, cioè che $\tfrac{427}{512}$ è vicino a una frazione $\tfrac kr$ con un denominatore piccolo. Il denominatore è il periodo, il numeratore è uscito a caso. Bisogna dunque risolvere un problema antico: data una frazione con numeri grandi, trovare quella semplice che le sta accanto.

Lo strumento ha più di tre secoli, si chiama frazione continua, ed è del tutto ordinario. Sono le stesse divisioni dell'algoritmo di Euclide.

## L'idea in parole {#idea}

::: idea Gli ingranaggi dell'orologiaio
Un orologiaio deve costruire due ruote che girino nel rapporto $\tfrac{427}{512}$. Nessuno taglia ruote con $512$ denti. Cerca allora due numeri piccoli con un rapporto quasi uguale, e trova $\tfrac56$: l'errore è meno di uno su mille. Nel Seicento Christiaan Huygens progettò così il suo planetario, con le frazioni continue.
:::

Per l'orologiaio $\tfrac56$ è un compromesso. Per noi è la verità, e $\tfrac{427}{512}$ è la sua approssimazione, costretta dal numero finito di qubit.

L'analogia ha due limiti.

- L'orologiaio può scegliere fra molte frazioni, secondo la precisione che vuole. Qui il denominatore deve essere minore di $n$, e con un registro abbastanza lungo la frazione buona è una sola.
- Nessuna ruota nasconde qualcosa. Se il numeratore $k$ ha un fattore in comune con $r$, la frazione si semplifica e mostra soltanto un divisore del periodo.

## L'esperimento guidato {#esperimento}

Nel laboratorio si sceglie la lettura $y$. La tabella mostra le frazioni che si ottengono fermando le divisioni a ogni riga, e quella scelta è l'ultima con denominatore minore di $21$.

::: previsione Denominatore parziale di una lettura
Esce $y=171$. $\tfrac{171}{512}\approx0{,}334$. Che cosa propone il metodo?
( ) Il periodo $6$.
(x) Il denominatore $3$, che è un divisore del periodo.
( ) Nulla: la lettura è troppo lontana.
( ) Il denominatore $512$.
>>> esito
$\tfrac{171}{512}$ è vicina a $\tfrac26$, che si semplifica in $\tfrac13$. Il metodo trova $3$, e $2^3=8$ è diverso da $1$ modulo $21$: il controllo smaschera l'errore. Provando il doppio si ha $2^6\equiv1$, e il periodo è trovato.
:::

::: laboratorio periodo
{"vista":"frazioni","n":21,"base":2,"qubit":9,"lettura":427,"seme":1}
---
Prova le letture vicine a $427$: fino a quale distanza la frazione resta $\tfrac56$? Poi prova $256$ e $0$. Infine estrai alcune letture a sorte: quante danno subito il periodo, quante un suo divisore, quante nulla?
:::

Nella tabella c'è quasi sempre una riga in cui la parte intera diventa di colpo grande. La frazione della riga precedente è quella buona: un numero grande vuol dire che l'approssimazione era già ottima.

## Il formalismo {#formalismo}

Una **frazione continua** si ottiene separando la parte intera e rovesciando il resto, più volte:

$$\frac{427}{512}=0+\cfrac1{1+\cfrac1{5+\cfrac1{42+\cfrac12}}}.$$

I numeri $0,1,5,42,2$ sono i quozienti delle divisioni di Euclide fra $427$ e $512$. Fermandosi a ogni livello si hanno le **ridotte**: $0$, $1$, $\tfrac56$, $\tfrac{211}{253}$, e infine la frazione di partenza.

::: lettura Le ridotte si avvicinano
{"w":448,"h":158,"items":[{"t":"line","p":[28,92,420,92],"c":"muted","w":1.6},{"t":"line","p":[28.0,84,28.0,100],"c":"muted","w":1.6},{"t":"text","p":[28.0,120],"s":"0","size":14.5,"c":"muted","parte":"a"},{"t":"line","p":[93.33333333333333,84,93.33333333333333,100],"c":"muted","w":1.6},{"t":"text","p":[93.33333333333333,120],"s":"1/6","size":14.5,"c":"muted","parte":"a"},{"t":"line","p":[158.66666666666666,84,158.66666666666666,100],"c":"muted","w":1.6},{"t":"text","p":[158.66666666666666,120],"s":"2/6","size":14.5,"c":"muted","parte":"a"},{"t":"line","p":[224.0,84,224.0,100],"c":"muted","w":1.6},{"t":"text","p":[224.0,120],"s":"3/6","size":14.5,"c":"muted","parte":"a"},{"t":"line","p":[289.3333333333333,84,289.3333333333333,100],"c":"muted","w":1.6},{"t":"text","p":[289.3333333333333,120],"s":"4/6","size":14.5,"c":"muted","parte":"a"},{"t":"line","p":[354.6666666666667,84,354.6666666666667,100],"c":"muted","w":1.6},{"t":"text","p":[354.6666666666667,120],"s":"5/6","size":14.5,"c":"force2","parte":"r"},{"t":"line","p":[420.0,84,420.0,100],"c":"muted","w":1.6},{"t":"text","p":[420.0,120],"s":"1","size":14.5,"c":"muted","parte":"a"},{"t":"circle","p":[354.9,92,6.5],"c":"force","parte":"y"},{"t":"text","p":[354.921875,26],"s":"427/512","size":15.5,"c":"force","parte":"y"},{"t":"line","p":[354.921875,34,354.921875,84],"c":"force","w":1.4,"dash":true,"parte":"y"},{"t":"poly","pts":[[28.0,86.0],[47.6,79.7],[67.2,73.6],[86.8,67.8],[106.4,62.5],[126.0,57.7],[145.6,53.6],[165.2,50.4],[184.8,48.0],[204.4,46.5],[224.0,46.0],[243.6,46.5],[263.2,48.0],[282.8,50.4],[302.4,53.6],[322.0,57.7],[341.6,62.5],[361.2,67.8],[380.8,73.6],[400.4,79.7],[420.0,86.0]],"c":"accent","w":2,"parte":"p"},{"t":"poly","pts":[[420.0,86.0],[416.7,82.6],[413.5,79.2],[410.2,76.0],[406.9,73.1],[403.7,70.4],[400.4,68.2],[397.1,66.4],[393.9,65.1],[390.6,64.3],[387.3,64.0],[384.1,64.3],[380.8,65.1],[377.5,66.4],[374.3,68.2],[371.0,70.4],[367.7,73.1],[364.5,76.0],[361.2,79.2],[357.9,82.6],[354.7,86.0]],"c":"accent","w":2,"parte":"p"},{"t":"text","p":[153.44,30],"s":"prima ridotta, seconda, terza","size":14.5,"c":"accent","parte":"p"},{"t":"text","p":[354.6666666666667,146],"s":"denominatore: il periodo","size":14.5,"c":"force2","parte":"r"}]}
---
$$\frac{p_m}{q_m}=\frac{c_m\,p_{m-1}+p_{m-2}}{c_m\,q_{m-1}+q_{m-2}},\qquad\parte{y}{\frac yQ}:\quad\parte{p}{\frac01,\ \frac11},\ \parte{r}{\frac56},\ \dots$$

[y] $\tfrac yQ$ : la lettura divisa per il numero dei posti, $\tfrac{427}{512}$
[p] $\tfrac01,\tfrac11$ : le prime ridotte, una da una parte e una dall'altra
[r] $\tfrac56$ : l'ultima con denominatore minore di $n$: il candidato
[a] $\tfrac j6$ : le altre frazioni possibili, a distanza $\tfrac16$
:::

::: legge Criterio delle ridotte
Se $\Bigl|\dfrac yQ-\dfrac kr\Bigr|<\dfrac1{2r^2}$, allora $\dfrac kr$, ridotta ai minimi termini, è una delle ridotte di $\dfrac yQ$.
:::

Una lettura vicina a un picco dista da $k\tfrac Qr$ al più mezzo posto, quindi $\tfrac yQ$ dista da $\tfrac kr$ al più $\tfrac1{2Q}$. Con $Q\ge n^2>r^2$ la condizione è soddisfatta: ecco perché il primo registro ha il doppio dei bit di $n$.

**Quanto lavoro è.** Per una chiave di $2048$ bit la lettura ha $4096$ bit. Le divisioni sono in media circa $2400$, e un calcolatore ordinario le esegue in pochi millesimi di secondo. Ogni riga si ottiene dalle due precedenti, quindi in memoria bastano pochi numeri.

**Se la frazione si è semplificata.** Il denominatore trovato è $\tfrac r{\operatorname{MCD}(k,r)}$. Tre rimedi, tutti ordinari:

- provare i primi multipli del denominatore, controllando ogni volta se $a^{q}\equiv1$;
- fare un'altra lettura, e prendere il minimo comune multiplo dei due denominatori;
- cambiare base, se il numero è piccolo e il tentativo costa poco.

::: legge Algoritmo di Shor
Per scomporre $n$, dispari e con almeno due fattori primi diversi: si sceglie $a$ a caso e si controlla $\operatorname{MCD}(a,n)=1$; si eseguono una o più letture quantistiche; le frazioni continue danno $r$; se $r$ è pari e $a^{r/2}\not\equiv-1$, i fattori sono $\operatorname{MCD}(a^{r/2}\pm1,n)$. Altrimenti si ricomincia. In media bastano pochi giri, e il risultato si verifica con una moltiplicazione.
:::

::: approfondimento Frequenza dei numeratori favorevoli
La probabilità che $k$ non abbia fattori in comune con $r$ è $\tfrac{\varphi(r)}r$, dove $\varphi$ è la funzione di Eulero. Scende molto lentamente al crescere di $r$, come l'inverso di un logaritmo di un logaritmo: anche nel caso peggiore, per numeri di seicento cifre resta sopra uno su quindici. Con due letture il minimo comune multiplo è $r$ con probabilità sempre maggiore di $\tfrac6{\pi^2}\approx61\%$, qualunque sia $r$. Versioni più recenti dell'algoritmo, dovute a Martin Ekerå, ricavano i fattori da una sola esecuzione quasi sempre, con un lavoro ordinario un poco più lungo alla fine.
:::

## Le dimostrazioni {#dimostrazione}

**Nessuna frazione con denominatore piccolo batte una ridotta.** Sia $x=\tfrac yQ$, con ridotte $\tfrac{p_m}{q_m}$. Prendiamo una frazione $\tfrac pq$ con $q_m\le q<q_{m+1}$. Dimostriamo che $|qx-p|\ge|q_mx-p_m|$. Due ridotte successive soddisfano $p_{m+1}q_m-p_mq_{m+1}=\pm1$, quindi esistono interi $u,v$ con $p=up_m+vp_{m+1}$ e $q=uq_m+vq_{m+1}$. Se $v=0$ la disuguaglianza è ovvia. Se $v\neq0$, da $q<q_{m+1}$ segue che $u$ è diverso da zero e ha segno opposto a $v$. Anche $q_mx-p_m$ e $q_{m+1}x-p_{m+1}$ hanno segni opposti, perché le ridotte si alternano ai due lati di $x$. I due addendi di $qx-p=u(q_mx-p_m)+v(q_{m+1}x-p_{m+1})$ hanno allora lo stesso segno, e la somma è grande almeno quanto il primo.

**La legge.** Sia $\tfrac pq=\tfrac kr$ ai minimi termini, con $\bigl|x-\tfrac pq\bigr|<\tfrac1{2q^2}$, e supponiamo che sia diversa da $\tfrac{p_m}{q_m}$. Allora

$$\frac1{q\,q_m}\le\Bigl|\frac pq-\frac{p_m}{q_m}\Bigr|\le\Bigl|x-\frac pq\Bigr|+\frac{|q_mx-p_m|}{q_m}<\frac1{2q^2}+\frac1{2q\,q_m}.$$

Ne segue $\tfrac1{q_m}<\tfrac1q$, cioè $q<q_m$, contro l'ipotesi. $\square$

## Esempi svolti {#esempi}

::: esempio Ridotte di $\tfrac{427}{512}$
Trova le ridotte e il periodo per $n=21$, $a=2$.

**Le divisioni.** $427=0\cdot512+427$; $512=1\cdot427+85$; $427=5\cdot85+2$; $85=42\cdot2+1$; $2=2\cdot1$.

**Le ridotte.** $\tfrac01$, $\tfrac11$, $\tfrac{5\cdot1+0}{5\cdot1+1}=\tfrac56$, $\tfrac{42\cdot5+1}{42\cdot6+1}=\tfrac{211}{253}$.

**Il controllo.** $2^6=64\equiv1$: $r=6$. Poi $2^3=8$, e i fattori sono $\operatorname{MCD}(7,21)=7$ e $\operatorname{MCD}(9,21)=3$.
:::

::: esempio Combinazione di due denominatori parziali
Sempre con $r=6$ ignoto, escono $171$ e $256$. Che cosa si ricava?

**La prima.** $\tfrac{171}{512}$ ha ridotte $0,\tfrac12,\tfrac13,\dots$: denominatore $3$.

**La seconda.** $\tfrac{256}{512}=\tfrac12$: denominatore $2$.

**Insieme.** Il periodo è multiplo di $3$ e di $2$: il più piccolo candidato è $6$, e il controllo lo conferma. Due indizi parziali ne fanno uno completo.
:::

::: esempio Periodo per $n=391$
$n=391$, $a=2$, diciotto controlli, $Q=262\,144$. Esce $y=110\,220$. Quale periodo?

**I quozienti.** $0,2,2,1,1,1,4,92,\dots$: il $92$ dice di fermarsi prima.

**Le ridotte.** $\tfrac12,\tfrac25,\tfrac37,\tfrac5{12},\tfrac8{19},\tfrac{37}{88}$. Il candidato è $88$.

**I fattori.** $2^{88}\equiv1$ e $2^{44}\equiv254$: come [nella prima lezione](unit:algoritmo-di-shor-1), $23$ e $17$.
:::

```python L'algoritmo intero, con le letture estratte a sorte
from math import ceil, gcd, lcm, pi, sin
from random import Random

caso = Random(11)

def lettura(Q, r):
    """Una lettura del primo registro: la macchina quantistica, sostituita dalla sua legge."""
    inizio = caso.randrange(r)
    m, u = ceil((Q - inizio) / r), caso.random()
    for y in range(Q):
        t = pi * (r * y % Q) / Q
        u -= m / Q if t == 0 else sin(m * t) ** 2 / (m * Q * sin(t) ** 2)
        if u < 0:
            return y
    return Q - 1

def denominatore(y, Q, n):
    """L'ultima ridotta di y/Q con denominatore minore di n."""
    a, b, q0, q1 = y, Q, 1, 0
    while b:
        c = a // b
        if c * q1 + q0 >= n:
            break
        a, b, q0, q1 = b, a - c * b, q1, c * q1 + q0
    return q1

def scomponi(n):
    Q, letture = 2 ** (n * n - 1).bit_length(), 0
    while True:
        a, r = caso.randrange(2, n - 1), 1
        if gcd(a, n) > 1:
            continue
        vero = next(k for k in range(1, n) if pow(a, k, n) == 1)       # serve solo a simulare
        while pow(a, r, n) != 1:
            letture += 1
            r = lcm(r, denominatore(lettura(Q, vero), Q, n))
            if r > n:                                  # una lettura lontana ha rovinato il conto
                r = 1
        b = pow(a, r // 2, n)
        if r % 2 == 0 and b != n - 1:
            return letture, a, r, sorted((gcd(b - 1, n), gcd(b + 1, n)))

for n in (15, 21, 35, 77, 91):
    prove = [scomponi(n) for _ in range(40)]
    letture, a, r, f = prove[0]
    media = sum(p[0] for p in prove) / 40
    print(f"n = {n}: a = {a:2}, r = {r:2}, {f[0]} x {f[1]:2}   letture in media {media:.1f}")
>>> uscita
n = 15: a = 11, r =  2, 3 x  5   letture in media 1.9
n = 21: a = 19, r =  6, 3 x  7   letture in media 2.9
n = 35: a = 13, r =  4, 5 x  7   letture in media 2.4
n = 77: a =  3, r = 30, 7 x 11   letture in media 3.9
n = 91: a = 73, r = 12, 7 x 13   letture in media 2.9
```

Il numero medio di letture resta di poche unità anche quando $n$ cresce. Quello che cresce è il lavoro dentro ciascuna.

## Gli errori tipici {#errori}

::: errore Denominatore accettato senza verifica
Una lettura lontana dai picchi, o un numeratore sfortunato, danno un numero sbagliato con l'aria di quello giusto. Il controllo $a^q\equiv1\pmod n$ costa un istante.
:::

::: errore Uso dell'ultima ridotta
L'ultima è $\tfrac yQ$ stessa, con denominatore una potenza di $2$. Quella utile è l'ultima con denominatore minore di $n$.
:::

::: errore Registro di controllo troppo corto
Con $Q$ più piccolo di $n^2$ possono esserci due frazioni compatibili con la stessa lettura, e il metodo sceglie a caso. Esistono varianti con registri più corti, e combinano più letture con un calcolo ordinario più pesante.
:::

## Esercizi {#esercizi}

::: esercizio Ridotte di $\tfrac{85}{512}$ [base]
Trova le ridotte di $\tfrac{85}{512}$ e il periodo proposto, con $n=21$.
>>> soluzione
**Le divisioni.** $512=6\cdot85+2$, $85=42\cdot2+1$, $2=2\cdot1$: quozienti $0,6,42,2$.
---
**Le ridotte.** $0$, $\tfrac16$, $\tfrac{42}{253}$, $\tfrac{85}{512}$. L'ultima con denominatore minore di $21$ è $\tfrac16$: periodo $6$.
:::

::: esercizio Periodo dal multiplo di un denominatore [base]
Esce $341$ su $512$. Che denominatore si trova? Come si arriva al periodo?
>>> soluzione
**Le ridotte.** Quozienti $0,1,1,1,170,\dots$: $0,1,\tfrac12,\tfrac23$. Denominatore $3$.
---
**Il controllo.** $2^3=8\not\equiv1$. Con il doppio, $2^6\equiv1$. La lettura era vicina a $\tfrac46$.
:::

::: esercizio Probabilità di successo con una o due letture [medio]
Per $r=6$ e letture tutte sui picchi, con $k$ uniforme fra $0$ e $5$: con quale probabilità una lettura dà $6$? E il minimo comune multiplo di due denominatori?
>>> soluzione
**Una.** I denominatori per $k=0,\dots,5$ sono $1,6,3,2,3,6$: due su sei, $\tfrac13$.
---
**Due.** Il fattore $2$ manca se entrambi i $k$ sono pari: $\tfrac14$. Il fattore $3$ manca se entrambi sono multipli di $3$: $\tfrac19$. Sono indipendenti: $\bigl(1-\tfrac14\bigr)\bigl(1-\tfrac19\bigr)=\tfrac34\cdot\tfrac89=\tfrac23$.
---
**La lettura.** Una lettura in più raddoppia la probabilità. In generale il prodotto $\prod\bigl(1-\tfrac1{p^2}\bigr)$ sui primi che dividono $r$ resta sempre sopra $\tfrac6{\pi^2}$.
:::

::: esercizio Tolleranza ottenuta con un qubit in più [medio]
Con $Q\ge2n^2$ dimostra che anche una lettura a distanza di un posto intero da $k\tfrac Qr$ porta alla frazione giusta. Come cambia la probabilità garantita?
>>> soluzione
**La distanza.** $\bigl|\tfrac yQ-\tfrac kr\bigr|\le\tfrac1Q\le\tfrac1{2n^2}<\tfrac1{2r^2}$: la legge si applica.
---
**La probabilità.** Diventano buoni entrambi i posti attorno a ogni picco. Per la [stima di fase](unit:stima-di-fase-3) insieme escono almeno l'$81\%$ delle volte, il doppio del $40\%$ di prima. Un qubit in più vale un'esecuzione risparmiata su due.
:::

::: esercizio Identità fra ridotte consecutive [avanzato]
Dimostra per induzione che $p_{m+1}q_m-p_mq_{m+1}=\pm1$, usando le formule $p_{m+1}=c\,p_m+p_{m-1}$ e $q_{m+1}=c\,q_m+q_{m-1}$. Che cosa ne segue per le ridotte?
>>> soluzione
**Il passo.** $p_{m+1}q_m-p_mq_{m+1}=(cp_m+p_{m-1})q_m-p_m(cq_m+q_{m-1})=-(p_mq_{m-1}-p_{m-1}q_m)$: cambia il segno e il valore resta.
---
**La partenza.** Con $\tfrac{p_{-1}}{q_{-1}}=\tfrac10$ e $\tfrac{p_0}{q_0}=\tfrac{c_0}1$ si ha $c_0\cdot0-1\cdot1=-1$.
---
**Le conseguenze.** Le ridotte sono già ai minimi termini, perché un divisore comune di $p_m$ e $q_m$ dividerebbe $1$. Due ridotte successive distano $\tfrac1{q_mq_{m+1}}$, sempre meno. $\square$
:::

## Hai capito? {#domande}

::: domanda Quoziente elevato e ridotta utile
Nelle divisioni di una lettura compaiono i quozienti $0,3,1,2,97,\dots$ Dove ci si ferma?
( ) Dopo il $97$, che è il più importante. | Il denominatore diventerebbe enorme.
(x) Prima del $97$. | Un quoziente grande segnala che la ridotta precedente era già vicinissima.
( ) Al primo quoziente diverso da zero. | Si avrebbe una frazione troppo grossolana.
:::

::: domanda Significato di una lettura nulla
La macchina dà $y=0$. Che cosa si impara sul periodo?
( ) Che il periodo divide $Q$. | Lo zero esce anche quando non lo divide.
(x) Nulla: zero è un picco per qualunque periodo. | Corrisponde a $k=0$, e la frazione perde il denominatore.
( ) Che il periodo è $1$. | Lo sarebbe soltanto per $a=1$.
:::

::: domanda Ripartizione fra calcolo quantistico e classico
Nell'algoritmo completo, quale parte richiede la macchina quantistica?
( ) Le frazioni continue. | Sono divisioni fra interi.
(x) Soltanto la lettura vicina a un multiplo di $\tfrac Qr$. | Tutto il resto si fa su un calcolatore ordinario in un istante.
( ) Il controllo dei fattori. | È una moltiplicazione.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La lettura divisa per $Q$ è vicina a $\tfrac kr$: il periodo è il denominatore.
- Le frazioni continue lo trovano con le divisioni di Euclide: si prende l'ultima ridotta con denominatore minore di $n$.
- Con $Q\ge n^2$ la frazione buona è una sola.
- Se la frazione si è semplificata si provano i multipli, o si uniscono due letture; poi si controlla sempre.
:::

**Prima di questa lezione**: [Preparazione dello stato periodico](unit:algoritmo-di-shor-2); [Congruenze e inversi](unit:aritmetica-modulare-2).

**Dopo questa lezione**: [Stima delle risorse per RSA](unit:algoritmo-di-shor-4).

**Per approfondire**: N. D. Mermin, *Quantum Computer Science*, sezione 3.7 e appendice K; G. H. Hardy, E. M. Wright, *An Introduction to the Theory of Numbers*, capitolo X; M. Ekerå, «On completely factoring any integer efficiently in a single run of an order-finding algorithm», 2021.
