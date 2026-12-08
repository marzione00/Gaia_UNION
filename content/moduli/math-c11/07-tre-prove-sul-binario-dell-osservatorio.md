---
id: m07
titolo: Tre prove sul binario dell'osservatorio
sottotitolo: Sul binario circolare di una cupola crollata, tre dimostrazioni: l'angolo alla circonferenza è metà dell'angolo al centro, ogni angolo che insiste su un diametro è retto e da qui si ritrova il centro perduto, e l'area di un triangolo è il semiperimetro per il raggio della circonferenza inscritta
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: angoli al centro e alla circonferenza; circonferenza e cerchio; assi, bisettrici e circonferenze; somma degli angoli di un triangolo; classificazione dei triangoli
fonti: Matematica di base, dispensa del corso, capitolo «Geometria elementare», paragrafi «Circonferenza, cerchio e angoli» e «Quattro centri, quattro costruzioni», con il sottoparagrafo «Gli stessi vertici, quattro centri diversi»
---
## Il binario senza centro {#binario}

L'Observatorium Ramar fu costruito dalla prima spedizione e lasciato quando la colonia {{colonia}} costruì il proprio. Da qui si misurarono l'anno del pianeta, {{year|0}} giorni terrestri, e la distanza dalla stella. La cupola è crollata e il telescopio è stato portato alla colonia; resta, incassato nel pavimento, il binario circolare su cui ruotava la cupola, largo 8 m. Ottorino Pagliarini vuole riutilizzare la base per un piccolo radiotelescopio, che va montato esattamente al centro del binario. Il perno centrale, però, è sparito sotto i detriti.

Ersilia Mancuso propone di ritrovare il centro con la geometria, e di dimostrare prima le proprietà che si useranno. Damiano Casadei, come sempre, vuole sapere perché funzionano.

## Prima prova: l'angolo alla circonferenza {#inscritto}

Un angolo al centro ha il vertice nel centro della circonferenza; un angolo alla circonferenza ha il vertice sulla circonferenza e i lati lungo due corde. Si dice che i due angoli insistono sullo stesso arco quando i loro lati tagliano la circonferenza negli stessi due punti e l'arco considerato è quello che non contiene il vertice dell'angolo alla circonferenza.

**Enunciato.** Un angolo alla circonferenza è metà dell'angolo al centro che insiste sullo stesso arco.

**Dimostrazione.** Sia $O$ il centro, $P$ il vertice dell'angolo alla circonferenza, $A$ e $B$ gli estremi dell'arco. Si considera prima il caso in cui il centro sta dentro l'angolo $APB$. Si traccia il diametro $PD$, una costruzione ausiliaria che divide l'angolo in due parti, $\alpha=\angle APD$ e $\beta=\angle DPB$. Il triangolo $OPA$ è isoscele, perché $OP$ e $OA$ sono raggi: gli angoli alla base sono uguali, e valgono entrambi $\alpha$. L'angolo $\angle AOD$ è esterno al triangolo $OPA$, e vale la somma dei due angoli interni lontani: $\angle AOD=2\alpha$. Allo stesso modo, nel triangolo isoscele $OPB$, $\angle DOB=2\beta$. Sommando, l'angolo al centro $\angle AOB=2\alpha+2\beta=2\,\angle APB$.

Se il centro sta fuori dall'angolo, il diametro $PD$ cade fuori, e le stesse relazioni valgono per gli angoli $\angle APD$ e $\angle BPD$; l'angolo $APB$ è la loro differenza, e l'angolo al centro è la differenza dei loro doppi, di nuovo il doppio. Se il centro sta su un lato dell'angolo, una delle due parti è nulla, e resta un solo triangolo isoscele. In tutti i casi il fattore è 2.

Damiano osserva una conseguenza: tutti gli angoli alla circonferenza che insistono sullo stesso arco sono uguali fra loro, perché sono tutti metà dello stesso angolo al centro. Da qualunque punto del binario, la stessa coppia di punti si vede sotto lo stesso angolo.

## Seconda prova: l'angolo sul diametro {#diametro}

**Enunciato.** Un angolo alla circonferenza che insiste su un diametro è retto. Viceversa, se da un punto $P$ un segmento $AB$ si vede sotto un angolo retto, $P$ sta sulla circonferenza di diametro $AB$.

**Dimostrazione.** Se $AB$ è un diametro, l'angolo al centro $AOB$ è piatto, $180°$, e l'angolo alla circonferenza, che ne è la metà, vale $90°$. Per il viceversa, sia $M$ il punto medio di $AB$ e sia $APB$ un triangolo rettangolo in $P$. Si raddoppia il triangolo prolungando $PM$ di un tratto uguale fino a un punto $Q$: il quadrilatero $APBQ$ ha le diagonali che si dividono a metà, ed è un parallelogramma; avendo un angolo retto in $P$, ha tutti gli angoli retti, ed è un rettangolo. Le diagonali di un rettangolo sono uguali, quindi $PQ=AB$ e $MP=MA=MB$. Il punto $P$ dista da $M$ quanto $A$ e $B$, e sta sulla circonferenza di centro $M$ e diametro $AB$.

## Ritrovare il centro {#centro}

Con la seconda prova il centro si ritrova con una squadra. Ottorino appoggia il vertice di una grande squadra di metallo in un punto qualsiasi del binario e segna i due punti $A$ e $B$ in cui i cateti tagliano di nuovo il binario: per la prova appena fatta, $AB$ è un diametro. Ripete l'operazione da un altro punto e ottiene un secondo diametro $CD$. I due diametri si incontrano nel centro.

