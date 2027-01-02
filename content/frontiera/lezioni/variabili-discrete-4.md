---
unit: variabili-discrete-4
titolo: Occupazioni, tentativi, collisioni
sottotitolo: Quanto spazio e quanta fortuna servono a un calcolatore
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Collisioni in una tabella hash
Un programma sistema mille chiavi in mille cassetti. Per ogni chiave calcola un numero di cassetto con una regola che sembra casuale, e la mette lì. Quanti cassetti restano vuoti? Quante chiavi finiscono in compagnia?
:::

Così funzionano gli archivi più veloci dei calcolatori, le tabelle hash: si calcola il posto invece di cercarlo. Il prezzo sono le collisioni. La stessa domanda, con altri nomi, ritorna quando i messaggi si distribuiscono fra i server, quando due file diversi hanno la stessa impronta, quando si analizzano molti campioni di sangue in un colpo solo. Le leggi delle lezioni precedenti danno risposte numeriche prima di costruire la macchina.

## L'idea in parole {#idea}

::: idea Pioggia sulle piastrelle
Lanciare oggetti a caso in contenitori somiglia alla pioggia su un pavimento di piastrelle. Quando sono cadute tante gocce quante sono le piastrelle, alcune ne hanno prese tre e molte sono asciutte. Il caso distribuisce a grumi, e l'uniformità perfetta è rarissima.
:::

Ogni piastrella riceve in media una goccia, e il numero effettivo segue quasi esattamente la legge di Poisson di media uno: moltissime gocce, ciascuna con una probabilità minuscola di cadere proprio lì.

L'analogia ha due limiti.

- La pioggia ignora le piastrelle già bagnate. Un programma può scegliere: guardando due cassetti e usando il meno pieno riduce moltissimo i grumi.
- Una regola di calcolo è fissa e può essere studiata da chi vuole ingannarla. Il caso è un buon modello finché nessuno sceglie le chiavi apposta.

## L'esperimento guidato {#esperimento}

::: previsione Frazione di cassetti vuoti
Mille chiavi a caso in mille cassetti. Quanti restano vuoti, circa?
( ) Nessuno o pochissimi.
( ) Circa $100$.
(x) Circa $370$.
( ) Circa $500$.
>>> esito
Un cassetto resta vuoto se tutte le mille chiavi lo mancano: $\left(1-\tfrac1{1000}\right)^{1000}\approx e^{-1}\approx 0{,}368$. Con un interruttore per cassetto la media è circa $368$. Più di un terzo dello spazio è inutilizzato, mentre altrove le chiavi si affollano.
:::

::: laboratorio leggi
{"legge":"poisson","m":1,"intervallo":[0,0]}
---
Ogni barra è la quota di cassetti con $0,1,2,\dots$ chiavi. La media è il numero di chiavi per cassetto. Leggi la quota di cassetti con due o più chiavi, poi dimezza la media, come se i cassetti raddoppiassero.
:::

Con una chiave per cassetto in media, $0{,}3679$ dei cassetti sono vuoti, altrettanti hanno una chiave sola, e $0{,}2642$ ne hanno due o più. Dimezzando il carico i vuoti salgono a $0{,}6065$ e gli affollati scendono a $0{,}0902$. Lo spazio in più compra velocità: chi progetta sceglie il carico guardando queste barre, e molte librerie allargano la tabella quando il carico supera circa $0{,}7$.

## Il formalismo {#formalismo}

Siano $n$ gli oggetti, $m$ i contenitori, $c=\tfrac nm$ il **carico**.

::: legge Occupazione di un contenitore
Se ogni oggetto sceglie un contenitore a caso, indipendentemente, il numero di oggetti in un contenitore fissato è binomiale con $n$ prove e $p=\tfrac1m$. Per $m$ grande è vicino a Poisson di media $c$, e la quota media di contenitori vuoti è $\left(1-\tfrac1m\right)^n\approx e^{-c}$.
:::

