---
id: m03
titolo: Il momento angolare
sottotitolo: La grandezza che un corpo in rotazione conserva quando nessun momento esterno lo disturba, il rotolamento e la precessione di una trottola, studiati nell'osservatorio in rovina sulla collina
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:osservatorio
concetti: momento angolare; conservazione del momento angolare; rotolamento senza strisciamento; energia nel rotolamento; giroscopi e precessione; rotazione del pianeta; momento di una forza e accelerazione angolare
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafi «Conservazione del momento angolare» ed «Energia di rotazione e rotolamento»; D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), capitoli 7 e 8; R. P. Feynman, R. B. Leighton, M. Sands, La fisica di Feynman, volume I, capitoli 18 e 20
c-gm: 360/(dayH*60)
c-k1: 0.5*4.0*(2*pi*0.5)^2
c-k2: 0.5*1.6*(2*pi*1.25)^2
c-vs: sqrt(2*g*1.5/1.4)
c-vc: sqrt(2*g*1.5/1.5)
c-va: sqrt(2*g*1.5/2)
c-vb: sqrt(2*g*1.5)
c-it: 0.5*0.15*0.035^2*1e5
c-lt: 0.5*0.15*0.035^2*120*1e3
c-om: 0.15*g*0.04/(0.5*0.15*0.035^2*120)
c-pt: 2*pi/(0.15*g*0.04/(0.5*0.15*0.035^2*120))
c-vh: sqrt(1.2*g*1.5)
c-o2: 0.15*g*0.04/(0.5*0.15*0.035^2*60)
---
## La cupola e la trottola {#cupola}

L'osservatorio sulla collina a nord di {{colonia}} è in rovina da molti anni, da quando i primi coloni lo abbandonarono per una cupola più vicina al porto, ma la sua cupola d'acciaio è ancora in piedi, e un gruppo di appassionati l'ha liberata dalla sabbia e vi ha rimontato un piccolo telescopio su una montatura equatoriale. Lassù il vento spazza via la polvere e l'aria sottile lascia vedere le stelle anche a occhio nudo. Il telescopio deve inseguire il cielo: il pianeta gira su se stesso in {{dayH|1}} ore, le stelle sembrano scorrere di circa {{gm|2}} gradi al minuto, e un motore fa ruotare la montatura nel verso opposto, alla stessa velocità angolare, perché l'immagine resti ferma sul sensore.

Ravi Menon porta all'osservatorio una trottola che ha tornito da un cilindro di ottone. La lancia sul vecchio tavolo della sala di controllo, e la trottola resta in piedi, con l'asse che lentamente descrive un cono attorno alla verticale. Ferma, la stessa trottola cade subito su un fianco. Che cosa la tiene in piedi mentre gira? La risposta passa per una grandezza che ha, per la rotazione, il ruolo che la quantità di moto ha per la traslazione.

## Il momento angolare {#momento}

Per un corpo rigido che ruota attorno a un asse fisso, il momento angolare rispetto a quell'asse è il prodotto del momento d'inerzia per la velocità angolare,

$$ L = I\, \omega , $$

e si misura in chilogrammi per metro quadrato al secondo. Per un singolo punto materiale di massa $m$ che si muove con velocità $v$, il momento angolare rispetto a un punto vale $m v r_\perp$, dove $r_\perp$ è la distanza fra il punto di riferimento e la retta lungo cui il corpo si muove. Anche un corpo che viaggia in linea retta ha dunque un momento angolare rispetto a un punto fuori dalla sua traiettoria, e questo spiega perché il concetto serve anche nelle collisioni e nelle orbite.

Il momento angolare è un vettore. Per una rotazione attorno a un asse fisso punta lungo l'asse, nel verso dato dalla regola della mano destra: chiudendo le dita nel verso della rotazione, il pollice indica il verso di $\vec L$. Il momento angolare della trottola di Ravi punta lungo il suo asse; quello del pianeta punta verso il polo nord celeste.

