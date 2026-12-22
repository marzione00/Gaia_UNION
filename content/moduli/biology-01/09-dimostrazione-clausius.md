---
id: m09
titolo: Da dove viene la relazione di Clausius-Clapeyron
sottotitolo: Dalla condizione di equilibrio alla curva della pressione di vapore
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:penitenti
concetti: pressione di vapore; relazione di Clausius-Clapeyron; diagramma di fase; punto triplo; sublimazione
fonti: B. P. E. Clapeyron, Mémoire sur la puissance motrice de la chaleur, Journal de l'École Polytechnique 14 (1834) 153-190; R. Clausius, Über die bewegende Kraft der Wärme, Annalen der Physik 155 (1850) 500-524; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 4 e 5, capitolo 4; D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016, sezione 6, sezione 6; Libro della galassia, capitolo «Che cos'è la vita», sezione «La relazione di Clausius-Clapeyron»
c-Teb: 1730.63/(8.07131-log10(pBar*750.062))-233.426
---

## Il punto di partenza {#partenza}

Due fasi della stessa sostanza coesistono quando hanno lo stesso potenziale chimico. La condizione vale lungo tutta la curva che le separa nel diagramma di fase, quindi lungo la curva il differenziale dei due potenziali è uguale:

$$\mathrm{d}\mu_1 = \mathrm{d}\mu_2 .$$

Per una sostanza pura il potenziale chimico coincide con l'energia libera molare, il cui differenziale vale

$$\mathrm{d}\mu = -S_m \,\mathrm{d}T + V_m \,\mathrm{d}p ,$$

con $S_m$ e $V_m$ l'entropia e il volume molari.

## Il passaggio centrale {#centrale}

Uguagliando i due differenziali lungo la curva si ottiene

$$-S_{m,1}\,\mathrm{d}T + V_{m,1}\,\mathrm{d}p = -S_{m,2}\,\mathrm{d}T + V_{m,2}\,\mathrm{d}p ,$$

da cui, raccogliendo,

$$\frac{\mathrm{d}p}{\mathrm{d}T} = \frac{S_{m,2}-S_{m,1}}{V_{m,2}-V_{m,1}} = \frac{\Delta S_m}{\Delta V_m} .$$

La relazione si chiama equazione di Clapeyron e vale per qualunque transizione di fase, fusione compresa.

Poiché la transizione avviene a temperatura costante, la variazione di entropia è il calore latente diviso per la temperatura, $\Delta S_m = \Delta H_m/T$, e si ottiene

$$\frac{\mathrm{d}p}{\mathrm{d}T} = \frac{\Delta H_m}{T\,\Delta V_m} .$$

## Le due approssimazioni {#approssimazioni}

Per la curva liquido-vapore si introducono due semplificazioni, che danno la forma usata nei conti.

**La prima.** Il volume molare del vapore è molto maggiore di quello del liquido, circa mille volte, quindi $\Delta V_m \approx V_{m,\text{vap}}$.

**La seconda.** Il vapore si comporta come un gas ideale, quindi $V_{m,\text{vap}} = RT/p$.

Sostituendo:

$$\frac{\mathrm{d}p}{\mathrm{d}T} = \frac{p\,\Delta H_{\text{vap}}}{RT^2} ,$$

che separando le variabili diventa

$$\frac{\mathrm{d}\ln p}{\mathrm{d}T} = \frac{\Delta H_{\text{vap}}}{RT^2} .$$

Questa è la relazione di Clausius-Clapeyron nella forma differenziale.

