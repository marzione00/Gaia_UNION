---
id: m03
titolo: I raggi X sui cristalli di Lervel
sottotitolo: Capitolo di approfondimento sulla diffrazione, a partire da un frammento dei grandi cristalli di gesso esaminato con un diffrattometro portatile; i fasori e l'interferenza, la somma di una fila di diffusori, la legge di Bragg, il reticolo reciproco, il fattore di struttura con le estinzioni, il problema delle fasi e l'autocorrelazione che resta accessibile
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: raro:cristalli
concetti: fasori, interferenza e battimenti; legge di Bragg; reticolo reciproco e somme geometriche; fattore di struttura e problema delle fasi; radici dell'unità e ortogonalità; traslazioni, fasi e filtri
fonti: Matematica di base, dispensa del corso, argomento avanzato P09 «Onde, frequenze e ricostruzione», paragrafi «Fasi che si accordano e traiettorie che ruotano», «Dalla differenza di cammino alla legge di Bragg», «Il reticolo reciproco e la somma geometrica» e «La cella elementare, le estinzioni e le fasi mancanti», e problemi AV-P09.05 e AV-P09.06; RRUFF Project, scheda della gessite R060509, dati di diffrazione su polvere calcolati dalla struttura di P. F. Schofield, K. S. Knight e I. C. Stretton, American Mineralogist 81 (1996); il frammento e la misura sul posto sono di fantasia
---
## Cristalli in una cavità {#cristalli}

A qualche chilometro dalla colonia {{colonia}} l'erosione ha aperto una cavità in cui sono cresciuti cristalli di gesso lunghi fino a otto metri. Si formarono per centinaia di migliaia di anni in acqua satura di solfato di calcio, a una temperatura quasi costante: sotto i 58 gradi circa il gesso è più stabile dell'anidrite, che si scioglie lentamente e cede il solfato ai cristalli. Le loro facce piane rivelano già, a occhio nudo, l'ordine regolare degli atomi all'interno. Ernestina Malvezzi, ricercatrice dell'avamposto che studia gli strati delle mesa, porta alla cavità un diffrattometro portatile, uno strumento che invia raggi X su un campione e misura in quali direzioni vengono diffusi. Gelsomina Rapisarda e la sua classe la accompagnano. Olindo Ceccarelli chiede come si possano misurare distanze di pochi decimi di miliardesimo di metro con uno strumento grande quanto una valigia. Gelsomina risponde che lo strumento misura angoli, e che sono le fasi delle onde diffuse dagli atomi a tradurre le distanze in angoli: il calcolo che collega le due grandezze è lo stesso delle somme di radici dell'unità.

## Contributi che si sommano {#fasori}

Gelsomina comincia dall'interferenza. Un'oscillazione $A\cos(\omega t+\varphi)$ è la parte reale di $Ae^{i\varphi}e^{i\omega t}$; il numero complesso $Ae^{i\varphi}$, che porta ampiezza e fase, si chiama fasore. Due oscillazioni con la stessa pulsazione hanno in comune il fattore $e^{i\omega t}$, e per sommarle basta sommare i fasori. Il quadrato dell'ampiezza risultante è
$$|Ae^{i\alpha}+Be^{i\beta}|^2=A^2+B^2+2AB\cos(\alpha-\beta).$$
Con fasi uguali l'ampiezza è $A+B$, con fasi opposte $|A-B|$; due contributi uguali e opposti si cancellano in ogni istante. Per esempio $\cos t+\cos(t+\pi/3)=\sqrt3\cos(t+\pi/6)$: la diagonale del parallelogramma dei due fasori dà ampiezza e fase della somma. Quando le pulsazioni sono diverse i fasori ruotano l'uno rispetto all'altro, e per frequenze vicine la somma è un'oscillazione rapida modulata da una lenta: sono i battimenti.

Un cristallo diffonde i raggi X da ogni suo atomo, e l'onda raccolta dal rivelatore è la somma di moltissimi contributi con fasi diverse. Gelsomina adotta il modello più semplice, detto cinematico: ogni atomo diffonde una sola volta, la radiazione è monocromatica e coerente, il reticolo è perfetto e gli atomi sono fermi. L'assorbimento, la diffusione multipla e l'agitazione termica richiederebbero correzioni.

## La somma di una fila {#fila}

