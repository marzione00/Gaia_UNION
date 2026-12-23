---
id: m03
titolo: Nernst, Gibbs e Faraday
sottotitolo: Il potenziale fuori dalle condizioni standard, il legame con l'equilibrio e il conto della corrente
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: forza elettromotrice; energia di Gibbs ed elettrochimica; equazione di Nernst; costante di Faraday; leggi di Faraday; elettrolisi
fonti: W. Nernst, Die elektromotorische Wirksamkeit der Ionen, Zeitschrift für physikalische Chemie 4 (1889) 129-181; M. Faraday, Experimental Researches in Electricity, Seventh Series, Philosophical Transactions 124 (1834) 77-122; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 20-4, 20-5 e 20-8; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6C; Libro della galassia, capitolo «Ossidazione, riduzione ed elettrochimica», sezioni «Tensione, energia di Gibbs e costante di equilibrio», «L’equazione di Nernst» e «Le leggi di Faraday»
---

## Dal potenziale all'energia {#energia}

Il legame fra elettrochimica e termodinamica sta in una sola relazione, e tutto il resto del capitolo ne discende.

Il lavoro elettrico massimo che una cella può compiere vale la carica trasferita per la differenza di potenziale. La carica di una mole di elettroni è la **costante di Faraday**, $F = 96\,485$ coulomb per mole, quindi per una reazione che trasferisce $n$ moli di elettroni il lavoro vale $nFE$.

Poiché il lavoro massimo diverso da quello di volume eguaglia la variazione di energia di Gibbs cambiata di segno:

$$\Delta G = -nFE .$$

In condizioni standard, $\Delta G^\circ = -nFE^\circ$.

La relazione spiega perché una forza elettromotrice positiva significhi reazione spontanea: positiva la $E$, negativa la $\Delta G$.

Dà anche il collegamento con la costante di equilibrio, che il pianeta dell'equilibrio ha introdotto. Poiché $\Delta G^\circ = -RT\ln K$:

$$E^\circ = \frac{RT}{nF}\ln K .$$

A 298 kelvin il coefficiente vale $0{,}0257/n$ volt, cioè $0{,}0592/n$ se si usa il logaritmo decimale. Ne segue che una forza elettromotrice di 0,0592 volt con un elettrone scambiato corrisponde a una costante di equilibrio di dieci, e che una cella da 1,10 volt con due elettroni corrisponde a una costante di $10^{37}$.

## L'equazione di Nernst {#nernst}

I potenziali tabulati valgono in condizioni standard, cioè con tutte le specie a attività unitaria. Fuori da quelle condizioni il potenziale cambia, e la relazione che lo dà è l'**equazione di Nernst**.

Si parte da $\Delta G = \Delta G^\circ + RT\ln Q$, dove $Q$ è il quoziente di reazione del pianeta dell'equilibrio, e si sostituisce la relazione con il potenziale:

$$-nFE = -nFE^\circ + RT\ln Q ,$$

da cui, dividendo per $-nF$:

$$E = E^\circ - \frac{RT}{nF}\ln Q .$$

A 298 kelvin, con i logaritmi decimali:

$$E = E^\circ - \frac{0{,}0592}{n}\log Q .$$

L'equazione ha la stessa struttura di quella di Henderson-Hasselbalch: una costante meno il logaritmo di un rapporto, con un coefficiente che dipende dal numero di elettroni.

## Che cosa l'equazione dice {#dice}

Tre conseguenze meritano di essere fissate.

**Il potenziale dipende dalle concentrazioni.** Una pila di Daniell con il rame a 0,01 molari invece che a 1, e lo zinco a 1, ha $Q = 1/0{,}01 = 100$, quindi $E = 1{,}10 - (0{,}0592/2)\log 100 = 1{,}10 - 0{,}059 = 1{,}04$ volt.

**Il potenziale cala mentre la pila funziona.** Scaricandosi, i reagenti si consumano e i prodotti si accumulano, quindi $Q$ cresce e $E$ cala. Quando $Q$ raggiunge $K$, il potenziale si annulla: la pila è scarica, cioè la reazione ha raggiunto l'equilibrio.

**Una cella a concentrazione produce tensione.** Due elettrodi identici in soluzioni dello stesso ione a concentrazioni diverse formano una cella con $E^\circ = 0$ e $Q \neq 1$, quindi con tensione non nulla. Per il rame a 1 molare contro 0,001 molari, $E = -(0{,}0592/2)\log(0{,}001/1) = 0{,}089$ volt.

L'ultimo caso è quello su cui si fondano gli elettrodi di misura, dal pH-metro in poi: il vetro di un elettrodo a pH è una cella a concentrazione per gli ioni idrogeno.

