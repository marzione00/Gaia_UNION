---
id: m18
titolo: Problemi di onde su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla lunghezza d'onda di un diapason alla velocità di gruppo delle onde fra i lastroni, passando per le corde tese dai pesi, la potenza di un'onda, le armoniche, i tubi, i decibel, l'impedenza, il Doppler, il cono di Mach, i battimenti e il campionamento
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: lunghezza d'onda, frequenza e velocità; velocità su una corda; energia e potenza di un'onda; onde stazionarie e modi normali; velocità del suono; intensità e livello sonoro; colonne d'aria e armoniche; effetto Doppler; onde d'urto e numero di Mach; impedenza; sovrapposizione e interferenza; dispersione, velocità di fase e di gruppo; analisi di Fourier e campionamento
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-p1: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/256
c-p2t: 5*g
c-p2v: sqrt(5*g/0.002)
c-p3: 0.5*0.05*(2*pi*5)^2*0.02^2*sqrt(80/0.05)
c-p4: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(4*0.8)
c-p6: 10*log10(0.01/(4*pi*25)/1e-12)
c-p7: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-p8: 400*sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))-30)
c-p9: asin(sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/700)*180/pi
c-p13: sqrt(g*25/(2*pi))
c-p13g: sqrt(g*25/(2*pi))/2
c-p14: 100*(sqrt(1.35*8.314*(T+10)/(co2*0.044+(1-co2)*0.028))/sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))-1)
---
## I dati {#dati}

I problemi usano i dati del pianeta: gravità {{g|2}} m/s², aria a {{pBar|3}} bar e {{Tc|0}} °C, con una densità di circa {{ra|3}} kg/m³ e una velocità del suono di circa {{cs|0}} m/s. Dentro i blocchi pressurizzati il suono viaggia a 343 m/s. Dove serve, il rapporto dei calori specifici dell'aria del pianeta vale 1,35.

## Come verificare un risultato {#verifica}

Tre controlli aiutano a evitare gli errori più comuni. Il mezzo: la velocità di un'onda appartiene al mezzo, e un problema sul suono all'aperto e uno sul suono al chiuso hanno velocità diverse. La sorgente: la frequenza appartiene alla sorgente, e resta la stessa da un mezzo all'altro. I decibel: si sommano soltanto quando si moltiplicano le intensità, e due sorgenti uguali producono tre decibel in più, mai il doppio dei decibel.

## Livello base {#base}

::: esercizio Il diapason all'aperto [base]
Un diapason vibra a 256 Hz. Quanto è lunga la sua onda nell'aria del pianeta?
>>> soluzione
$\lambda = c/f \approx {{p1|2}}$ m.
:::

::: esercizio La corda tesa da un peso [base]
Una corda di 2 grammi per metro regge un peso di 5 kg appeso a una carrucola. Quanto vale la tensione, e con quale velocità vi corrono le onde?
>>> soluzione
$T = mg \approx {{p2t|1}}$ N; $v = \sqrt{T/\mu} \approx {{p2v|0}}$ m/s.
:::

::: esercizio La potenza di un'onda [base]
Una corda di 50 g/m, tesa con 80 N, trasporta un'onda armonica di 5 Hz e 2 cm di ampiezza. Quale potenza media trasporta?
>>> soluzione
$\bar P = \tfrac12\mu\omega^2A^2v$, con $v = \sqrt{80/0{,}05} = 40$ m/s: circa {{p3|2}} W.
:::

::: esercizio La bottiglia all'aperto [base]
Una bottiglia, assimilabile a un tubo chiuso a un'estremità, ha una colonna d'aria di 80 cm. Quale nota fondamentale produce all'aperto, sul pianeta?
>>> soluzione
$f_1 = c/(4L) \approx {{p4|0}}$ Hz.
:::

::: esercizio I decibel di due motori [base]
Un motore produce 70 dB. Quanti decibel producono due motori uguali accesi insieme?
>>> soluzione
L'intensità raddoppia, e il livello cresce di $10\log_{10}2 \approx 3$ dB: circa 73 dB.
:::

