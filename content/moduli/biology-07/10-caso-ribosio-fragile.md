---
id: m10
titolo: Il ribosio, una molecola che non aspetta
sottotitolo: Misure di decomposizione, legge di Arrhenius e le tre vie d'uscita
tipo: caso
livello: applica
minuti: 45
luogo: raro:masso
concetti: ribosio; borato; legge di Arrhenius; tempo di dimezzamento; reazione del formosio
fonti: R. Larralde, M. P. Robertson, S. L. Miller, PNAS 92, 8158 (1995); A. Ricardo et al., Science 303, 196 (2004); Libro della galassia, capitolo «Miller-Urey e la sintesi prebiotica», sezione Zuccheri: la reazione del formosio
c-gr: g/9.81
---

Il masso di travertino depositato all'uscita della sorgente calda, a quaranta chilometri da {{colonia}}, porta sulla faccia esposta una crosta di borati che Lars Ekwall analizza da tre stagioni.

Il motivo di quell'interesse è il contenuto di questo modulo.

## La misura del 1995 {#misura}

Nel 1995 Rosa Larralde, Michael Robertson e Stanley Miller misurarono la velocità di decomposizione del ribosio in acqua a pH neutro.

| Temperatura | Tempo di dimezzamento |
|---|---|
| 100 °C | 73 minuti |
| 0 °C | 44 anni |

I due valori bastano a ricavare l'energia di attivazione con la legge di Arrhenius.

$$\ln\frac{k_2}{k_1} = -\frac{E_a}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

Il rapporto fra le costanti è l'inverso del rapporto fra i tempi di dimezzamento:

$$\frac{k_{100}}{k_0} = \frac{44 \times 365 \times 24 \times 60}{73} = 3{,}17\times10^{5} .$$

Con $T_1 = 273$ e $T_2 = 373$ kelvin:

$$E_a = R \, \frac{\ln(3{,}17\times10^{5})}{1/273 - 1/373} = 8{,}314 \times \frac{12{,}67}{9{,}82\times10^{-4}} = 107 \ \text{kJ/mol} .$$

Il valore permette di stimare i tempi di dimezzamento alle temperature intermedie.

| Temperatura | t₁⸝₂ stimato |
|---|---|
| 0 °C | 44 anni |
| 25 °C | circa 10 mesi |
| 60 °C | circa 3 giorni |
| 100 °C | 73 minuti |

Ogni dieci gradi in più il ribosio si decompone da tre a quattro volte più in fretta.

::: figura libro-ribosio
{"w":720,"h":310,"items":[{"t":"axes","o":[90,280],"x":[600,"temperatura (°C)"],"y":[240,"t½"],"sx":4.2,"sy":34,"xt":[[0,"0"],[25,"25"],[50,"50"],[75,"75"],[100,"100"]],"yt":[[0,"5 min"],[1,"1 ora"],[2,"9 ore"],[3,"4 giorni"],[4,"1 mese"],[5,"1 anno"],[6,"10 anni"],[7,"100 anni"]]},{"t":"plot","o":[90,280],"sx":4.2,"sy":34,"pts":[[0,6.6434527],[2,6.4942447],[4,6.3471902],[6,6.2022428],[8,6.0593577],[10,5.918491],[12,5.7796004],[14,5.6426446],[16,5.5075833],[18,5.3743776],[20,5.2429895],[22,5.113382],[24,4.9855192],[26,4.859366],[28,4.7348885],[30,4.6120534],[32,4.4908285],[34,4.3711823],[36,4.2530842],[38,4.1365043],[40,4.0214135],[42,3.9077834],[44,3.7955866],[46,3.6847959],[48,3.5753851],[50,3.4673287],[52,3.3606015],[54,3.2551793],[56,3.1510382],[58,3.0481551],[60,2.9465073],[62,2.8460726],[64,2.7468294],[66,2.6487568],[68,2.5518341],[70,2.4560412],[72,2.3613584],[74,2.2677666],[76,2.175247],[78,2.0837814],[80,1.9933517],[82,1.9039405],[84,1.8155308],[86,1.7281056],[88,1.6416488],[90,1.5561443],[92,1.4715764],[94,1.3879298],[96,1.3051897],[98,1.2233412],[100,1.1423701]],"c":"force2","w":2.4},{"t":"circle","p":[90.0,54.1,6],"c":"force"},{"t":"text","p":[102.0,70.1],"s":"44 anni","c":"force","size":11,"a":"start"},{"t":"circle","p":[510.0,241.2,6],"c":"force"},{"t":"text","p":[500.0,233.2],"s":"73 minuti","c":"force","size":11,"a":"end"},{"t":"circle","p":[195.0,112.6,4],"c":"muted"},{"t":"text","p":[203.0,106.6],"s":"circa 10 mesi","c":"muted","size":10,"a":"start"}]}
---
Tempo di dimezzamento del ribosio a pH 7 in funzione della temperatura, in scala logaritmica. I due punti sono le misure di Larralde e collaboratori; la linea è l'interpolazione con la legge di Arrhenius. Ogni dieci gradi in più il ribosio si decompone da tre a quattro volte più in fretta.
:::

