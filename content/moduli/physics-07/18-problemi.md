---
id: m18
titolo: Problemi di attrito e vincoli su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla soglia di una cassa alle curve sopraelevate, dai piani inclinati con carrucola alla velocità limite nell'aria densa
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: attrito statico e soglia di scorrimento; attrito dinamico; oscillazioni di una massa su una molla; velocità limite; resistenza quadratica; resistenza viscosa; calcolo per passi; riferimenti accelerati e forze apparenti; forza centripeta; curve sopraelevate; piano inclinato e scomposizione delle forze; corpi collegati da fili e carrucole; condizione di equilibrio; reazioni vincolari
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi [«Esempi svolti»](unit:physics-07#esempi) ed [«Esercizi»](unit:physics-07#esercizi); problemi originali scritti per questo pianeta
c-rho: pPa*0.029/(8.314*T)
c-p1s: 0.5*60*g
c-p1d: 0.4*60*g
c-p2x: 0.3*g/120*100
c-p2t: 2*pi*sqrt(0.3/120)
c-p3: sqrt(2*0.5*g/(pPa*0.029/(8.314*T)*0.05))
c-p4: atan(2.5/g)*180/pi
c-p5: 40*(2*pi/5)^2*3
c-p6: g*(sin(pi/6)-0.25*cos(pi/6))
c-p7a: g*(4-5*sin(25*pi/180))/9
c-p7t: 4*(g-g*(4-5*sin(25*pi/180))/9)
c-p8a: g-0.5*pPa*0.029/(8.314*T)*0.5*16/80
c-p8v: 4+(g-0.5*pPa*0.029/(8.314*T)*0.5*16/80)*0.1
c-p9: atan(10^2/(60*g))*180/pi
c-p10: 2*(8e-6)^2*1000*g/(9*2.05e-5)*1000
c-p11: sqrt(0.45*g*25)
c-p12: sqrt(50*g*(sin(15*pi/180)+0.4*cos(15*pi/180))/(cos(15*pi/180)-0.4*sin(15*pi/180)))
c-p13a: atan(0.6)*180/pi
c-p13f: 0.6*100*g/sqrt(1+0.36)
c-p14: sqrt(8*g*0.05*(500-pPa*0.029/(8.314*T))/(3*pPa*0.029/(8.314*T)*0.5))
c-p15: 12*g/(2*sin(40*pi/180))
---
## Come affrontarli {#uso}

Ogni problema chiede prima di tutto di decidere che cosa succede: se una cassa scivola, se un'oscillazione si smorza, se una curva regge. Poi chiede quanto. Il metodo è sempre lo stesso: diagramma di corpo libero, assi, secondo principio componente per componente, soluzione, controllo con un caso limite. Dove il testo tace, si usano l'accelerazione di gravità di {{pianeta}}, {{g|2}} m/s², e la densità dell'aria al suolo, circa {{rho|1}} kg/m³; fili e carrucole sono ideali.

## Livello base {#base}

::: esercizio La soglia della cassa [base]
Una cassa di 60 kg poggia su un pavimento orizzontale, con coefficienti di attrito 0,5 statico e 0,4 dinamico. Con quale forza orizzontale minima la si stacca dal pavimento? E con quale la si trascina a velocità costante?
>>> soluzione
Soglia: $0{,}5 \times 60 \times {{g|2}} \approx {{p1s|0}}$ N. A velocità costante basta l'attrito dinamico, circa {{p1d|0}} N.
:::

::: esercizio La molla del laboratorio [base]
Una massa di 300 g è appesa a una molla di costante 120 N/m. Di quanto si allunga la molla all'equilibrio? Con quale periodo oscilla la massa?
>>> soluzione
Allungamento: $0{,}3 \times {{g|2}}/120 \approx {{p2x|2}}$ cm. Periodo: $2\pi\sqrt{0{,}3/120} \approx {{p2t|3}}$ s.
:::

::: esercizio Il pallone che cade [base]
Un pallone di 0,5 kg, con una sezione efficace $C A$ di 0,05 m², cade dall'alto di una torre. Quale velocità limite raggiunge?
>>> soluzione
$v_\ell = \sqrt{2 m g/(\rho\, C A)} \approx {{p3|2}}$ m/s.
:::

::: esercizio Il filo a piombo [base]
Un rover accelera con 2,5 m/s² su una strada piana. Di quale angolo si inclina un filo a piombo appeso al soffitto, e da che parte?
>>> soluzione
All'indietro, di un angolo con tangente $2{,}5/{{g|2}}$, circa {{p4|1}} gradi.
:::

::: esercizio La giostra del porto [base]
Un ragazzo di 40 kg siede a 3 m dal centro di una giostra che compie un giro ogni 5 s. Quale forza centripeta deve fornire l'attrito del sedile?
>>> soluzione
$\omega = 2\pi/5 \approx 1{,}26$ rad/s, $F = m\,\omega^2 r \approx {{p5|0}}$ N.
:::

## Livello medio {#medio}

::: esercizio Lo scivolo con attrito [medio]
Un blocco di 8 kg scivola lungo uno scivolo inclinato di 30 gradi, con coefficiente di attrito dinamico 0,25. Quanto vale l'accelerazione?
>>> soluzione
$a = g(\sin 30^\circ - 0{,}25\cos 30^\circ) \approx {{p6|2}}$ m/s². La massa non compare nel risultato.
:::

::: esercizio La rampa e il peso appeso [medio]
Un carrello di 5 kg sta su una rampa liscia inclinata di 25 gradi, collegato da una fune, attraverso una carrucola in cima alla rampa, a un peso di 4 kg che pende nel vuoto. Trova l'accelerazione del sistema e la tensione della fune.
>>> soluzione
Lungo la fune: $9\,a = 4\,g - 5\,g\sin 25^\circ$, da cui $a \approx {{p7a|2}}$ m/s², con il peso che scende. Per il peso: $4\,g - T = 4\,a$, da cui $T \approx {{p7t|1}}$ N.
:::

::: esercizio Un passo di calcolo [medio]
Una persona di 80 kg, con $C A = 0{,}5$ m², cade a 4 m/s nell'aria del pianeta. Calcola l'accelerazione in quell'istante e, con un passo di 0,1 s, la velocità dopo il passo.
>>> soluzione
$a = g - \tfrac12 \rho\,C A\,v^2/m \approx {{p8a|2}}$ m/s². Dopo il passo, $v \approx 4 + {{p8a|2}} \times 0{,}1 \approx {{p8v|2}}$ m/s.
:::

::: esercizio La curva da progettare [medio]
Una curva di 60 m di raggio deve essere percorsa a 36 km/h senza bisogno di attrito. Quale angolo di sopraelevazione serve?
>>> soluzione
$\tan\theta = v^2/(r g) = 10^2/(60 \times {{g|2}})$, da cui $\theta \approx {{p9|1}}$ gradi.
:::

::: esercizio La gocciolina della nebbia [medio]
Una gocciolina d'acqua di 8 micrometri di raggio cade in regime viscoso, con una viscosità dell'aria di $2{,}05 \times 10^{-5}$ Pa·s. Quale velocità limite raggiunge?
>>> soluzione
$v = 2 r^2 \rho_w g/(9\eta) \approx {{p10|1}}$ mm/s.
:::

## Livello avanzato {#avanzato}

::: esercizio La curva piatta sul bagnato [avanzato]
Un rover percorre una curva piatta di 25 m di raggio su una strada bagnata, con coefficiente di attrito statico 0,45. Qual è la velocità massima? Dipende dalla massa del rover?
>>> soluzione
$v_{max} = \sqrt{\mu_s\, g\, r} \approx {{p11|1}}$ m/s. La massa si semplifica, e la velocità massima è la stessa per un rover vuoto e uno carico.
:::

::: esercizio La curva sopraelevata con attrito [avanzato]
Una curva di 50 m di raggio è sopraelevata di 15 gradi, e il coefficiente di attrito statico vale 0,4. Ricava la velocità massima, scomponendo normale e attrito lungo l'orizzontale e la verticale.
>>> soluzione
Con l'attrito diretto verso il basso della pendenza: $N(\cos\theta - \mu\sin\theta) = m g$ e $N(\sin\theta + \mu\cos\theta) = m v^2/r$. Dividendo, $v^2 = r g (\sin\theta + \mu\cos\theta)/(\cos\theta - \mu\sin\theta)$, e $v_{max} \approx {{p12|1}}$ m/s.
:::

::: esercizio Il tiro migliore [avanzato]
Una cassa di 100 kg poggia su un pavimento con coefficiente di attrito statico 0,6. Con quale angolo sopra l'orizzontale conviene tirare la fune per staccarla con la forza minima? Quanto vale quella forza?
>>> soluzione
L'angolo ottimale ha tangente pari al coefficiente: circa {{p13a|0}} gradi. La forza minima vale $\mu_s m g/\sqrt{1 + \mu_s^2} \approx {{p13f|0}}$ N.
:::

::: esercizio La sfera di legno e il galleggiamento [avanzato]
Una sfera di legno di densità 500 kg/m³ e raggio 5 cm cade nell'aria del pianeta, con $C = 0{,}5$. Calcola la velocità limite tenendo conto della spinta di galleggiamento.
>>> soluzione
$v_\ell^2 = 8 g r (\rho_s - \rho)/(3 \rho C)$, con $\rho_s - \rho \approx 456$ kg/m³. Si ottiene $v_\ell \approx {{p14|2}}$ m/s. Senza la correzione il risultato sarebbe più alto di circa il 5 per cento.
:::

::: esercizio La lampada fra due cavi [avanzato]
Una lampada di 12 kg è appesa al centro di due cavi uguali, ciascuno inclinato di 40 gradi sopra l'orizzontale. Quanto vale la tensione di ciascun cavo? Che cosa succede alla tensione se i cavi diventano quasi orizzontali?
>>> soluzione
Per l'equilibrio verticale, $2\,T\sin 40^\circ = m g$, da cui $T \approx {{p15|1}}$ N. Se l'angolo tende a zero, il seno tende a zero e la tensione cresce senza limite: un cavo perfettamente orizzontale non può reggere nessun peso.
:::
