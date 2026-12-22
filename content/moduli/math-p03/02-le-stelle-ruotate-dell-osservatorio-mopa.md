---
id: m02
titolo: Le stelle ruotate dell'Observatorium Mopa
sottotitolo: Capitolo applicativo sui numeri complessi, a partire dalle immagini di un vecchio archivio astronomico; i numeri con due coordinate, il modulo e il coniugato, la divisione, il prodotto che ruota e dilata, la forma polare, l'esponenziale complesso, le radici di un numero e i vertici dei poligoni regolari
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:osservatorio
concetti: numeri complessi e piano complesso; modulo, coniugato e divisione; forma polare e prodotto come rotazione; esponenziale complesso e formula di Eulero; radici n-esime e radici dell'unità
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Un numero con due coordinate», «Il prodotto cambia scala e direzione», «Costruire l'esponenziale complesso» e «Potenze, radici e poligoni regolari»; l'archivio dell'osservatorio e le sue coordinate sono di fantasia
---
## Un archivio da confrontare {#archivio}

L'Observatorium Mopa fu costruito dalla prima spedizione e abbandonato quando la colonia {{colonia}} costruì il proprio. La cupola è crollata, e il telescopio è stato portato nella colonia, ma il calcolatore dell'osservatorio conserva ancora migliaia di immagini del cielo. Da quelle misure si ricavarono la durata dell'anno del pianeta, {{year|0}} giorni terrestri, e la sua distanza dalla stella. Ottavina Bartolozzi, l'astronoma della colonia, vuole confrontare le vecchie immagini con quelle del telescopio nuovo, per cercare le stelle che in tanti anni si sono spostate. Porta la classe di Smeralda Ricciotti fra le rovine, davanti al basamento della vecchia montatura.

Il problema è che le due camere vedono lo stesso campo di stelle in modo diverso. Rispetto al centro dell'immagine, le posizioni registrate dalla camera nuova sono ruotate e ingrandite rispetto a quelle dell'archivio. Ottavina ha individuato una stella in entrambe le immagini: nell'archivio era nel punto $(2;-1)$, nella camera nuova è in $(3;1)$, con le distanze misurate in millimetri sul sensore. Quale trasformazione porta le vecchie posizioni nelle nuove? Smeralda propone di rispondere con un nuovo tipo di numero.

## Numeri con due coordinate {#coordinate}

L'equazione $x^2+1=0$ è priva di soluzioni reali, perché ogni quadrato reale è positivo o nullo. Si può però costruire un insieme più ampio, in cui un elemento indicato con $i$ soddisfa $i^2=-1$. I suoi elementi hanno la forma $a+ib$, con $a$ e $b$ reali, e si chiamano numeri complessi; $a$ è la parte reale, $b$ la parte immaginaria. Due complessi sono uguali quando coincidono entrambe le coordinate. La somma si fa coordinata per coordinata, e il prodotto segue la proprietà distributiva insieme a $i^2=-1$:
$$(a+ib)+(c+id)=(a+c)+i(b+d),\qquad (a+ib)(c+id)=(ac-bd)+i(ad+bc).$$
Per esempio $(2+i)(1-3i)=2-6i+i-3i^2=5-5i$: il termine $-3i^2$ diventa $+3$, e va controllato prima di raccogliere le parti.

Al numero $z=a+ib$ si associa il punto $(a;b)$ del piano, oppure la freccia che va dall'origine a quel punto. La stella dell'archivio diventa il numero $2-i$, quella della camera nuova $3+i$. La somma è la diagonale del parallelogramma costruito sulle due frecce, e aggiungere lo stesso numero a tutti i punti trasla l'intera immagine. Il modulo $|z|=\sqrt{a^2+b^2}$ misura la distanza dall'origine, e il coniugato $\bar z=a-ib$ è il punto riflesso rispetto all'asse reale. Il loro prodotto dà
$$z\,\bar z=a^2+b^2=|z|^2,$$
e permette di dividere: $1/z=\bar z/|z|^2$ per ogni $z$ diverso da zero. Così $1/(2+i)=(2-i)/5$, e Dalila Giacomazzi verifica con il prodotto: $(2+i)(2-i)=4+1=5$. Ogni complesso non nullo ha un inverso, e l'insieme dei complessi, indicato con $\mathbb C$, è un campo. La distanza fra due punti $z$ e $w$ è il modulo della differenza, $|z-w|$, e Ottavina la userà per misurare di quanto una stella si è spostata fra due immagini prese dalla stessa camera a molti anni di distanza.

