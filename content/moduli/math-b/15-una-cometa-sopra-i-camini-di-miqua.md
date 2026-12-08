---
id: m15
titolo: Una cometa sopra i camini di Miqua
sottotitolo: Per prevedere dove sarà una cometa su un'orbita molto allungata serve l'equazione che Keplero scrisse nel 1609 e dichiarò impossibile da risolvere con un procedimento esatto; un intervallo di partenza ricavato dalla forma dell'equazione, l'unicità ottenuta confrontando una corda con il suo arco, la bisezione e il metodo iterativo dello stesso Keplero
tipo: ponte
livello: applica
minuti: 35
luogo: raro:camini
concetti: esistenza di una radice; unicità e monotonia stretta; monotonia dimostrata senza derivate; metodo di bisezione; numero di passi necessari; confronto fra metodi
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafi «Esistenza e unicità sono risultati distinti» e «Bisezione: un intervallo che certifica la risposta»; Johannes Kepler, Astronomia nova (1609), capitolo 60, ed Epitome astronomiae Copernicanae (1621), libro V; la cometa e la sua orbita sono di fantasia
---
## Una cometa sopra i camini {#cometa}

Agli Obelisci Miqua si alzano dieci colonne di roccia friabile, la più alta di 19 m, ciascuna riparata da uno strato più duro. Lontano dalle luci della colonia {{colonia}}, il posto è buio, e Quirino Lazzarini vi ha installato una piccola camera per il cielo notturno. Da qualche settimana la camera segue una cometa scoperta dalla colonia, che è passata al perielio, il punto più vicino alla stella, a 0,6 unità astronomiche, cioè più vicino della stessa orbita del pianeta. Le osservazioni danno un'orbita ellittica con semiasse maggiore $a=3$ UA ed eccentricità $e=0{,}8$.

Quirino deve preparare le coordinate per le osservazioni dei prossimi mesi, e la prima domanda è dove si troverà la cometa mezzo anno terrestre dopo il perielio. Per rispondere serve il periodo dell'orbita. Dall'Observatorium Tois la prima spedizione misurò l'anno del pianeta, {{year|0}} giorni, e la sua distanza dalla stella, {{a|2}} UA; la terza legge di Keplero, scritta in anni, unità astronomiche e masse solari, è $T^2=a^3/M$, e con quei due numeri dà per la stella una massa di circa 0,88 masse solari. Per la cometa ne segue $T=\sqrt{27/0{,}88}\approx5{,}54$ anni.

## L'equazione di Keplero {#keplero}

Una cometa su un'orbita allungata si muove in fretta vicino alla stella e lentamente lontano, e la sua posizione a un dato istante si ricava in due tempi. Prima si calcola l'anomalia media $M=2\pi\,t/T$, un angolo che crescerebbe in modo uniforme se l'orbita fosse circolare: con $t=0{,}5$ anni, $M\approx0{,}5672$ radianti. Poi si risolve rispetto all'angolo $E$, detto anomalia eccentrica, l'equazione
$$E-e\,\sin E=M.$$
Da $E$ la distanza dalla stella si ottiene subito: $r=a\,(1-e\cos E)$.

Johannes Keplero ricavò questa equazione nel capitolo 60 dell'Astronomia nova, pubblicata nel 1609, studiando l'orbita di Marte. Si dichiarò convinto che non si potesse risolvere con un procedimento esatto, perché l'arco e il seno sono grandezze di natura diversa, e aggiunse che chi gli avesse indicato la strada sarebbe stato ai suoi occhi il grande Apollonio. Nel quinto libro dell'Epitome astronomiae Copernicanae, del 1621, propose un procedimento iterativo. L'equazione è tuttora risolta in forma approssimata, ogni volta che un programma calcola la posizione di un pianeta o di un satellite.

## Un intervallo di partenza {#intervallo}

Iacopo Testoni guarda la forma dell'equazione. Poiché il seno sta fra $-1$ e $1$, il termine $e\sin E$ sta fra $-e$ e $e$, e la soluzione, se esiste, dista da $M$ al più $e$. Pone $f(E)=E-e\sin E-M$ e prova gli estremi di $[M-e;M+e]$:
$$f(M-e)=-e\,(1+\sin(M-e))\le0,\qquad f(M+e)=e\,(1-\sin(M+e))\ge0.$$
I segni sono quelli giusti per qualunque $M$ e qualunque $e$. Con i numeri della cometa l'intervallo è $[-0{,}2328;1{,}3672]$, e i valori agli estremi sono circa $-0{,}615$ e $0{,}0165$. La funzione $f$ è continua, e il teorema degli zeri garantisce una radice.

## L'unicità da una corda e un arco {#unicita}

Per l'unicità Iacopo vuole dimostrare che $f$ è strettamente crescente, senza derivate. Per $E_1<E_2$,
$$f(E_2)-f(E_1)=(E_2-E_1)-e\,(\sin E_2-\sin E_1).$$
Sulla circonferenza di raggio 1, i punti di angolo $E_1$ ed $E_2$ sono uniti da un arco lungo $E_2-E_1$ e da una corda più corta dell'arco. La differenza dei seni è la differenza delle altezze dei due punti, cioè la proiezione verticale della corda, che non supera la corda. Quindi $|\sin E_2-\sin E_1|\le E_2-E_1$, e
$$f(E_2)-f(E_1)\ge(1-e)\,(E_2-E_1)>0,$$
perché $e<1$ per ogni ellisse. La radice è unica.

