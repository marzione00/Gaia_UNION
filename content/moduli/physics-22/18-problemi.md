---
id: m18
titolo: Problemi di potenziale ed energia elettrica su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dall'elettrone accelerato al condensatore della membrana, passando per il campo fra due piastre, il potenziale di due cariche, i condensatori in serie e in parallelo, il gradiente di un potenziale, la sfera nell'aria densa, il dielettrico inserito con e senza generatore e la capacità del pianeta
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: lavoro del campo e forza conservativa; energia potenziale elettrica; potenziale e differenza di potenziale; potenziale di cariche puntiformi; campo come gradiente del potenziale; elettronvolt; capacità; condensatore piano; condensatori in serie e in parallelo; energia del condensatore; densità di energia del campo elettrico; dielettrici e costante dielettrica; rigidità dielettrica e scarica nei gas
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-pc: 4*pi*8.854e-12*R*1000*1e3
c-pq: 4*pi*8.854e-12*R*1000*1e6
c-pn: 1e4*g*80/(0.5*3000*2.7^2)
---
## I dati {#dati}

I problemi usano $k = 8{,}99 \times 10^9$ N·m²/C², $\varepsilon_0 = 8{,}854 \times 10^{-12}$ F/m, $e = 1{,}602 \times 10^{-19}$ C e $m_e = 9{,}109 \times 10^{-31}$ kg. Il pianeta ha un raggio di {{R|0}} km e una gravità di {{g|2}} m/s²; la sua aria, in campo uniforme, si rompe intorno a 19 MV/m per distanze di qualche centimetro.

## Come verificare un risultato {#verifica}

Ogni risultato merita un controllo prima di essere scritto in bella copia. Il segno: una carica negativa che sale di potenziale perde energia potenziale. Le unità: microfarad, nanofarad e kilovolt vanno convertiti prima di moltiplicare, e un'energia in elettronvolt si trasforma in joule moltiplicando per la carica elementare. Le disuguaglianze: la capacità di condensatori in serie è minore della più piccola, quella in parallelo maggiore della più grande. I quadrati: raddoppiando la tensione di un condensatore la sua energia quadruplica.

## Livello base {#base}

::: esercizio L'elettrone del tubo [base]
Un elettrone parte da fermo e attraversa una differenza di potenziale di 25 kV. Quale energia cinetica acquista, in elettronvolt e in joule?
>>> soluzione
25 keV, cioè $2{,}5 \times 10^4 \cdot 1{,}602 \times 10^{-19} \approx 4{,}0 \times 10^{-15}$ J.
:::

::: esercizio Il campo fra le piastre [base]
Fra due piastre parallele distanti 3,0 mm c'è una tensione di 1200 V. Quanto vale il campo, supposto uniforme?
>>> soluzione
$E = 1200/0{,}0030 = 4{,}0 \times 10^5$ V/m.
:::

::: esercizio Una capacità piana [base]
Due lastre di 0,020 m² distano 0,50 mm e sono separate da una plastica con $\varepsilon_r = 2{,}2$. Quanto vale la capacità?
>>> soluzione
$C = 2{,}2 \cdot 8{,}854 \times 10^{-12} \cdot 0{,}020/5{,}0 \times 10^{-4} \approx 7{,}8 \times 10^{-10}$ F, cioè 0,78 nF.
:::

::: esercizio L'energia di un condensatore [base]
Quanta energia immagazzina un condensatore da 470 µF caricato a 50 V?
>>> soluzione
$U = \frac12 \cdot 470 \times 10^{-6} \cdot 50^2 \approx 0{,}59$ J.
:::

::: esercizio Tre condensatori in parallelo [base]
Condensatori da 2, 3 e 5 µF sono collegati in parallelo a 10 V. Quanto vale la capacità equivalente e quale carica porta l'insieme?
>>> soluzione
$C = 10$ µF; $Q = CV = 100$ µC, divisa in 20, 30 e 50 µC.
:::

## Livello medio {#medio}

::: esercizio Il potenziale di due cariche [medio]
Una carica di $+4{,}0$ nC sta in $x = 0$ e una di $-2{,}0$ nC in $x = 0{,}30$ m. Quanto vale il potenziale in $x = 0{,}10$ m?
>>> soluzione
$V = k(4{,}0 \times 10^{-9}/0{,}10 - 2{,}0 \times 10^{-9}/0{,}20) = 8{,}99 \times 10^9 \cdot 3{,}0 \times 10^{-8} \approx 270$ V.
:::

