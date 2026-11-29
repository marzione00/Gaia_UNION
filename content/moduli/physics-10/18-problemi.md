---
id: m18
titolo: Problemi di rotazione su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla ruota di un carro al giorno del pianeta, passando per mole, secchi nei pozzi, sfere che rotolano, caroselli, yo-yo, trottole e volani
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: posizione e velocità angolare; accelerazione angolare; relazione fra grandezze angolari e lineari; energia cinetica di rotazione; momento d'inerzia; momenti d'inerzia notevoli; teorema degli assi paralleli; momento di una forza e accelerazione angolare; momento angolare; conservazione del momento angolare; rotolamento senza strisciamento; energia nel rotolamento; volani e accumulo di energia; giroscopi e precessione; rotazione del pianeta
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-p6: 20*g/25
c-p6t: 20*(g-20*g/25)
c-p7: sqrt(10/7*g*2)
c-p8: sqrt(3*g/1.2)
c-p8v: 1.2*sqrt(3*g/1.2)
c-p10: 2*pi*sqrt(3*0.2/(2*g))
c-p12: 2*g/3
c-p12t: 0.1*g/3
c-p13: 0.2*g*0.03/(1.5e-4*150)
c-p14: 0.002*dayH*3600
---
## Prima di cominciare {#uso}

I problemi usano la gravità di {{pianeta}}, {{g|2}} m/s², e il suo giorno di {{dayH|1}} ore, quando servono. Le velocità angolari vanno sempre convertite in radianti al secondo prima di entrare nelle formule. Per i corpi omogenei si usano i momenti d'inerzia della tabella del libro; dove il testo tace, attriti e resistenza dell'aria sono trascurabili.

## Livello base {#base}

::: esercizio La ruota del carro [base]
La ruota di un carro, di 50 cm di raggio, gira a 120 giri al minuto. Quanto valgono la sua velocità angolare e la velocità di un punto del cerchione rispetto al mozzo?
>>> soluzione
$\omega = 120 \times 2\pi/60 \approx 12{,}6$ rad/s; $v = \omega r \approx 6{,}3$ m/s.
:::

::: esercizio La mola dell'officina [base]
Una mola è un disco pieno di 20 kg e 15 cm di raggio. Quanto vale il suo momento d'inerzia? Quanta energia possiede a 1500 giri al minuto?
>>> soluzione
$I = \tfrac12 \times 20 \times 0{,}15^2 = 0{,}225$ kg·m². $\omega \approx 157$ rad/s, $K = \tfrac12 \times 0{,}225 \times 157^2 \approx 2{,}8$ kJ.
:::

::: esercizio La chiave inglese [base]
Si spinge con 80 N l'estremità di una chiave lunga 30 cm, con un angolo di 60 gradi fra la forza e il manico. Quanto vale il momento sul bullone?
>>> soluzione
$\tau = 0{,}30 \times 80 \times \sin 60° \approx 20{,}8$ N·m.
:::

::: esercizio Il portone del magazzino [base]
Un portone ha un momento d'inerzia di 60 kg·m² rispetto ai cardini. Un momento costante di 15 N·m lo apre partendo da fermo. Quanto vale la sua accelerazione angolare? Dopo quanto tempo ha ruotato di 90 gradi?
>>> soluzione
$\alpha = 15/60 = 0{,}25$ rad/s². Da $\theta = \tfrac12\alpha t^2$ con $\theta = \pi/2$: $t = \sqrt{2\theta/\alpha} \approx 3{,}5$ s.
:::

::: esercizio La piroetta [base]
Una pattinatrice gira a 1 giro al secondo con un momento d'inerzia di 4 kg·m², poi raccoglie le braccia e lo porta a 1,6 kg·m². A che velocità gira ora?
>>> soluzione
$\omega_2 = 1 \times 4/1{,}6 = 2{,}5$ giri al secondo.
:::

## Livello medio {#medio}

::: esercizio Il secchio nel pozzo [medio]
Un secchio di 20 kg è appeso a una fune avvolta su un tamburo, cilindro pieno di 10 kg e 10 cm di raggio, che gira senza attrito. Il secchio viene lasciato cadere. Quale accelerazione raggiunge? Quanto vale la tensione della fune?
>>> soluzione
$a = m g/(m + M/2) = 20\,g/25$, circa {{p6|2}} m/s². La tensione è $m(g - a)$, circa {{p6t|1}} N.
:::

::: esercizio La sfera sulla rampa [medio]
Una sfera piena rotola senza strisciare da ferma lungo una rampa, scendendo di 2 m di quota. Con quale velocità arriva in fondo?
>>> soluzione
$v = \sqrt{2gh/(1 + 2/5)} = \sqrt{10\,gh/7}$, circa {{p7|2}} m/s.
:::

