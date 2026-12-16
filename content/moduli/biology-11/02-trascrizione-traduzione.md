---
id: m02
titolo: Dalla sequenza alla proteina
sottotitolo: Trascrizione, maturazione e traduzione
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: trascrizione; RNA messaggero; maturazione dell'RNA; traduzione; codone; RNA di trasporto; codice genetico
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §3.3-3.4, 4.1; Libro della galassia, capitolo «DNA, codice genetico ed espressione», sezioni La trascrizione e La traduzione
c-gr: g/9.81
---

La base avanzata sul fronte dei seracchi conserva una copia ridotta del laboratorio, e la parete della stanza di analisi porta lo schema che Nereo Lualdi usa per spiegare il percorso dall'informazione alla proteina.

## La trascrizione {#trascrizione}

L'RNA polimerasi riconosce una sequenza chiamata promotore, apre un tratto di elica di circa quattordici coppie e sintetizza RNA usando come stampo una sola delle due catene.

| Grandezza nei batteri | Valore |
|---|---|
| velocità di trascrizione | 40-80 nucleotidi al secondo |
| bolla di trascrizione aperta | 14 coppie |
| lunghezza di un gene medio | 1 000 coppie |
| durata della trascrizione di un gene | 15-25 s |
| polimerasi attive per gene espresso | fino a 30 |

L'ultima riga spiega come una cellula produca molte copie di un messaggero in poco tempo: le polimerasi si susseguono sullo stesso gene a distanza di pochi secondi, come vagoni su un binario.

La catena di RNA prodotta è complementare allo stampo e identica all'altra catena del DNA, salvo l'uracile al posto della timina, quindi la catena non usata come stampo si chiama catena codificante.

## La maturazione {#maturazione}

Negli eucarioti il trascritto subisce tre modifiche prima di lasciare il nucleo.

| Modifica | Dove | A che serve |
|---|---|---|
| cappuccio all'estremità cinque primo | appena iniziata la trascrizione | protegge e serve al ribosoma |
| rimozione degli introni | durante e dopo la trascrizione | elimina i tratti non codificanti |
| coda di adenine all'estremità tre primo | a fine trascrizione | stabilizza e regola l'esportazione |

La seconda riga è quella quantitativamente più pesante: in un gene umano medio gli introni occupano una frazione dominante della sequenza.

| Grandezza in un gene umano medio | Valore |
|---|---|
| lunghezza del gene | 27 000 coppie |
| lunghezza del messaggero maturo | 2 600 nucleotidi |
| frazione rimossa | 90 % |
| numero di introni | 8 |
| lunghezza media di un introne | 3 000 nucleotidi |

La rimozione è operata dallo spliceosoma, una macchina il cui nucleo catalitico è fatto di RNA, cioè un ribozima: il capitolo precedente lo elenca fra i fossili molecolari del mondo a RNA.

Nei batteri la maturazione manca, e trascrizione e traduzione avvengono simultaneamente sullo stesso filamento.

## La traduzione {#traduzione}

Il ribosoma legge il messaggero a gruppi di tre nucleotidi e costruisce la catena proteica corrispondente.

| Componente | Ruolo |
|---|---|
| subunità piccola | lega il messaggero e verifica l'appaiamento del codone |
| subunità grande | contiene il centro catalitico, fatto di RNA |
| RNA di trasporto | porta l'amminoacido e appaia l'anticodone |
| fattori di allungamento | portano gli RNA di trasporto e controllano la lettura |
| enzimi di carico | attaccano l'amminoacido giusto a ogni RNA di trasporto |

L'ultima riga contiene il punto in cui il codice genetico viene effettivamente stabilito: un enzima di carico riconosce un RNA di trasporto e vi attacca uno specifico amminoacido, quindi la corrispondenza fra tripletta e amminoacido è decisa da venti enzimi invece che dal ribosoma.

| Grandezza nei batteri | Valore |
|---|---|
| velocità di traduzione | 15-20 amminoacidi al secondo |
| errore per amminaocido inserito | 10⁻⁴ |
| ribosomi su un messaggero attivo | 5-20 |
| durata della traduzione di 300 amminoacidi | 15-20 s |
| ribosomi in una cellula in crescita | 20 000 |

