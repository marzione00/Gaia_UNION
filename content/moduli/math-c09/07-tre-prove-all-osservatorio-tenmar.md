---
id: m07
titolo: Tre prove all'osservatorio Tenmar
sottotitolo: Sul pavimento dell'osservatorio della prima spedizione, tre dimostrazioni di trigonometria: le formule di addizione ricavate da una rotazione, il teorema dei seni con il diametro della circonferenza circoscritta, e la catena di disuguaglianze fra seno, arco e tangente ottenuta confrontando tre aree
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: formule di addizione; teorema dei seni; circonferenza goniometrica; radianti e lunghezza dell'arco; seno e coseno; tangente
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Angoli orientati e radianti», «La circonferenza goniometrica», «Triangoli qualunque: area, seni e coseni» e «Le identità come conseguenze delle rotazioni»; Euclide, Elementi, libro III, proposizioni 20, 21 e 31
---
## L'osservatorio {#osservatorio}

L'Observatorium Tenmar fu costruito dalla prima spedizione, arrivata ventisette anni fa per preparare la fondazione di {{colonia}}. Da qui gli astronomi misurarono la durata dell'anno, circa {{year|0}} giorni terrestri, e la distanza dalla stella, circa {{a|2}} unità astronomiche. Quando la colonia ebbe un osservatorio proprio, il telescopio fu trasferito, e in seguito la cupola crollò. Sul pavimento resta inciso il cerchio graduato su cui ruotava lo strumento.

Ottavia Lanzoni porta la classe dentro il cerchio. Gli astronomi della spedizione, spiega, usavano ogni giorno formule che a scuola si imparano a memoria: oggi la classe le dimostrerà, una per una, partendo dalle definizioni.

## Prima prova: le formule di addizione {#addizione}

**Enunciato.** Per ogni coppia di angoli $\alpha$ e $\beta$,
$$\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta,\qquad\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta.$$

**Dimostrazione.** Consideriamo una rotazione di ampiezza $\beta$ intorno all'origine, e seguiamo che cosa fa ai due segmenti unitari degli assi. Il segmento orizzontale, da $(0;0)$ a $(1;0)$, diventa il segmento che termina nel punto $u=(\cos\beta;\sin\beta)$, per definizione di seno e coseno. Il segmento verticale, da $(0;0)$ a $(0;1)$, è perpendicolare al primo e ruota nello stesso verso: termina nel punto $v=(-\sin\beta;\cos\beta)$, ottenuto da $u$ con un ulteriore quarto di giro.

Un punto di coordinate $(X;Y)$ si raggiunge percorrendo $X$ unità lungo l'asse orizzontale e $Y$ lungo quello verticale. La rotazione conserva le lunghezze e gli angoli, quindi il punto ruotato si raggiunge percorrendo $X$ unità lungo $u$ e $Y$ lungo $v$:
$$(X\cos\beta-Y\sin\beta;\ X\sin\beta+Y\cos\beta).$$
Applichiamo la formula al punto della circonferenza goniometrica di angolo $\alpha$, cioè $X=\cos\alpha$ e $Y=\sin\alpha$. Ruotato di $\beta$, diventa il punto di angolo $\alpha+\beta$, le cui coordinate sono per definizione $\cos(\alpha+\beta)$ e $\sin(\alpha+\beta)$. Confrontando le coordinate si ottengono le due formule.

Nicolò Fabbriani ricava le formule della differenza sostituendo $\beta$ con $-\beta$: poiché $\cos(-\beta)=\cos\beta$ e $\sin(-\beta)=-\sin\beta$, si ottengono $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$ e $\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$. Ottavia fa notare che la prova vale per angoli qualsiasi, anche ottusi o negativi, perché usa soltanto le coordinate e mai la figura di un triangolo.

## Seconda prova: il teorema dei seni e il cerchio {#seni}

**Enunciato.** In un triangolo $ABC$ inscritto in una circonferenza di raggio $R$, risulta
$$\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R.$$

