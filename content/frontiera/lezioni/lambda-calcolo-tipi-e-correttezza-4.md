---
unit: lambda-calcolo-tipi-e-correttezza-4
titolo: Condizione più debole e verifica formale
sottotitolo: Partire dal risultato e risalire riga per riga, finché resta soltanto un po' di algebra da controllare
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Limiti del collaudo esaustivo
Una funzione riceve due numeri interi da $64$ bit. Le coppie possibili sono $2^{128}$, più di trecento miliardi di miliardi di miliardi di miliardi. Provandone un miliardo al secondo dall'inizio dell'universo, se ne sarebbe vista una parte trascurabile. Le prove possono **mostrare** un errore. Per sapere che manca serve un ragionamento che valga per tutte le coppie insieme. Si può far fare quel ragionamento a una macchina?
:::

Nella lezione [Specifica e correttezza di un programma](unit:fondamenti-di-programmazione-2) abbiamo scritto contratti e trovato invarianti a mano. Qui il ragionamento diventa un **calcolo**, abbastanza meccanico da affidarlo a un programma.

## L'idea in parole {#idea}

::: idea Essere in stazione alle nove
Vuoi essere sul binario alle $9{:}00$. Dal portone alla stazione servono venti minuti: devi uscire alle $8{:}40$. Per vestirti ne servono quindici: devi alzarti alle $8{:}25$. Sei partito dal **risultato** e, un passo alla volta, hai calcolato che cosa doveva essere vero prima. Alla fine rimane una sola domanda, facile: alle $8{:}25$ sarai sveglio? Un programma si controlla nello stesso modo, risalendo dall'ultima riga alla prima.
:::

L'analogia ha due limiti.

- Il tragitto può durare venticinque minuti. Una riga di programma fa sempre la stessa cosa, e il calcolo all'indietro è esatto.
- Il mattino ha un numero fisso di passi. Un ciclo ne ha un numero ignoto, e lì occorre qualcosa in più: una proprietà che ogni giro conserva.

## L'esperimento guidato {#esperimento}

::: previsione Calcolo a ritroso di una condizione
Il programma è `x = x + 1` e poi `y = 2 * x`. Alla fine si vuole $y>6$, con numeri interi. Qual è la condizione più debole su $x$ all'inizio che lo garantisce?
( ) $x>3$
(x) $x>2$
( ) $x>6$
( ) Nessuna: dipende da $y$.
>>> esito
Prima della seconda riga serve $2x>6$, cioè $x>3$. Prima della prima riga serve la stessa frase con $x+1$ al posto di $x$: $x+1>3$, cioè $x>2$. Il valore iniziale di $y$ è indifferente, perché viene sovrascritto.
:::

::: laboratorio lambda
{"vista":"prove","scelte":[{"nome":"due righe","codice":["x = x + 1","y = 2 * x"],"fine":"y > 6","inizio":"x > 2","proprieta":null},{"nome":"scambiare senza un posto in più","codice":["a = a + b","b = a - b","a = a - b"],"fine":"a == y and b == x","inizio":"a == x and b == y","proprieta":null},{"nome":"una divisione","codice":["q = 0","r = x","while r >= y:","    r = r - y","    q = q + 1"],"fine":"x == q * y + r and r < y","inizio":"x >= 0 and y > 0","proprieta":"x == q * y + r"},{"nome":"una prova che si rompe","codice":["s = 0","i = 0","while i < n:","    i = i + 1","    s = s + i"],"fine":"2 * s == n * (n + 1)","inizio":"n >= 0","proprieta":"2 * s == i * (i + 1)"}],"passo":0}
---
Risali fino in cima e leggi gli obblighi. Nel quarto caso il programma è giusto e la prova si rompe: aggiungi alla proprietà conservata dal ciclo la parte che manca.
:::

## Il formalismo {#formalismo}

::: definizione Condizione più debole
$\text{wp}(S,Q)$ è la condizione **più debole** sullo stato iniziale per cui, eseguito $S$, alla fine vale $Q$. Ogni altra condizione che basti la implica. Quindi il contratto $\{P\}\;S\;\{Q\}$ equivale a una sola implicazione:

$$P\;\Rightarrow\;\text{wp}(S,Q).$$
:::

