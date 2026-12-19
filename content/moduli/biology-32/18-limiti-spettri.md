---
id: m18
titolo: I limiti di quel che sappiamo
sottotitolo: Stelle, nubi, modelli e la regione che resta invisibile
tipo: limiti
livello: approfondisci
minuti: 55
luogo: minore:meteorite
concetti: contaminazione stellare; macchie e facole; nubi e foschie; inversione bayesiana; significatività
fonti: registro delle occultazioni di {{colonia}}, note metodologiche; B. Rackham, D. Apai, M. Giampapa, The transit light source effect, Astrophysical Journal, 2018; Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Stelle, nubi e ambiguità
c-albp: 100*albedo
---

Il sito del meteorite caduto nel bacino conserva il cratere usato come riferimento altimetrico, e vi si tiene la sessione sui limiti del metodo.

## Il limite della stella {#stella}

Il transito misura il rapporto fra la luce bloccata dal pianeta e la luce media del disco stellare, quindi dipende da quanto la striscia coperta differisce dal resto del disco. Le stelle hanno macchie più fredde e facole più calde della fotosfera media, e il pianeta ne attraversa soltanto una parte: l'effetto dipende dalla lunghezza d'onda, perché il contrasto fra macchie e fotosfera cambia con il colore, e può imitare oppure cancellare una banda atmosferica.

| Situazione | Effetto sullo spettro |
|---|---|
| macchie fuori dalla striscia coperta | transito più profondo del dovuto, con andamento spettrale |
| macchie dentro la striscia coperta | transito meno profondo, con andamento opposto |
| facole fuori dalla striscia | transito meno profondo |
| copertura variabile nel tempo | spettri incoerenti fra transiti diversi |

Nelle nane rosse il problema si aggrava, perché le macchie sono abbastanza fredde da contenere vapore acqueo e producono bande dell'acqua che appartengono alla stella. Nel 2018 Benjamin Rackham, Dániel Apai e Mark Giampapa stimarono che per le nane rosse più piccole l'effetto può superare di molte volte il segnale atmosferico di un pianeta roccioso, e le prime osservazioni di TRAPPIST-1b nel 2023 mostrarono proprio uno spettro dominato dalla contaminazione.

| Strategia di difesa | Fondamento |
|---|---|
| osservare molti transiti in momenti diversi | le macchie cambiano mentre la stella ruota |
| misurare anche le lunghezze d'onda brevi | il contrasto delle macchie è maggiore nel blu |
| confrontare due pianeti dello stesso sistema | attraversano quasi la stessa striscia |
| misurare la stella con uno strumento dedicato | il telescopio Pandora, lanciato l'11 gennaio 2026 |

La terza riga sfrutta un pianeta presumibilmente privo di atmosfera come riferimento, perché il suo spettro contiene soltanto la contaminazione stellare.

## Il limite delle nubi {#nubi}

Le nubi e le foschie tagliano la base delle bande, perché sopra una certa quota l'atmosfera diventa opaca a tutte le lunghezze d'onda. Il risultato appiattisce lo spettro e riduce l'ampiezza delle bande senza cambiarne la posizione, quindi le abbondanze ricavate risultano sottostimate se la quota delle nubi non viene inclusa nel modello.

| Osservazione | Interpretazioni compatibili |
|---|---|
| bande deboli | abbondanze basse oppure nubi alte |
| spettro piatto | assenza di atmosfera, atmosfera pesante, nubi alte |
| pendenza ripida verso il blu | diffusione di Rayleigh oppure foschia di particelle piccole |

Le tre righe mostrano che le nubi introducono ambiguità invece di limitarsi a ridurre il segnale, e la loro quota diventa un parametro del modello da determinare insieme alle abbondanze.

## Il limite dell'interpretazione {#interpretazione}

L'inversione bayesiana fornisce la probabilità dei parametri di un modello dati i dati, quindi il risultato dipende dalle scelte fatte nel modello: le molecole incluse, le ipotesi sulle nubi, il profilo di temperatura, la riduzione dei dati. Analisi dello stesso spettro con scelte diverse possono condurre a conclusioni diverse.

| Scelta del modello | Effetto sul risultato |
|---|---|
| molecole incluse | una specie assente dal modello viene attribuita ad altre |
| trattamento delle nubi | sposta le abbondanze di un fattore |
| profilo di temperatura | sposta le quote e quindi le abbondanze |
| riduzione dei dati | cambia le strutture spettrali deboli |

La prima riga descrive l'errore più insidioso, perché una molecola non inclusa nel modello produce un assorbimento che l'inversione attribuisce alla specie più simile fra quelle considerate.

## Il limite geometrico {#geometrico}

| Regione del pianeta | Accessibile |
|---|---|
| anello del terminatore, strati alti | alla trasmissione |
| emisfero diurno, quote medie | all'emissione |
| differenza fra i due emisferi | alle curve di fase |
| superficie | a nessun metodo attuale |
| strati profondi | a nessun metodo attuale |

