---
id: m07
titolo: Tre prove sulle lastre del Monolithus Tergi
sottotitolo: Tre dimostrazioni complete; il teorema di Eulero ottenuto rimescolando le classi invertibili, la correttezza di RSA per ogni messaggio, compresi quelli che non hanno un inverso, e la prova che due parti di un segreto diviso con un polinomio non rivelano nulla
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: teorema di Eulero e piccolo teorema di Fermat; RSA: correttezza e limiti; teorema cinese del resto; condivisione di un segreto; ordine di un elemento e gruppi
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Potenze che ritornano all'unità», «La dimostrazione per ogni messaggio», «Quando un fattore primo compare due volte» e «Dimostrare che due parti non rivelano il segreto»
---
## Una lavagna di granito {#lastre}

Il Monolithus Tergi è un blocco di granito alto una cinquantina di metri e lungo più di cento, rimasto in piedi mentre l'erosione consumava le rocce intorno, più fratturate. Alla sua base la roccia sopporta il peso di tutta la colonna sovrastante. Liberato dal carico delle rocce erose, il granito si è dilatato appena, e dalla superficie si staccano lastre curve, una dopo l'altra. Smeralda Ricciotti porta la classe ai piedi del monolite durante un'uscita, e usa una lastra caduta, liscia e piana, come lavagna. Annuncia tre dimostrazioni, ciascuna costruita sulla precedente come le lastre del monolite.

Dalila Giacomazzi chiede perché servano dimostrazioni, visto che negli esempi tutto ha funzionato. Smeralda risponde che gli esempi controllano casi singoli, e che RSA viene usato con numeri che nessuno potrà mai provare uno per uno.

## Prima prova: il teorema di Eulero {#eulero}

**Enunciato.** Sia $n\ge2$ e sia $a$ un intero primo con $n$. Allora $a^{\varphi(n)}\equiv1 \pmod n$, dove $\varphi(n)$ è il numero delle classi invertibili modulo $n$.

**Dimostrazione.** Siano $u_1,\dots,u_k$ le classi invertibili modulo $n$, con $k=\varphi(n)$. Le classi $au_1,\dots,au_k$ sono ancora invertibili, perché prodotto di due classi invertibili. Sono anche tutte diverse fra loro: se $au_i\equiv au_j$, moltiplicando per l'inverso di $a$ si ottiene $u_i\equiv u_j$. Sono quindi $k$ classi invertibili distinte, cioè di nuovo tutte le $u_1,\dots,u_k$, eventualmente in un altro ordine. Moltiplicandole tutte si ottiene
$$a^k\,u_1u_2\cdots u_k\equiv u_1u_2\cdots u_k \pmod n.$$
Il prodotto $u_1\cdots u_k$ è invertibile e si può cancellare: resta $a^k\equiv1$.

Dalila prova con $n=10$, le cui classi invertibili sono 1, 3, 7 e 9. Moltiplicate per 3 diventano 3, 9, 21 e 27, cioè 3, 9, 1 e 7 modulo 10: le stesse quattro classi in un altro ordine. Il prodotto $1\cdot3\cdot7\cdot9=189$ e il prodotto $3\cdot9\cdot1\cdot7$ sono uguali, e il confronto con il prodotto delle classi moltiplicate dà $3^4\equiv1$, cioè $81\equiv1 \pmod{10}$.

Due conseguenze seguono subito. Se $n=p$ è primo, $\varphi(p)=p-1$ e si ottiene il piccolo teorema di Fermat. Inoltre il più piccolo esponente positivo $r$ con $a^r\equiv1$, detto ordine di $a$, divide ogni esponente di ritorno: dividendo $\varphi(n)=qr+s$ con $0\le s<r$, si trova $a^s\equiv1$, e la minimalità di $r$ impone $s=0$.

Smeralda nota che la prova usa soltanto quattro proprietà delle classi invertibili con il prodotto: il prodotto di due di esse è ancora invertibile, il prodotto è associativo, c'è un elemento neutro, la classe 1, e ogni elemento ha un inverso. Un insieme con un'operazione che ha queste proprietà si chiama gruppo, e la stessa prova mostra che in ogni gruppo finito commutativo con $k$ elementi la potenza $k$-esima di ogni elemento è il neutro. Dalila chiede se le potenze di una sola classe raggiungano sempre tutte le altre. Smeralda risponde con le classi invertibili modulo 8, cioè 1, 3, 5 e 7: i quadrati di 3, 5 e 7 valgono tutti 1, e nessuna classe genera da sola le altre tre. Il ritorno all'unità è garantito, mentre la struttura del gruppo può essere diversa da quella di un orologio.

## Seconda prova: RSA per ogni messaggio {#rsa}

**Enunciato.** Siano $p$ e $q$ primi distinti, $n=pq$, e siano $e$ e $d$ interi positivi con $ed\equiv1 \pmod{(p-1)(q-1)}$. Allora $m^{ed}\equiv m \pmod n$ per ogni intero $m$.

**Dimostrazione.** Si scrive $ed=1+t\,(p-1)(q-1)$ con $t\ge0$. Se $m$ è primo con $n$, il teorema di Eulero dà subito $m^{ed}=m\cdot\bigl(m^{\varphi(n)}\bigr)^t\equiv m$. Ma tra i messaggi ci sono anche i multipli di $p$ e di $q$, e per loro Eulero tace. Si ragiona allora separatamente modulo $p$ e modulo $q$. Modulo $p$: se $p$ divide $m$, entrambi i membri sono congruenti a zero, perché $ed$ è positivo; se $p$ non divide $m$, il piccolo teorema di Fermat dà $m^{p-1}\equiv1$, e poiché $ed-1$ è multiplo di $p-1$ si ha ancora $m^{ed}\equiv m$. Lo stesso ragionamento vale modulo $q$. La differenza $m^{ed}-m$ è quindi divisibile per $p$ e per $q$, primi distinti, e perciò per il loro prodotto $n$.

