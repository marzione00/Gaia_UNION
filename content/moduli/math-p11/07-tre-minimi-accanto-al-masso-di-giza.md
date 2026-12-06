---
id: m07
titolo: Tre minimi accanto al masso di Giza
sottotitolo: Tre dimostrazioni complete, con l'enunciato separato dalla prova; la distribuzione canonica come unico minimo dell'energia libera di Helmholtz, la composizione di equilibrio di una miscela ideale come unico minimo dell'energia libera di Gibbs, e la legge dei periodi ricavata dalla legge delle aree e dalla geometria dell'ellisse
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:masso
concetti: distribuzione canonica e funzione di partizione; energia libera e principio di minimo; energia libera di Gibbs e quoziente di reazione; costante di equilibrio e composizione; momento angolare e legge delle aree; energia orbitale, vis viva e legge dei periodi
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «La distribuzione esponenziale delle energie», «Composizione, attività e minimo di Gibbs», «Una legge di forza disegna una conica» ed «Energia ed eccentricità»
---
## Un equilibrio portato dal ghiaccio {#masso}

Il masso di Giza pesa circa 586 tonnellate. Un ghiacciaio lo ha trasportato fin qui e, ritirandosi, lo ha lasciato in bilico su una roccia più piccola. Resta fermo finché la verticale del suo baricentro cade dentro l'appoggio; la gravità del pianeta ne fissa il peso, circa 4800 kilonewton, senza cambiare la condizione di equilibrio. Tecla Pedrazzini ha scelto questo luogo per la lezione sulle dimostrazioni perché il masso illustra un'idea che attraversa tutto il percorso: un equilibrio stabile è un minimo. Per il masso è il minimo dell'energia potenziale fra le posizioni vicine; per le molecole e per le reazioni chimiche sarà il minimo di un'energia libera. La classe della colonia {{colonia}} dimostrerà due di questi minimi e, nella terza prova, una legge delle orbite che si ricava da una conservazione e dalla geometria.

## Prima prova: la distribuzione canonica {#canonica}

Un sistema ha un numero finito di stati di energie $E_1,\dots,E_n$ ed è a contatto con un grande ambiente alla temperatura $T$. Per una distribuzione di probabilità $p=(p_1,\dots,p_n)$ sugli stati si definiscono l'energia media $U(p)=\sum_ip_iE_i$, l'entropia $S(p)=-k_B\sum_ip_i\ln p_i$, con la convenzione $0\ln0=0$, e l'energia libera di Helmholtz $F(p)=U(p)-TS(p)$.

**Enunciato.** Sia $\beta=1/(k_BT)$ e sia $q_i=e^{-\beta E_i}/Z$, con $Z=\sum_je^{-\beta E_j}$. Allora per ogni distribuzione $p$ si ha $F(p)\ge-k_BT\ln Z$, e l'uguaglianza vale soltanto per $p=q$.

**Dimostrazione.** Dalla definizione di $q_i$ si ricava $\ln q_i=-\beta E_i-\ln Z$, cioè $E_i=-k_BT(\ln q_i+\ln Z)$. Sostituendo nell'energia media,
$$U(p)=-k_BT\sum_ip_i\ln q_i-k_BT\ln Z,$$
perché le $p_i$ hanno somma uno. Quindi
$$F(p)=U(p)+k_BT\sum_ip_i\ln p_i=-k_BT\ln Z+k_BT\sum_{p_i>0}p_i\ln\frac{p_i}{q_i}.$$
Resta da mostrare che l'ultima somma è maggiore o uguale a zero. Per ogni $x>0$ vale $\ln x\le x-1$, con l'uguaglianza soltanto per $x=1$, perché la funzione $x-1-\ln x$ ha derivata $1-1/x$, negativa per $x<1$ e positiva per $x>1$, e vale zero in $x=1$. Applicando la disuguaglianza a $x=q_i/p_i$ per gli indici con $p_i>0$:
$$-\sum_{p_i>0}p_i\ln\frac{q_i}{p_i}\ge-\sum_{p_i>0}p_i\left(\frac{q_i}{p_i}-1\right)=\sum_{p_i>0}p_i-\sum_{p_i>0}q_i=1-\sum_{p_i>0}q_i\ge0.$$
La somma è dunque non negativa, e $F(p)\ge-k_BT\ln Z$. Per l'uguaglianza servono entrambe le uguaglianze: $q_i/p_i=1$ per ogni indice con $p_i>0$, e $\sum_{p_i>0}q_i=1$, cioè nessuno stato con $q_i>0$ fuori dal supporto di $p$. Poiché tutte le $q_i$ sono positive, ciò significa $p=q$. $\square$

