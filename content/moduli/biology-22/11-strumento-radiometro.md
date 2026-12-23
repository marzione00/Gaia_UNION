---
id: m11
titolo: Il radiometro a cavità e l'albedometro
sottotitolo: Come si misura un flusso in valore assoluto
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: flusso stellare; albedo; bilancio radiativo; legge di Stefan e Boltzmann
fonti: manuale degli strumenti di {{colonia}}; quaderno della zona di {{colonia}}; Libro della galassia, capitolo «La zona abitabile», sezione Il flusso di una stella
c-gr: g/9.81
---

L'avamposto sulla cresta meridionale ospita gli strumenti radiometrici, collocati lì per avere orizzonte libero in entrambe le direzioni.

## Il radiometro a cavità {#cavita}

| Componente | Funzione |
|---|---|
| cavità conica annerita | assorbe quasi tutta la radiazione che vi entra |
| riscaldatore elettrico di riferimento | riproduce lo stesso riscaldamento con potenza nota |
| termopila differenziale | confronta la cavità esposta con quella schermata |
| diaframma di apertura nota | definisce l'area di raccolta |

La seconda riga è l'elemento che rende la misura assoluta, perché il flusso si ricava dalla potenza elettrica necessaria a produrre lo stesso riscaldamento invece che da una taratura esterna.

| Grandezza dello strumento in uso | Valore |
|---|---|
| area del diaframma | 50,27 millimetri quadrati |
| assorbimento della cavità | 0,9997 |
| incertezza in valore assoluto | 2 per cento |
| tempo di risposta | 8 secondi |
| intervallo di misura | da 10 a 5 000 watt al metro quadrato |

La terza riga è l'incertezza che il programma considera il proprio riferimento, e il manuale degli strumenti annota che deriva soprattutto dall'area del diaframma e dalle perdite termiche della cavità.

## L'albedometro {#albedometro}

| Componente | Funzione |
|---|---|
| due sensori affacciati, uno verso l'alto e uno verso il basso | misurano incidente e riflesso |
| cupole di quarzo | proteggono dalla polvere lasciando passare il visibile |
| livella | garantisce l'orizzontalità |
| altezza di montaggio | definisce l'area di suolo osservata |

La quarta riga è la grandezza che decide che cosa lo strumento misura, e il manuale prescrive un'altezza di due metri, che raccoglie il novantasette per cento del segnale da un cerchio di dodici metri di raggio.

| Grandezza | Valore |
|---|---|
| altezza di montaggio | 2,0 metri |
| raggio del cerchio che fornisce il novantasette per cento del segnale | 12 metri |
| superficie corrispondente | 452 metri quadrati |
| incertezza sull'albedo | 4 per cento |

La seconda riga spiega perché l'albedo misurato dall'avamposto differisce da quello del pianeta: lo strumento vede il basalto dell'altopiano invece della media fra basalto, polvere, croste e ghiaccio.

## Che cosa falsa le misure {#falsa}

| Problema | Effetto | Rimedio |
|---|---|---|
| polvere sulle cupole | sottostima dell'incidente | pulizia quotidiana |
| strumento fuori livello | rapporto errato | verifica a ogni intervento |
| ombra dell'operatore o del palo | sottostima | montaggio a nord del percorso |
| condensa all'interno delle cupole | diffusione aggiuntiva | essiccante sostituito ogni stagione |

La prima riga è il problema dominante su {{pianeta}}, dove le tempeste depositano polvere chiara che altera anche l'albedo apparente del suolo.

| Giorni dalla pulizia | Sottostima del flusso incidente |
|---|---|
| 1 | sotto l'uno per cento |
| 5 | 3 |
| 15 | 9 |
| 40 | 21 |

L'ultima riga corrisponde all'intervallo osservato dopo la seconda interruzione della serie, e il quaderno della zona la riporta per giustificare la cadenza quotidiana della pulizia.

## La taratura {#taratura}

| Operazione | Frequenza |
|---|---|
| confronto fra cavità esposta e riscaldatore di riferimento | a ogni misura |
| verifica dell'area del diaframma con microscopio | annuale |
| confronto fra albedometro e radiometro sul canale incidente | mensile |
| sostituzione dell'essiccante | stagionale |

