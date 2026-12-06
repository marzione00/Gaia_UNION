---
id: m03
titolo: Le orbite dall'osservatorio Marver
sottotitolo: Capitolo di approfondimento sul moto di due corpi che si attraggono con la legge dell'inverso del quadrato, a partire dalle misure che la prima spedizione fece dall'osservatorio oggi abbandonato; il momento angolare e la legge delle aree, l'equazione della traiettoria e le coniche, l'energia e l'eccentricità, la vis viva e la legge dei periodi, la massa della stella e l'orbita di una cometa
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: momento angolare e legge delle aree; orbite coniche ed eccentricità; energia orbitale, vis viva e legge dei periodi; dimensioni e omogeneità delle leggi
fonti: Matematica di base, dispensa del corso, argomento avanzato P11 «Scala, energia, equilibrio e trasformazioni», paragrafi «Una legge di forza disegna una conica», «Eliminare il tempo per riconoscere la traiettoria» ed «Energia ed eccentricità»; la cometa è di fantasia
---
## La cupola crollata {#cupola}

L'osservatorio Marver fu costruito dalla prima spedizione, prima ancora che esistesse la colonia {{colonia}}. Quando la colonia ebbe un osservatorio proprio, quello vecchio fu abbandonato; la cupola è crollata, e il telescopio è stato portato all'avamposto. Restano i pilastri di cemento e un registro di osservazioni, da cui la spedizione ricavò due numeri fondamentali: la durata dell'anno, circa 487 giorni terrestri, e la distanza media dalla stella, circa 1,21 unità astronomiche. Gregorio Cavazzuti, l'astronomo della colonia, accompagna qui la classe di Tecla Pedrazzini per mostrare perché quei due numeri sono legati, e che cosa permettono di dedurre sulla stella.

## Una forza diretta verso il centro {#forza}

Consideriamo due corpi puntiformi di masse $M$ e $m$, isolati da tutto il resto, che si attraggono secondo la legge di gravitazione di Newton, con velocità abbastanza piccole perché basti la meccanica classica. Se $\mathbf r$ è il vettore che va dal primo corpo al secondo, sottraendo le due equazioni del moto si ottiene un'unica equazione per la posizione relativa:
$$\ddot{\mathbf r}=-\gamma\frac{\mathbf r}{r^3},\qquad\gamma=G(M+m),\qquad r=\|\mathbf r\|.$$
La costante $\gamma$ ha dimensione $L^3T^{-2}$. Il problema dei due corpi diventa così il moto di un solo punto attratto da un centro fisso; soltanto quando $M$ è molto maggiore di $m$ il corpo più grande si può considerare quasi fermo nel centro. Per il pianeta e la sua stella il rapporto delle masse è di circa uno a mezzo milione, e la differenza è trascurabile.

## Aree uguali in tempi uguali {#aree}

L'accelerazione ha la direzione di $\mathbf r$: è centrale. Ne segue che il vettore $\mathbf h=\mathbf r\times\dot{\mathbf r}$, il momento angolare per unità di massa, è costante, perché la sua derivata è $\dot{\mathbf r}\times\dot{\mathbf r}+\mathbf r\times\ddot{\mathbf r}=\mathbf 0$: entrambi i prodotti vettoriali coinvolgono vettori paralleli. Un vettore costante perpendicolare a $\mathbf r$ obbliga il moto a restare in un piano. Nel piano si usano coordinate polari, $\mathbf r=r(\cos\theta,\sin\theta)$, e il modulo del momento angolare diventa $h=r^2\dot\theta$.

Mentre il corpo si sposta di un piccolo angolo $d\theta$, il raggio spazza un triangolo sottile di area $dA=\frac12r^2d\theta$. Dividendo per il tempo,
$$\frac{dA}{dt}=\frac12r^2\dot\theta=\frac h2.$$
L'area spazzata cresce in modo uniforme: in tempi uguali il raggio copre aree uguali. È la seconda legge di Keplero, e la dimostrazione usa soltanto il fatto che la forza è diretta verso il centro, qualunque sia la sua intensità. Arcangelo Iacobelli ne trae una conseguenza: poiché $\dot\theta=h/r^2$, il corpo ruota più in fretta quando è vicino al centro e più lentamente quando è lontano.

