---
id: m07
titolo: Perché l'idrogeno si vede poco
sottotitolo: Dimostrazione all'osservatorio sulla collina, dove la legge di Boltzmann e l'equazione di Saha spiegano perché le righe dell'idrogeno, l'elemento più abbondante di ogni stella, sono deboli nel Sole, più marcate nella stella del pianeta e massime nelle stelle bianche di diecimila gradi
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: righe delle stelle e temperatura; livelli dell'atomo di idrogeno; serie spettrali e formula di Rydberg
fonti: Libro della galassia, capitolo «Onde di materia, atomi e righe spettrali», paragrafi «L'atomo di idrogeno», «Le serie spettrali» e «Le righe delle stelle»
c-kt: 8.617e-5*teff
c-r8: 4*exp(-10.2/kt)*1e8
c-rs9: 4*exp(-10.2/(8.617e-5*5772))*1e9
c-q: r8*10/rs9
---
## Un paradosso nello spettro {#paradosso}

L'osservatorio di Duto è una rovina più antica di quello di Elne, su una collina interna, con un telescopio senza cupola e una biblioteca di lastre spettrali lasciata dalla prima spedizione. Lavinia Corbetta vi ha portato Tobia Merlini per mostrargli tre spettri messi uno accanto all'altro: quello del Sole, copiato da un atlante terrestre, quello della stella del pianeta, una stella di tipo F con una temperatura superficiale di circa {{teff|0}} kelvin, e quello di una stella bianca molto più calda, di circa diecimila kelvin. Nel Sole le righe dell'idrogeno sono sottili; nella stella del pianeta più marcate; nella stella bianca enormi, le più forti di tutto lo spettro.

Tobia ne conclude che la stella bianca è fatta soprattutto d'idrogeno e il Sole quasi per niente. Lavinia gli fa notare che il Sole è fatto in massa per tre quarti d'idrogeno, come quasi tutte le stelle. L'intensità di una riga deve dipendere da altro, e la dimostrazione di oggi dice da che cosa.

## Da dove parte il salto {#livello}

Le righe di Balmer, quelle visibili dell'idrogeno, nascono in assorbimento quando un atomo che si trova nel secondo livello, $n=2$, assorbe un fotone e sale a un livello più alto. Un atomo nello stato fondamentale, $n=1$, può assorbire soltanto fotoni ultravioletti della serie di Lyman. Per avere righe di Balmer servono quindi atomi già eccitati nel livello $n=2$, che sta 10,2 elettronvolt sopra lo stato fondamentale.

## La legge di Boltzmann {#boltzmann}

In un gas in equilibrio termico alla temperatura $T$, gli urti distribuiscono gli atomi fra i livelli secondo la legge di Boltzmann. Il rapporto fra il numero di atomi nel livello $n=2$ e nel livello $n=1$ vale

$$\frac{N_2}{N_1}=\frac{g_2}{g_1}\,e^{-\Delta E/kT},$$

dove $\Delta E=10{,}2$ eV e $g_n=2n^2$ è il numero di stati del livello $n$: il fattore $g_2/g_1$ vale quindi 4. L'esponenziale è piccolissimo finché $kT$ è molto minore di 10,2 elettronvolt.

Lavinia fa i conti con Tobia. Per il Sole, a 5772 kelvin, $kT$ vale circa 0,50 elettronvolt, e il rapporto circa $5\times10^{-9}$: cinque atomi su un miliardo pronti ad assorbire. Per la stella del pianeta $kT$ vale circa {{kt|3}} elettronvolt, e il rapporto circa {{r8|1}} su cento milioni, quasi {{q|0}} volte quello solare. Per la stella bianca a diecimila kelvin, con $kT$ di 0,86 elettronvolt, il rapporto sale a circa $3\times10^{-5}$, seimila volte quello del Sole. La legge di Boltzmann spiega perché le righe crescono con la temperatura.

## L'equazione di Saha {#saha}

Ma salendo ancora la tendenza si inverte: nelle stelle più calde di quelle bianche le righe dell'idrogeno tornano deboli. La ragione è la ionizzazione. Un atomo d'idrogeno ionizzato ha perso il suo elettrone e non può più assorbire alcuna riga. La frazione di atomi ionizzati fu calcolata nel 1920 dal fisico indiano Meghnad Saha, con un'equazione che, come quella di Boltzmann, contiene un esponenziale dell'energia divisa per $kT$, questa volta con i 13,6 elettronvolt della ionizzazione, moltiplicato per un fattore che cresce con la temperatura e diminuisce con la pressione degli elettroni:

$$\frac{N_{\rm ion}}{N_{\rm neutro}}\propto\frac{T^{3/2}}{P_e}\,e^{-13{,}6\ {\rm eV}/kT}.$$

