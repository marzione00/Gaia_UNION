---
id: m18
titolo: Problemi di legge di Gauss su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal flusso attraverso un quadrato all'eco sotto il ghiaccio, passando per la carica nella scatola, il filo carico, il condensatore piano, l'energia di un condensatore, la gravità a metà raggio, la densità del pianeta, la carica del suolo, il condensatore del pianeta, la sfera conduttrice, la pressione al centro, il tunnel, le due sfere collegate e il giacimento sepolto
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: flusso di un campo; legge di Gauss; conduttori e gabbia di Faraday; potere delle punte; campo di filo, piano e sfera; legge di Gauss per la gravità; gravità all'interno dei pianeti; massa e struttura dei pianeti; capacità e condensatori; energia nel campo elettrico; dielettrici; circuito elettrico globale
fonti: Libro della galassia, capitolo «Legge di Gauss: gusci, pianeti e condensatori», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-g2: g/2
c-rho: g/(4/3*pi*6.674e-11*R*1000)
c-qt: 8.854e-12*120*4*pi*(R*1000)^2/1e5
c-cp: 4*pi*8.854e-12*(R*1000)^2/6e4
c-up: 0.5*4*pi*8.854e-12*(R*1000)^2/6e4*(3e5)^2/1e9
c-pc: g/(4/3*pi*6.674e-11*R*1000)*g*R*1000/2/1e9
c-tt: 2*pi*sqrt(R*1000/g)/60
---
## I dati {#dati}

I problemi usano la costante dielettrica del vuoto $\varepsilon_0 = 8{,}854 \times 10^{-12}$ C²/(N·m²), la costante di Coulomb $1/(4\pi\varepsilon_0) = 8{,}99 \times 10^{9}$ N·m²/C² e la costante di gravitazione $G = 6{,}674 \times 10^{-11}$ N·m²/kg². Su {{pianeta}} la gravità alla superficie vale {{g|2}} m/s² e il raggio {{R|0}} km; il campo elettrico di bel tempo al suolo vale circa 120 V/m e la ionosfera sta a circa 60 km di quota, a circa 300 kV dal suolo.

## Come verificare un risultato {#verifica}

In questi problemi il controllo più utile è la simmetria. Prima di scrivere la legge di Gauss conviene chiedersi in quale direzione punta il campo e da che cosa può dipendere: se la superficie scelta non ha il campo costante o nullo sulle sue parti, il flusso non si riduce a un prodotto e il problema va impostato diversamente. Un secondo controllo riguarda le dipendenze: il campo di un punto deve calare come $1/r^2$, quello di un filo come $1/r$, quello di un piano deve restare costante, e la gravità dentro un pianeta uniforme deve crescere linearmente dal centro. Il terzo controllo riguarda gli ordini di grandezza: i condensatori di uso comune hanno capacità da picofarad a millifarad, e un risultato di migliaia di farad per due lastre di un metro quadrato segnala un errore di unità.

## Livello base {#base}

::: esercizio Il flusso attraverso un quadrato [base]
Un quadrato di 0,50 m² sta in un campo uniforme di 200 V/m, con la perpendicolare inclinata di 30° rispetto al campo. Quanto vale il flusso?
>>> soluzione
$\Phi = 200 \times 0{,}50 \times \cos 30° \approx 87$ V·m.
:::

::: esercizio La carica nella scatola [base]
Il flusso del campo elettrico attraverso una scatola chiusa vale 5650 V·m. Quanta carica racchiude?
>>> soluzione
$q = \varepsilon_0\Phi = 8{,}854 \times 10^{-12} \times 5650 \approx 5{,}0 \times 10^{-8}$ C, cioè 50 nC.
:::

::: esercizio Il filo carico [base]
Un filo lungo porta 2,0 nC per metro. Quanto vale il campo a 5,0 cm dal filo?
>>> soluzione
$E = \lambda/(2\pi\varepsilon_0 r) = 2{,}0 \times 10^{-9}/(2\pi \times 8{,}854 \times 10^{-12} \times 0{,}050) \approx 720$ V/m.
:::

::: esercizio Il condensatore piano [base]
Quale capacità hanno due lastre di 0,020 m² distanti 0,10 mm, con aria fra di esse?
>>> soluzione
$C = \varepsilon_0A/d = 8{,}854 \times 10^{-12} \times 0{,}020/1{,}0 \times 10^{-4} \approx 1{,}8$ nF.
:::

::: esercizio L'energia di un condensatore [base]
Un condensatore da 220 µF del rover viene caricato a 80 V. Quanta energia contiene?
>>> soluzione
$U = \tfrac12CV^2 = 0{,}5 \times 2{,}2 \times 10^{-4} \times 6400 \approx 0{,}70$ J.
:::

