---
id: m09
titolo: Da dove viene l'equazione di Nernst
sottotitolo: Due derivazioni e il significato del coefficiente
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:cristalli
concetti: equazione di Nernst; energia di Gibbs ed elettrochimica; costante di Faraday; forza elettromotrice; potenziale standard di riduzione
fonti: W. Nernst, Die elektromotorische Wirksamkeit der Ionen, Zeitschrift für physikalische Chemie 4 (1889) 129-181; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6C; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafo 20-5; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2ª edizione, Wiley, 2001, capitolo 2; Libro della galassia, capitolo «Ossidazione, riduzione ed elettrochimica», sezione «L’equazione di Nernst»
---

## La derivazione termodinamica {#termodinamica}

La via più breve parte da due relazioni già stabilite nei pianeti precedenti.

La prima lega l'energia di Gibbs al quoziente di reazione:

$$\Delta G = \Delta G^\circ + RT\ln Q .$$

La seconda lega l'energia di Gibbs al potenziale, ed è quella che il capitolo ha introdotto:

$$\Delta G = -nFE, \qquad \Delta G^\circ = -nFE^\circ .$$

Sostituendo la seconda nella prima:

$$-nFE = -nFE^\circ + RT\ln Q ,$$

e dividendo tutto per $-nF$:

$$E = E^\circ - \frac{RT}{nF}\ln Q .$$

La derivazione occupa tre righe, e il suo contenuto fisico sta interamente nella relazione $\Delta G = -nFE$, cioè nell'identificazione del lavoro elettrico con il lavoro massimo diverso da quello di volume.

## Perché il lavoro elettrico è il lavoro massimo {#massimo}

Il passaggio merita di essere giustificato, perché è il punto in cui la termodinamica entra nell'elettrochimica.

La variazione di energia di Gibbs di un processo a temperatura e pressione costanti eguaglia, cambiata di segno, il lavoro massimo che il processo può compiere oltre a quello di espansione. Il risultato è un teorema della termodinamica, dimostrato nel pianeta della termochimica.

In una cella galvanica, il lavoro diverso da quello di volume è il lavoro elettrico: la carica $nF$ viene portata attraverso una differenza di potenziale $E$, e il lavoro vale il prodotto.

La condizione di massimo richiede che il processo sia reversibile, cioè che la corrente sia infinitesima. Questo spiega perché la forza elettromotrice si misuri a corrente nulla, con un voltmetro ad alta impedenza: a corrente finita, una parte del lavoro si dissipa nelle resistenze e nelle sovratensioni, e la tensione misurata è minore.

Il quaderno degli elettrodi riporta la conseguenza pratica: la tensione a vuoto di una cella è una grandezza termodinamica, quella sotto carico no.

## Il coefficiente {#coefficiente}

Il coefficiente $RT/(nF)$ merita attenzione, perché il suo valore numerico ricorre in tutto il capitolo.

A 298,15 kelvin, $RT/F = 8{,}314 \times 298{,}15/96\,485 = 0{,}02569$ volt. Moltiplicando per $\ln 10 = 2{,}303$ per passare ai logaritmi decimali si ottiene 0,05916 volt, che si arrotonda a 0,0592.

Il numero ha un significato fisico diretto: è la variazione di potenziale che corrisponde a un fattore dieci nel quoziente, per un elettrone scambiato. Per due elettroni vale la metà, 0,0296 volt per decade.

La dipendenza dalla temperatura è lineare: a 273 kelvin il coefficiente vale 0,0542 volt, a 323 kelvin 0,0641. Su {{pianeta}}, dove la temperatura media è di {{Tc|1}} gradi, il valore corretto vale 0,0571 volt per decade, cioè il tre e mezzo per cento in meno di quello tabulato a venticinque gradi.

Il quaderno prescrive di usare il valore corretto per la temperatura in tutte le misure di precisione, e di dichiarare la temperatura accanto a ogni potenziale riportato.

## La derivazione dalle interfacce {#interfacce}

La seconda derivazione parte dall'equilibrio all'interfaccia fra metallo e soluzione, ed è quella che Walther Nernst seguì nel 1889.

Un metallo immerso nella soluzione di un suo ione scambia atomi con essa nei due versi: atomi che si ossidano e passano in soluzione, ioni che si riducono e si depositano. All'equilibrio le due velocità si pareggiano.

Il passaggio di uno ione carico dalla soluzione al metallo richiede lavoro contro la differenza di potenziale che si è stabilita all'interfaccia, e la condizione di equilibrio richiede che il potenziale elettrochimico dello ione sia uguale nelle due fasi.

Il potenziale elettrochimico è la somma del potenziale chimico e del termine elettrico:

$$\tilde{\mu} = \mu^\circ + RT\ln a + zF\phi .$$

Imponendo l'uguaglianza nelle due fasi e risolvendo per la differenza di potenziale si ottiene l'equazione di Nernst, nella forma per la singola semireazione.

La derivazione è più laboriosa e dice qualcosa in più: mostra che il potenziale è una proprietà dell'interfaccia, determinata dall'equilibrio locale, e questo spiega perché il potenziale di un elettrodo non dipenda dalla sua area né dalla quantità di metallo.

## Che cosa la derivazione non copre {#tace}

Due limiti vanno segnati, e il modulo sui limiti li riprende.

Il primo riguarda la corrente. L'equazione descrive la condizione di equilibrio, cioè la situazione a corrente nulla. Quando la corrente scorre, l'interfaccia non è all'equilibrio e il potenziale si discosta dal valore di Nernst di una quantità chiamata sovratensione, che l'equazione non prevede.

Il secondo riguarda le coppie che non si equilibrano. Alcune semireazioni sono così lente che l'elettrodo non raggiunge mai l'equilibrio con esse, e il potenziale misurato è determinato da un'altra coppia presente in soluzione, spesso l'ossigeno disciolto. Il potenziale di un elettrodo di platino in acqua aerata vale circa 0,8 volt, ed è quello della coppia ossigeno-acqua invece di qualunque cosa si volesse misurare.

## Domande {#esercizi}

::: esercizio Il coefficiente [base]
Quanto vale il coefficiente di Nernst, in volt per decade, per una semireazione a tre elettroni a 25 gradi?
>>> soluzione
$0{,}0592/3 = 0{,}0197$ volt per decade.
:::

::: esercizio La tensione a vuoto [medio]
Perché la forza elettromotrice si misura a corrente nulla?
>>> soluzione
Perché la relazione $\Delta G = -nFE$ vale per il lavoro massimo, che richiede un processo reversibile, cioè corrente infinitesima. A corrente finita parte del lavoro si dissipa e la tensione misurata è minore di quella termodinamica.
:::

::: esercizio L'area che non conta [avanzato]
Perché il potenziale di un elettrodo non dipende dalla sua area?
>>> soluzione
Perché è determinato dall'equilibrio locale all'interfaccia fra metallo e soluzione, cioè da una condizione intensiva. L'area determina la corrente che l'elettrodo può portare, mentre il potenziale a cui si porta resta lo stesso.
:::

::: esercizio La correzione di temperatura [avanzato]
A {{Tc|1}} gradi, quanto vale il coefficiente di Nernst per un elettrone, e di quanto differisce dal valore a 25 gradi?
>>> soluzione
A {{T|1}} kelvin vale $2{,}303 \times 8{,}314 \times {{T|1}}/96\,485 = 0{,}0571$ volt per decade, cioè il 3,5 per cento in meno dei 0,0592 volt tabulati a 298 kelvin.
:::
