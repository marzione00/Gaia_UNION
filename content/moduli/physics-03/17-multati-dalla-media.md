---
id: m17
titolo: Multati dalla velocità media
sottotitolo: La colonia discute se controllare la velocità sulla pista del ghiaccio con due portali e un cronometro, come fanno da vent'anni molte autostrade terrestri
tipo: societa
livello: approfondisci
minuti: 40
luogo: sito:stazione
concetti: velocità media; velocità istantanea; unità di velocità e conversioni; moto rettilineo uniforme; modelli e dominio di validità; limite e derivata
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafo «Velocità: quanto rapidamente cambia la posizione»; Autostrade per l'Italia e Polizia di Stato, materiali informativi sul sistema SICVe; Corte d'appello di Roma, sentenza del 10 aprile 2018 sul brevetto del sistema, e Corte di cassazione, sentenza 21405 del 14 agosto 2019; la discussione nella colonia è di fantasia
c-tt: 2000/(130/3.6)
c-er: 100*0.1/tt
c-vl: 130/0.95
c-tp: 2000/(45/3.6)
---
## La pista del ghiaccio {#pista}

La pista che collega {{colonia}} alla stazione meteorologica corre per alcuni chilometri su un tratto di ghiaccio piano e liscio. È la tentazione di ogni autista: dopo le piste tortuose fra i seracchi, il rettilineo invita ad accelerare. In un anno ci sono stati tre incidenti, uno con un ferito, tutti per velocità eccessiva su ghiaccio vivo, dove i freni servono poco. Il limite sulla pista è di 40 km/h, ma nessuno lo controlla.

Il consiglio della colonia discute una proposta del responsabile della stazione: installare due portali, a 2 km di distanza l'uno dall'altro, che riconoscano ogni rover al passaggio e registrino l'ora esatta. Dividendo la distanza fra i portali per il tempo impiegato, un calcolatore otterrebbe la velocità media di ogni rover sul tratto. Chi superasse il limite riceverebbe un avviso, e alla terza volta una sospensione della patente di guida della colonia. La proposta divide l'assemblea, e il dibattito tocca questioni di fisica, di metrologia e di convivenza.

## Come funziona sulla Terra {#terra}

L'idea non è nuova. In Italia il sistema chiamato SICVe, noto come Tutor, fu introdotto da Autostrade per l'Italia alla fine del 2005. Portali posti all'inizio e alla fine di un tratto di autostrada leggono le targhe dei veicoli e registrano l'istante del passaggio; la velocità media sul tratto si ottiene dividendo la lunghezza del tratto per l'intervallo fra i due passaggi. Sistemi simili sono in uso dall'inizio degli anni Duemila nel Regno Unito e in diversi altri paesi europei.

A un controllo della velocità istantanea, fatto con un autovelox in un punto, il sistema aggiunge una proprietà importante: misura il comportamento su chilometri di strada. Un autista può frenare davanti a un autovelox e accelerare subito dopo; per ridurre la velocità media su un tratto deve invece andare piano per tutto il tratto. Il gestore e la Polizia hanno attribuito al sistema una forte riduzione delle velocità e degli incidenti mortali nei tratti controllati.

Il sistema ha avuto anche una storia giudiziaria. Il 10 aprile 2018 la Corte d'appello di Roma stabilì che il Tutor violava il brevetto di una piccola azienda toscana, che aveva brevettato un sistema di controllo della velocità media alla fine degli anni Novanta, e ne ordinò la rimozione. Il gestore lo sostituì con una versione diversa, che riconosce i veicoli con un metodo differente. Nell'agosto del 2019 la Corte di cassazione annullò quella sentenza, rinviò la causa a un nuovo giudizio, e i dispositivi spenti furono riaccesi. La vicenda mostra che anche una misura semplice come una velocità media, una volta diventata uno strumento pubblico, coinvolge diritti, interessi e tribunali.

## Che cosa dice la fisica {#fisica}

Il primo intervento in assemblea è di Noah Brandt, invitato come rappresentante della scuola. Un rover può superare il limite per qualche secondo e avere comunque una velocità media inferiore al limite: il sistema lo lascerebbe passare. Il contrario, invece, è impossibile. Se la velocità media sul tratto supera i 40 km/h, il rover deve aver superato i 40 km/h almeno in un istante. Per un moto continuo è una conseguenza di un teorema dell'analisi, il teorema del valor medio di Lagrange: la velocità media su un intervallo è uguale alla velocità istantanea in almeno un istante dell'intervallo. Una multa basata sulla velocità media è quindi sempre giustificata dal punto di vista fisico, anche se non dice dove e quando l'eccesso è avvenuto.

