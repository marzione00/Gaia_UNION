---
unit: gradiente-e-retropropagazione-1
titolo: Neurone artificiale e approssimazione universale
sottotitolo: Rette sfumate che si combinano in un confine curvo
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Funzione XOR e separabilità lineare
Una lampada ha due interruttori, uno in basso e uno in alto. È accesa quando gli interruttori sono in posizioni diverse, spenta quando sono uguali. Disegna i quattro casi come i quattro angoli di un quadrato. Riesci a dividere con una retta gli angoli accesi da quelli spenti?
:::

Nessuna retta ci riesce: gli angoli accesi stanno su una diagonale e quelli spenti sull'altra. Una regressione logistica, che traccia un confine solo, si ferma qui. Due rette bastano, se qualcuno sa combinarle.

## L'idea in parole {#idea}

::: idea Sentinelle e capitano
Ogni sentinella guarda il campo da un punto fisso e sa rispondere a una sola domanda: di qua o di là dalla mia linea? Risponde con una voce più o meno decisa, secondo la distanza dalla linea. Il capitano ascolta tutte le voci, dà a ognuna un peso e decide. Con tre sentinelle può riconoscere un triangolo, con venti quasi qualunque forma.
:::

Le sentinelle sono i neuroni **nascosti**, il capitano è il neurone di **uscita**. Nessuno assegna le linee a mano: si imparano dai dati, insieme ai pesi del capitano.

L'analogia ha due limiti.

- Le sentinelle conoscono la loro linea. Un neurone è una somma pesata seguita da una curva, e il significato della sua linea lo scopriamo noi, guardando.
- Il nome viene dal cervello. Le cellule nervose vere lavorano nel tempo, con impulsi e chimica: di loro qui resta soltanto uno schema.

## L'esperimento guidato {#esperimento}

::: previsione Neuroni nascosti per una frontiera chiusa
Un gruppo di punti sta al centro, l'altro lo circonda come un anello. Quanti neuroni nascosti servono, come minimo, per chiudere il gruppo di mezzo in una figura limitata?
( ) Uno.
( ) Due.
(x) Tre.
( ) Almeno dieci, perché il confine è curvo.
>>> esito
Con una o due rette la zona resta aperta da qualche parte. Con tre si chiude un triangolo. Nel laboratorio una rete con tre neuroni, dopo $400$ giri, sbaglia $0$ punti visti su $90$ e il $4{,}1\%$ dei punti nuovi. Con due neuroni sbaglia ancora il $17{,}4\%$ dei nuovi.
:::

::: laboratorio neuroni
{"vista":"confine","scelte":[{"nome":"anello","dati":"anelli","neuroni":3,"momento":0},{"nome":"scacchiera","dati":"scacchi","neuroni":4,"momento":0},{"nome":"due mezzelune","dati":"lune","neuroni":4,"momento":0}]}
---
Premi il tasto di avvio e guarda le rette tratteggiate spostarsi mentre la rete impara. Poi togli l'attivazione, e prova la scacchiera con due neuroni soltanto.
:::

Senza attivazione anche otto neuroni producono una retta sola, e sull'anello la rete sbaglia un punto nuovo su due.

## Il formalismo {#formalismo}

