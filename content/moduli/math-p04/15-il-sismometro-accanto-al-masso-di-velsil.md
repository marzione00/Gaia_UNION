---
id: m15
titolo: Il sismometro accanto al Masso di Velsil
sottotitolo: Un ponte fra le equazioni differenziali e la geofisica; un masso in bilico che registra i terremoti del passato, la soglia di accelerazione che lo farebbe cadere, il sismometro come oscillatore smorzato, l'equazione caratteristica con le sue tre famiglie di soluzioni e la scelta dello smorzamento
tipo: ponte
livello: applica
minuti: 40
luogo: raro:masso
concetti: oscillazioni ed equazioni del secondo ordine; equazioni differenziali del primo ordine; derivata seconda e convessità; esponenziale e legge di composizione
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «Equazioni del secondo ordine e oscillazioni» e «Quando l'incognita è una funzione del tempo», e problema AV-P04.10; uso delle rocce in bilico per stimare lo scuotimento del suolo negli ultimi millenni; soglia quasi statica di ribaltamento pari all'accelerazione di gravità per la tangente dell'angolo di ribaltamento; principio del sismometro a massa e molla; le dimensioni del masso e i parametri dello strumento sono di fantasia
---
## Un masso che ricorda {#masso}

Il Masso di Velsil pesa circa 490 tonnellate e sta in bilico su un piedistallo di roccia più stretto, consumato in basso dalla sabbia che il vento fa rimbalzare vicino al suolo. Resta in equilibrio finché la verticale che passa per il suo baricentro cade dentro la base d'appoggio. La gravità del pianeta, {{gRel|2}} volte quella terrestre, ne fissa il peso, circa 3800 kilonewton, mentre la condizione di equilibrio dipende soltanto dalla geometria. Un terremoto con accelerazioni pari a una frazione apprezzabile della gravità lo farebbe cadere. Per questo i geologi usano le rocce in bilico come testimoni: se un masso così è ancora in piedi, il suolo non ha mai tremato abbastanza da rovesciarlo da quando ha assunto quella forma.

Olimpia Sbaraglia ha installato accanto al masso un sismometro, e porta i suoi dati alla classe di Gilberta Mazzocchi. Ninfa Bellagamba chiede due cose: quanto deve tremare il suolo per far cadere il masso, e come fa lo strumento a misurare il tremore.

## La soglia del masso {#soglia}

Olimpia ha misurato il masso. Il suo baricentro sta circa 2,4 m sopra la base d'appoggio, e il bordo della base dista circa 0,6 m dalla verticale del baricentro. Se il suolo accelera orizzontalmente con accelerazione $a$, nel riferimento del masso compare una spinta apparente orizzontale proporzionale ad $a$, che si somma al peso. Il masso comincia a ruotare attorno al bordo della base quando la risultante delle due spinte passa fuori dall'appoggio, cioè quando $a/g$ supera il rapporto fra la distanza del bordo e l'altezza del baricentro. Detto $\alpha$ l'angolo fra la verticale e la retta che va dal baricentro al bordo, la soglia è
$$a=g\tan\alpha=g\cdot\frac{0{,}6}{2{,}4}=0{,}25\,g.$$
Ninfa nota che la soglia, espressa come frazione di $g$, è la stessa su ogni pianeta: dipende soltanto dalla forma del masso. Sul pianeta corrisponde a circa 1,9 m/s². Olimpia precisa che questa è una soglia quasi statica, valida per scosse lente; per scosse rapide il masso può resistere ad accelerazioni un po' più grandi, perché non fa in tempo a ruotare.

## Una massa appesa a una molla {#sismometro}

