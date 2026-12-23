---
id: m03
titolo: Buffer capacity and titrations
sottotitolo: How much a buffer absorbs before giving way, and the curve that describes its giving way
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: buffer capacity; addition of a strong acid; addition of a strong base; acid-base titration; equivalence point; half-equivalence point; titration curve; polyprotic acid; indicator
fonti: D. D. Van Slyke, On the Measurement of Buffer Values, Journal of Biological Chemistry 52 (1922) 525-570; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapters 9 and 14; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 17-3 and 17-4; A. I. Vogel, Vogel’s Textbook of Quantitative Chemical Analysis, 6th edition, Prentice Hall, 2000, chapter 10; Book of the galaxy, chapter “Buffer solutions”, sections “Buffer capacity” and “Acid–base titrations”
---

## How much a buffer absorbs {#assorbe}

A buffer resists as long as both species of the pair are present, and gives way when one of the two runs out. The quantity that measures the resistance is called **buffer capacity**, and is defined as the quantity of strong base, in moles per litre, needed to raise the pH by one unit:

$$\beta = \frac{\mathrm{d}n_{\mathrm{OH^-}}}{\mathrm{d\,pH}} .$$

The definition is a differential one, that is, it holds for small additions, and in practice the integrated form is used too, that is, how much base is needed to raise the pH by one unit starting from the initial value.

The capacity can be calculated, and for a pair with total concentration $C$ it is

$$\beta = 2.303\,C\,\frac{K_a[\mathrm{H^+}]}{(K_a + [\mathrm{H^+}])^2} ,$$

a formula that Donald Van Slyke obtained in 1922 and that the module on the proof derives.

## Where the capacity is greatest {#massima}

The formula has a maximum, and finding it is the exercise that explains why buffers are used at their pKa.

Differentiating with respect to the concentration of hydrogen ions and setting the result to zero, one finds that the maximum falls where $[\mathrm{H^+}] = K_a$, that is, where pH equals pKa. Substituting, the maximum value is

$$\beta_{\max} = \frac{2.303\,C}{4} = 0.576\,C .$$

The result is convenient: the maximum capacity of a buffer is a little less than six tenths of its total concentration. A 0.10 molar buffer at its pKa therefore absorbs 0.058 moles per litre of strong base for the pH to rise by one unit.

The capacity falls as one moves away from the pKa, and the table gives the measure of the fall.

| pH − pKa | Capacity relative to the maximum |
|---|---|
| 0 | 1.000 |
| ±0.5 | 0.730 |
| ±1.0 | 0.331 |
| ±1.5 | 0.119 |
| ±2.0 | 0.039 |

One unit away from the pKa the capacity has fallen to a third, and two units away to barely a twenty-fifth. The convention of the buffering range, that is, pKa plus or minus one, therefore corresponds to the region in which the capacity is at least a third of the maximum.

