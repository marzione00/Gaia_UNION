---
unit: lambda-calcolo-tipi-e-correttezza-2
titolo: Sostituzione, riduzione, forma normale
sottotitolo: Nomi che si scontrano, ordini che finiscono e ordini che girano per sempre, e un termine che si richiama da solo
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Cattura di una variabile
Il termine è $(\lambda x.\lambda y.\,x)\;y$: una funzione che ricorda il primo argomento e ignora il secondo. Il primo studente sostituisce $x$ con $y$ e scrive $\lambda y.\,y$. Il secondo cambia prima nome alla variabile interna, e ottiene $\lambda z.\,y$. Applicati ad $a$, il primo termine dà $a$ e il secondo dà $y$. La regola era una sola. Chi ha sbagliato?
:::

Ha sbagliato il primo. La $y$ dell'argomento era una persona, e la $y$ interna un'altra con lo stesso nome. Mettendole nella stessa stanza le ha confuse.

## L'idea in parole {#idea}

::: idea Due Marco nella stessa classe
In una classe c'è già un Marco, e tutti dicono «Marco porta il pallone» per dire lui. Arriva un altro Marco. Se nessuno interviene, la frase cambia significato, senza che una parola sia cambiata. La soluzione è banale: uno dei due diventa «Marco B.», e tutte le frasi che parlavano di lui si aggiornano. Il nome di chi appartiene **alla stanza** si può cambiare liberamente, purché lo si faccia ovunque.
:::

L'analogia ha due limiti.

- Una persona esiste anche fuori dalla classe. Una variabile legata è soltanto un segnaposto: cambiandole nome il termine resta lo stesso.
- In una classe basta l'attenzione. Un programma deve farlo sempre, da solo, a ogni sostituzione.

## L'esperimento guidato {#esperimento}

::: previsione Ordine di riduzione e terminazione
$\Omega=(\lambda x.\,x\;x)\,(\lambda x.\,x\;x)$ si riduce a sé stesso, per sempre. Che cosa succede a $(\lambda x\,y.\,x)\;a\;\Omega$?
( ) Gira per sempre, qualunque cosa si faccia.
( ) Dà $a$, qualunque cosa si faccia.
(x) Dà $a$ se si comincia da fuori, gira per sempre se si comincia dagli argomenti.
( ) Dà $\Omega$.
>>> esito
La funzione butta via il secondo argomento. Riducendo prima **lei**, $\Omega$ sparisce senza essere mai toccato. Riducendo prima l'argomento, si aspetta la fine di qualcosa che non finisce.
:::

::: laboratorio lambda
{"vista":"riduci","scelte":[{"nome":"un argomento che gira","termine":"K a OMEGA","strategia":"dentro"},{"nome":"un argomento usato due volte","termine":"(\\x. x x) (I b)","strategia":"fuori"},{"nome":"due nomi uguali","termine":"(\\x y. x y) y a","strategia":"fuori"},{"nome":"un termine che si richiama","termine":"Y F","strategia":"fuori"}],"passo":0}
---
Cambia «che cosa si riduce» nei primi due casi e conta i passi. Nel secondo, quale ordine lavora di meno, e perché? Nel terzo cerca l'apostrofo: chi lo ha messo?
:::

## Il formalismo {#formalismo}

In $\lambda x.\,t$ la $x$ è **legata**: appartiene a quella funzione. Una variabile che non appartiene a nessuna $\lambda$ che la contiene è **libera**.

::: definizione Equivalenza per cambio di nome
Cambiare il nome di una variabile legata, in tutte le sue occorrenze e con un nome nuovo, dà lo **stesso** termine: $\lambda x.\,x=\lambda y.\,y$.
:::

Succede anche altrove. $\int_0^1x\,dx$ e $\int_0^1t\,dt$ sono lo stesso numero, e in $\sum_{k=1}^nk^2$ la $k$ si può chiamare come si vuole.

::: definizione Sostituzione corretta
$t[x:=u]$ mette $u$ al posto delle $x$ **libere** di $t$. Se una $\lambda y$ di $t$ rischia di catturare una $y$ libera di $u$, prima si cambia nome a quella $y$.
:::

