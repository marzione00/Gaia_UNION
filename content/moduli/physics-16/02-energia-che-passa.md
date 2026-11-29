---
id: m02
titolo: Energia che passa di mano
sottotitolo: Velocità, energia cinetica ed energia elastica lungo un ciclo
tipo: capitolo
livello: applica
minuti: 35
luogo: sito:miniera, sito:avamposto
concetti: velocità e accelerazione nel moto armonico; energia cinetica e potenziale elastica; conservazione dell'energia e ritratto di fase; moto armonico e moto circolare uniforme; limiti del modello ideale (grandi ampiezze, attrito)
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezione 5.4; H. D. Young, R. A. Freedman, University Physics, capitolo sulle oscillazioni (edizioni recenti)
c-mc: 400
c-kc: 2.5e5
c-wc: sqrt(kc/mc)
c-Pc: 2*pi/wc
c-fc: 1/Pc
c-dc: mc*g/kc
c-dcE: mc*g0/kc
c-Ac: 0.012
c-Ec: 0.5*kc*Ac^2
c-vc: wc*Ac
c-ac: wc^2*Ac
c-acg: ac/g
c-ms: 0.8
c-ks: 180
c-As: 0.04
c-Es: 0.5*ks*As^2
c-vs: sqrt(2*Es/ms)
c-ws: sqrt(ks/ms)
c-ls: ms*g/ks
c-lsE: ms*g0/ks
c-xh: As/2
c-vh: ws*sqrt(As^2-xh^2)
c-xq: As/sqrt(2)
c-mp: 0.5
c-vp: 4
c-Mb: 60
c-Sb: 0.25
c-kb: 1000*g*Sb
c-u: mp*vp/(Mb+mp)
c-Ki: 0.5*mp*vp^2
c-Kf: 0.5*(Mb+mp)*u^2
c-Ab: u*sqrt((Mb+mp)/kb)
c-Lp: 2
c-th: 0.15
c-Ep: 0.5*Mb*g*Lp*th^2
c-EpE: 0.5*Mb*g0*Lp*th^2
c-vpend: th*sqrt(g*Lp)
c-Pc2: 2*pi*sqrt(2*mc/kc)
---
## La gabbia della miniera {#gabbia}

Nella miniera della zona i minatori scendono nei pozzi dentro una gabbia d'acciaio appesa a un cavo. Quando la gabbia si ferma di colpo all'arrivo, per qualche istante saltella su e giù, mentre il cavo si allunga e si accorcia di pochi millimetri. I minatori dicono che «il cavo respira». Il fenomeno è innocuo, ma la squadra che ha progettato l'impianto ha dovuto calcolarlo con cura, perché un cavo che vibra troppo si consuma in fretta e una gabbia che rimbalza mette a disagio chi è dentro.

Il primo capitolo di campo di questo pianeta ha descritto il moto armonico attraverso le forze. Questo capitolo lo descrive attraverso l'energia. Il punto di vista energetico ha due vantaggi. Permette di rispondere a molte domande, come la velocità in un certo punto o l'ampiezza dopo un urto, senza conoscere la legge oraria. E spiega in modo naturale perché le oscillazioni reali si spengono: l'energia del moto non scompare, passa all'ambiente.

## Velocità e accelerazione lungo il ciclo {#velocita}

Nel moto armonico la posizione è $x(t) = A\cos(\omega t + \varphi)$. La velocità è la rapidità con cui cambia la posizione, e l'accelerazione la rapidità con cui cambia la velocità. Il collegamento con il moto circolare uniforme, introdotto nel primo capitolo, permette di scriverle senza calcoli. Un punto che gira su una circonferenza di raggio $A$ con velocità angolare $\omega$ ha una velocità di modulo $\omega A$, tangente alla circonferenza, e un'accelerazione di modulo $\omega^2 A$, diretta verso il centro. Proiettando questi due vettori sul diametro si ottiene

$$v(t) = -\omega A \sin(\omega t + \varphi), \qquad a(t) = -\omega^2 A \cos(\omega t + \varphi) = -\omega^2 x(t).$$

