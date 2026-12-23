---
id: m03
titolo: La vela nella camera a vuoto
sottotitolo: Capitolo di campo all'avamposto di Seto, dove un ingegnere prova in una camera a vuoto i campioni della vela solare della colonia, per ricavare la quantità di moto della luce, la pressione su una superficie che assorbe, che riflette o che è inclinata, l'accelerazione di una vela e il suo rapporto con la gravità della stella, che intorno a questa stella brillante diventa quasi uguale a uno
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:avamposto
concetti: quantità di moto della luce; pressione di radiazione; vele solari; rapporto fra pressione della luce e gravità; intensità e vettore di Poynting; luminosità delle stelle
fonti: Libro della galassia, capitolo «Onde elettromagnetiche e pressione della luce», paragrafi «La luce spinge: pressione di radiazione», «Polvere, comete e il rapporto fra luce e gravità» e «Le vele solari»
c-wm: flux*1361
c-pa: flux*1361/3e8*1e6
c-pr: 2*flux*1361/3e8*1e6
c-ac: 2*flux*1361/(3e8*0.010)*1000
c-dv: 2*flux*1361/(3e8*0.010)*86400
c-ms: a^3/(year/365.25)^2
c-gs: 5.93e-3*ms/a^2*1000
c-lb: ac/gs
c-sc: 10*lb
c-bd: 0.57*Lstar/ms
c-st: 0.57*Lstar/ms/(2.5*0.5)
---
## La camera a vuoto di Seto {#camera}

L'avamposto di Seto, a mezza giornata di rover da {{colonia}}, ospita il laboratorio dei materiali del programma spaziale della colonia. Nel suo capannone c'è una camera a vuoto cilindrica, lunga tre metri, in cui Tomasz Wiśniewski prova i campioni della vela solare che il cantiere sta preparando: fogli di plastica spessi pochi micrometri, ricoperti da uno strato d'alluminio di un decimo di micrometro che li rende specchi. Una lampada potente, dietro una finestra di quarzo, illumina i campioni sospesi a un filo sottilissimo, e un raggio laser riflesso da uno specchietto misura di quanto il filo si torce. Benedetta Ruggeri, che è venuta a vedere, chiede che cosa si stia misurando. Tomasz risponde: la spinta della luce.

## La quantità di moto della luce {#quantita}

Un'onda elettromagnetica che colpisce un materiale mette in moto le sue cariche. Il campo elettrico dell'onda le fa oscillare lungo la propria direzione; il campo magnetico, perpendicolare, agisce su quelle cariche in moto con la forza di Lorentz $q\vec v \times \vec B$, che è diretta lungo la propagazione dell'onda. Mediata su molte oscillazioni, questa forza spinge il materiale nel verso in cui la luce viaggia.

Il calcolo completo, che usa le equazioni di Maxwell, dà un risultato semplice e generale: un'onda che trasporta un'energia $U$ trasporta anche una quantità di moto

$$p = \frac{U}{c}.$$

È la stessa relazione che vale per un fotone, la cui energia $h\nu$ corrisponde a una quantità di moto $h\nu/c$, e che la relatività ristretta estende a ogni particella priva di massa.

## Assorbire o riflettere {#riflettere}

Un fascio d'intensità $I$ porta su ogni metro quadrato un'energia $I$ al secondo, e quindi una quantità di moto $I/c$ al secondo. Se la superficie, perpendicolare al fascio, assorbe tutta la luce, riceve tutta quella quantità di moto, e la forza per unità di superficie, la pressione di radiazione, vale

$$p_{\text{ass}} = \frac{I}{c}.$$

Se invece la riflette tutta, la quantità di moto della luce si inverte e la variazione è doppia:

$$p_{\text{rifl}} = \frac{2I}{c}.$$

Con la luce della stella al limite dell'atmosfera del pianeta, circa {{wm|0}} watt per metro quadrato, una superficie nera riceve circa {{pa|2}} micropascal e uno specchio perfetto circa {{pr|2}}. Nella camera di Seto la lampada dà un'intensità simile su un campione di dieci centimetri quadrati, e la forza da misurare è di qualche miliardesimo di newton. Per questo il campione è appeso a un filo di quarzo sottile come un capello, che si torce di un angolo misurabile sotto forze così piccole.

## La luce obliqua {#obliqua}

