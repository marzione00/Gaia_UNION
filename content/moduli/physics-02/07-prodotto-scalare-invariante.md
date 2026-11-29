---
id: m07
titolo: Perché il prodotto scalare ignora gli assi
sottotitolo: Dalla definizione geometrica alla formula con le componenti, con ogni passaggio giustificato, e che cosa se ne ricava sotto l'arco di roccia
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: prodotto scalare; invarianza del modulo e del prodotto scalare; cambio di assi e rotazioni; componenti cartesiane; prodotto vettoriale; trigonometria e radianti
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafi «Prodotto scalare: misurare l'allineamento» e «Cambio di assi: il vettore resta, le componenti cambiano»; la dimostrazione segue la via classica del teorema del coseno
c-du: -12*10+18*18
c-nu: sqrt(144+324)
c-nv: sqrt(100+324)
c-ct: du/(nu*nv)
c-an: acos(ct)*180/pi
c-hw: 10*cos(20*pi/180)
c-cw: 10*sin(20*pi/180)
---
## Che cosa si vuole dimostrare {#enunciato}

Il prodotto scalare di due vettori ha due definizioni, che i testi presentano spesso una dopo l'altra come se fossero ovviamente la stessa cosa. La prima è geometrica: se $\theta$ è l'angolo fra le due frecce,

$$ \vec a \cdot \vec b = |\vec a|\,|\vec b|\cos\theta . $$

La seconda usa le componenti in un sistema di assi cartesiani ortogonali:

$$ \vec a \cdot \vec b = a_x b_x + a_y b_y + a_z b_z . $$

La prima definizione dipende soltanto dalle frecce, cioè dalle loro lunghezze e dall'angolo fra loro; la seconda dipende dalle componenti, che cambiano quando cambiano gli assi. Se le due definizioni coincidono, la somma dei prodotti delle componenti deve dare lo stesso numero in qualunque sistema di assi ortogonali. È un fatto tutt'altro che evidente, e questo modulo lo dimostra. La dimostrazione è scritta nel piano, con due componenti; il passaggio a tre dimensioni è identico.

## Il primo strumento: il teorema del coseno {#coseno}

In un triangolo con lati $a$, $b$, $c$, dove $\theta$ è l'angolo compreso fra i lati $a$ e $b$, vale

$$ c^2 = a^2 + b^2 - 2ab\cos\theta . $$

Il teorema generalizza quello di Pitagora, che si ritrova per $\theta = 90^\circ$, quando il coseno si annulla. Si dimostra tracciando l'altezza relativa al lato $a$ e applicando Pitagora ai due triangoli rettangoli che si formano; il libro della galassia lo richiama nel paragrafo di trigonometria. Qui lo si usa come risultato noto.

## Il secondo strumento: il modulo con le componenti {#modulo}

In un sistema di assi ortogonali il quadrato del modulo di un vettore è la somma dei quadrati delle sue componenti, $|\vec v|^2 = v_x^2 + v_y^2$. È ancora il teorema di Pitagora, applicato al triangolo rettangolo che ha per cateti le due componenti e per ipotenusa il vettore. L'ipotesi che gli assi siano ortogonali è essenziale: con assi obliqui servirebbe un termine in più.

## La dimostrazione {#dimostrazione}

Si disegnano $\vec a$ e $\vec b$ a partire dallo stesso punto. La freccia che va dalla punta di $\vec b$ alla punta di $\vec a$ è il vettore differenza $\vec a - \vec b$, e le tre frecce formano un triangolo, con l'angolo $\theta$ fra $\vec a$ e $\vec b$.

*Passo 1.* Il teorema del coseno applicato a questo triangolo dà

$$ |\vec a - \vec b|^2 = |\vec a|^2 + |\vec b|^2 - 2\,|\vec a|\,|\vec b|\cos\theta . $$

*Passo 2.* Lo stesso quadrato si calcola con le componenti. Le componenti della differenza sono le differenze delle componenti, quindi

