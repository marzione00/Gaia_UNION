---
id: m14
titolo: La vita e il secondo principio
sottotitolo: Come l'ordine locale si paga con il disordine complessivo
tipo: ponte
livello: approfondisci
minuti: 50
luogo: raro:cratere
concetti: metabolismo; proprietà dei viventi; fonti di energia per la vita; evoluzione per selezione naturale
fonti: E. Schrödinger, What is Life?, Cambridge University Press, 1944, capitoli 6 e 7; G. Nicolis, I. Prigogine, Self-Organization in Nonequilibrium Systems, Wiley, 1977, capitoli 1 e 4; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 3; N. A. Campbell, J. B. Reece, Biology, 12ª edizione, Pearson, 2021, capitolo 8; Libro della galassia, capitolo «Che cos'è la vita», sezione «Le proprietà dei viventi»
c-fluxp: 100*flux
c-assorb: S*(1-albedo)/4
---

## L'obiezione classica {#obiezione}

Il secondo principio della termodinamica afferma che l'entropia di un sistema isolato non diminuisce.

Un organismo costruisce ordine: prende molecole semplici e sparse e ne fa strutture complesse e organizzate. L'obiezione, formulata innumerevoli volte, è che la vita violi quel principio.

L'obiezione poggia su una svista, e scoprire quale svista sia insegna qualcosa sia sulla termodinamica sia sulla biologia.

## La svista {#svista}

Il principio parla di sistemi isolati, cioè che non scambiano né materia né energia con l'esterno.

Un organismo non è isolato. Scambia materia in continuazione, assorbe energia in forma concentrata e ne disperde in forma degradata.

Il sistema isolato di cui parlare è l'organismo insieme al suo ambiente, e per quel sistema l'entropia cresce, perché l'aumento dovuto al calore disperso supera la diminuzione dovuta all'ordine costruito.

## Il conto {#conto}

Vale la pena di fare il conto con numeri, perché mostra quanto il margine sia ampio.

Si consideri la sintesi di un grammo di proteina a partire dagli amminoacidi. L'ordine costruito corrisponde a una diminuzione di entropia che si stima in circa 1,2 joule per kelvin.

La stessa sintesi costa energia: circa 4 molecole di adenosintrifosfato per legame peptidico, cioè, per un grammo di proteina con massa molare media di 110 grammi per mole per residuo, circa 9 millimoli di legami e 36 millimoli di adenosintrifosfato.

L'idrolisi dell'adenosintrifosfato libera circa 50 chilojoule per mole nelle condizioni cellulari, quindi 1,82 chilojoule in tutto, dispersi come calore a 310 kelvin.

L'aumento di entropia dell'ambiente vale $1\,820/310 = 5{,}9$ joule per kelvin.

Il bilancio è quindi $-1{,}2 + 5{,}9 = +4{,}7$ joule per kelvin, cioè positivo, con un aumento quasi cinque volte maggiore della diminuzione.

La vita, in altre parole, paga l'ordine che costruisce a un prezzo molto superiore al suo valore entropico, e lo paga sempre.

## Da dove viene il flusso {#flusso}

L'ordine richiede un flusso di energia, e il flusso richiede un dislivello.

Sulla Terra il dislivello principale è quello fra la radiazione solare in arrivo, concentrata a temperatura di quasi seimila kelvin, e la radiazione infrarossa in uscita, dispersa a circa duecentocinquanta kelvin.

Il pianeta riceve e cede la stessa energia, quindi il bilancio energetico è nullo e il bilancio entropico no: l'energia arriva in pochi fotoni di alta energia e riparte in molti fotoni di bassa energia, quindi riparte con molta più entropia.

La differenza è quello che la biosfera consuma.

| Grandezza terrestre | Valore |
|---|---|
| energia solare assorbita | 1,22×10¹⁷ W |
| temperatura della sorgente | 5 772 K |
| temperatura di emissione | 255 K |
| entropia in entrata | 2,8×10¹³ W/K |
| entropia in uscita | 6,4×10¹⁴ W/K |
| differenza disponibile | 6,1×10¹⁴ W/K |

La fotosintesi terrestre fissa circa 1,2×10¹⁴ watt, cioè un millesimo dell'energia assorbita, e usa quindi una frazione piccolissima del dislivello disponibile.

## Il caso di questo pianeta {#qui}

Su {{pianeta}} il dislivello esiste e vale meno.