::: figura libro-nernst
{"w":660,"h":290,"items":[{"t":"line","p":[80,250,620,250],"c":"ax","w":1.4},{"t":"arrow","p":[330,282,330,22],"c":"ax","w":1.6,"head":9},{"t":"text","p":[338,30],"s":"E (V)","c":"ax","size":12,"a":"start"},{"t":"text","p":[618,236],"s":"log Q","c":"ax","size":12,"a":"end"},{"t":"line","p":[90,246,90,254],"c":"ax","w":1.2},{"t":"text","p":[90,270],"s":"−6","c":"muted","size":11},{"t":"line","p":[170,246,170,254],"c":"ax","w":1.2},{"t":"text","p":[170,270],"s":"−4","c":"muted","size":11},{"t":"line","p":[250,246,250,254],"c":"ax","w":1.2},{"t":"text","p":[250,270],"s":"−2","c":"muted","size":11},{"t":"line","p":[410,246,410,254],"c":"ax","w":1.2},{"t":"text","p":[410,270],"s":"2","c":"muted","size":11},{"t":"line","p":[490,246,490,254],"c":"ax","w":1.2},{"t":"text","p":[490,270],"s":"4","c":"muted","size":11},{"t":"line","p":[570,246,570,254],"c":"ax","w":1.2},{"t":"text","p":[570,270],"s":"6","c":"muted","size":11},{"t":"line","p":[326,194.0,334,194.0],"c":"ax","w":1.2},{"t":"text","p":[320,198.0],"s":"1,0","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,138.0,334,138.0],"c":"ax","w":1.2},{"t":"text","p":[320,142.0],"s":"1,1","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,82.0,334,82.0],"c":"ax","w":1.2},{"t":"text","p":[320,86.0],"s":"1,2","c":"muted","size":11,"a":"end"},{"t":"plot","o":[330,250],"sx":40,"sy":560,"pts":[[-6,0.380478],[6,0.025522]],"c":"force2","w":2.6},{"t":"circle","p":[330,136.3,5],"c":"force4"},{"t":"text","p":[342,130.3],"s":"Q = 1: E = E° = 1,103 V","c":"force4","size":12,"a":"start"},{"t":"circle","p":[410,169.4,5],"c":"force3"},{"t":"text","p":[420,157.4],"s":"[Cu²⁺] = 0,010 M: 1,044 V","c":"force3","size":12,"a":"start"},{"t":"text","p":[98.0,177.2],"s":"pendenza: −0,0296 V per unità di log Q","c":"muted","size":11,"a":"start"}]}
---
Tensione della pila di Daniell a $25\,^\circ\mathrm C$ in funzione del logaritmo del quoziente di reazione. Ogni fattore dieci in $Q$ abbassa la tensione di $0{,}0296\un{V}$. Mentre la pila funziona gli ioni rame si consumano e gli ioni zinco si accumulano, $Q$ cresce e la tensione diminuisce; si annullerebbe all'equilibrio, con $\log Q=37{,}3$.
:::

## Le leggi di Faraday {#faraday}

L'elettrolisi è il processo inverso della pila: una corrente imposta dall'esterno costringe una reazione non spontanea ad avvenire. L'impianto di Beatrix Keller lo fa tutti i giorni, e il conto della corrente necessaria segue due leggi che Michael Faraday stabilì nel 1834.

**Prima legge.** La quantità di sostanza trasformata a un elettrodo è proporzionale alla carica che vi è passata.

**Seconda legge.** A parità di carica, le quantità di sostanze diverse trasformate stanno fra loro come i rispettivi equivalenti, cioè come le masse molari divise per il numero di elettroni scambiati.

Le due leggi si riassumono in una formula:

$$m = \frac{Q\,M}{nF} = \frac{I\,t\,M}{nF} ,$$

dove $m$ è la massa depositata, $Q$ la carica in coulomb, $I$ la corrente in ampere, $t$ il tempo in secondi, $M$ la massa molare e $n$ il numero di elettroni per ione.

## Un conto dell'impianto {#conto}

L'impianto elettrolitico di {{colonia}} raffina rame, e il conto che segue è quello che la procedura prescrive per ogni cella.

Una cella lavora a 220 ampere per ventidue ore di ogni giorno terrestre. La carica giornaliera vale $220 \times 22 \times 3600 = 1{,}742\times10^{7}$ coulomb.

Il rame si deposita come $\mathrm{Cu^{2+}} + 2\,\mathrm{e^-} \rightarrow \mathrm{Cu}$, quindi $n = 2$, e la massa molare vale 63,55 grammi su mole.

$$m = \frac{1{,}742\times10^{7} \times 63{,}55}{2 \times 96\,485} = 5\,737 \ \text{g} ,$$