## Eliminare il tempo {#traiettoria}

Per trovare la forma dell'orbita conviene descrivere la distanza in funzione dell'angolo invece che del tempo. La componente radiale dell'accelerazione in coordinate polari è $\ddot r-r\dot\theta^2$, e l'equazione del moto diventa
$$\ddot r-r\dot\theta^2=-\frac\gamma{r^2}.$$
Si introduce $u(\theta)=1/r$. Usando $\dot\theta=hu^2$ e la regola della catena si trova $\dot r=-hu'$ e $\ddot r=-h^2u^2u''$, dove gli apici indicano derivate rispetto all'angolo; inoltre $r\dot\theta^2=h^2u^3$. Sostituendo e dividendo per $-h^2u^2$,
$$u''+u=\frac\gamma{h^2}.$$
Il secondo membro è costante proprio perché la forza diminuisce con il quadrato della distanza: con un'altra legge di forza comparirebbe una funzione di $u$. L'equazione è lineare, e la sua soluzione generale è $u=\frac\gamma{h^2}\bigl(1+e\cos(\theta-\theta_0)\bigr)$. Scegliendo l'asse in modo che $\theta_0=0$ e ponendo $p=h^2/\gamma$,
$$r=\frac p{1+e\cos\theta}.$$
È l'equazione polare di una conica con un fuoco nel centro di attrazione: un cerchio per $e=0$, un'ellisse per $0<e<1$, una parabola per $e=1$, un ramo di iperbole per $e>1$. La classificazione geometrica delle coniche, studiata con distanze e coordinate, compare qui da un'ipotesi dinamica precisa.

## Energia ed eccentricità {#energia}

Quale conica si realizza dipende dall'energia. L'energia meccanica per unità di massa del moto relativo,
$$E=\frac12\|\dot{\mathbf r}\|^2-\frac\gamma r,$$
è costante, perché derivandola il prodotto scalare fra velocità e accelerazione cancella la derivata del secondo termine. Con $\|\dot{\mathbf r}\|^2=\dot r^2+r^2\dot\theta^2$ e $h=r^2\dot\theta$ si ottiene
$$E=\frac{\dot r^2}2+V_{\mathrm{eff}}(r),\qquad V_{\mathrm{eff}}(r)=\frac{h^2}{2r^2}-\frac\gamma r.$$
Il primo termine del potenziale efficace viene dal moto angolare e tiene il corpo lontano dal centro. I raggi raggiungibili soddisfano $E\ge V_{\mathrm{eff}}(r)$, perché $\dot r^2/2$ non può essere negativo. Sostituendo la soluzione per $u$, con $\dot r=\gamma e\sin\theta/h$, si trova
$$E=\frac{\gamma^2}{2h^2}(e^2-1),\qquad e^2=1+\frac{2Eh^2}{\gamma^2}.$$
Un'energia negativa dà un'ellisse, e il minimo possibile, $-\gamma^2/(2h^2)$, corrisponde al cerchio; un'energia nulla dà una parabola, un'energia positiva un'iperbole. Gregorio riassume: i corpi legati alla stella hanno energia negativa e percorrono ellissi; quelli che arrivano da fuori con energia positiva passano una volta sola e si allontanano.

## Il potenziale efficace in numeri {#efficace}

