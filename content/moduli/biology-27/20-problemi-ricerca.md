---
id: m20
titolo: Problemi sulla ricerca della vita
sottotitolo: Quattordici esercizi su dosi, decadimenti e livelli di confidenza
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: dose assorbita; dose decimale; tempo di vita di un gas; biofirma potenziale; scala di confidenza; molecole organiche
fonti: registro delle tracce di {{colonia}}, raccolta di esercizi; Libro della galassia, capitolo «Cercare la vita su Marte», sezione Esercizi
c-albp: 100*albedo
c-fluxp: 100*flux
---

Il relitto del primo modulo di discesa, smontato e riadattato, ospita l'aula in cui si svolgono le sessioni di esercizi.

## Costanti e dati {#costanti}

| Grandezza | Valore |
|---|---|
| dose assorbita in superficie su Marte | 0,21 milligray al giorno |
| dose equivalente | 0,64 millisievert al giorno |
| dose assorbita in superficie su {{pianeta}} | 0,41 milligray al giorno |
| tempo di vita del metano marziano | 300 anni |
| fondo di metano a Gale | 0,41 parti per miliardo |
| limite orbitale del 2021 | 0,02 parti per miliardo |
| metano nell'atmosfera terrestre | quasi 2 000 parti per miliardo |

La terza riga è circa il doppio della prima, perché {{pianeta}} è privo di atmosfera mentre Marte ne conserva sei millibar.

| Dose decimale | Valore |
|---|---|
| batterio comune | circa 0,3 kilogray |
| spore batteriche | circa 2 kilogray |
| *Deinococcus radiodurans* | circa 10 kilogray |

La terza riga è il valore più alto noto fra gli organismi studiati, e vale per una popolazione che non ripara i danni.

| Classe di molecole | Dose che ne degrada la metà |
|---|---|
| amminoacidi liberi | da 0,1 a 1 megagray |
| acidi grassi | da 1 a 10 |
| idrocarburi aromatici | da 10 a 100 |

Questa tabella serve negli esercizi sulla conservazione, e il registro delle tracce ricorda che i valori hanno un'incertezza di un ordine di grandezza.

## Metodo {#metodo}

| Passo | Contenuto |
|---|---|
| individuare la grandezza richiesta | con la sua unità |
| distinguere dose assorbita da dose equivalente | gray oppure sievert |
| verificare il tempo di riferimento | età della roccia oppure età di esposizione |
| scegliere la relazione | decadimento, accumulo di dose, riduzione decimale |
| confrontare con il valore misurato | dove la tabella lo riporta |

Il terzo passo è quello che decide la maggior parte dei problemi di conservazione, e saltarlo produce risultati sbagliati di ordini di grandezza.

## Errori ricorrenti {#errori}

| Errore | Effetto |
|---|---|
| usare l'età della roccia invece dell'età di esposizione | dose sovrastimata di decine di volte |
| confondere gray e sievert | errore di un fattore tre |
| usare il tempo di dimezzamento al posto del tempo di vita | errore del trenta per cento |
| sommare indizi con la stessa spiegazione alternativa | conclusione non sostenuta |

L'ultima riga riguarda il ragionamento invece del calcolo, e il registro delle tracce la include perché compare nelle verifiche come nei lavori pubblicati.

## Le relazioni da ricordare {#relazioni}

| Relazione | Espressione |
|---|---|
| decadimento di un gas | $c(t)=c_0\mathrm e^{-t/\tau}$ |
| tempo di dimezzamento | $t_{1/2}=\tau\ln 2$ |
| valore stazionario con una sorgente | $c_\infty=S\tau$ |
| dose accumulata | dose giornaliera per numero di giorni |
| riduzione di una popolazione | un fattore dieci per ogni dose decimale |
| decomposizione del perclorato | $\mathrm{ClO_4^-}\to\mathrm{Cl^-}+2\,\mathrm{O_2}$ |

La terza riga serve nei problemi sulle sorgenti, e la quinta in quelli sugli organismi dormienti.

| Grandezza | Conversione utile |
|---|---|
| un anno | 365 giorni |
| un megagray | un milione di gray |
| un kilogray | mille gray |
| una parte per miliardo | $10^{-9}$ in volume |

L'ultima riga è la convenzione adottata per il metano, e il registro delle tracce ricorda che per il contenuto organico delle rocce si usano invece parti per milione in massa.

## Esercizi {#esercizi}

::: esercizio La dose annua su Marte [base]
Calcola la dose assorbita annua alla superficie di Marte.
>>> soluzione
$0{,}21\cdot365=77$ milligray all'anno.
:::

::: esercizio La dose equivalente annua [base]
Calcola la dose equivalente annua alla superficie di Marte.
>>> soluzione
$0{,}64\cdot365=234$ millisievert all'anno, circa cento volte la dose naturale media sulla Terra.
:::

::: esercizio Il rapporto fra i due pianeti [base]
Di quanto la dose superficiale di {{pianeta}} supera quella marziana?
>>> soluzione
$0{,}41/0{,}21=1{,}95$ volte.
:::

::: esercizio Il metano residuo [base]
Calcola quanto resta di 10 parti per miliardo di metano dopo 300 anni.
>>> soluzione
$10\cdot\mathrm e^{-1}=3{,}68$ parti per miliardo.
:::

::: esercizio Il tempo di dimezzamento [base]
Calcola il tempo di dimezzamento del metano marziano.
>>> soluzione
$t_{1/2}=300\cdot\ln2=208$ anni.
:::