Le tre funzioni hanno la stessa forma e lo stesso periodo, ma sono sfasate. La velocità raggiunge il massimo, $v_{\max} = \omega A$, un quarto di periodo dopo che la posizione ha toccato un estremo, cioè quando il corpo passa per l'equilibrio. L'accelerazione è sempre in opposizione di fase con la posizione: massima e positiva quando il corpo è nel punto più basso, massima e negativa nel punto più alto.

Per la gabbia della miniera, di massa $m = {{mc}}\un{kg}$ appesa a un cavo che si comporta come una molla di costante $k = {{kc}}\un{N/m}$, la pulsazione è $\omega = \sqrt{k/m} = {{wc|1}}\un{rad/s}$ e il periodo {{Pc|3}} s: circa {{fc|1}} rimbalzi al secondo, il «respiro» che sentono i minatori. Se dopo la frenata la gabbia oscilla con ampiezza di {{Ac|3}} m, poco più di un centimetro, la velocità massima è $\omega A = {{vc|2}}\un{m/s}$ e l'accelerazione massima $\omega^2 A = {{ac|1}}\un{m/s^2}$, circa {{acg|1}} volte la gravità del pianeta. È un'accelerazione che si avverte nelle gambe, e il progetto la tiene sotto controllo scegliendo cavo e freno.

## Il lavoro della molla e l'energia potenziale elastica {#potenziale}

Per allungare una molla occorre compiere lavoro, perché la molla oppone una forza che cresce con l'allungamento. Il lavoro si calcola come l'area sotto il grafico della forza in funzione dello spostamento. Per la legge di Hooke il grafico di $kx$ è una retta che parte dall'origine, e l'area fino allo spostamento $x$ è quella di un triangolo di base $x$ e altezza $kx$:

$$U(x) = \tfrac12\,k\,x^2 .$$

Questa è l'energia potenziale elastica, l'energia immagazzinata nella deformazione. Dipende dal quadrato dello spostamento, quindi è la stessa per un allungamento e per una compressione uguali, e quadruplica se lo spostamento raddoppia. È positiva in ogni punto tranne nell'equilibrio, dove vale zero: l'equilibrio stabile è il punto più basso di una «valle» di energia potenziale a forma di parabola.

::: definizione Energia potenziale elastica
L'energia potenziale di un sistema con forza di richiamo $F = -kx$ è $U = \frac12 k x^2$, misurata a partire dalla posizione di equilibrio. È il lavoro necessario per portare il sistema dall'equilibrio allo spostamento $x$.
:::

C'è un punto delicato per la gabbia, che è appesa e quindi subisce anche la gravità. Il peso tira il cavo e lo allunga già prima di ogni oscillazione: all'equilibrio l'allungamento statico è $mg/k = {{dc|4}}\un{m}$ su {{pianeta}}, contro {{dcE|4}} m sulla Terra. Si potrebbe temere che l'energia del moto debba contenere un termine gravitazionale in più. Il calcolo mostra che, misurando lo spostamento $x$ a partire dalla nuova posizione di equilibrio, la somma dell'energia elastica del cavo e dell'energia potenziale gravitazionale della gabbia vale $\frac12 k x^2$ più una costante. Il termine lineare dovuto al peso si cancella con quello dovuto all'allungamento statico. Per le oscillazioni conta quindi soltanto $\frac12 k x^2$, e la gravità del pianeta interviene solo nel fissare dove sta l'equilibrio.

::: approfondimento Il conto della cancellazione
Sia $y$ l'allungamento totale del cavo e $y_0 = mg/k$ quello statico. Con $y = y_0 + x$ l'energia elastica è $\frac12 k (y_0 + x)^2 = \frac12 k y_0^2 + k y_0 x + \frac12 k x^2$. L'energia gravitazionale della gabbia, che scende di $x$, cambia di $-mgx = -k y_0 x$. Sommando, i termini lineari si annullano e resta $\frac12 k y_0^2 + \frac12 k x^2$, una costante più l'energia di una molla orizzontale.
:::

