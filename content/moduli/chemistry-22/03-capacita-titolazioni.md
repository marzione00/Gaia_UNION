---
id: m03
titolo: Capacità tamponante e titolazioni
sottotitolo: Quanto un tampone assorbe prima di cedere, e la curva che ne descrive il cedimento
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: capacità tamponante; aggiunta di acido forte; aggiunta di base forte; titolazione acido-base; punto di equivalenza; punto di semiequivalenza; curva di titolazione; acido poliprotico; indicatore
fonti: D. D. Van Slyke, On the Measurement of Buffer Values, Journal of Biological Chemistry 52 (1922) 525-570; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitoli 9 e 14; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 17-3 e 17-4; A. I. Vogel, Vogel’s Textbook of Quantitative Chemical Analysis, 6ª edizione, Prentice Hall, 2000, capitolo 10; Libro della galassia, capitolo «Soluzioni tampone», sezioni «Capacità tamponante» e «Le titolazioni acido-base»
---

## Quanto un tampone assorbe {#assorbe}

Un tampone resiste finché entrambe le specie della coppia sono presenti, e cede quando una delle due si esaurisce. La grandezza che misura la resistenza si chiama **capacità tamponante**, e si definisce come la quantità di base forte, in moli per litro, necessaria ad alzare il pH di una unità:

$$\beta = \frac{\mathrm{d}n_{\mathrm{OH^-}}}{\mathrm{d\,pH}} .$$

La definizione è differenziale, cioè vale per aggiunte piccole, e nella pratica si usa anche la forma integrata, cioè quanta base serve per alzare il pH di una unità a partire dal valore iniziale.

La capacità si calcola, e per una coppia con concentrazione totale $C$ vale

$$\beta = 2{,}303\,C\,\frac{K_a[\mathrm{H^+}]}{(K_a + [\mathrm{H^+}])^2} ,$$

formula che Donald Van Slyke ricavò nel 1922 e che il modulo sulla dimostrazione deriva.

## Dove la capacità è massima {#massima}

La formula ha un massimo, e trovarlo è l'esercizio che spiega perché i tamponi si usino al loro pKa.

Derivando rispetto alla concentrazione di ioni idrogeno e annullando, si trova che il massimo cade dove $[\mathrm{H^+}] = K_a$, cioè dove pH uguale pKa. Sostituendo, il valore massimo vale

$$\beta_{\max} = \frac{2{,}303\,C}{4} = 0{,}576\,C .$$

Il risultato è comodo: la capacità massima di un tampone vale poco meno di sei decimi della sua concentrazione totale. Un tampone 0,10 molari al suo pKa assorbe quindi 0,058 moli al litro di base forte per alzare il pH di una unità.

La capacità cala allontanandosi dal pKa, e la tabella dà la misura del calo.

| pH − pKa | Capacità relativa al massimo |
|---|---|
| 0 | 1,000 |
| ±0,5 | 0,730 |
| ±1,0 | 0,331 |
| ±1,5 | 0,119 |
| ±2,0 | 0,039 |

A una unità dal pKa la capacità è scesa a un terzo, e a due unità a un venticinquesimo scarso. La convenzione dell'intervallo di tamponamento, cioè pKa più o meno uno, corrisponde quindi alla regione in cui la capacità vale almeno un terzo del massimo.

