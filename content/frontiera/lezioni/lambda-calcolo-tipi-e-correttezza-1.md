---
unit: lambda-calcolo-tipi-e-correttezza-1
titolo: Termini e numeri di Church
sottotitolo: Un linguaggio senza numeri, senza cicli e senza «se», dove numeri, cicli e «se» si costruiscono lo stesso
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Linguaggio minimo di sole funzioni
Prendi un linguaggio di programmazione e comincia a togliere. Via i cicli, che si fanno con le [funzioni ricorsive](unit:ricorsione-1). Via le liste, via i valori veri e falsi, via perfino i numeri. Resta una cosa sola: **funzioni** che ricevono una funzione e ne restituiscono un'altra. Con questo soltanto si può ancora calcolare $2+1$? E tutto il resto?
:::

La risposta è sì. Il linguaggio si chiama **lambda calcolo**, è del $1936$ come la [macchina di Turing](unit:macchine-di-turing-1), e calcola esattamente le stesse cose.

## L'idea in parole {#idea}

::: idea Il tre è un'abitudine
Che cos'è il tre? Tre passi, tre colpi alla porta, tre cucchiai di zucchero. Ciò che hanno in comune è un modo di fare: «prendi un'azione e ripetila tre volte». Se il mondo contiene soltanto azioni, il tre può **essere** quel modo di fare: una macchina che riceve un'azione e restituisce l'azione ripetuta tre volte. Così il quattro è «fallo ancora una volta dopo averlo fatto tre volte», e due più uno è «ripeti due volte, poi una».
:::

Allo stesso modo **vero** e **falso** diventano due modi di scegliere: davanti a due possibilità, vero prende la prima, falso la seconda.

L'analogia ha due limiti.

- Un colpo alla porta è un fatto nel mondo. Qui «ripetere» vuol dire soltanto applicare una funzione al risultato precedente, senza che accada altro.
- Contare così è lentissimo: il mille è una catena di mille applicazioni. Il lambda calcolo serve a **capire** che cosa è un calcolo, e i linguaggi veri ne prendono le idee con numeri fatti di bit.

## L'esperimento guidato {#esperimento}

Si scrive $\lambda x.\,t$ la funzione che riceve $x$ e restituisce $t$, e $f\;a$ la funzione $f$ applicata ad $a$. $\text{VERO}=\lambda a.\lambda b.\,a$ sceglie il primo, $\text{FALSO}=\lambda a.\lambda b.\,b$ il secondo.

::: previsione Negazione come termine
$\text{NON}=\lambda p.\;p\;\text{FALSO}\;\text{VERO}$. Che cosa diventa $\text{NON}\;\text{VERO}$?
(x) FALSO.
( ) VERO.
( ) Un errore, perché VERO è una funzione e NON vuole un valore.
( ) Resta com'è.
>>> esito
VERO prende il posto di $p$ e si trova davanti a due possibilità, FALSO e VERO: sceglie la prima. La negazione è un «se» in cui le due risposte sono scambiate. Valori e funzioni qui sono la stessa cosa, quindi l'errore di chi li distingue è impossibile.
:::

::: laboratorio lambda
{"vista":"riduci","scelte":[{"nome":"due più uno","termine":"PIU 2 1"},{"nome":"due per tre","termine":"PER 2 3"},{"nome":"vero e falso","termine":"E VERO FALSO"},{"nome":"il due, all'opera","termine":"2 s z"}],"strategia":"fuori","passo":0}
---
A ogni passo una funzione inghiotte il suo argomento. Prova a scrivere tu un termine, per esempio $\text{PIU}\;1\;(\text{PER}\;2\;2)$ con le parole del laboratorio: quale numero esce?
:::

Nel quarto caso il due riceve $s$ e $z$ e produce $s\,(s\,z)$. Se $s$ fosse «sali un gradino» e $z$ «il piano terra», il risultato sarebbe il secondo gradino. Il due ignora che cosa sia un gradino. Possiede l'abitudine di fare una cosa due volte, e la presta a chiunque.

## Il formalismo {#formalismo}

::: definizione Termini
Un **termine** è una variabile $x$; oppure una **funzione** $\lambda x.\,t$, con $t$ un termine; oppure un'**applicazione** $t\;u$ di un termine a un altro.
:::

L'applicazione si raggruppa a sinistra, $f\;a\;b=(f\;a)\;b$, e la funzione si estende a destra fin dove può. Una funzione di due argomenti è una funzione che, ricevuto il primo, ne restituisce un'altra che aspetta il secondo: $\lambda x.\lambda y.\,t$, scritta anche $\lambda x\,y.\,t$.

