---
id: m20
titolo: Problemi sui pennacchi
sottotitolo: Fuga, energia, flussi e proporzioni
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: velocità di fuga; velocità orbitale; metanogenesi; energia libera di reazione; salinità; fosfati; pennacchio
fonti: quaderno delle sorgenti di {{colonia}}, raccolta di problemi; Libro della galassia, capitolo «Encelado e i suoi pennacchi», sezione Problemi
c-gr: g/9.81
c-albp: 100*albedo
---

Il relitto del primo trattore da trasporto, lasciato sul bordo della fascia come deposito, ospita le sessioni di esercizio del programma.

## I dati {#dati}

| Grandezza | Simbolo | Valore |
|---|---|---|
| raggio di Encelado | $R$ | 252,1 chilometri |
| massa | $M$ | $1{,}08\times10^{20}$ chilogrammi |
| densità | $\rho$ | 1 609 chilogrammi al metro cubo |
| costante di gravitazione | $G$ | $6{,}674\times10^{-11}$ unità del sistema internazionale |
| potenza della regione polare | $P$ | 16 gigawatt |
| area della regione polare | $A$ | 72 000 chilometri quadrati |
| flusso di vapore | | 200 chilogrammi al secondo |
| costante dei gas | $R_g$ | 8,314 joule per mole e per kelvin |

L'ultima riga serve soltanto nei problemi sull'energia libera, e le prime sei in quelli di meccanica e di bilancio termico.

| Grandezza di {{pianeta}} | Valore |
|---|---|
| gravità | {{g|2}} metri al secondo quadrato |
| velocità di fuga | {{vesc|2}} chilometri al secondo |
| raggio | {{R|0}} chilometri |

Le tre righe servono nei problemi di confronto fra il satellite e il pianeta della colonia.

## Avvertenze {#avvertenze}

Le soluzioni riportano due cifre significative, perché i dati di partenza raramente ne giustificano di più. Nei problemi sull'energia libera si assume la temperatura di 273 kelvin, prossima a quella stimata per il fondo dell'oceano. I valori del pennacchio variano con l'attività del satellite, e un risultato che differisca di un fattore due dal valore atteso va considerato compatibile.

## Come impostare i problemi {#impostazione}

I problemi di questa raccolta appartengono a tre famiglie, e ciascuna ha un procedimento tipico. La prima famiglia riguarda la meccanica del satellite: velocità di fuga, gravità superficiale, velocità orbitale, densità. Il procedimento consiste nell'applicare una relazione nota ai dati della tavola, con attenzione alle unità: il raggio va espresso in metri invece che in chilometri, e le potenze di dieci vanno riportate per esteso durante il calcolo per evitare errori di esponente. Il controllo finale consiste nel verificare l'ordine di grandezza: la velocità di fuga di un corpo di duecentocinquanta chilometri di raggio e densità vicina a quella del ghiaccio deve risultare di centinaia di metri al secondo.

La seconda famiglia riguarda i flussi: massa espulsa, idrogeno prodotto, potenza disponibile, spessore di ghiaccio fuso. Il procedimento consiste nel moltiplicare una portata per un tempo e nel convertire fra massa, moli ed energia. L'errore più frequente riguarda il passaggio dalle frazioni in volume a quelle in massa, che richiede il rapporto fra le masse molari: una frazione in volume dello 0,9 per cento di idrogeno in vapore d'acqua corrisponde a una frazione in massa dieci volte minore, perché la molecola d'acqua pesa nove volte quella di idrogeno. Il controllo consiste nel confrontare il risultato con una grandezza familiare, come la portata di un ruscello o il consumo di una città.

La terza famiglia riguarda l'energia libera. Il procedimento consiste nel calcolare il quoziente di reazione dalle concentrazioni, prenderne il logaritmo naturale, moltiplicarlo per il prodotto della costante dei gas e della temperatura e sommarlo all'energia libera standard. L'errore più frequente riguarda gli esponenti stechiometrici: l'idrogeno compare nella reazione con coefficiente quattro, quindi la sua concentrazione compare al quarto grado nel quoziente, e un fattore due sulla concentrazione produce un fattore sedici sul quoziente. Il controllo consiste nel verificare che il termine logaritmico resti piccolo rispetto al termine standard, condizione che vale finché il quoziente si mantiene entro alcuni ordini di grandezza dall'unità.

Una raccomandazione vale per tutte e tre le famiglie. I dati di partenza hanno due o tre cifre significative, e il risultato va arrotondato di conseguenza: un valore riportato con sei cifre suggerisce una precisione inesistente e nasconde l'incertezza vera, che per molte grandezze del pennacchio raggiunge un fattore due. Le soluzioni della raccolta riportano due cifre, e il registro delle sorgenti chiede che le relazioni tecniche facciano altrettanto, indicando accanto a ciascun risultato se l'incertezza derivi dalla misura, dal modello o da entrambi.

## Problemi {#esercizi}

::: esercizio Velocità di fuga [base]
Calcola la velocità di fuga di Encelado.
>>> soluzione
$v_f=\sqrt{2GM/R}=\sqrt{2\cdot 6{,}674\times10^{-11}\cdot 1{,}08\times10^{20}/2{,}521\times10^{5}}=239$ metri al secondo.
:::