Arcangelo vuole vedere il potenziale efficace al lavoro, e Gregorio propone unità in cui $\gamma=1$ e $h=1$. Allora $V_{\mathrm{eff}}(r)=\frac1{2r^2}-\frac1r$ ha il minimo in $r=1$, dove vale $-1/2$: è l'orbita circolare. Con un'energia $E=-0{,}4$, i raggi raggiungibili sono quelli in cui $V_{\mathrm{eff}}(r)\le-0{,}4$. Agli estremi vale l'uguaglianza, che moltiplicata per $r^2$ diventa $0{,}4r^2-r+0{,}5=0$, con radici
$$r=\frac{1\pm\sqrt{0{,}2}}{0{,}8}\approx0{,}691\quad\text{e}\quad1{,}809.$$
Il corpo oscilla fra queste due distanze. La formula dell'eccentricità dà lo stesso risultato per un'altra strada: $e^2=1+2(-0{,}4)=0{,}2$, quindi $e\approx0{,}447$, e con $p=h^2/\gamma=1$ i raggi estremi sono $1/(1+e)\approx0{,}691$ e $1/(1-e)\approx1{,}809$. Nei due punti la velocità radiale è nulla, ma il corpo continua a girare: è la componente angolare, $h/r$, che lo porta avanti. Arcangelo osserva che due calcoli indipendenti, uno con un'equazione di secondo grado e uno con la formula dell'orbita, danno gli stessi numeri: è il tipo di controllo incrociato che rende affidabile un risultato.

## La vis viva e la legge dei periodi {#periodi}

Per un'ellisse i raggi minimo e massimo sono $p/(1+e)$ e $p/(1-e)$, e il semiasse maggiore, loro semisomma, è $a=p/(1-e^2)$. Ne segue $E=-\gamma/(2a)$: l'energia dipende soltanto dal semiasse maggiore. Uguagliando con l'espressione dell'energia si ottiene la relazione detta vis viva,
$$v^2=\gamma\left(\frac2r-\frac1a\right),$$
che dà la velocità in ogni punto dell'orbita. L'area dell'ellisse è $\pi ab$, con $b=a\sqrt{1-e^2}$, e il raggio la spazza alla velocità costante $h/2$; il periodo è quindi $2\pi ab/h$, e usando $h^2=\gamma a(1-e^2)$,
$$T_p^2=\frac{4\pi^2}\gamma a^3.$$
È la terza legge di Keplero, ricavata dalle conservazioni e dalla geometria. Il controllo delle dimensioni la conferma: $a^3/\gamma$ ha dimensione $L^3/(L^3T^{-2})=T^2$.

## L'anno del pianeta e la massa della stella {#anno}

Gregorio sceglie unità comode: le distanze in unità astronomiche, la distanza media fra la Terra e il Sole, e i tempi in anni terrestri. Per la Terra intorno al Sole $a=1$ e $T_p=1$, quindi $\gamma_{\text{Sole}}=4\pi^2$ in queste unità. Per una stella di massa $M$, trascurando la massa del pianeta, $\gamma=4\pi^2M/M_{\text{Sole}}$, e la legge dei periodi diventa $T_p^2=a^3M_{\text{Sole}}/M$.

Con i dati del registro, $a=1{,}212$ e $T_p=487{,}2/365{,}25\approx1{,}334$ anni, si trova $a^3\approx1{,}780$ e $T_p^2\approx1{,}779$: il rapporto è uno entro le cifre dei dati, e la stella ha la stessa massa del Sole. È coerente con il suo spettro, di tipo G2 come quello del Sole. Arcangelo nota che la terza legge trasforma due misure di posizione e di tempo in una misura di massa, senza bisogno di pesare la stella.

Con le stesse unità la vis viva dà la velocità orbitale del pianeta. Se l'orbita è quasi circolare, $v=\sqrt{4\pi^2/1{,}212}\approx5{,}71$ unità astronomiche all'anno, cioè circa 27 chilometri al secondo, perché un'unità astronomica all'anno vale circa 4,74 chilometri al secondo. Un corpo che partisse dalla distanza del pianeta con energia nulla, cioè alla velocità di fuga dalla stella, dovrebbe avere $\sqrt2$ volte quella velocità, circa 38 chilometri al secondo.

## Una cometa nel sistema {#cometa}