::: lettura Un neurone
{"w":424,"h":188,"items":[{"t":"circle","p":[40,34,17],"c":"ax","vuoto":true},{"t":"text","p":[40,40],"s":"x","sub":"1","size":17,"i":true},{"t":"arrow","p":[58,34,170,79.24],"c":"force2","w":2.4,"parte":"w"},{"t":"text","p":[108,30],"s":"w","sub":"1","size":16,"c":"force2","i":true,"parte":"w"},{"t":"circle","p":[40,92,17],"c":"ax","vuoto":true},{"t":"text","p":[40,98],"s":"x","sub":"2","size":17,"i":true},{"t":"arrow","p":[58,92,170,92.0],"c":"force2","w":2.4,"parte":"w"},{"t":"text","p":[108,82],"s":"w","sub":"2","size":16,"c":"force2","i":true,"parte":"w"},{"t":"circle","p":[40,150,17],"c":"ax","vuoto":true},{"t":"text","p":[40,156],"s":"x","sub":"3","size":17,"i":true},{"t":"arrow","p":[58,150,170,104.76],"c":"force2","w":2.4,"parte":"w"},{"t":"text","p":[108,152],"s":"w","sub":"3","size":16,"c":"force2","i":true,"parte":"w"},{"t":"circle","p":[194,92,24],"c":"force","vuoto":true,"w":2.6,"parte":"z"},{"t":"text","p":[194,99],"s":"Σ","size":22,"c":"force","parte":"z"},{"t":"arrow","p":[194,158,194,118],"c":"force","w":2.2,"parte":"z"},{"t":"text","p":[194,176],"s":"b","size":17,"c":"force","i":true,"parte":"z"},{"t":"arrow","p":[219,92,262,92],"c":"ax","w":2.4},{"t":"text","p":[240,82],"s":"z","size":16,"c":"force","i":true,"parte":"z"},{"t":"rect","p":[264,62,76,60],"c":"force3","r":6,"vuoto":true,"parte":"f"},{"t":"poly","pts":[[272,112],[288,111],[296,104],[302,92],[308,80],[316,73],[332,72]],"c":"force3","w":3,"parte":"f"},{"t":"arrow","p":[341,92,392,92],"c":"accent","w":2.6,"parte":"a"},{"t":"text","p":[406,98],"s":"a","size":19,"c":"accent","i":true,"parte":"a"},{"t":"text","p":[302,142],"s":"attivazione","size":14.5,"c":"force3","parte":"f"}]}
---
Gli ingressi si sommano con i loro pesi e con una soglia. Una funzione fissa piega il risultato.

$$\parte{a}{a}=\parte{f}{\varphi}\big(\parte{w}{w_1x_1+\dots+w_nx_n}+\parte{z}{b}\big)$$

[w] ingressi pesati : ogni peso dice quanto conta un ingresso, e in quale verso
[z] soglia : sposta la retta senza girarla; la somma completa si chiama $z$
[f] attivazione : una curva uguale per tutto lo strato, che rende utile mettere più strati
[a] uscita : il numero che passa ai neuroni dello strato seguente
:::

Le attivazioni più usate sono tre: $\tanh z$, che va da $-1$ a $1$; la logistica $\sigma(z)$, che va da $0$ a $1$; la **rampa** $\max(0,z)$, chiamata in inglese *ReLU*, che lascia passare i valori positivi e spegne gli altri.

**Uno strato** è un gruppo di neuroni che leggono gli stessi ingressi. I loro pesi formano una matrice, con una riga per neurone. Una rete **densa** mette gli strati in fila:

$$a^{(0)}=x,\qquad a^{(k)}=\varphi\big(W^{(k)}a^{(k-1)}+b^{(k)}\big),\qquad k=1,\dots,L.$$

L'ultimo strato usa di solito un'attivazione diversa: nessuna per prevedere un numero, la logistica per due classi, la softmax per molte.

**Quanti pesi.** Fra uno strato di $n$ neuroni e uno di $m$ ci sono $m(n+1)$ numeri da imparare, soglie comprese. Una rete $2$-$3$-$1$ ne ha $3\cdot3+1\cdot4=13$.