::: lettura Ogni variabile indica la sua lambda
{"w":384,"h":168,"items":[{"t":"text","p":[52,96],"s":"λx.","c":"force","size":26,"parte":"x"},{"t":"text","p":[122,96],"s":"λy.","c":"force2","size":26,"parte":"y"},{"t":"text","p":[212,96],"s":"y","c":"force2","size":26,"parte":"y"},{"t":"text","p":[272,96],"s":"x","c":"force","size":26,"parte":"x"},{"t":"text","p":[332,96],"s":"z","c":"force4","size":26,"parte":"l"},{"t":"poly","pts":[[212.0,72.0],[211.6,67.6],[210.5,63.2],[208.6,59.0],[206.0,55.0],[202.7,51.3],[198.8,48.0],[194.4,45.0],[189.5,42.6],[184.2,40.6],[178.6,39.2],[172.9,38.3],[167.0,38.0],[161.1,38.3],[155.4,39.2],[149.8,40.6],[144.5,42.6],[139.6,45.0],[135.2,48.0],[131.3,51.3],[128.0,55.0],[125.4,59.0],[123.5,63.2]],"c":"force2","w":2.4,"parte":"y"},{"t":"arrow","p":[123.5,63.2,122,76],"c":"force2","w":2.4,"parte":"y"},{"t":"poly","pts":[[272.0,72.0],[271.1,63.6],[268.3,55.4],[263.6,47.5],[257.3,40.0],[249.3,33.0],[239.8,26.7],[229.0,21.2],[217.0,16.6],[204.1,12.9],[190.5,10.2],[176.4,8.5],[162.0,8.0],[147.6,8.5],[133.5,10.2],[119.9,12.9],[107.0,16.6],[95.0,21.2],[84.2,26.7],[74.7,33.0],[66.7,40.0],[60.4,47.5],[55.7,55.4]],"c":"force","w":2.4,"parte":"x"},{"t":"arrow","p":[55.7,55.4,52,76],"c":"force","w":2.4,"parte":"x"},{"t":"text","p":[332,52],"s":"libera","c":"force4","size":14,"parte":"l"},{"t":"text","p":[52,150],"s":"λ","c":"force","size":26,"parte":"x"},{"t":"text","p":[122,150],"s":"λ","c":"force2","size":26,"parte":"y"},{"t":"text","p":[212,150],"s":"1","c":"force2","size":26,"parte":"y"},{"t":"text","p":[272,150],"s":"2","c":"force","size":26,"parte":"x"},{"t":"text","p":[332,150],"s":"z","c":"force4","size":26,"parte":"l"},{"t":"line","p":[20,116,364,116],"c":"muted","w":1.2}]}
---
$$\lambda \parte{x}{x}.\;\lambda \parte{y}{y}.\;\parte{y}{y}\;\parte{x}{x}\;\parte{l}{z}\qquad\longleftrightarrow\qquad\lambda\;\lambda\;\parte{y}{1}\;\parte{x}{2}\;\parte{l}{z}$$

[x] $x$ : legata alla prima lambda; da dove sta ne deve risalire due
[y] $y$ : legata alla seconda, la più vicina
[l] $z$ : libera: il suo significato viene da fuori
:::

A destra c'è lo stesso termine scritto **senza nomi**: ogni variabile dice quante lambda risalire. Molti compilatori lavorano così, e due termini uguali a meno dei nomi diventano identici.

::: definizione Forma normale
Un termine è in **forma normale** se nessuna riduzione è possibile. È il «risultato» del calcolo.
:::

::: legge Unicità della forma normale e strategia
- Se da un termine si arriva a due forme normali, sono lo stesso termine.
- Se una forma normale esiste, la si trova riducendo sempre la funzione **più esterna e più a sinistra**.
:::

L'ordine quindi cambia il **tempo**, e a volte decide se si arriva. Il risultato, quando c'è, è uno solo.

::: legge Combinatore di punto fisso
Sia $Y=\lambda f.\,(\lambda x.\,f\,(x\;x))\,(\lambda x.\,f\,(x\;x))$. Per ogni $F$, i termini $Y\,F$ e $F\,(Y\,F)$ si riducono a uno stesso termine. Un termine come $Y$ si chiama **combinatore di punto fisso**.
:::

È la ricorsione, senza dare un nome alla funzione. $F$ è un «passo» che riceve sé stesso già finito, per esempio $F=\lambda g\,n.\;\text{se }n=0\text{ allora }1\text{ altrimenti }n\cdot g(n-1)$, e $Y\,F$ è il fattoriale.