::: esercizio Il lavoro per portarla lì [medio]
Quale lavoro occorre per portare dall'infinito al punto del problema precedente una carica di 1,0 µC, lentamente?
>>> soluzione
$W = qV = 10^{-6} \cdot 270 = 2{,}7 \times 10^{-4}$ J.
:::

::: esercizio Due condensatori in serie [medio]
Condensatori da 6,0 e 3,0 µF sono collegati in serie a 90 V. Trovare la capacità equivalente, la carica, la tensione e l'energia di ciascuno.
>>> soluzione
$C = 2{,}0$ µF e $Q = 180$ µC su entrambi. Le tensioni sono $Q/C$: 30 V sul primo e 60 V sul secondo. Le energie $\frac12QV$: 2,7 mJ e 5,4 mJ, in tutto 8,1 mJ, pari a $\frac12 \cdot 2 \times 10^{-6} \cdot 90^2$.
:::

::: esercizio La sfera nell'aria densa [medio]
Quale potenziale massimo può raggiungere una sfera di 10 cm di raggio nell'aria del pianeta, e quale nell'aria terrestre con 3 MV/m?
>>> soluzione
$V_{\max} = E R$: $1{,}9 \times 10^7 \cdot 0{,}10 = 1{,}9$ MV sul pianeta, $3 \times 10^5$ V sulla Terra.
:::

::: esercizio Il gradiente [medio]
In una regione il potenziale vale $V(x, y) = 3x^2 - 2y$ volt, con le coordinate in metri. Trovare il campo nel punto $(1, 2)$ e il suo modulo.
>>> soluzione
$E_x = -\partial V/\partial x = -6x = -6$ V/m, $E_y = -\partial V/\partial y = +2$ V/m. Il modulo è $\sqrt{36+4} \approx 6{,}3$ V/m.
:::

## Livello avanzato {#avanzato}

::: esercizio L'energia al limite [avanzato]
Un condensatore piano con armature di 0,10 m² a 2,0 mm, nell'aria del pianeta, viene caricato fino a un campo di 19 MV/m. Quanta energia contiene, e quale tensione ha?
>>> soluzione
$u = \frac12\varepsilon_0E^2 \approx 1{,}6$ kJ/m³; il volume è $2 \times 10^{-4}$ m³, e $U \approx 0{,}32$ J. La tensione è $Ed = 38$ kV.
:::

::: esercizio Il dielettrico inserito [avanzato]
Un condensatore da 10 nF è carico a 100 V. Fra le armature si inserisce un dielettrico con $\varepsilon_r = 3$. Come cambiano carica, tensione ed energia se il condensatore resta collegato al generatore, e se invece ne era stato staccato?
>>> soluzione
Collegato: la tensione resta 100 V, la carica triplica da 1 a 3 µC, l'energia triplica da 50 a 150 µJ, e il generatore fornisce il doppio di quell'aumento, 200 µJ, perché una parte del lavoro tira il dielettrico fra le armature. Staccato: la carica resta 1 µC, la tensione scende a 33 V e l'energia a circa 17 µJ; la differenza è il lavoro compiuto dal campo per attirare il dielettrico.
:::

::: esercizio La capacità del pianeta [avanzato]
Trattando il pianeta come una sfera conduttrice isolata di raggio {{R|0}} km, quanto vale la sua capacità, e quale carica occorrerebbe per alzarne il potenziale di un milione di volt?
>>> soluzione
$C = 4\pi\varepsilon_0R \approx$ {{pc|2}} mF; $Q = CV \approx$ {{pq|0}} C.
:::

::: esercizio Le celle del montacarichi [avanzato]
Quante celle da 3000 F e 2,7 V servono, sul pianeta, per immagazzinare l'energia che occorre a sollevare un container di 10 t per 80 m?
>>> soluzione
Ogni cella contiene $\frac12 \cdot 3000 \cdot 2{,}7^2 \approx 1{,}09 \times 10^4$ J; l'energia è $mgh = 10^4 \cdot g \cdot 80$. Servono circa {{pn|0}} celle.
:::

::: esercizio L'energia della membrana [avanzato]
Una membrana cellulare di 5 nm con costante dielettrica 2,1 è attraversata da un potenziale di 70 mV. Quanto vale la densità d'energia del campo nella membrana?
>>> soluzione
$E = 0{,}07/5 \times 10^{-9} = 1{,}4 \times 10^7$ V/m; nel dielettrico $u = \frac12\varepsilon_r\varepsilon_0E^2 \approx \frac12 \cdot 2{,}1 \cdot 8{,}854 \times 10^{-12} \cdot 1{,}96 \times 10^{14} \approx 1{,}8$ kJ/m³, vicina a quella dell'aria del pianeta al limite della rottura.
:::
