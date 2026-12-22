---
id: m16
titolo: Le fasce della tariffa
sottotitolo: Davanti alle serre abbandonate perché l'energia costava più del raccolto, l'assemblea della colonia discute la tariffa dell'energia; tre funzioni a tratti, piatta, crescente per fasce e decrescente per fasce, danno bollette diverse alle famiglie e alle serre, e il vincolo di coprire i costi lega le scelte fra loro
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: funzioni definite a tratti; crescita e decrescenza; funzione inversa; ottimizzazione con vincoli
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Funzioni definite a tratti», «Crescita, simmetrie e trasformazioni» e «Iniettività, suriettività e possibilità di invertire»; i consumi e i prezzi sono di fantasia
---
## Le serre di Tenmo {#tenmo}

Le Domus vitreae Tenmo furono abbandonate diciotto anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di seguito. C'era anche un'altra ragione: con {{flux|2}} volte la luce che la Terra riceve dal Sole, le colture avevano bisogno di lampade, e l'energia delle lampade costava più di quanto valesse il raccolto. Fra i telai rotti qualche pianta coltivata cresce ancora, inselvatichita.

Ora {{colonia}} vuole costruire serre nuove, e l'assemblea deve decidere la tariffa dell'energia. Ginevra Salimbeni ha preparato i numeri, e Benedetta Marangoni ha ottenuto che la classe assista alla discussione. Alla riunione partecipa anche Ilvari, perché la tariffa decisa per la colonia sarà il riferimento per quella del villaggio.

## I numeri dell'assemblea {#numeri}

Ginevra semplifica la colonia in due tipi di utenti. Ci sono 60 famiglie, che consumano in media 8 kWh al giorno ciascuna, e ci saranno le serre nuove, che ne consumeranno circa 300. Produrre e distribuire l'energia costa alla colonia 0,25 crediti al kilowattora, e la tariffa deve coprire questo costo: il consumo totale è $60\cdot8+300=780$ kWh al giorno, e gli incassi devono arrivare a $780\cdot0{,}25=195$ crediti al giorno.

## Tre tariffe {#tariffe}

**La tariffa piatta.** Ogni kilowattora costa 0,25 crediti, e la bolletta giornaliera è $C(E)=0{,}25\,E$. Una famiglia paga 2 crediti al giorno, le serre 75. La funzione è lineare, e il prezzo medio, $C(E)/E$, vale 0,25 per tutti.

**La tariffa crescente per fasce.** I primi 10 kWh di ogni utente costano 0,15 crediti, quelli successivi 0,30:
$$C(E)=\begin{cases}0{,}15\,E & 0\le E\le10,\\ 1{,}5+0{,}30\,(E-10) & E>10.\end{cases}$$
I due tratti si raccordano in $(10;1{,}5)$, e il grafico è una spezzata più ripida dopo il raccordo. Una famiglia paga $0{,}15\cdot8=1{,}2$ crediti, le serre $1{,}5+0{,}30\cdot290=88{,}5$. Il prezzo medio cresce con il consumo: chi consuma poco paga poco per ogni kilowattora.

**La tariffa decrescente per fasce.** I primi 50 kWh costano 0,30 crediti, quelli successivi 0,20:
$$C(E)=\begin{cases}0{,}30\,E & 0\le E\le50,\\ 15+0{,}20\,(E-50) & E>50.\end{cases}$$
Una famiglia paga 2,4 crediti, le serre $15+0{,}20\cdot250=65$. Il prezzo medio diminuisce con il consumo, e i grandi consumatori sono favoriti.

Tobia Ranuzzi nota che tutte e tre le funzioni sono crescenti: in ogni tariffa chi consuma di più paga di più. Cambia la pendenza dei tratti, cioè il prezzo dell'ultimo kilowattora consumato, e con essa la distribuzione del costo fra gli utenti.

## Il vincolo dei costi {#vincolo}

Ginevra controlla gli incassi. La tariffa piatta incassa $60\cdot2+75=195$ crediti, esattamente il costo. La tariffa crescente incassa $60\cdot1{,}2+88{,}5=160{,}5$ crediti, con un ammanco di 34,5. La tariffa decrescente incassa $60\cdot2{,}4+65=209$, con un avanzo di 14.

Per far quadrare la tariffa crescente senza cambiare la prima fascia, bisogna alzare il prezzo della seconda. Le famiglie restano sotto i 10 kWh e pagano sempre 72 crediti in tutto; le serre devono coprire i restanti 123. Dalla condizione $1{,}5+290\,p=123$ si ottiene $p\approx0{,}42$ crediti al kilowattora. Con questa tariffa le serre pagherebbero 123 crediti al giorno, il 64% in più che con la tariffa piatta.

## Il prezzo medio {#medio}

