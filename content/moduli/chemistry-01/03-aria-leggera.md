---
id: m03
titolo: L'aria leggera e il gas che scende
sottotitolo: La densità dei gas, l'effetto della temperatura sui liquidi e l'anomalia dell'acqua, con i numeri dell'atmosfera di {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:faro, sito:stazione
concetti: densità dei gas; densità e temperatura; anomalia dell'acqua; galleggiamento e densità relativa; densità dei miscugli
fonti: P. Atkins, J. de Paula, J. Keeler, Atkins' Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo «The properties of gases»; M. Tanaka, G. Girard, R. Davis, A. Peuto, N. Bignell, Recommended table for the density of water between 0 °C and 40 °C based on recent experimental reports, Metrologia 38 (2001) 301-309; W. M. Haynes (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016, coefficienti di dilatazione dei liquidi; Libro della galassia, capitolo «Materia, proprietà e densità»
c-co2p: 100*co2
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
c-rco2: pPa*0.04401/(8.314*T)
c-rn2: pPa*0.02801/(8.314*T)
c-rearth: 101325*0.02897/(8.314*298.15)
c-ratio: 44.01/mair
c-rnight: pPa*mair/1000/(8.314*(T-15))
c-dn: (rnight/rair-1)*100
c-rhe: pPa*0.004003/(8.314*T)
c-lift: rair-rhe
c-lifte: rearth-101325*0.004003/(8.314*298.15)
c-vhe: 300/lift
c-rhot: pPa*mair/1000/(8.314*(T+80))
c-liftm: rair-rhot
c-vhot: 300/liftm
c-dv: 200*1.1e-3*10
---
## Il pallone sonda {#pallone}

Ogni mattina il registro della stazione di misura di {{colonia}} riporta il lancio di un pallone sonda, che sale portando un piccolo pacco di sensori. Il pallone è riempito di elio e sale perché l'aria lo spinge verso l'alto più di quanto il pianeta lo attiri: è il principio di Archimede applicato a un gas. Per sapere quanto elio serve occorre conoscere la densità dell'aria, e su {{pianeta}} questa densità è diversa da quella terrestre per tre ragioni: la pressione è di {{pBar|2}} bar, la temperatura media è di {{Tc|0}} gradi e l'aria contiene il {{co2p|0}}% di anidride carbonica.

Questo capitolo ricava la densità di un gas dall'equazione di stato, la applica all'atmosfera della colonia e ne trae alcune conseguenze, dal pallone sonda alle conche dove l'anidride carbonica si accumula. Passa poi ai liquidi, la cui densità cambia poco con la temperatura, e all'acqua, che fra 0 e 4 gradi si comporta al contrario degli altri liquidi.

## La densità di un gas {#gas}

Un gas a bassa pressione segue con buona approssimazione l'equazione di stato dei gas ideali,

$$pV = nRT ,$$

dove $p$ è la pressione in pascal, $V$ il volume in metri cubi, $n$ la quantità di sostanza in moli, $T$ la temperatura assoluta in kelvin e $R = 8{,}314\un{J/(mol\,K)}$ la costante dei gas. La massa del gas è $m = nM$, con $M$ la massa molare in chilogrammi per mole. Sostituendo $n = m/M$ e dividendo per il volume si ottiene

$$\rho = \frac{m}{V} = \frac{pM}{RT} .$$

L'equazione dice tre cose. A parità di temperatura e pressione la densità di un gas è proporzionale alla sua massa molare: tutti i gas ideali contengono lo stesso numero di molecole per metro cubo, e quelli con molecole più pesanti sono più densi. A temperatura fissa la densità cresce in proporzione alla pressione. A pressione fissa diminuisce in proporzione inversa alla temperatura assoluta.

Per una miscela di gas la massa molare da usare è la media delle masse molari pesata con le frazioni molari. L'aria di {{pianeta}} contiene circa il {{co2p|0}}% di anidride carbonica, con massa molare 44,01 grammi per mole; se il resto è azoto, con 28,01, la massa molare media è di {{mair|2}} grammi per mole, contro i 28,97 dell'aria terrestre. Alla pressione di {{pPa|0}} pascal e alla temperatura di {{T|1}} kelvin l'aria della colonia ha quindi una densità di

$$\rho_{\mathrm{aria}} = \frac{{{pPa|0}} \times {{mair|2}}\cdot 10^{-3}}{8{,}314 \times {{T|1}}} \approx {{rair|3}}\un{kg/m^3} .$$

L'aria terrestre al livello del mare, a 25 gradi, ne ha {{rearth|3}}. La pressione più bassa riduce la densità; la massa molare più alta la aumenta in parte. Il risultato è un'aria più leggera di quella terrestre, ma meno di quanto la sola pressione farebbe pensare.

## Il gas che scende {#scende}

Alla stessa temperatura e pressione, l'anidride carbonica pura avrebbe su {{pianeta}} una densità di {{rco2|3}} chilogrammi per metro cubo e l'azoto puro di {{rn2|3}}. Il rapporto fra la densità dell'anidride carbonica e quella dell'aria della colonia vale {{ratio|2}}. L'atmosfera libera, tuttavia, resta mescolata. Il vento e la diffusione rimescolano continuamente i gas, e la composizione resta uniforme fino a grandi quote, senza uno strato di anidride carbonica in basso e uno di azoto in alto.

La separazione avviene invece dove un gas denso viene immesso in un ambiente senza vento. Una fessura che emette anidride carbonica di origine vulcanica in una grotta, o una vasca di fermentazione in una serra chiusa, producono un gas più denso dell'aria circostante, che scorre verso il basso come un liquido invisibile e si raccoglie nelle depressioni. Sulla Terra fenomeni di questo tipo hanno causato incidenti mortali in grotte, cantine e valli vulcaniche. A {{colonia}} i coloni all'aperto respirano comunque da bombole, perché un'aria con il {{co2p|0}}% di anidride carbonica sarebbe letale; il problema riguarda gli impianti. Una presa d'aria che pesca in una conca riempita di anidride carbonica quasi pura porta quel gas dentro i locali tecnici, dove altera la composizione dell'atmosfera interna, e un sensore tarato sulla composizione media dell'aria esterna dà letture sbagliate. Le notti senza vento, che raffreddano il suolo e stabilizzano gli strati bassi, rendono questi accumuli più frequenti.

Anche la temperatura influisce sulla densità. Durante la notte la temperatura dell'aria vicino al suolo può scendere di quindici gradi; a pressione costante, la densità dell'aria fredda supera quella dell'aria a {{Tc|0}} gradi di circa il {{dn|1}}%. L'aria fredda scivola lungo i pendii e si raccoglie nelle conche, portando con sé l'anidride carbonica che vi si trova. La mattina il sole scalda il suolo, l'aria vicino a terra diventa meno densa e il rimescolamento riprende.

## Palloni a elio e ad aria calda {#palloni}

Un pallone sale se la spinta dell'aria supera il peso del gas interno, dell'involucro e del carico. Per ogni metro cubo di involucro, la massa che il pallone può sollevare è la differenza fra la densità dell'aria esterna e quella del gas interno. L'elio, con massa molare 4,003 grammi per mole, ha su {{pianeta}} una densità di circa {{rhe|3}} chilogrammi per metro cubo; ogni metro cubo di elio solleva quindi circa {{lift|3}} chilogrammi, contro i {{lifte|2}} chilogrammi al livello del mare terrestre. Per sollevare 300 chilogrammi fra involucro, cesta e strumenti servono circa {{vhe|0}} metri cubi di elio.

Un pallone ad aria calda sfrutta la stessa idea con un gas interno della stessa composizione dell'aria esterna, ma più caldo. Se il bruciatore porta l'aria dell'involucro a ottanta gradi sopra la temperatura esterna, la sua densità scende a circa {{rhot|3}} chilogrammi per metro cubo, e ogni metro cubo solleva {{liftm|3}} chilogrammi. Per 300 chilogrammi servono circa {{vhot|0}} metri cubi, molti più che con l'elio. Su {{pianeta}} un pallone ad aria calda avrebbe anche un altro problema: il bruciatore ha bisogno di ossigeno, e se l'aria ne contiene poco, come si è supposto qui trattando il resto dell'atmosfera come azoto, il comburente va portato a bordo.

## La dilatazione dei liquidi {#dilatazione}

I liquidi si dilatano con la temperatura molto meno dei gas, ma abbastanza da contare nelle misure. Il coefficiente di dilatazione volumica $\beta$ è la variazione relativa di volume per kelvin, a pressione costante:

$$\beta = \frac{1}{V}\frac{\Delta V}{\Delta T} .$$

Per l'etanolo vicino alla temperatura ambiente $\beta$ vale circa $1{,}1\cdot10^{-3}\un{K^{-1}}$, per l'acqua a 25 gradi circa $2{,}6\cdot10^{-4}$, per il mercurio $1{,}8\cdot10^{-4}$. Un fusto di 200 litri di etanolo che si scalda di dieci gradi al sole del pomeriggio aumenta il suo volume di circa {{dv|1}} litri: per questo i fusti non si riempiono mai fino all'orlo. La densità diminuisce nella stessa proporzione in cui il volume aumenta, e le tabelle delle densità dei liquidi riportano sempre la temperatura di riferimento.

Per i solidi i coefficienti sono ancora più piccoli, dell'ordine di $10^{-5}\un{K^{-1}}$ per i metalli. In una misura di densità con tre cifre significative la dilatazione del campione solido si trascura quasi sempre; quella del liquido di riferimento, invece, va considerata quando la temperatura si allontana di molti gradi da quella delle tabelle.

## L'acqua, il liquido che si comporta al contrario {#anomalia}

Raffreddandosi da {{Tc|0}} gradi l'acqua si contrae, come gli altri liquidi, e la sua densità cresce da 0,9972 a 0,99997 grammi per millilitro. Il massimo cade a 3,98 gradi. Sotto questa temperatura l'acqua si dilata di nuovo, e a zero gradi la sua densità è scesa a 0,99984. Nel congelamento il volume cresce bruscamente di circa il 9%: il ghiaccio ha una densità di 0,917 grammi per centimetro cubo e galleggia sull'acqua.

La spiegazione sta nei legami a idrogeno fra le molecole d'acqua. Nel ghiaccio ogni molecola è legata a quattro vicine disposte ai vertici di un tetraedro, in una rete aperta con molti spazi vuoti. Fondendo, la rete si rompe in parte e le molecole riempiono alcuni di quegli spazi: il liquido è più denso del solido. Nell'acqua liquida fredda sopravvivono frammenti della struttura aperta, che si disfano con il riscaldamento; due effetti opposti, la distruzione di questi frammenti e la normale dilatazione termica, si bilanciano a quasi quattro gradi.

Le conseguenze sono note anche ai coloni. Un lago che si raffredda si rimescola finché tutta l'acqua raggiunge circa quattro gradi; poi l'acqua più fredda resta in superficie e gela, e lo strato di ghiaccio isola il fondo. Un tubo pieno d'acqua che gela si rompe, perché il ghiaccio richiede più volume dell'acqua da cui si forma. Nei serbatoi delle serre di {{colonia}}, dove la temperatura non scende mai sotto lo zero, il problema non si pone; nelle condotte che attraversano le alture, durante le notti più fredde, sì.

## Domande di controllo {#controllo}

::: esercizio Una notte di calma [medio]
In una conca vicino a {{colonia}} una fessura emette anidride carbonica pura. Spiega perché il gas si raccoglie nella conca durante la notte e si disperde durante il giorno, usando la densità e la temperatura.
>>> soluzione
L'anidride carbonica ha una massa molare maggiore della media dell'aria, quindi a pari temperatura e pressione è più densa e scorre verso il basso. Di notte l'aria vicino al suolo si raffredda, diventa più densa e resta ferma, senza rimescolare il gas. Di giorno il suolo caldo scalda l'aria a contatto, che sale e innesca correnti che diluiscono l'anidride carbonica. Una risposta che invoca soltanto il peso del gas dimentica il ruolo del rimescolamento, che sulla Terra e su {{pianeta}} impedisce all'atmosfera libera di stratificarsi.
:::

::: esercizio L'elio più caro [avanzato]
Per lo stesso carico, un pallone a idrogeno richiede più o meno volume di un pallone a elio su {{pianeta}}? Di quanto, in percentuale, usando 2,016 grammi per mole per l'idrogeno?
>>> soluzione
La densità di un gas è proporzionale alla massa molare. L'idrogeno ha una densità pari a circa metà di quella dell'elio, cioè circa $0{,}053$ chilogrammi per metro cubo, e solleva per ogni metro cubo $\rho_{\mathrm{aria}} - 0{,}053 \approx 0{,}85$ chilogrammi invece di {{lift|3}}. Il volume necessario si riduce di circa il 6%. Il guadagno è piccolo perché la portanza dipende soprattutto dalla densità dell'aria esterna, molto maggiore di quella di entrambi i gas.
:::
