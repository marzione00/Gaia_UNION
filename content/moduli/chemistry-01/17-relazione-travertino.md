---
id: m17
titolo: Relazione di campo sul travertino
sottotitolo: Densità apparente, densità dei granuli e porosità di una roccia bucherellata, con la consegna per la relazione e la griglia di valutazione
tipo: relazione
livello: approfondisci
minuti: 90
luogo: raro:travertino
concetti: misura della densità di solidi e liquidi; principio di Archimede; incertezza e cifre significative; propagazione dell'incertezza in un rapporto; densità dei miscugli
fonti: UNI EN 1936:2007, Metodi di prova per pietre naturali. Determinazione delle masse volumiche reale e apparente e della porosità totale e aperta; ASTM C97/C97M-18, Standard Test Methods for Absorption and Bulk Specific Gravity of Dimension Stone; Libro della galassia, capitolo «Materia, proprietà e densità», paragrafo «Il metodo di Archimede»
c-md: 512.4
c-ms: 531.0
c-mi: 318.9
c-vb: (ms-mi)/0.9972
c-rb: md/vb
c-po: (ms-md)/(ms-mi)*100
c-rg: md/(md-mi)*0.9972
c-pt: (1-rb/2.71)*100
c-pc: pt-po
---
## Il contesto {#contesto}

Poco lontano dalla sorgente calda, un deposito di travertino forma una serie di terrazze chiare. Il travertino è un calcare che precipita dalle acque ricche di carbonato, e cresce in strati porosi pieni di cavità, di canali e di impronte di alghe e di bolle. La colonia vorrebbe usarlo come pietra da costruzione per i muri di un nuovo magazzino, ma un materiale poroso assorbe acqua, e l'acqua che gela nelle notti più fredde delle alture può spaccarlo. Prima di scegliere servono tre numeri: quanto è denso il blocco nel suo insieme, quanto sono densi i granuli minerali che lo formano e quanta parte del suo volume è occupata da pori aperti verso l'esterno.

Questo modulo è una consegna di scrittura scientifica. Descrive la misura, fornisce i dati raccolti da un gruppo della scuola di {{colonia}} e chiede di scrivere una relazione completa, valutata con la griglia riportata alla fine.

## Il metodo delle tre pesate {#metodo}

Il metodo, codificato nelle norme europee e americane sulle pietre naturali, richiede soltanto una bilancia, un recipiente d'acqua e un sostegno per la pesata idrostatica. Su ogni campione si fanno tre pesate.

1. Massa secca $m_s$: il campione viene essiccato in stufa a 70 gradi fino a massa costante, poi pesato.
2. Massa satura $m_{sat}$: il campione viene immerso in acqua finché i pori aperti si riempiono, di solito per due giorni, poi estratto, asciugato in superficie con un panno umido e pesato subito.
3. Massa immersa $m_i$: il campione saturo viene pesato appeso sotto la bilancia, completamente immerso.

Dalle tre pesate si ricavano tre volumi. Il volume esterno del campione, pori compresi, è quello dell'acqua spostata dal campione saturo: $V_{ap} = (m_{sat} - m_i)/\rho_w$. Il volume dei pori aperti è quello dell'acqua assorbita: $V_p = (m_{sat} - m_s)/\rho_w$. Il volume dei granuli, compresi gli eventuali pori chiusi inaccessibili all'acqua, è la differenza: $V_g = (m_s - m_i)/\rho_w$.

Ne seguono le tre grandezze cercate:

$$\rho_{ap} = \frac{m_s}{V_{ap}}, \qquad \rho_g = \frac{m_s}{V_g}, \qquad \phi_o = \frac{V_p}{V_{ap}} = \frac{m_{sat} - m_s}{m_{sat} - m_i} .$$

La prima è la densità apparente, quella del blocco come si presenta. La seconda è la densità dei granuli, che le norme chiamano massa volumica reale quando si misura su polvere fine. La terza è la porosità aperta, la frazione del volume esterno occupata da pori raggiungibili dall'acqua.

