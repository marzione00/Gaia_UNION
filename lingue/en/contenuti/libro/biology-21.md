---
unit: biology-21
titolo: Growth of microbial populations
sottotitolo: From exponential growth to the logistic model, from laboratory cultures to the bacteria of the permafrost and the trials in simulated Martian conditions
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, §9.4-9.5; J. R. Morris et al., Biology: How Life Works, 2nd ed., §46.1-46.2
---

## Before you start {#apertura}

In a nutrient broth at $37$ °C a cell of *Escherichia coli* divides into two about every twenty minutes. After an hour there are eight cells, after ten hours about a billion. If division went on at the same rate for a whole day, there would be $72$ generations and $2^{72}\approx4.7\cdot10^{21}$ cells: with a mass of about a picogram each, almost five thousand tonnes of bacteria. In two days the mass would exceed that of the Earth thousands of times.

No culture does anything of the kind. The nutrient runs out, waste products accumulate, space is exhausted, and growth slows down until it stops. The calculation nonetheless shows a fundamental property of life: a population that reproduces grows in proportion to itself, and therefore exponentially, as long as the environment allows it. Understanding how a population grows, and what stops it, is a tool of everyday biology, from the preservation of food to medicine.

For astrobiology growth is the decisive criterion. An organism that survives in an extreme environment without reproducing ends up disappearing; an organism that multiplies, even extremely slowly, can colonise it. This is why the international rules of planetary protection define the regions to be protected on Mars according to the conditions in which organisms from the Earth could **replicate**. This chapter describes exponential and logistic growth, the way of measuring them, their link with nutrients and temperature, the extremely slow life of the deep subsurface and the experiments that try to understand whether a bacterium from the Earth could grow on Mars.

::: obiettivi
- describe exponential growth and calculate doubling time and growth rate;
- recognise the phases of a bacterial culture and read a semi-logarithmic graph;
- use the logistic model, the carrying capacity and the point of maximum growth;
- connect the growth rate with the nutrient concentration through the Monod equation;
- estimate the effect of temperature on growth, down to the bacteria that divide below zero;
- distinguish survival and growth, and discuss the experiments in simulated Martian conditions.
:::

The chapter uses the exponentials and logarithms of the chapter [Exponentials and logarithms](unit:math-c06), the Michaelis and Menten equation of the chapter [Energy, enzymes and catalysis](unit:biology-08) and the physical limits of life of the chapter [Extremophiles](unit:biology-18).

## Exponential growth {#esponenziale}

Bacteria and archaea reproduce by **binary fission**: the cell grows, copies its chromosome and divides into two daughter cells. If every cell divides after the same interval $g$, the **generation time** or **doubling time**, after $n$ generations a single cell has become $2^n$ cells. Starting from $N_0$ cells, after a time $t$ the generations are $t/g$ and the population is

$$N(t)=N_0\,2^{t/g}.$$

In real cultures the divisions take place at different moments for different cells, and the population grows continuously. It is then best to write the same law with the exponential function.

::: legge Exponential growth
A population that grows with a constant specific rate $r$, that is, with a growth velocity proportional to its size, follows

$$\frac{\mathrm dN}{\mathrm dt}=rN,\qquad N(t)=N_0\,\mathrm e^{rt}.$$

The rate $r$ and the doubling time $g$ are linked by $r=\ln2/g\approx0.693/g$.
:::

The specific rate $r$ is measured in the reciprocal of a time: with $g=20$ minutes we have $r=0.693/20\approx0.035$ per minute, that is, about $2.1$ per hour. In ecology the same number is called the **intrinsic rate of increase**, the rate at which a population would grow if no environmental factor limited it.

Exponential growth has a property that distinguishes it from any linear growth: in equal intervals of time the population is multiplied by the same factor. The larger the population at the beginning of an hour, the more individuals are added during that hour, because the newborn reproduce too. An old legend tells of one grain of wheat on the first square of a chessboard, two on the second, four on the third, and so on, doubling every time. On the $64$ squares there are in all $2^{64}-1\approx1.8\cdot10^{19}$ grains, between fifty and two hundred million times the number of stars in the Milky Way, which is estimated at between a hundred and four hundred billion.

To follow an exponential growth we use a graph with a **logarithmic** vertical axis, on which every mark corresponds to a factor of ten. Taking the common logarithm of the growth law we obtain

$$\log_{10}N=\log_{10}N_0+\frac{\log_{10}2}{g}\,t,$$

a straight line with slope $0.301/g$: an exponential growth appears as a straight line, and its slope gives the doubling time (figure 1). On a linear graph the same curve seems flat at the beginning and explosive at the end, and the first moments, when the population is small, become unreadable.

::: figura esponenziale
{"w":830,"h":275,"items":[{"t":"axes","o":[60,240],"x":[330,"time, min"],"y":[220,"cells"],"sx":1.1,"sy":0.19047619047619047,"xt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"]],"yt":[[0,"0"],[250,"250"],[500,"500"],[750,"750"],[1000,"1000"]]},{"t":"plot","o":[60,240],"sx":1.1,"sy":0.19047619047619047,"pts":[[0,1],[2,1.0717735],[4,1.1486984],[6,1.2311444],[8,1.3195079],[10,1.4142136],[12,1.5157166],[14,1.6245048],[16,1.7411011],[18,1.866066],[20,2],[22,2.1435469],[24,2.2973967],[26,2.4622888],[28,2.6390158],[30,2.8284271],[32,3.0314331],[34,3.2490096],[36,3.4822023],[38,3.732132],[40,4],[42,4.2870939],[44,4.5947934],[46,4.9245777],[48,5.2780316],[50,5.6568542],[52,6.0628663],[54,6.4980192],[56,6.9644045],[58,7.4642639],[60,8],[62,8.5741877],[64,9.1895868],[66,9.8491553],[68,10.5560633],[70,11.3137085],[72,12.1257325],[74,12.9960383],[76,13.928809],[78,14.9285279],[80,16],[82,17.1483754],[84,18.3791737],[86,19.6983106],[88,21.1121266],[90,22.627417],[92,24.2514651],[94,25.9920767],[96,27.857618],[98,29.8570557],[100,32],[102,34.2967508],[104,36.7583474],[106,39.3966212],[108,42.2242531],[110,45.254834],[112,48.5029301],[114,51.9841534],[116,55.7152361],[118,59.7141115],[120,64],[122,68.5935016],[124,73.5166947],[126,78.7932425],[128,84.4485063],[130,90.509668],[132,97.0058603],[134,103.9683067],[136,111.4304721],[138,119.4282229],[140,128],[142,137.1870032],[144,147.0333894],[146,157.5864849],[148,168.8970126],[150,181.019336],[152,194.0117205],[154,207.9366135],[156,222.8609442],[158,238.8564458],[160,256],[162,274.3740064],[164,294.0667789],[166,315.1729698],[168,337.7940252],[170,362.038672],[172,388.023441],[174,415.8732269],[176,445.7218884],[178,477.7128917],[180,512],[182,548.7480128],[184,588.1335578],[186,630.3459396],[188,675.5880503],[190,724.0773439],[192,776.0468821],[194,831.7464539],[196,891.4437768],[198,955.4257833],[200,1024]],"c":"force2","w":2.6},{"t":"text","p":[170,125.7],"s":"linear scale","c":"muted","size":11},{"t":"axes","o":[480,240],"x":[330,"time, min"],"y":[220,"cells, logarithmic scale"],"sx":1.1,"sy":64.51612903225806,"xt":[[0,"0"],[50,"50"],[100,"100"],[150,"150"],[200,"200"]],"yt":[[0,"1"],[1,"10"],[2,"100"],[3,"1000"]]},{"t":"plot","o":[480,240],"sx":1.1,"sy":64.51612903225806,"pts":[[0,0],[2,0.030103],[4,0.060206],[6,0.090309],[8,0.120412],[10,0.150515],[12,0.180618],[14,0.210721],[16,0.240824],[18,0.270927],[20,0.30103],[22,0.331133],[24,0.361236],[26,0.391339],[28,0.421442],[30,0.451545],[32,0.481648],[34,0.511751],[36,0.541854],[38,0.571957],[40,0.60206],[42,0.632163],[44,0.662266],[46,0.692369],[48,0.722472],[50,0.752575],[52,0.782678],[54,0.812781],[56,0.842884],[58,0.872987],[60,0.90309],[62,0.933193],[64,0.963296],[66,0.993399],[68,1.023502],[70,1.053605],[72,1.083708],[74,1.113811],[76,1.143914],[78,1.174017],[80,1.20412],[82,1.234223],[84,1.264326],[86,1.294429],[88,1.324532],[90,1.354635],[92,1.384738],[94,1.414841],[96,1.444944],[98,1.475047],[100,1.50515],[102,1.535253],[104,1.565356],[106,1.595459],[108,1.625562],[110,1.655665],[112,1.685768],[114,1.715871],[116,1.745974],[118,1.776077],[120,1.80618],[122,1.836283],[124,1.866386],[126,1.896489],[128,1.926592],[130,1.956695],[132,1.986798],[134,2.016901],[136,2.047004],[138,2.077107],[140,2.10721],[142,2.137313],[144,2.167416],[146,2.197519],[148,2.227622],[150,2.257725],[152,2.287828],[154,2.317931],[156,2.348034],[158,2.378137],[160,2.40824],[162,2.438343],[164,2.468446],[166,2.498549],[168,2.528652],[170,2.558755],[172,2.588858],[174,2.618961],[176,2.649064],[178,2.679167],[180,2.70927],[182,2.739373],[184,2.769476],[186,2.799579],[188,2.829682],[190,2.859785],[192,2.889888],[194,2.919991],[196,2.950094],[198,2.980197],[200,3.0103]],"c":"force2","w":2.6},{"t":"text","p":[612,72.3],"s":"logarithmic scale","c":"muted","size":11},{"t":"text","p":[644,118.1],"s":"slope 0.301/g","c":"force2","size":11,"a":"start"}]}
---
A population that doubles every $20$ minutes, starting from one cell, on a linear scale (left) and on a logarithmic scale (right). On the logarithmic scale exponential growth is a straight line, with slope equal to $0.301$ divided by the doubling time.
:::

::: esempio From the graph to the doubling time
In a culture the density goes from $10^3$ to $10^6$ cells per millilitre in $5$ hours. The growth factor is $1000$, and the number of doublings is $\log_2 1000=3/\log_{10}2\approx9.97$. The doubling time is

$$g=\frac{300\ \text{min}}{9.97}\approx30\ \text{min},$$

