---
unit: macchine-di-turing-1
titolo: Definizione di macchina di Turing
sottotitolo: Leggere un quadretto, scriverne uno, spostarsi di uno: basta per ogni calcolo che sappiamo immaginare
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Definizione di calcolo
Nel $1900$ David Hilbert chiese ai matematici un procedimento per decidere se certe equazioni hanno soluzioni. Trovarlo vorrebbe dire scriverlo. E dimostrare che **manca**? Bisognerebbe parlare di tutti i procedimenti possibili, compresi quelli che nessuno ha ancora inventato. Per farlo serve una definizione di «procedimento» così semplice da poterci ragionare sopra e così larga da non lasciare fuori nulla. Qual è il minimo indispensabile per calcolare?
:::

Un [automa finito](unit:automi-1) legge e basta, e ha poca memoria. Una [pila](unit:grammatiche-e-analizzatori-4) consuma ciò che ricorda. Manca una cosa: poter **riscrivere** e tornare indietro.

## L'idea in parole {#idea}

::: idea Un impiegato molto ordinato
Nel $1936$ Alan Turing, a ventitré anni, provò a immaginare che cosa fa una persona mentre esegue un conto con carta e matita. Guarda pochi quadretti alla volta. Ha in testa una fase del lavoro: «sto riportando», «sto cercando la fine». In base a queste due cose, e a nient'altro, scrive un simbolo, sposta lo sguardo di poco e passa a un'altra fase. Le fasi sono in numero finito, la carta si può sempre aggiungere. Togliamo la persona: resta una **macchina**.
:::

L'analogia ha due limiti.

- Una persona si stanca, si annoia, intuisce scorciatoie. La macchina ha soltanto la sua tabella, e va avanti anche quando chiunque avrebbe capito che è inutile.
- Noi scriviamo su fogli, in due dimensioni. Turing stese la carta in una **striscia** di quadretti: è scomodo e non toglie nulla, perché ogni foglio si può ricopiare in fila.

## L'esperimento guidato {#esperimento}

::: previsione Incremento di un numero binario
La macchina deve aggiungere $1$ a un numero scritto in binario. La testina parte sulla prima cifra a sinistra. Quanti stati servono, oltre a quello in cui si ferma?
( ) Uno per ogni cifra del numero.
(x) Due: uno per andare in fondo, uno per riportare.
( ) Dieci.
( ) È impossibile con un numero fisso di stati.
>>> esito
Prima si scorre fino alla casella vuota dopo l'ultima cifra. Poi si torna indietro: ogni $1$ diventa $0$ e il riporto continua, il primo $0$ diventa $1$ e tutto finisce. Due fasi, per numeri di qualunque lunghezza: la lunghezza sta sul nastro.
:::

::: laboratorio turing
{"macchina":"incremento","parola":"1011","scelte":["incremento","somma","uguali","palindromi"]}
---
Segui il nastro e la riga accesa della tabella. Con `1111`, che cosa succede oltre il bordo sinistro? Poi scegli le parole con tante $a$ quante $b$: come fa la macchina a contare senza numeri?
:::

La macchina per $a^nb^n$ segna una $a$ e una $b$ per volta, facendo la spola. Per un automa finito era impossibile, e la differenza sta tutta nel poter lasciare segni.

## Il formalismo {#formalismo}

