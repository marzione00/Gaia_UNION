---
id: m01
titolo: Colori, onde e righe
sottotitolo: La luce come onda elettromagnetica, lo spettro della stella di {{pianeta}} e le righe dell'idrogeno, dal prisma alla formula di Rydberg
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: luce come onda elettromagnetica; lunghezza d'onda, frequenza e numero d'onda; spettro elettromagnetico; spettri continui, di emissione e di assorbimento; formula di Rydberg e serie dell'idrogeno; radiazione del corpo nero e legge di Wien
fonti: R. H. Petrucci, F. G. Herring, J. D. Madura, C. Bissonnette, General Chemistry, 11ª edizione, Pearson, 2017, capitolo 8; A. Kramida, Yu. Ralchenko, J. Reader e NIST ASD Team, NIST Atomic Spectra Database, versione 5, National Institute of Standards and Technology; Libro della galassia, capitolo «Livelli atomici e spettri», sezioni «La luce come onda», «Spettri continui e spettri a righe», «La serie di Balmer»
c-wien: 2.8978e6/teff
c-wpl: 2.8978e3/T
c-sun: 2.8978e6/5772
---
## Le luci del porto {#porto}

Al tramonto {{colonia}} si accende di colori diversi. Le lampade della banchina emettono un giallo caldo e uniforme; il faro all'estremità del porto lancia un fascio bianco che attraversa l'aria densa; dalle cupole delle serre filtra una luce violacea, mescolanza di rosso e di blu. Sopra l'orizzonte la stella, arrossata dallo spessore dell'atmosfera, scende lentamente al termine di un giorno lungo circa {{dayH|0}} ore.

Per l'occhio questi colori sono sensazioni. Per Marisol Valdés, che dirige l'osservatorio della colonia, ciascuno è un'informazione: il giallo della banchina viene dagli atomi di sodio di una lampada a scarica, il viola delle serre da due tipi di diodi luminosi scelti con cura, la luce della stella da un gas caldissimo il cui spettro porta scritta la sua composizione. Leggere queste informazioni richiede di sapere che cosa sia la luce e perché la materia la emetta e la assorba soltanto in certi modi. È il tema dei moduli di {{pianeta}}, e comincia da una domanda semplice: che cos'è un colore?

## La luce come onda {#onda}

La luce è un'onda elettromagnetica, formata da un campo elettrico e da un campo magnetico che oscillano perpendicolarmente fra loro e alla direzione in cui l'onda avanza. Nel vuoto ogni onda elettromagnetica viaggia alla stessa velocità, $c = 299\,792\,458\un{m/s}$, un valore esatto perché dal 1983 è usato per definire il metro. Un'onda si descrive con tre grandezze. La lunghezza d'onda $\lambda$ è la distanza fra due creste successive. La frequenza $\nu$ è il numero di oscillazioni in un secondo, misurata in hertz. L'ampiezza dice quanto è grande l'oscillazione, e il suo quadrato è proporzionale all'intensità.

In un'oscillazione completa l'onda avanza di una lunghezza d'onda, e in un secondo compie $\nu$ oscillazioni. Ne segue la relazione fondamentale

$$c = \lambda\,\nu.$$

Il giallo delle lampade della banchina ha una lunghezza d'onda di circa 589 nanometri, cioè $5{,}89\cdot10^{-7}$ metri, e quindi una frequenza di circa $5{,}09\cdot10^{14}$ hertz: cinquecentomila miliardi di oscillazioni al secondo. Le radio con cui il porto parla con le navette in avvicinamento trasmettono intorno ai 120 megahertz, con onde lunghe circa due metri e mezzo. Le due onde sono della stessa natura e differiscono soltanto per la lunghezza d'onda.

Gli spettroscopisti usano spesso una terza grandezza, il numero d'onda $\tilde\nu = 1/\lambda$, cioè il numero di lunghezze d'onda contenute in un centimetro. Per la luce gialla del sodio vale circa 16 980 per centimetro. Il numero d'onda ha un vantaggio che diventerà presto evidente: è proporzionale all'energia trasportata dalla luce, e le energie si sommano e si sottraggono, mentre le lunghezze d'onda no.

## Lo spettro elettromagnetico {#spettro}

L'insieme di tutte le onde elettromagnetiche, ordinate per lunghezza d'onda, è lo spettro elettromagnetico. Le onde radio vanno da chilometri a qualche millimetro; seguono le microonde, l'infrarosso, il visibile, l'ultravioletto, i raggi X e i raggi gamma, con lunghezze d'onda più piccole di un atomo. L'occhio umano vede soltanto una finestra stretta, fra circa 380 e 750 nanometri: dal violetto al rosso, con il blu, il verde, il giallo e l'arancione nel mezzo.

La finestra non è casuale. È la regione in cui la stella di un pianeta come la Terra emette più energia e in cui l'atmosfera e l'acqua sono più trasparenti. Molti strumenti della colonia lavorano fuori da quella finestra: il sensore delle camere stagne misura l'anidride carbonica nell'infrarosso, a poco più di quattro micrometri; le lampade germicide dell'impianto idrico emettono nell'ultravioletto, a 254 nanometri; i raggi X del laboratorio della miniera rivelano la struttura dei cristalli. In tutti i casi la grandezza che conta è la stessa, e cambia soltanto l'intervallo di lunghezze d'onda.