## Livello medio {#medio}

::: esercizio La gravità a metà raggio [medio]
Se il pianeta fosse uniforme, quanto varrebbe la gravità a metà strada fra la superficie e il centro?
>>> soluzione
In un pianeta uniforme $g(r) = g_s\,r/R$, quindi a metà raggio circa {{g2|1}} m/s².
:::

::: esercizio La densità del pianeta [medio]
Con la gravità e il raggio del pianeta, quale densità media si ricava da $g = \tfrac43\pi G\rho R$?
>>> soluzione
$\rho = 3g/(4\pi GR) \approx$ {{rho|0}} kg/m³.
:::

::: esercizio La carica del suolo [medio]
Con il campo di bel tempo di 120 V/m, quale densità di carica porta il suolo, e quale carica totale il pianeta?
>>> soluzione
$\sigma = \varepsilon_0E \approx 1{,}06 \times 10^{-9}$ C/m², e moltiplicando per $4\pi R^2$ circa {{qt|1}} × 10⁵ C, negativi.
:::

::: esercizio Il condensatore del pianeta [medio]
Trattando il suolo e la ionosfera come un condensatore sferico con armature distanti 60 km, quale capacità ha e quanta energia immagazzina a 300 kV?
>>> soluzione
$C \approx 4\pi\varepsilon_0R^2/h \approx$ {{cp|3}} F, e $U = \tfrac12CV^2 \approx$ {{up|1}} × 10⁹ J.
:::

::: esercizio La sfera conduttrice [medio]
La sfera di una macchina elettrostatica, di 20 cm di raggio, è a 50 kV. Quale carica porta, e quanto vale il campo sulla sua superficie?
>>> soluzione
$q = 4\pi\varepsilon_0RV = 1{,}113 \times 10^{-10} \times 0{,}20 \times 5{,}0 \times 10^{4} \approx 1{,}1 \times 10^{-6}$ C, e $E = V/R = 2{,}5 \times 10^{5}$ V/m.
:::

## Livello avanzato {#avanzato}

::: esercizio La pressione al centro [avanzato]
Con il modello del pianeta uniforme, $P_c = \rho g_sR/2$, quale pressione c'è al centro del pianeta?
>>> soluzione
Con la densità e la gravità del pianeta, $P_c \approx$ {{pc|0}} × 10⁹ Pa, più di un milione di atmosfere.
:::

::: esercizio Il tunnel [avanzato]
Quanto durerebbe il viaggio da un lato all'altro del pianeta in un tunnel che passa per il centro, se il pianeta fosse uniforme?
>>> soluzione
Il moto è armonico con periodo $2\pi\sqrt{R/g_s} \approx$ {{tt|0}} minuti, e il viaggio dura metà periodo.
:::

::: esercizio Le due sfere collegate [avanzato]
Due sfere conduttrici di raggio 10 cm e 2,0 cm, lontane fra loro, sono collegate da un filo sottile e portano insieme 12 nC. Come si divide la carica, e in quale rapporto stanno i campi sulle loro superfici?
>>> soluzione
Allo stesso potenziale le cariche sono proporzionali ai raggi: 10 nC sulla sfera grande e 2 nC sulla piccola. I campi, proporzionali a $q/r^2$, stanno nel rapporto inverso dei raggi: sulla sfera piccola il campo è cinque volte più intenso.
:::

::: esercizio Il giacimento sepolto [avanzato]
Uno strato di minerale spesso 300 m, 1500 kg/m³ più denso della roccia intorno, si estende sotto una pianura. Quale anomalia di gravità produce, in milligal?
>>> soluzione
$\Delta g = 2\pi G\Delta\rho h = 2\pi \times 6{,}674 \times 10^{-11} \times 1500 \times 300 \approx 1{,}9 \times 10^{-4}$ m/s², circa 19 milligal.
:::

::: esercizio L'eco sotto il ghiaccio [avanzato]
Un radar sonda un ghiacciaio, con $\kappa = 3{,}2$, sopra un lago d'acqua, con $\kappa = 80$. Quale frazione della potenza riflette il fondo, e a quale profondità sta se l'eco arriva 12 µs dopo quella della superficie?
>>> soluzione
$R = [(\sqrt{3{,}2} - \sqrt{80})/(\sqrt{3{,}2} + \sqrt{80})]^2 \approx 0{,}44$. Nel ghiaccio l'onda viaggia a circa $1{,}68 \times 10^{8}$ m/s, e in 12 µs percorre circa 2,0 km fra andata e ritorno: il lago sta a circa 1,0 km.
:::
