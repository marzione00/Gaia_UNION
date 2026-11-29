---
id: m01
titolo: La forza che riporta indietro
sottotitolo: Dalla boa che ondeggia sulla laguna all'equazione del moto armonico
tipo: capitolo
livello: base
minuti: 35
luogo: sito:avamposto, colonia
concetti: forza di richiamo e posizione di equilibrio; legge di Hooke e costante elastica; equazione del moto armonico; ampiezza, pulsazione, fase; periodo e frequenza; isocronismo
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezioni 5.1-5.3; R. Hooke, Lectures de potentia restitutiva (1678)
c-d: 0.4
c-Tf: 2*pi*sqrt(d/g)
c-TfE: 2*pi*sqrt(d/g0)
c-ratio: Tf/TfE
c-m: 12
c-k: 300
c-w: sqrt(k/m)
c-Ts: 2*pi/w
c-f: 1/Ts
c-A: 0.05
c-Fmax: k*A
c-amax: w^2*A
c-d2: 4*d
c-mb: 60
c-Sb: 0.25
c-rho: 1000
c-db: mb/(rho*Sb)
c-kb: rho*g*Sb
c-Tb: 2*pi*sqrt(mb/kb)
c-Tbd: 2*pi*sqrt(db/g)
c-v0: 0.3
c-wb: 2*pi/Tb
c-Ab: v0/wb
c-Tf2: 2*pi*sqrt(d2/g)
---
## Una boa che torna sempre al suo posto {#boa}

Le passerelle dell'insediamento {{colonia}} poggiano su galleggianti cavi, ancorati al fondo della laguna. Chi le attraversa per la prima volta nota un fatto curioso: quando un carico appoggiato su una passerella viene tolto all'improvviso, il galleggiante sotto di essa sale, scende, risale, e continua per qualche secondo a muoversi su e giù con un ritmo regolare. Se si preme il galleggiante con forza e lo si lascia andare, il movimento è più ampio; se lo si preme appena, è più piccolo. Il ritmo, però, sembra lo stesso. Un bambino della scuola della colonia ha contato le risalite con un cronometro e ha trovato circa un'oscillazione e mezza ogni due secondi, che si spingesse forte o piano.

Questo capitolo spiega perché succede. La spiegazione è la stessa per la boa, per una massa appesa a una molla, per un ramo che vibra dopo il passaggio di un animale e, con qualche cautela, per un pendolo. Tutti questi sistemi hanno una posizione in cui stanno fermi, e quando se ne allontanano compare una forza che li spinge a tornarci. Da questa sola proprietà, se la forza cresce in proporzione all'allontanamento, discende un moto con caratteristiche molto precise, che i fisici chiamano moto armonico.

## Equilibrio e forza di richiamo {#equilibrio}

Una posizione di equilibrio è un punto in cui la somma delle forze su un corpo è nulla. La boa ferma sulla laguna è in equilibrio perché la spinta dell'acqua verso l'alto, la spinta di Archimede, compensa esattamente il suo peso. Per descrivere il moto attorno a questo punto conviene scegliere un asse verticale con l'origine proprio nella posizione di equilibrio e chiamare $x$ lo spostamento: $x$ positivo se la boa sta più in alto, negativo se sta più in basso.

Se la boa viene spinta verso il basso di qualche centimetro, una parte maggiore del suo volume finisce sott'acqua e la spinta di Archimede cresce, mentre il peso resta lo stesso. Le due forze smettono di compensarsi e prevale la spinta: la forza risultante è diretta verso l'alto, verso l'equilibrio. Se la boa viene sollevata, accade il contrario: la parte immersa diminuisce, il peso prevale e la forza risultante punta verso il basso, di nuovo verso l'equilibrio. In entrambi i casi la forza risultante ha verso opposto allo spostamento. Una forza con questa proprietà si chiama forza di richiamo.

