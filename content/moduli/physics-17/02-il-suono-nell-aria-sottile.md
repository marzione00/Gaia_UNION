---
id: m02
titolo: Il suono nell'aria sottile
sottotitolo: Capitolo di campo sul suono, con l'acustica della colonia che misura alla stazione meteorologica la velocità, l'intensità e il livello dei suoni all'aperto, spiega perché nell'aria sottile un altoparlante si sente appena, e segue un rover che passa davanti al microfono e un meteorite che entra nell'atmosfera più veloce del suono
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: velocità del suono; intensità e livello sonoro; impedenza; effetto Doppler; onde d'urto e numero di Mach; onde trasversali e longitudinali
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafo «Suono: velocità, intensità, risonanza e Doppler»; S. Maurice e altri, «In situ recording of Mars soundscape», Nature 605 (2022)
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-zp: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-zr: 413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028)))
c-db: 10*log10(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))
c-dp: 20*log10(413/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))))
c-i10: 10*log10(1/(4*pi*10^2)/1e-12)
c-i100: 10*log10(1/(4*pi*100^2)/1e-12)
c-fa: 500*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))-20)
c-fb: 500*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))+20)
c-mk: 3.6*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-ma: 15000/sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-an: asin(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/15000)*180/pi
---
## La stazione e il silenzio {#silenzio}

La stazione meteorologica di {{colonia}} sorge su un promontorio sopra la banchisa, ed è l'unico edificio della colonia con un microfono all'aperto. Freya Halvorsen, l'acustica della colonia, lo ha montato su un palo, protetto da una cuffia di pelliccia sintetica contro il vento, e lo usa per studiare come il suono si propaga nell'aria del pianeta. Davi Brandão la raggiunge un mattino con una domanda che si porta dietro dal primo giorno: perché fuori, con la tuta, quasi non si sente niente?

Freya gli fa ascoltare una registrazione. Un tecnico, a cinque metri dal microfono, batte con un martello su una lastra d'acciaio: sulla Terra sarebbe stato un colpo violento, che rimbomba. Nella registrazione è un ticchettio sordo, come un colpo dato dietro una porta chiusa, e gli acuti sono quasi spariti.

## La velocità del suono {#velocita}