::: approfondimento Valutazione pigra e valutazione stretta
La maggior parte dei linguaggi calcola gli argomenti **prima** di chiamare la funzione: ogni argomento si calcola una volta sola, anche se è usato dieci volte. Il linguaggio Haskell fa il contrario, con un'astuzia. Rimanda ogni calcolo a quando serve, e se lo ha già fatto lo riusa. Così può contenere liste infinite: `take 5 [1..]` prende cinque numeri da un elenco senza fine. Lo stesso accade in piccolo quasi ovunque. In `if x != 0 and 10 / x > 1` la divisione resta in attesa, e con $x=0$ nessuno la calcola mai.
:::

## Le dimostrazioni {#dimostrazione}

**$Y\,F$ si richiama.** Sia $W=\lambda x.\,F\,(x\;x)$. Allora

$$Y\,F\longrightarrow W\,W=(\lambda x.\,F\,(x\;x))\,W\longrightarrow F\,(W\,W).$$

D'altra parte $F\,(Y\,F)\longrightarrow F\,(W\,W)$, riducendo dentro. I due termini si incontrano. $\square$

**Una forma normale sola, l'idea.** Church e Rosser dimostrarono nel $1936$ la proprietà del **rombo**: se da $t$ si arriva a $u$ per una strada e a $v$ per un'altra, esiste un $w$ raggiungibile sia da $u$ sia da $v$. Se $u$ e $v$ sono in forma normale, da lì ogni movimento è impossibile. Allora $w$ è uguale a entrambi, quindi $u=v$. Per il rombo si considerano le riduzioni **parallele**, che contraggono in un colpo tutte le funzioni segnate: due scelte di segni si completano sempre a vicenda. $\square$

**Sapere se si arriva è impossibile.** Il lambda calcolo imita ogni macchina di Turing: si può costruire un termine che raggiunge una forma normale esattamente quando la macchina si ferma. Un algoritmo che riconosca i termini con forma normale deciderebbe l'[arresto](unit:indecidibilita-e-riduzioni-2). $\square$

## Esempi svolti {#esempi}

::: esempio Passi di riduzione in due ordini
**Il termine.** $(\lambda x.\,x\;x)\,(I\;b)$, con $I=\lambda x.\,x$.

**Da fuori.** $(I\;b)\,(I\;b)\to b\,(I\;b)\to b\;b$: tre passi. L'argomento è stato copiato prima di essere calcolato, e il lavoro è doppio.

**Dagli argomenti.** $(\lambda x.\,x\;x)\;b\to b\;b$: due passi.

**La morale.** Da fuori si arriva sempre, se si può arrivare. Dagli argomenti si va spesso più in fretta, con il rischio di non arrivare.
:::

::: esempio Macro e cattura in C
**La macro.** In C si può definire una regola di riscrittura per scambiare due variabili: `#define SCAMBIA(a, b) { int t = a; a = b; b = t; }`. Il compilatore copia il testo al posto della chiamata, sostituendo $a$ e $b$.

**Il guasto.** Con le variabili `x` e `y` funziona. Con `t` e `y` diventa `{ int t = t; t = y; y = t; }`: la `t` di chi chiama è stata catturata da quella della macro, e lo scambio fallisce in silenzio.

**Il rimedio.** Una **funzione** al posto della macro, perché le funzioni sostituiscono valori e tengono separati i nomi. Alcuni linguaggi hanno macro «igieniche», che cambiano nome da sole.
:::

Il programma riduce termini scritti senza nomi, dove la cattura è impossibile. Le variabili sono numeri, le funzioni coppie, le applicazioni terne.

