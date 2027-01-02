---
unit: ricorsione-4
titolo: Strutture e linguaggi ricorsivi
sottotitolo: Espressioni, potenze, regine sulla scacchiera, curve che si ripetono
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Interpretazione di un'espressione aritmetica
Una calcolatrice riceve la scritta $2\cdot(3+4)-5$ e risponde $9$. Per una persona è facile: prima la parentesi, poi il prodotto, infine la differenza. Come lo si spiega a un programma, che deve cavarsela anche con parentesi annidate in venti livelli?
:::

Leggere da sinistra a destra è insufficiente: incontrando $2\cdot$ bisogna sospendere il prodotto finché si conosce il valore della parentesi. Dentro la parentesi c'è un'altra espressione, che potrebbe contenerne altre ancora.

L'osservazione risolutiva riguarda la forma: **un'espressione è un numero, oppure un'operazione fra due espressioni**. La definizione contiene sé stessa. Le strutture definite in questo modo sono ovunque: le cartelle di un disco, le pagine web, le frasi di una lingua, le ramificazioni di un albero o di un fiume. La lezione raccoglie quattro casi in cui la ricorsione è lo strumento naturale.

## L'idea in parole {#idea}

::: idea La funzione prende la forma dei dati
Quando i dati sono definiti ricorsivamente, la funzione che li elabora si scrive quasi da sola. Per ogni modo in cui il dato può essere fatto c'è un caso nella funzione, e dove il dato contiene un altro dato dello stesso tipo la funzione contiene una chiamata a sé stessa.
:::

Per calcolare un'espressione bastano quindi due casi. Se è un numero, il risultato è quel numero. Se è un'operazione, si calcolano le due espressioni che la compongono e si applica l'operazione ai risultati. Le parentesi hanno già svolto il loro compito quando si è costruita la struttura: dicono chi sta dentro chi.

Le matrioske danno un'immagine immediata. Per sapere quante sono si apre la prima, si contano quelle che contiene e si aggiunge uno. L'ultima, che è piena, vale uno.

L'analogia ha due limiti.

- Una matrioska ne contiene una sola. Un'espressione ne contiene due, e la struttura che ne nasce è un albero.
- Aprendo le matrioske si procede in un ordine obbligato. In un albero si può scegliere se visitare prima un ramo, l'altro oppure il nodo, e la scelta cambia ciò che si ottiene.

## L'esperimento guidato {#esperimento}

Cominciamo da una struttura ricorsiva nascosta in un numero. L'esponente $13$ si dimezza così: $13\to 6\to 3\to 1\to 0$. Seguendo questa catena si calcola una potenza con pochissime moltiplicazioni.

::: previsione Numero di moltiplicazioni per una potenza
Per calcolare $2^{13}$ moltiplicando $2$ per sé stesso servono dodici moltiplicazioni. La potenza veloce dimezza l'esponente a ogni chiamata. Quante chiamate apre, contando quella con esponente $0$?
( ) Tredici.
( ) Sette, la metà.
(x) Cinque.
( ) Due.
>>> esito
Gli esponenti sono $13$, $6$, $3$, $1$ e $0$: cinque chiamate. Al ritorno ogni risultato viene elevato al quadrato, e quando l'esponente è dispari si moltiplica ancora una volta per la base. Con un esponente di $1000$ cifre le chiamate sarebbero circa $3300$, mentre il metodo diretto richiederebbe più operazioni di quanti atomi contiene l'universo.
:::

::: laboratorio ricorsione
{"algoritmo":"potenza","valori":{"b":2,"e":13},"scelte":["potenza"]}
---
Segui la risalita: $1$, $2$, $8$, $64$, $8192$. Prova poi con esponente $16$ e con $15$, e spiega la differenza nel numero di moltiplicazioni.
:::

La potenza veloce è uno degli ingredienti della crittografia. Il sistema RSA, che ha la sua stazione in Vallarcana, eleva numeri di centinaia di cifre a esponenti altrettanto grandi, e senza questo metodo sarebbe inutilizzabile.

