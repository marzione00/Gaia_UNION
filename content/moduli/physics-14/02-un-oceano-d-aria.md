---
id: m02
titolo: Un oceano d'aria
sottotitolo: Capitolo di campo sulla pressione atmosferica e sugli strumenti che la misurano, dal barometro di Torricelli alto quasi un metro al manometro a U, dalla pressione che cala salendo al principio di Pascal che solleva i camion del porto con poche decine di newton
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: pressione atmosferica; manometri e barometri; legge di Stevino; pressione assoluta e relativa; principio di Pascal; macchine idrauliche
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafi «Manometri e barometri» e «Pascal e le macchine idrauliche»; G. Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze (Leida, 1638), giornata prima; B. Pascal, Traités de l'équilibre des liqueurs et de la pesanteur de la masse de l'air (Parigi, 1663)
c-hg: pPa/(13534*g)*1000
c-hw: pPa/(1000*g)
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-H: 8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000
c-p1k: pBar*exp(-1/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000))
c-p5k: pBar*exp(-5/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000))
c-d30: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*g*30
c-u15: 1000*g*0.15
c-fc: 1400*g
c-f1: 1400*g*4/600
c-st: 180*600/4/100
c-fa: round(pPa/100)*100
---
## La stazione sulla collina {#stazione}

La stazione meteorologica di {{colonia}} sorge su una collina a ovest del porto, abbastanza in alto da vedere arrivare le perturbazioni dal mare. È un edificio cresciuto come gli altri da biomassa locale, con le pareti chiare e un tetto piatto su cui girano anemometri e banderuole. All'interno, in un vano alto e stretto che attraversa due piani, c'è uno strumento che i visitatori guardano sempre con stupore: un tubo di vetro verticale, alto più di dodici metri, pieno d'acqua colorata, con la cima chiusa e la base immersa in una vasca. Jonah Petrakis lo ha costruito con la meteorologa della stazione per la festa della scuola, e da allora la stazione lo usa come barometro.

L'acqua nel tubo si ferma a circa {{hw|2}} metri sopra il livello della vasca. Sopra l'acqua c'è un piccolo spazio quasi vuoto, occupato soltanto dal vapore dell'acqua stessa. A tenere sollevata quella colonna d'acqua, che pesa centinaia di chilogrammi, è l'aria del pianeta, che preme sulla superficie della vasca.

## Il peso dell'aria {#peso}

Per secoli si pensò che l'aria fosse priva di peso, o che la natura avesse un «orrore del vuoto» che faceva salire i liquidi nelle pompe. I pozzari di Firenze sapevano però che le loro pompe aspiranti non riuscivano a sollevare l'acqua oltre una certa altezza, circa dieci metri e mezzo, e Galileo Galilei riportò il fatto nei suoi Discorsi del 1638, senza riuscire a spiegarlo del tutto.

La spiegazione venne pochi anni dopo da un suo allievo, Evangelista Torricelli. Su sua indicazione, il giovane Vincenzo Viviani riempì di mercurio un tubo di vetro lungo circa un metro, chiuso a un'estremità, lo capovolse in una bacinella di mercurio e vide la colonna scendere fino a fermarsi a circa 76 centimetri sopra la bacinella, lasciando in cima uno spazio vuoto. In una lettera del 1644 Torricelli concluse che la colonna è sostenuta dalla pressione dell'aria sulla bacinella, e che viviamo, come scrisse, sul fondo di un mare d'aria. Il mercurio, quasi quattordici volte più denso dell'acqua, sale quattordici volte meno; la pompa aspirante dei pozzari si ferma quando la colonna d'acqua che solleva pesa quanto la colonna d'aria che la spinge.

