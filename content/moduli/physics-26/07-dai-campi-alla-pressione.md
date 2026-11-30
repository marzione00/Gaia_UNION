---
id: m07
titolo: Dai campi alla pressione
sottotitolo: Dimostrazione scritta su un taccuino all'ombra del monolite di Daal, che al tramonto restituisce il calore della giornata, per ricavare dalla densità d'energia dei campi l'intensità di un'onda, la sua quantità di moto e la pressione su una superficie che la assorbe, e poi la pressione di una radiazione che arriva da tutte le direzioni, un terzo della sua densità d'energia, con le sue conseguenze nei forni e nel centro delle stelle
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: intensità e vettore di Poynting; quantità di moto della luce; pressione di radiazione; campi che si propagano; luminosità delle stelle
fonti: Libro della galassia, capitolo «Onde elettromagnetiche e pressione della luce», paragrafi «L'energia trasportata e l'intensità» e «La luce spinge: pressione di radiazione»
c-tk: T
c-pf: 4*5.67e-8*T^4/(3*3e8)*1e6
c-ue: flux*1361/3e8*1e6
c-e0: sqrt(2*flux*1361/(3e8*8.854e-12))
---
## Il monolite al tramonto {#tramonto}

Il monolite di Daal è una cupola di granito liscio alta un centinaio di metri, isolata in mezzo alla pianura a sud di {{colonia}}. Al tramonto la sua parete occidentale, che ha preso la luce della stella per tutto il pomeriggio, è ancora tiepida al tatto. Chidinma Nnamdi e Benedetta Ruggeri si siedono alla sua base, e Benedetta chiede da dove venga, esattamente, la formula $p = I/c$ della pressione della luce. Chidinma apre il taccuino e propone di ricavarla dai campi, e di arrivare poi a un risultato che vale per la luce che riempie un forno o l'interno di una stella.

## L'energia nei campi {#energia}

Un campo elettrico immagazzina energia: in un condensatore carico, l'energia per unità di volume vale $\tfrac12\varepsilon_0E^2$. Anche un campo magnetico immagazzina energia, con densità $B^2/(2\mu_0)$, come in una bobina percorsa da corrente. In un'onda elettromagnetica nel vuoto $B = E/c$, e con $c^2 = 1/(\mu_0\varepsilon_0)$:

$$\frac{B^2}{2\mu_0} = \frac{E^2}{2\mu_0c^2} = \frac{\varepsilon_0E^2}{2}.$$

Le due forme d'energia sono uguali in ogni punto e in ogni istante. La densità d'energia totale dell'onda è quindi

$$u = \varepsilon_0E^2.$$

## Dall'energia all'intensità {#intensita}

L'onda viaggia alla velocità $c$. In un intervallo $\mathrm{d}t$, attraverso una superficie $A$ perpendicolare alla propagazione passa tutta l'energia contenuta in un cilindro di base $A$ e lunghezza $c\,\mathrm{d}t$, cioè $u\,A\,c\,\mathrm{d}t$. L'energia che attraversa ogni secondo un metro quadrato vale quindi

$$S = uc = c\,\varepsilon_0E^2 = \frac{EB}{\mu_0},$$

che è il modulo del vettore di Poynting. Per un'onda sinusoidale il quadrato del campo ha valore medio $\tfrac12E_0^2$, e l'intensità, media di $S$, vale $\tfrac12c\,\varepsilon_0E_0^2$. Lo stesso ragionamento del cilindro dice che, in media, l'intensità è la densità d'energia media moltiplicata per $c$: $I = \bar u\,c$.

## Dall'energia alla quantità di moto {#quantita}

Un'onda che trasporta un'energia $U$ trasporta una quantità di moto $U/c$. Ogni metro cubo di luce contiene quindi una quantità di moto $u/c$, diretta come la propagazione. Attraverso una superficie perpendicolare passa ogni secondo la quantità di moto contenuta nel solito cilindro lungo $c$: per ogni metro quadrato,