::: legge Calcolo all'indietro della condizione
$$\begin{aligned}\text{wp}(x=e,\;Q)&=Q[x:=e]\\\text{wp}(S;T,\;Q)&=\text{wp}(S,\;\text{wp}(T,Q))\end{aligned}$$

$$\begin{gathered}\text{wp}(\texttt{if}\;c:S\;\texttt{else}:T,\;Q)=\\(c\land\text{wp}(S,Q))\lor(\lnot c\land\text{wp}(T,Q))\end{gathered}$$
:::

::: lettura Dal basso verso l'alto
{"w":510,"h":192,"items":[{"t":"poly","pts":[[214,12],[364,12],[364,46],[214,46]],"close":true,"c":"force3","w":2.2,"parte":"i"},{"t":"text","p":[289,35],"s":"2(x + 1) > 6","c":"force3","size":18,"parte":"i"},{"t":"poly","pts":[[214,80],[364,80],[364,114],[214,114]],"close":true,"c":"force2","w":2.2,"parte":"m"},{"t":"text","p":[289,103],"s":"2x > 6","c":"force2","size":18,"parte":"m"},{"t":"poly","pts":[[214,148],[364,148],[364,182],[214,182]],"close":true,"c":"force","w":2.2,"parte":"f"},{"t":"text","p":[289,171],"s":"y > 6","c":"force","size":18,"parte":"f"},{"t":"poly","pts":[[20,47],[160,47],[160,81],[20,81]],"close":true,"c":"ax","w":2},{"t":"text","p":[90,70],"s":"x = x + 1","c":"ax","size":17},{"t":"arrow","p":[382,92,382,38],"c":"muted","w":2.6},{"t":"poly","pts":[[20,115],[160,115],[160,149],[20,149]],"close":true,"c":"ax","w":2},{"t":"text","p":[90,138],"s":"y = 2 * x","c":"ax","size":17},{"t":"arrow","p":[382,160,382,106],"c":"muted","w":2.6},{"t":"text","p":[402,136],"s":"y diventa 2x","c":"force2","size":13,"a":"start","parte":"m"},{"t":"text","p":[402,68],"s":"x diventa x + 1","c":"force3","size":13,"a":"start","parte":"i"}]}
---
$$\parte{f}{y>6}\;\;\longrightarrow\;\;\parte{m}{2x>6}\;\;\longrightarrow\;\;\parte{i}{2(x+1)>6}$$

[f] $y>6$ : ciò che si vuole alla fine
[m] $2x>6$ : la stessa frase, con $2x$ al posto di $y$
[i] $2(x+1)>6$ : la stessa frase, con $x+1$ al posto di $x$: ciò che deve valere prima
:::

È la [sostituzione](unit:lambda-calcolo-tipi-e-correttezza-2) del lambda calcolo, applicata alle formule. Per i cicli nessuna formula chiusa va bene in generale, e il programmatore fornisce l'**invariante** $I$. Il calcolo lascia allora tre **obblighi**, senza più programmi dentro.

| Obbligo | Formula |
|---|---|
| all'inizio | $P\Rightarrow\text{wp}(\text{le righe prima},\,I)$ |
| un giro | $I\land c\;\Rightarrow\;\text{wp}(S,\,I)$ |
| all'uscita | $I\land\lnot c\;\Rightarrow\;Q$ |

Un verificatore moderno li passa a un programma per [SAT](unit:p-np-e-np-completezza-4) che conosce anche l'aritmetica: cerca un controesempio, e se dimostra che manca, l'obbligo è soddisfatto.

::: approfondimento CompCert
Xavier Leroy e i suoi colleghi hanno scritto CompCert, un compilatore per il linguaggio C accompagnato da una dimostrazione, controllata da una macchina, che il programma tradotto si comporta come l'originale. Nel $2011$ un gruppo dell'università dello Utah costruì un generatore di programmi C a caso, Csmith, e con quello mise alla prova i compilatori più usati per tre anni. Trovò oltre $325$ errori fino ad allora ignoti. Anche in CompCert ne trovò alcuni, e stavano tutti nelle parti **senza dimostrazione**: nelle parti dimostrate, nessuno. È forse la prova sperimentale più convincente a favore delle prove.
:::