## Il momento che lo cambia {#cambia}

La seconda legge della rotazione, $\tau = I\alpha$, si può riscrivere in una forma più generale. Poiché $\alpha$ è la rapidità di variazione di $\omega$, il momento risultante delle forze esterne è uguale alla rapidità di variazione del momento angolare,

$$ \vec\tau = \frac{\mathrm d \vec L}{\mathrm d t} . $$

Questa forma, analoga a $\vec F = \mathrm d\vec p/\mathrm d t$, vale anche quando il momento d'inerzia cambia e quando l'asse cambia direzione, due casi in cui $\tau = I\alpha$ smette di valere. Ha una conseguenza immediata: se il momento risultante delle forze esterne è nullo, il momento angolare del sistema resta costante, in modulo e in direzione.

## Lo sgabello girevole {#sgabello}

Nella sala di controllo c'è uno sgabello girevole, montato su cuscinetti a sfere. Ravi ci si siede con le braccia tese, un manubrio da due chilogrammi in ciascuna mano, e si fa dare una spinta: gira a mezzo giro al secondo. Poi avvicina i manubri al petto, e lo sgabello accelera fino a un giro e un quarto al secondo, senza che nessuno lo spinga.

Sul sistema formato da Ravi, manubri e sgabello agiscono il peso e la reazione del pavimento, entrambi verticali e lungo l'asse, quindi con momento nullo rispetto all'asse; l'attrito dei cuscinetti è piccolo. Il momento angolare si conserva. Con le braccia tese il momento d'inerzia del sistema vale circa 4,0 kg·m²; con le braccia raccolte scende a circa 1,6 kg·m². Il prodotto $I\omega$ resta lo stesso, e la velocità angolare cresce nella proporzione inversa, di due volte e mezza.

L'energia cinetica di rotazione, invece, cresce: da circa {{k1|1}} J a circa {{k2|1}} J. La differenza viene dal lavoro dei muscoli di Ravi, che per avvicinare i manubri all'asse deve tirarli verso l'interno contro la loro tendenza a proseguire in linea retta. Quando riapre le braccia, i manubri tirano verso l'esterno, compiono lavoro sulle sue braccia, e lo sgabello rallenta di nuovo. La conservazione del momento angolare e quella dell'energia sono due leggi distinte: la prima vale qui per l'assenza di momenti esterni, la seconda richiede di contare il lavoro delle forze interne.

## Un punto che passa {#punto}

Il momento angolare di un corpo che viaggia in linea retta sembra un artificio, finché non lo si vede all'opera. Amani lo mostra sul lago gelato, e Ravi lo annota. Un ragazzo di sessanta chilogrammi pattina in linea retta a 5 m/s e passa a due metri da un palo piantato nel ghiaccio. Rispetto al palo, il suo momento angolare vale $m v r_\perp = 60 \times 5 \times 2 = 600$ kg·m²/s. Quando gli passa accanto afferra una corda legata al palo, lunga due metri, e comincia a girare in cerchio. La corda tira verso il palo, e la sua forza ha momento nullo rispetto al palo: il momento angolare resta 600 kg·m²/s, e il ragazzo gira con velocità angolare $v/r = 2{,}5$ rad/s.

Poi il ragazzo si tira lungo la corda fino a un metro dal palo. Trattandolo come un punto materiale, il suo momento d'inerzia rispetto al palo si riduce a un quarto, e la velocità angolare quadruplica, a 10 rad/s; la sua velocità lungo il cerchio raddoppia, a 10 m/s. La corda, che a due metri tirava con circa 750 N, a un metro deve tirare con circa 6000 N, e il ragazzo, sentendo le braccia cedere, lascia la presa. Parte in linea retta, lungo la tangente, a 10 m/s: il lavoro delle sue braccia è diventato energia cinetica.

## Rotolare senza strisciare {#rotolare}

