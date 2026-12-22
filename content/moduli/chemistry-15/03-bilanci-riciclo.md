---
id: m03
titolo: Tutto ciò che entra, tutto ciò che esce
sottotitolo: I bilanci di materia di un impianto in regime stazionario, letti nell'osservatorio di {{pianeta}} insieme a chi tiene in vita l'aria e l'acqua della colonia: il riciclo che recupera i reagenti non trasformati, lo spurgo che impedisce l'accumulo degli inerti, e due indicatori che misurano quanta parte dei reagenti finisce davvero nel prodotto
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:osservatorio
concetti: bilanci di materia; regime stazionario; riciclo e spurgo; economia atomica e fattore E; conversione e selettività; ordini di grandezza
fonti: R. M. Felder, R. W. Rousseau, Elementary Principles of Chemical Processes, 3ª edizione, Wiley, 2005, capitoli 4 e 5; B. M. Trost, The atom economy: a search for synthetic efficiency, Science 254 (1991) 1471-1477; R. A. Sheldon, The E factor: fifteen years on, Green Chemistry 9 (2007) 1273-1283; Libro della galassia, capitolo «Resa e bilanci di materia», sezioni «I bilanci di materia», «Il riciclo» e «L'economia atomica»
c-ric: 100*(1-0.15)/0.15
---
## La stanza dei quadri {#quadri}

L'osservatorio di {{pianeta}} ha, oltre ai telescopi, la stanza dei quadri di controllo dell'intera colonia: una parete di schermi su cui scorrono le portate dell'aria, dell'acqua, dell'ossigeno e dei reagenti. Paloma Restrepo, che tiene in funzione i sistemi di recupero, ci accompagna Elif Karaca e la sua classe. Gli studenti si aspettano formule e trovano aritmetica: ogni schermo mostra una somma di ciò che entra e una di ciò che esce, e le due devono coincidere.

«Un bilancio di materia», spiega Paloma, «è soltanto la legge di Lavoisier applicata a una parte d'impianto che si sceglie come si vuole. Si disegna un confine, si contano le correnti che lo attraversano, e si scrive che la materia che entra è uguale a quella che esce, più quella che si accumula dentro.»

## Il regime stazionario {#stazionario}

L'equazione generale di un bilancio, riferita a un intervallo di tempo, è

$$\text{entrata} = \text{uscita} + \text{accumulo} ,$$

dove l'accumulo è la variazione della quantità contenuta nel sistema. Quando un impianto lavora con portate e composizioni costanti, l'accumulo è nullo, e si dice che lavora in **regime stazionario**: tutto ciò che entra esce. È la condizione in cui si trovano quasi sempre gli impianti continui, e rende i bilanci semplici, perché restano soltanto somme.

Il bilancio si può scrivere sulla massa totale, oppure su un singolo elemento, oppure su una singola sostanza. Sulla massa totale e sugli elementi vale sempre, perché la massa e gli atomi si conservano in ogni caso. Su una singola sostanza vale soltanto finché quella sostanza resta intatta; se reagisce, il bilancio richiede un termine in più, la quantità generata o consumata dalla reazione. Paloma mostra alla classe la differenza con il bilancio dell'ossigeno della colonia: sull'ossigeno come elemento il conto torna da solo, sull'ossigeno molecolare bisogna aggiungere ciò che le persone consumano respirando e ciò che l'impianto produce.

## Un bilancio sui recuperi dell'acqua {#acqua}

Lo schermo dell'acqua mostra quattro correnti in ingresso e tre in uscita. Entrano l'acqua del forno dell'ilmenite, il condensato dell'aria delle gallerie, l'acqua delle celle a combustibile dei veicoli e il reintegro portato dal ghiaccio scavato. Escono l'acqua potabile, quella mandata all'elettrolizzatore e quella persa, soprattutto come vapore quando si aprono le camere di compensazione. In regime stazionario la somma delle prime uguaglia la somma delle seconde.

Elif chiede che cosa succederebbe se non fosse così. Paloma risponde che l'accumulo si vedrebbe nei serbatoi: un livello che sale segnala un ingresso maggiore dell'uscita, uno che scende il contrario. Per questo in sala controllo i livelli dei serbatoi sono accanto alle portate: sono la misura diretta dell'accumulo, cioè del termine che il regime stazionario annulla. Un bilancio che non torna ha sempre una di tre spiegazioni. Può esserci una corrente sfuggita alla misura, uno strumento starato, oppure un accumulo vero, che in un impianto chiuso è la premessa di un guasto.