::: definizione Forza di richiamo
Una forza di richiamo è una forza che si annulla nella posizione di equilibrio e che, quando il corpo se ne allontana, punta verso di essa. In una dimensione, con l'origine nell'equilibrio, ha segno opposto allo spostamento $x$.
:::

Un equilibrio con una forza di richiamo si dice stabile: un piccolo disturbo produce un moto che resta vicino all'equilibrio. Una matita in equilibrio sulla punta è l'esempio opposto: un disturbo minimo genera una forza che allontana ancora di più la matita, e l'equilibrio è instabile. Solo attorno agli equilibri stabili si osservano oscillazioni.

## La forza proporzionale allo spostamento {#hooke}

Sapere che la forza punta verso l'equilibrio è insufficiente per prevedere il moto; occorre sapere anche quanto vale. Il caso più semplice, e il più importante, è quello in cui la forza è proporzionale allo spostamento. Per una molla il fatto fu enunciato da Robert Hooke, che nel 1678 lo pubblicò nelle sue lezioni sulla «potenza restitutiva» con il motto latino *ut tensio, sic vis*, cioè «come l'allungamento, così la forza». In forma moderna la legge si scrive

$$F = -k\,x$$

dove $k$ è la costante elastica della molla, misurata in newton al metro. Il segno meno esprime il richiamo: se $x$ è positivo la forza è negativa e viceversa. Il valore di $k$ dice quanto è rigida la molla: una molla con $k = 300\un{N/m}$ esercita una forza di 300 newton se è allungata di un metro, di 15 newton se è allungata di 5 centimetri.

::: legge Legge di Hooke
Per piccole deformazioni la forza elastica è proporzionale allo spostamento dalla posizione di equilibrio e opposta a esso: $F = -kx$. La costante $k > 0$ dipende dal materiale e dalla forma del corpo elastico.
:::

La boa sulla laguna obbedisce alla stessa legge, con una costante elastica che il pianeta stesso contribuisce a fissare. Se la sezione orizzontale del galleggiante all'altezza dell'acqua ha area $S$, uno spostamento $x$ cambia il volume immerso di $S x$ e la spinta di Archimede di $\rho g S x$, dove $\rho$ è la densità dell'acqua e $g$ l'accelerazione di gravità. La forza risultante è dunque $F = -\rho g S\, x$, una legge di Hooke con costante

$$k_{\text{boa}} = \rho\, g\, S .$$

Su {{pianeta}}, dove $g = {{g|2}}\un{m/s^2}$, la costante di una boa è circa {{gRel|2}} volte quella che la stessa boa avrebbe sulla Terra. È il primo indizio di un fatto che tornerà in molti moduli di questo pianeta: alcuni oscillatori dipendono dalla gravità, altri no.

La proporzionalità fra forza e spostamento vale soltanto entro certi limiti. Una molla tirata troppo si deforma in modo permanente; una boa spinta così in basso da finire tutta sott'acqua smette di ricevere una spinta crescente. Esiste però una ragione profonda per cui la legge di Hooke descrive bene quasi tutti i piccoli moti attorno a un equilibrio stabile. Qualunque forza di richiamo regolare, se si guarda da molto vicino, somiglia a una retta che passa per l'equilibrio, così come qualunque curva liscia, ingrandita abbastanza, somiglia alla sua retta tangente. Il modulo «Modello e limiti» di questo pianeta mostra dove questa approssimazione smette di funzionare.

## Dalla forza al moto {#moto}

Il secondo principio della dinamica lega la forza all'accelerazione: $F = m a$. Se l'unica forza che conta è quella di richiamo, si ottiene

$$m\,a = -k\,x \qquad\text{cioè}\qquad a = -\frac{k}{m}\,x .$$

Questa uguaglianza è l'equazione del moto armonico. Dice che in ogni istante l'accelerazione è proporzionale allo spostamento e ha verso opposto. Quando il corpo passa per l'equilibrio, la forza e l'accelerazione sono nulle e la velocità è massima. Quando il corpo raggiunge il punto più lontano, la velocità si annulla per un attimo e l'accelerazione è massima, diretta verso il centro.

