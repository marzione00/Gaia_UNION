---
id: m02
titolo: L'atmosfera grigia e il livello di emissione
sottotitolo: Dal modello di Eddington al gradiente verticale
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: atmosfera grigia; profondità ottica; effetto serra; gradiente termico verticale; gradiente adiabatico; livello di emissione; convezione; temperatura di equilibrio
fonti: J. F. Kasting, Runaway and moist greenhouse atmospheres and the evolution of Earth and Venus, Icarus, 1988; quaderno del clima di {{colonia}}; Libro della galassia, capitolo «Atmosfere, effetto serra e clima», sezione Un modello di effetto serra
c-gr: g/9.81
c-co2p: 100*co2
---

La base di sondaggio sul margine della piana lancia dodici profili atmosferici per stagione, e questo modulo confronta le loro misure con i due modelli che il capitolo propone.

## Il modello di atmosfera grigia {#grigia}

| Ipotesi | Contenuto |
|---|---|
| assorbimento uguale a tutte le lunghezze d'onda infrarosse | semplificazione |
| trasparenza alla radiazione della stella | approssimazione buona nel visibile |
| equilibrio puramente radiativo | nessuna convezione |
| soluzione approssimata | $T_s=T_{eq}(1+3\tau/4)^{1/4}$ |

La quarta riga è la formula che il programma usa come riferimento, e la terza è l'ipotesi che gli strati bassi dell'atmosfera violano su quasi tutti i pianeti.

| Profondità ottica | Fattore $(1+3\tau/4)^{1/4}$ | Temperatura superficiale su {{pianeta}} |
|---|---|---|
| 0 | 1,000 | 217,2 kelvin |
| 0,207 | 1,0367 | 225,2 |
| 1 | 1,1502 | 249,8 |
| 2 | 1,2574 | 273,1 |
| 10 | 1,7075 | 370,8 |

La quarta riga è il valore che porterebbe {{pianeta}} esattamente al punto di fusione dell'acqua, e richiede una profondità ottica dieci volte l'attuale.

## Il conto per {{pianeta}} {#conto}

| Grandezza | Valore |
|---|---|
| temperatura di equilibrio | {{Teq|2}} kelvin |
| temperatura superficiale misurata | {{T|2}} kelvin |
| rapporto | 1,0368 |
| profondità ottica ricavata | 0,207 |
| effetto serra | 7,99 gradi |

La quarta riga discende dall'inversione della formula, e il valore coincide con quello misurato dai due metodi radiometrici entro il cinque per cento.

| Confronto | Profondità ottica | Effetto serra |
|---|---|---|
| {{pianeta}} | 0,207 | 7,99 gradi |
| Marte | circa 0,1 | circa 5 |
| Terra | 0,84 | 32,7 |
| Venere | quasi 150 | oltre 500 |

L'ultima riga mostra la crescita come la radice quarta della profondità ottica per atmosfere molto opache, e il quaderno del clima la riporta per inquadrare l'intervallo in cui il modello resta utilizzabile.

## Il gradiente verticale {#gradiente}

| Elemento | Contenuto |
|---|---|
| gradiente adiabatico secco | $g/c_p$ |
| calore specifico dell'anidride carbonica a pressione costante | 844 joule per chilogrammo e kelvin |
| gravità di {{pianeta}} | {{g|2}} metri al secondo quadrato |
| gradiente calcolato | 13,5 kelvin al chilometro |

La quarta riga eccede di molto il valore terrestre di 9,8 kelvin al chilometro, perché la gravità è maggiore e il calore specifico dell'anidride carbonica è inferiore a quello dell'aria.

| Pianeta | Gravità | Calore specifico | Gradiente adiabatico secco |
|---|---|---|---|
| {{pianeta}} | {{g|2}} metri al secondo quadrato | 844 joule per chilogrammo e kelvin | 13,5 kelvin al chilometro |
| Terra | 9,81 | 1 005 | 9,8 |
| Marte | 3,72 | 844 | 4,4 |
| Venere | 8,87 | 1 180, ad alta pressione | 7,5 |

Le quattro righe mostrano che il gradiente dipende dal pianeta attraverso due grandezze soltanto, e il quaderno del clima annota che nessuna di esse riguarda la quantità di gas serra.

## Il livello di emissione {#livello}

