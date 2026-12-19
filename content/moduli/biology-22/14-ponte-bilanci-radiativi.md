---
id: m14
titolo: Dal bilancio di un pianeta a quello di un corpo qualunque
sottotitolo: Che cosa la temperatura di equilibrio condivide con satelliti, edifici e radiatori
tipo: ponte
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: bilancio radiativo; temperatura di equilibrio; albedo; emissività; legge di Stefan e Boltzmann
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11ª ed., capitolo 7; manuale degli strumenti di {{colonia}}; Libro della galassia, capitolo «La zona abitabile», sezione La temperatura di equilibrio
c-gr: g/9.81
---

L'inselberg isolato al centro della piana offre un corpo roccioso che scambia calore solo per radiazione su tre lati, e il programma lo usa come esempio naturale del bilancio descritto qui.

## La stessa equazione, oggetti diversi {#oggetti}

| Oggetto | Ingresso | Uscita |
|---|---|---|
| pianeta | flusso stellare assorbito | emissione infrarossa |
| satellite artificiale | flusso stellare più calore interno | emissione infrarossa |
| radiatore di un veicolo | calore da smaltire | emissione infrarossa |
| edificio della colonia | flusso stellare più calore interno | emissione e conduzione |
| inselberg | flusso stellare assorbito | emissione infrarossa |

Le cinque righe condividono la stessa equazione, perché in tutti i casi la temperatura si assesta dove l'energia emessa eguaglia quella ricevuta.

| Elemento | Nel pianeta | In un satellite |
|---|---|---|
| area che intercetta | sezione geometrica | la stessa |
| area che emette | superficie totale | la stessa |
| rapporto fra le due | quattro, per una sfera | dipende dalla forma |
| albedo | del suolo | della vernice esterna |
| emissività | dell'atmosfera e del suolo | della vernice esterna |

La terza riga è l'unica differenza strutturale, e vale quattro solo per una sfera illuminata da una sorgente lontana: una lastra piana rivolta alla stella ha rapporto due, perché emette da due facce e intercetta da una.

## Il caso delle lastre e dei radiatori {#radiatori}

| Geometria | Rapporto fra area emittente e intercettante | Temperatura di equilibrio relativa |
|---|---|---|
| sfera | 4 | 1,000 |
| cilindro illuminato di lato | $\pi$ | 1,062 |
| lastra piana, due facce | 2 | 1,189 |
| lastra con retro isolato | 1 | 1,414 |

L'ultima riga descrive la configurazione dell'esperimento sulle lastre, e il fattore 1,414 spiega perché le lastre raggiungano temperature molto superiori alla temperatura di equilibrio di un pianeta allo stesso flusso.

| Grandezza su {{pianeta}} | Valore |
|---|---|
| temperatura di equilibrio di una sfera, albedo 0,06 | 62 gradi |
| di una lastra con retro isolato, stesso albedo | 206 |
| rapporto in kelvin | 1,429 |

L'ultima riga eccede di poco 1,414 perché la lastra dell'esperimento ha emissività 0,96 invece che unitaria, e il quaderno della zona riporta il confronto come verifica del fattore geometrico.

## Progettare una vernice {#vernice}

| Requisito | Albedo nel visibile | Emissività nell'infrarosso |
|---|---|---|
| radiatore, deve raffreddare | alto | alta |
| assorbitore solare, deve scaldare | basso | bassa |
| superficie isoterma | intermedio | intermedia |
| specchio termico | alto | bassa |

La prima riga descrive la combinazione più utile e la più difficile da ottenere, perché molti materiali chiari nel visibile emettono bene anche nell'infrarosso, mentre i metalli lucidi riflettono in entrambe le bande.

| Materiale | Albedo | Emissività | Temperatura di equilibrio su {{pianeta}} |
|---|---|---|---|
| vernice bianca al biossido di titanio | 0,80 | 0,91 | meno 40 gradi |
| alluminio lucido | 0,86 | 0,05 | 168 |
| vernice nera | 0,06 | 0,96 | 66 |
| argento su vetro | 0,95 | 0,80 | meno 103 |

La seconda riga mostra l'effetto dell'emissività bassa: l'alluminio riflette più della vernice bianca e raggiunge una temperatura superiore di duecentotto gradi, perché non riesce a smaltire il poco che assorbe.

## Il ponte verso l'astrobiologia {#astrobiologia}

| Domanda | Risposta dal bilancio radiativo |
|---|---|
| quale temperatura ha un pianeta a distanza nota | dalla temperatura di equilibrio |
| quanto la serra la modifica | dall'emissività dell'atmosfera |
| dove passa la zona abitabile | dai flussi efficaci dei limiti |
| come si raffredda una stazione orbitale | dalla stessa equazione, con altra geometria |

