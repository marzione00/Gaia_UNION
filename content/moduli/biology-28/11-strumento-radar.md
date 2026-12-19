---
id: m11
titolo: Il radar che sonda il ghiaccio
sottotitolo: Come si misura lo spessore di una crosta senza perforarla
tipo: strumento
livello: applica
minuti: 55
luogo: sito:sonda
concetti: crosta di ghiaccio; salamoia; conducibilità elettrica dell'acqua salata
fonti: registro del ghiaccio di {{colonia}}, manuale dello strumento; Libro della galassia, capitolo «Europa e gli oceani sotto il ghiaccio», sezione Le missioni
c-albp: 100*albedo
---

La sonda ferma sul pianoro porta una copia di prova del radar a penetrazione, e il programma la usa sulle calotte locali dove la trivella fornisce il valore vero.

## Il principio {#principio}

| Passo | Contenuto |
|---|---|
| emissione | impulso elettromagnetico verso il basso |
| propagazione nel ghiaccio | velocità di circa 168 metri al microsecondo |
| riflessione | a ogni interfaccia con proprietà elettriche diverse |
| ricezione | eco, con il tempo di andata e ritorno |
| calcolo | profondità dalla metà del tempo per la velocità |

La seconda riga è la grandezza che va conosciuta per convertire tempi in profondità, e nel ghiaccio puro vale circa 168 metri al microsecondo contro i 300 nel vuoto.

| Interfaccia | Contrasto elettrico | Intensità dell'eco |
|---|---|---|
| superficie | aria e ghiaccio | forte |
| strati nevosi | piccole differenze di densità | debole |
| sacche di salamoia | ghiaccio e acqua salata | forte |
| base del ghiaccio su acqua | ghiaccio e acqua | molto forte |
| base del ghiaccio su roccia | ghiaccio e roccia | media |

Le ultime due righe hanno intensità diverse, e questa differenza permette di distinguere un lago subglaciale da un contatto con la roccia.

## I limiti {#limiti}

| Limite | Contenuto |
|---|---|
| attenuazione nel ghiaccio | cresce con la temperatura e con il contenuto di sali |
| profondità massima | dipende dall'attenuazione |
| ghiaccio caldo | fortemente attenuante |
| salamoia diffusa | assorbe, oscura ciò che sta sotto |

La quarta riga è il problema principale su Europa, dove la crosta potrebbe contenere salamoia a molte profondità.

| Grandezza | Ghiaccio freddo e puro | Ghiaccio caldo o salato |
|---|---|---|
| attenuazione | pochi decibel al chilometro | decine |
| profondità massima sondabile | molti chilometri | poche centinaia di metri |
| probabilità di vedere la base | elevata | bassa |

L'ultima riga è la ragione per cui il radar di Europa Clipper potrebbe non raggiungere la base della crosta, e il capitolo sui limiti lo discute.

## Il confronto con la trivella {#trivella}

| Punto | Spessore dalla trivella | Dal radar | Differenza |
|---|---|---|---|
| primo | 6 105 metri | 6 080 | 25 |
| secondo | 5 400 | 5 355 | 45 |
| terzo | 4 900 | 4 870 | 30 |
| quarto | 1 900 | 1 915 | meno 15 |
| quinto | 2 050 | 2 035 | 15 |

Le differenze restano sotto i cinquanta metri, e il manuale annota che derivano dall'incertezza sulla velocità di propagazione invece che dalla misura dei tempi.

| Fonte di errore | Contributo |
|---|---|
| velocità di propagazione | 30 metri su 6 chilometri |
| misura del tempo | 2 metri |
| rugosità dell'interfaccia | 15 metri |
| somma in quadratura | 34 metri |

L'ultima riga concorda con le differenze osservate, e il manuale la riporta come verifica interna del metodo.

## Che cosa cercherà Europa Clipper {#clipper}

