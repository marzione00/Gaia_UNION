---
id: m15
titolo: Otto fotoni per l'ossigeno
sottotitolo: Ponte fra fisica e biologia nelle serre di Armar, dove le lampade di coltivazione si misurano in fotoni invece che in watt, per seguire i fotoni assorbiti dalla clorofilla fino alla molecola d'ossigeno che ne richiede almeno otto, calcolare il rendimento della fotosintesi e scoprire che anche l'occhio adattato al buio è un contatore di fotoni, capace di rispondere a un singolo quanto
tipo: ponte
livello: approfondisci
minuti: 35
luogo: sito:serre
concetti: energia e quantità di moto del fotone; spettri atomici e livelli d'energia; bande nei solidi e tecnologie quantistiche; funzione d'onda e probabilità
fonti: Libro della galassia, capitolo «Fotoni ed energia quantizzata», paragrafo «La crisi della fisica classica e la nascita dei quanti», sezione «Effetto fotoelettrico: energia discreta della radiazione», e paragrafo «Molecole, solidi, tecnologie e limite classico», sezione «Legami molecolari come interferenza di ampiezze»; i valori misurati nelle serre sono di fantasia
c-pf: round(flux*20)*100
---
## Le lampade misurate in fotoni {#lampade}

Nelle serre di Armar le insalate, i fagioli e le patate di {{colonia}} crescono sotto pannelli di diodi rossi e blu. Sul quadro di controllo, accanto alla potenza elettrica, ogni pannello ha un secondo numero: le micromoli di fotoni che arrivano ogni secondo su un metro quadrato di foglie. Ottavia Carrara chiede al tecnico delle serre perché si contino i fotoni invece dei watt. La risposta la porta nel cuore della fotosintesi.

## Un fotone, un elettrone {#elettrone}

La clorofilla assorbe la luce rossa intorno ai 680 nanometri e quella blu intorno ai 430, e riflette il verde, che dà alle foglie il loro colore. Quando una molecola di clorofilla assorbe un fotone, un suo elettrone passa a un livello d'energia più alto, come in un atomo. L'eccitazione salta da una molecola all'altra dell'antenna, un insieme di centinaia di clorofille, finché raggiunge un centro di reazione, dove un elettrone eccitato viene ceduto a una catena di molecole che lo trasportano. Per ogni fotone assorbito, al massimo un elettrone viene spostato.

Il fotone blu porta più energia di quello rosso, ma l'eccesso si disperde rapidamente in calore prima di arrivare al centro di reazione: ogni fotone assorbito, rosso o blu, sposta al massimo un elettrone. Per questo la crescita delle piante dipende dal numero dei fotoni più che dalla loro energia, e il tecnico conta fotoni.

## Otto fotoni {#otto}

Per liberare una molecola d'ossigeno bisogna togliere quattro elettroni a due molecole d'acqua. Nelle piante ogni elettrone viene spinto due volte, da due centri di reazione diversi disposti in serie, e ogni spinta richiede un fotone. Il conto minimo è quindi di otto fotoni per ogni molecola d'ossigeno, e per ogni molecola d'anidride carbonica fissata. Le misure sulle foglie danno di solito fra otto e dieci fotoni, perché una parte delle eccitazioni va perduta.

Il conto del rendimento richiede l'energia immagazzinata. Fissare una molecola d'anidride carbonica in uno zucchero immagazzina circa 4,9 elettronvolt. Otto fotoni rossi da 680 nanometri portano $8 \times 1{,}82 \approx 14{,}6$ eV. Il rendimento massimo della trasformazione è quindi

$$\eta = \frac{4{,}9}{14{,}6} \approx 34\%,$$

e scende a circa il 27% con dieci fotoni. Con la luce blu, che porta più energia per fotone ma produce lo stesso lavoro, il rendimento in energia è minore. Nelle colture reali, che usano soltanto una parte della luce che le colpisce e consumano zuccheri per respirare, il rendimento complessivo resta di pochi per cento.

## Le micromoli del quadro {#micromoli}

Una mole di fotoni è un numero di Avogadro di fotoni, e una micromole ne contiene $6 \times 10^{17}$. Un fotone rosso da 660 nanometri, la lunghezza d'onda dei diodi delle serre, porta circa $3 \times 10^{-19}$ joule, e un joule di luce rossa contiene quindi circa $3{,}3 \times 10^{18}$ fotoni, cioè 5,5 micromoli. I diodi trasformano in luce poco più di metà dell'energia elettrica, e i pannelli producono circa tre micromoli di fotoni per ogni joule consumato.

Il tecnico tiene le insalate a circa trecento micromoli al secondo per metro quadrato. La luce piena della stella, al limite dell'atmosfera del pianeta, ne porterebbe circa {{pf|0}}, la metà di quella del Sole a mezzogiorno sulla Terra. Una pianta che riceve trecento micromoli al secondo, con dieci fotoni per molecola, può fissare al massimo circa trenta micromoli d'anidride carbonica al secondo per metro quadrato.