Una vela non è sempre perpendicolare alla luce. Se la normale alla vela forma un angolo $\theta$ con la direzione della luce, entrano in gioco due fattori. La vela intercetta meno luce, perché la sua sezione vista dalla stella è ridotta del fattore $\cos\theta$. E per uno specchio perfetto la forza è sempre perpendicolare alla vela, perché la riflessione inverte soltanto la componente della quantità di moto lungo la normale, e quella componente è ridotta di un altro fattore $\cos\theta$. La pressione lungo la normale diventa quindi

$$p = \frac{2I}{c}\cos^2\theta.$$

A 45 gradi la spinta è dimezzata, ma è inclinata di 45 gradi rispetto alla direzione della luce. Questa possibilità di dirigere la forza di lato è ciò che rende una vela governabile.

## La vela della colonia {#vela}

L'accelerazione di una vela dipende da un solo numero di progetto, la densità superficiale $\sigma$, cioè la massa totale, vela più carico, divisa per l'area della vela. Per una vela perfettamente riflettente e perpendicolare alla luce,

$$a = \frac{2I}{c\,\sigma}.$$

La vela del cantiere ha una densità superficiale complessiva di dieci grammi per metro quadrato. Alla distanza del pianeta la sua accelerazione è di circa {{ac|2}} millimetri al secondo quadrato. Sembra niente, ma la spinta dura finché la vela resta illuminata: in un giorno la velocità cresce di circa {{dv|0}} metri al secondo, e in qualche mese di parecchi chilometri al secondo, senza consumare propellente.

