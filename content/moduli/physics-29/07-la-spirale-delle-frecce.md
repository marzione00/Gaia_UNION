---
id: m07
titolo: La spirale delle frecce
sottotitolo: Dimostrazione scritta su un quaderno appoggiato al monolite di Gibe, per ricavare con la somma di molte piccole frecce l'intensità della figura di una fenditura, trovare dove cadono i suoi minimi e quanto pesano i massimi laterali, e passare poi a un reticolo di molte fenditure, ottenendo la larghezza delle sue righe, il suo potere risolutivo e gli ordini che mancano
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: diffrazione da una fenditura; reticoli di diffrazione; potere risolutivo di un reticolo
fonti: Libro della galassia, capitolo «Diffrazione e potere risolutivo», paragrafi «La diffrazione da una fenditura» e «Reticoli di diffrazione»
---
## Il quaderno sul monolite {#quaderno}

Il monolite di Gibe è una colonna di roccia nera che si alza isolata sulla piana, a mezza giornata di rover dalla base di {{colonia}}. Iñaki Echeverría vi si ferma con Ettore Valsecchi durante una sosta, e sul quaderno appoggiato alla roccia gli propone di ricavare da sé le due formule che usa ogni giorno: la figura di una fenditura e le righe di un reticolo. Lo strumento è uno solo, la somma di onde rappresentate come frecce.

## Le frecce di una fenditura {#frecce}

Si divide una fenditura di larghezza $a$ in moltissime strisce sottili, tutte uguali. Ciascuna manda verso lo schermo un'onda debole, che si rappresenta con una freccia corta, lunga quanto la sua ampiezza e orientata secondo la sua fase. Nella direzione dritta, $\theta = 0$, tutte le onde arrivano in fase: le frecce si mettono in fila una dietro l'altra lungo una retta, e la loro somma è una freccia lunga $E_0$, il campo massimo.

In una direzione inclinata di $\theta$, due strisce vicine, distanti $\delta$, mandano onde con una differenza di cammino $\delta\sin\theta$, e ogni freccia è ruotata di un angolo piccolo rispetto alla precedente. Messe in coda, le frecce abbandonano la retta e si curvano in un arco di cerchio. La lunghezza dell'arco resta $E_0$, perché le frecce sono le stesse; l'angolo di cui ruota l'ultima freccia rispetto alla prima è lo sfasamento fra i due bordi della fenditura,

$$\beta = \frac{2\pi}{\lambda}\,a\sin\theta.$$

Il campo risultante è la corda che unisce l'inizio e la fine dell'arco. Un arco di lunghezza $E_0$ che gira di un angolo $\beta$ appartiene a un cerchio di raggio $r = E_0/\beta$, e la sua corda vale $2r\sin(\beta/2)$. Chiamando $\alpha = \beta/2 = \pi a\sin\theta/\lambda$, il campo vale

$$E = E_0\,\frac{\sin\alpha}{\alpha},$$

e l'intensità, proporzionale al quadrato del campo,

$$I = I_{\max}\left(\frac{\sin\alpha}{\alpha}\right)^{2}.$$

## Minimi e massimi {#minimi}

L'intensità si annulla quando la corda si annulla, cioè quando l'arco si chiude in un cerchio completo, o in due, o in tre: $\beta = 2\pi m$, ovvero $\alpha = m\pi$. In termini di angolo, $a\sin\theta = m\lambda$ con $m$ intero diverso da zero. È la formula dei minimi, ritrovata con un disegno: nel primo minimo la fenditura contiene esattamente una lunghezza d'onda di differenza di cammino fra i bordi, e le frecce fanno un giro intero.

Fra due minimi l'arco si avvolge per un giro e mezzo, due giri e mezzo, e la corda raggiunge un massimo. Il calcolo esatto richiede di risolvere l'equazione $\tan\alpha = \alpha$, che dà $\alpha \approx 1{,}43\pi$ e $\alpha \approx 2{,}46\pi$, un poco prima dei punti di mezzo. Il primo massimo laterale vale $(\sin\alpha/\alpha)^2 \approx 0{,}047$ del centrale, il secondo circa $0{,}016$. Il massimo centrale va da $\alpha = -\pi$ ad $\alpha = +\pi$, ed è largo il doppio dei laterali, che vanno da un multiplo di $\pi$ al successivo. Le frecce mostrano anche perché i laterali sono così deboli: quando la corda è massima, gran parte dell'arco è avvolta in giri completi che si annullano, e soltanto l'ultimo mezzo giro contribuisce.

## Un'apertura rotonda {#rotonda}

Ettore chiede da dove venga il fattore 1,22 del disco di Airy. Iñaki risponde con le stesse frecce. Un'apertura circolare si può dividere in strisce parallele, come una fenditura, con una differenza: le strisce hanno lunghezze diverse. Quelle vicine al centro sono lunghe quanto il diametro, quelle vicine al bordo sono cortissime. Le frecce delle strisce hanno quindi lunghezze diverse, grandi al centro dell'arco e piccole alle estremità. Perché la somma si annulli, l'arco deve avvolgersi un poco più di un giro completo, perché le frecce lunghe del centro si compensino con quelle corte dei bordi, e il primo minimo arriva a un angolo un poco maggiore di quello di una fenditura larga quanto il diametro: $1{,}22\lambda/D$ invece di $\lambda/D$. Il calcolo esatto richiede le funzioni di Bessel, che Airy calcolò a mano nel 1835; le frecce spiegano il segno e l'ordine di grandezza della correzione.

## Molte fenditure {#reticolo}

Ora Iñaki aggiunge un secondo livello. Un reticolo ha $N$ fenditure uguali, a distanza $d$ l'una dall'altra. Ogni fenditura, da sola, dà un campo $E_1$ con la figura appena trovata. Le $N$ fenditure si sommano come $N$ frecce uguali, lunghe $E_1$, ciascuna ruotata rispetto alla precedente dello sfasamento fra fenditure vicine,

