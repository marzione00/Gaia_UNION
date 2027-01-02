---
unit: fondamenti-di-programmazione-1
titolo: Stato, assegnamento, strutture di controllo
sottotitolo: Nomi, valori, scelte e ripetizioni: come una macchina segue un programma, e come seguirlo con la matita
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Resto con il minor numero di monete
Un distributore deve restituire $87$ centesimi usando poche monete. Un cassiere lo fa senza pensarci: una da cinquanta, una da venti, e così via. Prova però a dettare la procedura a qualcuno che esegue alla lettera, che sa soltanto confrontare e sottrarre, e che dimentica tutto ciò che non scrive. Quali frasi gli servono? Come gli si dice «finché ce n'è bisogno»?
:::

Bastano tre tipi di frase: «scrivi questo valore accanto a questo nome», «se è vero questo, fai quello», «ripeti finché è vero questo». Con questi tre ingredienti si scrive qualunque programma. La parte difficile è un'altra: prevedere che cosa succede quando le frasi agiscono **una dopo l'altra**.

## L'idea in parole {#idea}

::: idea Un impiegato con una lavagna
Immagina un impiegato velocissimo e privo di iniziativa. Ha una lavagna con dei nomi e, accanto a ciascuno, un valore. Tiene un dito sulla riga da eseguire. Una riga come `resto = resto - 50` gli dice: leggi il valore scritto accanto a `resto`, togli cinquanta, cancella e scrivi il risultato allo stesso posto. Poi il dito scende.
:::

Il segno `=` è quindi un **ordine**: a destra si calcola, a sinistra si scrive. Letta come un'uguaglianza, `resto = resto - 50` sarebbe assurda.

L'analogia ha due limiti.

- L'impiegato vede tutta la lavagna. Una riga vede soltanto i nomi che cita, e chi legge un programma deve ricostruire il resto.
- Sulla lavagna ogni nome ha il suo spazio. In un programma due nomi possono indicare lo **stesso** oggetto, e allora chi cambia l'uno cambia anche l'altro: se ne parla in [Funzioni e scomposizione dei problemi](unit:fondamenti-di-programmazione-3).

## L'esperimento guidato {#esperimento}

::: previsione Copia di un valore
Tre righe: `a = 5`, poi `b = a`, poi `a = 7`. Che cosa vale `b` alla fine?
( ) $7$, perché `b` è uguale ad `a`.
(x) $5$.
( ) $12$.
( ) Dipende dalla macchina.
>>> esito
La seconda riga legge il valore di `a` in **quel** momento, $5$, e lo scrive accanto a `b`. Poi dimentica da dove veniva. La terza riga cambia `a` e lascia `b` com'è. Una riga agisce una volta, quando il dito ci passa sopra.
:::

::: laboratorio programma
{"scelte":[{"nome":"un valore copiato","codice":["a = 5","b = a","a = 7","b = b + a"]},{"nome":"il resto in monete","codice":["resto = 87","pezzi = 0","for m in [50, 20, 10, 5, 2, 1]:","    while resto >= m:","        resto = resto - m","        pezzi = pezzi + 1","print(pezzi)"]},{"nome":"le cifre di un numero","codice":["n = 2026","s = 0","while n > 0:","    s = s + n % 10","    n = n // 10","print(s)"]}]}
---
Prima di ogni passo scrivi su un foglio quale nome cambierà e quanto varrà. Nel secondo esempio, quante volte si legge la riga `while` prima di passare alla moneta seguente? Che cosa succede togliendo la moneta da $1$ e partendo da $88$?
:::

La riga `while` si legge una volta in più dei giri che fa fare: l'ultima lettura è quella che dice basta. Con $87$ escono cinque monete, $50+20+10+5+2$. Senza la moneta da $1$, partendo da $88$, il programma finisce con un centesimo ancora da dare: nessuna frase gli ha detto di accorgersene.

## Il formalismo {#formalismo}

::: definizione Stato e assegnamento
Lo **stato** di un programma è la funzione $\sigma$ che a ogni nome associa il suo valore, insieme alla riga su cui si trova il dito. L'**assegnamento** `x = e` calcola il valore $v$ dell'espressione $e$ nello stato attuale e produce lo stato $\sigma[x\mapsto v]$: uguale a $\sigma$ per tutti i nomi, tranne $x$, che ora vale $v$.
:::

