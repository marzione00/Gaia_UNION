---
unit: reti-2
titolo: Indirizzamento e instradamento
sottotitolo: Nessuno conosce il percorso intero: ogni nodo sceglie soltanto il passo successivo, con una tabella di poche righe
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Aggregazione degli indirizzi
Un router riceve un pacchetto diretto a `10.1.37.5` e ha pochi nanosecondi per decidere su quale delle sue linee spedirlo. Gli indirizzi possibili sono più di quattro miliardi. Una tabella con una riga per ciascuno sarebbe enorme, e andrebbe aggiornata ogni volta che qualcuno accende un telefono. Come se la cava con poche righe? E che cosa accade quando due di loro si contraddicono?
:::

La risposta sta nel modo in cui gli indirizzi sono distribuiti: a zone, come i prefissi telefonici. Un router lontano ha bisogno di sapere soltanto la zona. Le contraddizioni si risolvono con una regola semplice, che nel 2008 fece sparire YouTube da mezzo mondo per due ore.

## L'idea in parole {#idea}

::: idea Cartelli stradali
Per andare in un paesino di montagna si seguono i cartelli. In autostrada c'è scritto «Nord». Più avanti compare il nome della valle, poi quello del paese, infine la via. Nessun cartello descrive il viaggio intero, e ognuno basta per scegliere la prossima uscita. Quando due cartelli vanno bene, «Nord» e «Valle Lunga», si segue il **più preciso**.
:::

Un indirizzo di rete è una fila di trentadue bit, e i primi dicono la zona. Una riga della tabella fissa un certo numero di bit iniziali e lascia liberi gli altri: più bit fissa, più è precisa.

L'analogia ha due limiti.

- I cartelli li mette un ente solo. Le tabelle di Internet nascono da annunci che migliaia di reti si scambiano fidandosi l'una dell'altra.
- Un automobilista che gira in tondo se ne accorge. Un pacchetto no, e per questo porta un contatore che scende a ogni tappa: a zero, viene buttato.

## L'esperimento guidato {#esperimento}

::: previsione Prefisso più lungo
Una tabella ha quattro righe. `0.0.0.0/0` esce verso Internet, `10.0.0.0/8` verso la sede, `10.1.0.0/16` verso i laboratori, `10.1.32.0/20` verso le aule. Il numero dopo la barra dice quanti bit iniziali sono fissati. Dove va `10.1.200.9`?
( ) Verso Internet, che è la prima riga.
( ) Verso la sede.
(x) Verso i laboratori.
( ) Verso le aule.
>>> esito
Lo contengono tre righe su quattro: `/0`, `/8` e `/16`. La quarta fissa venti bit, cioè `10.1` e i primi quattro del terzo numero, $0010$. Il terzo numero qui è $200=11001000$, che comincia diversamente. Fra le tre adatte vince `/16`, che ne fissa di più. L'ordine in cui le righe sono scritte è indifferente.
:::

::: laboratorio rete
{"vista":"strada","tabella":[["0.0.0.0/0","verso Internet"],["10.0.0.0/8","sede"],["10.1.0.0/16","laboratori"],["10.1.32.0/20","aule"],["192.168.0.0/16","ospiti"]],"scelte":[{"nome":"un'aula","ip":"10.1.37.5"},{"nome":"un laboratorio","ip":"10.1.200.9"},{"nome":"un sito lontano","ip":"203.0.113.7"}]}
---
Scrivi un indirizzo e guarda quanti bit coincidono con ciascuna riga. Trova l'ultimo indirizzo delle aule e il primo che ne è fuori. Quale indirizzo finisce alla sede? Che cosa succederebbe senza la prima riga?
:::

Le aule vanno da `10.1.32.0` a `10.1.47.255`, e `10.1.48.0` è già dei laboratori. Alla sede arriva tutto ciò che comincia con $10$ e prosegue con un numero diverso da $1$. La prima riga fissa zero bit, quindi va bene a tutti: è la **via predefinita**, e nella tabella di un computer di casa è quasi l'unica.

## Il formalismo {#formalismo}

::: definizione Indirizzo IPv4 e prefisso
Un indirizzo **IPv4** è un numero di $32$ bit, scritto come quattro numeri da $0$ a $255$. Un **prefisso** `a.b.c.d/L` indica tutti gli indirizzi che hanno gli stessi primi $L$ bit: sono $2^{32-L}$, consecutivi, a partire da quello con gli altri bit spenti.
:::