| Bersaglio | Strumento | Grandezza |
|---|---|---|
| base del ghiaccio | radar REASON | spessore della crosta |
| sacche d'acqua nella crosta | radar REASON | posizione e dimensione |
| spessore e salinità dell'oceano | magnetometro a più frequenze | conducibilità per profondità |
| composizione del materiale espulso | spettrometri MASPEX e SUDA | gas e granelli |

La terza riga è il metodo che rompe la degenerazione fra spessore e salinità, e il capitolo sulle prove ne descrive il principio.

## Le frequenze e la risoluzione {#frequenze}

| Frequenza | Risoluzione verticale | Profondità sondabile |
|---|---|---|
| 9 megahertz | circa 10 metri | molti chilometri |
| 60 megahertz | circa 1 metro | poche centinaia di metri |

La prima riga serve a cercare la base della crosta, la seconda a mappare gli strati superficiali, e il radar REASON di Europa Clipper lavora a entrambe.

| Grandezza | Bassa frequenza | Alta frequenza |
|---|---|---|
| lunghezza d'onda nel ghiaccio | circa 19 metri | circa 2,8 |
| attenuazione | minore | maggiore |
| bersaglio | interfaccia profonda | strati e sacche superficiali |

La prima riga spiega la differenza di risoluzione, perché nessun radar distingue strutture molto più piccole della propria lunghezza d'onda.

## La verifica sulle calotte locali {#verifica}

| Prova | Risultato |
|---|---|
| profilo su ghiaccio freddo e puro | base visibile fino a 6,1 chilometri |
| profilo su ghiaccio con sacche di salamoia | base non visibile oltre 1,4 chilometri |
| profilo su ghiaccio temperato ai margini | base visibile fino a 2,1 chilometri |

La seconda riga è la verifica diretta del problema atteso su Europa, e il manuale la riporta come prova che un risultato negativo non significa assenza di interfaccia.

| Grandezza | Ghiaccio puro | Con salamoia |
|---|---|---|
| attenuazione misurata | 4 decibel al chilometro | 31 |
| profondità massima raggiunta | 6,1 chilometri | 1,4 |
| rapporto | non applicabile | 0,23 |

L'ultima riga mostra una riduzione di oltre quattro volte, e il manuale annota che il rapporto fra le attenuazioni, circa otto, produce un rapporto diverso sulle profondità perché il segnale cala in modo esponenziale.

## Il confronto con la sismica {#sismica}

| Metodo | Grandezza fisica | Sensibilità alla salamoia |
|---|---|---|
| radar | contrasto di proprietà elettriche | elevata, la salamoia assorbe |
| sismica a riflessione | contrasto di impedenza acustica | bassa |
| gravimetria | contrasto di densità | nessuna |

La seconda riga è il metodo che il programma usa dove il radar si ferma, e il capitolo sui limiti delle missioni ne discute l'applicabilità a Europa.

| Grandezza | Radar | Sismica |
|---|---|---|
| incertezza sullo spessore | 40 metri | 25 |
| profondità massima in ghiaccio puro | oltre 6 chilometri | oltre 6 |
| profondità massima in ghiaccio salato | 1,4 chilometri | oltre 6 |
| requisito operativo | strumento in volo oppure a terra | contatto con la superficie |

L'ultima riga è il motivo per cui la sismica non entra nei progetti orbitali, perché richiede sorgenti e ricevitori appoggiati al ghiaccio.

## L'interpretazione dei profili {#profili}

| Caratteristica del profilo | Interpretazione |
|---|---|
| eco forte, piatta, continua | interfaccia con acqua |
| eco media, irregolare | contatto con roccia |
| echi multipli ravvicinati | strati nevosi |
| eco forte isolata a media profondità | sacca di salamoia |
| nessuna eco oltre una certa quota | attenuazione, oppure crosta più spessa della portata |

L'ultima riga è l'esito ambiguo che il capitolo sui limiti riprende, e il manuale prescrive di riportarla come tale invece di dedurne uno spessore.

| Profilo locale | Esito | Verificato dalla trivella |
|---|---|---|
| settore occidentale | eco forte a 6 080 metri | sì, acqua a 6 105 |
| settore centrale | nessuna eco profonda | sì, salamoia diffusa |
| margine orientale | eco media a 2 035 metri | sì, roccia a 2 050 |