::: definizione Riduzione
Una funzione applicata a un argomento si **riduce** sostituendo l'argomento al nome, dovunque il nome compaia nel corpo:

$$(\lambda x.\,t)\;u\;\longrightarrow\;t[x:=u].$$
:::

::: lettura Una sostituzione, vista come albero
{"w":430,"h":192,"items":[{"t":"line","p":[107.2,39.4,93.1,60.6],"c":"force","w":1.8,"parte":"x"},{"t":"line","p":[84.3,90.0,84.3,106.0],"c":"muted","w":1.8},{"t":"line","p":[75.5,135.4,61.5,156.6],"c":"force","w":1.8,"parte":"x"},{"t":"circle","p":[52.7,170,15],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"x"},{"t":"text","p":[52.7,175.6],"s":"x","c":"force","size":16,"parte":"x"},{"t":"line","p":[93.1,135.4,107.2,156.6],"c":"force","w":1.8,"parte":"x"},{"t":"circle","p":[116.0,170,15],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"x"},{"t":"text","p":[116.0,175.6],"s":"x","c":"force","size":16,"parte":"x"},{"t":"circle","p":[84.3,122,15],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[84.3,127.6],"s":"·","c":"ax","size":16},{"t":"circle","p":[84.3,74,15],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"x"},{"t":"text","p":[84.3,79.6],"s":"λx","c":"force","size":16,"parte":"x"},{"t":"line","p":[128.8,35.7,166.6,64.3],"c":"force2","w":1.8,"parte":"a"},{"t":"circle","p":[179.3,74,15],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[179.3,79.6],"s":"A","c":"force2","size":16,"parte":"a"},{"t":"circle","p":[116.0,26,15],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[116.0,31.6],"s":"·","c":"ax","size":16},{"t":"arrow","p":[222,74,276,74],"c":"muted","w":2.6},{"t":"line","p":[348.5,64.1,336.0,87.9],"c":"force2","w":1.8,"parte":"a"},{"t":"circle","p":[328.5,102,15],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[328.5,107.6],"s":"A","c":"force2","size":16,"parte":"a"},{"t":"line","p":[363.5,64.1,376.0,87.9],"c":"force2","w":1.8,"parte":"a"},{"t":"circle","p":[383.5,102,15],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[383.5,107.6],"s":"A","c":"force2","size":16,"parte":"a"},{"t":"circle","p":[356.0,50,15],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[356.0,55.6],"s":"·","c":"ax","size":16}]}
---
$$(\lambda \parte{x}{x}.\;\parte{x}{x}\;\parte{x}{x})\;\parte{a}{A}\;\longrightarrow\;\parte{a}{A}\;\parte{a}{A}$$

[x] $x$ : il segnaposto, che nel corpo compare due volte
[a] $A$ : l'argomento, che viene copiato in ogni posto lasciato da $x$
:::

È l'**unica** regola di calcolo. Tutto il resto sono nomi per termini utili.

::: definizione Numeri di Church
Il numero $n$ è la funzione che applica $n$ volte:

$$0=\lambda f\,x.\,x,\qquad1=\lambda f\,x.\,f\,x,\qquad2=\lambda f\,x.\,f\,(f\,x),\qquad n=\lambda f\,x.\,f^{\,n}(x).$$
:::

Il primo argomento, $f$, è l'azione; il secondo, $x$, è il punto di partenza. Lo zero ignora l'azione e restituisce la partenza intatta. Il successivo di $n$ fa ciò che fa $n$, e poi agisce ancora una volta. Per sommare si parte dal punto a cui è arrivato l'altro numero.

::: legge Operazioni aritmetiche
$$\text{SUCC}=\lambda n\,f\,x.\,f\,(n\,f\,x),\qquad\text{PIU}=\lambda m\,n\,f\,x.\,m\,f\,(n\,f\,x),\qquad\text{PER}=\lambda m\,n\,f.\,m\,(n\,f).$$
:::

**Perché calcola tutto.** Per imitare una macchina di Turing servono quattro ingredienti. Lo stato e i simboli sono scelte fra poche possibilità, come VERO e FALSO. Il nastro è una coppia: la parte a sinistra della testina e quella a destra, ognuna fatta di coppie dentro coppie. La tabella è una cascata di «se». Il quarto ingrediente è ripetere finché serve, senza sapere quante volte, e lo dà un termine sorprendente che incontreremo nella [prossima lezione](unit:lambda-calcolo-tipi-e-correttezza-2).