```python Ridurre senza nomi
def sposta(t, d, k=1):
    """Aggiunge d alle variabili che escono da k lambda."""
    if isinstance(t, int):
        return t + d if t >= k else t
    if len(t) == 2:
        return ("λ", sposta(t[1], d, k + 1))
    return ("@", sposta(t[1], d, k), sposta(t[2], d, k))

def metti(t, u, k=1):
    """Mette u al posto della variabile k."""
    if isinstance(t, int):
        return sposta(u, k - 1) if t == k else t - (t > k)
    if len(t) == 2:
        return ("λ", metti(t[1], u, k + 1))
    return ("@", metti(t[1], u, k), metti(t[2], u, k))

def passo(t, da_fuori):
    """Il termine dopo una riduzione, oppure None se è in forma normale."""
    if isinstance(t, int):
        return None
    if len(t) == 2:
        corpo = passo(t[1], da_fuori)
        return corpo and ("λ", corpo)
    _, f, a = t
    pronta = isinstance(f, tuple) and len(f) == 2
    if pronta and da_fuori:
        return metti(f[1], a)
    if (g := passo(f, da_fuori)) is not None:
        return ("@", g, a)
    if (b := passo(a, da_fuori)) is not None:
        return ("@", f, b)
    return metti(f[1], a) if pronta else None

def quanti(t, da_fuori, limite=1000):
    for n in range(limite):
        dopo = passo(t, da_fuori)
        if dopo is None:
            return n
        t = dopo
    return "oltre 1000"

def numero(n):
    corpo = 1
    for _ in range(n):
        corpo = ("@", 2, corpo)
    return ("λ", ("λ", corpo))

I, K, A, B = ("λ", 1), ("λ", ("λ", 2)), 8, 9  # A e B sono variabili libere
DOPPIO = ("λ", ("@", 1, 1))
OMEGA = ("@", DOPPIO, DOPPIO)
termini = {
    "K a OMEGA": ("@", ("@", K, A), OMEGA),
    "(\\x. x x) (I b)": ("@", DOPPIO, ("@", I, B)),
    "K a (I (I b))": ("@", ("@", K, A), ("@", I, ("@", I, B))),
    "2 2 2": ("@", ("@", numero(2), numero(2)), numero(2)),
}
print(f"{'termine':18}{'da fuori':>14}{'dagli argomenti':>20}")
for nome, t in termini.items():
    print(f"{nome:18}{quanti(t, True):>14}{quanti(t, False):>20}")
>>> uscita
termine                 da fuori     dagli argomenti
K a OMEGA                      2          oltre 1000
(\x. x x) (I b)                3                   2
K a (I (I b))                  2                   4
2 2 2                         42                  16
```

Nella prima riga soltanto un ordine arriva in fondo. Nella terza vince chi comincia da fuori, perché butta via un argomento prima di calcolarlo. Nell'ultima, che vale $16$, cominciare da fuori ricopia più volte lo stesso lavoro ancora da fare, e i passi quasi si triplicano. Nessuno dei due ordini è il migliore in assoluto.

## Gli errori tipici {#errori}

::: errore Sostituzione senza cambio di nomi
Se una $\lambda y$ sta sopra il posto in cui si mette un termine con una $y$ libera, quella $y$ cambia padrone. Cambiare prima nome alla variabile legata è sempre lecito, e basta.
:::

::: errore Sostituzione di variabili legate
In $(\lambda x.\,x\;(\lambda x.\,x))\;a$ la $x$ interna appartiene alla seconda lambda. Il risultato è $a\;(\lambda x.\,x)$, con la funzione interna intatta.
:::

::: errore Riduzione creduta sempre abbreviante
Se il nome compare molte volte, il termine **cresce**. $(\lambda x.\,x\;x\;x)\,(\lambda x.\,x\;x\;x)$ si allunga a ogni passo, per sempre.
:::

## Esercizi {#esercizi}

::: esercizio Variabili libere e legate [base]
In $\lambda x.\;x\;y\;(\lambda y.\;y\;x\;z)$ quali variabili sono libere? Scrivi il termine senza nomi, lasciando il nome alle libere.
>>> soluzione
**Libere.** La prima $y$, che sta fuori dalla $\lambda y$, e $z$.
---
**Senza nomi.** $\lambda.\;1\;y\;(\lambda.\;1\;2\;z)$: dentro la seconda lambda $x$ è due livelli più su.
:::

::: esercizio Ridenominazione delle variabili legate [base]
Riduci in modo corretto $(\lambda x\,y.\;x\;y)\;y$ e poi $(\lambda x\,y.\;x\;y)\;y\;a$.
>>> soluzione
**Il nome nuovo.** $\lambda x\,y.\;x\;y=\lambda x\,w.\;x\;w$. Allora il primo dà $\lambda w.\;y\;w$.
---
**Con $a$.** $(\lambda w.\;y\;w)\;a\longrightarrow y\;a$. Senza cambiare nome sarebbe uscito $a\;a$.
:::