La seconda riga merita un confronto: la traduzione commette un errore ogni diecimila amminoacidi, cioè centomila volte più spesso della replicazione del DNA.

La differenza è giustificata dalla funzione: una proteina sbagliata viene degradata e sostituita, mentre un errore nel DNA si trasmette a tutte le cellule figlie.

## Il percorso completo {#percorso}

| Passaggio | Molecola prodotta | Precisione |
|---|---|---|
| replicazione | DNA | 10⁻⁹ |
| trascrizione | RNA messaggero | 10⁻⁵ |
| maturazione | messaggero maturo | variabile |
| traduzione | proteina | 10⁻⁴ |

La colonna della precisione decresce lungo il percorso, e il motivo è sempre lo stesso: quanto più un errore è reversibile, tanto meno conviene investire energia per evitarlo.

Aditi Venkataraman usa questa tabella per introdurre il lavoro del laboratorio: le sequenze che il laboratorio legge provengono dal DNA, quindi dalla tappa più precisa, e le differenze che vi trova sono eredità invece che rumore di lettura.

## Quante copie di un messaggero {#modello}

Il numero di molecole di un dato RNA messaggero presenti in una cellula dipende da due processi opposti: la produzione, che procede a velocità costante, e la degradazione, che è proporzionale alla quantità presente.

Chiamando $\alpha$ il numero di trascritti prodotti per minuto e $\delta$ la costante di degradazione, la quantità segue

$$m(t) = \frac{\alpha}{\delta}\left(1 - \mathrm e^{-\delta t}\right)$$

::: legge Livello stazionario di un messaggero
Il valore di equilibrio vale $\alpha/\delta$ e il tempo necessario a raggiungerne metà vale $\ln 2/\delta$, cioè il tempo di dimezzamento del messaggero.
:::

Il risultato notevole è che il tempo di risposta dipende soltanto dalla degradazione: accelerare la produzione alza il livello finale e lascia invariata la rapidità con cui ci si arriva.

| Messaggero | Tempo di dimezzamento | Produzione | Livello stazionario |
|---|---|---|---|
| batterico, gene del lattosio | 3 min | 10 al minuto | 43 copie |
| batterico, gene ribosomiale | 5 min | 10 al minuto | 72 copie |
| eucariotico, gene regolatore | 20 min | 2 al minuto | 58 copie |
| eucariotico, gene strutturale | 10 h | 0,1 al minuto | 87 copie |

Le quattro righe hanno livelli simili e tempi di risposta diversissimi, e questa è la ragione per cui i geni che devono rispondere in fretta a un segnale hanno messaggeri a vita breve.

| Tempo dall'accensione | Copie presenti, caso batterico |
|---|---|
| 1 min | 8,9 |
| 3 min | 21,6 |
| 6 min | 32,5 |
| 10 min | 39,0 |
| 20 min | 42,9 |

La curva si avvicina al valore stazionario di quarantatré copie, raggiungendone il novanta per cento in dieci minuti.

## Accendere e spegnere un gene {#regolazione}

L'esempio classico di regolazione batterica riguarda i geni per l'uso del lattosio.

| Condizione | Stato dei geni | Meccanismo |
|---|---|---|
| lattosio assente | spenti | un repressore occupa il promotore |
| lattosio presente | accesi | un derivato del lattosio stacca il repressore |
| glucosio presente | poco attivi | manca l'attivatore che potenzia la trascrizione |
| glucosio assente e lattosio presente | molto attivi | repressore staccato e attivatore presente |

La quarta riga descrive la condizione di massima espressione, e il sistema realizza una logica a due ingressi usando due proteine.

| Grandezza del sistema | Valore |
|---|---|
| rapporto fra stato acceso e spento | 1 000 |
| tempo per l'accensione completa | 5-10 min |
| molecole di repressore per cellula | 10 |
| affinità del repressore per il promotore | 10⁻¹² mol/L |

La terza riga è sorprendente: dieci molecole bastano a tenere spento un gene, perché la loro affinità per il promotore è talmente alta che la probabilità di trovarlo libero resta minima.

Il laboratorio di {{colonia}} usa questo sistema come controllo positivo: un ceppo batterico con i geni del lattosio funzionanti viene esposto allo zucchero e il livello del messaggero viene misurato nel tempo, per verificare che la catena di analisi funzioni prima di applicarla ai campioni di ghiaccio.