Due prefissi sono annidati oppure disgiunti: una sovrapposizione a metà è impossibile. Le righe che contengono un certo indirizzo formano quindi una catena, dalla più larga alla più stretta.

::: legge Regola del prefisso più lungo
Fra le righe della tabella che contengono l'indirizzo di destinazione si sceglie quella con $L$ più grande.
:::

::: lettura Zone dentro zone
{"w":420,"h":216,"items":[{"t":"line","p":[14,30,406,30],"c":"muted","w":4,"parte":"z"},{"t":"line","p":[14,23,14,37],"c":"muted","w":2,"parte":"z"},{"t":"line","p":[406,23,406,37],"c":"muted","w":2,"parte":"z"},{"t":"text","p":[60,20],"s":"0.0.0.0/0","c":"muted","size":14,"a":"middle","parte":"z"},{"t":"line","p":[70,70,370,70],"c":"force3","w":4,"parte":"o"},{"t":"line","p":[70,63,70,77],"c":"force3","w":2,"parte":"o"},{"t":"line","p":[370,63,370,77],"c":"force3","w":2,"parte":"o"},{"t":"text","p":[370,60],"s":"10.0.0.0/8","c":"force3","size":14,"a":"end","parte":"o"},{"t":"line","p":[130,110,310,110],"c":"force2","w":4,"parte":"s"},{"t":"line","p":[130,103,130,117],"c":"force2","w":2,"parte":"s"},{"t":"line","p":[310,103,310,117],"c":"force2","w":2,"parte":"s"},{"t":"text","p":[310,100],"s":"10.1.0.0/16","c":"force2","size":14,"a":"end","parte":"s"},{"t":"line","p":[180,150,250,150],"c":"force","w":4,"parte":"v"},{"t":"line","p":[180,143,180,157],"c":"force","w":2,"parte":"v"},{"t":"line","p":[250,143,250,157],"c":"force","w":2,"parte":"v"},{"t":"text","p":[258,155],"s":"10.1.32.0/20","c":"force","size":14,"a":"start","parte":"v"},{"t":"line","p":[216,14,216,176],"c":"force4","w":1.6,"dash":true,"parte":"x"},{"t":"circle","p":[216,178,5],"c":"force4","parte":"x"},{"t":"text","p":[216,204],"s":"10.1.37.5","c":"force4","size":16,"parte":"x"}]}
---
$$\parte{z}{/0}\supset\parte{o}{/8}\supset\parte{s}{/16}\supset\parte{v}{/20}\ni\parte{x}{10.1.37.5}$$

[z] $/0$ : nessun bit fissato: tutti gli indirizzi
[o] $/8$ : otto bit: $2^{24}$ indirizzi, quasi diciassette milioni
[s] $/16$ : sedici bit: $65\,536$ indirizzi
[v] $/20$ : venti bit: $4096$ indirizzi; è la zona più stretta che contiene la destinazione, e decide lei
[x] $37=0010\,0101$ : i primi quattro bit, $0010$, sono quelli di $32$: per questo l'indirizzo è nella zona
:::

La regola rende le tabelle **corte**: cento reti che stanno dalla stessa parte si annunciano con un prefisso solo. E permette le eccezioni: una filiale che si è spostata altrove riceve una riga più precisa, che vince sulla regola generale.

**Chi riempie le tabelle.** Dentro un'organizzazione i router si scambiano informazioni e ne ricavano i cammini più corti. In un metodo ogni router racconta a tutti lo stato delle **proprie** linee; ciascuno ricostruisce la mappa intera e applica l'algoritmo di Dijkstra, visto in [Cammini minimi, reti, PageRank](unit:grafi-e-alberi-4). In un altro ognuno dice ai **vicini** quanto dista da ogni meta, e nessuno possiede la mappa.

::: legge Algoritmo del vettore delle distanze
Sia $c(x,v)$ il costo della linea fra $x$ e il vicino $v$, e $D_v(y)$ la distanza da $v$ a $y$ che $v$ dichiara. Il router $x$ aggiorna $D_x(y)=\min_v\big(c(x,v)+D_v(y)\big)$ e annota il vicino che dà il minimo. Con linee stabili le distanze diventano corrette in un numero finito di scambi.
:::