**Dimostrazione.** Basta provare $a=2R\sin A$, dove $a=BC$; gli altri rapporti si ottengono allo stesso modo. Tracciamo il diametro che parte da $B$, e chiamiamo $D$ il suo secondo estremo. Il triangolo $BCD$ ha il lato $BD$ uguale al diametro, $2R$, e l'angolo in $C$ retto, perché un angolo inscritto in una semicirconferenza è retto. Se $A$ è acuto, $A$ e $D$ stanno dalla stessa parte di $BC$, e gli angoli inscritti in $A$ e in $D$ che insistono sullo stesso arco $BC$ sono uguali. Nel triangolo rettangolo $BCD$, allora,
$$BC=BD\sin D=2R\sin A.$$
Se $A$ è ottuso, $A$ e $D$ stanno da parti opposte di $BC$, e l'angolo in $D$ è il supplementare di $A$; poiché $\sin(\pi-A)=\sin A$, la conclusione è la stessa. Se $A$ è retto, $BC$ è un diametro e $\sin A=1$.

Corrado Pallavicini, che è venuto ad ascoltare, nota il significato pratico: dal rapporto fra un lato e il seno dell'angolo opposto si ottiene subito il raggio della circonferenza che passa per i tre vertici. Per un triangolo con $a=10$ e $A=30°$ il raggio è $10/(2\cdot0{,}5)=10$.

## Terza prova: seno, arco e tangente {#aree}

**Enunciato.** Per ogni angolo $x$ in radianti con $0<x<\pi/2$,
$$\sin x<x<\tan x.$$

**Dimostrazione.** Sulla circonferenza goniometrica di centro $O$ consideriamo il punto $A=(1;0)$, il punto $P=(\cos x;\sin x)$ e il punto $T=(1;\tan x)$, dove il raggio prolungato incontra la retta verticale $x=1$. Le tre figure seguenti sono contenute l'una nell'altra: il triangolo $OAP$ sta dentro il settore circolare $OAP$, che sta dentro il triangolo $OAT$. Le loro aree crescono quindi nello stesso ordine.

Il triangolo $OAP$ ha base $OA=1$ e altezza uguale all'ordinata di $P$, e ha area $\tfrac12\sin x$. Il settore è la frazione $x/(2\pi)$ del cerchio di area $\pi$, e ha area $\tfrac12x$; qui serve la misura in radianti. Il triangolo $OAT$ ha base 1 e altezza $\tan x$, e ha area $\tfrac12\tan x$. Le disuguaglianze fra le aree, moltiplicate per 2, danno l'enunciato. Le inclusioni sono strette, perché ciascuna figura contiene punti che mancano a quella più piccola, e le disuguaglianze sono strette.

Ottavia ne ricava una conseguenza. Dividendo per $\sin x$, positivo, e prendendo i reciproci, si ottiene $\cos x<\dfrac{\sin x}x<1$. Quando $x$ si avvicina a zero il coseno si avvicina a 1, e il rapporto $\sin x/x$, stretto fra i due, si avvicina anch'esso a 1: è la giustificazione dell'approssimazione degli angoli piccoli usata alla sorgente Silsa, e uno dei punti di partenza del calcolo differenziale.

## Le prove e la circonferenza incisa {#cerchio}

Prima di lasciare l'osservatorio Ottavia propone di verificare le formule di addizione sul cerchio graduato inciso nel pavimento. Il raggio del cerchio è di 2 metri. Nicolò mette un segno nella direzione di $30°$ e un altro in quella di $75°$, e misura con il metro le coordinate dei due punti rispetto al centro: circa $(1{,}73;1{,}00)$ e $(0{,}52;1{,}93)$. Divise per il raggio danno i coseni e i seni dei due angoli. Corrado misura poi la direzione di $105°$, la somma, e trova circa $(-0{,}52;1{,}93)$. La formula prevede $2\cos105°=2(\cos30°\cos75°-\sin30°\sin75°)\approx2(0{,}866\cdot0{,}259-0{,}5\cdot0{,}966)\approx-0{,}52$, e la misura conferma entro un centimetro. Il controllo numerico lascia intatto il bisogno della dimostrazione, e scopre subito un segno sbagliato.

