---
id: m02
titolo: Il percorso chiuso
sottotitolo: Capitolo di campo nella stazione di Lito, dove un grande solenoide di calibrazione annulla il campo del pianeta per collaudare i magnetometri e le sbarre del quadro di potenza sono fissate con staffe robuste, per capire perché due correnti parallele si attraggono, come la legge di Ampère ricava il campo con la simmetria e perché dentro un solenoide il campo è uniforme e fuori quasi nullo
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: forze fra correnti; legge di Ampère; solenoidi e toroidi; campo di un filo e di una spira
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafi «Forze fra correnti» e «La legge di Ampère»
c-ic: 51e-6/(4*pi*1e-7*500)*1000
---
## Il tubo che cancella il pianeta {#tubo}

La stazione di Lito sorge su un rilievo isolato a qualche chilometro da {{colonia}}, lontano da cavi e macchine. Sigrun Vatne vi porta Edoardo Caprioli per collaudare un magnetometro nuovo, destinato a un satellite del borgo. In una sala con le pareti di legno sta il solenoide di calibrazione: un tubo di plastica lungo due metri e largo sessanta centimetri, su cui sono avvolte mille spire di filo di rame, appoggiato su un supporto orientabile. Il magnetometro va collaudato in un campo noto, e il campo del pianeta, circa 51 microtesla, disturberebbe la prova. Sigrun orienta l'asse del solenoide lungo il campo del pianeta, misurato con una bussola d'inclinazione, e regola la corrente finché il campo del solenoide, opposto a quello del pianeta, lo annulla. Al centro del tubo il magnetometro segna pochi nanotesla.

## Due correnti che si attirano {#forze}

Prima di spiegare il solenoide, Sigrun porta Edoardo nel locale del quadro di potenza. Due sbarre di rame larghe come una mano corrono parallele lungo la parete, a dieci centimetri l'una dall'altra, tenute da staffe di acciaio avvitate nel cemento. Una porta la corrente verso la stazione, l'altra la riporta indietro. Ogni sbarra si trova nel campo prodotto dall'altra, e subisce quindi una forza: per due conduttori paralleli a distanza $d$, percorsi dalle correnti $I_1$ e $I_2$, la forza su un tratto di lunghezza $L$ vale

$$F = \frac{\mu_0 I_1 I_2 L}{2\pi d}.$$

Le correnti concordi si attraggono, quelle discordi si respingono. Edoardo nota che il comportamento è opposto a quello delle cariche ferme, dove le cariche dello stesso segno si respingono. Con mille ampere in versi opposti le due sbarre si respingono con circa 2 newton per metro, una forza modesta. Sigrun spiega però a che cosa servono le staffe. Se un guasto mette in corto circuito la linea, la corrente può salire per qualche istante a ventimila ampere, e la forza, che cresce con il quadrato della corrente, diventa quattrocento volte maggiore, circa 800 newton per metro: abbastanza da piegare le sbarre e strapparle dai supporti. Le staffe sono calcolate per quella forza.

## La definizione dell'ampere {#ampere-unita}

La forza fra correnti ha avuto a lungo un ruolo speciale. Fino al 2019 l'ampere era definito proprio con essa: la corrente che, in due fili paralleli rettilinei infinitamente lunghi a un metro di distanza, produce una forza di $2\times10^{-7}$ newton per ogni metro di lunghezza. Con questa definizione $\mu_0$ valeva per costruzione esattamente $4\pi\times10^{-7}$ tesla per metro e per ampere. Dal 2019 l'ampere è definito fissando il valore della carica dell'elettrone, e $\mu_0$ è diventata una grandezza misurata, uguale al valore storico entro circa una parte su un miliardo. Le forze fra correnti restano importanti nei grandi magneti: negli avvolgimenti superconduttori del Large Hadron Collider, percorsi da circa dodicimila ampere, le spire tendono ad allargarsi sotto l'effetto delle proprie forze, e collari d'acciaio le tengono al loro posto.

## La legge di Ampère {#legge}