::: approfondimento Alonzo Church e la programmazione funzionale
Alonzo Church inventò il lambda calcolo a Princeton negli anni Trenta, per dare un fondamento alla logica, e nel $1936$ lo usò per mostrare che alcune domande sono senza algoritmo, pochi mesi prima di Turing. Turing dimostrò poi che le due definizioni di «calcolabile» coincidono. Alla fine degli anni Cinquanta John McCarthy ne prese la notazione per il linguaggio Lisp. Oggi le funzioni senza nome sono quasi dappertutto: in Python si scrivono `lambda x: x + 1`, e dalla fine del $2020$ anche i fogli di calcolo più diffusi hanno una funzione `LAMBDA`, con cui una cella può definire una funzione nuova e perfino richiamare sé stessa.
:::

## Le dimostrazioni {#dimostrazione}

Sia $\bar n$ il termine del numero $n$. Per definizione $\bar n\;f\;y$ si riduce a $f^{\,n}(y)$, per qualunque $f$ e $y$: in due passi i nomi $f$ e $x$ ricevono i loro valori.

**Il successivo.** $\text{SUCC}\;\bar n\longrightarrow\lambda f\,x.\,f\,(\bar n\,f\,x)\longrightarrow\lambda f\,x.\,f\,(f^{\,n}(x))=\lambda f\,x.\,f^{\,n+1}(x)$. $\square$

**La somma.** $\text{PIU}\;\bar m\;\bar n\longrightarrow\lambda f\,x.\,\bar m\,f\,(\bar n\,f\,x)$ $\longrightarrow\lambda f\,x.\,f^{\,m}(f^{\,n}(x))=\lambda f\,x.\,f^{\,m+n}(x)$. $\square$

**Il prodotto.** $\bar n\,f$ è la funzione «ripeti $f$ per $n$ volte»: $\bar n\,f\,y\longrightarrow f^{\,n}(y)$. Ripeterla $m$ volte porta $y$ in $f^{\,n}(f^{\,n}(\cdots f^{\,n}(y)))$, con $m$ gruppi, cioè $f^{\,mn}(y)$. $\square$

## Esempi svolti {#esempi}

::: esempio Prodotto di numeri di Church
**La partenza.** $\text{PER}\;2\;3\longrightarrow\lambda f.\,2\,(3\,f)$ in due passi.

**Il due all'opera.** $2\,g\longrightarrow\lambda x.\,g\,(g\,x)$, con $g=3\,f$, «ripeti $f$ tre volte».

**La fine.** Tre volte e poi altre tre: $\lambda f\,x.\,f(f(f(f(f(f\,x)))))$, il sei. Il laboratorio ci arriva in sette riduzioni.
:::

::: esempio Condizionale e test dello zero
**La definizione.** «Se $p$ allora $a$ altrimenti $b$» è semplicemente $p\;a\;b$: sceglie la condizione stessa.

**L'«e».** $\text{E}=\lambda p\,q.\;p\;q\;\text{FALSO}$: se $p$ è vero la risposta è $q$, altrimenti falso.

**È zero?** $\text{EZERO}=\lambda n.\;n\;(\lambda z.\,\text{FALSO})\;\text{VERO}$. Zero ripetizioni lasciano VERO; una o più lo trasformano in FALSO.

**Un controllo passo per passo.** Sia $k=\lambda z.\,\text{FALSO}$. Allora $\text{EZERO}\;2\longrightarrow2\;k\;\text{VERO}$, che in due passi diventa $k\,(k\;\text{VERO})$. La $k$ più esterna butta via il suo argomento, qualunque sia, e risponde FALSO. Con zero al posto di due si ha $0\;k\;\text{VERO}\longrightarrow\text{VERO}$, perché lo zero ignora l'azione e restituisce il punto di partenza.
:::

::: esempio Liste codificate come funzioni
**L'idea.** Come un numero ripete un'azione, una lista $[a,b,c]$ può essere la funzione che combina i suoi elementi, dall'ultimo al primo:

$$[a,b,c]=\lambda k\,v.\;k\;a\;(k\;b\;(k\;c\;v)).$$

**La somma.** Con $k=\text{PIU}$ e $v=0$ si ottiene $a+(b+(c+0))$. Una lista di numeri si somma da sé, appena le si dice **come** combinare e da dove partire.

**La lunghezza.** Con $k=\lambda e\,n.\,\text{SUCC}\;n$ ogni elemento viene ignorato e aggiunge uno: esce $3$.

**Nei linguaggi veri.** È l'operazione che molti linguaggi chiamano `fold` o `reduce`, e i calcoli su migliaia di macchine insieme si organizzano spesso così.
:::