## Il colore della stella {#stella}

Un corpo caldo emette luce in tutte le lunghezze d'onda, con un massimo di intensità che dipende dalla temperatura. La legge di Wien lega la lunghezza d'onda del massimo alla temperatura assoluta:

$$\lambda_\mathrm{max}\,T \simeq 2{,}898\cdot10^{-3}\un{m\,K}.$$

La stella di {{pianeta}} ha una superficie a circa {{teff|0}} kelvin, e il massimo della sua emissione cade vicino a {{wien|0}} nanometri, nel verde azzurro. Il Sole, a circa 5772 kelvin, ha il massimo a {{sun|0}} nanometri: la differenza è piccola, e un visitatore terrestre troverebbe la luce di {{pianeta}} appena più calda di tono. Il filamento di una lampada a incandescenza, a circa 2700 kelvin, ha il massimo oltre un micrometro, nell'infrarosso, e per questo spreca in calore la maggior parte dell'energia che consuma. Il suolo di {{pianeta}}, a circa {{T|0}} kelvin, emette anch'esso, con un massimo vicino a {{wpl|1}} micrometri: è la radiazione termica che l'anidride carbonica dell'atmosfera trattiene, come racconta un altro modulo.

Questa radiazione si chiama radiazione del corpo nero, dal nome dell'oggetto ideale che assorbe tutta la luce che riceve e la riemette secondo la sola temperatura. Le stelle, i filamenti e le rocce le si avvicinano abbastanza da renderla un buon modello. Il suo spettro è continuo: una banda di colori senza interruzioni.

## Prisma e reticolo {#reticolo}

Per vedere di quali lunghezze d'onda è composta una luce bisogna separarle. Un prisma di vetro lo fa perché nel vetro la luce viola è rallentata più di quella rossa e viene deviata di più. Gli spettroscopi moderni usano invece un reticolo di diffrazione, una superficie con migliaia di righe parallele per millimetro. La luce diffusa da righe vicine interferisce, e si rinforza soltanto nelle direzioni in cui le onde provenienti da righe adiacenti arrivano in fase. Se $d$ è la distanza fra due righe, quelle direzioni soddisfano

$$d\,\sin\theta = m\,\lambda,\qquad m = 1, 2, 3, \dots$$

Ogni lunghezza d'onda esce così con un angolo diverso. Con un reticolo di 600 righe per millimetro, la luce gialla del sodio esce nel primo ordine a circa 20,7 gradi, la riga rossa dell'idrogeno a circa 23,2 gradi. Lo spettrografo dell'osservatorio usa un reticolo di questo tipo, seguito da un sensore che registra l'intensità della luce lungo tutto lo spettro.

## Tre tipi di spettro {#tre-spettri}

Passando la luce delle diverse sorgenti attraverso lo spettroscopio si osservano tre tipi di spettro. Un solido o un gas denso e caldo, come il filamento di una lampada o gli strati interni di una stella, dà uno spettro continuo. Un gas rarefatto eccitato da una scarica elettrica o da una fiamma, come il sodio della lampada della banchina, dà uno spettro di emissione a righe: poche linee luminose e sottili, a lunghezze d'onda precise, separate da zone buie. Infine, se la luce di una sorgente continua attraversa un gas più freddo, lo spettro diventa continuo con alcune righe scure: è uno spettro di assorbimento.

Gustav Kirchhoff formulò queste tre regole nel 1859, e vi aggiunse l'osservazione decisiva: le righe scure di un gas cadono esattamente dove lo stesso gas, scaldato, emette righe brillanti. Ogni elemento ha un insieme di righe proprio, che lo identifica come un'impronta digitale. Per riconoscere un elemento basta quindi confrontare le lunghezze d'onda osservate con quelle misurate in laboratorio.

## Le righe della stella {#fraunhofer}

Lo spettro della stella, registrato all'osservatorio, è continuo e attraversato da centinaia di righe scure. Sono righe di assorbimento: la luce continua prodotta negli strati profondi attraversa gli strati esterni, più freddi, e gli atomi di quegli strati ne sottraggono le lunghezze d'onda che sanno assorbire. Marisol vi riconosce le righe dell'idrogeno, le due righe gialle del sodio, le righe del magnesio, del calcio e del ferro. Le stesse righe compaiono nello spettro del Sole, dove furono catalogate da Joseph von Fraunhofer nel 1814, e la loro somiglianza dice che la stella di {{pianeta}} ha una composizione simile a quella del Sole.

Nello spettro registrato dal suolo compaiono anche righe estranee alla stella, prodotte dall'atmosfera di {{pianeta}}, che la luce attraversa prima di arrivare al telescopio. Nell'infrarosso vicino l'anidride carbonica produce bande di assorbimento così profonde che alcune regioni dello spettro risultano quasi completamente buie. Per separare le righe della stella da quelle dell'atmosfera, Marisol confronta spettri presi con la stella alta e con la stella bassa sull'orizzonte: le righe dell'atmosfera si rafforzano quando la luce attraversa più aria, quelle della stella no.

