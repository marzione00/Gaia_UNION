---
id: m14
titolo: Le vibrazioni che scaldano un pianeta
sottotitolo: Dai livelli vibrazionali dell'anidride carbonica all'effetto serra di {{pianeta}}, un ponte fra la spettroscopia delle molecole e la fisica del clima
tipo: ponte
livello: approfondisci
minuti: 45
luogo: raro:camini
concetti: livelli vibrazionali e spettroscopia infrarossa; radiazione del corpo nero e legge di Wien; energia di una mole di fotoni; spettroscopia di assorbimento e legge di Lambert-Beer
fonti: R. T. Pierrehumbert, Infrared radiation and planetary temperature, Physics Today 64 (2011) 33-38; R. T. Pierrehumbert, Principles of Planetary Climate, Cambridge University Press, 2010, capitoli 3 e 4; I. E. Gordon e altri, The HITRAN2020 molecular spectroscopic database, Journal of Quantitative Spectroscopy and Radiative Transfer 277 (2022) 107949; Libro della galassia, capitolo «Livelli atomici e spettri», sezione «Livelli quantizzati anche nelle molecole»
c-wpl: 2898/T
c-erw: 8.314*T/1000
c-bz: 2*exp(-7975/(8.314*T))*100
---
## I camini delle fate {#camini}

A nord di {{colonia}} una conca di roccia tenera è punteggiata di pinnacoli alti più di un colono, ciascuno protetto da un cappello di roccia più dura: i camini delle fate. Li hanno scolpiti la pioggia e il gelo, lavorando per tempi lunghissimi attorno ai blocchi più resistenti. Per Marisol Valdés quei pinnacoli raccontano una storia climatica. Senza atmosfera, alla distanza di {{pianeta}} dalla sua stella, il suolo sarebbe gelato in permanenza e la pioggia non esisterebbe. Se l'acqua liquida ha potuto scolpire la roccia, qualcosa ha tenuto il pianeta più caldo, e quel qualcosa è soprattutto l'anidride carbonica dell'aria. La stessa vibrazione molecolare che il sensore delle camere stagne usa per misurare il gas determina la temperatura media del pianeta. Questo modulo collega i livelli di energia delle molecole, un argomento di chimica, al bilancio di energia di un pianeta, un argomento di fisica del clima.

## Due temperature {#temperature}

Un pianeta riceve energia dalla sua stella e ne restituisce allo spazio la stessa quantità sotto forma di radiazione infrarossa. Se il pianeta non avesse atmosfera, l'equilibrio fra energia assorbita ed energia emessa fisserebbe la temperatura della superficie a un valore detto temperatura di equilibrio, che dipende dalla distanza dalla stella e dalla frazione di luce riflessa. Per {{pianeta}} questa temperatura vale circa {{Teq|0}} kelvin. La temperatura media del suolo è invece di circa {{T|0}} kelvin, più alta di circa {{greenhouse|0}} kelvin. Sulla Terra la differenza corrispondente è di circa 33 kelvin, fra 255 e 288. Il riscaldamento in più si chiama effetto serra, e su {{pianeta}} è più forte che sulla Terra perché l'atmosfera è più densa e più ricca di anidride carbonica.

## Due spettri separati {#spettri}

La chiave sta nella legge di Wien. La stella, a {{teff|0}} kelvin, emette con un massimo vicino a mezzo micrometro, nel visibile. Il suolo, a circa {{T|0}} kelvin, emette con un massimo vicino a {{wpl|1}} micrometri, nell'infrarosso termico. I due spettri quasi non si sovrappongono. Un'atmosfera può quindi essere trasparente alla luce che arriva e assorbire la radiazione che riparte, se contiene molecole con livelli di energia adatti a fotoni infrarossi e inadatti a fotoni visibili. L'anidride carbonica è una di queste molecole.

## Le vibrazioni che assorbono {#vibrazioni}

La molecola di anidride carbonica è lineare, con il carbonio al centro. Nel modo di piegamento gli atomi di ossigeno si spostano dallo stesso lato e il carbonio dall'altro, e la molecola si piega come un arco. Il salto dal livello vibrazionale fondamentale al primo eccitato corrisponde a un numero d'onda di circa 667 per centimetro, cioè a fotoni di circa 15 micrometri. Ogni fotone porta circa 0,083 elettronvolt, cioè circa 8,0 kilojoule per mole: venti o trenta volte meno di un fotone visibile, troppo poco per eccitare gli elettroni, quanto basta per far vibrare la molecola. Poiché il piegamento cambia la distribuzione delle cariche, il campo elettrico della radiazione può cedere energia alla vibrazione, e la banda è intensa.