Tobia vuole capire perché la tariffa crescente favorisce chi consuma poco, e calcola il prezzo medio, cioè la bolletta divisa per il consumo. Per $0<E\le10$ il prezzo medio è costante, 0,15 crediti. Per $E>10$ vale
$$\frac{C(E)}E=\frac{1{,}5+0{,}30\,(E-10)}E=0{,}30-\frac{1{,}5}E.$$
Il grafico di questo tratto è quello del reciproco $1/E$, dilatato di un fattore 1,5, riflesso rispetto all'asse orizzontale e traslato in alto di 0,30. Il prezzo medio cresce con il consumo e si avvicina a 0,30 senza raggiungerlo: la retta di altezza 0,30 è un asintoto. A 300 kWh, il consumo delle serre, vale $0{,}30-0{,}005=0{,}295$ crediti.

Per la tariffa decrescente lo stesso calcolo dà, sopra i 50 kWh, $0{,}20+5/E$: un reciproco traslato verso l'alto, che scende verso 0,20. Le due curve del prezzo medio si muovono in versi opposti, e mostrano a colpo d'occhio chi viene favorito da ciascuna tariffa.

## La discussione {#discussione}

Un membro dell'assemblea difende la tariffa crescente: protegge le famiglie, e premia chi risparmia. Ruggero Tassinari ricorda le Domus vitreae Tenmo: una tariffa che fa pagare alle serre quasi due terzi in più rischia di farle chiudere di nuovo, e il cibo che producono serve a tutti. Ilvari osserva che il costo delle serre ricade comunque sulle famiglie, attraverso il prezzo del cibo: spostarlo dalla bolletta al mercato cambia il percorso del costo e lascia invariato chi lo paga alla fine.

Benedetta fa notare alla classe che la matematica ha chiarito tre cose. Ogni tariffa è una funzione a tratti, e la pendenza di ogni tratto dice quanto costa un kilowattora in più. Il vincolo di coprire i costi lega le scelte: abbassare il prezzo per qualcuno significa alzarlo per qualcun altro. Le bollette di ogni utente si calcolano per ogni tariffa, prima di votare. La scelta fra le tariffe, invece, dipende da ciò che l'assemblea considera giusto, e la matematica la lascia alle persone.

## La decisione {#decisione}

L'assemblea vota una soluzione mista. Le famiglie avranno la tariffa crescente, con la prima fascia a 0,15 crediti e la seconda a 0,30. Le serre avranno una tariffa piatta a 0,25 crediti, considerata un costo comune, perché il loro prodotto nutre tutta la colonia. Ginevra ricalcola gli incassi: $72+75=147$ crediti, con un ammanco di 48, che l'assemblea decide di coprire con un contributo fisso di 0,8 crediti al giorno per ogni famiglia. Tobia controlla: $60\cdot0{,}8=48$.

## Che cosa resta {#bilancio}

Una tariffa a fasce è una funzione definita a tratti, crescente, con pendenze diverse; il prezzo medio cresce con il consumo nelle tariffe crescenti e diminuisce in quelle decrescenti. Il vincolo di coprire i costi trasforma la scelta della tariffa in un problema con un'equazione: fissati alcuni prezzi, gli altri sono determinati. Il prezzo medio della tariffa crescente è un reciproco riflesso e traslato, che sale verso un asintoto. La matematica calcola le conseguenze di ogni scelta per ogni utente, e lascia all'assemblea il giudizio su che cosa sia equo.

## Domande di controllo {#controllo}

::: esercizio Una bolletta a fasce [base]
Con la tariffa crescente, quanto paga una famiglia che consuma 15 kWh in un giorno?
>>> soluzione
Il consumo supera 10: $1{,}5+0{,}30\cdot5=3$ crediti.
:::

::: esercizio Il prezzo medio [base]
Calcola il prezzo medio al kilowattora delle serre con la tariffa crescente iniziale e con quella decrescente.
>>> soluzione
Tariffa crescente: $88{,}5/300=0{,}295$ crediti. Tariffa decrescente: $65/300\approx0{,}217$ crediti.
:::

::: esercizio Quanta energia con 3 crediti [base]
Con la tariffa decrescente, quanta energia compra una famiglia con 3 crediti al giorno?
>>> soluzione
3 crediti stanno sotto il raccordo, che vale 15: $0{,}30\,E=3$ dà $E=10$ kWh.
:::

::: esercizio Il prezzo medio di una famiglia [base]
Con la tariffa crescente, calcola il prezzo medio al kilowattora per un consumo di 20 kWh.
>>> soluzione
Sopra i 10 kWh il prezzo medio è $0{,}30-1{,}5/E$: con $E=20$ vale $0{,}30-0{,}075=0{,}225$ crediti. Controllo: la bolletta è $1{,}5+0{,}30\cdot10=4{,}5$ crediti, e $4{,}5/20=0{,}225$.
:::