Python possiede le funzioni senza nome, quindi può eseguire il lambda calcolo così com'è. L'unica concessione è la riga che traduce un numero di Church in un numero da stampare.

```python Aritmetica con sole funzioni
VERO = lambda a: lambda b: a
FALSO = lambda a: lambda b: b
ZERO = lambda f: lambda x: x
SUCC = lambda n: lambda f: lambda x: f(n(f)(x))
PIU = lambda m: lambda n: lambda f: lambda x: m(f)(n(f)(x))
PER = lambda m: lambda n: lambda f: m(n(f))
ALLA = lambda m: lambda n: n(m)
COPPIA = lambda a: lambda b: lambda s: s(a)(b)
EZERO = lambda n: n(lambda z: FALSO)(VERO)
# Da (a, b) a (b, b+1), n volte partendo da (0, 0): il primo resta indietro di uno.
PASSO = lambda c: COPPIA(c(FALSO))(SUCC(c(FALSO)))
PRED = lambda n: n(PASSO)(COPPIA(ZERO)(ZERO))(VERO)

numero = lambda n: n(lambda k: k + 1)(0)
uno = SUCC(ZERO)
due = SUCC(uno)
tre = PIU(due)(uno)
print("2 + 3 =", numero(PIU(due)(tre)))
print("2 * 3 =", numero(PER(due)(tre)))
print("2 ^ 3 =", numero(ALLA(due)(tre)), "  3 ^ 2 =", numero(ALLA(tre)(due)))
print("3 - 1 =", numero(PRED(tre)), "  0 - 1 =", numero(PRED(ZERO)))
print("zero è zero:", EZERO(ZERO)("sì")("no"), "  tre è zero:", EZERO(tre)("sì")("no"))
>>> uscita
2 + 3 = 5
2 * 3 = 6
2 ^ 3 = 8   3 ^ 2 = 9
3 - 1 = 2   0 - 1 = 0
zero è zero: sì   tre è zero: no
```

Togliere uno è molto più difficile che aggiungerlo, perché una ripetizione già fatta è impossibile da disfare. Il trucco delle coppie venne a Stephen Kleene, allievo di Church, mentre era dal dentista, come raccontò lui stesso.

## Gli errori tipici {#errori}

::: errore Applicazione associata a destra
$f\;x\;y$ vuol dire $(f\;x)\;y$: prima $f$ riceve $x$, poi il risultato riceve $y$. Il termine $f\;(x\;y)$ è un altro, e lì $x$ viene applicata a $y$.
:::

::: errore Parentesi omesse attorno a un'astrazione
$\lambda x.\,x\;y$ è una funzione il cui corpo è $x\;y$. $(\lambda x.\,x)\;y$ è un'applicazione, e si riduce a $y$.
:::

::: errore Coincidenza fra zero e falso
$\lambda f\,x.\,x$ e $\lambda a\,b.\,b$ sono lo stesso termine con altri nomi. Nel lambda calcolo puro il significato sta nell'uso che se ne fa. Per impedire di sommare un numero e un valore di verità servono i [tipi](unit:lambda-calcolo-tipi-e-correttezza-3).
:::

## Esercizi {#esercizi}

::: esercizio Riduzioni manuali [base]
Riduci fino in fondo: (a) $(\lambda x.\,x\;x)\;(\lambda y.\,y)$; (b) $(\lambda x\,y.\,y\;x)\;a\;b$; (c) $\text{FALSO}\;a\;b$.
>>> soluzione
**(a)** $(\lambda y.\,y)\;(\lambda y.\,y)\longrightarrow\lambda y.\,y$.
---
**(b)** $(\lambda y.\,y\;a)\;b\longrightarrow b\;a$.
---
**(c)** $(\lambda a\,b.\,b)\;a\;b\longrightarrow b$.
:::

::: esercizio Disgiunzione come termine [base]
Scrivi $\text{O}$ usando soltanto $p$, $q$ e VERO, e controlla i quattro casi.
>>> soluzione
**Il termine.** $\text{O}=\lambda p\,q.\;p\;\text{VERO}\;q$: se $p$ è vero la risposta è vero, altrimenti è $q$.
---
**I casi.** Con $p$ vero esce VERO, qualunque sia $q$. Con $p$ falso esce $q$, cioè VERO o FALSO. È la tavola dell'oppure.
:::

