---
id: m16
titolo: Il fungo delle serre di Padu
sottotitolo: Le scelte di una comunità di fronte a un fungo parassita, lette con la probabilità; tre raccolti perduti di fila, un test sui lotti di semi con i suoi falsi positivi, la frequenza di base che cambia il significato di un risultato, il secondo test, il costo degli errori e il modo di comunicare un rischio
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: aggiornamento bayesiano e probabilità predittiva; valore atteso e linearità; varianza e indipendenza
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Valore atteso e varianza come medie del modello» e «Aggiornare un'ipotesi dopo ogni osservazione»; G. Gigerenzer e U. Hoffrage, «How to Improve Bayesian Reasoning Without Instruction: Frequency Formats», Psychological Review 102 (1995); il test, le frequenze e i costi sono di fantasia
---
## Telai rotti e piante selvatiche {#serre}

Le serre di Padu furono abbandonate sedici anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di fila. La luce della stella bastava alle colture, ma l'acqua per irrigarle arrivava dalla colonia {{colonia}}, e quando i raccolti fallirono la comunità decise di concentrare l'acqua nelle serre più vicine. Tra i telai spezzati sopravvivono, inselvatichite, alcune delle piante che vi si coltivavano. Speranza Cavalcanti porta qui la classe con Ercolino Sgambati, coltivatore delle serre di Isca, perché il fungo è ancora una preoccupazione: le spore resistono a lungo, e un lotto di semi contaminato potrebbe portarlo nelle serre attive.

## Tre raccolti di fila {#raccolti}

Zelinda Rocchetti chiede se tre raccolti perduti potessero essere sfortuna. Ercolino racconta che, nelle serre della colonia, un raccolto fallisce per cause ordinarie circa una volta su dieci. Se i fallimenti fossero indipendenti, la probabilità di tre fallimenti consecutivi sarebbe $0{,}1^3=0{,}001$, un caso su mille. Speranza aggiunge una cautela: con molte serre e molti anni, una serie di tre fallimenti capita prima o poi da qualche parte, e la probabilità di vederla almeno una volta cresce con il numero delle occasioni. A Padu, però, i tre raccolti erano stati distrutti dallo stesso fungo, identificato al microscopio: la causa comune rendeva i fallimenti dipendenti, e la spiegazione del caso non reggeva.

## Un test per i semi {#test}

Dopo l'abbandono di Padu, i biologi della colonia hanno messo a punto un test per le spore del fungo nei lotti di semi. Il test riconosce un lotto contaminato nel 95 per cento dei casi; in un lotto sano dà per errore un risultato positivo nel 2 per cento dei casi. Si stima che sia contaminato circa un lotto su cento. Ercolino riceve un risultato positivo per un lotto destinato alle serre di Isca, e la classe discute che cosa significhi.

Zelinda propone di distruggere il lotto, perché il test sbaglia di rado. Speranza chiede di contare. Si immaginino diecimila lotti. Cento sono contaminati, e il test ne segnala 95. I 9900 lotti sani producono il 2 per cento di positivi, cioè 198. In tutto i positivi sono 293, e soltanto 95 sono davvero contaminati: la probabilità che un lotto positivo sia contaminato è circa $95/293\approx0{,}32$. La formula di Bayes dà lo stesso risultato,
$$P(\text{contaminato}\mid\text{positivo})=\frac{0{,}95\cdot0{,}01}{0{,}95\cdot0{,}01+0{,}02\cdot0{,}99}\approx0{,}32.$$

Zelinda è sorpresa: un test che sbaglia due volte su cento produce un positivo sbagliato due volte su tre. Speranza spiega che la ragione è la frequenza di base. I lotti sani sono così numerosi che anche una piccola frazione di errori produce più positivi dei lotti contaminati. Se la contaminazione riguardasse un lotto su venti, la stessa prova darebbe una probabilità di circa 0,71.

## Contare invece di calcolare {#frequenze}

