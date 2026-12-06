---
id: m07
titolo: Tre prove ai piedi del monolite Rinda
sottotitolo: Tre dimostrazioni complete scritte durante una sosta sotto una parete di granito: tutte le soluzioni dell'equazione di Pell nascono da una sola per discesa, il campo generato dalle radici di due e di tre ha esattamente quattro automorfismi, e in una distanza ultrametrica ogni triangolo è isoscele e ogni punto di una palla ne è un centro
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: equazione di Pell e discesa; automorfismi di un campo; grado di un'estensione e legge della torre; valutazione e distanza p-adica
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «Una quasi uguaglianza diventa un'equazione esatta», «Quattro radici e soltanto quattro simmetrie» e «Una disuguaglianza più forte di quella triangolare», e problema AV-P05.06
---
## Una parete di granito {#monolite}

Il monolite Rinda è un blocco di granito alto 44 metri e lungo 149, rimasto in piedi mentre l'erosione portava via le rocce intorno, più fratturate. Alla base la roccia regge il peso della colonna sovrastante, con una pressione di circa 1,4 megapascal, e sulle pareti si staccano lastre curve parallele alla superficie, perché il granito, liberato dal carico delle rocce erose, si espande appena. La classe di Ermelinda Saporiti fa sosta all'ombra della parete durante un'escursione dalla colonia {{colonia}}, e Ermelinda propone di usare la sosta per tre dimostrazioni rimaste in sospeso nei capitoli precedenti. Kesiro le chiede di scriverle per intero, con l'enunciato separato dalla prova, in modo da poter controllare ogni passaggio.

## Prima prova: tutte le soluzioni di Pell {#discesa}

**Enunciato.** Ogni soluzione intera di $x^2-2y^2=1$ con $x>0$ e $y\ge0$ si scrive $x+y\sqrt2=(3+2\sqrt2)^n$ per un naturale $n$.

**Dimostrazione.** Per ogni coppia di interi si ponga $\phi(x,y)=(3x-4y,\,3y-2x)$. In termini del campo $\mathbb Q(\sqrt2)$, $\phi$ moltiplica $x+y\sqrt2$ per $3-2\sqrt2$, che ha norma $9-8=1$; per la moltiplicatività della norma, $\phi$ manda soluzioni in soluzioni. Sia $(x,y)$ una soluzione con $x>0$ e $y\ge1$. Il caso $y=1$ richiederebbe $x^2=3$, quindi $y\ge2$. Dall'equazione si ricava $x^2=2y^2+1$, da cui
$$2<\frac{x^2}{y^2}=2+\frac1{y^2}\le\frac94,\qquad\text{cioè}\qquad \sqrt2<\frac xy\le\frac32.$$
La prima disuguaglianza dà $x>\sqrt2\,y>\tfrac43y$, quindi $x'=3x-4y>0$. La seconda dà $2x\le3y$, quindi $y'=3y-2x\ge0$. Infine $x>y$ implica $y'=3y-2x<y$. Ogni soluzione con $y\ge1$ produce quindi una soluzione con $x'>0$ e $0\le y'<y$. Ripetendo, la coordinata $y$ scende strettamente fra i naturali e dopo un numero finito $n$ di passi diventa zero. L'unica soluzione con $y=0$ e $x>0$ è $(1,0)$. Si ha dunque $(x+y\sqrt2)(3-2\sqrt2)^n=1$, e moltiplicando per $(3+2\sqrt2)^n$, l'inverso di $(3-2\sqrt2)^n$, si ottiene la tesi.