## La trasformazione delle due camere {#trasformazione}

Ora Smeralda torna alla stella. Se esiste un numero $w$ che, moltiplicato per la vecchia posizione, dà la nuova, allora
$$w=\frac{3+i}{2-i}=\frac{(3+i)(2+i)}{(2-i)(2+i)}=\frac{6+3i+2i+i^2}{5}=\frac{5+5i}{5}=1+i.$$
Dalila vuole controllare con una seconda stella. Nell'archivio una stella più debole era in $(1;2)$; se la trasformazione è la moltiplicazione per $1+i$, nella camera nuova dovrebbe trovarsi in $(1+2i)(1+i)=1+i+2i+2i^2=-1+3i$, cioè nel punto $(-1;3)$. Ottavina cerca nell'immagine nuova e la trova proprio lì, entro un decimo di millimetro. Due stelle confermano la stessa regola.

Che cosa fa al piano la moltiplicazione per $1+i$? Il punto $2-i$ dista $\sqrt5$ dall'origine, il punto $3+i$ dista $\sqrt{10}$: la distanza è cresciuta di un fattore $\sqrt2$, che è proprio il modulo di $1+i$. E la direzione è ruotata di 45°, l'angolo che la freccia di $1+i$ forma con l'asse reale. La camera nuova vede il cielo ruotato di un ottavo di giro e ingrandito di circa il 41%.

## Il prodotto ruota e dilata {#prodotto}

Ogni complesso diverso da zero ha una distanza $r=|z|$ dall'origine e una direzione, descritta da un angolo $\theta$ misurato dall'asse reale, e si può scrivere
$$z=r\,(\cos\theta+i\sin\theta).$$
È la forma polare. L'angolo è fissato a meno di multipli di un giro intero, perché tutti quei valori descrivono lo stesso punto; per $z=0$ la direzione resta indeterminata. Se anche $w=s\,(\cos\varphi+i\sin\varphi)$, sviluppando il prodotto e usando le formule di addizione del coseno e del seno si ottiene
$$zw=rs\,\bigl(\cos(\theta+\varphi)+i\sin(\theta+\varphi)\bigr).$$
I moduli si moltiplicano e gli angoli si sommano. Un moltiplicatore di modulo 1 ruota ogni punto dello stesso angolo senza cambiarne la distanza dall'origine; un moltiplicatore di modulo diverso da 1 aggiunge alla rotazione una dilatazione o una contrazione.

Il caso più semplice è $i$ stesso, di modulo 1 e angolo 90°. Moltiplicare per $i$ manda $a+ib$ in $-b+ia$, cioè il punto $(a;b)$ nel punto $(-b;a)$: un quarto di giro in senso antiorario. Due moltiplicazioni per $i$ compiono mezzo giro e mandano ogni punto nel suo opposto, e questa è la lettura geometrica di $i^2=-1$.

Smeralda scrive la moltiplicazione per $w=c+id$ come una trasformazione delle coordinate:
$$\begin{pmatrix}c&-d\\d&c\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}ca-db\\da+cb\end{pmatrix}.$$
Il determinante della matrice vale $c^2+d^2=|w|^2$. Per $w=1+i$ vale 2: le lunghezze crescono di $\sqrt2$, le aree raddoppiano. Ottavina conferma che le macchie delle galassie lontane, nella camera nuova, occupano un'area doppia. Dalila chiede se si possa ottenere con un prodotto anche lo specchio che rovescia l'immagine. Smeralda risponde che la riflessione, come il coniugato, inverte l'orientamento del piano, e nessuna moltiplicazione per un complesso la produce.