$$\varphi = \frac{2\pi}{\lambda}\,d\sin\theta.$$

Quando $\varphi$ è un multiplo di $2\pi$ le $N$ frecce sono allineate, la somma vale $NE_1$ e l'intensità $N^2$ volte quella di una fenditura sola: sono le righe, a $d\sin\theta = m\lambda$. Le $N$ frecce formano un poligono regolare, e la sua corda vale $E_1\sin(N\varphi/2)/\sin(\varphi/2)$, una formula che si ricava come quella dell'arco. Basta un piccolo cambiamento di $\varphi$ perché il poligono si chiuda: la somma si annulla la prima volta quando le frecce fanno un giro completo, cioè per $N\varphi = 2\pi$ in più rispetto alla riga. La riga è quindi larga, in termini di $\varphi$, appena $2\pi/N$ da ciascun lato: più fenditure, righe più sottili. Fra due righe compaiono $N - 1$ zeri e $N - 2$ massimi secondari deboli.

## Il potere risolutivo {#potere}

Ettore ha ora tutto per dimostrare la formula del potere risolutivo. Due lunghezze d'onda, $\lambda$ e $\lambda + \Delta\lambda$, danno righe di ordine $m$ ad angoli vicini. Secondo il criterio di Rayleigh si distinguono quando la riga della seconda cade sul primo zero della prima. La riga della seconda si trova dove $d\sin\theta = m(\lambda + \Delta\lambda)$; il primo zero della prima, accanto alla sua riga, dove la differenza di cammino fra fenditure vicine supera $m\lambda$ di $\lambda/N$, cioè $d\sin\theta = m\lambda + \lambda/N$. Uguagliando,

$$m\,\Delta\lambda = \frac{\lambda}{N}, \qquad R = \frac{\lambda}{\Delta\lambda} = Nm.$$

Il potere risolutivo cresce con il numero di fenditure illuminate e con l'ordine, e resta indipendente dal passo: un reticolo largo e un ordine alto separano righe vicinissime.

## Gli ordini mancanti {#mancanti}

L'intensità di un reticolo è il prodotto dei due fattori: quello delle $N$ fenditure, che decide dove cadono le righe, e quello della fenditura singola, che fa da inviluppo e decide quanto è luminosa ciascuna riga. Se una riga cade proprio su un minimo dell'inviluppo, manca. Succede quando $d\sin\theta = m\lambda$ e insieme $a\sin\theta = m'\lambda$, cioè quando $d/a = m/m'$. Con fenditure larghe metà del passo, $d = 2a$, mancano tutti gli ordini pari: il secondo, il quarto, il sesto. Iñaki ricorda che i costruttori di reticoli giocano proprio con la forma dei solchi per spostare l'inviluppo e mandare la luce nell'ordine voluto.

## Riassunto {#riassunto}

Dividendo una fenditura in molte strisce e sommando le loro onde come frecce, le frecce si dispongono su un arco di cerchio di lunghezza $E_0$, e il campo è la corda: $E = E_0\sin\alpha/\alpha$ con $\alpha = \pi a\sin\theta/\lambda$. L'intensità si annulla quando l'arco si chiude, $a\sin\theta = m\lambda$; i massimi laterali, vicini ad $\alpha = 1{,}43\pi$ e $2{,}46\pi$, valgono il 4,7 e l'1,6 per cento. Per un reticolo di $N$ fenditure le frecce formano un poligono: le righe cadono a $d\sin\theta = m\lambda$, con larghezza proporzionale a $1/N$, e il criterio di Rayleigh dà $R = Nm$. La figura della fenditura singola fa da inviluppo, e per $d/a$ razionale alcuni ordini mancano.

## Domande di controllo {#controllo}

::: esercizio Mezzo giro [base]
In una direzione in cui lo sfasamento fra i bordi della fenditura vale $\beta = \pi$, che forma ha l'arco delle frecce e quanto vale l'intensità rispetto al massimo?
>>> soluzione
L'arco è un semicerchio; la corda è il diametro, $2E_0/\pi$, e l'intensità vale $(2/\pi)^2 \approx 0{,}41$ del massimo.
:::

::: esercizio Gli zeri fra due righe [medio]
Un reticolo illuminato su 5 fenditure: quanti zeri e quanti massimi secondari ci sono fra due righe consecutive?
>>> soluzione
$N - 1 = 4$ zeri e $N - 2 = 3$ massimi secondari.
:::

::: esercizio Il terzo ordine mancante [avanzato]
In un reticolo le fenditure sono larghe un terzo del passo. Quali ordini mancano, e quale frazione dell'intensità massima ha il primo ordine rispetto all'ordine zero?
>>> soluzione
Con $d = 3a$ mancano gli ordini 3, 6, 9. Al primo ordine $\sin\theta = \lambda/d$, quindi $\alpha = \pi a/d = \pi/3$, e l'inviluppo vale $(\sin(\pi/3)/(\pi/3))^2 \approx (0{,}866/1{,}047)^2 \approx 0{,}68$.
:::

::: esercizio Il primo massimo in gradi [medio]
Per una fenditura larga 20 µm illuminata a 600 nm, a quale angolo cade all'incirca il primo massimo laterale, vicino ad $\alpha = 1{,}43\pi$?
>>> soluzione
Da $\alpha = \pi a\sin\theta/\lambda = 1{,}43\pi$ segue $\sin\theta = 1{,}43 \times 600 \times 10^{-9}/2{,}0 \times 10^{-5} \approx 0{,}043$, cioè $\theta \approx 2{,}5°$.
:::
