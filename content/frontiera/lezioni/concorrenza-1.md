---
unit: concorrenza-1
titolo: Corse critiche
sottotitolo: Quando due parti di un programma avanzano insieme, il risultato può dipendere da chi arriva prima
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Aggiornamenti perduti di un contatore
Un sito conta le visite con una variabile. Per reggere il traffico due parti del programma lavorano insieme, e ciascuna fa `visite = visite + 1` centomila volte. A fine prova il contatore dovrebbe dire $200\,000$. Dice $163\,482$. Si riprova: $171\,095$. La riga è giusta, nessuno ha cambiato niente, e il numero è diverso ogni volta. Dove sono finite le visite?
:::

## L'idea in parole {#idea}

::: idea Il numero sulla lavagna
Due commessi tengono il conto dei clienti su una lavagna. Uno legge $17$, si volta, fa il conto, torna e scrive $18$. Mentre era voltato, anche l'altro ha letto $17$, e scrive $18$ anche lui. Sono entrati due clienti e il conto è cresciuto di uno. Ognuno ha lavorato bene. Il guaio sta nel tempo che passa **fra leggere e scrivere**, in cui l'altro si è infilato.
:::

L'analogia ha due limiti.

- Due commessi si vedono, e alla terza volta si parlano. Due parti di un programma si ignorano del tutto, a meno che qualcuno scriva come devono mettersi d'accordo: è l'argomento della [prossima lezione](unit:concorrenza-2).
- La lavagna è una, e tutti vedono lo stesso numero. In un calcolatore ogni processore tiene copie nella sua [cache](unit:memoria-e-cache-4), e senza un accordo esplicito una scrittura può comparire agli altri in ritardo.

## L'esperimento guidato {#esperimento}

::: previsione Numero di alternanze corrette
Due fili eseguono ciascuno tre righe: leggi `x`, aggiungi uno alla copia, riscrivi `x`. Si parte da $0$, e il risultato giusto è $2$. Le righe dei due si possono alternare in $20$ modi. In quanti il risultato è $2$?
( ) In tutti, tranne qualche caso raro.
( ) In dieci, la metà.
( ) In sei.
(x) In due.
>>> esito
Il conto è giusto soltanto quando un filo finisce le sue tre righe prima che l'altro cominci: primo tutto e poi secondo, o viceversa. Nelle altre $18$ alternanze tutti e due leggono $0$ e tutti e due scrivono $1$. Nella pratica le alternanze cattive capitano di rado, perché un filo esegue molte righe di fila prima di cedere il posto: ed è peggio, perché l'errore sfugge alle prove.
:::

::: laboratorio fili
{"vista":"intrecci","scelte":[{"nome":"due incrementi","comuni":{"x":0},"fili":[["a = x","a = a + 1","x = a"],["b = x","b = b + 1","x = b"]],"mai":null},{"nome":"due prelievi","comuni":{"saldo":100,"dati":0},"fili":[["a = saldo","if a >= 80: dati = dati + 80","if a >= 80: saldo = a - 80"],["b = saldo","if b >= 80: dati = dati + 80","if b >= 80: saldo = b - 80"]],"mai":"dati > 100"},{"nome":"l'ultimo posto","comuni":{"posti":1,"venduti":0},"fili":[["a = posti","if a > 0: posti = posti - 1","if a > 0: venduti = venduti + 1"],["b = posti","if b > 0: posti = posti - 1","if b > 0: venduti = venduti + 1"]],"mai":"posti < 0"},{"nome":"tre fili","comuni":{"x":0},"fili":[["a = x","x = a + 1"],["b = x","x = b + 1"],["c = x","x = c + 1"]],"mai":null}]}
---
Fai tu la parte del caso: manda avanti i fili finché il conto esce sbagliato. Nel secondo esempio, da un conto con $100$ euro, quanti ne sono usciti?
:::

## Il formalismo {#formalismo}

