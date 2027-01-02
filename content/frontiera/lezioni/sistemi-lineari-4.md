---
unit: sistemi-lineari-4
titolo: Reti, bilanciamento di reazioni, interpolazione
sottotitolo: Dal problema al sistema, e dal sistema alla risposta
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Flussi in una rete stradale
In un quartiere ci sono quattro incroci collegati ad anello da strade a senso unico. I sensori contano le auto che entrano nel quartiere e quelle che escono, all'ora di punta: nel primo incrocio ne entrano $400$, nel secondo ne escono $250$, nel terzo ne entrano $300$, nel quarto ne escono $450$. Sulle quattro strade interne mancano i sensori. Quante auto le percorrono in un'ora?
:::

La legge che governa il traffico è semplice: a un incrocio nessuna auto sparisce e nessuna compare, quindi quelle che arrivano sono tante quante quelle che ripartono. Ogni incrocio fornisce un'equazione, ogni strada interna è un'incognita. Quattro equazioni, quattro incognite: sembra tutto a posto, e la risposta riserva una sorpresa.

## L'idea in parole {#idea}

::: idea Un bilancio per ogni nodo
Molti sistemi lineari nascono da un bilancio. In ogni punto di una rete, in ogni reazione, in ogni scambio c'è una quantità che si conserva, e la frase «ciò che entra è uguale a ciò che esce» diventa una riga. Il lavoro difficile è scegliere le incognite e scrivere un bilancio per volta; la soluzione è affidata all'eliminazione.
:::

Somiglia alla contabilità di una famiglia con più conti correnti. Per ogni conto si scrive quanto è entrato e quanto è uscito; un bonifico interno compare due volte, come uscita da una parte e come entrata dall'altra. Se i totali tornano, i movimenti mancanti si ricostruiscono.

L'analogia ha due limiti.

- Un estratto conto dice tutto. In una rete con pochi sensori i bilanci possono lasciare qualche flusso indeterminato, e serve una misura in più.
- In un conto gli importi hanno un segno scritto. In una rete il verso va scelto prima, e un risultato negativo significa che il flusso reale va nel verso opposto.

## L'esperimento guidato {#esperimento}

Chiamiamo $x_1$ le auto fra il primo e il secondo incrocio, $x_2$ fra il secondo e il terzo, $x_3$ fra il terzo e il quarto, $x_4$ fra il quarto e il primo. I bilanci sono $x_1-x_4=400$, $x_1-x_2=250$, $x_3-x_2=300$, $x_3-x_4=450$. Nel laboratorio i numeri sono divisi per $50$.

::: previsione Bilanci dipendenti in una rete
Quante soluzioni avrà il sistema dei quattro incroci?
( ) Una, perché equazioni e incognite sono quattro.
(x) Infinite: i bilanci lasciano un flusso libero.
( ) Nessuna, perché i contatori sono in disaccordo.
( ) Dipende dal numero di corsie.
>>> esito
Sommando i quattro bilanci con i segni giusti ogni strada interna compare una volta in entrata e una in uscita, e si cancella: resta $400+300-250-450=0$, cioè «nel quartiere entra quanto esce». Un'equazione è quindi una conseguenza delle altre tre. Il flusso che resta libero è quello di chi gira in tondo attorno all'isolato: aggiungendo dieci auto che percorrono tutto l'anello, ogni bilancio resta in pari.
:::

::: laboratorio gauss
{"matrice":[[1,0,0,-1,8],[1,-1,0,0,5],[0,-1,1,0,6],[0,0,1,-1,9]]}
---
Premi «Fino in fondo». La quarta riga diventa tutta zeri e la quarta colonna resta senza pivot. Leggi le altre tre righe: ciascuna lega una strada alla strada $x_4$.
:::

Moltiplicando di nuovo per $50$ si trova $x_1=x_4+400$, $x_2=x_4+150$, $x_3=x_4+450$. Un solo sensore, su una strada qualunque, basta a conoscere le altre tre. Sapendo inoltre che i flussi sono positivi, si conclude già ora che sulla terza strada passano almeno $450$ auto: anche una soluzione incompleta può dare un'informazione certa.

