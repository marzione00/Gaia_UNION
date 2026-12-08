---
id: m07
titolo: Tre prove davanti al Monolithus Quada
sottotitolo: Tre dimostrazioni complete; il teorema degli zeri ottenuto con la bisezione e la completezza dei reali, il teorema del valor medio ricavato da quello di Rolle con la conseguenza che una derivata nulla dà una funzione costante, e il teorema fondamentale del calcolo nelle sue due parti
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: continuità e teorema dei valori intermedi; completezza dei reali; massimi e minimi su un intervallo chiuso; teorema del valor medio e stime; teorema fondamentale del calcolo
fonti: Matematica di base, dispensa del corso, argomento avanzato P04 «Limiti, variazione e accumulazione», paragrafi «I reali, la continuità e i valori che vengono raggiunti», «Dalla pendenza locale a un controllo su un intervallo» e «Il teorema fondamentale e le primitive»
---
## Una parete da leggere {#monolite}

Il Monolithus Quada è un blocco di granito alto una cinquantina di metri e lungo più di centotrenta, rimasto in piedi mentre l'erosione portava via le rocce più fratturate attorno. Alla base la roccia regge il peso di tutta la colonna sovrastante, con una pressione di poco più di un milione di pascal. Alleggerito dal carico delle rocce scomparse, il granito si è dilatato di pochissimo, e dalla superficie si staccano lastre curve, come gli strati di una cipolla. Gilberta Mazzocchi porta la classe della colonia {{colonia}} ai piedi del monolite e propone tre dimostrazioni. Ninfa Bellagamba chiede perché siano necessarie, visto che i teoremi sembrano evidenti guardando un grafico. Gilberta risponde che un grafico mostra un numero finito di punti disegnati con una certa precisione, mentre i teoremi parlano di tutti i punti di un intervallo: proprio le funzioni che il disegno non distingue sono quelle per cui il teorema può fallire.

## Prima prova: il teorema degli zeri {#zeri}

**Enunciato.** Sia $f$ continua sull'intervallo chiuso $[a,b]$, con $f(a)<0<f(b)$. Allora esiste $c$ in $[a,b]$ con $f(c)=0$.

**Dimostrazione.** Si pone $a_0=a$ e $b_0=b$. Dato l'intervallo $[a_n,b_n]$ con $f(a_n)<0<f(b_n)$, si considera il punto medio $m$. Se $f(m)=0$ la dimostrazione è finita; se $f(m)<0$ si pone $a_{n+1}=m$ e $b_{n+1}=b_n$; se $f(m)>0$ si pone $a_{n+1}=a_n$ e $b_{n+1}=m$. In ogni caso il nuovo intervallo conserva la proprietà $f(a_{n+1})<0<f(b_{n+1})$ e ha lunghezza $(b-a)/2^{n+1}$. La successione degli estremi sinistri cresce ed è limitata da $b$; per la completezza dei reali converge a un numero $c$. Anche gli estremi destri convergono, e allo stesso $c$, perché la loro distanza dagli estremi sinistri tende a zero. Per la continuità, $f(a_n)\to f(c)$ e $f(b_n)\to f(c)$. Poiché $f(a_n)<0$ per ogni $n$, il limite soddisfa $f(c)\le0$; poiché $f(b_n)>0$, soddisfa $f(c)\ge0$. Quindi $f(c)=0$.

Ninfa nota che la prova usa due ingredienti, e che ciascuno è indispensabile. La completezza fornisce il punto $c$: fra i soli razionali, la funzione $x^2-2$ su $[1,2]$ produce intervalli annidati che si stringono attorno a un punto mancante. La continuità trasferisce il segno dei valori agli estremi al valore nel punto limite: una funzione con un salto può cambiare segno senza annullarsi. Gilberta aggiunge che la prova è anche un algoritmo, con una garanzia: dopo $n$ passi lo zero è noto entro $(b-a)/2^n$.

## Seconda prova: il valor medio {#valormedio}

**Enunciato.** Sia $f$ continua su $[a,b]$ e derivabile in ogni punto interno. Allora esiste $c$ fra $a$ e $b$ con $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.

**Dimostrazione.** Si comincia dal caso $f(a)=f(b)$, il teorema di Rolle. Se $f$ è costante ogni punto interno va bene. Altrimenti, per il teorema di Weierstrass $f$ raggiunge su $[a,b]$ un massimo e un minimo, e almeno uno dei due è diverso dal valore comune agli estremi, quindi è raggiunto in un punto interno $c$. Supponiamo che sia un massimo. Per $h>0$ piccolo il rapporto $\bigl(f(c+h)-f(c)\bigr)/h$ è minore o uguale a zero, per $h<0$ è maggiore o uguale a zero; il limite, che esiste perché $f$ è derivabile in $c$, deve essere quindi uguale a zero. Il caso del minimo è analogo. Per il caso generale si applica Rolle alla funzione
$$g(x)=f(x)-f(a)-\frac{f(b)-f(a)}{b-a}\,(x-a),$$
la differenza fra $f$ e la retta secante. Si ha $g(a)=g(b)=0$, e quindi esiste $c$ con $g'(c)=0$, cioè $f'(c)=\bigl(f(b)-f(a)\bigr)/(b-a)$.

**Conseguenza.** Se $f'(x)=0$ in ogni punto di un intervallo, $f$ è costante su quell'intervallo. Infatti, per due punti qualunque $x<y$, il teorema applicato a $[x,y]$ dà $f(y)-f(x)=f'(c)\,(y-x)=0$.

