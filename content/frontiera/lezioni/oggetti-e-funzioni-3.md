---
unit: oggetti-e-funzioni-3
titolo: Chiusure e funzioni pure
sottotitolo: Consegnare una funzione a un'altra, comporre trasformazioni, calcolare soltanto ciò che serve
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Variabile condivisa fra chiusure
Un negozio ha tre pulsanti: sconto del dieci, del venti, del trenta per cento. Il programma li costruisce in un ciclo, e a ogni giro consegna al pulsante una piccola funzione che applicherà lo sconto quando qualcuno lo premerà. Si prova il primo pulsante su un articolo da $200$ euro e ne escono $140$: il trenta per cento. Anche il secondo fa trenta. Le tre funzioni sono state scritte con la riga giusta. Che cosa **ricordano**?
:::

## L'idea in parole {#idea}

::: idea Lo zaino e il nastro trasportatore
Una funzione creata dentro un'altra parte con uno **zaino**: ci sono dentro i nomi che aveva intorno quando è nata, e li ritrova anche molto tempo dopo, quando chi l'ha creata ha già finito. Le funzioni si possono poi mettere in fila come le stazioni di un **nastro trasportatore**: una scarta, una trasforma, una raccoglie. Il nastro ha una proprietà comoda: può muoversi un pezzo per volta, e fermarsi quando la scatola in fondo è piena.
:::

L'analogia ha due limiti.

- Nello zaino ci sono i **nomi**, e a ogni nome il valore che ha **adesso**. I tre pulsanti hanno nello zaino lo stesso nome, che a ciclo finito vale trenta.
- Su un nastro vero le stazioni si possono scambiare soltanto se i loro lavori sono indipendenti. Con le funzioni è lo stesso: l'ordine e il numero delle chiamate diventano indifferenti quando le funzioni sono **pure**, e lo vedremo con una dimostrazione.

## L'esperimento guidato {#esperimento}

::: previsione Valutazione pigra e numero di calcoli
Da otto numeri si tengono i pari, se ne calcola il quadrato e si prendono i primi due risultati. I numeri sono $3,8,5,12,7,10,4,9$. Se ogni elemento percorre tutta la catena prima che parta il successivo, quanti quadrati si calcolano?
( ) Otto, uno per numero.
( ) Quattro, uno per ogni pari.
(x) Due, quelli che finiscono nel risultato.
( ) Uno, perché il secondo si indovina.
>>> esito
Il $3$ si ferma al filtro, l'$8$ arriva in fondo, il $5$ si ferma, il $12$ arriva in fondo: la scatola è piena e il nastro si ferma. Due quadrati e quattro controlli, invece di quattro quadrati e otto controlli.
:::

::: laboratorio oggetti
{"vista":"catena","scelte":[{"nome":"pari, quadrati, due","valori":[3,8,5,12,7,10,4,9],"stadi":[{"fa":"filtra","con":"x % 2 == 0"},{"fa":"trasforma","con":"x * x"},{"fa":"prendi","con":2}],"pigra":false},{"nome":"prima il quadrato","valori":[3,8,5,12,7,10,4,9],"stadi":[{"fa":"trasforma","con":"x * x"},{"fa":"filtra","con":"x % 2 == 0"},{"fa":"prendi","con":2}],"pigra":false},{"nome":"senza limite","valori":[3,8,5,12,7,10,4,9],"stadi":[{"fa":"trasforma","con":"x + 1"},{"fa":"trasforma","con":"x * 2"},{"fa":"filtra","con":"x > 12"}],"pigra":true}]}
---
Confronta i due modi con la spunta «Un elemento per volta». Nel secondo esempio il risultato è lo stesso: perché? E nel terzo, dove manca «prendi», chi fa meno calcoli?
:::

## Il formalismo {#formalismo}

In Python, come in quasi tutti i linguaggi di oggi, una funzione è un valore: si mette in una lista, si consegna a un'altra funzione, si restituisce. Una funzione che ne riceve o ne restituisce un'altra è di **ordine superiore**. Tre di loro bastano per una quantità di cicli: `map` applica $f$ a ogni elemento, `filter` tiene quelli per cui $p$ è vera, `reduce` riunisce tutto in un valore solo, con un'operazione e un punto di partenza.