La terza riga è il controllo che lega i due strumenti, perché l'albedometro misura un rapporto e il radiometro un valore assoluto: il confronto trasferisce la scala dall'uno all'altro.

| Deriva misurata in un anno locale | Valore |
|---|---|
| sensibilità del radiometro | meno 0,4 per cento |
| sensibilità dei sensori dell'albedometro | meno 2,1 per cento, uguale sui due canali |
| rapporto fra i due canali | invariato entro lo 0,3 per cento |

L'ultima riga è la ragione per cui la misura di albedo resta affidabile nonostante la deriva: la grandezza è un rapporto, e una deriva comune ai due sensori vi si elide.

## Le correzioni da applicare {#correzioni}

| Correzione | Entità tipica a mezzogiorno |
|---|---|
| angolo zenitale della stella | fino al 4 per cento |
| trasmissione atmosferica | 1,7 per cento |
| temperatura della cavità | sotto lo 0,5 per cento |
| polvere residua sulle cupole | fino all'1 per cento dopo la pulizia |

La prima riga è la correzione maggiore e la più semplice, perché dipende dal solo coseno dell'angolo fra la normale allo strumento e la direzione della stella.

| Ora locale | Angolo zenitale | Coseno | Flusso corretto |
|---|---|---|---|
| mezzogiorno | 2,4 gradi | 0,999 | 3 013 watt al metro quadrato |
| due ore prima | 17,6 | 0,953 | 3 010 |
| quattro ore prima | 35,1 | 0,818 | 3 008 |
| sei ore prima | 53,2 | 0,599 | 3 005 |

L'ultima colonna resta costante entro lo 0,3 per cento, e questa costanza è la verifica che la correzione angolare è applicata correttamente: il flusso perpendicolare ai raggi non dipende dall'ora.

## Il confronto fra gli strumenti {#confronto}

| Strumento | Grandezza | Taratura |
|---|---|---|
| radiometro a cavità | flusso assoluto | interna, con riscaldatore elettrico |
| albedometro | rapporto | relativa, trasferita dal radiometro |
| radiometro infrarosso | flusso nell'infrarosso | con corpo nero di riferimento |
| sonde di suolo | temperatura | con punto triplo dell'acqua |

La quarta riga è la taratura più stabile dell'insieme, perché il punto triplo dell'acqua è una costante fisica riproducibile con una cella sigillata.

| Catena di taratura | Passaggi | Incertezza accumulata |
|---|---|---|
| dalla potenza elettrica al flusso | 1 | 2 per cento |
| dal flusso all'albedo | 2 | 4 |
| dall'albedo alla temperatura di equilibrio | 3 | 1,1 gradi |

L'ultima riga mostra l'attenuazione prodotta dalla radice quarta, e il manuale degli strumenti annota che una catena di tre passaggi resta accettabile proprio grazie a quella.

## Domande {#esercizi}

::: esercizio La misura assoluta [base]
Che cosa rende assoluta la misura del radiometro a cavità?
>>> soluzione
Il riscaldatore elettrico di riferimento: il flusso si ricava dalla potenza elettrica che produce lo stesso riscaldamento della cavità, quindi la misura risale a grandezze elettriche invece che a una taratura esterna.
:::

::: esercizio La polvere [medio]
Perché la pulizia delle cupole è quotidiana?
>>> soluzione
Perché la polvere deposita rapidamente: dopo cinque giorni la sottostima del flusso incidente raggiunge il tre per cento, cioè una volta e mezzo l'incertezza dello strumento, e dopo quaranta giorni il ventuno per cento.
:::

::: esercizio La deriva che si elide [avanzato]
Perché l'albedo resta affidabile nonostante la deriva dei sensori?
>>> soluzione
Perché l'albedo è il rapporto fra due misure eseguite con sensori dello stesso tipo. Se entrambi perdono sensibilità nella stessa proporzione, il rapporto resta invariato: in un anno locale i due canali sono calati del 2,1 per cento e il loro rapporto è cambiato dello 0,3. La stessa deriva renderebbe inaffidabile una misura assoluta di flusso, e per questo il canale incidente viene confrontato ogni mese con il radiometro a cavità, che ha una propria taratura interna.
:::