Si consideri una fila di $N$ atomi uguali, distanti $a$. Fra un atomo e il successivo il contributo diffuso in una certa direzione acquista una fase $\phi$, che dipende dalla direzione e dalla lunghezza d'onda. L'ampiezza totale, a meno di un fattore comune, è la somma geometrica
$$S_N(\phi)=\sum_{j=0}^{N-1}e^{-ij\phi}=e^{-i(N-1)\phi/2}\,\frac{\sin(N\phi/2)}{\sin(\phi/2)},$$
quando il denominatore è diverso da zero. Se $\phi$ è un multiplo di $2\pi$ tutti i contributi hanno la stessa fase e $S_N=N$, quindi l'intensità vale $N^2$. Fuori da quei valori i contributi si compensano, come le radici dell'unità, e i primi zeri attorno a un massimo distano $2\pi/N$ in fase. Olindo nota la conseguenza: più atomi ha la fila, più stretti sono i massimi. Ernestina conferma che la larghezza dei picchi misurati permette di stimare la dimensione dei cristalli più piccoli, mentre per un cristallo di metri i picchi sono larghi quanto permette lo strumento.

## La legge di Bragg {#bragg}

In tre dimensioni gli atomi formano famiglie di piani paralleli, distanti $d$. Un raggio che forma un angolo $\theta$ con i piani e viene diffuso nella direzione simmetrica percorre, riflettendosi sul piano inferiore, un cammino più lungo di $2d\sin\theta$. Le fasi si accordano quando questa differenza è un multiplo intero della lunghezza d'onda:
$$2d\sin\theta=n\lambda.$$
È la legge di Bragg. L'angolo fra il raggio incidente e quello diffuso è $2\theta$, e lo strumento misura proprio questo: confondere i due angoli porta a distanze sbagliate, anche con una trigonometria corretta.

Il diffrattometro di Ernestina usa i raggi X emessi da un bersaglio di rame, con lunghezza d'onda di circa 0,154 nanometri. Sul frammento di gesso il primo picco intenso compare a $2\theta\approx11{,}6$ gradi. Con $\theta\approx5{,}8$ gradi la legge dà
$$d=\frac{\lambda}{2\sin\theta}\approx\frac{0{,}154}{2\cdot0{,}101}\approx0{,}76\ \text{nanometri},$$
la distanza fra i piani di una famiglia caratteristica del gesso. Il secondo ordine della stessa famiglia compare a $2\theta\approx23{,}4$ gradi, dove la legge prevede $\sin\theta=2\cdot0{,}154/(2\cdot0{,}76)\approx0{,}203$. Ernestina confronta i due angoli con le tabelle della gessite, calcolate dalla struttura nota del minerale, e trova un accordo entro pochi centesimi di grado: il frammento è gesso, come atteso, mentre l'anidrite avrebbe picchi in posizioni diverse. Per i geologi dell'avamposto la distinzione conta, perché dice a quale temperatura si sono formati i cristalli. Gli ordini possibili sono limitati dalla condizione $n\lambda\le2d$, che qui consente fino al nono ordine; la legge indica dove le fasi si accordano, ma l'intensità effettiva in quella direzione dipende ancora dal contenuto della cella.

## Il reticolo reciproco {#reciproco}

Gelsomina dà alla legge una forma che collega i cristalli alle frequenze. Le traslazioni di un reticolo sono combinazioni intere di tre vettori $a_1$, $a_2$, $a_3$, e i vettori reciproci $b_j$ si definiscono con le condizioni $a_i\cdot b_j=2\pi$ se $i=j$ e zero altrimenti. Il reticolo reciproco è l'insieme delle combinazioni intere $G=hb_1+kb_2+\ell b_3$: per ogni traslazione $R$ del reticolo si ha $e^{-iG\cdot R}=1$, e tutte le celle contribuiscono con la stessa fase. Per un reticolo rettangolare di passi $a$ e $b$ i passi reciproci sono $2\pi/a$ e $2\pi/b$: una distanza reale grande corrisponde a una distanza reciproca piccola, come un'oscillazione lenta corrisponde a una frequenza bassa. Per la famiglia di piani misurata sul gesso, distanti 0,76 nanometri, il vettore reciproco più corto ha modulo $2\pi/0{,}76\approx8{,}3$ per nanometro, e i suoi multipli corrispondono agli ordini successivi della legge di Bragg.

La diffusione è intensa quando la variazione del vettore d'onda, $q$, di modulo $(4\pi/\lambda)\sin\theta$, coincide con un vettore del reticolo reciproco. Per una famiglia di piani con vettore reciproco più corto $G_0$ la distanza fra piani è $d=2\pi/|G_0|$, e la condizione $q=nG_0$ restituisce la legge di Bragg. La costruzione geometrica dei raggi e la cancellazione delle somme sono due descrizioni della stessa condizione.

## Il contenuto della cella {#struttura}

Una cella del reticolo può contenere più atomi. Se nella cella ci sono centri diffusori nelle posizioni $r_s$, con fattori di diffusione $f_s$, l'ampiezza diffusa da una cella è il fattore di struttura
$$F(q)=\sum_sf_s\,e^{-iq\cdot r_s}.$$
La somma su tutto il cristallo si separa nel prodotto fra $F$ e la somma sulle celle: il secondo fattore dice dove le celle concordano, il primo che cosa contiene ciascuna cella.