cioè 5,74 chilogrammi al giorno per cella. Con quaranta celle, la produzione è di 230 chilogrammi al giorno.

La resa di corrente effettiva, misurata pesando i catodi, vale il 94 per cento: il resto della carica va in reazioni parassite, soprattutto riduzione di ioni ferrici che il bagno contiene. La produzione reale è quindi di 216 chilogrammi al giorno.

## L'energia che serve {#energiaserve}

Il conto della corrente dà la massa, e il conto dell'energia richiede anche la tensione.

La tensione di cella dell'impianto vale 0,28 volt, contro i 0,00 che la termodinamica richiederebbe per la raffinazione, dove anodo e catodo sono entrambi di rame e la reazione complessiva è un trasporto di metallo da un elettrodo all'altro.

La differenza va interamente in perdite: resistenza dell'elettrolita, resistenza dei contatti, sovratensioni agli elettrodi. Il modulo sui limiti tratta l'ultimo termine.

L'energia per cella vale $0{,}28 \times 220 \times 22 = 1\,355$ wattora al giorno, cioè 251 wattora per chilogrammo di rame effettivamente raffinato. Il valore si confronta con i 1 500 wattora per chilogrammo dell'estrazione elettrolitica dal minerale, dove la tensione di cella vale 1,7 volt perché la reazione complessiva è una vera riduzione.

Beatrix Keller fa notare che il fattore sei fra raffinazione ed estrazione è la ragione per cui la colonia ricicla tutto il rame che può: riciclare costa un sesto di estrarre.

## Un conto di corrosione {#corrosione}

Le leggi di Faraday si applicano anche alla corrosione, perché una corrosione è una cella galvanica cortocircuitata, e il conto è quello che Ivan Horvat esegue su ogni misura.

Una corrente di corrosione di $i$ ampere per metro quadrato corrode, in un anno terrestre, una massa per unità di superficie pari a

$$\frac{m}{S} = \frac{i \times 3{,}156\times10^{7} \times M}{nF} ,$$

e dividendo per la densità si ottiene lo spessore perduto.

Per l'acciaio, con $M = 55{,}85$, $n = 2$ e densità 7 870 chilogrammi per metro cubo, il conto dà una relazione comoda: una densità di corrente di un milliampere per metro quadrato corrisponde a 1,16 micrometri all'anno.

Il fattore di conversione è quello che permette di passare dalle misure elettrochimiche, che danno correnti, alle misure dimensionali, che danno spessori. Il tratto A delle condotte, con 118 micrometri all'anno, corrisponde a una densità di corrente di corrosione di 102 milliampere per metro quadrato.

La tabella dà i fattori per i metalli della colonia.

| Metallo | $M$ (g/mol) | $n$ | Densità (kg/m³) | µm/anno per mA/m² |
|---|---|---|---|---|
| ferro | 55,85 | 2 | 7 870 | 1,16 |
| zinco | 65,38 | 2 | 7 140 | 1,50 |
| rame | 63,55 | 2 | 8 960 | 1,16 |
| piombo | 207,2 | 2 | 11 340 | 2,99 |
| alluminio | 26,98 | 3 | 2 700 | 1,09 |
| nichel | 58,69 | 2 | 8 900 | 1,08 |

I valori sono tutti attorno a uno, con l'eccezione del piombo, e la coincidenza è casuale: nasce dal fatto che la massa molare divisa per la densità, cioè il volume molare, è simile per molti metalli.

## La resa di corrente {#resa}

Il conto di Faraday dà la massa che si depositerebbe se tutta la carica andasse nella reazione voluta, e nella pratica una parte va altrove.

La grandezza che misura la frazione utile si chiama **resa di corrente**, ed è il rapporto fra la massa effettivamente depositata e quella calcolata.

Le reazioni parassite sono di tre tipi, e il quaderno le elenca con i loro rimedi.

**Lo sviluppo di idrogeno al catodo**, che compete con il deposito del metallo quando il potenziale è negativo. È il problema principale per lo zinco, e si combatte con la purezza del bagno, perché le impurezze metalliche abbassano la sovratensione dell'idrogeno.

**La riduzione di specie ossidate presenti nel bagno**, soprattutto ferro ferrico, che si riduce al catodo e si riossida all'anodo, creando un ciclo che consuma corrente senza produrre nulla. Si combatte limitando il ferro nel bagno.

**Le perdite di corrente verso terra**, che su un impianto con celle in serie e strutture metalliche possono essere rilevanti. Si combattono con l'isolamento e si misurano con il bilancio di corrente fra ingresso e uscita.