Un **filo** è un'esecuzione che va avanti per conto suo. Più fili di uno stesso programma dividono la memoria, a differenza dei [processi](unit:sistemi-operativi-2), che abitano case separate. Su un solo processore si danno il cambio; su più processori avanzano davvero insieme. In tutti e due i casi, ciò che si può osservare è un'**alternanza**: una fila in cui compaiono tutte le azioni, e quelle di ciascun filo nel loro ordine.

::: definizione Corsa critica
Un'azione è **atomica** se nessun altro può vederla a metà. C'è una **corsa** quando due fili toccano la stessa variabile, almeno uno la scrive, e niente stabilisce chi va prima. Il risultato dipende allora dall'alternanza.
:::

La riga `x = x + 1` sembra una, e sono tre azioni: leggere, sommare, scrivere. Lo si vede nelle [istruzioni](unit:istruzioni-e-assembly-2) prodotte da un compilatore.

::: lettura Una visita che si perde
{"w":474,"h":202,"items":[{"t":"text","p":[16,45],"s":"filo 1","c":"force2","size":16,"a":"start","parte":"a"},{"t":"text","p":[16,179],"s":"filo 2","c":"force4","size":16,"a":"start","parte":"b"},{"t":"poly","pts":[[96,92],[460,92],[460,128],[96,128]],"close":true,"c":"force","w":2.2,"parte":"x"},{"t":"text","p":[84,116],"s":"x","c":"force","size":19,"a":"end","parte":"x"},{"t":"text","p":[116,116],"s":"17","c":"force","size":17,"parte":"x"},{"t":"text","p":[300,116],"s":"17","c":"force","size":17,"parte":"x"},{"t":"text","p":[356,116],"s":"18","c":"force","size":17,"parte":"x"},{"t":"text","p":[432,116],"s":"18","c":"force","size":17,"parte":"x"},{"t":"poly","pts":[[100,22],[192,22],[192,56],[100,56]],"close":true,"c":"force2","w":2.0,"parte":"a"},{"t":"text","p":[146.0,44.25],"s":"legge 17","c":"force2","size":15,"parte":"a"},{"t":"arrow","p":[146,90,146,56],"c":"force2","w":2.4,"parte":"a"},{"t":"poly","pts":[[280,22],[372,22],[372,56],[280,56]],"close":true,"c":"force2","w":2.0,"parte":"a"},{"t":"text","p":[326.0,44.25],"s":"scrive 18","c":"force2","size":15,"parte":"a"},{"t":"arrow","p":[326,56,326,90],"c":"force2","w":2.4,"parte":"a"},{"t":"poly","pts":[[166,156],[258,156],[258,190],[166,190]],"close":true,"c":"force4","w":2.0,"parte":"b"},{"t":"text","p":[212.0,178.25],"s":"legge 17","c":"force4","size":15,"parte":"b"},{"t":"arrow","p":[212,130,212,156],"c":"force4","w":2.4,"parte":"b"},{"t":"poly","pts":[[350,156],[442,156],[442,190],[350,190]],"close":true,"c":"force4","w":2.0,"parte":"b"},{"t":"text","p":[396.0,178.25],"s":"scrive 18","c":"force4","size":15,"parte":"b"},{"t":"arrow","p":[396,156,396,130],"c":"force4","w":2.4,"parte":"b"}]}
---
$$\parte{a}{17\to18}\qquad\parte{b}{17\to18}\qquad\Longrightarrow\qquad\parte{x}{x}=18$$

[a] $17\to18$ : il **filo 1** legge, e più tardi scrive
[b] $17\to18$ : il **filo 2** ha letto prima di quella scrittura, e la cancella con la propria
[x] $x$ : la **casella comune** cresce di uno invece che di due
:::

::: legge Numero delle alternanze
Un filo di $n$ azioni e uno di $m$ si alternano in $\binom{n+m}{n}$ modi. Con $k$ fili di $n$ azioni ciascuno sono $\dfrac{(kn)!}{(n!)^k}$.
:::