::: figura libro-ebollizione
{"w":670,"h":320,"items":[{"t":"axes","o":[90,280],"x":[560,"pressione (kPa)"],"y":[262,"temperatura (°C)"],"sx":88,"sy":0.6,"xt":[[0.5,"1"],[1.5,"10"],[2.5,"100"],[3.5,"1000"],[4.5,"10⁴"]],"yt":[[40,"0"],[140,"100"],[240,"200"],[340,"300"],[420,"380"]]},{"t":"plot","o":[90,280],"sx":88,"sy":0.6,"pts":[[0.28651,35.3947094],[0.33208,36.9495712],[0.37765,38.522543],[0.42322,40.1139431],[0.4688,41.7240972],[0.51437,43.3533388],[0.55994,45.0020093],[0.60551,46.6704584],[0.65108,48.3590441],[0.69665,50.0681332],[0.74223,51.7981014],[0.7878,53.5493337],[0.83337,55.3222244],[0.87894,57.117178],[0.92451,58.9346089],[0.97008,60.7749419],[1.01566,62.6386126],[1.06123,64.5260679],[1.1068,66.4377659],[1.15237,68.3741767],[1.19794,70.3357828],[1.24351,72.3230789],[1.28909,74.3365731],[1.33466,76.376787],[1.38023,78.4442559],[1.4258,80.5395295],[1.47137,82.6631728],[1.51695,84.8157657],[1.56252,86.9979042],[1.60809,89.2102009],[1.65366,91.4532854],[1.69923,93.7278047],[1.7448,96.0344245],[1.79038,98.373829],[1.83595,100.7467222],[1.88152,103.1538285],[1.92709,105.5958931],[1.97266,108.0736831],[2.01823,110.5879883],[2.06381,113.1396218],[2.10938,115.7294212],[2.15495,118.3582492],[2.20052,121.0269947],[2.24609,123.7365739],[2.29167,126.4879312],[2.33724,129.2820404],[2.38281,132.1199057],[2.42838,135.002563],[2.47395,137.9310812],[2.51952,140.9065636],[2.5651,143.9301491],[2.61067,147.0030135],[2.65624,150.1263716],[2.70181,153.3014782],[2.74738,156.5296302],[2.79295,159.812168],[2.83853,163.1504778],[2.8841,166.545993],[2.92967,170.0001969],[2.97524,173.5146242],[3.02081,177.0908638],[3.06639,180.7305609],[3.11196,184.4354196],[3.15753,188.2072056],[3.2031,192.047749],[3.24867,195.9589472],[3.29424,199.942768],[3.33982,204.0012531],[3.38539,208.1365213],[3.43096,212.3507725],[3.47653,216.6462913],[3.5221,221.0254514],[3.56767,225.4907197],[3.61325,230.0446612],[3.65882,234.6899438],[3.70439,239.4293434],[3.74996,244.2657496],[3.79553,249.2021716],[3.84111,254.2417441],[3.88668,259.3877345],[3.93225,264.6435495],[3.97782,270.0127428],[4.02339,275.499023],[4.06896,281.1062624],[4.11454,286.8385058],[4.16011,292.6999806],[4.20568,298.6951067],[4.25125,304.8285081],[4.29682,311.1050245],[4.34239,317.5297241],[4.38797,324.1079174],[4.43354,330.8451715],[4.47911,337.7473262],[4.52468,344.8205107],[4.57025,352.0711616],[4.61583,359.5060428],[4.6614,367.1322662],[4.70697,374.9573147],[4.75254,382.9890663],[4.79811,391.2358209],[4.84368,399.7063288]],"c":"force2","w":2.4},{"t":"circle","p":[115.2,256.0,4],"c":"force"},{"t":"circle","p":[141.0,250.2,4],"c":"force"},{"t":"circle","p":[178.1,241.0,4],"c":"force"},{"t":"circle","p":[222.0,228.5,4],"c":"force"},{"t":"circle","p":[268.4,212.9,4],"c":"force"},{"t":"circle","p":[310.5,196.0,4],"c":"force"},{"t":"circle","p":[336.5,183.9,4],"c":"force"},{"t":"circle","p":[398.0,148.1,4],"c":"force"},{"t":"circle","p":[451.0,105.8,4],"c":"force"},{"t":"circle","p":[505.2,46.0,4],"c":"force"},{"t":"circle","p":[516.2,31.6,4],"c":"force"},{"t":"text","p":[123.2,272.0],"s":"punto triplo","c":"force","size":11,"a":"start"},{"t":"text","p":[508.2,23.6],"s":"punto critico","c":"force","size":11,"a":"end"},{"t":"text","p":[260.4,204.9],"s":"Everest","c":"muted","size":11,"a":"end"},{"t":"text","p":[130,48],"s":"curva: Clausius-Clapeyron, 40,7 kJ/mol","c":"force2","size":11,"a":"start"},{"t":"text","p":[130,66],"s":"punti: tavole del vapore","c":"force","size":11,"a":"start"}]}
---
Temperatura di ebollizione dell'acqua in funzione della pressione, in scala logaritmica. La curva continua è il modello di Clausius-Clapeyron con $\Delta H_\mathrm{vap}=40{,}7\un{kJ/mol}$; i punti sono i valori delle tavole del vapore. L'accordo è ottimo vicino a $100\,^\circ\mathrm C$ e peggiora alle due estremità.
:::

## La forma integrata {#integrata}

Trattando l'entalpia di evaporazione come costante nell'intervallo considerato, l'integrazione fra due stati dà

$$\ln\frac{p_2}{p_1} = -\frac{\Delta H_{\text{vap}}}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right) .$$

