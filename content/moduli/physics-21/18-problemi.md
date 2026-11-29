---
id: m18
titolo: Problemi di elettrostatica su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dagli elettroni di un palloncino alla divergenza di un campo, passando per la forza fra due palline, il campo di due cariche, il dipolo, il flusso attraverso un cubo, la sfera e il filo carichi, il conduttore cavo, la carica del suolo e la goccia carica vicino a una foglia
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: carica elettrica e sua conservazione; quantizzazione della carica; legge di Coulomb; principio di sovrapposizione; campo elettrico; dipolo elettrico; flusso del campo elettrico; legge di Gauss; campo di distribuzioni simmetriche; conduttori in equilibrio e schermatura; divergenza e rotore
fonti: Libro della galassia, capitolo «Cariche e campo elettrico», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-p5: 8.99e9*3e-9*3e-9/0.04^2*1e5
c-p6: 2e-9/(4*pi*8.854e-12*0.15^2)
c-p12: 8.854e-12*150*4*pi*(R*1000)^2/1e5
c-p14: 1.602e-19*1.6e6*1e13
---
## I dati {#dati}

I problemi usano $k = 8{,}99 \times 10^9$ N·m²/C², $\varepsilon_0 = 8{,}854 \times 10^{-12}$ C²/(N·m²) ed $e = 1{,}602 \times 10^{-19}$ C. Il pianeta ha un raggio di {{R|0}} km, una gravità di {{g|2}} m/s² e un'aria che si rompe intorno a 1,6 MV/m.

## Come verificare un risultato {#verifica}

Alcuni controlli rapidi evitano gli sbagli più frequenti. Le unità: i nanocoulomb e i microcoulomb vanno convertiti in coulomb, i centimetri in metri, prima di usare $k$. I vettori: il campo di più cariche si somma come vettori, e due campi uguali di verso opposto si annullano. La simmetria: la legge di Gauss dà il campo in una riga soltanto quando la simmetria ne garantisce il modulo costante sulla superficie scelta.

## Livello base {#base}

::: esercizio Gli elettroni del palloncino [base]
Un palloncino ha una carica di $-8$ nC. Quanti elettroni in più ha rispetto ai protoni?
>>> soluzione
$N = 8 \times 10^{-9}/1{,}602 \times 10^{-19} \approx 5{,}0 \times 10^{10}$.
:::

::: esercizio La conservazione [base]
Tre sfere metalliche uguali hanno cariche $+9$, $-3$ e $0$ nC. Si toccano tutte insieme e si separano. Quale carica ha ciascuna?
>>> soluzione
La carica totale, $+6$ nC, si divide in parti uguali: $+2$ nC ciascuna.
:::

::: esercizio La forza a metà distanza [base]
Due cariche si attraggono con 0,5 N. Con quale forza si attraggono se la distanza si dimezza?
>>> soluzione
La forza cresce di quattro volte: 2 N.
:::

::: esercizio Il campo e la forza [base]
In un punto il campo vale 2000 N/C verso nord. Quale forza subisce un elettrone?
>>> soluzione
$F = eE = 1{,}602 \times 10^{-19} \times 2000 \approx 3{,}2 \times 10^{-16}$ N, verso sud.
:::

::: esercizio Le due palline [base]
Due palline con cariche di 3 nC ciascuna sono a 4 cm di distanza. Con quale forza si respingono?
>>> soluzione
$F = kq^2/r^2 \approx {{p5|1}} \times 10^{-5}$ N.
:::

## Livello medio {#medio}

::: esercizio Il campo della sferetta [medio]
Una sferetta con carica 2 nC è al centro di una stanza. Quanto vale il campo a 15 cm da essa?
>>> soluzione
$E = q/(4\pi\varepsilon_0 r^2) \approx {{p6|0}}$ N/C.
:::

::: esercizio Due cariche sulla retta [medio]
Una carica di $+4$ nC sta nell'origine e una di $+1$ nC a 30 cm, sulla stessa retta. In quale punto fra le due il campo è nullo?
>>> soluzione
I due campi si annullano dove $4/x^2 = 1/(0{,}3 - x)^2$, cioè $2(0{,}3 - x) = x$: $x = 0{,}2$ m, a 20 cm dalla carica più grande.
:::

::: esercizio Il flusso del cubo [medio]
Una carica di 5 nC è al centro di un cubo di lato 10 cm. Quanto vale il flusso attraverso una faccia?
>>> soluzione
Il flusso totale è $q/\varepsilon_0 \approx 565$ V·m, e per simmetria ogni faccia ne riceve un sesto: circa 94 V·m.
:::

::: esercizio Il filo carico [medio]
Un filo lunghissimo porta 2 µC per metro. Quanto vale il campo a 40 cm?
>>> soluzione
$E = \lambda/(2\pi\varepsilon_0 r) = 2 \times 10^{-6}/(2\pi \times 8{,}854 \times 10^{-12} \times 0{,}4) \approx 9{,}0 \times 10^4$ V/m.
:::

::: esercizio La sfera cava [medio]
Una sfera conduttrice cava, di raggio 10 cm, porta 4 nC. Quanto vale il campo a 5 cm dal centro, e a 20 cm?
>>> soluzione
A 5 cm, dentro la cavità, è nullo. A 20 cm vale $kq/r^2 = 8{,}99 \times 10^9 \times 4 \times 10^{-9}/0{,}04 \approx 900$ N/C.
:::

## Livello avanzato {#avanzato}

::: esercizio Il dipolo dell'acqua [avanzato]
Una molecola d'acqua, con un momento di dipolo di $6{,}2 \times 10^{-30}$ C·m, è in un campo uniforme di $10^6$ V/m. Quanto vale il momento massimo che il campo esercita su di essa?
>>> soluzione
$M = pE = 6{,}2 \times 10^{-30} \times 10^6 = 6{,}2 \times 10^{-24}$ N·m, quando il dipolo è perpendicolare al campo.
:::

::: esercizio La carica del pianeta [avanzato]
Se il campo dell'aria limpida al suolo vale in media 150 V/m su tutto il pianeta, quale carica porta il suolo?
>>> soluzione
$Q = \varepsilon_0 E \cdot 4\pi R^2 \approx {{p12|1}} \times 10^5$ C, negativa.
:::

::: esercizio La divergenza [avanzato]
In una regione il campo è $\vec{E} = (b\,x,\ b\,y,\ b\,z)$, con $b = 100$ V/m². Quale densità di carica c'è?
>>> soluzione
$\nabla\cdot\vec{E} = 3b = 300$ V/m², e $\rho = \varepsilon_0 \times 300 \approx 2{,}7 \times 10^{-9}$ C/m³.
:::

::: esercizio L'elettrone nell'aria che si rompe [avanzato]
Quale forza subisce un elettrone in un campo di 1,6 MV/m, il campo di rottura dell'aria del pianeta? Confrontala con il suo peso.
>>> soluzione
$F = eE \approx {{p14|1}} \times 10^{-13}$ N. Il peso, $m_e g \approx 9 \times 10^{-30}$ N, è più piccolo di oltre $10^{16}$ volte.
:::

::: esercizio Le due lastre [avanzato]
Due lastre parallele grandi portano densità di carica $+3$ e $-3$ nC/m². Quanto vale il campo fra le lastre e fuori di esse?
>>> soluzione
Ogni lastra produce $\sigma/(2\varepsilon_0)$; fra le lastre i campi si sommano, $\sigma/\varepsilon_0 \approx 339$ V/m, e fuori si annullano.
:::
