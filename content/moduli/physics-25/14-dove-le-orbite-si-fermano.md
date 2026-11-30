---
id: m14
titolo: Dove le orbite si fermano
sottotitolo: Limiti discussi nelle gallerie abbandonate di Camar, davanti a un filo a piombo che oscilla nel pozzo principale, sul punto in cui l'idea di traiettoria smette di avere senso, sull'oscillatore armonico quantistico con i suoi livelli equidistanti e la sua energia di punto zero, sui difetti del modello di Bohr e sulla decoerenza che rende classici gli oggetti grandi
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:miniera-abbandonata
concetti: principio di indeterminazione; oscillatore armonico quantistico; modello di Bohr; funzione d'onda e probabilità; equazione di Schrödinger e stati stazionari
fonti: Libro della galassia, capitolo «Fotoni ed energia quantizzata», paragrafi «Confinamento e oscillatore armonico», con le sezioni «Oscillatore armonico quantistico» e «Corrispondenza con il moto classico», e «Molecole, solidi, tecnologie e limite classico», con le sezioni «Decoerenza e apparenza classica» e «Limite classico e principio di Ehrenfest»
c-pb: 100*2*exp(-0.0827/(8.617e-5*T))
---
## Il filo a piombo {#filo}

La miniera di Camar fu chiusa quando {{colonia}} aprì gallerie più vicine e più ricche. Nel pozzo principale pende ancora il filo a piombo dei topografi, un peso d'acciaio di un chilogrammo appeso a un cavo lungo un metro, che le correnti d'aria del pozzo fanno oscillare lentamente. Mireille Fontaine e Ottavia Carrara ci sono scese per recuperare un sismometro. Ottavia osserva il peso e chiede se anche il suo moto, a rigore, sia quantizzato come quello di un elettrone. Mireille risponde di sì, e che proprio quel peso mostra perché la fisica quantistica resta invisibile nella vita quotidiana.

## Quando una traiettoria ha senso {#traiettoria}

Il principio di indeterminazione stabilisce che posizione e quantità di moto non possono avere contemporaneamente valori definiti con precisione arbitraria:

$$\Delta x\,\Delta p \ge \frac{\hbar}{2}.$$

Per il peso del pozzo, una posizione nota al micrometro lascia un'incertezza sulla velocità di circa $5 \times 10^{-29}$ metri al secondo, del tutto trascurabile: il peso ha una traiettoria. Per un elettrone nell'atomo d'idrogeno, una posizione nota a un decimo di nanometro, la dimensione dell'atomo, lascia un'incertezza sulla velocità di circa $6 \times 10^{5}$ metri al secondo, paragonabile alla velocità che il modello di Bohr attribuisce all'elettrone. Un'orbita circolare con raggio e velocità definiti è quindi un'immagine senza contenuto fisico: l'elettrone è descritto da una funzione d'onda che dà soltanto la probabilità di trovarlo in ogni punto.

Il criterio generale confronta la lunghezza d'onda di de Broglie con le dimensioni del sistema. Se è molto più piccola, come per il peso, il moto classico funziona; se è comparabile, come per l'elettrone nell'atomo, serve la meccanica quantistica.

## Il pendolo e la molecola {#oscillatore}

Il peso che oscilla è un oscillatore armonico, e la meccanica quantistica dice che un oscillatore di frequenza $\nu$ può avere soltanto le energie

$$E_n = \left(n + \tfrac{1}{2}\right)h\nu, \qquad n = 0, 1, 2, \dots$$

I livelli sono equidistanti, separati da $h\nu$. Per il pendolo di un metro, con un periodo di circa due secondi sul pianeta, $h\nu$ vale circa $3 \times 10^{-34}$ joule. Un'oscillazione di un centimetro d'ampiezza ha un'energia di circa mezzo millijoule, e corrisponde a un numero quantico $n$ dell'ordine di $10^{30}$. Nessuno strumento potrebbe accorgersi di un salto di un quanto.

Le vibrazioni delle molecole sono un caso opposto. La molecola d'anidride carbonica dell'aria del pianeta può piegarsi come un'asta flessibile, con una frequenza di circa $2 \times 10^{13}$ hertz, e il suo quanto di vibrazione vale circa 0,083 elettronvolt. L'energia termica tipica, $kT$, vale alla temperatura media del pianeta circa 0,019 elettronvolt, quattro volte meno. Per il fattore di Boltzmann soltanto circa {{pb|1}} molecole su cento si trovano nel primo stato eccitato di questa vibrazione, e quasi tutte le altre sono nello stato fondamentale. La quantizzazione decide il comportamento del gas: spiega perché il calore specifico dell'anidride carbonica cresce con la temperatura, man mano che le vibrazioni si attivano, e perché la molecola assorbe la radiazione infrarossa intorno ai quindici micrometri, il cui fotone ha proprio l'energia del quanto di vibrazione.

## L'energia di punto zero {#puntozero}

Lo stato fondamentale dell'oscillatore ha energia $\tfrac{1}{2}h\nu$, diversa da zero. Un pendolo classico può stare fermo nel punto più basso, mentre un oscillatore quantistico conserva sempre un moto residuo, perché una posizione esattamente al centro con velocità esattamente nulla violerebbe il principio di indeterminazione. Questa energia di punto zero ha conseguenze misurabili. L'elio, a pressione ordinaria, resta liquido fino allo zero assoluto: il moto di punto zero dei suoi atomi leggeri, legati da forze debolissime, è abbastanza grande da impedire la formazione di un cristallo, e per solidificarlo serve una pressione di circa venticinque atmosfere.