## Livello medio {#medio}

::: esercizio Un altoparlante a cinque metri [medio]
Un altoparlante emette una potenza sonora di 10 mW in tutte le direzioni. Quale livello si misura a 5 metri, trascurando l'assorbimento?
>>> soluzione
$I = P/(4\pi r^2)$ e $L = 10\log_{10}(I/I_0) \approx {{p6|0}}$ dB.
:::

::: esercizio L'impedenza dell'aria [medio]
Calcola l'impedenza acustica dell'aria del pianeta e confrontala con quella terrestre, circa 413 kg/(m² s).
>>> soluzione
$Z = \rho c \approx {{p7|1}}$ kg/(m² s), circa undici volte meno.
:::

::: esercizio Il cicalino del rover [medio]
Un rover che emette un tono di 400 Hz si avvicina a 30 m/s a un microfono fermo all'aperto. Quale frequenza registra il microfono?
>>> soluzione
$f' = fc/(c - v_s) \approx {{p8|0}}$ Hz.
:::

::: esercizio Il cono del velivolo [medio]
Un velivolo vola a 700 m/s nell'aria del pianeta. Quale numero di Mach ha, e qual è il semiangolo del suo cono d'urto?
>>> soluzione
Il numero di Mach vale circa $700/{{cs|0}} \approx 2{,}7$, e il semiangolo $\arcsin(1/M) \approx {{p9|0}}$ gradi.
:::

::: esercizio I battimenti [medio]
Due corde vibrano a 196 e a 199 Hz. Quanti battimenti al secondo si sentono? Che cosa deve fare la liutaia per accordarle?
>>> soluzione
Tre battimenti al secondo. Deve cambiare la tensione di una delle due corde finché i battimenti rallentano fino a sparire.
:::

## Livello avanzato {#avanzato}

::: esercizio La tensione dal suono [avanzato]
Una corda d'acciaio lunga 30 cm, di 4,5 g/m, viene tesa con 9000 N. Calcola la sua frequenza fondamentale e commenta il risultato.
>>> soluzione
$f_1 = \tfrac{1}{2L}\sqrt{T/\mu}$, con $v = \sqrt{9000/0{,}0045} \approx 1414$ m/s: $f_1 = v/(2L) \approx 2360$ Hz, una nota molto acuta. Ma 9000 N supera di molto la resistenza di una corda così sottile, che si spezzerebbe: per note acute si usano corde corte, più che tensioni estreme.
:::

::: esercizio Il nodo e il ventre [avanzato]
In un'onda stazionaria su una corda, la distanza fra un nodo e il ventre successivo vale 12 cm. Quanto vale la lunghezza d'onda delle onde che la compongono?
>>> soluzione
Fra un nodo e un ventre c'è un quarto di lunghezza d'onda: $\lambda = 48$ cm.
:::

::: esercizio Le onde fra i lastroni [avanzato]
Un'onda di gravità lunga 25 m si propaga in acqua profonda fra i lastroni di banchisa. Calcola la velocità di fase e quella di gruppo, sul pianeta.
>>> soluzione
$c = \sqrt{g\lambda/(2\pi)} \approx {{p13|2}}$ m/s; la velocità di gruppo è la metà, circa {{p13g|2}} m/s.
:::

::: esercizio Il pomeriggio più caldo [avanzato]
Di quanto per cento cresce la velocità del suono all'aperto se la temperatura sale di 10 gradi?
>>> soluzione
La velocità è proporzionale alla radice della temperatura assoluta: circa il {{p14|1}} per cento.
:::

::: esercizio Il campionamento dei geofoni [avanzato]
I geofoni di una stazione sismica campionano a 200 Hz. Fino a quale frequenza registrano correttamente? Che cosa accade a una vibrazione di 130 Hz che arriva senza filtro?
>>> soluzione
Fino a 100 Hz. La vibrazione di 130 Hz comparirebbe nei dati come una vibrazione falsa di $200 - 130 = 70$ Hz.
:::
