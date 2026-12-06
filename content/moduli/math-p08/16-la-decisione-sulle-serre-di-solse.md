---
id: m16
titolo: La decisione sulle serre di Solse
sottotitolo: Le scelte di una comunità che si affida a un modello iterativo e ai calcoli di una macchina; un fungo che si estingue o si stabilizza secondo un parametro vicino a una soglia, una decisione mal condizionata, due casi reali in cui piccoli errori di arrotondamento hanno avuto grandi conseguenze, e il controllo pubblico dei calcoli
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: mappa logistica; biforcazioni; condizionamento; arrotondamento e precisione finita; intervalli certificati
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «La parabola logistica e i suoi equilibri», «Condizionamento: quanto cambia la soluzione se cambia il dato» e «Newton per la radice quadrata: una prova completa»; United States General Accounting Office, «Patriot Missile Defense: Software Problem Led to System Failure at Dhahran, Saudi Arabia», rapporto GAO/IMTEC-92-26 (1992); D. N. Arnold, «The Patriot Missile Failure», University of Minnesota; Wikipedia, voce «Vancouver Stock Exchange»; il modello del fungo e la discussione sono di fantasia
---
## Serre da riaprire {#serre}

Le serre di Solse furono abbandonate anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di fila. La luce della stella bastava alle colture, ma l'acqua arrivava dalla colonia {{colonia}}, e dopo i raccolti perduti la comunità decise di concentrarla altrove. Tra i telai spezzati crescono, inselvatichite, alcune delle piante coltivate allora. Oggi l'assemblea della colonia discute se riaprirle, e Ausilia Bertoglio, coltivatrice delle serre di Vapa, ha chiesto alla scuola di Benvenuta Lazzarotto di aiutare a capire che cosa dice il modello preparato dai biologi.

## Un modello per il fungo {#modello}

Il modello segue la frazione $i$ di piante infette da una stagione all'altra con la mappa logistica,
$$i_{n+1}=R\,i_n(1-i_n),$$
dove $R$ indica quante nuove piante infetta, in media, ogni pianta malata all'inizio dell'epidemia. Soravi, studente che viene dal {{villaggio}}, riconosce il modello degli impollinatori delle serre di Vapa. Benvenuta ricorda il comportamento: per $R<1$ ogni infezione si estingue, perché $i_{n+1}<R\,i_n$; per $R$ fra 1 e 3 l'infezione si stabilizza sulla frazione $1-1/R$. Il valore $R=1$ è una soglia: da una parte il fungo scompare, dall'altra resta.

I biologi hanno stimato $R$ dalle registrazioni dei raccolti perduti e da prove in laboratorio, e il risultato è $R=1{,}02$, con un'incertezza di circa $0{,}08$. Soravi fa i conti. Con $R=0{,}94$ il fungo si estingue; con $R=1{,}10$ si stabilizza su circa il 9 per cento delle piante; con $R=1{,}02$ su circa il 2 per cento, ma impiega moltissime stagioni ad arrivarci, perché vicino alla soglia la derivata nel punto fisso è quasi 1.

## Una decisione mal condizionata {#soglia}

Benvenuta spiega all'assemblea che la domanda «il fungo resterà?» è mal condizionata. Il dato, $R$, è noto con un'incertezza che attraversa la soglia, e una piccola variazione del dato cambia completamente la risposta. Nessun calcolo più preciso può risolvere il dubbio: servono dati migliori, oppure una decisione che non dipenda dal lato della soglia in cui cade il valore vero.

Ausilia propone la seconda strada. I biologi sanno che ridurre l'umidità sotto le membrane rallenta la diffusione delle spore e abbassa $R$ di circa il 30 per cento. Con questa misura il valore stimato scende a circa $0{,}71$, e anche il valore più sfavorevole compatibile con i dati, circa $0{,}77$, resta lontano dalla soglia. La decisione diventa ben condizionata: qualunque sia il valore vero entro l'incertezza, il fungo si estingue. Benvenuta osserva che spesso la scelta migliore modifica il problema, invece di chiedere ai numeri una precisione che non possono dare.

## Due errori che hanno cambiato la storia {#casi}

Romualdo Pezzimenti, il tecnico dei calcolatori, interviene con due casi reali, per ricordare che anche i calcoli più semplici, eseguiti da una macchina, possono ingannare una comunità.

Nel gennaio del 1982 la borsa di Vancouver, in Canada, introdusse un nuovo indice, fissato inizialmente a 1000 e aggiornato dopo ogni contrattazione, circa tremila volte al giorno. A ogni aggiornamento il valore veniva troncato alla terza cifra decimale invece di essere arrotondato. Ogni troncamento toglieva in media meno di un millesimo, ma la perdita si accumulava, circa 25 punti al mese. Nel novembre del 1983, dopo ventidue mesi, l'indice segnava circa 525 punti; ricalcolato correttamente, ne valeva circa 1099. Per quasi due anni gli investitori avevano letto un mercato in calo che in realtà cresceva.