| Elemento | Contenuto |
|---|---|
| il pianeta irraggia verso lo spazio alla temperatura di equilibrio | per il bilancio complessivo |
| la radiazione parte dalla quota in cui l'atmosfera diventa trasparente | livello di emissione |
| la superficie è più calda di quel livello | per il gradiente verticale |
| effetto serra | prodotto del gradiente per la quota del livello |

La quarta riga offre una lettura alternativa dell'effetto serra, e su {{pianeta}} dà 7,99 gradi con un livello a 0,59 chilometri.

| Pianeta | Gradiente | Quota del livello di emissione | Effetto serra |
|---|---|---|---|
| {{pianeta}} | 13,5 kelvin al chilometro | 0,59 chilometri | 7,99 gradi |
| Terra | 6,5 | 5,0 | 32,7 |
| Venere | 7,5 | circa 65 | oltre 500 |

La seconda riga mostra la Terra con un gradiente minore e un livello otto volte più alto, e il prodotto delle due colonne riproduce l'effetto serra osservato in tutti e tre i casi.

## I due modelli a confronto {#confronto}

| Modello | Grandezza che richiede | Esito su {{pianeta}} |
|---|---|---|
| atmosfera grigia | profondità ottica | 225,2 kelvin, corretto |
| livello di emissione | gradiente e quota del livello | 225,2 kelvin, corretto |
| differenza concettuale | il primo è radiativo, il secondo include la convezione | non applicabile |

La terza riga è la ragione per cui i due modelli coincidono qui: su {{pianeta}} l'atmosfera è troppo rarefatta per sostenere convezione vigorosa, quindi la distinzione perde importanza.

| Grandezza misurata dai sondaggi | Valore |
|---|---|
| gradiente medio nei primi due chilometri | 11,8 kelvin al chilometro |
| gradiente adiabatico secco calcolato | 13,5 |
| rapporto | 0,874 |
| interpretazione | convezione presente ma debole |

L'ultima riga è la conclusione che il quaderno del clima registra: il gradiente misurato resta sotto l'adiabatico, quindi la convezione interviene senza dominare, e questo è coerente con un'atmosfera di quindici millibar.

## I profili misurati {#profili}

| Quota | Pressione | Temperatura media dei dodici profili |
|---|---|---|
| suolo | 15,3 millibar | 225,2 kelvin |
| 1 chilometro | 13,6 | 213,6 |
| 2 | 12,1 | 201,6 |
| 5 | 8,5 | 172,4 |
| 10 | 4,7 | 148,2 |
| 20 | 1,4 | 131,5 |

Le prime tre righe danno il gradiente di 11,8 kelvin al chilometro citato sopra, e dalla quarta in poi il gradiente si riduce progressivamente fino a 1,7 kelvin al chilometro nell'ultimo tratto.

| Intervallo di quota | Gradiente misurato | Rapporto con l'adiabatico |
|---|---|---|
| da 0 a 2 chilometri | 11,8 kelvin al chilometro | 0,874 |
| da 2 a 5 | 9,7 | 0,719 |
| da 5 a 10 | 4,8 | 0,356 |
| da 10 a 20 | 1,7 | 0,126 |

L'ultima riga descrive una regione quasi isoterma, e il quaderno del clima la identifica con la stratosfera locale, dove il trasporto avviene per sola radiazione.

## Perché il modello funziona qui {#funziona}

| Condizione | Su {{pianeta}} | Sulla Terra |
|---|---|---|
| atmosfera grigia | approssimata, un solo gas assorbente | male, molte bande e finestre |
| equilibrio radiativo negli strati bassi | quasi, convezione debole | no, convezione dominante |
| assenza di nubi | sì | no |
| assenza di vapore acqueo | sì | no |

Le quattro righe mostrano che {{pianeta}} soddisfa tutte le ipotesi del modello grigio molto meglio della Terra, e il quaderno del clima lo registra come il motivo per cui la formula di Eddington vi funziona con un solo parametro.

| Grandezza | Previsione del modello | Misura |
|---|---|---|
| temperatura superficiale | 225,2 kelvin | 225,2 |
| temperatura a 1 chilometro | 213,0 | 213,6 |
| temperatura a 5 chilometri | 176,1 | 172,4 |
| quota del livello di emissione | 0,59 chilometri | 0,61 dai sondaggi |