## Le dimostrazioni {#dimostrazione}

**L'assegnamento.** Dopo `x = e` lo stato è quello di prima, con il valore di $e$ al posto di quello di $x$. Dire che $Q$ è vera nel nuovo stato equivale a dire che è vera nel vecchio la frase in cui ogni $x$ è sostituita da $e$. Le due frasi hanno lo stesso valore di verità in ogni stato, quindi $Q[x:=e]$ basta, ed è necessaria: è la più debole. $\square$

**La sequenza e la scelta.** Perché dopo $T$ valga $Q$, prima di $T$ deve valere $\text{wp}(T,Q)$; e questo è ciò che $S$ deve ottenere. In una scelta si esegue un ramo solo, quello indicato da $c$: serve la condizione di quel ramo. $\square$

**Perché i tre obblighi bastano.** Il primo dice che $I$ vale quando si arriva al ciclo. Il secondo che ogni giro la conserva, quindi per induzione vale a ogni ritorno alla condizione. Il terzo che, uscendo, $I$ e la condizione falsa danno $Q$. Se il ciclo termina, il contratto è rispettato. Che termini si dimostra a parte, con una quantità intera che cala. $\square$

## Esempi svolti {#esempi}

::: esempio Scambio senza variabile ausiliaria
**Il programma.** `a = a + b`, `b = a - b`, `a = a - b`. Alla fine si vuole $a=y$ e $b=x$.

**Terza riga.** $a-b=y$ e $b=x$.

**Seconda riga.** Con $a-b$ al posto di $b$: $a-(a-b)=y$, cioè $b=y$, e $a-b=x$.

**Prima riga.** Con $a+b$ al posto di $a$: $b=y$ e $a+b-b=x$, cioè $a=x$. È proprio lo stato di partenza: lo scambio è dimostrato per **tutti** gli interi, in tre sostituzioni.
:::

::: esempio Invariante rafforzato
**Il programma.** `s = 0`, `i = 0`, e finché `i < n`: `i = i + 1`, `s = s + i`. Si vuole $2s=n(n+1)$, partendo da $n\ge0$.

**Il primo tentativo.** Con $I$: $2s=i(i+1)$ un giro la conserva. All'uscita però si sa soltanto $i\ge n$, e serve $i=n$. Un controesempio: $n=0$, $i=1$, $s=1$.

**Il rimedio.** $I$: $2s=i(i+1)$ e $i\le n$. Il giro la conserva, perché si entra con $i<n$. All'uscita $i\le n$ e $i\ge n$ danno $i=n$.

**La lezione.** Quello stato è irraggiungibile, e il programma era giusto. La prova ha chiesto di **dirlo**.
:::

Il programma è un verificatore in miniatura. Una condizione è una funzione dallo stato a vero o falso, e la condizione più debole è un'altra funzione. Gli obblighi si controllano su tutti gli stati piccoli.

```python Un verificatore in miniatura
from itertools import product

def metti(nome, valore):
    """L'assegnamento: prima deve valere Q nello stato già cambiato."""
    return lambda Q: lambda s: Q(s | {nome: valore(s)})

def in_fila(*righe):
    def wp(Q):
        for riga in reversed(righe):
            Q = riga(Q)
        return Q
    return wp

def scelta(c, si, no):
    return lambda Q: lambda s: si(Q)(s) if c(s) else no(Q)(s)

def controesempio(nomi, prima, dopo, raggio=5):
    for valori in product(range(-raggio, raggio + 1), repeat=len(nomi)):
        s = dict(zip(nomi, valori))
        if prima(s) and not dopo(s):
            return s
    return "nessun controesempio"

massimo = scelta(lambda s: s["a"] < s["b"], metti("m", lambda s: s["b"]), metti("m", lambda s: s["a"]))
voluto = lambda s: s["m"] >= s["a"] and s["m"] >= s["b"] and s["m"] in (s["a"], s["b"])
print("massimo:", controesempio("abm", lambda s: True, massimo(voluto)))

inizio = in_fila(metti("s", lambda s: 0), metti("i", lambda s: 0))
giro = in_fila(metti("i", lambda s: s["i"] + 1), metti("s", lambda s: s["s"] + s["i"]))
ancora = lambda s: s["i"] < s["n"]
fine = lambda s: 2 * s["s"] == s["n"] * (s["n"] + 1)
debole = lambda s: 2 * s["s"] == s["i"] * (s["i"] + 1)
forte = lambda s: debole(s) and s["i"] <= s["n"]
for nome, I in (("2s = i(i+1)", debole), ("2s = i(i+1), i <= n", forte)):
    print(nome)
    print("  inizio:", controesempio("sin", lambda s: s["n"] >= 0, inizio(I)))
    print("  giro:  ", controesempio("sin", lambda s: I(s) and ancora(s), giro(I)))
    print("  uscita:", controesempio("sin", lambda s: I(s) and not ancora(s), fine))
>>> uscita
massimo: nessun controesempio
2s = i(i+1)
  inizio: nessun controesempio
  giro:   nessun controesempio
  uscita: {'s': 0, 'i': -1, 'n': -5}
2s = i(i+1), i <= n
  inizio: nessun controesempio
  giro:   nessun controesempio
  uscita: nessun controesempio
```