Per l'impianto del rame, la resa di corrente vale il 94 per cento, e la scomposizione misurata attribuisce il 4 per cento al ciclo del ferro, l'1,5 al rame ridisciolto dall'ossigeno presente nel bagno e lo 0,5 alle perdite.

## Il bilancio dell'impianto {#bilancio}

Il quaderno chiude il capitolo con il bilancio complessivo dell'impianto elettrolitico, perché è il conto che riassume tutto quello che il capitolo contiene.

L'impianto comprende quaranta celle di raffinazione del rame, dodici di estrazione dello zinco e sei di estrazione del nichel.

| Sezione | Celle | Corrente (A) | Tensione (V) | Potenza (kW) | Produzione (kg/giorno) |
|---|---|---|---|---|---|
| rame, raffinazione | 40 | 220 | 0,28 | 2,5 | 216 |
| zinco, estrazione | 12 | 340 | 3,58 | 14,6 | 97 |
| nichel, estrazione | 6 | 180 | 3,10 | 3,3 | 23 |

La potenza complessiva vale 20,4 chilowatt, che su ventidue ore di esercizio danno 449 chilowattora al giorno.

La sezione dello zinco consuma il settantadue per cento della potenza e produce il ventinove per cento della massa, e il motivo è interamente nella tensione di cella: 3,58 volt contro gli 0,28 della raffinazione del rame.

Beatrix Keller fa notare che il conto per chilogrammo rende il confronto: 0,25 chilowattora per il rame raffinato, 3,30 per lo zinco, 3,15 per il nichel. Il rame costa poco perché la sua reazione complessiva è un trasporto, e gli altri due costano perché sono riduzioni vere con sviluppo di ossigeno all'anodo.

## Che cosa decide la tensione di cella {#decide}

La tensione di cella si scompone in quattro termini, e conoscerne l'ordine di grandezza è quello che permette di leggere la tabella.

**Il termine termodinamico**, pari alla differenza fra i potenziali delle due semireazioni. Vale zero per la raffinazione e fra 0,9 e 2,0 volt per le estrazioni.

**Le sovratensioni ai due elettrodi**, fra 0,2 e 0,8 volt ciascuna secondo la reazione e il materiale. Lo sviluppo di ossigeno all'anodo è il termine maggiore.

**La caduta ohmica nell'elettrolita**, proporzionale alla distanza fra gli elettrodi e alla densità di corrente, e inversamente proporzionale alla conducibilità del bagno. Vale fra 0,3 e 0,6 volt nelle celle della colonia.

**Le cadute sui contatti e sulle barre**, fra 0,05 e 0,15 volt.

Il termine termodinamico è l'unico che non si può ridurre, perché è fissato dalla chimica. Gli altri tre si riducono con il progetto: catalizzatori anodici per le sovratensioni, elettrodi più vicini e bagni più conduttivi per la caduta ohmica, contatti puliti per l'ultima.

Il quaderno riporta la regola che la colonia applica: prima di proporre una modifica a una cella, si misura la scomposizione della tensione con il metodo dell'interruzione di corrente, perché conviene intervenire sul termine maggiore.

## Domande {#esercizi}

::: esercizio Dalla tensione alla costante [medio]
Una cella con due elettroni scambiati ha $E^\circ = 0{,}46$ volt. Quanto vale la costante di equilibrio a 298 kelvin?
>>> soluzione
$\log K = nE^\circ/0{,}0592 = 2 \times 0{,}46/0{,}0592 = 15{,}54$, quindi $K = 3{,}5\times10^{15}$.
:::

::: esercizio Il potenziale fuori standard [medio]
Una pila di Daniell ha lo ione rame a 0,050 molari e lo zinco a 0,80. Quanto vale la forza elettromotrice?
>>> soluzione
$Q = [\mathrm{Zn^{2+}}]/[\mathrm{Cu^{2+}}] = 0{,}80/0{,}050 = 16$, quindi $E = 1{,}10 - (0{,}0592/2)\log 16 = 1{,}10 - 0{,}036 = 1{,}06$ volt.
:::

::: esercizio La massa depositata [medio]
Quanto argento si deposita in due ore a 3,0 ampere, con massa molare 107,87?
>>> soluzione
$Q = 3{,}0 \times 7200 = 21\,600$ coulomb. Con $n = 1$: $m = 21\,600 \times 107{,}87/96\,485 = 24{,}1$ grammi.
:::

::: esercizio La pila scarica [avanzato]
Che cosa significa, in termini di quoziente di reazione, che una pila è scarica?
>>> soluzione
Che il quoziente ha raggiunto la costante di equilibrio, quindi il logaritmo nell'equazione di Nernst annulla la differenza e il potenziale vale zero. La reazione all'interno della pila è arrivata all'equilibrio.
:::