Gelsomina prende una cella di lunghezza $a$ con due centri uguali nelle posizioni $0$ e $a/2$. Alle frequenze del reticolo, $q_h=2\pi h/a$, si ottiene
$$F_h=f\,(1+e^{-i\pi h})=f\,(1+(-1)^h).$$
Per $h$ pari l'ampiezza è $2f$, per $h$ dispari è zero: il reticolo permetterebbe le direzioni dispari, ma i due centri della cella si cancellano. Ernestina riconosce il fenomeno nei dati del gesso: lungo la direzione dei piani misurati, il picco a $2\theta\approx5{,}8$ gradi, che corrisponderebbe a una distanza doppia, manca. Nella cella del gesso, a metà della sua lunghezza in quella direzione, si ripete una copia equivalente del contenuto, e i riflessi di indice dispari si estinguono. Il primo picco osservato è quindi quello di indice due. Se i due centri fossero diversi, con fattori $f_A$ e $f_B$, i riflessi dispari avrebbero ampiezza $f_A-f_B$ e sarebbero soltanto indeboliti.

## Le fasi mancanti {#fasi}

Nel modello ideale i fattori di struttura sono i coefficienti di Fourier della densità elettronica della cella. Conoscendone moduli e fasi, la serie inversa ricostruirebbe la posizione di tutti gli atomi. Il rivelatore misura però intensità, proporzionali a $|F|^2$, e la fase di ogni coefficiente va perduta. È il problema delle fasi. Olindo ricorda la regola delle traslazioni: spostando la densità, i coefficienti vengono moltiplicati per un fattore di modulo 1, e le intensità restano identiche. Dai soli moduli non si può ricavare dove sia l'origine.

Gelsomina mostra che cosa resta accessibile. Per una densità discreta e circolare $\rho_j$, con trasformata $F_k$, la sequenza
$$P_m=\sum_j\rho_j\,\rho_{j+m}$$
ha come trasformata $|F_k|^2$. L'inversa delle intensità restituisce quindi un'autocorrelazione, che conta le distanze fra i contributi invece delle loro posizioni. Con quattro siti e $\rho=(1,2,0,0)$ si ha $F=(3,\,1-2i,\,-1,\,1+2i)$, intensità $(9,5,1,5)$, e autocorrelazione $P=(5,2,0,2)$; la densità traslata $(0,1,2,0)$ dà le stesse intensità e la stessa autocorrelazione. Olindo legge i tre numeri: lo spostamento zero somma i quadrati, $1+4=5$; gli spostamenti di un sito, in avanti o all'indietro, raccolgono il prodotto $1\cdot2=2$ dei due contributi vicini; lo spostamento di due siti non trova sovrapposizioni. L'autocorrelazione dice che i due contributi sono adiacenti, e nulla sul sito in cui si trovano. In cristallografia questa funzione prende il nome di Patterson. Per ricostruire le fasi servono informazioni aggiuntive: la positività della densità, la composizione chimica, la simmetria, misure supplementari.

## Domande di controllo {#controllo}

::: esercizio Due fasori [base]
Calcola l'ampiezza della somma di due oscillazioni di ampiezza 3 e 4 con la stessa pulsazione, sfasate di un angolo retto.
>>> soluzione
$\sqrt{9+16+2\cdot3\cdot4\cos(\pi/2)}=\sqrt{25}=5$.
:::

::: esercizio Una distanza dai gradi [base]
Con $\lambda=0{,}150$ nanometri, un riflesso di primo ordine compare a $2\theta=60$ gradi. Quanto vale $d$? Quanti ordini positivi sono possibili?
>>> soluzione
$\theta=30$ gradi, quindi $d=0{,}150/(2\cdot0{,}5)=0{,}150$ nanometri. La condizione $n\lambda\le2d$ dà $n\le2$; il secondo ordine corrisponde al caso limite $\theta=90$ gradi, la diffusione all'indietro.
:::

::: esercizio Due specie nella cella [medio]
Una cella contiene diffusori con fattori $f_A=3$ e $f_B=1$ nelle posizioni $0$ e $a/2$. Qual è il rapporto fra le intensità dei riflessi pari e dispari?
>>> soluzione
$F_{\text{pari}}=3+1=4$ e $F_{\text{dispari}}=3-1=2$, quindi il rapporto delle intensità è $16/4=4$.
:::

::: esercizio La larghezza di un picco [avanzato]
Per una fila di $N$ diffusori, i primi zeri attorno a un massimo distano $2\pi/N$ in fase. Di quanto si restringe il massimo passando da 100 a 400 diffusori?
>>> soluzione
La distanza fra i primi zeri è inversamente proporzionale a $N$: con 400 diffusori il massimo è quattro volte più stretto, mentre la sua intensità cresce di sedici volte.
:::