and the specific rate $r=0.693/0.50\ \text{h}\approx1.4$ per hour.
:::

Doubling times vary enormously. In optimal conditions the marine bacterium *Vibrio natriegens* divides in less than ten minutes, *Escherichia coli* in about twenty, brewer’s yeast in about an hour and a half, the tuberculosis bacillus in almost a day. In nature the rates are usually much slower, because nutrients are scarce: the estimates for the microorganisms of the soil and of the oceans range from days to weeks, those for deep sediments from centuries to millennia, as we shall see below.

## The phases of a culture {#fasi}

If a few cells are inoculated into a fixed volume of nutrient medium and counted at regular intervals, without adding or removing anything, we obtain a **batch culture**. Its course, represented on a logarithmic scale, almost always shows four phases, described systematically by Jacques Monod in 1949 (figure 2).

In the **lag phase** the number of cells stays almost constant. The cells, transferred from a different environment, adapt: they synthesise the enzymes necessary for the new nutrient, repair damage, accumulate the molecules that will be needed for division. The length of the lag depends on the history of the cells: it is short if they come from a culture growing in the same medium, long if they were starved, cold or damaged.

In the **exponential phase** the cells divide at the maximum rate allowed by that medium and that temperature, and the semi-logarithmic graph is a straight line. This is the phase in which the cells are most uniform and in which doubling time and growth rate are measured.

In the **stationary phase** the number of cells stops growing. The limiting nutrient has been exhausted, or the products of metabolism, such as the acids of fermentation, have made the environment unfavourable. Many bacteria enter a state of waiting: they slow down their metabolism, strengthen their wall, produce protective proteins; some form spores.

In the **death phase** the number of living cells decreases, often exponentially too, that is, along a descending straight line in the logarithmic graph. The decrease is usually slower than the growth, and a small fraction of cells can survive for months or years by feeding on the remains of the others.

::: figura fasi
{"w":780,"h":285,"items":[{"t":"axes","o":[70,250],"x":[680,"time, hours"],"y":[225,"log₁₀ living cells per mL"],"sx":24,"sy":45,"xt":[[0,"0"],[4,"4"],[8,"8"],[12,"12"],[16,"16"],[20,"20"],[24,"24"]],"yt":[[0,"5"],[1,"6"],[2,"7"],[3,"8"],[4,"9"]]},{"t":"plot","o":[70,250],"sx":24,"sy":45,"pts":[[0,1],[0.1,1],[0.2,1],[0.3,1],[0.4,1],[0.5,1],[0.6,1],[0.7,1],[0.8,1],[0.9,1],[1,1],[1.1,1],[1.2,1],[1.3,1.0026471],[1.4,1.0079412],[1.5,1.0158824],[1.6,1.0264706],[1.7,1.0397059],[1.8,1.0555882],[1.9,1.0741176],[2,1.0952941],[2.1,1.1191176],[2.2,1.1455882],[2.3,1.1747059],[2.4,1.2064706],[2.5,1.2408824],[2.6,1.2779412],[2.7,1.3176471],[2.8,1.36],[2.9,1.405],[3,1.45],[3.1,1.495],[3.2,1.54],[3.3,1.585],[3.4,1.63],[3.5,1.675],[3.6,1.72],[3.7,1.765],[3.8,1.81],[3.9,1.855],[4,1.9],[4.1,1.945],[4.2,1.99],[4.3,2.035],[4.4,2.08],[4.5,2.125],[4.6,2.17],[4.7,2.215],[4.8,2.26],[4.9,2.305],[5,2.35],[5.1,2.395],[5.2,2.44],[5.3,2.485],[5.4,2.53],[5.5,2.575],[5.6,2.62],[5.7,2.665],[5.8,2.71],[5.9,2.755],[6,2.8],[6.1,2.845],[6.2,2.89],[6.3,2.935],[6.4,2.98],[6.5,3.025],[6.6,3.07],[6.7,3.115],[6.8,3.16],[6.9,3.205],[7,3.25],[7.1,3.295],[7.2,3.34],[7.3,3.3840323],[7.4,3.426937],[7.5,3.4685697],[7.6,3.5087993],[7.7,3.5475076],[7.8,3.5845874],[7.9,3.6199418],[8,3.653483],[8.1,3.6851318],[8.2,3.7148163],[8.3,3.7424715],[8.4,3.7680386],[8.5,3.7914645],[8.6,3.8127011],[8.7,3.8317047],[8.8,3.8484359],[8.9,3.8628591],[9,3.8759098],[9.1,3.8877185],[9.2,3.8984035],[9.3,3.9080717],[9.4,3.9168199],[9.5,3.9247355],[9.6,3.9318979],[9.7,3.9383786],[9.8,3.9442427],[9.9,3.9495487],[10,3.9543498],[10.1,3.958694],[10.2,3.9626248],[10.3,3.9661815],[10.4,3.9693997],[10.5,3.9723117],[10.6,3.9749466],[10.7,3.9773308],[10.8,3.979488],[10.9,3.98144],[11,3.9832062],[11.1,3.9848044],[11.2,3.9862504],[11.3,3.9875589],[11.4,3.9887428],[11.5,3.9898141],[11.6,3.9907834],[11.7,3.9916605],[11.8,3.9924541],[11.9,3.9931722],[12,3.9938219],[12.1,3.9944098],[12.2,3.9949418],[12.3,3.9954232],[12.4,3.9958587],[12.5,3.9962528],[12.6,3.9966094],[12.7,3.9969321],[12.8,3.997224],[12.9,3.9974882],[13,3.9977272],[13.1,3.9979435],[13.2,3.9981392],[13.3,3.9976062],[13.4,3.9963468],[13.5,3.9943628],[13.6,3.991656],[13.7,3.9882281],[13.8,3.9840804],[13.9,3.9792144],[14,3.9736312],[14.1,3.9673319],[14.2,3.9603174],[14.3,3.9525887],[14.4,3.9441464],[14.5,3.9349915],[14.6,3.9251244],[14.7,3.9145459],[14.8,3.9032564],[14.9,3.8912564],[15,3.8792564],[15.1,3.8672564],[15.2,3.8552564],[15.3,3.8432564],[15.4,3.8312564],[15.5,3.8192564],[15.6,3.8072564],[15.7,3.7952564],[15.8,3.7832564],[15.9,3.7712564],[16,3.7592564],[16.1,3.7472564],[16.2,3.7352564],[16.3,3.7232564],[16.4,3.7112564],[16.5,3.6992564],[16.6,3.6872564],[16.7,3.6752564],[16.8,3.6632564],[16.9,3.6512564],[17,3.6392564],[17.1,3.6272564],[17.2,3.6152564],[17.3,3.6032564],[17.4,3.5912564],[17.5,3.5792564],[17.6,3.5672564],[17.7,3.5552564],[17.8,3.5432564],[17.9,3.5312564],[18,3.5192564],[18.1,3.5072564],[18.2,3.4952564],[18.3,3.4832564],[18.4,3.4712564],[18.5,3.4592564],[18.6,3.4472564],[18.7,3.4352564],[18.8,3.4232564],[18.9,3.4112564],[19,3.3992564],[19.1,3.3872564],[19.2,3.3752564],[19.3,3.3632564],[19.4,3.3512564],[19.5,3.3392564],[19.6,3.3272564],[19.7,3.3152564],[19.8,3.3032564],[19.9,3.2912564],[20,3.2792564],[20.1,3.2672564],[20.2,3.2552564],[20.3,3.2432564],[20.4,3.2312564],[20.5,3.2192564],[20.6,3.2072564],[20.7,3.1952564],[20.8,3.1832564],[20.9,3.1712564],[21,3.1592564],[21.1,3.1472564],[21.2,3.1352564],[21.3,3.1232564],[21.4,3.1112564],[21.5,3.0992564],[21.6,3.0872564],[21.7,3.0752564],[21.8,3.0632564],[21.9,3.0512564],[22,3.0392564],[22.1,3.0272564],[22.2,3.0152564],[22.3,3.0032564],[22.4,2.9912564],[22.5,2.9792564],[22.6,2.9672564],[22.7,2.9552564],[22.8,2.9432564],[22.9,2.9312564],[23,2.9192564],[23.1,2.9072564],[23.2,2.8952564],[23.3,2.8839623],[23.4,2.873374],[23.5,2.8634917],[23.6,2.8543152],[23.7,2.8458446],[23.8,2.8380799],[23.9,2.8310211],[24,2.8246681]],"c":"force2","w":2.8},{"t":"line","p":[118,250,118,47.5],"c":"muted","w":1,"dash":true},{"t":"line","p":[262,250,262,47.5],"c":"muted","w":1,"dash":true},{"t":"line","p":[406,250,406,47.5],"c":"muted","w":1,"dash":true},{"t":"text","p":[94,238.8],"s":"lag","c":"ax","size":11},{"t":"text","p":[190,238.8],"s":"exponential","c":"ax","size":11},{"t":"text","p":[334,238.8],"s":"stationary","c":"ax","size":11},{"t":"text","p":[526,238.8],"s":"death","c":"ax","size":11}]}
---
The four phases of a batch culture, with the logarithm of the number of living cells per millilitre as a function of time: lag, exponential growth, stationary phase and death phase. The slope of the exponential phase gives the doubling time.
:::

The shape of the curve depends on the medium. Monod observed that *E. coli*, cultured with two sugars together, glucose and lactose, grows in two stages: first it consumes only the glucose, then it stops for a short period, and finally it starts growing again by consuming the lactose. This **diauxie** revealed that cells produce the enzymes for lactose only when they are needed; its study led Monod, François Jacob and André Lwoff to discover the regulation of genes, with the Nobel prize of 1965.

::: nota Living cells and counted cells
The graph of the phases represents the **living** cells, those able to divide. A dead cell can stay intact for a long time and go on clouding the medium, and a measuring method that counts all the cells, living and dead, shows a death phase that is much slower or absent. This is why every growth curve must be read knowing how it was measured.
:::

## Counting the invisible {#misure}

A drop of dense culture contains hundreds of millions of cells, and a drop of sea water about a million. To count them microbiologists use different methods, each with its own meaning.

The oldest method is the **plate count**. The sample is diluted in successive steps, usually tenfold each, and a known volume of every dilution is spread on a solid medium. Every cell able to divide forms in one or two days a colony visible to the naked eye. By counting the colonies on a plate with a few tens or hundreds of colonies, and multiplying by the dilution factor, we go back to the concentration in the original sample, expressed in **colony-forming units** per millilitre. The name reminds us that a colony may also arise from a small group of joined cells.

