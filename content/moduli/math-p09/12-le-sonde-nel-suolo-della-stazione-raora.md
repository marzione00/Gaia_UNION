---
id: m12
titolo: Le sonde nel suolo della stazione Raora
sottotitolo: Cinque giorni di temperature registrate in superficie e a due profondità, analizzati con la trasformata discreta; l'ampiezza e la fase dell'oscillazione del giorno a ciascuna profondità, la diffusività del suolo ricavata in due modi indipendenti, il confronto fra le stime e la scelta di una durata che contenga un numero intero di giorni
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: trasformata discreta di Fourier; decadimento dei modi nell'equazione del calore; traslazioni, fasi e filtri; legge di Fick e bilancio di conservazione
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Quattro campioni, quattro frequenze», «La stessa energia in coordinate diverse», «Il flusso di materia e il flusso di calore» e «Ogni frequenza possiede un proprio tempo di decadimento»; le registrazioni sono di fantasia
---
## Una stazione nel deserto {#stazione}

La stazione meteorologica Raora lavora da sola, su una piana di sabbia compatta a qualche chilometro dalla colonia {{colonia}}. Registra una temperatura media al suolo di {{Tc|0}} gradi e una pressione di {{pBar|2}} bar; l'atmosfera sottile produce un effetto serra debole, di soli tre gradi. Una volta al mese un tecnico della colonia ne scarica i dati. Arduino Tamburrini vi ha installato tre sonde di temperatura, in superficie, a 10 e a 20 centimetri di profondità, che registrano una lettura circa ogni ora, 48 letture per ogni giorno del pianeta. Gelsomina Rapisarda porta alla stazione la classe con i dati di cinque giorni, 240 letture per sonda.

## Le registrazioni {#dati}

Il grafico delle tre serie mostra lo stesso andamento con differenze evidenti. La temperatura di superficie sale e scende ogni giorno di quasi cinquanta gradi; a 10 centimetri l'escursione è molto più piccola e il massimo arriva più tardi; a 20 centimetri l'escursione è appena visibile e il massimo arriva circa un giorno terrestre dopo quello di superficie. Sopra l'andamento giornaliero si notano variazioni irregolari, dovute ai giorni più o meno limpidi e al vento. Olindo Ceccarelli chiede come si possano confrontare le tre serie in modo preciso, visto che nessuna è una sinusoide perfetta.

## L'oscillazione del giorno {#dft}

Gelsomina propone di estrarre da ogni serie la sola oscillazione di un giro al giorno. Arduino calcola, con l'algoritmo veloce, la trasformata discreta delle 240 letture di ciascuna sonda. Poiché la registrazione contiene esattamente cinque giorni, l'oscillazione del giorno compie cinque giri nel blocco e finisce tutta nel coefficiente di indice 5, con il suo coniugato di indice 235. Il modulo del coefficiente, moltiplicato per $2/240$, dà l'ampiezza; il suo angolo dà la fase.

| sonda | ampiezza, gradi | ritardo del massimo rispetto alla superficie, ore |
|---|---|---|
| superficie | 24,1 | 0 |
| 10 centimetri | 5,2 | 11,5 |
| 20 centimetri | 1,15 | 23,6 |

Il ritardo si ricava dalla differenza fra gli angoli dei coefficienti, divisa per un giro intero e moltiplicata per la durata del giorno, 47,8 ore. Le variazioni irregolari del cielo finiscono in altri coefficienti e disturbano poco la stima, perché i coefficienti sono perpendicolari fra loro.

Olindo chiede perché Arduino abbia insistito su cinque giorni esatti. Gelsomina spiega che con un numero non intero di giorni il blocco, ripetuto periodicamente, avrebbe un salto fra la fine e l'inizio, e l'energia dell'oscillazione del giorno si sparpaglierebbe sui coefficienti vicini, falsando ampiezza e fase.

## Il modello {#modello}

Per un suolo omogeneo, con diffusività $\alpha$, un'oscillazione di superficie con periodo $P$ si propaga in profondità secondo
$$T(z,t)=\overline T+A\,e^{-z/\delta}\cos\Big(\frac{2\pi t}P-\frac z\delta\Big),\qquad\delta=\sqrt{\frac{\alpha P}\pi}.$$
Ogni profondità $\delta$ riduce l'ampiezza di un fattore $e$ e ritarda il massimo di un radiante di fase, cioè di $P/(2\pi)$, circa 7,6 ore. Il modello offre due modi indipendenti per ricavare $\delta$: dal rapporto fra le ampiezze e dal ritardo fra i massimi.

## Due stime della stessa grandezza {#stime}

Dal rapporto fra le ampiezze in superficie e a 10 centimetri, $24{,}1/5{,}2\approx4{,}63$, si ottiene $10/\delta=\ln4{,}63\approx1{,}53$, cioè $\delta\approx6{,}5$ centimetri. Fra 10 e 20 centimetri il rapporto è $5{,}2/1{,}15\approx4{,}52$, e $\delta\approx6{,}6$ centimetri. Dal ritardo: 11,5 ore corrispondono a una fase di $2\pi\cdot11{,}5/47{,}8\approx1{,}51$ radianti, quindi $\delta\approx10/1{,}51\approx6{,}6$ centimetri; il ritardo di 23,6 ore a 20 centimetri dà circa 6,4 centimetri.

