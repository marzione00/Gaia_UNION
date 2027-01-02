---
unit: indecidibilita-e-riduzioni-3
titolo: Riduzioni e teorema di Rice
sottotitolo: Se sapessi risolvere questo, saprei risolvere anche quello: il ragionamento che collega fra loro i problemi impossibili
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Indecidibilità di una proprietà semplice
Rinunciamo a sapere se un programma si ferma. Accontentiamoci di una domanda più modesta: dato un programma, stamperà mai la parola `ciao`? Sembra un controllo da bambini. Oppure: due programmi fanno la stessa cosa? O ancora, senza programmi: con queste quattro tessere di domino, ripetute a piacere, si può ottenere la stessa parola sopra e sotto? Per ciascuna bisognerebbe rifare da capo il ragionamento del [dispettoso](unit:indecidibilita-e-riduzioni-1). C'è una scorciatoia?
:::

## L'idea in parole {#idea}

::: idea L'interprete che non può esistere
Sai per certo che nessuno al mondo legge una certa lingua antica. Un conoscente sostiene di leggere il sumero. Tu però possiedi un dizionario perfetto che traduce ogni testo della lingua antica in sumero, parola per parola. Se il conoscente dicesse il vero, basterebbe tradurre e fargli leggere il risultato: la lingua antica avrebbe un lettore. Non ne ha. Quindi il conoscente si sbaglia, e lo sai **senza avergli fatto nemmeno una domanda**.
:::

La traduzione è la **riduzione**. Va dal problema già noto come impossibile verso quello nuovo.

L'analogia ha due limiti.

- Un traduttore umano perde qualche sfumatura. La riduzione deve conservare una cosa sola, con precisione assoluta: la risposta, sì o no.
- Il dizionario deve **esistere** ed essere usabile: la traduzione va eseguita da un programma che si ferma sempre, senza capire il testo.

## L'esperimento guidato {#esperimento}

Le tessere di Emil Post: ognuna ha una parola sopra e una sotto. Si mettono in fila quante se ne vuole, anche ripetute, finché sopra e sotto si legge la stessa parola.

::: previsione Problema della corrispondenza di Post
Quattro tessere: $\tfrac{aab}{a}$, $\tfrac{ab}{abb}$, $\tfrac{ab}{bab}$, $\tfrac{ba}{aab}$. La fila più corta che riesce, quante tessere usa?
( ) Quattro, una per tipo.
( ) Otto.
( ) Nessuna fila riesce.
(x) Sessantasei.
>>> esito
Sessantasei, e ogni fila più corta fallisce. Chi avesse smesso di cercare dopo cinquanta tessere avrebbe concluso, a torto, che il gioco è impossibile. Con altre tessere piccole la soluzione più corta ne usa centinaia, e **nessuna formula** dice in anticipo quando ci si può arrendere.
:::

::: laboratorio limiti
{"vista":"tessere","scelte":[{"nome":"facile","tessere":[["b","ca"],["a","ab"],["ca","a"],["abc","c"]]},{"nome":"un poco meno","tessere":[["1","00"],["100","1"],["0","100"]]},{"nome":"tre tessere senza speranza","tessere":[["10","101"],["011","11"],["101","011"]]},{"nome":"quella da sessantasei","tessere":[["aab","a"],["ab","abb"],["ab","bab"],["ba","aab"]]}]}
---
Risolvi le prime due a mano. Quale tessera può stare all'inizio? Poi fai cercare la macchina su tutte e quattro e confronta ciò che dice: quando la risposta «no» è certa, e quando è soltanto una resa?
:::

## Il formalismo {#formalismo}

::: definizione Riduzione
$A$ **si riduce** a $B$, e si scrive $A\le_mB$, se esiste una funzione $f$, calcolata da un programma che si ferma sempre, tale che per ogni parola $w$

$$w\in A\iff f(w)\in B.$$
:::

