---
id: m13
titolo: La strada intorno alla dolina
sottotitolo: Una voragine si è aperta sulla pista fra la miniera e la colonia; il nuovo tracciato deve restare fuori da un cerchio di sicurezza, e la condizione di tangenza, distanza dal centro uguale al raggio, trova la deviazione più breve fatta di due tratti rettilinei
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera
concetti: rette tangenti; distanza di un punto da una retta; posizione di una retta rispetto a una circonferenza; circonferenza, centro e raggio; retta per due punti
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Circonferenze: distanza costante», con il sottoparagrafo «Una famiglia di rette e il caso verticale», e «La retta e la scelta della forma»; il caso è di fantasia, con i dati del sito
c-p10: 10*gRel
---
## La pista interrotta {#pista}

Nella Miniera Pamo cinque persone estraggono minerale di rame e di ferro, e un rover lo porta a {{colonia}}, a 0,7 chilometri. Con una gravità di {{gRel|2}} volte quella terrestre, dieci tonnellate di minerale pesano quanto {{p10|1}} tonnellate sulla Terra. La pista era un rettilineo, fino a una notte di pioggia: a metà strada il terreno è sprofondato, e si è aperta una dolina, una voragine circolare larga 240 metri. I geologi temono che i bordi cedano ancora, e chiedono che ogni nuova strada resti ad almeno 30 metri dal bordo attuale.

Il consiglio affida il nuovo tracciato a Ercole Canossa. Ludmilla Ghislieri e la classe seguono il lavoro, e Fulvio Gherardesca tiene i conti.

## Il modello {#modello}

Ercole mette l'origine nel centro della dolina, l'asse $x$ lungo la vecchia pista, con la miniera in $M(-350,0)$ e la colonia in $C(350,0)$, in metri. La dolina ha raggio 120 metri; con il margine di sicurezza, la strada deve restare fuori dal cerchio di raggio 150, cioè ogni suo punto deve soddisfare
$$x^2+y^2\ge22\,500.$$
La vecchia pista, l'asse $x$, passa per il centro: la sua distanza dal centro è zero, molto meno di 150. Bisogna deviare.

## Una deviazione con un punto di svolta {#svolta}

La soluzione più semplice da costruire è una strada di due rettilinei, dalla miniera a un punto di svolta $W$ e da $W$ alla colonia. Per simmetria, Ercole sceglie $W$ sull'asse $y$, in $(0,h)$, a nord della dolina. Il tracciato è il più corto possibile quando i due rettilinei sfiorano il cerchio di sicurezza: un $h$ più grande allungherebbe la strada, uno più piccolo la farebbe entrare nel cerchio.

Il primo rettilineo passa per $M(-350,0)$ e per $W(0,h)$. Con la forma per due punti, la sua equazione è $hx-350y+350h=0$. La condizione di tangenza dice che la distanza del centro dalla retta deve essere uguale al raggio:
$$\frac{|350h|}{\sqrt{h^2+350^2}}=150.$$
Entrambi i membri sono positivi, per $h>0$, e si possono elevare al quadrato: $350^2h^2=150^2(h^2+350^2)$, cioè $100\,000\,h^2=150^2\cdot350^2$, da cui $h^2=27\,562{,}5$ e $h\approx166$ metri. Il punto di svolta è $W(0,166)$.

Fulvio controlla: il punto $W$ dista 166 metri dal centro, fuori dal cerchio di sicurezza; e la distanza del centro dalla retta $MW$, ricalcolata, è proprio 150. Ogni rettilineo è lungo $\sqrt{350^2+166^2}\approx387{,}4$ metri, e la deviazione completa misura circa 775 metri, 75 più della vecchia pista.

## Il punto di contatto {#contatto}

Ercole vuole sapere anche dove il rettilineo sfiora il cerchio, per piazzare lì un parapetto. Il punto di contatto è il piede della perpendicolare dal centro alla retta. La retta $MW$ ha pendenza $166/350\approx0{,}474$, e la perpendicolare per l'origine ha pendenza $-350/166\approx-2{,}11$, cioè equazione $y=-2{,}11x$. Intersecando con la retta $MW$, $y=0{,}474\,(x+350)$, si ottiene $0{,}474x+165{,}9=-2{,}11x$, cioè $x\approx-64{,}2$ e $y\approx135{,}5$. Il punto $(-64{,}2;135{,}5)$ dista dal centro $\sqrt{4122+18360}\approx150$ metri, sul cerchio di sicurezza, come deve essere. Per simmetria, il secondo rettilineo tocca il cerchio in $(64{,}2;135{,}5)$.

## Le alternative {#alternative}

Ercole presenta al consiglio tre possibilità.

**Due rettilinei a nord.** È il tracciato calcolato: 775 metri, facile da costruire, con due parapetti nei punti di contatto.

