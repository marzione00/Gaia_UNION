---
id: m09
titolo: Perché proprio il coseno
sottotitolo: Tre dimostrazioni della legge del moto armonico e della sua unicità
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco, sito:avamposto
concetti: equazione del moto armonico; soluzione x(t) = A cos(ωt + φ); conservazione dell'energia e ritratto di fase; moto armonico e moto circolare uniforme; approssimazione dei piccoli angoli
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezioni 5.3, 5.4, «Equazioni differenziali e condizioni iniziali» e «Numeri complessi: ampiezza e fase in un solo oggetto»; V. I. Arnold, Ordinary Differential Equations, MIT Press (1973), capitolo 1
c-x0: 0.03
c-v0: 0.2
c-w: 5
c-Aa: sqrt(x0^2+(v0/w)^2)
c-ph: atan(-(v0/w)/x0)
---
## Che cosa va dimostrato {#obiettivo}

Il primo capitolo di campo di questo pianeta ha presentato la legge oraria del moto armonico, $x(t) = A\cos(\omega t + \varphi)$, mostrando che soddisfa l'equazione $\ddot x = -\omega^2 x$, dove il doppio punto indica la derivata seconda rispetto al tempo. Restano due domande che un lettore esigente deve porsi. La prima: come si arriva al coseno senza indovinarlo? La seconda: è l'unica soluzione? Se esistessero altre funzioni che soddisfano la stessa equazione, il moto di una boa o di un pendolo potrebbe essere diverso da quello previsto.

Questo modulo risponde con tre argomenti. Il primo ricava la soluzione dalla conservazione dell'energia, con un'integrazione. Il secondo dimostra l'unicità con un argomento energetico breve ed elegante. Il terzo usa i numeri complessi e mostra perché seno e coseno compaiono insieme. Si assume la conoscenza delle derivate e degli integrali elementari; l'arco di roccia della zona, dove il modulo è collocato, offre un buon punto per sedersi a scrivere.

## Prima via: dall'energia alla legge oraria {#energia}

Per un oscillatore di massa $m$ e costante $k$ la conservazione dell'energia dice che

$$\tfrac12 m \dot x^2 + \tfrac12 k x^2 = E ,$$

con $E$ costante. Dividendo per $\frac12 m$ e ponendo $\omega^2 = k/m$ e $A^2 = 2E/k$ si ottiene

$$\dot x^2 = \omega^2 (A^2 - x^2) .$$

Questa uguaglianza dice già due cose: il moto è confinato nell'intervallo $-A \le x \le A$, perché fuori il secondo membro sarebbe negativo, e la velocità si annulla soltanto agli estremi. In un tratto in cui la velocità è positiva si può estrarre la radice:

$$\frac{\mathrm{d}x}{\mathrm{d}t} = \omega\sqrt{A^2 - x^2} .$$

Le variabili si separano: tutti i termini con $x$ da una parte, quelli con $t$ dall'altra.

$$\frac{\mathrm{d}x}{\sqrt{A^2 - x^2}} = \omega\,\mathrm{d}t .$$

Il primo membro è il differenziale di $\arcsin(x/A)$; integrando,

$$\arcsin\frac{x}{A} = \omega t + c ,$$

con $c$ costante di integrazione. Applicando il seno a entrambi i membri,

$$x(t) = A\sin(\omega t + c) .$$

Ponendo $c = \varphi + \pi/2$ si ottiene la forma con il coseno: le due scritture sono equivalenti, perché un seno è un coseno sfasato di un quarto di giro. Il ragionamento vale nel tratto con velocità positiva; nei tratti con velocità negativa si ripete con il segno opposto della radice e si trova la stessa funzione, che si raccorda in modo continuo agli estremi.

::: nota Un dettaglio sugli estremi
Agli estremi la velocità è nulla e la separazione delle variabili diventa delicata, perché si dividerebbe per zero. È qui che la prima via, da sola, resta insufficiente per l'unicità; in linea di principio un corpo fermo all'estremo potrebbe «aspettare» un po' prima di ripartire, e l'equazione dell'energia non lo vieterebbe. L'equazione del moto lo vieta, perché all'estremo l'accelerazione vale $-\omega^2 A$, diversa da zero. Il secondo argomento rende rigoroso questo punto.
:::

## Seconda via: nessun'altra soluzione {#unicita}

Si supponga che due funzioni $x_1(t)$ e $x_2(t)$ soddisfino entrambe l'equazione $\ddot x = -\omega^2 x$ e partano dalle stesse condizioni iniziali, cioè abbiano la stessa posizione e la stessa velocità all'istante zero. Si vuole dimostrare che coincidono per ogni $t$.

La differenza $y = x_1 - x_2$ soddisfa la stessa equazione, perché l'equazione è lineare:

$$\ddot y = \ddot x_1 - \ddot x_2 = -\omega^2 x_1 + \omega^2 x_2 = -\omega^2 y ,$$

e parte da condizioni nulle: $y(0) = 0$ e $\dot y(0) = 0$. Si definisca la grandezza

$$\mathcal{E}(t) = \tfrac12 \dot y^2 + \tfrac12 \omega^2 y^2 ,$$

che è l'energia, divisa per la massa, di un oscillatore che si muovesse come $y$. Derivandola rispetto al tempo,

$$\dot{\mathcal{E}} = \dot y\,\ddot y + \omega^2 y\,\dot y = \dot y\,(\ddot y + \omega^2 y) = 0 .$$

