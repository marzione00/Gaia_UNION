---
id: m02
titolo: L'effetto serra e il modello a uno strato
sottotitolo: Dall'emissività alla temperatura superficiale
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: effetto serra; emissività; modello a uno strato; temperatura di equilibrio; legge di Stefan e Boltzmann; bilancio radiativo; albedo
fonti: J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; quaderno della zona di {{colonia}}; Libro della galassia, capitolo «La zona abitabile», sezione L'effetto serra
c-gr: g/9.81
c-co2p: 100*co2
---

La base radiometrica sul bordo settentrionale dell'altopiano misura l'emissione infrarossa del suolo e del cielo, e questo modulo ricava da quelle misure l'emissività dell'atmosfera.

## Il modello a uno strato {#modello}

| Ipotesi | Contenuto |
|---|---|
| l'atmosfera è uno strato sottile a temperatura unica | semplificazione |
| è trasparente alla radiazione della stella | approssimazione buona nel visibile |
| assorbe una frazione della radiazione infrarossa del suolo | emissività $\varepsilon$ |
| riemette verso l'alto e verso il basso in parti uguali | conseguenza dell'equilibrio |

La quarta riga produce l'effetto serra, perché metà della radiazione assorbita torna al suolo e vi si aggiunge al flusso della stella.

| Grandezza | Espressione |
|---|---|
| temperatura superficiale | $T_s=T_{eq}[2/(2-\varepsilon)]^{1/4}$ |
| emissività nulla | $T_s=T_{eq}$ |
| emissività unitaria | $T_s=T_{eq}\cdot2^{1/4}=1{,}189\,T_{eq}$ |
| limite del modello | nessuna emissività consente più del diciannove per cento di aumento |

L'ultima riga è il limite che rende il modello inadeguato per Venere, dove la temperatura superficiale eccede quella di equilibrio di un fattore 3,25, e il quaderno della zona lo segnala prima di applicarlo.

## L'emissività di {{pianeta}} {#emissivita}

| Grandezza | Valore |
|---|---|
| temperatura di equilibrio | 318,19 kelvin |
| temperatura superficiale media | 321,03 kelvin |
| rapporto | 1,00893 |
| emissività ricavata dal modello | 0,070 |

L'ultima riga discende dall'inversione della formula, e il valore è piccolo perché l'atmosfera locale vale {{pBar|3}} bar, con il {{co2p|1}} per cento di anidride carbonica.

| Confronto | {{pianeta}} | Terra | Marte |
|---|---|---|---|
| pressione superficiale | {{pBar|3}} bar | 1,013 | 0,006 |
| emissività nel modello a uno strato | 0,070 | 0,77 | 0,06 |
| effetto serra | 2,84 gradi | 32,7 | 5 |

Le tre colonne mostrano che {{pianeta}} si colloca accanto a Marte invece che accanto alla Terra, e la pressione è la grandezza che spiega l'accostamento.

## Dalla pressione all'emissività {#pressione}

| Meccanismo | Contenuto |
|---|---|
| assorbimento di riga | righe discrete dei gas serra |
| allargamento per pressione | le righe si allargano con la densità |
| assorbimento di continuo | compare ad alta pressione, per collisioni |
| conseguenza | l'emissività cresce più che linearmente con la pressione |

La terza riga è il meccanismo che rende l'atmosfera di Venere opaca nell'infrarosso, e manca del tutto a pressioni di pochi millibar.

| Pressione di anidride carbonica | Emissività stimata |
|---|---|
| 0,003 bar | 0,07 |
| 0,03 | 0,21 |
| 0,3 | 0,48 |
| 3 | 0,76 |
| 30 | oltre il limite del modello |

L'ultima riga esce dal campo di validità, perché oltre quella pressione il modello a uno strato va sostituito con un calcolo a più strati.

## La misura diretta {#diretta}

| Grandezza misurata dalla base | Valore |
|---|---|
| emissione infrarossa del suolo a mezzogiorno | 1 080 watt al metro quadrato |
| radiazione infrarossa discendente dal cielo | 38 watt al metro quadrato |
| rapporto | 0,035 |
| emissività dedotta | 0,070 |

L'ultima riga discende dal rapporto moltiplicato per due, perché lo strato irraggia metà verso il basso e metà verso l'alto, e coincide con il valore ricavato dalle temperature.

| Verifica | Metodo | Risultato |
|---|---|---|
| dalle temperature | inversione del modello | 0,070 |
| dai flussi infrarossi | rapporto fra discendente e ascendente | 0,070 |
| accordo | entro l'incertezza delle misure | sì |

La terza riga è il risultato che il quaderno della zona considera la conferma del modello su questo pianeta, e Baldracchi annota che l'accordo regge perché l'atmosfera è davvero sottile e quasi isoterma.

## Che cosa il modello non descrive {#nondescrive}

