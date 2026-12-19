---
id: m12
titolo: La probabilità di contaminare il vicino
sottotitolo: Dal carico biologico alla probabilità di crescita
tipo: stima
livello: applica
minuti: 55
luogo: minore:grotta
concetti: contaminazione diretta; carico biologico; regioni speciali; protezione planetaria
fonti: registro della collezione di {{colonia}}, calcolo del rischio; Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione La protezione planetaria
c-albp: 100*albedo
---

La grotta a venti metri di profondità, dove si trova il secondo rastrello di esposizione, ospita la sessione sul calcolo del rischio, perché i suoi dati di sopravvivenza entrano nella stima.

## La catena di fattori {#catena}

La probabilità che un volo contamini la biosfera del pianeta vicino si scompone nel prodotto di fattori indipendenti, ciascuno stimabile separatamente.

| Fattore | Significato | Valore adottato |
|---|---|---|
| spore imbarcate | carico biologico dopo la sterilizzazione | 30 |
| frazione che sopravvive al volo | dose accumulata trascurabile | 1 |
| frazione rilasciata nell'ambiente | distacco dalle superfici al contatto | 0,01 |
| frazione che raggiunge acqua liquida | i bacini sono l'obiettivo del volo | 0,3 |
| frazione che trova condizioni di crescita | temperatura, nutrienti, chimica | 0,001 |
| frazione che si stabilisce in competizione | la biosfera locale occupa già la nicchia | 0,01 |

L'ultima riga costituisce il fattore meno giustificabile, perché nessuno conosce la competizione fra organismi di biosfere diverse.

## Il conto {#conto}

Il prodotto dei sei fattori fornisce il numero atteso di eventi di colonizzazione per volo:

$$N=30\times 1\times 0,01\times 0,3\times 0,001\times 0,01=9\times 10^{-7}.$$

Con un numero atteso tanto minore di uno, la probabilità di almeno un evento coincide praticamente con il numero atteso, quindi circa una possibilità su un milione per volo.

| Numero di voli | Numero atteso di eventi | Probabilità di almeno uno |
|---|---|---|
| 1 | 0,0000009 | una su un milione |
| 100 | 0,00009 | una su undicimila |
| 10 000 | 0,009 | 0,9 per cento |
| 1 000 000 | 0,9 | 59 per cento |

L'ultima riga mostra il comportamento del rischio cumulato: con un programma abbastanza lungo la probabilità si avvicina alla certezza, e la soglia dipende dal numero di voli previsti.

## Il confronto con il requisito {#requisito}

Il requisito internazionale per le missioni verso corpi con possibile vita fissa a una parte su diecimila la probabilità di contaminazione per missione. Il calcolo locale dà una parte su un milione, cioè cento volte meglio, e la differenza fornisce il margine su cui il programma conta per coprire l'incertezza dei fattori.

| Confronto | Valore |
|---|---|
| requisito internazionale per missione | 0,0001 |
| stima locale per volo | 0,0000009 |
| margine | fattore 110 |
| numero di voli prima di raggiungere il requisito cumulato | 110 |

L'ultima riga traduce il margine in un numero di voli, e il programma ne ha compiuti quattordici: il margine resta ampio per il momento.

## L'incertezza dei fattori {#incertezza}

| Fattore | Incertezza stimata | Base della stima |
|---|---|---|
| spore imbarcate | fattore 3 | campionamento e processo |
| frazione rilasciata | fattore 10 | prove di distacco in laboratorio |
| frazione che raggiunge acqua | fattore 2 | profilo delle missioni |
| frazione con condizioni di crescita | fattore 100 | analogia con gli estremofili terrestri |
| frazione che si stabilisce | fattore 100 | nessun dato, congettura |

Le ultime due righe dominano l'incertezza complessiva, che ammonta quindi a circa quattro ordini di grandezza: il risultato va letto come un intervallo da una parte su cento milioni a una parte su diecimila.

