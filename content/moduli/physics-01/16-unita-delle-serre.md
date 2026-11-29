---
id: m16
titolo: Le unità delle serre
sottotitolo: Luce contata in moli, azoto che cambia numero, una legge di potenza per il metabolismo: le misure di chimica e biologia viste da un metrologo
tipo: ponte
livello: applica
minuti: 30
luogo: sito:serre
concetti: grandezze fisiche e unità di misura; Sistema internazionale e costanti di definizione; analisi dimensionale; conversione di unità; leggi di potenza e grafici logaritmici
fonti: Libro della galassia, capitolo «Misure, unità e incertezza»; BIPM, The International System of Units (SI Brochure), 9ª edizione, 2019; M. Kleiber, Body size and metabolism, Hilgardia 6 (1932); Organizzazione mondiale della sanità, standard internazionali per l'insulina; il dialogo nelle serre è di fantasia
c-fw: flux*1361
c-fp: fw*0.19
c-np: fp*4.8
c-dl: np*(2/3.14159)*(dayH/2)*3600/1e6
c-lp: 2898000/teff
c-kl: 70*pow(70,0.75)
c-kw: kl*4184/86400
---
## Un foglio appeso alla porta {#foglio}

Nelle serre abitate di {{pianeta}}, dove lavora una squadra di agronomi, un foglio plastificato è appeso alla porta della sala delle colture. Elenca i valori da controllare ogni mattina: luce sulle foglie in micromoli al metro quadrato al secondo, azoto nella soluzione nutritiva in milligrammi al litro, anidride carbonica nell'aria in parti per milione, temperatura dell'acqua in gradi Celsius. Nora Lindqvist, chiamata per tarare i sensori, lo legge due volte e chiede di parlare con chi lo ha scritto. Per lei ogni riga del foglio nasconde una domanda di metrologia: che cosa si conta, in quale unità, e rispetto a quale riferimento.

Questo modulo segue la sua visita. Le scienze della vita e la chimica usano unità che a un fisico sembrano strane, e talvolta lo sono davvero; ciascuna ha però una logica, e la logica è sempre la stessa dell'analisi dimensionale.

## La luce contata in moli {#luce}

La prima riga riguarda la luce. Un fisico misurerebbe l'intensità della luce in watt al metro quadrato, cioè in energia che arriva su una superficie in ogni secondo. Gli agronomi usano invece la densità di flusso di fotoni fotosintetici, in micromoli di fotoni al metro quadrato al secondo. La ragione è biologica. Nella fotosintesi ogni fotone assorbito, purché la sua lunghezza d'onda stia fra circa 400 e 700 nanometri, eccita una sola molecola di pigmento, e l'energia in eccesso dei fotoni blu si disperde in calore. Per la pianta conta quanti fotoni arrivano, assai più di quanta energia portano.

La mole entra qui come unità di conteggio. Dal 2019 il Sistema internazionale la definisce fissando il valore esatto della costante di Avogadro, $N_A = 6{,}022\,140\,76 \times 10^{23}\ \mathrm{mol^{-1}}$: una mole di fotoni è quel numero di fotoni, esattamente. La conversione fra le due unità richiede l'energia del singolo fotone, $E = hc/\lambda$. Per luce rossa a 660 nanometri un fotone porta circa $3{,}01 \times 10^{-19}$ joule, e una micromole di fotoni circa 0,181 joule; un watt di luce rossa corrisponde quindi a circa 5,5 micromoli di fotoni al secondo. Per luce blu a 450 nanometri lo stesso watt corrisponde a circa 3,8 micromoli al secondo, perché ogni fotone blu porta più energia. Lo stesso numero di watt nutre una pianta in modo diverso a seconda del colore della luce.

