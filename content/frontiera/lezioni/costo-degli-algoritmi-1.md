---
unit: costo-degli-algoritmi-1
titolo: Ordine di crescita
sottotitolo: Che cosa succede al tempo quando i dati raddoppiano: la domanda che separa i programmi che reggono da quelli che si fermano
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
---
## Il problema {#problema}

::: problema Crescita quadratica di un tempo di calcolo
Un programma cerca le fotografie doppie confrontandole a due a due. Con cento foto finisce in un istante, e viene consegnato. Un cliente ne ha centomila: dopo un giorno il programma sta ancora lavorando. Nessuna riga è sbagliata. Che cosa bisognava chiedersi prima, e perché un calcolatore dieci volte più veloce aiuterebbe pochissimo?
:::

La domanda giusta è sempre la stessa: se i dati **raddoppiano**, che cosa succede al lavoro? La risposta è una proprietà dell'algoritmo, e nessuna macchina la cambia.

## L'idea in parole {#idea}

::: idea Una fila, un quadrato, una scacchiera
Per verniciare una staccionata lunga il doppio serve il doppio della vernice. Per un prato quadrato di lato doppio serve **quattro** volte il seme. Per una stanza cubica di lato doppio, otto volte l'aria. E ci sono lavori in cui aggiungere **un solo** elemento raddoppia tutto: indovinare una password provando ogni combinazione, un carattere binario in più ogni volta.
:::

Quante volte cresce il lavoro quando $n$ raddoppia? Due, quattro, otto, oppure un numero che cresce anche lui: è l'impronta digitale di un algoritmo.

L'analogia ha due limiti.

- Vernice e seme si consumano sempre nella stessa misura. Un algoritmo può lavorare poco su dati fortunati e molto su altri: si dice sempre **quale** caso si conta.
- Un prato grande quanto un quaderno si semina con le dita, senza pensarci. Con dati piccoli contano altre cose, e l'algoritmo semplice spesso vince.

## L'esperimento guidato {#esperimento}

::: previsione Velocità della macchina e costo esponenziale
Un programma prova tutti i $2^n$ sottoinsiemi di $n$ oggetti, e in un'ora arriva a $n=40$. Con una macchina **mille volte** più veloce, a quale $n$ arriva in un'ora?
( ) $40\,000$.
( ) $400$.
( ) $80$.
(x) $50$ circa.
>>> esito
Ogni oggetto in più raddoppia il lavoro, e $2^{10}\approx1000$: mille volte più potenza vale dieci oggetti in più. Con un algoritmo quadratico si arriverebbe a dati $\sqrt{1000}\approx32$ volte più grandi, con uno lineare mille.
:::

::: laboratorio crescita
{"vista":"curve","scelte":[{"nome":"le lente e le medie","curve":["log","radice","lineare","nlogn"],"n":64,"logaritmi":false},{"nome":"arrivano le veloci","curve":["lineare","nlogn","quadrato","cubo","esponenziale"],"n":16,"logaritmi":false},{"nome":"assi logaritmici","curve":["log","radice","lineare","nlogn","quadrato","cubo"],"n":1024,"logaritmi":true}]}
---
Nel secondo caso allunga $n$ e guarda chi schiaccia le altre. Passa agli assi logaritmici: quali curve diventano rette, e che cosa dice la loro pendenza?
:::

Su assi logaritmici $n^p$ è una retta di pendenza $p$: raddoppiare $n$ è sempre lo stesso passo a destra, e il lavoro sale di $p$ passi. È il modo più rapido di leggere una misura.

## Il formalismo {#formalismo}

::: definizione Costo di un algoritmo
Si sceglie una **dimensione** $n$ dei dati e un'operazione da contare. Il **costo nel caso peggiore** $T(n)$ è il massimo numero di operazioni su un ingresso di dimensione $n$. Il **costo medio** è la media sugli ingressi, secondo una probabilità dichiarata.
:::