::: lettura Tre rette, un triangolo
{"w":460,"h":206,"items":[{"t":"line","p":[149.2,3.2,53.3,169.3],"c":"force2","w":2.4,"dash":true,"parte":"n"},{"t":"line","p":[36.1,139.5,227.9,139.5],"c":"force2","w":2.4,"dash":true,"parte":"n"},{"t":"line","p":[210.7,169.3,114.8,3.2],"c":"force2","w":2.4,"dash":true,"parte":"n"},{"t":"poly","pts":[[132.0,33.0],[70.5,139.5],[193.5,139.5]],"close":true,"w":3.2,"c":"accent","parte":"u"},{"t":"circle","p":[132,100.0,5],"c":"force"},{"t":"circle","p":[148.0,92.0,5],"c":"force"},{"t":"circle","p":[116.0,96.0,5],"c":"force"},{"t":"circle","p":[136.0,120.0,5],"c":"force"},{"t":"circle","p":[120.0,116.0,5],"c":"force"},{"t":"circle","p":[152.0,112.0,5],"c":"force"},{"t":"circle","p":[136.0,80.0,5],"c":"force"},{"t":"circle","p":[209.1,92.3,5],"c":"ax"},{"t":"circle","p":[194.9,57.8,5],"c":"ax"},{"t":"circle","p":[166.2,33.9,5],"c":"ax"},{"t":"circle","p":[129.7,26.0,5],"c":"ax"},{"t":"circle","p":[93.8,36.0,5],"c":"ax"},{"t":"circle","p":[66.5,61.6,5],"c":"ax"},{"t":"circle","p":[54.3,96.9,5],"c":"ax"},{"t":"circle","p":[59.9,133.8,5],"c":"ax"},{"t":"circle","p":[82.0,163.9,5],"c":"ax"},{"t":"circle","p":[115.6,180.2,5],"c":"ax"},{"t":"circle","p":[152.9,179.2,5],"c":"ax"},{"t":"circle","p":[185.4,160.9,5],"c":"ax"},{"t":"circle","p":[205.7,129.5,5],"c":"ax"},{"t":"text","p":[262,62],"s":"una retta per neurone","size":15,"c":"force2","a":"start","parte":"n"},{"t":"text","p":[262,104],"s":"l’uscita accetta chi","size":15,"c":"accent","a":"start","parte":"u"},{"t":"text","p":[262,123],"s":"le soddisfa tutte e tre","size":15,"c":"accent","a":"start","parte":"u"}]}
---
Tre neuroni nascosti chiudono il gruppo di mezzo. Se le tre voci sono quasi $1$ dal lato buono e quasi $0$ dall'altro, basta che l'uscita chieda una somma vicina a $3$:

$$\parte{u}{p=\sigma\big(c\,(a_1+a_2+a_3-2{,}5)\big)}$$

[n] neuroni nascosti : una retta tratteggiata ciascuno, con il suo lato buono
[u] uscita : supera $\tfrac12$ soltanto dentro il triangolo; il numero $c$ decide quanto è netto il bordo
:::

::: legge Necessità di un'attivazione non lineare
Se $\varphi$ è l'identità, una rete con quanti strati si vuole calcola $Mx+c$, con una matrice sola. Il confine fra due classi resta una retta.
:::

::: legge Approssimazione universale
Sia $f$ una funzione continua su un insieme chiuso e limitato. Se l'attivazione è continua e diversa da un polinomio, per ogni errore $\varepsilon>0$ esiste una rete con **un solo** strato nascosto che si discosta da $f$ meno di $\varepsilon$ in ogni punto.
:::

Il teorema dice che la rete **esiste**. Tace su quanti neuroni servono, che possono essere moltissimi, e su come trovare i pesi. Con più strati la stessa funzione può costare molto meno: ogni strato piega ciò che il precedente ha già piegato.

::: approfondimento Storia del percettrone
Nel $1943$ Warren McCulloch e Walter Pitts descrissero un neurone come un piccolo calcolo logico. Nel $1958$ Frank Rosenblatt presentò il *perceptron*, un solo strato che imparava dagli errori, e i giornali parlarono di macchine pensanti. Nel $1969$ Marvin Minsky e Seymour Papert mostrarono con precisione che cosa uno strato solo non può calcolare, e la lampada con due interruttori divenne l'esempio più citato. Che più strati bastassero era noto. Mancava un modo pratico di trovarne i pesi: è l'argomento della prossima lezione.
:::

## Le dimostrazioni {#dimostrazione}

**Necessità di un'attivazione non lineare.** Con $\varphi$ identità, due strati danno

$$W_2(W_1x+b_1)+b_2=(W_2W_1)x+(W_2b_1+b_2),$$

che ha la forma di uno strato con matrice $W_2W_1$. Si ripete per ogni strato in più. $\square$

**Un neurone non accende la lampada.** Cerchiamo $w_1,w_2,b$ con $w_1x_1+w_2x_2+b$ positivo in $(0,1)$ e $(1,0)$, negativo o nullo in $(0,0)$ e $(1,1)$. Sommando le prime due condizioni si ha $w_1+w_2+2b>0$. Sommando le altre due si ha $w_1+w_2+2b\le0$. Le due conclusioni si contraddicono. $\square$