::: legge Prima collisione
La probabilità che $n$ oggetti cadano tutti in contenitori diversi è circa $e^{-n^2/(2m)}$, quando $n$ è molto più piccolo di $m$. La prima collisione diventa probabile attorno a $n\approx\sqrt m$.
:::

Una struttura che sfrutta le collisioni invece di temerle è il **filtro di Bloom**. È una fila di $m$ bit, tutti a zero. Per ricordare una parola si accendono i $k$ bit indicati da $k$ regole diverse. Per chiedere se una parola è presente si guardano i suoi $k$ bit: se uno è spento la parola è certamente nuova; se sono tutti accesi è probabilmente già vista.

::: lettura Quando il filtro si sbaglia
{"w":430,"h":202,"items":[{"t":"rect","vuoto":true,"p":[22,128,25,30],"c":"body","r":4},{"t":"text","p":[34.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[50,128,25,30],"c":"force","r":4},{"t":"text","p":[62.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[78,128,25,30],"c":"force","r":4},{"t":"text","p":[90.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[106,128,25,30],"c":"body","r":4},{"t":"text","p":[118.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[134,128,25,30],"c":"force","r":4},{"t":"text","p":[146.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[162,128,25,30],"c":"body","r":4},{"t":"text","p":[174.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[190,128,25,30],"c":"body","r":4},{"t":"text","p":[202.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[218,128,25,30],"c":"force","r":4},{"t":"text","p":[230.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[246,128,25,30],"c":"force","r":4},{"t":"text","p":[258.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[274,128,25,30],"c":"body","r":4},{"t":"text","p":[286.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[302,128,25,30],"c":"force","r":4},{"t":"text","p":[314.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[330,128,25,30],"c":"body","r":4},{"t":"text","p":[342.5,149],"s":"0","size":15,"c":"muted"},{"t":"rect","vuoto":true,"p":[358,128,25,30],"c":"force","r":4},{"t":"text","p":[370.5,149],"s":"1","size":15,"c":"force"},{"t":"rect","vuoto":true,"p":[386,128,25,30],"c":"body","r":4},{"t":"text","p":[398.5,149],"s":"0","size":15,"c":"muted"},{"t":"text","p":[110,38],"s":"parola vista","size":15,"c":"accent","parte":"k"},{"t":"arrow","p":[110,50,62.5,124],"c":"accent","w":2.4,"parte":"k"},{"t":"arrow","p":[110,50,146.5,124],"c":"accent","w":2.4,"parte":"k"},{"t":"arrow","p":[110,50,258.5,124],"c":"accent","w":2.4,"parte":"k"},{"t":"text","p":[300,38],"s":"parola nuova","size":15,"c":"force3","parte":"v"},{"t":"arrow","p":[300,50,202.5,124],"c":"force3","w":2.4,"parte":"v"},{"t":"arrow","p":[300,50,314.5,124],"c":"force3","w":2.4,"parte":"v"},{"t":"arrow","p":[300,50,370.5,124],"c":"force3","w":2.4,"parte":"v"},{"t":"text","p":[214,186],"s":"un bit spento basta a dire «nuova»","size":14,"c":"muted"}]}
---
$$P(\text{falso sì})\approx\Big(1-\parte{v}{e^{-kn/m}}\Big)^{\parte{k}{k}}$$

[v] $e^{-kn/m}$ : la probabilità che un bit sia ancora spento dopo $kn$ accensioni
[k] $k$ : i bit da controllare: devono essere tutti accesi per caso
:::

Con dieci bit per parola e $k=7$ gli errori sono circa otto su mille: $\left(1-e^{-0{,}7}\right)^7\approx 0{,}0082$. Le parole stesse, di qualunque lunghezza, si possono buttare. I browser hanno usato filtri di questo tipo per riconoscere in un attimo gli indirizzi pericolosi, controllando per esteso soltanto i pochi segnalati.

| Domanda | Legge | Numero da ricordare |
|---|---|---|
| cassetti vuoti a carico $1$ | Poisson, media $1$ | $37\%$ |
| prima collisione | compleanni | $n\approx 1{,}2\sqrt m$ |
| trasmissioni fino al successo | geometrica | $\tfrac1p$ |
| posti per il traffico di punta | Poisson, coda | media più $2$ o $3$ radici della media |

::: approfondimento Distribuzione delle bombe su Londra
Durante i bombardamenti del 1944 molti londinesi erano convinti che i missili colpissero di preferenza certi quartieri. Dopo la guerra R. D. Clarke divise la zona sud della città in $576$ quadrati uguali e contò $537$ impatti, in media $0{,}93$ per quadrato. La legge di Poisson prevedeva $227$ quadrati intatti, $211$ colpiti una volta, $99$ due volte, $31$ tre volte e una decina di più; i conteggi furono $229$, $211$, $93$, $35$ e $8$. I grumi erano quelli del puro caso: i missili erano incapaci di mirare a un quartiere. L'occhio umano vede disegni nelle macchie casuali, e il confronto con una legge è il modo per difendersi.
:::

## Le dimostrazioni {#dimostrazione}

**I vuoti.** Un contenitore è mancato da un oggetto con probabilità $1-\tfrac1m$, da tutti con probabilità $\left(1-\tfrac1m\right)^n$. Le indicatrici danno in media $m\left(1-\tfrac1m\right)^n$ vuoti, e $\left(1-\tfrac1m\right)^m\to e^{-1}$. $\square$

**La prima collisione.** Tutti diversi: $\prod_{k=0}^{n-1}\left(1-\tfrac km\right)$. Con $1-x\approx e^{-x}$ il prodotto è circa $e^{-n(n-1)/(2m)}$. Vale $\tfrac12$ quando $n^2\approx 2m\ln 2$, cioè $n\approx 1{,}18\sqrt m$. $\square$

**Il numero migliore di regole.** Sia $q=e^{-kn/m}$ la quota di bit spenti, così $k=-\tfrac mn\ln q$. L'errore è $(1-q)^k$, e il suo logaritmo $k\ln(1-q)=-\tfrac mn\ln q\,\ln(1-q)$. Il prodotto $\ln q\,\ln(1-q)$ è simmetrico scambiando $q$ con $1-q$, e raggiunge il massimo in $q=\tfrac12$. Quindi conviene $k=\tfrac mn\ln 2$, con metà dei bit accesi. Con dieci bit per parola $k\approx 6{,}9$. $\square$

## Esempi svolti {#esempi}

::: esempio Dimensionamento di un centralino
A un centralino arrivano in media tre chiamate al minuto, e ognuna dura un minuto. Quante linee servono perché il traffico di un minuto le superi meno di una volta su cento?

**La legge.** Poisson di media $3$: serve il più piccolo $c$ con $P(X\le c)\ge 0{,}99$.

**I valori.** $P(X\le 7)\approx 0{,}988$ e $P(X\le 8)\approx 0{,}996$: otto linee.

**La lettura.** Con tre linee, tante quante la media, il traffico le supererebbe una volta su tre. Dimensionare sulla media è l'errore più comune.
:::

::: esempio Affidabilità con tentativi ripetuti
Un messaggio arriva con probabilità $0{,}9$. Il programma riprova al massimo fino a tre invii. Quanto è probabile che fallisca del tutto, e quanti invii fa in media?

**Il fallimento.** $0{,}1^3=0{,}001$.

**Gli invii.** Il primo c'è sempre, il secondo una volta su dieci, il terzo una su cento: $1+0{,}1+0{,}01=1{,}11$.

**La lettura.** Undici centesimi di traffico in più portano l'affidabilità da nove decimi a novecentonovantanove millesimi, se gli errori sono indipendenti. Se la rete è ferma, riprovare subito serve a poco: conviene aspettare sempre di più fra un tentativo e l'altro.
:::

::: esempio Collisioni fra impronte di $64$ bit
Un archivio identifica un miliardo di file con impronte di $64$ bit. Quanto è probabile che due file diversi abbiano la stessa impronta? E con $128$ bit?

**Con 64.** $m=2^{64}\approx 1{,}8\cdot 10^{19}$ ed $\tfrac{n^2}{2m}\approx\tfrac{10^{18}}{3{,}7\cdot 10^{19}}\approx 0{,}027$: quasi tre casi su cento.

**Con 128.** $\tfrac{10^{18}}{6{,}8\cdot 10^{38}}\approx 1{,}5\cdot 10^{-21}$: trascurabile.

**La regola.** Un'impronta di $b$ bit regge circa $2^{b/2}$ oggetti prima che le collisioni diventino probabili.
:::

Un filtro di Bloom vero, con mille parole e dieci bit per parola, provato su diecimila parole mai viste.

```python Un filtro di Bloom
from hashlib import sha256
from math import exp

M, K, N = 10_000, 7, 1000
bit = bytearray(M)

def posti(parola):                      # K posizioni ricavate dall'impronta
    h = sha256(parola.encode()).digest()
    return [int.from_bytes(h[4 * i:4 * i + 4], "big") % M for i in range(K)]

for i in range(N):
    for p in posti(f"w{i}"):
        bit[p] = 1

falsi = sum(all(bit[p] for p in posti(f"x{i}")) for i in range(10_000))
print("perse:", sum(not all(bit[p] for p in posti(f"w{i}")) for i in range(N)))
print("bit accesi:", round(sum(bit) / M, 3))
print("falsi sì:", falsi / 10_000, "previsti:", round((1 - exp(-K * N / M)) ** K, 4))
>>> uscita
perse: 0
bit accesi: 0.501
falsi sì: 0.0084 previsti: 0.0082
```

Nessuna parola memorizzata va persa, metà dei bit è accesa, e gli errori sono quelli previsti dalla formula.

## Gli errori tipici {#errori}

::: errore Dimensionamento basato sulla media
La media dice quanto lavoro arriva in un anno. Il servizio si inceppa nei minuti sopra la media, che sono quasi metà. Si progetta guardando la coda della distribuzione.
:::

::: errore Uniformità attesa dal caso
Una distribuzione senza grumi è sospetta. Il caso vero lascia vuoti e addensamenti, e la legge di Poisson dice quanti.
:::

::: errore Collisione con un elemento fissato e collisione qualunque
Che un file fissato abbia un gemello fra $n$ è un evento di probabilità circa $\tfrac nm$. Che due qualsiasi coincidano ha probabilità circa $\tfrac{n^2}{2m}$, molto più grande.
:::

## Esercizi {#esercizi}

::: esercizio Occupazione di metà dei cassetti [base]
In $1000$ cassetti si mettono $500$ chiavi a caso. Quanti restano vuoti, in media? Quanti contengono esattamente una chiave?
>>> soluzione
**I vuoti.** Carico $0{,}5$: $1000\,e^{-0{,}5}\approx 607$.
---
**Con una chiave.** $1000\cdot 0{,}5\,e^{-0{,}5}\approx 303$.
:::

::: esercizio Ridondanza per un'alta disponibilità [base]
Un server è raggiungibile con probabilità $0{,}99$. Quanti server indipendenti servono perché almeno uno lo sia con probabilità $0{,}99999$?
>>> soluzione
**La condizione.** $0{,}01^k\le 0{,}00001$, cioè $10^{-2k}\le 10^{-5}$.
---
**Il numero.** $k\ge 2{,}5$: tre server.
:::

::: esercizio Dimensionamento di un filtro di Bloom [medio]
Con la scelta migliore di $k$ l'errore di un filtro di Bloom è $\left(\tfrac12\right)^k$ con $k=\tfrac mn\ln 2$. Quanti bit per parola servono per un errore dell'$1\%$? Quanta memoria per un milione di parole?
>>> soluzione
**Le regole.** $2^{-k}=0{,}01$: $k=\log_2 100\approx 6{,}64$.
---
**I bit.** $\tfrac mn=\tfrac{k}{\ln 2}\approx\tfrac{6{,}64}{0{,}693}\approx 9{,}6$.
---
**La memoria.** $9{,}6$ milioni di bit, circa $1{,}2$ megabyte, qualunque sia la lunghezza delle parole.
:::

::: esercizio Analisi di campioni riuniti [medio]
Una malattia colpisce due persone su cento. Si mescolano i campioni di dieci persone e si fa un'analisi sola; se è positiva si analizzano tutti e dieci. Quante analisi servono in media per gruppo?
>>> soluzione
**Il gruppo positivo.** $1-0{,}98^{10}\approx 0{,}183$.
---
**La media.** $1+10\cdot 0{,}183=2{,}83$ analisi invece di dieci: un risparmio del $72\%$.
---
**La storia.** L'idea è di Robert Dorfman, che la propose nel 1943 per esaminare le reclute.
:::

::: esercizio Dimensione ottimale di un gruppo [avanzato]
Nel problema precedente, quale dimensione $g$ del gruppo rende minimo il numero medio di analisi per persona? Trova anche una regola approssimata per una frequenza $p$ piccola.
>>> soluzione
**La funzione.** $f(g)=\tfrac1g+1-(1-p)^g$.
---
**L'approssimazione.** Per $gp$ piccolo $1-(1-p)^g\approx gp$, e $\tfrac1g+gp$ è minimo per $g=\tfrac1{\sqrt p}$. Con $p=0{,}02$: $g\approx 7{,}1$.
---
**I valori esatti.** $f(7)\approx 0{,}2747$, $f(8)\approx 0{,}2742$, $f(9)\approx 0{,}2774$: il migliore è $8$.
---
**La lettura.** Attorno al minimo la curva è piatta, quindi sette, otto o nove vanno quasi ugualmente bene.
:::

## Hai capito? {#domande}

::: domanda Tipi di errore di un filtro di Bloom
Un filtro di Bloom risponde che una parola è nuova. Che cosa si può concludere?
(x) È nuova di sicuro. | Se fosse stata inserita, tutti i suoi bit sarebbero accesi, e un bit acceso resta acceso.
( ) È probabilmente nuova. | L'incertezza riguarda la risposta opposta, «già vista».
( ) Niente, perché il filtro può sbagliare. | Sbaglia in una sola direzione.
:::

::: domanda Raddoppio della lunghezza dell'impronta
Un'impronta passa da $32$ a $64$ bit. Il numero di oggetti sostenibile prima di una collisione probabile:
( ) Raddoppia. | Raddoppiano i bit; il numero di impronte possibili si eleva al quadrato.
(x) Passa da circa $2^{16}$ a circa $2^{32}$. | È la radice del numero di impronte possibili.
( ) Passa da $2^{32}$ a $2^{64}$. | Queste sono le impronte possibili; la collisione arriva molto prima.
:::

::: domanda Saturazione di un centralino
Con una media di tre chiamate al minuto e tre linee, quanto spesso il traffico di un minuto supera le linee?
( ) Mai, perché la media è tre. | La media nasconde i minuti più affollati.
( ) Circa due volte su tre. | Questa è la probabilità di avere al massimo tre chiamate.
(x) Circa una volta su tre. | $1-P(X\le 3)\approx 1-0{,}647=0{,}353$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Oggetti a caso in contenitori: occupazione di Poisson, con media uguale al carico.
- La prima collisione arriva attorno alla radice del numero di contenitori.
- Un filtro di Bloom scambia memoria con una piccola probabilità di errore, in una sola direzione.
- Si progetta sulla coda della distribuzione, dopo aver controllato che gli eventi siano davvero indipendenti.
:::

**Prima di questa lezione**: [Scelta del modello probabilistico](unit:variabili-discrete-3).

**Dopo questa lezione**: [Densità di probabilità](unit:variabili-continue-1).

**Per approfondire**: M. Mitzenmacher ed E. Upfal, *Probability and Computing*, il capitolo 5; W. Feller, *An Introduction to Probability Theory and Its Applications*, volume 1, il capitolo VI.
