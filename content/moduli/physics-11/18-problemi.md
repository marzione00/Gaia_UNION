---
id: m18
titolo: Problemi di equilibrio su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla chiave di un rover alla gru che si ribalta, passando per altalene, carriole, travi, mensole, scale, cartelli nel vento e blocchi che scivolano o si rovesciano
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: momento di una forza; braccio e retta d'azione; coppia di forze; condizioni di equilibrio del corpo rigido; scelta del polo; reazioni vincolari; travi e mensole; leve e vantaggio meccanico; generi di leva; baricentro; stabilità e ribaltamento; attrito nell'equilibrio; muscoli e articolazioni
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-p4: 80*g*0.45/1.2
c-p4r: 80*g-80*g*0.45/1.2
c-p6b: (50*g*3+150*g*2+300*g*4)/6
c-p6a: 500*g-(50*g*3+150*g*2+300*g*4)/6
c-p7: (10*g*0.5+25*g*1.0)/(1.0*sin(35*pi/180))
c-p7h: (10*g*0.5+25*g*1.0)/(1.0*sin(35*pi/180))*cos(35*pi/180)
c-p8: atan((0.5*15+75*0.8)/(90*0.5))*180/pi
c-p11: 1.2*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*25^2*1.5
c-p11m: 1.2*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*25^2*1.5*3
c-p15: (4*g*0.35+1.5*g*0.15)/0.04
c-p15g: (4*g*0.35+1.5*g*0.15)/0.04-5.5*g
---
## Prima di cominciare {#uso}

I problemi usano la gravità di {{pianeta}}, {{g|2}} m/s², quando servono i pesi. Per ogni problema conviene disegnare il corpo isolato con tutte le forze, contare le incognite e scegliere il polo dove ne agiscono di più. I momenti antiorari sono positivi; dove il testo tace, le aste e le funi hanno massa trascurabile e i vincoli sono senza attrito.

## Livello base {#base}

::: esercizio La chiave del rover [base]
Per svitare un dado della ruota di un rover servono 110 N·m. Con quale forza minima bisogna spingere una chiave lunga 35 cm, e in quale direzione?
>>> soluzione
La forza minima si ottiene spingendo perpendicolarmente alla chiave, all'estremità: $F = 110/0{,}35 \approx 314$ N.
:::

::: esercizio L'altalena a bilico [base]
Due ragazzi di 30 kg e 45 kg siedono su un'altalena a bilico con il fulcro al centro. Il primo è a 1,5 m dal fulcro. Dove deve sedersi il secondo? La risposta cambierebbe sulla Terra?
>>> soluzione
$30 \times 1{,}5 = 45\,d$, quindi $d = 1{,}0$ m. La gravità compare da entrambe le parti e si semplifica: sulla Terra la risposta sarebbe la stessa.
:::

::: esercizio La porta tirata di sbieco [base]
Una porta si apre con un momento di 15 N·m. Tirando la maniglia, a 80 cm dai cardini, con un angolo di 25 gradi rispetto al piano della porta, quale forza serve?
>>> soluzione
$F = 15/(0{,}80 \sin 25°) \approx 44$ N.
:::

::: esercizio La carriola [base]
Una carriola carica ha una massa di 80 kg, con il baricentro a 45 cm dall'asse della ruota, misurati in orizzontale; le maniglie sono a 1,2 m dall'asse. Quale forza verticale serve per sollevarla? Quale forza regge la ruota?
>>> soluzione
Polo sull'asse della ruota: $F \times 1{,}2 = 80\,g \times 0{,}45$, quindi $F$ vale circa {{p4|0}} N. La ruota regge il resto, circa {{p4r|0}} N.
:::

::: esercizio La cassa sul pianale [base]
Una cassa alta 1,5 m e larga 0,6 m, con il baricentro al centro, è appoggiata su un pianale che si inclina. A quale inclinazione si ribalta, se non scivola?
>>> soluzione
$\tan\theta = 0{,}3/0{,}75 = 0{,}4$, quindi $\theta \approx 22°$.
:::

## Livello medio {#medio}

::: esercizio La passerella con tre carichi [medio]
Una passerella omogenea di 50 kg, lunga 6 m, appoggiata alle estremità A e B, porta una cassa di 150 kg a 2 m da A e un carrello carico di 300 kg a 4 m da A. Calcola le due reazioni.
>>> soluzione
Polo in A, con il peso della passerella a metà: $6\,R_B = g\,(50 \times 3 + 150 \times 2 + 300 \times 4)$. Ne segue $R_B$ circa {{p6b|0}} N e $R_A$ circa {{p6a|0}} N.
:::

::: esercizio La mensola dell'insegna [medio]
Una mensola orizzontale di 10 kg, lunga 1 m, incernierata al muro, regge all'estremità un'insegna di 25 kg ed è sostenuta all'estremità da un tirante che forma 35 gradi con la mensola. Calcola la tensione del tirante e la spinta orizzontale della cerniera.
>>> soluzione
Momenti rispetto alla cerniera: $T \sin 35° \times 1{,}0 = 10\,g \times 0{,}5 + 25\,g \times 1{,}0$, quindi $T$ vale circa {{p7|0}} N. La spinta orizzontale della cerniera è $T\cos 35°$, circa {{p7h|0}} N.
:::

