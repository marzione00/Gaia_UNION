---
id: m07
titolo: La nota a matita dell'osservatorio Tois
sottotitolo: Fra le carte dell'osservatorio della prima spedizione, la nota «converge sempre» accanto a una procedura di bisezione diventa tre dimostrazioni; la proprietà che il metodo conserva a ogni passo e l'errore che ne segue, il teorema degli zeri ottenuto dalla bisezione stessa con l'aiuto degli intervalli annidati, e l'unicità che dipende dalla monotonia stretta
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: teorema degli zeri; continuità come ipotesi; metodo di bisezione; intervallo che contiene la radice; errore massimo del punto medio; unicità e monotonia stretta
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafi «Esistenza e unicità sono risultati distinti» e «Bisezione: un intervallo che certifica la risposta», esercizi svolti B.01–B.05; per la dimostrazione di Cauchy, che divide l'intervallo in parti uguali, la Nota III del Cours d'analyse (1821)
---
## Una nota a margine {#nota}

Dell'Observatorium Tois restano le pareti e un armadio metallico, sopravvissuto al crollo della cupola. Quirino Lazzarini vi ha trovato le stampe dei programmi con cui la prima spedizione ricavò l'orbita del pianeta, prima che il telescopio fosse trasferito nella colonia {{colonia}}. Una delle procedure si chiama BISEZ e accanto c'è una nota a matita: «converge sempre, se agli estremi i segni sono opposti». Iacopo Testoni chiede che cosa voglia dire «sempre», e Nerina Orlandini propone di dimostrarlo per gradi.

La procedura riceve una funzione $f$ continua su $[a;b]$, con $f(a)$ e $f(b)$ di segno opposto. Pone $a_0=a$ e $b_0=b$. A ogni passo calcola il punto medio $m=(a_k+b_k)/2$; se $f(m)=0$ si ferma, se $f(a_k)$ e $f(m)$ hanno segno opposto conserva la metà sinistra, $a_{k+1}=a_k$ e $b_{k+1}=m$, altrimenti conserva la metà destra, $a_{k+1}=m$ e $b_{k+1}=b_k$.

## Prima prova: che cosa si conserva {#invariante}

**Enunciato.** Se la procedura arriva al passo $n$ senza fermarsi, allora $f(a_n)$ e $f(b_n)$ hanno segno opposto, $b_n-a_n=(b-a)/2^n$ e $a\le a_n<b_n\le b$. Ogni zero $c$ di $f$ che sta in $[a_n;b_n]$ dista dal punto medio $m_n=(a_n+b_n)/2$ al più $(b-a)/2^{n+1}$.

**Dimostrazione.** Si procede per induzione su $n$. Per $n=0$ le tre affermazioni sono le ipotesi. Si supponga che valgano al passo $k$, e sia $m$ il punto medio, con $f(m)\neq0$. Se $f(a_k)$ e $f(m)$ hanno segno opposto, il nuovo intervallo è $[a_k;m]$ e i segni agli estremi sono opposti. Altrimenti $f(m)$ ha lo stesso segno di $f(a_k)$, perché è diverso da zero; per l'ipotesi induttiva $f(a_k)$ ha segno opposto a $f(b_k)$, quindi anche $f(m)$ lo ha, e il nuovo intervallo $[m;b_k]$ ha estremi di segno opposto. In entrambi i casi la lunghezza è metà della precedente, cioè $(b-a)/2^{k+1}$, e il nuovo intervallo è contenuto nel vecchio. Infine, se $c$ appartiene a $[a_n;b_n]$, la sua distanza dal centro non supera metà della lunghezza, cioè $(b-a)/2^{n+1}$.