## Trasformazioni in fila {#composizione}

Ottavina racconta che le immagini della camera nuova vengono poi copiate in un terzo formato, usato dal programma di catalogo, che ruota tutto di un quarto di giro e raddoppia le distanze: moltiplica per $2i$. Passare dall'archivio al catalogo richiede due moltiplicazioni in fila, prima per $1+i$ e poi per $2i$, e Dalila le riunisce in una sola: $(1+i)\cdot2i=2i+2i^2=-2+2i$. In forma polare il conto si legge subito. Gli angoli si sommano, $45^\circ+90^\circ=135^\circ$, e i moduli si moltiplicano, $\sqrt2\cdot2=2\sqrt2$; infatti $|-2+2i|=\sqrt8=2\sqrt2$, e la freccia di $-2+2i$ punta a 135° dall'asse reale.

Smeralda chiede che cosa succederebbe applicando otto volte la moltiplicazione per $1+i$. In forma polare la risposta è immediata: otto rotazioni di 45° fanno un giro intero, e otto dilatazioni di $\sqrt2$ moltiplicano le distanze per $(\sqrt2)^8=16$. Il risultato è la moltiplicazione per il numero reale 16. Dalila lo controlla per l'altra strada: $(1+i)^2=2i$, $(2i)^2=-4$, $(-4)^2=16$. Nella forma $a+ib$ lo stesso calcolo avrebbe richiesto otto prodotti con molti termini.

## L'esponenziale con un angolo {#esponenziale}

Smeralda dà un nome alla direzione: $E(\theta)=\cos\theta+i\sin\theta$. Dal prodotto appena calcolato segue
$$E(\theta+\varphi)=E(\theta)\,E(\varphi),\qquad E(0)=1.$$
È la stessa legge dell'esponenziale reale, in cui sommare gli esponenti significa moltiplicare i risultati. Per questo si scrive $e^{i\theta}=\cos\theta+i\sin\theta$, e per ogni complesso $x+iy$ si pone $e^{x+iy}=e^x\,(\cos y+i\sin y)$. La definizione coincide con l'esponenziale reale quando $y=0$ e rispetta la regola $e^{z+w}=e^z\,e^w$. La formula $e^{i\theta}=\cos\theta+i\sin\theta$ si chiama formula di Eulero. Con $\theta=\pi$ dà $e^{i\pi}=-1$: mezzo giro porta il punto 1 nel punto $-1$, e $\pi$ compare perché gli angoli sono misurati in radianti.

Il punto $e^{i\theta}$ percorre la circonferenza di raggio 1 quando $\theta$ cresce, e dopo un giro torna al punto di partenza: $e^{z+2\pi i}=e^z$. L'esponenziale complesso, a differenza di quello reale, assume lo stesso valore in infiniti punti. Per questo l'equazione $e^z=w$, con $w=r\,e^{i\theta}$ diverso da zero, ha infinite soluzioni, $z=\ln r+i(\theta+2k\pi)$ con $k$ intero, e un logaritmo complesso con un solo valore richiede di scegliere in anticipo un intervallo per l'angolo.

## Tre ancoraggi su una circonferenza {#radici}

Sul basamento della vecchia montatura restano tre fori di ancoraggio, a 2 m dal centro e disposti a distanze uguali fra loro. Ottavina vuole riutilizzarli per un piccolo telescopio portatile, e chiede le coordinate dei tre fori, sapendo che uno di essi sta sull'asse che punta verso il nord del sito, scelto come asse reale.

