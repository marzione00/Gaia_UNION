---
id: m12
titolo: Quanto pesa l'aria di una serra
sottotitolo: Stima di Fermi della massa d'aria, d'anidride carbonica e di vapore acqueo sotto una cupola delle serre di {{colonia}}
tipo: stima
livello: base
minuti: 25
luogo: sito:serre
concetti: densità dei gas; unità di misura e conversioni; materia, massa e peso; densità dei miscugli; incertezza e cifre significative
fonti: W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance for general and scientific use, Journal of Physical and Chemical Reference Data 31 (2002) 387-535, per la pressione di vapore dell'acqua; Libro della galassia, capitolo «Materia, proprietà e densità»; le dimensioni della cupola e l'umidità sono ipotesi dichiarate
c-co2p: 100*co2
c-rc: 15
c-vol: 2/3*pi*rc^3
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
c-ma: rair*vol/1000
c-wc: co2*44.01/mair
c-mc: ma*wc
c-pv: 0.7*3.08
c-rv: pv*1000*0.018015/(8.314*T)
c-mv: rv*vol
c-pa: ma*1000*g/1000
c-ma2: 1.18*vol/1000
c-dd: (1-ma/ma2)*100
---
## La domanda {#domanda}

Durante una visita alle serre di {{colonia}}, uno studente chiede a Wanjiru Kamau se l'aria sotto la cupola «pesa qualcosa». Wanjiru risponde che pesa più dei bancali di terriccio impilati in fondo alla serra, e lo studente non le crede. Una stima di Fermi, fatta con numeri arrotondati e ipotesi dichiarate, permette di decidere chi ha ragione e di capire da quali dati dipende la risposta.

## Le ipotesi {#ipotesi}

1. La cupola della serra è una semisfera con un raggio di circa {{rc|0}} metri. Il suo volume interno è $\tfrac{2}{3}\pi r^3 \approx {{vol|0}}$ metri cubi. Il volume occupato da piante, bancali e attrezzi è piccolo rispetto a questo e si trascura.
2. L'aria della serra ha la stessa composizione e la stessa pressione dell'aria esterna, perché la cupola lascia entrare l'aria esterna: {{pBar|2}} bar, circa il {{co2p|0}}% di anidride carbonica e il resto trattato come azoto. La temperatura interna è di {{Tc|0}} gradi.
3. L'umidità relativa nella serra è del 70%. A {{Tc|0}} gradi la pressione di vapore dell'acqua satura è di circa 3,08 kilopascal.

## La massa dell'aria {#aria}

Con la massa molare media dell'aria della colonia, {{mair|2}} grammi per mole, la densità vale circa {{rair|3}} chilogrammi per metro cubo. La massa dell'aria contenuta nella cupola è quindi

$$m_{\mathrm{aria}} \approx {{rair|3}}\un{kg/m^3} \times {{vol|0}}\un{m^3} \approx {{ma|1}}\un{t} .$$

Sono circa {{ma|0}} tonnellate. Un bancale di terriccio pesa qualche centinaio di chilogrammi; per uguagliare la massa dell'aria ne servirebbero diverse decine. Wanjiru aveva ragione, e con un largo margine.

Il peso di quest'aria, sul pianeta {{pianeta}}, è di circa {{pa|0}} chilonewton. A sostenerlo provvede l'aria stessa: l'aria interna è sostenuta dalla pressione dell'aria sottostante e, alla base, dal suolo. Per la stessa ragione il peso dell'aria di una stanza passa inavvertito a chi vi sta dentro: l'aria preme in tutte le direzioni, e su ogni superficie le pressioni dai due lati si bilanciano.

## L'anidride carbonica {#co2}

L'anidride carbonica è il {{co2p|0}}% delle molecole dell'aria, ma una frazione maggiore della sua massa, perché le sue molecole sono più pesanti della media. La frazione in massa si ottiene moltiplicando la frazione molare per il rapporto fra la massa molare dell'anidride carbonica e quella media: circa {{wc|2}}. Nella cupola ci sono quindi circa {{mc|1}} tonnellate di anidride carbonica.

Per le piante della serra questo è un dato interessante. Sulla Terra l'aria contiene poche centinaia di parti per milione di anidride carbonica, e le serre terrestri spesso ne aggiungono per accelerare la crescita. Su {{pianeta}} il problema è opposto: l'anidride carbonica è abbondantissima, e le colture scelte per la colonia devono tollerare concentrazioni che per molte piante terrestri sarebbero eccessive.

## Il vapore acqueo {#vapore}