::: figura libro-vela
{"w":760,"h":300,"items":[{"t":"axes","o":[90,262],"x":[640,"distanza dal Sole, UA"],"y":[240,"accelerazione, mm/s²"],"sx":110,"sy":46,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]],"yt":[[0,"10⁻³"],[1,"10⁻²"],[2,"10⁻¹"],[3,"10⁰"],[4,"10¹"]]},{"t":"plot","o":[90,262],"sx":110,"sy":46,"pts":[[0.3,4.3048549],[0.35,4.1709613],[0.4,4.0549774],[0.45,3.9526724],[0.5,3.8611574],[0.55,3.778372],[0.6,3.7027949],[0.65,3.6332707],[0.7,3.5689013],[0.75,3.5089749],[0.8,3.4529174],[0.85,3.4002596],[0.9,3.3506124],[0.95,3.3036502],[1.0,3.2590974],[1.05,3.2167188],[1.1,3.176312],[1.15,3.1377017],[1.2,3.1007349],[1.25,3.0652774],[1.3,3.0312107],[1.35,2.9984299],[1.4,2.9668413],[1.45,2.9363614],[1.5,2.9069149],[1.55,2.878434],[1.6,2.8508574],[1.65,2.8241295],[1.7,2.7981996],[1.75,2.7730213],[1.8,2.7485524],[1.85,2.724754],[1.9,2.7015902],[1.95,2.6790282],[2.0,2.6570374],[2.05,2.6355897],[2.1,2.6146588],[2.15,2.5942205],[2.2,2.5742521],[2.25,2.5547324],[2.3,2.5356417],[2.35,2.5169617],[2.4,2.4986749],[2.45,2.4807652],[2.5,2.4632174],[2.55,2.4460171],[2.6,2.4291507],[2.65,2.4126057],[2.7,2.3963699],[2.75,2.380432],[2.8,2.3647814],[2.85,2.3494077],[2.9,2.3343014],[2.95,2.3194534],[3.0,2.3048549],[3.05,2.2904977],[3.1,2.276374],[3.15,2.2624763],[3.2,2.2487975],[3.25,2.2353307],[3.3,2.2220695],[3.35,2.2090078],[3.4,2.1961396],[3.45,2.1834592],[3.5,2.1709613],[3.55,2.1586407],[3.6,2.1464924],[3.65,2.1345117],[3.7,2.122694],[3.75,2.1110349],[3.8,2.0995302],[3.85,2.088176],[3.9,2.0769682],[3.95,2.0659032],[4.0,2.0549774],[4.05,2.0441874],[4.1,2.0335297],[4.15,2.0230012],[4.2,2.0125988],[4.25,2.0023196],[4.3,1.9921605],[4.35,1.9821189],[4.4,1.9721921],[4.45,1.9623774],[4.5,1.9526724],[4.55,1.9430746],[4.6,1.9335818],[4.65,1.9241915],[4.7,1.9149017],[4.75,1.9057102],[4.8,1.8966149],[4.85,1.8876139],[4.9,1.8787053],[4.95,1.869887],[5.0,1.8611574]],"c":"force","w":2.2},{"t":"text","p":[637.8,168.2],"s":"σ = 5 g/m²","c":"force","size":10,"a":"end"},{"t":"plot","o":[90,262],"sx":110,"sy":46,"pts":[[0.3,4.0038249],[0.35,3.8699313],[0.4,3.7539474],[0.45,3.6516424],[0.5,3.5601274],[0.55,3.477342],[0.6,3.4017649],[0.65,3.3322407],[0.7,3.2678713],[0.75,3.2079449],[0.8,3.1518874],[0.85,3.0992296],[0.9,3.0495824],[0.95,3.0026202],[1.0,2.9580674],[1.05,2.9156888],[1.1,2.875282],[1.15,2.8366717],[1.2,2.7997049],[1.25,2.7642474],[1.3,2.7301807],[1.35,2.6973999],[1.4,2.6658113],[1.45,2.6353314],[1.5,2.6058849],[1.55,2.577404],[1.6,2.5498275],[1.65,2.5230995],[1.7,2.4971696],[1.75,2.4719913],[1.8,2.4475224],[1.85,2.423724],[1.9,2.4005602],[1.95,2.3779982],[2.0,2.3560074],[2.05,2.3345597],[2.1,2.3136288],[2.15,2.2931905],[2.2,2.2732221],[2.25,2.2537024],[2.3,2.2346117],[2.35,2.2159317],[2.4,2.1976449],[2.45,2.1797352],[2.5,2.1621874],[2.55,2.1449871],[2.6,2.1281207],[2.65,2.1115757],[2.7,2.0953399],[2.75,2.079402],[2.8,2.0637514],[2.85,2.0483777],[2.9,2.0332714],[2.95,2.0184234],[3.0,2.0038249],[3.05,1.9894677],[3.1,1.975344],[3.15,1.9614463],[3.2,1.9477675],[3.25,1.9343007],[3.3,1.9210395],[3.35,1.9079778],[3.4,1.8951096],[3.45,1.8824292],[3.5,1.8699313],[3.55,1.8576107],[3.6,1.8454624],[3.65,1.8334817],[3.7,1.821664],[3.75,1.8100049],[3.8,1.7985002],[3.85,1.787146],[3.9,1.7759382],[3.95,1.7648732],[4.0,1.7539474],[4.05,1.7431574],[4.1,1.7324997],[4.15,1.7219712],[4.2,1.7115688],[4.25,1.7012896],[4.3,1.6911305],[4.35,1.6810889],[4.4,1.6711621],[4.45,1.6613474],[4.5,1.6516424],[4.55,1.6420446],[4.6,1.6325518],[4.65,1.6231615],[4.7,1.6138717],[4.75,1.6046802],[4.8,1.5955849],[4.85,1.5865839],[4.9,1.5776753],[4.95,1.568857],[5.0,1.5601274]],"c":"force2","w":2.2},{"t":"text","p":[486.0,193.1],"s":"σ = 10 g/m²","c":"force2","size":10},{"t":"plot","o":[90,262],"sx":110,"sy":46,"pts":[[0.3,3.3048549],[0.35,3.1709613],[0.4,3.0549774],[0.45,2.9526724],[0.5,2.8611574],[0.55,2.778372],[0.6,2.7027949],[0.65,2.6332707],[0.7,2.5689013],[0.75,2.5089749],[0.8,2.4529174],[0.85,2.4002596],[0.9,2.3506124],[0.95,2.3036502],[1.0,2.2590974],[1.05,2.2167188],[1.1,2.176312],[1.15,2.1377017],[1.2,2.1007349],[1.25,2.0652774],[1.3,2.0312107],[1.35,1.9984299],[1.4,1.9668413],[1.45,1.9363614],[1.5,1.9069149],[1.55,1.878434],[1.6,1.8508574],[1.65,1.8241295],[1.7,1.7981996],[1.75,1.7730213],[1.8,1.7485524],[1.85,1.724754],[1.9,1.7015902],[1.95,1.6790282],[2.0,1.6570374],[2.05,1.6355897],[2.1,1.6146588],[2.15,1.5942205],[2.2,1.5742521],[2.25,1.5547324],[2.3,1.5356417],[2.35,1.5169617],[2.4,1.4986749],[2.45,1.4807652],[2.5,1.4632174],[2.55,1.4460171],[2.6,1.4291507],[2.65,1.4126057],[2.7,1.3963699],[2.75,1.380432],[2.8,1.3647814],[2.85,1.3494077],[2.9,1.3343014],[2.95,1.3194534],[3.0,1.3048549],[3.05,1.2904977],[3.1,1.276374],[3.15,1.2624763],[3.2,1.2487975],[3.25,1.2353307],[3.3,1.2220695],[3.35,1.2090078],[3.4,1.1961396],[3.45,1.1834592],[3.5,1.1709613],[3.55,1.1586407],[3.6,1.1464924],[3.65,1.1345117],[3.7,1.122694],[3.75,1.1110349],[3.8,1.0995302],[3.85,1.088176],[3.9,1.0769682],[3.95,1.0659032],[4.0,1.0549774],[4.05,1.0441874],[4.1,1.0335297],[4.15,1.0230012],[4.2,1.0125988],[4.25,1.0023196],[4.3,0.9921605],[4.35,0.9821189],[4.4,0.9721921],[4.45,0.9623774],[4.5,0.9526724],[4.55,0.9430746],[4.6,0.9335818],[4.65,0.9241915],[4.7,0.9149017],[4.75,0.9057102],[4.8,0.8966149],[4.85,0.8876139],[4.9,0.8787053],[4.95,0.869887],[5.0,0.8611574]],"c":"force4","w":2.2},{"t":"text","p":[637.8,214.2],"s":"σ = 50 g/m²","c":"force4","size":10,"a":"end"},{"t":"circle","p":[200,236.7,5],"c":"accent"},{"t":"text","p":[210,240.7],"s":"IKAROS, spinta misurata","c":"accent","size":10,"a":"start"}]}
---
Accelerazione di una vela ideale, perfettamente riflettente e perpendicolare alla luce, in funzione della distanza dal Sole per densità superficiali di $5$, $10$ e $50$ g/m². La scala è logaritmica. Il modello del laboratorio dell'unità calcola la stessa curva.
:::

