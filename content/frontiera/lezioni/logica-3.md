---
unit: logica-3
titolo: Tecniche di dimostrazione
sottotitolo: Quattro strade per arrivare a una certezza che nessun esperimento può dare
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Polinomio di Eulero e controesempi
Prendi $n^2+n+41$ e prova $n=0,1,2,3,\dots$ Ottieni $41,43,47,53,61,71,83,\dots$, tutti primi. Continui fino a $n=39$, e sono ancora tutti primi. Quaranta conferme su quaranta. La formula dà sempre un numero primo?
:::

No: per $n=40$ si ottiene $1681=41\cdot 41$. Si poteva saperlo senza calcolare, perché $40^2+40+41=40\cdot 41+41$, e il $41$ si raccoglie. In un laboratorio quaranta prove concordi sono una buona ragione per credere; sui numeri, che sono infiniti, restano quaranta casi. Per affermare qualcosa di tutti serve un ragionamento che li tratti tutti insieme, cioè una dimostrazione.

## L'idea in parole {#idea}

::: idea Una catena di passi obbligati
Una dimostrazione parte da ciò che si è accettato e arriva alla tesi con passi che chiunque può controllare. Ogni passo è uno dei ragionamenti validi già visti. Se la strada diretta è bloccata, se ne tentano altre: partire dalla negazione della tesi, supporre che tutto vada storto e trovare un assurdo, oppure dividere i casi.
:::

Somiglia a una partita a scacchi commentata. Il commento spiega ogni mossa con una regola del gioco, e chi legge può rifare la partita da solo. La mossa geniale resta difficile da trovare; una volta scritta, verificarla è alla portata di tutti.

L'analogia ha due limiti.

- Una partita vinta riguarda quella partita. Una dimostrazione vale per infiniti casi, perché parla di un elemento qualsiasi senza dire quale.
- Gli scacchi hanno regole fissate una volta per tutte. In matematica anche i punti di partenza, gli **assiomi**, sono una scelta, e assiomi diversi danno teorie diverse.

## L'esperimento guidato {#esperimento}

::: previsione Verifica numerica e dimostrazione
Un'affermazione sui numeri interi è stata verificata al calcolatore fino a un miliardo, senza eccezioni. Che cosa si può dire?
( ) È vera.
( ) È vera con probabilità altissima.
(x) Resta una congettura.
( ) È indimostrabile.
>>> esito
La storia ha esempi severi. Una congettura di Eulero sulle somme di potenze resistette quasi due secoli, finché nel 1966 un calcolatore trovò $27^5+84^5+110^5+133^5=144^5$. Altre affermazioni cadono soltanto oltre numeri che nessuna macchina raggiungerà. I casi verificati sono preziosi per farsi un'idea, e per scoprire presto le affermazioni false.
:::

::: laboratorio verita
{"vista":"confronto","scelte":[{"nome":"per contronominale","formule":["p -> q","!q -> !p"]},{"nome":"per assurdo","formule":["p -> q","(p & !q) -> (r & !r)"]},{"nome":"per casi","formule":["(p | q) -> r","(p -> r) & (q -> r)"]},{"nome":"con la conversa","formule":["p -> q","q -> p"]}]}
---
Ogni esempio mette a confronto ciò che si vuole dimostrare con ciò che si dimostra al suo posto. In quali le due colonne coincidono? Nel secondo, che valore ha $r\land\lnot r$? Prova a riscrivere le formule.
:::

Le prime tre coppie sono equivalenti, e ciascuna autorizza un metodo: dimostrare la seconda formula **è** dimostrare la prima. L'ultima coppia è diversa in due righe su quattro. Chi, per dimostrare $p\to q$, dimostra $q\to p$ ha fatto un lavoro magari corretto, e di un altro teorema.

## Il formalismo {#formalismo}

Un **teorema** è una proposizione con una dimostrazione. Di solito ha la forma «se valgono le **ipotesi**, allora vale la **tesi**». Una proposizione che si crede vera e che attende una dimostrazione è una **congettura**.

::: definizione Dimostrazione
Una **dimostrazione** è un elenco finito di frasi che termina con la tesi. Ogni frase è un'ipotesi, un assioma, un risultato già dimostrato, oppure segue dalle precedenti con un ragionamento valido.
:::

