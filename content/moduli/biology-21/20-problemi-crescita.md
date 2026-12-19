---
id: m20
titolo: Problemi sulla crescita delle popolazioni
sottotitolo: Quattordici esercizi sui dati di {{colonia}}
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: tempo di raddoppio; tasso specifico di crescita; crescita esponenziale; capacità portante; crescita logistica; punto di flesso; equazione di Monod; unità formanti colonia
fonti: registro delle colture di {{colonia}}; J. R. Morris et al., Biology: How Life Works, 2ª ed., §46.1-46.2; Libro della galassia, capitolo «Crescita delle popolazioni microbiche», sezione Esercizi
c-gr: g/9.81
c-dayh: dayH
---

Il relitto del modulo di discesa, conservato dove si è posato, ospita la postazione di calcolo del programma, e i dati di questi problemi provengono dal registro tenuto lì.

## Dati di riferimento {#dati}

| Grandezza | Simbolo | Valore |
|---|---|---|
| tasso specifico nei reattori | $r$ | 0,35 all'ora |
| capacità portante, refluo delle serre | $K$ | 1,0×10⁹ cellule per millilitro |
| capacità portante, refluo dei bagni | $K$ | 7,1×10⁸ |
| popolazione all'inoculo | $N_0$ | 1,0×10⁴ |
| tasso massimo di crescita | $\mu_{max}$ | 0,42 all'ora |
| costante di semisaturazione | $K_s$ | 3,1 milligrammi per litro |
| durata del giorno locale | non applicabile | {{dayh|2}} ore |

Le prime quattro righe servono ai problemi sulla crescita, e le due successive a quelli sulla dipendenza dal nutrimento.

| Relazione | Espressione |
|---|---|
| crescita esponenziale | $N=N_0e^{rt}$ |
| tasso e raddoppio | $r=\ln 2/g$ |
| crescita logistica | $N=K/[1+(K/N_0-1)e^{-rt}]$ |
| tempo del flesso | $t^*=\ln(K/N_0-1)/r$ |
| equazione di Monod | $\mu=\mu_{max}S/(K_s+S)$ |
| equilibrio in coltura continua | $S^*=K_sD/(\mu_{max}-D)$ |

L'ultima riga vale per una coltura continua con tasso di diluizione $D$, e si ottiene imponendo che il tasso di crescita eguagli il tasso di diluizione.

## Avvertenze {#avvertenze}

| Indicazione | Contenuto |
|---|---|
| cifre significative | tre, salvo diversa indicazione |
| unità di tempo | ore, salvo indicazione contraria |
| confronto con il valore misurato | riportato dove disponibile |

La terza riga riguarda i problemi in cui il registro riporta anche il valore osservato nei reattori: in quei casi la risposta comprende il confronto fra il calcolo e la misura.

## Metodo di risoluzione {#metodo}

| Passo | Contenuto |
|---|---|
| individuare la grandezza richiesta | con la sua unità |
| scegliere il modello | esponenziale, logistico o di Monod |
| scrivere la relazione in forma simbolica | prima di sostituire |
| verificare le unità | in particolare i tempi |
| sostituire e calcolare | con tre cifre significative |

Il secondo passo decide il resto del problema, e il criterio è semplice: esponenziale finché la popolazione resta molto sotto la capacità portante, logistico quando vi si avvicina, Monod quando la grandezza nota è la concentrazione del substrato.

| Conversione ricorrente | Fattore |
|---|---|
| da tempo di raddoppio a tasso | dividere il logaritmo naturale di due |
| da logaritmo decimale a naturale | moltiplicare per 2,303 |
| da ore a giorni terrestri | dividere per 24 |
| da giorni terrestri a giorni locali | dividere per 1,78 |
| da unità formanti colonia a cellule | nessuna conversione lecita |

L'ultima riga è un divieto invece di una conversione mancante, perché i due conteggi misurano proprietà diverse e il loro rapporto dipende dallo stato della popolazione.

## Esercizi {#esercizi}

::: esercizio Dal raddoppio al tasso [base]
Un ceppo raddoppia ogni due ore. Calcola il tasso specifico.
>>> soluzione
$r=\ln 2/g=0{,}693/2=0{,}347$ all'ora.
:::

::: esercizio Dodici ore di crescita [base]
Calcola la popolazione dopo dodici ore di fase esponenziale a partire dall'inoculo.
>>> soluzione
$N=1{,}0\times10^{4}e^{0{,}35\cdot12}=1{,}0\times10^{4}\cdot66{,}7=6{,}67\times10^{5}$ cellule per millilitro.
:::

::: esercizio Tempo per quattro decadi [base]
Quanto tempo serve per passare da 1,0×10⁴ a 1,0×10⁸ cellule per millilitro?
>>> soluzione
$t=\ln(10^{4})/0{,}35=9{,}21/0{,}35=26{,}3$ ore.
:::

::: esercizio Generazioni nel ciclo [base]
Quante generazioni separano l'inoculo dal valore di 9,4×10⁶?
>>> soluzione
$\log_2(9{,}4\times10^{6}/1{,}0\times10^{4})=\log_2 940=9{,}88$, cioè quasi dieci generazioni.
:::