Il sismometro di Olimpia contiene una massa appesa a una molla dentro una scatola fissata al suolo. Quando il suolo si muove, la scatola si muove con esso, mentre la massa, per inerzia, tende a restare ferma: lo strumento misura lo spostamento $y$ della massa rispetto alla scatola. Gilberta scrive l'equazione del moto della massa, quando il suolo si è fermato: la molla richiama la massa con una forza proporzionale a $y$, e uno smorzatore la frena con una forza proporzionale alla velocità $y'$. Divisa per la massa, l'equazione è
$$y''+2\zeta\omega_0\,y'+\omega_0^2\,y=0,$$
dove $\omega_0$ è la pulsazione propria dello strumento e $\zeta$ un numero puro che misura lo smorzamento. È un'equazione del secondo ordine: servono due dati iniziali, la posizione e la velocità, per individuare la soluzione.

## Senza smorzamento {#libero}

Gilberta comincia dal caso senza smorzatore, $\zeta=0$: $y''+\omega_0^2y=0$. Le soluzioni sono $y=A\cos(\omega_0t)+B\sin(\omega_0t)$, e i due dati iniziali fissano le due costanti: $A$ è la posizione iniziale, $B$ la velocità iniziale divisa per $\omega_0$. La massa oscillerebbe per sempre. Gilberta dimostra che la soluzione con quei dati è unica. La differenza $w$ fra due soluzioni risolve la stessa equazione con dati nulli, e la quantità $w'^2+\omega_0^2w^2$ ha derivata $2w'\,(w''+\omega_0^2w)=0$; è quindi costante e inizialmente nulla, e poiché è una somma di quadrati, $w$ è sempre nulla. Ninfa riconosce nella quantità conservata l'energia della molla e della massa, a meno di un fattore.

## L'equazione caratteristica {#caratteristica}

Con lo smorzatore Gilberta cerca soluzioni della forma $e^{rt}$. Sostituendo, ogni termine contiene $e^{rt}$, che non si annulla mai, e resta l'equazione caratteristica
$$r^2+2\zeta\omega_0\,r+\omega_0^2=0,\qquad r=-\zeta\omega_0\pm\omega_0\sqrt{\zeta^2-1}.$$
I tre casi del discriminante danno tre famiglie. Se $\zeta>1$ ci sono due radici reali negative, e le soluzioni sono somme di due esponenziali decrescenti: la massa torna a zero senza oscillare, lentamente. Se $\zeta=1$ c'è una radice doppia, e le soluzioni sono $(A+Bt)\,e^{-\omega_0t}$: il ritorno più rapido senza oscillazioni. Il fattore $t$ è necessario, perché due copie della stessa esponenziale non darebbero due costanti indipendenti. Se $\zeta<1$ le radici sono complesse coniugate, $-\zeta\omega_0\pm i\,\omega_d$ con $\omega_d=\omega_0\sqrt{1-\zeta^2}$, e le soluzioni reali sono $e^{-\zeta\omega_0t}\bigl(A\cos\omega_dt+B\sin\omega_dt\bigr)$: oscillazioni la cui ampiezza decresce in modo esponenziale.

## La scelta dello smorzamento {#scelta}

Lo strumento di Olimpia ha un periodo proprio di un secondo, quindi $\omega_0=2\pi$ al secondo. Con uno smorzamento debole, $\zeta=0{,}05$, dopo un colpo la massa continuerebbe a oscillare a lungo: l'ampiezza si riduce di un fattore $e^{-0{,}31t}$, e dopo dieci secondi resta ancora il 4% del valore iniziale. Le oscillazioni dello strumento si mescolerebbero a quelle del suolo, e il tracciato sarebbe difficile da leggere. Con uno smorzamento forte, $\zeta=2$, la massa tornerebbe a zero senza oscillare, ma con lentezza, perché una delle due radici, circa $-1{,}7$ al secondo, è piccola: lo strumento risponderebbe in ritardo alle scosse brevi.

Olimpia racconta che i sismometri si regolano spesso vicino a $\zeta=0{,}7$, poco sotto lo smorzamento critico. Con questo valore l'ampiezza dopo un secondo si riduce a circa l'1%, e lo strumento segue bene le vibrazioni del suolo in un'ampia gamma di frequenze. Ninfa osserva che la scelta è un compromesso fra due difetti, come la scelta del passo nelle derivate dai dati.