## Più leggera della gravità {#leggerezza}

Tomasz mostra a Benedetta il conto che rende speciale questo progetto. Anche la gravità della stella cala con il quadrato della distanza, esattamente come il flusso della luce. Il rapporto fra la spinta della luce e l'attrazione della stella, che i progettisti chiamano numero di leggerezza, è quindi lo stesso a ogni distanza e dipende soltanto dalla vela e dalla stella: è proporzionale al rapporto fra la luminosità e la massa della stella, e inversamente proporzionale alla densità superficiale.

La massa della stella si ricava dall'orbita del pianeta con la terza legge di Keplero: con il semiasse in unità astronomiche e il periodo in anni, $M = a^3/T^2$ masse solari, cioè circa {{ms|2}} masse solari. Alla distanza del pianeta la stella attira ogni chilogrammo con una forza che produce un'accelerazione di circa {{gs|2}} millimetri al secondo quadrato. Il numero di leggerezza della vela della colonia è quindi circa {{lb|2}}.

Intorno al Sole la stessa vela avrebbe un numero di leggerezza di circa 0,15, perché il Sole emette per ogni chilogrammo della sua massa quasi sei volte meno luce di questa stella. Qui la vela è quasi in equilibrio con la gravità: con una densità superficiale di circa {{sc|1}} grammi per metro quadrato il rapporto diventerebbe uno, e una vela rivolta verso la stella resterebbe sospesa nel vuoto, né attratta né respinta.

## La polvere come una vela {#polvere}

Lo stesso conto vale per un granello di polvere, che è una vela minuscola e massiccia. Per un granello sferico di raggio $s$ e densità $\rho$ la sezione cresce come $s^2$ e la massa come $s^3$, e il rapporto fra spinta della luce e gravità cresce quindi come $1/(\rho s)$: i granelli più piccoli sono i più leggeri. Intorno al Sole, con $\rho$ in grammi al centimetro cubo e $s$ in micrometri, il rapporto vale circa $0{,}57/(\rho s)$; intorno a questa stella, per il suo rapporto fra luminosità e massa, vale circa {{bd|1}}$/(\rho s)$.

Un granello che si stacca da un corpo in orbita circolare diventa slegato quando il rapporto supera un mezzo. Per un granello di roccia, con una densità di 2,5 grammi al centimetro cubo, la soglia cade intorno al Sole a circa mezzo micrometro di raggio, intorno a questa stella a circa {{st|1}} micrometri. La stella del pianeta spazza via verso lo spazio interstellare una polvere molto più grossa di quella che il Sole riesce a espellere, e Chidinma si aspetta che la luce zodiacale, il chiarore della polvere fra i pianeti, sia qui più debole che sulla Terra.

