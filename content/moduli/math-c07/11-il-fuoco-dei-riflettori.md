---
id: m11
titolo: Il fuoco dei riflettori
sottotitolo: Dialogo nelle serre abbandonate, fra le lampade che consumavano più energia di quanta ne valesse il raccolto, sulla forma dei loro riflettori: la parabola come luogo dei punti equidistanti da un fuoco e da una direttrice, la posizione della lampada e il completamento del quadrato che trova vertice e fuoco
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:serre-abbandonate
concetti: parabola, fuoco e direttrice; riduzione a forma canonica; luogo geometrico; distanza fra due punti; distanza di un punto da una retta
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Parabola: equidistanza da punto e retta» e «Riduzione delle coniche alla forma canonica»; il dialogo è di fantasia
c-fl: flux
---
## La scena {#scena}

Le Domus vitreae Arne sono state abbandonate sei anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di fila. Il flusso della stella, {{fl|2}} volte quello che la Terra riceve dal Sole, obbligava a illuminare le colture con lampade, e l'energia costava più del raccolto. I telai sono rotti, e qualche pianta delle vecchie colture è tornata selvatica.

Isotta Vannucci, la coltivatrice delle Domus vitreae Orara, vuole recuperare i riflettori delle lampade per le serre di {{colonia}}. Sono gusci metallici lucidi, larghi 40 centimetri e profondi 10. Con lei ci sono Ludmilla Ghislieri e Fulvio Gherardesca, che porta un metro e un quaderno.

## Il dialogo {#dialogo}

**Isotta.** Le lampade nuove sono più piccole delle vecchie. Se le monto in questi riflettori, dove devo mettere il punto luminoso perché la luce scenda tutta dritta sulle piante?

**Ludmilla.** Nel fuoco del riflettore, se il riflettore è una parabola. Fulvio, che cos'è una parabola?

**Fulvio.** Il luogo dei punti equidistanti da un punto fisso, il fuoco, e da una retta fissa, la direttrice. Con il fuoco in $(0,p)$ e la direttrice $y=-p$, l'equazione è $x^2=4py$.

**Ludmilla.** Da dove viene?

**Fulvio.** Un punto $P(x,y)$ dista dal fuoco $\sqrt{x^2+(y-p)^2}$ e dalla direttrice $|y+p|$. Le due distanze sono positive o nulle, e uguagliare i quadrati lascia la condizione equivalente, cioè $x^2+y^2-2py+p^2=y^2+2py+p^2$. Restano $x^2=4py$.

**Isotta.** E il mio riflettore? Come faccio a sapere dov'è il fuoco?

**Ludmilla.** Mettiamo il vertice, il punto più basso del guscio, nell'origine, con l'asse $y$ verso l'alto. Il bordo è largo 40 centimetri, quindi i punti del bordo hanno $x=\pm20$, e stanno a 10 centimetri di altezza.

**Fulvio.** Allora il punto $(20,10)$ sta sulla parabola: $400=4p\cdot10$, quindi $p=10$. Il fuoco è a 10 centimetri sopra il vertice.

**Isotta.** Proprio all'altezza del bordo. Strano.

**Ludmilla.** Dipende dalle misure di questo riflettore, largo il quadruplo della sua profondità. Un riflettore più profondo avrebbe il fuoco sotto il bordo, uno più piatto sopra. In generale, per un guscio largo $L$ e profondo $h$, il punto $(L/2,h)$ dà $L^2/4=4ph$, cioè $p=L^2/(16h)$.

**Isotta.** E perché la luce, dal fuoco, esce parallela?

**Ludmilla.** È la proprietà più famosa della parabola. In ogni punto della curva, la tangente forma angoli uguali con la retta che va al fuoco e con la retta parallela all'asse. Un raggio che parte dal fuoco e colpisce il riflettore si riflette con angolo uguale a quello d'incidenza, e quindi esce parallelo all'asse. Vale anche al contrario: i raggi che arrivano paralleli all'asse si concentrano tutti nel fuoco. Per questo le antenne paraboliche raccolgono i segnali deboli.

**Fulvio.** Se Isotta mette la lampada un po' più in basso del fuoco?

**Ludmilla.** I raggi riflessi si allargano, e la luce si disperde su un'area più grande. Se la mette più in alto, i raggi si incrociano davanti al riflettore e poi si allargano. In entrambi i casi l'illuminazione è meno uniforme. Con le lampade nuove, che sono piccole, la posizione del fuoco conta ancora di più.

**Isotta.** Nel registro delle serre vecchie ho trovato un'altra cosa. Accanto ai riflettori c'era scritta un'equazione: $y=\tfrac1{40}x^2-x+10$. È lo stesso riflettore?

**Ludmilla.** Proviamo. Fulvio, completa il quadrato.

**Fulvio.** Raccolgo $\tfrac1{40}$: $y=\tfrac1{40}(x^2-40x)+10$. Dentro la parentesi aggiungo e tolgo 400: $y=\tfrac1{40}\big((x-20)^2-400\big)+10=\tfrac1{40}(x-20)^2$. Il vertice è in $(20,0)$.