## Il formalismo {#formalismo}

::: definizione Albero binario
Un **albero binario** è vuoto, oppure è formato da un nodo con un valore e da due alberi binari, il sottoalbero sinistro e il sottoalbero destro. Un nodo con entrambi i sottoalberi vuoti si chiama **foglia**.
:::

Un'espressione aritmetica è un albero in cui le foglie sono numeri e gli altri nodi sono operazioni.

::: lettura Il valore di un nodo
{"w":430,"h":244,"items":[{"t":"line","p":[250,32,150,92],"c":"force2","w":2.2,"parte":"s"},{"t":"line","p":[250,32,350,92],"c":"force3","w":2.2,"parte":"d"},{"t":"line","p":[150,92,80,152],"c":"force2","w":2.2,"parte":"s"},{"t":"line","p":[150,92,220,152],"c":"force2","w":2.2,"parte":"s"},{"t":"line","p":[220,152,170,212],"c":"force2","w":2.2,"parte":"s"},{"t":"line","p":[220,152,270,212],"c":"force2","w":2.2,"parte":"s"},{"t":"circle","p":[250,32,19],"c":"body","parte":"o"},{"t":"text","p":[250,39],"s":"−","size":21,"c":"force","parte":"o"},{"t":"circle","p":[150,92,19],"c":"body","parte":"s"},{"t":"text","p":[150,99],"s":"·","size":21,"c":"force2","parte":"s"},{"t":"circle","p":[350,92,19],"c":"body","parte":"d"},{"t":"text","p":[350,99],"s":"5","size":21,"c":"force3","parte":"d"},{"t":"circle","p":[80,152,19],"c":"body","parte":"s"},{"t":"text","p":[80,159],"s":"2","size":21,"c":"force2","parte":"s"},{"t":"circle","p":[220,152,19],"c":"body","parte":"s"},{"t":"text","p":[220,159],"s":"+","size":21,"c":"force2","parte":"s"},{"t":"circle","p":[170,212,19],"c":"body","parte":"s"},{"t":"text","p":[170,219],"s":"3","size":21,"c":"force2","parte":"s"},{"t":"circle","p":[270,212,19],"c":"body","parte":"s"},{"t":"text","p":[270,219],"s":"4","size":21,"c":"force2","parte":"s"},{"t":"text","p":[96,60],"s":"14","size":16,"c":"force2","parte":"s"},{"t":"text","p":[388,66],"s":"5","size":16,"c":"force3","parte":"d"},{"t":"text","p":[312,24],"s":"14 − 5 = 9","size":16,"c":"force","a":"start","parte":"o"}]}
---
$$v=\parte{s}{v_{\text{sin}}}\;\parte{o}{\circ}\;\parte{d}{v_{\text{des}}}$$

L'albero rappresenta $2\cdot(3+4)-5$. La radice è l'ultima operazione da eseguire.
[s] $v_{\text{sin}}$ : il valore del sottoalbero sinistro, ottenuto con la stessa regola; qui $14$
[o] $\circ$ : l'operazione scritta nel nodo; qui la sottrazione
[d] $v_{\text{des}}$ : il valore del sottoalbero destro; qui una foglia, che vale $5$
:::

Visitare un albero significa passare da tutti i nodi. L'ordine dipende da quando si elabora il nodo rispetto alle due chiamate, e le tre possibilità hanno un nome.

| Visita | Ordine | Risultato sull'esempio |
|---|---|---|
| anticipata | nodo, sinistro, destro | $-\;\;\cdot\;\;2\;\;+\;\;3\;\;4\;\;5$ |
| simmetrica | sinistro, nodo, destro | $2\cdot 3+4-5$ |
| posticipata | sinistro, destro, nodo | $2\;\;3\;\;4\;\;+\;\;\cdot\;\;5\;\;-$ |