Arcangelo Iacobelli controlla la prova su due stati di energie 0 e $\Delta$, con $\Delta=k_BT\ln2$. Le probabilità canoniche sono $2/3$ e $1/3$, e $F=-k_BT\ln\frac32\approx-0{,}405\,k_BT$. La distribuzione uniforme ha energia media $\Delta/2\approx0{,}347\,k_BT$ ed entropia $k_B\ln2$, quindi $F\approx(0{,}347-0{,}693)\,k_BT=-0{,}347\,k_BT$, più alta. Tecla sottolinea che la somma finale della prova misura quanto $p$ si allontana da $q$ con una divergenza, una grandezza che manca della simmetria delle distanze: scambiando $p$ e $q$ il suo valore cambia.

## Seconda prova: la miscela ideale {#miscela}

Due specie $A$ e $B$ si trasformano l'una nell'altra, $A\rightleftharpoons B$, a temperatura e pressione costanti, con quantità totale fissata. Sia $x\in(0,1)$ la frazione di $B$, e supponiamo che le attività coincidano con le frazioni molari, come in una miscela ideale. Con $\Delta_rG^\circ$ l'energia libera standard della reazione, l'energia libera molare, a meno di una costante, è
$$g(x)=x\,\Delta_rG^\circ+RT\bigl(x\ln x+(1-x)\ln(1-x)\bigr).$$

**Enunciato.** Sia $K=e^{-\Delta_rG^\circ/(RT)}$. Allora $g$ ha in $(0,1)$ un unico punto di minimo, $x^*=K/(1+K)$. In ogni altro punto il segno di $g'(x)$ coincide con quello di $\ln(Q/K)$, dove $Q=x/(1-x)$ è il quoziente di reazione.

**Dimostrazione.** Per $0<x<1$ la derivata è
$$g'(x)=\Delta_rG^\circ+RT\bigl(\ln x+1-\ln(1-x)-1\bigr)=\Delta_rG^\circ+RT\ln\frac x{1-x}.$$
Poiché $\Delta_rG^\circ=-RT\ln K$, si può scrivere $g'(x)=RT\ln\frac Q K$. La derivata seconda è
$$g''(x)=RT\left(\frac1x+\frac1{1-x}\right)>0,$$
quindi $g'$ è strettamente crescente in $(0,1)$. Quando $x$ tende a zero $Q$ tende a zero e $g'$ tende a $-\infty$; quando $x$ tende a uno $Q$ tende a $+\infty$ e $g'$ tende a $+\infty$. Una funzione continua e strettamente crescente che passa da valori negativi a valori positivi si annulla in un solo punto, dove $Q=K$, cioè $x/(1-x)=K$ e $x^*=K/(1+K)$. Prima di $x^*$ la derivata è negativa e $g$ decresce, dopo è positiva e $g$ cresce: $x^*$ è l'unico minimo. Il segno di $g'(x)$ è quello di $\ln(Q/K)$, come affermato. $\square$

La seconda affermazione dice in che verso procede la reazione. Se $Q<K$, la derivata è negativa, e aumentare $x$ fa diminuire $g$: è favorita la trasformazione di $A$ in $B$. Se $Q>K$, è favorito il verso opposto. Arcangelo prova con $\Delta_rG^\circ/(RT)=-\ln1{,}5$: $K=1{,}5$ e $x^*=0{,}6$. Con $x=0{,}5$ il quoziente vale 1, minore di $K$, e la reazione procede verso $B$. Ambrogina Tomasello, che assiste alla lezione, aggiunge che il risultato riguarda soltanto la direzione e la composizione finale: quanto tempo serva per arrivarci dipende dalla cinetica, che la prova non tocca.

## Terza prova: dalle aree ai periodi {#periodi}

Un punto si muove sotto un'accelerazione diretta verso un centro fisso, $\ddot{\mathbf r}=f(r)\,\mathbf r$ per una funzione $f$ qualunque.