Su {{pianeta}} la questione è concreta. La stella della colonia, di tipo spettrale {{stella}}, è una nana rossa con una temperatura superficiale di circa {{teff|0}} kelvin, e la legge di Wien colloca il picco della sua emissione intorno a {{lp|0}} nanometri, oltre il rosso visibile. Al limite superiore dell'atmosfera terrestre arrivano circa 1361 watt al metro quadrato; sulla superficie di {{pianeta}}, priva d'aria, ne arrivano circa {{fw|0}} quando la stella è allo zenit. Approssimando la stella con un corpo nero, soltanto un quinto circa di questa potenza cade nella banda fotosintetica, contro poco più di un terzo per un corpo nero alla temperatura del Sole. Il conto dà circa {{fp|0}} watt al metro quadrato utili alle piante, pari a circa {{np|0}} micromoli di fotoni al metro quadrato al secondo.

Gli agronomi sommano questa grandezza su tutta la giornata e ottengono l'integrale di luce giornaliero, in moli al metro quadrato al giorno. Con un giorno di {{dayH|1}} ore e la stella che sale e scende con un andamento all'incirca sinusoidale, il valore medio sull'arco del giorno luminoso è circa due terzi del massimo, e il totale giornaliero vale circa {{dl|1}} moli al metro quadrato. Le colture da foglia come la lattuga crescono bene con una dozzina di moli o poco più al giorno; i pomodori ne chiedono di più. Per questo nelle serre le lampade restano accese anche di giorno, e per questo il loro consumo si misura in watt mentre il loro effetto si misura in moli.

## L'azoto che cambia numero {#azoto}

La seconda riga dice: «azoto 150 mg/L». Nora chiede subito: azoto contato come elemento, oppure come ione nitrato? La differenza è grande. Il nitrato, $\mathrm{NO_3^-}$, ha una massa molare di circa 62,0 grammi per mole, e l'azoto che contiene ne pesa 14,0. Centocinquanta milligrammi di azoto per litro corrispondono quindi a circa 10,7 millimoli per litro, e a circa 664 milligrammi di nitrato per litro. Due agronomi che parlano di «150» e intendono due cose diverse sbagliano la dose di un fattore superiore a quattro.

La soluzione adottata dalla squadra è la stessa che la metrologia impone in ogni campo: scrivere l'entità contata accanto al numero. Il foglio corretto riporta «azoto (come N) 150 mg/L, pari a 10,7 mmol/L». Il secondo valore, in quantità di sostanza, ha un vantaggio: si confronta direttamente con le reazioni chimiche, che avvengono fra molecole e ioni contati uno per uno, e indipendentemente dalla loro massa.

La riga dell'anidride carbonica, «1000 ppm», contiene un'altra ambiguità. Una parte per milione è un numero puro, e un numero puro non dice di quali parti si parla. Nei liquidi diluiti si intende di solito una frazione in massa, e poiché un litro d'acqua pesa circa un chilogrammo, un milligrammo al litro vale circa una parte per milione. Nei gas si intende invece una frazione in moli, cioè in volume: mille molecole di anidride carbonica ogni milione di molecole d'aria. In massa, la stessa miscela conterrebbe circa 1500 parti per milione di anidride carbonica, perché quella molecola è più pesante della media dell'aria. La notazione ppm è ammessa dal BIPM ma resta fuori dal Sistema internazionale, e chi scrive con cura preferisce frazioni con unità esplicite, come µmol/mol per i gas e mg/kg per le soluzioni.

## Un logaritmo vuole un numero puro {#ph}

La quarta riga riguarda l'acidità della soluzione, con il pH fra 5,5 e 6,5. Il pH è definito come il logaritmo decimale, cambiato di segno, dell'attività degli ioni idrogeno. Un fisico abituato all'analisi dimensionale nota subito una difficoltà: il logaritmo di una grandezza con dimensioni non ha senso, perché il suo valore cambierebbe cambiando unità. Il logaritmo di 0,001 moli per litro e quello di 1 mole per metro cubo, che sono la stessa concentrazione, darebbero risultati diversi.

La chimica risolve la difficoltà dividendo la concentrazione per una concentrazione di riferimento, di solito una mole per litro. L'argomento del logaritmo diventa un numero puro, e il pH è definito senza ambiguità. Lo stesso accade per i decibel del suono, per le magnitudini delle stelle, per la scala Richter dei terremoti: ogni scala logaritmica nasconde un valore di riferimento, e conoscerlo è indispensabile per confrontare due misure.