Tornati nella sala del solenoide, Sigrun presenta a Edoardo uno strumento che per i campi magnetici fa quello che la legge di Gauss fa per i campi elettrici. Si sceglie una linea chiusa qualsiasi e la si percorre sommando, tratto per tratto, la componente del campo lungo la linea per la lunghezza del tratto. Il risultato si chiama circuitazione, e per correnti stazionarie vale

$$\oint \vec B\cdot d\vec s = \mu_0 I_{\rm conc},$$

con $I_{\rm conc}$ corrente totale che attraversa una superficie delimitata dalla linea, contata positiva se ha il verso dato dalla mano destra rispetto al verso di percorrenza. Le correnti che passano fuori dalla linea contribuiscono con circuitazione nulla. La legge vale per ogni linea chiusa; diventa utile quando la simmetria permette di scegliere una linea lungo la quale il campo è tangente e costante.

## Il filo ritrovato {#filo}

Per un filo rettilineo la linea naturale è una circonferenza di raggio $r$ centrata sul filo. Per simmetria il campo è tangente alla circonferenza e ha lo stesso modulo in tutti i suoi punti, e la circuitazione vale $B\cdot2\pi r$. La legge di Ampère dà subito

$$B = \frac{\mu_0 I}{2\pi r},$$

lo stesso risultato che con la legge di Biot-Savart richiede un'integrazione. Sigrun propone poi a Edoardo un caso nuovo: il campo dentro una sbarra spessa, di raggio $a$, con la corrente distribuita uniformemente sulla sezione. Una circonferenza di raggio $r$ minore di $a$ abbraccia soltanto la frazione $r^2/a^2$ della corrente, e il campo vale

$$B = \frac{\mu_0 I r}{2\pi a^2}:$$

cresce linearmente dal centro, dove è nullo, fino alla superficie, e poi cala come $1/r$. Edoardo riconosce l'andamento della gravità dentro un pianeta uniforme, e Sigrun conferma che la ragione è la stessa: in entrambi i casi conta soltanto quello che sta dentro la superficie o la linea scelta.

## Il solenoide {#solenoide}

Un solenoide è un filo avvolto a elica in molte spire ravvicinate. All'interno i campi delle spire si sommano e producono un campo quasi uniforme, parallelo all'asse; all'esterno, lontano dalle estremità, si cancellano quasi del tutto. Per ricavare il campo interno Sigrun disegna un rettangolo con un lato lungo $h$ dentro il solenoide, parallelo all'asse, e il lato opposto fuori. Sul lato esterno il campo è quasi nullo, sui lati corti è perpendicolare al percorso, e soltanto il lato interno contribuisce, con $Bh$. Il rettangolo è attraversato da $nh$ spire, se $n$ è il numero di spire per metro, e la legge di Ampère dà

$$B = \mu_0 n I.$$

Il campo non dipende dal raggio del solenoide né dalla posizione all'interno, purché si stia lontani dalle estremità. Il solenoide della stazione ha mille spire su due metri, cioè 500 spire per metro. Per annullare il campo del pianeta servono circa {{ic|0}} milliampere, e con un decimo di ampere il campo vale circa 63 microtesla. Edoardo nota che, con una corrente così piccola, un errore dell'uno per cento sulla corrente dà un errore di mezzo microtesla, e Sigrun gli mostra il generatore di corrente di precisione che alimenta il tubo.

