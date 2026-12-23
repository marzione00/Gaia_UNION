---
id: m01
titolo: Il calore che brilla
sottotitolo: Capitolo di campo sui piloni della città, dove una telecamera all'infrarosso cerca le perdite di calore dei blocchi abitativi, sulla radiazione che ogni corpo emette secondo la sua temperatura, sul corpo nero e sulle leggi di Wien e di Stefan e Boltzmann, sulla catastrofe che la fisica classica prevedeva, sull'ipotesi di Planck e sui fotoni con la loro energia e quantità di moto
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: radiazione di corpo nero e ipotesi di Planck; energia e quantità di moto del fotone; effetto fotoelettrico
fonti: Libro della galassia, capitolo «Fotoni ed energia quantizzata», paragrafo «La crisi della fisica classica e la nascita dei quanti», con le sezioni «Radiazione termica e corpo nero» ed «Effetto fotoelettrico: energia discreta della radiazione»
c-lp: 2.898e-3/T*1e6
c-sp: 5.670e-8*T^4
c-te: ((1-albedo)*flux*1361/(4*5.67e-8))^0.25
c-dt: T-((1-albedo)*flux*1361/(4*5.67e-8))^0.25
---
## La telecamera sui piloni {#telecamera}

I blocchi abitativi di {{colonia}} stanno sollevati su piloni d'acciaio, a due metri dal permafrost, perché il calore delle case non sciolga il suolo gelato che li regge. Ogni blocco è uno scafo isolato, e una perdita di calore attraverso una giunzione difettosa costa energia e può, a lungo andare, ammorbidire il terreno sotto un pilone. Hye-jin Yoon, l'ingegnera dei sensori della base, ispeziona i blocchi una volta al mese con una telecamera all'infrarosso, e questa volta porta con sé Ottavia Carrara. Sullo schermo della telecamera il blocco appare in falsi colori: viola scuro dove le pareti sono fredde, arancione in una macchia accanto a una porta, dove una guarnizione ha ceduto. Ottavia chiede come faccia una telecamera a vedere il calore al buio, e perché la stessa telecamera, puntata verso il cielo limpido, mostri un nero profondo.

## Ogni corpo brilla {#emissione}

Ogni corpo emette radiazione elettromagnetica per il solo fatto di avere una temperatura. Le cariche dei suoi atomi si agitano con l'agitazione termica, e le cariche accelerate irradiano. A temperatura ambiente quasi tutta questa radiazione è infrarossa, invisibile all'occhio; un pezzo di ferro scaldato in una forgia comincia a brillare di rosso scuro intorno ai 500 gradi, poi di arancione, poi di bianco. La telecamera di Hye-jin è sensibile all'infrarosso con lunghezze d'onda fra 8 e 14 micrometri, dove emettono i corpi alle temperature della base.

Per descrivere questa emissione i fisici usano un modello ideale, il corpo nero: un corpo che assorbe tutta la radiazione che riceve, senza rifletterne nulla. Un corpo nero in equilibrio termico emette uno spettro che dipende soltanto dalla sua temperatura. Una cavità chiusa con un forellino è una buona approssimazione: la radiazione che entra dal foro rimbalza all'interno finché viene assorbita, e quella che esce dal foro ha lo spettro del corpo nero. Le pareti scure dei blocchi e la pelle umana nell'infrarosso si comportano quasi come corpi neri.

## Due leggi per lo spettro {#leggi}

Lo spettro del corpo nero ha una forma a campana, con un massimo a una lunghezza d'onda che si sposta verso le lunghezze d'onda più corte al crescere della temperatura. La legge di Wien lo dice in una riga:

$$\lambda_{\max}\,T = b, \qquad b \approx 2{,}898 \times 10^{-3}\ \text{m·K}.$$

Il permafrost, alla temperatura media di {{Tc|0}} gradi, emette al massimo intorno a {{lp|1}} micrometri; le pareti esterne dei blocchi, a una quarantina di gradi sotto zero, intorno a 12,4 micrometri; la macchia calda accanto alla porta, a $-10$ gradi, intorno a 11. Il corpo di Ottavia, a 37 gradi, intorno a 9,3. La stella del pianeta, con una superficie a circa 6550 kelvin, ha il suo massimo intorno a 440 nanometri, nel blu; il Sole, più freddo, intorno a 500.

