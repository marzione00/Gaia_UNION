---
unit: indecidibilita-e-riduzioni-2
titolo: Argomento diagonale e incompletezza
sottotitolo: Quanti problemi restano senza programma, quali hanno almeno una sentinella, e che cosa c'entra la verità matematica
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Diffusione dei problemi indecidibili
Il [problema dell'arresto](unit:indecidibilita-e-riduzioni-1) è senza giudice. Forse è una stranezza, costruita apposta con un programma che si contraddice da solo, e tutti gli altri problemi si risolvono. Oppure i problemi risolvibili sono poche isole in un mare. Come si può contare quanti sono gli uni e quanti gli altri, se sono infiniti entrambi?
:::

C'è poi una seconda domanda. Il problema dell'arresto ha almeno una [sentinella](unit:macchine-di-turing-2), che dà il segnale quando la risposta è sì. Esistono problemi senza nemmeno quella?

## L'idea in parole {#idea}

::: idea Un catalogo che dimentica sempre qualcuno
Un bibliotecario vuole un catalogo di **tutti** i cataloghi possibili della biblioteca, uno per riga. Per ogni riga $n$ un visitatore controlla se il libro $n$ compare nel catalogo $n$. Poi scrive un catalogo suo: ci mette il libro $n$ proprio quando manca nel catalogo $n$. Il nuovo catalogo differisce dal primo per il libro $1$, dal secondo per il libro $2$, da ciascuno per almeno un libro. Era assente. Aggiungerlo in fondo è inutile, perché il visitatore ricomincia.
:::

Un programma che decide un problema è un catalogo: per ogni ingresso dice sì o no. I programmi si mettono in fila, i cataloghi possibili no.

L'analogia ha due limiti.

- Una biblioteca vera ha libri in numero finito, e allora i cataloghi sono $2^n$, tanti ma elencabili. Il ragionamento morde quando i libri, cioè gli ingressi, sono infiniti.
- Il visitatore può consultare ogni riga. Un **programma** che volesse farlo dovrebbe sapere che cosa risponde ogni altro programma, e lì ricompare il problema dell'arresto.

## L'esperimento guidato {#esperimento}

::: previsione Cardinalità di problemi e programmi
Un problema è un insieme di numeri naturali: quelli per cui la risposta è sì. Scegliamone uno «a caso», tirando una moneta per ogni numero. Che probabilità c'è che qualche programma lo decida?
( ) Circa metà.
( ) Quasi certa: i programmi sono infiniti.
(x) Zero.
( ) Dipende dal linguaggio di programmazione.
>>> esito
Un programma fissato indovina i primi $k$ lanci con probabilità $2^{-k}$, quindi tutti con probabilità zero. I programmi sono una quantità [numerabile](unit:insiemi-e-relazioni-3), e una quantità numerabile di probabilità nulle fa ancora zero. I problemi risolvibili sono infiniti, e sono una parte trascurabile.
:::

::: laboratorio limiti
{"vista":"diagonale","righe":["10101010","11111111","00000000","11110000","01010101","10010010","11001100","01101001"],"accesa":"accetta","spenta":"rifiuta oppure gira","nome":"M"}
---
Ogni riga è una macchina, ogni colonna il testo di una macchina. La riga verde è il linguaggio delle macchine che **non accettano** il proprio testo. Accendi tutta la diagonale: che cosa diventa $D$? E spegnendola tutta?
:::

Qualunque cosa ci sia nella tabella, $D$ resta fuori. Il linguaggio disegnato dalla riga verde è quindi senza nessuna macchina che lo **riconosca**: una perdita più grave di quella dell'arresto.

## Il formalismo {#formalismo}

Fissiamo un elenco di tutte le macchine, $M_1,M_2,\dots$, e chiamiamo $\langle M_i\rangle$ il testo della numero $i$.

::: definizione Linguaggio diagonale
È $L_d=\{\langle M_i\rangle: M_i\text{ non accetta }\langle M_i\rangle\}$. Contiene le macchine che non accettano il proprio testo.
:::

::: lettura La diagonale e la riga che manca
{"w":440,"h":250,"items":[{"t":"text","p":[150,24],"s":"⟨P₁⟩","c":"muted","size":16},{"t":"text","p":[202,24],"s":"⟨P₂⟩","c":"muted","size":16},{"t":"text","p":[254,24],"s":"⟨P₃⟩","c":"muted","size":16},{"t":"text","p":[306,24],"s":"⟨P₄⟩","c":"muted","size":16},{"t":"text","p":[84,62],"s":"P₁","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[126,38],[174,38],[174,72],[126,72]],"close":true,"c":"force","w":2.6,"parte":"g"},{"t":"text","p":[150,61],"s":"1","c":"force","size":17,"parte":"g"},{"t":"poly","pts":[[178,38],[226,38],[226,72],[178,72]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[202,61],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[230,38],[278,38],[278,72],[230,72]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[254,61],"s":"1","c":"ax","size":17},{"t":"poly","pts":[[282,38],[330,38],[330,72],[282,72]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[306,61],"s":"1","c":"ax","size":17},{"t":"text","p":[84,100],"s":"P₂","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[126,76],[174,76],[174,110],[126,110]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[150,99],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[178,76],[226,76],[226,110],[178,110]],"close":true,"c":"force","w":2.6,"parte":"g"},{"t":"text","p":[202,99],"s":"1","c":"force","size":17,"parte":"g"},{"t":"poly","pts":[[230,76],[278,76],[278,110],[230,110]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[254,99],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[282,76],[330,76],[330,110],[282,110]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[306,99],"s":"1","c":"ax","size":17},{"t":"text","p":[84,138],"s":"P₃","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[126,114],[174,114],[174,148],[126,148]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[150,137],"s":"1","c":"ax","size":17},{"t":"poly","pts":[[178,114],[226,114],[226,148],[178,148]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[202,137],"s":"1","c":"ax","size":17},{"t":"poly","pts":[[230,114],[278,114],[278,148],[230,148]],"close":true,"c":"force","w":2.6,"parte":"g"},{"t":"text","p":[254,137],"s":"1","c":"force","size":17,"parte":"g"},{"t":"poly","pts":[[282,114],[330,114],[330,148],[282,148]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[306,137],"s":"0","c":"ax","size":17},{"t":"text","p":[84,176],"s":"P₄","c":"force2","size":18,"parte":"r"},{"t":"poly","pts":[[126,152],[174,152],[174,186],[126,186]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[150,175],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[178,152],[226,152],[226,186],[178,186]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[202,175],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[230,152],[278,152],[278,186],[230,186]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[254,175],"s":"0","c":"ax","size":17},{"t":"poly","pts":[[282,152],[330,152],[330,186],[282,186]],"close":true,"c":"force","w":2.6,"parte":"g"},{"t":"text","p":[306,175],"s":"1","c":"force","size":17,"parte":"g"},{"t":"text","p":[84,226],"s":"D","c":"force3","size":20,"parte":"c"},{"t":"poly","pts":[[126,202],[174,202],[174,236],[126,236]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[150,225],"s":"0","c":"force3","size":17,"parte":"c"},{"t":"poly","pts":[[178,202],[226,202],[226,236],[178,236]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[202,225],"s":"0","c":"force3","size":17,"parte":"c"},{"t":"poly","pts":[[230,202],[278,202],[278,236],[230,236]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[254,225],"s":"0","c":"force3","size":17,"parte":"c"},{"t":"poly","pts":[[282,202],[330,202],[330,236],[282,236]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[306,225],"s":"0","c":"force3","size":17,"parte":"c"},{"t":"text","p":[352,62],"s":"1: si ferma","c":"muted","size":14,"a":"start"},{"t":"text","p":[352,84],"s":"0: gira","c":"muted","size":14,"a":"start"}]}
---
$$\parte{c}{D(j)}=1-\parte{r}{T}(\parte{g}{j,j})\quad\Rightarrow\quad\parte{c}{D}\neq\parte{r}{T(i,\cdot)}\ \text{ per ogni riga }i$$

[r] $T(i,\cdot)$ : la riga $i$: le risposte della macchina $i$ a tutti i testi
[g] $T(j,j)$ : la diagonale: che cosa fa ciascuna macchina sul proprio testo
[c] $D$ : il contrario della diagonale: con la riga $i$ è in disaccordo al posto $i$
:::

::: legge Classificazione dei linguaggi
- $L_d$ è **irriconoscibile**: nessuna macchina accetta esattamente le sue parole.
- $H$, il problema dell'arresto, è **riconoscibile** e indecidibile.
- $\overline H$, «$P$ gira per sempre su $x$», è irriconoscibile.
:::

L'ultima riga segue dal teorema delle [due sentinelle](unit:macchine-di-turing-2): se $H$ e $\overline H$ ne avessero una ciascuno, ci sarebbe un giudice.

| Problema | Segnale per il sì | Segnale per il no |
|---|---|---|
| un numero è primo | c'è | c'è |
| $P$ si ferma su $x$ | c'è: si aspetta | manca |
| $P$ gira per sempre su $x$ | manca | c'è: si aspetta |
| $P$ si ferma su **ogni** ingresso | manca | manca |

**Un ponte con la matematica.** Una teoria formale è un elenco di assiomi con regole di deduzione che un programma sa controllare. Le dimostrazioni sono testi: si possono generare una dopo l'altra, dalle più corte. Ne segue un risultato celebre.

::: legge Incompletezza (Gödel, 1931)
Una teoria formale che parla di programmi, o di numeri interi, e dimostra soltanto cose vere lascia **indimostrata** qualche affermazione vera.
:::

::: approfondimento Programma di Hilbert e risposta di Gödel
L'$8$ settembre $1930$, a Königsberg, David Hilbert concluse un discorso con la frase che sarebbe stata incisa sulla sua tomba: dobbiamo sapere, sapremo. Il giorno prima, nella stessa città, a una tavola rotonda, un ventiquattrenne di nome Kurt Gödel aveva annunciato a bassa voce di avere trovato affermazioni vere e indimostrabili. Quasi nessuno ci fece caso, tranne John von Neumann, che lo prese da parte e nel giro di poche settimane ne ricavò da solo una conseguenza ulteriore, per scoprire che Gödel l'aveva già. Sei anni dopo Turing mostrò che il limite sta nel calcolare stesso, qualunque sia la teoria.
:::

## Le dimostrazioni {#dimostrazione}

**$L_d$ è irriconoscibile.** Supponiamo che una macchina riconosca $L_d$. È nell'elenco: è $M_k$ per qualche $k$. Accetta il proprio testo?

- Se $M_k$ accetta $\langle M_k\rangle$, allora $\langle M_k\rangle\in L_d$, perché $M_k$ riconosce $L_d$. Ma $L_d$ contiene soltanto testi di macchine che **non** accettano il proprio.
- Se non lo accetta, allora $\langle M_k\rangle\in L_d$ per definizione, e $M_k$ dovrebbe accettarlo.

In entrambi i casi una contraddizione. $\square$

**L'arresto, una seconda volta.** Se $H$ fosse decidibile, si deciderebbe anche $L_d$: dato $\langle M\rangle$, si chiede al giudice se $M$ si ferma sul proprio testo. Se gira per sempre la risposta è sì, dato che un testo su cui si gira resta fuori da quelli accettati. Se si ferma, la si esegue senza timore e si guarda che cosa risponde. Ma $L_d$ è perfino irriconoscibile. $\square$

**L'incompletezza.** Supponiamo che una teoria dimostri soltanto cose vere, e che per ogni coppia $(P,x)$ dimostri «$P$ si ferma su $x$» oppure «$P$ gira per sempre su $x$». Allora si costruisce un giudice: si generano tutte le dimostrazioni in ordine di lunghezza finché ne esce una delle due. Prima o poi arriva, ed è vera. Ma il giudice è impossibile. Quindi per qualche coppia **nessuna** delle due frasi è dimostrabile, eppure una delle due è vera. $\square$

Quale delle due? Se $P$ si fermasse, basterebbe scrivere i suoi passi uno per uno per avere una dimostrazione. Quindi la frase vera e indimostrabile dice che $P$ **gira per sempre**.

## Esempi svolti {#esempi}

::: esempio Funzione non calcolabile per crescita
Definiamo $f(n)=1+$ il più grande numero stampato da un programma lungo al più $n$ caratteri, senza ingresso, che si ferma.

**È ben definita.** I programmi lunghi al più $n$ sono in numero finito.

**È incalcolabile.** Se un programma $F$ la calcolasse, ne scriveremmo uno che contiene $F$ e stampa $f(10^6)$. È lungo quanto $F$ più poche decine di caratteri: molto meno di un milione, se $F$ è di dimensioni ragionevoli, e altrimenti si prende un numero più grande. Ma stampa più di qualunque programma lungo al più un milione, compreso sé stesso.

**Il parente.** È il [castoro operoso](unit:macchine-di-turing-4), misurato in caratteri.
:::

Il programma applica la diagonale a un elenco vero: tutte le funzioni di una variabile che si scrivono con pochi simboli.

```python Una funzione fuori dall'elenco
from itertools import product

def elenco(massimo):
    """Tutte le espressioni in x corrette, dalle più corte, senza doppioni sui primi venti numeri."""
    viste = set()
    for lunga in range(1, massimo + 1):
        for s in product("x12+*-", repeat=lunga):
            e = "".join(s)
            try:
                f = eval("lambda x: " + e)
                v = tuple(f(k) for k in range(20))
            except (SyntaxError, NameError, ZeroDivisionError):
                continue
            if v not in viste:
                viste.add(v)
                yield e, f

F = list(elenco(5))
print(len(F), "funzioni, per esempio", [e for e, _ in F[:8]])

def D(n):
    return F[n][1](n) + 1

print("D:", [D(n) for n in range(10)])
print("in disaccordo con tutte:", all(D(n) != F[n][1](n) for n in range(len(F))))
print("compare fra loro:", any(all(f(n) == D(n) for n in range(len(F))) for _, f in F))
>>> uscita
277 funzioni, per esempio ['x', '1', '2', '11', '12', '21', '22', '-x']
D: [1, 2, 3, 12, 13, 22, 23, -6, 0, -1]
in disaccordo con tutte: True
compare fra loro: False
```

$D$ è calcolabile, perché tutte le funzioni dell'elenco danno sempre un risultato. Se nell'elenco ci fossero tutti i programmi, alcuni girerebbero per sempre, e $D$ si bloccherebbe nel chiederlo.

## Gli errori tipici {#errori}

::: errore Diagonale attribuita a un elenco incompleto
Vale per **ogni** elenco. Aggiungere la riga mancante ne produce uno nuovo, con una nuova riga che manca.
:::

::: errore Indimostrabilità intesa come mistero
Indimostrabile **in quella teoria**. Una teoria con assiomi in più può dimostrarla, e lascerà fuori altre frasi. Il limite riguarda ogni sistema, uno alla volta.
:::

::: errore Estensione impropria dei teoremi di Gödel
Il teorema parla di teorie formali che contengono un po' di aritmetica o di programmi. Sulla coscienza, sulla politica, sull'amore tace.
:::

## Esercizi {#esercizi}

::: esercizio Diagonale di una tabella finita [base]
Le righe sono $0110$, $1101$, $0011$, $1010$. Scrivi la riga contraria della diagonale. Quante righe diverse da tutte e quattro esistono?
>>> soluzione
**La diagonale.** $0,1,1,0$. La contraria è $1001$.
---
**Le altre.** Le righe possibili sono $2^4=16$, quindi $12$ mancano. La diagonale ne indica una senza cercarla, e funziona anche quando le righe sono infinite.
:::

::: esercizio Problemi riconoscibili e co-riconoscibili [base]
Per ciascun problema di' se il «sì» e il «no» hanno un segnale: (a) $P$ stampa prima o poi la parola `ciao`; (b) $P$ non legge mai la sua terza riga; (c) un numero $n$ ha più di dieci divisori.
>>> soluzione
**(a)** Il sì arriva: si esegue e si guarda. Il no manca.
---
**(b)** È un «mai»: il no arriva, quando la riga viene letta; il sì manca.
---
**(c)** Arrivano entrambi: si contano i divisori e si finisce.
:::

::: esercizio Numerabilità dei linguaggi decidibili [medio]
Dimostra che i linguaggi decidibili sono infiniti e numerabili, e che quelli riconoscibili sono anch'essi numerabili. Che cosa concludi sui linguaggi irriconoscibili?
>>> soluzione
**Infiniti.** Per ogni $n$ il linguaggio $\{a^n\}$ è decidibile, e sono tutti diversi.
---
**Numerabili.** Ogni linguaggio riconoscibile ha una macchina, e linguaggi diversi hanno macchine diverse. Le macchine sono testi finiti: si mettono in fila. I decidibili sono una parte dei riconoscibili.
---
**Gli altri.** I linguaggi in tutto sono tanti quanti i sottoinsiemi di un insieme numerabile, cioè più che numerabili. Togliendone una quantità numerabile ne restano più che numerabili: quasi tutti sono irriconoscibili.
:::

::: esercizio Paradosso di Grelling [medio]
Un aggettivo è **autologico** se descrive sé stesso («corto» è corto) ed **eterologico** se non lo fa («lunghissimo» è breve). La parola «eterologico» è eterologica? Riconosci la tabella, la diagonale e la riga contraria. Perché qui non si dimostra un teorema?
>>> soluzione
**La tabella.** Righe: aggettivi. Colonne: parole. Una casella dice se l'aggettivo descrive la parola.
---
**La contraria.** «Eterologico» è la riga opposta alla diagonale. Se fosse una riga, sulla propria colonna dovrebbe dire il contrario di sé stessa: se è eterologico non lo è, e viceversa.
---
**La differenza.** Nella lingua comune nessuno ha promesso che ogni aggettivo sia applicabile a ogni parola con un sì o un no. Per i programmi la tabella è definita con precisione, e la contraddizione cade per forza sull'ipotesi che esista il giudice.
:::

::: esercizio Arresto su ogni ingresso [avanzato]
Sia $T=\{\langle P\rangle: P\text{ si ferma su ogni ingresso}\}$. Dimostra che $T$ è irriconoscibile, usando una diagonale sui programmi che si fermano sempre. Suggerimento: se $T$ fosse riconoscibile si potrebbero [elencare](unit:macchine-di-turing-2) tutti i suoi elementi.
>>> soluzione
**L'elenco.** Da una macchina che riconosce $T$ se ne ricava una che stampa uno dopo l'altro tutti i programmi di $T$: $P_1,P_2,\dots$
---
**La diagonale.** Sia $D(n)$: ricava $P_n$ dall'elenco, eseguilo sull'ingresso $n$, e restituisci il suo risultato più $1$. L'esecuzione finisce, perché $P_n\in T$.
---
**La contraddizione.** $D$ è un programma che si ferma sempre, quindi $\langle D\rangle\in T$ e $D=P_k$ per qualche $k$. Allora $D(k)=P_k(k)+1=D(k)+1$. Impossibile. $\square$
---
**Il confronto.** Per il problema dell'arresto manca un segnale; qui si dimostra che mancano entrambi, perché anche «$P$ gira per sempre su qualche ingresso» è irriconoscibile.
:::

## Hai capito? {#domande}

::: domanda Diversità della riga diagonale
Come si dimostra che la riga contraria alla diagonale è diversa dalla riga numero $1000$?
( ) Osservando che è scritta in fondo. | La posizione nel disegno è indifferente.
( ) Confrontandole in tutte le colonne. | Sarebbero infinite, e una è sufficiente.
(x) Guardando la colonna $1000$, dove le due righe sono opposte per costruzione. | Basta un posto, scelto in anticipo per ogni riga.
:::

::: domanda Segnale mancante nel problema dell'arresto
Che cosa manca al problema dell'arresto, che è riconoscibile e indecidibile?
( ) Un segnale quando la risposta è sì. | C'è: il programma si ferma, e lo si vede.
( ) Una definizione precisa. | La definizione c'è, ed è ciò che permette la dimostrazione.
(x) Un segnale quando la risposta è no. | «Gira per sempre» non si vede mai accadere.
:::

::: domanda Incompletezza dal problema dell'arresto
Come si ricava l'incompletezza dal problema dell'arresto?
( ) Alcune affermazioni sono né vere né false. | Un programma si ferma oppure no: una delle due frasi è vera.
( ) Le dimostrazioni sono troppo lunghe per essere scritte. | La lunghezza è finita, e nella teoria basta questo.
(x) Se ogni caso avesse una dimostrazione, cercandole tutte si avrebbe un giudice. | E il giudice è impossibile.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- I programmi sono numerabili, i problemi no: quasi tutti i problemi restano senza programma.
- La riga contraria alla diagonale differisce da ogni riga di un elenco.
- Ci sono tre piani: decidibile, riconoscibile, irriconoscibile. L'arresto sta sul secondo, il suo contrario sul terzo.
- Dall'impossibilità del giudice segue che ogni teoria formale abbastanza ricca lascia fuori qualche verità.
:::

**Prima di questa lezione**: [Il problema dell'arresto](unit:indecidibilita-e-riduzioni-1), [Cardinalità degli insiemi infiniti](unit:insiemi-e-relazioni-3).

**Dopo questa lezione**: [Riduzioni e teorema di Rice](unit:indecidibilita-e-riduzioni-3).

**Per approfondire**: D. R. Hofstadter, *Gödel, Escher, Bach*, 1979; T. Franzén, *Gödel's Theorem: An Incomplete Guide to Its Use and Abuse*, 2005.