L'estremo superiore dell'intervallo coincide con il requisito internazionale, e questa coincidenza costituisce il motivo per cui il programma mantiene il livello di sterilizzazione più severo. Con trecento spore invece di trenta il numero atteso salirebbe di dieci volte e l'estremo superiore supererebbe il requisito, quindi il margine dipende interamente dal carico biologico imbarcato, cioè dall'unico fattore che il programma controlla.

| Carico biologico | Numero atteso per volo | Estremo superiore dell'intervallo |
|---|---|---|
| 30 spore | 0,0000009 | 0,0001 |
| 300 | 0,000009 | 0,001 |
| 3 000 | 0,00009 | 0,01 |
| 300 000, cioè senza sterilizzazione a secco | 0,009 | 1 |

L'ultima riga mostra il risultato che giustifica il requisito: senza sterilizzazione a secco l'estremo superiore dell'intervallo raggiunge la certezza, quindi la contaminazione diventa possibile invece che remota.

## Da dove vengono i fattori {#provenienza}

Il quaderno di calcolo documenta l'origine di ciascun fattore, perché una stima di questo genere vale quanto la giustificazione dei suoi termini. Due fattori poggiano su misure locali, due su analogie con la letteratura terrestre, e due su congetture dichiarate come tali.

| Fattore | Origine | Grado di fondatezza |
|---|---|---|
| spore imbarcate | conteggio e processo di sterilizzazione | misura locale |
| frazione rilasciata | prove di distacco su superfici in camera pulita | misura locale |
| frazione che raggiunge acqua liquida | profilo delle missioni verso i bacini | calcolo sulla traiettoria |
| frazione con condizioni di crescita | analogia con la distribuzione degli estremofili terrestri | analogia |
| frazione che si stabilisce | nessun dato | congettura |

L'ultima riga va riportata in ogni presentazione della stima, perché una congettura espressa come numero assume un'apparenza di precisione che non le compete.

Le prove di distacco che forniscono il terzo fattore meritano una descrizione. Si applica un numero noto di spore su un campione della superficie esterna dei velivoli, lo si sottopone alle vibrazioni e alle escursioni termiche di un volo, e si misura quante spore risultino trasferite su una superficie di raccolta posta a contatto. Le prove danno una frazione fra lo 0,3 e il tre per cento secondo il materiale, e il valore adottato, l'uno per cento, corrisponde alla media pesata sulle aree.

| Materiale della superficie | Frazione trasferita al contatto |
|---|---|
| lega di alluminio lucidata | 0,3 per cento |
| rivestimento termico | 3 |
| giunzioni e guarnizioni | 2,5 |
| pannelli compositi | 0,8 |
| media pesata sulle aree | 1,0 |

La seconda e la terza riga individuano le parti su cui il programma ha concentrato le modifiche, perché il rivestimento termico e le guarnizioni contribuiscono per oltre due terzi del totale malgrado coprano un quinto della superficie.

## La stessa stima per la contaminazione inversa {#inversa}

Il quaderno riporta un secondo calcolo, meno discusso del primo, che riguarda il rischio opposto: il trasporto di organismi dai bacini del pianeta vicino verso la colonia e verso i corpi che la colonia raggiunge. La struttura del calcolo resta identica e i fattori cambiano, perché la sorgente è una biosfera invece di un veicolo sterilizzato.

| Fattore | Significato | Valore adottato |
|---|---|---|
| organismi presenti sul materiale raccolto | tappeti microbici dei bacini | dieci alla nona per campione |
| frazione che sopravvive al trasporto | contenitori a temperatura controllata | 0,5 |
| frazione rilasciata all'apertura in laboratorio ordinario | tenuta dei contenitori e procedure | 0,001 |
| frazione che trova condizioni di crescita | la colonia offre acqua e nutrienti | 0,1 |
| frazione che si stabilisce in competizione | la biosfera della colonia è terrestre | 0,001 |

La quarta riga costituisce la differenza strutturale rispetto al calcolo diretto: una colonia abitata offre condizioni di crescita assai migliori di un pianeta sterile, quindi quel fattore sale di cento volte.