## Che cosa implica {#implica}

Gli autori conclusero che il ribosio libero difficilmente avrebbe potuto accumularsi in un oceano tiepido, e che il primo materiale genetico forse non conteneva ribosio.

Il conto del valore stazionario rende il problema quantitativo.

Con una produzione generosa di dieci micromoli per litro all'anno, a venticinque gradi con tempo di dimezzamento di dieci mesi:

$$c_\infty = 1{,}443 \times 10 \times 0{,}83 = 12 \ \mu\text{mol/L} .$$

A zero gradi, con lo stesso apporto:

$$c_\infty = 1{,}443 \times 10 \times 44 = 635 \ \mu\text{mol/L} .$$

La differenza è un fattore cinquantatré, e corrisponde al rapporto fra i tempi di dimezzamento.

Il calcolo mostra un vantaggio del freddo che ricorre in tutta la chimica prebiotica: a zero gradi una molecola fragile vive cinquanta volte più a lungo che a venticinque.

## Le tre vie d'uscita {#vie}

La letteratura propone tre risposte all'obiezione, e tutte e tre hanno sostegno sperimentale.

**Prima via: il borato.** Il borato, presente nei minerali degli ambienti aridi, forma un complesso con gli zuccheri a cinque atomi di carbonio nella configurazione giusta, e li stabilizza.

**Seconda via: il freddo.** Un ambiente a zero gradi o sotto moltiplica per cinquanta o più il tempo disponibile.

**Terza via: evitare il ribosio libero.** Le sintesi di Sutherland costruiscono il nucleotide senza mai passare per lo zucchero libero, quindi la sua fragilità diventa irrilevante.

| Via d'uscita | Effetto sul tempo di dimezzamento | Richiede |
|---|---|---|
| borato | fattore 10-100 secondo la concentrazione | minerali di boro |
| freddo a 0 °C | fattore 50 rispetto a 25 °C | clima adatto |
| sintesi che lo evita | irrilevante | rete cianosolfidica |

## Il borato di questo masso {#borato}

La crosta del masso contiene borati perché la sorgente calda è alimentata da rocce ricche di boro, e l'evaporazione li concentra.

Ekwall ha misurato la concentrazione di borato nelle pozze alimentate da quella sorgente e il tempo di dimezzamento del ribosio aggiunto in soluzione. Le pozze sono alcaline, e a quel pH il ribosio si decompone circa due volte più in fretta che in acqua neutra.

| Borato (mmol/L) | t₁⸝₂ del ribosio a 10 °C |
|---|---|
| 0 | 4,1 anni |
| 1 | 11 anni |
| 5 | 38 anni |
| 20 | 102 anni |
| 60, fine stagione secca | 190 anni |

Il tempo cresce di un fattore quarantasei passando dall'assenza di borato alla concentrazione di fine stagione.

L'andamento si allontana dalla proporzionalità man mano che il complesso si avvicina alla saturazione. Oltre venti millimoli per litro quasi tutto il ribosio è complessato, e l'aumento ulteriore rende poco.

Combinando borato e temperatura, nelle pozze locali in stagione fredda il ribosio ha un tempo di dimezzamento stimato di trecento anni, contro i dieci mesi di un oceano tiepido senza borato.

Il fattore complessivo è di circa trecentosessanta, e questo è il risultato che il programma presenta come la propria risposta all'obiezione di Larralde.

## Che cosa resta aperto {#aperto}

Il modulo chiude con due riserve, che il registro delle pozze annota accanto al risultato.

**Prima riserva.** Il borato stabilizza il ribosio e blocca anche il suo gruppo diolico, cioè proprio la parte che deve reagire per formare il nucleotide. La stabilizzazione e la reattività si contendono lo stesso sito.

**Seconda riserva.** Trecento anni restano pochissimi in termini geologici, quindi la via del borato risolve il problema solo se le reazioni successive avvengono in quel tempo.

La combinazione delle due riserve è il motivo per cui la terza via, quella che evita del tutto il ribosio libero, è oggi considerata la più promettente.

## Perché proprio il ribosio {#proprio}

Prima di accettare l'obiezione conviene chiedersi perché la vita usi uno zucchero tanto fragile, quando la miscela del formosio ne offre decine.