## Virare con la luce {#virare}

Una vela è incapace di puntare dritta verso la stella, eppure può cambiare la propria orbita in entrambi i versi. Inclinando la vela in modo che la spinta abbia una componente nel verso del moto orbitale, la vela guadagna energia e sale verso orbite più lontane; inclinandola in modo che la componente sia contraria al moto, perde energia e scende verso la stella. È la stessa strategia usata nel 2019 dal piccolo satellite LightSail 2, che in orbita terrestre girava la vela verso il Sole in una metà dell'orbita e di taglio nell'altra, e alzò il punto più alto della propria orbita di circa un chilometro e settecento metri in quattro giorni.

## Le vele vere {#vere}

La prima vela solare in volo fra i pianeti fu IKAROS, dell'agenzia spaziale giapponese, lanciata nel maggio del 2010 verso Venere, con una vela quadrata di quattordici metri di lato. Il tracciamento della sonda misurò una spinta di poco più di un millinewton, pari a quella attesa. La sonda pesava circa trecento chili, e la sua densità superficiale complessiva era molto più alta di quella di una vela da viaggio veloce: IKAROS doveva dimostrare il principio.

Benedetta osserva che il campione nella camera si torce appena, e chiede come si possa essere certi che a spingere sia la luce e non il gas residuo scaldato dalla lampada. Tomasz risponde che è il problema che tormentò i primi sperimentatori, e che per questo la camera viene svuotata fino a una pressione miliardi di volte inferiore a quella dell'aria del pianeta.

## Riassunto {#riassunto}

Un'onda che trasporta un'energia $U$ trasporta una quantità di moto $U/c$. Una superficie perpendicolare a un fascio d'intensità $I$ riceve una pressione $I/c$ se assorbe e $2I/c$ se riflette; per uno specchio inclinato di $\theta$ la pressione è $(2I/c)\cos^2\theta$, diretta lungo la normale. Una vela con densità superficiale $\sigma$ accelera di $2I/(c\sigma)$. Spinta della luce e gravità calano entrambe con il quadrato della distanza, e il loro rapporto dipende soltanto dalla vela e dal rapporto fra luminosità e massa della stella: intorno a questa stella di circa {{ms|1}} masse solari, dieci volte più luminosa del Sole, una vela da 10 g/m² raggiunge circa {{lb|2}}. Inclinando la vela si cambia l'energia dell'orbita.

## Domande di controllo {#controllo}

::: esercizio La pressione sulla Terra [base]
Quale pressione esercita la luce del Sole, 1361 W/m², su uno specchio perfetto perpendicolare ai raggi?
>>> soluzione
$p = 2I/c = 2 \times 1361/(3{,}00 \times 10^{8}) \approx 9{,}1 \times 10^{-6}$ Pa.
:::

::: esercizio La vela inclinata [medio]
Di quale fattore si riduce la spinta su uno specchio perfetto inclinato di 30° rispetto alla luce?
>>> soluzione
$\cos^2 30° = 0{,}75$: la spinta scende al 75% di quella perpendicolare.
:::

::: esercizio La forza su IKAROS [medio]
Con 200 m² di vela perfettamente riflettente a una unità astronomica dal Sole, quale forza si otterrebbe? Confrontala con la spinta di circa 1,1 mN misurata.
>>> soluzione
$F = 2IA/c = 2 \times 1361 \times 200/(3{,}00 \times 10^{8}) \approx 1{,}8$ mN. La spinta misurata è circa il 60% di quella ideale, perché la vela reale non riflette tutta la luce e non è perfettamente piana.
:::

::: esercizio La massa della stella [medio]
Un pianeta gira attorno a una stella a 4,0 unità astronomiche in 6,0 anni. Quanto vale la massa della stella?
>>> soluzione
$M = a^3/T^2 = 64/36 \approx 1{,}8$ masse solari.
:::

::: esercizio La vela sospesa [avanzato]
Intorno al Sole, quale densità superficiale dovrebbe avere una vela perfettamente riflettente per restare sospesa, sapendo che a una unità astronomica la gravità del Sole dà 5,93 mm/s²?
>>> soluzione
Serve $2I/(c\sigma) = 5{,}93 \times 10^{-3}$ m/s², quindi $\sigma = 2 \times 1361/(3{,}00 \times 10^{8} \times 5{,}93 \times 10^{-3}) \approx 1{,}5 \times 10^{-3}$ kg/m², cioè 1,5 g/m².
:::