Le tre righe mostrano che le tre interpretazioni sono state verificate ciascuna almeno una volta, e il manuale le riporta come base della propria affidabilità.

## La pianificazione di una campagna {#campagna}

| Passo | Operazione |
|---|---|
| 1 | scegliere le tracce in modo da attraversare strutture note |
| 2 | ripetere almeno una traccia su un punto perforato |
| 3 | lavorare a due frequenze su ogni traccia |
| 4 | registrare la quota e la posizione con precisione metrica |
| 5 | ripetere le tracce dubbie in condizioni diverse |

Il secondo passo è quello che rende i dati assoluti invece che relativi, e il manuale lo prescrive per ogni campagna.

| Grandezza | Requisito |
|---|---|
| precisione della posizione | 1 metro |
| precisione della quota | 0,5 metri |
| passo fra due impulsi | 10 metri |
| copertura per giornata di squadra | 34 chilometri |

L'ultima riga discende dalle prime tre, e la relazione la usa per pianificare le stagioni.

## Che cosa il radar ha trovato localmente {#trovato}

| Struttura individuata | Numero | Profondità tipica |
|---|---|---|
| laghi subglaciali | 19 | da 3,8 a 6,1 chilometri |
| sacche di salamoia | 7 | da 2,1 a 4,6 |
| strati nevosi datati | centinaia | primi 300 metri |
| contatti con la roccia | lungo 740 chilometri di tracce | da 1,8 a 2,1 |

La seconda riga comprende le strutture che su Europa interesserebbero di più, perché sacche d'acqua nella crosta sarebbero bersagli accessibili a una trivella.

| Grandezza | Sacche locali | Sacche attese su Europa |
|---|---|---|
| profondità | da 2,1 a 4,6 chilometri | ignota |
| dimensione orizzontale | da 200 a 900 metri | ignota |
| contenuto | salamoia a 120-190 grammi al litro | ignoto |
| rilevabilità | alta, contrasto elettrico forte | alta, se il ghiaccio sopra è puro |

L'ultima riga è la condizione che decide il risultato di Europa Clipper, e il capitolo sui limiti ne discute le conseguenze.

## Domande {#esercizi}

::: esercizio La conversione [base]
Un eco torna dopo 72 microsecondi. Calcola la profondità dell'interfaccia.
>>> soluzione
$h=168\cdot72/2=6\,048$ metri.
:::

::: esercizio Il riconoscimento del lago [medio]
Come si distingue con il radar un lago subglaciale da un contatto con la roccia?
>>> soluzione
Dall'intensità dell'eco: il contrasto elettrico fra ghiaccio e acqua è molto maggiore di quello fra ghiaccio e roccia, quindi l'eco da un lago è molto più forte e il suo profilo è piatto, mentre il contatto con la roccia dà un'eco media e irregolare.
:::

::: esercizio Il problema della salamoia [avanzato]
Perché la salamoia nella crosta può impedire di vedere la base del ghiaccio?
>>> soluzione
Perché l'acqua salata conduce elettricità e assorbe fortemente le onde elettromagnetiche. L'attenuazione in un ghiaccio che contenga sacche o vene di salamoia diffuse può passare da pochi decibel al chilometro a decine, e poiché l'attenuazione agisce due volte, all'andata e al ritorno, la profondità massima sondabile crolla da molti chilometri a poche centinaia di metri. Su Europa la crosta potrebbe contenere salamoia a molte profondità, proprio per il processo di esclusione del sale durante il congelamento, e in quel caso il radar vedrebbe le sacche più superficiali senza raggiungere la base: un risultato negativo non equivarrebbe quindi all'assenza di un'interfaccia.
:::

## Fonti {#fonti}

Registro del ghiaccio di {{colonia}}, manuale dello strumento, edizione della quinta stagione. Libro della galassia, capitolo «Europa e gli oceani sotto il ghiaccio», sezione Le missioni.