::: lettura Tre strade per la stessa freccia
{"w":420,"h":244,"items":[{"t":"poly","pts":[[112.0,20],[188.0,20],[188.0,60],[112.0,60]],"close":true,"c":"force","w":2.2,"parte":"d"},{"t":"text","p":[150,46],"s":"p","c":"force","size":18,"i":true,"parte":"d"},{"t":"poly","pts":[[292.0,20],[368.0,20],[368.0,60],[292.0,60]],"close":true,"c":"force","w":2.2,"parte":"d"},{"t":"text","p":[330,46],"s":"q","c":"force","size":18,"i":true,"parte":"d"},{"t":"arrow","p":[192,40,286,40],"c":"force","w":3,"parte":"d"},{"t":"text","p":[16,45],"s":"diretta","c":"force","size":15,"a":"start","parte":"d"},{"t":"poly","pts":[[112.0,90],[188.0,90],[188.0,130],[112.0,130]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[150,116],"s":"¬p","c":"force2","size":18,"i":true,"parte":"c"},{"t":"poly","pts":[[292.0,90],[368.0,90],[368.0,130],[292.0,130]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[330,116],"s":"¬q","c":"force2","size":18,"i":true,"parte":"c"},{"t":"arrow","p":[288,110,194,110],"c":"force2","w":3,"parte":"c"},{"t":"text","p":[16,106],"s":"contro-","c":"force2","size":15,"a":"start","parte":"c"},{"t":"text","p":[16,124],"s":"nominale","c":"force2","size":15,"a":"start","parte":"c"},{"t":"poly","pts":[[112.0,160],[188.0,160],[188.0,200],[112.0,200]],"close":true,"c":"force3","w":2.2,"parte":"a"},{"t":"text","p":[150,186],"s":"p","c":"force3","size":18,"i":true,"parte":"a"},{"t":"poly","pts":[[292.0,160],[368.0,160],[368.0,200],[292.0,200]],"close":true,"c":"force3","w":2.2,"parte":"a"},{"t":"text","p":[330,186],"s":"¬q","c":"force3","size":18,"i":true,"parte":"a"},{"t":"arrow","p":[192,184,224,206],"c":"force3","w":3,"parte":"a"},{"t":"arrow","p":[288,184,256,206],"c":"force3","w":3,"parte":"a"},{"t":"line","p":[228,208,252,232],"c":"force4","w":4,"parte":"a"},{"t":"line","p":[252,208,228,232],"c":"force4","w":4,"parte":"a"},{"t":"text","p":[16,176],"s":"per","c":"force3","size":15,"a":"start","parte":"a"},{"t":"text","p":[16,194],"s":"assurdo","c":"force3","size":15,"a":"start","parte":"a"}]}
---
$$\parte{d}{p\to q}\;\;\equiv\;\;\parte{c}{\lnot q\to\lnot p}\;\;\equiv\;\;\parte{a}{(p\land\lnot q)\to\text{assurdo}}$$

[d] $p\to q$ : diretta: si suppone $p$ e si cammina fino a $q$
[c] $\lnot q\to\lnot p$ : per contronominale: si parte dalla tesi negata e si arriva a negare l'ipotesi
[a] $(p\land\lnot q)$ : per assurdo: si suppongono insieme ipotesi e tesi negata, e si trova una contraddizione
:::

La forma della tesi suggerisce che cosa scrivere all'inizio.

| Tesi | Come si comincia | Che cosa resta da fare |
|---|---|---|
| $p\to q$ | «Supponiamo $p$» | arrivare a $q$ |
| $\forall x\,P(x)$ | «Sia $x$ un elemento qualsiasi» | dimostrare $P(x)$ usando solo ciò che hanno tutti |
| $\exists x\,P(x)$ | «Prendiamo $x=\dots$» | verificare $P$ per quel testimone |
| $p\leftrightarrow q$ | due dimostrazioni | $p\to q$ e $q\to p$ |
| $\lnot\,\forall x\,P(x)$ | «Prendiamo $x=\dots$» | mostrare che $P$ fallisce: è un controesempio |
| esiste un solo $x$ | «Siano $x$ e $y$ due soluzioni» | concludere $x=y$ |

La scelta fra diretta e contronominale dipende da quale delle due ipotesi è più comoda. Per dimostrare «se $n^2$ è pari, $n$ è pari» la via diretta parte da $n^2=2k$, e da lì ricavare $n$ è scomodo. La contronominale parte da $n=2k+1$, e si calcola $n^2=4k^2+4k+1$, dispari. Fatto.

Per i numeri naturali c'è una quinta strada, l'**induzione**, che dimostra infiniti casi facendo passare la verità da ciascuno al successivo. Ha una stazione tutta sua.

::: approfondimento Verità e dimostrabilità
Una dimostrazione scritta per intero, con ogni passo ridotto a una regola, si può controllare con un programma. Esistono sistemi che lo fanno davvero, come Lean, Rocq e Isabelle, e con essi sono stati verificati teoremi lunghi centinaia di pagine. Viene da chiedersi se ogni affermazione vera abbia una dimostrazione. Kurt Gödel diede due risposte, a un anno di distanza. La prima, del 1930, è incoraggiante: ciò che è vero in **tutti** i mondi in cui valgono gli assiomi si dimostra a partire da quegli assiomi. La seconda, del 1931, pone un limite: se un sistema di assiomi è coerente, si può elencare con un programma ed è abbastanza ricco da parlare di somme e prodotti di numeri naturali, allora esistono frasi sui numeri che il sistema lascia senza dimostrazione, insieme alle loro negazioni. Fra le due risposte c'è accordo. Gli assiomi scelti descrivono più di un mondo, e quelle frasi sono vere in alcuni e false in altri.
:::

## Le dimostrazioni {#dimostrazione}

**I numeri primi sono infiniti** (Euclide). Sia dato un elenco finito di primi $p_1,p_2,\dots,p_k$. Si consideri $N=p_1p_2\cdots p_k+1$. Diviso per ciascun $p_i$ dà resto $1$, quindi nessuno di essi lo divide. Poiché $N>1$, ha un divisore primo, che è fuori dall'elenco. Ogni elenco finito è dunque incompleto. $\square$

Il numero $N$ può essere composto: $2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13+1=30031=59\cdot 509$. La dimostrazione promette un primo nuovo **fra i suoi divisori**, e infatti $59$ e $509$ mancavano dall'elenco.

**$\log_2 3$ è irrazionale.** Per assurdo sia $\log_2 3=\tfrac ab$ con $a,b$ interi positivi. Allora $2^a=3^b$. A sinistra c'è un numero pari, a destra un prodotto di dispari, che è dispari. Contraddizione. $\square$

## Esempi svolti {#esempi}

::: esempio Somma di due numeri dispari
La somma di due numeri dispari è pari.

**Che cosa si suppone.** Siano $m$ e $n$ dispari qualsiasi: $m=2a+1$, $n=2b+1$, con $a,b$ interi. Due lettere diverse, perché i due numeri possono essere diversi.

**Il passo.** $m+n=2a+2b+2=2(a+b+1)$.

**La chiusura.** $a+b+1$ è intero, quindi $m+n$ è pari, per definizione. $\square$
:::

::: esempio Dimostrazione non costruttiva
Esistono due numeri irrazionali $x$ e $y$ con $x^y$ razionale.

**Un candidato.** Sia $s=\sqrt2^{\sqrt2}$. I casi sono due.

**Se $s$ è razionale**, si prende $x=y=\sqrt2$, e si è finito.

**Se $s$ è irrazionale**, si prende $x=s$, $y=\sqrt2$: $s^{\sqrt2}=\sqrt2^{\,\sqrt2\cdot\sqrt2}=\sqrt2^{\,2}=2$.

**Che cosa resta aperto.** In ogni caso la coppia esiste, e la dimostrazione tace su quale delle due sia. Un altro teorema, molto più difficile, dice che $s$ è irrazionale.
:::

::: esempio Divisione per zero in una dimostrazione
Sia $a=b$. Allora $a^2=ab$, $a^2-b^2=ab-b^2$, $(a-b)(a+b)=b(a-b)$, quindi $a+b=b$; con $a=b=1$ si legge $2=1$.

**La ricerca.** Si controlla ogni passo con numeri veri, $a=b=1$: $1=1$, $0=0$, $0\cdot 2=1\cdot 0$, poi $2=1$.

**Il guasto.** Fra il terzo e il quarto si è diviso per $a-b=0$. La regola «se $cx=cy$ allora $x=y$» richiede $c\neq0$, e l'ipotesi è stata dimenticata.
:::

Il programma cerca controesempi a tre affermazioni che hanno molte conferme.

```python A caccia di eccezioni
from math import isqrt

def primo(n):
    return n > 1 and all(n % d for d in range(2, isqrt(n) + 1))

affermazioni = {
    "n^2+n+41 è primo": (range(10**4), lambda n: primo(n * n + n + 41)),
    "p primo => 2^p-1 primo": (range(2, 40), lambda p: not primo(p) or primo(2**p - 1)),
    "dispari = primo + 2k^2": (range(3, 10**4, 2),
        lambda n: any(primo(n - 2 * k * k) for k in range(isqrt(n // 2) + 1))),
}
for nome, (casi, vera) in affermazioni.items():
    eccezione = next(n for n in casi if not vera(n))
    print(f"{nome:24} cade per {eccezione}")
>>> uscita
n^2+n+41 è primo         cade per 40
p primo => 2^p-1 primo   cade per 11
dispari = primo + 2k^2   cade per 5777
```

La terza è una congettura di Christian Goldbach, meno nota della sua sorella celebre. Regge per tutti i dispari da $3$ a $5775$ e cade su $5777$. Eccezioni più grandi di $5993$, a oggi, sono sconosciute; che manchino del tutto resta da dimostrare.

## Gli errori tipici {#errori}

::: errore Ragionamento a ritroso dalla tesi
Partire da $q$, trasformarla e arrivare a qualcosa di vero, come $0=0$, dimostra che da $q$ segue il vero, e questo accade anche alle frasi false: $1=-1$, elevata al quadrato, dà $1=1$. La catena va letta nell'altro verso, e ogni passo deve reggere anche così.
:::

::: errore Caso particolare usato come generico
«Sia $n$ un numero dispari qualsiasi, per esempio $7$.» Da lì in poi si parla di $7$. L'elemento generico ha soltanto le proprietà dichiarate nell'ipotesi: $n=2k+1$, e niente altro.
:::

::: errore Negazione errata nel ragionamento per assurdo
Per dimostrare per assurdo «ogni numero di un certo tipo è pari» si suppone che **ce ne sia uno** dispari. Supporre che siano tutti dispari è una negazione troppo forte, e l'assurdo che se ne ricava lascia aperti i casi intermedi.
:::

## Esercizi {#esercizi}

::: esercizio Dimostrazioni dirette [base]
Dimostra: il prodotto di un numero pari per un intero qualsiasi è pari; se $a$ divide $b$ e $a$ divide $c$, allora $a$ divide $b+c$.
>>> soluzione
**La prima.** $m=2k$ e $n$ intero: $mn=2(kn)$, con $kn$ intero.
---
**La seconda.** $b=ah$ e $c=ak$ con $h,k$ interi, quindi $b+c=a(h+k)$.
:::

::: esercizio Ricerca di controesempi [base]
Smentisci: «se $n$ è primo, $n+2$ è primo»; «se $a^2=b^2$, allora $a=b$»; «la somma di due irrazionali è irrazionale».
>>> soluzione
**La prima.** $n=7$: $9=3\cdot 3$. Anche $n=2$ va bene, con $4$.
---
**La seconda.** $a=1$, $b=-1$.
---
**La terza.** $\sqrt2+(-\sqrt2)=0$.
:::

::: esercizio Dimostrazione per contronominale [medio]
Dimostra per contronominale: se il prodotto $ab$ di due numeri positivi supera $100$, almeno uno dei due supera $10$.
>>> soluzione
**La negazione della tesi.** «Almeno uno supera $10$» si nega con «nessuno dei due supera $10$»: $0<a\le10$ e $0<b\le10$.
---
**Il passo.** Numeri positivi, quindi $ab\le10\cdot 10=100$: l'ipotesi è negata.
---
**L'ipotesi usata.** Senza «positivi» cade: $a=b=-11$ dà $121$.
:::

::: esercizio Resti dei quadrati modulo quattro [medio]
Dimostra, dividendo i casi, che il quadrato di un intero diviso per $4$ dà resto $0$ oppure $1$. Deduci che $4k+3$ è sempre estraneo alle somme di due quadrati.
>>> soluzione
**Caso pari.** $n=2k$: $n^2=4k^2$, resto $0$.
---
**Caso dispari.** $n=2k+1$: $n^2=4(k^2+k)+1$, resto $1$.
---
**La somma.** Due resti fra $0$ e $1$ danno $0$, $1$ oppure $2$. Il resto $3$ è irraggiungibile: $7$, $11$, $2023$ sono privi di una scrittura come somma di due quadrati.
:::

::: esercizio Teorema dell'amicizia fra sei persone [avanzato]
Fra sei persone, due qualsiasi si conoscono oppure sono estranee. Dimostra che ce ne sono tre che si conoscono tutte fra loro, oppure tre tutte estranee fra loro.
>>> soluzione
**Una persona.** Si prende Ada. Le altre sono cinque, divise fra conoscenti ed estranee: uno dei due gruppi ne contiene almeno tre.
---
**Primo caso.** Ada ne conosce tre. Se due di loro si conoscono, con Ada formano il terzetto. Altrimenti i tre sono estranei fra loro.
---
**Secondo caso.** Ada è estranea a tre. Lo stesso ragionamento, scambiando le due parole.
---
**Perché sei.** Con cinque persone sedute in cerchio, ognuna amica delle due vicine soltanto, manca l'uno e l'altro terzetto.
:::

## Hai capito? {#domande}

::: domanda Ipotesi iniziale di un assurdo
Per dimostrare per assurdo «se $x$ è razionale e $y$ è irrazionale, $x+y$ è irrazionale» si suppone che:
( ) $x$ sia irrazionale. | Così si cambia un'ipotesi; per assurdo si nega la tesi.
(x) $x$ sia razionale, $y$ irrazionale e $x+y$ razionale. | Ipotesi più tesi negata: poi $y=(x+y)-x$ è razionale, assurdo.
( ) $x+y$ sia irrazionale. | È la tesi: supporla è girare in tondo.
:::

::: domanda Valore di un controesempio
Uno studente trova un numero per cui un'affermazione «per ogni $n$» fallisce. Il collega obietta che per tutti gli altri numeri provati funziona. Chi ha ragione?
(x) Lo studente: l'affermazione è falsa. | Un'eccezione smentisce un «per ogni».
( ) Il collega: un'eccezione è trascurabile. | Lo sarebbe in statistica; qui la frase parla di tutti.
( ) Nessuno: serve una dimostrazione generale. | Per negare «per ogni» il caso singolo è già una dimostrazione.
:::

::: domanda Prodotto di primi aumentato di uno
Si moltiplicano i primi $k$ numeri primi e si aggiunge $1$. Il numero $N$ ottenuto:
( ) È sempre primo. | $30031=59\cdot 509$ smentisce.
(x) Ha soltanto divisori primi più grandi del $k$-esimo. | Per i primi $k$ dà resto $1$.
( ) È sempre composto. | $2\cdot 3+1=7$ è primo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per «ogni» serve un ragionamento su un elemento generico; per smentirlo basta un controesempio.
- Diretta, contronominale, per assurdo, per casi: sono equivalenze, e si sceglie la più comoda.
- Per assurdo si suppongono ipotesi e tesi negata, e la negazione va scritta con cura.
- Le conferme numeriche orientano la ricerca. La certezza arriva dalla dimostrazione.
:::

**Prima di questa lezione**: [Connettivi e quantificatori](unit:logica-2).

**Dopo questa lezione**: [Circuiti, vincoli e soddisfacibilità](unit:logica-4), [Principio di induzione](unit:induzione-e-ricorrenze-1).

**Per approfondire**: M. Aigner e G. Ziegler, *Proofs from THE BOOK*; G. Pólya, *Come risolvere i problemi di matematica*.