## Energia cinetica ed energia totale {#totale}

Un corpo di massa $m$ che si muove con velocità $v$ possiede energia cinetica $K = \frac12 m v^2$. In un oscillatore senza attrito l'unica forza che compie lavoro è quella di richiamo, che è conservativa, e quindi la somma

$$E = K + U = \tfrac12 m v^2 + \tfrac12 k x^2$$

resta costante durante il moto. Nei punti di inversione la velocità è nulla e tutta l'energia è potenziale: $E = \frac12 k A^2$. Nell'equilibrio lo spostamento è nullo e tutta l'energia è cinetica: $E = \frac12 m v_{\max}^2$. Uguagliando le due espressioni si ritrova $v_{\max} = A\sqrt{k/m} = \omega A$, lo stesso risultato ottenuto con la proiezione del moto circolare.

::: legge Energia dell'oscillatore armonico
In assenza di attrito l'energia meccanica dell'oscillatore resta costante e vale $E = \frac12 k A^2$: dipende dal quadrato dell'ampiezza e dalla costante elastica, mentre la massa è ininfluente.
:::

L'indipendenza dalla massa può sorprendere. Si spiega osservando che l'energia è fissata dalla deformazione iniziale: per allungare di $A$ una molla di costante $k$ serve sempre lo stesso lavoro, chiunque sia appeso. Una massa maggiore riceverà quella stessa energia muovendosi più lentamente. Per la gabbia della miniera, con $A = {{Ac|3}}\un{m}$, l'energia del rimbalzo è $\frac12 k A^2 = {{Ec}}\un{J}$, poca cosa rispetto all'energia della discesa, ma sufficiente a far vibrare il cavo per molti cicli.

## Lo scambio dentro un ciclo {#scambio}

Seguire l'energia lungo un ciclo aiuta a visualizzare il moto. Si prenda un sensore di massa $m = {{ms|1}}\un{kg}$ montato su una molla di costante $k = {{ks}}\un{N/m}$, del tipo usato negli anemometri della stazione meteorologica, e lo si sposti di $A = {{As|2}}\un{m}$ dall'equilibrio. L'energia totale è $\frac12 k A^2 = {{Es|3}}\un{J}$ e la pulsazione $\omega = {{ws}}\un{rad/s}$.

| Posizione | Energia potenziale | Energia cinetica | Velocità |
|---|---|---|---|
| $x = A$ | $E$ | $0$ | $0$ |
| $x = A/2$ | $E/4$ | $3E/4$ | $\frac{\sqrt3}{2}\,\omega A$ |
| $x = 0$ | $0$ | $E$ | $\omega A$ |
| $x = -A/2$ | $E/4$ | $3E/4$ | $\frac{\sqrt3}{2}\,\omega A$ |
| $x = -A$ | $E$ | $0$ | $0$ |

La tabella contiene un fatto poco intuitivo: a metà strada fra l'estremo e l'equilibrio il corpo possiede già tre quarti dell'energia cinetica massima e l'87% della velocità massima. Con i numeri del sensore, a $x = {{xh|2}}\un{m}$ la velocità è ${{vh|3}}\un{m/s}$ contro una velocità massima di ${{vs|2}}\un{m/s}$. Il corpo trascorre poco tempo vicino al centro, dove è veloce, e molto tempo vicino agli estremi, dove rallenta e inverte. Per questo una fotografia scattata in un istante a caso coglie più spesso il corpo vicino agli estremi che al centro.

Dall'uguaglianza fra energia totale e somma delle due energie si ricava anche la velocità in funzione della posizione, una relazione utile quando interessa la velocità con cui il corpo passa in un punto e il momento del passaggio è indifferente:

$$v(x) = \pm\,\omega\sqrt{A^2 - x^2}.$$

Il doppio segno ricorda che per ogni posizione il corpo passa due volte in un ciclo, una all'andata e una al ritorno.