**Una rampa in più, una piega in più.** Con un ingresso solo, uno strato di $n$ rampe seguito da una somma pesata dà una funzione lineare a tratti. Ogni rampa cambia pendenza in un solo punto, dove $w_ix+b_i=0$. La somma cambia pendenza al massimo in $n$ punti, quindi ha al massimo $n+1$ tratti. $\square$

**In profondità le pieghe si moltiplicano.** Due rampe disegnano una tenda sull'intervallo da $0$ a $1$:

$$T(x)=2\max(0,x)-4\max\big(0,x-\tfrac12\big).$$

::: lettura La tenda ripetuta
{"w":430,"h":188,"items":[{"t":"line","p":[26,132,144.7,132],"c":"muted","w":1.4},{"t":"line","p":[26,132,26,24.0],"c":"muted","w":1.4},{"t":"poly","pts":[[26.0,132.0],[82.0,32.0],[138.0,132.0]],"c":"force","w":3,"parte":"t"},{"t":"text","p":[82.0,156],"s":"uno strato","size":14.5,"c":"ax"},{"t":"text","p":[82.0,176],"s":"2 tratti","size":14.5,"c":"force","parte":"t"},{"t":"line","p":[164,132,282.7,132],"c":"muted","w":1.4},{"t":"line","p":[164,132,164,24.0],"c":"muted","w":1.4},{"t":"poly","pts":[[164.0,132.0],[192.0,32.0],[220.0,132.0],[248.0,32.0],[276.0,132.0]],"c":"force2","w":3,"parte":"t"},{"t":"text","p":[220.0,156],"s":"due strati","size":14.5,"c":"ax"},{"t":"text","p":[220.0,176],"s":"4 tratti","size":14.5,"c":"force2","parte":"t"},{"t":"line","p":[302,132,420.7,132],"c":"muted","w":1.4},{"t":"line","p":[302,132,302,24.0],"c":"muted","w":1.4},{"t":"poly","pts":[[302.0,132.0],[316.0,32.0],[330.0,132.0],[344.0,32.0],[358.0,132.0],[372.0,32.0],[386.0,132.0],[400.0,32.0],[414.0,132.0]],"c":"accent","w":3,"parte":"t"},{"t":"text","p":[358.0,156],"s":"tre strati","size":14.5,"c":"ax"},{"t":"text","p":[358.0,176],"s":"8 tratti","size":14.5,"c":"accent","parte":"t"}]}
---
Applicata a sé stessa, $T$ percorre due volte tutto l'intervallo, e ogni volta ripete la sua forma.
[t] tratti : con $k$ applicazioni sono $2^k$, uno per ogni salita e ogni discesa
:::

Bastano $2k$ rampe disposte in $k$ strati. Un solo strato, per lo stesso disegno, ne vuole almeno $2^k-1$. $\square$

## Esempi svolti {#esempi}

::: esempio Rete a rampe per la funzione XOR
Trova una rete con due neuroni nascosti che dia $1$ quando gli interruttori sono diversi e $0$ quando sono uguali.

**Le due rampe.** $h_1=\max(0,x_1+x_2)$ conta quanti sono alzati. $h_2=\max(0,x_1+x_2-1)$ si accende soltanto se lo sono entrambi.

**L'uscita.** $y=h_1-2h_2$ vale $0$, $1$, $1$ e $2-2=0$ nei quattro casi.

**La lettura.** Le due rampe hanno la stessa direzione e soglie diverse: fra le due rette resta una striscia, e la striscia contiene gli angoli accesi.
:::

::: esempio Funzione a tenda con tre rampe
Costruisci con le rampe una funzione che sia zero fuori dall'intervallo da $0$ a $2$ e valga $1$ in $x=1$.

**Le pendenze.** Serve pendenza $1$ fra $0$ e $1$, poi $-1$ fra $1$ e $2$, poi $0$. Le variazioni sono $+1$, $-2$, $+1$.

**La funzione.** $c(x)=\max(0,x)-2\max(0,x-1)+\max(0,x-2)$. Controllo: $c(1{,}5)=1{,}5-1+0=0{,}5$ e $c(3)=3-4+1=0$.

**La lettura.** Affiancando molte collinette di altezze diverse si segue qualunque curva continua: è l'idea dietro il teorema di approssimazione, in una dimensione.
:::