$$ |\vec a - \vec b|^2 = (a_x - b_x)^2 + (a_y - b_y)^2 . $$

*Passo 3.* Si sviluppano i quadrati:

$$ (a_x - b_x)^2 + (a_y - b_y)^2 = (a_x^2 + a_y^2) + (b_x^2 + b_y^2) - 2\,(a_x b_x + a_y b_y) . $$

Le prime due parentesi sono $|\vec a|^2$ e $|\vec b|^2$, per il secondo strumento.

*Passo 4.* Si confrontano le espressioni dei passi 1 e 3. Entrambe danno lo stesso numero, $|\vec a - \vec b|^2$, e contengono gli stessi termini $|\vec a|^2$ e $|\vec b|^2$. Sottraendoli da entrambe le parti e dividendo per $-2$ resta

$$ |\vec a|\,|\vec b|\cos\theta = a_x b_x + a_y b_y . $$

Le due definizioni coincidono. Poiché il membro di sinistra dipende soltanto da lunghezze e angoli, il membro di destra ha lo stesso valore in qualunque sistema di assi ortogonali in cui si calcolino le componenti. La dimostrazione è conclusa.

## Una verifica diretta con la rotazione {#verifica}

La stessa conclusione si può verificare con l'algebra, usando le formule del cambio di assi. Se gli assi ruotano di un angolo $\varphi$, le nuove componenti di $\vec a$ sono $a_x' = a_x\cos\varphi + a_y\sin\varphi$ e $a_y' = -a_x\sin\varphi + a_y\cos\varphi$, e lo stesso vale per $\vec b$. Il prodotto con le nuove componenti è

$$ a_x' b_x' + a_y' b_y' = (a_x\cos\varphi + a_y\sin\varphi)(b_x\cos\varphi + b_y\sin\varphi) + (-a_x\sin\varphi + a_y\cos\varphi)(-b_x\sin\varphi + b_y\cos\varphi) . $$

Sviluppando, i termini in $a_x b_x$ hanno coefficiente $\cos^2\varphi + \sin^2\varphi = 1$, e così quelli in $a_y b_y$. I termini misti $a_x b_y$ e $a_y b_x$ compaiono due volte, con coefficienti $\cos\varphi\sin\varphi$ e $-\sin\varphi\cos\varphi$, e si cancellano. Resta $a_x b_x + a_y b_y$: la verifica conferma il teorema. Con $\vec a = \vec b$ la stessa verifica mostra che anche il modulo è invariante, come si era già visto.

## Che cosa se ne ricava {#conseguenze}

Il teorema trasforma il prodotto scalare in uno strumento di misura degli angoli. Ricavando il coseno dall'uguaglianza, $\cos\theta = (\vec a\cdot\vec b)/(|\vec a|\,|\vec b|)$, l'angolo fra due direzioni si calcola dalle sole componenti, senza goniometro.

Sotto l'arco di roccia a nord della colonia la squadra di Ada Ferri lo verifica sul serio. Con una stazione totale misura le posizioni dei due piedi dell'arco e del punto più alto, e le esprime in un riferimento con l'asse $x$ orizzontale lungo la base e l'asse $y$ verticale. Dalla sommità, il vettore che porta al piede ovest ha componenti $(-12,\ -18)$ m, quello che porta al piede est $(10,\ -18)$ m. Il prodotto scalare vale $(-12)(10) + (-18)(-18) = {{du|0}}$ m², i moduli valgono circa {{nu|2}} m e {{nv|2}} m, e il coseno dell'angolo al vertice vale circa {{ct|3}}. L'angolo è di circa {{an|1}} gradi. La misura diretta con un goniometro appoggiato alla roccia sarebbe stata impossibile.

