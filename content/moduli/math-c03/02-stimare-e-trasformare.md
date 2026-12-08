---
id: m02
titolo: Stimare e trasformare
sottotitolo: Capitolo di campo fra le rovine dell'osservatorio della prima spedizione, dove si misurarono l'anno del pianeta e la sua distanza dalla stella, per imparare a stimare e confrontare i radicali, a trasformarli con le proprietà del prodotto, del quoziente e invariantiva, a riconoscere i radicali simili e a scrivere le radici come potenze con esponente frazionario
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: stima e confronto di radicali; proprietà del prodotto e del quoziente; proprietà invariantiva; estrazione e trasporto di fattori; radicali simili; potenze con esponente razionale
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafi «Stima e confronto di radicali», «Proprietà e condizioni di validità», «Estrarre fattori e riconoscere radicali simili» e «Potenze con esponente razionale»; per la terza legge di Keplero, J. Kepler, Harmonices Mundi, Linz, 1619
c-P: year/365.25
c-P2: P^2
c-ak: (Mstar*P^2)^(1/3)
c-r30: sqrt(30)
c-pa: sqrt(2.569^3/Mstar)
c-pd: pa*365.25
---
## La terza legge sotto la cupola crollata {#osservatorio}

L'Observatorium Verpa fu costruito dalla prima spedizione e abbandonato quando {{colonia}} costruì il proprio. Da qui si misurarono l'anno del pianeta, circa {{year|0}} giorni terrestri, e la sua distanza dalla stella, circa {{a|2}} unità astronomiche, due grandezze che la terza legge di Keplero lega fra loro. La cupola è crollata e il telescopio è stato portato alla colonia; resta il basamento, con le coordinate incise. Elena Castagnola vi porta Nora Buscaglia e due compagni per una lezione sui radicali, perché la legge di Keplero, scritta nella forma giusta, contiene una radice cubica.

Johannes Kepler pubblicò la legge nel 1619: per i pianeti di uno stesso sistema, il cubo della distanza media dalla stella è proporzionale al quadrato del periodo. Misurando la distanza in unità astronomiche, il periodo in anni terrestri e la massa della stella in masse solari, si scrive $a^3=M\,P^2$. Per ricavare la distanza dal periodo bisogna estrarre una radice cubica:
$$a=\sqrt[3]{M\,P^2}.$$
Con un periodo di circa {{P|3}} anni e una stella di {{Mstar|2}} masse solari si ottiene $a=\sqrt[3]{{{Mstar|2}}\cdot{{P2|2}}}\approx{{ak|2}}$ unità astronomiche, in accordo con la misura della spedizione.

## Un altro pianeta dello stesso sistema {#sistema}

La stella di {{colonia}} ha altri pianeti, e uno di essi ospita la colonia di un porto su un atollo, a circa 2,57 unità astronomiche. Nora vuole sapere quanto dura l'anno laggiù, senza consultare l'archivio. Dalla legge di Keplero, risolvendo rispetto al periodo, si ottiene $P^2=a^3/M$, e quindi
$$P=\sqrt{\frac{a^3}{M}}=\sqrt{\frac{2{,}569^3}{{{Mstar|2}}}}\approx{{pa|3}}\ \text{anni},$$
cioè circa {{pd|0}} giorni terrestri. L'archivio della colonia, consultato dopo, dà 1185 giorni: il calcolo coincide. Nora nota che, per ottenere il periodo dalla distanza, la radice è quadrata, mentre per ottenere la distanza dal periodo era cubica. La stessa legge, risolta rispetto a due grandezze diverse, chiede due radici diverse, perché le due grandezze vi compaiono con esponenti diversi.

## Stimare una radice {#stima}

