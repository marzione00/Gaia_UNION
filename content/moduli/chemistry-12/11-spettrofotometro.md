---
id: m11
titolo: Lo strumento che misura i colori
sottotitolo: Come lo spettrofotometro dell'avamposto di {{pianeta}} trasforma l'intensità di un colore in una concentrazione, con la legge di Lambert e Beer, una serie di soluzioni standard preparate per diluizione e il ferro nell'acqua di un serbatoio
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: molarità; diluizione; parti per milione e per miliardo; preparazione di una soluzione; ordini di grandezza
fonti: American Public Health Association, Standard Methods for the Examination of Water and Wastewater, 23ª edizione, 2017, metodo 3500-Fe B, fenantrolina; D. C. Harris, Quantitative Chemical Analysis, 9ª edizione, Freeman, 2015, capitolo 17; World Health Organization, Guidelines for Drinking-water Quality, 4ª edizione con addendum, 2022, scheda sul ferro; Libro della galassia, capitolo «Soluzioni e concentrazione», sezioni «Parti per milione e parti per miliardo» e «La diluizione»
---
## A che cosa serve {#scopo}

L'avamposto a est di {{colonia}} riceve l'acqua da un serbatoio che viene riempito una volta al mese. Da qualche settimana gli addetti notano che l'acqua lascia aloni rossastri nei lavandini e ha un vago sapore metallico. Teresa Oyelaran sospetta il ferro, liberato dalla corrosione di un tubo. Per misurarlo usa lo spettrofotometro del piccolo laboratorio dell'avamposto, uno strumento grande come una scatola da scarpe che risponde a una domanda semplice: quanta luce di un certo colore attraversa una soluzione?

## Come funziona {#principio}

Una lampada produce luce bianca; un reticolo la scompone nei suoi colori, e una fenditura lascia passare soltanto una banda stretta di lunghezze d'onda, scelta dall'operatore. La luce attraversa una cuvetta, un piccolo contenitore di vetro o di plastica con pareti piane, che contiene la soluzione, e arriva a un rivelatore. Lo strumento confronta l'intensità che arriva attraverso la soluzione, $I$, con quella che arriva attraverso una cuvetta di solo solvente, $I_0$, e calcola l'assorbanza,

$$A = \log_{10}\frac{I_0}{I} .$$

Un'assorbanza di 1 significa che passa un decimo della luce; di 2, un centesimo.

## La legge di Lambert e Beer {#legge}

Per una soluzione diluita l'assorbanza è proporzionale alla concentrazione della sostanza che assorbe e al cammino della luce nella soluzione:

$$A = \varepsilon\,\ell\,c ,$$

dove $\ell$ è la lunghezza della cuvetta, di solito un centimetro, $c$ la molarità, ed $\varepsilon$ il coefficiente di assorbimento molare, una costante della sostanza alla lunghezza d'onda scelta. La legge permette di trasformare una misura di luce in una concentrazione. Raddoppiando la concentrazione, l'assorbanza raddoppia; la frazione di luce che passa, invece, si eleva al quadrato.

## Rendere visibile il ferro {#fenantrolina}

Gli ioni ferro disciolti nell'acqua sono quasi incolori, e lo spettrofotometro non li vedrebbe. Teresa li fa reagire con una sostanza, la fenantrolina, che forma con il ferro un complesso di colore rosso arancio intenso. Prima aggiunge un riducente, che trasforma tutto il ferro nella forma con due cariche positive, poi la fenantrolina e un tampone che fissa l'acidità. Il complesso assorbe soprattutto la luce verde, intorno a 510 nanometri, con un coefficiente di assorbimento molare di circa 11 100 litri per mole e per centimetro.

## La retta di taratura {#taratura}

Invece di fidarsi del valore del coefficiente, Teresa prepara una serie di soluzioni standard. Parte da una soluzione madre di ferro di 100 milligrammi per litro, preparata pesando un sale di ferro di purezza nota, e la diluisce in matracci da cento millilitri: con 0,50, 1,00, 2,00 e 3,00 millilitri ottiene standard di 0,50, 1,00, 2,00 e 3,00 milligrammi per litro. Tratta ogni standard come il campione, e misura le assorbanze.

| Ferro (mg/L) | Assorbanza a 510 nm |
|---|---|
| 0 | 0,000 |
| 0,50 | 0,099 |
| 1,00 | 0,199 |
| 2,00 | 0,398 |
| 3,00 | 0,596 |