La prova fa a meno della continuità e dice soltanto che la procedura conserva i segni opposti e dimezza l'intervallo. Per sapere che uno zero dentro $[a_n;b_n]$ c'è davvero serve il teorema degli zeri, ed è proprio la continuità a garantirlo. Ne segue la regola per il numero di passi. Per un errore non superiore a $\varepsilon$ basta $(b-a)/2^{n+1}\le\varepsilon$, cioè $2^{n+1}\ge(b-a)/\varepsilon$, e il numero di passi si fissa prima di cominciare.

## Seconda prova: il teorema degli zeri dalla bisezione {#zeri}

Iacopo osserva che la nota a matita afferma qualcosa di più forte: dice che la procedura converge, cioè che i punti medi si avvicinano a un numero preciso, e che quel numero è uno zero. Per dimostrarlo serve una proprietà dei numeri reali, che qui si assume.

**Proprietà degli intervalli annidati.** Se $[a_n;b_n]$ è una successione di intervalli chiusi, ciascuno contenuto nel precedente, e le lunghezze $b_n-a_n$ diventano piccole quanto si vuole, esiste uno e un solo numero reale $c$ che appartiene a tutti gli intervalli.

**Enunciato.** Sia $f$ continua su $[a;b]$ con $f(a)<0<f(b)$. Allora esiste $c$ in $[a;b]$ con $f(c)=0$, e i punti medi della bisezione si avvicinano a uno zero di $f$.

**Dimostrazione.** Se la procedura si ferma a un passo, ha trovato un punto medio in cui $f$ si annulla. Altrimenti, per la prima prova, gli intervalli $[a_n;b_n]$ sono annidati e hanno lunghezza $(b-a)/2^n$, che diventa piccola quanto si vuole. Poiché $f(a)<0$, il segno conservato a sinistra è negativo: $f(a_n)<0<f(b_n)$ per ogni $n$. Per la proprietà degli intervalli annidati esiste un unico $c$ che appartiene a tutti gli intervalli, e quindi $|a_n-c|$ e $|b_n-c|$ restano entro $(b-a)/2^n$. Gli estremi si avvicinano a $c$. La continuità di $f$ in $c$ significa che, quando $x$ si avvicina a $c$, $f(x)$ si avvicina a $f(c)$. I valori $f(a_n)$, tutti negativi, si avvicinano dunque a $f(c)$, e un numero a cui si avvicinano valori negativi è minore o uguale a zero; i valori $f(b_n)$, tutti positivi, si avvicinano allo stesso $f(c)$, che è quindi maggiore o uguale a zero. Ne segue $f(c)=0$. Anche i punti medi $m_n$ distano da $c$ al più $(b-a)/2^{n+1}$, e si avvicinano a $c$.

Nerina fa notare dove ha lavorato ciascuna ipotesi. La continuità ha trasferito i segni degli estremi al punto limite. La proprietà degli intervalli annidati ha garantito che il punto limite esista. Sui numeri razionali questa proprietà fallisce: la bisezione di $x^2-2$ a partire da $[1;2]$ produce intervalli con estremi razionali, annidati e sempre più corti, eppure nessun razionale appartiene a tutti, perché quel numero avrebbe quadrato 2. Il teorema degli zeri è dunque una proprietà dei numeri reali tanto quanto delle funzioni continue. Una dimostrazione costruita su suddivisioni ripetute dell'intervallo compare nella Nota III del Cours d'analyse di Cauchy, del 1821, dove l'intervallo è diviso in un numero qualsiasi di parti uguali e si sceglie ogni volta una parte con estremi di segno opposto.

## Terza prova: quale zero {#quale}

Resta da capire quale zero trova la procedura. Iacopo propone un esempio, che Nerina accetta: $f(x)=(x-0{,}15)(x-0{,}45)(x-0{,}7)$, con tre zeri.

**Enunciato.** Se $f$ è continua e strettamente crescente su $[a;b]$, con $f(a)<0<f(b)$, allora $f$ ha in $[a;b]$ uno e un solo zero, e la bisezione si avvicina proprio a quello. Se $f$ ha più zeri, la bisezione si avvicina a uno di essi, e quale dipende dall'intervallo iniziale.