Le quattro stime stanno fra 6,4 e 6,6 centimetri. Con $\delta\approx6{,}55$ centimetri e $P\approx1{,}72\cdot10^5$ secondi, la diffusività è
$$\alpha=\frac{\pi\delta^2}P\approx\frac{3{,}14\cdot0{,}0655^2}{1{,}72\cdot10^5}\approx7{,}8\cdot10^{-8}\ \text{metri quadrati al secondo}.$$
Gelsomina sottolinea il valore del confronto: due metodi che usano informazioni diverse, l'ampiezza e la fase, danno lo stesso risultato entro qualche percento, e questo accordo è la migliore conferma che il modello di un suolo omogeneo descrive bene i primi venti centimetri. Se le due stime fossero state molto diverse, il suolo avrebbe probabilmente strati con proprietà diverse.

Olindo chiede quanto siano affidabili le ampiezze stimate. Arduino propone un controllo: prendere i primi quattro giorni, dividerli in due blocchi di due giorni ciascuno, in modo che ogni blocco contenga ancora un numero intero di giorni, e ripetere il calcolo su ciascuno. Le ampiezze a 10 centimetri risultano 5,1 e 5,3 gradi, i ritardi 11,3 e 11,8 ore. La differenza dà un'idea dell'incertezza dovuta alle variazioni irregolari del cielo, qualche percento, compatibile con lo scarto fra le stime della diffusività.

## Gli altri coefficienti {#armoniche}

Olindo osserva che la superficie si scalda in fretta e si raffredda lentamente: l'andamento non è una sinusoide, e nella trasformata compare anche il coefficiente di indice 10, l'oscillazione di due giri al giorno, con un'ampiezza di circa 6 gradi in superficie. Gelsomina propone di prevederne l'ampiezza a 10 centimetri. Con periodo dimezzato la profondità di penetrazione si riduce di un fattore $\sqrt2$, a circa 4,6 centimetri, e l'ampiezza a 10 centimetri dovrebbe essere $6\,e^{-10/4{,}6}\approx0{,}7$ gradi. Il coefficiente misurato dà 0,7 gradi. Le oscillazioni più rapide si spengono prima, come previsto dall'equazione del calore, e a 20 centimetri la temperatura è quasi una sinusoide pura.

## L'anno e la media {#media}

Arduino aggiunge un'osservazione sui coefficienti di indice zero, le medie delle tre serie: valgono 53,4, 53,6 e 53,7 gradi. La temperatura media cresce leggermente con la profondità. Gelsomina propone due spiegazioni compatibili con il bilancio di conservazione: un piccolo flusso di calore dal basso verso l'alto, oppure un residuo della stagione precedente, più calda, che l'oscillazione dell'anno porta in profondità con un ritardo di settimane. Per distinguerle servono registrazioni di un intero anno del pianeta, 201 giorni terrestri, e una sonda più profonda.

## Che cosa resta {#bilancio}

Le sonde della stazione mostrano come la trasformata discreta trasformi tre serie irregolari in poche grandezze confrontabili: l'ampiezza e la fase dell'oscillazione del giorno a ogni profondità. Il modello della diffusione collega queste grandezze alla diffusività del suolo per due vie indipendenti, e l'accordo fra le stime convalida il modello. Una durata che contenga un numero intero di giorni evita di sparpagliare l'energia sui coefficienti vicini.

## Domande di controllo {#controllo}

::: esercizio L'ampiezza da un coefficiente [base]
Con 240 letture, il coefficiente di indice 5 della sonda di superficie ha modulo 2892. Quale ampiezza ne risulta?
>>> soluzione
$2\cdot2892/240=24{,}1$ gradi.
:::

::: esercizio Il ritardo a 15 centimetri [base]
Con $\delta=6{,}55$ centimetri e un giorno di 47,8 ore, quale ritardo del massimo ci si attende a 15 centimetri?
>>> soluzione
La fase è $15/6{,}55\approx2{,}29$ radianti, che corrispondono a $2{,}29/(2\pi)\cdot47{,}8\approx17{,}4$ ore.
:::

::: esercizio Una durata sbagliata [medio]
Se Arduino avesse usato 4,5 giorni di dati, in quale coefficiente sarebbe caduta l'oscillazione del giorno? Che cosa sarebbe successo?
>>> soluzione
L'oscillazione avrebbe compiuto 4,5 giri nel blocco, a metà fra i coefficienti di indice 4 e 5. La sua energia si sarebbe distribuita su entrambi e sui coefficienti vicini, e né il modulo né l'angolo di un singolo coefficiente avrebbero dato ampiezza e fase corrette.
:::