Il suono è un'onda longitudinale di compressione: l'aria, al suo passaggio, si comprime e si rarefà. La velocità di quest'onda dipende da quanto l'aria resiste alla compressione, che la spinge a tornare nella posizione di riposo, e da quanto è inerte, che la rallenta. Per un gas ideale la [velocità del suono](unit:physics-17#s-5-11) vale

$$c = \sqrt{\frac{\gamma R T}{M}},$$

dove $T$ è la temperatura assoluta, $M$ la massa molare del gas e $\gamma$ il rapporto fra i calori specifici, circa 1,4 per l'aria terrestre e circa 1,35 per la miscela del pianeta. La pressione resta fuori dalla formula: a temperatura fissa, un gas più rarefatto è meno rigido e meno inerte nella stessa proporzione, e le due cose si compensano.

Sul pianeta, con una temperatura di {{Tc|0}} gradi e una massa molare di circa 38 grammi per mole, il suono viaggia a circa {{cs|0}} m/s, tre quarti della velocità che ha sulla Terra. Il freddo lo rallenta, e la massa molare dell'anidride carbonica lo rallenta ancora. Freya lo misura ogni giorno, con un metodo semplice: un piccolo petardo scoppia a una distanza nota, e due microfoni registrano l'istante del suono.

Il registro della stazione contiene un'osservazione curiosa: i suoni gravi e quelli acuti non viaggiano esattamente alla stessa velocità. La differenza è di qualche metro al secondo, e nasce dalle molecole di anidride carbonica, che assorbono e restituiscono l'energia delle compressioni con un piccolo ritardo, più importante per le vibrazioni rapide. Su Marte, dove l'aria è ancora più sottile e quasi tutta di anidride carbonica, i microfoni del rover Perseverance hanno rivelato due velocità del suono, circa 240 e circa 250 metri al secondo, separate da una frequenza di circa 240 hertz, secondo uno studio del 2022.

## Intensità e livello sonoro {#intensita}

L'intensità di un suono è la potenza che l'onda trasporta attraverso un metro quadrato perpendicolare alla direzione di propagazione, in watt per metro quadrato. L'orecchio umano risponde a intensità enormemente diverse, dalla soglia dell'udito, circa $10^{-12}$ W/m² a mille hertz, alla soglia del dolore, circa un watt per metro quadrato. Per questo si usa una scala logaritmica, il [livello sonoro](unit:physics-17#s-5-11) in decibel:

$$L = 10\,\log_{10}\frac{I}{I_0}, \qquad I_0 = 10^{-12}\ \text{W/m}^2.$$

Ogni dieci decibel in più corrispondono a un'intensità dieci volte maggiore. Una conversazione vale circa 60 decibel, un martello pneumatico vicino circa 100.

Una sorgente piccola che emette la stessa potenza in tutte le direzioni distribuisce la sua energia su sfere sempre più grandi, e l'intensità diminuisce con il quadrato della distanza. Una sorgente che emette un watt di potenza sonora produce, a 10 metri, un livello di circa {{i10|0}} decibel e, a 100 metri, circa {{i100|0}} decibel: venti decibel in meno per ogni distanza dieci volte maggiore. Nell'aria reale, inoltre, una parte dell'energia viene assorbita lungo il percorso, e sul pianeta l'assorbimento è molto più forte che sulla Terra, soprattutto per i suoni acuti: ecco perché il colpo di martello della registrazione aveva perso gli acuti.

## L'impedenza {#impedenza}

Resta la domanda di Davi: perché la lastra colpita dal martello, che sulla Terra rimbomba, qui si sente appena? Freya gli spiega che la quantità d'energia che una superficie vibrante riesce a passare all'aria dipende da una proprietà dell'aria, la sua [impedenza acustica](unit:physics-17#s-5-12), il prodotto della densità per la velocità del suono, $Z = \rho c$.

Una superficie che vibra con una certa velocità spinge l'aria vicina e produce una variazione di pressione proporzionale all'impedenza: un'aria densa oppone più resistenza a essere messa in moto e risponde con una pressione maggiore. Nell'aria della Terra, al livello del mare, l'impedenza vale circa 413 kg/(m² s); nell'aria del pianeta, con una densità di {{ra|3}} kg/m³, appena {{zp|0}}, circa {{zr|0}} volte meno. La stessa lastra, che vibra nello stesso modo, produce una variazione di pressione undici volte più piccola e irradia una potenza undici volte minore: il suono che raggiunge l'orecchio è più debole di circa {{dp|0}} decibel nella scala della pressione. All'aria sottile, insomma, una vibrazione passa poca energia.

L'impedenza spiega anche perché, con la tuta, il suono quasi non arriva. Fra l'aria esterna, sottilissima, e l'aria interna della tuta, a pressione più alta, c'è la parete della tuta e del casco, un materiale con un'impedenza migliaia di volte maggiore. Quando un'onda incontra un confine fra mezzi di impedenza molto diversa, quasi tutta la sua energia viene riflessa, e soltanto una frazione minima passa. I coloni all'aperto si parlano via radio; ma appoggiando il casco a quello di un compagno si sentono anche senza radio, perché il suono passa direttamente da un casco all'altro attraverso il materiale solido.

## Il suono di un rover che passa {#doppler}

Durante la mattinata un rover passa davanti alla stazione, a 20 metri al secondo, con un cicalino d'avvertimento che emette un tono di 500 hertz. Il microfono registra un tono più acuto mentre il rover si avvicina e uno più grave mentre si allontana. È l'[effetto Doppler](unit:physics-17#s-5-11): mentre la sorgente si avvicina, le creste dell'onda che emette sono più ravvicinate davanti a lei, perché la sorgente le insegue, e arrivano al microfono più spesso; mentre si allontana, sono più distanziate. Per una sorgente in moto con velocità $v_s$ verso un osservatore fermo, nell'aria ferma,

$$f' = f\,\frac{c}{c - v_s}.$$

Con la velocità del suono del pianeta, il microfono registra circa {{fa|0}} hertz durante l'avvicinamento e circa {{fb|0}} hertz durante l'allontanamento. La variazione è più grande di quella che si avrebbe sulla Terra con lo stesso rover, perché il suono è più lento e la velocità del rover è una frazione maggiore della sua.

## Più veloce del suono {#mach}

Un velivolo che vola più veloce del suono raggiunge le onde che esso stesso emette e le sovrappone in un fronte conico, un'onda d'urto. Il rapporto fra la velocità del velivolo e quella del suono si chiama numero di Mach. Sul pianeta, con il suono a circa {{cs|0}} m/s, il muro del suono sta a circa {{mk|0}} chilometri all'ora: un velivolo che sulla Terra sarebbe subsonico, qui può superarlo.

La stazione registra ogni tanto un'onda d'urto naturale: i meteoriti che entrano nell'atmosfera a una quindicina di chilometri al secondo, a un numero di Mach di circa {{ma|0}}. Il cono dell'onda d'urto è strettissimo, con un semiangolo al vertice di appena {{an|1}} gradi. Il suo passaggio sulla stazione, molto attenuato dall'aria sottile, è un colpo sordo che i sismografi di Kwabena Ofori registrano più chiaramente del microfono.

![Sezione del cono di Mach per $M=2{,}5$. Ogni fronte ha raggio $c\Delta t$ e centro a distanza $v\Delta t$ dalla sorgente attuale: le rette sono tangenti a tutti i fronti, con $\sin\theta=c/v$.](../../libro/fig/physics-17-02.svg "618x239")

## Riassunto {#riassunto}

Il suono è un'onda longitudinale di compressione, la cui velocità in un gas dipende dalla temperatura e dalla massa molare ed è indipendente dalla pressione; sul pianeta vale circa tre quarti di quella terrestre. L'intensità è la potenza per unità di superficie, e il livello sonoro la misura in decibel con una scala logaritmica; l'intensità di una sorgente puntiforme cala con il quadrato della distanza, e l'aria assorbe una parte dell'energia. L'impedenza acustica, prodotto della densità per la velocità del suono, decide quanta energia una vibrazione passa al mezzo e quanta ne attraversa un confine; nell'aria sottile del pianeta è undici volte più piccola che sulla Terra. L'effetto Doppler cambia la frequenza percepita di una sorgente in moto, e una sorgente più veloce del suono produce un'onda d'urto conica.

## Domande di controllo {#controllo}

::: esercizio La velocità e la pressione [base]
Se la pressione dell'aria del pianeta raddoppiasse a temperatura costante, come cambierebbe la velocità del suono?
>>> soluzione
Resterebbe la stessa: la velocità del suono in un gas ideale dipende dalla temperatura e dalla massa molare, e la pressione si compensa con la densità.
:::

::: esercizio Dieci volte più lontano [base]
A 10 metri da una sirena il livello sonoro è di 80 dB. Quanto vale a 100 metri, trascurando l'assorbimento?
>>> soluzione
L'intensità cala di cento volte, e il livello di 20 dB: circa 60 dB.
:::

::: esercizio Il cicalino che si allontana [medio]
Con quale velocità dovrebbe allontanarsi il rover perché il microfono registri il cicalino a 400 Hz?
>>> soluzione
Da $f' = fc/(c + v_s)$, $v_s = c(f/f' - 1) = c/4$, circa 65 m/s.
:::

::: esercizio Il casco contro il casco [medio]
Perché due coloni che appoggiano i caschi l'uno all'altro si sentono, mentre a un metro di distanza non si sentono senza radio?
>>> soluzione
Perché il suono passa da un casco all'altro attraverso il contatto fra due solidi con impedenze simili, e una frazione grande dell'energia attraversa il confine. Attraverso l'aria sottile, invece, il suono deve superare due confini fra mezzi di impedenza molto diversa, e quasi tutta l'energia viene riflessa.
:::