Kesiro chiede dove la prova abbia usato che le coordinate sono intere. Ermelinda indica il passaggio decisivo: una successione strettamente decrescente di naturali si ferma. Con coordinate razionali la conclusione cade, perché l'iperbole contiene infiniti punti razionali che nessuna potenza di $3+2\sqrt2$ produce. Per trovarne uno basta tagliare l'iperbole con una retta di pendenza razionale passante per $(1,0)$: sostituendo $y=m(x-1)$ si ottiene un'equazione di secondo grado a coefficienti razionali con la radice nota $x=1$, e l'altra radice è razionale. La retta di pendenza $1/3$ incontra di nuovo l'iperbole nel punto $(-11/7,-6/7)$, e cambiando i segni si ottiene la soluzione $(11/7,6/7)$: infatti $121/49-72/49=1$. Su questi punti la discesa perde il suo appoggio, perché fra le frazioni positive si può scendere per sempre.

## Seconda prova: quattro simmetrie e non di più {#simmetrie}

**Enunciato.** Il campo $K=\mathbb Q(\sqrt2,\sqrt3)$ ha esattamente quattro automorfismi che fissano i razionali.

**Dimostrazione.** Si mostra prima che $\sqrt3$ non appartiene a $\mathbb Q(\sqrt2)$. Se fosse $\sqrt3=a+b\sqrt2$ con $a$, $b$ razionali, si avrebbe $3=a^2+2b^2+2ab\sqrt2$, e per l'irrazionalità di $\sqrt2$ seguirebbe $ab=0$. Con $b=0$ si avrebbe $a^2=3$, con $a=0$ si avrebbe $b^2=3/2$, entrambi impossibili fra i razionali. Quindi $K$ ha grado 2 su $\mathbb Q(\sqrt2)$, e per la legge della torre grado 4 su $\mathbb Q$, con base $1,\sqrt2,\sqrt3,\sqrt6$. Un automorfismo $\sigma$ che fissa i razionali conserva le uguaglianze $(\sqrt2)^2=2$ e $(\sqrt3)^2=3$, quindi $\sigma(\sqrt2)=\pm\sqrt2$ e $\sigma(\sqrt3)=\pm\sqrt3$; poiché ogni elemento di $K$ è una combinazione razionale di prodotti di queste due radici, $\sigma$ è determinato dai due segni, e gli automorfismi sono al più quattro. Resta da mostrare che ogni scelta di segni dà un automorfismo. La coniugazione $a+b\sqrt3\mapsto a-b\sqrt3$, con $a$ e $b$ in $\mathbb Q(\sqrt2)$, rispetta somme e prodotti, come si verifica sviluppando con le stesse formule usate per $\mathbb Q(\sqrt2)$: l'unico ingrediente è che la scrittura $a+b\sqrt3$ sia unica, e lo è perché $\sqrt3\notin\mathbb Q(\sqrt2)$. Allo stesso modo, scrivendo $K=\mathbb Q(\sqrt3)(\sqrt2)$, la coniugazione di $\sqrt2$ sopra $\mathbb Q(\sqrt3)$ è un automorfismo. Le due coniugazioni e la loro composizione, insieme all'identità, realizzano le quattro scelte di segni.

Ermelinda fa notare che la prova ha due metà di natura diversa. La prima è una limitazione: le relazioni razionali impongono che le radici vadano in radici dello stesso polinomio. La seconda è una costruzione: bisogna esibire le trasformazioni e verificarle. Delle 24 permutazioni dei quattro numeri $\pm\sqrt2$, $\pm\sqrt3$, soltanto quattro superano entrambe le prove.

## Terza prova: triangoli isosceli {#ultrametrica}

**Enunciato.** Sia $d$ una distanza che soddisfa $d(x,z)\le\max\big(d(x,y),d(y,z)\big)$ per ogni terna di punti, come la distanza $p$-adica. Allora in ogni triangolo i due lati più lunghi sono uguali; e ogni punto di una palla chiusa ne è un centro, cioè se $y$ sta nella palla di centro $x$ e raggio $r$, la palla di centro $y$ e raggio $r$ è la stessa.

