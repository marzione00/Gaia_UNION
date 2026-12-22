---
id: m01
titolo: La spinta dei fluidi
sottotitolo: Capitolo di campo sulla spinta di Archimede, dal sasso appeso a un dinamometro nella vasca di raffreddamento della colonia alla differenza di pressione fra le facce di un cubo immerso, dal peso apparente alle tre sorti di un corpo in un fluido, fino all'aria che spinge anch'essa e al gas vulcanico che scorre nelle conche come acqua
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: spinta di Archimede; volume spostato; origine della spinta dalla pressione; peso apparente; galleggiamento; galleggiamento nei gas
fonti: Libro della galassia, capitolo «Galleggiamento e Archimede», paragrafi «Spinta di Archimede e peso efficace», «Da dove viene la spinta» e «Galleggiare: la frazione immersa»; Archimede, Sui galleggianti, libro primo
c-ws: 2*g
c-vs: 2/2700*1e6
c-fs: 968*g*2/2700
c-as: 2*g-968*g*2/2700
c-dp: 968*g*0.1
c-fc: 968*g*0.1*0.01
c-pt: 968*g*1/1000
c-pb: 968*g*1.1/1000
c-wp: 70*g
c-ap: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*0.07*g
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-rc: pPa*0.044/(8.314*T)
c-fe: 968*9.81*2/2700
---
## Un sasso nella vasca {#vasca}

Sotto la piattaforma su piloni dove sorge {{colonia}} c'è una grande vasca d'acqua, larga come un campo da gioco, che raccoglie l'acqua di raffreddamento della centrale geotermica. L'acqua vi arriva calda e vi resta calda, alla temperatura dell'aria del pianeta, {{Tc|0}} gradi, a pochi gradi dall'ebollizione: sotto la pressione dell'aria locale, {{pBar|2}} bar, l'acqua bolle a circa 93 gradi. Tamar Ben-David vi conduce il suo primo esperimento con la spinta dei fluidi, protetta dalla tuta refrigerata, con un dinamometro a molla, un filo e un sasso di basalto.

Appeso al dinamometro in aria, il sasso, che ha una massa di 2 kg, tira la molla con il suo peso, circa {{ws|1}} newton: la gravità del pianeta, {{g|2}} m/s², è maggiore di quella terrestre. Poi Tamar abbassa lentamente il sasso nell'acqua. Mentre il sasso entra, la lettura del dinamometro cala; quando il sasso è tutto immerso, il dinamometro segna circa {{as|1}} newton, e la lettura resta la stessa anche se Tamar lo abbassa di un altro metro. L'acqua spinge il sasso verso l'alto con una forza di circa {{fs|1}} newton.

Tamar annota tre fatti. La spinta compare quando il sasso entra nell'acqua e cresce finché vi entra; una volta immerso del tutto, la spinta resta la stessa a qualunque profondità; il sasso, pur spinto verso l'alto, affonda lo stesso, perché la spinta è minore del suo peso.

## Da dove viene la spinta {#origine}

La spinta è una conseguenza della legge di Stevino: in un fluido la pressione cresce con la profondità. Un corpo immerso riceve dal fluido forze di pressione su tutta la sua superficie, perpendicolari a ogni elemento della superficie; le forze sulla parte bassa del corpo, più profonda, sono più intense di quelle sulla parte alta, e la loro somma ha una componente verso l'alto.

Per vederlo nel caso più semplice, Tamar immagina un cubo di lato $a$ immerso con le facce orizzontali. Sulle facce laterali le forze di pressione si annullano a due a due: alla stessa profondità, le pressioni sulle facce opposte sono uguali e le forze opposte. Sulla faccia superiore, a profondità $h$, l'acqua spinge verso il basso con la forza $p(h)\,a^2$; sulla faccia inferiore, a profondità $h + a$, spinge verso l'alto con la forza $p(h + a)\,a^2$. Per la legge di Stevino, $p(h+a) - p(h) = \rho g a$, e la forza risultante, verso l'alto, vale

$$F_A = \rho g a \cdot a^2 = \rho g V.$$

Per un cubo di 10 centimetri nell'acqua della vasca, la differenza di pressione fra le due facce vale circa {{dp|0}} pascal, e la spinta circa {{fc|1}} newton. La pressione sulle due facce, a un metro di profondità, è di circa {{pt|1}} e {{pb|1}} kilopascal sopra quella dell'aria; conta soltanto la loro differenza, che dipende dal lato del cubo e dalla densità dell'acqua, e resta la stessa a qualunque profondità. Il ragionamento spiega il secondo fatto annotato da Tamar.