**Una strada curva.** Una strada che segue i due segmenti di tangente fino al cerchio e poi l'arco di cerchio fra i due punti di contatto sarebbe più corta, circa 765 metri: lo si calcola con gli angoli, come si vedrà con la trigonometria. Il risparmio, una decina di metri, resta inferiore al costo di una carreggiata curva, più difficile da drenare.

**Due rettilinei a sud.** Per simmetria hanno la stessa lunghezza dei rettilinei a nord. Saverio Lambertini, chiamato a dare un parere, fa notare che a sud il terreno è più umido e che lì crescono piante della steppa studiate dall'avamposto. Il tracciato a sud è escluso.

C'è anche una quarta possibilità, che Ercole menziona soltanto: riempire la dolina. Richiederebbe migliaia di metri cubi di materiale, e i geologi non garantiscono che il terreno non sprofondi di nuovo.

## La decisione {#decisione}

Il consiglio sceglie i due rettilinei a nord. Ercole aggiunge un controllo sfuggito alla classe, perché anche i rover in curva nel punto di svolta $W$ devono restare fuori dal cerchio. Con un raggio di sterzata di 15 metri, la traiettoria reale taglia l'angolo in $W$ e si avvicina un poco al centro; Fulvio calcola che la distanza minima resta sopra i 150 metri, perché $W$ sta 16 metri oltre il cerchio di sicurezza. Il margine c'è, anche se piccolo.

## Se la dolina si allarga {#allargamento}

Prima di approvare, il consiglio chiede che cosa succederebbe se i bordi cedessero ancora. Fulvio ripete il calcolo con un raggio di sicurezza $r$ qualsiasi. La condizione di tangenza diventa $350^2h^2=r^2(h^2+350^2)$, da cui
$$h=\frac{350\,r}{\sqrt{350^2-r^2}},$$
e la lunghezza di ciascun rettilineo, $\sqrt{350^2+h^2}$, si semplifica in $350^2/\sqrt{350^2-r^2}$. Con $r=150$ si ritrovano $h\approx166$ metri e una deviazione di circa 775 metri.

Se la dolina si allargasse di 20 metri, il raggio di sicurezza passerebbe a 170 metri: il punto di svolta salirebbe a circa 194 metri e la deviazione arriverebbe a circa 801 metri. Con un raggio di sicurezza di 250 metri la deviazione supererebbe il chilometro. La formula mostra anche un limite: quando $r$ si avvicina a 350 metri, il denominatore tende a zero e la lunghezza cresce senza limite, perché il cerchio di sicurezza raggiungerebbe la miniera e la colonia. Il consiglio decide di misurare il bordo della dolina ogni mese, e di rivedere il tracciato se il raggio crescerà di più di dieci metri.

## Che cosa resta {#bilancio}

Una strada che deve restare fuori da un cerchio è un problema di tangenti. La condizione di tangenza, distanza dal centro uguale al raggio, si scrive con la formula della distanza di un punto da una retta, e diventa un'equazione nell'incognita che descrive il tracciato. Il punto di contatto è il piede della perpendicolare dal centro. La geometria dà le lunghezze; la scelta fra le alternative tiene conto del costo di costruzione, del terreno e delle piante della steppa. La formula generale del punto di svolta mostra quanto la strada si allungherebbe se la dolina crescesse. Il nuovo tracciato, segnato con paletti bianchi, gira intorno alla dolina a nord, con due parapetti nei punti in cui sfiora il margine di sicurezza.

## Domande di controllo {#controllo}

::: esercizio Un margine più ampio [avanzato]
Se il margine di sicurezza fosse di 60 metri, cioè un cerchio di raggio 180, quale punto di svolta $W(0,h)$ darebbe due rettilinei tangenti?
>>> soluzione
La condizione è $350h/\sqrt{h^2+350^2}=180$, cioè $350^2h^2=180^2(h^2+350^2)$. Si ottiene $h^2(122\,500-32\,400)=32\,400\cdot122\,500$, quindi $h^2\approx44\,051$ e $h\approx210$ metri.
:::

::: esercizio La tangente da un punto [avanzato]
Trova le tangenti dal punto $(5,0)$ alla circonferenza $x^2+y^2=9$, controllando anche la retta verticale.
>>> soluzione
Le rette $y=m(x-5)$ distano $5|m|/\sqrt{m^2+1}$ dall'origine; imponendo 3 si ottiene $16m^2=9$, cioè $m=\pm\tfrac34$. La verticale $x=5$ dista 5 dall'origine, quindi è esterna. Le tangenti sono $y=\pm\tfrac34(x-5)$.
:::

::: esercizio La lunghezza del tangente [avanzato]
Quanto è lungo il segmento di tangente dalla miniera $M(-350,0)$ al punto di contatto con il cerchio di raggio 150? Usa il teorema di Pitagora nel triangolo formato con il centro.
>>> soluzione
Il raggio nel punto di contatto è perpendicolare alla tangente, quindi il triangolo con il centro è rettangolo: il segmento di tangente misura $\sqrt{350^2-150^2}=\sqrt{100\,000}\approx316$ metri.
:::