Con due fili di tre azioni sono $\binom63=20$. Con due di trenta sono $\binom{60}{30}\approx1{,}18\cdot10^{17}$. Provarle tutte è fuori discussione, e una prova riuscita ne ha guardata **una**.

Un risultato si considera corretto se è uguale a quello di **qualche** esecuzione in fila, un filo tutto intero e poi l'altro. È lo stesso criterio delle [transazioni](unit:basi-di-dati-4).

::: approfondimento Interruzione elettrica del 2003
Il $14$ agosto $2003$ un'interruzione di corrente lasciò al buio circa cinquanta milioni di persone fra gli Stati Uniti nordorientali e il Canada. Fra le cause ci fu un programma: nella sala di controllo di una compagnia dell'Ohio il sistema degli allarmi si era fermato da oltre un'ora, e gli operatori guardavano schermi che sembravano tranquilli. Dopo settimane di analisi si trovò una corsa fra parti del programma che scrivevano nella stessa struttura di dati nello stesso momento. Il sistema aveva funzionato per milioni di ore. La finestra di tempo in cui il guasto poteva accadere era di millesimi di secondo, e quel giorno gli allarmi erano molti più del solito.
:::

## Le dimostrazioni {#dimostrazione}

**Contare le alternanze.** Un'alternanza di $n$ e $m$ azioni è una fila di $n+m$ posti. Si scelgono gli $n$ posti del primo filo; il loro ordine è obbligato, e anche quello degli altri. Sono $\binom{n+m}{n}$. $\square$

**Il caso peggiore è due.** Due fili fanno ciascuno $n\ge2$ incrementi, partendo da $x=0$, e ogni incremento è una lettura seguita da una scrittura. Il risultato più piccolo possibile è $2$, comunque grande sia $n$.

**Si può arrivare a due.** Il primo legge $0$ e si ferma. Il secondo fa $n-1$ incrementi completi. Il primo scrive $1$, cancellandoli. Il secondo comincia l'ultimo incremento e legge $1$. Il primo completa i suoi $n-1$ rimasti. Il secondo scrive $1+1=2$. $\square$

**Meno di due è impossibile.** L'ultima scrittura di tutte appartiene all'ultimo incremento di un filo. Prima di leggere, quel filo ha già scritto almeno una volta, perché $n\ge2$. Ogni valore scritto è almeno $1$, e una volta che $x$ è stata scritta non torna più a $0$. L'ultima lettura trova quindi almeno $1$, e l'ultima scrittura mette almeno $2$. $\square$

## Esempi svolti {#esempi}

::: esempio Prelievi simultanei da un conto
Un conto ha $100$ euro. Due sportelli chiedono insieme $80$ euro. Ciascuno legge il saldo, controlla che basti, consegna i soldi, scrive il saldo nuovo.

**In fila.** Il primo legge $100$, consegna, scrive $20$. Il secondo legge $20$ e rifiuta. Usciti $80$, rimasti $20$.

**Intrecciati.** Tutti e due leggono $100$ prima che qualcuno scriva. Tutti e due consegnano. Tutti e due scrivono $20$. Usciti $160$, rimasti $20$: la banca ha perso $60$ euro oltre lo scoperto, e il saldo sembra in ordine.

**Il difetto ha una forma.** Prima si controlla e poi si agisce, e fra i due momenti la risposta al controllo può invecchiare. Lo stesso accade con «se il file non esiste, crealo» e con l'ultimo posto a teatro.
:::

Un generatore si ferma a ogni `yield`, quindi può fare la parte di un filo che cede il turno. Il programma prova tutte le alternanze e conta i finali.