## L'occhio che conta {#occhio}

Ottavia chiede se anche l'occhio conti fotoni. La risposta viene da un esperimento del 1942, in cui Selig Hecht, Simon Shlaer e Maurice Pirenne mandarono lampi di luce debolissima, verde azzurra, sulla parte della retina più ricca di bastoncelli di osservatori adattati al buio. Il lampo più debole che gli osservatori percepivano in sei prove su dieci portava alla cornea, secondo l'osservatore, fra 54 e 148 fotoni. Una parte veniva riflessa dalla cornea, una parte assorbita dagli umori dell'occhio, e una parte attraversava la retina senza essere catturata: alla fine, secondo la stima degli autori, soltanto da cinque a quattordici fotoni venivano assorbiti dai bastoncelli. Poiché il lampo si distribuiva su circa cinquecento bastoncelli, era improbabile che uno di essi ne assorbisse più di uno. Ne seguiva che un bastoncello risponde a un singolo fotone, e che la sensazione di luce nasce quando alcuni bastoncelli rispondono quasi insieme.

Le misure sulla corrente elettrica di bastoncelli isolati, alla fine degli anni Settanta, confermarono che un solo fotone produce una risposta misurabile. Il fotone viene assorbito dalla rodopsina, che contiene una piccola molecola, il retinale. L'energia del fotone, circa 2,5 elettronvolt per la luce verde azzurra, cambia la forma del retinale, ruotandone una parte intorno a un doppio legame, e la proteina, cambiata a sua volta, avvia una cascata chimica che amplifica il segnale di molte migliaia di volte.

## Perché servono più bastoncelli {#rumore}

L'occhio richiede alcuni fotoni assorbiti insieme per una ragione statistica. Anche al buio completo, di tanto in tanto, l'agitazione termica cambia la forma di una molecola di rodopsina e simula l'arrivo di un fotone. Questi falsi segnali sono rari in ciascun bastoncello, ma i bastoncelli sono milioni. Richiedendo che alcuni bastoncelli vicini rispondano insieme, il cervello distingue la luce vera dal rumore, come Ottavia faceva con il rivelatore al bordo del cratere sottraendo i conteggi del buio.

## Riassunto {#riassunto}

Nella fotosintesi ogni fotone assorbito dalla clorofilla sposta al massimo un elettrone, indipendentemente dal colore, e per questo le serre misurano la luce in micromoli di fotoni. Una molecola d'ossigeno richiede quattro elettroni spinti due volte, e quindi almeno otto fotoni; le foglie ne usano fra otto e dieci, con un rendimento massimo del 27-34% con la luce rossa. Un joule di luce rossa contiene circa 5,5 micromoli di fotoni, e i pannelli ne producono circa tre per joule elettrico. L'occhio adattato al buio è anch'esso un contatore di fotoni: un bastoncello risponde a un singolo fotone assorbito dalla rodopsina, e la percezione richiede alcuni fotoni assorbiti insieme per distinguere la luce dal rumore termico.

## Domande di controllo {#controllo}

::: esercizio Il fotone della clorofilla [base]
Calcola l'energia di un fotone da 680 nm e di uno da 430 nm.
>>> soluzione
$1240/680 \approx 1{,}82$ eV e $1240/430 \approx 2{,}88$ eV.
:::

::: esercizio Le micromoli di luce blu [medio]
Quante micromoli di fotoni contiene un joule di luce blu da 450 nm?
>>> soluzione
Un fotone porta $1240/450 \approx 2{,}76$ eV $= 4{,}4 \times 10^{-19}$ J, e un joule ne contiene $2{,}3 \times 10^{18}$, cioè circa 3,8 micromoli, meno che per la luce rossa.
:::

::: esercizio L'ossigeno della serra [medio]
Con 300 micromoli di fotoni al secondo per metro quadrato e dieci fotoni per molecola d'ossigeno, quanto ossigeno può produrre al massimo in un'ora un metro quadrato di foglie?
>>> soluzione
$300/10 = 30\ \mu$mol al secondo, cioè $0{,}108$ mol all'ora, circa 3,5 g d'ossigeno.
:::

::: esercizio I fotoni di Hecht [avanzato]
Se dei cento fotoni che arrivano alla cornea in un lampo il 4% viene riflesso, metà dei rimanenti viene assorbita nell'occhio prima della retina e un quinto di quelli che arrivano alla retina viene catturato dai bastoncelli, quanti fotoni vengono assorbiti?
>>> soluzione
$100 \times 0{,}96 \times 0{,}5 \times 0{,}2 \approx 9{,}6$, circa dieci fotoni, nell'intervallo stimato da Hecht e colleghi.
:::

::: esercizio Il rendimento con la luce blu [avanzato]
Calcola il rendimento massimo della fissazione di una molecola d'anidride carbonica con otto fotoni da 430 nm.
>>> soluzione
$8 \times 2{,}88 = 23{,}0$ eV, e $\eta = 4{,}9/23{,}0 \approx 21\%$.
:::