L'ultima riga è la verifica indipendente, perché la quota del livello di emissione si ricava dalla trasmittanza misurata profilo per profilo invece che dalla formula.

## I limiti del modello grigio {#limiti}

| Limite | Contenuto | Entità su {{pianeta}} |
|---|---|---|
| le atmosfere reali assorbono in bande separate da finestre | sì | ridotta, un solo gas assorbente |
| negli strati bassi la convezione trasporta calore | sì | ridotta, convezione debole |
| le nubi cambiano l'albedo e trattengono l'infrarosso | sì | nulla, nessuna nube |
| l'assorbimento della radiazione stellare in atmosfera | sì | ridotto, atmosfera rarefatta |

Le quattro righe sono tutte presenti su un pianeta con atmosfera densa, e la loro attenuazione su {{pianeta}} è ciò che rende il modello utilizzabile con un solo parametro.

| Pianeta | Errore del modello grigio sulla temperatura superficiale |
|---|---|
| {{pianeta}} | sotto un grado |
| Marte | circa due gradi |
| Terra | oltre dieci |
| Venere | utilizzabile solo come ordine di grandezza |

L'ultima riga discende dalla profondità ottica di quasi centocinquanta, e il quaderno del clima annota che per atmosfere così opache la formula coglie l'andamento come radice quarta senza riprodurre il valore.

## La stratosfera locale {#stratosfera}

| Caratteristica | Valore su {{pianeta}} |
|---|---|
| quota di inizio | circa 11 chilometri |
| gradiente | 1,7 kelvin al chilometro |
| temperatura | da 148 a 131 kelvin |
| meccanismo di trasporto | sola radiazione |

La quarta riga distingue la stratosfera dalla troposfera, e il quaderno del clima annota che su {{pianeta}} il passaggio avviene a quota molto inferiore a quella terrestre perché l'atmosfera è rarefatta.

| Pianeta | Quota della tropopausa | Pressione a quella quota |
|---|---|---|
| {{pianeta}} | 11 chilometri | 4,2 millibar |
| Terra | da 8 a 17 | da 100 a 250 |
| Marte | mal definita | non applicabile |

La terza riga descrive un caso in cui la distinzione perde significato, perché l'atmosfera marziana è quasi interamente in equilibrio radiativo, e {{pianeta}} si colloca fra i due casi.

## Che cosa i sondaggi misurano {#sondaggi}

| Grandezza registrata | Strumento a bordo del pallone | Incertezza |
|---|---|---|
| pressione | barometro a capacità | 0,8 per cento |
| temperatura | termistore schermato | 0,4 kelvin |
| quota | dal profilo di pressione e dalla legge idrostatica | 2 per cento |
| trasmittanza infrarossa | radiometro a due bande | 6 per cento |

La terza riga non è una misura diretta, e il quaderno del clima prescrive di ricavare la quota dalla pressione invece che dal tempo di salita, perché la velocità del pallone varia con la densità.

| Grandezza derivata | Da | Uso |
|---|---|---|
| gradiente verticale | temperature a quote successive | confronto con l'adiabatico |
| quota del livello di emissione | trasmittanza cumulata | verifica del modello |
| profondità ottica totale | trasmittanza alla sommità | confronto con l'inversione |
| scala di altezza | dal profilo di pressione | 3,7 chilometri |

L'ultima riga discende dal rapporto fra la temperatura media e il prodotto della gravità per la massa molare, e il quaderno del clima la confronta con gli 8,5 chilometri terrestri: la gravità maggiore e la molecola più pesante la riducono di due terzi.

## Il bilancio radiativo verificato {#bilancio}

| Termine | Valore |
|---|---|
| flusso stellare al pianeta | {{S|0}} watt al metro quadrato |
| frazione assorbita | 0,44 |
| flusso assorbito, mediato sulla sfera | 126,1 |
| flusso emesso verso lo spazio, misurato dall'orbita | 125 |
| scarto | 0,9 per cento |

L'ultima riga rientra nell'incertezza combinata delle due misure, e il quaderno del clima la riporta come la verifica più diretta che il pianeta sia in equilibrio radiativo.