::: figura libro-capacita
{"w":680,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[215,""],"sx":48,"sy":2600,"xt":[[0.5,"2"],[2.5,"4"],[4.5,"6"],[6.5,"8"],[8.5,"10"],[10.5,"12"]],"yt":[[0.02,"0,02"],[0.04,"0,04"],[0.06,"0,06"]]},{"t":"text","p":[40,28],"s":"capacità tamponante (mol/(L·pH))","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"pH","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":48,"sy":2600,"pts":[[0.3,0.0367611],[0.32,0.0351305],[0.34,0.0335746],[0.36,0.0320898],[0.38,0.0306731],[0.4,0.0293214],[0.42,0.0280319],[0.44,0.0268019],[0.46,0.0256287],[0.48,0.0245099],[0.5,0.0234431],[0.52,0.0224259],[0.54,0.0214564],[0.56,0.0205323],[0.58,0.0196518],[0.6,0.0188129],[0.62,0.0180139],[0.64,0.0172532],[0.66,0.016529],[0.68,0.0158398],[0.7,0.0151842],[0.72,0.0145608],[0.74,0.0139683],[0.76,0.0134053],[0.78,0.0128708],[0.8,0.0123635],[0.82,0.0118825],[0.84,0.0114266],[0.86,0.0109948],[0.88,0.0105864],[0.9,0.0102003],[0.92,0.0098359],[0.94,0.0094922],[0.96,0.0091686],[0.98,0.0088643],[1.0,0.0085788],[1.02,0.0083114],[1.04,0.0080615],[1.06,0.0078286],[1.08,0.0076122],[1.1,0.0074118],[1.12,0.007227],[1.14,0.0070573],[1.16,0.0069024],[1.18,0.006762],[1.2,0.0066357],[1.22,0.0065233],[1.24,0.0064244],[1.26,0.0063389],[1.28,0.0062666],[1.3,0.0062072],[1.32,0.0061606],[1.34,0.0061266],[1.36,0.0061053],[1.38,0.0060964],[1.4,0.0060999],[1.42,0.0061158],[1.44,0.0061441],[1.46,0.0061847],[1.48,0.0062377],[1.5,0.0063031],[1.52,0.006381],[1.54,0.0064715],[1.56,0.0065746],[1.58,0.0066905],[1.6,0.0068194],[1.62,0.0069613],[1.64,0.0071165],[1.66,0.0072852],[1.68,0.0074675],[1.7,0.0076637],[1.72,0.007874],[1.74,0.0080987],[1.76,0.0083381],[1.78,0.0085923],[1.8,0.0088618],[1.82,0.0091468],[1.84,0.0094476],[1.86,0.0097646],[1.88,0.010098],[1.9,0.0104482],[1.92,0.0108156],[1.94,0.0112004],[1.96,0.0116031],[1.98,0.0120239],[2.0,0.0124632],[2.02,0.0129214],[2.04,0.0133986],[2.06,0.0138954],[2.08,0.0144118],[2.1,0.0149484],[2.12,0.0155052],[2.14,0.0160825],[2.16,0.0166806],[2.18,0.0172995],[2.2,0.0179396],[2.22,0.0186008],[2.24,0.0192832],[2.26,0.0199868],[2.28,0.0207117],[2.3,0.0214576],[2.32,0.0222244],[2.34,0.0230119],[2.36,0.0238198],[2.38,0.0246477],[2.4,0.0254951],[2.42,0.0263615],[2.44,0.0272462],[2.46,0.0281484],[2.48,0.0290673],[2.5,0.0300019],[2.52,0.0309512],[2.54,0.0319139],[2.56,0.0328888],[2.58,0.0338744],[2.6,0.0348691],[2.62,0.0358712],[2.64,0.0368791],[2.66,0.0378906],[2.68,0.0389039],[2.7,0.0399167],[2.72,0.0409267],[2.74,0.0419316],[2.76,0.0429289],[2.78,0.043916],[2.8,0.0448902],[2.82,0.0458489],[2.84,0.0467892],[2.86,0.0477083],[2.88,0.0486034],[2.9,0.0494715],[2.92,0.0503099],[2.94,0.0511155],[2.96,0.0518857],[2.98,0.0526177],[3.0,0.0533087],[3.02,0.0539562],[3.04,0.0545577],[3.06,0.0551108],[3.08,0.0556134],[3.1,0.0560635],[3.12,0.0564592],[3.14,0.0567988],[3.16,0.057081],[3.18,0.0573046],[3.2,0.0574686],[3.22,0.0575722],[3.24,0.0576152],[3.26,0.0575972],[3.28,0.0575184],[3.3,0.057379],[3.32,0.0571796],[3.34,0.0569211],[3.36,0.0566045],[3.38,0.0562312],[3.4,0.0558026],[3.42,0.0553205],[3.44,0.0547868],[3.46,0.0542036],[3.48,0.0535732],[3.5,0.052898],[3.52,0.0521806],[3.54,0.0514234],[3.56,0.0506294],[3.58,0.0498012],[3.6,0.0489417],[3.62,0.0480537],[3.64,0.0471402],[3.66,0.0462039],[3.68,0.0452478],[3.7,0.0442746],[3.72,0.043287],[3.74,0.0422877],[3.76,0.0412794],[3.78,0.0402646],[3.8,0.0392455],[3.82,0.0382247],[3.84,0.0372042],[3.86,0.0361862],[3.88,0.0351726],[3.9,0.0341653],[3.92,0.033166],[3.94,0.0321762],[3.96,0.0311975],[3.98,0.0302312],[4.0,0.0292786],[4.02,0.0283406],[4.04,0.0274185],[4.06,0.0265129],[4.08,0.0256247],[4.1,0.0247547],[4.12,0.0239032],[4.14,0.0230709],[4.16,0.0222581],[4.18,0.0214652],[4.2,0.0206923],[4.22,0.0199397],[4.24,0.0192073],[4.26,0.0184954],[4.28,0.0178037],[4.3,0.0171323],[4.32,0.0164811],[4.34,0.0158498],[4.36,0.0152382],[4.38,0.0146461],[4.4,0.0140732],[4.42,0.0135192],[4.44,0.0129838],[4.46,0.0124666],[4.48,0.0119673],[4.5,0.0114854],[4.52,0.0110206],[4.54,0.0105725],[4.56,0.0101406],[4.58,0.0097246],[4.6,0.0093239],[4.62,0.0089383],[4.64,0.0085671],[4.66,0.0082101],[4.68,0.0078668],[4.7,0.0075367],[4.72,0.0072195],[4.74,0.0069147],[4.76,0.0066219],[4.78,0.0063408],[4.8,0.0060709],[4.82,0.0058118],[4.84,0.0055632],[4.86,0.0053247],[4.88,0.0050959],[4.9,0.0048765],[4.92,0.0046661],[4.94,0.0044644],[4.96,0.0042711],[4.98,0.0040858],[5.0,0.0039083],[5.02,0.0037382],[5.04,0.0035752],[5.06,0.0034192],[5.08,0.0032697],[5.1,0.0031266],[5.12,0.0029896],[5.14,0.0028585],[5.16,0.0027329],[5.18,0.0026127],[5.2,0.0024977],[5.22,0.0023877],[5.24,0.0022824],[5.26,0.0021816],[5.28,0.0020853],[5.3,0.0019931],[5.32,0.0019049],[5.34,0.0018205],[5.36,0.0017398],[5.38,0.0016627],[5.4,0.0015889],[5.42,0.0015184],[5.44,0.0014509],[5.46,0.0013864],[5.48,0.0013248],[5.5,0.0012658],[5.52,0.0012095],[5.54,0.0011556],[5.56,0.0011041],[5.58,0.0010549],[5.6,0.0010079],[5.62,0.0009629],[5.64,0.0009199],[5.66,0.0008789],[5.68,0.0008396],[5.7,0.0008022],[5.72,0.0007663],[5.74,0.0007321],[5.76,0.0006994],[5.78,0.0006681],[5.8,0.0006383],[5.82,0.0006097],[5.84,0.0005825],[5.86,0.0005564],[5.88,0.0005315],[5.9,0.0005078],[5.92,0.0004851],[5.94,0.0004634],[5.96,0.0004427],[5.98,0.0004229],[6.0,0.000404],[6.02,0.0003859],[6.04,0.0003687],[6.06,0.0003522],[6.08,0.0003365],[6.1,0.0003215],[6.12,0.0003071],[6.14,0.0002934],[6.16,0.0002803],[6.18,0.0002678],[6.2,0.0002559],[6.22,0.0002445],[6.24,0.0002337],[6.26,0.0002233],[6.28,0.0002134],[6.3,0.0002039],[6.32,0.0001949],[6.34,0.0001863],[6.36,0.000178],[6.38,0.0001702],[6.4,0.0001627],[6.42,0.0001556],[6.44,0.0001487],[6.46,0.0001422],[6.48,0.000136],[6.5,0.0001301],[6.52,0.0001245],[6.54,0.0001191],[6.56,0.000114],[6.58,0.0001091],[6.6,0.0001045],[6.62,0.0001],[6.64,9.58e-05],[6.66,9.18e-05],[6.68,8.8e-05],[6.7,8.43e-05],[6.72,8.09e-05],[6.74,7.76e-05],[6.76,7.45e-05],[6.78,7.15e-05],[6.8,6.87e-05],[6.82,6.6e-05],[6.84,6.35e-05],[6.86,6.11e-05],[6.88,5.88e-05],[6.9,5.67e-05],[6.92,5.47e-05],[6.94,5.28e-05],[6.96,5.1e-05],[6.98,4.93e-05],[7.0,4.77e-05],[7.02,4.63e-05],[7.04,4.49e-05],[7.06,4.36e-05],[7.08,4.24e-05],[7.1,4.13e-05],[7.12,4.03e-05],[7.14,3.94e-05],[7.16,3.85e-05],[7.18,3.78e-05],[7.2,3.71e-05],[7.22,3.65e-05],[7.24,3.59e-05],[7.26,3.55e-05],[7.28,3.51e-05],[7.3,3.48e-05],[7.32,3.46e-05],[7.34,3.44e-05],[7.36,3.43e-05],[7.38,3.43e-05],[7.4,3.44e-05],[7.42,3.45e-05],[7.44,3.47e-05],[7.46,3.5e-05],[7.48,3.54e-05],[7.5,3.58e-05],[7.52,3.63e-05],[7.54,3.69e-05],[7.56,3.76e-05],[7.58,3.83e-05],[7.6,3.92e-05],[7.62,4.01e-05],[7.64,4.11e-05],[7.66,4.21e-05],[7.68,4.33e-05],[7.7,4.46e-05],[7.72,4.59e-05],[7.74,4.74e-05],[7.76,4.89e-05],[7.78,5.06e-05],[7.8,5.24e-05],[7.82,5.42e-05],[7.84,5.62e-05],[7.86,5.83e-05],[7.88,6.06e-05],[7.9,6.29e-05],[7.92,6.54e-05],[7.94,6.81e-05],[7.96,7.09e-05],[7.98,7.38e-05],[8.0,7.69e-05],[8.02,8.01e-05],[8.04,8.35e-05],[8.06,8.71e-05],[8.08,9.09e-05],[8.1,9.49e-05],[8.12,9.91e-05],[8.14,0.0001035],[8.16,0.0001081],[8.18,0.0001129],[8.2,0.000118],[8.22,0.0001233],[8.24,0.0001289],[8.26,0.0001347],[8.28,0.0001409],[8.3,0.0001473],[8.32,0.0001541],[8.34,0.0001612],[8.36,0.0001686],[8.38,0.0001764],[8.4,0.0001845],[8.42,0.0001931],[8.44,0.0002021],[8.46,0.0002114],[8.48,0.0002213],[8.5,0.0002316],[8.52,0.0002424],[8.54,0.0002537],[8.56,0.0002655],[8.58,0.0002779],[8.6,0.0002909],[8.62,0.0003046],[8.64,0.0003188],[8.66,0.0003338],[8.68,0.0003494],[8.7,0.0003658],[8.72,0.000383],[8.74,0.000401],[8.76,0.0004198],[8.78,0.0004395],[8.8,0.0004602],[8.82,0.0004818],[8.84,0.0005044],[8.86,0.0005281],[8.88,0.000553],[8.9,0.000579],[8.92,0.0006062],[8.94,0.0006348],[8.96,0.0006646],[8.98,0.0006959],[9.0,0.0007287],[9.02,0.000763],[9.04,0.0007989],[9.06,0.0008365],[9.08,0.0008759],[9.1,0.0009172],[9.12,0.0009604],[9.14,0.0010056],[9.16,0.001053],[9.18,0.0011026],[9.2,0.0011545],[9.22,0.0012089],[9.24,0.0012658],[9.26,0.0013255],[9.28,0.0013879],[9.3,0.0014533],[9.32,0.0015218],[9.34,0.0015935],[9.36,0.0016686],[9.38,0.0017472],[9.4,0.0018295],[9.42,0.0019157],[9.44,0.002006],[9.46,0.0021005],[9.48,0.0021995],[9.5,0.0023031],[9.52,0.0024117],[9.54,0.0025253],[9.56,0.0026443],[9.58,0.0027689],[9.6,0.0028994],[9.62,0.003036],[9.64,0.0031791],[9.66,0.0033289],[9.68,0.0034858],[9.7,0.0036501],[9.72,0.0038221],[9.74,0.0040022],[9.76,0.0041908],[9.78,0.0043883],[9.8,0.0045952],[9.82,0.0048117],[9.84,0.0050385],[9.86,0.0052759],[9.88,0.0055246],[9.9,0.0057849],[9.92,0.0060576],[9.94,0.006343],[9.96,0.006642],[9.98,0.006955],[10.0,0.0072828],[10.02,0.007626],[10.04,0.0079854],[10.06,0.0083617],[10.08,0.0087558],[10.1,0.0091684],[10.12,0.0096005],[10.14,0.010053],[10.16,0.0105268],[10.18,0.0110229],[10.2,0.0115424],[10.22,0.0120863],[10.24,0.0126559],[10.26,0.0132524],[10.28,0.013877],[10.3,0.014531],[10.32,0.0152158],[10.34,0.0159329],[10.36,0.0166838],[10.38,0.0174701],[10.4,0.0182934],[10.42,0.0191555],[10.44,0.0200583],[10.46,0.0210036],[10.48,0.0219935],[10.5,0.02303]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":48,"sy":2600,"pts":[[3.24473,0],[3.24473,0.0576165]],"c":"muted","w":1,"dash":true},{"t":"text","p":[245.7,96.2],"s":"massimo a pH = pKₐ","c":"force4","size":12,"a":"start"},{"t":"text","p":[94.8,146.4],"s":"H₃O⁺","c":"muted","size":11,"a":"start"},{"t":"text","p":[576.0,184.1],"s":"OH⁻","c":"muted","size":11,"a":"end"}]}
---
Capacità tamponante di una soluzione che contiene in totale $0{,}10\un{mol/L}$ di acido acetico e acetato, in funzione del pH. Il massimo cade a $\mathrm{pH}=\mathrm pK_\mathrm a=4{,}74$. Agli estremi della scala la capacità risale per l'effetto dello ione ossonio, a pH bassi, e dello ione idrossido, a pH alti, presenti in concentrazione elevata.
:::