Le due energie, considerate separatamente, oscillano nel tempo con frequenza doppia rispetto alla posizione: l'energia potenziale tocca il massimo in entrambi gli estremi, cioè due volte per ciclo. Il loro valore medio su un ciclo è lo stesso, $E/2$ ciascuna. È un risultato che si ritrova nella teoria dei gas e del calore, dove ogni modo di vibrazione di una molecola porta in media metà della sua energia come cinetica e metà come potenziale.

## Il ritratto di fase {#fase}

Un modo compatto di rappresentare l'oscillatore è disegnare, invece di posizione e velocità in funzione del tempo, la velocità in funzione della posizione. Ogni istante del moto diventa un punto del piano $(x, v)$, e il moto intero una curva, che si chiama ritratto di fase. Dalla conservazione dell'energia,

$$\frac{x^2}{A^2} + \frac{v^2}{(\omega A)^2} = 1,$$

che è l'equazione di un'ellisse con semiassi $A$ e $\omega A$. Il punto rappresentativo percorre l'ellisse in senso orario, impiegando un periodo per un giro completo. Oscillazioni con energia maggiore corrispondono a ellissi più grandi, tutte con la stessa forma: il ritratto di fase dell'oscillatore armonico è una famiglia di ellissi concentriche.

::: figura fase
{"w":420,"h":250,"items":[{"t":"axes","o":[210,125],"x":[190,"x"],"y":[110,"v"],"sx":1,"sy":1},{"t":"line","p":[30,125,210,125],"c":"ax"},{"t":"line","p":[210,235,210,125],"c":"ax"},{"t":"poly","pts":[[350,125],[343,153],[324,177],[294,196],[257,208],[210,212],[163,208],[126,196],[96,177],[77,153],[70,125],[77,97],[96,73],[126,54],[163,42],[210,38],[257,42],[294,54],[324,73],[343,97],[350,125]],"c":"force"},{"t":"poly","pts":[[280,125],[276,139],[267,151],[252,160],[233,166],[210,168],[187,166],[168,160],[153,151],[144,139],[140,125],[144,111],[153,99],[168,90],[187,84],[210,82],[233,84],[252,90],[267,99],[276,111],[280,125]],"c":"force2"},{"t":"text","p":[352,112],"s":"A","a":"start"},{"t":"text","p":[218,32],"s":"ωA","a":"start"}]}
---
Ritratto di fase dell'oscillatore armonico: ogni ellisse corrisponde a un'energia; l'ellisse interna ha ampiezza metà e un quarto dell'energia di quella esterna.
:::

Il ritratto di fase diventa prezioso quando il modello si complica. Un oscillatore con attrito perde energia a ogni ciclo e la sua curva resta aperta, avvolgendosi a spirale verso l'origine. Un pendolo con grandi ampiezze ha curve deformate rispetto alle ellissi. Riconoscere a colpo d'occhio una spirale o una curva deformata è il primo passo per capire che il modello ideale non basta più.

## Un esempio guidato: il sasso sulla boa {#sasso}

Il metodo energetico mostra la sua forza nei problemi in cui il moto comincia con un urto. Un ragazzo della colonia lascia cadere un sasso di {{mp|1}} kg su una boa della passerella, ferma all'equilibrio; il sasso arriva con una velocità di {{vp}} m/s e resta sopra la boa. La boa ha massa {{Mb}} kg e, come calcolato nel primo capitolo di campo, una costante elastica $k = \rho g S = {{kb}}\un{N/m}$. Di quanto scenderà la boa nel punto più basso?

Il problema si risolve in due fasi, e confonderle è l'errore più frequente. Durante l'urto, brevissimo, le forze interne fra sasso e boa sono molto grandi e una parte dell'energia cinetica diventa calore e deformazione. Si conserva invece la quantità di moto. Subito dopo l'urto boa e sasso si muovono insieme con velocità

$$u = \frac{m_s v_s}{M + m_s} = {{u|4}}\un{m/s}.$$

