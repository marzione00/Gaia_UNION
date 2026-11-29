---
id: m09
titolo: I cannoni e Laplace
sottotitolo: La storia della velocità del suono, dalla formula di Newton che dava un valore troppo basso ai colpi di cannone sparati di notte dagli accademici di Parigi, fino alla correzione di Laplace, ripetuta da uno studente e da un sismologo con lampi e scoppi fra le rovine di un osservatorio e una collina lontana
tipo: scoperta
livello: base
minuti: 35
luogo: sito:osservatorio
concetti: velocità del suono; onda meccanica; onde trasversali e longitudinali; lunghezza d'onda, frequenza e velocità
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafo «Suono: velocità, intensità, risonanza e Doppler»; I. Newton, Philosophiae naturalis principia mathematica (Londra, 1687), libro secondo, sezione ottava; P.-S. Laplace, «Sur la vitesse du son dans l'air et dans l'eau», Annales de chimie et de physique 3 (1816)
c-cn: sqrt(pPa/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-t1: 1500/(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))+5)
c-t2: 1500/(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))-5)
c-gm: (sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028)))^2/(pPa/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
---
## Le rovine sulla collina {#rovine}

L'osservatorio che la prima spedizione costruì sulla collina a ovest di {{colonia}} è in rovina da anni: della cupola restano gli archi di sostegno, piegati dal vento, e del telescopio il basamento di cemento. Ma la collina offre ancora una cosa preziosa per un esperimento: una vista libera su una seconda collina, a un chilometro e mezzo di distanza, al di là di una piana gelata. Kwabena Ofori vi porta Davi Brandão per ripetere uno degli esperimenti più antichi della fisica delle onde: misurare la velocità del suono con un lampo e uno scoppio.

Prima di cominciare, Kwabena gli racconta la storia di quella misura, che per più di un secolo mise in difficoltà la teoria di Newton.

## La formula di Newton {#newton}

Nel secondo libro dei Principia, nel 1687, Isaac Newton tentò di calcolare la velocità del suono a partire dalle proprietà dell'aria. Immaginò il suono come una successione di compressioni e rarefazioni, e ragionò che l'aria compressa spinge sulle porzioni vicine con una forza che dipende da quanto la pressione cresce quando il volume diminuisce, mentre l'inerzia dell'aria, misurata dalla sua densità, rallenta il moto. Supponendo che la temperatura resti costante durante le compressioni, secondo la legge di Boyle, ottenne una velocità uguale alla radice del rapporto fra la pressione e la densità dell'aria, $c = \sqrt{p/\rho}$.

Con i valori dell'aria inglese, la formula dava poco meno di 300 metri al secondo. Le misure dell'epoca, fatte cronometrando il ritardo fra il lampo e il rombo di un cannone lontano, davano un valore più alto, di circa il quindici per cento. Newton, consapevole della discrepanza, la attribuì a ipotesi poco convincenti sullo spessore delle particelle d'aria e sui vapori che contiene, e nelle edizioni successive dei Principia ritoccò il calcolo per avvicinarlo alla misura.

## I cannoni di Parigi {#cannoni}

Le misure migliorarono nel corso del Settecento. Nel 1738 un gruppo di astronomi dell'Accademia delle scienze di Parigi organizzò una campagna con i cannoni fra alcune colline intorno alla città, distanti fra loro diversi chilometri. Le misure si fecero di notte, quando i lampi si vedono da lontano, e i cannoni spararono alternativamente dalle due stazioni: se il vento soffia da una stazione all'altra, il suono viaggia più veloce in un verso e più lento nell'altro, e la media dei due tempi elimina l'effetto. Gli accademici trovarono un valore di circa 337 metri al secondo, e il dubbio sulla formula di Newton divenne certezza. Una nuova campagna, nel 1822, guidata da un gruppo di fisici del Bureau des longitudes, riportò il risultato alla temperatura di zero gradi, circa 331 metri al secondo.

## La correzione di Laplace {#laplace}

La soluzione venne nel 1816 da Pierre-Simon Laplace. Le compressioni dell'aria al passaggio del suono, osservò, sono così rapide da lasciare al calore prodotto dalla compressione troppo poco tempo per disperdersi: l'aria compressa si scalda, e quella rarefatta si raffredda. La trasformazione è adiabatica, a differenza di quella isoterma supposta da Newton, e un'aria che si scalda quando la si comprime resiste alla compressione più di un'aria che resta fredda. La formula corretta contiene un fattore in più, il rapporto $\gamma$ fra il calore specifico a pressione costante e quello a volume costante:

$$c = \sqrt{\frac{\gamma\, p}{\rho}} = \sqrt{\frac{\gamma R T}{M}}.$$

Per l'aria terrestre $\gamma$ vale circa 1,4, e la sua radice, circa 1,18, spiegava esattamente la discrepanza del quindici per cento. La velocità del suono divenne anzi un modo per misurare $\gamma$, una grandezza difficile da ottenere con le misure di calore dell'epoca.

## Lampi e scoppi sul pianeta {#pianeta}

Kwabena e Davi ripetono la misura all'aperto, nell'aria del pianeta. Sulla collina lontana, un tecnico fa esplodere una piccola carica e accende nello stesso istante una lampada stroboscopica; dall'osservatorio, Davi registra il lampo con una fotocellula e lo scoppio con un microfono, collegati allo stesso cronometro elettronico. La luce arriva praticamente nello stesso istante dell'esplosione; il suono, dopo alcuni secondi. Poi le due squadre si scambiano i ruoli, come gli accademici di Parigi.

Soffia un vento leggero, circa 5 metri al secondo, dalla collina lontana verso l'osservatorio. Il suono impiega circa {{t1|2}} secondi nel verso del vento e circa {{t2|2}} nel verso opposto. Dividendo la distanza per ciascun tempo e facendo la media delle due velocità, il vento si cancella, e Davi ottiene circa {{cs|0}} metri al secondo.

Kwabena gli chiede di confrontare il risultato con la formula di Newton, usando la pressione e la densità dell'aria del pianeta: $\sqrt{p/\rho}$ dà circa {{cn|0}} m/s, troppo poco. Il rapporto fra il quadrato della velocità misurata e quello di Newton dà $\gamma$, circa {{gm|2}}: un valore minore di quello dell'aria terrestre, come ci si aspetta da un gas fatto in gran parte di anidride carbonica, una molecola con più modi di vibrare e di ruotare, che assorbe più calore a parità di riscaldamento.

L'aria sottile ha reso l'esperimento più difficile di quello di Parigi in un solo aspetto: lo scoppio arriva all'osservatorio molto attenuato, e Davi ha dovuto usare un microfono sensibile, schermato dal vento. Ma la fisica è la stessa, e anche la soddisfazione di veder confermata, con un cronometro e due colline, la correzione che Laplace scrisse più di due secoli fa.

## Il suono nel ghiaccio e nell'acqua {#altri}

Prima di lasciare le rovine, Kwabena mostra a Davi una registrazione dei suoi geofoni, piantati nella banchisa: lo stesso scoppio della collina, arrivato attraverso il ghiaccio del mare con molto anticipo rispetto al suono nell'aria. Nel ghiaccio l'onda di compressione viaggia a quasi quattro chilometri al secondo, quindici volte più veloce che nell'aria del pianeta. La formula di Laplace vale per i gas; per i liquidi e i solidi la velocità dipende dalla loro rigidità e dalla loro densità, e un mezzo molto rigido, anche se denso, trasmette le onde molto più in fretta di un gas.

Il primo a misurare con precisione la velocità del suono in un liquido fu un esperimento del 1826 sul lago di Ginevra: il fisico svizzero Daniel Colladon e il matematico francese Charles Sturm fecero suonare una campana sott'acqua, accendendo nello stesso istante una carica di polvere sulla barca, e su un'altra barca, a una quindicina di chilometri, Colladon ascoltò con un cornetto immerso nell'acqua e misurò il ritardo. Trovarono una velocità di circa 1435 metri al secondo, più di quattro volte quella nell'aria, in buon accordo con la compressibilità dell'acqua misurata in laboratorio.

## Domande di controllo {#controllo}

::: esercizio Il vento che si cancella [base]
Perché fare la media delle velocità misurate nei due versi elimina l'effetto del vento?
>>> soluzione
Perché il vento aggiunge la sua velocità al suono in un verso e la sottrae nell'altro: la media delle due velocità è la velocità del suono rispetto all'aria.
:::

::: esercizio Newton sulla Terra [medio]
Con una pressione di 101 325 Pa e una densità di 1,29 kg/m³, quale velocità dava la formula di Newton per l'aria a zero gradi? Di quanto la correggeva il fattore $\sqrt{\gamma}$?
>>> soluzione
$\sqrt{101\,325/1{,}29} \approx 280$ m/s; moltiplicato per $\sqrt{1{,}4} \approx 1{,}18$, dà circa 331 m/s, il valore misurato nel 1822.
:::

::: esercizio Il lampo e la campana [medio]
Sul lago di Ginevra la distanza fra le due barche era di circa 13,5 km. Con una velocità del suono di 1435 m/s, quanto durava il ritardo fra il lampo e il suono della campana?
>>> soluzione
$13\,500/1435 \approx 9{,}4$ s.
:::