## Che cosa registra lo strumento {#registra}

Ninfa chiede che cosa misuri il sismometro mentre il suolo trema. Gilberta aggiunge all'equazione un termine che rappresenta il moto del suolo: nel riferimento della scatola, l'accelerazione del suolo compare come una spinta sulla massa. Olimpia descrive il comportamento che ne segue. Per vibrazioni del suolo molto più rapide dell'oscillazione propria, la massa resta quasi ferma nello spazio, e lo spostamento misurato rispetto alla scatola riproduce lo spostamento del suolo. Per vibrazioni molto più lente, la massa segue il suolo, e la piccola deformazione della molla risulta proporzionale all'accelerazione del suolo. Lo stesso strumento misura quindi spostamenti per le onde rapide e accelerazioni per quelle lente, e lo smorzamento vicino a 0,7 rende regolare il passaggio fra i due comportamenti. Per confrontare i dati con la soglia del masso, Olimpia usa le accelerazioni: finora la scossa più forte registrata ha raggiunto circa un decimo di $g$, ben al di sotto del quarto che lo farebbe cadere.

## Che cosa resta {#bilancio}

Un masso in bilico cade quando l'accelerazione orizzontale del suolo supera una frazione di $g$ fissata dalla sua geometria, e la sua presenza limita l'intensità dei terremoti del passato. Il sismometro è un oscillatore smorzato descritto da un'equazione lineare del secondo ordine a coefficienti costanti. Le soluzioni si cercano nella forma $e^{rt}$, e l'equazione caratteristica dà tre famiglie: due esponenziali per uno smorzamento forte, una radice doppia con il fattore $t$ per lo smorzamento critico, oscillazioni smorzate per uno smorzamento debole. Senza smorzamento si conserva una quantità, l'energia, che dimostra anche l'unicità delle soluzioni.

## Domande di controllo {#controllo}

::: esercizio Due dati per un'oscillazione [base]
Risolvi $y''+4y=0$ con $y(0)=1$ e $y'(0)=-2$, e verifica che $y'^2+4y^2$ è costante.
>>> soluzione
$y=\cos2t-\sin2t$. Allora $y'=-2\sin2t-2\cos2t$, e $y'^2+4y^2=4(\sin2t+\cos2t)^2+4(\cos2t-\sin2t)^2=8$, costante.
:::

::: esercizio Un masso più tozzo [base]
Un altro masso ha il baricentro a 1,5 m d'altezza e il bordo della base a 0,9 m dalla verticale del baricentro. Quale accelerazione orizzontale, come frazione di $g$, lo farebbe ribaltare?
>>> soluzione
$\tan\alpha=0{,}9/1{,}5=0{,}6$: serve un'accelerazione di circa $0{,}6\,g$. Un masso più tozzo è un testimone meno sensibile.
:::

::: esercizio Smorzamento critico [medio]
Con $\omega_0=2\pi$ al secondo e $\zeta=1$, scrivi la soluzione con $y(0)=1$ e $y'(0)=0$.
>>> soluzione
$y=(A+Bt)e^{-2\pi t}$ con $A=1$; da $y'(0)=B-2\pi A=0$ segue $B=2\pi$. Quindi $y=(1+2\pi t)\,e^{-2\pi t}$.
:::

::: esercizio Uno smorzamento debole [medio]
Con $\omega_0=2\pi$ al secondo e $\zeta=0{,}05$, dopo quanti secondi l'ampiezza delle oscillazioni libere si riduce a un decimo?
>>> soluzione
L'ampiezza decresce come $e^{-\zeta\omega_0t}=e^{-0{,}314\,t}$. Serve $0{,}314\,t=\ln10\approx2{,}30$, cioè $t\approx7{,}3$ s, più di sette oscillazioni.
:::