::: esercizio Applicazione di un numero a un altro [medio]
Che numero è $2\;3$, il due applicato al tre? E in generale $\bar n\;\bar m$?
>>> soluzione
**Il calcolo.** $2\;3\longrightarrow\lambda x.\,3\,(3\,x)$. Applicato a $f$: $3\,(3\,f)$, cioè «ripeti tre volte l'azione di ripetere $f$ tre volte»: nove.
---
**In generale.** $\bar n\;\bar m$ applica $n$ volte «moltiplica per $m$»: è $m^n$. Per questo $\text{ALLA}=\lambda m\,n.\,n\;m$.
:::

::: esercizio Proiezioni di una coppia [medio]
$\text{COPPIA}=\lambda a\,b\,s.\;s\;a\;b$. Trova due termini PRIMO e SECONDO tali che $\text{PRIMO}\;(\text{COPPIA}\;a\;b)\longrightarrow a$ e lo stesso per il secondo.
>>> soluzione
**L'idea.** $\text{COPPIA}\;a\;b\longrightarrow\lambda s.\;s\;a\;b$ aspetta qualcuno che scelga. Chi sa scegliere sono VERO e FALSO.
---
**I termini.** $\text{PRIMO}=\lambda p.\;p\;\text{VERO}$ e $\text{SECONDO}=\lambda p.\;p\;\text{FALSO}$.
---
**Il controllo.** $(\lambda s.\,s\;a\;b)\;\text{VERO}\longrightarrow\text{VERO}\;a\;b\longrightarrow a$.
:::

::: esercizio Funzione predecessore [avanzato]
Sia $\Phi$ la funzione che porta la coppia $(a,b)$ in $(b,b+1)$. Dimostra che $\Phi^{\,n}(0,0)=(n-1,n)$ per $n\ge1$, e ricavane il predecessore. Che cosa succede per $n=0$? Come si sottrae $m$?
>>> soluzione
**Per induzione.** $\Phi(0,0)=(0,1)$. Se $\Phi^{\,n}(0,0)=(n-1,n)$, allora $\Phi^{\,n+1}(0,0)=\Phi(n-1,n)=(n,n+1)$.
---
**Il predecessore.** Il numero $\bar n$ sa ripetere: $\text{PRED}=\lambda n.\;\text{PRIMO}\,(n\;\Phi\;(\text{COPPIA}\;0\;0))$.
---
**I bordi.** Con $n=0$ resta $(0,0)$ e il predecessore è $0$. La sottrazione è ripetere: $\lambda n\,m.\;m\;\text{PRED}\;n$, che si ferma a zero quando $m>n$. $\square$
:::

## Hai capito? {#domande}

::: domanda Numero di Church come iterazione
Nel lambda calcolo il termine $3$ è
( ) un simbolo speciale del linguaggio. | Il linguaggio ha soltanto variabili, funzioni e applicazioni.
( ) una lista di tre elementi. | Le liste vanno costruite, e qui sono assenti.
(x) una funzione che applica tre volte ciò che riceve. | $\lambda f\,x.\,f(f(f\,x))$.
:::

::: domanda Passo di riduzione
A che cosa si riduce, in un passo, $(\lambda x.\,x\;(x\;b))\;a$?
(x) $a\;(a\;b)$ | L'argomento prende il posto di ogni $x$.
( ) $a\;a\;b$ | Senza parentesi vuol dire $(a\;a)\;b$, un altro termine.
( ) $a\;(x\;b)$ | Va sostituita ogni $x$ del corpo, in un colpo solo.
:::

::: domanda Applicazione parziale
$\text{PIU}\;2$, con un argomento soltanto, è
(x) la funzione che aggiunge due. | Aspetta il secondo numero e poi somma.
( ) il numero due. | Aspetta ancora un numero: è una funzione da numeri a numeri.
( ) un errore, perché ne manca uno. | Ogni funzione riceve un argomento per volta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il lambda calcolo ha variabili, funzioni e applicazioni, e una sola regola: sostituire l'argomento al nome.
- Un numero è l'azione di ripetere; vero e falso sono due modi di scegliere.
- Una funzione di più argomenti li riceve uno alla volta.
- Calcola tutto ciò che calcola una macchina di Turing.
:::

**Prima di questa lezione**: [Decidibilità e riconoscibilità](unit:macchine-di-turing-2), [Definizione ricorsiva di una funzione](unit:ricorsione-1).

**Dopo questa lezione**: [Sostituzione, riduzione, forma normale](unit:lambda-calcolo-tipi-e-correttezza-2).

**Per approfondire**: A. Church, *An Unsolvable Problem of Elementary Number Theory*, 1936; H. Barendregt, *The Lambda Calculus: Its Syntax and Semantics*, 1984.