«Nessun controesempio fra gli stati piccoli» è ancora una prova parziale. Il passo finale, dimostrare l'implicazione per ogni valore, è algebra: qui $i(i+1)+2(i+1)=(i+1)(i+2)$.

## Gli errori tipici {#errori}

::: errore Sostituzione nel verso sbagliato
Per `x = x + 1` e fine $x>3$ la condizione iniziale è $x+1>3$. Chi ragiona in avanti scrive spesso $x>4$, che è troppo, oppure lascia $x>3$. All'indietro la regola è una sostituzione, senza casi speciali.
:::

::: errore Specifica incompleta
«Il risultato è una lista ordinata» è soddisfatto da un programma che restituisce sempre la lista vuota. Una dimostrazione garantisce che il programma rispetta il **contratto**; che il contratto dica ciò che si voleva resta da leggere con cura.
:::

::: errore Obbligo fallito letto come errore del programma
Un obbligo fallito dice che la proprietà scelta è troppo debole, oppure troppo forte. Il controesempio indica che cosa aggiungere, e a volte mostra uno stato in cui il programma non può trovarsi mai.
:::

## Esercizi {#esercizi}

::: esercizio Condizione più debole di un assegnamento [base]
Calcola la condizione più debole: (a) `x = x - 4`, fine $x\ge0$; (b) `y = x * x`, fine $y=9$, con interi; (c) `t = a`, `a = b`, `b = t`, fine $a=3$ e $b=7$.
>>> soluzione
**(a)** $x-4\ge0$, cioè $x\ge4$.
---
**(b)** $x^2=9$, cioè $x=3$ oppure $x=-3$.
---
**(c)** Terza riga: $a=3$, $t=7$. Seconda: $b=3$, $t=7$. Prima: $b=3$, $a=7$.
:::

::: esercizio Condizione più debole di una scelta [base]
`if x < 0: y = -x` altrimenti `y = x`. Calcola la condizione più debole per $y\ge0$ e per $y=5$.
>>> soluzione
**Per $y\ge0$.** $(x<0\land-x\ge0)\lor(x\ge0\land x\ge0)$: $x<0$ oppure $x\ge0$, sempre vero. Il programma garantisce $y\ge0$ senza condizioni.
---
**Per $y=5$.** $(x<0\land-x=5)\lor(x\ge0\land x=5)$: $x=-5$ oppure $x=5$.
:::

::: esercizio Obblighi di prova della divisione intera [medio]
Per `q = 0`, `r = x`, `while r >= y: r = r - y; q = q + 1` prendi $I$: $x=qy+r$ e $r\ge0$. Scrivi e controlla i tre obblighi, con $x\ge0$ e $y>0$ all'inizio e fine $x=qy+r$, $0\le r<y$.
>>> soluzione
**All'inizio.** $x=0\cdot y+x$ e $x\ge0$: vero per ipotesi.
---
**Un giro.** Risalendo: $x=(q+1)y+(r-y)$, che è $x=qy+r$, e $r-y\ge0$, che è la condizione del ciclo.
---
**All'uscita.** $I$ e $r<y$ sono insieme la fine richiesta. Dove serve $y>0$? Per terminare: è ciò che fa calare $r$.
:::