## Che cosa dice la metrologia {#metrologia}

Il secondo intervento è di Mirela Popescu, che conosce bene gli strumenti di misura. La velocità media dipende da due grandezze, la distanza fra i portali e l'intervallo di tempo, e ciascuna ha la sua incertezza.

Il tempo richiede che i due portali abbiano orologi sincronizzati. Su un'autostrada terrestre, a 130 km/h, un tratto di 2 km si percorre in circa {{tt|1}} secondi; un errore di sincronizzazione di un decimo di secondo produrrebbe un errore di circa lo {{er|2}} per cento sulla velocità. È poco, ma va garantito con un riferimento di tempo comune e con verifiche periodiche, come la colonia ha imparato con i suoi orologi.

La distanza è più delicata. Un rover che percorre una curva all'interno fa meno strada di uno che la percorre all'esterno. Per essere equo, il sistema deve usare la distanza più breve possibile fra i portali: in questo modo l'errore va sempre a favore dell'autista. Inoltre il limite di velocità deve essere lo stesso lungo tutto il tratto, altrimenti la velocità media non si può confrontare con un unico limite.

Infine, come ogni strumento per le sanzioni, il sistema applica una tolleranza. Sulle autostrade italiane la velocità misurata viene ridotta del 5 per cento, con un minimo di 5 km/h, e la sanzione scatta soltanto se il valore ridotto supera il limite. Con un limite di 130 km/h la sanzione scatta oltre circa {{vl|1}} km/h. Con il limite di 40 km/h della pista, il 5 per cento vale soltanto 2 km/h, e si applica il minimo di 5 km/h: l'avviso partirebbe oltre i 45 km/h, cioè per un rover che percorre i 2 km in meno di {{tp|0}} secondi.

## Che cosa dice la convivenza {#convivenza}

Il terzo gruppo di interventi riguarda le persone. Alcuni coloni temono di essere osservati: i portali registrerebbero chi passa e quando, e quei dati potrebbero servire ad altro, per esempio a ricostruire gli spostamenti di qualcuno. Altri ricordano che in una colonia di poche centinaia di persone un incidente grave ricade su tutti, perché i feriti occupano l'ambulatorio e i rover distrutti mancano a tutti. Qualcuno osserva che un limite non controllato diventa un consiglio, e un consiglio ignorato non protegge nessuno.

La discussione converge su alcune condizioni. I dati dei passaggi vanno cancellati dopo ventiquattro ore, a meno che non abbiano prodotto un avviso; il sistema deve essere tarato dall'ufficio di metrologia e verificato ogni mese; la sua presenza va segnalata con cartelli, perché lo scopo è far rallentare, più che punire; e ogni avviso deve riportare la distanza, i due istanti di passaggio, la velocità calcolata e la tolleranza applicata, in modo che chiunque possa rifare il conto.

## La decisione {#decisione}

L'assemblea approva la proposta con queste condizioni, per un periodo di prova di un anno del pianeta. Alla fine dell'anno il consiglio esaminerà il numero di avvisi, le velocità medie registrate e gli incidenti, e deciderà se mantenere il sistema. Noah, intanto, propone alla scuola un progetto: misurare con il suo filmato la velocità istantanea dei rover in un punto del tratto, e confrontarla con la velocità media dei portali, per vedere quanto gli autisti accelerano e frenano lungo il rettilineo.

## Domande di controllo {#controllo}

::: esercizio Un rover sotto esame [medio]
Un rover passa dal primo portale alle 10.14.06 e dal secondo alle 10.16.36. La distanza fra i portali è di 2,000 km. Riceve un avviso, con il limite di 40 km/h e la tolleranza minima di 5 km/h?
>>> soluzione
L'intervallo vale 150 s, e la velocità media vale $2000/150 \approx 13{,}3$ m/s, cioè 48 km/h. Ridotta di 5 km/h diventa 43 km/h, superiore al limite: l'avviso parte.
:::

::: esercizio Il teorema del valor medio [avanzato]
Un rover percorre i 2 km a 60 km/h per il primo chilometro e a 30 km/h per il secondo. Calcola la velocità media. In quale tratto ha superato il limite, e quale velocità istantanea uguale alla media ha certamente avuto, se la sua velocità è cambiata con continuità?
>>> soluzione
I tempi sono 1 minuto e 2 minuti, per un totale di 3 minuti: la velocità media vale 40 km/h, proprio al limite, e il sistema non invia avvisi. Il rover ha superato il limite nel primo chilometro. Passando con continuità da 60 a 30 km/h, ha avuto in almeno un istante una velocità di 40 km/h, uguale alla media.
:::