::: lettura Un giudice preso in prestito
{"w":500,"h":144,"items":[{"t":"poly","pts":[[58,14],[396,14],[396,132],[58,132]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[227,126],"s":"giudice di A","c":"ax","size":15},{"t":"text","p":[16,72],"s":"w","c":"force2","size":20,"a":"start","parte":"w"},{"t":"arrow","p":[36,66,82,66],"c":"force2","w":2.4,"parte":"w"},{"t":"poly","pts":[[88,40],[172,40],[172,92],[88,92]],"close":true,"c":"force","w":2.4,"parte":"f"},{"t":"text","p":[130,73],"s":"f","c":"force","size":22,"parte":"f"},{"t":"arrow","p":[176,66,240,66],"c":"force","w":2.4,"parte":"f"},{"t":"text","p":[208,54],"s":"f(w)","c":"force","size":16,"parte":"f"},{"t":"poly","pts":[[246,40],[376,40],[376,92],[246,92]],"close":true,"c":"force3","w":2.4,"parte":"b"},{"t":"text","p":[311,73],"s":"giudice di B","c":"force3","size":16,"parte":"b"},{"t":"arrow","p":[380,66,430,66],"c":"force3","w":2.4,"parte":"b"},{"t":"text","p":[438,72],"s":"sì/no","c":"force3","size":16,"a":"start","parte":"b"}]}
---
$$\parte{w}{w}\;\xrightarrow{\;\parte{f}{f}\;}\;f(w)\;\xrightarrow{\;\parte{b}{\text{giudice di }B}\;}\;\text{sì/no}$$

[w] $w$ : una domanda sul problema $A$
[f] $f$ : la traduzione in una domanda su $B$, che ha la stessa risposta
[b] $B$ : chi sa rispondere su $B$ risponde anche su $A$: tutta la scatola è un giudice di $A$
:::

::: legge Trasferimento dell'indecidibilità
Se $A\le_mB$ e $B$ è decidibile, anche $A$ lo è. Quindi, se $A\le_mB$ e $A$ è **indecidibile**, lo è anche $B$. Lo stesso vale mettendo «riconoscibile» al posto di «decidibile».
:::

Il segno $\le$ si legge «è facile almeno quanto»: $A$ è al più difficile quanto $B$. Per dimostrare che un problema nuovo $N$ è impossibile si riduce $H$ **a** $N$, e il verso opposto non dice nulla di utile.

Una riduzione sola ne vale infinite.

::: legge Teorema di Rice (1953)
Sia $\mathcal P$ una proprietà che riguarda **che cosa calcola** un programma, vera per qualche programma e falsa per qualche altro. Decidere se un programma ha la proprietà $\mathcal P$ è impossibile.
:::

| Domanda su un programma | Riguarda | Decidibile? |
|---|---|---|
| Restituisce sempre zero? | che cosa calcola | no |
| Fa la stessa cosa di quest'altro? | che cosa calcola | no |
| Accetta almeno una parola? | che cosa calcola | no |
| È lungo più di cento righe? | come è scritto | sì |
| Si ferma entro mille passi su `x`? | un pezzo finito di esecuzione | sì |

::: approfondimento Problemi indecidibili in matematica
Emil Post trovò le idee principali di questa teoria negli anni Venti, prima di tutti, e per anni le tenne nel cassetto, temendo che fossero incomplete. Nel $1946$ dimostrò che il gioco delle tessere è indecidibile, e da allora è il punto di partenza preferito per ridurre: è un problema sulle parole, senza macchine in vista. Nel $1966$ Robert Berger fece lo stesso con le piastrelle colorate: nessun programma dice se un insieme di forme può coprire il piano. Nel $1970$ Yuri Matiyasevich, ventiduenne, completò il lavoro di Martin Davis, Hilary Putnam e Julia Robinson, e chiuse il problema da cui eravamo partiti: per le equazioni con numeri interi il procedimento cercato da Hilbert non esiste.
:::

## Le dimostrazioni {#dimostrazione}

**Trasferimento dell'indecidibilità.** Se $G$ decide $B$ e $f$ riduce $A$ a $B$, il programma «calcola $f(w)$, poi rispondi come $G$» decide $A$: si ferma, perché si fermano entrambe le parti, e la risposta è quella giusta per la definizione di riduzione. $\square$

**Il teorema di Rice.** Sia $V$ il programma che gira per sempre su ogni ingresso. Supponiamo che $V$ sia **senza** la proprietà $\mathcal P$ (altrimenti si ragiona con la proprietà contraria), e sia $S$ un programma che la possiede. Riduciamo $H$ a $\mathcal P$. Data una coppia $\langle P,x\rangle$ scriviamo il programma $Q$:

$$\begin{gathered}Q(y):\;\text{esegui }P\text{ su }x\text{, senza mostrare nulla;}\\\text{poi rispondi come }S(y).\end{gathered}$$

- Se $P$ si ferma su $x$, $Q$ supera la prima parte e calcola esattamente ciò che calcola $S$: ha la proprietà.
- Se $P$ gira per sempre su $x$, $Q$ resta muto, come $V$, ed è senza la proprietà.

Quindi $\langle P,x\rangle\in H$ se e solo se $Q$ ha la proprietà. Il testo di $Q$ si scrive subito, senza eseguire $P$: è una riduzione. $\square$

::: legge Indecidibilità dell'ambiguità
Il problema delle tessere si riduce a «questa [grammatica è ambigua](unit:grammatiche-e-analizzatori-2)?».
:::

**Dimostrazione.** Date le tessere $\tfrac{s_1}{t_1},\dots,\tfrac{s_n}{t_n}$ si usano $n$ simboli nuovi $1,\dots,n$, e la grammatica

$$S\to A\mid B,\qquad A\to s_i\,A\,i\mid s_i\,i,\qquad B\to t_i\,B\,i\mid t_i\,i.$$

Da $A$ nascono le parole «ciò che si legge sopra, seguito dall'elenco delle tessere al contrario»; da $B$ lo stesso con ciò che si legge sotto. Dentro $A$ l'elenco finale obbliga la derivazione, e così dentro $B$. Una parola ha due alberi soltanto se nasce da entrambe le parti: stesso elenco di tessere, stessa parola sopra e sotto. È una soluzione del gioco. $\square$

## Esempi svolti {#esempi}

::: esempio Riduzione dall'arresto alla stampa di una parola
**Il verso giusto.** Si riduce $H$ alla domanda nuova.

**La traduzione.** Dati $P$ e $x$, si cancellano da $P$ tutte le istruzioni di stampa e si aggiunge: esegui $P$ su $x$, poi stampa `ciao`.

**Il controllo.** Il nuovo programma stampa `ciao` se e solo se $P$ si ferma su $x$. Perché cancellare le stampe? Altrimenti $P$ potrebbe scrivere `ciao` da solo prima di finire, e l'equivalenza cadrebbe.

**La conclusione.** Un giudice per `ciao` darebbe un giudice per l'arresto. È impossibile.
:::

Il programma cerca le soluzioni del gioco delle tessere. Si ricorda soltanto **ciò che avanza** da una delle due parti: è tutto ciò che serve per proseguire.

```python Una sentinella per le tessere
def cerca(tessere, massimo=100_000):
    """Visita per livelli: la prima soluzione trovata è la più corta."""
    viste, livello, n = set(), [("", "")], 0
    while livello and len(viste) < massimo:
        n, prossimo = n + 1, []
        for sopra, sotto in livello:
            for a, b in tessere:
                s, t = sopra + a, sotto + b
                k = min(len(s), len(t))
                if s[:k] == t[:k]:
                    if len(s) == len(t):
                        return f"la più corta usa {n} tessere"
                    resto = (s[k:], t[k:])
                    if resto not in viste:
                        viste.add(resto)
                        prossimo.append(resto)
        livello = prossimo
    return "nessuna, ed è certo" if not livello else f"nessuna fino a {n} tessere: mi arrendo"

for tessere in (
    [("b", "ca"), ("a", "ab"), ("ca", "a"), ("abc", "c")],
    [("1", "00"), ("100", "1"), ("0", "100")],
    [("10", "101"), ("011", "11"), ("101", "011")],
    [("aab", "a"), ("ab", "abb"), ("ab", "bab"), ("ba", "aab")],
    [("110", "1"), ("1", "0"), ("0", "110")],
):
    print(cerca(tessere))
>>> uscita
la più corta usa 5 tessere
la più corta usa 7 tessere
nessuna, ed è certo
la più corta usa 66 tessere
nessuna fino a 47 tessere: mi arrendo
```

Per l'ultimo gruppo la ricerca si arrende: aumentando il limite potrebbe trovare qualcosa, oppure no. È una sentinella, e il teorema dice che non si può fare molto di più.

## Gli errori tipici {#errori}

::: errore Riduzione nel verso sbagliato
«Il mio problema si riduce all'arresto» dice soltanto che **con** un giudice dell'arresto lo risolverei. Anche sommare due numeri si riduce all'arresto, e sommare è facilissimo.
:::

::: errore Esecuzione del programma durante la traduzione
La funzione $f$ deve fermarsi sempre. Può **scrivere** «esegui $P$ su $x$» nel testo che produce, e scrivere non è eseguire.
:::

::: errore Teorema di Rice su proprietà del testo
«Contiene la parola `while`» si controlla in un attimo. Il teorema riguarda le proprietà uguali per due programmi che danno sempre le stesse risposte, anche se scritti in modo diverso.
:::

## Esercizi {#esercizi}

::: esercizio Verifica di una riduzione fra insiemi [base]
Sia $A$ l'insieme dei numeri pari e $B$ quello dei multipli di $10$. La funzione $f(n)=5n$ riduce $A$ a $B$? E $f(n)=10n$?
>>> soluzione
**La prima.** $5n$ è multiplo di $10$ se e solo se $n$ è pari: sì.
---
**La seconda.** $10n$ è sempre multiplo di $10$, anche per $n=3$, che è dispari: la doppia freccia cade. No.
:::

::: esercizio Campo di applicazione del teorema di Rice [base]
Quali domande sono indecidibili per il teorema di Rice? (a) $P$ dà lo stesso risultato su $3$ e su $5$. (b) $P$ usa più di dieci variabili. (c) $P$ si ferma su infiniti ingressi. (d) $P$ calcola una funzione calcolabile.
>>> soluzione
**(a) e (c).** Riguardano che cosa calcola, e valgono per alcuni programmi soltanto: indecidibili.
---
**(b)** Riguarda il testo: si contano le variabili, decidibile.
---
**(d)** Vale per ogni programma: la risposta è sempre sì, e si decide senza guardare.
:::

::: esercizio Equivalenza fra programmi [medio]
Dimostra che decidere se due programmi danno le stesse risposte su ogni ingresso è impossibile, riducendo a questo il problema «$P$ accetta almeno una parola?».
>>> soluzione
**Il punto di partenza.** «$P$ accetta almeno una parola» è indecidibile per il teorema di Rice, e quindi anche «$P$ non ne accetta nessuna».
---
**La traduzione.** $f(P)=\langle P',N\rangle$, dove $N$ rifiuta subito ogni parola e $P'$ è costruito così: su $y$, per $k=1,2,3,\dots$ fino alla lunghezza di $y$ esegue $k$ passi di $P$ sulle prime $k$ parole; se una è accettata accetta, altrimenti rifiuta.
---
**Il controllo.** $P'$ si ferma sempre. Se $P$ non accetta nulla, $P'$ rifiuta tutto come $N$. Se $P$ accetta una parola, $P'$ accetta le $y$ abbastanza lunghe, e differisce da $N$. Un giudice dell'uguaglianza deciderebbe la domanda iniziale.
:::

::: esercizio Problema di Post con una sola lettera [medio]
Se le parole delle tessere usano soltanto la lettera $a$, il gioco diventa decidibile. Trova il criterio e applicalo a $\tfrac{aaa}{a}$, $\tfrac{a}{aaaaa}$.
>>> soluzione
**La traduzione in numeri.** Conta soltanto la differenza $d_i=\lvert s_i\rvert-\lvert t_i\rvert$, e l'ordine è indifferente: si cercano quantità non tutte nulle con somma delle differenze zero.
---
**Il criterio.** Si può se qualche $d_i$ è zero, oppure se ce n'è uno positivo $p$ e uno negativo $-q$: si prendono $q$ tessere del primo tipo e $p$ del secondo.
---
**L'esempio.** $d_1=2$, $d_2=-4$: quattro della prima e due della seconda, o più in breve due e una. Sopra $3+3+1=7$ lettere, sotto $1+1+5=7$.
:::

::: esercizio Transitività delle riduzioni [avanzato]
Dimostra che se $A\le_mB$ e $B\le_mC$ allora $A\le_mC$, e che $A\le_mB$ equivale a $\overline A\le_m\overline B$. Deduci che $H$ non si riduce al proprio complemento.
>>> soluzione
**Incollare.** Se $f$ e $g$ sono le due riduzioni, $g(f(w))$ si calcola sempre, e $w\in A\iff f(w)\in B\iff g(f(w))\in C$.
---
**I complementi.** $w\in A\iff f(w)\in B$ dice la stessa cosa di $w\notin A\iff f(w)\notin B$: la stessa $f$ va bene.
---
**L'arresto.** Se $H\le_m\overline H$, passando ai complementi $\overline H\le_mH$. $H$ è riconoscibile, quindi lo sarebbe anche $\overline H$. Ma allora $H$ sarebbe [decidibile](unit:indecidibilita-e-riduzioni-2). Contraddizione. $\square$
:::

## Hai capito? {#domande}

::: domanda Costruzione di una riduzione
Vuoi dimostrare che il problema $N$ è indecidibile. Che cosa costruisci?
( ) Una traduzione da $N$ all'arresto. | Mostra che $N$ è al più difficile quanto l'arresto: potrebbe essere facile.
( ) Un programma che risolve $N$ in molti casi. | Sui casi difficili resterebbe il dubbio.
(x) Una traduzione dall'arresto a $N$. | Un giudice per $N$ ne darebbe uno per l'arresto.
:::

::: domanda Proprietà semantiche e sintattiche
A quale domanda si applica il teorema di Rice?
( ) Il programma finisce con una riga vuota? | È una proprietà del testo, si guarda.
(x) Il programma restituisce il massimo di ogni lista che riceve? | Riguarda ciò che calcola, e vale per alcuni programmi soltanto.
( ) Il programma si ferma entro cento passi sull'ingresso $0$? | Si esegue per cento passi e si sa.
:::

::: domanda Ricerca limitata priva di esito
Un programma prova tutte le file fino a cento tessere e non trova soluzioni. Che cosa si può concludere?
( ) Che il gioco è senza soluzione. | Servirebbe sapere quando fermarsi, e nessuna regola generale lo dice.
(x) Che ogni eventuale soluzione usa più di cento tessere. | Oltre quel punto resta il silenzio.
( ) Che il programma ha un errore. | Il comportamento è quello atteso da una sentinella.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una riduzione traduce le domande di un problema in quelle di un altro, conservando la risposta.
- L'impossibilità viaggia nel verso della freccia: da $A$ a $B$ se $A\le_mB$.
- Per Rice ogni proprietà interessante di ciò che un programma calcola è indecidibile.
- Anche problemi senza programmi, come le tessere o le grammatiche ambigue, cadono con lo stesso metodo.
:::

**Prima di questa lezione**: [Argomento diagonale e incompletezza](unit:indecidibilita-e-riduzioni-2), [Ambiguità delle grammatiche](unit:grammatiche-e-analizzatori-2).

**Dopo questa lezione**: [Correttezza e completezza degli analizzatori](unit:indecidibilita-e-riduzioni-4), [Teorema di Cook e Levin](unit:p-np-e-np-completezza-3).

**Per approfondire**: E. L. Post, *A Variant of a Recursively Unsolvable Problem*, 1946; M. Sipser, *Introduction to the Theory of Computation*, capitolo 5.
