---
id: m16
titolo: Di chi è il cielo
sottotitolo: Nella mensa della miniera Oraca, la proposta di una costellazione di satelliti per la miniera apre un'assemblea su chi possa occupare le orbite, sul numero limitato di posti in orbita sincrona e sui detriti, che su un pianeta senz'aria restano in orbita per sempre
tipo: societa
livello: approfondisci
minuti: 35
luogo: sito:miniera
concetti: orbita sincrona; orbite basse; periodo orbitale; perturbazioni e problema dei tre corpi; velocità orbitale circolare; energia di un'orbita circolare
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafo «Satelliti artificiali e missioni spaziali»; Trattato sui principi che regolano le attività degli Stati nell'esplorazione e nell'utilizzazione dello spazio extra-atmosferico (1967); D. J. Kessler, B. G. Cour-Palais, «Collision Frequency of Artificial Satellites», Journal of Geophysical Research 83 (1978); G. Hardin, «The Tragedy of the Commons», Science 162 (1968); l'assemblea è di fantasia
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-cs: round(2*pi*(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1e6)*1000
c-ds: 2*pi*(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000/180
c-v8: sqrt(g*(R*1000)^2/((R+800)*1000))/1000
c-vr: sqrt(2)*sqrt(g*(R*1000)^2/((R+800)*1000))/1000
c-ek: 0.5*0.01*(sqrt(g*(R*1000)^2/((R+800)*1000)))^2/1000
---
## La proposta {#proposta}

La miniera Oraca è la più grande impresa della colonia: un estrattore che scava un giacimento di metalli a cielo aperto, moduli abitativi schermati contro i meteoriti, un piccolo reattore, file di radiatori e campi di pannelli solari. Vi lavorano a turni alcune decine di persone. Una sera la direzione della miniera convoca un'assemblea nella mensa e presenta un progetto: una costellazione di quaranta satelliti a 800 km di quota, per controllare i veicoli in superficie e comunicare con le squadre sui fronti di scavo più lontani. La miniera pagherebbe tutto.

Sigrid Holm, controllora di volo della base, è invitata a parlare. Comincia con una domanda che nessuno in sala si era posto: di chi sono le orbite?

## La risposta della Terra {#terra}

Sulla Terra la domanda ha una risposta giuridica dal 1967. Il Trattato sullo spazio extra-atmosferico, firmato quell'anno e oggi ratificato da più di cento Stati, stabilisce che lo spazio è libero per l'esplorazione e l'uso da parte di tutti, e che nessuno Stato può appropriarsene con una rivendicazione di sovranità, con l'uso o con l'occupazione. Un'orbita, in questo senso, appartiene a tutti e a nessuno.

La regola sembrava semplice, finché l'orbita sincrona non si rivelò una risorsa limitata. Nel 1976, con la dichiarazione di Bogotá, otto paesi attraversati dall'equatore rivendicarono la sovranità sui tratti dell'orbita geostazionaria sopra il proprio territorio, sostenendo che quell'orbita dipende dalla gravità della Terra e quindi è una risorsa naturale come le altre. La rivendicazione fu respinta dagli altri Stati e non ebbe seguito. Sollevò però un problema reale: chi arriva per primo occupa i posti migliori, e i paesi che sarebbero arrivati dopo rischiavano di trovarli pieni. Oggi le posizioni in orbita geostazionaria e le frequenze radio sono coordinate dall'Unione internazionale delle telecomunicazioni, che ha introdotto piani per garantire a ogni paese almeno una posizione.

## Quanti posti ci sono {#posti}

L'orbita sincrona è un anello: tutti i satelliti fermi nel cielo stanno sullo stesso cerchio, sopra l'equatore, a circa {{rs|0}} km dal centro del pianeta. Il cerchio è lungo circa {{cs|0}} km, una distanza che sembra enorme. Ma due satelliti sincroni troppo vicini interferiscono: le antenne a terra, puntate verso uno, ricevono anche il segnale dell'altro. Sulla Terra la distanza angolare minima fra due satelliti che usano le stesse frequenze è di circa due gradi. Con lo stesso criterio, sull'anello sincrono del pianeta entrano 180 satelliti, distanziati di circa {{ds|0}} km l'uno dall'altro. E poiché i posti sopra le longitudini abitate valgono più degli altri, i posti davvero utili sono ancora meno.

Per la colonia, che oggi usa un solo satellite sincrono, il problema sembra lontano. Sigrid ricorda che anche la Terra lo pensava, nel 1965, quando i satelliti geostazionari erano una manciata.

## I detriti che non cadono {#detriti}

Poi Sigrid passa al punto che le sta più a cuore. Sulla Terra i satelliti bassi, sotto qualche centinaio di chilometri, rientrano in atmosfera in pochi anni, frenati dagli strati più alti dell'aria; i loro frammenti bruciano. Il pianeta della colonia è privo di atmosfera, e nulla frena un oggetto in orbita bassa. Un satellite spento a 800 km di quota resta lì, alla velocità di circa {{v8|2}} km/s, fino a quando una perturbazione delle lune non lo porta a schiantarsi al suolo o una collisione non lo frantuma.

Nel 1978 Donald Kessler e Burton Cour-Palais, due ricercatori della NASA, mostrarono che, oltre una certa densità di oggetti in un intervallo di quote, le collisioni fra detriti producono nuovi frammenti più in fretta di quanto i vecchi rientrino, e la popolazione cresce da sola. Il 10 febbraio 2009 il satellite per telecomunicazioni Iridium 33 e il satellite militare russo dismesso Kosmos 2251 si scontrarono a circa 790 km sopra la Siberia, producendo migliaia di frammenti. Sulla Terra la resistenza dell'aria, lentamente, ripulisce le orbite basse; sul pianeta della colonia l'unico spazzino sarebbe il tempo, su scale di millenni.

Un frammento di un centimetro, pochi grammi, è già pericoloso. Alla velocità orbitale, un oggetto di 10 grammi ha un'energia cinetica di circa {{ek|0}} kilojoule, e in una collisione con un satellite che viaggia su un'altra orbita la velocità relativa può essere paragonabile alla velocità orbitale stessa. A questi detriti artificiali si aggiungono quelli naturali: gli sciami di meteoriti che attraversano il sistema del pianeta.

## Le regole della Terra {#regole}

Sulla Terra le regole per i detriti sono nate tardi, e in gran parte come raccomandazioni. Dal 2002 le linee guida del comitato che coordina le agenzie spaziali sui detriti chiedono di liberare le orbite basse entro venticinque anni dalla fine della missione, lasciando che l'aria faccia rientrare il satellite o abbassandone l'orbita con un'ultima accensione. Per i satelliti geostazionari, che nessuna atmosfera può frenare, la regola è diversa: alla fine della missione il satellite usa il propellente residuo per salire di circa 300 km sopra l'anello, su un'orbita detta di parcheggio, dove non intralcia nessuno. Nel 2022 l'autorità statunitense per le comunicazioni ha ridotto a cinque anni il termine per i satelliti bassi che autorizza, perché le costellazioni di migliaia di satelliti avevano reso troppo lungo l'intervallo dei venticinque.

Sigrid osserva che sul pianeta della colonia nessuna di queste regole funziona senza modifiche. In mancanza di un'atmosfera, la regola dei venticinque anni si riduce a quella dei satelliti geostazionari: ogni oggetto, a qualunque quota, deve togliersi di mezzo con le proprie forze, e il propellente per farlo va riservato fin dal lancio.

## L'assemblea {#assemblea}

La discussione dura fino a tarda sera. I minatori sostengono che la costellazione salverebbe vite sui fronti di scavo lontani, e hanno ragione. Rui Carvalho, pilota della navetta, ricorda che ogni nuovo satellite basso è un ostacolo in più sulla rotta della navetta verso la stazione orbitale. Un rappresentante delle serre chiede se la colonia debba riservare una parte delle orbite per gli insediamenti futuri, che oggi non hanno voce.

Sigrid riassume il problema con un'espressione resa celebre da un articolo dell'ecologo Garrett Hardin nel 1968, la tragedia dei beni comuni: quando una risorsa è di tutti e nessuno paga per usarla, ciascuno ha interesse a usarne di più, e la somma delle scelte individuali la esaurisce. Le orbite basse di un pianeta senz'aria sono un bene comune particolarmente fragile, perché un danno, una volta prodotto, resta per secoli.

L'assemblea approva il progetto con tre condizioni. Ogni satellite dovrà avere propellente sufficiente per abbandonare le orbite basse alla fine della missione, spostandosi su un'orbita di parcheggio lontana dalle rotte della navetta oppure verso il suolo, in una zona disabitata. Le orbite saranno assegnate da un registro tenuto dalla base, aperto a tutti gli insediamenti. E metà dei posti sull'anello sincrono resterà libera per chi verrà dopo.

## Domande di controllo {#controllo}

::: esercizio La velocità relativa [medio]
Due satelliti percorrono orbite circolari alla stessa quota, con velocità $v$, su piani che si incrociano ad angolo retto. Quanto vale la loro velocità relativa nel punto di incrocio?
>>> soluzione
Le due velocità sono perpendicolari e uguali in modulo, e la velocità relativa vale $v\sqrt{2}$: per $v = {{v8|2}}$ km/s, circa {{vr|1}} km/s, più di dieci chilometri al secondo.
:::

::: esercizio Un argomento per la dichiarazione di Bogotá [avanzato]
I firmatari della dichiarazione di Bogotá sostenevano che l'orbita geostazionaria è una risorsa naturale legata alla gravità della Terra. Quale argomento fisico si può opporre, e quale invece lo sostiene?
>>> soluzione
A favore: l'orbita esiste per la massa e la rotazione della Terra, ed è un oggetto fisico definito, come un giacimento. Contro: un satellite geostazionario è fermo rispetto al suolo grazie alla rotazione di tutto il pianeta, e il suo legame con il territorio sottostante è una conseguenza della geometria, uguale per tutte le longitudini; inoltre le perturbazioni lo spingono a derivare lungo l'anello, oltre i confini di qualsiasi tratto assegnato.
:::