I punti stanno su una retta che passa per l'origine, con una pendenza di circa 0,199 unità di assorbanza per milligrammo per litro. È la retta di taratura. Moltiplicando la pendenza per la massa molare del ferro, in milligrammi per mole, si ritrova il coefficiente di assorbimento molare: $0{,}199 \times 55\,845 \approx 11\,100$ litri per mole e per centimetro.

## La misura del campione {#campione}

L'acqua del serbatoio, trattata nello stesso modo, dà un'assorbanza di 0,262. Sulla retta di taratura corrisponde a $0{,}262/0{,}199 \approx 1{,}32$ milligrammi di ferro per litro, cioè circa 1,3 parti per milione, $2{,}4\cdot10^{-5}$ moli per litro. Per il ferro le linee guida dell'acqua potabile evitano un limite sanitario e indicano piuttosto che sopra circa 0,3 milligrammi per litro l'acqua assume colore e sapore sgradevoli e macchia i sanitari. L'acqua dell'avamposto supera quella soglia di quattro volte: il sospetto di Teresa è confermato. La squadra sostituisce il tratto di tubo corroso, e due settimane dopo una nuova misura dà 0,12 milligrammi per litro.

## I limiti dello strumento {#limiti}

La legge di Lambert e Beer vale per soluzioni diluite. Ad assorbanze alte, sopra circa uno e mezzo, arriva al rivelatore così poca luce che la luce diffusa all'interno dello strumento falsa la misura, e la retta si piega; un campione troppo concentrato va diluito prima della misura, tenendo conto del fattore di diluizione. Altre sostanze colorate nel campione, o la torbidità, possono aggiungere assorbanza: per questo si misura anche un bianco, cioè l'acqua del campione senza fenantrolina, e lo si sottrae. Infine, la misura è precisa soltanto quanto le soluzioni standard: un errore nella soluzione madre si propaga a tutta la retta.

## Altri colori, altri ioni {#altri}

Lo stesso strumento misura molte altre sostanze, ciascuna con la sua reazione colorata e la sua lunghezza d'onda. Il nitrato delle serre si misura facendolo reagire con reagenti che producono un colorante rosa; il fosfato con un reagente al molibdeno che forma un composto blu intenso; il rame si vede direttamente, perché le sue soluzioni sono azzurre, ma con un reagente adatto si misura molto più in basso. Per ogni sostanza il procedimento è lo stesso: una serie di standard preparati per diluizione, una retta di taratura, e il campione letto sulla retta. Teresa tiene nel laboratorio dell'avamposto un quaderno con le rette di taratura di dodici sostanze, aggiornate ogni mese, e controlla ogni volta uno standard intermedio: se la sua lettura si sposta di più del tre per cento, la retta va rifatta.

## Perché proprio la luce verde {#verde}

Uno studente chiede perché lo strumento lavori a 510 nanometri, se la soluzione appare rossa. Teresa spiega che il colore che vediamo è quello che la soluzione lascia passare: il complesso assorbe soprattutto la luce verde e azzurra, e lascia arrivare all'occhio il rosso e l'arancio. Per misurare la concentrazione conviene quindi usare proprio la luce più assorbita, dove una piccola variazione di concentrazione produce la variazione più grande di assorbanza. A una lunghezza d'onda lontana dal massimo, la stessa soluzione darebbe assorbanze piccole e misure meno precise. Per ogni sostanza, prima di tracciare la retta di taratura, si registra quindi lo spettro, cioè l'assorbanza a tutte le lunghezze d'onda, e si sceglie il massimo.

## Domande {#esercizi}

::: esercizio Una diluizione prima della misura [medio]
Un campione d'acqua più ricco di ferro dà un'assorbanza troppo alta. Teresa lo diluisce dieci volte e misura 0,358. Quanto ferro contiene il campione originale?
>>> soluzione
Il campione diluito contiene $0{,}358/0{,}199 \approx 1{,}80$ milligrammi per litro; l'originale dieci volte tanto, circa 18 milligrammi per litro.
:::

::: esercizio La luce che passa [medio]
Quale frazione della luce attraversa una soluzione con assorbanza 0,262? E una con assorbanza 0,524?
>>> soluzione
$10^{-0{,}262} \approx 0{,}55$, circa il 55 per cento; $10^{-0{,}524} \approx 0{,}30$, circa il 30 per cento, cioè $0{,}55^2$.
:::