$$\frac{u}{c} \cdot c = u.$$

Se la superficie assorbe tutta la luce, riceve ogni secondo questa quantità di moto, e la forza per unità di superficie è la pressione

$$p = \bar u = \frac{I}{c}.$$

La pressione di radiazione su un assorbitore perpendicolare è uguale alla densità d'energia della luce. Con la luce della stella al limite dell'atmosfera, la densità d'energia vale circa tre microjoule per metro cubo, e tre micropascal è la pressione.

## Un controllo con i numeri {#controllo-numeri}

Benedetta verifica le formule con la luce della stella. Al limite dell'atmosfera la densità d'energia media vale $I/c$, circa {{ue|2}} microjoule per metro cubo. Un'onda sinusoidale con la stessa intensità avrebbe un campo elettrico d'ampiezza circa {{e0|0}} volt al metro, e la sua densità d'energia media, $\tfrac12\varepsilon_0E_0^2$, torna allo stesso valore. In un metro cubo di spazio illuminato dalla stella c'è quindi un'energia di pochi microjoule, quanto basta a sollevare di qualche centimetro un granello di sabbia grosso: la luce è un fiume d'energia enorme soltanto perché scorre a trecentomila chilometri al secondo.

## La luce che arriva da tutte le parti {#isotropa}

Dentro un forno chiuso, o all'interno di una stella, la radiazione arriva da tutte le direzioni con la stessa intensità. Chidinma chiede a Benedetta quale pressione eserciti su una parete. Il conto richiede di sommare i contributi delle varie direzioni.

Una parte della radiazione, di densità d'energia $\mathrm{d}u$, che viaggia formando un angolo $\theta$ con la normale alla parete, porta per ogni metro quadrato di parete due fattori $\cos\theta$: uno perché attraversa la parete con una componente della velocità $c\cos\theta$, l'altro perché della sua quantità di moto conta per la pressione soltanto la componente normale, $\cos\theta$. Il contributo alla pressione è $\mathrm{d}u\,\cos^2\theta$. Mediando $\cos^2\theta$ su tutte le direzioni dello spazio si ottiene $1/3$, come si vede osservando che i quadrati dei coseni rispetto ai tre assi sommano sempre a uno e che, per simmetria, ciascuno vale in media un terzo. La radiazione che va verso la parete e viene assorbita contribuisce per metà delle direzioni; quella che la parete emette a sua volta, all'equilibrio, contribuisce con la stessa pressione per l'altra metà. Il risultato è

$$p = \frac{u}{3}.$$

## Nel forno e nel centro delle stelle {#stelle}

La densità d'energia della radiazione all'equilibrio termico dipende soltanto dalla temperatura, $u = 4\sigma T^4/c$, dove $\sigma$ è la costante di Stefan-Boltzmann. La pressione della radiazione è quindi

$$p = \frac{4\sigma T^4}{3c}.$$

Alla temperatura media del pianeta, circa {{tk|0}} kelvin, vale circa {{pf|1}} milionesimi di pascal, circa metà della pressione che la luce della stella esercita su una superficie nera. In un forno a mille kelvin vale circa $2{,}5 \times 10^{-4}$ pascal, sempre trascurabile. Ma cresce come la quarta potenza della temperatura: al centro del Sole, a circa quindici milioni di kelvin, vale circa $10^{13}$ pascal, meno di un millesimo della pressione del gas, che sostiene il peso degli strati sovrastanti. Nelle stelle molto più massicce e più calde la pressione della radiazione diventa una parte grande del sostegno, e oltre una certa luminosità la luce spingerebbe via gli strati esterni della stella più forte di quanto la gravità li trattenga.

## La spinta del calore {#calore}