## La curva di titolazione {#curva}

Aggiungendo base forte a un acido debole, il pH percorre una curva che contiene tutta la chimica dei tamponi, e vale la pena di leggerla punto per punto.

Si consideri la titolazione di 25,0 millilitri di acido acetico 0,100 molari con idrossido di sodio 0,100 molari.

**All'inizio**, prima di ogni aggiunta, la soluzione contiene il solo acido debole: il pH vale 2,87, come il calcolo del pianeta precedente dà.

**Dopo le prime aggiunte** la soluzione contiene acido e acetato, cioè è un tampone, e il pH si calcola con l'equazione di Henderson-Hasselbalch dal rapporto fra la base aggiunta e l'acido residuo.

**A metà strada**, dopo 12,5 millilitri, metà dell'acido è stato convertito in acetato: le due specie sono equimolari e il pH eguaglia il pKa, cioè 4,74. Questo punto si chiama **punto di semiequivalenza** ed è il modo più semplice per misurare un pKa.

**Al punto di equivalenza**, dopo 25,0 millilitri, tutto l'acido è stato convertito in acetato. La soluzione contiene la sola base coniugata, 0,0500 molari dopo la diluizione, e il suo pH è basico: il calcolo dà 8,72.

**Oltre l'equivalenza** il pH è determinato dall'eccesso di base forte, e la curva sale lentamente verso il pH della soluzione di idrossido.

