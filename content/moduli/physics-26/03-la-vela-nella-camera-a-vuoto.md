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

Benedetta osserva che il campione nella camera si torce appena, e chiede come si possa essere certi che a spingere sia la luce e non il gas residuo scaldato dalla lampada. Tomasz risponde che è il problema che tormentò i primi sperimentatori, e che per questo la camera viene svuotata fino a una pressione milioni di volte inferiore a quella dell'aria del pianeta.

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