**Enunciato.** Il momento angolare per unità di massa $\mathbf h=\mathbf r\times\dot{\mathbf r}$ è costante, e l'area spazzata dal raggio cresce con velocità costante $h/2$. Se inoltre $f(r)=-\gamma/r^3$ e l'orbita è un'ellisse di semiassi $a$ e $b$, con il centro di attrazione in un fuoco e parametro $p=h^2/\gamma$, allora il periodo soddisfa $T_p^2=4\pi^2a^3/\gamma$.

**Dimostrazione.** La derivata di $\mathbf h$ è $\dot{\mathbf r}\times\dot{\mathbf r}+\mathbf r\times\ddot{\mathbf r}=\mathbf 0+f(r)\,\mathbf r\times\mathbf r=\mathbf 0$, quindi $\mathbf h$ è costante. Se $\mathbf h\ne\mathbf 0$, $\mathbf r$ resta perpendicolare a un vettore fisso e il moto è piano. In coordinate polari nel piano, $\mathbf r\times\dot{\mathbf r}$ ha modulo $r^2\dot\theta$, e l'area spazzata nell'intervallo $dt$ è il triangolo sottile $\frac12r^2\,d\theta$; quindi $dA/dt=\frac12r^2\dot\theta=h/2$, costante.

In un periodo il raggio spazza l'intera ellisse, di area $\pi ab$, alla velocità costante $h/2$, quindi $T_p=2\pi ab/h$. Per un'ellisse con un fuoco nell'origine il parametro, cioè la distanza dal fuoco del punto dell'ellisse sulla perpendicolare all'asse maggiore, vale $p=b^2/a$. L'ipotesi $p=h^2/\gamma$ dà dunque $h^2=\gamma b^2/a$. Sostituendo,
$$T_p^2=\frac{4\pi^2a^2b^2}{h^2}=\frac{4\pi^2a^2b^2\,a}{\gamma b^2}=\frac{4\pi^2}\gamma a^3.$$
$\square$

Tecla fa notare quanto poco abbia usato la prova. La prima parte vale per qualunque forza centrale; la seconda usa la forma della forza soltanto attraverso il legame $p=h^2/\gamma$, che l'equazione della traiettoria ha fornito. Il periodo è indipendente dall'eccentricità, e due orbite con lo stesso semiasse maggiore, una quasi circolare e una molto allungata, durano lo stesso tempo. Gregorio Cavazzuti ricorda che proprio per questo la spedizione poteva ricavare la massa della stella dal solo anno del pianeta e dalla sua distanza media, senza conoscere con precisione la forma dell'orbita.

## Per esercitarsi con le prove {#esercizi}

::: esercizio Tre stati ugualmente probabili [medio]
Tre stati hanno tutti energia zero. Mostra che la distribuzione canonica è quella uniforme a ogni temperatura, e che la sua energia libera vale $-k_BT\ln3$.
>>> soluzione
Con $E_i=0$ ogni fattore $e^{-\beta E_i}$ vale 1, quindi $Z=3$ e $q_i=1/3$. L'energia media è zero e l'entropia è $k_B\ln3$, quindi $F=-k_BT\ln3=-k_BT\ln Z$, come previsto dalla prima prova.
:::

::: esercizio Una costante di equilibrio piccola [medio]
Con $\Delta_rG^\circ/(RT)=\ln4$, trova $K$ e la frazione di $B$ all'equilibrio. In quale verso procede una miscela con $x=0{,}5$?
>>> soluzione
$K=e^{-\ln4}=1/4$ e $x^*=\frac{1/4}{5/4}=0{,}2$. Con $x=0{,}5$ si ha $Q=1>K$, quindi $g'(0{,}5)=RT\ln4>0$: è favorito il verso che trasforma $B$ in $A$, verso la frazione di equilibrio 0,2.
:::

::: esercizio Due orbite con lo stesso periodo [avanzato]
In unità con $\gamma=1$, un'orbita circolare ha raggio 2, e un'orbita ellittica ha distanze estreme 0,5 e 3,5. Mostra che hanno lo stesso periodo e calcolalo.
>>> soluzione
L'ellisse ha semiasse maggiore $(0{,}5+3{,}5)/2=2$, uguale al raggio del cerchio. Per la terza prova il periodo dipende soltanto dal semiasse maggiore: $T_p=2\pi\sqrt{2^3}=4\pi\sqrt2\approx17{,}8$ per entrambe.
:::