La visita simmetrica restituisce la scrittura abituale e perde le parentesi. La visita posticipata le rende superflue: ogni operazione segue i suoi due operandi, e una macchina può calcolarla leggendo da sinistra a destra con l'aiuto di una pila.

Un secondo schema riguarda le ricerche in cui si procede per tentativi. Nel **backtracking** si costruisce una soluzione un pezzo alla volta. A ogni passo si prova una scelta lecita, si prosegue con una chiamata ricorsiva e, al ritorno, si annulla la scelta per provare la successiva. L'albero delle chiamate contiene tutti i tentativi, e un ramo si abbandona appena si vede che non può portare a una soluzione.

## La dimostrazione {#dimostrazione}

Sulle strutture ricorsive si ragiona con l'**induzione strutturale**: si dimostra l'affermazione per i casi più semplici, poi si mostra che, se vale per i componenti, vale per il tutto.

::: legge Numero di operazioni in un’espressione
Un'espressione con $n$ numeri contiene esattamente $n-1$ operazioni, qualunque sia la disposizione delle parentesi.
:::

**Dimostrazione.** *Base.* Un'espressione formata da un numero solo ha $n=1$ e nessuna operazione: $1-1=0$.

*Passo.* Un'espressione composta è un'operazione fra due espressioni più semplici, con $a$ e $b$ numeri. Per ipotesi induttiva le due contengono $a-1$ e $b-1$ operazioni. L'intera espressione contiene $a+b$ numeri e $(a-1)+(b-1)+1=(a+b)-1$ operazioni. $\square$

::: legge Numero di nodi e altezza
Un albero binario di altezza $h$, contata in livelli di nodi, ha al massimo $2^h-1$ nodi.
:::

**Dimostrazione.** *Base.* L'albero vuoto ha altezza $0$ e zero nodi: $2^0-1=0$.

*Passo.* In un albero di altezza $h\ge 1$ ciascun sottoalbero ha altezza al massimo $h-1$, quindi per ipotesi al massimo $2^{h-1}-1$ nodi. In tutto i nodi sono al massimo $1+2(2^{h-1}-1)=2^h-1$. $\square$

Il secondo risultato si legge anche al contrario: per contenere un milione di nodi bastano $20$ livelli, purché l'albero sia ben riempito. Su questo si fondano le strutture che permettono di trovare un dato fra milioni in pochi passi.

## Esempi svolti {#esempi}

::: esempio Valutazione di un albero di espressione
Rappresentare $2\cdot(3+4)-5$ e calcolarla.

**La rappresentazione.** Un numero è un numero; un'operazione è una terna: simbolo, sinistro, destro. L'espressione diventa `("-", ("*", 2, ("+", 3, 4)), 5)`.

**La funzione.** I casi sono quelli della definizione.

```python Il valore di un'espressione
def valore(e):
    if isinstance(e, int):
        return e
    simbolo, sinistro, destro = e
    a, b = valore(sinistro), valore(destro)
    if simbolo == "+":
        return a + b
    if simbolo == "-":
        return a - b
    return a * b

def posticipata(e):
    if isinstance(e, int):
        return str(e)
    simbolo, sinistro, destro = e
    return posticipata(sinistro) + " " + posticipata(destro) + " " + simbolo

espressione = ("-", ("*", 2, ("+", 3, 4)), 5)
print(valore(espressione))
print(posticipata(espressione))
>>> uscita
9
2 3 4 + * 5 -
```

**L'esecuzione.** La radice chiede il valore del prodotto, che chiede quello di $2$ e quello della somma. La somma risponde $7$, il prodotto $14$, la radice $14-5=9$. L'ordine corretto delle operazioni emerge dalla struttura, senza alcuna regola aggiuntiva.
:::

::: esempio Problema delle otto regine
In quanti modi si possono disporre otto regine su una scacchiera senza che si minaccino? Due regine si minacciano se condividono riga, colonna o diagonale.

**La decisione.** Ogni riga contiene esattamente una regina. Si procede riga per riga, scegliendo la colonna.