## Due conseguenze {#conseguenze}

Dalle prove della giornata la classe ricava due formule. Ponendo $\alpha=\beta=x$ nelle formule di addizione si ottengono subito le formule di duplicazione, $\sin2x=2\sin x\cos x$ e $\cos2x=\cos^2x-\sin^2x$: non serve una dimostrazione nuova.

Dalla seconda prova, con $\sin C=c/(2R)$, la formula dell'area $K=\tfrac12ab\sin C$ diventa
$$K=\frac{abc}{4R}.$$
L'area di un triangolo è il prodotto dei tre lati diviso per quattro volte il raggio della circonferenza circoscritta. Nicolò la controlla su un triangolo rettangolo con cateti 3 e 4: l'ipotenusa, 5, è un diametro, quindi $R=2{,}5$, e la formula dà $60/10=6$, l'area del triangolo. Corrado aggiunge che le due formule erano note ai geometri antichi sotto altri nomi, e che la trigonometria le rende conseguenze dirette delle definizioni.

## Che cosa resta {#bilancio}

Le formule di addizione nascono dal modo in cui una rotazione trasforma i due segmenti unitari degli assi, e valgono per angoli qualsiasi. Il rapporto fra un lato e il seno dell'angolo opposto è il diametro della circonferenza circoscritta, grazie agli angoli inscritti e all'angolo retto nella semicirconferenza. Il confronto fra le aree di un triangolo, di un settore e di un altro triangolo dimostra che per angoli acuti l'arco sta fra il seno e la tangente, e che il rapporto fra seno e angolo tende a 1. Dalle stesse prove seguono le formule di duplicazione e l'area $abc/(4R)$. Prima di uscire dal cerchio, la classe scrive le tre formule sul pavimento, accanto alla graduazione.

## Domande di controllo {#controllo}

::: esercizio La formula della differenza [avanzato]
Usa la formula del coseno della differenza per calcolare $\cos15°$ come $\cos(45°-30°)$, e confronta con il valore ottenuto con la bisezione.
>>> soluzione
$\cos15°=\cos45°\cos30°+\sin45°\sin30°=\tfrac{\sqrt2}2\cdot\tfrac{\sqrt3}2+\tfrac{\sqrt2}2\cdot\tfrac12=\tfrac{\sqrt6+\sqrt2}4\approx0{,}966$, come con la bisezione.
:::

::: esercizio Il raggio della circonferenza circoscritta [avanzato]
Un triangolo ha lati 7, 8 e 13, e l'angolo opposto al lato 13 misura $120°$. Trova il raggio della circonferenza circoscritta.
>>> soluzione
$2R=13/\sin120°=13/(\sqrt3/2)=26/\sqrt3$, quindi $R=13/\sqrt3\approx7{,}51$.
:::

::: esercizio Una catena numerica [avanzato]
Verifica la catena $\sin x<x<\tan x$ per $x=\pi/6$ e calcola il rapporto $\sin x/x$.
>>> soluzione
$\sin\tfrac\pi6=0{,}5$, $\tfrac\pi6\approx0{,}524$, $\tan\tfrac\pi6\approx0{,}577$: la catena vale. Il rapporto è circa $0{,}955$, compreso fra $\cos\tfrac\pi6\approx0{,}866$ e 1.
:::

::: esercizio Area e raggio [avanzato]
Un triangolo ha lati 13, 14 e 15 e area 84. Trova il raggio della circonferenza circoscritta.
>>> soluzione
$R=abc/(4K)=13\cdot14\cdot15/336=2730/336=8{,}125$.
:::