Una ruota che rotola sul terreno senza strisciare ruota e trasla insieme. Il punto della ruota che tocca il terreno è, in ogni istante, fermo: se scivolasse, la ruota striscerebbe. Ne segue un legame fra la velocità del centro e la velocità angolare,

$$ v = \omega R . $$

Il punto più alto della ruota viaggia a velocità doppia rispetto al centro, perché alla velocità del centro somma la velocità di rotazione; il punto di contatto ha velocità nulla, perché le due si cancellano. Una fotografia di una ruota di bicicletta in movimento lo mostra bene: i raggi in alto sono sfocati, quelli in basso nitidi.

L'energia cinetica di un corpo che rotola è la somma di un'energia di traslazione del centro di massa e di un'energia di rotazione attorno al centro di massa. Con $\omega = v/R$,

$$ K = \tfrac12 M v^2 + \tfrac12 I_\text{cm}\, \omega^2 = \tfrac12 M v^2 \left( 1 + \frac{I_\text{cm}}{M R^2} \right) . $$

Il rapporto $I_\text{cm}/(MR^2)$, che vale due quinti per una sfera piena, un mezzo per un cilindro pieno e uno per un anello, dice quanta energia il corpo deve destinare alla rotazione per ogni joule destinato alla traslazione.

## La discesa {#discesa}

Lungo una rampa del cortile dell'osservatorio, alta un metro e mezzo, Ravi lascia scendere da ferme una biglia d'acciaio, un cilindro pieno e un anello. Se rotolano senza strisciare, l'attrito statico che le fa ruotare agisce su un punto fermo e non compie lavoro, quindi l'energia meccanica si conserva. Uguagliando l'energia potenziale persa $Mgh$ all'energia cinetica,

$$ v = \sqrt{\frac{2 g h}{1 + I_\text{cm}/(M R^2)}} . $$

Con la gravità del pianeta, la biglia arriva in fondo a circa {{vs|2}} m/s, il cilindro a circa {{vc|2}} m/s, l'anello a circa {{va|2}} m/s. Un blocco che scivolasse senza attrito arriverebbe a circa {{vb|2}} m/s. La massa e il raggio scompaiono dalla formula: una biglia piccola e una sfera grande arrivano insieme, e vince sempre la forma che tiene la massa più vicina all'asse. Il modulo sull'esperimento nel cratere mette la previsione alla prova.

Senza attrito, nessuna rotazione comincerebbe. Una biglia lasciata su una rampa di ghiaccio perfettamente liscio scivolerebbe senza girare, perché nessuna forza avrebbe un momento rispetto al suo centro: il peso e la reazione normale passano entrambi per il centro. L'attrito statico, che non dissipa energia, è la forza che trasferisce una parte dell'energia alla rotazione.

## La precessione {#precessione}

Torniamo alla trottola. Il suo asse è inclinato, il perno poggia sul tavolo, e il centro di massa sta quattro centimetri sopra il perno. Il peso, applicato al centro di massa, ha un momento rispetto al perno, orizzontale e perpendicolare all'asse della trottola. Se la trottola fosse ferma, quel momento la farebbe cadere. Con la trottola in rotazione, il momento cambia la direzione del momento angolare: per la legge $\vec\tau = \mathrm d\vec L/\mathrm d t$, la variazione di $\vec L$ è orizzontale e perpendicolare a $\vec L$, e la punta del vettore descrive un cerchio. È la precessione.

Per una trottola che gira in fretta, la velocità angolare di precessione vale

$$ \Omega \simeq \frac{m g d}{I \omega} , $$

dove $m$ è la massa, $d$ la distanza fra perno e centro di massa, $I$ il momento d'inerzia attorno all'asse e $\omega$ la velocità angolare di rotazione propria. La trottola di Ravi ha 150 grammi di massa, ha il corpo a forma di disco, di 3,5 centimetri di raggio,, e gira a 120 radianti al secondo, poco più di diciannove giri al secondo. Il suo momento d'inerzia vale circa {{it|2}} centomillesimi di kg·m², il momento angolare circa {{lt|2}} millesimi di kg·m²/s, e l'asse precede a circa {{om|1}} rad/s, compiendo un giro in circa {{pt|2}} s.