La banda cade vicino al massimo dell'emissione del suolo, e questa coincidenza è decisiva. Una vibrazione che assorbisse a cento micrometri, o a un micrometro, avrebbe un effetto molto minore, perché il suolo emette poco a quelle lunghezze d'onda.

## Molecole già vibranti {#popolazione}

Alla temperatura dell'atmosfera di {{pianeta}} l'energia termica per mole, $RT$, vale circa {{erw|2}} kilojoule. È un terzo circa del quanto vibrazionale del piegamento, e una frazione non trascurabile di molecole si trova già nel primo livello eccitato. La distribuzione di Boltzmann, tenendo conto che il modo di piegamento può avvenire in due piani perpendicolari, dà una popolazione del livello eccitato pari a circa il {{bz|0}} per cento di quella del fondamentale. Le molecole eccitate tornano al livello fondamentale soprattutto per urto con le vicine, ma in parte emettendo fotoni di 15 micrometri. L'atmosfera quindi assorbe ed emette alla stessa lunghezza d'onda: per la regola di Kirchhoff, chi assorbe bene emette bene.

## Assorbire e riemettere {#riemettere}

L'effetto serra si capisce seguendo i fotoni di 15 micrometri. Quelli emessi dal suolo vengono assorbiti dopo un breve tratto, e l'energia passa all'aria per urti. L'aria, a sua volta, emette fotoni della stessa lunghezza d'onda in tutte le direzioni, alla sua temperatura. In alto, dove l'aria è abbastanza rarefatta da lasciar sfuggire i fotoni verso lo spazio, la temperatura è più bassa che al suolo, e un corpo più freddo emette meno. Il pianeta perde quindi meno energia, in quella banda, di quanta ne perderebbe se il suolo irradiasse direttamente nello spazio. Per tornare all'equilibrio con l'energia ricevuta dalla stella, la superficie e la bassa atmosfera si scaldano finché l'emissione complessiva non compensa di nuovo l'assorbimento.

L'immagine comune della coperta che trattiene il calore, o del vetro di una serra, è quindi imprecisa. L'atmosfera trasferisce l'emissione verso lo spazio a quote più alte e più fredde, e il riscaldamento del suolo è la conseguenza di questo spostamento.

## L'effetto della pressione {#pressione}

Su {{pianeta}} due fenomeni legati alla pressione rafforzano l'effetto. Il primo è l'allargamento delle righe: la banda di 15 micrometri è formata da centinaia di righe sottili, una per ogni combinazione di livelli vibrazionali e rotazionali, e gli urti frequenti fra le molecole le allargano, riempiendo gli intervalli fra l'una e l'altra. A parità di quantità di anidride carbonica, un'atmosfera più densa assorbe quindi una frazione maggiore dello spettro. Il secondo è l'assorbimento indotto dagli urti: due molecole di azoto, normalmente trasparenti, durante un urto formano per un istante una coppia con un dipolo variabile, e possono assorbire. L'effetto cresce con il quadrato della pressione ed è trascurabile sulla Terra, ma diventa importante nelle atmosfere molto dense, come quella di Titano.

## Il ponte {#ponte}

Il modulo ha attraversato un confine fra discipline senza cambiare strumenti. I livelli vibrazionali dell'anidride carbonica, che il chimico misura con uno spettrometro infrarosso e il tecnico usa in un sensore, sono gli stessi che il fisico del clima mette nei suoi modelli. La legge di Lambert-Beer, la legge di Wien, la distribuzione di Boltzmann e la regola di Kirchhoff bastano a capire perché un gas presente in piccola quantità sulla Terra, e in quantità maggiore su {{pianeta}}, governi la temperatura di un intero pianeta.

## Domande {#esercizi}

::: esercizio La banda a 4,3 micrometri [medio]
Calcola l'energia per mole dei fotoni di 4,26 micrometri, quelli usati dal sensore delle camere stagne. Perché questa banda conta poco per l'effetto serra di {{pianeta}}, pur essendo molto intensa?
>>> soluzione
$1239{,}84/4260 \approx 0{,}291$ elettronvolt, circa 28 kilojoule per mole. A 4,3 micrometri il suolo, con il massimo vicino a dieci micrometri, emette pochissimo: c'è poca radiazione da assorbire.
:::

::: esercizio Più caldo, più vibrante [avanzato]
Di quanto cambia la frazione di molecole nel primo livello del piegamento se l'aria passa da 283 a 230 kelvin, la temperatura degli strati alti?
>>> soluzione
Il rapporto vale $2e^{-7975/(8{,}314\,T)}$: circa 0,067 a 283 kelvin e circa 0,031 a 230 kelvin. Negli strati alti le molecole eccitate sono meno della metà, e l'emissione è più debole.
:::