::: esempio A series of dilutions
A sample is diluted six times in succession by a factor of ten, down to $10^{-6}$. Spreading $0.1$ mL of the last dilution on a plate, $150$ colonies grow. The concentration in the sample is

$$\frac{150}{0.1\ \text{mL}}\cdot10^6=1.5\cdot10^9\ \text{CFU/mL}.$$
:::

The **microscope count**, in a chamber of known volume or on a filter after staining with a fluorescent dye that binds to DNA, instead counts all the cells, living or dead. **Turbidity**, measured with a spectrophotometer as the absorbance of light at $600$ nm, is proportional to the biomass as long as the culture is not very dense, and is the fastest method for following a growth curve. **Flow cytometry** makes the cells pass one at a time in front of a laser and counts them by the thousand per second.

Comparing the methods holds a surprise. In natural samples of soil, fresh water or sea water, the cells seen under the microscope are usually a hundred to ten thousand times more numerous than the colonies that grow on the plates. James Staley and Allan Konopka called this difference, in 1985, the **great plate count anomaly**. Many cells are alive and grow too slowly, or require nutrients, companions or conditions that the laboratory medium does not offer. This is why most microbial species are known only through their DNA, as we saw in the chapter [The universal tree and LUCA](unit:biology-15).

The lesson holds for space exploration too. An instrument that looks for life on another planet with a culture medium, like the biological experiments of the Viking probes of 1976, sees only the organisms that grow in that medium and in those conditions. The absence of colonies, on its own, says little about the absence of life.

## Limited resources: the logistic model {#logistica}

In 1798 Thomas Malthus observed that a population able to grow exponentially soon outstrips the resources that sustain it; Charles Darwin saw in this disproportion the engine of competition and of natural selection. The simplest way of describing a growth that slows down was proposed in 1838 by the Belgian mathematician Pierre-François Verhulst. The growth rate per individual decreases linearly with the population and becomes zero when the population reaches the **carrying capacity** $K$, the maximum number of individuals that the environment can sustain.

::: legge Logistic growth
With intrinsic rate $r$ and carrying capacity $K$ the population follows

$$\frac{\mathrm dN}{\mathrm dt}=rN\left(1-\frac NK\right),$$

and starting from $N_0$ individuals

$$N(t)=\frac{K}{1+(K/N_0-1)\,\mathrm e^{-rt}}.$$
:::

The factor $1-N/K$ is the fraction of the capacity still available. When the population is small it is almost one, and growth is exponential with rate $r$; when the population approaches $K$ it tends to zero, and growth stops. The resulting curve has the shape of an S (figure 3).

The growth velocity $rN(1-N/K)$, as a function of $N$, is a parabola that is zero for $N=0$ and for $N=K$ and has its maximum half-way, for $N=K/2$, where it is $rK/4$. The **inflection point** of the S-shaped curve therefore falls when the population has reached half of the capacity, at the instant

$$t^*=\frac{\ln(K/N_0-1)}{r}.$$

