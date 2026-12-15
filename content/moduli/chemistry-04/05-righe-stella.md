---
id: m05
titolo: Le righe della stella
sottotitolo: Una notte di misure all'osservatorio di {{pianeta}}, con le righe scure dello spettro stellare da identificare e la costante di Rydberg da ricavare
tipo: dati
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: spettri continui, di emissione e di assorbimento; formula di Rydberg e serie dell'idrogeno; radiazione del corpo nero e legge di Wien; spettroscopia di assorbimento e legge di Lambert-Beer
fonti: A. Kramida, Yu. Ralchenko, J. Reader e NIST ASD Team, NIST Atomic Spectra Database, versione 5, National Institute of Standards and Technology; C. E. Moore, M. G. J. Minnaert, J. Houtgast, The Solar Spectrum 2935 Å to 8770 Å, National Bureau of Standards Monograph 61, 1966; B. Edlén, The refractive index of air, Metrologia 2 (1966) 71-80; Libro della galassia, capitolo «Livelli atomici e spettri», sezioni «Spettri continui e spettri a righe» e «La serie di Balmer»
---
## Il quaderno dell'osservatorio {#quaderno}

Il quaderno dell'osservatorio raccoglie, notte dopo notte, le misure dello spettrografo. Ogni pagina riporta la data, l'altezza della stella sull'orizzonte al momento della ripresa, e un elenco di righe con la lunghezza d'onda e la profondità. La profondità indica quale frazione della luce del continuo manca al centro della riga: zero per una riga assente, uno per una riga completamente nera. Le misure di questo modulo vengono da una giornata limpida, con la stella ripresa due volte, alta e bassa sull'orizzonte. Il compito è riconoscere gli elementi che producono le righe e usare le righe dell'idrogeno per verificare la formula di Rydberg.

## Le righe misurate {#misure}

Marisol Valdés annota queste righe nel visibile, con la stella a sessanta gradi di altezza. Le lunghezze d'onda sono misurate nell'aria della cupola, come si fa di solito in astronomia.

| Riga | Lunghezza d'onda (nm, aria) | Profondità |
|---|---|---|
| 1 | 393,37 | 0,92 |
| 2 | 396,85 | 0,90 |
| 3 | 410,17 | 0,55 |
| 4 | 422,67 | 0,70 |
| 5 | 434,05 | 0,58 |
| 6 | 486,13 | 0,62 |
| 7 | 517,27 | 0,75 |
| 8 | 518,36 | 0,78 |
| 9 | 527,04 | 0,60 |
| 10 | 588,99 | 0,82 |
| 11 | 589,59 | 0,79 |
| 12 | 656,28 | 0,70 |

Per identificarle si confrontano con le righe misurate in laboratorio per alcuni elementi. Idrogeno: 656,28, 486,13, 434,05 e 410,17 nanometri. Sodio: 588,99 e 589,59. Magnesio: 516,73, 517,27 e 518,36. Calcio neutro: 422,67. Calcio ionizzato una volta: 393,37 e 396,85. Ferro: 527,04, 438,35 e 430,79.

## Identificare gli elementi {#identificare}

Il confronto è quasi immediato. Le righe 3, 5, 6 e 12 sono le quattro righe di Balmer dell'idrogeno. Le righe 10 e 11 sono la coppia gialla del sodio, la stessa delle lampade della banchina. Le righe 7 e 8 appartengono al magnesio, la riga 9 al ferro, la riga 4 al calcio neutro. Le righe 1 e 2, le più profonde di tutto lo spettro, appartengono al calcio ionizzato, cioè ad atomi di calcio che hanno perso un elettrone.

Due osservazioni meritano attenzione. La prima: la riga del magnesio a 516,73 nanometri manca nell'elenco. Marisol spiega che nello spettro della stella quella riga si sovrappone a una riga del ferro e viene registrata come un'unica riga allargata, che lei ha annotato a parte. La seconda: le righe più profonde sono quelle del calcio ionizzato, anche se nella stella il calcio è molto meno abbondante dell'idrogeno. A qualche migliaio di gradi gran parte del calcio è ionizzata, mentre l'idrogeno è quasi tutto neutro e quasi tutto nello stato fondamentale; le righe di Balmer richiedono atomi nel secondo livello, che sono pochissimi. L'intensità di una riga dipende quindi dall'abbondanza dell'elemento e dalla temperatura, che stabilisce quanti atomi si trovano nel livello giusto. È così che gli astronomi classificano le stelle: una stella di tipo G come questa ha righe del calcio ionizzato fortissime e righe dell'idrogeno di media intensità.