Smeralda osserva che i tre punti sono le soluzioni dell'equazione $z^3=8$. Dalla regola del prodotto segue, per ogni intero $n$, $(\cos\theta+i\sin\theta)^n=\cos(n\theta)+i\sin(n\theta)$, la formula di de Moivre. Per risolvere $z^n=w$ con $w=\rho\,e^{i\varphi}$ si impone che il modulo di $z$ sia $\rho^{1/n}$ e che $n$ volte il suo angolo differisca da $\varphi$ per un multiplo di un giro:
$$z_k=\rho^{1/n}\,e^{i(\varphi+2k\pi)/n},\qquad k=0,1,\dots,n-1.$$
Con $n=3$, $\rho=8$ e $\varphi=0$, il modulo è 2 e gli angoli sono 0°, 120° e 240°. I tre fori sono in $2$, in $2(\cos120^\circ+i\sin120^\circ)=-1+i\sqrt3$ e in $-1-i\sqrt3$. Dalila controlla il secondo per un'altra strada: $(-1+i\sqrt3)^2=1-2i\sqrt3-3=-2-2i\sqrt3$, e moltiplicando ancora per $-1+i\sqrt3$ si ottiene $2-2i\sqrt3+2i\sqrt3+6=8$. Soltanto una delle tre radici è reale, ma sulla circonferenza le tre posizioni sono del tutto equivalenti.

Per $n\ge3$ le $n$ radici formano sempre i vertici di un poligono regolare centrato nell'origine. Le soluzioni di $z^n=1$ si chiamano radici $n$-esime dell'unità e sono le potenze di $\zeta=e^{2\pi i/n}$; moltiplicare per $\zeta$ porta ogni vertice nel successivo e l'ultimo nel primo. Il prodotto $\zeta^a\zeta^b=\zeta^{a+b}$ dipende soltanto dal resto di $a+b$ diviso per $n$, e le radici dell'unità diventano così un orologio dei resti realizzato con le rotazioni del piano. La somma di tutte le radici $n$-esime, per $n\ge2$, vale zero: le frecce del poligono si compensano. Ottavina nota che per questo il baricentro dei tre ancoraggi cade esattamente al centro del basamento, sotto l'asse del telescopio.

Prima di tornare alla colonia Dalila chiede se si possa dire quale fra due stelle dell'immagine sia «più grande» confrontando i loro numeri complessi. Smeralda risponde che in $\mathbb C$ manca un ordine compatibile con le operazioni: in un campo ordinato ogni quadrato è positivo o nullo, e $i^2=-1$ lo impedirebbe. Si confrontano numeri reali associati ai complessi, come il modulo, che misura la distanza dal centro, o la parte reale.