Il teorema permette anche di riconoscere due vettori perpendicolari: lo sono se e soltanto se il loro prodotto scalare è nullo, perché il coseno di 90 gradi vale zero. E dà subito la disuguaglianza di Cauchy e Schwarz, $|\vec a\cdot\vec b| \le |\vec a|\,|\vec b|$, perché il coseno non supera uno in valore assoluto. In fisica il prodotto scalare misura il lavoro di una forza lungo uno spostamento, $L = \vec F\cdot\vec s$, e il teorema garantisce che il lavoro calcolato da due osservatori con assi diversi sia lo stesso.

## La proiezione su una direzione {#proiezione}

Il teorema ha un'altra conseguenza, forse la più usata in pratica. Se $\hat u$ è un versore, il prodotto scalare $\vec a\cdot\hat u = |\vec a|\cos\theta$ è la componente di $\vec a$ lungo la direzione di $\hat u$, qualunque essa sia. Le componenti cartesiane sono il caso particolare in cui $\hat u$ è uno dei versori degli assi; il prodotto scalare permette di proiettare un vettore su una direzione obliqua senza ruotare gli assi.

La piazzola dei droni della colonia è una striscia orientata da est a ovest, e i droni atterrano verso ovest, cioè con rotta 270 gradi, contro il vento dominante. In un giorno in cui il vento soffia a 10 m/s provenendo da 250 gradi, il vettore velocità dell'aria e il versore della pista formano un angolo di 20 gradi. La componente del vento lungo la pista, che i piloti chiamano vento in prua, vale $10\cos 20^\circ \approx {{hw|2}}$ m/s; la componente perpendicolare, il vento al traverso, vale $10\sin 20^\circ \approx {{cw|2}}$ m/s. Il regolamento della piazzola fissa un limite al vento al traverso, e il calcolo dice in pochi secondi se l'atterraggio è permesso.

## Il prodotto vettoriale e un'identità di Lagrange {#lagrange}

Un ragionamento simile vale per il prodotto vettoriale, il cui modulo è $|\vec a\times\vec b| = |\vec a|\,|\vec b|\sin\theta$, cioè l'area del parallelogramma costruito sui due vettori. Sommando i quadrati del modulo del prodotto vettoriale e del prodotto scalare si ottiene

$$ |\vec a\times\vec b|^2 + (\vec a\cdot\vec b)^2 = |\vec a|^2\,|\vec b|^2\,(\sin^2\theta + \cos^2\theta) = |\vec a|^2\,|\vec b|^2 . $$

È l'identità di Lagrange, e mostra che anche il modulo del prodotto vettoriale è invariante per rotazione degli assi, perché è scritto con grandezze invarianti. Le componenti del prodotto vettoriale cambiano con gli assi come quelle di ogni vettore; il suo modulo resta lo stesso.

## Domande di controllo {#controllo}

::: esercizio Due vettori perpendicolari [base]
Verifica con il prodotto scalare che i vettori $(3,\ 4)$ e $(-8,\ 6)$ sono perpendicolari. Quanto vale l'area del rettangolo che formano?
>>> soluzione
$3 \cdot (-8) + 4 \cdot 6 = 0$, quindi sono perpendicolari. L'area vale il prodotto dei moduli, $5 \times 10 = 50$, che coincide con il modulo del prodotto vettoriale.
:::

::: esercizio Assi obliqui [avanzato]
Con assi non ortogonali, che formano fra loro un angolo $\gamma$, il quadrato del modulo di un vettore di componenti $(v_1,\ v_2)$ vale $v_1^2 + v_2^2 + 2v_1v_2\cos\gamma$. Quale passo della dimostrazione smette di valere, e quale espressione prende allora il prodotto scalare?
>>> soluzione
Cade il secondo strumento, usato nei passi 2 e 3. Ripetendo il calcolo con la nuova formula del modulo si ottiene $\vec a\cdot\vec b = a_1b_1 + a_2b_2 + (a_1b_2 + a_2b_1)\cos\gamma$, che si riduce alla formula usuale per $\gamma = 90^\circ$.
:::