Il rapporto $k/m$ ha le dimensioni dell'inverso di un tempo al quadrato: newton al metro diviso chilogrammi dà $\mathrm{s^{-2}}$. È naturale allora definire una grandezza $\omega$, la pulsazione, tale che

$$\omega^2 = \frac{k}{m}, \qquad \omega = \sqrt{\frac{k}{m}} .$$

La pulsazione si misura in radianti al secondo. Con questa notazione l'equazione del moto assume la forma che si incontra in tutta la fisica, dall'acustica all'elettronica alla meccanica quantistica:

$$a = -\omega^2 x .$$

## La soluzione: un coseno {#soluzione}

Resta da trovare la funzione $x(t)$ che descrive la posizione nel tempo. Un modo per indovinarla senza strumenti di analisi passa per il moto circolare uniforme. Si immagini un punto che percorre una circonferenza di raggio $A$ con velocità angolare costante $\omega$. La sua accelerazione è centripeta, diretta verso il centro, e vale $\omega^2 A$. Se si guarda il punto di profilo, cioè se si proietta il suo moto su un diametro, la proiezione si muove avanti e indietro lungo un segmento. La posizione della proiezione è $x = A\cos(\omega t + \varphi)$, dove $\varphi$ è l'angolo iniziale, e la sua accelerazione è la proiezione dell'accelerazione centripeta, cioè $-\omega^2 x$. La proiezione di un moto circolare uniforme obbedisce quindi proprio all'equazione del moto armonico.

::: legge Legge oraria del moto armonico
Un corpo soggetto soltanto a una forza di richiamo $F = -kx$ si muove secondo
$$x(t) = A\cos(\omega t + \varphi), \qquad \omega = \sqrt{k/m},$$
dove l'ampiezza $A$ e la fase iniziale $\varphi$ dipendono da come il moto è cominciato.
:::

Chi conosce le derivate può verificare direttamente che la funzione funziona: derivando due volte $A\cos(\omega t + \varphi)$ rispetto al tempo si ottiene $-\omega^2 A\cos(\omega t + \varphi)$, cioè $-\omega^2 x$. Il modulo «Perché proprio il coseno», di livello Approfondisci, mostra anche che non ci sono altre soluzioni.

Le tre costanti della legge oraria hanno significati distinti. L'ampiezza $A$ è lo spostamento massimo dall'equilibrio, in metri. La pulsazione $\omega$ fissa il ritmo ed è decisa dal sistema, cioè da $k$ e da $m$. La fase iniziale $\varphi$, in radianti, dice in quale punto del ciclo si trovava il corpo all'istante zero: con $\varphi = 0$ il corpo parte fermo dal punto più alto; con $\varphi = \pi/2$ parte dall'equilibrio muovendosi verso il basso. Ampiezza e fase dipendono dalla storia, la pulsazione dalla natura del sistema.

## Periodo e frequenza {#periodo}

Il coseno si ripete ogni volta che il suo argomento cresce di $2\pi$. Il tempo necessario è il periodo

$$T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m}{k}},$$

e il suo inverso è la frequenza $f = 1/T$, il numero di oscillazioni complete al secondo, misurata in hertz. Per una massa di {{m}} kg appesa a una molla con $k = {{k}}\un{N/m}$ si trova $\omega = {{w|2}}\un{rad/s}$, $T = {{Ts|2}}\un{s}$ e $f = {{f|2}}\un{Hz}$. Questo risultato vale identico sulla Terra e su {{pianeta}}: nella formula non compare $g$. La gravità sposta la posizione di equilibrio della massa appesa, perché la molla si allunga un po' di più dove il peso è maggiore, ma non cambia il ritmo delle oscillazioni attorno a quella posizione.

La boa si comporta diversamente. La sua massa è legata al volume immerso dal principio di Archimede: all'equilibrio il peso $mg$ uguaglia la spinta $\rho g S d$, dove $d$ è la profondità di immersione, e quindi $m = \rho S d$. Sostituendo nella formula del periodo, densità e area si semplificano:

$$T_{\text{boa}} = 2\pi\sqrt{\frac{m}{k_{\text{boa}}}} = 2\pi\sqrt{\frac{\rho S d}{\rho g S}} = 2\pi\sqrt{\frac{d}{g}} .$$

Il periodo di una boa dipende soltanto da quanto pesca e dalla gravità del pianeta. Un galleggiante immerso per {{d|1}} m oscilla con un periodo di {{Tf|2}} s su {{pianeta}} e di {{TfE|2}} s sulla Terra: su questo pianeta il ritmo è più lento di un fattore {{ratio|2}}. Il bambino che contava le risalite aveva misurato proprio questo.

::: nota Un'approssimazione da ricordare
Il calcolo della boa trascura l'acqua che il galleggiante trascina con sé muovendosi, che aumenta un po' la massa effettiva e allunga il periodo, e l'attrito con l'acqua, che smorza il moto in pochi cicli. Il valore trovato è quindi una stima per difetto del periodo reale.
:::

## Isocronismo: il ritmo non dipende dalla spinta {#isocronismo}

L'osservazione da cui il capitolo è partito trova ora una spiegazione. Nella formula del periodo compaiono $m$ e $k$, mai l'ampiezza $A$. Un'oscillazione ampia e una piccola durano lo stesso tempo. Questa proprietà si chiama isocronismo, dal greco «stesso tempo».

Un ragionamento senza formule rende il fatto meno misterioso. Se l'ampiezza raddoppia, il corpo deve percorrere un tragitto doppio; ma la forza di richiamo, proporzionale allo spostamento, è a sua volta doppia in ogni punto corrispondente del percorso, e quindi anche l'accelerazione e la velocità sono doppie. Un tragitto doppio percorso a velocità doppia richiede lo stesso tempo. L'argomento funziona solo perché la forza cresce esattamente come lo spostamento: con una forza che crescesse più in fretta, le oscillazioni ampie sarebbero più rapide; con una che crescesse più lentamente, più lente.

L'isocronismo è la ragione per cui gli oscillatori armonici sono così utili per misurare il tempo. Un orologio a pendolo, un diapason o un cristallo di quarzo mantengono il loro ritmo anche quando l'ampiezza cambia un poco, per esempio perché la carica si esaurisce. Il modulo sulla storia degli orologi segue questa idea dal 1602 ai giorni nostri.

## Che cosa decide il ritmo {#ritmo}

Senza risolvere alcuna equazione si può prevedere la forma del periodo con un'analisi dimensionale. Un oscillatore massa-molla è descritto da due grandezze, la massa $m$ in chilogrammi e la costante $k$ in $\mathrm{kg/s^2}$. L'unica combinazione delle due che dia un tempo è $\sqrt{m/k}$; il periodo deve quindi essere proporzionale a questa radice, e la teoria fissa il fattore numerico $2\pi$. Lo stesso ragionamento applicato alla boa, descritta dalla profondità $d$ e dalla gravità $g$, porta a $\sqrt{d/g}$.

Le conseguenze qualitative si leggono subito. Un corpo più massiccio, a parità di molla, oscilla più lentamente: la stessa forza gli imprime un'accelerazione minore. Una molla più rigida, a parità di massa, oscilla più rapidamente. Quadruplicare la massa raddoppia il periodo, perché il periodo segue la radice quadrata. Per la boa vale lo stesso schema: un galleggiante che pesca quattro volte di più, {{d2|1}} m invece di {{d|1}} m, oscilla con un periodo doppio, {{Tf2|2}} s.

Le grandezze del moto armonico si possono anche confrontare fra loro. Con ampiezza $A = {{A|2}}\un{m}$ la massa appesa alla molla di prima subisce una forza massima $kA = {{Fmax}}\un{N}$ e un'accelerazione massima $\omega^2 A = {{amax|2}}\un{m/s^2}$, raggiunte entrambe nei punti di inversione, dove la velocità è nulla. L'energia di questo moto è l'argomento del secondo capitolo di campo, «Energia che passa di mano».