La seconda legge riguarda la potenza totale. Una superficie nera di temperatura $T$ emette per ogni metro quadrato la potenza

$$\frac{P}{A} = \sigma T^4, \qquad \sigma \approx 5{,}67 \times 10^{-8}\ \text{W/(m}^2\text{K}^4).$$

È la legge di Stefan e Boltzmann, e la quarta potenza la rende sensibilissima alla temperatura. La parete fredda, a 233 kelvin, emette circa 170 watt per metro quadrato; la macchia calda, a 263 kelvin, circa 270. Pochi gradi di differenza bastano a far risaltare la perdita sullo schermo.

## Il bilancio del pianeta {#bilancio-pianeta}

Le stesse leggi fissano la temperatura del pianeta intero. Il pianeta assorbe la parte della luce della stella che i suoi ghiacci non riflettono, e la riemette nello spazio come radiazione infrarossa, secondo la legge di Stefan e Boltzmann. In equilibrio le due potenze si uguagliano. La luce arriva sul disco del pianeta, di area $\pi R^2$, mentre l'infrarosso esce da tutta la sfera, di area $4\pi R^2$: per questo nel bilancio compare un fattore quattro. Con l'intensità della stella sul pianeta e la frazione riflessa dai ghiacci, più di metà, la temperatura di equilibrio risulta di circa {{te|0}} kelvin.

La temperatura media misurata è più alta, circa {{T|0}} kelvin, di circa {{dt|0}} gradi: una differenza troppo grande per essere un errore di misura. La differenza viene dall'anidride carbonica dell'atmosfera, trasparente alla luce visibile della stella e opaca a una parte dell'infrarosso che il suolo emette, soprattutto intorno ai 15 micrometri: un pezzo di quella radiazione viene assorbito nell'aria e rimandato in parte verso il basso, e il suolo deve scaldarsi di più per smaltire la stessa potenza. È l'effetto serra, lo stesso che sulla Terra alza la temperatura media di oltre trenta gradi rispetto al valore di equilibrio. Hye-jin lo vede sullo schermo della telecamera ogni volta che inquadra il cielo: l'aria non è del tutto trasparente nell'infrarosso.

::: esercizio Senza ghiacci [medio]
Se il pianeta riflettesse soltanto il 30% della luce invece del 54%, come cambierebbe la sua temperatura di equilibrio?
>>> soluzione
La temperatura di equilibrio è proporzionale alla radice quarta della potenza assorbita: $(0{,}70/0{,}46)^{1/4} \approx 1{,}11$, cioè circa l'11% in più, una ventina di kelvin.
:::

## La catastrofe {#catastrofe}

Alla fine dell'Ottocento la forma dello spettro del corpo nero era stata misurata con precisione, ma nessuno riusciva a spiegarla. Il calcolo classico trattava la radiazione dentro una cavità come un insieme di onde stazionarie, i modi della cavità, e assegnava a ciascun modo la stessa energia media, $k_BT$, come vuole il teorema di equipartizione. Il numero dei modi cresce però senza limite al crescere della frequenza, e il calcolo dava un'energia infinita, concentrata nelle frequenze più alte: un corpo caldo avrebbe dovuto emettere una quantità sterminata di ultravioletto. Il risultato, chiamato più tardi catastrofe ultravioletta, andava d'accordo con le misure soltanto per le frequenze basse.

## L'ipotesi di Planck {#planck}

Nel 1900 Max Planck trovò una formula che descriveva esattamente lo spettro misurato. Per giustificarla dovette introdurre un'ipotesi che lui stesso considerava un artificio matematico: gli oscillatori della materia che emettono e assorbono radiazione di frequenza $f$ possono scambiare energia soltanto in multipli interi di una quantità minima,

$$E = hf,$$

dove $h \approx 6{,}626 \times 10^{-34}$ J·s è la costante di Planck, oggi fissata per definizione. Con questa ipotesi i modi ad alta frequenza, per i quali un solo quanto costa più dell'energia termica disponibile, restano quasi spenti, e la catastrofe sparisce. La formula di Planck contiene le leggi di Wien e di Stefan e Boltzmann come conseguenze, e permise a Planck di ricavare dalle misure il valore di $h$ e quello della costante di Boltzmann.

