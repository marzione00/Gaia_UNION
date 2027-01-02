---
unit: induzione-e-ricorrenze-1
titolo: Principio di induzione
sottotitolo: Dimostrare infiniti casi con due controlli: il primo, e il passaggio da ciascuno al successivo
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Regioni di un cerchio tagliato da corde
Su una circonferenza si segnano dei punti e si uniscono a due a due con tutte le corde, in modo che tre corde non passino mai per lo stesso punto interno. Con $1,2,3,4,5$ punti il cerchio si divide in $1,2,4,8,16$ regioni. E con sei punti?
:::

Verrebbe da dire $32$. Contando con pazienza se ne trovano $31$. Cinque casi concordi hanno suggerito la regola sbagliata, e il sesto l'ha smentita. In matematica le regole che valgono «per ogni $n$» si incontrano di continuo, e quasi sempre nascono così, guardando i primi casi. Occorre un modo per distinguere quelle vere da quelle che stanno per cedere, senza controllarne infinite.

## L'idea in parole {#idea}

::: idea Dal caso al successivo
Invece di verificare la formula per ogni $n$, si guarda **che cosa cambia** passando da $n$ a $n+1$. Se la formula cresce esattamente quanto cresce la cosa che descrive, e se era giusta all'inizio, resterà giusta per sempre. I controlli sono due: la partenza e il passo.
:::

Somiglia a confrontare due orologi. Se segnano la stessa ora a mezzogiorno e avanzano alla stessa velocità, saranno d'accordo a qualunque ora, e nessuno ha bisogno di guardarli tutto il giorno.

L'analogia ha due limiti.

- Due orologi veri si scostano poco a poco. Qui il passo deve essere esatto: un errore di un'unità, anche una volta sola, rende falsa la formula da lì in poi.
- Gli orologi si possono controllare in un momento qualsiasi. L'induzione dimostra una formula già scritta, e trovarla è un lavoro diverso: si guarda, si prova, si indovina.

## L'esperimento guidato {#esperimento}

::: previsione Somma dei primi numeri dispari
Si sommano i primi cento numeri dispari, $1+3+5+\dots+199$. Quanto fa?
( ) $5050$
(x) $10\,000$
( ) $9900$
( ) $19\,900$
>>> esito
Le prime somme sono $1,4,9,16,25$: quadrati perfetti. Con cento addendi si trova $100^2$. Il laboratorio mostra perché: il numero dispari successivo è lo strato che trasforma un quadrato nel quadrato seguente.
:::

::: laboratorio ricorrenze
{"vista":"figure","figura":"dispari","n":5,"scelte":[{"nome":"1 + 3 + 5 + …","figura":"dispari","n":5},{"nome":"1 + 2 + 3 + …","figura":"triangolari","n":5}]}
---
Muovi il cursore di uno strato alla volta. Quanti quadretti ha lo strato giallo, in funzione di $n$? Nel secondo esempio i quadretti scuri sono una copia capovolta della scala: quanto è grande il rettangolo intero?
:::

Lo strato numero $n$ gira attorno a un quadrato di lato $n-1$: ha $n-1$ quadretti sopra, $n-1$ a lato e uno nell'angolo, in tutto $2n-1$. È proprio il numero dispari di posto $n$. Nel secondo esempio la scala e la sua copia riempiono un rettangolo $n\times(n+1)$, quindi la scala vale la metà.

## Il formalismo {#formalismo}

Sia $P(n)$ una frase che dipende dal numero naturale $n$, per esempio «$1+3+\dots+(2n-1)=n^2$».

::: legge Principio di induzione
Se $P(n_0)$ è vera (**base**) e se per ogni $n\ge n_0$ da $P(n)$ segue $P(n+1)$ (**passo**), allora $P(n)$ è vera per ogni $n\ge n_0$.
:::

Nel passo la frase $P(n)$ si chiama **ipotesi induttiva**. Si suppone vera per un $n$ qualsiasi, e serve a dimostrare la successiva. Il passo afferma $P(n)\to P(n+1)$, e da solo tace sulla verità di entrambe.