::: figura libro-solenoide
{"w":760,"h":290,"items":[{"t":"circle","p":[130,80,8],"c":"force4"},{"t":"circle","p":[130,80,2.5],"c":"ax"},{"t":"circle","p":[130,220,8],"c":"force2"},{"t":"line","p":[125,215,135,225],"c":"ax","w":2.4},{"t":"line","p":[125,225,135,215],"c":"ax","w":2.4},{"t":"circle","p":[155,80,8],"c":"force4"},{"t":"circle","p":[155,80,2.5],"c":"ax"},{"t":"circle","p":[155,220,8],"c":"force2"},{"t":"line","p":[150,215,160,225],"c":"ax","w":2.4},{"t":"line","p":[150,225,160,215],"c":"ax","w":2.4},{"t":"circle","p":[180,80,8],"c":"force4"},{"t":"circle","p":[180,80,2.5],"c":"ax"},{"t":"circle","p":[180,220,8],"c":"force2"},{"t":"line","p":[175,215,185,225],"c":"ax","w":2.4},{"t":"line","p":[175,225,185,215],"c":"ax","w":2.4},{"t":"circle","p":[205,80,8],"c":"force4"},{"t":"circle","p":[205,80,2.5],"c":"ax"},{"t":"circle","p":[205,220,8],"c":"force2"},{"t":"line","p":[200,215,210,225],"c":"ax","w":2.4},{"t":"line","p":[200,225,210,215],"c":"ax","w":2.4},{"t":"circle","p":[230,80,8],"c":"force4"},{"t":"circle","p":[230,80,2.5],"c":"ax"},{"t":"circle","p":[230,220,8],"c":"force2"},{"t":"line","p":[225,215,235,225],"c":"ax","w":2.4},{"t":"line","p":[225,225,235,215],"c":"ax","w":2.4},{"t":"circle","p":[255,80,8],"c":"force4"},{"t":"circle","p":[255,80,2.5],"c":"ax"},{"t":"circle","p":[255,220,8],"c":"force2"},{"t":"line","p":[250,215,260,225],"c":"ax","w":2.4},{"t":"line","p":[250,225,260,215],"c":"ax","w":2.4},{"t":"circle","p":[280,80,8],"c":"force4"},{"t":"circle","p":[280,80,2.5],"c":"ax"},{"t":"circle","p":[280,220,8],"c":"force2"},{"t":"line","p":[275,215,285,225],"c":"ax","w":2.4},{"t":"line","p":[275,225,285,215],"c":"ax","w":2.4},{"t":"circle","p":[305,80,8],"c":"force4"},{"t":"circle","p":[305,80,2.5],"c":"ax"},{"t":"circle","p":[305,220,8],"c":"force2"},{"t":"line","p":[300,215,310,225],"c":"ax","w":2.4},{"t":"line","p":[300,225,310,215],"c":"ax","w":2.4},{"t":"circle","p":[330,80,8],"c":"force4"},{"t":"circle","p":[330,80,2.5],"c":"ax"},{"t":"circle","p":[330,220,8],"c":"force2"},{"t":"line","p":[325,215,335,225],"c":"ax","w":2.4},{"t":"line","p":[325,225,335,215],"c":"ax","w":2.4},{"t":"circle","p":[355,80,8],"c":"force4"},{"t":"circle","p":[355,80,2.5],"c":"ax"},{"t":"circle","p":[355,220,8],"c":"force2"},{"t":"line","p":[350,215,360,225],"c":"ax","w":2.4},{"t":"line","p":[350,225,360,215],"c":"ax","w":2.4},{"t":"circle","p":[380,80,8],"c":"force4"},{"t":"circle","p":[380,80,2.5],"c":"ax"},{"t":"circle","p":[380,220,8],"c":"force2"},{"t":"line","p":[375,215,385,225],"c":"ax","w":2.4},{"t":"line","p":[375,225,385,215],"c":"ax","w":2.4},{"t":"circle","p":[405,80,8],"c":"force4"},{"t":"circle","p":[405,80,2.5],"c":"ax"},{"t":"circle","p":[405,220,8],"c":"force2"},{"t":"line","p":[400,215,410,225],"c":"ax","w":2.4},{"t":"line","p":[400,225,410,215],"c":"ax","w":2.4},{"t":"circle","p":[430,80,8],"c":"force4"},{"t":"circle","p":[430,80,2.5],"c":"ax"},{"t":"circle","p":[430,220,8],"c":"force2"},{"t":"line","p":[425,215,435,225],"c":"ax","w":2.4},{"t":"line","p":[425,225,435,215],"c":"ax","w":2.4},{"t":"circle","p":[455,80,8],"c":"force4"},{"t":"circle","p":[455,80,2.5],"c":"ax"},{"t":"circle","p":[455,220,8],"c":"force2"},{"t":"line","p":[450,215,460,225],"c":"ax","w":2.4},{"t":"line","p":[450,225,460,215],"c":"ax","w":2.4},{"t":"circle","p":[480,80,8],"c":"force4"},{"t":"circle","p":[480,80,2.5],"c":"ax"},{"t":"circle","p":[480,220,8],"c":"force2"},{"t":"line","p":[475,215,485,225],"c":"ax","w":2.4},{"t":"line","p":[475,225,485,215],"c":"ax","w":2.4},{"t":"circle","p":[505,80,8],"c":"force4"},{"t":"circle","p":[505,80,2.5],"c":"ax"},{"t":"circle","p":[505,220,8],"c":"force2"},{"t":"line","p":[500,215,510,225],"c":"ax","w":2.4},{"t":"line","p":[500,225,510,215],"c":"ax","w":2.4},{"t":"circle","p":[530,80,8],"c":"force4"},{"t":"circle","p":[530,80,2.5],"c":"ax"},{"t":"circle","p":[530,220,8],"c":"force2"},{"t":"line","p":[525,215,535,225],"c":"ax","w":2.4},{"t":"line","p":[525,225,535,215],"c":"ax","w":2.4},{"t":"circle","p":[555,80,8],"c":"force4"},{"t":"circle","p":[555,80,2.5],"c":"ax"},{"t":"circle","p":[555,220,8],"c":"force2"},{"t":"line","p":[550,215,560,225],"c":"ax","w":2.4},{"t":"line","p":[550,225,560,215],"c":"ax","w":2.4},{"t":"circle","p":[580,80,8],"c":"force4"},{"t":"circle","p":[580,80,2.5],"c":"ax"},{"t":"circle","p":[580,220,8],"c":"force2"},{"t":"line","p":[575,215,585,225],"c":"ax","w":2.4},{"t":"line","p":[575,225,585,215],"c":"ax","w":2.4},{"t":"circle","p":[605,80,8],"c":"force4"},{"t":"circle","p":[605,80,2.5],"c":"ax"},{"t":"circle","p":[605,220,8],"c":"force2"},{"t":"line","p":[600,215,610,225],"c":"ax","w":2.4},{"t":"line","p":[600,225,610,215],"c":"ax","w":2.4},{"t":"circle","p":[630,80,8],"c":"force4"},{"t":"circle","p":[630,80,2.5],"c":"ax"},{"t":"circle","p":[630,220,8],"c":"force2"},{"t":"line","p":[625,215,635,225],"c":"ax","w":2.4},{"t":"line","p":[625,225,635,215],"c":"ax","w":2.4},{"t":"arrow","p":[120,115,650,115],"c":"force","w":1.8,"head":8},{"t":"arrow","p":[120,140,650,140],"c":"force","w":1.8,"head":8},{"t":"arrow","p":[120,165,650,165],"c":"force","w":1.8,"head":8},{"t":"arrow","p":[120,190,650,190],"c":"force","w":1.8,"head":8},{"t":"poly","pts":[[300,150],[450,150],[450,260],[300,260]],"close":true,"c":"accent","w":1.8,"dash":true},{"t":"text","p":[375,278],"s":"percorso amperiano, lato h","c":"accent","size":10},{"t":"text","p":[660,158],"s":"B = μ₀nI","c":"force","size":12,"a":"start"},{"t":"text","p":[110,84],"s":"I uscente","c":"force4","size":10,"a":"end"},{"t":"text","p":[110,224],"s":"I entrante","c":"force2","size":10,"a":"end"}]}
---
Solenoide in sezione. Le correnti escono dal foglio nelle spire in alto ed entrano in quelle in basso; il campo interno è uniforme e parallelo all'asse, quello esterno quasi nullo. Il percorso amperiano rettangolare tratteggiato ha un lato di lunghezza $h$ all'interno e abbraccia $nh$ spire.
:::