**Gli indirizzi sono finiti.** $2^{32}\approx4{,}3$ miliardi sono meno degli apparecchi collegati. Le case e gli uffici usano indirizzi privati, uguali in tutto il mondo, come `192.168.1.7`. Il router di casa li sostituisce in uscita con il proprio indirizzo pubblico, e ricorda in una tabella a chi restituire le risposte. La soluzione vera è **IPv6**, con $128$ bit.

::: approfondimento Interruzione di YouTube del 2008
Fra organizzazioni diverse le reti si annunciano a vicenda: «chi cerca questi indirizzi passi da me». Il 24 febbraio 2008 un operatore pakistano ricevette l'ordine di oscurare YouTube nel paese. Annunciò ai propri router di possedere `208.65.153.0/24`, un pezzo degli indirizzi di YouTube, per farli finire nel nulla. L'annuncio sfuggì al suo fornitore, e da lì al resto del mondo. YouTube annunciava `208.65.152.0/22`, dieci bit liberi. La riga nuova ne fissava due di più, e la regola del prefisso più lungo fece il resto: in pochi minuti gran parte di Internet mandò in Pakistan chi cercava i filmati. I tecnici risposero con annunci ancora più precisi, `/25`, che vinsero a loro volta. Oggi molti annunci sono firmati, e chi li riceve può controllare se chi parla ha titolo per farlo.
:::

## Le dimostrazioni {#dimostrazione}

**Annidati o disgiunti.** Siano $P$ e $Q$ prefissi lunghi $L\le M$. Se un indirizzo $x$ sta in entrambi, i primi $L$ bit di $x$ sono quelli di $P$ e i primi $M$ quelli di $Q$. Quindi $Q$ comincia con $P$, e ogni indirizzo di $Q$ sta in $P$. In particolare, due righe **diverse** della stessa lunghezza non possono contenere lo stesso indirizzo, e il vincitore è uno solo. $\square$

**Le distanze raccontate arrivano a quelle vere.** Si parta con $D_x(y)=\infty$ per ogni $y\neq x$. Dopo $k$ scambi $D_x(y)$ è il costo del migliore cammino da $x$ a $y$ con al più $k$ linee: per $k=0$ è vero, e il cammino migliore con al più $k+1$ linee comincia con una linea verso un vicino $v$ e prosegue con il migliore da $v$ con al più $k$, che è ciò che calcola il minimo. Con costi positivi un cammino minimo ha al più $n-1$ linee, dove $n$ è il numero di router: dopo $n-1$ scambi le distanze sono giuste. $\square$

## Esempi svolti {#esempi}

::: esempio Suddivisione di una rete
Una scuola riceve `192.168.4.0/22`. Vuole quattro zone uguali: uffici, aule, laboratori, ospiti. Quali prefissi usa? Quanti indirizzi ha ciascuna?

**Quanti bit in più.** Quattro zone si distinguono con due bit: $22+2=24$.

**I prefissi.** `192.168.4.0/24`, `192.168.5.0/24`, `192.168.6.0/24`, `192.168.7.0/24`.

**Quanti.** $2^8=256$ ciascuna. Il primo indica la rete e l'ultimo serve per parlare a tutti insieme: agli apparecchi ne restano $254$. All'esterno la scuola continua ad apparire con la sola riga `/22`.
:::

::: esempio Algoritmo a vettore di distanze
$A$ e $B$ sono uniti da una linea di costo $1$, $B$ e $C$ da una di costo $2$, $A$ e $C$ da una di costo $7$. Segui gli scambi e trova la tabella di $A$.

**All'inizio.** $A$ conosce i suoi vicini: $D_A(B)=1$, $D_A(C)=7$.

**Dopo uno scambio.** $B$ gli dice «$C$ dista $2$ da me». $D_A(C)=\min(7,\;1+2)=3$, passando da $B$.

**La tabella.** Per $B$ e per $C$ il passo successivo è $B$. Il resto della strada $A$ lo ignora, e gli va bene così.
:::

Il programma instrada con la regola del prefisso più lungo, ripete l'incidente del 2008, poi fa parlare i router finché le distanze si fermano.