Quindi $\mathcal{E}$ è costante, e poiché all'istante zero vale zero, vale zero sempre. Ma $\mathcal{E}$ è la somma di due quadrati, entrambi maggiori o uguali a zero, e vale zero soltanto se entrambi sono nulli. Dunque $y(t) = 0$ per ogni $t$, e le due soluzioni coincidono.

::: legge Unicità della soluzione
Per ogni posizione iniziale $x_0$ e velocità iniziale $v_0$ esiste una e una sola funzione che soddisfa $\ddot x = -\omega^2 x$ con $x(0) = x_0$ e $\dot x(0) = v_0$, ed è $x(t) = A\cos(\omega t + \varphi)$ con
$$A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2}, \qquad \tan\varphi = -\frac{v_0}{\omega x_0}.$$
:::

Per esempio, un oscillatore con $\omega = {{w}}\un{rad/s}$ che parte da $x_0 = {{x0|2}}\un{m}$ con velocità $v_0 = {{v0|1}}\un{m/s}$ verso l'esterno ha ampiezza $A = {{Aa|4}}\un{m}$ e fase iniziale $\varphi = {{ph|3}}\un{rad}$. Il segno negativo della fase dice che il corpo, all'istante zero, si trova prima della cresta e ci sta andando incontro.

L'argomento è più generale di quanto sembri. Lo stesso schema, una grandezza positiva che non può crescere e parte da zero, è alla base dei teoremi di unicità per molte equazioni della fisica. Il suo significato è profondo: dal presente, posizione e velocità, si ricava tutto il futuro. È il determinismo della meccanica classica, dimostrato qui nel caso più semplice.

## Terza via: i numeri complessi {#complessi}

Un modo potente di trattare le oscillazioni consiste nel cercare soluzioni della forma $x(t) = e^{\lambda t}$, con $\lambda$ numero da determinare. Derivando due volte si ottiene $\lambda^2 e^{\lambda t}$, e l'equazione $\ddot x = -\omega^2 x$ diventa

$$\lambda^2 = -\omega^2 \qquad\Longrightarrow\qquad \lambda = \pm\, i\omega .$$

Nessun numero reale ha quadrato negativo; con i numeri complessi le soluzioni sono $e^{i\omega t}$ ed $e^{-i\omega t}$. La formula di Euler, $e^{i\theta} = \cos\theta + i\sin\theta$, mostra che queste esponenziali sono combinazioni di coseno e seno. Poiché l'equazione è lineare, ogni combinazione di soluzioni è ancora una soluzione, e le combinazioni reali sono proprio $A\cos(\omega t + \varphi)$.

Il vantaggio del metodo appare quando l'equazione si complica. Con un attrito proporzionale alla velocità l'equazione diventa $\ddot x + 2\gamma\dot x + \omega^2 x = 0$; cercando di nuovo $e^{\lambda t}$ si trova un'equazione di secondo grado in $\lambda$, le cui soluzioni hanno una parte reale negativa, $-\gamma$, che produce lo smorzamento, e una parte immaginaria, che produce l'oscillazione. Un solo calcolo algebrico descrive insieme il ritmo e lo spegnimento. La sezione del libro sui numeri complessi sviluppa questa idea; qui basta notare che seno e coseno sono tutt'altro che una scelta arbitraria, perché sono la parte reale e la parte immaginaria della funzione che, derivata, riproduce sé stessa moltiplicata per una costante immaginaria.

## Il collegamento con il pendolo {#pendolo}

Le tre dimostrazioni riguardano l'equazione lineare $\ddot x = -\omega^2 x$. Il pendolo obbedisce invece a $\ddot\theta = -(g/L)\sin\theta$, che non è lineare. Lo sviluppo in serie del seno,

$$\sin\theta = \theta - \frac{\theta^3}{6} + \frac{\theta^5}{120} - \dots ,$$

mostra di quanto le due equazioni differiscono: per angoli piccoli i termini dopo il primo sono trascurabili, e il pendolo eredita tutte le proprietà dimostrate in questo modulo, compresa l'unicità. Per angoli grandi il termine cubico rallenta il richiamo e allunga il periodo. Il modulo «Modello e limiti» quantifica l'effetto. Anche per il pendolo con il seno resta vero il ragionamento dell'unicità in una forma più generale, secondo cui posizione e velocità iniziali determinano il moto. Ciò che si perde è la semplicità della formula.

## Domande di controllo {#controllo}

::: esercizio Il passo che mancava [medio]
Nella seconda via, quale proprietà dell'equazione permette di dire che la differenza di due soluzioni è ancora una soluzione? Varrebbe per l'equazione del pendolo con il seno?
>>> soluzione
La linearità: la derivata seconda e il termine $-\omega^2 x$ sono lineari in $x$, quindi la differenza di due soluzioni soddisfa la stessa equazione. Con $\sin\theta$ questo è falso, perché $\sin\theta_1 - \sin\theta_2 \neq \sin(\theta_1 - \theta_2)$; per il pendolo l'unicità si dimostra con un teorema più generale.
:::

::: esercizio Partenza dall'equilibrio [avanzato]
Un oscillatore parte dall'equilibrio, $x_0 = 0$, con velocità $v_0$ positiva. Trova ampiezza e fase con le formule del riquadro e verifica il risultato con la prima via.
>>> soluzione
$A = v_0/\omega$; con $x_0 = 0$ la tangente della fase è infinita e $\varphi = -\pi/2$, quindi $x = (v_0/\omega)\cos(\omega t - \pi/2) = (v_0/\omega)\sin\omega t$. La prima via, con la costante di integrazione fissata da $x(0) = 0$, dà $c = 0$ e $x = A\sin\omega t$: le due strade concordano.
:::