## Il tubo è corto {#corto}

Edoardo misura con il magnetometro di riferimento il campo al centro del solenoide con un decimo di ampere e trova circa 60 microtesla, un poco meno dei 63 previsti. Sigrun gli spiega la differenza. La formula $\mu_0 nI$ vale per un solenoide infinitamente lungo; per un solenoide di lunghezza $L$ e diametro $D$ il campo al centro vale

$$B = \mu_0 nI\,\frac{L}{\sqrt{L^2 + D^2}},$$

e con due metri di lunghezza e sessanta centimetri di diametro il fattore vale circa 0,96. Alle estremità il campo scende alla metà del valore centrale, perché manca la metà delle spire da una parte. Per questo il magnetometro va collaudato nella regione centrale del tubo, dove il campo resta uniforme entro pochi millesimi, e la corrente per annullare il pianeta va regolata con la misura, senza fidarsi soltanto del calcolo.

## Il cavo che non disturba {#coassiale}

Il magnetometro è collegato all'elettronica con un cavo coassiale: un conduttore centrale circondato da un tubo metallico, che riporta indietro la stessa corrente. Sigrun chiede a Edoardo quale campo produce il cavo fuori dal tubo. Una circonferenza attorno al cavo abbraccia la corrente di andata e quella di ritorno, uguali e opposte, e la circuitazione è nulla; per simmetria il campo è nullo in ogni punto della circonferenza. Il campo esterno del cavo coassiale è quindi nullo, e il magnetometro può stare a pochi centimetri da esso.