Le quattro righe mostrano che lo stesso bilancio risponde a domande di scala molto diversa, e il quaderno della zona annota che questa è la ragione per cui il capitolo apre il volume sull'abitabilità.

| Grandezza | Pianeta | Stazione orbitale |
|---|---|---|
| ingresso | flusso stellare | flusso stellare più calore degli impianti |
| regolazione possibile | nessuna | superficie dei radiatori e loro orientamento |
| temperatura richiesta | quella che risulta | fissata dalle esigenze dell'equipaggio |

La seconda riga è la differenza pratica che conta, perché una stazione sceglie la propria temperatura dimensionando i radiatori mentre un pianeta prende quella che il bilancio gli assegna.

## I radiatori della colonia {#colonia}

| Elemento | Valore |
|---|---|
| superficie dei radiatori | 86 metri quadrati |
| orientamento | verso lo zenit notturno e verso nord di giorno |
| temperatura di esercizio | 65 gradi |
| potenza netta smaltita per metro quadrato | 127 watt |
| potenza complessiva | 10,9 chilowatt |

La quarta riga discende dalla legge di Stefan e Boltzmann con emissività 0,91, sottraendo l'emissione del suolo circostante a {{Tc|1}} gradi: la differenza fra le due quarte potenze lascia soltanto 127 watt al metro quadrato, ed è questo il motivo per cui il raffreddamento radiativo rende poco su un pianeta caldo.

| Strategia di raffreddamento | Efficacia su {{pianeta}} |
|---|---|
| radiatori rivolti al cielo di notte | buona, nessuna atmosfera che rifletta |
| radiatori rivolti al suolo | nulla, il suolo è più caldo |
| raffreddamento per evaporazione | costoso, l'acqua è la risorsa più scarsa |
| scambio con il sottosuolo a 4,7 metri | buona, temperatura costante a 48 gradi |

L'ultima riga descrive la soluzione adottata per il sostegno vitale, perché a quella profondità la temperatura resta costante tutto l'anno locale e lo scambio non dipende dall'ora.

## Il bilancio di un edificio {#edificio}

| Termine | Valore per un modulo abitativo |
|---|---|
| superficie esterna | 112 metri quadrati |
| flusso assorbito a mezzogiorno, albedo 0,80 | 602 watt al metro quadrato per la parte illuminata |
| calore prodotto all'interno | 4,8 chilowatt |
| dispersione per radiazione | 3,1 chilowatt |
| smaltimento necessario con i radiatori | 1,7 chilowatt |

L'ultima riga è il carico residuo, e il quaderno della zona annota che su un pianeta a {{Tc|1}} gradi un edificio va raffreddato anche di notte, perché il suolo resta più caldo dell'interno.

| Confronto | {{pianeta}} | Un pianeta a meno 60 gradi |
|---|---|---|
| direzione dello scambio radiativo | dall'esterno all'interno | dall'interno all'esterno |
| intervento necessario | raffreddamento | riscaldamento |
| superficie dei radiatori | dimensionata sul carico interno più quello solare | sul solo carico interno |

L'ultima riga mostra perché i moduli abitativi di {{colonia}} hanno radiatori più estesi di quelli di una colonia fredda a parità di equipaggio.

## Domande {#esercizi}

::: esercizio Il fattore geometrico [base]
Perché per una sfera il rapporto fra area emittente e intercettante vale quattro?
>>> soluzione
Perché intercetta la radiazione su un disco di area $\pi R^2$ e la emette da una superficie sferica di area $4\pi R^2$.
:::

::: esercizio La lastra calda [medio]
Perché una lastra con il retro isolato raggiunge una temperatura superiore a quella di una sfera allo stesso flusso?
>>> soluzione
Perché emette da una sola faccia mentre la sfera emette da un'area quattro volte quella che intercetta: il rapporto scende da quattro a uno, e la temperatura di equilibrio cresce della radice quarta di quattro, cioè del 41 per cento in kelvin.
:::

::: esercizio Albedo ed emissività insieme [avanzato]
Perché l'alluminio lucido è più caldo della vernice bianca pur riflettendo di più?
>>> soluzione
Perché la temperatura di equilibrio dipende dal rapporto fra la frazione assorbita e l'emissività. L'alluminio riflette l'86 per cento contro l'80 della vernice, quindi assorbe il 14 per cento contro il 20, un vantaggio di un fattore 1,4. La sua emissività infrarossa vale però 0,05 contro 0,91, uno svantaggio di un fattore 18. Il rapporto fra i due fattori dà un aumento di temperatura pari alla radice quarta di 12,7, cioè dell'ottantanove per cento in kelvin: l'alluminio assorbe poco e smaltisce ancora meno.
:::