Prima di usare la calcolatrice, Elena chiede di stimare. Per $\sqrt{30}$ si cercano due quadrati perfetti consecutivi che racchiudano 30: $5^2=25<30<36=6^2$, quindi $5<\sqrt{30}<6$. Si può restringere l'intervallo con i quadrati dei decimali: $5{,}4^2=29{,}16$ e $5{,}5^2=30{,}25$, quindi $5{,}4<\sqrt{30}<5{,}5$. Un altro passo dà $5{,}47^2=29{,}9209$ e $5{,}48^2=30{,}0304$, e quindi $5{,}47<\sqrt{30}<5{,}48$. La calcolatrice dà $\sqrt{30}\approx{{r30|4}}$, dentro l'ultimo intervallo. Il metodo spiega perché il risultato cade lì, cosa che la calcolatrice non fa. Il procedimento si può proseguire per ottenere quante cifre si vogliono, una alla volta.

Per confrontare due radicali non serve approssimarli. Fra $3\sqrt2$ e $2\sqrt5$, entrambi positivi, si confrontano i quadrati: $(3\sqrt2)^2=9\cdot2=18$ e $(2\sqrt5)^2=4\cdot5=20$. Poiché l'elevamento al quadrato conserva l'ordine fra numeri positivi, $3\sqrt2<2\sqrt5$. Se uno dei due numeri fosse negativo, il confronto dei quadrati potrebbe ingannare, e si controlla prima il segno: $-3<2$, ma $(-3)^2>2^2$.

## Le proprietà del prodotto e del quoziente {#proprieta}

Per $a\ge0$, $b\ge0$ e un indice $n\ge2$ valgono
$$\sqrt[n]{ab}=\sqrt[n]{a}\,\sqrt[n]{b},\qquad \sqrt[n]{\frac ab}=\frac{\sqrt[n]{a}}{\sqrt[n]{b}}\quad(b>0).$$
La prima si giustifica elevando il secondo membro alla potenza $n$: si ottiene $ab$, e il prodotto di due radici non negative è non negativo, quindi è proprio la radice cercata. Per gli indici dispari le stesse proprietà valgono anche con radicandi negativi; per gli indici pari le condizioni di segno sono essenziali. L'espressione $\sqrt{(-2)(-8)}=\sqrt{16}=4$ esiste, mentre $\sqrt{-2}\cdot\sqrt{-8}$ è privo di significato fra i reali, e applicare la proprietà a fattori negativi produrrebbe un risultato senza senso.

Altrettanto importante è una regola falsa, spesso data per vera: la radice di una somma differisce dalla somma delle radici. Con $a=9$ e $b=16$ si ha $\sqrt{9+16}=\sqrt{25}=5$, mentre $\sqrt9+\sqrt{16}=7$. Geometricamente, la somma dei lati di due quadrati di aree 9 e 16 vale 7, mentre il lato del quadrato con area pari alla somma delle due aree vale 5: sono due quantità diverse.

## Estrarre e trasportare fattori {#estrarre}

La proprietà del prodotto permette di semplificare un radicale estraendo i quadrati perfetti contenuti nel radicando. Per $b\ge0$,
$$\sqrt{a^2b}=|a|\sqrt b,$$
e se $a$ è un numero positivo il valore assoluto si omette. Così $\sqrt{50}=\sqrt{25\cdot2}=5\sqrt2$, e $\sqrt[3]{54}=\sqrt[3]{27\cdot2}=3\sqrt[3]2$. Il passaggio inverso, il trasporto di un fattore sotto il segno di radice, si usa per confrontare: $3\sqrt2=\sqrt{9\cdot2}=\sqrt{18}$, e il confronto fra $3\sqrt2$ e $2\sqrt5$ diventa il confronto fra $\sqrt{18}$ e $\sqrt{20}$. Il fattore portato dentro deve essere non negativo, perché un numero negativo davanti a una radice quadrata non può entrare sotto il segno senza cambiare segno all'intera espressione.

## Radicali simili {#simili}