::: esercizio Forma normale di un punto fisso [medio]
$Y\,F$ può avere una forma normale? Calcola $Y\,(\lambda g.\,a)$ riducendo da fuori. Che cosa succede partendo dagli argomenti?
>>> soluzione
**Da fuori.** Con $F=\lambda g.\,a$: $Y\,F\to W\,W\to F\,(W\,W)\to a$. In tre passi.
---
**Dagli argomenti.** Prima di applicare $F$ si vorrebbe calcolare $W\,W$, che produce un altro $F\,(W\,W)$, e così via per sempre. Per questo i linguaggi che calcolano prima gli argomenti hanno bisogno di una versione di $Y$ che rimandi.
:::

::: esercizio Fattoriale con il combinatore $Y$ [medio]
Con $F=\lambda g\,n.\;\text{se }n=0\text{ allora }1\text{ altrimenti }n\cdot g(n-1)$ calcola $Y\,F\;2$, usando $Y\,F=F\,(Y\,F)$ e facendo i conti con i numeri ordinari.
>>> soluzione
**Primo giro.** $Y\,F\;2=F\,(Y\,F)\;2=2\cdot(Y\,F\;1)$.
---
**Secondo e terzo.** $Y\,F\;1=1\cdot(Y\,F\;0)$ e $Y\,F\;0=1$, perché la condizione sceglie il primo ramo e il secondo resta fermo.
---
**Il risultato.** $2\cdot1\cdot1=2$. Ogni richiamo ha preso una copia fresca di $F$.
:::

::: esercizio Teorema del punto fisso [avanzato]
Dimostra che per ogni $F$ esiste un termine $X$ tale che $F\,X$ e $X$ si riducono a uno stesso termine. Applicalo a SUCC: quale numero sarebbe uguale al proprio successivo? Come si spiega?
>>> soluzione
**L'esistenza.** $X=Y\,F$, per la legge.
---
**Con SUCC.** $X=Y\,\text{SUCC}$ si riduce a $\text{SUCC}\,(W\,W)$, poi a $\text{SUCC}\,(\text{SUCC}\,(W\,W))$, senza fermarsi.
---
**La spiegazione.** $X$ è un termine che nessuna riduzione porta a un numero di Church. I numeri sono alcuni termini fra tanti, e un calcolo che gira per sempre non è un numero. La contraddizione sparisce, e lascia il segno di un sistema in cui tutto si può applicare a tutto. $\square$
:::

## Hai capito? {#domande}

::: domanda Confluenza
Riducendo lo stesso termine in due ordini diversi, uno studente arriva a $a$ e un altro a $b$, due variabili diverse, entrambe in forma normale. Che cosa si conclude?
(x) Che almeno uno dei due ha sbagliato una sostituzione. | Il teorema di Church e Rosser esclude due risultati diversi.
( ) Che il termine gira per sempre. | Entrambi si sono fermati.
( ) Che il termine ha due risultati. | La forma normale, se esiste, è unica.
:::

::: domanda Strategia normalizzante
Vuoi essere certo di trovare la forma normale, se esiste. Che cosa riduci a ogni passo?
( ) Una qualunque, tanto il risultato è lo stesso. | È lo stesso quando ci si arriva, e certi ordini falliscono.
( ) Gli argomenti, prima di passarli. | Un argomento che gira per sempre bloccherebbe tutto.
(x) La funzione più esterna, quella più a sinistra. | È l'ordine garantito dal teorema.
:::

::: domanda Funzione del combinatore $Y$
Che cosa permette di fare il termine $Y$?
(x) Definire funzioni ricorsive in un linguaggio in cui nessuna funzione ha un nome. | $Y\,F$ fornisce a $F$ una copia di sé stesso.
( ) Evitare gli scontri fra nomi. | Per questo si cambia nome alle variabili legate.
( ) Ridurre più in fretta. | Aggiunge passi, e a volte ne aggiunge senza fine.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una variabile legata è un segnaposto: si può sempre cambiarle nome, e a volte si deve.
- La forma normale, se esiste, è una sola, e riducendo da fuori la si trova.
- Alcuni termini girano per sempre, e riconoscerli tutti è impossibile.
- $Y$ costruisce la ricorsione dal nulla.
:::

**Prima di questa lezione**: [Termini e numeri di Church](unit:lambda-calcolo-tipi-e-correttezza-1).

**Dopo questa lezione**: [Sistemi di tipi](unit:lambda-calcolo-tipi-e-correttezza-3).

**Per approfondire**: A. Church, J. B. Rosser, *Some Properties of Conversion*, 1936; B. C. Pierce, *Types and Programming Languages*, 2002.