La formula contiene una previsione che Ravi verifica con il cronometro: quando l'attrito sul perno dimezza la velocità di rotazione, la precessione raddoppia, fino a circa {{o2|1}} rad/s. La trottola che rallenta precede sempre più in fretta e oscilla sempre di più, finché l'approssimazione smette di valere e la trottola cade. Il momento angolare spiega dunque ciò che si vede: la trottola in rotazione cade comunque, ma la sua caduta si trasforma in una rotazione dell'asse.

## Il pianeta come trottola {#pianeta}

Anche il pianeta è una trottola. Gira su se stesso con un momento angolare enorme, e il suo asse, inclinato di circa {{tilt|1}} gradi rispetto alla perpendicolare all'orbita, punta in una direzione quasi fissa fra le stelle. Quasi fissa, perché il pianeta è leggermente schiacciato ai poli, e la stella esercita sul rigonfiamento equatoriale un piccolo momento che fa precedere l'asse. Sulla Terra, dove a questo si aggiunge il momento esercitato dalla Luna, l'asse compie un giro completo in circa ventiseimila anni, e la stella polare di oggi sarà sostituita da altre stelle nei millenni futuri.

Gli astronomi della colonia, quando confrontano le posizioni di stelle misurate a distanza di anni, devono correggerle per la precessione del pianeta, come devono correggere il moto della montatura per la sua rotazione.

## Che cosa portare con sé {#portare}

Il momento angolare di un corpo rigido che ruota attorno a un asse fisso vale $I\omega$, ed è un vettore lungo l'asse. Il momento risultante delle forze esterne ne misura la rapidità di variazione, e quando è nullo il momento angolare si conserva, anche se il corpo cambia forma. Un corpo che rotola senza strisciare ha $v = \omega R$ e un'energia che si divide fra traslazione e rotazione secondo il rapporto $I_\text{cm}/(MR^2)$. Un momento perpendicolare al momento angolare ne cambia la direzione, e produce la precessione di trottole, giroscopi e pianeti. Il libro tratta questi argomenti nel paragrafo [«Conservazione del momento angolare»](unit:physics-10#s-2-20-2).

## Domande di controllo {#controllo}

::: esercizio La pattinatrice [base]
Una pattinatrice ruota a due giri al secondo con le braccia raccolte, con un momento d'inerzia di 1,2 kg·m². Apre le braccia, e il momento d'inerzia sale a 3,0 kg·m². A che velocità ruota ora?
>>> soluzione
Il momento angolare si conserva: $\omega_2 = \omega_1 I_1/I_2 = 2 \times 1{,}2/3{,}0 = 0{,}8$ giri al secondo.
:::

::: esercizio Il punto più alto [medio]
Una ruota di 30 cm di raggio rotola senza strisciare a 6 m/s. Quanto valgono la sua velocità angolare e la velocità del punto più alto?
>>> soluzione
$\omega = v/R = 20$ rad/s. Il punto più alto viaggia a $2v = 12$ m/s.
:::

::: esercizio La sfera cava [avanzato]
Un guscio sferico sottile, con $I_\text{cm} = \tfrac23 MR^2$, scende rotolando dalla stessa rampa del testo. Arriva prima o dopo il cilindro pieno? Con quale velocità?
>>> soluzione
Il rapporto $I_\text{cm}/(MR^2)$ vale $2/3$, più del cilindro ($1/2$) e meno dell'anello ($1$). Il guscio arriva dopo il cilindro e prima dell'anello, con $v = \sqrt{2gh/(5/3)} = \sqrt{1{,}2\,g h}$, circa {{vh|2}} m/s.
:::