::: esercizio Una diluizione seriale [base]
Da una diluizione a 10⁻⁵ si stendono 0,1 millilitri e crescono 220 colonie. Calcola la concentrazione.
>>> soluzione
$220/0{,}1\cdot10^{5}=2{,}2\times10^{8}$ unità formanti colonia per millilitro.
:::

::: esercizio Il flesso del refluo dei bagni [medio]
Calcola il tempo del flesso con capacità portante 7,1×10⁸ e tasso 0,31 all'ora.
>>> soluzione
$t^*=\ln(7{,}1\times10^{8}/1{,}0\times10^{4}-1)/0{,}31=\ln(7{,}1\times10^{4})/0{,}31=11{,}17/0{,}31=36{,}0$ ore.
:::

::: esercizio Monod a concentrazione intermedia [medio]
Calcola il tasso di crescita con substrato a 6,2 milligrammi per litro.
>>> soluzione
$\mu=0{,}42\cdot6{,}2/(3{,}1+6{,}2)=2{,}60/9{,}30=0{,}280$ all'ora.
:::

::: esercizio La coltura continua [medio]
Con tasso di diluizione 0,25 all'ora, calcola la concentrazione di substrato all'equilibrio.
>>> soluzione
$S^*=K_sD/(\mu_{max}-D)=3{,}1\cdot0{,}25/(0{,}42-0{,}25)=0{,}775/0{,}17=4{,}56$ milligrammi per litro.
:::

::: esercizio Il limite di dilavamento [medio]
Quale tasso di diluizione svuoterebbe il reattore?
>>> soluzione
Un valore pari o superiore al tasso massimo di crescita, 0,42 all'ora: oltre quel limite le cellule vengono asportate più rapidamente di quanto si riproducano, e la concentrazione di substrato all'equilibrio diverge.
:::

::: esercizio La capacità portante dal rendimento [medio]
Con 410 milligrammi di carbonio per litro e rendimento 0,41, stima la biomassa finale.
>>> soluzione
$0{,}41\cdot410=168$ milligrammi di cellule per litro. Con una massa cellulare di circa 1,7×10⁻¹⁰ milligrammi questo corrisponde a circa 1,0×10⁹ cellule per millilitro, in accordo con il valore misurato.
:::

::: esercizio Il raddoppio della galleria [avanzato]
La popolazione passa da 2,4×10⁵ a 2,8×10⁵ in 3 587 giorni terrestri. Calcola il tempo di raddoppio.
>>> soluzione
$r=\ln(2{,}8/2{,}4)/3587=0{,}1542/3587=4{,}30\times10^{-5}$ al giorno. Quindi $g=\ln 2/r=0{,}693/4{,}30\times10^{-5}=16\,100$ giorni terrestri, cioè circa quarantaquattro anni terrestri. L'incertezza del quindici per cento sui due conteggi rende però compatibile con i dati anche l'assenza di crescita.
:::

::: esercizio Dall'inoculo alla popolazione attuale [avanzato]
Stima quante generazioni servono per passare da 10 cellule a 2,5×10¹⁵, e il tempo corrispondente con raddoppio di 16 100 giorni.
>>> soluzione
$\log_2(2{,}5\times10^{14})=47{,}8$ generazioni. Il tempo vale $47{,}8\cdot16\,100=7{,}70\times10^{5}$ giorni terrestri, cioè 2 110 anni, contro i 3 590 giorni trascorsi dall'arrivo della spedizione. La discrepanza impone di ammettere un inoculo molto maggiore di dieci cellule, oppure una crescita iniziale assai più rapida.
:::

::: esercizio Il mantenimento [avanzato]
A 0,3 milligrammi per litro il modello di Monod prevede 0,0371 all'ora e la misura dà 0,019. Spiega lo scarto e stima il termine di mantenimento.
>>> soluzione
Lo scarto vale 0,0181 all'ora, cioè il quarantanove per cento del valore previsto. Interpretandolo come un consumo costante speso per restare vivi senza crescere, il termine di mantenimento vale circa 0,018 all'ora. La stessa sottrazione applicata al valore a 1,0 milligrammi per litro dà $0{,}1024-0{,}018=0{,}084$, contro 0,082 misurato, quindi la correzione è coerente su due punti indipendenti. A 0,1 milligrammi per litro il modello corretto prevede un valore negativo, cioè nessuna crescita, come osservato.
:::

::: esercizio Conteggio e popolazione [avanzato]
Nell'acqua della galleria il microscopio conta 2,8×10⁵ cellule per millilitro e la piastra 1,1×10². Discuti quale valore usare per stimare la capacità portante.
>>> soluzione
Il valore del microscopio, perché la capacità portante riguarda la biomassa che il nutrimento può sostenere, e tutte le cellule presenti consumano nutrimento, comprese quelle che non formano colonie nel terreno di laboratorio. Il conteggio su piastra misura una proprietà diversa, cioè la frazione in grado di crescere in quelle condizioni, e nei campioni naturali la sottostima raggiunge un fattore 2 550. Per la domanda normativa sulla replicazione serve invece una misura di attività, perché entrambi i conteggi dicono quante cellule ci sono senza dire se si dividano.
:::