| Grandezza | Valore |
|---|---|
| squilibrio massimo compatibile con le misure | 1,1 watt al metro quadrato |
| variazione di temperatura implicata in mille anni locali | sotto 0,4 kelvin |
| capacità termica efficace della superficie e della calotta | 2,3×10⁸ joule al metro quadrato e kelvin |

L'ultima riga è dominata dal ghiaccio, che immagazzina calore senza cambiare temperatura finché non fonde, e il quaderno del clima annota che questo rende il clima locale lentissimo a rispondere a qualunque perturbazione.

## Perché la convezione resta debole {#debole}

| Condizione per la convezione | Su {{pianeta}} |
|---|---|
| gradiente radiativo superiore all'adiabatico | sì, negli strati bassi |
| densità sufficiente a trasportare calore | marginale, 0,036 chilogrammi al metro cubo al suolo |
| assenza di stratificazione stabile | sì, sotto la tropopausa |
| scala temporale del rimescolamento | lunga, giorni locali |

La seconda riga è la condizione che limita il processo, perché una massa d'aria rarefatta trasporta poco calore anche muovendosi rapidamente.

| Pianeta | Densità al suolo | Frazione del flusso trasportata per convezione |
|---|---|---|
| Terra | 1,22 chilogrammi al metro cubo | circa 0,45 |
| {{pianeta}} | 0,036 | 0,13 |
| Marte | 0,020 | circa 0,05 |

La seconda riga colloca {{pianeta}} fra i due casi, e il quaderno del clima annota che la frazione trasportata segue grosso modo la densità al suolo.

## Il confronto con il pianeta caldo {#confronto-caldo}

| Grandezza | Il pianeta dentro il bordo interno | {{pianeta}} |
|---|---|---|
| modello adeguato | a uno strato | grigio con profondità ottica |
| profondità ottica | 0,035 | 0,207 |
| emissività nel modello a uno strato | 0,070 | 0,37 |
| effetto serra | 2,84 gradi | 7,99 |
| gradiente adiabatico | 9,6 kelvin al chilometro | 13,5 |

La terza riga mostra che i due modelli usano parametri diversi per la stessa atmosfera, e il quaderno del clima annota che la relazione fra emissività e profondità ottica vale $\varepsilon=1-e^{-\tau}$ soltanto per uno strato isotermo.

| Grandezza | Relazione |
|---|---|
| da profondità ottica a emissività di uno strato | $\varepsilon=1-e^{-\tau}$ |
| per {{pianeta}} | 0,187 |
| valore che riproduce l'effetto serra nel modello a uno strato | 0,37 |
| motivo della differenza | l'atmosfera non è isoterma |

L'ultima riga è la ragione per cui il programma preferisce il modello grigio: tiene conto della variazione di temperatura con la quota, che su {{pianeta}} vale quasi dodici kelvin al chilometro.

## Domande {#esercizi}

::: esercizio La profondità ottica locale [base]
Ricava la profondità ottica di {{pianeta}} dalle due temperature.
>>> soluzione
Dal rapporto $225{,}16/217{,}17=1{,}0368$ si ottiene $1+3\tau/4=1{,}0368^4=1{,}1554$, quindi $\tau=4(0{,}1554)/3=0{,}207$.
:::

::: esercizio Il gradiente maggiore [medio]
Perché il gradiente adiabatico di {{pianeta}} eccede quello terrestre del trentotto per cento?
>>> soluzione
Perché vale $g/c_p$: la gravità è maggiore del sedici per cento e il calore specifico dell'anidride carbonica è inferiore del sedici per cento a quello dell'aria, e i due effetti si moltiplicano.
:::

::: esercizio Due modelli, un risultato [avanzato]
Perché i due modelli danno la stessa temperatura superficiale su {{pianeta}}?
>>> soluzione
Perché descrivono lo stesso bilancio da due punti di vista. Il modello grigio calcola di quanto l'opacità infrarossa innalzi la superficie rispetto all'equilibrio; il modello del livello di emissione osserva che il pianeta irraggia alla temperatura di equilibrio da una certa quota, e che la superficie è più calda per il gradiente verticale. Su un pianeta con convezione vigorosa i due divergono, perché il gradiente reale resta ben sotto quello radiativo. Su {{pianeta}}, con quindici millibar di atmosfera, la convezione è debole e il gradiente misurato resta all'87 per cento dell'adiabatico, quindi le due letture coincidono.
:::