**Ludmilla.** E la distanza fra vertice e fuoco?

**Fulvio.** Con la forma $y=a(x-h)^2+k$ si ha $p=1/(4a)$. Qui $a=\tfrac1{40}$, quindi $p=10$. È lo stesso riflettore, solo con l'origine spostata di 20 centimetri: il disegnatore aveva messo l'origine sul bordo sinistro invece che sul vertice.

**Isotta.** Allora il fuoco è in $(20,10)$ nel suo sistema, e la direttrice è la retta $y=-10$.

**Ludmilla.** Esatto. La forma dell'equazione dipende dalla posizione degli assi, mentre la parabola, il fuoco e la direttrice restano gli stessi. Completare il quadrato serve proprio a ritrovare la forma canonica, quella che mostra subito vertice e fuoco.

**Isotta.** Nel magazzino ci sono anche riflettori a calotta sferica, più facili da costruire. Funzionano allo stesso modo?

**Ludmilla.** Vicino al vertice sì, ai bordi no. Fulvio, prendi una circonferenza che passa per il vertice, con il centro sull'asse a 20 centimetri di altezza, il doppio di $p$. Quanto vale $y$ quando $x=10$?

**Fulvio.** La circonferenza è $x^2+(y-20)^2=400$, e la parte bassa è $y=20-\sqrt{400-x^2}$. Con $x=10$ viene $20-\sqrt{300}\approx2{,}68$ centimetri. La parabola dà $100/40=2{,}5$. La differenza è meno di due millimetri.

**Ludmilla.** E con $x=20$, al bordo del riflettore?

**Fulvio.** La circonferenza dà $20-\sqrt0=20$ centimetri, la parabola 10. Il doppio.

**Ludmilla.** Ecco il motivo. Vicino al vertice una calotta sferica di raggio $2p$ quasi coincide con la parabola, e rimanda i raggi verso un punto a distanza $p$ dal vertice. Lontano dall'asse le due curve si separano, e i raggi riflessi dalla calotta mancano il fuoco. Per questo i telescopi a specchio sferico usano specchi poco profondi rispetto alla loro larghezza, oppure aggiungono una lente correttrice.

**Isotta.** Allora per un riflettore largo il quadruplo della profondità serve la parabola vera.

**Ludmilla.** Proprio così. Un riflettore molto più piatto, largo per esempio venti volte la sua profondità, si potrebbe sostituire con una calotta con un errore piccolo. Il tuo è troppo profondo.

**Fulvio.** Le antenne ramificate della colonia, allora, usano la parabola all'incontrario: raccolgono i raggi paralleli che arrivano da lontano e li mandano nel fuoco, dove c'è il ricevitore.

**Ludmilla.** È la stessa proprietà letta nell'altro verso. I raggi che arrivano paralleli all'asse si riflettono tutti verso il fuoco, e il segnale si concentra.

## Che cosa resta {#bilancio}

La parabola è il luogo dei punti equidistanti da un fuoco e da una direttrice, e con il vertice nell'origine ha equazione $x^2=4py$. Le misure di un riflettore, larghezza e profondità, determinano $p$ e quindi la posizione del fuoco. La proprietà di riflessione spiega perché la luce di una lampada posta nel fuoco esce parallela all'asse. Un'equazione della forma $y=ax^2+bx+c$ si porta alla forma canonica completando il quadrato, e la distanza fra vertice e fuoco è $1/(4a)$. Isotta porta via dodici riflettori, e un segno sul bordo di ciascuno indica l'altezza del fuoco.

## Domande di controllo {#controllo}

::: esercizio Un riflettore più profondo [avanzato]
Un riflettore parabolico è largo 40 cm e profondo 20 cm. A quale altezza sopra il vertice sta il fuoco? Sta sopra o sotto il bordo?
>>> soluzione
Con $p=L^2/(16h)=1600/320=5$ cm, il fuoco sta a 5 cm sopra il vertice, sotto il bordo, che è a 20 cm. Più il riflettore è profondo, più il fuoco è dentro il guscio.
:::

::: esercizio Vertice e fuoco [avanzato]
Trova vertice, fuoco e direttrice della parabola $y=x^2-6x+11$.
>>> soluzione
Completando il quadrato: $y=(x-3)^2+2$, con vertice $(3,2)$. Con $a=1$, $p=1/4$: il fuoco è $(3;2{,}25)$ e la direttrice $y=1{,}75$.
:::

::: esercizio La definizione [avanzato]
Verifica che il punto $(20,10)$ è equidistante dal fuoco $(0,10)$ e dalla direttrice $y=-10$ della parabola $x^2=40y$.
>>> soluzione
La distanza dal fuoco è $\sqrt{400+0}=20$. La distanza dalla direttrice è $|10-(-10)|=20$. Le due distanze sono uguali, come richiede la definizione.
:::