::: esercizio La scala con l'operaio [medio]
Una scala di 15 kg, lunga 5 m, è appoggiata a una parete liscia; il coefficiente d'attrito al piede vale 0,5. Un operaio di 75 kg sale fino a 4 m dal piede. Qual è l'angolo minimo con il suolo perché la scala non scivoli?
>>> soluzione
Con il polo al piede, la spinta della parete vale $N_p = g\,(15 \times 2{,}5 + 75 \times 4)\cos\theta/(5\sin\theta)$; l'attrito deve uguagliarla e non superare $0{,}5 \times 90\,g$. Ne segue $\tan\theta \geq (0{,}5 \times 15 + 75 \times 0{,}8)/(90 \times 0{,}5)$, cioè $\theta \geq$ circa {{p8|0}} gradi. La gravità si semplifica.
:::

::: esercizio Il baricentro della squadra [medio]
Una squadra d'acciaio è formata da due barre omogenee di uguale sezione, una orizzontale lunga 40 cm e una verticale lunga 30 cm, saldate ad angolo retto in un estremo comune. Dove si trova il baricentro?
>>> soluzione
Con l'origine nell'angolo: la barra orizzontale ha il baricentro in (20, 0) e massa proporzionale a 40, quella verticale in (0, 15) e massa proporzionale a 30. $x_G = 40 \times 20/70 \approx 11{,}4$ cm, $y_G = 30 \times 15/70 \approx 6{,}4$ cm: fuori dalla squadra.
:::

::: esercizio Il cancello con il contrappeso [medio]
La sbarra di un passaggio a livello del cantiere, lunga 5 m e di 40 kg, ruota attorno a un perno a 0,5 m da un estremo. Quale contrappeso, posto all'estremo corto, la tiene in equilibrio orizzontale?
>>> soluzione
Il baricentro della sbarra sta a 2,5 m dall'estremo, cioè a 2 m dal perno. $m \times 0{,}5 = 40 \times 2$, quindi $m = 160$ kg, indipendentemente dalla gravità.
:::

::: esercizio Il cartello nel vento [medio]
Un cartello di 1,5 m², con il centro a 3 m d'altezza su un palo, riceve un vento di 25 m/s; il coefficiente di forma vale 1,2. Calcola la spinta e il momento alla base del palo con l'aria del pianeta.
>>> soluzione
Spinta: $1{,}2 \times \tfrac12 \rho v^2 \times 1{,}5$, circa {{p11|0}} N. Momento alla base: circa {{p11m|0}} N·m.
:::

## Livello avanzato {#avanzato}

::: esercizio La scala con due attriti [avanzato]
Una scala omogenea è appoggiata a una parete con coefficiente d'attrito $\mu_p$ e al suolo con coefficiente $\mu_s$. Dimostra che l'angolo minimo con il suolo soddisfa $\tan\theta = (1 - \mu_s\mu_p)/(2\mu_s)$, e calcolalo per $\mu_s = \mu_p = 0{,}4$.
>>> soluzione
Al limite: attrito al suolo $\mu_s N_s$, attrito alla parete $\mu_p N_p$ verso l'alto, $N_s + \mu_p N_p = P$, $N_p = \mu_s N_s$. Momenti rispetto al piede: $N_p L\sin\theta + \mu_p N_p L\cos\theta = P\,\tfrac L2\cos\theta$. Sostituendo si ottiene la formula. Con 0,4 e 0,4: $\tan\theta = 0{,}84/0{,}8 = 1{,}05$, $\theta \approx 46°$, contro i 51 gradi con la parete liscia.
:::

::: esercizio La gru sul pontile [avanzato]
Una gru di 12 t ha il baricentro a 0,8 m dietro l'asse di rotazione; gli stabilizzatori anteriori sono a 2 m dall'asse. Quale carico la ribalta a 10 m di raggio? Quale portata ammettere con un margine dei tre quarti?
>>> soluzione
Momento stabilizzante: $12 \times 2{,}8 = 33{,}6$ t·m. Braccio del carico: 8 m. Carico di ribaltamento $33{,}6/8 = 4{,}2$ t; portata ammessa circa 3,15 t.
:::

::: esercizio Scivola o si ribalta? [avanzato]
Un blocco alto 60 cm e largo 20 cm, con il baricentro al centro, sta su un piano che si inclina lentamente; il coefficiente d'attrito statico vale 0,5. Il blocco comincia a scivolare o a ribaltarsi?
>>> soluzione
Scivola quando $\tan\theta > 0{,}5$, cioè oltre 26,6 gradi; si ribalta quando $\tan\theta > 0{,}10/0{,}30 \approx 0{,}33$, cioè oltre 18,4 gradi. Si ribalta prima di scivolare.
:::

::: esercizio Il bicipite con l'avambraccio [avanzato]
Un avambraccio di 1,5 kg, con il baricentro a 15 cm dal gomito, regge in mano, a 35 cm dal gomito, un peso di 4 kg; il bicipite si inserisce a 4 cm dal gomito. Calcola la forza del bicipite e la forza sull'articolazione del gomito, sul pianeta.
>>> soluzione
Momenti rispetto al gomito: $F \times 0{,}04 = g\,(4 \times 0{,}35 + 1{,}5 \times 0{,}15)$, quindi $F$ vale circa {{p15|0}} N. Il gomito riceve la differenza fra la forza del muscolo e i due pesi, circa {{p15g|0}} N, diretta verso il basso.
:::