::: sintesi Che cosa portarsi via
- Attorno a un equilibrio stabile agisce una forza di richiamo; se è proporzionale allo spostamento, $F = -kx$, il moto è armonico.
- L'equazione del moto è $a = -\omega^2 x$ con $\omega = \sqrt{k/m}$; la soluzione è $x(t) = A\cos(\omega t + \varphi)$.
- Il periodo $T = 2\pi/\omega$ dipende soltanto dal sistema, e l'ampiezza è ininfluente: è l'isocronismo.
- Una massa su una molla oscilla allo stesso ritmo su ogni pianeta; una boa, con $T = 2\pi\sqrt{d/g}$, oscilla più lentamente dove la gravità è minore.
:::

## Una boa della passerella, con i suoi numeri {#numeri}

Conviene ripercorrere il ragionamento con un galleggiante concreto. Le boe delle passerelle di {{colonia}} sono cilindri cavi di massa $m = {{mb}}\un{kg}$, carico compreso, con una sezione orizzontale di area $S = {{Sb|2}}\un{m^2}$. L'acqua della laguna ha una densità vicina a $\rho = {{rho}}\un{kg/m^3}$, come l'acqua dolce terrestre.

Il primo passo è trovare l'equilibrio. La boa galleggia quando la spinta uguaglia il peso, cioè quando $\rho g S d = m g$. La gravità compare in entrambi i membri e si semplifica: la profondità di immersione è

$$d = \frac{m}{\rho S} = {{db|2}}\un{m},$$

la stessa che la boa avrebbe sulla Terra. Su un pianeta con gravità minore il galleggiante pesa meno, ma anche l'acqua che sposta pesa meno nella stessa proporzione.

Il secondo passo è la costante elastica: $k = \rho g S = {{kb}}\un{N/m}$. Qui la gravità resta, perché la forza di richiamo è un peso d'acqua in più o in meno. Il terzo passo è il periodo: $T = 2\pi\sqrt{m/k} = {{Tb|2}}\un{s}$. Lo stesso numero si ottiene dalla formula ridotta $2\pi\sqrt{d/g}$, come deve essere: {{Tbd|2}} s.

Se un colono, salendo sulla passerella, dà alla boa una velocità iniziale di {{v0|1}} m/s verso il basso partendo dall'equilibrio, l'ampiezza del moto si ricava dalla velocità massima, che nel moto armonico vale $\omega A$. Con $\omega = 2\pi/T = {{wb|2}}\un{rad/s}$ si trova $A = v_0/\omega = {{Ab|3}}\un{m}$, cioè circa {{Ab|2}} m: un'oscillazione di qualche centimetro, che si smorza dopo pochi cicli per l'attrito dell'acqua.

## Riconoscere un moto armonico in un grafico {#grafico}

Il grafico della posizione in funzione del tempo di un moto armonico è una sinusoide, e da esso si leggono tutte le grandezze del moto. La distanza verticale fra l'asse dei tempi e una cresta è l'ampiezza $A$. La distanza orizzontale fra due creste successive è il periodo $T$. La posizione della prima cresta rispetto all'istante zero dice la fase: se la curva parte da una cresta, la fase iniziale è nulla; se parte dall'asse salendo, la fase è $-\pi/2$, perché $\cos(\omega t - \pi/2) = \sin(\omega t)$.

La pendenza del grafico in un punto è la velocità in quell'istante. Nelle creste e nelle valli la tangente è orizzontale: la velocità è nulla, il corpo inverte il moto. Dove la curva attraversa l'asse la pendenza è massima: il corpo passa per l'equilibrio alla velocità più alta. La curvatura racconta invece l'accelerazione: nelle creste la curva è rivolta verso il basso e l'accelerazione è negativa, nelle valli è rivolta verso l'alto e l'accelerazione è positiva, sempre opposta allo spostamento.