Il secondo caso fu tragico. Il 25 febbraio 1991, a Dhahran, in Arabia Saudita, una batteria di missili Patriot non intercettò un missile Scud, che colpì una caserma e uccise 28 soldati americani. Il rapporto dell'ufficio di controllo del Congresso degli Stati Uniti attribuì il fallimento a un problema di precisione nel software. L'orologio interno contava il tempo in decimi di secondo, e il programma lo convertiva in secondi moltiplicando per un decimo, un numero che in base 2 ha infinite cifre e che fu memorizzato con 24 cifre binarie. L'errore, circa un decimo di milionesimo per ogni decimo di secondo, dopo più di cento ore di funzionamento continuo era cresciuto fino a circa un terzo di secondo, un tempo in cui uno Scud percorre più di mezzo chilometro. Il sistema cercò il bersaglio nel punto sbagliato. Una versione corretta del software era stata preparata, ma arrivò a Dhahran il giorno dopo.

Soravi nota che in entrambi i casi l'errore di ogni singola operazione era minuscolo, e che a renderlo grave era la ripetizione: migliaia di aggiornamenti al giorno, milioni di decimi di secondo. È lo stesso meccanismo delle iterazioni, in cui l'effetto di un passo dipende da tutti quelli che lo precedono.

## Chi controlla i calcoli {#controllo-pubblico}

L'assemblea discute come evitare errori simili nelle decisioni della colonia. Benvenuta propone tre regole. La prima: ogni numero usato per decidere va accompagnato dalla sua incertezza e, quando possibile, da un intervallo certificato, come quelli ottenuti con Newton per le radici, costruiti con arrotondamenti verso l'esterno. La seconda: i programmi e i dati devono essere consultabili, in modo che qualcuno diverso da chi li ha scritti possa ripetere i calcoli. La terza: le decisioni vicine a una soglia vanno riconosciute come tali, e trattate con prudenza o con misure che allontanino dalla soglia.

Ausilia aggiunge una preoccupazione: molti membri della comunità non sanno leggere un modello, e devono fidarsi di chi lo presenta. Benvenuta risponde che proprio per questo il modo di comunicare conta quanto il calcolo: dire che il fungo «resterà» o «sparirà» nasconde l'incertezza, mentre dire che il valore stimato sta proprio sulla soglia, e che con l'umidità ridotta se ne allontana, permette a tutti di partecipare alla scelta.

L'assemblea approva la riapertura di due serre, con l'umidità ridotta e un controllo del fungo a ogni stagione.

## Che cosa resta {#bilancio}

Il modello del fungo mostra che una decisione presa vicino a una soglia è mal condizionata, e che la scelta più solida spesso modifica il problema invece di affinare il calcolo. I casi di Vancouver e di Dhahran mostrano che errori minuscoli, ripetuti milioni di volte, possono avere conseguenze economiche e umane gravi. Una comunità che si affida ai calcoli ha bisogno di incertezze dichiarate, di programmi controllabili e di una comunicazione che permetta a tutti di capire su quali basi si decide.

## Domande di controllo {#controllo}

::: esercizio L'equilibrio dell'infezione [base]
Con $R=1{,}25$, su quale frazione di piante infette si stabilizza il modello?
>>> soluzione
$1-1/1{,}25=0{,}2$: il 20 per cento delle piante.
:::

::: esercizio La misura contro l'umidità [base]
Se ridurre l'umidità abbassa $R$ del 30 per cento, quale valore massimo di $R$ prima della misura garantisce l'estinzione del fungo?
>>> soluzione
Serve $0{,}7\,R<1$, cioè $R<1/0{,}7\approx1{,}43$.
:::

::: esercizio L'errore dell'orologio [medio]
Un decimo memorizzato con un errore di $9{,}5\cdot10^{-8}$ viene moltiplicato per il numero di decimi di secondo trascorsi in 100 ore. Quale errore si accumula?
>>> soluzione
In 100 ore ci sono $100\cdot3600\cdot10=3{,}6\cdot10^6$ decimi di secondo, e l'errore vale $3{,}6\cdot10^6\cdot9{,}5\cdot10^{-8}\approx0{,}34$ secondi.
:::

::: esercizio Un indice troncato [medio]
Un indice viene troncato alla terza cifra decimale dopo ogni aggiornamento, perdendo in media mezzo millesimo ogni volta. Con 2000 aggiornamenti al giorno, quanto perde in 20 giorni di contrattazione?
>>> soluzione
$0{,}0005\cdot2000\cdot20=20$ punti, senza che nessun aggiornamento singolo abbia sbagliato di più di un millesimo.
:::
