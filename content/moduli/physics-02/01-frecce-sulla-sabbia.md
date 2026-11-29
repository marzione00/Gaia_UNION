---
id: m01
titolo: Frecce sulla sabbia
sottotitolo: Grandezze che bastano con un numero e grandezze che vogliono anche una direzione, disegnate sul piazzale di {{colonia}}
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: grandezze scalari e grandezze vettoriali; modulo, direzione e verso; componenti cartesiane; coordinate polari e angoli di rotta; spostamento e distanza percorsa; versori e prodotto per uno scalare; trigonometria e radianti
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafi «Perché un numero, da solo, a volte non basta» e «Riferimenti, assi e coordinate»; la lezione sul piazzale è di fantasia
c-mt: 120
c-pw: mt*g
c-pe: mt*9.81
c-ax: 6*cos(30*3.14159265/180)
c-ay: 6*sin(30*3.14159265/180)
c-rx: 3
c-ry: 4
c-rr: sqrt(rx^2+ry^2)
c-ra: atan(ry/rx)*180/3.14159265
c-vm: 14/3.5
c-vv: 9/3.5
---
## Tre chilometri, ma verso dove? {#domanda}

Sul piazzale davanti alla scuola di {{colonia}} il pavimento è di lastre quadrate di pietra, larghe un metro, e Ada Ferri lo usa come una lavagna. Il primo giorno dell'unità sui vettori chiede ai ragazzi a che distanza si trovi il pozzo della vecchia stazione di pompaggio. Qualcuno lo sa: tre chilometri. Ada chiede allora a uno di loro di indicare il pozzo con il braccio. Il ragazzo esita, poi punta verso le dune. Un altro punta in una direzione diversa, verso la miniera. Il numero era giusto per entrambi, e per arrivare al pozzo non bastava.

La distanza dalla colonia al pozzo è una grandezza che si descrive con un numero e un'unità. Lo spostamento dalla colonia al pozzo richiede anche una direzione e un verso. Grandezze del primo tipo si chiamano scalari, grandezze del secondo tipo si chiamano vettoriali, e la fisica ha bisogno di entrambe. La massa di una cassa, la temperatura del suolo, la durata del giorno, l'energia immagazzinata in una batteria sono scalari: su {{pianeta}} il giorno dura circa {{dayH|1}} ore, e nessuno chiederebbe verso dove. Lo spostamento di una carovana, la velocità di un drone, la forza che il vento esercita su una vela, il campo magnetico che guida le aurore sono vettori: senza la direzione, il numero dice soltanto metà della storia.

