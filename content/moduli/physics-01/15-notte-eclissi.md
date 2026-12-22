---
id: m15
titolo: La notte dell'eclissi
sottotitolo: Cronaca di una misura collettiva, cinque stazioni, un'ombra che corre e un orologio in anticipo
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:faro
concetti: tempo e frequenza; errori casuali ed errori sistematici; compatibilità fra misure; linearizzazione e retta dei minimi quadrati; riferibilità delle misure
fonti: Libro della galassia, capitolo «Misure, unità e incertezza»; Bureau International des Poids et Mesures, il tempo coordinato e la distribuzione dei segnali di tempo; la cronaca e i suoi dati sono di fantasia
c-x5: 49.0
c-t5: 61.2
c-vs: x5/t5
c-p4: 37.0/vs
c-d4: 48.4-p4
c-p2: 12.0/vs
c-p3: 24.5/vs
c-d2: 15.1-p2
c-d3: 30.5-p3
---
## Dal registro del laboratorio, tre giorni prima {#prima}

Il calcolo delle orbite annuncia per il pomeriggio di sabato un'eclissi della stella da parte di una delle lune del pianeta. La luna passerà proprio davanti al disco della stella, e la sua ombra correrà sul paesaggio a nord-ovest di {{colonia}}, lungo una fascia larga qualche decina di chilometri. Nora Lindqvist propone di approfittarne per una misura: la velocità dell'ombra sul suolo, che dipende dal moto della luna e dalla rotazione del pianeta, e che il calcolo prevede di circa ottocento metri al secondo.

Il metodo è semplice. Cinque squadre si piazzano in cinque stazioni allineate lungo il percorso dell'ombra, a distanze note dal faro in rovina, che fa da punto di partenza; ciascuna registra l'istante in cui la luce della stella scompare. Le distanze fra le stazioni, misurate con i ricevitori di posizione della colonia, sono di 0; 12,0; 24,5; 37,0 e 49,0 chilometri. Ogni squadra ha un cronometro elettronico, sincronizzato la mattina stessa con l'orologio atomico del laboratorio.

## Il pomeriggio di sabato {#notte}

Alle 14.40 ora della colonia la squadra del faro segnala che la luce si è spenta. Nel giro di un minuto arrivano via radio i tempi delle altre stazioni, misurati a partire da quell'istante: 15,1 secondi per la seconda, 30,5 per la terza, 48,4 per la quarta, 61,2 per la quinta. Dalla quinta stazione Emeka Obi descrive l'arrivo dell'ombra come un muro scuro che avanza sulla pianura, con il bordo leggermente sfumato.

Il primo calcolo è immediato: l'ombra ha percorso {{x5|1}} chilometri in {{t5|1}} secondi, con una velocità di circa {{vs|3}} chilometri al secondo, in buon accordo con la previsione.

## La domenica: un punto che non torna {#domenica}

Nora riporta i cinque punti su un grafico, con la distanza in funzione del tempo. Se l'ombra si muove a velocità costante, i punti stanno su una retta. Quattro punti lo fanno con ottima approssimazione; il quarto no. Con la velocità media, la quarta stazione avrebbe dovuto vedere l'ombra dopo circa {{p4|1}} secondi, e invece la registrò dopo 48,4: circa {{d4|1}} secondi più tardi. Per la seconda e la terza stazione gli scarti dalla retta sono dell'ordine di un decimo di secondo, {{d2|2}} e {{d3|2}}, coerenti con la difficoltà di decidere l'istante esatto in cui il bordo sfumato dell'ombra arriva.

Uno scarto di due secondi è circa venti volte più grande degli altri. Può essere un errore casuale? Con un'incertezza di qualche decimo di secondo per ogni istante, la probabilità di uno scarto così grande per caso è praticamente nulla. Lo scarto suggerisce un errore sistematico della quarta stazione: un cronometro sfasato, oppure una distanza sbagliata.