L'energia cinetica del sasso prima dell'urto era {{Ki|1}} J; quella del sistema subito dopo è {{Kf|4}} J. Quasi tutta l'energia del sasso è stata dissipata nell'urto: un urto in cui i corpi restano uniti è il più dissipativo possibile.

Nella seconda fase l'energia meccanica si conserva. Il sistema parte dall'equilibrio con velocità $u$ e oscilla; l'energia cinetica iniziale si trasforma tutta in energia elastica nel punto più basso, quindi $\frac12 (M + m_s) u^2 = \frac12 k A^2$, da cui

$$A = u\sqrt{\frac{M + m_s}{k}} = {{Ab|4}}\un{m}.$$

Un'ampiezza di pochi millimetri: la boa quasi non si accorge del sasso. Il calcolo trascura un dettaglio che vale la pena nominare. Il sasso, restando sopra la boa, ne aumenta il peso, e la posizione di equilibrio si abbassa di $m_s g/k$; l'oscillazione avviene attorno al nuovo equilibrio, a partire da un punto che si trova sopra di esso. A rigore l'energia iniziale comprende anche questo piccolo scarto, che aumenta di poco l'ampiezza. Il modulo di problemi di questo pianeta propone la versione completa.

## Il pendolo visto con l'energia {#pendolo}

L'energia offre anche il modo più rapido per capire perché la gravità del pianeta entra nel ritmo di un pendolo e resta fuori da quello di una molla. Un pendolo di lunghezza $L$ spostato di un angolo $\theta$ dalla verticale si trova più in alto del punto più basso di $L(1 - \cos\theta)$. Per angoli piccoli, misurati in radianti, $1 - \cos\theta \approx \theta^2/2$, e l'energia potenziale vale

$$U \approx \tfrac12\, m g L\, \theta^2 .$$

Ha la stessa forma dell'energia elastica, con l'angolo al posto dello spostamento e con $mgL$ al posto di $k$. Il «richiamo» del pendolo è fatto di gravità: dove la gravità è minore, la valle di energia potenziale è meno ripida e il pendolo torna indietro più lentamente. Per un'altalena lunga {{Lp}} m con un bambino e il sedile, {{Mb}} kg in tutto, spinta fino a {{th|2}} rad, circa nove gradi, l'energia del moto è {{Ep}} J su {{pianeta}} e sarebbe {{EpE}} J sulla Terra, con la stessa ampiezza. La velocità nel punto più basso, $\theta\sqrt{gL}$, è {{vpend|2}} m/s.

Il terzo capitolo di campo di questo pianeta sviluppa il pendolo per intero; qui basta osservare che il confronto fra le due energie, $\frac12 k x^2$ e $\frac12 mgL\theta^2$, contiene già la risposta a una domanda che i coloni si pongono spesso: perché gli orologi a molla portati dalla Terra funzionano e quelli a pendolo vanno regolati.

## Contare l'energia di una vibrazione {#bilancio}

Un ultimo esercizio di ragionamento riguarda gli ordini di grandezza. L'energia di un oscillatore sembra spesso minuscola, come i {{Es|3}} J del sensore dell'anemometro, eppure le vibrazioni sono un problema serio per le strutture. La ragione è che un oscillatore alimentato con regolarità accumula energia ciclo dopo ciclo se la spinta arriva al momento giusto. Il vento che soffia sull'anemometro produce vortici che si staccano a ritmo regolare; se quel ritmo coincide con la frequenza propria del sensore, ogni vortice aggiunge un poco di energia nella fase giusta, e l'ampiezza cresce finché la perdita per attrito in un ciclo uguaglia l'energia ricevuta. Con un fattore di qualità alto l'equilibrio si raggiunge a un'ampiezza grande.

Questo è il fenomeno della risonanza, trattato nel caso della colonia sulle passerelle. Dal punto di vista energetico si riassume così: l'ampiezza a regime è quella per cui l'energia dissipata in un ciclo, proporzionale ad $A^2$ divisa per $Q$, uguaglia l'energia fornita in un ciclo. Ridurre $Q$, cioè aggiungere attrito di proposito con uno smorzatore, è il modo più semplice di tenere bassa l'ampiezza.

