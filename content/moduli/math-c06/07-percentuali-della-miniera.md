---
id: m07
titolo: Le percentuali della miniera abbandonata
sottotitolo: Tre conti sbagliati sulla resa di un filone e come si correggono
tipo: errore
livello: base
minuti: 25
luogo: sito:miniera-abbandonata
concetti: fattore di crescita e tasso percentuale; crescita additiva e crescita moltiplicativa; tempo di dimezzamento; equazioni esponenziali; definizione di logaritmo
fonti: Matematica di base, dispensa del corso; i dati della miniera e i personaggi sono di fantasia
c-q: 0.8
c-y5: 100*q^5
c-y10: 100*q^10
c-tq: ln(0.25)/ln(q)
c-th: ln(0.5)/ln(q)
c-b: 1.1^10
c-bp: 100*(b-1)
c-ud: 1.5*0.5
---
## Il rapporto di chiusura {#rapporto}

La miniera abbandonata della zona estraeva un minerale di ferro da un filone che, scendendo in profondità, diventava sempre più povero. Nell'archivio della colonia si conserva il rapporto con cui il direttore della miniera ne propose la chiusura, scritto in fretta e con buone intenzioni. Ne riportiamo i passaggi chiave.

::: storia Dal rapporto del direttore
La resa del filone, cioè la quantità di minerale ottenuta per ogni metro di galleria scavata, diminuisce del 20% ogni anno. Poiché il 20% annuo in cinque anni fa il 100%, fra cinque anni il filone sarà esaurito e la resa sarà nulla. Propongo di estrarre il più possibile nei prossimi cinque anni e di chiudere la miniera alla fine del quinto. Per motivare i minatori, propongo inoltre un premio di produzione che cresca del 10% ogni anno: in dieci anni il premio sarà raddoppiato, come promesso ai rappresentanti dei lavoratori. Se la resa dovesse risalire del 50% dopo un anno di calo del 50%, come è già successo in passato, saremmo tornati al punto di partenza.
:::

Il rapporto contiene tre errori di calcolo, tutti legati alla stessa confusione: trattare variazioni percentuali successive come se si sommassero. Questo modulo li esamina uno alla volta.

## Primo errore: il filone che si esaurisce in cinque anni {#esaurimento}

Una diminuzione del 20% all'anno significa che ogni anno la resa viene moltiplicata per 0,8, perché resta l'80% della resa dell'anno precedente. Dopo cinque anni la resa è moltiplicata per $0{,}8^5$:

$$0{,}8^5 \approx 0{,}33 .$$

Fatta 100 la resa iniziale, dopo cinque anni la resa è circa {{y5|0}}, cioè un terzo: tutt'altro che nulla. Dopo dieci anni è circa {{y10|1}}. Una diminuzione percentuale costante arriva a zero soltanto dopo un tempo infinito, perché ogni anno toglie una frazione di ciò che resta, e ciò che resta è sempre qualcosa.

L'errore del direttore è plausibile perché, con le quantità che diminuiscono di una cifra fissa, il ragionamento sarebbe corretto: una resa che calasse di 20 unità all'anno partendo da 100 si annullerebbe davvero in cinque anni. Ma la miniera perde una percentuale, cioè una quantità tanto più piccola quanto più la resa è già calata. Nel primo anno perde 20 unità, nel secondo 16, nel terzo 12,8.

## Che cosa avrebbe dovuto chiedersi {#domanda}

La domanda utile riguarda il momento in cui la resa scenderà sotto la soglia oltre la quale l'estrazione smette di convenire. Se, per esempio, la miniera smette di essere conveniente quando la resa scende a un quarto di quella iniziale, occorre risolvere

$$0{,}8^t = 0{,}25 \qquad\Longrightarrow\qquad t = \frac{\ln 0{,}25}{\ln 0{,}8} \approx {{tq|1}} \text{ anni}.$$

La miniera avrebbe potuto lavorare in modo conveniente per più di sei anni, invece dei cinque previsti. Il tempo di dimezzamento della resa è invece $\ln 0{,}5/\ln 0{,}8 \approx {{th|1}}$ anni: ogni tre anni e un po' la resa si dimezza. Con questo dato in mente, un quarto della resa iniziale corrisponde a due tempi di dimezzamento, circa {{tq|1}} anni, in accordo con il calcolo.

