---
id: m20
titolo: Problemi sulle biofirme
sottotitolo: Bilanci, tempi di vita, disequilibri e probabilità
tipo: problemi
livello: applica
minuti: 65
luogo: sito:relitto
concetti: bilancio stazionario; tempo di vita; energia di Gibbs disponibile; teorema di Bayes; rapporto di verosimiglianza
fonti: quaderno dei bacini di {{colonia}}, raccolta di problemi; Libro della galassia, capitolo «Biofirme e falsi positivi», sezione Esercizi
c-gr: g/9.81
c-albp: 100*albedo
c-co2p: 100*co2
---

Il relitto del primo mezzo da trasporto, lasciato sul bordo del cratere come deposito, ospita le sessioni di esercizio del programma.

## I dati {#dati}

| Grandezza | Valore |
|---|---|
| metano terrestre | 1,95 parti per milione, tempo di vita 9,1 anni |
| protossido di azoto terrestre | 0,339 parti per milione, tempo di vita 116 anni |
| massa dell'atmosfera terrestre | $5{,}1\times10^{18}$ chilogrammi |
| massa molare del metano | 16 grammi per mole |
| massa molare media dell'aria terrestre | 29 grammi per mole |

Le cinque righe servono nei problemi sul caso terrestre.

| Grandezza di {{pianeta}} | Valore |
|---|---|
| pressione al suolo | {{pBar|4}} bar |
| gravità | {{g|2}} metri al secondo quadrato |
| raggio | {{R|0}} chilometri |
| massa molare media | 41,8 grammi per mole |
| metano | 12 parti per milione, tempo di vita 240 anni |
| monossido di carbonio | 0,9 parti per milione |

Le sei righe servono nei problemi sul caso locale.

## Avvertenze {#avvertenze}

Le soluzioni di questa raccolta si arrestano a due cifre significative. Le abbondanze si intendono come frazioni molari. Nei problemi sulle probabilità si usa la forma del teorema di Bayes in rapporti, cioè il rapporto a posteriori uguale al rapporto a priori moltiplicato per il rapporto di verosimiglianza.

## Come impostare i problemi {#impostazione}

I problemi di questa sezione appartengono a tre famiglie. La prima riguarda il bilancio dei gas, e si risolve con una relazione sola, cioè il flusso uguale al rapporto fra abbondanza e tempo di vita. L'errore più frequente consiste nel confondere le unità: l'abbondanza è una frazione molare, il flusso si esprime in frazione molare all'anno, e la conversione in massa richiede di moltiplicare per il numero di moli dell'atmosfera e per la massa molare del gas. Il controllo consiste nel verificare che il flusso in massa risulti dell'ordine di decine o centinaia di milioni di tonnellate all'anno, valori tipici per un gas biologico su un pianeta roccioso.

La seconda famiglia riguarda le masse atmosferiche, e si risolve con la massa per unità di area, cioè il rapporto fra pressione e gravità, moltiplicata per la superficie del pianeta. Il controllo consiste nel confrontare il risultato con la massa dell'atmosfera terrestre, cinque per dieci alla diciotto chilogrammi: un'atmosfera di 0,32 bar su un pianeta leggermente più grande deve risultarne una frazione.

La terza famiglia riguarda le probabilità, e si risolve con il teorema di Bayes in forma di rapporti. Il passaggio da probabilità a rapporto e ritorno è la fonte principale di errori: il rapporto è la probabilità divisa per il suo complemento, e la probabilità è il rapporto diviso per il rapporto più uno. Il controllo consiste nel verificare che le probabilità restino comprese fra zero e uno e che un rapporto di verosimiglianza unitario lasci la probabilità invariata.

| Famiglia | Relazione principale | Controllo |
|---|---|---|
| bilancio dei gas | flusso uguale ad abbondanza diviso tempo di vita | flusso in massa dell'ordine atteso |
| masse atmosferiche | pressione diviso gravità per la superficie | confronto con la massa terrestre |
| probabilità | teorema di Bayes in rapporti | probabilità fra zero e uno |

Una raccomandazione vale per tutte e tre: le abbondanze si esprimono in parti per milione e i tempi di vita in anni, e conviene mantenere quelle unità fino alla fine, convertendo in massa soltanto nell'ultimo passaggio.

## Problemi {#esercizi}

::: esercizio Il flusso terrestre [base]
Calcola il flusso necessario a mantenere il metano terrestre, in parti per milione all'anno.
>>> soluzione
$F=c/\tau=1{,}95/9{,}1=0{,}21$ parti per milione all'anno.
:::

::: esercizio Il flusso locale [base]
Calcola il flusso necessario a mantenere il metano di {{pianeta}}.
>>> soluzione
$F=12/240=0{,}050$ parti per milione all'anno, cioè quattro volte meno del valore terrestre.
:::