::: esercizio La riduzione delle spore [medio]
In quanto tempo una popolazione di spore si riduce di cento volte alla superficie di Marte?
>>> soluzione
Occorrono due dosi decimali, cioè 4 kilogray: $4000/0{,}00021=1{,}9\times10^{7}$ giorni, circa 52 000 anni.
:::

::: esercizio La dose a due metri [medio]
Calcola la dose accumulata in cento milioni di anni a due metri di profondità, dove la dose residua vale l'undici per cento di quella superficiale.
>>> soluzione
$0{,}21\cdot0{,}11=0{,}023$ milligray al giorno, quindi $0{,}023\times10^{-3}\cdot3{,}65\times10^{10}=8{,}4\times10^{5}$ gray, cioè 0,84 megagray.
:::

::: esercizio Il caso di Cumberland [medio]
Calcola la dose accumulata da Cumberland nella sua età di esposizione e confrontala con quella di tre miliardi di anni.
>>> soluzione
In 78 milioni di anni: $0{,}21\times10^{-3}\cdot365\cdot7{,}8\times10^{7}=6{,}0\times10^{6}$ gray, cioè 6,0 megagray. In tre miliardi di anni sarebbero 230 megagray, cioè trentotto volte tanto.
:::

::: esercizio Il fattore di stratificazione [medio]
Calcola il rapporto fra il fondo misurato da Curiosity e il limite orbitale del 2021.
>>> soluzione
$0{,}41/0{,}02=20{,}5$: un modello deve produrre una stratificazione di questo fattore fra l'aria vicino al suolo di notte e la media della colonna.
:::

::: esercizio Il confronto con la Terra [medio]
Quante volte l'atmosfera terrestre è più ricca di metano del limite orbitale marziano?
>>> soluzione
$2000/0{,}02=100\,000$ volte.
:::

::: esercizio La profondità necessaria [avanzato]
A quale profondità occorre scendere per conservare amminoacidi liberi per un miliardo di anni su Marte?
>>> soluzione
In un miliardo di anni la dose superficiale vale $0{,}21\times10^{-3}\cdot365\cdot10^{9}=7{,}7\times10^{7}$ gray, cioè 77 megagray. Gli amminoacidi liberi si degradano fra 0,1 e 1 megagray, quindi serve una riduzione di almeno settantasette volte nel caso più favorevole e di settecentosettanta in quello sfavorevole. Con la dose residua dell'uno per cento a cinque metri si accumulano 0,77 megagray, al limite del caso favorevole; per il caso sfavorevole occorrerebbe scendere oltre, dove nessuna trivella prevista arriva. La conclusione è che gli amminoacidi liberi restano un bersaglio irrealistico su tempi geologici, e per questo si cercano invece frammenti di materia organica macromolecolare, che resiste oltre cento megagray.
:::

::: esercizio Perché il riscaldamento è un problema [avanzato]
Perché analizzare un campione marziano scaldandolo può produrre un falso negativo?
>>> soluzione
Perché il suolo contiene dallo 0,4 allo 0,6 per cento in massa di perclorati, che a qualche centinaio di gradi si decompongono secondo $\mathrm{ClO_4^-}\to\mathrm{Cl^-}+2\,\mathrm{O_2}$, liberando due moli di ossigeno per mole di sale. A quelle temperature l'ossigeno ossida le molecole organiche fino ad anidride carbonica, che lo strumento registra come un gas inorganico. L'esperimento del 2010 con suolo di Atacama e l'uno per cento di perclorato ha mostrato che quasi tutta la materia organica brucia, lasciando clorometano e diclorometano. Nelle prove locali su {{pianeta}}, dove il contenuto organico è noto per estrazione a freddo, dopo il riscaldamento se ne ritrova fra il sette e l'undici per cento: il risultato negativo può quindi essere prodotto dalla procedura invece che dal campione.
:::

::: esercizio L'indipendenza dei segnali [avanzato]
Perché vivianite e greigite contano come un solo indizio?
>>> soluzione
Perché entrambe sono prodotti della stessa riduzione. La materia organica della roccia cede elettroni, il ferro ferrico dei minerali rossi si riduce a ferro ferroso e precipita con il fosfato come vivianite, il solfato disciolto si riduce a solfuro e precipita con il ferro come greigite. Un'unica spiegazione, biologica oppure abiotica, rende conto di entrambe: accettarla le spiega insieme, escluderla le elimina insieme. Per salire al quinto livello della scala di confidenza occorrerebbe un segnale che dipenda da un meccanismo diverso, per esempio una distribuzione delle lunghezze di catena degli acidi grassi con prevalenza del numero pari di atomi di carbonio, che la chimica abiotica non produce.
:::

::: esercizio Progettare il controllo mancante [avanzato]
Quale esperimento distinguerebbe oggi la chimica dalla biologia nel rilascio marcato?
>>> soluzione
Un esperimento basato sulla riproduzione invece che sulla sensibilità al calore. Dopo la prima iniezione si preleverebbe una frazione del suolo trattato e la si trasferirebbe in una camera con suolo sterile e nuovi nutrienti marcati: una popolazione accresciuta produrrebbe un segnale pieno nella nuova camera, mentre un ossidante diluito nel trasferimento ne produrrebbe uno proporzionale alla frazione trasferita, cioè molto minore. Servirebbero inoltre la misura diretta dell'ipoclorito e del perclorato nel campione, assente nel 1976, e una camera di controllo tenuta a temperatura marziana invece che a temperatura ambiente, perché i quattro controlli originali variavano solo la temperatura e nessuno di essi separava le due ipotesi.
:::

## Fonti {#fonti}

Registro delle tracce di {{colonia}}, raccolta di esercizi della sesta stagione. Libro della galassia, capitolo «Cercare la vita su Marte», sezione Esercizi.
