---
id: m14
titolo: Quando la simmetria manca
sottotitolo: Limiti discussi nelle gallerie abbandonate della miniera di Rael, dove un geofisico e un'ingegnera elencano i casi in cui la legge di Gauss resta vera ma smette di essere uno strumento di calcolo, quelli in cui un pianeta non è una sfera, quelli in cui una gabbia di Faraday lascia passare i campi e quelli in cui la stessa legge dell'inverso del quadrato è messa alla prova
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: legge di Gauss; legge di Gauss per la gravità; conduttori e gabbia di Faraday; massa e struttura dei pianeti; dielettrici
fonti: Libro della galassia, capitolo «Legge di Gauss: gusci, pianeti e condensatori», paragrafi «La legge di Gauss», «Conduttori carichi», «La massa dei pianeti e il loro interno» ed «Errori frequenti»
c-qq: (2*pi/(dayH*3600))^2*(R*1000)^3/(g*(R*1000)^2)*1000
c-bulge: (2*pi/(dayH*3600))^2*(R*1000)^3/(g*(R*1000)^2)*R
c-dh: dayH
---
## Le gallerie di Rael {#gallerie}

La miniera di Rael fu chiusa quando il suo filone si esaurì, e le gallerie sono rimaste vuote, a qualche ora di rover da {{colonia}}. Ruggero Bellandi e Amaranta Celli vi accompagnano Viola Sartirana per recuperare un vecchio gravimetro e alcuni condensatori della spedizione, e lungo la strada le propongono un esercizio insolito: elencare i casi in cui la legge di Gauss, che Viola ha usato per settimane, smette di aiutare.

## Vera, ma inutile {#inutile}

Il primo limite non riguarda la verità della legge, che vale per qualunque superficie chiusa e qualunque distribuzione di carica. Riguarda la sua utilità. La legge dice quanto vale il flusso, cioè una somma del campo su tutta la superficie; per ricavare il campo in un punto serve una superficie su cui il campo sia costante, e questo accade soltanto quando la simmetria lo impone. Per un cubo carico uniformemente, per un disco o per un filo di lunghezza finita la simmetria è insufficiente: la legge resta vera, ma il campo va calcolato sommando i contributi di tutte le cariche, con la legge di Coulomb, o con un calcolatore.

Anche le formule semplici valgono soltanto lontano dai bordi. Il campo di un piano carico è costante finché la distanza dal piano è molto minore delle sue dimensioni; avvicinandosi al bordo di una lastra finita, il campo si incurva e si indebolisce. Fra le armature di un condensatore reale il campo è uniforme al centro e si allarga ai bordi, e la formula $\varepsilon_0 A/d$ è tanto più precisa quanto più la distanza è piccola rispetto alle armature.

## Il pianeta schiacciato {#schiacciato}

Ruggero passa alla gravità. Un pianeta che ruota si discosta dalla sfera: la rotazione lo schiaccia ai poli e lo allarga all'equatore. Il confronto fra la forza centrifuga all'equatore e la gravità si misura con il numero $q = \omega^2R^3/(GM)$, dove $\omega$ è la velocità angolare di rotazione. Per la Terra vale circa 3,5 millesimi, e il suo raggio equatoriale supera quello polare di circa 21 chilometri. Per il pianeta, che ruota in {{dh|1}} ore, $q$ vale circa {{qq|1}} millesimi, quasi il doppio della Terra, e il rigonfiamento equatoriale dovrebbe essere di qualche decina di chilometri, circa {{bulge|0}} chilometri secondo la stima più semplice. Su un pianeta schiacciato il campo cambia da un punto all'altro della superficie gaussiana sferica, e la gravità ai poli è più forte che all'equatore, perché i poli sono più vicini al centro e perché lì manca la forza centrifuga. Sulla Terra la differenza è di circa mezzo punto percentuale, da 9,78 metri al secondo quadrato all'equatore a 9,83 ai poli.

Le orbite delle sonde misurano proprio queste deviazioni dalla simmetria sferica, ed è per questo che dicono qualcosa dell'interno: un pianeta con la massa concentrata al centro si schiaccia meno di uno uniforme alla stessa velocità di rotazione.

## La gabbia che lascia passare {#gabbia}

Amaranta prende la parola sui conduttori. Il teorema che rende nullo il campo dentro una gabbia di Faraday vale per i campi elettrici statici o lenti, quando le cariche del conduttore hanno il tempo di ridistribuirsi. Per i campi che oscillano molto in fretta il discorso cambia: le cariche seguono il campo soltanto in uno strato sottile della superficie, lo spessore di penetrazione, e una lamina più sottile di quello strato lascia passare una parte del campo. Una gabbia di rame ferma bene le onde radio, ma un campo magnetico costante, come quello del pianeta, la attraversa senza accorgersene. Per schermare i campi magnetici lenti servono materiali magnetici speciali, leghe di nichel e ferro, che raccolgono le linee del campo magnetico e le deviano intorno allo spazio da proteggere.