## Una legge di potenza per il metabolismo {#kleiber}

Mentre Nora tara il sensore dell'ossigeno, un agronomo le racconta della legge che usa per calcolare il cibo degli animali della colonia. Nel 1932 il fisiologo svizzero Max Kleiber, lavorando in California, confrontò il consumo energetico a riposo di animali di masse molto diverse e trovò che il metabolismo basale cresce all'incirca come la massa elevata alla potenza tre quarti. In forma moderna la legge si scrive $B \approx 70\, M^{3/4}$, con $B$ in chilocalorie al giorno e $M$ in chilogrammi.

Per un essere umano di 70 chilogrammi la formula dà circa {{kl|0}} chilocalorie al giorno, cioè circa {{kw|0}} watt: una potenza simile a quella di una lampadina a incandescenza. Su un grafico con entrambi gli assi in scala logaritmica, i dati di Kleiber si dispongono su una retta di pendenza 0,75, che va dai ratti ai buoi.

Nora osserva che il coefficiente 70 nasconde un'unità strana. Perché l'equazione sia omogenea, il coefficiente deve avere le dimensioni di un'energia al giorno divisa per una massa elevata a tre quarti: chilocalorie al giorno per chilogrammo alla tre quarti. Cambiando l'unità di massa da chilogrammi a grammi, il coefficiente cambia di un fattore $1000^{3/4}$, circa 178. Questa è una regola generale delle leggi di potenza empiriche: l'esponente è un numero puro e non dipende dalle unità; il coefficiente invece dipende dalle unità, e chi lo copia senza le sue unità copia un numero privo di significato.

## Unità definite da un effetto {#ui}

L'ultima riga del foglio riguarda l'ambulatorio della colonia, che coltiva in serra alcune piante officinali e conserva farmaci arrivati dalla Terra. Alcuni farmaci sono dosati in unità internazionali, unità che non appartengono al Sistema internazionale. Un'unità internazionale è definita dall'effetto biologico di una quantità di sostanza confrontata con un campione di riferimento custodito dall'Organizzazione mondiale della sanità. Per l'insulina umana un'unità corrisponde a circa 0,0347 milligrammi; per la vitamina D un microgrammo corrisponde a 40 unità. Il fattore di conversione cambia da sostanza a sostanza, e per questo le due grandezze non si possono convertire con una regola generale.

Queste unità esistono perché, quando furono introdotte, la purezza delle sostanze non era garantita e la massa di un preparato non diceva quanta parte di esso fosse attiva. Un campione di riferimento dell'effetto era più affidabile. È lo stesso ragionamento che portò a custodire per oltre un secolo un cilindro di platino e iridio come definizione del chilogrammo: quando una grandezza non si può ricondurre a una costante della natura, la si riconduce a un oggetto conservato con cura.

## Domande di controllo {#controllo}

::: esercizio Azoto e nitrato [base]
Una soluzione contiene 200 mg/L di azoto, contato come N. Calcola la concentrazione in millimoli per litro e la concentrazione di nitrato in milligrammi per litro, usando le masse molari 14,0 g/mol per l'azoto e 62,0 g/mol per il nitrato.
>>> soluzione
$200/14{,}0 \approx 14{,}3$ mmol/L. Ogni millimole di azoto corrisponde a una millimole di nitrato, quindi la massa di nitrato è $14{,}3 \times 62{,}0 \approx 886$ mg/L.
:::

::: esercizio Un gatto e un uomo [medio]
Con la legge di Kleiber, quanto vale il rapporto fra il metabolismo basale di un gatto di 4 kg e quello di un uomo di 70 kg? E il rapporto fra i metabolismi per chilogrammo di massa corporea?
>>> soluzione
$(4/70)^{3/4} \approx 0{,}117$: il gatto consuma circa un ottavo dell'energia dell'uomo. Per chilogrammo il rapporto vale $(4/70)^{-1/4} \approx 2{,}04$: ogni chilogrammo di gatto consuma circa il doppio di un chilogrammo di uomo.
:::