Le ultime due righe costituiscono il limite di principio, e nessun miglioramento strumentale lo rimuove: la luce che esce da un'atmosfera proviene dalle quote in cui essa diventa trasparente, e per un'atmosfera densa quelle quote stanno assai sopra la superficie.

## Il limite locale {#locale}

| Limite della stazione | Entità |
|---|---|
| variabilità lungo il tramonto | il profilo risulta mediato su undici minuti |
| quota minima sondabile | 10 chilometri, per opacità |
| bande sature | 6 su 14 |
| verifiche della catena | 3 soltanto |
| conversione ai casi esoplanetari | svolta per una sola specie |

La prima riga corrisponde a un limite che gli esopianeti presentano in forma aggravata, perché lì la media riguarda l'intero terminatore invece di una sua porzione.

Kwame Osei-Bonsu osserva che il confronto fra i limiti locali e quelli astronomici ha un valore didattico preciso: entrambi derivano dalla geometria e dall'opacità, e differiscono soltanto nell'entità. Chi ha misurato un profilo mediato su undici minuti di tramonto comprende senza spiegazioni ulteriori che cosa significhi un'abbondanza mediata su un intero terminatore.

## Che cosa resterebbe aperto anche con strumenti migliori {#aperto}

Alcuni limiti dipendono dalla sensibilità e si attenuano con strumenti più grandi; altri dipendono dalla geometria e dalla fisica dell'atmosfera, e restano. La distinzione conta nella pianificazione, perché determina quali questioni un investimento strumentale possa risolvere.

| Limite | Si attenua con strumenti migliori? |
|---|---|
| rumore fotonico | sì |
| risoluzione spettrale insufficiente | sì |
| copertura spettrale stretta | sì |
| contaminazione stellare | in parte, con strumenti dedicati alla stella |
| nubi e foschie | in parte, con intervalli più ampi |
| inaccessibilità della superficie | no |
| media sul terminatore | no |
| dipendenza dal modello | no |

Le ultime tre righe sono limiti di principio, e nessuno dei programmi previsti li rimuove.

La media sul terminatore merita un commento. Uno spettro di trasmissione fornisce un'abbondanza mediata su tutto l'anello attorno al pianeta, e su un corpo in rotazione sincrona i due lati del terminatore, quello che precede e quello che segue nella direzione del moto, possono avere composizioni diverse per via della circolazione atmosferica. Esiste una tecnica per separarli, basata sulla deformazione della curva di luce durante l'ingresso e l'uscita del transito, e richiede rapporti segnale-rumore oggi irraggiungibili per i pianeti piccoli.

| Informazione | Come si otterrebbe | Fattibilità |
|---|---|---|
| composizione del lato in ingresso | forma dell'ingresso del transito | oggi irraggiungibile per i pianeti piccoli |
| composizione del lato in uscita | forma dell'uscita | la stessa |
| differenza fra i due emisferi | curve di fase | praticabile per i pianeti caldi |
| struttura verticale | forma delle bande | praticabile con alta risoluzione |

La terza riga è praticabile oggi soltanto per pianeti caldi e grandi, e il modulo sull'emissione ne riporta il caso di HD 189733 b.

## Domande {#esercizi}

::: esercizio La striscia coperta [base]
Perché le macchie stellari alterano lo spettro di un pianeta?
>>> soluzione
Perché il transito confronta la luce bloccata dal pianeta con la luce media del disco: se il resto del disco contiene macchie che il pianeta non copre, il rapporto cambia in modo dipendente dalla lunghezza d'onda.
:::

::: esercizio Il pianeta di riferimento [medio]
Perché conviene osservare due pianeti dello stesso sistema?
>>> soluzione
Perché attraversano quasi la stessa striscia della stella, quindi subiscono la stessa contaminazione: lo spettro di un pianeta presumibilmente privo di atmosfera fornisce la misura del contributo stellare da sottrarre.
:::

::: esercizio La molecola mancante dal modello [avanzato]
Perché una specie assente dal modello produce un errore insidioso?
>>> soluzione
Perché l'inversione bayesiana cerca la combinazione dei parametri inclusi che riproduce meglio i dati, e se una specie reale manca dall'elenco il suo assorbimento viene attribuito alle specie presenti con bande vicine. Il risultato è un insieme di abbondanze sbagliate che riproduce bene lo spettro, quindi con una buona qualità dell'accordo e con intervalli di confidenza stretti: nulla nel risultato segnala l'omissione. Il rimedio consiste nel ripetere l'inversione con elenchi diversi di molecole e nel verificare che le abbondanze restino stabili, oltre che nel controllare i residui per strutture sistematiche. Il caso del vapore acqueo attribuito a K2-18 b nel 2019 e poi riconosciuto come metano appartiene a questa categoria, perché il modello non includeva il metano fra le specie considerate.
:::

## Fonti {#fonti}

Registro delle occultazioni di {{colonia}}, note metodologiche. B. Rackham, D. Apai, M. Giampapa, The transit light source effect, Astrophysical Journal, 2018. Libro della galassia, capitolo «Atmosfere degli esopianeti e JWST», sezione Stelle, nubi e ambiguità.