## Il formalismo {#formalismo}

::: definizione Legge dei nodi
In una rete a regime, per ogni nodo la somma dei flussi entranti è uguale alla somma dei flussi uscenti. Con $n$ nodi e $m$ collegamenti si ottiene un sistema di $n$ equazioni in $m$ incognite, i cui coefficienti sono $1$, $-1$ e $0$.
:::

La stessa legge vale per l'acqua nei tubi, per le merci fra magazzini e per la corrente elettrica, dove porta il nome di Kirchhoff.

::: lettura Il bilancio di un incrocio
{"w":412,"h":246,"items":[{"t":"arrow","p":[116,66,296,66],"c":"force","parte":"u"},{"t":"text","p":[206.0,56.0],"s":"x₁","size":18,"i":true,"c":"force","parte":"u"},{"t":"arrow","p":[316,86,316,186],"c":"ax"},{"t":"text","p":[336.0,141.0],"s":"x₂","size":18,"i":true,"c":"ax"},{"t":"arrow","p":[296,206,116,206],"c":"ax"},{"t":"text","p":[206.0,228.0],"s":"x₃","size":18,"i":true,"c":"ax"},{"t":"arrow","p":[96,186,96,86],"c":"force2","parte":"e"},{"t":"text","p":[76.0,141.0],"s":"x₄","size":18,"i":true,"c":"force2","parte":"e"},{"t":"arrow","p":[28,66,76,66],"c":"force3","w":2.6,"parte":"s"},{"t":"text","p":[54.0,55],"s":"400","size":15,"c":"force3","parte":"s"},{"t":"arrow","p":[336,66,384,66],"c":"muted","w":2.6},{"t":"text","p":[358.0,55],"s":"250","size":15,"c":"ax"},{"t":"arrow","p":[384,206,336,206],"c":"muted","w":2.6},{"t":"text","p":[358.0,195],"s":"300","size":15,"c":"ax"},{"t":"arrow","p":[76,206,28,206],"c":"muted","w":2.6},{"t":"text","p":[54.0,195],"s":"450","size":15,"c":"ax"},{"t":"circle","p":[96,66,17],"c":"body"},{"t":"text","p":[96,72],"s":"1","size":16,"c":"ax"},{"t":"circle","p":[316,66,17],"c":"body"},{"t":"text","p":[316,72],"s":"2","size":16,"c":"ax"},{"t":"circle","p":[316,206,17],"c":"body"},{"t":"text","p":[316,212],"s":"3","size":16,"c":"ax"},{"t":"circle","p":[96,206,17],"c":"body"},{"t":"text","p":[96,212],"s":"4","size":16,"c":"ax"},{"t":"poly","pts":[[156,102],[256,102],[256,170],[156,170],[156,116]],"c":"accent","dash":true,"w":2.2,"parte":"g"},{"t":"text","p":[206,141],"s":"giro","size":15,"c":"accent","parte":"g"}]}
---
$$\parte{e}{x_4}+\parte{s}{400}=\parte{u}{x_1}$$

[e] $x_4$ : le auto che arrivano al primo incrocio dalla strada interna
[s] $400$ : le auto che entrano da fuori, contate dal sensore
[u] $x_1$ : le auto che lasciano l'incrocio verso il secondo
[g] giro : il flusso che percorre l'anello intero e sfugge a ogni bilancio
:::

Altri problemi portano allo stesso tipo di sistema per vie diverse. La tabella raccoglie le tre che useremo.

| Problema | Incognite | Una riga dice |
|---|---|---|
| rete | i flussi nei collegamenti | in un nodo entra quanto esce |
| reazione chimica | i coefficienti delle sostanze | gli atomi di un elemento sono gli stessi prima e dopo |
| curva per punti dati | i coefficienti del polinomio | la curva passa per un punto |