::: esercizio L'asta che cade [medio]
Un'asta omogenea lunga 1,2 m, incernierata a un estremo, cade da ferma partendo dalla posizione orizzontale. Quanto valgono la sua velocità angolare e la velocità dell'estremo libero quando passa per la verticale?
>>> soluzione
Il centro di massa scende di $L/2$: $M g L/2 = \tfrac12 \cdot \tfrac13 M L^2 \omega^2$, quindi $\omega = \sqrt{3g/L}$, circa {{p8|2}} rad/s. L'estremo libero viaggia a $L\omega$, circa {{p8v|2}} m/s.
:::

::: esercizio Il volano dell'officina [medio]
Un volano con momento d'inerzia di 0,8 kg·m² rallenta da 3000 a 1000 giri al minuto in 10 s, cedendo energia a una pressa. Quanta energia cede? Con quale potenza media?
>>> soluzione
$\omega_1 \approx 314$ rad/s, $\omega_2 \approx 105$ rad/s. Energia ceduta: $\tfrac12 \times 0{,}8 \times (314^2 - 105^2) \approx 35$ kJ. Potenza media: circa 3,5 kW.
:::

::: esercizio Il disco appeso [medio]
Un disco pieno di 20 cm di raggio oscilla appeso a un perno sul suo bordo. Quanto vale il periodo delle piccole oscillazioni?
>>> soluzione
$I = \tfrac12 MR^2 + MR^2 = \tfrac32 MR^2$, $d = R$: $T = 2\pi\sqrt{3R/(2g)}$, circa {{p10|2}} s.
:::

::: esercizio Il carosello [medio]
Un carosello con momento d'inerzia di 400 kg·m² gira a 1,0 rad/s. Un ragazzo di 30 kg, correndo in direzione radiale verso l'asse, salta sul bordo del pianale, a 2 m dall'asse, e vi resta. Quale velocità angolare raggiunge il carosello? Quanta energia cinetica si perde?
>>> soluzione
Il ragazzo arriva senza momento angolare rispetto all'asse. $\omega' = 400/(400 + 30 \times 4) \approx 0{,}77$ rad/s. L'energia passa da 200 J a circa $\tfrac12 \times 520 \times 0{,}77^2 \approx 154$ J: se ne perdono circa 46 J, nell'attrito fra le scarpe e il pianale.
:::

## Livello avanzato {#avanzato}

::: esercizio Lo yo-yo [avanzato]
Uno yo-yo, assimilabile a un cilindro pieno di 100 g, scende srotolando il filo, tenuto fermo in alto. Quanto valgono l'accelerazione del suo centro e la tensione del filo?
>>> soluzione
$m g - T = m a$ e $T R = \tfrac12 m R^2 \cdot a/R$, quindi $T = \tfrac12 m a$ e $a = \tfrac23 g$, circa {{p12|2}} m/s². La tensione vale $\tfrac13 m g$, circa {{p12t|3}} N.
:::

::: esercizio La trottola [avanzato]
Una trottola di 200 g, con il centro di massa a 3 cm dal perno e un momento d'inerzia di $1{,}5 \times 10^{-4}$ kg·m², gira a 150 rad/s. Quanto vale la velocità angolare di precessione?
>>> soluzione
$\Omega = m g d/(I\omega)$, circa {{p13|2}} rad/s, molto più piccola di $\omega$, come richiede l'approssimazione.
:::

::: esercizio Un pianeta che si contrae [avanzato]
Se il pianeta si contraesse in modo uniforme, riducendo il raggio dello 0,1 per cento senza perdere massa né momento angolare, di quanto cambierebbe la durata del giorno?
>>> soluzione
Il momento d'inerzia è proporzionale a $R^2$ e diminuirebbe dello 0,2 per cento circa; a momento angolare costante, la velocità angolare crescerebbe dello 0,2 per cento e il giorno si accorcerebbe della stessa frazione, circa {{p14|0}} s.
:::

::: esercizio L'anello in composito [avanzato]
Un anello sottile in composito, con tensione di progetto di 750 milioni di pascal e densità di 1550 kg/m³, ha un raggio di 25 cm. Calcola la velocità massima del bordo, i giri al minuto corrispondenti e l'energia per chilogrammo.
>>> soluzione
$v = \sqrt{\sigma/\rho} \approx 696$ m/s; $\omega = v/R \approx 2780$ rad/s, circa 26 600 giri al minuto; $K/m = \tfrac12 v^2 \approx 242$ kJ/kg.
:::