::: figura libro-capacita
{"w":680,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[215,""],"sx":48,"sy":2600,"xt":[[0.5,"2"],[2.5,"4"],[4.5,"6"],[6.5,"8"],[8.5,"10"],[10.5,"12"]],"yt":[[0.02,"0.02"],[0.04,"0.04"],[0.06,"0.06"]]},{"t":"text","p":[40,28],"s":"buffer capacity (mol/(L·pH))","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"pH","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":48,"sy":2600,"pts":[[0.3,0.0367611],[0.32,0.0351305],[0.34,0.0335746],[0.36,0.0320898],[0.38,0.0306731],[0.4,0.0293214],[0.42,0.0280319],[0.44,0.0268019],[0.46,0.0256287],[0.48,0.0245099],[0.5,0.0234431],[0.52,0.0224259],[0.54,0.0214564],[0.56,0.0205323],[0.58,0.0196518],[0.6,0.0188129],[0.62,0.0180139],[0.64,0.0172532],[0.66,0.016529],[0.68,0.0158398],[0.7,0.0151842],[0.72,0.0145608],[0.74,0.0139683],[0.76,0.0134053],[0.78,0.0128708],[0.8,0.0123635],[0.82,0.0118825],[0.84,0.0114266],[0.86,0.0109948],[0.88,0.0105864],[0.9,0.0102003],[0.92,0.0098359],[0.94,0.0094922],[0.96,0.0091686],[0.98,0.0088643],[1,0.0085788],[1.02,0.0083114],[1.04,0.0080615],[1.06,0.0078286],[1.08,0.0076122],[1.1,0.0074118],[1.12,0.007227],[1.14,0.0070573],[1.16,0.0069024],[1.18,0.006762],[1.2,0.0066357],[1.22,0.0065233],[1.24,0.0064244],[1.26,0.0063389],[1.28,0.0062666],[1.3,0.0062072],[1.32,0.0061606],[1.34,0.0061266],[1.36,0.0061053],[1.38,0.0060964],[1.4,0.0060999],[1.42,0.0061158],[1.44,0.0061441],[1.46,0.0061847],[1.48,0.0062377],[1.5,0.0063031],[1.52,0.006381],[1.54,0.0064715],[1.56,0.0065746],[1.58,0.0066905],[1.6,0.0068194],[1.62,0.0069613],[1.64,0.0071165],[1.66,0.0072852],[1.68,0.0074675],[1.7,0.0076637],[1.72,0.007874],[1.74,0.0080987],[1.76,0.0083381],[1.78,0.0085923],[1.8,0.0088618],[1.82,0.0091468],[1.84,0.0094476],[1.86,0.0097646],[1.88,0.010098],[1.9,0.0104482],[1.92,0.0108156],[1.94,0.0112004],[1.96,0.0116031],[1.98,0.0120239],[2,0.0124632],[2.02,0.0129214],[2.04,0.0133986],[2.06,0.0138954],[2.08,0.0144118],[2.1,0.0149484],[2.12,0.0155052],[2.14,0.0160825],[2.16,0.0166806],[2.18,0.0172995],[2.2,0.0179396],[2.22,0.0186008],[2.24,0.0192832],[2.26,0.0199868],[2.28,0.0207117],[2.3,0.0214576],[2.32,0.0222244],[2.34,0.0230119],[2.36,0.0238198],[2.38,0.0246477],[2.4,0.0254951],[2.42,0.0263615],[2.44,0.0272462],[2.46,0.0281484],[2.48,0.0290673],[2.5,0.0300019],[2.52,0.0309512],[2.54,0.0319139],[2.56,0.0328888],[2.58,0.0338744],[2.6,0.0348691],[2.62,0.0358712],[2.64,0.0368791],[2.66,0.0378906],[2.68,0.0389039],[2.7,0.0399167],[2.72,0.0409267],[2.74,0.0419316],[2.76,0.0429289],[2.78,0.043916],[2.8,0.0448902],[2.82,0.0458489],[2.84,0.0467892],[2.86,0.0477083],[2.88,0.0486034],[2.9,0.0494715],[2.92,0.0503099],[2.94,0.0511155],[2.96,0.0518857],[2.98,0.0526177],[3,0.0533087],[3.02,0.0539562],[3.04,0.0545577],[3.06,0.0551108],[3.08,0.0556134],[3.1,0.0560635],[3.12,0.0564592],[3.14,0.0567988],[3.16,0.057081],[3.18,0.0573046],[3.2,0.0574686],[3.22,0.0575722],[3.24,0.0576152],[3.26,0.0575972],[3.28,0.0575184],[3.3,0.057379],[3.32,0.0571796],[3.34,0.0569211],[3.36,0.0566045],[3.38,0.0562312],[3.4,0.0558026],[3.42,0.0553205],[3.44,0.0547868],[3.46,0.0542036],[3.48,0.0535732],[3.5,0.052898],[3.52,0.0521806],[3.54,0.0514234],[3.56,0.0506294],[3.58,0.0498012],[3.6,0.0489417],[3.62,0.0480537],[3.64,0.0471402],[3.66,0.0462039],[3.68,0.0452478],[3.7,0.0442746],[3.72,0.043287],[3.74,0.0422877],[3.76,0.0412794],[3.78,0.0402646],[3.8,0.0392455],[3.82,0.0382247],[3.84,0.0372042],[3.86,0.0361862],[3.88,0.0351726],[3.9,0.0341653],[3.92,0.033166],[3.94,0.0321762],[3.96,0.0311975],[3.98,0.0302312],[4,0.0292786],[4.02,0.0283406],[4.04,0.0274185],[4.06,0.0265129],[4.08,0.0256247],[4.1,0.0247547],[4.12,0.0239032],[4.14,0.0230709],[4.16,0.0222581],[4.18,0.0214652],[4.2,0.0206923],[4.22,0.0199397],[4.24,0.0192073],[4.26,0.0184954],[4.28,0.0178037],[4.3,0.0171323],[4.32,0.0164811],[4.34,0.0158498],[4.36,0.0152382],[4.38,0.0146461],[4.4,0.0140732],[4.42,0.0135192],[4.44,0.0129838],[4.46,0.0124666],[4.48,0.0119673],[4.5,0.0114854],[4.52,0.0110206],[4.54,0.0105725],[4.56,0.0101406],[4.58,0.0097246],[4.6,0.0093239],[4.62,0.0089383],[4.64,0.0085671],[4.66,0.0082101],[4.68,0.0078668],[4.7,0.0075367],[4.72,0.0072195],[4.74,0.0069147],[4.76,0.0066219],[4.78,0.0063408],[4.8,0.0060709],[4.82,0.0058118],[4.84,0.0055632],[4.86,0.0053247],[4.88,0.0050959],[4.9,0.0048765],[4.92,0.0046661],[4.94,0.0044644],[4.96,0.0042711],[4.98,0.0040858],[5,0.0039083],[5.02,0.0037382],[5.04,0.0035752],[5.06,0.0034192],[5.08,0.0032697],[5.1,0.0031266],[5.12,0.0029896],[5.14,0.0028585],[5.16,0.0027329],[5.18,0.0026127],[5.2,0.0024977],[5.22,0.0023877],[5.24,0.0022824],[5.26,0.0021816],[5.28,0.0020853],[5.3,0.0019931],[5.32,0.0019049],[5.34,0.0018205],[5.36,0.0017398],[5.38,0.0016627],[5.4,0.0015889],[5.42,0.0015184],[5.44,0.0014509],[5.46,0.0013864],[5.48,0.0013248],[5.5,0.0012658],[5.52,0.0012095],[5.54,0.0011556],[5.56,0.0011041],[5.58,0.0010549],[5.6,0.0010079],[5.62,0.0009629],[5.64,0.0009199],[5.66,0.0008789],[5.68,0.0008396],[5.7,0.0008022],[5.72,0.0007663],[5.74,0.0007321],[5.76,0.0006994],[5.78,0.0006681],[5.8,0.0006383],[5.82,0.0006097],[5.84,0.0005825],[5.86,0.0005564],[5.88,0.0005315],[5.9,0.0005078],[5.92,0.0004851],[5.94,0.0004634],[5.96,0.0004427],[5.98,0.0004229],[6,0.000404],[6.02,0.0003859],[6.04,0.0003687],[6.06,0.0003522],[6.08,0.0003365],[6.1,0.0003215],[6.12,0.0003071],[6.14,0.0002934],[6.16,0.0002803],[6.18,0.0002678],[6.2,0.0002559],[6.22,0.0002445],[6.24,0.0002337],[6.26,0.0002233],[6.28,0.0002134],[6.3,0.0002039],[6.32,0.0001949],[6.34,0.0001863],[6.36,0.000178],[6.38,0.0001702],[6.4,0.0001627],[6.42,0.0001556],[6.44,0.0001487],[6.46,0.0001422],[6.48,0.000136],[6.5,0.0001301],[6.52,0.0001245],[6.54,0.0001191],[6.56,0.000114],[6.58,0.0001091],[6.6,0.0001045],[6.62,0.0001],[6.64,0.0000958],[6.66,0.0000918],[6.68,0.000088],[6.7,0.0000843],[6.72,0.0000809],[6.74,0.0000776],[6.76,0.0000745],[6.78,0.0000715],[6.8,0.0000687],[6.82,0.000066],[6.84,0.0000635],[6.86,0.0000611],[6.88,0.0000588],[6.9,0.0000567],[6.92,0.0000547],[6.94,0.0000528],[6.96,0.000051],[6.98,0.0000493],[7,0.0000477],[7.02,0.0000463],[7.04,0.0000449],[7.06,0.0000436],[7.08,0.0000424],[7.1,0.0000413],[7.12,0.0000403],[7.14,0.0000394],[7.16,0.0000385],[7.18,0.0000378],[7.2,0.0000371],[7.22,0.0000365],[7.24,0.0000359],[7.26,0.0000355],[7.28,0.0000351],[7.3,0.0000348],[7.32,0.0000346],[7.34,0.0000344],[7.36,0.0000343],[7.38,0.0000343],[7.4,0.0000344],[7.42,0.0000345],[7.44,0.0000347],[7.46,0.000035],[7.48,0.0000354],[7.5,0.0000358],[7.52,0.0000363],[7.54,0.0000369],[7.56,0.0000376],[7.58,0.0000383],[7.6,0.0000392],[7.62,0.0000401],[7.64,0.0000411],[7.66,0.0000421],[7.68,0.0000433],[7.7,0.0000446],[7.72,0.0000459],[7.74,0.0000474],[7.76,0.0000489],[7.78,0.0000506],[7.8,0.0000524],[7.82,0.0000542],[7.84,0.0000562],[7.86,0.0000583],[7.88,0.0000606],[7.9,0.0000629],[7.92,0.0000654],[7.94,0.0000681],[7.96,0.0000709],[7.98,0.0000738],[8,0.0000769],[8.02,0.0000801],[8.04,0.0000835],[8.06,0.0000871],[8.08,0.0000909],[8.1,0.0000949],[8.12,0.0000991],[8.14,0.0001035],[8.16,0.0001081],[8.18,0.0001129],[8.2,0.000118],[8.22,0.0001233],[8.24,0.0001289],[8.26,0.0001347],[8.28,0.0001409],[8.3,0.0001473],[8.32,0.0001541],[8.34,0.0001612],[8.36,0.0001686],[8.38,0.0001764],[8.4,0.0001845],[8.42,0.0001931],[8.44,0.0002021],[8.46,0.0002114],[8.48,0.0002213],[8.5,0.0002316],[8.52,0.0002424],[8.54,0.0002537],[8.56,0.0002655],[8.58,0.0002779],[8.6,0.0002909],[8.62,0.0003046],[8.64,0.0003188],[8.66,0.0003338],[8.68,0.0003494],[8.7,0.0003658],[8.72,0.000383],[8.74,0.000401],[8.76,0.0004198],[8.78,0.0004395],[8.8,0.0004602],[8.82,0.0004818],[8.84,0.0005044],[8.86,0.0005281],[8.88,0.000553],[8.9,0.000579],[8.92,0.0006062],[8.94,0.0006348],[8.96,0.0006646],[8.98,0.0006959],[9,0.0007287],[9.02,0.000763],[9.04,0.0007989],[9.06,0.0008365],[9.08,0.0008759],[9.1,0.0009172],[9.12,0.0009604],[9.14,0.0010056],[9.16,0.001053],[9.18,0.0011026],[9.2,0.0011545],[9.22,0.0012089],[9.24,0.0012658],[9.26,0.0013255],[9.28,0.0013879],[9.3,0.0014533],[9.32,0.0015218],[9.34,0.0015935],[9.36,0.0016686],[9.38,0.0017472],[9.4,0.0018295],[9.42,0.0019157],[9.44,0.002006],[9.46,0.0021005],[9.48,0.0021995],[9.5,0.0023031],[9.52,0.0024117],[9.54,0.0025253],[9.56,0.0026443],[9.58,0.0027689],[9.6,0.0028994],[9.62,0.003036],[9.64,0.0031791],[9.66,0.0033289],[9.68,0.0034858],[9.7,0.0036501],[9.72,0.0038221],[9.74,0.0040022],[9.76,0.0041908],[9.78,0.0043883],[9.8,0.0045952],[9.82,0.0048117],[9.84,0.0050385],[9.86,0.0052759],[9.88,0.0055246],[9.9,0.0057849],[9.92,0.0060576],[9.94,0.006343],[9.96,0.006642],[9.98,0.006955],[10,0.0072828],[10.02,0.007626],[10.04,0.0079854],[10.06,0.0083617],[10.08,0.0087558],[10.1,0.0091684],[10.12,0.0096005],[10.14,0.010053],[10.16,0.0105268],[10.18,0.0110229],[10.2,0.0115424],[10.22,0.0120863],[10.24,0.0126559],[10.26,0.0132524],[10.28,0.013877],[10.3,0.014531],[10.32,0.0152158],[10.34,0.0159329],[10.36,0.0166838],[10.38,0.0174701],[10.4,0.0182934],[10.42,0.0191555],[10.44,0.0200583],[10.46,0.0210036],[10.48,0.0219935],[10.5,0.02303]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":48,"sy":2600,"pts":[[3.24473,0],[3.24473,0.0576165]],"c":"muted","w":1,"dash":true},{"t":"text","p":[245.7,96.2],"s":"maximum at pH = pKₐ","c":"force4","size":12,"a":"start"},{"t":"text","p":[94.8,146.4],"s":"H₃O⁺","c":"muted","size":11,"a":"start"},{"t":"text","p":[576,184.1],"s":"OH⁻","c":"muted","size":11,"a":"end"}]}
---
Buffer capacity of a solution that contains in all $0.10\un{mol/L}$ of acetic acid and acetate, as a function of pH. The maximum falls at $\mathrm{pH}=\mathrm pK_\mathrm a=4.74$. At the ends of the scale the capacity rises again because of the effect of the oxonium ion, at low pH, and of the hydroxide ion, at high pH, present in high concentrations.
:::