Due radicali si dicono simili quando hanno lo stesso indice e lo stesso radicando, come $5\sqrt3$ e $-2\sqrt3$. Come i monomi simili, si sommano sommando i coefficienti:
$$\sqrt{75}+\sqrt{12}-\sqrt{27}=5\sqrt3+2\sqrt3-3\sqrt3=4\sqrt3.$$
Prima dell'estrazione i tre radicali sembravano diversi; dopo, si vede che hanno la stessa parte radicale. È ancora la proprietà distributiva: $5\sqrt3+2\sqrt3=(5+2)\sqrt3$. Radicali con radicandi diversi, come $\sqrt2+\sqrt3$, restano separati: la somma ha due termini, e vale circa 3,146, mentre $\sqrt5$ vale circa 2,236.

## La proprietà invariantiva {#invariantiva}

Per $a\ge0$ e interi positivi $m$, $n$, $k$ vale
$$\sqrt[n]{a^m}=\sqrt[kn]{a^{km}}.$$
Si possono moltiplicare o dividere indice ed esponente del radicando per lo stesso numero, come si fa con numeratore e denominatore di una frazione. Per esempio $\sqrt[6]{8}=\sqrt[6]{2^3}=\sqrt2$. La condizione $a\ge0$ è essenziale: $\sqrt[3]{-8}=-2$, mentre $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$. Applicare la proprietà a un radicando negativo cambierebbe il segno del risultato.

La proprietà serve anche a confrontare radicali con indici diversi, riportandoli a un indice comune. Quale è maggiore fra $\sqrt[3]2$ e $\sqrt[4]3$? Il minimo comune multiplo degli indici è 12, e
$$\sqrt[3]2=\sqrt[12]{2^4}=\sqrt[12]{16},\qquad \sqrt[4]3=\sqrt[12]{3^3}=\sqrt[12]{27}.$$
Con lo stesso indice basta confrontare i radicandi: $16<27$, quindi $\sqrt[3]2<\sqrt[4]3$. È il procedimento che si usa con le frazioni, quando si riducono allo stesso denominatore per confrontarle, e funziona per la stessa ragione.

## Le radici come potenze {#esponenti}

La proprietà invariantiva suggerisce di scrivere le radici come potenze con esponente frazionario. Per $a>0$, $m$ intero e $n$ intero positivo si definisce
$$a^{m/n}=\sqrt[n]{a^m}.$$
La definizione non dipende dalla frazione scelta per lo stesso numero, grazie alla proprietà invariantiva: $a^{2/4}=\sqrt[4]{a^2}=\sqrt a=a^{1/2}$. Così $16^{3/4}=\left(\sqrt[4]{16}\right)^3=2^3=8$, e $27^{-2/3}=1/\sqrt[3]{27^2}=1/9$. Con base positiva valgono le leggi delle potenze già note, $a^u\cdot a^v=a^{u+v}$ e $(a^u)^v=a^{uv}$, anche per esponenti frazionari.

La legge di Keplero si scrive allora $a=(M\,P^2)^{1/3}=M^{1/3}P^{2/3}$. In questa forma si vede subito come la distanza dipende dal periodo: raddoppiando il periodo, a parità di stella, la distanza cresce di un fattore $2^{2/3}\approx1{,}59$. Un pianeta con un anno doppio di quello di questo pianeta orbiterebbe a circa una volta e mezza la sua distanza.

## Il telescopio della colonia {#telescopio}

Il telescopio portato dall'osservatorio alla colonia ha uno specchio di 40 centimetri di diametro. La luce che raccoglie è proporzionale all'area dello specchio, cioè al quadrato del diametro. Corrado Bentivoglio, il geologo, che di notte si diletta di astronomia, vorrebbe uno strumento che raccolga il triplo della luce. Il diametro deve crescere di un fattore $\sqrt3$, e quindi diventare $40\sqrt3\approx69$ centimetri; triplicare il diametro, fino a 120 centimetri, darebbe nove volte la luce. Il dettaglio più fine che un telescopio distingue, invece, è inversamente proporzionale al diametro: con uno specchio $\sqrt3$ volte più grande, la separazione minima fra due stelle distinguibili si riduce dello stesso fattore, da un valore $\theta$ a $\theta/\sqrt3\approx0{,}58\,\theta$.