Il [barometro di Torricelli](unit:physics-14#g-manometri) traduce la pressione in un'altezza. All'equilibrio, la pressione alla base della colonna di liquido, dovuta al suo peso, è uguale alla pressione dell'aria sulla bacinella:

$$p_\text{atm} = \rho g h.$$

Sul pianeta, con una pressione di {{pBar|3}} bar e una gravità di {{g|2}} m/s², una colonna di mercurio si ferma a circa {{hg|0}} millimetri, quasi un metro; una colonna d'acqua a circa {{hw|1}} metri. La gravità minore fa salire le colonne più in alto che sulla Terra, perché il liquido pesa meno; la pressione un poco più alta aggiunge il resto. Per questo il barometro ad acqua della stazione è più alto di quello che Otto von Guericke, nel Seicento, costruì sulla facciata della sua casa a Magdeburgo, una colonna d'acqua di circa dieci metri.

La stazione usa il barometro ad acqua soprattutto come dimostrazione. Per le misure ordinarie usa barometri aneroidi, scatole metalliche sottili e svuotate d'aria, le cui pareti si deformano un poco quando la pressione esterna cambia, e un sensore elettronico, una membrana di silicio che si piega sotto la pressione.

## Quanto preme l'aria {#quanto}

La pressione dell'aria sembra un dettaglio finché non si fanno i conti. Su ogni metro quadrato del suolo l'aria del pianeta preme con una forza di circa {{fa|0}} newton, il peso di più di dodici tonnellate. Sul palmo di una mano, una decina di centimetri per dieci, preme con circa un migliaio di newton. Passa inosservata perché la pressione agisce da tutte le parti, sul palmo e sul dorso della mano, all'esterno e all'interno del corpo, dove i fluidi e i gas sono alla stessa pressione.

Quando l'equilibrio si rompe, la forza si vede. Una lattina vuota, scaldata con un po' d'acqua dentro finché il vapore ha scacciato l'aria e poi capovolta di colpo in acqua fredda, viene accartocciata in un istante: il vapore condensa, la pressione interna crolla e quella esterna schiaccia le pareti. Le cupole pressurizzate delle colonie sui pianeti senz'aria devono resistere alla forza opposta, quella dell'aria interna che spinge verso il vuoto.

## La pressione che cala salendo {#quota}

Più si sale, meno aria resta sopra di noi, e la pressione diminuisce. Per piccoli dislivelli la legge di Stevino vale anche per l'aria: con una densità di circa {{ra|2}} kg/m³, salire di trenta metri fa diminuire la pressione di circa $\rho g h \approx {{d30|0}}$ pascal, meno di mezzo per cento. È una variazione piccola, ma un buon barometro la misura; Jonah la vede scendendo dalla collina della stazione fino al molo.

Per grandi dislivelli, però, la densità dell'aria cambia: l'aria in alto, meno compressa, è più rarefatta. Se la temperatura resta costante, la densità è proporzionale alla pressione, e ogni salita di un tratto fisso fa diminuire la pressione della stessa frazione. Ne viene un andamento esponenziale,

$$p(z) = p_0\, e^{-z/H}, \qquad H = \frac{RT}{Mg},$$

dove $M$ è la massa molare dell'aria e $H$ si chiama altezza di scala. Sulla Terra $H$ vale circa otto chilometri. Sul pianeta, dove l'aria fatta in gran parte di anidride carbonica ha una massa molare maggiore, l'altezza di scala vale circa {{H|1}} km, nonostante la gravità più bassa. A mille metri di quota la pressione è di circa {{p1k|2}} bar, a cinquemila di circa {{p5k|2}} bar. Nella realtà la temperatura diminuisce salendo, e i numeri cambiano un poco; l'ordine di grandezza resta.

Questa proprietà rende il barometro un altimetro: gli escursionisti e i piloti dei droni della colonia leggono la quota sulla pressione. Ma la pressione cambia anche con il tempo atmosferico, e un altimetro barometrico va corretto ogni giorno con il valore misurato a una quota nota, come quello della stazione.

## La pressione e il tempo {#tempo}

Il compito principale della stazione è seguire le variazioni della pressione al livello del mare, che annunciano il tempo. Le masse d'aria in arrivo dal mare hanno pesi diversi: un'area di alta pressione, con l'aria che scende lentamente dall'alto, porta di solito tempo stabile e sereno; un'area di bassa pressione, con l'aria che sale, si raffredda e condensa, porta nuvole e pioggia. Le differenze sono di qualche decina di ettopascal, qualche centesimo della pressione totale, e una diminuzione rapida, di qualche ettopascal in poche ore, è il segnale di una perturbazione in avvicinamento. I marinai del porto e le pescatrici del villaggio guardano il barometro della stazione prima di uscire con le barche.

## I manometri {#manometri}

Un barometro misura la pressione assoluta dell'aria; un manometro misura la pressione di un fluido in un recipiente, quasi sempre rispetto a quella dell'aria. Il più semplice è un tubo a U, riempito in parte d'acqua: un ramo è collegato al recipiente, l'altro è aperto. Se la pressione nel recipiente supera quella dell'aria, l'acqua scende nel ramo collegato e sale in quello aperto, e il dislivello $h$ fra le due superfici misura la pressione relativa, $\Delta p = \rho g h$. Lieke Vermeulen usa un manometro a U per controllare le condotte del gas della centrale a biomassa: un dislivello di 15 centimetri d'acqua corrisponde a una sovrapressione di circa {{u15|0}} pascal.

Per pressioni grandi un tubo a U sarebbe troppo alto, e si usano manometri meccanici, come il manometro di Bourdon, un tubo metallico ricurvo e schiacciato che tende a raddrizzarsi quando la pressione interna cresce, muovendo una lancetta. È lo strumento sul quadrante dei compressori del porto e delle bombole dei palombari.

::: figura libro-manometro
{"w":520,"h":310,"items":[
{"t":"rect","p":[30,30,110,70],"c":"muted","s":"gas"},
{"t":"poly","pts":[[140,65],[170,65],[170,40]],"c":"ax","w":2},
{"t":"rect","p":[150,160,40,95],"c":"force2","r":0},
{"t":"rect","p":[290,105,40,150],"c":"force2","r":0},
{"t":"rect","p":[150,225,180,40],"c":"force2","r":0},
{"t":"poly","pts":[[150,40],[150,265],[160,280],[320,280],[330,265],[330,30]],"c":"ax","w":2.4},
{"t":"poly","pts":[[190,40],[190,225],[290,225],[290,30]],"c":"ax","w":2.4},
{"t":"arrow","p":[310,8,310,95],"c":"muted","w":1.6,"s":"p","sub":"0","off":[18,-60]},
{"t":"line","p":[190,160,420,160],"c":"muted","dash":true,"w":1.2},
{"t":"line","p":[330,105,420,105],"c":"muted","dash":true,"w":1.2},
{"t":"arrow","p":[405,160,405,108],"c":"accent","w":1.8,"head":8},
{"t":"arrow","p":[405,108,405,157],"c":"accent","w":1.8,"head":8},
{"t":"text","p":[418,138],"s":"Δh","c":"accent","size":15,"a":"start","i":true},
{"t":"text","p":[85,125],"s":"pressione del gas","c":"muted","size":12}
]}
---
Manometro a tubo a U: il liquido sale nel ramo aperto finché la differenza di quota $\Delta h$ compensa la differenza fra la pressione del gas e quella atmosferica, $p_\mathrm{gas}-p_0=\rho_\ell g\,\Delta h$.
:::

## Il principio di Pascal {#pascal}

Blaise Pascal, che negli stessi anni di Torricelli studiò il vuoto e il peso dell'aria, descrisse una seconda proprietà dei fluidi in quiete: una variazione di pressione applicata in un punto di un fluido chiuso si trasmette invariata in ogni punto del fluido e sulle pareti del recipiente. Se si spinge il pistone di una siringa piena d'acqua, la pressione aumenta della stessa quantità vicino al pistone, all'ago e in ogni goccia intermedia. È il [principio di Pascal](unit:physics-14#g-pascal).

Il principio si capisce con la legge di Stevino. In un fluido in quiete la pressione in un punto è la pressione in superficie più il peso della colonna sovrastante. Se la pressione in superficie aumenta, aumenta della stessa quantità in tutti i punti, perché la colonna è rimasta la stessa.

## Le macchine idrauliche {#macchine}

Il principio di Pascal permette di moltiplicare una forza. Si prendono due cilindri pieni d'olio, collegati da un tubo, con due pistoni di aree diverse, $A_1$ piccola e $A_2$ grande. Una forza $F_1$ sul pistone piccolo produce un aumento di pressione $F_1/A_1$, che si trasmette al pistone grande e vi esercita una forza

$$F_2 = F_1 \frac{A_2}{A_1}.$$

È la pressa idraulica, brevettata in Inghilterra da Joseph Bramah nel 1795, e il principio dei ponti sollevatori, dei freni delle automobili, dei martinetti e dei bracci delle gru. Nel porto, il ponte sollevatore dell'officina solleva un fuoristrada di 1400 kg, che sul pianeta pesa circa {{fc|0}} newton, con un pistone di 600 centimetri quadrati. Una pompa a mano con un pistone di 4 centimetri quadrati deve spingere con circa {{f1|0}} newton, la forza con cui si solleva una borsa della spesa.

La macchina idraulica moltiplica la forza, ma non l'energia. L'olio è quasi incomprimibile, e il volume che esce dal cilindro piccolo entra in quello grande: se il pistone grande sale di un tratto $d_2$, quello piccolo deve scendere di $d_1 = d_2 A_2/A_1$. Per alzare il fuoristrada di 1,80 metri, il pistone della pompa deve percorrere in tutto circa {{st|0}} metri, divisi in più di mille colpi da venti centimetri, e il lavoro fatto sulla pompa, $F_1 d_1$, è uguale al lavoro fatto sul fuoristrada, $F_2 d_2$. Come la leva, la pressa idraulica scambia forza con spostamento.

I freni della colonia mostrano un vantaggio ulteriore dei fluidi: la pressione si trasmette lungo un tubo flessibile, anche dietro gli angoli e fino alle quattro ruote insieme. Ma un freno idraulico ha un nemico: l'aria. Una bolla d'aria nel circuito è comprimibile, e quando il pilota preme il pedale la bolla si schiaccia invece di trasmettere la pressione; il pedale affonda e il freno risponde male. Per questo le officine «spurgano» i freni, facendo uscire l'aria dal circuito.

## Riassunto {#riassunto}

L'aria preme sul suolo con il peso della colonna che la sovrasta, e la sua pressione sostiene nel barometro di Torricelli una colonna di mercurio alta, sul pianeta, quasi un metro, o una colonna d'acqua di più di dodici metri. La pressione diminuisce salendo, all'inizio secondo la legge di Stevino e su grandi dislivelli in modo esponenziale, con un'altezza di scala che dipende dalla temperatura, dalla massa molare dell'aria e dalla gravità. Le variazioni della pressione al livello del mare annunciano il tempo. I manometri misurano la pressione relativa dei fluidi. Il principio di Pascal afferma che una variazione di pressione si trasmette invariata in tutto il fluido, e le macchine idrauliche lo usano per moltiplicare le forze, a spese degli spostamenti.

## Domande di controllo {#controllo}

::: esercizio Il barometro a olio [base]
Un barometro riempito d'olio di densità 900 kg/m³ quanto sarebbe alto sul pianeta?
>>> soluzione
$h = p/(\rho g) = {{pBar|3}} \times 10^5/(900 \times {{g|2}})$, circa 14 metri.
:::

::: esercizio La pompa aspirante [medio]
Perché sul pianeta una pompa aspirante posta in cima a un pozzo può sollevare l'acqua più in alto che sulla Terra? Fino a quale altezza, al massimo?
>>> soluzione
La pompa abbassa la pressione in cima al tubo, e l'aria spinge l'acqua dal basso. Al massimo l'acqua sale finché la sua colonna pesa quanto la colonna d'aria, $h = p/(\rho g) \approx {{hw|1}}$ m; sul pianeta il limite è più alto perché l'acqua pesa meno e l'aria preme un poco di più. Il limite reale è un poco più basso, perché nel tubo a bassa pressione l'acqua comincia a bollire.
:::

::: esercizio Il martinetto [medio]
Un martinetto idraulico ha i pistoni di 2 cm² e 100 cm². Con quale forza bisogna spingere per sollevare 500 kg sul pianeta, e di quanto scende il pistone piccolo se il grande sale di 2 cm?
>>> soluzione
$F_1 = 500 \times {{g|2}} \times 2/100 \approx 87$ N. Il pistone piccolo scende di $2 \times 100/2 = 100$ cm.
:::

::: esercizio L'altezza di scala [avanzato]
Perché sul pianeta l'altezza di scala dell'atmosfera è minore di quella terrestre, nonostante la gravità sia più bassa e la temperatura media un poco più alta?
>>> soluzione
$H = RT/(Mg)$. La gravità più bassa e la temperatura più alta aumentano $H$, ma la massa molare dell'aria, fatta per due terzi di anidride carbonica, è circa una volta e un terzo quella dell'aria terrestre, e l'effetto prevale.
:::