Nel terzo caso si cerca un polinomio $p(x)=c_0+c_1x+\dots+c_nx^n$ che assuma valori dati in $n+1$ punti. Sembra un problema di altra natura, perché $x$ compare elevato a potenza. Le incognite però sono i coefficienti $c_0,\dots,c_n$, e rispetto a loro ogni condizione $p(x_i)=y_i$ è lineare:

$$\begin{pmatrix}1&x_0&\cdots&x_0^n\\1&x_1&\cdots&x_1^n\\\vdots&&&\vdots\\1&x_n&\cdots&x_n^n\end{pmatrix}\begin{pmatrix}c_0\\c_1\\\vdots\\c_n\end{pmatrix}=\begin{pmatrix}y_0\\y_1\\\vdots\\y_n\end{pmatrix}.$$

Riconoscere quali quantità sono incognite è spesso il passo decisivo: un problema può essere complicato nei dati e lineare in ciò che si cerca.

## Le dimostrazioni {#dimostrazione}

::: legge Unicità del polinomio interpolatore
Dati $n+1$ punti con ascisse tutte diverse, esiste uno e un solo polinomio di grado al massimo $n$ che passa per tutti.
:::

**Dimostrazione.** Il sistema ha $n+1$ equazioni e $n+1$ incognite. Consideriamo il sistema omogeneo associato: chiede un polinomio di grado al massimo $n$ che valga zero in $n+1$ punti diversi. Un polinomio non nullo di grado al massimo $n$ ha al massimo $n$ radici, quindi l'unica soluzione è il polinomio nullo.

Il sistema omogeneo ha dunque zero parametri liberi, e il rango della matrice è $n+1$, il numero delle righe. Con un pivot in ogni riga la colonna dei termini noti resta senza pivot, e il sistema ha una soluzione, unica, per qualunque scelta delle ordinate. $\square$

Il ragionamento è istruttivo perché evita ogni conto sulla matrice: sapere quante radici può avere un polinomio dice quante soluzioni ha il sistema.

## Esempi svolti {#esempi}

::: esempio Bilanciamento della combustione del propano
Trovare i coefficienti interi più piccoli di $a\,\mathrm{C_3H_8}+b\,\mathrm{O_2}\to c\,\mathrm{CO_2}+d\,\mathrm{H_2O}$.

**Una riga per elemento.** Carbonio: $3a=c$. Idrogeno: $8a=2d$. Ossigeno: $2b=2c+d$. Tre equazioni omogenee in quattro incognite: almeno un parametro resta libero, com'è giusto, perché una reazione si può scrivere anche con tutti i coefficienti raddoppiati.

**La soluzione.** Con $a=t$: $c=3t$, $d=4t$, $2b=6t+4t$, quindi $b=5t$.

**La scelta.** Con $t=1$ si ha $\mathrm{C_3H_8}+5\,\mathrm{O_2}\to 3\,\mathrm{CO_2}+4\,\mathrm{H_2O}$. Dieci atomi di ossigeno a sinistra, $6+4$ a destra.
:::

::: esempio Parabola per tre punti
Trovare $p(x)=c_0+c_1x+c_2x^2$ che passa per $(1,2)$, $(2,3)$ e $(4,11)$.

**Il sistema.** Una riga per punto:

$$\left(\begin{array}{rrr|r}1&1&1&2\\1&2&4&3\\1&4&16&11\end{array}\right).$$

**Le mosse.** Togliendo la prima riga dalle altre si ha $(0,1,3\mid 1)$ e $(0,3,15\mid 9)$. Poi $R_3\leftarrow R_3-3R_2$ dà $(0,0,6\mid 6)$.

**All'indietro.** $c_2=1$, $c_1=1-3=-2$, $c_0=2+2-1=3$. La parabola è $p(x)=x^2-2x+3$, e infatti $p(4)=16-8+3=11$.
:::

::: esempio Circuito a due maglie
Una pila da $10$ volt alimenta una resistenza da $2$ ohm, dopo la quale la corrente $I_1$ si divide in $I_2$, attraverso $4$ ohm, e $I_3$, attraverso $4$ ohm. Trovare le correnti.

