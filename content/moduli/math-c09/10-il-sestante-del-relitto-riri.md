---
id: m10
titolo: Il sestante del relitto Riri
sottotitolo: Il sestante di riserva di un corriere precipitato misura l'altezza della stella con una doppia riflessione; la geometria degli specchi raddoppia l'angolo, l'altezza a mezzogiorno dà la latitudine, la depressione dell'orizzonte si corregge con il coseno, e un primo d'arco sul pianeta vale più di due chilometri
tipo: strumento
livello: applica
minuti: 35
luogo: sito:relitto
concetti: angoli orientati; circonferenza goniometrica; triangolo rettangolo; funzioni goniometriche inverse; angoli associati
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Angoli orientati e radianti», «La circonferenza goniometrica» e «Dai triangoli ai valori notevoli»; per il principio del sestante, i manuali di navigazione astronomica
c-km: 2*3.14159265*R/360
c-kmm: 2*3.14159265*R/360/60
c-dip: sqrt(2*0.003/R)*180/3.14159265*60
---
## Il corriere e lo strumento {#relitto}

Il Naufragium Riri è un corriere precipitato ventitré anni fa durante la discesa verso {{colonia}}, per un guasto ai motori di frenata. Con {{pBar|2}} bar al suolo l'aria ha frenato la caduta, e lo scafo è arrivato a terra spezzato in due ma riconoscibile. Per riportarlo in orbita bisognerebbe superare la velocità di fuga del pianeta, circa {{vesc|1}} km/s.

Nella cabina di comando Corrado Pallavicini ha trovato una cassetta con un sestante di riserva, previsto dai regolamenti per il caso in cui tutti i sistemi elettronici di navigazione si guastino. Lo porta alla scuola, e Ottavia Lanzoni ne fa il tema della lezione: uno strumento di ottone e specchi che trasforma un angolo nel cielo in una posizione sul pianeta.

## Due specchi e un angolo doppio {#specchi}

Il sestante ha un cannocchiale, uno specchio fisso, mezzo argentato, e uno specchio mobile montato su un braccio che ruota lungo un arco graduato. Guardando nel cannocchiale si vede direttamente l'orizzonte attraverso la parte trasparente dello specchio fisso, e insieme, riflessa dai due specchi, l'immagine della stella. Si ruota il braccio finché la stella tocca l'orizzonte, e si legge l'angolo.

La lettura sfrutta una proprietà della riflessione. Ruotando uno specchio di un angolo $\theta$, il raggio riflesso ruota di $2\theta$, perché l'angolo di incidenza e quello di riflessione cambiano entrambi di $\theta$. Con due specchi l'effetto si conserva: l'angolo fra la stella e l'orizzonte è il doppio dell'angolo fra i due specchi. Per questo l'arco del sestante, lungo un sesto di circonferenza, cioè $60°$, è graduato fino a $120°$, e ogni grado dell'arco porta scritto il doppio. Nicolò Fabbriani verifica con un disegno: con gli specchi paralleli, l'immagine riflessa coincide con quella diretta, e il sestante legge zero.

## Dall'altezza alla latitudine {#latitudine}

Nel giorno dell'equinozio la stella, a mezzogiorno, culmina sopra il punto dell'equatore che si trova sullo stesso meridiano dell'osservatore. Per un osservatore alla latitudine $\varphi$, l'angolo fra la verticale e la direzione della stella è uguale a $\varphi$, perché i raggi della stella arrivano paralleli e la verticale passa per il centro del pianeta. L'altezza della stella sull'orizzonte, complementare di quell'angolo, è $h=90°-\varphi$.

Negli altri giorni dell'anno la stella culmina sopra un parallelo diverso dall'equatore. L'asse del pianeta è inclinato di circa 19 gradi, e nel corso dell'anno di {{year|0}} giorni la latitudine del punto sotto la stella, chiamata declinazione $\delta$, varia fra circa $-19°$ e $+19°$. La formula diventa
$$h=90°-\varphi+\delta,\qquad\text{cioè}\qquad\varphi=90°-h+\delta.$$
L'almanacco della colonia riporta la declinazione per ogni giorno. Ottavia propone un esempio: in un giorno con $\delta=+8{,}0°$, il sestante misura a mezzogiorno un'altezza di $61{,}4°$, e la latitudine è $90°-61{,}4°+8{,}0°=36{,}6°$.

## La correzione dell'orizzonte {#depressione}

Corrado avverte che il sestante misura l'angolo fra la stella e l'orizzonte visibile, e l'orizzonte visibile sta un poco sotto il piano orizzontale, perché l'occhio dell'osservatore è sopra il livello del mare e la superficie del pianeta è curva. Dall'occhio a un'altezza $a$ sopra il mare, la linea di vista tangente alla superficie forma con l'orizzontale un angolo $\gamma$, la depressione dell'orizzonte.