Ercolino osserva che il calcolo con i diecimila lotti è stato più facile da seguire della formula. Speranza cita una ricerca pubblicata nel 1995 da Gerd Gigerenzer e Ulrich Hoffrage: presentando le informazioni come frequenze naturali, cioè come conteggi su una popolazione immaginata, molte più persone arrivano alla risposta corretta rispetto a quando le stesse informazioni sono date come percentuali e probabilità condizionate. Per una comunità che deve decidere insieme, la forma in cui il rischio viene comunicato conta quanto il calcolo.

Zelinda aggiunge un esempio di comunicazione ingannevole: dire che una nuova procedura «dimezza i falsi positivi», portandoli dal 2 all'1 per cento, oppure che li «riduce di un punto percentuale» descrive lo stesso fatto in modi che suonano molto diversi. Il rischio relativo e il rischio assoluto vanno dati insieme.

## Il secondo test {#secondo}

La regola adottata dalla colonia prevede di ripetere il test su un altro campione di semi dello stesso lotto. Se le due prove sbagliano in modo indipendente, il secondo risultato positivo aggiorna la probabilità di partenza, 0,32:
$$\frac{0{,}95\cdot0{,}32}{0{,}95\cdot0{,}32+0{,}02\cdot0{,}68}\approx0{,}96.$$
Ercolino chiede se le prove siano davvero indipendenti. Speranza riconosce il punto debole: se il falso positivo dipende da una caratteristica del lotto, per esempio da un altro fungo innocuo con spore simili, le due prove tenderanno a sbagliare insieme, e il secondo positivo aggiungerà molto meno informazione. L'ipotesi di indipendenza va controllata con lotti di stato noto.

## Il costo degli errori {#costi}

La decisione sul lotto dipende anche da quanto costa sbagliare. Distruggere un lotto sano significa perdere i semi e una stagione di lavoro; seminare un lotto contaminato può costare l'intera serra, come accadde a Padu. Ercolino stima che il secondo errore sia almeno cinquanta volte più grave del primo. Con una probabilità di contaminazione di 0,32 dopo il primo test, il costo atteso della semina è $0{,}32\cdot50=16$ unità, mentre la distruzione costa $0{,}68$ unità, il valore del lotto se fosse sano. Conviene distruggere, o almeno ripetere il test prima di seminare.

Speranza sottolinea che i numeri non decidono da soli. Chi stabilisce il rapporto fra i due costi? Chi paga i semi distrutti? I coltivatori di Isca e di Marten condividono l'acqua e il rischio: un lotto contaminato in una serra minaccia anche le altre. La probabilità fornisce le conseguenze attese di ogni scelta; la scelta resta alla comunità, che deve discutere i valori in gioco.

## Che cosa resta {#bilancio}

Le serre di Padu insegnano tre cose. Una serie di eventi improbabili richiede di cercare una causa comune prima di invocare la sfortuna. Il significato di un risultato positivo dipende dalla frequenza di base, e i conteggi su una popolazione immaginata rendono il calcolo accessibile a tutti. Una decisione sotto incertezza combina probabilità e costi, e la stima dei costi è una questione che riguarda l'intera comunità.

## Domande di controllo {#controllo}

::: esercizio Mille lotti [base]
Su mille lotti, con contaminazione dell'1 per cento, sensibilità del 95 per cento e falsi positivi del 2 per cento, quanti positivi ci si attende e quanti sono davvero contaminati?
>>> soluzione
I lotti contaminati sono 10, e il test ne segnala circa 9,5. I lotti sani sono 990, con circa 19,8 falsi positivi. I positivi sono circa 29, dei quali circa 9,5 contaminati.
:::

::: esercizio Un test negativo [medio]
Con gli stessi numeri, qual è la probabilità che un lotto con test negativo sia contaminato?
>>> soluzione
I contaminati negativi sono $0{,}05\cdot100=5$ su diecimila lotti, i sani negativi $0{,}98\cdot9900=9702$. La probabilità è $5/9707\approx0{,}0005$, circa cinque su diecimila.
:::

::: esercizio Tre fallimenti in dieci serre [medio]
In dieci serre indipendenti, ciascuna con probabilità 0,001 di perdere tre raccolti consecutivi in un certo triennio, qual è la probabilità che almeno una serra subisca la serie?
>>> soluzione
$1-0{,}999^{10}\approx0{,}010$, circa dieci volte la probabilità per una sola serra.
:::