## I dati {#dati}

Il gruppo ha raccolto il campione su una terrazza a mezza altezza, lo ha squadrato in un blocchetto di circa sei centimetri di lato e lo ha misurato a {{Tc|0}} gradi, con acqua distillata di densità 0,9972 grammi per centimetro cubo e una bilancia con risoluzione di un decimo di grammo.

| Pesata | Massa (g) |
|---|---:|
| Secca | {{md|1}} |
| Satura | {{ms|1}} |
| Immersa | {{mi|1}} |

Con questi dati il volume esterno risulta di circa {{vb|1}} centimetri cubi, la densità apparente di {{rb|3}} grammi per centimetro cubo, la porosità aperta di circa il {{po|1}}% e la densità dei granuli di {{rg|3}} grammi per centimetro cubo.

Un confronto ulteriore è utile. Il minerale che forma il travertino, la calcite, ha una densità di 2,71 grammi per centimetro cubo. Se tutti i pori fossero aperti, la densità dei granuli misurata coinciderebbe con quella della calcite. È invece più bassa: una parte dei pori è chiusa, isolata dentro i granuli, e l'acqua non la raggiunge. La porosità totale, calcolata dal confronto fra la densità apparente e quella della calcite, è di circa il {{pt|1}}%, e la porosità chiusa di circa il {{pc|1}}%.

## La consegna {#consegna}

Scrivi una relazione lunga al massimo quattro pagine, che contenga:

- un titolo e uno scopo, formulato come domanda a cui la misura risponde;
- la descrizione del metodo, con le formule e il significato di ogni simbolo;
- i dati grezzi in una tabella, con le unità e le risoluzioni degli strumenti;
- l'elaborazione, con i passaggi che portano dalle tre pesate alle tre grandezze;
- una stima dell'incertezza della porosità aperta, considerando che le tre pesate hanno un'incertezza di un decimo di grammo e che l'asciugatura superficiale del campione saturo può lasciare o togliere fino a mezzo grammo d'acqua;
- una discussione che confronti la densità dei granuli con quella della calcite e spieghi la differenza;
- una conclusione che risponda alla domanda della colonia: il travertino di questa terrazza è adatto ai muri del magazzino, sapendo che le norme considerano poco gelive le pietre con porosità aperta inferiore a qualche per cento?

## La griglia di valutazione {#griglia}

| Criterio | Che cosa si guarda | Punti |
|---|---|---:|
| Scopo e struttura | Domanda chiara, sezioni nell'ordine indicato, testo comprensibile a chi non ha assistito alla misura | 3 |
| Metodo | Formule corrette, simboli definiti, spiegazione del ruolo di ciascuna pesata | 4 |
| Dati ed elaborazione | Tabella con unità, calcoli verificabili, cifre significative coerenti con le incertezze | 4 |
| Incertezze | Distinzione fra incertezza delle pesate ed errore sistematico dell'asciugatura, con l'effetto di ciascuna sulla porosità | 4 |
| Discussione | Interpretazione della differenza fra densità dei granuli e densità della calcite | 3 |
| Conclusione | Risposta motivata alla domanda della colonia, con i limiti di una misura su un solo campione | 2 |

Il totale è di venti punti. Una relazione che riporti i risultati senza dire da quali formule e con quali dati sono stati ottenuti perde i punti del metodo e dell'elaborazione, anche se i numeri sono giusti.

## Domande di controllo {#controllo}

::: esercizio L'asciugatura [avanzato]
Se nell'asciugatura del campione saturo resta in superficie mezzo grammo d'acqua in più, come cambiano la densità apparente e la porosità aperta?
>>> soluzione
La massa satura cresce di 0,5 grammi. Il volume esterno calcolato cresce di circa 0,5 centimetri cubi, e la densità apparente diminuisce di circa lo 0,2%. Il volume dei pori cresce della stessa quantità, e la porosità aperta sale da circa il {{po|1}}% a circa il 9,0%: l'errore relativo sulla porosità è molto maggiore di quello sulla densità.
:::