Il triangolo formato dal centro del pianeta, dall'occhio e dal punto di tangenza è rettangolo nel punto di tangenza, con l'ipotenusa $R+a$ e un cateto $R$. L'angolo al centro è uguale alla depressione, quindi
$$\cos\gamma=\frac R{R+a}.$$
Con l'occhio a 3 metri sopra il mare e il raggio del pianeta di {{R|0}} chilometri, $\gamma\approx{{dip|1}}$ primi d'arco. L'altezza misurata va diminuita di questa quantità prima di calcolare la latitudine. Nicolò osserva che il rapporto $R/(R+a)$ è così vicino a 1 che la calcolatrice deve lavorare con molte cifre: con l'approssimazione degli angoli piccoli si ottiene lo stesso valore da $\gamma\approx\sqrt{2a/R}$ in radianti.

Corrado aggiunge una seconda correzione, quella della rifrazione: l'aria piega i raggi della stella, e la fa apparire più alta di quanto sia, soprattutto vicino all'orizzonte. Con un'aria densa come quella del pianeta la correzione è maggiore che sulla Terra, e le tavole del corriere, calcolate per altri mondi, andrebbero rifatte.

## Quanto vale un primo {#precisione}

Sul pianeta un grado di latitudine corrisponde a un arco di meridiano lungo $2\pi R/360\approx{{km|0}}$ chilometri, e un primo d'arco a circa {{kmm|2}} chilometri. Sulla Terra, più piccola, un primo vale circa 1,85 chilometri, il miglio nautico. Un buon sestante legge il decimo di primo, e un osservatore esperto, con un orizzonte netto, ottiene la latitudine con un errore di qualche chilometro.

La longitudine è più difficile. Il pianeta ruota di $360°$ in circa {{dayH|1}} ore, e per sapere di quanti gradi il proprio meridiano dista da quello di riferimento bisogna confrontare l'ora del mezzogiorno locale con quella di un orologio regolato sul meridiano della colonia. Sulla Terra il problema fu risolto nel Settecento con i cronometri marini, abbastanza precisi da non accumulare errori durante una lunga navigazione.

## Una prova sul molo {#prova}

Prima di riporre lo strumento, Nicolò lo prova sul molo della colonia, con l'occhio a 3 metri sul mare. L'almanacco dà per quel giorno una declinazione di $-5{,}2°$. A mezzogiorno il sestante legge un'altezza della stella di $45{,}85°$; tolta la depressione dell'orizzonte, circa {{dip|1}} primi, cioè circa $0{,}05°$, l'altezza vera è circa $45{,}8°$. La latitudine è $90°-45{,}8°+(-5{,}2°)=39{,}0°$. Corrado la confronta con quella della mappa della colonia e trova una differenza di pochi primi, cioè di qualche chilometro, dovuta soprattutto alla rifrazione, che Nicolò ha trascurato.

Ottavia chiede perché un corriere moderno portasse ancora uno strumento così antico. Corrado risponde che i sistemi di navigazione elettronici dipendono da trasmettitori, satelliti o calcolatori di bordo, e che un guasto elettrico può spegnerli tutti insieme; il sestante richiede soltanto un orizzonte, una stella, un orologio e una tavola. La sua precisione è minore, qualche chilometro al posto di qualche metro, ma basta a riportare una nave verso un porto. Per questo molte marine militari e scuole nautiche della Terra hanno continuato a insegnarne l'uso.

## Che cosa resta {#bilancio}

Il sestante misura l'altezza di un astro sull'orizzonte con due specchi, e la riflessione raddoppia l'angolo di rotazione dello specchio mobile. A mezzogiorno l'altezza della stella e la sua declinazione danno la latitudine con la formula $\varphi=90°-h+\delta$, conseguenza dei raggi paralleli e della verticale diretta verso il centro del pianeta. La depressione dell'orizzonte si ricava da un triangolo rettangolo con il coseno, e per angoli piccoli con una radice. Una prova sul molo dà la latitudine della colonia con un errore di pochi primi. Sul pianeta un primo di latitudine vale più di due chilometri. Il sestante del Naufragium Riri è ora nella vetrina della scuola, con il foglio dei calcoli di Ottavia accanto.

## Domande di controllo {#controllo}

::: esercizio Una latitudine all'equinozio [medio]
All'equinozio, il sestante misura a mezzogiorno un'altezza della stella di $52{,}5°$, già corretta. Qual è la latitudine?
>>> soluzione
All'equinozio $\delta=0$: $\varphi=90°-52{,}5°=37{,}5°$.
:::

::: esercizio La depressione da più in alto [medio]
Con l'occhio a 12 metri sopra il mare, quanto vale la depressione dell'orizzonte rispetto a quella da 3 metri?
>>> soluzione
La depressione è circa $\sqrt{2a/R}$: quadruplicando l'altezza raddoppia. Da 12 metri vale circa il doppio di {{dip|1}} primi.
:::

::: esercizio Lo specchio mobile [medio]
Il braccio del sestante è ruotato di $25°$ rispetto alla posizione con gli specchi paralleli. Quale altezza legge lo strumento?
>>> soluzione
La riflessione raddoppia l'angolo: l'altezza letta è $50°$.
:::

::: esercizio La latitudine in un giorno qualsiasi [medio]
In un giorno con declinazione $+12{,}0°$ il sestante misura a mezzogiorno un'altezza corretta di $63{,}0°$. Qual è la latitudine?
>>> soluzione
$\varphi=90°-63{,}0°+12{,}0°=39{,}0°$.
:::