**Il controllo.** Una colonna $c$ è libera se nessuna regina già posta sta nella stessa colonna o sulla stessa diagonale. Due caselle sono sulla stessa diagonale quando la distanza fra le colonne è uguale a quella fra le righe.

**Il ritorno sui propri passi.** Dopo la chiamata ricorsiva la regina si toglie, e si prova la colonna successiva.

```python Il problema delle regine
def libera(colonne, c):
    r = len(colonne)
    return all(c != d and abs(c - d) != r - i for i, d in enumerate(colonne))

def regine(n, colonne):
    if len(colonne) == n:
        return 1
    totale = 0
    for c in range(n):
        if libera(colonne, c):
            colonne.append(c)
            totale += regine(n, colonne)
            colonne.pop()
    return totale

for n in range(4, 9):
    print(n, regine(n, []))
>>> uscita
4 2
5 10
6 4
7 40
8 92
```

**Il risparmio.** Con una regina per riga le disposizioni possibili sono $8^8=16\,777\,216$. Il programma apre soltanto $2057$ chiamate, perché abbandona una disposizione appena due regine si minacciano.
:::

::: esempio Curva di Koch
La curva di Koch si costruisce così: si divide un segmento in tre parti uguali e si sostituisce quella centrale con due segmenti della stessa lunghezza, a formare una punta. Poi si ripete su ciascuno dei quattro segmenti ottenuti. Partendo dai lati di un triangolo equilatero si ottiene un fiocco di neve. Quanto è lungo il suo contorno?

**La ricorrenza.** A ogni passo un segmento diventa quattro segmenti lunghi un terzo. La lunghezza si moltiplica per $\tfrac43$.

**La soluzione.** Con lato iniziale $1$ il perimetro dopo $n$ passi è $P_n=3\left(\tfrac43\right)^n$. Dopo quattro passi vale $3\cdot\tfrac{256}{81}\approx 9{,}48$.

**Il limite.** Poiché $\tfrac43>1$, il perimetro cresce oltre ogni valore. La figura resta però dentro un cerchio poco più grande del triangolo di partenza: un contorno di lunghezza infinita racchiude un'area finita, che l'ultimo esercizio calcola.
:::

## Gli errori tipici {#errori}

::: errore Profondità eccessiva della ricorsione
Python accetta di norma circa mille chiamate annidate. Una funzione che percorre un elenco di diecimila elementi con una chiamata per elemento si interrompe, anche se è corretta. Conviene riservare la ricorsione alle strutture la cui profondità cresce lentamente, come gli alberi ben riempiti e le divisioni a metà, e usare un ciclo per scorrere sequenze lunghe.
:::

::: errore Scelta non annullata nel backtracking
Nel backtracking l'elenco delle scelte è condiviso da tutte le chiamate. Se dopo il ritorno manca la riga che toglie l'ultima regina, i tentativi successivi partono da una scacchiera già sporca e il conteggio risulta sbagliato, senza alcun messaggio d'errore. La coppia «faccio, disfaccio» va scritta insieme, attorno alla chiamata.
:::

::: errore Visita di un grafo senza memoria dei nodi
In un albero ogni nodo si raggiunge per una strada sola. In un labirinto, o in una rete di pagine web, si può tornare al punto di partenza, e una visita ricorsiva ingenua continua per sempre. Il rimedio consiste nel segnare i luoghi già visitati prima di proseguire.
:::

## Esercizi {#esercizi}

::: esercizio Visite di un albero [base]
Disegna l'albero di $(1+2)\cdot 3$ e scrivi le visite anticipata, simmetrica e posticipata.
>>> soluzione
**L'albero.** L'ultima operazione è il prodotto, che sta alla radice. A sinistra c'è la somma, con foglie $1$ e $2$; a destra la foglia $3$.
---
**Anticipata.** Nodo, sinistro, destro: $\cdot\;+\;1\;2\;3$.
---
**Simmetrica.** Sinistro, nodo, destro: $1+2\cdot 3$. Senza parentesi il significato cambia: varrebbe $7$ al posto di $9$.
---
**Posticipata.** Sinistro, destro, nodo: $1\;2\;+\;3\;\cdot$. Qui le parentesi sono superflue.
:::