::: esercizio Il protossido di azoto [base]
Calcola il flusso necessario per il protossido di azoto terrestre, in parti per miliardo all'anno.
>>> soluzione
$F=0{,}339/116=0{,}0029$ parti per milione all'anno, cioè 2,9 parti per miliardo all'anno.
:::

::: esercizio Il tempo di risposta [base]
Dopo quanto tempo l'abbondanza raggiunge il novanta per cento del valore stazionario, per il metano locale?
>>> soluzione
$\tau\ln 10=240\cdot 2{,}30=552$ anni.
:::

::: esercizio La massa dell'atmosfera locale [medio]
Calcola la massa dell'atmosfera di {{pianeta}}.
>>> soluzione
La massa per unità di area vale $p/g=32\,137/10{,}72=2\,998$ chilogrammi al metro quadrato; moltiplicando per la superficie $4\pi R^2=6{,}09\times10^{14}$ metri quadrati si ottengono $1{,}83\times10^{18}$ chilogrammi.
:::

::: esercizio La massa di metano [medio]
Calcola la massa di metano presente nell'atmosfera di {{pianeta}}.
>>> soluzione
Le moli di atmosfera valgono $1{,}83\times10^{18}/0{,}0418=4{,}37\times10^{19}$; dodici parti per milione danno $5{,}24\times10^{14}$ moli, cioè $8{,}4\times10^{12}$ chilogrammi, pari a 8 400 milioni di tonnellate.
:::

::: esercizio Il flusso in massa [medio]
Converti il flusso locale in milioni di tonnellate all'anno.
>>> soluzione
Dividendo la massa di metano per il tempo di vita si ottengono $8{,}4\times10^{12}/240=3{,}5\times10^{10}$ chilogrammi all'anno, cioè circa 35 milioni di tonnellate.
:::

::: esercizio Il confronto dei flussi [medio]
Quante volte il flusso terrestre supera quello locale, in massa?
>>> soluzione
Circa diciotto volte: seicento milioni di tonnellate all'anno contro trentaquattro, malgrado l'abbondanza locale sia sei volte maggiore.
:::

::: esercizio Il disequilibrio del metano terrestre [medio]
Stima il contributo della coppia metano e ossigeno al disequilibrio terrestre, per mole di atmosfera.
>>> soluzione
L'energia liberata vale circa 818 kilojoule per mole di metano, e il metano è presente a due parti per milione: il contributo vale $818\,000\cdot 2\times10^{-6}=1{,}6$ joule per mole di atmosfera.
:::

::: esercizio Un indizio singolo [avanzato]
Partendo da una probabilità a priori dell'uno per cento, a quanto sale con un indizio di rapporto di verosimiglianza dieci?
>>> soluzione
Il rapporto a priori vale $0{,}01/0{,}99=0{,}0101$; moltiplicato per dieci dà 0,101, da cui una probabilità di $0{,}101/1{,}101=0{,}092$, cioè circa il nove per cento.
:::

::: esercizio Due indizi indipendenti [avanzato]
Ripeti il calcolo con due indizi indipendenti di rapporto dieci ciascuno.
>>> soluzione
I rapporti si moltiplicano, quindi il rapporto complessivo vale cento: $0{,}0101\cdot 100=1{,}01$, da cui una probabilità di $1{,}01/2{,}01=0{,}50$, cioè circa il cinquanta per cento.
:::

::: esercizio Quanti indizi servono [avanzato]
Quanti indizi indipendenti di rapporto dieci servono per raggiungere il novanta per cento, partendo dall'uno per cento?
>>> soluzione
Serve un rapporto a posteriori di $0{,}9/0{,}1=9$, quindi un rapporto di verosimiglianza complessivo di $9/0{,}0101=891$: tre indizi danno mille, quindi bastano tre, che portano la probabilità al novantuno per cento.
:::

::: esercizio Il consumo del monossido di carbonio [avanzato]
Se la produzione fotochimica di monossido di carbonio vale 0,15 parti per milione all'anno e l'abbondanza è 0,9, quale tempo di vita ne segue, e che cosa implica?
>>> soluzione
$\tau=c/F=0{,}9/0{,}15=6$ anni. Il tempo di vita puramente chimico stimato supera i trecento anni, quindi il valore dedotto è oltre cinquanta volte minore: la distruzione avviene per una via che la chimica atmosferica non fornisce, e le misure sui sedimenti la attribuiscono al consumo microbico. L'abbondanza bassa di un gas prodotto in continuo costituisce quindi un indizio favorevole alla vita, al contrario di quanto l'intuizione suggerirebbe.
:::

## Fonti {#fonti}

Quaderno dei bacini di {{colonia}}, raccolta di problemi. Libro della galassia, capitolo «Biofirme e falsi positivi», sezione Esercizi.