## Il toroide {#toroide}

Se si piega il solenoide fino a chiuderlo su se stesso, a forma di ciambella, si ottiene un **toroide**. Una circonferenza di raggio $r$ dentro la ciambella abbraccia tutte le $N$ spire, e la legge di Ampère dà

$$B = \frac{\mu_0 N I}{2\pi r}.$$

Fuori dalla ciambella le circonferenze abbracciano correnti che entrano ed escono in egual numero, e il campo è nullo. Il toroide confina il campo al suo interno, ed è il motivo per cui i nuclei dei trasformatori di precisione e dei sensori di corrente hanno spesso forma di anello. I reattori sperimentali a fusione di tipo tokamak, come ITER, in costruzione in Francia, usano grandi bobine disposte a toroide per produrre un campo di alcuni tesla che tiene il plasma lontano dalle pareti.

## Riassunto {#riassunto}

Due conduttori paralleli percorsi da correnti si esercitano la forza $\mu_0 I_1 I_2 L/(2\pi d)$, attrattiva per correnti concordi e repulsiva per correnti opposte; fino al 2019 definiva l'ampere. La legge di Ampère, $\oint\vec B\cdot d\vec s = \mu_0 I_{\rm conc}$, vale per ogni linea chiusa e, con la simmetria, dà il campo di un filo, $\mu_0 I/(2\pi r)$, il campo dentro una sbarra, che cresce linearmente dal centro, il campo uniforme di un solenoide, $\mu_0 nI$, e il campo confinato di un toroide, $\mu_0 NI/(2\pi r)$.

## Domande di controllo {#controllo}

::: esercizio Le sbarre del quadro [base]
Due sbarre distanti 10 cm portano 1000 A in versi opposti. Quale forza si esercitano per metro di lunghezza, e in quale verso?
>>> soluzione
$F/L = \mu_0 I^2/(2\pi d) = 2\times10^{-7}\times10^{6}/0{,}10 = 2{,}0$ N/m, repulsiva perché le correnti sono opposte.
:::

::: esercizio Il campo della sbarra [medio]
Una sbarra cilindrica di 1,0 cm di raggio porta 1000 A distribuiti uniformemente. Quanto vale il campo a 0,5 cm dall'asse, sulla superficie e a 5,0 cm?
>>> soluzione
A 0,5 cm $B = \mu_0 Ir/(2\pi a^2) = 2\times10^{-7}\times1000\times0{,}005/10^{-4} = 1{,}0\times10^{-2}$ T; sulla superficie $2\times10^{-7}\times1000/0{,}010 = 2{,}0\times10^{-2}$ T; a 5,0 cm $4{,}0\times10^{-3}$ T.
:::

::: esercizio Il campo nullo nel tubo [avanzato]
Il campo del pianeta, 51 µT, è inclinato di 59° sull'orizzonte. Se per errore il solenoide resta orizzontale, allineato con la componente orizzontale del campo, quale campo resta al centro con la corrente regolata per annullare quella componente?
>>> soluzione
La componente orizzontale vale $51\cos59° \approx 26$ µT e viene annullata; resta la componente verticale, perpendicolare all'asse, $51\sin59° \approx 44$ µT, che il solenoide non tocca.
:::