::: esercizio Altezza di un albero di espressione [base]
Scrivi la definizione ricorsiva dell'altezza di un'espressione, in livelli di nodi, e calcolala per $2\cdot(3+4)-5$. Verifica la relazione fra numeri e operazioni.
>>> soluzione
**La definizione.** Un numero ha altezza $1$. Un'operazione ha altezza $1$ più la maggiore fra le altezze dei due sottoalberi.
---
**Il calcolo.** $3+4$ ha altezza $2$. Il prodotto ha altezza $1+\max(1,2)=3$. La radice ha altezza $1+\max(3,1)=4$.
---
**Il controllo.** I numeri sono quattro, le operazioni tre. I nodi sono $7$, meno del massimo $2^4-1=15$ consentito dall'altezza.
:::

::: esercizio Area di una regione connessa [medio]
In una griglia alcune caselle sono muri. Scrivi una funzione che conti le caselle raggiungibili da un punto, muovendosi in orizzontale e in verticale. Perché le caselle visitate vanno segnate?
>>> soluzione
**La definizione.** Una casella fuori dalla griglia, un muro o una casella già visitata contribuisce con $0$. Ogni altra contribuisce con $1$ più i contributi delle quattro vicine.
---
**Il segno.** Due caselle vicine si richiamano a vicenda. Senza un segno la prima visiterebbe la seconda, che visiterebbe la prima, e così via.
---
**Il codice.**

```python Caselle raggiungibili
griglia = [
    ". # . .",
    ". # # .",
    ". . . #",
    "# . # .",
]
caselle = [riga.split() for riga in griglia]

def macchia(r, c):
    dentro = 0 <= r < 4 and 0 <= c < 4
    if not dentro or caselle[r][c] != ".":
        return 0
    caselle[r][c] = "o"
    return 1 + macchia(r + 1, c) + macchia(r - 1, c) + macchia(r, c + 1) + macchia(r, c - 1)

print(macchia(0, 0))
>>> uscita
6
```
---
**Il controllo.** Dall'angolo in alto a sinistra si scende per tre caselle, poi si va a destra di due e se ne trova una in basso: $3+2+1=6$. Le caselle in alto a destra e quella in basso a destra restano isolate.
:::

::: esercizio Perimetro del fiocco di Koch [medio]
Un fiocco di Koch parte da un triangolo di lato $1$. Dopo quanti passi il perimetro supera $100$? Quanti segmenti lo compongono a quel punto?
>>> soluzione
**La condizione.** $3\left(\tfrac43\right)^n>100$, cioè $\left(\tfrac43\right)^n>33{,}3$.
---
**I logaritmi.** $n>\dfrac{\ln 33{,}3}{\ln(4/3)}\approx\dfrac{3{,}507}{0{,}2877}\approx 12{,}2$. Servono $13$ passi.
---
**I segmenti.** Il numero di segmenti si moltiplica per $4$ a ogni passo: $3\cdot 4^{13}=201\,326\,592$. Ciascuno è lungo $3^{-13}$, circa sei decimilionesimi.
:::

::: esercizio Area del fiocco di Koch [avanzato]
Sia $A_0$ l'area del triangolo iniziale del fiocco di Koch. Trova l'area della figura limite.
>>> soluzione
**Ciò che si aggiunge.** Al passo $k$ si aggiunge un triangolo su ogni segmento esistente. I segmenti prima del passo $k$ sono $3\cdot 4^{k-1}$.
---
**L'area di ogni triangolo.** Il lato dei triangoli aggiunti al passo $k$ è $3^{-k}$ volte quello iniziale, quindi l'area è $A_0/9^k$.
---
**La somma.** L'area aggiunta al passo $k$ è $3\cdot 4^{k-1}\cdot\dfrac{A_0}{9^k}=\dfrac34\left(\dfrac49\right)^k A_0$. Sommando su tutti i passi si ha una serie geometrica: $\dfrac34\cdot\dfrac{4/9}{1-4/9}=\dfrac34\cdot\dfrac45=\dfrac35$.
---
**Il risultato.** L'area limite è $A_0+\tfrac35A_0=\tfrac85A_0$. Il perimetro diverge perché a ogni passo si moltiplica per $\tfrac43$, l'area converge perché i contributi si moltiplicano per $\tfrac49$.
:::