Le risposte proposte sono tre, e nessuna è conclusiva.

**Prima risposta: la geometria.** L'anello a cinque atomi del ribosio, nella conformazione che assume nell'RNA, dispone i gruppi reattivi agli angoli giusti per formare una doppia elica regolare. Zuccheri a sei atomi danno eliche con passo diverso e appaiamento peggiore.

**Seconda risposta: la reattività selettiva.** Il ribosio ha un gruppo idrossilico in più rispetto al desossiribosio, e quel gruppo rende l'RNA catalitico oltre che informazionale. La fragilità e la capacità catalitica hanno la stessa origine.

**Terza risposta: nessuna, è un accidente.** Il ribosio potrebbe essere stato scelto per ragioni contingenti e conservato perché cambiarlo era impossibile.

| Risposta | Previsione verificabile | Stato |
|---|---|---|
| geometria | acidi nucleici con altri zuccheri appaiano peggio | verificata in parte |
| reattività | la catalisi richiede l'ossidrile in più | verificata |
| accidente | nessuna previsione | non verificabile |

La seconda riga ha il sostegno più forte, perché i ribozimi conosciuti usano quel gruppo idrossilico nel meccanismo catalitico.

La prima riga ha un sostegno parziale: acidi nucleici sintetici con zuccheri diversi, come quelli a quattro atomi di carbonio, formano doppie eliche stabili, in qualche caso più stabili di quelle dell'RNA.

Quel risultato indebolisce l'argomento geometrico e rafforza il terzo, cioè che la scelta del ribosio possa essere stata contingente.

Il registro delle pozze annota la conseguenza per l'astrobiologia: se la scelta è contingente, un'altra biologia potrebbe usare un altro zucchero, e cercare ribosio nei campioni extraterrestri sarebbe cercare la cosa sbagliata.

## Che cosa cercare al posto del ribosio {#alposto}

L'osservazione precedente ha una ricaduta operativa sul programma.

Il laboratorio ha aggiunto all'elenco dei composti monitorati tre molecole alternative, due zuccheri e un poliolo, scelte perché le vie di sintesi li producono in quantità confrontabili.

| Molecola | Atomi di carbonio | Abbondanza nel formosio locale | t₁⸝₂ a 10 °C |
|---|---|---|---|
| ribosio | 5 | 0,8 % | 4,1 anni |
| arabinosio | 5 | 1,2 % | 5,8 anni |
| treosio | 4 | 3,4 % | 19 anni |
| glicerolo | 3 | 7,1 % | oltre 1 000 anni |

La colonna di destra mostra una regolarità: le molecole più piccole sono più stabili, perché hanno meno gruppi idrossilici adiacenti e quindi meno vie di degradazione.

Il treosio, con quattro atomi di carbonio, è quattro volte più abbondante del ribosio e cinque volte più stabile, quindi in un ambiente concentrante si accumula venti volte di più.

Questa è la ragione per cui gli acidi nucleici a base di treosio sono oggi fra i candidati più studiati come precursori dell'RNA, e il programma ne misura la concentrazione in tutte le pozze dalla terza stagione.

I valori misurati, fino a 23 micromoli per litro nelle fessure con borato, sono i più alti ottenuti per qualunque zucchero del programma.

## Domande {#esercizi}

::: esercizio L'energia di attivazione [base]
Perché due soli tempi di dimezzamento bastano a ricavare l'energia di attivazione?
>>> soluzione
Perché la legge di Arrhenius lega il rapporto fra due costanti di velocità alla differenza fra gli inversi delle due temperature, con l'energia di attivazione come unica incognita.
:::

::: esercizio Il vantaggio del freddo [medio]
Quale concentrazione stazionaria raggiunge il ribosio a 10 °C senza borato, con una produzione di 10 µmol/(L·anno)?
>>> soluzione
Con $t_{1/2} = 4{,}1$ anni, $c_\infty = 1{,}443 \times 10 \times 4{,}1 = 59$ micromoli per litro.
:::

::: esercizio La saturazione del complesso [avanzato]
L'effetto del borato cresce meno che proporzionalmente con la concentrazione. Ricavare dai dati la costante di complessazione approssimativa e discutere il limite della protezione.
>>> soluzione
Se la frazione protetta vale $K[B]/(1+K[B])$ e il tempo di dimezzamento cresce in proporzione inversa alla frazione libera, allora $t_{1/2}/t_0 = 1 + K[B]$. Dai dati a 1 millimole per litro si ricava $K \approx 1{,}7$ litri per millimole, a 5 millimoli $K \approx 1{,}7$, a 20 millimoli $K \approx 1{,}2$ e a 60 millimoli $K \approx 0{,}76$.
:::