::: esercizio Gravità superficiale [base]
Calcola l'accelerazione di gravità alla superficie.
>>> soluzione
$g=GM/R^2=6{,}674\times10^{-11}\cdot 1{,}08\times10^{20}/(2{,}521\times10^{5})^2=0{,}113$ metri al secondo quadrato, circa un novantesimo di quella terrestre.
:::

::: esercizio Il rapporto fra le due velocità [base]
Quanto vale il rapporto fra velocità di fuga e velocità orbitale rasente?
>>> soluzione
$v_f/v_o=\sqrt{2GM/R}/\sqrt{GM/R}=\sqrt{2}=1{,}41$, indipendente dal corpo. Per Encelado: 239 contro 169 metri al secondo.
:::

::: esercizio Flusso di calore [base]
Calcola il flusso di calore medio della regione polare sud.
>>> soluzione
$16\times10^{9}/7{,}2\times10^{10}=0{,}22$ watt per metro quadrato, circa tre volte il flusso geotermico medio terrestre.
:::

::: esercizio Massa espulsa in un anno [medio]
Quanta massa esce dai getti in un anno terrestre, e quale frazione del satellite rappresenta?
>>> soluzione
$200\cdot 3{,}156\times10^{7}=6{,}3\times10^{9}$ chilogrammi, cioè $5{,}8\times10^{-11}$ della massa: per perdere l'uno per cento servirebbero 171 milioni di anni.
:::

::: esercizio Confronto con {{pianeta}} [medio]
Quante volte la velocità di fuga di {{pianeta}} supera quella di Encelado?
>>> soluzione
{{vesc|2}} chilometri al secondo contro 0,239: il rapporto vale circa trentasette, e per questo il vapore che esce da una sorgente locale ricade mentre quello di Encelado si disperde.
:::

::: esercizio Velocità delle molecole [medio]
Calcola la velocità media delle molecole d'acqua a 273 kelvin e confrontala con la velocità di fuga.
>>> soluzione
$\bar v=\sqrt{8R_gT/\pi M_m}$ con $M_m=0{,}018$ chilogrammi per mole dà 567 metri al secondo, 2,37 volte la velocità di fuga: una parte del vapore se ne va comunque.
:::

::: esercizio Densità e composizione [medio]
Che cosa indica una densità di 1 609 chilogrammi al metro cubo?
>>> soluzione
Una miscela di ghiaccio, densità circa 920, e roccia, densità circa 3 000: risolvendo per le frazioni in volume si ottiene circa il 67 per cento di ghiaccio e il 33 di roccia, da cui un nucleo roccioso avvolto dall'acqua.
:::

::: esercizio Idrogeno espulso [medio]
Con una frazione in volume dello 0,9 per cento, quante moli di idrogeno escono in un anno?
>>> soluzione
La frazione in massa vale $0{,}009\cdot 2/18=0{,}001$, cioè $6{,}3\times10^{6}$ chilogrammi all'anno, pari a $3{,}2\times10^{9}$ moli.
:::

::: esercizio Energia libera [avanzato]
Calcola l'energia libera della metanogenesi con $Q=10^{-3}$ e $\Delta G^\circ=-131$ kilojoule per mole a 273 kelvin.
>>> soluzione
$\Delta G=-131\,000+8{,}314\cdot 273\cdot\ln(10^{-3})=-131\,000-15\,700=-147$ kilojoule per mole. Il termine logaritmico vale poco più di un decimo del termine standard, e un errore di un fattore dieci su $Q$ sposta il risultato di soli 5,2 kilojoule per mole.
:::

::: esercizio Potenza disponibile [avanzato]
Stima la potenza ricavabile consumando tutto l'idrogeno espulso a sessanta kilojoule per mole.
>>> soluzione
$3{,}2\times10^{9}$ moli all'anno per 60 000 joule danno $1{,}9\times10^{14}$ joule all'anno, cioè sei megawatt: meno di un millesimo della potenza termica della regione polare, e il rapporto misura quanto poco dell'energia mareale finisca in energia chimica.
:::

::: esercizio Fosfato nell'oceano [avanzato]
Se l'oceano contiene almeno cento volte il fosfato degli oceani terrestri, quale concentrazione minima ne segue?
>>> soluzione
Prendendo come riferimento da 0,5 a 3 micromoli al litro si ottengono da 50 a 300 micromoli al litro. Il valore va trattato come un limite inferiore, perché viene dai sali dei granelli e dipende dal modello di cristallizzazione.
:::

::: esercizio Il bilancio della crosta [avanzato]
Con 16 gigawatt dissipati, quanto ghiaccio fonderebbe in un anno se tutto il calore andasse in fusione?
>>> soluzione
Il calore latente di fusione del ghiaccio vale $3{,}34\times10^{5}$ joule per chilogrammo, e l'energia annua è $16\times10^{9}\cdot 3{,}156\times10^{7}=5{,}0\times10^{17}$ joule: ne seguirebbero $1{,}5\times10^{12}$ chilogrammi, cioè 1,5 chilometri cubi. Su 72 000 chilometri quadrati corrisponde a uno strato di due centimetri all'anno, e poiché la crosta resta spessa il calore in gran parte attraversa il ghiaccio invece di fonderlo.
:::

## Fonti {#fonti}

Quaderno delle sorgenti di {{colonia}}, raccolta di problemi della quarta stagione. Libro della galassia, capitolo «Encelado e i suoi pennacchi», sezione Problemi.