## Il riciclo {#riciclo}

Il quadro successivo mostra il forno dell'ilmenite, che converte soltanto il 15 per cento dell'idrogeno che lo attraversa. Buttare via l'85 per cento restante sarebbe insostenibile, e l'idrogeno viene separato dall'acqua prodotta e rimandato all'ingresso. Questa corrente di ritorno è il **riciclo**.

Paloma fa scrivere i due bilanci che contano. Il primo è quello del sistema complessivo, cioè del confine che racchiude reattore, separatore e linea di riciclo: in regime stazionario, se la separazione è perfetta, tutto ciò che entra come alimentazione fresca esce come prodotto, e il riciclo non compare, perché resta tutto dentro il confine. Il secondo è quello del solo reattore, che dice invece quanto materiale lo attraversa.

Se a ogni passaggio reagisce una frazione $X$ della corrente che entra nel reattore, e il prodotto formato deve uguagliare l'alimentazione fresca $F$, allora la portata nel reattore vale $F/X$ e quella del riciclo $F(1-X)/X$. Con cento moli d'alimentazione fresca e una conversione del 15 per cento, il reattore è attraversato da 667 moli, di cui {{ric|0}} tornano indietro. Compressori, tubazioni e scambiatori di calore vanno dimensionati per quella portata, e l'energia spesa per farla circolare entra nel costo del processo. Il riciclo trasforma una conversione bassa in un problema di impianto invece che in una perdita di materia: una scelta quasi sempre conveniente, finché l'energia per far girare la corrente costa meno della materia prima che salverebbe.

## Lo spurgo {#spurgo}

C'è però una condizione. Insieme all'idrogeno entra sempre una piccola quantità di gas inerti, come azoto, argon e tracce di metano. Queste sostanze attraversano il reattore senza trasformarsi, restano fuori dal prodotto, e il riciclo le riporta indietro ogni volta. In regime stazionario non possono accumularsi all'infinito, e se nulla le toglie la loro concentrazione cresce finché l'impianto si ferma.

La soluzione è lo **spurgo**: una piccola frazione della corrente di riciclo viene scaricata di continuo. Il bilancio degli inerti dà la regola. Se con l'alimentazione fresca entrano due moli d'inerte per ogni cento moli utili, in regime stazionario lo spurgo deve portarne via due. Se nella corrente spurgata gli inerti sono il 20 per cento, basta scaricare dieci moli; se sono il 10 per cento, ne servono venti; se sono il 5, quaranta. Più si tollera un'alta concentrazione d'inerti nel riciclo, meno prodotto utile si butta via con lo spurgo, ma più il reattore lavora diluito e lento. La scelta dello spurgo è il compromesso fra queste due perdite, e nei grandi impianti terrestri di sintesi dell'ammoniaca il gas spurgato viene recuperato ancora, separando l'idrogeno dall'argon.

Gli studenti notano che la colonia ha lo stesso problema su scala più grande. Nell'aria delle gallerie si accumulano l'anidride carbonica che le persone espirano e i composti che evaporano dai materiali, e i sistemi di Paloma sono, visti così, uno spurgo continuo dell'aria riciclata.

## L'economia atomica {#economia}

L'ultimo quadro mostra due numeri che Paloma chiama indicatori di spreco. Il primo è l'**economia atomica**, proposta da Barry Trost nel 1991: la frazione della massa dei reagenti che si ritrova nel prodotto desiderato, calcolata sull'equazione bilanciata,

$$\text{economia atomica} = \frac{\text{massa molare del prodotto}}{\text{somma delle masse molari dei reagenti}} .$$

L'economia atomica è una proprietà dell'equazione, e resta la stessa comunque si conduca la reazione. Una reazione di addizione, in cui tutti gli atomi dei reagenti finiscono nel prodotto, ha economia atomica del cento per cento. L'esterificazione del reparto pilota, che libera una molecola d'acqua, ne ha l'87,8 per cento; una reazione che scarta un gruppo pesante può scendere sotto il trenta. Una sintesi può quindi avere resa del cento per cento ed essere comunque molto sprecona, se metà degli atomi dei reagenti è destinata fin dall'inizio a diventare scarto.