Elena osserva che i due esempi usano la stessa idea della legge di Keplero: una grandezza che dipende da un'altra secondo una potenza si inverte con la radice corrispondente. Se la luce va come $D^2$, il diametro va come la radice quadrata della luce; se il cubo della distanza va come il quadrato del periodo, la distanza va come la potenza due terzi del periodo. Le radici sono le inverse delle potenze, e i problemi della colonia le richiedono ogni volta che si risale da un effetto alla sua causa geometrica.

## Quale forma scegliere {#forme}

Lo stesso numero ha molte scritture: $\sqrt{50}$, $5\sqrt2$, $50^{1/2}$, $7{,}07$. Nessuna è giusta in assoluto. La forma con il fattore estratto, $5\sqrt2$, serve per sommare, perché rivela i radicali simili. La forma con il fattore trasportato, $\sqrt{50}$, serve per confrontare con altri radicali. La forma con l'esponente, $50^{1/2}$, serve quando si devono combinare potenze, come nella legge di Keplero. La forma decimale serve per misurare e tagliare. Nora riassume la regola in una riga del quaderno: si sceglie la forma dopo aver letto la domanda, e si approssima per ultima.

## Che cosa resta {#bilancio}

Una radice si stima racchiudendo il radicando fra quadrati perfetti; due radicali positivi si confrontano confrontando le potenze. Le proprietà del prodotto e del quoziente valgono con radicandi non negativi, e la radice di una somma non si spezza. Estrarre i fattori rivela i radicali simili, che si sommano come monomi. La proprietà invariantiva richiede un radicando non negativo, e giustifica la scrittura delle radici come potenze con esponente frazionario. Nora annota sul quaderno la legge di Keplero nelle due forme, con la radice e con l'esponente. Prima di lasciare il basamento dell'osservatorio, Elena le chiede di ricalcolare la distanza del pianeta con il periodo arrotondato a 3,8 anni, e Nora scopre che l'errore sulla distanza è circa due terzi dell'errore relativo sul periodo, come prevede l'esponente due terzi.

## Domande di controllo {#controllo}

::: esercizio Confrontare senza calcolatrice [medio]
Ordina dal più piccolo al più grande $2\sqrt7$, $3\sqrt3$ e $\sqrt{26}$.
>>> soluzione
Si confrontano i quadrati, perché i tre numeri sono positivi: $(2\sqrt7)^2=28$, $(3\sqrt3)^2=27$, $(\sqrt{26})^2=26$. L'ordine è $\sqrt{26}<3\sqrt3<2\sqrt7$. Chi confronta i coefficienti, 2 e 3, ottiene l'ordine sbagliato, perché i radicandi sono diversi.
:::

::: esercizio Semplificare e sommare [medio]
Calcola $\sqrt{48}-\sqrt{27}+2\sqrt{12}$.
>>> soluzione
$\sqrt{48}=4\sqrt3$, $\sqrt{27}=3\sqrt3$, $2\sqrt{12}=4\sqrt3$. La somma è $(4-3+4)\sqrt3=5\sqrt3$. Chi somma i radicandi, $48-27+12$, applica alla somma una proprietà che vale soltanto per il prodotto.
:::

::: esercizio Esponenti frazionari [medio]
Calcola $8^{2/3}$ e $32^{-3/5}$, e spiega perché la scrittura $(-8)^{1/3}$ è pericolosa.
>>> soluzione
$8^{2/3}=(\sqrt[3]8)^2=4$; $32^{-3/5}=1/(\sqrt[5]{32})^3=1/8$. Con la base negativa $-8$, leggere $(-8)^{1/3}$ come radice cubica dà $-2$; ma l'esponente $1/3$ si può scrivere anche $2/6$, e $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$. Due scritture dello stesso esponente darebbero due risultati diversi: per questo la definizione delle potenze con esponente frazionario si limita alle basi positive.
:::