::: lettura Il passo, disegnato
{"w":420,"h":236,"items":[{"t":"rect","p":[62,176,28,28],"c":"force","parte":"q"},{"t":"rect","p":[62,144,28,28],"c":"force","parte":"q"},{"t":"rect","p":[62,112,28,28],"c":"force","parte":"q"},{"t":"rect","p":[62,80,28,28],"c":"force","parte":"q"},{"t":"rect","p":[62,48,28,28],"c":"force","parte":"q"},{"t":"rect","p":[62,16,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[94,176,28,28],"c":"force","parte":"q"},{"t":"rect","p":[94,144,28,28],"c":"force","parte":"q"},{"t":"rect","p":[94,112,28,28],"c":"force","parte":"q"},{"t":"rect","p":[94,80,28,28],"c":"force","parte":"q"},{"t":"rect","p":[94,48,28,28],"c":"force","parte":"q"},{"t":"rect","p":[94,16,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[126,176,28,28],"c":"force","parte":"q"},{"t":"rect","p":[126,144,28,28],"c":"force","parte":"q"},{"t":"rect","p":[126,112,28,28],"c":"force","parte":"q"},{"t":"rect","p":[126,80,28,28],"c":"force","parte":"q"},{"t":"rect","p":[126,48,28,28],"c":"force","parte":"q"},{"t":"rect","p":[126,16,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[158,176,28,28],"c":"force","parte":"q"},{"t":"rect","p":[158,144,28,28],"c":"force","parte":"q"},{"t":"rect","p":[158,112,28,28],"c":"force","parte":"q"},{"t":"rect","p":[158,80,28,28],"c":"force","parte":"q"},{"t":"rect","p":[158,48,28,28],"c":"force","parte":"q"},{"t":"rect","p":[158,16,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[190,176,28,28],"c":"force","parte":"q"},{"t":"rect","p":[190,144,28,28],"c":"force","parte":"q"},{"t":"rect","p":[190,112,28,28],"c":"force","parte":"q"},{"t":"rect","p":[190,80,28,28],"c":"force","parte":"q"},{"t":"rect","p":[190,48,28,28],"c":"force","parte":"q"},{"t":"rect","p":[190,16,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,176,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,144,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,112,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,80,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,48,28,28],"c":"force2","parte":"s"},{"t":"rect","p":[222,16,28,28],"c":"force2","parte":"s"},{"t":"poly","pts":[[57,11],[255,11],[255,209],[57,209]],"close":true,"c":"force3","w":2.4,"parte":"t"},{"t":"text","p":[140.0,230],"s":"n","c":"force","size":18,"i":true,"parte":"q"},{"t":"text","p":[40,132.0],"s":"n","c":"force","size":18,"i":true,"parte":"q"},{"t":"text","p":[274,42],"s":"due bracci da n","c":"force2","size":15,"a":"start","parte":"s"},{"t":"text","p":[274,62],"s":"e un angolo","c":"force2","size":15,"a":"start","parte":"s"},{"t":"text","p":[274,110],"s":"lato n + 1","c":"force3","size":15,"a":"start","parte":"t"}]}
---
$$\parte{q}{n^2}+\parte{s}{(2n+1)}=\parte{t}{(n+1)^2}$$

[q] $n^2$ : l'ipotesi induttiva: i primi $n$ dispari riempiono il quadrato
[s] $2n+1$ : il dispari successivo: due bracci lunghi $n$ e un angolo
[t] $(n+1)^2$ : la tesi: il quadrato di lato $n+1$
:::

Una dimostrazione per induzione si scrive sempre con le stesse quattro mosse.

| Mossa | Per la somma dei dispari |
|---|---|
| si dichiara $P(n)$ | $1+3+\dots+(2n-1)=n^2$, per $n\ge1$ |
| base | $n=1$: $1=1^2$ |
| passo | $\underbrace{1+3+\dots+(2n-1)}_{n^2}+(2n+1)=n^2+2n+1=(n+1)^2$ |
| conclusione | $P(n)$ vale per ogni $n\ge1$ |

La stessa tecnica dimostra le somme che si incontrano più spesso. In ognuna il passo consiste nell'aggiungere un addendo ai due membri e nel raccogliere: se la formula è giusta, il raccoglimento riesce sempre.

::: legge Somme notevoli
$1+2+\dots+n=\dfrac{n(n+1)}2,\qquad 1^2+2^2+\dots+n^2=\dfrac{n(n+1)(2n+1)}6,\qquad 1+2+4+\dots+2^{n}=2^{n+1}-1$
:::

Vale anche per disuguaglianze e divisibilità, e lì il passo richiede un po' di attenzione. Per una disuguaglianza $f(n)<g(n)$ basta che $g$ cresca almeno quanto $f$. Per la divisibilità si riscrive il caso $n+1$ in modo da farvi comparire il caso $n$, più qualcosa che si divide da sé.

Resta da capire da dove venga una formula, prima di dimostrarla. Un metodo semplice è guardare le **differenze** fra termini vicini. Se sono costanti, la formula è di primo grado; se sono costanti le differenze delle differenze, è di secondo grado, e così via. Per i quadrati $1,4,9,16,25$ le differenze sono $3,5,7,9$ e quelle successive $2,2,2$. Per la somma dei quadrati $1,5,14,30,55$ si trovano $4,9,16,25$, poi $5,7,9$, poi $2,2$: tre passaggi, quindi un polinomio di terzo grado, e i suoi coefficienti si ricavano da quattro valori. Se invece le differenze riproducono la successione di partenza, come in $1,2,4,8,16$, si ha davanti un'esponenziale. Il metodo suggerisce, e la dimostrazione decide.

::: approfondimento Formula delle regioni del cerchio
Le regioni si contano ragionando sulle aggiunte, come nell'induzione. Si parte dal cerchio intero, una regione. Ogni corda nuova attraversa alcune zone e le taglia in due: aggiunge una regione, più una per ogni corda che incontra. Alla fine le regioni sono $1$, più il numero delle corde, più il numero dei punti d'incontro. Le corde sono quante le coppie di punti; gli incontri sono quanti i gruppi di quattro punti, perché quattro punti danno un solo incrocio, quello delle diagonali. Con sei punti: $1+15+15=31$. La formula generale, $1+\binom n2+\binom n4$, coincide con $2^{n-1}$ finché $n\le5$, e per una ragione precisa: $\binom n2+\binom n4+1$ è la somma dei primi cinque numeri di una riga del triangolo di Tartaglia, che fino alla quinta è la riga intera. La stazione sulla combinatoria spiega queste parole.
:::

## Le dimostrazioni {#dimostrazione}

**Perché il principio funziona.** Supponiamo che base e passo valgano, e che $P$ fallisca per qualche numero $\ge n_0$. Fra i numeri in cui fallisce ce n'è uno **più piccolo**, $m$. Per la base $m\neq n_0$, quindi $m-1\ge n_0$, e per come si è scelto $m$ la frase $P(m-1)$ è vera. Il passo dà allora $P(m)$, contro l'ipotesi. $\square$

**La somma dei quadrati.** Base: $1=\tfrac{1\cdot2\cdot3}6$. Passo: $\tfrac{n(n+1)(2n+1)}6+(n+1)^2=\tfrac{(n+1)\left(2n^2+n+6n+6\right)}6=\tfrac{(n+1)(n+2)(2n+3)}6$, che è la formula con $n+1$ al posto di $n$. $\square$

## Esempi svolti {#esempi}

::: esempio Divisibilità di $n^3-n$ per tre
Dimostrare che $n^3-n$ è divisibile per $3$ per ogni $n\ge0$.

**Base.** $0^3-0=0$, divisibile.

**Passo.** $(n+1)^3-(n+1)=n^3+3n^2+3n+1-n-1=(n^3-n)+3(n^2+n)$.

**La lettura.** Il primo pezzo è divisibile per ipotesi induttiva, il secondo perché ha un fattore $3$. $\square$
:::

::: esempio Disuguaglianza valida da un certo indice
Per quali $n$ vale $2^n>n^2$?

**I primi casi.** Vera per $n=0,1$, falsa per $2,3,4$, vera per $5$: $32>25$. Si congettura $n\ge5$.

**Il passo.** Se $2^n>n^2$, allora $2^{n+1}>2n^2$, e $2n^2\ge(n+1)^2$ quando $n^2-2n-1\ge0$, cioè per $n\ge3$.

**La base decide.** Il passo funziona già da $3$; la frase è vera da $5$, e da lì si parte. $\square$
:::

::: esempio Regioni del piano tagliato da rette
Con $n$ tagli dritti, quante parti si ottengono al massimo?

**Il passo in figura.** Un taglio nuovo incontra al massimo gli $n$ precedenti, ed è diviso da essi in $n+1$ tratti. Ogni tratto divide in due una parte: se ne aggiungono $n+1$.

**La formula.** $1+1+2+\dots+n=1+\tfrac{n(n+1)}2$: $2,4,7,11,16$ parti con $1,2,3,4,5$ tagli.

**L'induzione è nascosta.** «Se ne aggiungono $n+1$» è il passo, e la somma dei primi $n$ numeri raccoglie tutti i passi.
:::

Il programma confronta tre congetture con i valori veri, e trova dove la prima cede.

```python Congetture alla prova
from math import comb

prove = {
    "corde nel cerchio, 2^(n-1)": (lambda n: 1 + comb(n, 2) + comb(n, 4), lambda n: 2**(n - 1)),
    "somma dei quadrati": (lambda n: sum(k * k for k in range(1, n + 1)),
                          lambda n: n * (n + 1) * (2 * n + 1) // 6),
    "somma dei cubi": (lambda n: sum(k**3 for k in range(1, n + 1)),
                       lambda n: (n * (n + 1) // 2)**2),
}
for nome, (vero, formula) in prove.items():
    errata = next((n for n in range(1, 1001) if vero(n) != formula(n)), None)
    print(f"{nome:27}", f"cede a n = {errata}" if errata else "regge fino a 1000: da dimostrare")
>>> uscita
corde nel cerchio, 2^(n-1)  cede a n = 6
somma dei quadrati          regge fino a 1000: da dimostrare
somma dei cubi              regge fino a 1000: da dimostrare
```

La terza riga nasconde una sorpresa: la somma dei primi $n$ cubi è il **quadrato** della somma dei primi $n$ numeri. Il programma la suggerisce, l'induzione la dimostra, e il quinto esercizio chiede di farlo.

## Gli errori tipici {#errori}

::: errore Omissione del caso base
Per $P(n)$: «$n=n+1$» il passo funziona, perché da $n=n+1$ segue $n+1=n+2$. La frase è falsa per ogni $n$. Senza base la catena di implicazioni è corretta e priva di un punto di partenza.
:::

::: errore Tesi assunta nel passo induttivo
Nel passo si suppone $P(n)$ e si arriva a $P(n+1)$. Scrivere subito $P(n+1)$ e manipolarla fino a qualcosa di vero rovescia il ragionamento. Conviene partire dal membro sinistro del caso $n+1$ e trasformarlo.
:::

::: errore Passo che non usa l'ipotesi
Se l'ipotesi induttiva non serve mai, o la dimostrazione era diretta e l'induzione superflua, oppure è sfuggito un errore. Vale la pena segnare il punto esatto in cui $P(n)$ entra in gioco.
:::

## Esercizi {#esercizi}

::: esercizio Somma delle potenze di due [base]
Dimostra per induzione che $1+2+4+\dots+2^n=2^{n+1}-1$ per ogni $n\ge0$.
>>> soluzione
**Base.** $n=0$: $1=2-1$.
---
**Passo.** $\big(2^{n+1}-1\big)+2^{n+1}=2\cdot2^{n+1}-1=2^{n+2}-1$. $\square$
---
**In binario.** La formula dice che $111\dots1$, con $n+1$ cifre, è il numero che precede $1000\dots0$.
:::

::: esercizio Applicazione delle somme notevoli [base]
Calcola $1+2+\dots+200$; $51+52+\dots+100$; $1^2+2^2+\dots+20^2$.
>>> soluzione
**La prima.** $\tfrac{200\cdot201}2=20\,100$.
---
**La seconda.** $5050-1275=3775$, la somma fino a $100$ meno quella fino a $50$.
---
**La terza.** $\tfrac{20\cdot21\cdot41}6=2870$.
:::

::: esercizio Divisibilità di $8^n-1$ [medio]
Dimostra che $8^n-1$ è divisibile per $7$ per ogni $n\ge0$. Per quale $k$ la stessa idea mostra che $k$ divide $10^n-1$?
>>> soluzione
**Base.** $8^0-1=0$.
---
**Passo.** $8^{n+1}-1=8\cdot8^n-8+7=8(8^n-1)+7$: somma di due multipli di $7$. $\square$
---
**In generale.** $a^{n+1}-1=a(a^n-1)+(a-1)$: divide $a-1$. Per $10^n-1$ è $k=9$, e infatti si ottiene $99\dots9$.
:::

::: esercizio Disuguaglianza di Bernoulli [medio]
Dimostra che $(1+x)^n\ge1+nx$ per ogni $x\ge-1$ e ogni $n\ge0$. Dove si usa $x\ge-1$?
>>> soluzione
**Base.** $1\ge1$.
---
**Passo.** $(1+x)^{n+1}=(1+x)^n(1+x)\ge(1+nx)(1+x)$. Per moltiplicare una disuguaglianza per $1+x$ serve $1+x\ge0$: ecco l'ipotesi.
---
**Si sviluppa.** $1+(n+1)x+nx^2\ge1+(n+1)x$, perché $nx^2\ge0$. $\square$
---
**Che cosa dice.** Un interesse composto supera sempre quello semplice, con lo stesso tasso.
:::

::: esercizio Somma dei cubi [avanzato]
Dimostra che $1^3+2^3+\dots+n^3=\left(\dfrac{n(n+1)}2\right)^2$. Poi ricava quanto si aggiunge al quadrato di $T_n=\tfrac{n(n+1)}2$ per ottenere quello di $T_{n+1}$, senza sviluppare i cubi.
>>> soluzione
**Base.** $1=1^2$.
---
**Passo.** $\dfrac{n^2(n+1)^2}4+(n+1)^3=\dfrac{(n+1)^2\left(n^2+4n+4\right)}4=\dfrac{(n+1)^2(n+2)^2}4$. $\square$
---
**In figura.** $T_{n+1}^2-T_n^2=(T_{n+1}-T_n)(T_{n+1}+T_n)$, un altro strato attorno a un quadrato. La differenza è $n+1$.
---
**La somma.** $T_{n+1}+T_n=\tfrac{(n+1)(n+2+n)}2=(n+1)^2$. Il prodotto è $(n+1)^3$: lo strato è un cubo.
:::

## Hai capito? {#domande}

::: domanda Ipotesi lecita nel passo induttivo
Nel passo induttivo che cosa è lecito usare?
( ) Che $P(n)$ è vera per ogni $n$. | È la tesi intera.
(x) Che $P(n)$ è vera per l'$n$ di cui si sta parlando. | Da qui si ricava $P(n+1)$, e niente di più.
( ) Che $P(n+1)$ è vera. | È ciò che va dimostrato.
:::

::: domanda Caso base diverso da zero
Si dimostra che $P(7)$ è vera e che $P(n)\to P(n+1)$ per ogni $n\ge4$. Che cosa si conclude?
( ) $P(n)$ per ogni $n\ge4$. | Fra $4$ e $6$ manca una base, e il passo procede in avanti soltanto.
(x) $P(n)$ per ogni $n\ge7$. | Si parte dalla base e si usa il passo da lì in poi.
( ) Niente, base e passo devono cominciare insieme. | Basta che il passo valga dalla base in avanti.
:::

::: domanda Regolarità apparente di una successione
Quale insegnamento dà la successione $1,2,4,8,16,31$?
(x) Pochi casi concordi suggeriscono una formula, e il passo la decide. | Provando il passo si scopre che le regioni aggiunte raddoppiano soltanto all'inizio.
( ) Le formule con le potenze di due sono inaffidabili. | $1+2+\dots+2^n=2^{n+1}-1$ è un teorema.
( ) Servono almeno dieci casi prima di fidarsi. | Esistono regole che cedono dopo milioni di casi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Due controlli bastano per infiniti casi: la base e il passo.
- Nel passo si guarda che cosa si aggiunge andando da $n$ a $n+1$.
- $1+2+\dots+n=\tfrac{n(n+1)}2$; $1+3+\dots+(2n-1)=n^2$; $1+2+\dots+2^n=2^{n+1}-1$.
- L'induzione dimostra. A trovare la formula servono esempi, disegni e prudenza.
:::

**Prima di questa lezione**: [Tecniche di dimostrazione](unit:logica-3).

**Dopo questa lezione**: [Induzione forte e principio del minimo](unit:induzione-e-ricorrenze-2); per i programmi, [Ricorsione e induzione](unit:ricorsione-2).

**Per approfondire**: R. Courant e H. Robbins, *Che cos'è la matematica?*, il capitolo 1; G. Pólya, *La scoperta matematica*.