## L'idrogeno e i suoi numeri {#balmer}

Fra tutti gli spettri a righe, quello dell'idrogeno è il più semplice. Nel visibile mostra quattro righe: una rossa a 656,3 nanometri, una azzurra a 486,1 e due viola a 434,0 e 410,2, valori misurati in aria. Nel 1885 Johann Balmer, insegnante in una scuola femminile di Basilea, trovò una formula che le riproduceva con quattro cifre. Johannes Rydberg la riscrisse nel 1888 in termini di numeri d'onda:

$$\frac{1}{\lambda} = R_\mathrm{H}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right),\qquad n_2 > n_1,$$

dove $n_1$ e $n_2$ sono numeri interi positivi e $R_\mathrm{H} \simeq 1{,}0968\cdot10^{7}\un{m^{-1}}$ è la costante di Rydberg per l'idrogeno. Le righe visibili corrispondono a $n_1 = 2$ e $n_2 = 3, 4, 5, 6$. Per la riga rossa,

$$\frac{1}{\lambda} = 1{,}0968\cdot10^{7}\un{m^{-1}}\left(\frac14 - \frac19\right) \simeq 1{,}5233\cdot10^{6}\un{m^{-1}},$$

cioè $\lambda \simeq 656{,}5$ nanometri nel vuoto. Il valore in aria è più piccolo di circa tre parti su diecimila, perché nell'aria la luce rallenta un poco e la sua lunghezza d'onda si accorcia nella stessa proporzione.

## Le altre serie {#serie}

La formula di Rydberg prevedeva altre famiglie di righe, invisibili all'occhio, che furono cercate e trovate nei primi anni del Novecento. Con $n_1 = 1$ si ottiene la serie di Lyman, nell'ultravioletto: la prima riga cade a 121,6 nanometri. Con $n_1 = 3$ si ottiene la serie di Paschen, nell'infrarosso, con la prima riga a circa 1875 nanometri. Al crescere di $n_2$ le righe di ogni serie si infittiscono e tendono a un limite: per la serie di Balmer il limite vale $4/R_\mathrm{H}$, circa 364,7 nanometri.

Nel 1908 Walther Ritz notò una regolarità ancora più generale, il principio di combinazione: sommando i numeri d'onda di due righe opportune si ottiene il numero d'onda di una terza riga dello stesso atomo. Il principio suggeriva che ogni riga fosse la differenza fra due termini, come se l'atomo possedesse una scala di valori fissi e ogni riga corrispondesse a un salto fra due di essi.

## Che cosa resta da spiegare {#domande}

Alla fine dell'Ottocento la spettroscopia era una scienza precisa e ricca di applicazioni, senza una teoria che spiegasse i suoi risultati. Perché un atomo emette soltanto certe lunghezze d'onda? Perché le righe dell'idrogeno sono governate da numeri interi e dai loro quadrati? Perché un gas assorbe proprio i colori che sa emettere? La fisica classica prevedeva che un elettrone in movimento attorno a un nucleo irraggiasse in modo continuo, perdendo energia fino a cadere sul nucleo. Gli atomi invece sono stabili ed emettono righe.

Le risposte richiesero due idee nuove: che la luce scambi energia con la materia in pacchetti, i fotoni, e che l'energia di un atomo possa assumere soltanto valori discreti. Sono gli argomenti del modulo seguente.

## Esercizi {#esercizi}

::: esercizio La luce della banchina [base]
Le lampade della banchina emettono a 589,0 nanometri. Calcola la frequenza della luce e il numero d'onda in inverso dei centimetri.
>>> soluzione
$\nu = c/\lambda = 2{,}998\cdot10^{8}/5{,}890\cdot10^{-7} \approx 5{,}09\cdot10^{14}$ hertz. Il numero d'onda è $1/(5{,}890\cdot10^{-5}\un{cm}) \approx 16\,980$ per centimetro.
:::

::: esercizio Due massimi [medio]
Calcola la lunghezza d'onda del massimo di emissione per il filamento di una lampada a 2700 kelvin e per un forno della miniera a 1200 kelvin. In quale regione dello spettro cadono?
>>> soluzione
Con la legge di Wien: circa 1,07 micrometri per il filamento e circa 2,41 micrometri per il forno, entrambi nell'infrarosso. Il forno appare rosso scuro perché soltanto la coda della sua emissione entra nel visibile.
:::

::: esercizio La riga azzurra [medio]
Usa la formula di Rydberg per calcolare la lunghezza d'onda nel vuoto della transizione con $n_1 = 2$ e $n_2 = 4$, e confrontala con il valore misurato in aria.
>>> soluzione
$1/\lambda = 1{,}0968\cdot10^{7}\,(1/4 - 1/16) \approx 2{,}0565\cdot10^{6}\un{m^{-1}}$, cioè $\lambda \approx 486{,}3$ nanometri nel vuoto. In aria si misura 486,1 nanometri, più corta di circa tre parti su diecimila.
:::