```python Prefissi e chiacchiere fra router
from ipaddress import ip_address, ip_network

def instrada(ip, tabella):
    adatte = [r for r in tabella if ip_address(ip) in ip_network(r[0])]
    return max(adatte, key=lambda r: ip_network(r[0]).prefixlen)[1] if adatte else "buttato"

scuola = [("0.0.0.0/0", "Internet"), ("10.0.0.0/8", "sede"),
          ("10.1.0.0/16", "laboratori"), ("10.1.32.0/20", "aule")]
print([instrada(ip, scuola) for ip in ("10.1.37.5", "10.1.48.0", "10.7.0.1", "203.0.113.7")])

mondo = [("208.65.152.0/22", "YouTube")]
for nuova in (None, ("208.65.153.0/24", "Pakistan"), ("208.65.153.128/25", "YouTube")):
    mondo += [nuova] if nuova else []
    print(instrada("208.65.153.238", mondo), end=" ")
print()

linee = {("A", "B"): 1, ("B", "C"): 2, ("A", "C"): 7, ("C", "D"): 1, ("B", "D"): 5}
costo = {**linee, **{(b, a): c for (a, b), c in linee.items()}}
R = "ABCD"
D = {x: {y: (0 if x == y else 99) for y in R} for x in R}
for giro in range(1, 10):
    nuove = {x: {y: min([D[x][y]] + [costo[x, v] + D[v][y] for v in R if (x, v) in costo]) for y in R} for x in R}
    if nuove == D:
        break
    D = nuove
    print(giro, D["A"])
>>> uscita
['aule', 'laboratori', 'sede', 'Internet']
YouTube Pakistan YouTube 
1 {'A': 0, 'B': 1, 'C': 7, 'D': 99}
2 {'A': 0, 'B': 1, 'C': 3, 'D': 6}
3 {'A': 0, 'B': 1, 'C': 3, 'D': 4}
```

Nella seconda riga si rivede la storia: prima YouTube, poi il Pakistan con un `/24`, poi di nuovo YouTube con un `/25`. Nelle ultime, $A$ scopre le strade migliori un tratto alla volta: dopo tre scambi $D$ è a distanza $4$, passando da $B$ e $C$.

## Gli errori tipici {#errori}

::: errore Precedenza attribuita alla prima riga
In molti elenchi di regole vince la prima che si applica. Nelle tabelle di instradamento vince la più precisa, ovunque si trovi. Spostare le righe lascia tutto uguale.
:::

::: errore Confini di rete letti in base dieci
`10.1.32.0/20` finisce a `10.1.47.255`, e i numeri tondi ingannano. Conviene scrivere in base due il numero in cui cade il confine: $32=0010\,0000$, quattro bit fissati e quattro liberi, da $32$ a $47$.
:::

::: errore Simmetria attribuita ai percorsi
Ogni router sceglie per conto suo, in base alla destinazione. La risposta parte verso un'altra destinazione, e può attraversare paesi diversi.
:::

## Esercizi {#esercizi}

::: esercizio Ampiezza di un blocco di indirizzi [base]
Quanti indirizzi contiene `172.16.0.0/12`? Qual è l'ultimo? E a quale rete `/26` appartiene `192.168.1.77`?
>>> soluzione
**Il primo.** $2^{20}=1\,048\,576$. I bit liberi sono gli ultimi quattro del secondo numero e tutti i seguenti: si arriva a `172.31.255.255`.
---
**Il secondo.** Un `/26` ha $64$ indirizzi. $77=64+13$: la rete è `192.168.1.64/26`.
:::

::: esercizio Scelta della riga di instradamento [base]
Righe: `0.0.0.0/0` → uscita $1$; `130.192.0.0/16` → $2$; `130.192.16.0/20` → $3$; `130.192.17.0/24` → $4$. Dove vanno `130.192.17.200`, `130.192.30.1`, `130.192.32.1`, `131.0.0.1`?
>>> soluzione
**La zona `/20`.** Va da `130.192.16.0` a `130.192.31.255`.
---
**Le uscite.** $4$; $3$; $2$, perché $32$ è fuori dalla zona; $1$.
:::

::: esercizio Riassunto di quattro reti [medio]
Un router raggiunge dalla stessa uscita `10.4.8.0/24`, `10.4.9.0/24`, `10.4.10.0/24`, `10.4.11.0/24`. Con quale riga sola le annuncia? E se le reti fossero $9$, $10$, $11$ e $12$?
>>> soluzione
**In base due.** $8,9,10,11=000010xx$: gli ultimi due bit prendono tutti i valori. La riga è `10.4.8.0/22`.
---
**L'altro caso.** $9=00001001$, $10$ e $11=0000101x$, $12=00001100$. Un prefisso che le contenga tutte è `10.4.8.0/21`, da $8$ a $15$, e prometterebbe anche reti altrui. Con precisione servono tre righe: `10.4.9.0/24`, `10.4.10.0/23`, `10.4.12.0/24`.
:::