```python Tutte le alternanze
from collections import Counter
from itertools import combinations

def incrementa(m):
    a = m["x"]
    yield
    a = a + 1
    yield
    m["x"] = a

def raddoppia(m):
    b = m["x"]
    yield
    b = 2 * b
    yield
    m["x"] = b

def finali(primo, secondo, inizio, azioni=3):
    conto = Counter()
    for posti in combinations(range(2 * azioni), azioni):
        m = {"x": inizio}
        fili = primo(m), secondo(m)
        for k in range(2 * azioni):
            next(fili[0 if k in posti else 1], None)
        conto[m["x"]] += 1
    return dict(sorted(conto.items()))

print("+1, +1  :", finali(incrementa, incrementa, 0))
print("+1, *2  :", finali(incrementa, raddoppia, 3))
>>> uscita
+1, +1  : {1: 18, 2: 2}
+1, *2  : {4: 9, 6: 9, 7: 1, 8: 1}
```

Nella prima riga il conto giusto compare due volte su venti. Nella seconda, da $3$, in fila si ottiene $(3+1)\cdot2=8$ oppure $3\cdot2+1=7$: tutti e due sono accettabili. Gli altri diciotto intrecci danno $4$ o $6$, valori in cui il lavoro di uno dei due è scomparso.

## Gli errori tipici {#errori}

::: errore Atomicità attribuita a una riga di codice
`x += 1` è una riga di testo e più istruzioni. Che un linguaggio la esegua tutta intera può capitare, è un dettaglio dell'interprete che si ha in quel momento, e la versione successiva può cambiarlo.
:::

::: errore Correttezza dedotta da molte prove
Mille prove guardano mille alternanze, spesso sempre le stesse. Una corsa si esclude con un ragionamento sulle variabili comuni: chi le tocca, chi le scrive, che cosa mette in ordine le due cose.
:::

::: errore Pausa usata come rimedio
Una pausa di un millisecondo rende l'incidente più raro, quindi più difficile da ritrovare. Il programma sbagliato resta sbagliato, con l'aggiunta della lentezza.
:::

## Esercizi {#esercizi}

::: esercizio Conteggio delle alternanze [base]
In quanti modi si alternano: (a) due fili di due azioni; (b) un filo di quattro e uno di due; (c) tre fili di due azioni?
>>> soluzione
**(a)** $\binom42=6$. **(b)** $\binom62=15$.
---
**(c)** $6!/(2!)^3=720/8=90$.
:::

::: esercizio Esiti di due incrementi [base]
Due fili eseguono ciascuno `leggi x` e poi `scrivi x + 1`, da $0$. Elenca le sei alternanze, scrivendo 1 e 2 per dire di chi è il turno, e di' quali danno $2$.
>>> soluzione
**L'elenco.** 1122, 1212, 1221, 2112, 2121, 2211.
---
**I risultati.** Danno $2$ soltanto 1122 e 2211, in cui la seconda lettura viene dopo la prima scrittura. Nelle altre quattro le due letture precedono tutte e due le scritture, e il risultato è $1$.
:::

::: esercizio Individuazione delle corse critiche [medio]
Due fili lavorano su `v`, `w`, `s`. Il primo: `s = v + 1`, poi `t = w`. Il secondo: `w = v * 2`, poi `u = s`. Ogni nome diverso da `v`, `w`, `s` è privato. Su quali variabili c'è una corsa? E se il secondo filo partisse soltanto quando il primo ha finito?
>>> soluzione
**`v`** è letta da tutti e due e scritta da nessuno: niente corsa.
---
**`s`** è scritta dal primo e letta dal secondo: corsa. **`w`** è scritta dal secondo e letta dal primo: corsa.
---
**In fila.** «Il secondo parte quando il primo ha finito» mette in ordine ogni coppia di azioni. Le corse spariscono, e con loro il vantaggio di avere due fili.
:::