::: figura calcolo-math-p03
{"w":460,"h":400,"items":[{"t":"arrow","p":[26,200.0,444,200.0],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[230.0,378,230.0,12],"c":"ax","w":1.4,"head":9},{"t":"text","p":[444,234.0],"s":"parte reale","c":"ax","size":13,"a":"end"},{"t":"text","p":[239.0,20],"s":"parte immaginaria","c":"ax","size":13,"a":"start"},{"t":"line","p":[296.67,200.0,296.67,205.0],"c":"ax"},{"t":"text","p":[296.67,219.0],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"poly","pts":[[363.33,200.0],[362.92,189.5],[361.69,179.06],[359.65,168.75],[356.81,158.64],[353.18,148.78],[348.8,139.24],[343.69,130.07],[337.87,121.33],[331.39,113.07],[324.28,105.36],[316.59,98.22],[308.37,91.72],[299.67,85.88],[290.53,80.74],[281.02,76.34],[271.2,72.7],[261.13,69.85],[250.86,67.8],[240.46,66.57],[230.0,66.15],[219.54,66.57],[209.14,67.8],[198.87,69.85],[188.8,72.7],[178.98,76.34],[169.47,80.74],[160.33,85.88],[151.63,91.72],[143.41,98.22],[135.72,105.36],[128.61,113.07],[122.13,121.33],[116.31,130.07],[111.2,139.24],[106.82,148.78],[103.19,158.64],[100.35,168.75],[98.31,179.06],[97.08,189.5],[96.67,200.0],[97.08,210.5],[98.31,220.94],[100.35,231.25],[103.19,241.36],[106.82,251.22],[111.2,260.76],[116.31,269.93],[122.13,278.67],[128.61,286.93],[135.72,294.64],[143.41,301.78],[151.63,308.28],[160.33,314.12],[169.47,319.26],[178.98,323.66],[188.8,327.3],[198.87,330.15],[209.14,332.2],[219.54,333.43],[230.0,333.85],[240.46,333.43],[250.86,332.2],[261.13,330.15],[271.2,327.3],[281.02,323.66],[290.53,319.26],[299.67,314.12],[308.37,308.28],[316.59,301.78],[324.28,294.64],[331.39,286.93],[337.87,278.67],[343.69,269.93],[348.8,260.76],[353.18,251.22],[356.81,241.36],[359.65,231.25],[361.69,220.94],[362.92,210.5],[363.33,200.0]],"c":"muted","w":1.6},{"t":"poly","pts":[[363.33,200.0],[163.33,84.09],[163.33,315.91],[363.33,200.0]],"c":"force2","w":1.6,"dash":1},{"t":"poly","pts":[[230.0,200.0],[363.33,200.0]],"c":"force","w":2.2},{"t":"circle","p":[363.33,200.0,5.5],"c":"force"},{"t":"poly","pts":[[230.0,200.0],[163.33,84.09]],"c":"force","w":2.2},{"t":"circle","p":[163.33,84.09,5.5],"c":"force"},{"t":"poly","pts":[[230.0,200.0],[163.33,315.91]],"c":"force","w":2.2},{"t":"circle","p":[163.33,315.91,5.5],"c":"force"},{"t":"arc","p":[230.0,200.0],"r":30,"a":[0,120],"c":"force3"},{"t":"text","p":[260.0,170.0],"s":"120°","c":"force3","size":13,"a":"start"},{"t":"text","p":[373.33,190.0],"s":"2","c":"ax","size":15,"a":"start"},{"t":"text","p":[153.33,78.09],"s":"−1 + i√3","c":"ax","size":13,"a":"end"},{"t":"text","p":[153.33,333.91],"s":"−1 − i√3","c":"ax","size":13,"a":"end"}]}
---
Le tre soluzioni di $z^3=8$ stanno sulla circonferenza di raggio 2, a 120° l'una dall'altra: $2$, $-1+i\sqrt3$ e $-1-i\sqrt3$. Formano un triangolo equilatero, e una sola è reale.
:::

## Domande di controllo {#controllo}

::: esercizio Un prodotto e un controllo [base]
Calcola $(3+2i)(1-i)$ e verifica che il modulo del risultato è il prodotto dei moduli.
>>> soluzione
$(3+2i)(1-i)=3-3i+2i-2i^2=5-i$. Il modulo è $\sqrt{26}$; i moduli dei fattori sono $\sqrt{13}$ e $\sqrt2$, il cui prodotto è $\sqrt{26}$.
:::

::: esercizio Una camera ruotata di un quarto di giro [medio]
Una terza camera registra le stelle moltiplicandone le posizioni per $2i$. Dove finisce la stella dell'archivio in $(2;-1)$? Di quanto cambiano le aree?
>>> soluzione
$(2-i)\cdot2i=4i-2i^2=2+4i$, cioè il punto $(2;4)$. Il modulo di $2i$ è 2, quindi le aree crescono di un fattore $2^2=4$.
:::

::: esercizio Quattro ancoraggi [medio]
Trova le soluzioni di $z^4=16$ e disegnale.
>>> soluzione
Modulo $16^{1/4}=2$, angoli 0°, 90°, 180°, 270°: $2$, $2i$, $-2$, $-2i$, vertici di un quadrato centrato nell'origine.
:::