Il libro della galassia introduce la distinzione nel paragrafo dedicato alle [grandezze che richiedono una direzione](unit:physics-02#s-0-8). Questo modulo la porta sul terreno.

## Disegnare un vettore {#disegno}

Un vettore si disegna con una freccia. La lunghezza della freccia, in una scala scelta, rappresenta il modulo, cioè l'intensità della grandezza; la retta su cui la freccia giace rappresenta la direzione; la punta indica il verso. Due frecce parallele possono avere versi opposti: la direzione nord-sud comprende sia il verso verso nord sia il verso verso sud. Nei testi il vettore si indica con una lettera in grassetto, $\mathbf{v}$, oppure con una freccia sopra la lettera, $\vec v$; il modulo si scrive $|\vec v|$ o semplicemente $v$.

Ada disegna con il gesso una freccia lunga quattro lastre verso est e chiede che cosa rappresenti. Può essere uno spostamento di quattro metri verso est, oppure, con un'altra scala, una velocità di quattro metri al secondo verso est, oppure una forza di quattrocento newton. La freccia da sola è un disegno; diventa una grandezza fisica soltanto quando si dichiarano la scala e il tipo di grandezza rappresentata.

Due vettori sono uguali quando hanno lo stesso modulo, la stessa direzione e lo stesso verso, anche se le frecce partono da punti diversi del piazzale. Questa convenzione, detta dei vettori liberi, funziona bene per gli spostamenti e le velocità. Per le forze applicate a un corpo esteso serve invece anche il punto di applicazione: una spinta sulla porta vicino ai cardini e una spinta uguale vicino alla maniglia hanno effetti molto diversi. Il modulo sui cavi della teleferica tornerà su questo punto.

Il vettore opposto di $\vec v$, scritto $-\vec v$, ha lo stesso modulo e la stessa direzione, e verso contrario. Il vettore nullo, con modulo zero, è l'unico vettore senza una direzione definita: è lo spostamento di chi torna esattamente al punto di partenza.

## Spostamento e distanza percorsa {#spostamento}

Le carovane guidate da Selin Aydın, la navigatrice della colonia, seguono sempre percorsi tortuosi. Fra le dune la pista segue i corridoi di sabbia compatta, aggira le creste più ripide e taglia i campi di massi dove le ruote affondano meno. Il contachilometri del rover misura la distanza percorsa lungo la pista, uno scalare. Il ricevitore di posizione misura invece lo spostamento, cioè il vettore che va dal punto di partenza al punto di arrivo.

In un viaggio tipico verso l'avamposto più vicino il contachilometri segna 14 chilometri, mentre l'avamposto dista dalla colonia 9 chilometri in linea retta. Il rapporto fra le due grandezze dice quanto la pista è tortuosa. Se il viaggio dura tre ore e mezza, la velocità scalare media vale circa {{vm|1}} chilometri all'ora, e il modulo della velocità vettoriale media vale soltanto circa {{vv|1}} chilometri all'ora. Al ritorno, quando la carovana rientra nella colonia, la distanza percorsa raddoppia, mentre lo spostamento complessivo diventa nullo, e con esso la velocità vettoriale media dell'intero viaggio.

La distinzione ha conseguenze pratiche. Il consumo di energia del rover dipende dalla distanza percorsa, e la scorta di batterie si calcola su quella. Il tempo per arrivare in caso di emergenza dipende anche dallo spostamento, perché un drone in volo segue la linea retta. Due grandezze diverse servono a due decisioni diverse.

## Componenti: tradurre una freccia in numeri {#componenti}

Disegnare frecce va bene sul piazzale; per calcolare servono numeri. Il passo decisivo è scegliere un sistema di riferimento: un'origine e due assi perpendicolari. Sul piazzale Ada mette l'origine nell'angolo sud-ovest, l'asse $x$ verso est lungo le file di lastre e l'asse $y$ verso nord. Ogni vettore si può allora scrivere come somma di due vettori lungo gli assi, e i loro valori con segno si chiamano componenti cartesiane. Una freccia che va da una lastra all'altra spostandosi di tre lastre verso est e quattro verso nord ha componenti $r_x = {{rx}}$ m e $r_y = {{ry}}$ m.

Dalle componenti si ricavano modulo e direzione. Il modulo segue dal teorema di Pitagora:

$$ |\vec r| = \sqrt{r_x^2 + r_y^2} = \sqrt{3^2 + 4^2}\ \mathrm{m} = 5\ \mathrm{m}. $$

L'angolo $\theta$ fra il vettore e l'asse $x$ si ricava dalla tangente, $\tan\theta = r_y/r_x$, e vale circa {{ra|1}} gradi. Il percorso inverso, dal modulo e dall'angolo alle componenti, usa seno e coseno: un vettore di modulo $v$ che forma un angolo $\theta$ con l'asse $x$ ha componenti

$$ v_x = v\cos\theta, \qquad v_y = v\sin\theta . $$

Un vettore di 6 metri a 30 gradi dall'asse $x$ ha quindi componenti di circa {{ax|2}} m e {{ay|2}} m. La coppia di numeri $(v, \theta)$ si chiama rappresentazione polare del vettore, la coppia $(v_x, v_y)$ rappresentazione cartesiana; si passa dall'una all'altra senza perdere informazione.

La tangente nasconde però una trappola. I vettori $(3, 4)$ e $(-3, -4)$ hanno lo stesso rapporto $r_y/r_x$, e la calcolatrice restituisce per entrambi lo stesso angolo, anche se puntano in versi opposti. Per scegliere il quadrante giusto bisogna guardare i segni delle componenti: se $r_x$ è negativa, all'angolo dato dalla calcolatrice si aggiungono 180 gradi. I programmi di calcolo usano per questo una funzione a due argomenti, spesso chiamata atan2, che riceve entrambe le componenti e restituisce l'angolo nel quadrante corretto.

## Angoli di rotta e angoli matematici {#rotta}

Selin non usa l'angolo dall'asse $x$. Come ogni navigatore, misura le direzioni con la rotta, un angolo contato dal nord in senso orario: 0 gradi è il nord, 90 l'est, 180 il sud, 270 l'ovest. La matematica conta invece gli angoli dall'asse $x$, cioè dall'est, in senso antiorario. Le due convenzioni descrivono le stesse direzioni con numeri diversi, e il passaggio dall'una all'altra è semplice:

$$ \theta_{\text{matematico}} = 90^\circ - \theta_{\text{rotta}} . $$

Una rotta di 60 gradi, cioè verso est-nord-est, corrisponde a un angolo matematico di 30 gradi; una rotta di 200 gradi, verso sud-sud-ovest, corrisponde a $-110$ gradi, cioè a 250 gradi. Con l'asse $x$ verso est e l'asse $y$ verso nord, le componenti di uno spostamento di lunghezza $d$ con rotta $\beta$ si scrivono direttamente

$$ d_x = d \sin\beta, \qquad d_y = d\cos\beta, $$

con seno e coseno scambiati rispetto alle formule precedenti. Nessuna delle due convenzioni è migliore dell'altra. L'errore nasce quando si mescolano: un modulo successivo racconta il caso di una carovana che sbagliò il ritorno proprio così.

Per gli angoli i fisici usano spesso il radiante, la misura che si ottiene dividendo la lunghezza di un arco per il raggio del cerchio. Un giro completo vale $2\pi$ radianti, cioè circa 6,28; un angolo retto vale $\pi/2$; un radiante è circa 57,3 gradi. Il radiante semplifica molte formule, come quella della lunghezza di un arco, $s = r\theta$, e le calcolatrici devono essere impostate nell'unità giusta: il seno di 30 interpretato in radianti vale circa $-0{,}99$, il seno di 30 gradi vale 0,5.

## Versori e prodotto per uno scalare {#versori}

Moltiplicare un vettore per un numero positivo ne cambia il modulo e lascia invariati direzione e verso: $2\vec v$ è una freccia lunga il doppio. Moltiplicare per un numero negativo inverte anche il verso. Così una velocità di 3 metri al secondo verso est, moltiplicata per un tempo di 10 secondi, dà uno spostamento di 30 metri verso est: il tempo è uno scalare positivo e lascia invariata la direzione.

Un versore è un vettore di modulo uno, usato soltanto per indicare una direzione. I versori degli assi si scrivono $\hat\imath$ e $\hat\jmath$, e permettono di scrivere ogni vettore del piano in una riga: lo spostamento sulle lastre di prima diventa $\vec r = 3\,\hat\imath + 4\,\hat\jmath$ metri. Il versore di un vettore qualsiasi si ottiene dividendo il vettore per il proprio modulo; quello di $\vec r$ vale $0{,}6\,\hat\imath + 0{,}8\,\hat\jmath$.

Anche il peso è un vettore, e su {{pianeta}} si scrive bene con un versore. Se l'asse $z$ punta verso l'alto, il peso di un oggetto di massa $m$ vale $\vec P = -m g\,\hat k$, con $g = {{g|2}}$ m/s². Un colono di 80 kg con una tuta e uno zaino da 40 kg, per un totale di {{mt}} kg, ha un peso di circa {{pw|0}} newton, contro circa {{pe|0}} newton sulla Terra. Il modulo cambia da pianeta a pianeta; la direzione resta quella della verticale del luogo, e il verso quello verso il basso.

## Direzioni che non si sommano come frecce {#eccezioni}

Una grandezza con una direzione non è automaticamente un vettore. Per esserlo deve comporsi con le altre della stessa specie secondo la regola della somma vettoriale, che il prossimo capitolo descrive. Ada lo mostra con un libro. Lo ruota di novanta gradi intorno a un asse orizzontale, poi di novanta gradi intorno a un asse verticale, e annota la posizione finale. Poi ripete le due rotazioni in ordine inverso, partendo dalla stessa posizione: il libro finisce orientato in un altro modo. Le rotazioni finite hanno un asse e un angolo, eppure il loro risultato dipende dall'ordine, mentre la somma di due vettori dà lo stesso risultato in qualunque ordine. Le rotazioni finite sono quindi grandezze di un altro tipo; diventano vettori soltanto nel limite di rotazioni molto piccole, ed è per questo che la velocità angolare si tratta come un vettore.

La corrente elettrica in un filo offre un altro esempio. Ha un verso lungo il filo, ma quando tre fili si incontrano in un nodo le correnti si sommano come numeri con segno, qualunque sia l'angolo fra i fili. La corrente si comporta da scalare con segno; la densità di corrente, che descrive come le cariche si muovono in ogni punto di un conduttore, è invece un vettore.

## Che cosa portare sul terreno {#sintesi}

Il lavoro dei moduli successivi si appoggia su poche idee. Una grandezza vettoriale richiede modulo, direzione e verso; uno scalare richiede soltanto un numero con la sua unità. Per calcolare con i vettori si sceglie un sistema di riferimento e si passa alle componenti; la scelta degli assi è libera, e va dichiarata, come spiega il paragrafo [Riferimenti, assi e coordinate](unit:physics-02#s-0-10). Gli angoli vanno scritti con la loro convenzione, rotta o angolo matematico, e con la loro unità, gradi o radianti. Infine la distanza percorsa e lo spostamento sono grandezze diverse e servono a decisioni diverse.

## Domande di controllo {#controllo}

::: esercizio Due ragazzi e un pozzo [base]
Il pozzo dista 3 km dalla colonia con una rotta di 120°. Scrivi le componenti dello spostamento con l'asse $x$ verso est e l'asse $y$ verso nord.
>>> soluzione
$d_x = 3 \sin 120^\circ \approx 2{,}60$ km e $d_y = 3 \cos 120^\circ = -1{,}50$ km: il pozzo sta a est e un poco a sud della colonia.
:::

::: esercizio La pista e la linea retta [base]
Una carovana percorre 20 km di pista in 4 ore e arriva a 12 km dal punto di partenza. Calcola la velocità scalare media e il modulo della velocità vettoriale media. Quanto valgono le due grandezze per l'intero viaggio di andata e ritorno, che dura 8 ore?
>>> soluzione
All'andata $20/4 = 5$ km/h e $12/4 = 3$ km/h. Per l'intero viaggio la velocità scalare media resta $40/8 = 5$ km/h, mentre lo spostamento è nullo e la velocità vettoriale media vale zero.
:::