Il fattore $T^{3/2}$ conta il numero di stati disponibili per l'elettrone liberato, che nel gas rarefatto di un'atmosfera stellare sono moltissimi. Per questo l'idrogeno si ionizza a temperature molto più basse di quelle che l'esponenziale da solo farebbe pensare: in un'atmosfera stellare tipica, con una pressione elettronica di una ventina di pascal, la frazione ionizzata cresce rapidamente oltre i novemila kelvin.

## La curva con un massimo {#massimo}

La frazione di tutto l'idrogeno che si trova nel livello $n=2$, pronta per le righe di Balmer, è il prodotto di due fattori: la frazione di atomi neutri, che cala con la temperatura per la ionizzazione, e la frazione dei neutri nel livello $n=2$, che cresce con la temperatura per la legge di Boltzmann. Un fattore che sale e uno che scende danno un prodotto con un massimo. Il calcolo completo lo pone vicino a 9900 kelvin, la temperatura delle stelle di tipo A come Vega e Sirio, che hanno infatti le righe di Balmer più intense del cielo. Anche nel massimo, meno di un atomo d'idrogeno su centomila si trova nel livello giusto.

La stella del pianeta sta sul ramo crescente della curva: abbastanza calda da avere più atomi eccitati del Sole, troppo fredda per ionizzarne molti. Le sue righe di Balmer sono quindi più marcate di quelle solari, come Tobia ha visto nello spettroscopio.

## Che cosa cambia nel leggere le stelle {#lettura}

La dimostrazione cambia il modo di leggere uno spettro. L'intensità di una riga dice prima di tutto la temperatura dell'atmosfera della stella, che decide quanti atomi si trovano nel livello di partenza e quanti sono ionizzati, e soltanto dopo, corretta per la temperatura, l'abbondanza dell'elemento. Fu applicando l'equazione di Saha agli spettri delle stelle che, negli anni Venti del Novecento, gli astronomi scoprirono che le stelle sono fatte quasi tutte d'idrogeno e d'elio. Tobia annota la lezione: una riga debole può venire da un elemento abbondante in una stella della temperatura sbagliata.

## Giganti e nane {#giganti}

Lavinia aggiunge un dettaglio che rende la legge di Saha ancora più utile. A parità di temperatura, un gas più rarefatto si ionizza di più, perché gli elettroni liberi, più radi, ricatturano gli ioni meno spesso. Le giganti e le supergiganti hanno atmosfere enormi e rarefatte, con una gravità superficiale da centinaia a decine di migliaia di volte minore di quella del Sole; le stelle della sequenza principale, come il Sole e la stella di {{colonia}}, hanno atmosfere compatte e più dense. Due stelle con la stessa temperatura mostrano quindi spettri diversi: nella gigante le righe degli ioni, come quella dello stronzio ionizzato a 407,7 nanometri, sono più intense, e le righe in generale più strette, perché la bassa pressione riduce l'allargamento dovuto agli urti.

Nel 1943 William Morgan, Philip Keenan ed Edith Kellman pubblicarono un atlante di spettri che affiancava alla classe spettrale una classe di luminosità, scritta con un numero romano: I per le supergiganti, III per le giganti, V per le stelle della sequenza principale. La stella del pianeta è catalogata come F8 V, una stella di sequenza principale un po' più calda del Sole. Tobia conclude che uno spettro, letto con le due leggi, dà due numeri, la temperatura e la gravità superficiale, e che da questi due numeri, con un modello della struttura delle stelle, si risale alla grandezza e alla luminosità della stella anche quando la sua distanza è sconosciuta.

## Domande di controllo {#controllo}

::: esercizio L'energia termica della stella [base]
Quanto vale $kT$, in elettronvolt, alla temperatura superficiale della stella del pianeta, {{teff|0}} K? Si usi $k=8{,}617\times10^{-5}$ eV/K.
>>> soluzione
$kT\approx8{,}617\times10^{-5}\times{{teff|0}}\approx{{kt|3}}$ eV.
:::

::: esercizio Gli atomi pronti [medio]
Con $\Delta E=10{,}2$ eV e $g_2/g_1=4$, quanto vale $N_2/N_1$ nell'atmosfera della stella del pianeta?
>>> soluzione
$4\,e^{-10{,}2/{{kt|3}}}$, circa {{r8|1}} su cento milioni.
:::

::: esercizio Il confronto con il Sole [avanzato]
Nel Sole, a 5772 K, $N_2/N_1$ vale circa {{rs9|1}} su un miliardo. Quante volte più atomi pronti per le righe di Balmer ha, in proporzione, la stella del pianeta? Perché il confronto vale soltanto finché la ionizzazione resta piccola?
>>> soluzione
Circa {{q|1}} volte. Il rapporto confronta i neutri nei due livelli; se una frazione importante dell'idrogeno fosse ionizzata, andrebbe moltiplicato per la frazione di atomi neutri, che l'equazione di Saha dà più piccola nella stella più calda.
:::