**Le equazioni.** Il nodo dà $I_1=I_2+I_3$. Lungo la prima maglia le cadute sommano a $10$: $2I_1+4I_2=10$. Lungo la seconda, $4I_2-4I_3=0$.

**La soluzione.** Dall'ultima $I_2=I_3$, quindi $I_1=2I_2$ e $4I_2+4I_2=10$. Le correnti sono $I_2=I_3=1{,}25$ e $I_1=2{,}5$ ampere.
:::

## Gli errori tipici {#errori}

::: errore Verso dei collegamenti modificato durante il calcolo
Il verso di ogni collegamento si fissa all'inizio e vale in tutti i bilanci. Se una strada è positiva quando esce da un incrocio, nell'incrocio successivo entra. Decidere il segno ogni volta in base a ciò che sembra plausibile produce un sistema incoerente. Un verso sbagliato, purché tenuto sempre uguale, è innocuo: il risultato esce negativo e avverte da solo.
:::

::: errore Sistema indeterminato scartato
Nei problemi reali un parametro libero è un'informazione. Nel quartiere dice che serve un altro sensore; nella reazione, che conta soltanto la proporzione fra i coefficienti.
:::

::: errore Risultato privo di controllo fisico
Un flusso di $-30$ auto su una strada a senso unico, $2{,}5$ molecole o una quantità negativa di metallo sono soluzioni del sistema e risposte sbagliate al problema. Le equazioni ignorano i vincoli che nessuno ha scritto.
:::

## Esercizi {#esercizi}

::: esercizio Rete con un sensore aggiuntivo [base]
Nel quartiere del problema un sensore conta $120$ auto l'ora sulla strada $x_4$. Trova gli altri tre flussi.
>>> soluzione
**Le relazioni.** $x_1=x_4+400$, $x_2=x_4+150$, $x_3=x_4+450$.
---
**I valori.** $x_1=520$, $x_2=270$, $x_3=570$.
---
**Un controllo.** Nel terzo incrocio arrivano $270+300=570$ auto, tante quante ripartono.
:::

::: esercizio Composizione di una lega [base]
Si hanno due leghe, una con il $60\%$ di rame e una con l'$85\%$. Quanti grammi di ciascuna servono per $500$ grammi di lega al $70\%$?
>>> soluzione
**Il sistema.** $x+y=500$ e $0{,}60x+0{,}85y=350$.
---
**L'eliminazione.** Togliendo $0{,}60$ volte la prima: $0{,}25y=50$, quindi $y=200$ e $x=300$.
---
**Il controllo.** $180+170=350$ grammi di rame, il $70\%$ di $500$.
:::

::: esercizio Ossidazione del ferro [medio]
Bilancia $a\,\mathrm{Fe}+b\,\mathrm{O_2}\to c\,\mathrm{Fe_2O_3}$.
>>> soluzione
**Le righe.** Ferro: $a=2c$. Ossigeno: $2b=3c$.
---
**Il parametro.** Con $c=t$: $a=2t$ e $b=\tfrac32t$.
---
**Numeri interi.** Il più piccolo $t$ che elimina la frazione è $2$: $4\,\mathrm{Fe}+3\,\mathrm{O_2}\to 2\,\mathrm{Fe_2O_3}$.
:::

::: esercizio Interpolazione cubica di Hermite [medio]
Trova il polinomio $p(x)=c_0+c_1x+c_2x^2+c_3x^3$ con $p(0)=1$, $p'(0)=0$, $p(1)=0$, $p'(1)=0$, usato per raccordare due tratti di una curva.
>>> soluzione
**In zero.** $c_0=1$ e $c_1=0$.
---
**In uno.** $1+c_2+c_3=0$ e, dalla derivata, $2c_2+3c_3=0$.
---
**L'eliminazione.** Togliendo dalla seconda il doppio della prima: $c_3-2=0$, quindi $c_3=2$ e $c_2=-3$. Il polinomio è $2x^3-3x^2+1$.
---
**La lettura.** Anche le condizioni sulla derivata sono lineari nei coefficienti: è ciò che rende trattabili le curve usate nel disegno al calcolatore.
:::