Nel registro dell'osservatorio compare anche una cometa, osservata per pochi mesi. La spedizione ne stimò la distanza minima dalla stella, 0,5 unità astronomiche, e quella massima, 4,5. Il semiasse maggiore è la semisomma, $a=2{,}5$, e l'eccentricità è $e=(4{,}5-0{,}5)/(4{,}5+0{,}5)=0{,}8$: un'ellisse molto allungata. Il periodo è $\sqrt{2{,}5^3}\approx3{,}95$ anni. Le velocità nei due estremi si ricavano dalla vis viva:
$$v_{\min r}=\sqrt{4\pi^2\left(\frac2{0{,}5}-\frac1{2{,}5}\right)}\approx11{,}9,\qquad v_{\max r}=\sqrt{4\pi^2\left(\frac2{4{,}5}-\frac1{2{,}5}\right)}\approx1{,}32$$
unità astronomiche all'anno, cioè circa 56 e 6,3 chilometri al secondo. Il loro rapporto è 9, uguale al rapporto inverso delle distanze: nei due estremi la velocità è perpendicolare al raggio, e la conservazione di $h=rv$ lo impone. La cometa passa la maggior parte del tempo lontano dalla stella, dove si muove lentamente, e attraversa la parte vicina in poche settimane.

## Che cosa resta fuori dal modello {#limiti}

Gregorio conclude con le ipotesi. La conica esatta appartiene al problema di due corpi isolati: le attrazioni degli altri pianeti e delle lune perturbano le orbite, e l'ellisse lentamente ruota o si deforma. Per i pianeti molto vicini alla loro stella servono correzioni relativistiche: per Mercurio la relatività aggiunge una rotazione dell'ellisse di circa 43 secondi d'arco per secolo, una discrepanza con la teoria di Newton che gli astronomi avevano notato già nell'Ottocento; per le comete il gas che sublima vicino alla stella spinge il nucleo come un piccolo razzo. Le leggi di Keplero restano il punto di partenza su cui queste correzioni si costruiscono.

## Domande di controllo {#controllo}

::: esercizio Un periodo in anni [base]
Un asteroide del sistema ha semiasse maggiore di 4 unità astronomiche. Quanto dura il suo anno?
>>> soluzione
Con una stella di massa solare, $T_p^2=a^3=64$, quindi $T_p=8$ anni terrestri.
:::

::: esercizio Il rapporto delle velocità [base]
Un corpo su un'orbita ellittica ha distanze estreme di 1 e di 3 unità astronomiche. Qual è il rapporto fra la velocità nel punto più vicino e quella nel punto più lontano?
>>> soluzione
Nei punti estremi la velocità è perpendicolare al raggio, e $rv=h$ è costante: il rapporto delle velocità è il rapporto inverso delle distanze, $3/1=3$.
:::

::: esercizio Energia e forma [medio]
In unità con $\gamma=1$, un corpo si trova a distanza $r=2$ con velocità $v=1$. Che tipo di orbita percorre? Qual è il suo semiasse maggiore?
>>> soluzione
L'energia è $\frac12-\frac12=0$: l'orbita è una parabola, e il corpo non tornerà. Il semiasse maggiore non è definito, perché $E=-\gamma/(2a)$ richiederebbe $a$ infinito.
:::

::: esercizio Il momento angolare della cometa [avanzato]
Per la cometa del registro calcola il momento angolare per unità di massa nelle unità scelte e verifica la relazione $h^2=\gamma a(1-e^2)$.
>>> soluzione
Al punto più vicino $h=r v\approx0{,}5\cdot11{,}92\approx5{,}96$. D'altra parte $\gamma a(1-e^2)=4\pi^2\cdot2{,}5\cdot0{,}36\approx35{,}5$, la cui radice è circa 5,96. Le due espressioni coincidono, e lo stesso valore si ottiene al punto più lontano: $4{,}5\cdot1{,}325\approx5{,}96$.
:::