Il prodotto dei cinque fattori dà cinquanta eventi attesi di stabilimento per campione riportato, numero maggiore di uno, quindi il rischio va trattato come certezza invece che come probabilità. Il risultato ha condotto alla decisione che il programma considera la più importante presa in materia: i campioni dei bacini non vengono aperti nella colonia, bensì analizzati dentro contenitori sigillati con strumenti che operano dall'esterno, e nessun campione vivo entra negli ambienti abitati.

| Procedura | Eventi attesi per campione |
|---|---|
| apertura in laboratorio ordinario | 50 |
| apertura in cappa a flusso laminare | 5 |
| apertura in contenitore sigillato con manipolatori | 0,05 |
| nessuna apertura, analisi dall'esterno | sotto 0,001 |

L'ultima riga descrive la procedura adottata, e la sua adozione ha richiesto strumenti che misurano attraverso le pareti del contenitore: spettroscopia ottica, conteggio per diffusione della luce, misura dei gas rilasciati.

La differenza fra i due calcoli ha una conseguenza concettuale che il registro sottolinea. La protezione planetaria classica si concentra sulla contaminazione diretta, cioè su quanto portiamo altrove, perché nella storia terrestre la contaminazione inversa riguardava corpi senza vita accertata. Qui la situazione si rovescia: il pianeta vicino ospita una biosfera documentata, quindi il rischio maggiore riguarda il verso inverso, e le categorie internazionali, costruite per il caso opposto, forniscono poca guida. Il programma ha dovuto costruire le proprie procedure a partire dai principi invece che dalle raccomandazioni.

| Aspetto | Situazione terrestre | Situazione locale |
|---|---|---|
| vita accertata sul corpo di destinazione | nessuna | sì, tappeti microbici |
| rischio dominante | contaminazione diretta | contaminazione inversa |
| guida disponibile nelle categorie | dettagliata | scarsa |
| origine delle procedure | raccomandazioni internazionali | principi, applicati localmente |

Le quattro righe insieme descrivono la posizione in cui il programma si trova, e Oluwaseun Bamidele la considera il motivo per cui la documentazione delle decisioni conta quanto le decisioni stesse: altre colonie troveranno la stessa situazione, e il registro è quanto resta da trasmettere.

## Domande {#esercizi}

::: esercizio La struttura del calcolo [base]
Perché la probabilità si calcola come prodotto di fattori?
>>> soluzione
Perché la contaminazione richiede che tutti gli eventi accadano insieme: che le spore partano, sopravvivano, si stacchino, raggiungano l'acqua, trovino condizioni di crescita e si stabiliscano.
:::

::: esercizio Il rischio cumulato [medio]
Perché il programma calcola anche il rischio su molti voli?
>>> soluzione
Perché il numero atteso di eventi cresce in proporzione ai voli: con un milione di voli il numero atteso raggiunge 0,9 e la probabilità di almeno un evento sale al 59 per cento, anche se ogni singolo volo resta sicurissimo.
:::

::: esercizio Il fattore che il programma controlla [avanzato]
Perché il margine dipende dal carico biologico?
>>> soluzione
Perché gli altri cinque fattori dipendono da proprietà dell'ambiente e degli organismi che il programma non può modificare, e due di essi portano un'incertezza di un fattore cento ciascuno. L'incertezza complessiva ammonta a quattro ordini di grandezza, quindi la stima va letta come un intervallo che va da una parte su cento milioni a una parte su diecimila, e l'estremo superiore coincide con il requisito internazionale. Il carico biologico è l'unico fattore che la sterilizzazione modifica: passando da trenta a trecentomila spore, cioè rinunciando alla sterilizzazione a secco, l'intero intervallo si sposta di quattro ordini di grandezza e il suo estremo superiore raggiunge la certezza. Il margine su cui il programma conta per coprire l'ignoranza degli altri fattori viene quindi prodotto interamente dal trattamento.
:::

## Fonti {#fonti}

Registro della collezione di {{colonia}}, calcolo del rischio. Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione La protezione planetaria.
