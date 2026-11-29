---
id: m14
titolo: Un accumulo per l'eclissi
sottotitolo: Un caso di progetto per conservare l'energia necessaria alle ore di un'eclissi, con accumulatori chimici, un volano e una massa di roccia sospesa nel pozzo della miniera abbandonata
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera-abbandonata
concetti: energia potenziale gravitazionale; energia cinetica; rendimento; potenza; costo energetico; scelta del sistema nei bilanci energetici
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafi [«Potenza, rendimento e costo energetico»](unit:physics-08#s-3-6) e [«Bilanci energetici: scegliere il sistema prima della formula»](unit:physics-08#s-3-9); archivio della centrale di {{colonia}}; dati del caso di fantasia, con densità di energia e rendimenti tipici delle tecnologie terrestri
c-ec: 260*3
c-eb: 1000/0.9
c-mb: 1000/0.9/0.15/1000
c-eg: 1000/0.8*3.6e6
c-mg: 1000/0.8*3.6e6/(g*300)/1000
c-vg: 260e3/(0.8*1000/0.8*3.6e6/(g*300)*g)
c-tg: 300/(260e3/(0.8*1000/0.8*3.6e6/(g*300)*g))/3600
c-mv: 1000/0.85/0.02/1000
---
## Il problema {#problema}

Due volte all'anno, per alcune settimane, il pianeta attraversa una stagione di eclissi, e la luce della stella manca ogni giorno per circa tre ore. Durante quelle ore i pannelli solari della colonia non producono nulla, e la potenza media richiesta, circa 260 kW, deve venire da un accumulo. Oggi la colonia usa il piccolo reattore della centrale e un banco di accumulatori chimici già al limite. Oksana Hrytsenko deve proporre un accumulo nuovo, capace di fornire almeno mille chilowattora per ogni eclissi, con un margine sulle {{ec|0}} kWh strettamente necessarie.

Le proposte sul tavolo sono tre. La prima è un banco più grande di accumulatori chimici. La seconda è un volano, una grande ruota d'acciaio che accumula energia cinetica girando. La terza viene da Rafael Mendes, che conosce bene la miniera abbandonata a ovest della colonia: un pozzo verticale profondo trecento metri, dove si potrebbe sollevare una grande massa di roccia quando l'energia abbonda, e farla scendere lentamente durante l'eclissi, recuperando energia con un generatore.

## Gli accumulatori chimici {#chimici}

Un accumulatore agli ioni di litio, nel suo involucro e con l'elettronica di controllo, conserva circa 150 wattora per chilogrammo, e restituisce circa il 90 per cento dell'energia che riceve. Per fornire mille chilowattora deve contenerne circa {{eb|0}}, e la sua massa è di circa {{mb|1}} tonnellate.

La soluzione è compatta e veloce: un accumulatore chimico passa da zero alla potenza massima in una frazione di secondo, e segue senza difficoltà le variazioni della richiesta. Ha però due difetti, su questo pianeta. Le celle vanno importate dalla Terra, con un costo di trasporto enorme, e funzionano male al freddo, perché la loro chimica rallenta: il banco deve stare in un modulo riscaldato, e il riscaldamento consuma una parte dell'energia conservata. Inoltre le celle perdono capacità con i cicli di carica, e dopo qualche migliaio di cicli vanno sostituite.

## Il volano {#volano}

Un volano conserva energia cinetica di rotazione. Un disco d'acciaio di grandi dimensioni, che gira a migliaia di giri al minuto in una camera vuota d'aria, su cuscinetti magnetici, può conservare circa 20 wattora per ogni chilogrammo di massa utilizzabile, e restituirne circa l'85 per cento. Per mille chilowattora servirebbero circa {{mv|0}} tonnellate di volani, divise in molte unità.

Il volano risponde rapidamente alle variazioni di potenza, come l'accumulatore chimico, e dura per decenni senza perdere capacità. Il suo difetto è la dispersione: anche con i cuscinetti magnetici e il vuoto, un volano perde ogni ora qualche per cento della sua energia, e resta poco adatto a conservarla per giorni. Per un'eclissi di tre ore, che arriva ogni giorno alla stessa ora, la dispersione è accettabile; per una riserva di emergenza da tenere carica a lungo, molto meno.

## La massa nel pozzo {#pozzo}

La proposta di Rafael usa l'energia potenziale gravitazionale. Un argano solleva una massa di roccia dal fondo del pozzo fino alla superficie quando i pannelli producono più del necessario; durante l'eclissi, la massa scende lentamente, e l'argano, funzionando al contrario, diventa un generatore. L'energia conservata vale $m g h$, e con un rendimento complessivo, salita e discesa, di circa l'80 per cento, per fornire mille chilowattora bisogna conservarne {{eg}} joule.

Con un pozzo di trecento metri, la massa necessaria vale l'energia divisa per $g h$, circa {{mg|0}} tonnellate di roccia. È una massa enorme, ma la roccia è disponibile sul posto: è il materiale di scarto della miniera, che giace già in cumuli vicino al pozzo. Si può caricare in contenitori d'acciaio da qualche decina di tonnellate, appesi a più cavi. Per fornire 260 kW, la massa deve scendere a circa {{vg|3}} m/s, e i trecento metri del pozzo bastano per circa {{tg|1}} ore, più delle tre ore dell'eclissi.

Il sistema ha un punto debole e due punti forti. Il punto debole è la potenza: un argano e un generatore di qualche centinaio di kilowatt sono macchine grandi, e la massa sospesa richiede cavi e strutture che vanno ispezionati con cura. I punti forti sono la durata, perché una massa sollevata conserva la sua energia per un tempo indefinito, senza perdite, e la semplicità del principio: sulla Terra alcuni progetti stanno sperimentando lo stesso metodo in pozzi minerari dismessi.

## Il confronto {#confronto}

| soluzione | massa per 1000 kWh | rendimento | dispersione | materiale |
|---|---:|---:|---|---|
| accumulatori chimici | circa {{mb|0}} t | 90 % | piccola | importato |
| volani | circa {{mv|0}} t | 85 % | qualche per cento all'ora | importato in parte |
| massa nel pozzo | circa {{mg|0}} t | 80 % | nulla | locale |

La tabella mostra che le tre soluzioni non sono confrontabili con un solo numero. La massa nel pozzo richiede migliaia di tonnellate, ma di roccia locale; l'accumulatore chimico richiede pochi metri cubi, ma di celle importate e delicate al freddo; il volano sta in mezzo, con una dispersione che lo rende adatto soltanto ad accumuli brevi.

## Il sistema giusto per il confronto {#sistema}

Prima di scegliere, Oksana rifà il confronto con un sistema più largo. Se il sistema comprende soltanto l'accumulo, contano la sua massa, il suo rendimento e la sua dispersione. Se comprende anche il viaggio dalla Terra, conta l'energia necessaria a portare sul pianeta ogni chilogrammo di materiale importato, che per un viaggio interstellare è enorme e domina ogni altra voce. Se comprende la durata dell'impianto, conta quante volte l'accumulo può essere caricato e scaricato prima di essere sostituito: gli accumulatori chimici reggono qualche migliaio di cicli, il volano e la massa nel pozzo decine di migliaia.

Con il sistema largo, il confronto cambia faccia. La massa nel pozzo, la più ingombrante, diventa la più economica, perché è fatta di materiale locale e dura quanto il pozzo. Gli accumulatori chimici, i più compatti, diventano i più costosi, perché vanno importati e sostituiti. La scelta del sistema, ancora una volta, precede il bilancio e ne decide il risultato.

## La scelta {#scelta}

Oksana propone una soluzione mista. La massa nel pozzo copre la richiesta di base dell'eclissi, con una potenza costante, e il banco di accumulatori esistente, che non va ampliato, copre le variazioni rapide della richiesta e gli avvii dei motori. Il volano resta un'opzione per il futuro. Il criterio della scelta è un bilancio energetico che comprende anche il costo energetico del trasporto dalla Terra: per un pianeta così lontano, un chilogrammo di celle importate costa, in energia, molto più di un chilogrammo di roccia sollevata nel pozzo.

## Domande per la discussione {#domande}

::: esercizio Un pozzo più profondo [base]
Se il pozzo fosse profondo 600 m invece di 300, quale massa servirebbe per conservare la stessa energia?
>>> soluzione
L'energia è proporzionale al prodotto della massa per l'altezza: con un'altezza doppia basta metà della massa, circa {{mg|0}}/2 tonnellate.
:::

::: esercizio Lo stesso pozzo sulla Terra [medio]
Lo stesso sistema, con la stessa massa e lo stesso pozzo, conserverebbe più o meno energia sulla Terra? Di quanto?
>>> soluzione
Di più, in proporzione alla gravità: circa $9{,}81/{{g|2}} \approx 1{,}19$ volte, cioè circa il 19 per cento in più.
:::

::: esercizio La velocità di discesa [medio]
Ricava la formula della velocità di discesa della massa in funzione della potenza fornita $P$, del rendimento del generatore $\eta$, della massa $m$ e della gravità, e spiega perché la velocità è così bassa.
>>> soluzione
La potenza meccanica ceduta dalla massa è $m g v$, e quella elettrica $\eta\, m g v = P$, da cui $v = P/(\eta\, m g)$. La massa è così grande che, per una potenza di qualche centinaio di kilowatt, basta una velocità di pochi centimetri al secondo.
:::