::: figura logistica
{"w":740,"h":285,"items":[{"t":"axes","o":[70,250],"x":[640,"time"],"y":[225,"population N"],"sx":18,"sy":2.1,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"],[30,"30"]],"yt":[[0,"0"],[25,"25"],[50,"50"],[75,"75"],[100,"100"]]},{"t":"line","p":[70,40,610,40],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[610,32],"s":"carrying capacity K = 100","c":"muted","size":10,"a":"end"},{"t":"plot","o":[70,250],"sx":18,"sy":2.1,"pts":[[0,10],[0.2,10.1814455],[0.4,10.3658041],[0.6,10.5531087],[0.8,10.7433921],[1,10.936687],[1.2,11.1330259],[1.4,11.3324411],[1.6,11.5349645],[1.8,11.7406281],[2,11.9494632],[2.2,12.1615011],[2.4,12.3767726],[2.6,12.5953083],[2.8,12.8171382],[3,13.042292],[3.2,13.270799],[3.4,13.5026878],[3.6,13.7379868],[3.8,13.9767235],[4,14.2189251],[4.2,14.4646181],[4.4,14.7138283],[4.6,14.9665808],[4.8,15.2229001],[5,15.4828099],[5.2,15.746333],[5.4,16.0134916],[5.6,16.2843069],[5.8,16.5587991],[6,16.8369876],[6.2,17.1188909],[6.4,17.4045263],[6.6,17.6939102],[6.8,17.9870578],[7,18.2839833],[7.2,18.5846997],[7.4,18.8892186],[7.6,19.1975507],[7.8,19.5097051],[8,19.8256899],[8.2,20.1455115],[8.4,20.4691751],[8.6,20.7966846],[8.8,21.1280422],[9,21.4632487],[9.2,21.8023032],[9.4,22.1452036],[9.6,22.4919458],[9.8,22.8425242],[10,23.1969317],[10.2,23.5551592],[10.4,23.917196],[10.6,24.2830296],[10.8,24.6526459],[11,25.0260286],[11.2,25.4031599],[11.4,25.7840199],[11.6,26.1685868],[11.8,26.5568372],[12,26.9487452],[12.2,27.3442835],[12.4,27.7434225],[12.6,28.1461306],[12.8,28.5523743],[13,28.9621181],[13.2,29.3753245],[13.4,29.7919537],[13.6,30.2119642],[13.8,30.6353122],[14,31.0619522],[14.2,31.4918361],[14.4,31.9249144],[14.6,32.361135],[14.8,32.8004442],[15,33.2427862],[15.2,33.6881029],[15.4,34.1363347],[15.6,34.5874197],[15.8,35.0412941],[16,35.4978923],[16.2,35.9571468],[16.4,36.4189882],[16.6,36.8833452],[16.8,37.3501449],[17,37.8193125],[17.2,38.2907715],[17.4,38.7644437],[17.6,39.2402495],[17.8,39.7181075],[18,40.1979347],[18.2,40.6796469],[18.4,41.1631583],[18.6,41.6483818],[18.8,42.1352288],[19,42.6236098],[19.2,43.1134339],[19.4,43.6046091],[19.6,44.0970423],[19.8,44.5906396],[20,45.085306],[20.2,45.5809459],[20.4,46.0774625],[20.6,46.5747588],[20.8,47.0727369],[21,47.5712984],[21.2,48.0703445],[21.4,48.5697758],[21.6,49.069493],[21.8,49.5693962],[22,50.0693855],[22.2,50.569361],[22.4,51.0692225],[22.6,51.5688704],[22.8,52.0682048],[23,52.5671263],[23.2,53.0655358],[23.4,53.5633345],[23.6,54.0604242],[23.8,54.5567072],[24,55.0520865],[24.2,55.5464658],[24.4,56.0397495],[24.6,56.5318429],[24.8,57.0226524],[25,57.5120851],[25.2,58.0000495],[25.4,58.4864548],[25.6,58.9712119],[25.8,59.4542326],[26,59.9354302],[26.2,60.4147193],[26.4,60.8920159],[26.6,61.3672377],[26.8,61.8403036],[27,62.3111344],[27.2,62.7796524],[27.4,63.2457815],[27.6,63.7094476],[27.8,64.1705781],[28,64.6291022],[28.2,65.0849512],[28.4,65.5380579],[28.6,65.9883573],[28.8,66.4357861],[29,66.8802832],[29.2,67.3217891],[29.4,67.7602466],[29.6,68.1956005],[29.8,68.6277973],[30,69.0567858]],"c":"force","w":2.6},{"t":"plot","o":[70,250],"sx":18,"sy":2.1,"pts":[[0,10],[0.2,10.5531087],[0.4,11.1330259],[0.6,11.7406281],[0.8,12.3767726],[1,13.042292],[1.2,13.7379868],[1.4,14.4646181],[1.6,15.2229001],[1.8,16.0134916],[2,16.8369876],[2.2,17.6939102],[2.4,18.5846997],[2.6,19.5097051],[2.8,20.4691751],[3,21.4632487],[3.2,22.4919458],[3.4,23.5551592],[3.6,24.6526459],[3.8,25.7840199],[4,26.9487452],[4.2,28.1461306],[4.4,29.3753245],[4.6,30.6353122],[4.8,31.9249144],[5,33.2427862],[5.2,34.5874197],[5.4,35.9571468],[5.6,37.3501449],[5.8,38.7644437],[6,40.1979347],[6.2,41.6483818],[6.4,43.1134339],[6.6,44.5906396],[6.8,46.0774625],[7,47.5712984],[7.2,49.069493],[7.4,50.569361],[7.6,52.0682048],[7.8,53.5633345],[8,55.0520865],[8.2,56.5318429],[8.4,58.0000495],[8.6,59.4542326],[8.8,60.8920159],[9,62.3111344],[9.2,63.7094476],[9.4,65.0849512],[9.6,66.4357861],[9.8,67.7602466],[10,69.0567858],[10.2,70.3240193],[10.4,71.560728],[10.6,72.7658574],[10.8,73.9385171],[11,75.0779775],[11.2,76.1836658],[11.4,77.2551603],[11.6,78.2921844],[11.8,79.2945988],[12,80.2623937],[12.2,81.1956801],[12.4,82.0946812],[12.6,82.9597226],[12.8,83.7912236],[13,84.5896874],[13.2,85.3556922],[13.4,86.0898823],[13.6,86.7929592],[13.8,87.4656736],[14,88.1088172],[14.2,88.7232153],[14.4,89.3097201],[14.6,89.8692039],[14.8,90.4025533],[15,90.9106638],[15.2,91.3944344],[15.4,91.8547637],[15.6,92.2925457],[15.8,92.7086659],[16,93.1039988],[16.2,93.4794044],[16.4,93.8357268],[16.6,94.1737912],[16.8,94.4944031],[17,94.7983466],[17.2,95.0863829],[17.4,95.3592503],[17.6,95.617663],[17.8,95.8623108],[18,96.0938588],[18.2,96.3129476],[18.4,96.520193],[18.6,96.7161866],[18.8,96.9014956],[19,97.0766635],[19.2,97.2422105],[19.4,97.3986338],[19.6,97.5464086],[19.8,97.6859882],[20,97.8178051],[20.2,97.9422713],[20.4,98.059779],[20.6,98.1707018],[20.8,98.2753946],[21,98.374195],[21.2,98.4674234],[21.4,98.5553844],[21.6,98.6383668],[21.8,98.7166445],[22,98.7904773],[22.2,98.8601115],[22.4,98.9257804],[22.6,98.9877048],[22.8,99.0460939],[23,99.1011458],[23.2,99.1530476],[23.4,99.2019767],[23.6,99.2481005],[23.8,99.2915775],[24,99.3325575],[24.2,99.3711819],[24.4,99.4075845],[24.6,99.4418915],[24.8,99.4742224],[25,99.5046896],[25.2,99.5333996],[25.4,99.5604529],[25.6,99.5859441],[25.8,99.6099628],[26,99.6325934],[26.2,99.6539154],[26.4,99.6740041],[26.6,99.6929303],[26.8,99.710761],[27,99.727559],[27.2,99.7433841],[27.4,99.7582921],[27.6,99.772336],[27.8,99.7855657],[28,99.7980282],[28.2,99.8097677],[28.4,99.8208261],[28.6,99.8312428],[28.8,99.8410548],[29,99.8502972],[29.2,99.8590029],[29.4,99.8672031],[29.6,99.8749269],[29.8,99.882202],[30,99.8890544]],"c":"force2","w":2.6},{"t":"plot","o":[70,250],"sx":18,"sy":2.1,"pts":[[0,10],[0.2,11.1330259],[0.4,12.3767726],[0.6,13.7379868],[0.8,15.2229001],[1,16.8369876],[1.2,18.5846997],[1.4,20.4691751],[1.6,22.4919458],[1.8,24.6526459],[2,26.9487452],[2.2,29.3753245],[2.4,31.9249144],[2.6,34.5874197],[2.8,37.3501449],[3,40.1979347],[3.2,43.1134339],[3.4,46.0774625],[3.6,49.069493],[3.8,52.0682048],[4,55.0520865],[4.2,58.0000495],[4.4,60.8920159],[4.6,63.7094476],[4.8,66.4357861],[5,69.0567858],[5.2,71.560728],[5.4,73.9385171],[5.6,76.1836658],[5.8,78.2921844],[6,80.2623937],[6.2,82.0946812],[6.4,83.7912236],[6.6,85.3556922],[6.8,86.7929592],[7,88.1088172],[7.2,89.3097201],[7.4,90.4025533],[7.6,91.3944344],[7.8,92.2925457],[8,93.1039988],[8.2,93.8357268],[8.4,94.4944031],[8.6,95.0863829],[8.8,95.617663],[9,96.0938588],[9.2,96.520193],[9.4,96.9014956],[9.6,97.2422105],[9.8,97.5464086],[10,97.8178051],[10.2,98.059779],[10.4,98.2753946],[10.6,98.4674234],[10.8,98.6383668],[11,98.7904773],[11.2,98.9257804],[11.4,99.0460939],[11.6,99.1530476],[11.8,99.2481005],[12,99.3325575],[12.2,99.4075845],[12.4,99.4742224],[12.6,99.5333996],[12.8,99.5859441],[13,99.6325934],[13.2,99.6740041],[13.4,99.710761],[13.6,99.7433841],[13.8,99.772336],[14,99.7980282],[14.2,99.8208261],[14.4,99.8410548],[14.6,99.8590029],[14.8,99.8749269],[15,99.8890544],[15.2,99.9015877],[15.4,99.9127064],[15.6,99.9225699],[15.8,99.9313197],[16,99.9390813],[16.2,99.9459662],[16.4,99.9520734],[16.6,99.9574906],[16.8,99.9622957],[17,99.9665579],[17.2,99.9703384],[17.4,99.9736916],[17.6,99.9766659],[17.8,99.9793039],[18,99.9816438],[18.2,99.9837192],[18.4,99.9855599],[18.6,99.9871926],[18.8,99.9886407],[19,99.9899251],[19.2,99.9910642],[19.4,99.9920746],[19.6,99.9929708],[19.8,99.9937656],[20,99.9944705],[20.2,99.9950958],[20.4,99.9956503],[20.6,99.9961421],[20.8,99.9965784],[21,99.9969653],[21.2,99.9973084],[21.4,99.9976128],[21.6,99.9978827],[21.8,99.9981221],[22,99.9983345],[22.2,99.9985228],[22.4,99.9986899],[22.6,99.998838],[22.8,99.9989694],[23,99.9990859],[23.2,99.9991893],[23.4,99.999281],[23.6,99.9993623],[23.8,99.9994344],[24,99.9994984],[24.2,99.9995551],[24.4,99.9996054],[24.6,99.99965],[24.8,99.9996896],[25,99.9997247],[25.2,99.9997558],[25.4,99.9997834],[25.6,99.9998079],[25.8,99.9998296],[26,99.9998489],[26.2,99.999866],[26.4,99.9998811],[26.6,99.9998946],[26.8,99.9999065],[27,99.9999171],[27.2,99.9999265],[27.4,99.9999348],[27.6,99.9999421],[27.8,99.9999487],[28,99.9999545],[28.2,99.9999596],[28.4,99.9999642],[28.6,99.9999682],[28.8,99.9999718],[29,99.999975],[29.2,99.9999778],[29.4,99.9999804],[29.6,99.9999826],[29.8,99.9999845],[30,99.9999863]],"c":"force3","w":2.6},{"t":"text","p":[137.6,128.2],"s":"r = 0.6","c":"force3","size":11,"a":"end"},{"t":"text","p":[294,97.4],"s":"r = 0.3","c":"force2","size":11,"a":"start"},{"t":"text","p":[528,145.2],"s":"r = 0.1","c":"force","size":11,"a":"start"},{"t":"circle","p":[201.8,145,5],"c":"force2"},{"t":"text","p":[211.8,149],"s":"inflection, N = K/2","c":"ax","size":10,"a":"start"}]}
---
Logistic growth with carrying capacity $K=100$ and initial population $N_0=10$, for three values of the intrinsic rate $r$, in arbitrary units of time. The point marks the inflection of the curve with $r=0.3$, at half of the capacity, where growth is fastest.
:::

::: esempio Half of the capacity
With $K=100$, $N_0=10$ and $r=0.3$ per unit time, the population reaches $50$ individuals after $t^*=\ln9/0.3\approx7.3$ units of time. At that moment it grows by $0.3\cdot100/4=7.5$ individuals per unit time, the maximum velocity. After $15$ units of time the population is about $91$.
:::

The logistic model describes many laboratory populations well. In the 1930s the Russian biologist Georgii Gause cultured paramecia and yeasts in fixed volumes of medium and obtained S-shaped curves very close to Verhulst’s. In batch bacterial cultures the exponential phase followed by the stationary phase has a similar course, even though the mechanism is different: growth stops because the nutrient runs out, and the carrying capacity depends on the initial amount of nutrient.

The model has evident limits, however. It assumes that every individual feels the density at once, while often the effect arrives with a delay; it ignores age and the differences between individuals; it treats $K$ as a constant, while the environment changes. A version with discrete times, in which the population of one generation determines that of the next, shows surprising behaviour: for large growth rates the population oscillates between two, four, eight values and finally chaotically, as Robert May showed in 1976. Iterations and their stability are discussed in the chapter [Iterations, stability and numerical precision](unit:math-p08).

## How much nutrient is needed: the Monod equation {#monod}

The carrying capacity tells where growth stops, and leaves a question open: how fast do cells divide when the nutrient is scarce? Monod measured the growth rate of *E. coli* in media with different concentrations of a sugar, and found that it grows with the concentration up to a maximum value, with the same shape as the Michaelis and Menten curve for enzymes.

::: legge Monod equation
The specific growth rate $\mu$ depends on the concentration $S$ of the limiting nutrient according to

$$\mu=\mu_\text{max}\,\frac{S}{K_s+S},$$

where $\mu_\text{max}$ is the maximum rate and $K_s$ the concentration at which the rate is half of the maximum.
:::

The similarity with the enzyme kinetics of the chapter [Energy, enzymes and catalysis](unit:biology-08) has a precise reason: often growth is limited by the rate at which a membrane transporter or an enzyme captures the nutrient. An organism with a small $K_s$ grows well even in extremely poor waters; the **oligotrophs** of the open ocean have very high affinities for nutrients, and modest maximum rates. Along with the rate, what counts is the **yield** $Y$, the biomass produced per unit of nutrient consumed: in a batch culture the final biomass is about $Y$ times the initial concentration of the nutrient, and it fixes the carrying capacity (figure 4).

::: figura monod
{"w":760,"h":280,"items":[{"t":"axes","o":[70,250],"x":[660,"nutrient S, mg/L"],"y":[215,"growth rate μ, 1/h"],"sx":16,"sy":250,"xt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"],[30,"30"]],"yt":[[0,"0"],[0.2,"0.2"],[0.4,"0.4"],[0.6,"0.6"],[0.8,"0.8"]]},{"t":"line","p":[70,50,550,50],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[550,42],"s":"maximum μ = 0.8","c":"muted","size":10,"a":"end"},{"t":"plot","o":[70,250],"sx":16,"sy":250,"pts":[[0,0],[0.1,0.0380952],[0.2,0.0727273],[0.3,0.1043478],[0.4,0.1333333],[0.5,0.16],[0.6,0.1846154],[0.7,0.2074074],[0.8,0.2285714],[0.9,0.2482759],[1,0.2666667],[1.1,0.283871],[1.2,0.3],[1.3,0.3151515],[1.4,0.3294118],[1.5,0.3428571],[1.6,0.3555556],[1.7,0.3675676],[1.8,0.3789474],[1.9,0.3897436],[2,0.4],[2.1,0.4097561],[2.2,0.4190476],[2.3,0.427907],[2.4,0.4363636],[2.5,0.4444444],[2.6,0.4521739],[2.7,0.4595745],[2.8,0.4666667],[2.9,0.4734694],[3,0.48],[3.1,0.4862745],[3.2,0.4923077],[3.3,0.4981132],[3.4,0.5037037],[3.5,0.5090909],[3.6,0.5142857],[3.7,0.5192982],[3.8,0.5241379],[3.9,0.5288136],[4,0.5333333],[4.1,0.5377049],[4.2,0.5419355],[4.3,0.5460317],[4.4,0.55],[4.5,0.5538462],[4.6,0.5575758],[4.7,0.561194],[4.8,0.5647059],[4.9,0.5681159],[5,0.5714286],[5.1,0.5746479],[5.2,0.5777778],[5.3,0.5808219],[5.4,0.5837838],[5.5,0.5866667],[5.6,0.5894737],[5.7,0.5922078],[5.8,0.5948718],[5.9,0.5974684],[6,0.6],[6.1,0.6024691],[6.2,0.604878],[6.3,0.6072289],[6.4,0.6095238],[6.5,0.6117647],[6.6,0.6139535],[6.7,0.616092],[6.8,0.6181818],[6.9,0.6202247],[7,0.6222222],[7.1,0.6241758],[7.2,0.626087],[7.3,0.627957],[7.4,0.6297872],[7.5,0.6315789],[7.6,0.6333333],[7.7,0.6350515],[7.8,0.6367347],[7.9,0.6383838],[8,0.64],[8.1,0.6415842],[8.2,0.6431373],[8.3,0.6446602],[8.4,0.6461538],[8.5,0.647619],[8.6,0.6490566],[8.7,0.6504673],[8.8,0.6518519],[8.9,0.653211],[9,0.6545455],[9.1,0.6558559],[9.2,0.6571429],[9.3,0.6584071],[9.4,0.6596491],[9.5,0.6608696],[9.6,0.662069],[9.7,0.6632479],[9.8,0.6644068],[9.9,0.6655462],[10,0.6666667],[10.1,0.6677686],[10.2,0.6688525],[10.3,0.6699187],[10.4,0.6709677],[10.5,0.672],[10.6,0.6730159],[10.7,0.6740157],[10.8,0.675],[10.9,0.675969],[11,0.6769231],[11.1,0.6778626],[11.2,0.6787879],[11.3,0.6796992],[11.4,0.680597],[11.5,0.6814815],[11.6,0.6823529],[11.7,0.6832117],[11.8,0.684058],[11.9,0.6848921],[12,0.6857143],[12.1,0.6865248],[12.2,0.6873239],[12.3,0.6881119],[12.4,0.6888889],[12.5,0.6896552],[12.6,0.690411],[12.7,0.6911565],[12.8,0.6918919],[12.9,0.6926174],[13,0.6933333],[13.1,0.6940397],[13.2,0.6947368],[13.3,0.6954248],[13.4,0.6961039],[13.5,0.6967742],[13.6,0.6974359],[13.7,0.6980892],[13.8,0.6987342],[13.9,0.6993711],[14,0.7],[14.1,0.7006211],[14.2,0.7012346],[14.3,0.7018405],[14.4,0.702439],[14.5,0.7030303],[14.6,0.7036145],[14.7,0.7041916],[14.8,0.7047619],[14.9,0.7053254],[15,0.7058824],[15.1,0.7064327],[15.2,0.7069767],[15.3,0.7075145],[15.4,0.708046],[15.5,0.7085714],[15.6,0.7090909],[15.7,0.7096045],[15.8,0.7101124],[15.9,0.7106145],[16,0.7111111],[16.1,0.7116022],[16.2,0.7120879],[16.3,0.7125683],[16.4,0.7130435],[16.5,0.7135135],[16.6,0.7139785],[16.7,0.7144385],[16.8,0.7148936],[16.9,0.7153439],[17,0.7157895],[17.1,0.7162304],[17.2,0.7166667],[17.3,0.7170984],[17.4,0.7175258],[17.5,0.7179487],[17.6,0.7183673],[17.7,0.7187817],[17.8,0.7191919],[17.9,0.719598],[18,0.72],[18.1,0.720398],[18.2,0.7207921],[18.3,0.7211823],[18.4,0.7215686],[18.5,0.7219512],[18.6,0.7223301],[18.7,0.7227053],[18.8,0.7230769],[18.9,0.723445],[19,0.7238095],[19.1,0.7241706],[19.2,0.7245283],[19.3,0.7248826],[19.4,0.7252336],[19.5,0.7255814],[19.6,0.7259259],[19.7,0.7262673],[19.8,0.7266055],[19.9,0.7269406],[20,0.7272727],[20.1,0.7276018],[20.2,0.7279279],[20.3,0.7282511],[20.4,0.7285714],[20.5,0.7288889],[20.6,0.7292035],[20.7,0.7295154],[20.8,0.7298246],[20.9,0.730131],[21,0.7304348],[21.1,0.7307359],[21.2,0.7310345],[21.3,0.7313305],[21.4,0.7316239],[21.5,0.7319149],[21.6,0.7322034],[21.7,0.7324895],[21.8,0.7327731],[21.9,0.7330544],[22,0.7333333],[22.1,0.73361],[22.2,0.7338843],[22.3,0.7341564],[22.4,0.7344262],[22.5,0.7346939],[22.6,0.7349593],[22.7,0.7352227],[22.8,0.7354839],[22.9,0.735743],[23,0.736],[23.1,0.736255],[23.2,0.7365079],[23.3,0.7367589],[23.4,0.7370079],[23.5,0.7372549],[23.6,0.7375],[23.7,0.7377432],[23.8,0.7379845],[23.9,0.7382239],[24,0.7384615],[24.1,0.7386973],[24.2,0.7389313],[24.3,0.7391635],[24.4,0.7393939],[24.5,0.7396226],[24.6,0.7398496],[24.7,0.7400749],[24.8,0.7402985],[24.9,0.7405204],[25,0.7407407],[25.1,0.7409594],[25.2,0.7411765],[25.3,0.7413919],[25.4,0.7416058],[25.5,0.7418182],[25.6,0.742029],[25.7,0.7422383],[25.8,0.742446],[25.9,0.7426523],[26,0.7428571],[26.1,0.7430605],[26.2,0.7432624],[26.3,0.7434629],[26.4,0.743662],[26.5,0.7438596],[26.6,0.7440559],[26.7,0.7442509],[26.8,0.7444444],[26.9,0.7446367],[27,0.7448276],[27.1,0.7450172],[27.2,0.7452055],[27.3,0.7453925],[27.4,0.7455782],[27.5,0.7457627],[27.6,0.7459459],[27.7,0.7461279],[27.8,0.7463087],[27.9,0.7464883],[28,0.7466667],[28.1,0.7468439],[28.2,0.7470199],[28.3,0.7471947],[28.4,0.7473684],[28.5,0.747541],[28.6,0.7477124],[28.7,0.7478827],[28.8,0.7480519],[28.9,0.7482201],[29,0.7483871],[29.1,0.7485531],[29.2,0.7487179],[29.3,0.7488818],[29.4,0.7490446],[29.5,0.7492063],[29.6,0.7493671],[29.7,0.7495268],[29.8,0.7496855],[29.9,0.7498433],[30,0.75]],"c":"force2","w":2.8},{"t":"line","p":[102,250,102,150],"c":"ax","w":1,"dash":true},{"t":"line","p":[70,150,102,150],"c":"ax","w":1,"dash":true},{"t":"circle","p":[102,150,5],"c":"force2"},{"t":"text","p":[112,168],"s":"S = Ks: half of the maximum","c":"ax","size":11,"a":"start"}]}
---
Monod equation with $\mu_\text{max}=0.8$ per hour and $K_s=2$ mg/L. At low concentrations the rate grows almost in proportion to the nutrient; at high concentrations it approaches the maximum. For $S=K_s$ the rate is half of the maximum.
:::

In 1950 Monod, and independently Aaron Novick and Leo Szilard, invented an apparatus that keeps a population growing indefinitely: the **chemostat**. A vessel of volume $V$ receives fresh medium with a concentration $S_0$ of nutrient at a constant flow rate $F$, and the same flow leaves, carrying away cells and used medium. The ratio $D=F/V$ is called the **dilution rate**. At equilibrium cells must be born at the same rate at which they are carried away, so $\mu=D$; from the Monod equation the concentration of nutrient in the vessel settles at the value

$$S^*=\frac{K_s\,D}{\mu_\text{max}-D},$$

and the biomass at $X^*=Y\,(S_0-S^*)$. By adjusting the flow we choose the growth rate. If, however, $D$ exceeds the rate that the cells reach with the incoming nutrient, $\mu_\text{max}S_0/(K_s+S_0)$, the cells are carried away faster than they divide, and the culture is washed out.

::: esempio A chemostat
With $\mu_\text{max}=0.8$ per hour, $K_s=2$ mg/L, yield $Y=0.5$, incoming nutrient $S_0=100$ mg/L and dilution rate $D=0.4$ per hour, at equilibrium

$$\begin{aligned}S^*&=\frac{2\cdot0.4}{0.8-0.4}=2\ \text{mg/L},\\X^*&=0.5\cdot98=49\ \text{mg/L}.\end{aligned}$$

The cells divide at a rate of $0.4$ per hour, that is, with a doubling time of $0.693/0.4\approx1.7$ hours. The culture is washed out if $D$ exceeds $0.8\cdot100/102\approx0.78$ per hour.
:::

The chemostat is a small model of many natural environments, in which the nutrient arrives slowly and continuously: a lake fed by a river, the gut, a sediment in which organic matter falls from above. In these environments cells grow at the rate imposed by the supply, much more slowly than their maximum, and the concentration of the nutrient stays extremely low, close to $K_s$.

## Growing in the cold {#temperatura}

Every microorganism grows within a range of temperature bounded by three **cardinal temperatures**: a minimum, below which it no longer divides, an optimum, at which it grows fastest, and a maximum. The curve of the growth rate is asymmetric. Above the optimum it falls abruptly, because proteins and membranes are damaged; below the optimum it decreases more gradually, because all reactions slow down, membranes stiffen and enzymes work less well.

According to the growth range we distinguish **psychrophiles**, with an optimal temperature no higher than $15$ °C and a maximum around $20$ °C according to the definition proposed by Richard Morita in 1975, **psychrotolerant** organisms, which grow at $0$ °C and prefer milder temperatures, **mesophiles**, such as the bacteria of our gut, and the thermophiles and hyperthermophiles of the chapter [Extremophiles](unit:biology-18). Much of the biosphere of the Earth is cold: the deep oceans, below a thousand metres, are almost everywhere between $0$ and $4$ °C, and a quarter of the land of the northern hemisphere rests on **permafrost**, soil that stays frozen for years.

Below zero the water of a soil or of ice does not freeze completely. The salts and other dissolved substances are expelled from the ice crystals and are concentrated in thin **brine veins** between the grains, which stay liquid far below zero. In these veins, a few micrometres wide, some bacteria go on working and dividing.

In 2000 Elizaveta Rivkina and co-workers incubated samples of Siberian permafrost between $5$ and $-20$ °C, following the incorporation of acetate labelled with carbon-14 into the lipids of the membranes, a measure of the synthesis of new cells. The curves obtained had the S shape of growth, and the minimum doubling times were about one day at $5$ °C, twenty days at $-10$ °C and a hundred and sixty days at $-20$ °C. In 2013 Nadia Mykytczuk and co-workers described *Planococcus halocryophilus*, a bacterium isolated from the permafrost of Ellesmere Island, in the Canadian Arctic: it grows up to $37$ °C and tolerates $19\%$ of sodium chloride, divides about every hour at $25$ °C, every forty days at $-10$ °C and every fifty days at $-15$ °C, and maintains a measurable respiratory activity down to $-25$ °C (figure 5). There is probably a physical limit. In 2013 Andrew Clarke and co-workers showed that a cell surrounded by ice loses water to the crystals, and that its cytoplasm, more and more concentrated, passes into the glassy state between $-10$ and $-26$ °C; in that state the diffusion of molecules almost stops, and metabolism with it.

::: figura temperatura
{"w":720,"h":290,"items":[{"t":"axes","o":[80,255],"x":[600,"temperature, °C"],"y":[230,"doubling time, days"],"sx":8,"sy":45,"xt":[[0,"−25"],[5,"−20"],[10,"−15"],[15,"−10"],[20,"−5"],[25,"0"],[30,"5"],[35,"10"],[40,"15"],[45,"20"],[50,"25"],[55,"30"]],"yt":[[0,"0.01"],[1,"0.1"],[2,"1"],[3,"10"],[4,"100"],[5,"1000"]]},{"t":"plot","o":[80,255],"sx":8,"sy":45,"pts":[[2,4.49822],[2.5,4.4487144],[3,4.399406],[3.5,4.3502935],[4,4.3013757],[4.5,4.2526516],[5,4.20412],[5.5,4.1557797],[6,4.1076296],[6.5,4.0596685],[7,4.0118955],[7.5,3.9643093],[8,3.9169089],[8.5,3.8696932],[9,3.8226611],[9.5,3.7758115],[10,3.7291434],[10.5,3.6826558],[11,3.6363475],[11.5,3.5902176],[12,3.544265],[12.5,3.4984887],[13,3.4528877],[13.5,3.407461],[14,3.3622075],[14.5,3.3171264],[15,3.2722165],[15.5,3.2274771],[16,3.1829069],[16.5,3.1385052],[17,3.094271],[17.5,3.0502032],[18,3.0063011],[18.5,2.9625635],[19,2.9189897],[19.5,2.8755787],[20,2.8323296],[20.5,2.7892415],[21,2.7463135],[21.5,2.7035446],[22,2.6609341],[22.5,2.618481],[23,2.5761845],[23.5,2.5340437],[24,2.4920577],[24.5,2.4502258],[25,2.4085469],[25.5,2.3670204],[26,2.3256454],[26.5,2.284421],[27,2.2433464],[27.5,2.2024208],[28,2.1616434],[28.5,2.1210135],[29,2.0805301],[29.5,2.0401925],[30,2],[30.5,1.9599517],[31,1.9200469],[31.5,1.8802847],[32,1.8406645],[32.5,1.8011855],[33,1.7618469]],"c":"force2","w":2.2,"dash":true},{"t":"circle","p":[320,165,5],"c":"force2"},{"t":"circle","p":[200,106.5,5],"c":"force2"},{"t":"circle","p":[120,65.8,5],"c":"force2"},{"t":"rect","p":[475,222.1,10,10],"c":"force","r":1},{"t":"rect","p":[195,87.9,10,10],"c":"force","r":1},{"t":"rect","p":[155,83.5,10,10],"c":"force","r":1},{"t":"text","p":[264,99.8],"s":"Siberian permafrost","c":"force2","size":11,"a":"start"},{"t":"text","p":[160,76.5],"s":"Planococcus halocryophilus","c":"force","size":11,"a":"start"},{"t":"text","p":[480,247.1],"s":"1 hour at 25 °C","c":"force","size":10}]}
---
Doubling time as a function of temperature, on a logarithmic scale. Circles: bacterial community of the Siberian permafrost (Rivkina and co-workers, 2000), with the Arrhenius line that joins them. Squares: *Planococcus halocryophilus* (Mykytczuk and co-workers, 2013). Between $5$ and $-20$ °C the doubling time grows by a factor of $160$.
:::

The dependence on temperature follows to a good approximation the Arrhenius law of chemical reactions, discussed in the chapter [Temperature and activation](unit:chemistry-18): the growth rate is proportional to $\mathrm e^{-E_a/RT}$, where $E_a$ is an apparent activation energy, and the doubling time to its reciprocal.

::: esempio The activation energy of the permafrost
Between $5$ °C, that is, $278.15$ K, and $-20$ °C, that is, $253.15$ K, the doubling time goes from $1$ to $160$ days. From the Arrhenius law

$$\ln\frac{g_2}{g_1}=\frac{E_a}{R}\left(\frac1{T_2}-\frac1{T_1}\right),$$

with $\ln160\approx5.08$ and $1/T_2-1/T_1\approx3.55\cdot10^{-4}$ K$^{-1}$, we obtain $E_a\approx8.314\cdot5.08/3.55\cdot10^{-4}\approx119$ kJ/mol. With this value the doubling time predicted at $-10$ °C is about $19$ days, close to the $20$ measured.
:::

The effect of temperature is often expressed with the **coefficient** $Q_{10}$, the factor by which the rate grows for an increase of ten degrees. For many biological processes close to room temperature it is between $2$ and $3$. With an activation energy of $119$ kJ/mol, between $-5$ and $5$ °C it is almost $7$: close to zero, a few degrees decide between appreciable growth and standstill. The same number shows why a refrigerator preserves food. At $4$ °C many bacteria that divide in half an hour at $37$ °C take days, or stop altogether.

In 2004 Buford Price and Todd Sowers collected the metabolic rates measured in cold environments and distinguished three regimes, separated by several orders of magnitude: **growth**, in which cells divide; **maintenance**, in which they repair damage and preserve the gradients of their membranes without dividing; **survival**, in which metabolism is barely enough to repair the most serious damage to macromolecules. For planetary protection the distinction is decisive: surviving in the cold and dividing in the cold are very different abilities.

## Life in slow motion {#profonda}

Below the floor of the oceans, in sediments accumulated over millions of years, lives an important part of the microorganisms of the Earth. The cells are numerous, hundreds of millions per cubic centimetre close to the sea floor and still millions at depths of hundreds of metres, and the nutrient that sustains them is organic matter deposited from the surface over geological times and by now difficult to digest.

Measuring the growth of these communities is extremely difficult, and indirect methods are used. In 2012 Bente Lomstein and co-workers used the slow transformation of the amino acids of proteins from the L form to the D form, a sort of chemical clock, and estimated that the microbial biomass of deep sediments is renewed in times of **hundreds or thousands of years**; they also found that endospores are as abundant as active cells. In 2023 Tori Hoehler and co-workers estimated the metabolic power per unit mass of the different parts of the biosphere. On average the biosphere uses about $0.005$ watts per gram of carbon; marine primary producers reach $2.3$; deep marine sediments go down to about $0.00002$, a hundred thousand times less, with biomass turnover times of the order of a century.

::: storia Microbes a hundred million years old
In 2010 the drilling ship *JOIDES Resolution* collected sediments below the floor of the South Pacific, at the centre of the great ocean gyre where productivity is the lowest on the planet. The sediments, laid down between $13$ and $101.5$ million years ago, contain few cells and still some oxygen. In 2020 Yuki Morono and co-workers incubated samples of these sediments with substrates labelled with rare isotopes for a period of up to $557$ days, and observed that many of the aerobic cells present incorporated carbon and nitrogen and divided, even in the oldest samples. It is not possible to know whether those cells had stood still for a hundred million years or had been renewed extremely slowly: in both cases life has crossed geological times in an environment almost without energy.
:::

These results change the way of thinking about habitability. Even an environment with very little energy can host populations that grow with doubling times of centuries, that consume barely enough to repair damage and that can start dividing again when nutrients arrive. In the subsurface of Mars, in the oceans of Europa and Enceladus, life, if there is any, might live in this way, as is discussed in the chapters [Searching for life on Mars](unit:biology-27) and [Europa and the oceans under the ice](unit:biology-28).

## Growing on Mars? {#marte}

The surface of Mars is one of the most hostile environments in the Solar System. The average pressure is about $6$-$7$ millibars, less than $1\%$ of that of the Earth; the atmosphere is almost all carbon dioxide, without oxygen; the average temperature is about $-60$ °C; the ultraviolet radiation of the Sun reaches the ground unfiltered. In 2008 the Phoenix lander found in the soil $0.4$-$0.6\%$ by mass of **perchlorates**, oxidising salts that lower the freezing point of water and that, under ultraviolet light, become strongly bactericidal, as Jennifer Wadsworth and Charles Cockell showed in 2017.

Would a bacterium carried to Mars by a probe survive? And could it grow? The two questions are distinct. Many spores survive for a long time in vacuum and in the cold, as we saw in the chapter [Extremophiles](unit:biology-18), while growth requires all the conditions to be favourable at the same moment.

To answer, Andrew Schuerger, Wayne Nicholson and co-workers cultured bacteria in chambers that reproduce some Martian conditions. In 2013 they tested $26$ strains of $22$ species, including many bacteria common on space probes, on rich media at $7$ millibars, $0$ °C and in an atmosphere of carbon dioxide without oxygen. Each factor, on its own, reduced growth, and together they prevented it in almost all: only *Serratia liquefaciens* grew, a generalist bacterium of plants and fish, while the famously resistant *Deinococcus radiodurans* failed. In the same year Nicholson and co-workers isolated from the Siberian permafrost six strains of *Carnobacterium* able to grow in the same conditions, and showed that nine known species of the same genus managed it too. In 2020, however, the same *Serratia* did not manage to grow when the rich medium was replaced by four different simulants of Martian soil.

Other obstacles remain. At $0$ °C pure water evaporates rapidly in the extremely dry air of Mars, and at the real temperatures it freezes. **Brines** of perchlorates can form by absorbing vapour from the atmosphere; in 2020, however, Edgard Rivera-Valentín and co-workers calculated that stable brines, possible on about $40\%$ of the surface, exist only for $2\%$ of the year and at temperatures no higher than $-48$ °C, colder than any known limit of growth.

To regulate exploration, the Committee on Space Research (COSPAR) defines as **special regions** the areas of Mars in which an organism from the Earth could replicate. An international colloquium of 2007, whose results were published in 2010, set as thresholds a temperature above $-25$ °C, reached for at least a few hours a year, and a **water activity** above $0.5$; an international working group coordinated by NASA re-examined the values in 2014, and the present COSPAR policy has lowered the temperature threshold to $-28$ °C. The thresholds are deliberately wider than the observed limits, with a margin of prudence: the coldest cell division documented for a bacterium takes place at $-15$ °C, the driest around a water activity of $0.6$, reached by some fungi in sugary solutions and, according to extrapolations, by some halophilic prokaryotes (figure 6).

::: figura limiti
{"w":800,"h":285,"items":[{"t":"rect","p":[304,40,306,150],"c":"muted","r":0},{"t":"poly","pts":[[362.5,40],[610,40],[610,158.5],[362.5,158.5]],"close":true,"c":"force3","w":2},{"t":"axes","o":[70,250],"x":[680,"temperature, °C"],"y":[225,"water activity"],"sx":4.5,"sy":300,"xt":[[0,"−80"],[20,"−60"],[40,"−40"],[60,"−20"],[80,"0"],[100,"20"],[120,"40"]],"yt":[[0,"0.3"],[0.2,"0.5"],[0.4,"0.7"],[0.6,"0.9"],[0.7,"1.0"]]},{"t":"line","p":[214,250,214,40],"c":"force","w":2,"dash":true},{"t":"text","p":[205,49],"s":"stable brines","c":"force","size":11,"a":"end"},{"t":"text","p":[205,64],"s":"on Mars: ≤ −48 °C","c":"force","size":11,"a":"end"},{"t":"text","p":[313,177],"s":"COSPAR special regions","c":"muted","size":11,"a":"start"},{"t":"text","p":[371.5,100],"s":"documented reproduction","c":"force3","size":11,"a":"start"},{"t":"text","p":[371.5,115],"s":"down to −15 °C and 0.6","c":"force3","size":10,"a":"start"}]}
---
Temperature and water activity. The inner box indicates where the reproduction of organisms from the Earth is documented; the outer one the present thresholds of the COSPAR special regions, $-28$ °C and $0.5$, with a margin of prudence. The stable brines on the surface of Mars stay to the left of the $-48$ °C line, outside both.
:::

The candidate special regions are therefore in the subsurface, in ice that might melt locally, in caves, if there are any, or in areas heated by a lander. They are also the most interesting places in which to look for Martian life, as is discussed in the chapter [Panspermia and planetary protection](unit:biology-34).

## An experiment: yeast and temperature {#esperienza}

Brewer’s yeast, *Saccharomyces cerevisiae*, is a single-celled fungus that ferments sugars, producing carbon dioxide and ethanol, as we saw in the chapter [Respiration, fermentation and chemosynthesis](unit:biology-19). The bubbles of gas make a dough rise, and the rate at which the dough rises measures the activity of the cells. The experiment compares this activity at three temperatures.

::: metodo Three doughs, three temperatures
**Materials.** Flour, water, a teaspoon of sugar, a sachet of dried brewer’s yeast, three identical tall transparent glasses, a marker pen, a ruler, a kitchen thermometer, a refrigerator.

**Procedure.** Dissolve the yeast and the sugar in $150$ mL of lukewarm water, add about $200$ g of flour and mix until you obtain a thick, smooth batter. Divide the dough into three equal parts, pouring them into the three glasses up to the same height, and mark the initial level with the marker pen. One glass goes into the refrigerator, one stays at room temperature and one is put in a lukewarm place, for example near a radiator or in an oven that is off with only its light on; measure the temperature of each place. Every fifteen minutes, for two hours, measure the height of the dough in each glass.

**Analysis.** Draw the height as a function of time for the three temperatures. In which glass does the dough rise first? From the initial part of the curves estimate the rate of growth, in millimetres per minute, and, from the rates $v_1$ and $v_2$ at the two higher temperatures, separated by $\Delta T$ degrees, estimate $Q_{10}=(v_2/v_1)^{10/\Delta T}$. The dough measures the gas produced, and therefore the activity of the cells, more than their number: how could the growth of the yeast population be measured?
:::

A variant uses a plastic bottle with lukewarm water, sugar and yeast, closed with a balloon that inflates. In both cases the experiment shows that temperature controls the speed of life, and that the cold of the refrigerator slows it down without killing the cells: brought back to room temperature, the dough kept in the cold starts rising again.

## Common mistakes {#errori}

::: errore Confusing growth rate and doubling time
The specific rate $r$ is measured in the reciprocal of a time, and the doubling time is $g=\ln2/r$. A double rate halves the doubling time. Exchanging the two quantities leads to errors of orders of magnitude in predictions.
:::

::: errore Believing that exponential growth can last
Every real exponential growth stops, because resources are finite. The calculation for *E. coli*, which in two days would exceed the mass of the Earth, shows only the potential for growth; real populations soon pass to the stationary phase.
:::

::: errore Taking the colonies for all the cells
The plate count detects only the cells able to form colonies in that medium and in those conditions. In natural samples the cells under the microscope are a hundred to ten thousand times more numerous.
:::

::: errore Thinking that cold stops life
Many bacteria divide below zero, in the brine veins of ice and of the permafrost, with doubling times of weeks or months. Cold slows life down; the lower limit for single cells, between $-10$ and $-26$ °C, seems to be due to the vitrification of the cytoplasm.
:::

::: errore Confusing survival and growth
A spore can survive for years in vacuum, in the cold and under radiation without ever dividing. To colonise an environment growth is needed, which requires liquid water, temperature, energy and nutrients at the same moment. The experiments in simulated Martian conditions carefully distinguish the two cases.
:::

## Summary {#sintesi}

::: sintesi In short
- A population with a constant specific rate grows exponentially, $N=N_0\,\mathrm e^{rt}$; the doubling time is $g=\ln2/r$, and on a logarithmic scale the growth is a straight line.
- A batch culture goes through a lag phase, an exponential phase, a stationary phase and a death phase.
- Plate counts detect the culturable cells, often a small fraction of those present in nature.
- The logistic model, $\mathrm dN/\mathrm dt=rN(1-N/K)$, describes a growth that slows down until it reaches the carrying capacity $K$; the maximum velocity, $rK/4$, is reached at half of the capacity.
- The Monod equation links the growth rate to the concentration of the nutrient; in the chemostat the growth rate is fixed by the dilution rate.
- In the cold growth slows down according to the Arrhenius law; bacteria of the permafrost divide down to $-15$ °C with doubling times of weeks or months.
- In deep sediments the biomass is renewed over centuries or millennia, with a power per gram a hundred thousand times smaller than that of marine producers.
- On Mars the combination of low pressure, cold, absence of oxygen, perchlorates and radiation prevents the growth of almost all bacteria from the Earth; the special regions are the areas in which replication would be possible.
:::

## Glossary {#glossario}

- **Water activity**: ratio of the vapour pressure of the water of a solution to that of pure water at the same temperature; it measures how much water is available for life.
- **Carrying capacity**: maximum number of individuals that an environment can sustain.
- **Chemostat**: apparatus for continuous cultures in which fresh medium enters and the culture leaves at the same flow rate.
- **Exponential growth**: growth with a velocity proportional to the size of the population.
- **Logistic growth**: growth that slows down in proportion to the fraction of carrying capacity already occupied.
- **Lag phase**: initial phase of a culture in which the cells adapt to the new environment without dividing.
- **Stationary phase**: phase in which the number of cells stays constant because the nutrient has been exhausted or the environment has become unfavourable.
- **Psychrophile**: microorganism with an optimal growth temperature no higher than $15$ °C.
- **Special region**: area of Mars in which an organism from the Earth could replicate, according to the COSPAR thresholds.
- **Specific growth rate**: increase in the population per unit time and per individual.
- **Doubling time**: time in which a population in exponential growth doubles.
- **Colony-forming unit**: cell or group of cells that gives rise to a colony on a solid medium.

## Exercises {#esercizi}

::: esercizio A day of doublings [base]
A cell of *E. coli* divides every $20$ minutes. How many generations follow one another in $24$ hours, how many cells would be obtained and what would their mass be, at one picogram, that is, $10^{-12}$ g, per cell?
>>> soluzione
The generations are $24\cdot3=72$, the cells $2^{72}\approx4.7\cdot10^{21}$ and the mass $4.7\cdot10^{9}$ g, about $4700$ tonnes. The result shows the potential of exponential growth; in reality the nutrient runs out much earlier.
:::

::: esercizio From the doubling time to the rate [base]
Calculate the specific growth rate of a culture with a doubling time of $30$ minutes and of a permafrost community with a doubling time of $160$ days.
>>> soluzione
With $r=\ln2/g$ we obtain $0.693/0.5\ \text{h}\approx1.39$ per hour in the first case and $0.693/160\approx0.0043$ per day in the second. Expressed in the same unit, the two rates differ by a factor of $160\cdot48\approx7700$.
:::

::: esercizio A plate of colonies [base]
A sample of water is diluted down to $10^{-6}$; spreading $0.1$ mL of the last dilution, $150$ colonies grow. What is the concentration of colony-forming units in the sample?
>>> soluzione
$150/0.1=1500$ colonies per millilitre of the dilution, and so $1500\cdot10^6=1.5\cdot10^9$ CFU per millilitre of sample.
:::

::: esercizio Reading a semi-logarithmic graph [base]
In a culture the density goes from $10^3$ to $10^6$ cells per millilitre in $5$ hours along a straight line of the logarithmic graph. How many doublings have taken place and what is the doubling time?
>>> soluzione
The factor $1000$ corresponds to $\log_2 1000\approx9.97$ doublings, almost ten, because $2^{10}=1024$. The doubling time is $300/9.97\approx30$ minutes.
:::

::: esercizio The velocity at half of the capacity [base]
A population follows the logistic model with $r=0.3$ per unit time and $K=100$. Calculate the growth velocity for $N=10$, $N=50$ and $N=90$.
>>> soluzione
With $rN(1-N/K)$ we obtain $0.3\cdot10\cdot0.9=2.7$, $0.3\cdot50\cdot0.5=7.5$ and $0.3\cdot90\cdot0.1=2.7$ individuals per unit time. The velocity is greatest at half of the capacity and is equal at points symmetric about $K/2$.
:::

::: esercizio A year in the permafrost [base]
At $-20$ °C a permafrost community doubles in about $160$ days. By how much does it grow in a year, if conditions stay constant?
>>> soluzione
In $365$ days $365/160\approx2.3$ doublings take place, and the population is multiplied by $2^{2.28}\approx4.9$. In the same year a culture of *E. coli* in optimal conditions would complete more than twenty thousand doublings.
:::

::: esercizio When half is reached [medio]
With $K=100$ and $N_0=10$, calculate the time to reach half of the capacity for $r=0.1$, $0.3$ and $0.6$ per unit time. What is the relation between the three times?
>>> soluzione
With $t^*=\ln(K/N_0-1)/r=\ln9/r$ we obtain $22.0$, $7.3$ and $3.7$ units of time. The time is inversely proportional to $r$: with a rate six times larger the population reaches half six times earlier.
:::

::: esercizio The Monod equation [medio]
A bacterium has $\mu_\text{max}=0.8$ per hour and $K_s=2$ mg/L. Calculate the growth rate with $0.5$, $2$ and $20$ mg/L of nutrient, and the corresponding doubling times.
>>> soluzione
The rate is $0.8\cdot0.5/2.5=0.16$, $0.8\cdot2/4=0.40$ and $0.8\cdot20/22\approx0.73$ per hour; the doubling times are about $4.3$, $1.7$ and $0.95$ hours. Increasing the nutrient from $2$ to $20$ mg/L, tenfold, does not even double the rate, because we approach saturation.
:::

::: esercizio A chemostat [medio]
A chemostat with the same bacterium as in the previous exercise receives medium with $S_0=100$ mg/L of nutrient; the yield is $Y=0.5$. Find the concentration of nutrient and the biomass at equilibrium for $D=0.4$ per hour, and the dilution rate beyond which the culture is washed out.
>>> soluzione
$S^*=K_sD/(\mu_\text{max}-D)$, that is, $2\cdot0.4/0.4=2$ mg/L, and $X^*=0.5\cdot(100-2)=49$ mg/L. The culture is washed out for $D>0.8\cdot100/102\approx0.78$ per hour.
:::

::: esercizio Culturable and not [medio]
In a gram of soil the microscope count gives $2\cdot10^6$ cells and the plate count $4\cdot10^3$ CFU. What fraction of the cells is culturable? What can be concluded about the others?
>>> soluzione
The fraction is $4\cdot10^3/2\cdot10^6=0.002$, that is, $0.2\%$. The other cells may be dead, dormant, too slow to form visible colonies in the time of the experiment, or in need of conditions that the medium does not offer; the plate count, on its own, does not make it possible to distinguish these cases.
:::

::: esercizio A single spore [medio]
A single cell finds an environment in which it can divide with a doubling time of $160$ days. How much time is needed to reach a billion cells? And with a doubling time of $20$ minutes?
>>> soluzione
We need $\log_2 10^9\approx29.9$ doublings, that is, $29.9\cdot160\approx4800$ days, about $13$ years. With $20$ minutes, $29.9\cdot20\approx600$ minutes are enough, that is, $10$ hours. Even an extremely slow growth produces large populations on human timescales: this is why planetary protection is concerned with every environment in which growth is possible.
:::

::: esercizio Maintaining the exponential phase [medio]
To study cells in the exponential phase, a culture with a doubling time of $30$ minutes is diluted every three hours, bringing it back to the initial density. By what factor must it be diluted every time?
>>> soluzione
In three hours $180/30=6$ doublings take place, and the culture grows $2^6=64$ times. It must therefore be diluted by a factor of $64$, for example one millilitre of culture in $63$ of fresh medium.
:::

::: esercizio The maximum of logistic growth [avanzato]
Prove that the logistic growth velocity $rN(1-N/K)$ is greatest for $N=K/2$ and is $rK/4$. Then obtain, from the solution $N(t)$, the instant $t^*$ at which $N=K/2$.
>>> soluzione
The velocity is $f(N)=rN-rN^2/K$, with derivative $f'(N)=r-2rN/K$, zero for $N=K/2$; the second derivative $-2r/K$ is negative, so it is a maximum, and $f(K/2)=rK/4$. Setting $N=K/2$ in the solution we have $1+(K/N_0-1)\,\mathrm e^{-rt^*}=2$, that is, $\mathrm e^{-rt^*}=1/(K/N_0-1)$ and $t^*=\ln(K/N_0-1)/r$.
:::

::: esercizio Estimating the rate from three measurements [avanzato]
A population with known carrying capacity $K=100$ is $10$, $33.2$ and $69.1$ at the instants $0$, $5$ and $10$. Using the quantity $y=\ln[(K-N)/N]$, which in the logistic model decreases linearly in time with slope $-r$, estimate $r$.
>>> soluzione
From the logistic solution $(K-N)/N=(K/N_0-1)\,\mathrm e^{-rt}$, so $y=\ln(K/N_0-1)-rt$. The three values of $y$ are $\ln9\approx2.197$, $\ln(66.8/33.2)\approx0.699$ and $\ln(30.9/69.1)\approx-0.805$. The slopes between successive points are $-0.300$ and $-0.301$, and so $r\approx0.30$ per unit time. The three aligned points confirm that the model describes the data well.
:::

::: esercizio Arrhenius in the permafrost [avanzato]
A permafrost community doubles in $1$ day at $5$ °C and in $160$ days at $-20$ °C. Calculate the apparent activation energy, predict the doubling time at $-10$ °C and calculate $Q_{10}$ between $-5$ and $5$ °C.
>>> soluzione
With $\ln160\approx5.075$ and $1/253.15-1/278.15\approx3.55\cdot10^{-4}$ K$^{-1}$ we find

$$E_a=\frac{8.314\cdot5.075}{3.55\cdot10^{-4}}\ \frac{\mathrm J}{\mathrm{mol}}\approx119\ \frac{\mathrm{kJ}}{\mathrm{mol}}.$$

At $-10$ °C, that is, $263.15$ K, the difference of the reciprocals of the temperatures is $\Delta=1/263.15-1/278.15$, about $2.05\cdot10^{-4}$ K$^{-1}$, and the predicted doubling time is $g=\mathrm e^{E_a\Delta/R}$ days, about $18.7$, close to the $20$ measured. Between $268.15$ and $278.15$ K the difference of the reciprocals is about $1.34\cdot10^{-4}$ K$^{-1}$, and $Q_{10}=\mathrm e^{E_a\Delta/R}\approx6.8$, more than twice the typical values close to room temperature.
:::

::: esercizio Martian brines [avanzato]
Suppose that a bacterium can divide on Mars only when a brine is liquid, for $2\%$ of a Martian year of $687$ Earth days, with a doubling time of $20$ days. How many Earth years would be needed to go from one cell to a million? Compare the assumption with the temperatures calculated for Martian brines.
>>> soluzione
Every Martian year offers $0.02\cdot687\approx13.7$ days of growth, that is, $13.7/20\approx0.69$ doublings. For a million cells $\log_2 10^6\approx19.9$ doublings are needed, that is, about $29$ Martian years, almost $55$ Earth years. The assumption is very optimistic, however: the stable brines calculated do not exceed $-48$ °C, a temperature at which no known organism divides, and the doubling time would be infinite.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main references are A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, §9.4-9.5 (classification of extremophiles and psychrophiles in relation to Mars), and J. R. Morris, D. L. Hartl, A. H. Knoll and co-workers, *Biology: How Life Works*, 2nd edition, Macmillan, 2016, §46.1-46.2 (properties of populations, exponential and logistic growth). Shaw attributes to Antarctic psychrophiles a growth at $-20$ °C with a doubling time of $180$ days: the measurements to which the figure seems to refer concern the Siberian permafrost and give about $160$ days, obtained from the incorporation of acetate into lipids. Morris compares the grains of the chessboard to about a million times the stars of the Milky Way: with a hundred to four hundred billion stars the ratio is between fifty and two hundred million. Data and experiments come from the following primary sources.

1. J. Monod, *Annual Review of Microbiology* 3, 371 (1949): the phases of bacterial growth; J. Monod, *Annales de l’Institut Pasteur* 79, 390 (1950), and A. Novick, L. Szilard, *Science* 112, 715 (1950): the chemostat.
2. R. G. Eagon, *Journal of Bacteriology* 83, 736 (1962): a marine bacterium with a generation time of less than ten minutes.
3. J. T. Staley, A. Konopka, *Annual Review of Microbiology* 39, 321 (1985): the great plate count anomaly.
4. P.-F. Verhulst, *Correspondance mathématique et physique* 10, 113 (1838): the logistic model; G. F. Gause, *The Struggle for Existence*, Williams & Wilkins (1934); R. M. May, *Nature* 261, 459 (1976): complex dynamics in simple models.
5. R. Y. Morita, *Bacteriological Reviews* 39, 144 (1975): psychrophilic bacteria.
6. E. M. Rivkina and co-workers, *Applied and Environmental Microbiology* 66, 3230 (2000): the activity of permafrost bacteria below zero.
7. N. C. S. Mykytczuk and co-workers, *The ISME Journal* 7, 1211 (2013): *Planococcus halocryophilus* and growth at $-15$ °C.
8. A. Clarke and co-workers, *PLoS ONE* 8, e66207 (2013): cell vitrification and the lower limit of temperature.
9. P. B. Price, T. Sowers, *PNAS* 101, 4631 (2004): growth, maintenance and survival as a function of temperature.
10. B. A. Lomstein and co-workers, *Nature* 484, 101 (2012): turnover times in deep sediments; T. M. Hoehler, B. B. Jørgensen, *Nature Reviews Microbiology* 11, 83 (2013): life with minimal energy; T. M. Hoehler and co-workers, *PNAS* 120, e2303764120 (2023): the metabolic power of the biosphere.
11. Y. Morono and co-workers, *Nature Communications* 11, 3626 (2020): aerobic microorganisms in sediments $101.5$ million years old.
12. M. H. Hecht and co-workers, *Science* 325, 64 (2009): the perchlorates in the soil of Phoenix; J. Wadsworth, C. S. Cockell, *Scientific Reports* 7, 4662 (2017): perchlorates and ultraviolet light.
13. A. C. Schuerger and co-workers, *Astrobiology* 13, 115 (2013), and *Life* 10, 77 (2020); W. L. Nicholson and co-workers, *PNAS* 110, 666 (2013): bacterial growth in simulated Martian conditions.
14. E. G. Rivera-Valentín and co-workers, *Nature Astronomy* 4, 756 (2020): stable brines on Mars.
15. G. Kminek and co-workers, *Advances in Space Research* 46, 811 (2010): the COSPAR colloquium on special regions; J. D. Rummel and co-workers, *Astrobiology* 14, 887 (2014): the revision of the special regions; A. Stevenson and co-workers, *The ISME Journal* 9, 1333 (2015): the limit of water activity for the three domains.