## I difetti del modello di Bohr {#bohr}

Il modello di Bohr dà le energie esatte dell'idrogeno, ma fallisce appena si va oltre. Per l'elio, con due elettroni, dà energie sbagliate, e ogni tentativo di correggerlo è fallito. Attribuisce allo stato fondamentale un momento angolare $\hbar$, mentre le misure e la meccanica quantistica completa danno zero. Ignora lo spin, e quindi la struttura fine delle righe e il loro comportamento nei campi magnetici. Non dice nulla sulle intensità delle righe e sulla durata degli stati eccitati. L'equazione di Schrödinger risolve tutti questi problemi sostituendo le orbite con funzioni d'onda stazionarie, gli orbitali, nuvole di probabilità con forme che dipendono dai numeri quantici.

## La decoerenza {#decoerenza}

Ottavia chiede perché il peso del pozzo non si trovi mai in una sovrapposizione di due posizioni lontane, come un elettrone che attraversa due fenditure. Mireille risponde con la decoerenza. Il peso è continuamente colpito dalle molecole dell'aria: anche alla pressione bassa del pianeta, ogni centimetro quadrato della sua superficie ne riceve circa $3 \times 10^{22}$ al secondo, e ogni urto registra nell'ambiente un'informazione sulla posizione del peso. Una sovrapposizione di due posizioni distinte perde in un tempo brevissimo la capacità di interferire, e da quel momento il peso si comporta come un oggetto classico che sta in un posto solo. Per un elettrone isolato nel vuoto, invece, le interazioni con l'ambiente sono così rare che le sue onde interferiscono per tempi lunghi.

La decoerenza spiega perché gli oggetti grandi appaiono classici, ma lascia aperta una domanda che i fisici discutono ancora: perché, fra le possibilità che restano, una misura ne registri una sola.

## Il principio di Ehrenfest {#ehrenfest}

C'è infine un ponte matematico fra le due fisiche. I valori medi della posizione e della quantità di moto di un pacchetto d'onda seguono le leggi di Newton, a condizione che il pacchetto sia stretto rispetto alla distanza su cui la forza cambia. Per il peso del pozzo la condizione è soddisfatta con un margine enorme, e la sua traiettoria classica è il moto del centro di un pacchetto d'onda strettissimo.

## Riassunto {#riassunto}

Il principio di indeterminazione rende trascurabili le incertezze per gli oggetti grandi e decisive per gli elettroni negli atomi, dove l'orbita perde significato. L'oscillatore armonico quantistico ha livelli equidistanti $(n + \tfrac12)h\nu$ e un'energia di punto zero che tiene liquido l'elio allo zero assoluto. Per un pendolo il numero quantico è enorme e la quantizzazione è invisibile; per la vibrazione di piegamento dell'anidride carbonica il quanto supera $kT$ e quasi tutte le molecole del pianeta stanno nello stato fondamentale. Il modello di Bohr fallisce con più elettroni, con lo spin e con il momento angolare dello stato fondamentale. La decoerenza dovuta agli urti con l'ambiente cancella le sovrapposizioni degli oggetti grandi, e il principio di Ehrenfest collega i valori medi alle leggi di Newton.

## Domande di controllo {#controllo}

::: esercizio La velocità incerta [base]
Calcola l'incertezza minima sulla velocità di un elettrone la cui posizione è nota entro 0,1 nm.
>>> soluzione
$\Delta v = \hbar/(2m\Delta x) = 1{,}055 \times 10^{-34}/(2 \times 9{,}11 \times 10^{-31} \times 10^{-10}) \approx 5{,}8 \times 10^{5}$ m/s.
:::

::: esercizio I livelli dell'oscillatore [base]
Quanto vale la differenza d'energia fra il terzo e il quarto livello di un oscillatore armonico con quanto di 0,083 eV?
>>> soluzione
I livelli sono equidistanti, quindi la differenza è ancora 0,083 eV.
:::

::: esercizio Il fotone della molecola [medio]
Verifica che un fotone da 15 µm ha l'energia del quanto di vibrazione dell'anidride carbonica.
>>> soluzione
$E = 1240/15\,000 \approx 0{,}083$ eV.
:::

::: esercizio Il numero quantico del pendolo [medio]
Un peso di 1 kg oscilla con ampiezza 1 cm e periodo 2 s. Stima la sua energia e il suo numero quantico.
>>> soluzione
$\omega = \pi$ rad/s, $E = \tfrac12 m\omega^2 A^2 = \tfrac12 \times 1 \times 9{,}87 \times 10^{-4} \approx 4{,}9 \times 10^{-4}$ J, cioè circa mezzo millijoule. Con $h\nu = 6{,}63 \times 10^{-34} \times 0{,}5 \approx 3{,}3 \times 10^{-34}$ J, $n \approx 1{,}5 \times 10^{30}$.
:::

::: esercizio La molecola a temperatura ambiente [avanzato]
Ripeti la stima della popolazione del primo stato eccitato della vibrazione di piegamento a 300 K, tenendo conto che quello stato è doppio.
>>> soluzione
$kT = 0{,}0259$ eV e $2e^{-0{,}083/0{,}0259} = 2e^{-3{,}2} \approx 0{,}08$: circa otto molecole su cento, tre volte più che alla temperatura del pianeta.
:::