::: esempio Numero di parametri di una rete per le cifre
Una rete legge $64$ quadretti, ha $32$ neuroni nascosti e dieci uscite. Quanti pesi ha? Quanti ne avrebbe con $1000$ neuroni nascosti?

**Il conto.** $32\cdot65+10\cdot33=2080+330=2410$.

**Con mille.** $1000\cdot65+10\cdot1001=75\,010$.

**La lettura.** I pesi crescono con il **prodotto** delle larghezze di due strati vicini. Con immagini vere, di centinaia di migliaia di punti, uno strato denso diventa enorme.
:::

```python La lampada e le pieghe
def rampa(z):
    return max(0, z)

def rete(x, strati):
    for k, (W, b) in enumerate(strati):
        x = [sum(w * v for w, v in zip(riga, x)) + s for riga, s in zip(W, b)]
        if k < len(strati) - 1:
            x = [rampa(v) for v in x]
    return x[0]

lampada = [([[1, 1], [1, 1]], [0, -1]), ([[1, -2]], [0])]
for caso in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    print(caso, rete(caso, lampada))

def tenda(x):
    return 2 * rampa(x) - 4 * rampa(x - 0.5)

def tratti(k, n=4096):
    y = []
    for i in range(n + 1):
        x = i / n
        for _ in range(k):
            x = tenda(x)
        y.append(x)
    pendenze = [b - a for a, b in zip(y, y[1:])]
    return 1 + sum(p != q for p, q in zip(pendenze, pendenze[1:]))

print([tratti(k) for k in range(1, 7)])
>>> uscita
(0, 0) 0
(0, 1) 1
(1, 0) 1
(1, 1) 0
[2, 4, 8, 16, 32, 64]
```

La seconda riga di numeri conta i tratti della tenda applicata da una a sei volte: raddoppiano a ogni strato, con due rampe in più ogni volta.

## Gli errori tipici {#errori}

::: errore Strati lineari senza attivazione
Cento strati senza attivazione equivalgono a uno. È la curva fra uno strato e l'altro a dare qualcosa di nuovo, e basta una piega sola come quella della rampa.
:::

::: errore Teorema di esistenza inteso come garanzia
Che una rete adatta esista è vero anche per una tabella con un miliardo di righe. Il teorema tace su quanti dati servono, su quanto tempo occorre e su come la rete si comporta lontano dagli esempi.
:::

::: errore Termine costante omesso
Senza $b$ ogni retta passa per l'origine, e un neurone a rampa con tutti gli ingressi nulli risponde sempre zero. La soglia costa un peso per neurone e libera la retta.
:::

## Esercizi {#esercizi}

::: esercizio Uscita di un neurone [base]
Un neurone ha pesi $2$ e $-1$, soglia $-1$ e attivazione a rampa. Quanto vale l'uscita in $(1,0)$, in $(1,3)$ e in $(2,1)$? Qual è l'equazione della sua retta?
>>> soluzione
**Le somme.** $2-0-1=1$; $2-3-1=-2$; $4-1-1=2$.
---
**Le uscite.** $1$, $0$ e $2$. **La retta** è $2x_1-x_2=1$: da un lato il neurone tace.
:::

::: esercizio Conteggio dei parametri [base]
Una rete ha strati di $10$, $20$, $20$ e $3$ neuroni. Quanti pesi ha, soglie comprese? Quale strato ne ha di più?
>>> soluzione
**Strato per strato.** $20\cdot11=220$; $20\cdot21=420$; $3\cdot21=63$.
---
**In tutto** $703$, e più della metà sta fra i due strati nascosti.
:::

::: esercizio Funzione di uguaglianza con due rampe [medio]
Con due rampe e una somma costruisci la funzione che vale $1$ quando i due interruttori sono **uguali** e $0$ quando sono diversi. Puoi usare una soglia anche nell'uscita. Poi spiega perché con un neurone solo resta impossibile.
>>> soluzione
**La funzione.** $y=1-h_1+2h_2$, con le rampe della lampada: $1$, $0$, $0$, $1-2+2=1$.
---
**Un neurone solo** divide il piano con una retta. Se separasse gli uguali dai diversi, cambiando segno ai suoi pesi separerebbe i diversi dagli uguali, e abbiamo dimostrato che è impossibile.
:::