::: esercizio Invariante del calcolo di una potenza [medio]
`p = 1`, `k = 0`, `while k < n: p = 2 * p; k = k + 1`. Si vuole $p=2^n$, con $n\ge0$. Quale invariante serve? Che cosa succede se si dimentica una sua parte?
>>> soluzione
**L'invariante.** $p=2^k$ e $k\le n$.
---
**Il giro.** Risalendo: $2p=2^{k+1}$, cioè $p=2^k$, e $k+1\le n$, che segue da $k<n$.
---
**Senza $k\le n$.** L'uscita fallisce, per esempio con $k=1$, $p=2$, $n=0$. **Senza $p=2^k$** resta soltanto $k=n$, che su $p$ tace.
:::

::: esercizio Indecidibilità della condizione per i cicli [avanzato]
Supponi che un algoritmo calcoli, per ogni programma $S$ con cicli, se $\{\text{vero}\}\;S\;\{\text{falso}\}$ è un contratto rispettato. Dimostra che deciderebbe l'arresto. Che cosa ne segue per gli invarianti?
>>> soluzione
**Che cosa dice il contratto.** «Se $S$ termina, alla fine vale falso». Falso non vale mai, quindi il contratto è rispettato esattamente quando $S$ **non termina**, da qualunque stato si parta.
---
**La riduzione.** Dati $M$ e $w$, si costruisce $S$ che scrive $w$ e simula $M$. Il contratto è rispettato quando $M$ gira per sempre su $w$: l'algoritmo deciderebbe l'[arresto](unit:indecidibilita-e-riduzioni-2).
---
**La conseguenza.** Nessun metodo trova sempre l'invariante giusto. I verificatori ne indovinano molti e per gli altri chiedono al programmatore: è il punto in cui la prova ha bisogno di qualcuno che abbia **capito** il programma. $\square$
:::

## Hai capito? {#domande}

::: domanda Condizione prima di un'istruzione
Dopo `x = 3 * x` si vuole $x+y=10$. Che cosa deve valere prima?
( ) $x+3y=10$ | Si sostituisce soltanto la variabile assegnata, che è $x$.
(x) $3x+y=10$ | Al posto di $x$ si mette ciò che le viene assegnato.
( ) $x+y=30$ | La sostituzione riguarda la $x$, e il resto della frase rimane.
:::

::: domanda Implicazione finale della verifica
Dopo aver risalito tutto il programma, che cosa bisogna ancora fare?
(x) Dimostrare qualche implicazione fra formule, senza più programmi. | È il compito di un risolutore, o di un po' di algebra.
( ) Riscrivere il programma in lambda calcolo. | Il calcolo lavora sulle formule, e il programma resta com'è.
( ) Eseguire il programma su molti casi. | Le prove aiutano a trovare errori, e la dimostrazione ne fa a meno.
:::

::: domanda Limiti di una verifica formale
Un programma è stato dimostrato corretto. Che cosa può ancora andare storto?
( ) Niente: una dimostrazione è definitiva. | È definitiva rispetto al contratto scritto.
(x) Il contratto può descrivere qualcosa di diverso da ciò che serviva. | Leggere il contratto resta un lavoro umano.
( ) Con numeri molto grandi il risultato può cambiare. | Se la prova tiene conto di come sono fatti i numeri, vale per tutti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La condizione più debole si calcola dal fondo: per un assegnamento è una sostituzione.
- Per un ciclo servono un invariante e tre obblighi: all'inizio, dopo un giro, all'uscita.
- Un obbligo che fallisce porta con sé un controesempio, che dice che cosa manca.
- Una dimostrazione vale quanto il contratto che dimostra.
:::

**Prima di questa lezione**: [Sistemi di tipi](unit:lambda-calcolo-tipi-e-correttezza-3), [Specifica e correttezza di un programma](unit:fondamenti-di-programmazione-2).

**Dopo questa lezione**: [Ampiezze e interferenza](unit:qubit-1).

**Per approfondire**: E. W. Dijkstra, *A Discipline of Programming*, 1976; X. Leroy, *Formal Verification of a Realistic Compiler*, 2009; X. Yang, Y. Chen, E. Eide, J. Regehr, *Finding and Understanding Bugs in C Compilers*, 2011.