## La bisezione {#bisezione}

Quirino vuole $E$ con un errore di un milionesimo di radiante. Da un intervallo lungo $2e=1{,}6$ servono $1{,}6/2^{n+1}\le10^{-6}$, cioè $2^{n+1}\ge1{,}6\cdot10^6$; poiché $2^{21}\approx2{,}1\cdot10^6$, bastano venti passi. I primi cinque punti medi, 0,5672, 0,9672, 1,1672, 1,2672 e 1,3172, danno tutti valori negativi di $f$, e l'intervallo si stringe verso l'estremo destro: la radice è vicina a $M+e$. Dopo venti passi $E\approx1{,}347261$.

La distanza dalla stella è $r=3\,(1-0{,}8\cos1{,}347261)\approx2{,}47$ UA. In mezzo anno la cometa si è allontanata di quasi due unità astronomiche. Un'altra formula dà l'angolo percorso a partire dal perielio, circa 135°: in sei mesi la cometa ha coperto più di un terzo del giro, mentre le servono più di cinque anni per completarlo.

## Dove sarà fra un anno {#anno}

Quirino ripete il calcolo per un anno terrestre dopo il perielio. L'anomalia media vale $M=2\pi/5{,}54\approx1{,}134$ radianti, l'intervallo di partenza è $[0{,}334;1{,}934]$, e venti passi danno $E\approx1{,}8931$. La distanza è $r=3\,(1-0{,}8\cos1{,}8931)\approx3{,}76$ UA, e l'angolo dal perielio circa 153°. Nel secondo semestre la cometa ha percorso soltanto 18°, contro i 135° del primo, e si è allontanata di meno di 1,3 UA.

Iacopo riconosce la seconda legge di Keplero: vicino alla stella la cometa corre, lontano rallenta. A metà del periodo, dopo 2,77 anni, l'anomalia media vale $\pi$, l'equazione dà $E=\pi$ e la cometa è all'afelio, a $3\,(1+0{,}8)=5{,}4$ UA. Quirino prepara così una tabella di posizioni per i prossimi mesi, ciascuna con il suo errore garantito.

## Il metodo di Keplero {#iterazione}

Keplero propose di riscrivere l'equazione come $E=M+e\sin E$ e di ripetere il calcolo: si parte da $E_0=M$, si calcola $E_1=M+e\sin E_0$, poi $E_2=M+e\sin E_1$, e così via. Iacopo lo prova: 0,9970, 1,2390, 1,3235, 1,3428, 1,3465, 1,3471, 1,34724. Dopo dieci iterazioni il valore coincide con quello della bisezione fino alla sesta cifra decimale.

Iacopo prova un caso sfavorevole: $e=0{,}99$ e $M=0{,}01$, un corpo appena passato al perielio su un'orbita molto allungata. L'iterazione di Keplero, partendo da $E_0=M$, richiede circa duecento iterazioni per arrivare a un errore di un milionesimo. La bisezione, da un intervallo lungo $2e=1{,}98$, ne richiede venti.

Il confronto è istruttivo. Qui il metodo di Keplero converge in fretta, perché vicino alla radice ogni nuova iterazione riduce l'errore a circa un quinto del precedente. Per eccentricità vicine a 1, e per valori di $M$ piccoli, la riduzione è molto più lenta, e senza un argomento a parte manca la garanzia che il procedimento converga. La bisezione è più lenta in questo caso favorevole e ugualmente sicura in tutti. Quirino usa entrambi: l'iterazione per un valore rapido, poi due valori di $f$ attorno al risultato, uno negativo e uno positivo, per certificarlo.

## Domande di controllo {#controllo}

::: esercizio L'orbita di Marte [medio]
Per Marte $e\approx0{,}0934$. Scrivi l'intervallo di partenza per $M=1$ e verifica che la soluzione è circa 1,0825, calcolando $f(1{,}082)$ e $f(1{,}083)$.
>>> soluzione
L'intervallo è $[0{,}9066;1{,}0934]$. $f(1{,}082)=1{,}082-0{,}0934\sin1{,}082-1\approx-0{,}0005$ e $f(1{,}083)\approx+0{,}0005$: la radice sta fra 1,082 e 1,083.
:::

::: esercizio Orbita quasi circolare [medio]
Se $e=0{,}01$, quanti passi di bisezione servono per un errore di $10^{-6}$ partendo da $[M-e;M+e]$?
>>> soluzione
$0{,}02/2^{n+1}\le10^{-6}$ richiede $2^{n+1}\ge20\,000$; $2^{15}=32\,768$, quindi $n=14$. Un'orbita quasi circolare dà un intervallo iniziale più corto.
:::

::: esercizio Il periodo della cometa [medio]
Verifica la massa della stella con la terza legge di Keplero, usando un anno del pianeta di 294 giorni e una distanza di 0,83 UA, e ricalcola il periodo della cometa.
>>> soluzione
$T=294/365{,}25\approx0{,}805$ anni, $M=a^3/T^2=0{,}5718/0{,}648\approx0{,}88$ masse solari. Per la cometa $T=\sqrt{27/0{,}88}\approx5{,}54$ anni.
:::