Gilberta sottolinea che la conseguenza, che sembra ovvia, regge buona parte del calcolo: dice che due primitive della stessa funzione differiscono per una costante, e permette di dimostrare l'unicità delle soluzioni di molte equazioni differenziali. Ninfa chiede se valga anche su un dominio fatto di due pezzi. Gilberta risponde di no, con un esempio: la funzione che vale 0 per $x<0$ e 1 per $x>0$ ha derivata nulla ovunque sia definita, eppure assume due valori diversi. L'ipotesi dell'intervallo, un solo pezzo senza interruzioni, è essenziale.

## Terza prova: il teorema fondamentale {#fondamentale}

**Enunciato.** Sia $f$ continua su $[a,b]$ e sia $A(x)=\int_a^x f(t)\,dt$. Allora $A$ è derivabile e $A'(x)=f(x)$ in ogni punto interno. Inoltre, se $F$ è una qualunque primitiva di $f$, $\int_a^b f(x)\,dx=F(b)-F(a)$.

**Dimostrazione.** Sia $x$ interno e $h\ne0$ piccolo. Per l'additività dell'integrale,
$$\frac{A(x+h)-A(x)}{h}-f(x)=\frac1h\int_x^{x+h}\bigl(f(t)-f(x)\bigr)\,dt,$$
con la convenzione sull'orientamento quando $h<0$. Fissata una tolleranza $\varepsilon>0$, la continuità di $f$ in $x$ fornisce $\delta>0$ tale che $|f(t)-f(x)|<\varepsilon$ per $|t-x|<\delta$. Per $0<|h|<\delta$, l'integrando è minore di $\varepsilon$ in valore assoluto su tutto l'intervallo fra $x$ e $x+h$, e l'integrale è al più $\varepsilon\,|h|$; diviso per $|h|$, resta al più $\varepsilon$. Il rapporto incrementale di $A$ tende quindi a $f(x)$. Per la seconda parte, $A$ e $F$ sono due primitive di $f$, e per la conseguenza del valor medio differiscono per una costante: $A(x)=F(x)-F(a)$, perché $A(a)=0$. Con $x=b$ si ottiene la formula.

Ninfa osserva che le tre prove si appoggiano l'una sull'altra come le lastre del monolite: la completezza dà il teorema degli zeri e il teorema di Weierstrass, questo dà Rolle e il valor medio, il valor medio dà l'unicità delle primitive, e l'unicità chiude il teorema fondamentale. Gilberta aggiunge che il teorema di Weierstrass è stato qui assunto, e che la sua prova usa ancora la completezza, attraverso le sottosuccessioni convergenti.

Ninfa chiede di vedere almeno l'idea della prova di Weierstrass. Gilberta la racconta a voce. Se una funzione continua su $[a,b]$ fosse illimitata, si potrebbe scegliere per ogni $n$ un punto $x_n$ in cui il suo valore supera $n$. I punti stanno tutti nell'intervallo chiuso, e un'altra conseguenza della completezza garantisce che da essi si possa estrarre una sottosuccessione convergente a un punto $c$ dell'intervallo. Per la continuità i valori lungo quella sottosuccessione dovrebbero tendere a $f(c)$, un numero, mentre crescono senza limite: una contraddizione. La funzione è quindi limitata, e un ragionamento simile mostra che l'estremo superiore dei suoi valori è raggiunto. Ninfa osserva che l'intervallo deve essere chiuso perché il punto limite $c$ gli appartenga: su un intervallo aperto la sottosuccessione potrebbe convergere a un estremo escluso.

## Che cosa resta {#bilancio}

Il teorema degli zeri richiede la completezza dei reali e la continuità, e la sua dimostrazione per bisezione è anche un metodo di calcolo con un errore garantito. Il teorema del valor medio discende da quello di Rolle, che a sua volta usa i massimi garantiti da Weierstrass, e implica che una funzione con derivata nulla su un intervallo è costante. Il teorema fondamentale lega la derivata della funzione di accumulazione alla funzione integrata, e l'unicità delle primitive a meno di una costante trasforma ogni integrale definito in una differenza di valori.

## Domande di controllo {#controllo}

::: esercizio Bisezione garantita [base]
Quanti passi di bisezione servono per conoscere uno zero di una funzione continua su $[0,1]$ con un errore inferiore a un millesimo?
>>> soluzione
Dopo $n$ passi l'intervallo è lungo $2^{-n}$. Serve $2^{-n}<0{,}001$, cioè $n\ge10$, perché $2^{10}=1024$.
:::

::: esercizio Il punto del valor medio [base]
Per $f(x)=x^3$ su $[0,2]$, trova il punto $c$ del teorema del valor medio.
>>> soluzione
La secante ha pendenza $(8-0)/2=4$. Serve $3c^2=4$, cioè $c=2/\sqrt3\approx1{,}155$, interno all'intervallo e diverso dal punto medio.
:::

::: esercizio Dove cade l'ipotesi [medio]
Spiega perché $f(x)=|x|$ su $[-1,1]$ non contraddice il teorema di Rolle, pur avendo $f(-1)=f(1)$ e nessun punto con derivata nulla.
>>> soluzione
La funzione è priva di derivata in 0, e manca quindi un'ipotesi del teorema. Il massimo e il minimo esistono, e il minimo cade proprio in 0, dove la derivata non esiste.
:::