**Dimostrazione.** Se $x_1<x_2$ fossero due zeri, la crescenza stretta darebbe $f(x_1)<f(x_2)$, cioè $0<0$, che è falso: gli zeri sono al più uno. La seconda prova ne assicura almeno uno e mostra che la bisezione si avvicina a uno zero, che quindi è l'unico. Per la seconda parte basta l'esempio. Su $[0;1]$ si ha $f(0)=-0{,}04725$ e $f(1)=0{,}14025$; nel punto medio $f(0{,}5)=-0{,}0035$, e la procedura conserva $[0{,}5;1]$, dove resta soltanto lo zero $0{,}7$. Su $[0;0{,}8]$ si ha $f(0{,}8)=0{,}02275$ e $f(0{,}4)=0{,}00375$, e la procedura conserva $[0;0{,}4]$; poi $f(0{,}2)=0{,}00625$ porta a $[0;0{,}2]$ e $f(0{,}1)=-0{,}0105$ a $[0{,}1;0{,}2]$, dove sta lo zero $0{,}15$. Lo zero $0{,}45$ sfugge in entrambi i casi.

Quirino ricorda che le note della spedizione separavano sempre le radici prima di chiamare BISEZ, con una tabella di valori e una prova di monotonia su ciascun tratto. Il «sempre» della nota a matita vale per la convergenza a uno zero; per sapere a quale, servono la separazione delle radici e l'unicità.

## Che cosa resta {#bilancio}

La nota a matita era corretta, purché letta con precisione. La bisezione conserva a ogni passo due estremi di segno opposto e dimezza l'intervallo, e questo basta per l'errore garantito del punto medio. Che il punto limite esista e sia uno zero dipende da due ipotesi distinte: la continuità della funzione, che trasferisce i segni al limite, e la proprietà degli intervalli annidati, che vale per i numeri reali e fallisce per i razionali. L'unicità richiede un argomento ulteriore, come la crescenza stretta. Senza di essa la procedura trova uno zero, e quale dipende dall'intervallo iniziale.

## Domande di controllo {#controllo}

::: esercizio La regola con i segni scambiati [avanzato]
Una versione modificata di BISEZ conserva la metà sinistra quando $f(m)>0$ e la destra altrimenti, qualunque sia il segno di $f(a)$. Prova la regola su $f(x)=1-x$ in $[0;3]$ e spiega perché fallisce.
>>> soluzione
$f(0)=1$, $f(3)=-2$, $m=1{,}5$ con $f(1{,}5)=-0{,}5<0$: la regola conserva $[1{,}5;3]$, dove $f$ è negativa a entrambi gli estremi e lo zero 1 è escluso. La regola funziona soltanto se $f(a)<0$; la versione corretta confronta il segno di $f(m)$ con quello di $f(a)$.
:::

::: esercizio Gli estremi come stime [avanzato]
Dimostra che, dopo $n$ passi, l'estremo $a_n$ dista dallo zero $c$ trovato nella seconda prova al più $(b-a)/2^n$, e spiega perché il punto medio dà una garanzia due volte migliore.
>>> soluzione
$c$ appartiene a $[a_n;b_n]$, quindi $0\le c-a_n\le b_n-a_n=(b-a)/2^n$. Il punto medio dista da ogni punto dell'intervallo al più metà della lunghezza, $(b-a)/2^{n+1}$.
:::

::: esercizio Nessun razionale in comune [avanzato]
Mostra che nessun numero razionale appartiene a tutti gli intervalli prodotti dalla bisezione di $x^2-2$ a partire da $[1;2]$.
>>> soluzione
Se un $q$ appartenesse a tutti, gli estremi si avvicinerebbero a $q$ e, ripetendo la seconda prova con $f(x)=x^2-2$, si avrebbe $q^2-2=0$. Il quadrato di un razionale è diverso da 2, quindi un tale $q$ non esiste.
:::