## I quanti di luce {#fotoni}

Nel 1905 Albert Einstein fece un passo più audace di quello di Planck: propose che la luce stessa fosse fatta di quanti, pacchetti d'energia $hf$ che si muovono alla velocità della luce, oggi chiamati fotoni. Con la relazione $f = c/\lambda$, l'energia di un fotone è

$$E = \frac{hc}{\lambda}, \qquad hc \approx 1240\ \text{eV·nm}.$$

L'ultima forma è comodissima: un fotone di luce rossa a 650 nanometri porta $1240/650 \approx 1{,}9$ elettronvolt, uno di luce blu a 440 nanometri circa 2,8, uno di ultravioletto a 250 nanometri quasi 5, uno d'infrarosso a 10 micrometri appena 0,12. Un fotone porta anche quantità di moto, $p = E/c = h/\lambda$, e la pressione di radiazione che la luce esercita sulle superfici è la somma delle spinte di innumerevoli fotoni.

## La prova degli elettroni {#fotoelettrico}

L'idea di Einstein spiegava un fenomeno che le onde non riuscivano a spiegare, l'effetto fotoelettrico. Un metallo illuminato emette elettroni, ma soltanto se la frequenza della luce supera una soglia che dipende dal metallo; sotto la soglia nessuna intensità basta, sopra la soglia anche una luce debolissima ne fa uscire subito qualcuno. Per Einstein ogni elettrone assorbe un solo fotone, e ne usa l'energia per vincere il legame con il metallo, il lavoro d'estrazione $\Phi$; il resto diventa energia cinetica:

$$K_{\max} = hf - \Phi.$$

L'intensità della luce cambia il numero di fotoni, e quindi il numero di elettroni emessi, ma la frequenza fissa l'energia di ciascun fotone, e con essa l'energia massima degli elettroni. Per questa spiegazione Einstein ricevette il premio Nobel del 1921.

## Riassunto {#riassunto}

Ogni corpo emette radiazione secondo la sua temperatura; il corpo nero ideale ha uno spettro che dipende soltanto da $T$, con il massimo a $\lambda_{\max} = b/T$ e una potenza per unità d'area $\sigma T^4$. La fisica classica, con l'equipartizione, prevedeva un'emissione infinita alle alte frequenze. Planck risolse il problema nel 1900 supponendo che l'energia si scambi in quanti $hf$; Einstein, nel 1905, attribuì i quanti alla luce stessa. Un fotone porta l'energia $hc/\lambda$, comodamente $1240\ \text{eV·nm}/\lambda$, e la quantità di moto $h/\lambda$. L'effetto fotoelettrico, con la sua soglia di frequenza e l'energia degli elettroni indipendente dall'intensità, si spiega con l'assorbimento di singoli fotoni.

## Domande di controllo {#controllo}

::: esercizio Il massimo della lampada [base]
Il filamento di una lampada a incandescenza è a 2800 K. A quale lunghezza d'onda emette al massimo, e in quale regione dello spettro cade?
>>> soluzione
$\lambda_{\max} = 2{,}898 \times 10^{-3}/2800 \approx 1{,}03$ µm, nell'infrarosso vicino: la lampada emette soprattutto calore.
:::

::: esercizio Il fotone verde [base]
Quale energia ha un fotone di 532 nm, in elettronvolt e in joule?
>>> soluzione
$E = 1240/532 \approx 2{,}33$ eV $\approx 3{,}7 \times 10^{-19}$ J.
:::

::: esercizio Il doppio della temperatura [medio]
Di quanto cresce la potenza emessa da una superficie nera se la sua temperatura assoluta raddoppia?
>>> soluzione
Di $2^4 = 16$ volte.
:::

::: esercizio La soglia del metallo [medio]
Un metallo ha un lavoro d'estrazione di 2,3 eV. Quale lunghezza d'onda massima può estrarre elettroni, e quale energia cinetica massima hanno gli elettroni estratti da luce di 400 nm?
>>> soluzione
$\lambda_0 = 1240/2{,}3 \approx 540$ nm. A 400 nm il fotone porta 3,1 eV, e $K_{\max} = 3{,}1 - 2{,}3 = 0{,}8$ eV.
:::