Smeralda controlla il caso delicato con la chiave del laboratorio, $n=187=11\cdot17$, $e=7$ e $d=23$. Il messaggio 11 è privo di inverso modulo 187. Le sue coordinate modulo 11 e modulo 17 sono $(0;11)$. Modulo 11 la prima coordinata resta zero; modulo 17 si ha $11^2=121\equiv2$, $11^4\equiv4$ e $11^7\equiv4\cdot2\cdot11=88\equiv3$. Il cifrato ha coordinate $(0;3)$, ed è 88. Decifrando, modulo 17 l'esponente 23 si riduce a 7 e $3^7=2187\equiv11$: le coordinate tornano $(0;11)$, e il messaggio torna 11.

Dalila chiede perché i due primi debbano essere distinti. Smeralda risponde con un controesempio. Modulo $9=3^2$ si ha $\varphi(9)=6$, e gli esponenti $e=d=5$ soddisfano $ed=25\equiv1 \pmod 6$. Il messaggio 3, però, dà $3^5=243\equiv0 \pmod 9$, e decifrando lo zero resta zero: il messaggio è perso. Conoscere due volte il resto modulo 3 equivale a conoscere una volta sola quel resto, mentre la prova usava due coordinate indipendenti. L'ipotesi dei primi distinti è proprio il punto in cui la prova si appoggia.

## Terza prova: due parti tacciono {#segreto}

**Enunciato.** Sia $p$ un primo, sia $s$ un elemento di $\mathbb F_p$ e siano $a$ e $b$ scelti in $\mathbb F_p$ uniformemente e indipendentemente. Posto $P(x)=s+ax+bx^2$, per due ascisse distinte e non nulle $u$ e $v$, la probabilità di osservare due valori assegnati $P(u)=y_u$ e $P(v)=y_v$ è la stessa per ogni valore di $s$.

**Dimostrazione.** Fissato $s$, le due osservazioni chiedono
$$ua+u^2b=y_u-s,\qquad va+v^2b=y_v-s.$$
Il determinante della matrice dei coefficienti vale $uv^2-vu^2=uv\,(v-u)$, diverso da zero perché $u$ e $v$ sono distinte e non nulle e $\mathbb F_p$ è un campo. Il sistema ha quindi esattamente una soluzione $(a;b)$ per ogni $s$. Poiché ogni coppia di coefficienti ha probabilità $1/p^2$, la probabilità delle due osservazioni vale $1/p^2$ qualunque sia $s$.

Smeralda sottolinea che questa conclusione è più forte della semplice esistenza di molte soluzioni. Le due parti lasciano invariate le probabilità relative dei codici: anche se qualcuno sapesse in anticipo che certi codici sono più probabili di altri, dopo aver letto le due parti saprebbe esattamente quanto prima. La prova usa la casualità della costruzione e nessuna ipotesi sulla difficoltà di un calcolo.

## Che cosa resta {#bilancio}

Moltiplicare per un elemento invertibile rimescola le classi invertibili senza ripeterle, e questo basta per il teorema di Eulero e per il piccolo teorema di Fermat. La correttezza di RSA vale per ogni messaggio, compresi i multipli di $p$ o di $q$, perché si dimostra separatamente modulo ciascun primo e si ricompone con il teorema cinese del resto; l'ipotesi dei primi distinti è indispensabile. Due parti di un segreto diviso con un polinomio di secondo grado lasciano un polinomio compatibile per ogni segreto, e la casualità dei coefficienti rende le osservazioni ugualmente probabili per ogni valore.

## Domande di controllo {#controllo}

::: esercizio Il rimescolamento modulo 7 [base]
Moltiplica per 3 le classi invertibili modulo 7 e verifica che si ottengono le stesse classi. Che cosa dice la prova su $3^6$?
>>> soluzione
$3\cdot\{1,2,3,4,5,6\}=\{3,6,9,12,15,18\}\equiv\{3,6,2,5,1,4\}$: le stesse sei classi. La prova dà $3^6\equiv1 \pmod 7$, e infatti $729=104\cdot7+1$.
:::

::: esercizio Il messaggio 17 [medio]
Con $n=187$, $e=7$, $d=23$, il messaggio 17 ha coordinate $(6;0)$. Segui la seconda prova coordinata per coordinata.
>>> soluzione
Modulo 17 la coordinata resta 0. Modulo 11: $6^7$ con $6^2\equiv3$, $6^4\equiv9$, $6^7\equiv9\cdot3\cdot6=162\equiv8$. Decifrando, $8^{23}\equiv8^3=512\equiv6$, perché l'esponente si riduce modulo 10. Le coordinate tornano $(6;0)$: il cifrato è 85 e il messaggio torna 17.
:::

::: esercizio Tre parti [avanzato]
Perché la terza prova smette di valere con tre parti in ascisse distinte e non nulle?
>>> soluzione
Con tre equazioni nelle due incognite $a$ e $b$, il sistema è compatibile per un solo valore di $s$, perché le tre incognite $s$, $a$ e $b$ sono fissate dalle tre parti attraverso una matrice di Vandermonde invertibile. Soltanto il segreto vero spiega tutte e tre le parti, che quindi determinano $s$.
:::