La classe controlla in un secondo modo, con la prima costruzione che si usa per i triangoli: gli assi di due corde. L'asse di una corda, la perpendicolare nel suo punto medio, è il luogo dei punti equidistanti dagli estremi, e quindi passa per il centro. Due corde non parallele danno due assi che si incontrano nel centro. I due metodi danno lo stesso punto, entro due centimetri.

## Terza prova: l'area con il cerchio inscritto {#inscritto-area}

Fra i detriti c'è una lastra triangolare del pavimento, con lati di 3, 4 e 5 m, che Ottorino vuole usare come base di un'antenna. Il supporto dell'antenna è circolare, e deve stare dentro la lastra il più grande possibile: è il cerchio inscritto, tangente ai tre lati, che ha il centro nell'incentro.

**Enunciato.** Le bisettrici degli angoli di un triangolo passano per uno stesso punto $I$, equidistante dai tre lati. Se $r$ è questa distanza e $s$ il semiperimetro, l'area del triangolo vale $K=s\,r$.

**Dimostrazione.** Un punto della bisettrice di un angolo è equidistante dai due lati: i due triangoli rettangoli che lo uniscono ai lati, con i piedi delle perpendicolari, hanno l'ipotenusa in comune e due angoli uguali, e sono congruenti. Il punto $I$ in cui si incontrano le bisettrici di $A$ e di $B$ è equidistante da $AB$ e $AC$, e da $AB$ e $BC$, quindi anche da $AC$ e $BC$, e sta sulla bisettrice di $C$. Uniamo ora $I$ ai tre vertici: il triangolo si divide in tre triangoli con basi $a$, $b$, $c$ e la stessa altezza $r$. La somma delle loro aree è $\tfrac12ar+\tfrac12br+\tfrac12cr=\tfrac{a+b+c}2\,r=s\,r$.

Per la lastra, $K=\tfrac12\cdot3\cdot4=6$ m² e $s=6$ m, quindi $r=K/s=1$ m. Il supporto più grande che entra nella lastra ha diametro 2 m. Il circocentro della stessa lastra, centro della circonferenza che passa per i tre vertici, sta invece nel punto medio dell'ipotenusa, per la seconda prova, a 2,5 m da ciascun vertice: i due centri non coincidono, e risolvono problemi diversi.

## Un corollario: la tangente {#tangente}

Prima di lasciare il binario Damiano chiede perché una retta tangente a una circonferenza sia perpendicolare al raggio nel punto di contatto. Ersilia risponde con Pitagora. Sia $T$ il punto di contatto e si supponga che la retta tangente non formi un angolo retto con il raggio $OT$. Allora il piede $H$ della perpendicolare da $O$ alla retta è un punto diverso da $T$, e nel triangolo rettangolo $OHT$ l'ipotenusa $OT$ è più lunga del cateto $OH$. Il punto $H$ starebbe dunque dentro la circonferenza, e la retta, entrando nel cerchio, lo attraverserebbe tagliando la circonferenza in due punti, contro l'ipotesi che la tocchi in uno solo. Quindi $H=T$, e il raggio è perpendicolare alla tangente. Al faro della colonia la classe userà proprio questa proprietà per calcolare la distanza dell'orizzonte.

## Che cosa resta {#bilancio}

L'angolo alla circonferenza è metà dell'angolo al centro sullo stesso arco, per una dimostrazione che usa triangoli isosceli e l'angolo esterno, divisa in tre casi secondo la posizione del centro. Ogni angolo che insiste su un diametro è retto, e chi vede un segmento sotto un angolo retto sta sulla circonferenza che lo ha per diametro: una squadra appoggiata a una circonferenza ne trova i diametri e il centro. Le bisettrici di un triangolo si incontrano nell'incentro, equidistante dai lati, e l'area vale il semiperimetro per il raggio inscritto. Il radiotelescopio verrà montato nel punto trovato due volte.

## Domande di controllo {#controllo}

::: esercizio Un angolo alla circonferenza [avanzato]
Un angolo al centro misura $140°$. Quanto misurano gli angoli alla circonferenza che insistono sullo stesso arco? E quelli che insistono sull'arco complementare?
>>> soluzione
Sullo stesso arco $70°$. L'arco complementare corrisponde a un angolo al centro di $360°-140°=220°$, e gli angoli alla circonferenza valgono $110°$. Un quadrilatero inscritto ha quindi angoli opposti supplementari.
:::

::: esercizio Il raggio inscritto [avanzato]
Calcola il raggio della circonferenza inscritta nel triangolo rettangolo di lati 6, 8 e 10.
>>> soluzione
$K=24$, $s=12$, $r=24/12=2$.
:::

::: esercizio Un triangolo equilatero [avanzato]
In un triangolo equilatero di lato $l$, calcola il raggio inscritto con $K=sr$ e confrontalo con l'altezza.
>>> soluzione
$K=\tfrac{\sqrt3}4l^2$, $s=\tfrac32l$, $r=\tfrac{\sqrt3}{6}l$. L'altezza vale $\tfrac{\sqrt3}2l$, cioè $3r$: l'incentro sta a un terzo dell'altezza dalla base, e coincide con il baricentro.
:::