::: definizione Macchina di Turing
È data da un insieme finito di **stati** $Q$, un alfabeto del nastro $\Gamma$ che contiene la casella vuota $\sqcup$, uno stato iniziale $q_0$, due stati di arresto (sì e no), e una **tabella** $\delta(q,a)=(q',b,m)$ con $m\in\{\leftarrow,\rightarrow,\cdot\}$.
:::

Il nastro è infinito nelle due direzioni e, a ogni istante, quasi tutto vuoto. All'inizio contiene la parola in ingresso, con la testina sul primo simbolo.

::: lettura Una riga della tabella
{"w":340,"h":202,"items":[{"t":"poly","pts":[[110,58],[150,58],[150,98],[110,98]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[130.0,84.65],"s":"1","c":"muted","size":19},{"t":"poly","pts":[[150,58],[190,58],[190,98],[150,98]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[170.0,84.65],"s":"0","c":"muted","size":19},{"t":"poly","pts":[[190,58],[230,58],[230,98],[190,98]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[210.0,84.65],"s":"1","c":"muted","size":19},{"t":"poly","pts":[[230,58],[270,58],[270,98],[230,98]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[250.0,84.65],"s":"1","c":"muted","size":19},{"t":"poly","pts":[[230,58],[270,58],[270,98],[230,98]],"close":true,"c":"force2","w":2.8,"parte":"a"},{"t":"text","p":[250,85],"s":"1","c":"force2","size":19,"parte":"a"},{"t":"arrow","p":[250,32,250,54],"c":"force","w":2.6,"parte":"q"},{"t":"text","p":[258,44],"s":"riporto","c":"force","size":15,"a":"start","parte":"q"},{"t":"poly","pts":[[110,152],[150,152],[150,192],[110,192]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[130.0,178.65],"s":"1","c":"muted","size":19},{"t":"poly","pts":[[150,152],[190,152],[190,192],[150,192]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[170.0,178.65],"s":"0","c":"muted","size":19},{"t":"poly","pts":[[190,152],[230,152],[230,192],[190,192]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[210.0,178.65],"s":"1","c":"muted","size":19},{"t":"poly","pts":[[230,152],[270,152],[270,192],[230,192]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[250.0,178.65],"s":"0","c":"muted","size":19},{"t":"poly","pts":[[230,152],[270,152],[270,192],[230,192]],"close":true,"c":"force3","w":2.8,"parte":"b"},{"t":"text","p":[250,179],"s":"0","c":"force3","size":19,"parte":"b"},{"t":"arrow","p":[210,126,210,148],"c":"force","w":2.6,"parte":"q"},{"t":"text","p":[218,138],"s":"riporto","c":"force","size":15,"a":"start","parte":"q"},{"t":"arrow","p":[250,114,214,114],"c":"force4","w":2.6,"parte":"m"},{"t":"text","p":[20,84],"s":"prima","c":"muted","size":15,"a":"start"},{"t":"text","p":[20,178],"s":"dopo","c":"muted","size":15,"a":"start"}]}
---
$$\delta(\,\parte{q}{\text{riporto}},\;\parte{a}{1}\,)=(\,\parte{q}{\text{riporto}},\;\parte{b}{0},\;\parte{m}{\leftarrow}\,)$$

[q] $\text{riporto}$ : la fase del lavoro, che qui resta la stessa
[a] $1$ : il simbolo sotto la testina
[b] $0$ : quello che lo sostituisce
[m] $\leftarrow$ : la testina va di una casella a sinistra
:::

::: definizione Configurazione
È la fotografia completa di un istante: ciò che è scritto sul nastro, dove sta la testina, lo stato. Si scrive $u\,q\,v$: a sinistra della testina c'è $u$, dalla testina in poi $v$.
:::

Una **computazione** è una successione di configurazioni, ognuna ricavata dalla precedente con la tabella. Ne sono possibili tre: si ferma nel sì, si ferma nel no, oppure **non si ferma mai**. La terza possibilità mancava negli automi finiti, e sarà la protagonista delle prossime lezioni.

::: metodo Progetto di una macchina
1. Descrivi a parole le fasi: «scorri fino in fondo», «torna al segno», «controlla». Ogni fase è uno stato.
2. Ciò che va ricordato in **poche** varianti sta nello stato: «ho visto una $a$».
3. Ciò che cresce con l'ingresso va sul nastro, anche con simboli in più: una $X$ sopra le $a$ già contate.
4. Per ogni stato chiediti che cosa succede con **ogni** simbolo, compresa la casella vuota.
:::

::: approfondimento Alan Turing e la nozione di algoritmo
Turing arrivò al problema seguendo un corso a Cambridge, in cui il docente domandò se esistesse un procedimento «meccanico» per decidere ogni affermazione matematica. Prese la parola alla lettera e immaginò una macchina. L'articolo uscì alla fine del $1936$. Pochi mesi prima, a Princeton, Alonzo Church aveva risposto alla stessa domanda con un sistema fatto di sole funzioni, che incontreremo nel [lambda calcolo](unit:lambda-calcolo-tipi-e-correttezza-1). I due metodi erano lontanissimi, e Turing dimostrò che calcolano esattamente le stesse cose. Quando il primo calcolatore elettronico con il programma in memoria si accese, dodici anni dopo, la sua teoria era già scritta.
:::

## Le dimostrazioni {#dimostrazione}

Anche una macchina così piccola si può dimostrare corretta, con un invariante per ogni stato.

::: legge Correttezza della macchina del successore
Partendo dalla scrittura binaria di $n$, la macchina a due stati si ferma con la scrittura binaria di $n+1$.
:::

**Lo stato «scorri».** Lascia il nastro com'è e va a destra; la parola è finita, quindi arriva alla casella vuota, torna di uno e passa a «riporto» sull'ultima cifra.

**Lo stato «riporto».** Invariante: a destra della testina, in $k$ caselle, c'è scritto $0\dots0$, dove il numero iniziale aveva $1\dots1$; e **resta da aggiungere uno** alla cifra sotto la testina. All'inizio $k=0$. Se la testina legge $1$, allora $1+1$ fa $0$ con riporto: si scrive $0$ e ci si sposta, e l'invariante vale con $k+1$. Se legge $0$ o la casella vuota, si scrive $1$ e il conto è finito: le $k$ cifre valevano $2^k-1$, ora valgono $0$, e la cifra nuova aggiunge $2^k$. In tutto $+1$. Le cifre a sinistra sono intatte.

**Si ferma.** Ogni passo in «riporto» va a sinistra, e dopo la prima cifra trova la casella vuota. $\square$

## Esempi svolti {#esempi}

::: esempio Configurazioni di una computazione
Scrivere le configurazioni su $101$, con $s$ per «scorri» e $r$ per «riporto».

**In fondo.** $s101$, $1s01$, $10s1$, $101s\sqcup$.

**Il ritorno.** $10r1$, $1r00$, e infine $1\,\text{fine}\,10$: sul nastro $110$.

**Il conto.** Sei passi: quattro per arrivare in fondo e girarsi, uno per il riporto, uno per scrivere. Con $n$ cifre, delle quali le ultime $k$ uguali a $1$, sono $n+k+2$.
:::

Per eseguire una macchina qualunque bastano poche righe: il nastro è un dizionario, la tabella un altro.

```python Un simulatore, due macchine
def esegui(tabella, parola, stato, massimo=1000):
    nastro = dict(enumerate(parola))
    testa = passi = 0
    while (stato, nastro.get(testa, " ")) in tabella and passi < massimo:
        stato, nastro[testa], mossa = tabella[stato, nastro.get(testa, " ")]
        testa += mossa
        passi += 1
    return "".join(nastro[k] for k in sorted(nastro)).strip(), stato, passi

uno_in_piu = {
    ("scorri", "0"): ("scorri", "0", 1), ("scorri", "1"): ("scorri", "1", 1), ("scorri", " "): ("riporto", " ", -1),
    ("riporto", "1"): ("riporto", "0", -1), ("riporto", "0"): ("fine", "1", 0), ("riporto", " "): ("fine", "1", 0),
}
coppie = {
    ("segna a", "a"): ("segna b", "X", 1), ("segna a", "Y"): ("controlla", "Y", 1), ("segna a", " "): ("sì", " ", 0),
    ("segna b", "a"): ("segna b", "a", 1), ("segna b", "Y"): ("segna b", "Y", 1), ("segna b", "b"): ("torna", "Y", -1),
    ("torna", "a"): ("torna", "a", -1), ("torna", "Y"): ("torna", "Y", -1), ("torna", "X"): ("segna a", "X", 1),
    ("controlla", "Y"): ("controlla", "Y", 1), ("controlla", " "): ("sì", " ", 0),
}
for n in (5, 7, 1023):
    scritto, _, passi = esegui(uno_in_piu, f"{n:b}", "scorri")
    print(n, "->", int(scritto, 2), "in", passi)
for w in ("aabb", "aab", "abab", "a" * 10 + "b" * 10):
    _, stato, passi = esegui(coppie, w, "segna a")
    print(f"{w:21}{stato == 'sì'!s:6}", passi)
>>> uscita
5 -> 6 in 6
7 -> 8 in 8
1023 -> 1024 in 22
aabb                 True   13
aab                  False  7
abab                 False  4
aaaaaaaaaabbbbbbbbbb True   221
```

Quando la tabella tace, la macchina si ferma dov'è: se lo stato è diverso da «sì» la parola è rifiutata. Su $20$ simboli la spola costa $221$ passi: il lavoro cresce come il quadrato.

## Gli errori tipici {#errori}

::: errore Quantità illimitata codificata negli stati
Uno stato «ho visto $5$ lettere $a$», uno per $6$, uno per $7$: servirebbero infiniti stati. La tabella è finita, scritta prima di conoscere l'ingresso. I conti senza limite stanno sul nastro.
:::

::: errore Simbolo vuoto trascurato
La fine della parola si riconosce soltanto così. Una riga mancante per $\sqcup$ ferma la macchina a metà lavoro, o la manda per sempre a destra.
:::

::: errore Nastro illimitato inteso come infinito attuale
A ogni istante le caselle scritte sono finite. Conta che se ne possa sempre aggiungere una: un calcolatore vero si ferma per mancanza di memoria, e la domanda «si può calcolare?» riguarda il metodo, prima del magazzino.
:::

## Esercizi {#esercizi}

::: esercizio Traccia dell'incremento [base]
Sulla parola $011$ scrivi tutte le configurazioni della macchina che aggiunge uno. Quanti passi fa?
>>> soluzione
**In fondo.** $s011$, $0s11$, $01s1$, $011s\sqcup$.
---
**Il ritorno.** $01r1$, $0r10$, $r000$, poi si scrive $1$: nastro $100$.
---
**I passi.** $n+k+2=3+2+2=7$.
:::

::: esercizio Macchina per la parità [base]
Scrivi la tabella di una macchina che accetta le parole di soli $1$ di lunghezza pari. La scrittura serve?
>>> soluzione
**Gli stati.** $P$, pari finora, iniziale; $D$, dispari.
---
**La tabella.** $\delta(P,1)=(D,1,\rightarrow)$, $\delta(D,1)=(P,1,\rightarrow)$, $\delta(P,\sqcup)=(\text{sì},\sqcup,\cdot)$, $\delta(D,\sqcup)=(\text{no},\sqcup,\cdot)$.
---
**Senza scrivere.** La macchina riscrive ciò che legge e va sempre a destra: è un automa finito. Ogni automa finito è una macchina di Turing di questo tipo.
:::

::: esercizio Decremento di un numero binario [medio]
Modifica la macchina dell'incremento perché tolga $1$ a un numero positivo in binario. Che cosa resta scritto partendo da $1000$?
>>> soluzione
**Le righe nuove.** Dopo «scorri», lo stato «presta»: $\delta(p,0)=(p,1,\leftarrow)$, $\delta(p,1)=(\text{fine},0,\cdot)$.
---
**Il motivo.** Togliere uno da $0$ dà $1$ e chiede un prestito alla cifra a sinistra.
---
**Il risultato.** $0111$: vale $7$, con uno zero di troppo davanti. Per toglierlo serve una fase in più.
:::

::: esercizio Raddoppio di un numero unario [medio]
Descrivi a parole, fase per fase, una macchina che trasforma $n$ trattini in $2n$ trattini. Quanti stati ti servono all'incirca, e come cresce il numero di passi?
>>> soluzione
**L'idea.** Per ogni trattino originale se ne aggiunge uno in fondo, con un segno diverso per distinguerli.
---
**Le fasi.** Cerca il primo $1$ e cambialo in $X$; scorri fino alla prima casella vuota e scrivi $Y$; torna indietro fino all'ultima $X$ e ricomincia da destra. Quando gli $1$ sono finiti, trasforma $X$ e $Y$ in $1$.
---
**Il costo.** Quattro o cinque stati. Ogni giro percorre circa $2n$ caselle, e i giri sono $n$: passi dell'ordine di $n^2$.
:::

::: esercizio Numero di tabelle possibili [avanzato]
Conta le tabelle possibili con $n$ stati, più uno di arresto, e due simboli ($\sqcup$ e $1$), quando a ogni passo la testina si sposta per forza a destra o a sinistra. Quante sono per $n=1,2,3$? Che cosa ne segue sul loro insieme, al variare di $n$?
>>> soluzione
**Le caselle.** Ogni coppia (stato, simbolo letto) chiede una risposta: $2n$ caselle.
---
**Le risposte.** Simbolo da scrivere ($2$), mossa ($2$), nuovo stato ($n+1$): $4(n+1)$. In tutto $\bigl(4(n+1)\bigr)^{2n}$.
---
**I numeri.** $8^2=64$, $12^4=20\,736$, $16^6=16\,777\,216$.
---
**L'insieme.** Per ogni $n$ sono finite, quindi si possono mettere tutte in un unico elenco numerato: prima quelle con uno stato, poi con due, e così via. Le macchine sono [numerabili](unit:insiemi-e-relazioni-3), e questo basterà a dimostrare che non arrivano dappertutto.
:::

## Hai capito? {#domande}

::: domanda Dati che determinano una mossa
Che cosa guarda una macchina di Turing per decidere la prossima mossa?
( ) Tutto il nastro. | Vede una casella sola per volta.
(x) Lo stato e il simbolo sotto la testina. | Sono le due voci con cui si entra nella tabella.
( ) Lo stato e tutto ciò che ha letto finora. | Il passato conta soltanto per i segni che ha lasciato.
:::

::: domanda Differenza rispetto a un automa finito
Qual è la capacità in più che permette di riconoscere $a^nb^n$?
(x) Scrivere sul nastro e tornare a rileggere. | I segni fanno da memoria senza limite.
( ) Avere più stati. | Il loro numero resta fissato, come negli automi.
( ) Leggere più in fretta. | La velocità non cambia che cosa si può riconoscere.
:::

::: domanda Esiti possibili di una computazione
Una macchina legge una parola. Quali sono gli esiti possibili?
(x) Sì, no, oppure lavorare per sempre. | Il terzo caso è quello che renderà difficili tante domande.
( ) Sì, no, oppure un errore per memoria esaurita. | Il nastro si può sempre allungare.
( ) Sì oppure no, perché la tabella è finita. | Una tabella finita può far girare in tondo per sempre.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una macchina di Turing legge una casella, ne riscrive il simbolo, si sposta di uno e cambia stato, seguendo una tabella finita.
- Gli stati ricordano le fasi, il nastro ricorda tutto ciò che cresce.
- Una configurazione è la fotografia di un istante: nastro, testina, stato.
- Gli esiti sono tre, e uno è continuare per sempre.
:::

**Prima di questa lezione**: [Automi finiti deterministici](unit:automi-1), [Specifica e correttezza di un programma](unit:fondamenti-di-programmazione-2).

**Dopo questa lezione**: [Decidibilità e riconoscibilità](unit:macchine-di-turing-2).

**Per approfondire**: A. M. Turing, *On Computable Numbers, with an Application to the Entscheidungsproblem*, 1936; C. Petzold, *The Annotated Turing*, 2008.