## Dove va l'energia quando il moto si spegne {#smorzamento}

Nessuna oscillazione reale dura per sempre. Il cavo della miniera dissipa energia al suo interno, le fibre d'acciaio sfregano fra loro, l'aria del pozzo frena la gabbia. Ogni ciclo l'oscillatore cede una piccola frazione della sua energia all'ambiente sotto forma di calore. Siccome l'energia è proporzionale al quadrato dell'ampiezza, una perdita del 2% di energia per ciclo riduce l'ampiezza di circa l'1% per ciclo; dopo cento cicli l'ampiezza è scesa a circa un terzo del valore iniziale.

Gli ingegneri descrivono la rapidità di questa perdita con il fattore di qualità $Q$, legato al numero di cicli che l'oscillatore compie prima che la sua energia si riduca in modo apprezzabile. La gabbia di una miniera ha un $Q$ di qualche decina; un buon diapason d'acciaio supera il migliaio; un cristallo di quarzo per orologi arriva a decine di migliaia. Più alto è $Q$, più l'oscillatore è adatto a misurare il tempo, perché il suo ritmo dipende meno da come viene alimentato.

Lo smorzamento non annulla quanto detto finora. Finché la perdita per ciclo è piccola, il periodo resta praticamente quello ideale e l'energia di ogni ciclo è ancora $\frac12 k A^2$ con l'ampiezza di quel ciclo. Il modello ideale descrive bene il singolo ciclo; lo smorzamento descrive la lenta discesa da un ciclo all'altro. Il capitolo del libro tratta lo smorzamento in modo quantitativo nella sezione 5.6.

::: sintesi Che cosa portarsi via
- Velocità e accelerazione dell'oscillatore sono sinusoidi sfasate rispetto alla posizione; $v_{\max} = \omega A$, $a_{\max} = \omega^2 A$.
- L'energia potenziale elastica è $\frac12 k x^2$; l'energia totale $E = \frac12 k A^2$ resta costante e passa fra forma cinetica e potenziale due volte per ciclo.
- Per un oscillatore appeso, misurando lo spostamento dal nuovo equilibrio, la gravità sparisce dall'energia del moto.
- Il ritratto di fase dell'oscillatore ideale è un'ellisse; con l'attrito diventa una spirale.
:::

## Domande di controllo {#controllo}

::: esercizio Metà ampiezza [base]
L'ampiezza delle oscillazioni della gabbia si dimezza. Che cosa succede all'energia del moto e alla velocità massima?
>>> soluzione
L'energia, proporzionale ad $A^2$, diventa un quarto; la velocità massima, proporzionale ad $A$, si dimezza. Chi risponde che l'energia si dimezza dimentica che l'energia dipende dal quadrato dell'ampiezza.
:::

::: esercizio Una gabbia più pesante [medio]
Nella stessa miniera una gabbia di massa doppia viene frenata in modo da oscillare con la stessa ampiezza. Confronta energia, periodo e velocità massima con quelli della gabbia di {{mc}} kg.
>>> soluzione
L'energia $\frac12 k A^2$ è la stessa, perché cavo e ampiezza sono gli stessi. Il periodo cresce di $\sqrt2$, da {{Pc|3}} s a {{Pc2|3}} s, perché $T = 2\pi\sqrt{m/k}$. La velocità massima $\omega A$ si riduce del fattore $\sqrt2$: la stessa energia cinetica è portata da una massa doppia.
:::

::: esercizio Dove è più veloce [medio]
In quale posizione il sensore di {{ms|1}} kg ha metà della sua energia in forma cinetica?
>>> soluzione
Quando $U = E/2$, cioè $\frac12 k x^2 = \frac14 k A^2$, quindi $x = A/\sqrt2 \approx 0{,}71\,A = {{xq|3}}\un{m}$. A metà ampiezza, invece, l'energia cinetica è già tre quarti del totale.
:::