::: definizione Chiusure e funzioni pure
Una **chiusura** è una funzione insieme ai nomi che le stavano intorno quando è stata creata. Una funzione è **pura** se il risultato dipende soltanto dagli argomenti e se, a parte restituirlo, lascia il mondo com'era: nessun nome esterno cambiato, niente scritto, niente letto dall'orologio.
:::

Una chiusura con un nome che cambia assomiglia a un [oggetto](unit:oggetti-e-funzioni-1): uno stato chiuso dietro una sola azione. Un contatore si scrive nei due modi, e chi lo usa non saprebbe dire quale.

::: lettura Due ordini per lo stesso lavoro
{"w":478,"h":164,"items":[{"t":"text","p":[120,20],"s":"tutta la fila","c":"force2","size":16,"parte":"s"},{"t":"poly","pts":[[20,34],[56,34],[56,64],[20,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[60,34],[96,34],[96,64],[60,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[100,34],[136,34],[136,64],[100,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[140,34],[176,34],[176,64],[140,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[180,34],[216,34],[216,64],[180,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[20,74],[56,74],[56,104],[20,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[60,74],[96,74],[96,104],[60,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[100,74],[136,74],[136,104],[100,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[140,74],[176,74],[176,104],[140,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[180,74],[216,74],[216,104],[180,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[20,114],[56,114],[56,144],[20,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[60,114],[96,114],[96,144],[60,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[100,114],[136,114],[136,144],[100,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[140,114],[176,114],[176,144],[140,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[180,114],[216,114],[216,144],[180,144]],"close":true,"c":"muted","w":1.4},{"t":"arrow","p":[28,49,210,49],"c":"force2","w":2.8,"parte":"s"},{"t":"arrow","p":[28,89,210,89],"c":"force2","w":2.8,"parte":"s"},{"t":"arrow","p":[28,129,210,129],"c":"force2","w":2.8,"parte":"s"},{"t":"text","p":[358,20],"s":"uno per volta","c":"force3","size":16,"parte":"u"},{"t":"poly","pts":[[258,34],[294,34],[294,64],[258,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[298,34],[334,34],[334,64],[298,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[338,34],[374,34],[374,64],[338,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[378,34],[414,34],[414,64],[378,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[418,34],[454,34],[454,64],[418,64]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[258,74],[294,74],[294,104],[258,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[298,74],[334,74],[334,104],[298,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[338,74],[374,74],[374,104],[338,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[378,74],[414,74],[414,104],[378,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[418,74],[454,74],[454,104],[418,104]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[258,114],[294,114],[294,144],[258,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[298,114],[334,114],[334,144],[298,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[338,114],[374,114],[374,144],[338,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[378,114],[414,114],[414,144],[378,144]],"close":true,"c":"muted","w":1.4},{"t":"poly","pts":[[418,114],[454,114],[454,144],[418,144]],"close":true,"c":"muted","w":1.4},{"t":"arrow","p":[276,40,276,142],"c":"force3","w":2.8,"parte":"u"},{"t":"arrow","p":[316,40,316,142],"c":"force3","w":2.8,"parte":"u"},{"t":"arrow","p":[356,40,356,142],"c":"force3","w":2.8,"parte":"u"}]}
---
$$\parte{s}{\text{map}\,f\,(\text{map}\,g\;v)}=\parte{u}{\text{map}\,(f\circ g)\;v}$$

[s] $g,\,f$ : prima **tutta la fila** davanti a $g$, poi tutta davanti a $f$
[u] $f\circ g$ : **uno per volta**, un elemento attraversa $g$ e subito dopo $f$
:::

::: legge Leggi di composizione
Se le funzioni sono pure:

- due trasformazioni di fila si fondono in una: $\text{map}\,f\circ\text{map}\,g=\text{map}\,(f\circ g)$;
- due filtri di fila si scambiano;
- filtrare dopo aver trasformato equivale a filtrare prima con la domanda tradotta: $\text{filter}\,p\circ\text{map}\,f=\text{map}\,f\circ\text{filter}\,(p\circ f)$.
:::

**Calcolo pigro.** Un **generatore** produce un valore quando qualcuno lo chiede, poi si mette in attesa. Così una catena tiene in memoria un elemento per volta, si ferma appena il risultato è pronto, e può partire da una fila **senza fine**, come tutti i numeri interi.

::: approfondimento Modello MapReduce
I nomi `map` e `reduce` vengono dal Lisp, il linguaggio che John McCarthy presentò nel $1960$ ispirandosi al [lambda calcolo](unit:lambda-calcolo-tipi-e-correttezza-1). Nel $2004$ Jeffrey Dean e Sanjay Ghemawat raccontarono come Google indicizzava il web con un sistema chiamato MapReduce: chi programma scrive due funzioni pure, e il sistema decide su quali macchine eseguirle, le ripete se una si rompe, riunisce i pezzi. La purezza è ciò che rende innocuo ripetere. Il linguaggio Haskell, nato nel $1990$, ha fatto una scelta più radicale: tutto è puro e tutto è pigro, e un programma può definire la lista infinita dei numeri primi e poi leggerne dieci.
:::

## Le dimostrazioni {#dimostrazione}

**La fusione.** Si procede per induzione sulla lunghezza della lista. Sulla lista vuota i due lati danno la lista vuota. Una lista non vuota è $x$ seguito da $v$, e per definizione $\text{map}\,g$ dà $g(x)$ seguito da $\text{map}\,g\;v$. Applicando $\text{map}\,f$ si ottiene $f(g(x))$ seguito da $\text{map}\,f(\text{map}\,g\;v)$. Il primo pezzo è $(f\circ g)(x)$; il secondo, per ipotesi, è $\text{map}\,(f\circ g)\;v$. Insieme sono $\text{map}\,(f\circ g)$ applicata a tutta la lista. $\square$

**Dove si è usata la purezza.** Nel lato sinistro le chiamate avvengono nell'ordine $g,g,g,\dots,f,f,f$; nel destro $g,f,g,f,\dots$ La prova parla soltanto di **valori**, e dà per scontato che $g(x)$ sia lo stesso numero in tutti e due gli ordini. Se $g$ stampa una riga e $f$ un'altra, i valori coincidono e le righe escono in un ordine diverso. Se $g$ legge un contatore che $f$ aumenta, cambiano anche i valori. $\square$

## Esempi svolti {#esempi}

::: esempio Ciclo riscritto come catena di trasformazioni
Dagli scontrini di una giornata si vuole la somma di quelli sopra i venti euro, senza l'IVA. Gli importi sono $12$, $61$, $8$, $36{,}60$, $24{,}40$, e il prezzo senza IVA si ottiene dividendo per $1{,}22$.

**Le tre domande.** Quali? Quelli con $x>20$: $61$, $36{,}60$, $24{,}40$. Che cosa se ne fa? $x/1{,}22$: $50$, $30$, $20$. Come si riuniscono? Con la somma, partendo da zero: $100$.

**Che cosa si è guadagnato.** Un ciclo risponde alle tre domande in righe mescolate. Qui ogni risposta sta in un punto, e si cambia da sola: con il massimo al posto della somma si ha lo scontrino più alto, e il resto della catena rimane com'è.
:::

Il programma ritrova il guasto dei tre pulsanti, lo corregge, e poi conta quante volte lavora ogni stazione di una catena che parte da un milione di numeri.

```python Zaini e catene pigre
from itertools import islice

guasti = [lambda p: p - p * s // 100 for s in (10, 20, 30)]
giusti = [lambda p, s=s: p - p * s // 100 for s in (10, 20, 30)]
print("guasti:", [f(200) for f in guasti], "giusti:", [f(200) for f in giusti])

def contatore():
    n = 0

    def avanti():
        nonlocal n
        n += 1
        return n

    return avanti

a, b = contatore(), contatore()
print("due contatori:", a(), a(), b(), a())

chiamate = {"pari": 0, "quadrato": 0}

def pari(x):
    chiamate["pari"] += 1
    return x % 2 == 0

def quadrato(x):
    chiamate["quadrato"] += 1
    return x * x

tutti = [quadrato(x) for x in range(1, 1_000_001) if pari(x)][:3]
print("tutti insieme:", tutti, chiamate)
chiamate = dict.fromkeys(chiamate, 0)
catena = map(quadrato, filter(pari, range(1, 1_000_001)))
print("uno per volta:", list(islice(catena, 3)), chiamate)
print("chi viene dopo:", next(catena))
>>> uscita
guasti: [140, 140, 140] giusti: [180, 160, 140]
due contatori: 1 2 1 3
tutti insieme: [4, 16, 36] {'pari': 1000000, 'quadrato': 500000}
uno per volta: [4, 16, 36] {'pari': 6, 'quadrato': 3}
chi viene dopo: 64
```

Scrivere `s=s` fra i parametri fotografa il valore nel momento in cui la funzione nasce: è un modo di mettere nello zaino il numero invece del nome. I due contatori hanno zaini diversi, uno per ogni chiamata di chi li ha creati. La catena pigra ha guardato sei numeri invece di un milione, e poi ha ripreso da dove si era fermata.

## Gli errori tipici {#errori}

::: errore Cattura della variabile di un ciclo
Tutte le funzioni nate nello stesso giro di programma vedono lo stesso nome, e lo leggono **quando vengono chiamate**. Il valore va fissato alla nascita, con un parametro già riempito o con una funzione che ne costruisce un'altra.
:::

::: errore Generatore percorso due volte
Un generatore si consuma. Se la prima passata calcola la somma e la seconda conta gli elementi, la seconda trova zero, senza alcun avviso. Se i dati servono due volte si tengono in una lista, oppure si ricrea la catena.
:::

::: errore Effetto collaterale in una trasformazione
Se la funzione data a `map` spedisce una lettera, una catena pigra ne spedisce quante ne servono, forse nessuna. Le trasformazioni si tengono pure, e gli effetti si mettono in un ciclo esplicito, in fondo, dove si vedono.
:::

## Esercizi {#esercizi}

::: esercizio Filtro, trasformazione e riduzione [base]
Scrivi con filtro, trasformazione e riunione: (a) la lunghezza della parola più lunga fra quelle che cominciano per vocale; (b) quanti numeri di una lista sono negativi. Calcola tutti e due su `["onda", "sale", "aquilone", "eco"]` e su $[3,-1,-4,0]$.
>>> soluzione
**(a)** Filtro: comincia per vocale, restano onda, aquilone, eco. Trasformazione: la lunghezza, $4,8,3$. Riunione: il massimo, $8$.
---
**(b)** Filtro: $x<0$, restano $-1$ e $-4$. Trasformazione: ogni elemento diventa $1$. Riunione: la somma, $2$.
:::

::: esercizio Valori stampati da una chiusura [base]
La funzione `moltiplica(k)` restituisce la funzione che manda $x$ in $k\,x$. Si scrive `d = moltiplica(2)` e `t = moltiplica(3)`. Quanto valgono `d(5)`, `t(5)`, `d(t(5))`? La composizione di `d` e `t` dipende dall'ordine?
>>> soluzione
**I valori.** $10$, $15$, $30$. Ogni funzione ha nel suo zaino il proprio $k$.
---
**L'ordine.** Qui è indifferente, perché $2(3x)=3(2x)$. In generale conta: con $f(x)=x+1$ e $g(x)=2x$ si ha $f(g(5))=11$ e $g(f(5))=12$.
:::

::: esercizio Numero di chiamate in una catena pigra [medio]
Dai numeri da $1$ a $1000$ si tengono i multipli di $7$, se ne calcola il quadrato, si prendono i primi $3$. Quante chiamate al filtro e quante al quadrato, (a) con tutta la fila per volta, (b) un elemento per volta? (c) Se il quadrato si mette prima del filtro, il risultato cambia? E i conteggi del caso pigro?
>>> soluzione
**(a)** Il filtro guarda $1000$ numeri; i multipli di $7$ sono $\lfloor1000/7\rfloor=142$, e altrettanti i quadrati. In tutto $1142$.
---
**(b)** Il terzo multiplo è $21$: $21$ controlli e $3$ quadrati, in tutto $24$.
---
**(c)** $7$ è primo, quindi divide $x^2$ se e solo se divide $x$: il risultato è lo stesso. Nel caso pigro si calcolano $21$ quadrati e $21$ controlli, $42$ in tutto. Conviene filtrare presto.
:::

::: esercizio Riconoscimento delle funzioni pure [medio]
Quali sono pure? (a) il massimo di una lista; (b) la data di oggi; (c) una funzione che ordina la lista ricevuta sul posto e la restituisce; (d) una funzione che ricorda in un dizionario privato i risultati già calcolati di una funzione pura. Per ciascuna impura di' che cosa si rompe se la si chiama due volte.
>>> soluzione
**(a)** Pura.
---
**(b)** Impura: dipende dall'orologio. Chiamata prima e dopo mezzanotte dà due risultati, e un documento può uscire con due date.
---
**(c)** Impura: cambia la lista di chi l'ha chiamata. Già la prima chiamata rovina l'ordine originale per chiunque la guardi.
---
**(d)** Dentro cambia un dizionario, da fuori si vede sempre lo stesso risultato: per chi la usa è pura. Se ci si fida soltanto di ciò che si osserva, il ricordo è invisibile. È lo stesso trucco dei [sottoproblemi ricordati](unit:progettazione-di-algoritmi-2).
:::

::: esercizio Riduzione parallela e associatività [avanzato]
Una lista viene divisa in due metà, ciascuna riunita con $\oplus$ su una macchina diversa, poi i due risultati si riuniscono fra loro. (a) Dimostra che il risultato è quello di sempre per ogni lista e ogni taglio se $\oplus$ è associativa. (b) Con la sottrazione, che cosa succede su $[1,2,3,4]$? (c) La media di due medie è la media? Proponi una riunione associativa che permetta di calcolare la media.
>>> soluzione
**(a)** Scrivi $R(v)$ per la riunione da sinistra. Si mostra $R(u)\oplus R(v)=R(uv)$ per induzione sulla lunghezza di $v$. Se $v$ è un elemento solo è la definizione. Se $v=wx$, allora $R(u)\oplus R(wx)=R(u)\oplus(R(w)\oplus x)=(R(u)\oplus R(w))\oplus x=R(uw)\oplus x=R(uwx)$. Il secondo passaggio usa l'associatività, il terzo l'ipotesi. $\square$
---
**(b)** Da sinistra: $((1-2)-3)-4=-8$. A metà: $(1-2)-(3-4)=0$. La sottrazione dipende dalle parentesi.
---
**(c)** No: le medie di $[1]$ e $[2,3]$ sono $1$ e $2{,}5$, la media delle medie $1{,}75$, quella vera $2$. Si riuniscono invece coppie (somma, quanti) con $(s,n)\oplus(t,m)=(s+t,\,n+m)$, che è associativa, e si divide una volta sola alla fine.
:::

## Hai capito? {#domande}

::: domanda Valore catturato da una chiusura
Una funzione nata dentro un'altra usa un nome esterno. Quale valore trova quando la si chiama?
( ) Quello che il nome aveva quando la funzione è nata. | È ciò che ci si aspetta dai tre pulsanti, e per averlo bisogna fissarlo.
(x) Quello che il nome ha nel momento della chiamata. | Nello zaino c'è il nome.
( ) Nessuno, perché la funzione esterna è finita. | I suoi nomi restano vivi finché qualcuno li tiene nello zaino.
:::

::: domanda Fusione di due trasformazioni
Quando si può sostituire `map(f, map(g, v))` con una trasformazione sola?
( ) Soltanto se $f\circ g=g\circ f$. | L'ordine fra $f$ e $g$ resta quello: prima $g$.
( ) Sempre. | Se $f$ e $g$ scrivono sullo schermo, le righe escono in un altro ordine.
(x) Quando $f$ e $g$ sono pure. | Allora contano soltanto i valori, e i valori coincidono.
:::

::: domanda Sequenze infinite e valutazione pigra
Da tutti gli interi, uno per volta, si filtrano i quadrati perfetti e se ne prendono cinque. Che cosa succede?
( ) Il programma gira per sempre, perché la fila è infinita. | Girerebbe se ogni stadio volesse prima tutta la fila.
(x) Si ottengono i primi cinque, guardando pochi numeri. | La catena si ferma appena il quinto è arrivato.
( ) La memoria si riempie. | Un elemento per volta: ne basta pochissima.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una funzione è un valore, e porta con sé i nomi che aveva intorno alla nascita.
- Molti cicli sono tre domande: quali elementi, che cosa farne, come riunirli.
- Con funzioni pure la catena si può fondere, spezzare e ripetere senza cambiare il risultato.
- Un calcolo pigro lavora un elemento per volta e si ferma quando il risultato è pronto.
:::

**Prima di questa lezione**: [Polimorfismo e principio di sostituzione](unit:oggetti-e-funzioni-2), [Funzioni e scomposizione dei problemi](unit:fondamenti-di-programmazione-3).

**Dopo questa lezione**: [Estensibilità dei programmi](unit:oggetti-e-funzioni-4).

**Per approfondire**: H. Abelson, G. J. Sussman, *Structure and Interpretation of Computer Programs*, 1996; J. Hughes, *Why Functional Programming Matters*, 1989.