::: esercizio Somma e raddoppio concorrenti [medio]
Da $x=3$, un filo fa `a = x`, `a = a + 1`, `x = a`; l'altro `b = x`, `b = 2 * b`, `x = b`. Quali finali sono possibili? Quali sono accettabili? Dai un'alternanza per ciascuno dei valori sbagliati.
>>> soluzione
**In fila.** $8$ se prima si somma, $7$ se prima si raddoppia: accettabili tutti e due.
---
**Intrecciati.** Se tutti e due leggono $3$, uno prepara $4$ e l'altro $6$, e resta chi scrive per ultimo: i finali possibili sono $4,6,7,8$.
---
**Due esempi.** 121212: tutti e due leggono $3$, e l'ultimo a scrivere è il secondo, $6$. 212121: l'ultimo è il primo, $4$.
:::

::: esercizio Due incrementi per filo [avanzato]
Due fili fanno ciascuno due incrementi, ognuno fatto di una lettura e di una scrittura, da $x=0$. (a) Quante alternanze ci sono? (b) Scrivi una che dia $2$, seguendo la dimostrazione. (c) Quante danno $4$? (d) Il risultato $1$ è impossibile: dove cade la dimostrazione se ogni filo fa un incremento solo?
>>> soluzione
**(a)** Quattro azioni a testa: $\binom84=70$.
---
**(b)** Il primo legge $0$; il secondo legge $0$ e scrive $1$; il primo scrive $1$; il secondo legge $1$; il primo legge $1$ e scrive $2$; il secondo scrive $2$. In turni: 12212112.
---
**(c)** Serve che nessun incremento sia interrotto. Gli incrementi interi si dispongono in fila in $\binom42=6$ modi.
---
**(d)** La prova dice «prima di leggere, quel filo ha già scritto almeno una volta»: con un incremento solo è falso, e l'ultima lettura può trovare $0$. $\square$
:::

## Hai capito? {#domande}

::: domanda Condizioni per una corsa critica
Due fili leggono la stessa lista e nessuno la modifica. C'è una corsa?
(x) No, perché manca una scrittura. | In qualunque ordine leggano, vedono la stessa cosa.
( ) Sì, perché la lista è in comune. | Dividere un dato fermo è innocuo.
( ) Dipende da quanto è lunga la lista. | La lunghezza cambia la durata, e il risultato resta lo stesso.
:::

::: domanda Errore intermittente
Un programma con più fili sbaglia una volta su diecimila. Qual è la spiegazione più probabile?
( ) Un errore di arrotondamento. | Gli arrotondamenti si ripetono identici a ogni esecuzione.
(x) Una corsa: poche alternanze danno il risultato sbagliato. | L'orario in cui si danno il cambio varia da un'esecuzione all'altra.
( ) Un difetto del processore. | Accade, ed è incomparabilmente più raro di un difetto del programma.
:::

::: domanda Controllo e azione non atomici
Due clienti comprano insieme l'ultimo biglietto, e il programma controlla `if posti > 0` prima di vendere. Perché può venderne due?
( ) Perché `posti` diventa negativo. | È una conseguenza, e arriva dopo la vendita.
(x) Perché fra il controllo e la vendita l'altro può infilarsi. | Tutti e due hanno visto un posto libero, ed era vero.
( ) Perché il controllo è scritto male: serviva `>=`. | Con `>=` andrebbe peggio.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Più fili dividono la memoria, e le loro azioni si alternano in un numero enorme di modi.
- `x = x + 1` legge, calcola e scrive: in mezzo può infilarsi un altro.
- C'è una corsa quando due fili toccano lo stesso dato, uno scrive, e niente li mette in ordine.
- Le prove ne guardano poche: una corsa si esclude ragionando.
:::

**Prima di questa lezione**: [Processi e cambio di contesto](unit:sistemi-operativi-1), [Incapsulamento e invarianti](unit:oggetti-e-funzioni-1).

**Dopo questa lezione**: [Mutua esclusione e stallo](unit:concorrenza-2).

**Per approfondire**: M. Ben-Ari, *Principles of Concurrent and Distributed Programming*, 2006; M. Herlihy, N. Shavit, *The Art of Multiprocessor Programming*, 2020.
