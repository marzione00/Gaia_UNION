---
id: m11
titolo: Come nacquero i vettori
sottotitolo: Da Stevin al ponte di Dublino, dalle lezioni di Gibbs alla polemica sui quaternioni, fino al computer di bordo della vecchia sonda
tipo: scoperta
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: grandezze scalari e grandezze vettoriali; somma e differenza di vettori; prodotto scalare; prodotto vettoriale; cambio di assi e rotazioni; equilibrio di forze
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafo «Come si è formato il linguaggio vettoriale»; M. J. Crowe, A History of Vector Analysis (1967); S. Stevin, De Beghinselen der Weeghconst (1586); I. Newton, Philosophiae Naturalis Principia Mathematica (1687), corollario I alle leggi del moto; E. B. Wilson, Vector Analysis, founded upon the lectures of J. Willard Gibbs (1901)
---
## Una scatola nera nella sabbia {#sonda}

La sonda arrivata su {{pianeta}} prima di ogni equipaggio giace ancora nella pianura, con le zampe di atterraggio piegate e un pannello solare strappato dal vento. I tecnici della colonia ne hanno recuperato il computer di bordo, e Kwame Mensah, che si diletta di vecchi programmi, ne ha studiato il codice di controllo dell'assetto, cioè la parte che sapeva come era orientata la sonda nello spazio. Con sorpresa ha trovato che l'orientamento era memorizzato con quattro numeri, invece dei tre angoli che si aspettava, e che quei quattro numeri si moltiplicavano secondo regole strane, in cui l'ordine dei fattori cambiava il risultato. Erano quaternioni, e la loro storia è anche la storia del modo in cui i fisici impararono a calcolare con i vettori.

## Prima della parola {#prima}

L'idea che alcune grandezze si compongano come frecce è molto più antica della parola vettore. Nel 1586 l'ingegnere fiammingo Simon Stevin studiò l'equilibrio di una catena chiusa appoggiata su due piani inclinati di pendenza diversa. Se la catena si muovesse da sola, ragionò, continuerebbe a muoversi per sempre, perché la sua forma resterebbe la stessa; il moto perpetuo è impossibile, quindi la catena sta in equilibrio. Da questo argomento ricavò come si scompone il peso lungo un piano inclinato, e usò costruzioni equivalenti al parallelogramma delle forze. Un secolo dopo, nel 1687, Newton enunciò nei Principia, come primo corollario delle leggi del moto, che due forze agenti insieme su un corpo producono lo stesso effetto della diagonale del parallelogramma costruito su di esse.

Per tutto il Settecento e gran parte dell'Ottocento, però, i fisici calcolarono con le componenti, scrivendo tre equazioni separate per le tre direzioni dello spazio. Mancava un'algebra che trattasse la freccia come un oggetto unico.

## Un ponte a Dublino {#hamilton}

La spinta venne dai numeri complessi. Fra il 1797 e il 1806 il cartografo norvegese-danese Caspar Wessel e lo svizzero Jean-Robert Argand mostrarono, indipendentemente, che un numero complesso si può rappresentare come un punto del piano, e che la somma di due numeri complessi corrisponde alla somma di due frecce. Ancora più notevole, moltiplicare per un numero complesso di modulo uno equivale a ruotare la freccia. Il piano aveva così un'algebra completa, con somme, prodotti e divisioni.

L'irlandese William Rowan Hamilton cercò per anni l'analogo per lo spazio a tre dimensioni, con numeri formati da tre parti. Non lo trovò, perché con tre parti è impossibile costruire un'algebra con divisione che si comporti come quella dei complessi; la soluzione richiedeva quattro parti. Secondo il suo racconto, il 16 ottobre 1843, mentre camminava con la moglie lungo il Royal Canal di Dublino, intuì le regole e le incise con un coltello sulla pietra del ponte di Brougham:

$$ i^2 = j^2 = k^2 = ijk = -1 . $$

Un quaternione ha una parte reale e tre parti immaginarie lungo $i$, $j$, $k$. Hamilton chiamò la prima parte scalare e le altre tre, insieme, vettore: le due parole entrarono nell'uso proprio con i suoi lavori degli anni Quaranta. Le regole di Hamilton hanno una conseguenza che allora sembrò scandalosa: $ij = k$, mentre $ji = -k$. Il prodotto di due quaternioni dipende dall'ordine dei fattori. È la stessa proprietà delle rotazioni nello spazio, che il primo capitolo di questo pianeta mostrava con un libro, ed è la ragione per cui la sonda usava i quaternioni per descrivere il proprio orientamento.

## Un maestro di scuola a Stettino {#grassmann}

Nel 1844, un anno dopo la scoperta di Hamilton, il tedesco Hermann Grassmann, insegnante di liceo a Stettino, pubblicò un'opera intitolata Die lineale Ausdehnungslehre, la teoria lineare dell'estensione. Vi costruiva un'algebra di grandezze dotate di direzione in un numero qualunque di dimensioni, con prodotti che oggi riconosciamo come antenati del prodotto scalare e del prodotto vettoriale. Il libro era scritto in uno stile filosofico e astratto, e quasi nessuno lo lesse. Grassmann non ottenne mai una cattedra universitaria di matematica e si dedicò in seguito allo studio del sanscrito, in cui divenne un'autorità. Le sue idee furono riconosciute soltanto alla fine del secolo, e oggi sono alla base dell'algebra lineare.