::: esercizio Misure sovrabbondanti [avanzato]
Nel quartiere si contano ora $450$ auto in uscita dal quarto incrocio e $260$ dal secondo, mentre in entrata restano $400$ e $300$. Che cosa dice il sistema? Da dove può venire l'incoerenza?
>>> soluzione
**La somma dei bilanci.** Entrano $700$ auto e ne escono $710$. Sommando le quattro equazioni le strade interne si cancellano e resta $700=710$.
---
**Il responso.** Nella matrice completa compare un pivot nella colonna dei termini noti: il sistema è impossibile.
---
**L'origine.** Il modello suppone che nel quartiere nessuna auto resti ferma e che i sensori siano esatti. Dieci auto uscite da un parcheggio, o un contatore impreciso, violano una delle due ipotesi.
---
**Che cosa fare.** Con misure imprecise si cercano i flussi che rispettano i bilanci «il più possibile»: è il problema dei [minimi quadrati](unit:ortogonalita-e-minimi-quadrati-1).
:::

## Hai capito? {#domande}

::: domanda Dipendenza dei bilanci in una rete chiusa
In una rete chiusa ogni collegamento va da un nodo a un altro. Perché le equazioni dei nodi sono sempre dipendenti?
(x) Perché ogni collegamento compare una volta con $+1$ e una con $-1$, e la somma di tutte le righe è nulla. | Ciò che esce da un nodo entra in un altro: sommando su tutti i nodi i flussi interni si cancellano.
( ) Perché i flussi sono tutti positivi. | Il segno dei flussi riguarda le soluzioni. La dipendenza è già visibile nei coefficienti.
( ) Perché i nodi sono pari ai collegamenti. | La somma delle righe è nulla con qualunque numero di nodi e di collegamenti.
:::

::: domanda Linearità rispetto ai coefficienti
Si cercano $A$ e $B$ tali che $A\sin t+B\cos t$ assuma due valori dati in due istanti dati. Il sistema è lineare?
( ) Mai, perché seno e coseno sono funzioni curve. | Gli istanti sono dati, quindi $\sin t$ e $\cos t$ sono numeri: fanno da coefficienti.
(x) Sì, perché le incognite $A$ e $B$ compaiono al primo grado. | La linearità si giudica rispetto a ciò che si cerca. I dati possono entrare in modo complicato quanto si vuole.
( ) Soltanto se i due istanti sono uguali. | Con istanti uguali le due righe sarebbero uguali, e resterebbe un'equazione sola.
:::

::: domanda Interpolazione sovradeterminata
Si vuole una parabola che passi per cinque punti scelti a caso. Che cosa ci si aspetta?
( ) Infinite parabole. | Le incognite sono tre e le condizioni cinque: abbondano le condizioni, mancano le libertà.
( ) Una parabola, perché per punti diversi ne passa sempre una. | Vale per tre punti con ascisse diverse. Ogni punto in più aggiunge una riga che di solito contraddice le altre.
(x) Nessuna, salvo coincidenze. | Il sistema ha cinque righe e tre colonne: le due righe in eccesso si riducono a zero soltanto se i punti sono già su una parabola.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un bilancio per ogni nodo, per ogni elemento, per ogni punto: ciascuno è una riga.
- La linearità si giudica rispetto alle incognite.
- Un parametro libero segnala una misura che manca oppure una scala arbitraria.
- Un sistema impossibile segnala un'ipotesi violata o un dato impreciso.
- La soluzione del sistema va confrontata con i vincoli del problema.
:::

**Prima di questa lezione**: [Algoritmo di eliminazione di Gauss](unit:sistemi-lineari-3).

**Dopo questa lezione**: [Proiezione ortogonale](unit:ortogonalita-e-minimi-quadrati-1), per i sistemi con troppe equazioni, e la stazione su [matrici e determinanti](unit:matrici-e-determinanti-1).

**Per approfondire**: G. Strang, *Introduction to Applied Mathematics*, sulle reti e sulle equazioni di equilibrio; per le reazioni, le unità di chimica della prima galassia.