**Dimostrazione.** Siano $x$, $y$, $z$ tre punti e supponiamo, per assurdo, che un lato sia strettamente più lungo degli altri due, per esempio $d(x,z)>d(x,y)$ e $d(x,z)>d(y,z)$. Allora $d(x,z)>\max\big(d(x,y),d(y,z)\big)$, contro l'ipotesi. Quindi il lato più lungo ha almeno un compagno della stessa lunghezza. Per la seconda affermazione, sia $d(x,y)\le r$. Se $d(y,w)\le r$, allora $d(x,w)\le\max\big(d(x,y),d(y,w)\big)\le r$; se $d(x,w)\le r$, allora $d(y,w)\le\max\big(d(y,x),d(x,w)\big)\le r$. Le due palle contengono gli stessi punti.

Kesiro verifica l'enunciato con i numeri 2, 11 e 29 nella distanza 3-adica. Le differenze sono 9, 27 e 18, e le distanze valgono $1/9$, $1/27$ e $1/9$: i due lati più lunghi sono uguali. La palla di centro 2 e raggio $1/9$ contiene tutti gli interi congrui a 2 modulo 9, e la palla di centro 11 e raggio $1/9$ contiene gli interi congrui a 11 modulo 9, cioè gli stessi. Ermelinda conclude che in questa geometria la parola «centro» perde il suo privilegio: chiunque stia dentro una palla ne è il centro. Ne ricava subito una conseguenza. Se due palle chiuse, di raggi $r\le s$, hanno un punto comune $z$, la prima coincide con la palla di centro $z$ e raggio $r$, e la seconda con la palla di centro $z$ e raggio $s$; la prima è quindi contenuta nella seconda. Due palle sono annidate oppure disgiunte; la sovrapposizione parziale, comune fra due dischi del piano, qui è impossibile. Sugli interi, con $p=3$, le palle di raggio $1/3$ sono le tre classi di resto modulo 3; ciascuna contiene tre palle di raggio $1/9$, le classi modulo 9, e così via. Il disegno che descrive la geometria è un albero che si ramifica in tre a ogni livello, e ogni punto è una strada infinita che scende lungo i rami.

## Che cosa resta {#bilancio}

Le tre prove usano tre risorse diverse. La prima usa la discretezza degli interi, che trasforma una discesa in una conclusione. La seconda usa l'unicità della scrittura in una base, che rende verificabili le trasformazioni candidate. La terza usa soltanto una disuguaglianza, e ne trae conseguenze che contraddicono l'intuizione euclidea. Kesiro osserva che le lastre del monolite, curve e sovrapposte, assomigliano più alle palle annidate della terza prova che ai triangoli della geometria scolastica.

## Domande di controllo {#controllo}

::: esercizio Un passo della discesa [base]
Applica la trasformazione $(x,y)\mapsto(3x-4y,\,3y-2x)$ alla soluzione $(577,408)$ e verifica che il risultato è ancora una soluzione.
>>> soluzione
$3\cdot577-4\cdot408=1731-1632=99$ e $3\cdot408-2\cdot577=1224-1154=70$. Infatti $99^2-2\cdot70^2=1$.
:::

::: esercizio Una retta che trova la soluzione fondamentale [medio]
La retta per $(1,0)$ di pendenza 1 incontra l'iperbole $x^2-2y^2=1$ in un secondo punto. Trovalo, e verifica che la trasformazione della discesa lo riporta a $(1,0)$ in un passo.
>>> soluzione
Con $y=x-1$ si ottiene $x^2-2(x-1)^2=1$, cioè $x^2-4x+3=0$, con radici 1 e 3. Il secondo punto è $(3,2)$. La trasformazione dà $(9-8,\,6-6)=(1,0)$.
:::

::: esercizio Una palla 5-adica [medio]
Descrivi la palla 5-adica di centro 3 e raggio $1/25$ fra gli interi, e mostra che 28 ne è un centro.
>>> soluzione
È l'insieme degli interi congrui a 3 modulo 25. Poiché $28-3=25$, si ha $28\equiv3\pmod{25}$, e la palla di centro 28 e raggio $1/25$ raccoglie gli stessi interi.
:::