La forma è comoda perché consente di ricavare la pressione di vapore a una temperatura conoscendola a un'altra, oppure di ricavare l'entalpia di evaporazione da due misure.

## Il conto sul pianeta {#conto}

Si applichi la relazione al caso del capitolo, con i dati di tavola dell'acqua.

Entalpia di evaporazione a cento gradi: 40,7 chilojoule per mole. Punto noto: 101 325 pascal a 373,15 kelvin.

Si cerca la temperatura alla quale la pressione di vapore eguaglia quella di {{pianeta}}, cioè {{pPa|0}} pascal.

$$\ln\frac{26\,946}{101\,325} = -\frac{40\,700}{8{,}314}\left(\frac{1}{T}-\frac{1}{373{,}15}\right) .$$

Il primo membro vale −1,325. Il coefficiente vale 4 895,4 kelvin. Quindi

$$\frac{1}{T} = \frac{1}{373{,}15} + \frac{1{,}325}{4\,895{,}4} = 2{,}6799\times10^{-3} + 2{,}7067\times10^{-4} = 2{,}9506\times10^{-3} ,$$

da cui $T = 338{,}9$ kelvin, cioè 65,8 gradi.

Il valore ottenuto con l'equazione di Antoine, che usa tre parametri invece di uno, vale {{Teb|1}} gradi. Lo scarto di meno di un grado misura la qualità delle due approssimazioni su un intervallo di trentacinque gradi.

## La curva di sublimazione {#sublimazione}

La stessa derivazione vale per la transizione solido-vapore, sostituendo l'entalpia di sublimazione a quella di evaporazione.

Per l'acqua l'entalpia di sublimazione vale 51,0 chilojoule per mole, cioè la somma di quella di fusione, 6,0, e di quella di evaporazione a zero gradi, 45,0.

La curva di sublimazione è quindi più ripida di quella di evaporazione, e le due si incontrano al punto triplo. Da lì in giù, verso temperature minori, esiste soltanto la sublimazione.

Il calcolo per i campi di penitenti, a {{Tc|1}} gradi, parte dal punto triplo, 611,7 pascal a 273,16 kelvin:

$$\ln\frac{p}{611{,}7} = -\frac{51\,000}{8{,}314}\left(\frac{1}{233{,}36}-\frac{1}{273{,}16}\right) = -6\,134{,}2 \times 6{,}243\times10^{-4} = -3{,}830 ,$$

da cui $p = 611{,}7 \times e^{-3{,}830} = 13{,}3$ pascal.

La pressione di vapore del ghiaccio alla temperatura media del pianeta vale quindi 13,3 pascal, contro gli 0,38 pascal di vapore effettivamente presenti nell'aria. Lo squilibrio è di un fattore trentacinque, e il ghiaccio sublima.

## Perché i penitenti hanno quella forma {#forma}

I campi di penitenti sono lame di ghiaccio inclinate verso la stella, alte qui fino a un metro e mezzo, separate da solchi.

La forma nasce da una retroazione. Una piccola depressione nella superficie del ghiaccio riflette la luce verso le proprie pareti, concentrandovi l'energia; il fondo della depressione riceve quindi più energia dei bordi e si approfondisce. Il processo si amplifica finché i solchi diventano profondi e le creste sottili.

La condizione perché accada è che il ghiaccio sublimi invece di fondere, perché l'acqua liquida scorrerebbe nel solco e lo riempirebbe. I penitenti sono quindi un indicatore visibile delle condizioni di questo pianeta: dove crescono, l'acqua liquida non si forma.

## Quando l'approssimazione cade {#cade}

La derivazione ha usato tre ipotesi, e ciascuna cade in condizioni che vale la pena di riconoscere.

**Il volume del liquido trascurabile.** Vale finché il vapore è molto meno denso del liquido, cioè lontano dal punto critico. Avvicinandosi al punto critico, che per l'acqua sta a 374 gradi e 221 bar, i due volumi convergono e la relazione perde validità.

**Il gas ideale.** Vale a pressioni basse. A pressioni dell'ordine di decine di bar il vapore si discosta, e il fattore di compressibilità scende sotto 0,9.

**L'entalpia costante.** L'entalpia di evaporazione dell'acqua vale 45,0 chilojoule per mole a zero gradi e 40,7 a cento, cioè cala del dieci per cento. L'ipotesi introduce quindi un errore che cresce con l'ampiezza dell'intervallo.

L'equazione di Antoine, che il modulo sull'esperimento ha usato, evita la terza approssimazione con tre parametri adattati ai dati sperimentali, e per questo dà risultati migliori su intervalli ampi.