| Fenomeno | Nel modello |
|---|---|
| nubi, che riflettono e assorbono | no |
| convezione, che trasporta calore senza radiazione | no |
| variazione della temperatura con la quota | no |
| assorbimento parziale della radiazione stellare | no |
| retroazione del vapore acqueo | no |

Le cinque righe negative sono tutte presenti su un pianeta con atmosfera densa, e la loro assenza spiega perché il modello funzioni su {{pianeta}} e fallisca su Venere.

| Pianeta | Modello a uno strato | Errore |
|---|---|---|
| {{pianeta}} | adeguato | sotto un grado |
| Marte | adeguato | circa due gradi |
| Terra | approssimato | circa dieci gradi |
| Venere | inadeguato | oltre quattrocento gradi |

L'ultima riga mostra il fallimento completo, perché la temperatura superficiale di Venere eccede quella di equilibrio di 3,25 volte mentre il modello consente al più 1,19.

## Le misure della base {#base}

| Grandezza | Mezzogiorno | Mezzanotte |
|---|---|---|
| flusso stellare al suolo | 3 010 watt al metro quadrato | nullo |
| emissione infrarossa del suolo | 1 080 | 406 |
| radiazione infrarossa discendente | 38 | 15 |
| temperatura del suolo | 84 gradi | 13 |

La terza riga cala di notte in proporzione alla seconda, e questo conferma che lo strato atmosferico segue la temperatura del suolo invece di conservare calore proprio.

| Rapporto fra discendente e ascendente | Mezzogiorno | Mezzanotte | Media della serie |
|---|---|---|---|
| valore | 0,035 | 0,037 | 0,035 |
| emissività dedotta | 0,070 | 0,074 | 0,070 |

La seconda riga resta costante entro il sei per cento fra giorno e notte, e il quaderno della zona la riporta come prova che l'emissività è una proprietà dell'atmosfera invece che una conseguenza del riscaldamento diurno.

## Perché su questo pianeta la serra è irrilevante {#irrilevante}

| Grandezza | Valore |
|---|---|
| pressione superficiale | {{pBar|3}} bar |
| colonna di anidride carbonica | circa 3 millibar |
| colonna equivalente terrestre | circa 0,4 millibar |
| rapporto | 7,5 |

La quarta riga mostra che {{pianeta}} ha più anidride carbonica della Terra in colonna, e tuttavia un effetto serra dodici volte minore: la differenza sta nell'allargamento per pressione, assente a nove millibar di pressione totale.

| Fattore | Terra | {{pianeta}} |
|---|---|---|
| anidride carbonica in colonna | 0,4 millibar | 3 |
| vapore acqueo in colonna | circa 25 millimetri di acqua precipitabile | trascurabile |
| pressione totale | 1,013 bar | {{pBar|3}} |
| effetto serra | 32,7 gradi | 2,84 |

La seconda riga contiene il contributo che manca del tutto: sulla Terra il vapore acqueo produce circa i due terzi dell'effetto serra, e qui l'acqua non resta in atmosfera.

## Il modello a più strati {#piustrati}

| Numero di strati | Rapporto fra temperatura superficiale e di equilibrio |
|---|---|
| 0 | 1,000 |
| 1, con emissività unitaria | 1,189 |
| 2 | 1,316 |
| 3 | 1,414 |
| n | $(n+1)^{1/4}$ |

L'ultima riga generalizza il modello, e mostra che per raggiungere il rapporto 3,25 di Venere servirebbero centoundici strati opachi, cioè un'atmosfera di decine di bar.

| Pianeta | Rapporto misurato | Strati equivalenti |
|---|---|---|
| {{pianeta}} | 1,009 | meno di uno, parzialmente opaco |
| Terra | 1,13 | meno di uno, parzialmente opaco |
| Venere | 3,25 | circa 111 |

La terza riga è il motivo per cui il modello a uno strato non descrive Venere, e il quaderno della zona la cita come promemoria del limite di validità.

## Il percorso della radiazione {#percorso}

| Passaggio | Grandezza su {{pianeta}} |
|---|---|
| flusso incidente a mezzogiorno | 3 010 watt al metro quadrato |
| riflesso dalla superficie e dall'atmosfera | 721 |
| assorbito dal suolo | 2 289 |
| emesso dal suolo nell'infrarosso | 1 080 in media di giorno |
| assorbito dall'atmosfera | 76 |
| restituito al suolo a mezzogiorno | 38 |

L'ultima riga è il flusso che produce l'effetto serra di {{pianeta}}, e il quaderno della zona annota che vale l'uno virgola due per cento del flusso incidente; mediato sul giorno e sulla notte scende a 21 watt al metro quadrato, e sono quelli a valere i 2,84 gradi.

| Confronto | {{pianeta}} | Terra |
|---|---|---|
| flusso restituito al suolo | 38 watt al metro quadrato | circa 340 |
| frazione del flusso incidente | 1,2 per cento | 25 |