## Quanto costa esprimere un gene {#costo}

Il bilancio energetico dell'espressione genica si misura in legami ad alta energia consumati.

| Processo | Legami consumati |
|---|---|
| aggiunta di un nucleotide al DNA | 2 |
| aggiunta di un nucleotide all'RNA | 2 |
| carico di un amminoacido sul suo RNA di trasporto | 2 |
| aggiunta di un amminoacido alla catena proteica | 2 |
| controllo e correzione, in media | 0,5 |

Una proteina di trecento amminoacidi costa quindi circa milletrecentocinquanta legami per la sola traduzione, cui si aggiungono i duemila della trascrizione del messaggero che la codifica.

| Voce del bilancio in una cellula in crescita | Frazione dell'energia totale |
|---|---|
| sintesi proteica | 50-60 % |
| sintesi di RNA | 10-15 % |
| replicazione del DNA | 2-3 % |
| trasporto attraverso la membrana | 20 % |

La terza riga sorprende chi si aspetta che copiare il cromosoma sia l'operazione più costosa: il DNA viene copiato una volta per divisione, mentre le proteine vengono prodotte in continuazione e in milioni di copie.

Il registro delle lettere usa questa tabella per giustificare la regolazione: in un bilancio dove la sintesi proteica assorbe più della metà dell'energia, spegnere i geni inutili è il risparmio più grande che una cellula possa fare.

## Dove il percorso si interrompe {#interruzioni}

Ogni tappa può fallire, e i modi di fallire sono diversi fra loro.

| Tappa | Modo di fallire | Esito |
|---|---|---|
| trascrizione | la polimerasi incontra un danno del DNA | trascritto incompleto, degradato |
| maturazione | un introne resta nel messaggero | proteina con tratto estraneo |
| esportazione dal nucleo | il messaggero resta trattenuto | nessuna proteina |
| traduzione | il ribosoma si ferma su un messaggero troncato | catena incompleta, ribosoma bloccato |
| ripiegamento | la proteina non raggiunge la forma attiva | degradazione, oppure aggregato |

La quarta riga descrive un guasto che richiede un sistema di soccorso dedicato, perché un ribosoma bloccato è una risorsa sottratta alla cellula: nei batteri un RNA ibrido riconosce i messaggeri troncati, libera il ribosoma e marca la catena incompleta per la degradazione.

| Grandezza del sistema di soccorso | Valore nei batteri |
|---|---|
| messaggeri troncati per ciclo cellulare | 2-4 % dei trascritti |
| ribosomi liberati al minuto | fino a 100 |
| durata del blocco senza soccorso | oltre un minuto |

L'esistenza di un sistema dedicato a un guasto che riguarda pochi punti percentuali dei trascritti è un indizio di quanto il blocco sia costoso.

Aditi Venkataraman conclude lo schema alla parete con l'osservazione che il laboratorio usa come criterio di qualità: in un campione degradato, le sequenze che si recuperano sono quelle corte, quindi la distribuzione delle lunghezze dice quanto il materiale sia conservato prima ancora che si legga una base.

## Domande {#esercizi}

::: esercizio La catena codificante [base]
Uno stampo ha sequenza TACGGA. Quale sequenza ha l'RNA prodotto?
>>> soluzione
AUGCCU, cioè la complementare dello stampo con uracile al posto della timina.
:::

::: esercizio Il peso degli introni [medio]
Un gene di 27 000 coppie dà un messaggero maturo di 2 600 nucleotidi. Quale frazione viene rimossa?
>>> soluzione
$(27\,000 - 2\,600)/27\,000 = 0{,}904$, cioè il novanta per cento.
:::

::: esercizio Le precisioni diverse [avanzato]
Perché la traduzione tollera un errore ogni 10⁴ amminoacidi mentre la replicazione ne tollera uno ogni 10⁹ coppie?
>>> soluzione
Perché le conseguenze di un errore sono di natura diversa. Una proteina mal tradotta è una molecola fra milioni di copie della stessa proteina, viene riconosciuta come difettosa dai sistemi di controllo e degradata, quindi il danno si esaurisce con essa.
:::