## Il lunedì: la causa {#lunedi}

La quarta squadra veniva dall'avamposto abitato più lontano. Interrogati, i suoi membri raccontano che il cronometro era stato sincronizzato la mattina, come gli altri, ma che durante il viaggio si era scaricato ed era stato riavviato con l'orologio del rover. L'orologio del rover, controllato in laboratorio, risulta in anticipo di circa due secondi rispetto all'orologio atomico: segnava ogni istante come più tardo del vero, e il tempo registrato era quindi troppo lungo. La distanza della stazione, verificata, è corretta.

L'errore è trovato. Il registro del laboratorio riporta il tempo della quarta stazione corretto dell'anticipo dell'orologio, con l'incertezza della correzione, e annota la causa. Il nuovo punto cade sulla retta. Con tutti e cinque i punti, una retta dei minimi quadrati dà una velocità dell'ombra con un'incertezza di circa mezzo punto percentuale.

## Il martedì: che cosa ha insegnato l'eclissi {#lezione}

Nella riunione del martedì Nora riassume quattro lezioni, che il bollettino della colonia pubblica per tutti.

La prima riguarda il tempo. Una misura fatta in più luoghi richiede orologi sincronizzati con un riferimento comune, e la sincronizzazione va verificata dopo ogni interruzione. Sulla Terra i segnali di tempo distribuiti dai satelliti di navigazione e dalle reti di comunicazione permettono a ogni strumento di conoscere l'ora con un'incertezza di milionesimi di secondo; su {{pianeta}} la colonia ha un solo orologio atomico, e ogni copia del tempo deve essere ricondotta a quello.

La seconda riguarda la riferibilità. L'orologio del rover era un buon orologio, ma nessuno lo confrontava con il riferimento da mesi. Ogni strumento usato in una misura condivisa deve avere una taratura recente e documentata.

La terza riguarda il grafico. Lo scarto della quarta stazione è saltato agli occhi soltanto quando i punti sono stati disegnati; la velocità calcolata con il primo e l'ultimo punto, gli unici usati il giorno dell'eclissi, era corretta per caso, perché quei due punti non erano affetti dall'errore. Un calcolo con due soli punti non permette di vedere un punto anomalo.

La quarta riguarda il modo di trattare un dato sbagliato. Il tempo della quarta stazione non è stato cancellato né sostituito con il valore previsto dalla retta. È stato corretto per una causa identificata e misurata, e la correzione è stata scritta nel registro. Se la causa non fosse stata trovata, il punto sarebbe stato tenuto, segnalato, ed escluso dal calcolo finale con una nota che spiegasse perché.

## Domande di controllo {#controllo}

::: esercizio La velocità dell'ombra [base]
Calcola la velocità dell'ombra dalla terza stazione alla quinta, con distanze 24,5 km e 49,0 km e tempi 30,5 s e 61,2 s. È compatibile con quella ricavata dalla prima e dall'ultima stazione?
>>> soluzione
$(49{,}0 - 24{,}5)/(61{,}2 - 30{,}5) \approx 0{,}798$ km/s, praticamente uguale a {{vs|3}} km/s: le due stime sono compatibili.
:::

::: esercizio Un orologio in ritardo [medio]
Se l'orologio della quarta stazione fosse stato in ritardo di due secondi invece che in anticipo, dove sarebbe caduto il suo punto sul grafico distanza-tempo? Quale stima della velocità avrebbe dato il calcolo con la terza e la quarta stazione soltanto?
>>> soluzione
Il tempo registrato sarebbe stato circa 2 s più breve del vero, intorno a 44,2 s, e il punto sarebbe caduto a sinistra della retta. Il calcolo con la terza e la quarta stazione avrebbe attribuito all'ombra 12,5 km in circa 13,7 s invece di circa 15,7 s, con una velocità apparente di circa 0,91 km/s, più alta del vero.
:::