## The titration curve {#curva}

When strong base is added to a weak acid, the pH follows a curve that contains all the chemistry of buffers, and it is worth reading it point by point.

Consider the titration of 25.0 millilitres of 0.100 molar acetic acid with 0.100 molar sodium hydroxide.

**At the beginning**, before any addition, the solution contains the weak acid alone: the pH is 2.87, as the calculation of the previous planet gives.

**After the first additions** the solution contains acid and acetate, that is, it is a buffer, and the pH is calculated with the Henderson–Hasselbalch equation from the ratio between the base added and the residual acid.

**Halfway**, after 12.5 millilitres, half of the acid has been converted into acetate: the two species are equimolar and the pH equals the pKa, that is, 4.74. This point is called the **half-equivalence point** and it is the simplest way of measuring a pKa.

**At the equivalence point**, after 25.0 millilitres, all the acid has been converted into acetate. The solution contains the conjugate base alone, 0.0500 molar after dilution, and its pH is basic: the calculation gives 8.72.

**Beyond equivalence** the pH is determined by the excess of strong base, and the curve rises slowly towards the pH of the hydroxide solution.

::: figura libro-debole
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[215,""],"sx":10.4,"sy":15,"xt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"],[50,"50"]],"yt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"],[14,"14"]]},{"t":"text","p":[40,28],"s":"pH","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"0.100 M NaOH added (mL)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":10.4,"sy":15,"pts":[[0,2.8752771],[0.1,2.9414964],[0.2,3.0062901],[0.3,3.0685463],[0.4,3.1275331],[0.5,3.1828964],[0.6,3.2345774],[0.7,3.2827087],[0.8,3.3275272],[0.9,3.3693137],[1,3.4083559],[1.1,3.4449285],[1.2,3.4792838],[1.3,3.5116486],[1.4,3.5422243],[1.5,3.5711885],[1.6,3.5986972],[1.7,3.6248877],[1.8,3.6498807],[1.9,3.6737823],[2,3.6966865],[2.1,3.7186764],[2.2,3.7398259],[2.3,3.7602006],[2.4,3.7798595],[2.5,3.7988551],[2.6,3.8172349],[2.7,3.8350416],[2.8,3.8523139],[2.9,3.8690867],[3,3.885392],[3.1,3.9012589],[3.2,3.9167138],[3.3,3.9317811],[3.4,3.9464831],[3.5,3.9608405],[3.6,3.9748721],[3.7,3.9885954],[3.8,4.0020267],[3.9,4.015181],[4,4.0280723],[4.1,4.0407136],[4.2,4.0531169],[4.3,4.0652936],[4.4,4.0772543],[4.5,4.0890089],[4.6,4.1005666],[4.7,4.1119363],[4.8,4.1231261],[4.9,4.1341437],[5,4.1449964],[5.1,4.1556911],[5.2,4.1662343],[5.3,4.1766322],[5.4,4.1868904],[5.5,4.1970147],[5.6,4.2070102],[5.7,4.2168818],[5.8,4.2266343],[5.9,4.2362722],[6,4.2457999],[6.1,4.2552213],[6.2,4.2645404],[6.3,4.2737609],[6.4,4.2828863],[6.5,4.2919202],[6.6,4.3008657],[6.7,4.3097259],[6.8,4.318504],[6.9,4.3272027],[7,4.3358248],[7.1,4.344373],[7.2,4.3528498],[7.3,4.3612577],[7.4,4.3695992],[7.5,4.3778764],[7.6,4.3860915],[7.7,4.3942468],[7.8,4.4023442],[7.9,4.4103858],[8,4.4183735],[8.1,4.4263091],[8.2,4.4341945],[8.3,4.4420314],[8.4,4.4498215],[8.5,4.4575664],[8.6,4.4652678],[8.7,4.4729273],[8.8,4.4805462],[8.9,4.4881262],[9,4.4956686],[9.1,4.5031748],[9.2,4.5106463],[9.3,4.5180843],[9.4,4.5254901],[9.5,4.532865],[9.6,4.5402103],[9.7,4.5475272],[9.8,4.5548168],[9.9,4.5620804],[10,4.5693191],[10.1,4.5765339],[10.2,4.5837261],[10.3,4.5908966],[10.4,4.5980466],[10.5,4.6051771],[10.6,4.6122891],[10.7,4.6193837],[10.8,4.6264618],[10.9,4.6335245],[11,4.6405728],[11.1,4.6476075],[11.2,4.6546296],[11.3,4.6616402],[11.4,4.6686401],[11.5,4.6756302],[11.6,4.6826116],[11.7,4.689585],[11.8,4.6965514],[11.9,4.7035118],[12,4.7104669],[12.1,4.7174178],[12.2,4.7243652],[12.3,4.7313102],[12.4,4.7382535],[12.5,4.745196],[12.6,4.7521387],[12.7,4.7590824],[12.8,4.766028],[12.9,4.7729765],[13,4.7799286],[13.1,4.7868853],[13.2,4.7938475],[13.3,4.800816],[13.4,4.8077918],[13.5,4.8147759],[13.6,4.821769],[13.7,4.8287722],[13.8,4.8357864],[13.9,4.8428124],[14,4.8498514],[14.1,4.8569041],[14.2,4.8639717],[14.3,4.871055],[14.4,4.8781551],[14.5,4.8852731],[14.6,4.8924098],[14.7,4.8995664],[14.8,4.9067439],[14.9,4.9139433],[15,4.9211659],[15.1,4.9284127],[15.2,4.9356848],[15.3,4.9429834],[15.4,4.9503096],[15.5,4.9576648],[15.6,4.96505],[15.7,4.9724667],[15.8,4.9799159],[15.9,4.9873992],[16,4.9949177],[16.1,5.002473],[16.2,5.0100664],[16.3,5.0176994],[16.4,5.0253735],[16.5,5.0330902],[16.6,5.0408511],[16.7,5.0486579],[16.8,5.0565122],[16.9,5.0644157],[17,5.0723703],[17.1,5.0803777],[17.2,5.0884399],[17.3,5.0965589],[17.4,5.1047367],[17.5,5.1129753],[17.6,5.121277],[17.7,5.1296441],[17.8,5.1380788],[17.9,5.1465837],[18,5.1551612],[18.1,5.1638139],[18.2,5.1725447],[18.3,5.1813563],[18.4,5.1902517],[18.5,5.1992341],[18.6,5.2083066],[18.7,5.2174726],[18.8,5.2267357],[18.9,5.2360995],[19,5.2455679],[19.1,5.2551449],[19.2,5.2648349],[19.3,5.2746422],[19.4,5.2845716],[19.5,5.294628],[19.6,5.3048165],[19.7,5.3151428],[19.8,5.3256125],[19.9,5.3362318],[20,5.3470072],[20.1,5.3579454],[20.2,5.3690539],[20.3,5.3803403],[20.4,5.3918128],[20.5,5.4034802],[20.6,5.4153518],[20.7,5.4274376],[20.8,5.4397482],[20.9,5.4522951],[21,5.4650904],[21.1,5.4781475],[21.2,5.4914804],[21.3,5.5051046],[21.4,5.5190365],[21.5,5.5332942],[21.6,5.5478972],[21.7,5.5628668],[21.8,5.5782261],[21.9,5.5940007],[22,5.6102183],[22.1,5.6269098],[22.2,5.6441092],[22.3,5.661854],[22.4,5.6801863],[22.5,5.6991529],[22.6,5.7188063],[22.7,5.7392058],[22.8,5.7604187],[22.9,5.7825215],[23,5.8056019],[23.1,5.8297612],[23.2,5.855117],[23.3,5.8818073],[23.4,5.9099949],[23.5,5.9398744],[23.6,5.9716805],[23.7,6.0057002],[23.8,6.0422895],[23.9,6.0818975],[24,6.125102],[24.1,6.1726635],[24.2,6.2256124],[24.3,6.2853928],[24.4,6.3541199],[24.5,6.4350728],[24.6,6.5337441],[24.7,6.6604291],[24.8,6.8382323],[24.9,7.1407833],[25,8.721904],[25.1,10.3004643],[25.2,10.600402],[25.3,10.775587],[25.4,10.8996485],[25.5,10.9956908],[25.6,11.0740092],[25.7,11.1400963],[25.8,11.1972311],[25.9,11.2475285],[26,11.2924329],[26.1,11.3329743],[26.2,11.3699134],[26.3,11.4038278],[26.4,11.4351665],[26.5,11.4642854],[26.6,11.4914715],[26.7,11.5169595],[26.8,11.5409437],[26.9,11.5635871],[27,11.5850274],[27.1,11.6053823],[27.2,11.6247528],[27.3,11.6432267],[27.4,11.6608805],[27.5,11.6777812],[27.6,11.6939881],[27.7,11.7095536],[27.8,11.7245245],[27.9,11.7389427],[28,11.7528457],[28.1,11.7662675],[28.2,11.7792387],[28.3,11.791787],[28.4,11.8039379],[28.5,11.8157145],[28.6,11.827138],[28.7,11.8382277],[28.8,11.8490015],[28.9,11.8594761],[29,11.8696664],[29.1,11.8795868],[29.2,11.8892502],[29.3,11.8986688],[29.4,11.9078539],[29.5,11.9168162],[29.6,11.9255653],[29.7,11.9341107],[29.8,11.9424608],[29.9,11.9506239],[30,11.9586074],[30.1,11.9664187],[30.2,11.9740644],[30.3,11.9815509],[30.4,11.9888841],[30.5,11.9960698],[30.6,12.0031133],[30.7,12.0100198],[30.8,12.0167939],[30.9,12.0234403],[31,12.0299633],[31.1,12.0363671],[31.2,12.0426555],[31.3,12.0488322],[31.4,12.054901],[31.5,12.060865],[31.6,12.0667276],[31.7,12.0724918],[31.8,12.0781607],[31.9,12.0837369],[32,12.0892233],[32.1,12.0946223],[32.2,12.0999365],[32.3,12.1051683],[32.4,12.1103199],[32.5,12.1153935],[32.6,12.1203912],[32.7,12.125315],[32.8,12.1301668],[32.9,12.1349486],[33,12.139662],[33.1,12.1443089],[33.2,12.1488909],[33.3,12.1534096],[33.4,12.1578665],[33.5,12.1622631],[33.6,12.1666009],[33.7,12.1708812],[33.8,12.1751054],[33.9,12.1792748],[34,12.1833905],[34.1,12.187454],[34.2,12.1914662],[34.3,12.1954283],[34.4,12.1993414],[34.5,12.2032067],[34.6,12.207025],[34.7,12.2107974],[34.8,12.2145249],[34.9,12.2182084],[35,12.2218488],[35.1,12.2254469],[35.2,12.2290037],[35.3,12.2325199],[35.4,12.2359964],[35.5,12.239434],[35.6,12.2428333],[35.7,12.2461951],[35.8,12.2495202],[35.9,12.2528092],[36,12.2560629],[36.1,12.2592818],[36.2,12.2624666],[36.3,12.265618],[36.4,12.2687365],[36.5,12.2718228],[36.6,12.2748773],[36.7,12.2779007],[36.8,12.2808936],[36.9,12.2838563],[37,12.2867896],[37.1,12.2896938],[37.2,12.2925695],[37.3,12.2954171],[37.4,12.2982371],[37.5,12.30103],[37.6,12.3037962],[37.7,12.3065362],[37.8,12.3092503],[37.9,12.3119391],[38,12.3146028],[38.1,12.317242],[38.2,12.3198569],[38.3,12.322448],[38.4,12.3250156],[38.5,12.3275601],[38.6,12.3300818],[38.7,12.3325812],[38.8,12.3350584],[38.9,12.337514],[39,12.3399481],[39.1,12.3423611],[39.2,12.3447533],[39.3,12.3471251],[39.4,12.3494766],[39.5,12.3518083],[39.6,12.3541204],[39.7,12.3564131],[39.8,12.3586867],[39.9,12.3609416],[40,12.3631779],[40.1,12.365396],[40.2,12.367596],[40.3,12.3697783],[40.4,12.371943],[40.5,12.3740904],[40.6,12.3762208],[40.7,12.3783343],[40.8,12.3804312],[40.9,12.3825117],[41,12.3845761],[41.1,12.3866244],[41.2,12.388657],[41.3,12.3906741],[41.4,12.3926758],[41.5,12.3946623],[41.6,12.3966339],[41.7,12.3985907],[41.8,12.4005328],[41.9,12.4024606],[42,12.4043741],[42.1,12.4062736],[42.2,12.4081592],[42.3,12.4100311],[42.4,12.4118894],[42.5,12.4137343],[42.6,12.415566],[42.7,12.4173846],[42.8,12.4191903],[42.9,12.4209833],[43,12.4227636],[43.1,12.4245315],[43.2,12.426287],[43.3,12.4280304],[43.4,12.4297617],[43.5,12.4314812],[43.6,12.4331888],[43.7,12.4348849],[43.8,12.4365694],[43.9,12.4382426],[44,12.4399045],[44.1,12.4415553],[44.2,12.4431951],[44.3,12.4448241],[44.4,12.4464423],[44.5,12.4480498],[44.6,12.4496468],[44.7,12.4512335],[44.8,12.4528098],[44.9,12.4543759],[45,12.455932],[45.1,12.457478],[45.2,12.4590143],[45.3,12.4605407],[45.4,12.4620575],[45.5,12.4635648],[45.6,12.4650625],[45.7,12.4665509],[45.8,12.4680301],[45.9,12.4695001],[46,12.470961],[46.1,12.4724129],[46.2,12.4738559],[46.3,12.4752901],[46.4,12.4767156],[46.5,12.4781324],[46.6,12.4795407],[46.7,12.4809406],[46.8,12.4823321],[46.9,12.4837152],[47,12.4850902],[47.1,12.486457],[47.2,12.4878158],[47.3,12.4891666],[47.4,12.4905095],[47.5,12.4918445],[47.6,12.4931718],[47.7,12.4944915],[47.8,12.4958035],[47.9,12.497108],[48,12.498405],[48.1,12.4996946],[48.2,12.5009769],[48.3,12.502252],[48.4,12.5035198],[48.5,12.5047805],[48.6,12.5060342],[48.7,12.5072809],[48.8,12.5085206],[48.9,12.5097535],[49,12.5109795],[49.1,12.5121988],[49.2,12.5134115],[49.3,12.5146175],[49.4,12.5158169],[49.5,12.5170098],[49.6,12.5181963],[49.7,12.5193764],[49.8,12.5205501],[49.9,12.5217175],[50,12.5228788]],"c":"force2","w":2.6},{"t":"circle","p":[210,178.8,5],"c":"force3"},{"t":"text","p":[218,200.8],"s":"half-equivalence: pH = pKₐ","c":"force3","size":12,"a":"start"},{"t":"circle","p":[340,119.2,5],"c":"force4"},{"t":"text","p":[350,123.2],"s":"equivalence, pH 8.72","c":"force4","size":12,"a":"start"},{"t":"text","p":[111.2,199],"s":"buffer region","c":"muted","size":11,"a":"start"}]}
---
Titration curve of $25.00\un{mL}$ of $0.100\un{M}$ acetic acid with $0.100\un{M}$ sodium hydroxide. The almost flat stretch before equivalence is the buffer region; at half-equivalence the pH is $\mathrm pK_\mathrm a$; the equivalence point falls at pH $8.72$.
:::

## What the curve shows {#mostra}

Three features of the curve deserve attention, and they are the ones on which analytical titrations are founded.

The jump at the equivalence point is steep, because there the buffer is exhausted and the system passes from a buffered solution to a solution of strong base. In the titration described, the pH goes from 7.1 to 10.3 between 24.9 and 25.1 millilitres, that is, three units in two tenths of a millilitre.

The equivalence point of a weak acid falls at a basic pH, instead of at 7. The reason is that the final solution contains the conjugate base, which is a weak base. Choosing the indicator therefore means choosing the one that changes in the right range: this titration needs phenolphthalein, which changes between 8.2 and 10.0, while methyl orange, which changes between 3.1 and 4.4, would show a wrong volume.

The buffered region, that is, the flat stretch around the half-equivalence point, is about two units of pH wide and takes up four fifths of the volume of titrant. It is the region in which the curve is least useful for analysis and most useful for chemistry, because it is there that the pKa is read.

## Polyprotic acids {#poliprotici}

An acid with more than one proton to give up has a constant for each, and its titration curve has an equivalence point for each proton.

Phosphoric acid is the example that {{colonia}} uses, because the greenhouse buffer comes from it. Its three constants are $7.1\times10^{-3}$, $6.3\times10^{-8}$ and $4.5\times10^{-13}$, that is, pKa values of 2.15, 7.20 and 12.35.

The separation between successive constants is about five units, and this is the condition that makes the equivalence points distinguishable. When two successive constants differ by less than three units, the two jumps overlap and the titration does not separate them.

For phosphoric acid the first two jumps are sharp and the third is invisible, because the third constant is so small that the corresponding conjugate base is almost completely protonated in water. In practice phosphoric acid is titrated as a diprotic acid.

The three pKa values give three buffered regions, centred on 2.15, 7.20 and 12.35, and this is the reason why phosphate is the most versatile buffer in the warehouse.

## The titrations the colony performs {#esegue}

The laboratory of {{colonia}} performs four routine titrations, and each illustrates a different aspect of the module.

**The alkalinity of the circuit**, weekly at six points. One titrates with hydrochloric acid to pH 4.5, and the volume consumed gives the total quantity of bases present. The titration does not have a sharp equivalence point, because the carbonate system has two of them close together, and so a conventional end pH is used instead of an indicator.

**The acidity of the nutrient solutions**, daily in the greenhouses. One titrates with hydroxide to pH 7.0, and the result serves to size the correction.

**The buffer capacity**, weekly, with the quick procedure of the module on the instrument.

**The acetic acid content of the synthesis plant’s product**, on every batch. It is the classic titration, with a sharp equivalence point and phenolphthalein.

The first and the second are titrations to a conventional end point, that is, one arrives at an established pH instead of at the equivalence point. The distinction is important: the result of a conventional titration depends on the pH chosen, and that has to be stated together with the number.

## How an experimental curve is read {#legge}

Determining the equivalence point from a measured curve requires some caution, and the register describes three methods.

**The graphical method.** One draws the curve and finds the point of inflection by eye, or with the method of parallel tangents. It is quick and gives an uncertainty of a few tenths of a millilitre.

**The first derivative.** One calculates the change in pH per unit of volume between successive points and looks for the maximum. It is the method that the laboratory uses, and it requires regular additions, close enough together near the jump.

**The second derivative.** One looks for the point where the second derivative changes sign, which corresponds to the inflection. It is the most precise and the most sensitive to the noise of the readings.

The three methods give slightly different results, and the register prescribes stating which was used. For a titration with additions of 0.20 millilitres, the difference between the three methods is about 0.05 millilitres, that is, 0.2 per cent on an equivalence volume of twenty-five millilitres.

Pietro Sandri adds a working rule: the additions should be close together near the jump and can be wide apart far from it, because the information on the position of the equivalence point lies entirely in the jump. A titration with uniform additions wastes readings in the buffered region.

## The buffer that forms during the titration {#durante}

One aspect that the students find surprising is that the titration of a weak acid produces a buffer, and that the buffer produced is the reason why the curve has a flat stretch.

The sequence is this. At the beginning there is only the weak acid. The first drops of base convert part of it into the conjugate base, and from that moment the solution contains both species: it is a buffer. The buffer resists the following additions, and the resistance produces the flat stretch. When the acid runs out the buffer is finished, and the pH jumps.

The practical consequence concerns the preparation of buffers. A buffer can be prepared by weighing the two components, or by weighing the acid alone and adding strong base up to the pH wanted, which is the reverse method described in the previous module. The second method is a titration interrupted halfway.

The reverse method has two advantages: it requires weighing a single component, so it halves the weighing errors, and it gives the exact pH by construction, without the need for corrections. The disadvantage is that it takes up time at the pH meter and that the total concentration of the pair has to be calculated instead of imposed.

## Questions {#esercizi}

::: esercizio The maximum capacity [base]
What is the maximum buffer capacity of a 0.20 molar buffer, and at what pH is it reached?
>>> soluzione
It is $0.576 \times 0.20 = 0.115$ moles per litre per unit of pH, and it is reached at the pKa of the acid, where the two species are equimolar.
:::

::: esercizio The half-equivalence point [medio]
Why does the pH equal the pKa at half the equivalence volume?
>>> soluzione
Because at that point half of the acid has been converted into the conjugate base, so the two species are equimolar and the logarithm of their ratio vanishes.
:::

::: esercizio The indicator [medio]
Why does titrating acetic acid with hydroxide need phenolphthalein instead of methyl orange?
>>> soluzione
Because the equivalence point falls at pH 8.7, within the transition range of phenolphthalein, which is 8.2-10.0. Methyl orange changes between 3.1 and 4.4, that is, long before equivalence, and would show a wrong volume.
:::

::: esercizio Constants far apart [avanzato]
Why are the equivalence points of a polyprotic acid distinguishable only if the successive constants differ enough?
>>> soluzione
Because every jump corresponds to the exhaustion of a species, and if the next constant is close to the previous one the second dissociation begins before the first is complete: the two jumps overlap and neither is sharp.
:::