## Verificare la formula di Rydberg {#rydberg}

Per confrontare le righe di Balmer con la formula bisogna riportare le lunghezze d'onda al vuoto. Nel visibile l'indice di rifrazione dell'aria vale circa 1,00028: basta moltiplicare le lunghezze d'onda misurate per questo numero. Si ottengono 656,46, 486,27, 434,17 e 410,29 nanometri. Per ogni riga, con $n_1 = 2$ e $n_2 = 3, 4, 5, 6$, si calcola

$$R_\mathrm{H} = \frac{1}{\lambda_\mathrm{vuoto}}\left(\frac14 - \frac{1}{n_2^2}\right)^{-1}.$$

Le quattro righe danno valori compresi fra $1{,}09678\cdot10^{7}$ e $1{,}09680\cdot10^{7}$ per metro, in accordo fra loro entro due parti su centomila e con il valore misurato in laboratorio. Quattro numeri interi e una sola costante riproducono quattro misure indipendenti: è la prova che le righe della stella sono proprio quelle dell'idrogeno, e che la formula vale anche a più di cento milioni di chilometri dal laboratorio.

## Il continuo e la temperatura {#continuo}

Fra le righe, lo spettro della stella ha un andamento continuo con un massimo che Marisol colloca intorno a 510 nanometri, dopo aver corretto la risposta dello strumento e l'assorbimento dell'atmosfera. Con la legge di Wien il massimo corrisponde a una temperatura di circa 5680 kelvin, vicina ai {{teff|0}} kelvin ricavati con metodi più accurati. La differenza ricorda che una stella è soltanto un'approssimazione del corpo nero: le righe di assorbimento, fittissime nel blu, sottraggono luce in modo non uniforme e spostano un poco il massimo apparente.

## Le righe che vengono dal pianeta {#telluriche}

Lo spettrografo copre anche l'infrarosso vicino, dove compaiono bande larghe che non appartengono alla stella. Il quaderno registra la banda intorno a 2,01 micrometri in due momenti della stessa giornata.

| Altezza della stella | Massa d'aria attraversata | Frazione di luce assorbita al centro della banda |
|---|---|---|
| 60 gradi | 1,15 | 0,55 |
| 15 gradi | 3,86 | 0,93 |

La massa d'aria è lo spessore di atmosfera attraversato, in unità dello spessore verticale; vale circa l'inverso del seno dell'altezza. La banda si approfondisce quando la stella è bassa, mentre le righe del sodio e del calcio restano uguali: la banda nasce nell'atmosfera di {{pianeta}} e appartiene all'anidride carbonica. I numeri sono coerenti con la legge di Lambert-Beer: se la luce trasmessa vale $e^{-\tau X}$, dove $X$ è la massa d'aria, dalla prima misura si ricava uno spessore ottico verticale $\tau \simeq 0{,}69$, e la seconda misura prevede una trasmissione di circa il 7 per cento, proprio quanto osservato.

## Domande sui dati {#esercizi}

::: esercizio Un'altra costante [medio]
Calcola la costante di Rydberg dalla riga 6, dopo averla riportata al vuoto, e confrontala con quella della riga 12.
>>> soluzione
$486{,}13 \times 1{,}00028 \approx 486{,}27$ nanometri; $R_\mathrm{H} = 1/(486{,}27\cdot10^{-9} \times 0{,}1875) \approx 1{,}0968\cdot10^{7}$ per metro, lo stesso valore della riga rossa entro due parti su centomila.
:::

::: esercizio La stella a trenta gradi [medio]
Usando lo spessore ottico ricavato nel modulo, prevedi la frazione di luce assorbita al centro della banda a 2,01 micrometri quando la stella è alta trenta gradi.
>>> soluzione
La massa d'aria vale circa 2,0; la trasmissione $e^{-0{,}69 \times 2{,}0} \approx 0{,}25$. La banda assorbe circa il 75 per cento della luce.
:::

::: esercizio Righe forti, elemento raro [avanzato]
Perché le righe più profonde dello spettro appartengono al calcio ionizzato, che nella stella è molto meno abbondante dell'idrogeno?
>>> soluzione
La profondità dipende dal numero di atomi nel livello di partenza. Gli ioni calcio assorbono dal loro stato fondamentale, molto popolato; le righe di Balmer partono dal secondo livello dell'idrogeno, occupato da una frazione minima degli atomi.
:::