Questa lettura serve anche al contrario, per decidere se un moto osservato sia davvero armonico. Una registrazione in cui le creste hanno la stessa altezza e sono equidistanti, e in cui il tratto di salita è il riflesso del tratto di discesa, è compatibile con un moto armonico. Se le creste si abbassano di ciclo in ciclo, c'è uno smorzamento; se il periodo cambia con l'ampiezza, la forza di richiamo segue una legge diversa da quella di Hooke. Il modulo di lettura di dati di questo pianeta applica il criterio a una registrazione della stazione meteorologica.

## Lo stesso moto in sistemi diversi {#sistemi}

L'equazione $a = -\omega^2 x$ descrive una famiglia molto ampia di fenomeni, perché qualunque grandezza che, scostata da un valore di equilibrio, generi una tendenza al ritorno proporzionale allo scostamento, oscilla nello stesso modo. Cambia soltanto il significato delle lettere.

Un ramo flessibile delle felci a rosetta che crescono sulle rive della laguna, piegato dal passaggio di un animale, oscilla attorno alla sua posizione dritta: la «molla» è l'elasticità del tessuto, la «massa» è quella del ramo e delle foglie. Un diapason vibra con lo stesso schema, con una frequenza fissata dalle dimensioni e dal metallo dei rebbi. In un circuito elettrico con un condensatore e una bobina la grandezza che oscilla è la carica: la bobina si oppone ai cambiamenti di corrente come una massa si oppone ai cambiamenti di velocità, e il condensatore richiama la carica verso zero come una molla. In una molecola d'acqua o di anidride carbonica gli atomi vibrano attorno alle distanze di equilibrio dei legami, e quelle vibrazioni assorbono la luce infrarossa: il modulo «Ponte fra discipline» segue questo collegamento fino al clima del pianeta.

Riconoscere la stessa struttura matematica in sistemi tanto diversi permette di trasferire i risultati. Tutto ciò che si dimostra per una massa su una molla, come l'isocronismo o la forma del periodo, vale per ogni sistema in cui si sia individuata una forza di richiamo proporzionale e una grandezza che faccia da inerzia.

## Domande di controllo {#controllo}

::: esercizio La boa spinta più forte [base]
Una boa della passerella viene premuta di 2 cm e poi di 6 cm, e ogni volta lasciata andare. Come cambiano il periodo e la velocità massima?
>>> soluzione
Il periodo resta lo stesso, $2\pi\sqrt{d/g}$, perché non dipende dall'ampiezza. La velocità massima, invece, triplica: nel moto armonico vale $\omega A$, proporzionale all'ampiezza. L'errore più comune è pensare che un'oscillazione più ampia duri di più: il tragitto è più lungo, ma è percorso più in fretta nella stessa proporzione.
:::

::: esercizio La molla in viaggio [base]
Una massa appesa a una molla oscilla con periodo di 0,8 s su {{pianeta}}. Con quale periodo oscillerebbe sulla Terra?
>>> soluzione
Con lo stesso periodo, 0,8 s. Il periodo $2\pi\sqrt{m/k}$ dipende dalla massa e dalla costante elastica, entrambe uguali sui due pianeti. Sulla Terra la molla si allunga di più all'equilibrio, perché il peso è maggiore, ma le oscillazioni attorno al nuovo equilibrio hanno lo stesso ritmo.
:::

::: esercizio Una boa che pesca di più [medio]
Una boa immersa per {{d|1}} m oscilla su {{pianeta}} con periodo {{Tf|2}} s. Quanto deve pescare una boa per oscillare con periodo doppio, e perché?
>>> soluzione
Poiché $T = 2\pi\sqrt{d/g}$, il periodo è proporzionale alla radice di $d$. Per raddoppiare il periodo occorre quadruplicare la profondità di immersione: {{d2|1}} m. Raddoppiare la profondità aumenterebbe il periodo soltanto del fattore $\sqrt 2 \approx 1{,}41$.
:::