Con un'umidità relativa del 70%, la pressione parziale del vapore acqueo è di circa {{pv|2}} kilopascal. La densità del vapore si ricava dalla stessa equazione dei gas usata per l'aria, con la massa molare dell'acqua, 18,0 grammi per mole:

$$\rho_v = \frac{p_v M_{\mathrm{H_2O}}}{RT} \approx {{rv|4}}\un{kg/m^3} .$$

Nella cupola ci sono circa {{mv|0}} chilogrammi di vapore. Se tutto condensasse sulle pareti fredde durante la notte, darebbe circa {{mv|0}} litri d'acqua: una quantità che chi lavora nelle serre conosce bene, perché la trova al mattino sui vetri e sul pavimento.

## Quanto ci si può fidare {#errori}

La stima dipende soprattutto dal raggio della cupola, che compare al cubo. Un errore del 10% sul raggio diventa un errore di circa il 33% sul volume e su tutte le masse calcolate. Gli altri dati pesano meno: la pressione e la temperatura sono misurate ogni giorno dalla stazione della colonia con incertezze di qualche millesimo, e la composizione dell'aria è nota entro qualche punto percentuale. Se l'aria fosse composta per intero da azoto, la densità scenderebbe di circa un quinto; se la serra fosse leggermente pressurizzata, salirebbe.

Per una stima conta l'ordine di grandezza. La massa dell'aria è di alcune tonnellate, quella dell'anidride carbonica di qualche tonnellata, quella del vapore di un centinaio di chilogrammi. Scrivere {{ma|2}} tonnellate darebbe un'impressione di precisione che i dati non giustificano; due cifre significative sono già generose. Anche con il raggio incerto del 10% la conclusione resta: l'aria della serra pesa più di decine di bancali di terriccio.

## Contare le molecole {#molecole}

La stessa stima si può spingere fino al numero di molecole. Un metro cubo dell'aria della serra contiene $p/(k_B T)$ molecole, con $k_B = 1{,}380649\cdot10^{-23}$ joule per kelvin: circa $1{,}6\cdot10^{25}$. Nell'intera cupola le molecole sono quindi dell'ordine di $10^{29}$. Il numero da solo dice poco; diventa interessante se lo si confronta con la massa. Dividendo la massa dell'aria per il numero di molecole si ottiene la massa media di una molecola, circa $5{,}7\cdot10^{-26}$ chilogrammi, che moltiplicata per il numero di Avogadro restituisce la massa molare media, circa 34 grammi per mole. Il conto torna su sé stesso: è un buon segno che le ipotesi siano state usate in modo coerente, e un'introduzione al concetto di mole, che la chimica usa proprio per passare dalle masse misurabili ai numeri di particelle.

## Un controllo con la Terra {#terra}

Lo stesso calcolo fatto per una serra terrestre delle stesse dimensioni, al livello del mare e a 25 gradi, con aria di densità 1,18 chilogrammi per metro cubo, darebbe circa {{ma2|1}} tonnellate. Su {{pianeta}} la massa d'aria è quindi più bassa di circa il {{dd|0}}%, mentre la sola pressione, inferiore di oltre un terzo, farebbe pensare a una differenza maggiore: l'anidride carbonica rende l'aria della colonia più pesante per molecola, e compensa in parte la pressione ridotta. Un controllo di questo tipo, fatto con un caso noto, è il modo più semplice per scoprire un errore grossolano in una stima.

## Domande di controllo {#controllo}

::: esercizio La cupola più grande [base]
Le nuove serre avranno cupole di raggio 20 metri invece di 15. Di quanto cresce la massa d'aria contenuta?
>>> soluzione
La massa è proporzionale al volume, cioè al cubo del raggio: $(20/15)^3 \approx 2{,}37$. La massa d'aria passa da circa {{ma|0}} a circa {{ma|0}} per 2,37, cioè circa 2,4 volte tanto. Chi moltiplica per $20/15$ dimentica che il volume dipende dal cubo delle dimensioni.
:::

::: esercizio L'aria secca [medio]
In una giornata secca l'umidità relativa scende al 20%. Come cambiano la massa del vapore e la massa totale dell'aria nella cupola?
>>> soluzione
La massa del vapore scende a $20/70$ del valore precedente, circa 32 chilogrammi. Alla stessa pressione il posto delle molecole d'acqua mancanti viene preso da molecole di anidride carbonica e di azoto, in media quasi due volte più pesanti: la massa totale dell'aria aumenta, di circa l'uno per cento. L'aria umida è quindi meno densa di quella secca, un risultato che sorprende chi associa l'umidità a un'aria «pesante».
:::