::: errore Due tempi di dimezzamento non fanno zero
Un errore simile a quello del direttore si incontra spesso con il tempo di dimezzamento. Dopo un tempo di dimezzamento resta metà della quantità; dopo due tempi di dimezzamento ne resta un quarto, e lo zero è ancora lontano. Il secondo tempo di dimezzamento dimezza ciò che resta dopo il primo.
:::

## Secondo errore: il premio che raddoppia {#premio}

Il premio di produzione cresce del 10% all'anno. Dopo dieci anni è moltiplicato per $1{,}1^{10}$:

$$1{,}1^{10} \approx {{b|3}} .$$

Il premio fa più che raddoppiare: aumenta del {{bp|0}}%. Qui l'errore va nella direzione opposta a quello del filone. Sommando i dieci aumenti del 10% si ottiene il 100%, ma ogni aumento si applica a un premio già aumentato negli anni precedenti, e quindi gli aumenti in valore assoluto crescono ogni anno. Il direttore ha promesso ai lavoratori meno di quanto il suo stesso schema avrebbe dato, e la colonia avrebbe pagato più del previsto.

La regola del 70, presentata nel secondo capitolo di campo, avrebbe permesso di accorgersene a mente: con un tasso del 10% il tempo di raddoppio è circa $70/10 = 7$ anni. In dieci anni il premio raddoppia e poi cresce ancora per altri tre anni.

## Terzo errore: il calo e la risalita {#risalita}

L'ultimo passaggio del rapporto sostiene che un calo del 50% seguito da una risalita del 50% riporta al punto di partenza. Con i fattori il conto è immediato:

$$0{,}5 \cdot 1{,}5 = {{ud|2}} .$$

Dopo un calo del 50% e una risalita del 50% si è al 75% del valore iniziale: si è perso un quarto. Per tornare al punto di partenza dopo un dimezzamento serve una risalita del 100%, cioè un raddoppio. In generale, dopo un calo di una frazione $p$, per tornare al valore iniziale serve un aumento della frazione $p/(1 - p)$, sempre maggiore di $p$. Dopo un calo del 20% serve una risalita del 25%; dopo un calo del 90% serve una risalita del 900%.

L'asimmetria fra perdite e guadagni percentuali è uno dei fatti più importanti da capire per chi lavora con dati economici, con popolazioni o con risorse naturali. Le percentuali si riferiscono ogni volta a un valore di partenza diverso, e quindi non si possono sommare né compensare a vicenda.

## Una regola per evitare tutti e tre gli errori {#regola}

I tre errori del rapporto hanno una causa comune e un rimedio comune. La causa è pensare alle percentuali come a quantità da sommare. Il rimedio è tradurre ogni variazione percentuale nel suo fattore moltiplicativo prima di fare qualunque conto: una diminuzione del 20% diventa un fattore 0,8, un aumento del 10% un fattore 1,1, un calo del 50% un fattore 0,5. Poi si moltiplicano i fattori e, se serve, si usa il logaritmo per trovare il numero di periodi. Con questo metodo i conti del rapporto si correggono in poche righe.

## Domande di controllo {#controllo}

::: esercizio Un calo del 30% [base]
Dopo un calo del 30%, di quanto deve risalire la resa per tornare al valore iniziale?
>>> soluzione
Il fattore del calo è 0,7; per tornare indietro serve il fattore $1/0{,}7 \approx 1{,}43$, cioè una risalita di circa il 43%, più del 30%.
:::

::: esercizio La soglia di convenienza [medio]
Con una resa che cala del 20% all'anno, quanto tempo passa prima che scenda al 10% di quella iniziale?
>>> soluzione
Occorre risolvere $0{,}8^t = 0{,}1$: $t = \ln 0{,}1/\ln 0{,}8 \approx 10{,}3$ anni. È poco più di tre tempi di dimezzamento, perché $0{,}5^3 = 0{,}125$, appena sopra il 10%.
:::