Una seconda condizione riguarda le aperture. Una rete scherma le onde con lunghezza d'onda molto maggiore delle sue maglie e lascia passare quelle più corte, come la luce attraverso la porta di un forno a microonde. Un telefono avvolto nella carta di alluminio smette di ricevere, ma un telefono dentro una gabbia a maglie larghe continua a farlo.

## Il dielettrico che cede {#cede}

Anche i condensatori hanno un limite. Un dielettrico sopporta un campo massimo, oltre il quale si rompe: gli elettroni vengono strappati alle molecole, una scarica attraversa il materiale e lo danneggia. L'aria terrestre cede a circa tre milioni di volt per metro, la pellicola di polietilene a qualche centinaio di milioni, ma con difetti e bolle d'aria molto prima. La densità di energia di un condensatore, $\tfrac12\kappa\varepsilon_0 E^2$, è quindi limitata dal campo massimo del dielettrico, ed è il motivo per cui i condensatori ordinari immagazzinano poca energia rispetto alle batterie. Molti dielettrici, poi, smettono di essere lineari quando il campo cresce, e la loro costante dielettrica cambia con il campo.

## L'inverso del quadrato alla prova {#prova}

Ruggero chiude con il limite più profondo. Tutta la legge di Gauss poggia sul fatto che il campo cali esattamente come l'inverso del quadrato della distanza. Per il campo elettrico gli esperimenti con i gusci concentrici lo hanno confermato con una precisione straordinaria. Per la gravità le verifiche sono più difficili, perché la gravità fra oggetti di laboratorio è debolissima. Le bilance di torsione più sensibili, come quelle del gruppo Eöt-Wash dell'università di Washington, hanno controllato la legge di Newton fino a distanze di qualche decina di micrometri, senza trovare deviazioni. Alle scale opposte, nei campi intensissimi vicino alle stelle di neutroni e ai buchi neri, la gravità di Newton cede il posto alla relatività generale, e la legge di Gauss per la gravità resta valida soltanto come approssimazione.

## Riassunto {#riassunto}

La legge di Gauss vale sempre, ma serve a calcolare il campo soltanto quando la simmetria rende il campo costante sulla superficie; le formule del piano e del condensatore valgono lontano dai bordi. Un pianeta che ruota si schiaccia: per il pianeta il rapporto $q = \omega^2R^3/(GM)$ vale circa 6 millesimi, quasi il doppio della Terra, e la gravità ai poli supera quella all'equatore. Una gabbia di Faraday scherma i campi elettrici lenti e le onde più lunghe delle sue maglie, ma lascia passare i campi magnetici costanti e le onde più corte. I dielettrici cedono oltre un campo massimo, che limita l'energia dei condensatori. L'inverso del quadrato è verificato con precisione altissima per il campo elettrico e fino a decine di micrometri per la gravità, che nei campi intensi segue la relatività generale.

## Domande di controllo {#controllo}

::: esercizio Il piano finito [base]
Una lastra quadrata carica ha un lato di 1 m. Fino a quale distanza dal suo centro ti aspetti che la formula del piano infinito sia una buona approssimazione?
>>> soluzione
Finché la distanza è molto minore del lato, qualche centimetro: a distanze paragonabili al lato la lastra non appare più infinita e il campo cala.
:::

::: esercizio Il numero della Terra [medio]
Calcola $q = \omega^2R^3/(GM)$ per la Terra, con un giorno siderale di 86 164 s, $R = 6{,}378 \times 10^{6}$ m e $GM = 3{,}986 \times 10^{14}$ m³/s².
>>> soluzione
$\omega = 2\pi/86\,164 \approx 7{,}29 \times 10^{-5}$ rad/s, e $q = (7{,}29 \times 10^{-5})^2 \times (6{,}378 \times 10^{6})^3/3{,}986 \times 10^{14} \approx 3{,}5 \times 10^{-3}$.
:::

::: esercizio L'energia massima [avanzato]
Un condensatore a pellicola di polietilene, con $\kappa = 2{,}3$, lavora con un campo massimo di 200 MV/m. Quanta energia immagazzina al massimo per metro cubo di dielettrico, e quanta per chilogrammo, con una densità di 920 kg/m³?
>>> soluzione
$u = \tfrac12 \times 2{,}3 \times 8{,}854 \times 10^{-12} \times (2 \times 10^{8})^2 \approx 4{,}1 \times 10^{5}$ J/m³, cioè circa 440 J/kg: un migliaio di volte meno di una batteria al litio.
:::