La seconda riga mostra una differenza di venti volte, che corrisponde alla differenza nell'effetto serra una volta tenuto conto della dipendenza dalla radice quarta.

## L'atmosfera di {{pianeta}} {#atmosfera}

| Componente | Frazione | Pressione parziale |
|---|---|---|
| anidride carbonica | {{co2p|1}} per cento | 3,06 millibar |
| azoto | 51,2 | 4,61 |
| argon | 11,9 | 1,07 |
| altri gas | 2,9 | 0,26 |

La prima riga è l'unico componente che assorba nell'infrarosso in modo apprezzabile, e la sua pressione parziale di tre millibar determina l'emissività di 0,070.

| Grandezza | Valore |
|---|---|
| massa dell'atmosfera per unità di superficie | 111 chilogrammi al metro quadrato |
| massa complessiva | 3,9×10¹⁶ chilogrammi |
| confronto con l'atmosfera terrestre | 7,5×10⁻³ |
| tempo di fuga stimato per l'idrogeno | sotto il milione di anni |

L'ultima riga spiega l'assenza di vapore acqueo: l'acqua esposta evapora, la radiazione ultravioletta di {{stella}} la dissocia e l'idrogeno sfugge, quindi il pianeta perde acqua invece di accumularla in atmosfera.

## Che cosa servirebbe per scaldare il pianeta {#scaldare}

| Intervento | Effetto sulla temperatura superficiale |
|---|---|
| portare l'anidride carbonica a 0,3 bar | emissività a 0,48, superficiale a 68 gradi |
| portare l'albedo da 0,24 a 0,10 | equilibrio a 59 gradi |
| allontanare l'orbita del tredici per cento | equilibrio a 26 gradi |

Le prime due righe peggiorerebbero la condizione del pianeta, perché {{pianeta}} è già troppo caldo per l'acqua liquida: il problema locale è l'eccesso di flusso invece del difetto.

| Grandezza | Valore richiesto per acqua liquida in superficie |
|---|---|
| temperatura superficiale media | fra 0 e 100 gradi, già soddisfatta |
| pressione atmosferica | almeno 0,2 bar, cioè ventidue volte l'attuale |
| flusso | sotto il limite di Venere recente, cioè il 79 per cento dell'attuale |

L'ultima riga è la condizione che nessun intervento locale può soddisfare, perché dipende dalla distanza dalla stella.

## Il sondaggio dell'atmosfera {#sondaggio}

| Quota | Pressione | Temperatura misurata |
|---|---|---|
| suolo | 9,0 millibar | 321,0 kelvin |
| 2 chilometri | 7,1 | 302 |
| 5 | 4,8 | 281 |
| 10 | 2,4 | 262 |
| 20 | 0,6 | 248 |

Le cinque righe danno un gradiente medio di 5,9 kelvin al chilometro nei primi dieci, molto inferiore al valore terrestre di 6,5, perché l'atmosfera è troppo rarefatta per sostenere una convezione vigorosa.

| Grandezza | Valore |
|---|---|
| temperatura media pesata sulla massa atmosferica | 271 kelvin |
| temperatura dello strato nel modello | 269,9 |
| differenza | 1,1 |
| incertezza del sondaggio | 2,0 |

La terza riga rientra nella quarta, e questa coincidenza è il motivo per cui il modello a uno strato funziona su {{pianeta}}: l'atmosfera, pesata sulla massa, si comporta davvero come uno strato unico.

## Domande {#esercizi}

::: esercizio Il fattore due [base]
Perché nel modello compare il fattore due nella formula della temperatura superficiale?
>>> soluzione
Perché lo strato atmosferico riemette metà della radiazione assorbita verso il basso e metà verso l'alto: il flusso che torna al suolo si aggiunge a quello della stella.
:::

::: esercizio Il limite del modello [medio]
Qual è il massimo riscaldamento che il modello a uno strato può produrre?
>>> soluzione
Un fattore $2^{1/4}=1{,}189$, cioè il diciannove per cento della temperatura di equilibrio, raggiunto con emissività unitaria: oltre quel valore occorre un calcolo a più strati.
:::

::: esercizio Due strade alla stessa emissività [avanzato]
Perché l'accordo fra le due determinazioni dell'emissività conferma il modello?
>>> soluzione
Perché le due strade usano dati indipendenti. La prima inverte la formula a partire dalle temperature di equilibrio e superficiale, misurate con radiometro e sonde di suolo. La seconda prende il rapporto fra la radiazione infrarossa discendente e quella emessa dal suolo, misurate dalla stessa base con strumenti diversi. Il modello lega le due grandezze, quindi se fosse inadeguato i due valori divergerebbero. Su {{pianeta}} coincidono entrambi a 0,070, e la ragione è che l'atmosfera è sottile e quasi isoterma, cioè proprio quanto il modello presuppone.
:::