::: lettura Raddoppiare
{"w":424,"h":248,"items":[{"t":"text","p":[74,22],"s":"n = 3","c":"muted","size":15},{"t":"text","p":[272,22],"s":"n = 6","c":"muted","size":15},{"t":"text","p":[16,54],"s":"n","c":"force2","size":17,"a":"start","parte":"a"},{"t":"line","p":[52,40,100,40],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[52,56,100,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[52,40,52,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[68,40,68,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[84,40,84,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[100,40,100,56],"c":"force2","w":1.6,"parte":"a"},{"t":"text","p":[110,53],"s":"3","c":"force2","size":15,"a":"start","parte":"a"},{"t":"line","p":[212,40,308,40],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[212,56,308,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[212,40,212,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[228,40,228,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[244,40,244,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[260,40,260,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[276,40,276,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[292,40,292,56],"c":"force2","w":1.6,"parte":"a"},{"t":"line","p":[308,40,308,56],"c":"force2","w":1.6,"parte":"a"},{"t":"text","p":[318,53],"s":"6","c":"force2","size":15,"a":"start","parte":"a"},{"t":"arrow","p":[150,48,200,48],"c":"muted","w":2},{"t":"text","p":[16,94],"s":"n²","c":"force","size":17,"a":"start","parte":"q"},{"t":"line","p":[52,80,100,80],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[52,96,100,96],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[52,112,100,112],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[52,128,100,128],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[52,80,52,128],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[68,80,68,128],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[84,80,84,128],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[100,80,100,128],"c":"force","w":1.6,"parte":"q"},{"t":"text","p":[110,93],"s":"9","c":"force","size":15,"a":"start","parte":"q"},{"t":"line","p":[212,80,308,80],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,96,308,96],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,112,308,112],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,128,308,128],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,144,308,144],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,160,308,160],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,176,308,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[212,80,212,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[228,80,228,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[244,80,244,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[260,80,260,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[276,80,276,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[292,80,292,176],"c":"force","w":1.6,"parte":"q"},{"t":"line","p":[308,80,308,176],"c":"force","w":1.6,"parte":"q"},{"t":"text","p":[318,93],"s":"36","c":"force","size":15,"a":"start","parte":"q"},{"t":"arrow","p":[150,88,200,88],"c":"muted","w":2},{"t":"text","p":[16,206],"s":"2ⁿ","c":"force4","size":17,"a":"start","parte":"e"},{"t":"line","p":[52,192,116,192],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[52,208,116,208],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[52,224,116,224],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[52,192,52,224],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[68,192,68,224],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[84,192,84,224],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[100,192,100,224],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[116,192,116,224],"c":"force4","w":1.6,"parte":"e"},{"t":"text","p":[126,205],"s":"8","c":"force4","size":15,"a":"start","parte":"e"},{"t":"line","p":[212,192,372,192],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[212,202,372,202],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[212,212,372,212],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[212,222,372,222],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[212,232,372,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[212,192,212,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[222,192,222,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[232,192,232,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[242,192,242,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[252,192,252,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[262,192,262,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[272,192,272,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[282,192,282,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[292,192,292,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[302,192,302,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[312,192,312,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[322,192,322,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[332,192,332,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[342,192,342,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[352,192,352,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[362,192,362,232],"c":"force4","w":1.6,"parte":"e"},{"t":"line","p":[372,192,372,232],"c":"force4","w":1.6,"parte":"e"},{"t":"text","p":[382,205],"s":"64","c":"force4","size":15,"a":"start","parte":"e"},{"t":"arrow","p":[150,200,200,200],"c":"muted","w":2}]}
---
$$n\to2n:\qquad\parte{a}{n\to2n}\qquad\parte{q}{n^2\to4n^2}\qquad\parte{e}{2^n\to2^n\cdot2^n}$$

[a] $n$ : una fila lunga il doppio: il lavoro raddoppia
[q] $n^2$ : un quadrato di lato doppio: quattro volte tanto; $n^3$ dà otto
[e] $2^n$ : ogni elemento in più raddoppia: raddoppiando $n$ il lavoro va al **quadrato**
:::

**Contare le righe di un programma.** Quattro regole bastano quasi sempre.

- Blocchi in fila: i costi si **sommano**, e vince il più grande.
- Cicli uno dentro l'altro: si **moltiplicano**, se il numero di giri interni è sempre lo stesso.
- Giri interni variabili: si **sommano** uno per uno. $1+2+\dots+n=\tfrac{n(n+1)}2$.
- Una quantità che si dimezza a ogni giro: circa $\log_2n$ giri.

**Anche la memoria si conta.** Quante caselle in più servono, oltre ai dati? L'inserimento ne usa un numero fisso, la fusione $n$, la ricerca di doppioni con una tabella $n$. Spesso si scambia memoria con tempo: conservare i risultati per calcolarli una volta sola. E la memoria finisce di colpo, mentre il tempo si limita ad allungarsi.

Quanto grande può essere $n$, facendo un miliardo di operazioni al secondo?

| Costo | in un secondo | in mille secondi | se $n$ raddoppia |
|---|---|---|---|
| $n$ | $10^9$ | $10^{12}$ | $\times2$ |
| $n\log_2n$ | $4\cdot10^7$ | $2{,}9\cdot10^{10}$ | poco più di $\times2$ |
| $n^2$ | $31\,622$ | $10^6$ | $\times4$ |
| $n^3$ | $1000$ | $10\,000$ | $\times8$ |
| $2^n$ | $29$ | $39$ | al quadrato |
| $n!$ | $12$ | $14$ | enorme |

Le ultime due righe spiegano perché certi problemi restano fuori portata: mille volte più tempo aggiunge dieci oggetti, o due.

::: legge Confronto asintotico dei costi
Se $\tfrac{f(n)}{g(n)}\to0$, allora per ogni fattore $c$ esiste un $n_0$ oltre il quale $c\,f(n)<g(n)$.
:::

È la definizione di limite. Il fattore $c$ comprende la macchina, il linguaggio, la bravura di chi programma: sposta $n_0$, e lascia uguale il vincitore.

::: approfondimento Origini dell'analisi degli algoritmi
Charles Babbage non vide mai finita la sua macchina analitica, e già nel $1864$ scriveva che, appena ne fosse esistita una, la domanda sarebbe diventata per quale via arrivare al risultato nel tempo più breve. Nel $1948$ Alan Turing, studiando come risolvere grandi sistemi di equazioni, propose di misurare il lavoro contando moltiplicazioni e scritture, senza nominare alcuna macchina. Nel $1965$ Jack Edmonds, presentando un metodo per accoppiare i nodi di un grafo, si accorse che gli serviva una parola per dire «buono»: chiamò così gli algoritmi il cui lavoro cresce come una potenza di $n$, opposti a quelli che crescono esponenzialmente. Molti colleghi trovarono strana la distinzione: per $n$ piccolo un esponenziale può vincere. Oggi è una delle linee di confine più importanti dell'informatica.
:::

## Esempi svolti {#esempi}

::: esempio Conteggio dei passi di tre cicli
Quante volte si esegue il corpo? (a) `for i in range(n)`, dentro `for j in range(i)`. (b) `while n > 1: n = n // 2`. (c) `for i in range(1, n+1)`, dentro `for j in range(i, n+1, i)`.

**(a)** $0+1+\dots+(n-1)=\tfrac{n(n-1)}2$. Raddoppiando $n$, quattro volte tanto.

**(b)** $\lfloor\log_2n\rfloor$. Raddoppiando $n$, un giro in più.

**(c)** Per ogni $i$ i multipli fino a $n$ sono circa $\tfrac ni$: $n(1+\tfrac12+\dots+\tfrac1n)\approx n\ln n$. Due cicli annidati e un costo quasi lineare: l'aspetto del codice può ingannare.
:::

::: esempio Tempo di tutti i confronti a coppie
Confrontare due foto richiede un decimo di millisecondo. Quanto dura il metodo a coppie con $100$ foto e con $100\,000$? Calcolare un'impronta della foto e cercarla in una tabella richiede $5$ millisecondi a foto: da quante foto conviene?

**A coppie.** $\tfrac{100\cdot99}2=4950$ confronti: mezzo secondo. Con centomila sono $5\cdot10^9$: $5\cdot10^5$ secondi, quasi sei giorni.

**Con le impronte.** Mezzo secondo per cento, otto minuti per centomila.

**Il sorpasso.** $0{,}1\cdot\tfrac{n(n-1)}2>5n$ quando $n>101$. Proprio dove il programma era stato provato i due metodi sono pari: la prova era fatta nel punto che dice meno.
:::

Il programma conta le operazioni di quattro schemi di ciclo per dimensioni che raddoppiano, e stampa di quanto cresce il lavoro a ogni raddoppio.

```python L'impronta del raddoppio
def dimezza(n):
    c = 0
    while n > 1:
        n, c = n // 2, c + 1
    return c

def multipli(n):
    return sum(1 for i in range(1, n + 1) for j in range(i, n + 1, i))

def coppie(n):
    return sum(1 for i in range(n) for j in range(i))

def terne(n):
    return sum(1 for i in range(n) for j in range(i) for k in range(j))

schemi = {"dimezza": dimezza, "multipli": multipli, "coppie": coppie, "terne": terne}
print("n".rjust(9), *(f"{n:9}" for n in (32, 64, 128, 256)), "  rapporti")
for nome, f in schemi.items():
    c = [f(n) for n in (32, 64, 128, 256)]
    print(nome.rjust(9), *(f"{x:9}" for x in c), " ", *(round(b / a, 2) for a, b in zip(c, c[1:])))
>>> uscita
        n        32        64       128       256   rapporti
  dimezza         5         6         7         8   1.2 1.17 1.14
 multipli       119       280       645      1466   2.35 2.3 2.27
   coppie       496      2016      8128     32640   4.06 4.03 4.02
    terne      4960     41664    341376   2763520   8.4 8.19 8.1
```

Le coppie quadruplicano, le terne vanno verso otto, i multipli restano poco sopra due, il dimezzamento sale di uno. L'impronta si legge senza conoscere il programma.

## Gli errori tipici {#errori}

::: errore Costo dedotto dal numero di cicli
Due cicli annidati fanno pensare a $n^2$. Se quello interno fa in tutto $n$ giri, perché il suo segno avanza sempre senza tornare indietro, il costo è lineare: succede con le due dita su elenchi ordinati.
:::

::: errore Ciclo nascosto in un'istruzione
`x in elenco`, `v.pop(0)`, `testo + "a"` sembrano un passo e ne fanno fino a $n$. Dentro un ciclo, il lavoro diventa quadratico senza che si veda.
:::

::: errore Scelta basata su dati piccoli
Con $n=20$ quasi tutto è istantaneo. Una prova utile raddoppia $n$ più volte e guarda il **rapporto** fra i tempi.
:::

## Esercizi {#esercizi}

::: esercizio Previsione di un tempo per dati più grandi [base]
Un algoritmo quadratico impiega $2$ secondi con $n=1000$. Quanto impiega con $n=10\,000$? E uno cubico? E uno lineare?
>>> soluzione
**Quadratico.** Dieci volte i dati, cento volte il lavoro: $200$ secondi.
---
**Gli altri.** Cubico: $2000$ secondi, mezz'ora abbondante. Lineare: $20$ secondi.
:::

::: esercizio Ordine di crescita dalle misure [base]
Tre programmi hanno questi tempi per $n=1000,2000,4000$: $A$: $3$, $12$, $48$; $B$: $5$, $10{,}9$, $23{,}6$; $C$: $7$, $7{,}7$, $8{,}4$. Che crescita hanno?
>>> soluzione
**A.** Rapporto $4$: quadratica.
---
**B.** Rapporti $2{,}18$ e $2{,}17$: poco più di due, $n\log n$. Infatti $\tfrac{2000\log_22000}{1000\log_21000}=2{,}2$.
---
**C.** Aumenta sempre di $0{,}7$: logaritmica.
:::

::: esercizio Soglia fra due metodi [medio]
Un metodo costa $n^2$ passi, un altro $100\,n\log_2n$. Da quale $n$ conviene il secondo? Se il primo gira su una macchina cento volte più veloce, da quale?
>>> soluzione
**Il pareggio.** $n=100\log_2n$. Provando: $n=1000$ dà $997$, $n=996$ dà $996$. Da circa mille in poi conviene il secondo.
---
**Con la macchina veloce.** $\tfrac{n^2}{100}=100\,n\log_2n$, cioè $n=10^4\log_2n$: $n\approx1{,}7\cdot10^5$, perché $\log_2(1{,}7\cdot10^5)\approx17{,}4$.
---
**Lettura.** Il punto di pareggio si sposta, e c'è sempre. Oltre un milione vince l'algoritmo, qualunque sia la macchina fra le due.
:::

::: esercizio Costo di un ciclo sui multipli [medio]
Nel ciclo (c) dell'esempio, quanti giri si fanno con $n=10$? Che cosa conta in realtà ogni giro? Usa la risposta per dire quanti divisori ha in media un numero fino a $1000$.
>>> soluzione
**Dieci.** $10+5+3+2+2+1+1+1+1+1=27$.
---
**Che cosa conta.** Ogni giro è una coppia $i,j$ con $i$ divisore di $j$: il totale è la somma dei numeri di divisori da $1$ a $n$.
---
**La media.** Per $n=1000$ la somma dei $\lfloor\tfrac{1000}i\rfloor$ è $7069$: circa $7{,}1$ divisori a testa, vicino a $\ln1000\approx6{,}9$.
:::

::: esercizio Confronto fra logaritmi e potenze [avanzato]
Dimostra che ogni potenza del logaritmo cresce meno di ogni potenza di $n$: $\tfrac{(\log_2n)^a}{n^b}\to0$ per $a,b>0$. Poi trova da quale $n$ in poi $(\log_2n)^{10}<n$. Che cosa insegna?
>>> soluzione
**Il cambio di variabile.** Con $n=2^L$ il rapporto è $\tfrac{L^a}{2^{bL}}$: una potenza di $L$ contro un esponenziale in $L$.
---
**Il limite.** Passando da $L$ a $L+1$ il rapporto si moltiplica per $(1+\tfrac1L)^a2^{-b}$, che tende a $2^{-b}<1$. Da un certo punto in poi cala come una progressione geometrica: tende a $0$. $\square$
---
**Il numero.** $L^{10}=2^L$, cioè $L=10\log_2L$. Partendo da $L=60$ e ripetendo: $59{,}07$, $58{,}84$, $\dots$, $58{,}77$. Quindi $n\approx2^{58{,}77}\approx4{,}9\cdot10^{17}$.
---
**Che cosa insegna.** Un limite dice chi vince alla fine, e la fine può essere oltre ogni dato esistente. Il confronto fra crescite va accompagnato dai numeri. (Per $n$ minuscolo, sotto $2{,}1$ circa, la disuguaglianza vale di nuovo: conta l'ultimo incrocio.)
:::

## Hai capito? {#domande}

::: domanda Effetto di una macchina cento volte più veloce
Si passa a un calcolatore cento volte più veloce. Per un algoritmo quadratico, nello stesso tempo si trattano dati
( ) cento volte più grandi. | Varrebbe per un algoritmo lineare.
( ) due volte più grandi. | Raddoppiare i dati costa soltanto quattro volte.
(x) dieci volte più grandi. | $(10n)^2=100\,n^2$.
:::

::: domanda Costo di due cicli annidati
Un programma ha due cicli uno dentro l'altro. Quanto costa?
(x) Dipende da quanti giri fa in tutto quello interno. | Può essere $n$, $n\log n$, $n^2$ o altro.
( ) $2n$. | Due cicli in fila si sommano; annidati, i giri si moltiplicano.
( ) Sempre $n^2$. | Vale se quello interno fa sempre $n$ giri.
:::

::: domanda Pendenza su assi logaritmici
Su assi logaritmici le misure di un programma stanno su una retta di pendenza $3$. Che cosa vuol dire?
(x) Il tempo cresce come $n^3$. | $\log T=3\log n+\text{costante}$.
( ) Il tempo aumenta di tre secondi a ogni elemento. | Sarebbe una retta su assi normali.
( ) Il tempo è $3^n$. | Un esponenziale su questi assi si incurva verso l'alto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il costo è un numero di operazioni in funzione della dimensione dei dati.
- Raddoppiando $n$ si riconosce la crescita: $\times2$, $\times4$, $\times8$, al quadrato.
- Una macchina più veloce sposta il pareggio, e l'algoritmo decide chi vince.
- I giri si contano sommando, senza fidarsi dell'aspetto del codice.
:::

**Prima di questa lezione**: [Ordinamenti elementari e inversioni](unit:ordinamento-e-ricerca-1), [Limite di una successione](unit:successioni-e-serie-numeriche-2).

**Dopo questa lezione**: [O, Omega, Theta](unit:costo-degli-algoritmi-2).

**Per approfondire**: J. Bentley, *Programming Pearls*, i capitoli sulle prestazioni; J. Edmonds, *Paths, Trees, and Flowers*, 1965.