Benedetta appoggia la mano sulla parete tiepida del monolite e chiede se anche la luce che la roccia emette la spinga. Chidinma risponde di sì, e che il conto è lo stesso, con una differenza nella geometria. Una superficie calda emette in tutte le direzioni del semispazio davanti a sé, con un'intensità per unità d'angolo che cala come $\cos\theta$ allontanandosi dalla normale. Sommando su quelle direzioni la quantità di moto portata via lungo la normale, che pesa un altro fattore $\cos\theta$, si trova che una superficie che emette un flusso $F$ riceve un rinculo

$$p = \frac{2}{3}\,\frac{F}{c}.$$

La parete del monolite, a circa trecento kelvin, emette $\sigma T^4 \approx 460$ watt per metro quadrato e riceve un rinculo di circa un micropascal, diretto verso la roccia. Per un monolite è irrilevante. Per un asteroide di qualche centinaio di metri che gira su se stesso, la spinta del calore emesso dal lato pomeridiano, più caldo, supera quella del lato mattutino, e nel corso di milioni d'anni sposta l'orbita in modo misurabile.

## Riassunto {#riassunto}

In un'onda elettromagnetica nel vuoto le densità d'energia elettrica e magnetica sono uguali, e la densità totale vale $\varepsilon_0E^2$. L'energia che attraversa ogni secondo un metro quadrato è la densità moltiplicata per $c$, e la sua media è l'intensità $\tfrac12c\varepsilon_0E_0^2$. Poiché ogni metro cubo di luce contiene una quantità di moto $u/c$, un assorbitore perpendicolare riceve una pressione uguale alla densità d'energia, $p = I/c$. Per una radiazione che arriva da tutte le direzioni il fattore $\cos^2\theta$ mediato sulle direzioni dà $p = u/3$, e all'equilibrio termico $p = 4\sigma T^4/(3c)$, trascurabile nei forni e importante nelle stelle più massicce.

## Domande di controllo {#controllo}

::: esercizio La densità d'energia [base]
Quanta energia per metro cubo contiene la luce del Sole a una unità astronomica, 1361 W/m²?
>>> soluzione
$u = I/c = 1361/(3{,}00 \times 10^{8}) \approx 4{,}5 \times 10^{-6}$ J/m³.
:::

::: esercizio Le due energie [medio]
In un'onda con $E_0 = 300$ V/m, calcola la densità media dell'energia elettrica e quella dell'energia magnetica.
>>> soluzione
Ciascuna vale in media $\tfrac14\varepsilon_0E_0^2 = 0{,}25 \times 8{,}854 \times 10^{-12} \times 9 \times 10^{4} \approx 2{,}0 \times 10^{-7}$ J/m³, e il totale è $4{,}0 \times 10^{-7}$ J/m³.
:::

::: esercizio Il forno [medio]
Verifica la pressione della radiazione in un forno a 1000 K.
>>> soluzione
$p = 4 \times 5{,}67 \times 10^{-8} \times 10^{12}/(3 \times 3{,}00 \times 10^{8}) \approx 2{,}5 \times 10^{-4}$ Pa.
:::

::: esercizio La media dei coseni [avanzato]
Verifica che il valore medio di $\cos^2\theta$ su tutte le direzioni è un terzo calcolando l'integrale $\tfrac12\int_0^{\pi}\cos^2\theta\,\sin\theta\,\mathrm{d}\theta$.
>>> soluzione
Con $x = \cos\theta$ l'integrale diventa $\tfrac12\int_{-1}^{1}x^2\,\mathrm{d}x = \tfrac12 \cdot \tfrac23 = \tfrac13$.
:::

::: esercizio Il rinculo di un pannello [medio]
Un pannello piano emette 300 W/m² di calore da una sola faccia, con la distribuzione di una superficie calda. Quale pressione di rinculo riceve?
>>> soluzione
$p = \tfrac23 F/c = \tfrac23 \times 300/(3{,}00 \times 10^{8}) \approx 6{,}7 \times 10^{-7}$ Pa, diretta verso la faccia opposta.
:::
