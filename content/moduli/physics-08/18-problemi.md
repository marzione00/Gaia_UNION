---
id: m18
titolo: Problemi di lavoro ed energia su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal lavoro di una spinta all'energia per sfuggire al pianeta, passando per molle, rampe con attrito, rendimenti e diagrammi di energia
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: lavoro di una forza costante; lavoro come prodotto scalare; lavoro di una forza variabile; energia cinetica; teorema dell'energia cinetica; energia potenziale gravitazionale; energia potenziale elastica; conservazione dell'energia meccanica; lavoro delle forze dissipative; potenza; rendimento; punti di inversione; energia potenziale gravitazionale e velocità di fuga; scelta del sistema nei bilanci energetici
fonti: Libro della galassia, capitolo «Lavoro ed energia», paragrafo [«Esercizi»](unit:physics-08#esercizi) e [«Formulario ragionato»](unit:physics-08#formulario); problemi originali scritti per questo pianeta
c-q2: 60*15*cos(25*pi/180)
c-q4: 40*g*8
c-q5: 500*g*10/20
c-q6: sqrt(2*g*20)
c-q7: 0.5*1500*0.12^2/(0.05*g)
c-q8: 4^2/(2*0.05*g)
c-q9u: 2000*g*12/600
c-q9e: 2000*g*12/600/600*100
c-q11w: 50*g*(sin(20*pi/180)+0.2*cos(20*pi/180))*6
c-q11u: 50*g*sin(20*pi/180)*6
c-q11d: 50*g*0.2*cos(20*pi/180)*6
c-q12: sqrt(2*g*10)
c-q13: 6.674e-11*M/(R*1000)
c-q13k: 6.674e-11*M/(R*1000)/3.6e6
c-q15p: 70*g*3/4
c-q15m: 70*g*3/4/0.25
---
## Come affrontarli {#uso}

Per ogni problema conviene decidere prima quale sistema si studia e quali forze compiono lavoro, poi scrivere il bilancio: il lavoro totale uguale alla variazione dell'energia cinetica, oppure, con le energie potenziali, il lavoro delle forze non conservative uguale alla variazione dell'energia meccanica. Dove il testo tace, si usa l'accelerazione di gravità di {{pianeta}}, {{g|2}} m/s², e si trascura l'aria, molto rarefatta.

## Livello base {#base}

::: esercizio La spinta sulla cassa [base]
Una cassa viene spinta per 12 m sul pavimento dell'hangar con una forza orizzontale costante di 80 N. Quanto lavoro compie la forza?
>>> soluzione
$W = 80 \times 12 = 960$ J.
:::

::: esercizio La fune inclinata [base]
Una slitta viene trascinata per 15 m con una fune inclinata di 25 gradi sopra l'orizzontale, con una tensione di 60 N. Quanto lavoro compie la fune?
>>> soluzione
$W = 60 \times 15 \times \cos 25^\circ \approx {{q2|0}}$ J.
:::

::: esercizio Il rover più veloce [base]
Un rover di 1500 kg viaggia a 6 m/s. Quanto vale la sua energia cinetica? E a 12 m/s?
>>> soluzione
A 6 m/s, $\tfrac12 \times 1500 \times 36 = 27\,000$ J. A 12 m/s, quattro volte di più, 108 000 J.
:::

::: esercizio Il blocco sulla piattaforma [base]
Un blocco di ghiaccio di 40 kg viene sollevato di 8 m. Di quanto aumenta la sua energia potenziale gravitazionale?
>>> soluzione
$\Delta U = 40 \times {{g|2}} \times 8 \approx {{q4|0}}$ J.
:::

::: esercizio La potenza dell'argano [base]
Un argano solleva un carico di 500 kg di 10 m in 20 s a velocità costante. Quale potenza utile sviluppa?
>>> soluzione
$P = m g h/t \approx {{q5|0}}$ W.
:::

## Livello medio {#medio}

::: esercizio Il sasso dal seracco [medio]
Un sasso si stacca dalla cima di un seracco alto 20 m. A quale velocità arriva alla base?
>>> soluzione
Con la conservazione dell'energia meccanica, $v = \sqrt{2 g h} \approx {{q6|1}}$ m/s.
:::

::: esercizio Il lanciatore a molla [medio]
Una molla di costante 1500 N/m, compressa di 12 cm, lancia verticalmente una biglia di 50 g. A quale altezza sale la biglia, rispetto al punto di lancio?
>>> soluzione
L'energia elastica $\tfrac12 k x^2 = 10{,}8$ J diventa energia potenziale gravitazionale: $h = 10{,}8/(0{,}05 \times {{g|2}}) \approx {{q7|1}}$ m.
:::

::: esercizio La slitta che si ferma [medio]
Una slitta di 60 kg scivola sul ghiaccio a 4 m/s e si ferma per l'attrito, con un coefficiente dinamico di 0,05. Quanta strada percorre?
>>> soluzione
Dal teorema dell'energia cinetica, $\mu m g d = \tfrac12 m v^2$, da cui $d = v^2/(2\mu g) \approx {{q8|1}}$ m.
:::

::: esercizio La pompa dei fusori [medio]
Una pompa solleva 2000 litri di acqua di fusione a un serbatoio 12 m più in alto in 10 minuti, assorbendo 600 W. Quanto vale il suo rendimento?
>>> soluzione
Potenza utile: $2000 \times {{g|2}} \times 12/600 \approx {{q9u|0}}$ W. Rendimento: circa {{q9e|0}} per cento.
:::

::: esercizio La forza che cresce e poi resta [medio]
Una forza cresce linearmente da 0 a 200 N mentre il suo punto di applicazione si sposta di 0,4 m, poi resta costante a 200 N per altri 0,6 m, sempre nella direzione dello spostamento. Quanto lavoro compie in tutto?
>>> soluzione
L'area sotto il grafico è un triangolo più un rettangolo: $\tfrac12 \times 0{,}4 \times 200 + 0{,}6 \times 200 = 40 + 120 = 160$ J.
:::

## Livello avanzato {#avanzato}

::: esercizio La rampa con attrito [avanzato]
Una cassa di 50 kg viene spinta a velocità costante su per una rampa lunga 6 m, inclinata di 20 gradi, con una forza parallela alla rampa; il coefficiente di attrito dinamico vale 0,2. Quanto lavoro compie la forza? Quanta parte diventa energia potenziale e quanta viene dissipata?
>>> soluzione
La forza vale $m g(\sin 20^\circ + 0{,}2\cos 20^\circ)$, e il suo lavoro su 6 m circa {{q11w|0}} J. L'energia potenziale cresce di circa {{q11u|0}} J; l'attrito dissipa circa {{q11d|0}} J.
:::

::: esercizio Il giro della morte del carrello [avanzato]
Un carrello percorre senza attrito una pista con un anello verticale di 4 m di raggio. Da quale altezza minima deve partire da fermo per percorrere l'anello senza staccarsi? Con quale velocità passa nel punto più basso?
>>> soluzione
Nel punto più alto serve $v^2 \ge g R$; con la conservazione dell'energia, $h = \tfrac52 R = 10$ m. Nel punto più basso, $v = \sqrt{2 g h} \approx {{q12|1}}$ m/s.
:::

::: esercizio L'energia per andarsene [avanzato]
Quanta energia serve, per ogni chilogrammo, per portare un corpo dalla superficie di {{pianeta}} a distanza infinita, partendo e arrivando da fermo? Esprimi il risultato in joule e in chilowattora.
>>> soluzione
L'energia vale $G M/R \approx {{q13}}$ J/kg, cioè circa {{q13k|1}} kWh per chilogrammo.
:::

::: esercizio I punti di inversione [avanzato]
Una massa è attaccata a una molla di costante 200 N/m e oscilla senza attrito con un'energia meccanica di 4 J. Disegna il diagramma dell'energia potenziale e trova i punti di inversione.
>>> soluzione
L'energia potenziale è la parabola $\tfrac12 k x^2$; i punti di inversione si trovano dove $\tfrac12 k x^2 = 4$ J, cioè $x = \pm\sqrt{2 \times 4/200} = \pm 0{,}2$ m.
:::

::: esercizio La scala di corsa [avanzato]
Una persona di 70 kg sale di corsa una rampa di scale alta 3 m in 4 s. Quale potenza meccanica sviluppa? Con un rendimento dei muscoli del 25 per cento, a quale ritmo consuma energia chimica? Quale sistema hai scelto per il bilancio?
>>> soluzione
Potenza meccanica: $70 \times {{g|2}} \times 3/4 \approx {{q15p|0}}$ W. Consumo: circa {{q15m|0}} W. Il sistema comprende la persona e il pianeta: l'energia chimica dei muscoli diventa energia potenziale gravitazionale e calore.
:::