## Due fisici tagliano i quaternioni {#gibbs}

Negli anni Sessanta e Settanta dell'Ottocento i quaternioni trovarono un difensore appassionato nello scozzese Peter Guthrie Tait. James Clerk Maxwell, nel suo trattato sull'elettricità e il magnetismo del 1873, ne usò alcune idee, distinguendo con cura la parte scalare e la parte vettoriale delle grandezze. Proprio leggendo Maxwell, due fisici, uno per parte dell'oceano, giunsero alla stessa conclusione: per la fisica il quaternione intero era superfluo. Bastavano i vettori, con due prodotti distinti.

L'americano Josiah Willard Gibbs, professore a Yale, stampò privatamente per i suoi studenti, nel 1881 e nel 1884, un opuscolo intitolato Elements of Vector Analysis. Vi definiva il prodotto scalare, il prodotto vettoriale e gli operatori differenziali che oggi si usano in elettromagnetismo. L'inglese Oliver Heaviside, autodidatta e ingegnere del telegrafo, arrivò a un sistema quasi identico, che usò per riscrivere le equazioni di Maxwell nella forma compatta in cui le studiano oggi gli studenti. Il prodotto scalare nasce, in sostanza, dalla parte scalare del prodotto di due quaternioni puri, cambiata di segno; il prodotto vettoriale dalla sua parte vettoriale.

Fra il 1890 e il 1894 la rivista Nature ospitò una polemica vivace. Tait accusava i nuovi sistemi di essere ibridi mostruosi; Gibbs e Heaviside rispondevano che i quaternioni costringevano i fisici a portarsi dietro un numero inutile e a lavorare con quadrati di vettori negativi. La partita la decisero gli studenti. Nel 1901 Edwin Bidwell Wilson pubblicò un manuale basato sulle lezioni di Gibbs, chiaro e pieno di esempi, che diffuse il nuovo linguaggio nelle università. Nel giro di una generazione i vettori di Gibbs e Heaviside divennero la lingua comune della fisica, e i quaternioni scomparvero dai corsi.

## Il ritorno dei quaternioni {#ritorno}

I quaternioni tornarono un secolo dopo per una ragione pratica. Per descrivere l'orientamento di un corpo rigido si possono usare tre angoli, come fanno i piloti con rollio, beccheggio e imbardata; queste descrizioni hanno però orientamenti singolari, in cui due angoli diventano equivalenti e il calcolo perde un grado di libertà. I quaternioni di modulo uno descrivono ogni rotazione senza singolarità, si combinano con una sola moltiplicazione e si correggono facilmente dagli errori di arrotondamento. Per questo li usano i computer di controllo dell'assetto dei veicoli spaziali, i sistemi di navigazione dei droni e i programmi di grafica tridimensionale. Il computer della sonda faceva esattamente questo: a ogni lettura dei giroscopi moltiplicava il quaternione dell'orientamento per un quaternione che rappresentava la piccola rotazione appena misurata.

## Che cosa insegna la storia {#insegna}

La storia dei vettori mostra che un linguaggio matematico si afferma quando risolve i problemi di chi lo usa. Le frecce di Stevin e Newton descrivevano bene l'equilibrio e la composizione delle forze; l'algebra di Hamilton e quella di Grassmann erano più generali e più eleganti, ma troppo pesanti per il lavoro quotidiano dei fisici; i vettori di Gibbs e Heaviside offrivano il minimo necessario, e vinsero. I quaternioni, abbandonati, sono tornati quando un nuovo problema, la rotazione calcolata da un computer, ne ha richiesto le proprietà particolari. Nessuna delle notazioni era sbagliata: ciascuna rispondeva a una domanda diversa.

## Domande di controllo {#controllo}

::: esercizio L'ordine dei fattori [medio]
Con le regole di Hamilton, $ij = k$, $jk = i$ e $ki = j$, mentre invertendo l'ordine il segno cambia. Calcola $(i + j)\,k$ e $k\,(i + j)$ e confrontali.
>>> soluzione
$(i + j)k = ik + jk = -j + i$, mentre $k(i + j) = ki + kj = j - i$. I due prodotti sono opposti: il prodotto dei quaternioni dipende dall'ordine, come il prodotto vettoriale, per cui $\vec a \times \vec b = -\vec b \times \vec a$.
:::

::: esercizio La catena di Stevin [avanzato]
Una catena omogenea poggia su due piani inclinati che formano un triangolo con l'orizzontale, con lati di lunghezza $L_1$ e $L_2$ e angoli $\theta_1$ e $\theta_2$ alla base, e la stessa altezza $h$. Mostra che le componenti del peso lungo i due piani dei tratti di catena appoggiati si equilibrano.
>>> soluzione
Con densità lineare $\lambda$, il tratto sul primo piano ha peso $\lambda L_1 g$ e componente lungo il piano $\lambda L_1 g\sin\theta_1 = \lambda g h$, perché $L_1\sin\theta_1 = h$. Lo stesso vale per il secondo tratto: $\lambda L_2 g\sin\theta_2 = \lambda g h$. Le due componenti sono uguali e opposte lungo la catena, che resta in equilibrio.
:::