::: lettura Una tabella al posto della memoria
{"w":440,"h":190,"items":[{"t":"text","p":[75.0,34],"s":"resto","c":"muted","size":15},{"t":"text","p":[165.0,34],"s":"m","c":"muted","size":15},{"t":"text","p":[255.0,34],"s":"pezzi","c":"muted","size":15},{"t":"poly","pts":[[30,44],[120,44],[120,78],[30,78]],"close":true,"c":"force","w":1.4,"parte":"p"},{"t":"text","p":[75.0,67],"s":"87","c":"force","size":17,"parte":"p"},{"t":"poly","pts":[[120,44],[210,44],[210,78],[120,78]],"close":true,"c":"force","w":1.4,"parte":"p"},{"t":"text","p":[165.0,67],"s":"50","c":"force","size":17,"parte":"p"},{"t":"poly","pts":[[210,44],[300,44],[300,78],[210,78]],"close":true,"c":"force","w":1.4,"parte":"p"},{"t":"text","p":[255.0,67],"s":"0","c":"force","size":17,"parte":"p"},{"t":"poly","pts":[[30,78],[120,78],[120,112],[30,112]],"close":true,"c":"force2","w":2.2,"parte":"d"},{"t":"text","p":[75.0,101],"s":"37","c":"force2","size":17,"parte":"d"},{"t":"poly","pts":[[120,78],[210,78],[210,112],[120,112]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[165.0,101],"s":"50","c":"muted","size":17},{"t":"poly","pts":[[210,78],[300,78],[300,112],[210,112]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[255.0,101],"s":"0","c":"muted","size":17},{"t":"poly","pts":[[30,112],[120,112],[120,146],[30,146]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[75.0,135],"s":"37","c":"muted","size":17},{"t":"poly","pts":[[120,112],[210,112],[210,146],[120,146]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[165.0,135],"s":"50","c":"muted","size":17},{"t":"poly","pts":[[210,112],[300,112],[300,146],[210,146]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[255.0,135],"s":"1","c":"muted","size":17},{"t":"poly","pts":[[30,146],[120,146],[120,180],[30,180]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[75.0,169],"s":"37","c":"muted","size":17},{"t":"poly","pts":[[120,146],[210,146],[210,180],[120,180]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[165.0,169],"s":"20","c":"muted","size":17},{"t":"poly","pts":[[210,146],[300,146],[300,180],[210,180]],"close":true,"c":"muted","w":1.4},{"t":"text","p":[255.0,169],"s":"1","c":"muted","size":17},{"t":"arrow","p":[308,61.0,308,89.0],"c":"force3","w":2,"parte":"r"},{"t":"text","p":[318,82],"s":"resto = resto − m","c":"force3","size":14,"a":"start","parte":"r"},{"t":"arrow","p":[308,95.0,308,123.0],"c":"muted","w":2},{"t":"text","p":[318,116],"s":"pezzi = pezzi + 1","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[308,129.0,308,157.0],"c":"muted","w":2},{"t":"text","p":[318,150],"s":"m passa a 20","c":"muted","size":14,"a":"start"}]}
---
$$\parte{p}{\sigma}\;\xrightarrow{\;\parte{r}{\texttt{resto = resto - m}}\;}\;\parte{d}{\sigma[\text{resto}\mapsto 37]}$$

[p] $\sigma$ : lo stato prima: `resto` vale $87$, `m` vale $50$, `pezzi` vale $0$
[r] la riga : a destra di $=$ si legge lo stato di prima: $87-50=37$
[d] $37$ : una casella sola è cambiata; le altre si copiano dalla riga sopra
:::

Seguire un programma con la matita vuol dire riempire questa tabella: una colonna per nome, una riga per passo. È lento, e trova quasi tutti gli errori di chi comincia.

**Sequenza, scelta, ciclo.** Due istruzioni una dopo l'altra compongono le loro trasformazioni di stato. `if` guarda una condizione, vera o falsa, e sceglie quale blocco eseguire. `while` guarda la condizione, esegue il blocco, e **torna a guardare**. Il blocco è ciò che sta rientrato sotto i due punti.

**Il ciclo su un elenco.** `for x in dati` fa un giro per ogni elemento, e a ogni giro scrive l'elemento accanto a `x`. `range(n)` è l'elenco $0,1,\dots,n-1$: comincia da zero e si ferma **prima** di $n$, quindi fa $n$ giri.

::: legge Teorema della programmazione strutturata
Ogni procedura descritta con salti da una riga a un'altra, comunque intricati, si può riscrivere con sequenza, scelta e ciclo `while`, aggiungendo al più qualche nome in più.
:::

::: approfondimento Teorema di Böhm e Jacopini
Nei primi linguaggi il dito poteva saltare ovunque, con un'istruzione chiamata `goto`. Un programma di mille righe diventava un groviglio in cui era impossibile sapere da dove si arrivava. Nel $1966$ Corrado Böhm e Giuseppe Jacopini, a Roma, dimostrarono che i salti liberi sono superflui: sequenza, scelta e ciclo bastano. Due anni dopo Edsger Dijkstra scrisse una lettera a una rivista, e il direttore la pubblicò con un titolo rimasto famoso, «Go To Statement Considered Harmful». L'argomento di Dijkstra riguardava le persone: per capire un programma bisogna poter dire, guardando una riga, che cosa è successo **prima** di arrivarci. Con blocchi annidati si può, con salti qualsiasi no. Quasi tutti i linguaggi nati dopo hanno fatto a meno di `goto`.
:::

## Le dimostrazioni {#dimostrazione}

**Scambiare due valori con tre righe.** Il programma è `t = a`, `a = b`, `b = t`. Siano $\alpha$ e $\beta$ i valori di partenza. Dopo la prima riga $t=\alpha$. Dopo la seconda $a=\beta$, mentre $t$ è ancora $\alpha$. Dopo la terza $b=t=\alpha$. Alla fine $a=\beta$ e $b=\alpha$, qualunque siano i valori. $\square$

Le sole due righe `a = b`, `b = a` falliscono: la prima cancella $\alpha$, e nessun nome lo conserva più.

**Il programma del resto finisce e dà tutto.** Per ogni moneta $m$, il ciclo interno toglie $m$ finché `resto` $\ge m$. A ogni giro `resto` cala di almeno $1$ e resta maggiore o uguale a zero: i giri sono al più quanti i centesimi di partenza. Quando il ciclo di $m$ termina, `resto` $<m$. L'ultima moneta è $1$, quindi alla fine `resto` $<1$, cioè zero. $\square$

Che le monete siano anche **poche** è un'altra questione, e dipende dai loro valori: se ne parla in [Algoritmi golosi](unit:progettazione-di-algoritmi-1).

## Esempi svolti {#esempi}

::: esempio Condizioni per un anno bisestile
Un anno è bisestile se è divisibile per $4$, tranne i secoli, che lo sono soltanto se divisibili per $400$. Scrivi la condizione e provala su $2024$, $1900$, $2000$, $2026$.

**Tradurre le parole.** «Divisibile per $4$» è `a % 4 == 0`: il resto della divisione è zero. Il doppio uguale **confronta**, quello semplice scrive.

**La condizione.** `(a % 4 == 0 and a % 100 != 0) or a % 400 == 0`.

**Le prove.** $2024$: divisibile per $4$ e fuori dai secoli, vero. $1900$: secolo, e $1900=4\cdot400+300$, falso. $2000=5\cdot400$, vero. $2026=4\cdot506+2$, falso. I quattro casi toccano ogni parte della condizione.
:::

::: esempio Somma delle cifre di un numero
Come si sommano le cifre di $n$ con operazioni sui numeri? Segui il programma del laboratorio per $n=2026$.

**Staccare una cifra.** `n % 10` è l'ultima cifra, `n // 10` è il numero senza l'ultima cifra: `//` è la divisione intera.

**La tabella.** $n$: $2026,202,20,2,0$. $s$: $0,6,8,8,10$.

**L'ordine conta.** Scambiando le due righe del ciclo si perderebbe la cifra prima di averla letta: per $2026$ uscirebbe $2+0+2+0=4$.
:::

Il programma riunisce i tre esempi e controlla il resto con una ricerca di tutti i casi.

```python Resto, cifre, anni
from itertools import product

def monete(resto, tagli=(50, 20, 10, 5, 2, 1)):
    date = []
    for m in tagli:
        while resto >= m:
            resto -= m
            date.append(m)
    return date

def somma_cifre(n):
    s = 0
    while n > 0:
        s, n = s + n % 10, n // 10
    return s

def bisestile(a):
    return (a % 4 == 0 and a % 100 != 0) or a % 400 == 0

print(87, monete(87))
print([somma_cifre(n) for n in (2026, 999, 1000)])
print([a for a in (1900, 2000, 2024, 2026, 2100) if bisestile(a)])
print(sum(bisestile(a) for a in range(2000, 2101)))

# il minor numero di monete per ogni resto sotto un euro, provando tutto
migliore = {}
for q in product(range(2), range(3), range(2), range(2), range(3), range(2)):
    v = sum(a * b for a, b in zip(q, (50, 20, 10, 5, 2, 1)))
    migliore[v] = min(migliore.get(v, 99), sum(q))
print(all(len(monete(v)) == migliore[v] for v in range(1, 100)))
>>> uscita
87 [50, 20, 10, 5, 2]
[10, 27, 1]
[2000, 2024]
25
True
```

La scrittura `s, n = s + n % 10, n // 10` calcola prima **tutti** i valori a destra, poi li scrive: con una riga sola l'ordine smette di contare. L'ultima riga conferma che con le monete dell'euro la regola del cassiere è anche la più parca.

## Gli errori tipici {#errori}

::: errore Assegnamento letto come uguaglianza
`x = y` e `y = x` fanno cose diverse: la prima cambia `x`, la seconda `y`. In matematica un'uguaglianza vale sempre; qui è un'azione che avviene in un istante.
:::

::: errore Errore di uno negli estremi
`range(1, 10)` arriva a $9$. Per sommare da $1$ a $10$ serve `range(1, 11)`. Il rimedio è provare a mano il primo e l'ultimo giro: sono quelli dove si sbaglia.
:::

::: errore Ciclo privo di terminazione
Se nel blocco di un `while` nessuna riga avvicina la condizione al falso, il programma gira in eterno. Dimenticare `n = n // 10` basta. Conviene chiedersi, per ogni ciclo, quale quantità cala.
:::

## Esercizi {#esercizi}

::: esercizio Scambio senza variabile ausiliaria [base]
Si parte da `x` $=3$, `y` $=4$. Si eseguono `x = x + y`, `y = x - y`, `x = x - y`. Quanto valgono alla fine? Che cosa fanno le tre righe con valori qualsiasi?
>>> soluzione
**I passi.** `x` $=7$; `y` $=7-4=3$; `x` $=7-3=4$.
---
**In generale.** Da $(\alpha,\beta)$ a $(\alpha+\beta,\beta)$, poi $(\alpha+\beta,\alpha)$, poi $(\beta,\alpha)$: uno scambio senza un terzo nome. È una curiosità; tre nomi si leggono meglio.
:::

::: esercizio Numero di iterazioni di cicli annidati [base]
Quante volte viene eseguita la riga interna di `for i in range(4):` con dentro `for j in range(i):`? E con $n$ al posto di $4$?
>>> soluzione
**Con quattro.** Per $i=0,1,2,3$ il ciclo interno fa $0,1,2,3$ giri: in tutto $6$.
---
**Con $n$.** $0+1+\dots+(n-1)=\tfrac{n(n-1)}2$: le coppie che si formano con $n$ oggetti.
:::

::: esercizio Massimo di una lista e sua posizione [medio]
Scrivi un programma che trovi il più grande valore di una lista `v` e il posto in cui compare la prima volta, con un solo ciclo. Quanti confronti fa? Che cosa cambia scrivendo `>=` al posto di `>`?
>>> soluzione
**Il programma.** `k = 0`; `for i in range(1, len(v)):` con dentro `if v[i] > v[k]:` e dentro ancora `k = i`. Alla fine il posto è `k`, il valore `v[k]`.
---
**I confronti.** Uno per ogni elemento dopo il primo: $n-1$. Meno è impossibile: ogni elemento diverso dal massimo deve perdere almeno un confronto.
---
**Con `>=`.** A parità di valore si aggiorna lo stesso, e si ottiene l'**ultima** comparsa.
:::

::: esercizio Inizializzazione errata di un massimo [medio]
Il programma `m = 0`, `for x in v:`, `    if x > m:`, `        m = x` dovrebbe trovare il massimo di `v`. Su quali liste sbaglia? Come si corregge?
>>> soluzione
**Il caso cattivo.** Se tutti i valori sono negativi, per esempio $[-3,-1,-7]$, la condizione è sempre falsa e resta $0$, che nella lista manca.
---
**La correzione.** Partire da un valore che c'è: `m = v[0]`.
---
**La lista vuota.** `v[0]` darebbe un errore, ed è giusto così: il massimo di niente manca. Con lo zero di partenza il programma avrebbe risposto qualcosa di falso senza avvisare.
:::

::: esercizio Terminazione dei programmi con soli cicli `for` [avanzato]
Dimostra che un programma che usa soltanto assegnamenti, `if` e cicli `for` su `range(…)` termina sempre, qualunque siano i valori di partenza. Perché allora serve anche `while`? Dai un esempio in cui il numero di giri è ignoto prima di cominciare.
>>> soluzione
**L'idea.** Si ragiona sulla profondità di annidamento dei cicli. Un blocco senza cicli ha un numero finito di righe, e ciascuna si esegue al più una volta: termina.
---
**Il passo.** Se i blocchi con al più $d$ livelli di cicli terminano, si consideri un `for` il cui blocco ha $d$ livelli. L'elenco di `range` si fissa **entrando** nel ciclo e ha un numero finito $n$ di elementi: si eseguono $n$ blocchi, ciascuno dei quali termina. Una sequenza di pezzi che terminano termina. Per induzione vale per ogni profondità. $\square$
---
**Perché `while`.** Quando il numero di giri si scopre soltanto girando. Per esempio, la più piccola potenza di $2$ che comincia con le cifre $999$: esiste, e si trova raddoppiando finché compare. Il prezzo della libertà è che il ciclo potrebbe durare per sempre, e tocca a chi scrive dimostrare il contrario.
:::

## Hai capito? {#domande}

::: domanda Stato dopo una serie di assegnamenti
Dopo `x = 10`, `y = x * 2`, `x = 1`, quanto vale `y`?
( ) Resta indefinito. | Ogni nome assegnato ha sempre un valore preciso.
(x) $20$ | Il calcolo è avvenuto quando `x` valeva $10$, una volta per tutte.
( ) $2$ | `y` ricorda il numero calcolato, e ha dimenticato la formula.
:::

::: domanda Valutazioni della condizione di un ciclo
Un ciclo `while` esegue il suo blocco sette volte. Quante volte ha guardato la condizione?
( ) Una. | Con una sola lettura sarebbe un `if`.
( ) Sette. | Manca la lettura che ha trovato la condizione falsa.
(x) Otto. | Sette volte vera, e una falsa che ha fatto uscire.
:::

::: domanda Scelta dei casi di prova
Un programma trova il massimo di una lista. Quale prova dice di più, dopo averne fatta una con numeri a caso?
( ) Una lista molto più lunga, sempre a caso. | Ripete la situazione già provata.
( ) La stessa lista in un altro ordine. | Aiuta poco: tocca le stesse strade del programma.
(x) Una lista di soli numeri negativi. | È un caso di natura diversa, e scopre una partenza sbagliata.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lo stato è una tabella di nomi e valori; ogni riga la trasforma quando il dito ci passa.
- `=` scrive a sinistra ciò che ha calcolato a destra, una volta sola.
- Sequenza, scelta e ciclo bastano per ogni procedura.
- Per ogni `while` si cerca una quantità che cala.
:::

**Prima di questa lezione**: [Dal programma alle istruzioni](unit:istruzioni-e-assembly-1), per chi vuole sapere che cosa c'è sotto.

**Dopo questa lezione**: [Specifica e correttezza di un programma](unit:fondamenti-di-programmazione-2). Per scrivere e provare codice c'è [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/lab.html?linguaggio=python).

**Per approfondire**: C. Böhm e G. Jacopini, *Flow Diagrams, Turing Machines and Languages with Only Two Formation Rules*, 1966; J. V. Guttag, *Introduction to Computation and Programming Using Python*, primi capitoli.