::: esercizio Valore assoluto e massimo come somme di rampe [medio]
Scrivi $|x|$ e $\max(x,y)$ come somme pesate di rampe. Che cosa insegna sulle reti che cercano il più grande fra molti numeri?
>>> soluzione
**Il valore assoluto.** $|x|=\max(0,x)+\max(0,-x)$.
---
**Il massimo.** $\max(x,y)=y+\max(0,x-y)$, e $y=\max(0,y)-\max(0,-y)$: tre rampe.
---
**Molti numeri.** Con un torneo a coppie il massimo di $2^k$ numeri si trova in $k$ strati: la profondità cresce come il logaritmo.
:::

::: esercizio Simmetrie dei pesi [avanzato]
Uno strato nascosto ha $n$ neuroni con attivazione $\tanh$. Mostra che esistono almeno $n!\cdot2^n$ scelte diverse dei pesi che calcolano la stessa funzione. Con le rampe, quali altre trasformazioni la lasciano uguale? Che cosa ne segue per chi confronta i pesi di due reti addestrate?
>>> soluzione
**Gli scambi.** Cambiare l'ordine dei neuroni, spostando insieme i pesi in entrata e in uscita, lascia la somma uguale: $n!$ modi.
---
**I segni.** Poiché $\tanh(-z)=-\tanh z$, si può cambiare segno a tutti i pesi in entrata e in uscita di un neurone: $2^n$ modi, indipendenti dai primi se i neuroni sono tutti diversi.
---
**Con le rampe** si moltiplicano gli ingressi per $c>0$ e le uscite per $\tfrac1c$, perché $\max(0,cz)=c\max(0,z)$: le scelte equivalenti sono infinite.
---
**La conseguenza.** Due reti con pesi molto diversi possono essere la stessa funzione. Si confrontano le risposte.
:::

## Hai capito? {#domande}

::: domanda Causa di una frontiera rettilinea
Una rete con tre strati nascosti separa due classi con una retta, qualunque sia l'addestramento. Qual è la spiegazione più probabile?
(x) Manca l'attivazione fra gli strati. | Senza una curva in mezzo gli strati si fondono in una matrice sola.
( ) Ha troppo pochi strati per una curva. | Uno strato nascosto con una buona attivazione basta già.
( ) I dati sono pochi. | Con pochi dati il confine può essere sbagliato, e di solito è comunque curvo.
:::

::: domanda Portata del teorema di approssimazione
Il teorema di approssimazione garantisce che uno strato nascosto basta. Perché allora si usano reti con molti strati?
( ) Perché con molti strati il teorema dà anche i pesi. | Il teorema parla di esistenza in ogni caso; i pesi si cercano con l'addestramento.
( ) Perché il teorema vale soltanto per funzioni di una variabile. | Vale con qualunque numero di ingressi.
(x) Perché in uno strato solo i neuroni necessari possono essere troppi. | La tenda ripetuta $k$ volte ne chiede almeno $2^k-1$ in uno strato e $2k$ in $k$ strati.
:::

::: domanda Neurone inattivo
Un neurone a rampa ha pesi negativi e soglia negativa, e tutti i suoi ingressi sono positivi. Che cosa trasmette?
( ) Dipende da quanto sono grandi gli ingressi. | Ingressi più grandi rendono la somma ancora più negativa.
( ) Un numero negativo. | La rampa non scende mai sotto lo zero.
(x) Sempre zero. | La somma è negativa per ogni ingresso, e la rampa la spegne.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un neurone somma gli ingressi con i loro pesi, aggiunge una soglia e piega il risultato.
- Ogni neurone nascosto porta una retta, e l'uscita combina le rette in un confine curvo.
- Senza attivazione molti strati equivalgono a uno.
- Uno strato basta in teoria; più strati possono fare lo stesso con molti meno neuroni.
:::

**Prima di questa lezione**: [Regressione logistica](unit:classificazione-2); [Classificatori a massimo margine](unit:metodi-kernel-1).

**Dopo questa lezione**: [Algoritmo di retropropagazione](unit:gradiente-e-retropropagazione-2).

**Per approfondire**: I. Goodfellow, Y. Bengio, A. Courville, *Deep Learning*, capitolo 6; M. Minsky, S. Papert, *Perceptrons*, 1969; M. Telgarsky, «Benefits of depth in neural networks», 2016.