::: esercizio Traduzione degli indirizzi di rete [medio]
Il router di casa ha un indirizzo pubblico solo. Due computer, `192.168.1.5` e `192.168.1.6`, aprono la stessa pagina, tutti e due dalla porta $50\,000$. Come fa il router a distinguere le risposte? Quante connessioni può reggere verso lo stesso server? Perché da fuori è difficile raggiungere un computer di casa?
>>> soluzione
**La tabella.** Assegna a ciascuna connessione una porta diversa del proprio indirizzo, e annota la corrispondenza. La risposta arriva a quella porta, e il router la traduce all'indietro.
---
**Quante.** Le porte sono $2^{16}=65\,536$, e altrettante, al più, le connessioni verso lo stesso programma dello stesso server.
---
**Da fuori.** Un pacchetto che arriva senza essere una risposta è privo di riga corrispondente, e il router lo scarta.
:::

::: esercizio Conteggio all'infinito [avanzato]
$A$, $B$, $C$ stanno in fila, con linee di costo $1$. $D_B(A)=1$ e $D_C(A)=2$. La linea fra $A$ e $B$ si rompe. Segui gli scambi: che cosa calcola $B$? Perché le distanze crescono di uno alla volta? Proponi un rimedio.
>>> soluzione
**Il primo passo.** $B$ perde $A$ e ascolta $C$, che dichiara $2$: calcola $D_B(A)=1+2=3$. Ignora che la strada di $C$ passava da $B$ stesso.
---
**La salita.** $C$ sente $3$ e calcola $4$; $B$ calcola $5$; e così via. Ognuno si fida dell'altro, e i pacchetti per $A$ rimbalzano fra i due finché il loro contatore arriva a zero.
---
**I rimedi.** Un tetto, per esempio $16$, oltre il quale la meta è irraggiungibile. Oppure tacere, o dire «infinito», al vicino da cui si passa: $C$ direbbe a $B$ che $A$ dista infinito, e $B$ capirebbe subito. Con cicli di tre router quest'ultimo rimedio da solo è insufficiente. Chi possiede la mappa intera è libero dal problema.
:::

## Hai capito? {#domande}

::: domanda Contenuto di una tabella di instradamento
Che cosa contiene la riga della tabella che un router usa per spedire un pacchetto?
(x) Un prefisso e la linea su cui uscire. | Il resto lo deciderà il router seguente.
( ) L'elenco dei router fino alla meta. | Quel percorso nessuno lo scrive: ognuno decide un passo.
( ) L'indirizzo esatto di ogni computer raggiungibile. | Sarebbero miliardi; bastano le zone.
:::

::: domanda Scelta fra due prefissi
Un indirizzo è contenuto in un `/8` e in un `/24`. Quale riga si usa?
(x) Il `/24`. | Fissa più bit, quindi descrive una zona più piccola.
( ) Quella aggiunta per ultima. | L'ordine è indifferente.
( ) Il `/8`, che copre più indirizzi. | È la regola generale, valida quando manca un'eccezione.
:::

::: domanda Funzione del tempo di vita
Ogni router toglie uno a un contatore nella busta, e a zero butta il pacchetto. Che cosa si vuole evitare?
( ) Che i pacchetti facciano strade troppo costose. | I costi si gestiscono nelle tabelle.
(x) Che un pacchetto giri per sempre in un anello. | Durante un guasto due tabelle possono rimandarselo.
( ) Che qualcuno li legga lungo la strada. | Per questo serve la cifratura.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un prefisso `/L` contiene $2^{32-L}$ indirizzi consecutivi; due prefissi sono annidati o disgiunti.
- Fra le righe adatte vince la più lunga.
- Ogni router decide un passo solo; le tabelle nascono da mappe condivise o da distanze raccontate.
- Un contatore nella busta impedisce i giri infiniti.
:::

**Prima di questa lezione**: [Protocolli a strati e commutazione di pacchetto](unit:reti-1), [Cammini minimi, reti, PageRank](unit:grafi-e-alberi-4).

**Dopo questa lezione**: [Trasmissione affidabile](unit:reti-3).

**Per approfondire**: J. Kurose e K. Ross, *Reti di calcolatori e Internet*, i capitoli sullo strato di rete.