::: figura libro-debole
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[215,""],"sx":10.4,"sy":15,"xt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"],[50,"50"]],"yt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"],[14,"14"]]},{"t":"text","p":[40,28],"s":"pH","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"NaOH 0,100 M aggiunto (mL)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":10.4,"sy":15,"pts":[[0.0,2.8752771],[0.1,2.9414964],[0.2,3.0062901],[0.3,3.0685463],[0.4,3.1275331],[0.5,3.1828964],[0.6,3.2345774],[0.7,3.2827087],[0.8,3.3275272],[0.9,3.3693137],[1.0,3.4083559],[1.1,3.4449285],[1.2,3.4792838],[1.3,3.5116486],[1.4,3.5422243],[1.5,3.5711885],[1.6,3.5986972],[1.7,3.6248877],[1.8,3.6498807],[1.9,3.6737823],[2.0,3.6966865],[2.1,3.7186764],[2.2,3.7398259],[2.3,3.7602006],[2.4,3.7798595],[2.5,3.7988551],[2.6,3.8172349],[2.7,3.8350416],[2.8,3.8523139],[2.9,3.8690867],[3.0,3.885392],[3.1,3.9012589],[3.2,3.9167138],[3.3,3.9317811],[3.4,3.9464831],[3.5,3.9608405],[3.6,3.9748721],[3.7,3.9885954],[3.8,4.0020267],[3.9,4.015181],[4.0,4.0280723],[4.1,4.0407136],[4.2,4.0531169],[4.3,4.0652936],[4.4,4.0772543],[4.5,4.0890089],[4.6,4.1005666],[4.7,4.1119363],[4.8,4.1231261],[4.9,4.1341437],[5.0,4.1449964],[5.1,4.1556911],[5.2,4.1662343],[5.3,4.1766322],[5.4,4.1868904],[5.5,4.1970147],[5.6,4.2070102],[5.7,4.2168818],[5.8,4.2266343],[5.9,4.2362722],[6.0,4.2457999],[6.1,4.2552213],[6.2,4.2645404],[6.3,4.2737609],[6.4,4.2828863],[6.5,4.2919202],[6.6,4.3008657],[6.7,4.3097259],[6.8,4.318504],[6.9,4.3272027],[7.0,4.3358248],[7.1,4.344373],[7.2,4.3528498],[7.3,4.3612577],[7.4,4.3695992],[7.5,4.3778764],[7.6,4.3860915],[7.7,4.3942468],[7.8,4.4023442],[7.9,4.4103858],[8.0,4.4183735],[8.1,4.4263091],[8.2,4.4341945],[8.3,4.4420314],[8.4,4.4498215],[8.5,4.4575664],[8.6,4.4652678],[8.7,4.4729273],[8.8,4.4805462],[8.9,4.4881262],[9.0,4.4956686],[9.1,4.5031748],[9.2,4.5106463],[9.3,4.5180843],[9.4,4.5254901],[9.5,4.532865],[9.6,4.5402103],[9.7,4.5475272],[9.8,4.5548168],[9.9,4.5620804],[10.0,4.5693191],[10.1,4.5765339],[10.2,4.5837261],[10.3,4.5908966],[10.4,4.5980466],[10.5,4.6051771],[10.6,4.6122891],[10.7,4.6193837],[10.8,4.6264618],[10.9,4.6335245],[11.0,4.6405728],[11.1,4.6476075],[11.2,4.6546296],[11.3,4.6616402],[11.4,4.6686401],[11.5,4.6756302],[11.6,4.6826116],[11.7,4.689585],[11.8,4.6965514],[11.9,4.7035118],[12.0,4.7104669],[12.1,4.7174178],[12.2,4.7243652],[12.3,4.7313102],[12.4,4.7382535],[12.5,4.745196],[12.6,4.7521387],[12.7,4.7590824],[12.8,4.766028],[12.9,4.7729765],[13.0,4.7799286],[13.1,4.7868853],[13.2,4.7938475],[13.3,4.800816],[13.4,4.8077918],[13.5,4.8147759],[13.6,4.821769],[13.7,4.8287722],[13.8,4.8357864],[13.9,4.8428124],[14.0,4.8498514],[14.1,4.8569041],[14.2,4.8639717],[14.3,4.871055],[14.4,4.8781551],[14.5,4.8852731],[14.6,4.8924098],[14.7,4.8995664],[14.8,4.9067439],[14.9,4.9139433],[15.0,4.9211659],[15.1,4.9284127],[15.2,4.9356848],[15.3,4.9429834],[15.4,4.9503096],[15.5,4.9576648],[15.6,4.96505],[15.7,4.9724667],[15.8,4.9799159],[15.9,4.9873992],[16.0,4.9949177],[16.1,5.002473],[16.2,5.0100664],[16.3,5.0176994],[16.4,5.0253735],[16.5,5.0330902],[16.6,5.0408511],[16.7,5.0486579],[16.8,5.0565122],[16.9,5.0644157],[17.0,5.0723703],[17.1,5.0803777],[17.2,5.0884399],[17.3,5.0965589],[17.4,5.1047367],[17.5,5.1129753],[17.6,5.121277],[17.7,5.1296441],[17.8,5.1380788],[17.9,5.1465837],[18.0,5.1551612],[18.1,5.1638139],[18.2,5.1725447],[18.3,5.1813563],[18.4,5.1902517],[18.5,5.1992341],[18.6,5.2083066],[18.7,5.2174726],[18.8,5.2267357],[18.9,5.2360995],[19.0,5.2455679],[19.1,5.2551449],[19.2,5.2648349],[19.3,5.2746422],[19.4,5.2845716],[19.5,5.294628],[19.6,5.3048165],[19.7,5.3151428],[19.8,5.3256125],[19.9,5.3362318],[20.0,5.3470072],[20.1,5.3579454],[20.2,5.3690539],[20.3,5.3803403],[20.4,5.3918128],[20.5,5.4034802],[20.6,5.4153518],[20.7,5.4274376],[20.8,5.4397482],[20.9,5.4522951],[21.0,5.4650904],[21.1,5.4781475],[21.2,5.4914804],[21.3,5.5051046],[21.4,5.5190365],[21.5,5.5332942],[21.6,5.5478972],[21.7,5.5628668],[21.8,5.5782261],[21.9,5.5940007],[22.0,5.6102183],[22.1,5.6269098],[22.2,5.6441092],[22.3,5.661854],[22.4,5.6801863],[22.5,5.6991529],[22.6,5.7188063],[22.7,5.7392058],[22.8,5.7604187],[22.9,5.7825215],[23.0,5.8056019],[23.1,5.8297612],[23.2,5.855117],[23.3,5.8818073],[23.4,5.9099949],[23.5,5.9398744],[23.6,5.9716805],[23.7,6.0057002],[23.8,6.0422895],[23.9,6.0818975],[24.0,6.125102],[24.1,6.1726635],[24.2,6.2256124],[24.3,6.2853928],[24.4,6.3541199],[24.5,6.4350728],[24.6,6.5337441],[24.7,6.6604291],[24.8,6.8382323],[24.9,7.1407833],[25.0,8.721904],[25.1,10.3004643],[25.2,10.600402],[25.3,10.775587],[25.4,10.8996485],[25.5,10.9956908],[25.6,11.0740092],[25.7,11.1400963],[25.8,11.1972311],[25.9,11.2475285],[26.0,11.2924329],[26.1,11.3329743],[26.2,11.3699134],[26.3,11.4038278],[26.4,11.4351665],[26.5,11.4642854],[26.6,11.4914715],[26.7,11.5169595],[26.8,11.5409437],[26.9,11.5635871],[27.0,11.5850274],[27.1,11.6053823],[27.2,11.6247528],[27.3,11.6432267],[27.4,11.6608805],[27.5,11.6777812],[27.6,11.6939881],[27.7,11.7095536],[27.8,11.7245245],[27.9,11.7389427],[28.0,11.7528457],[28.1,11.7662675],[28.2,11.7792387],[28.3,11.791787],[28.4,11.8039379],[28.5,11.8157145],[28.6,11.827138],[28.7,11.8382277],[28.8,11.8490015],[28.9,11.8594761],[29.0,11.8696664],[29.1,11.8795868],[29.2,11.8892502],[29.3,11.8986688],[29.4,11.9078539],[29.5,11.9168162],[29.6,11.9255653],[29.7,11.9341107],[29.8,11.9424608],[29.9,11.9506239],[30.0,11.9586074],[30.1,11.9664187],[30.2,11.9740644],[30.3,11.9815509],[30.4,11.9888841],[30.5,11.9960698],[30.6,12.0031133],[30.7,12.0100198],[30.8,12.0167939],[30.9,12.0234403],[31.0,12.0299633],[31.1,12.0363671],[31.2,12.0426555],[31.3,12.0488322],[31.4,12.054901],[31.5,12.060865],[31.6,12.0667276],[31.7,12.0724918],[31.8,12.0781607],[31.9,12.0837369],[32.0,12.0892233],[32.1,12.0946223],[32.2,12.0999365],[32.3,12.1051683],[32.4,12.1103199],[32.5,12.1153935],[32.6,12.1203912],[32.7,12.125315],[32.8,12.1301668],[32.9,12.1349486],[33.0,12.139662],[33.1,12.1443089],[33.2,12.1488909],[33.3,12.1534096],[33.4,12.1578665],[33.5,12.1622631],[33.6,12.1666009],[33.7,12.1708812],[33.8,12.1751054],[33.9,12.1792748],[34.0,12.1833905],[34.1,12.187454],[34.2,12.1914662],[34.3,12.1954283],[34.4,12.1993414],[34.5,12.2032067],[34.6,12.207025],[34.7,12.2107974],[34.8,12.2145249],[34.9,12.2182084],[35.0,12.2218488],[35.1,12.2254469],[35.2,12.2290037],[35.3,12.2325199],[35.4,12.2359964],[35.5,12.239434],[35.6,12.2428333],[35.7,12.2461951],[35.8,12.2495202],[35.9,12.2528092],[36.0,12.2560629],[36.1,12.2592818],[36.2,12.2624666],[36.3,12.265618],[36.4,12.2687365],[36.5,12.2718228],[36.6,12.2748773],[36.7,12.2779007],[36.8,12.2808936],[36.9,12.2838563],[37.0,12.2867896],[37.1,12.2896938],[37.2,12.2925695],[37.3,12.2954171],[37.4,12.2982371],[37.5,12.30103],[37.6,12.3037962],[37.7,12.3065362],[37.8,12.3092503],[37.9,12.3119391],[38.0,12.3146028],[38.1,12.317242],[38.2,12.3198569],[38.3,12.322448],[38.4,12.3250156],[38.5,12.3275601],[38.6,12.3300818],[38.7,12.3325812],[38.8,12.3350584],[38.9,12.337514],[39.0,12.3399481],[39.1,12.3423611],[39.2,12.3447533],[39.3,12.3471251],[39.4,12.3494766],[39.5,12.3518083],[39.6,12.3541204],[39.7,12.3564131],[39.8,12.3586867],[39.9,12.3609416],[40.0,12.3631779],[40.1,12.365396],[40.2,12.367596],[40.3,12.3697783],[40.4,12.371943],[40.5,12.3740904],[40.6,12.3762208],[40.7,12.3783343],[40.8,12.3804312],[40.9,12.3825117],[41.0,12.3845761],[41.1,12.3866244],[41.2,12.388657],[41.3,12.3906741],[41.4,12.3926758],[41.5,12.3946623],[41.6,12.3966339],[41.7,12.3985907],[41.8,12.4005328],[41.9,12.4024606],[42.0,12.4043741],[42.1,12.4062736],[42.2,12.4081592],[42.3,12.4100311],[42.4,12.4118894],[42.5,12.4137343],[42.6,12.415566],[42.7,12.4173846],[42.8,12.4191903],[42.9,12.4209833],[43.0,12.4227636],[43.1,12.4245315],[43.2,12.426287],[43.3,12.4280304],[43.4,12.4297617],[43.5,12.4314812],[43.6,12.4331888],[43.7,12.4348849],[43.8,12.4365694],[43.9,12.4382426],[44.0,12.4399045],[44.1,12.4415553],[44.2,12.4431951],[44.3,12.4448241],[44.4,12.4464423],[44.5,12.4480498],[44.6,12.4496468],[44.7,12.4512335],[44.8,12.4528098],[44.9,12.4543759],[45.0,12.455932],[45.1,12.457478],[45.2,12.4590143],[45.3,12.4605407],[45.4,12.4620575],[45.5,12.4635648],[45.6,12.4650625],[45.7,12.4665509],[45.8,12.4680301],[45.9,12.4695001],[46.0,12.470961],[46.1,12.4724129],[46.2,12.4738559],[46.3,12.4752901],[46.4,12.4767156],[46.5,12.4781324],[46.6,12.4795407],[46.7,12.4809406],[46.8,12.4823321],[46.9,12.4837152],[47.0,12.4850902],[47.1,12.486457],[47.2,12.4878158],[47.3,12.4891666],[47.4,12.4905095],[47.5,12.4918445],[47.6,12.4931718],[47.7,12.4944915],[47.8,12.4958035],[47.9,12.497108],[48.0,12.498405],[48.1,12.4996946],[48.2,12.5009769],[48.3,12.502252],[48.4,12.5035198],[48.5,12.5047805],[48.6,12.5060342],[48.7,12.5072809],[48.8,12.5085206],[48.9,12.5097535],[49.0,12.5109795],[49.1,12.5121988],[49.2,12.5134115],[49.3,12.5146175],[49.4,12.5158169],[49.5,12.5170098],[49.6,12.5181963],[49.7,12.5193764],[49.8,12.5205501],[49.9,12.5217175],[50.0,12.5228788]],"c":"force2","w":2.6},{"t":"circle","p":[210.0,178.8,5],"c":"force3"},{"t":"text","p":[218.0,200.8],"s":"metà equivalenza: pH = pKₐ","c":"force3","size":12,"a":"start"},{"t":"circle","p":[340.0,119.2,5],"c":"force4"},{"t":"text","p":[350.0,123.2],"s":"equivalenza, pH 8,72","c":"force4","size":12,"a":"start"},{"t":"text","p":[111.2,199.0],"s":"zona tampone","c":"muted","size":11,"a":"start"}]}
---
Curva di titolazione di $25{,}00\un{mL}$ di acido acetico $0{,}100\un{M}$ con idrossido di sodio $0{,}100\un{M}$. Il tratto quasi piatto prima dell'equivalenza è la zona tampone; a metà equivalenza il pH vale $\mathrm pK_\mathrm a$; il punto di equivalenza cade a pH $8{,}72$.
:::

## Che cosa la curva mostra {#mostra}

Tre caratteristiche della curva meritano attenzione, e sono quelle su cui si fondano le titolazioni analitiche.

Il salto al punto di equivalenza è ripido, perché lì il tampone è esaurito e il sistema passa da una soluzione tamponata a una soluzione di base forte. Nella titolazione descritta, il pH passa da 7,1 a 10,3 fra 24,9 e 25,1 millilitri, cioè tre unità in due decimi di millilitro.

Il punto di equivalenza di un acido debole cade a pH basico, invece che a 7. La ragione è che la soluzione finale contiene la base coniugata, che è una base debole. Scegliere l'indicatore significa quindi scegliere quello che vira nell'intervallo giusto: per questa titolazione serve la fenolftaleina, che vira fra 8,2 e 10,0, mentre il metilarancio, che vira fra 3,1 e 4,4, segnalerebbe un volume sbagliato.

La regione tamponata, cioè il tratto piatto attorno al punto di semiequivalenza, è larga circa due unità di pH e occupa quattro quinti del volume di titolante. È la regione in cui la curva è meno utile per l'analisi e più utile per la chimica, perché è lì che si legge il pKa.

## Gli acidi poliprotici {#poliprotici}

Un acido con più protoni cedibili ha una costante per ciascuno, e la sua curva di titolazione ha un punto di equivalenza per ciascun protone.

L'acido fosforico è l'esempio che {{colonia}} usa, perché il tampone delle serre ne deriva. Le sue tre costanti valgono $7{,}1\times10^{-3}$, $6{,}3\times10^{-8}$ e $4{,}5\times10^{-13}$, cioè pKa di 2,15, 7,20 e 12,35.

La separazione fra le costanti successive è di circa cinque unità, e questa è la condizione che rende i punti di equivalenza distinguibili. Quando due costanti successive differiscono di meno di tre unità, i due salti si sovrappongono e la titolazione non li separa.

Per l'acido fosforico i primi due salti sono netti e il terzo è invisibile, perché la terza costante è talmente piccola che la base coniugata corrispondente è completamente protonata in acqua. In pratica l'acido fosforico si titola come un acido diprotico.

I tre pKa danno tre regioni tamponate, centrate su 2,15, 7,20 e 12,35, e questa è la ragione per cui la coppia fosfato è il tampone più versatile del magazzino.

## Le titolazioni che la colonia esegue {#esegue}

Il laboratorio di {{colonia}} esegue quattro titolazioni di routine, e ciascuna illustra un aspetto diverso del capitolo.

**L'alcalinità del circuito**, settimanale su sei punti. Si titola con acido cloridrico fino a pH 4,5, e il volume consumato dà la quantità complessiva di basi presenti. La titolazione non ha un punto di equivalenza netto, perché il sistema carbonato ne ha due vicini, e si usa quindi un pH di arrivo convenzionale invece di un indicatore.

**L'acidità delle soluzioni nutritive**, giornaliera sulle serre. Si titola con idrossido fino a pH 7,0, e il risultato serve a dimensionare la correzione.

**La capacità tamponante**, settimanale, con la procedura rapida del modulo sullo strumento.

**Il contenuto di acido acetico nel prodotto dell'impianto di sintesi**, su ogni lotto. È la titolazione classica, con punto di equivalenza netto e fenolftaleina.

La prima e la seconda sono titolazioni a punto finale convenzionale, cioè si arriva a un pH stabilito invece che al punto di equivalenza. La distinzione è importante: il risultato di una titolazione convenzionale dipende dal pH scelto, e va dichiarato insieme al numero.

## Come si legge una curva sperimentale {#legge}

La determinazione del punto di equivalenza da una curva misurata richiede qualche cautela, e il registro descrive tre metodi.

**Il metodo grafico.** Si traccia la curva e si individua il punto di flesso a occhio, oppure con il metodo delle tangenti parallele. È rapido e dà un'incertezza di qualche decimo di millilitro.

**La derivata prima.** Si calcola la variazione di pH per unità di volume fra punti successivi e si cerca il massimo. È il metodo che il laboratorio usa, e richiede aggiunte regolari e abbastanza fitte vicino al salto.

**La derivata seconda.** Si cerca il punto in cui la derivata seconda cambia segno, che corrisponde al flesso. È il più preciso e il più sensibile al rumore delle letture.

I tre metodi danno risultati leggermente diversi, e il registro prescrive di dichiarare quale è stato usato. Per una titolazione con aggiunte da 0,20 millilitri, la differenza fra i tre metodi vale circa 0,05 millilitri, cioè lo 0,2 per cento su un volume di equivalenza di venticinque millilitri.

Pietro Sandri aggiunge una regola operativa: le aggiunte vanno infittite vicino al salto e possono essere larghe lontano da esso, perché l'informazione sulla posizione del punto di equivalenza sta tutta nel salto. Una titolazione con aggiunte uniformi spreca letture nella regione tamponata.

## Il tampone che si forma durante la titolazione {#durante}

Un aspetto che gli studenti trovano sorprendente è che la titolazione di un acido debole produce un tampone, e che il tampone prodotto è la ragione per cui la curva ha un tratto piatto.

La sequenza è questa. All'inizio c'è solo l'acido debole. Le prime gocce di base ne convertono una parte nella base coniugata, e da quel momento la soluzione contiene entrambe le specie: è un tampone. Il tampone resiste alle aggiunte successive, e la resistenza produce il tratto piatto. Quando l'acido si esaurisce il tampone finisce, e il pH salta.

La conseguenza pratica riguarda la preparazione dei tamponi. Un tampone si può preparare pesando i due componenti, oppure pesando il solo acido e aggiungendo base forte fino al pH voluto, che è il metodo inverso descritto nel modulo precedente. Il secondo metodo è una titolazione interrotta a metà.

Il metodo inverso ha due vantaggi: richiede di pesare un solo componente, quindi dimezza gli errori di pesata, e dà il pH esatto per costruzione, senza bisogno di correzioni. Lo svantaggio è che consuma tempo al pH-metro e che la concentrazione totale della coppia va calcolata invece che imposta.

## Domande {#esercizi}

::: esercizio La capacità massima [base]
Quanto vale la capacità tamponante massima di un tampone 0,20 molari, e a quale pH si raggiunge?
>>> soluzione
Vale $0{,}576 \times 0{,}20 = 0{,}115$ moli al litro per unità di pH, e si raggiunge al pKa dell'acido, dove le due specie sono equimolari.
:::

::: esercizio Il punto di semiequivalenza [medio]
Perché a metà del volume di equivalenza il pH eguaglia il pKa?
>>> soluzione
Perché a quel punto metà dell'acido è stata convertita nella base coniugata, quindi le due specie sono equimolari e il logaritmo del loro rapporto si annulla.
:::

::: esercizio L'indicatore [medio]
Perché per titolare l'acido acetico con idrossido serve la fenolftaleina invece del metilarancio?
>>> soluzione
Perché il punto di equivalenza cade a pH 8,7, dentro l'intervallo di viraggio della fenolftaleina, che è 8,2-10,0. Il metilarancio vira fra 3,1 e 4,4, cioè molto prima dell'equivalenza, e segnalerebbe un volume sbagliato.
:::

::: esercizio Le costanti separate [avanzato]
Perché i punti di equivalenza di un acido poliprotico sono distinguibili solo se le costanti successive differiscono abbastanza?
>>> soluzione
Perché ogni salto corrisponde all'esaurimento di una specie, e se la costante successiva è vicina alla precedente la seconda dissociazione comincia prima che la prima sia completa: i due salti si sovrappongono e nessuno dei due è netto.
:::