Il prodotto $\rho V$ è la massa dell'acqua che occuperebbe il volume del cubo, e $\rho g V$ il suo peso. Si arriva così all'enunciato attribuito ad [Archimede](unit:physics-15#s-2-7-2): un corpo immerso in un fluido riceve una spinta verso l'alto uguale al peso del fluido spostato.

::: figura libro-cubo-immerso
{"w":520,"h":330,"items":[
{"t":"rect","p":[40,60,440,255],"c":"muted","r":0},
{"t":"line","p":[40,60,480,60],"c":"force2","w":2.2},
{"t":"text","p":[470,50],"s":"superficie libera","c":"force2","size":12,"a":"end"},
{"t":"rect","p":[200,120,120,120],"c":"body"},
{"t":"arrow","p":[260,72,260,117],"c":"force","w":2.4,"s":"F","sub":"1","off":[22,-10]},
{"t":"arrow","p":[260,305,260,243],"c":"force","w":3.4,"s":"F","sub":"2","off":[24,30]},
{"t":"arrow","p":[150,180,197,180],"c":"muted","w":1.8},
{"t":"arrow","p":[370,180,323,180],"c":"muted","w":1.8},
{"t":"line","p":[100,120,198,120],"c":"muted","dash":true,"w":1},
{"t":"line","p":[60,240,198,240],"c":"muted","dash":true,"w":1},
{"t":"arrow","p":[110,62,110,118],"c":"ax","w":1.4,"head":7},
{"t":"text","p":[96,96],"s":"h","c":"ax","size":15,"a":"end","i":true},
{"t":"arrow","p":[70,62,70,238],"c":"ax","w":1.4,"head":7},
{"t":"text","p":[56,160],"s":"h + L","c":"ax","size":14,"a":"end","i":true},
{"t":"text","p":[260,186],"s":"L","c":"ax","size":15,"i":true}
]}
---
Forze di pressione su un cubo immerso. Le forze laterali si annullano; la forza $F_2$ sulla faccia inferiore supera la forza $F_1$ sulla faccia superiore di $\rho_f g L^3$, il peso del fluido spostato.
:::

## L'acqua fantasma {#fantasma}

Per un corpo di forma qualunque il calcolo diretto delle forze di pressione è difficile, ma un ragionamento elegante rende il risultato evidente. Si immagina di togliere il sasso e di riempire il suo posto con acqua, una porzione d'acqua con la stessa forma del sasso. Quella porzione d'acqua sta ferma, in equilibrio in mezzo al resto: l'acqua circostante la sostiene con una forza verso l'alto esattamente uguale al suo peso. Ma l'acqua circostante ignora che cosa ci sia dentro la cavità, e preme sulla superficie della porzione con le stesse pressioni con cui premerebbe sul sasso. La spinta sul sasso è quindi uguale al peso dell'acqua che il sasso ha preso il posto di occupare.

Il ragionamento mostra che la spinta dipende soltanto dal volume immerso e dalla densità del fluido. È indifferente il materiale del corpo: un sasso, un blocco di ferro e una bottiglia d'acqua dello stesso volume, immersi del tutto, ricevono la stessa spinta. È indifferente la forma: un corpo piatto e uno affusolato dello stesso volume ricevono la stessa spinta. Per la spinta, conta soltanto quanta acqua il corpo sposta.

## Peso e peso apparente {#apparente}

La lettura del dinamometro con il sasso immerso è il peso apparente del sasso, la differenza fra il peso e la spinta:

$$P_\text{app} = mg - \rho_f g V.$$

Il volume del sasso si ricava proprio da questa differenza. La spinta misurata da Tamar, {{fs|1}} newton, divisa per $\rho_f g$, dà un volume di circa {{vs|0}} centimetri cubi; la massa, due chilogrammi, divisa per il volume, dà la densità del basalto, circa 2700 kg/m³. È il metodo della bilancia idrostatica, con cui la vulcanologa della stazione misura la densità di ogni roccia che raccoglie.

Il peso apparente è una sensazione familiare per chi si immerge: un corpo nell'acqua sembra più leggero. Tamar nota che il fenomeno ha la stessa intensità relativa sul pianeta e sulla Terra. Sulla Terra il sasso peserebbe meno, e anche la spinta sarebbe minore, circa {{fe|1}} newton, perché la gravità entra sia nel peso sia nella spinta. Il rapporto fra spinta e peso, uguale al rapporto fra la densità del fluido e quella del corpo, è indipendente dalla gravità.

## Tre sorti {#sorti}

Il confronto fra il peso del corpo e la spinta che riceverebbe se fosse del tutto immerso decide la sua sorte, e dipende soltanto dal confronto fra le densità. Se il corpo è più denso del fluido, la spinta massima è minore del peso, e il corpo affonda, come il sasso. Se è meno denso, la spinta supera il peso prima che il corpo sia del tutto immerso, e il corpo galleggia, con una parte fuori dal fluido. Se le densità sono uguali, il corpo resta sospeso dove lo si lascia, in equilibrio a qualunque profondità.

Quest'ultimo caso è raro per i corpi rigidi, ma frequente per gli esseri viventi e per i veicoli che regolano la propria densità: i pesci con la vescica natatoria, i sommergibili con le casse di zavorra, i palloni sonda della stazione. Per un corpo che galleggia in superficie, la parte immersa si regola da sola: il corpo affonda finché il peso dell'acqua spostata uguaglia il suo peso.

La vasca della colonia offre un dettaglio che Tamar non si aspettava. L'acqua a {{Tc|0}} gradi ha una densità di circa 968 kg/m³, più del tre per cento in meno dell'acqua fredda. Un corpo che sull'acqua fredda galleggerebbe appena, sulla vasca calda affonda; le barchette di Tamar, tarate sull'acqua di un rubinetto freddo, nella vasca si immergono di più.

## Anche l'aria spinge {#aria}

Il principio vale per tutti i fluidi, e quindi anche per l'aria. Ogni corpo nell'aria riceve una spinta uguale al peso dell'aria spostata. Per un corpo denso è una correzione minima: una persona di 70 kg, con un volume di circa 70 litri, pesa sul pianeta circa {{wp|0}} newton, e riceve dall'aria, densa appena {{ra|2}} kg/m³, una spinta di circa {{ap|2}} newton, meno di un millesimo del peso. Le bilance di precisione, però, ne tengono conto, perché la spinta dell'aria su un campione e sui pesi di riferimento è diversa se i loro volumi sono diversi.

Per i corpi leggeri la spinta dell'aria diventa decisiva. Un palloncino gonfiato con un gas più leggero dell'aria sale, perché la spinta supera il peso del gas e dell'involucro; i palloni sonda e i dirigibili da carico della colonia volano per la stessa ragione per cui un pezzo di legno galleggia.

## Il gas che scorre come acqua {#gas}

Il principio funziona anche al contrario. Un gas più denso dell'aria circostante affonda nell'aria, come un sasso nell'acqua, e si raccoglie in basso. L'anidride carbonica, con una massa molare di 44 grammi per mole contro i circa 29 dell'aria del pianeta, alla temperatura del suolo ha una densità di circa {{rc|2}} kg/m³, una volta e mezza quella dell'aria. Le fumarole dei vulcani ne emettono grandi quantità, e nelle notti senza vento il gas scorre lungo i pendii e si raccoglie nelle conche, come l'acqua di un ruscello, formando laghi invisibili in cui un animale o una persona senza respiratore possono soffocare. Per questo le case di {{colonia}} stanno su piloni, alcuni metri sopra il suolo, e i sensori di anidride carbonica suonano l'allarme nelle cantine e nei sottopassi.

## Riassunto {#riassunto}

Un corpo immerso in un fluido riceve una spinta verso l'alto uguale al peso del fluido spostato, $F_A = \rho_f g V$. La spinta nasce dalla differenza fra le pressioni sulle parti basse e alte del corpo, e dipende soltanto dal volume immerso e dalla densità del fluido, indipendentemente dal materiale, dalla forma e dalla profondità. Il peso apparente di un corpo immerso è la differenza fra il peso e la spinta, e permette di misurare il volume e la densità di un oggetto. Un corpo affonda, galleggia o resta sospeso secondo che la sua densità sia maggiore, minore o uguale a quella del fluido, e il risultato non dipende dalla gravità. Il principio vale anche per i gas: i corpi leggeri volano nell'aria, e i gas densi scorrono e ristagnano in basso.

## Domande di controllo {#controllo}

::: esercizio Il blocco di ferro e la bottiglia [base]
Un blocco di ferro e una bottiglia piena d'acqua hanno lo stesso volume, un litro, e sono immersi del tutto nella vasca. Quale riceve la spinta maggiore?
>>> soluzione
La stessa: la spinta dipende soltanto dal volume immerso e dalla densità del fluido, $968 \times {{g|2}} \times 10^{-3} \approx 11{,}3$ N per entrambi.
:::

::: esercizio Il peso apparente [base]
Un oggetto di 5 kg e densità 2500 kg/m³ viene appeso a un dinamometro e immerso nella vasca della colonia. Che cosa segna il dinamometro?
>>> soluzione
Il volume è di 2 litri, la spinta $968 \times {{g|2}} \times 0{,}002 \approx 23$ N, il peso $5 \times {{g|2}} \approx 59$ N: il dinamometro segna circa 36 N.
:::

::: esercizio La gravità che si semplifica [medio]
Perché un pezzo di legno galleggia sull'acqua con la stessa frazione immersa sul pianeta e sulla Terra, nonostante la gravità sia diversa?
>>> soluzione
All'equilibrio il peso del legno, $\rho_\text{legno} V g$, è uguale alla spinta, $\rho_\text{acqua} V_\text{imm} g$. La gravità compare in entrambi i membri e si semplifica: $V_\text{imm}/V = \rho_\text{legno}/\rho_\text{acqua}$.
:::

::: esercizio Il lago di gas [medio]
Una conca si riempie di anidride carbonica fino a un metro dal fondo. Un palloncino gonfiato con aria del pianeta, lasciato cadere dall'alto, dove si ferma?
>>> soluzione
Sulla superficie del lago di gas: il palloncino, pieno d'aria, è meno denso dell'anidride carbonica e vi galleggia, come una palla sull'acqua, se il peso dell'involucro è piccolo.
:::