## Hai capito? {#domande}

::: domanda Struttura dati ricorsiva
Un documento contiene paragrafi e sezioni, e ogni sezione contiene a sua volta paragrafi e sezioni. Quale funzione conta i paragrafi nel modo più naturale?
( ) Un ciclo dentro un altro, uno per le sezioni e uno per i paragrafi. | Due cicli arrivano a due livelli. Le sezioni possono essere annidate a qualunque profondità.
(x) Una funzione che somma i paragrafi diretti e chiama sé stessa su ogni sezione contenuta. | La funzione ricalca la definizione: dove il documento contiene una sezione, la funzione contiene una chiamata.
( ) Una funzione che divide il documento in due metà. | La divisione a metà è arbitraria: potrebbe spezzare una sezione. La struttura suggerisce già come dividere.
:::

::: domanda Valutazione della notazione postfissa
Quanto vale l'espressione scritta in forma posticipata $5\;\;1\;\;2\;\;+\;\;\cdot$?
( ) $7$ | Sarebbe $5\cdot 1+2$. In forma posticipata un'operazione agisce sui due valori che la precedono immediatamente.
(x) $15$ | Il segno $+$ agisce su $1$ e $2$ e dà $3$; il segno $\cdot$ agisce su $5$ e $3$.
( ) $11$ | Sarebbe $5\cdot 2+1$. L'addizione riguarda i due valori più vicini, $1$ e $2$.
:::

::: domanda Potatura dell'albero di ricerca
Nel problema delle regine, perché il programma apre soltanto $2057$ chiamate invece dei milioni di disposizioni possibili?
( ) Perché conserva i risultati già calcolati. | Le posizioni parziali sono tutte diverse, e il programma non tiene alcuna nota dei risultati.
( ) Perché prova soltanto alcune colonne scelte a caso. | Prova tutte le colonne lecite di ogni riga: il conteggio è completo.
(x) Perché una disposizione parziale con due regine che si minacciano viene scartata insieme a tutte le sue continuazioni. | Un solo controllo elimina un sottoalbero intero. Il guadagno è tanto maggiore quanto prima arriva il conflitto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Se i dati sono definiti ricorsivamente, la funzione che li elabora ha la stessa forma: un caso per ogni modo di costruirli.
- Un'espressione è un albero. Il valore si calcola dalle foglie verso la radice, e l'ordine di visita decide la scrittura che si ottiene.
- Il backtracking esplora un albero di scelte: si prova, si prosegue, si annulla. Conta scartare presto i rami senza futuro.
- L'induzione strutturale dimostra proprietà degli alberi con lo stesso schema delle funzioni che li percorrono.
- La profondità della ricorsione va tenuta d'occhio: le sequenze lunghe si scorrono con un ciclo.
:::

**Prima di questa lezione**: [Progettazione ricorsiva degli algoritmi](unit:ricorsione-3).

**Altrove nell'ammasso**: un analizzatore costruisce l'albero di un'espressione a partire dal testo, e la stazione *Grammatiche e analizzatori* spiega come. Il primo passo di quel lavoro, riconoscere numeri e simboli, si affida agli [automi finiti](unit:automi-1).

**Per provare il codice**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/lab.html?linguaggio=python).

**Per approfondire**: R. Sedgewick e K. Wayne, *Algorithms*; B. Mandelbrot, *Gli oggetti frattali*, per la curva di Koch e le figure che si ripetono.