| Metodo | Parametri | Errore tipico su 50 °C | Errore tipico su 200 °C |
|---|---|---|---|
| Clausius-Clapeyron integrata | 1 | 1 % | 10 % |
| Antoine | 3 | 0,2 % | 1 % |
| equazioni di stato complete | oltre 20 | sotto 0,05 % | sotto 0,1 % |

## Il diagramma completo dell'acqua {#diagramma}

La derivazione dà una curva alla volta, e il diagramma di fase le mette insieme.

Tre curve partono dal punto triplo: la curva di fusione, quasi verticale, che separa solido e liquido; la curva di evaporazione, che separa liquido e vapore e termina al punto critico; la curva di sublimazione, che separa solido e vapore e scende verso lo zero assoluto.

La curva di fusione dell'acqua ha una particolarità, legata alla densità del ghiaccio. L'equazione di Clapeyron dà

$$\frac{\mathrm{d}p}{\mathrm{d}T} = \frac{\Delta H_{\text{fus}}}{T\,\Delta V_{\text{fus}}} ,$$

e per l'acqua il volume molare diminuisce fondendo, perché il liquido è più denso del solido. Il denominatore è quindi negativo, e la pendenza della curva di fusione è negativa: aumentando la pressione, la temperatura di fusione scende.

Il conto dà il valore. Con $\Delta H_{\text{fus}} = 6\,010$ joule per mole, $T = 273{,}15$ kelvin e $\Delta V_{\text{fus}} = -1{,}63\times10^{-6}$ metri cubi per mole:

$$\frac{\mathrm{d}p}{\mathrm{d}T} = \frac{6\,010}{273{,}15 \times (-1{,}63\times10^{-6})} = -1{,}35\times10^{7} \text{ Pa/K} ,$$

cioè servono 135 bar per abbassare di un grado la temperatura di fusione.

Il valore smentisce una spiegazione diffusa del pattinaggio sul ghiaccio: il peso di un pattinatore produce pressioni dell'ordine di dieci o venti bar, che abbassano la fusione di un decimo di grado scarso. Lo scivolamento dipende dall'attrito e da uno strato liquido presente già prima.

## La curva di fusione su questo pianeta {#qui}

La pendenza negativa ha una conseguenza interessante per l'acqua profonda.

A 2 840 metri la pressione litostatica vale 586 bar, quindi la temperatura di fusione scende di $586/135 = 4{,}3$ gradi, cioè a meno 4,3 gradi invece di zero.

La profondità alla quale l'acqua diventa liquida è quindi minore di quella calcolata nel modulo sui dati, che usava zero gradi: con la correzione, lo strato liquido comincia attorno ai 2 530 metri invece che a 2 840.

La correzione è del dieci per cento, e aumenta il volume d'acqua stimato di circa un quarto, perché i trecento metri aggiuntivi sono quelli con porosità maggiore.

## Domande {#esercizi}

::: esercizio Le due approssimazioni [medio]
Quali due approssimazioni portano dall'equazione di Clapeyron a quella di Clausius-Clapeyron?
>>> soluzione
Che il volume molare del liquido sia trascurabile rispetto a quello del vapore, e che il vapore si comporti come un gas ideale.
:::

::: esercizio L'entalpia da due misure [avanzato]
La pressione di vapore dell'acqua vale 2,34 kPa a 20 °C e 7,38 kPa a 40 °C. Ricava l'entalpia di evaporazione.
>>> soluzione
$\ln(7{,}38/2{,}34) = 1{,}149$. $(1/293{,}15 - 1/313{,}15) = 2{,}179\times10^{-4}$. Quindi $\Delta H = 8{,}314 \times 1{,}149/2{,}179\times10^{-4} = 4{,}38\times10^{4}$ joule per mole, cioè 43,8 chilojoule per mole.
:::

::: esercizio La curva più ripida [medio]
Perché la curva di sublimazione è più ripida di quella di evaporazione?
>>> soluzione
Perché la pendenza è proporzionale all'entalpia della transizione, e l'entalpia di sublimazione, 51,0 chilojoule per mole, somma quella di fusione e quella di evaporazione, quindi supera i 45,0 dell'evaporazione.
:::

::: esercizio I penitenti come indicatore [avanzato]
Perché la presenza di penitenti indica che l'acqua liquida non si forma?
>>> soluzione
Perché la loro formazione richiede che il ghiaccio sublimi: l'acqua liquida scorrerebbe nei solchi riempiendoli e interrompendo la retroazione che li approfondisce.
:::
