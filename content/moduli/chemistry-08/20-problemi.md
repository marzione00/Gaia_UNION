---
id: m20
titolo: Problemi
sottotitolo: Diciotto problemi su tre livelli, dal conteggio dei gruppi di elettroni alle forme con cinque e sei gruppi, dalla somma dei dipoli alla relazione di Coulson, fino agli spettri a microonde e ai gas delle fumarole di {{pianeta}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: gruppi di elettroni e notazione AXE; modello VSEPR; angolo del tetraedro; coppie solitarie e angoli di legame; bipiramide trigonale e ottaedro; posizioni assiali ed equatoriali; legami multipli ed elettroni spaiati; forma e polarità; somma vettoriale dei dipoli; carattere s e relazione di Coulson; misura della forma molecolare; carbonio tetraedrico e chiralità; ordini di grandezza
fonti: problemi originali scritti per questo pianeta; momenti dipolari da A. L. McClellan, Tables of Experimental Dipole Moments, W. H. Freeman, 1963; geometrie da N. N. Greenwood, A. Earnshaw, Chemistry of the Elements, 2ª edizione, Butterworth-Heinemann, 1997; Libro della galassia, capitolo «Geometria molecolare e VSEPR», esercizi
---
## I dati {#dati}

Angoli di legame: metano 109,5 gradi, ammoniaca 106,7, acqua 104,5, diossido di zolfo 119,3, acido solfidrico 92,1. Momenti dipolari, in debye: acqua 1,85, diossido di zolfo 1,63, ammoniaca 1,47, clorometano 1,89, diclorometano 1,60. Costante di Planck $6{,}626\cdot10^{-34}$ joule per secondo. Un debye vale $3{,}336\cdot10^{-30}$ coulomb per metro. Relazione di Coulson: $\cos\theta = -1/\lambda$, con carattere $s$ pari a $1/(1+\lambda)$.

## Come impostare i problemi {#impostazione}

In quasi tutti i problemi di forma il primo passo è la struttura di Lewis, e il secondo il conteggio dei gruppi attorno all'atomo centrale. Conviene scrivere sempre la notazione $\mathrm{AX}_m\mathrm{E}_n$ prima di dare un nome alla forma: costringe a contare le coppie solitarie e a separare la disposizione dei gruppi dalla forma degli atomi. Per gli ioni, la carica si aggiunge o si toglie al conto degli elettroni di valenza prima di disegnare.

Nei problemi di polarità conviene disegnare i dipoli dei legami come frecce e sommarle graficamente, controllando la simmetria: in una disposizione simmetrica con atomi esterni uguali la somma è nulla. Nei problemi con la relazione di Coulson il segno del coseno è il primo controllo: per due ibridi equivalenti l'angolo supera sempre 90 gradi, e il coseno è negativo.

Per le molecole con cinque o sei gruppi conviene ricordare dove vanno le coppie solitarie prima di disegnare: nella bipiramide trigonale nel piano equatoriale, nell'ottaedro in posizioni opposte. In caso di dubbio si contano le interazioni a 90 gradi fra coppie solitarie, poi quelle fra coppia e legame, e si sceglie la disposizione che ne ha meno. Per le molecole con più atomi centrali si applica il modello a un atomo alla volta, e la forma complessiva si ricostruisce unendo le geometrie locali.

Due controlli finali aiutano. Gli angoli fra legami vicini stanno quasi sempre fra 90 e 180 gradi; i momenti dipolari delle molecole piccole fra zero e qualche debye.

## Livello base {#base}

::: esercizio Cinque molecole [base]
Scrivi la notazione e la forma di $\mathrm{CS_2}$, $\mathrm{SiCl_4}$, $\mathrm{SO_3}$, $\mathrm{H_2Se}$ e $\mathrm{PF_3}$.
>>> soluzione
$\mathrm{CS_2}$: $\mathrm{AX_2}$, lineare. $\mathrm{SiCl_4}$: $\mathrm{AX_4}$, tetraedrica. $\mathrm{SO_3}$: $\mathrm{AX_3}$, triangolare planare. $\mathrm{H_2Se}$: $\mathrm{AX_2E_2}$, piegata. $\mathrm{PF_3}$: $\mathrm{AX_3E}$, piramidale.
:::

::: esercizio Disposizione e forma [base]
Per $\mathrm{XeF_2}$, $\mathrm{XeF_4}$ e $\mathrm{BrF_5}$ indica il numero di gruppi, la disposizione e la forma.
>>> soluzione
$\mathrm{XeF_2}$: cinque gruppi, bipiramide trigonale, lineare. $\mathrm{XeF_4}$: sei gruppi, ottaedro, quadrato planare. $\mathrm{BrF_5}$: sei gruppi, ottaedro, piramide a base quadrata.
:::

::: esercizio Polari e apolari [base]
Quali di queste molecole sono polari: $\mathrm{SiF_4}$, $\mathrm{SF_4}$, $\mathrm{CO}$, $\mathrm{CH_3F}$, $\mathrm{SO_3}$?
>>> soluzione
Polari: $\mathrm{SF_4}$, ad altalena; $\mathrm{CO}$, biatomica con atomi diversi; $\mathrm{CH_3F}$, tetraedrica con atomi esterni diversi. Apolari: $\mathrm{SiF_4}$, tetraedrica simmetrica, e $\mathrm{SO_3}$, triangolare simmetrica.
:::

::: esercizio Lo ione azoturo [base]
Lo ione azoturo, $\mathrm{N_3^-}$, ha sedici elettroni di valenza. Prevedi la sua forma.
>>> soluzione
Come l'anidride carbonica, con cui è isoelettronico: l'azoto centrale ha due atomi legati con legami doppi e nessuna coppia solitaria, due gruppi, ione lineare.
:::

::: esercizio Un'altra coppia di vertici [base]
Verifica con il prodotto scalare che anche le direzioni $(1,1,1)$ e $(-1,1,-1)$ formano l'angolo del tetraedro.
>>> soluzione
$(1,1,1)\cdot(-1,1,-1) = -1 + 1 - 1 = -1$; diviso per $\sqrt3\sqrt3 = 3$, dà $\cos\theta = -1/3$, cioè 109,5 gradi.
:::

::: esercizio La distanza fra due idrogeni [base]
Nel metano il legame fra carbonio e idrogeno è lungo 109 picometri. Quanto distano fra loro due atomi di idrogeno?
>>> soluzione
$2 \times 109 \times \sin(109{,}5^\circ/2) \approx 2 \times 109 \times 0{,}816 \approx 178$ picometri.
:::

## Livello medio {#medio}

::: esercizio Il dipolo del legame nel diossido di zolfo [medio]
Con un momento di 1,63 debye e un angolo di 119,3 gradi, calcola il dipolo di ciascun legame fra zolfo e ossigeno nel modello additivo.
>>> soluzione
$\mu_{\mathrm{SO}} = 1{,}63/(2\cos 59{,}65^\circ) \approx 1{,}63/1{,}011 \approx 1{,}61$ debye.
:::

::: esercizio Un angolo dal carattere s [medio]
Due ibridi equivalenti hanno $\lambda = 4{,}5$. Quale angolo formano, e quale carattere $s$ hanno?
>>> soluzione
$\cos\theta = -1/4{,}5 \approx -0{,}222$, cioè $\theta \approx 102{,}8$ gradi; carattere $s$ pari a $1/5{,}5 \approx 18$ per cento.
:::

::: esercizio Le coppie del tetrafluoruro di xeno [medio]
Nel tetrafluoruro di xeno le due coppie solitarie potrebbero stare a 90 o a 180 gradi fra loro. Conta per ciascuna scelta le interazioni a 90 gradi fra coppie solitarie e fra coppia e legame, e scegli.
>>> soluzione
A 180 gradi: nessuna interazione fra coppie, otto fra coppia e legame. A 90 gradi: una fra coppie, sei fra coppia e legame. Prevale l'assenza dell'interazione fra coppie, la più forte: le coppie stanno opposte, e la molecola è quadrata planare.
:::

::: esercizio Dall'angolo al nome [medio]
Lo ione $\mathrm{ClF_2^-}$ ha ventidue elettroni di valenza. Prevedi forma e angolo.
>>> soluzione
Il cloro ha due atomi legati e tre coppie solitarie: cinque gruppi, $\mathrm{AX_2E_3}$, con le coppie nel piano equatoriale. Lo ione è lineare, con angolo di 180 gradi.
:::

::: esercizio La riga del solfuro di carbonile [medio]
Le righe di rotazione del solfuro di carbonile sono separate da 12,163 gigahertz. Ricava la costante rotazionale e il momento d'inerzia.
>>> soluzione
La spaziatura vale $2B$, quindi $B \approx 6{,}082$ gigahertz. $I = h/(8\pi^2 B) = 6{,}626\cdot10^{-34}/(8 \times 9{,}87 \times 6{,}082\cdot10^9) \approx 1{,}38\cdot10^{-45}$ chilogrammi per metro quadrato.
:::

::: esercizio Vibrazioni dei gas [medio]
Quanti modi di vibrazione hanno l'ammoniaca, il metano e l'acetilene?
>>> soluzione
Ammoniaca, piramidale con quattro atomi: $12 - 6 = 6$. Metano, cinque atomi: $15 - 6 = 9$. Acetilene, lineare con quattro atomi: $12 - 5 = 7$.
:::

::: esercizio L'etilene e l'etano [medio]
Descrivi la geometria attorno a ciascun atomo di carbonio nell'etano, nell'etilene e nell'acetilene, e indica in quali delle tre molecole tutti gli atomi stanno in un piano.
>>> soluzione
Etano: quattro gruppi su ogni carbonio, tetraedrico; gli atomi non stanno in un piano. Etilene: tre gruppi, triangolare planare, e il legame pi greco blocca la rotazione: tutti e sei gli atomi stanno nello stesso piano. Acetilene: due gruppi, lineare; i quattro atomi sono allineati, e quindi anche complanari.
:::

::: esercizio Un elettrone in più [medio]
Il diossido di cloro, $\mathrm{ClO_2}$, ha diciannove elettroni di valenza, uno spaiato. Lo ione clorito, $\mathrm{ClO_2^-}$, ne ha venti. Quale dei due ha l'angolo più piccolo, e perché?
>>> soluzione
Nello ione clorito il cloro ha due atomi legati e due coppie solitarie, quattro gruppi, e la molecola è piegata con un angolo vicino a 110 gradi. Nel diossido di cloro una delle due coppie è sostituita da un elettrone spaiato, che respinge meno, e l'angolo si apre, a circa 117 gradi. Lo ione clorito ha l'angolo più piccolo.
:::

## Livello avanzato {#avanzato}

::: esercizio L'additività dei dipoli [avanzato]
Se il momento del clorometano, 1,89 debye, fosse il contributo di un gruppo C–Cl rispetto a un C–H, il modello additivo prevederebbe per il diclorometano un momento pari a $2 \times 1{,}89 \cos(109{,}5^\circ/2)$. Calcolalo e confrontalo con il valore misurato. Che cosa indica la differenza?
>>> soluzione
$2 \times 1{,}89 \times 0{,}577 \approx 2{,}18$ debye, contro 1,60 misurati. Il modello additivo sovrastima: il secondo atomo di cloro modifica la distribuzione degli elettroni del primo, e i dipoli di legame non restano indipendenti.
:::

::: esercizio Quante forme speculari [avanzato]
Una molecola ha due atomi di carbonio, ciascuno legato a quattro gruppi diversi, e nessun piano di simmetria. Quante forme diverse nello spazio può avere al massimo?
>>> soluzione
Ogni carbonio può avere due disposizioni speculari, e le due scelte sono indipendenti: al massimo $2^2 = 4$ forme, cioè due coppie di immagini speculari.
:::

::: esercizio Il carattere s delle coppie [avanzato]
Nell'acqua ciascun ibrido di legame ha il 20 per cento di carattere $s$. Se le due coppie solitarie fossero equivalenti, quale carattere $s$ avrebbe ciascuna, e quale angolo formerebbero fra loro secondo la relazione di Coulson?
>>> soluzione
Restano 60 punti percentuali, 30 per ciascuna coppia: $1/(1+\lambda) = 0{,}30$ dà $\lambda \approx 2{,}33$, e $\cos\theta = -0{,}43$, cioè un angolo di circa 115 gradi fra le due coppie.
:::

::: esercizio Il destino del pennacchio [avanzato]
Ordina per solubilità in acqua i gas $\mathrm{SO_2}$, $\mathrm{H_2S}$ e $\mathrm{CO_2}$, sapendo che le costanti di Henry valgono circa 1,2, 0,10 e 0,034 moli per litro e per bar, e collega l'ordine alla forma e alla polarità delle molecole.
>>> soluzione
$\mathrm{SO_2} > \mathrm{H_2S} > \mathrm{CO_2}$. Il diossido di zolfo è piegato e il più polare, 1,63 debye; l'acido solfidrico è piegato ma poco polare, 0,97 debye; l'anidride carbonica è lineare e apolare.
:::