::: figura libro-economia
{"w":660,"h":224,"items":[{"t":"text","p":[380,22],"s":"economia atomica (%)","c":"ax","size":12},{"t":"text","p":[240,54],"s":"idrogenazione dell'etilene","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,41,340.0,22],"c":"force3","r":1},{"t":"text","p":[596.0,57],"s":"100","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,90],"s":"sintesi dell'ammoniaca","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,77,340.0,22],"c":"force3","r":1},{"t":"text","p":[596.0,93],"s":"100","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,126],"s":"ibuprofene, processo BHC","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,113,261.8,22],"c":"force3","r":1},{"t":"text","p":[517.8,129],"s":"77","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,162],"s":"aspirina","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,149,255.0,22],"c":"force3","r":1},{"t":"text","p":[511.0,165],"s":"75","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,198],"s":"ibuprofene, processo Boots","c":"ax","size":12,"a":"end"},{"t":"rect","p":[250,185,136.0,22],"c":"force4","r":1},{"t":"text","p":[392.0,201],"s":"40","c":"ax","size":11,"a":"start"}]}
---
Economia atomica di alcune reazioni e processi. Le reazioni di addizione utilizzano tutti gli atomi dei reagenti; i processi che producono sottoprodotti ne sprecano una parte, che va recuperata o smaltita.
:::

## Il fattore E {#fattore-e}

Il secondo indicatore è il **fattore E** di Roger Sheldon: il rapporto fra la massa di tutti gli scarti e la massa del prodotto. Conta ogni cosa, compresi i solventi, le acque di lavaggio e i reagenti ausiliari, e per questo descrive il processo invece della sola reazione. I valori tipici dell'industria terrestre sono istruttivi: la raffinazione del petrolio sta sotto 0,1, i prodotti chimici di massa fra 1 e 5, la chimica fine fra 5 e 50, e la produzione dei farmaci fra 25 e 100. Un chilogrammo di principio attivo può lasciarsi dietro venticinque chilogrammi di scarti, quasi tutti solventi.

Paloma chiude la visita spiegando perché su {{pianeta}} questi numeri contano più che altrove. Un impianto terrestre può smaltire gli scarti altrove; la colonia deve conservarli, trattarli o riportarli nel ciclo, dentro lo stesso volume chiuso in cui vive. Il fattore E dei suoi processi è quindi una misura di quanto spazio e quanta energia serviranno domani. Elif, mentre la classe torna lungo la galleria, riassume con una domanda sola: quanta parte di ciò che entra esce come prodotto, e dove finisce il resto?

## Il bilancio come strumento di diagnosi {#diagnosi}

Prima di lasciare la stanza, Paloma racconta alla classe come un bilancio abbia trovato un guasto che nessun allarme segnalava. Per tre settimane il serbatoio dell'acqua potabile era calato di una decina di litri al giorno, mentre tutte le portate misurate tornavano. Il bilancio totale dell'acqua chiudeva, quello della sola sezione delle gallerie no: entrava più condensato di quanto le portate d'aria giustificassero. Restringendo il confine galleria per galleria, i tecnici arrivarono a una valvola che lasciava passare un filo d'acqua verso il circuito di raffreddamento, dove evaporava senza essere contata.

È il modo in cui si usa davvero un bilancio di materia: si sceglie un confine ampio, si verifica se torna, e se non torna lo si stringe finché la discrepanza resta da una parte sola. Ogni confine che chiude elimina una porzione d'impianto dai sospetti. Elif fa notare che il metodo somiglia a quello con cui si cerca un errore in un calcolo lungo, controllando i risultati intermedi invece di rifare tutto; la differenza è che qui i risultati intermedi sono livelli di serbatoi e letture di portata, e il calcolo lungo è un impianto che tiene in vita una colonia.

## Domande {#esercizi}

::: esercizio La portata del riciclo [avanzato]
Un reattore converte il 25 per cento della corrente che lo attraversa. Con 200 moli all'ora d'alimentazione fresca e separazione perfetta, quanto vale la portata nel reattore e quella del riciclo?
>>> soluzione
La portata nel reattore è $200/0{,}25 = 800$ moli all'ora, e il riciclo è la differenza, 600 moli all'ora.
:::

::: esercizio L'economia atomica [avanzato]
Calcola l'economia atomica della sintesi diretta dell'acetato di etile, $\mathrm{CH_3COOH + C_2H_5OH \rightarrow CH_3COOC_2H_5 + H_2O}$, con masse molari 60,05, 46,07 e 88,11.
>>> soluzione
$88{,}11/(60{,}05 + 46{,}07) = 88{,}11/106{,}12 \approx 0{,}830$: l'83,0 per cento. Il resto se ne va come acqua.
:::