La stella è una nana arancione con temperatura efficace di {{teff|0}} kelvin, e il pianeta riceve {{S|0}} watt per metro quadrato, cioè il {{fluxp|0}} per cento del valore terrestre.

L'albedo vale {{albedo|2}}, quindi l'energia assorbita per metro quadrato è ridotta a $S(1-A)/4 = ${{assorb|1}} watt per metro quadrato in media sulla superficie.

La temperatura di equilibrio corrispondente vale {{Teq|0}} kelvin, e quella effettiva {{T|0}}, perché l'effetto serra dell'anidride carbonica aggiunge {{greenhouse|1}} kelvin.

Il dislivello fra {{teff|0}} e {{Teq|0}} kelvin resta ampio, quindi una biosfera fotosintetica sarebbe termodinamicamente possibile qui. Quello che manca è l'acqua liquida alla superficie, che è un requisito chimico invece che termodinamico.

## In profondità il flusso cambia sorgente {#profondo}

Nell'ambiente profondo, quello che il modulo sulla stima ha descritto, la luce non arriva e il dislivello termico è minimo, perché il gradiente geotermico vale quattordici gradi per chilometro.

Un motore termico che lavorasse fra 0 e 16 gradi su poco più di un chilometro avrebbe un rendimento di Carnot di $1 - 273/289 = 0{,}055$, cioè il cinque per cento, e dovrebbe comunque disporre di un flusso di calore da sfruttare.

La sorgente possibile è chimica. Quando l'acqua reagisce con i minerali ferrosi delle rocce profonde, in un processo chiamato serpentinizzazione, si produce idrogeno molecolare, che è un riducente forte.

Un organismo che combinasse quell'idrogeno con un ossidante, per esempio con l'anidride carbonica disciolta, ricaverebbe energia senza luce e senza dislivelli termici.

La reazione, $4\mathrm{H_2} + \mathrm{CO_2} \rightarrow \mathrm{CH_4} + 2\mathrm{H_2O}$, libera 131 chilojoule per mole nelle condizioni standard, abbastanza per un metabolismo lento.

## Il ponte con il resto del libro {#ponte}

Il collegamento che questo modulo costruisce vale per tutti i capitoli di biologia.

La vita è un fenomeno termodinamicamente ordinario, che richiede un flusso di energia e lo degrada come qualunque altro processo spontaneo.

Quello che la distingue è il modo in cui usa quel flusso: lo impiega per costruire e mantenere una struttura informata, che si copia con variazione e viene selezionata.

Il secondo principio, quindi, vincola la vita invece di ostacolarla. Dice dove la vita può esistere, cioè dovunque ci sia un dislivello sfruttabile, e dice quanto costa.

## Domande {#esercizi}

::: esercizio La svista [base]
Perché la vita non viola il secondo principio?
>>> soluzione
Perché il principio riguarda i sistemi isolati, e un organismo scambia materia ed energia con l'ambiente. Considerando organismo e ambiente insieme, l'entropia cresce.
:::

::: esercizio Il margine [avanzato]
Calcola il bilancio entropico della sintesi di un grammo di proteina, con una diminuzione di 1,2 J/K e un calore disperso di 1,82 kJ a 310 K.
>>> soluzione
L'ambiente guadagna $1\,820/310 = 5{,}9$ joule per kelvin. Il bilancio vale $-1{,}2+5{,}9 = +4{,}7$ joule per kelvin, positivo, con un aumento quasi cinque volte maggiore della diminuzione.
:::

::: esercizio Il dislivello della radiazione [avanzato]
Perché un pianeta che riceve e cede la stessa energia ha comunque un bilancio entropico utile?
>>> soluzione
Perché l'energia arriva in pochi fotoni di alta energia, da una sorgente a quasi seimila kelvin, e riparte in molti fotoni di bassa energia, a circa duecentocinquanta kelvin. L'entropia trasportata dipende dalla temperatura, quindi quella in uscita supera di molto quella in entrata.
:::

::: esercizio La sorgente profonda [medio]
Quale fonte di energia potrebbe sostenere un metabolismo nell'ambiente profondo di questo pianeta?
>>> soluzione
Il disequilibrio chimico fra l'idrogeno prodotto dalla serpentinizzazione e un ossidante come l'anidride carbonica disciolta. La loro reazione libera 131 chilojoule per mole.
:::
