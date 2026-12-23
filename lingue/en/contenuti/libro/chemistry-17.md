---
unit: chemistry-17
titolo: Reaction rate
sottotitolo: Measuring the rate, collision theory, rate law, orders and half-life
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §20-1–20-7, 20-8
---

## Before you start {#apertura}

A match burns in a second, a nail rusts in months, a marble statue wears away in acid rain over centuries. All these are chemical reactions, and all of them release energy; yet they proceed at very different rates. Thermochemistry says how much energy a reaction releases, and the chapter [Chemical equilibrium](unit:chemistry-19) will say how far it goes. Neither of them says how long it takes.

**Chemical kinetics** studies how fast a reaction takes place and what this depends on. It is one of the parts of chemistry with the most direct applications: it decides how long a food or a drug keeps, the dosage of a medicine, the size of an industrial reactor, the safety of a store of flammable substances, the rate at which a pollutant disappears from the air. This chapter defines and measures the rate of reaction, explains its origin with the model of collisions between molecules, and introduces the rate law and the integrated laws that make it possible to predict how concentrations change in time. The effect of temperature and of catalysts will be the topic of the next chapter, [Temperature and activation](unit:chemistry-18).

::: obiettivi
- define the rate of a reaction and link the rates referred to different reactants and products;
- distinguish average rate and instantaneous rate, and describe some methods of measurement;
- explain with the collision model why the rate depends on the concentrations, the energy and the orientation of the molecules;
- write a rate law and derive the orders of reaction with the method of initial rates;
- use the integrated laws of order zero, one and two, and recognise the order from graphs of the data;
- calculate and interpret the half-life.
:::

The chapter uses the molar concentrations of the chapter [Solutions and concentration](unit:chemistry-12) and the frequency of collisions between molecules estimated in the chapter [Gases and the gaseous state](unit:chemistry-10). Exponential functions and natural logarithms, which appear in the integrated laws, are used here as tools for calculation.

## The rate of a reaction {#velocita}

The **rate of reaction** measures how quickly the concentration of a reactant or a product changes. For a reactant A, whose concentration decreases, we define the **average rate** in an interval of time $\Delta t$ as

$$v=-\frac{\Delta[\mathrm A]}{\Delta t},$$

in $\mathrm{mol/(L\,s)}$. The minus sign makes the rate positive, because the concentration of the reactant decreases and $\Delta[\mathrm A]$ is negative; for a product, whose concentration grows, the minus sign is not needed.

The concentrations of the different substances change at different rates, linked by the stoichiometric coefficients. In the decomposition of dinitrogen pentoxide,

$$2\,\mathrm{N_2O_5(g)}\longrightarrow4\,\mathrm{NO_2(g)}+\mathrm{O_2(g)},$$

for each mole of oxygen that forms two moles of pentoxide disappear and four of dioxide form: nitrogen dioxide appears at a rate four times that of oxygen. To have a single rate for the reaction we divide each change by its own coefficient:

$$v=-\frac12\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t}=\frac14\frac{\Delta[\mathrm{NO_2}]}{\Delta t}=\frac{\Delta[\mathrm{O_2}]}{\Delta t}.$$

## Average rate and instantaneous rate {#istantanea}

The rate of almost all reactions decreases as the reactants are consumed. The graph of the concentration of a reactant as a function of time is therefore a curve, steep at the beginning and flatter and flatter. The average rate over an interval is the slope of the straight line joining two points of the curve, with its sign changed; the **instantaneous rate** at a given moment is the slope of the line tangent to the curve at that point, the limit of the average rate for shorter and shorter intervals:

$$v=-\frac{\mathrm d[\mathrm A]}{\mathrm dt}.$$

::: figura tangente
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":2.6,"sy":190,"xt":[[50,"50"],[100,"100"],[150,"150"]],"yt":[[0.25,"0.25"],[0.5,"0.50"],[0.75,"0.75"],[1,"1.00"]]},{"t":"text","p":[40,30],"s":"[A] (mol/L)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"time (s)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":2.6,"sy":190,"pts":[[0,1],[2,0.9762857],[4,0.9531338],[6,0.9305309],[8,0.908464],[10,0.8869204],[12,0.8658877],[14,0.8453538],[16,0.8253069],[18,0.8057353],[20,0.7866279],[22,0.7679735],[24,0.7497616],[26,0.7319815],[28,0.7146231],[30,0.6976763],[32,0.6811314],[34,0.6649789],[36,0.6492094],[38,0.6338138],[40,0.6187834],[42,0.6041094],[44,0.5897834],[46,0.5757971],[48,0.5621424],[50,0.5488116],[52,0.535797],[54,0.5230909],[56,0.5106862],[58,0.4985756],[60,0.4867523],[62,0.4752093],[64,0.46394],[66,0.452938],[68,0.4421969],[70,0.4317105],[72,0.4214728],[74,0.4114779],[76,0.40172],[78,0.3921935],[80,0.3828929],[82,0.3738129],[84,0.3649481],[86,0.3562937],[88,0.3478444],[90,0.3395955],[92,0.3315423],[94,0.32368],[96,0.3160041],[98,0.3085103],[100,0.3011942],[102,0.2940516],[104,0.2870784],[106,0.2802705],[108,0.2736241],[110,0.2671353],[112,0.2608004],[114,0.2546157],[116,0.2485777],[118,0.2426828],[120,0.2369278],[122,0.2313092],[124,0.2258239],[126,0.2204686],[128,0.2152403],[130,0.2101361],[132,0.2051528],[134,0.2002878],[136,0.1955381],[138,0.1909011],[140,0.186374],[142,0.1819542],[144,0.1776393],[146,0.1734267],[148,0.1693141],[150,0.1652989],[152,0.1613789],[154,0.157552],[156,0.1538157],[158,0.1501681],[160,0.146607],[162,0.1431303],[164,0.139736],[166,0.1364223],[168,0.1331871],[170,0.1300287],[172,0.1269452],[174,0.1239348],[176,0.1209957],[178,0.1181264],[180,0.1153251],[182,0.1125903],[184,0.1099203],[186,0.1073136],[188,0.1047687],[190,0.1022842]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":2.6,"sy":190,"pts":[[0,1],[55,0.34]],"c":"force4","w":1.8,"dash":true},{"t":"text","p":[227,201.4],"s":"tangent at t = 0","c":"force4","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":2.6,"sy":190,"pts":[[50,0.4819107],[160,0.0843344]],"c":"force4","w":1.8,"dash":true},{"t":"circle","p":[340,192.8,4],"c":"force4"},{"t":"text","p":[492,250],"s":"tangent at t = 100 s","c":"force4","size":11,"a":"end"},{"t":"plot","o":[80,250],"sx":2.6,"sy":190,"pts":[[20,0.7866279],[80,0.3828929]],"c":"force3","w":2.2},{"t":"circle","p":[132,100.5,4],"c":"force3"},{"t":"circle","p":[288,177.3,4],"c":"force3"},{"t":"text","p":[144,92.5],"s":"secant between 20 and 80 s: average rate","c":"force3","size":11,"a":"start"}]}
---
Concentration of a reactant as a function of time. The slope of the secant gives the average rate between $20$ and $80\un{s}$; the slopes of the tangents give the instantaneous rates at the beginning, the **initial rate**, and after $100\un{s}$, much smaller.
:::

The initial rate, measured when a small fraction of the reactants has been consumed, has a practical advantage: it corresponds to known concentrations, the starting ones, and is free from the influence of the products that accumulate and that in some reactions slow down or speed up the process.

## How the rate is measured {#misure}

To measure a rate we must follow in time the concentration of at least one substance, without disturbing the reaction. The methods depend on the properties of the substances involved.

- **Absorption of light.** If a substance is coloured, or absorbs in the ultraviolet, the amount of light that crosses the solution depends on its concentration; a spectrophotometer follows it continuously. This is the most widespread method.
- **Pressure or volume.** In reactions between gases in which the number of moles changes, the pressure at constant volume follows the progress of the reaction; in reactions that release a gas from a solution, we measure the volume of gas collected.
- **Electrical conductivity.** If the reaction forms or consumes ions, the conductivity of the solution changes with the extent of reaction.
- **Sampling.** For slow reactions samples are taken at regular intervals, the reaction is stopped by cooling or diluting them, and their composition is analysed, for example by titration or by chromatography.

The fastest reactions require special methods. In stopped-flow devices two solutions are mixed in a thousandth of a second and the mixture is observed with a spectrophotometer. With flash photolysis, developed in the 1950s by Ronald Norrish and George Porter, a very intense pulse of light starts the reaction, which is followed with a second pulse: the method won them, with Manfred Eigen, the Nobel Prize in Chemistry for 1967. In the 1980s Ahmed Zewail used laser pulses of a few femtoseconds, $10^{-15}\un{s}$, to observe the bonds that break and form during a single reaction, and received the Nobel Prize in 1999.

## What the rate depends on {#fattori}

Everyday and laboratory experience indicates five main factors.

- **The nature of the reactants.** Sodium reacts violently with water, iron rusts slowly; reactions between ions in solution, such as precipitations and neutralisations, are usually instantaneous, those that require strong covalent bonds to be broken can be extremely slow.
- **The concentrations.** A glowing splint of wood burns slowly in air and bursts into flame in pure oxygen, where the concentration of oxygen is almost five times greater.
- **The temperature.** Food keeps longer in the refrigerator; many reactions speed up two or three times for every ten degrees more.
- **The surface of contact.** When one of the reactants is a solid, the reaction takes place on its surface. A block of wood burns slowly, sawdust suspended in air can explode.
- **Catalysts.** Some substances speed up a reaction without being consumed: enzymes in living things, metals in catalytic converters.

The collision model, described in the next section, explains all these effects with a single idea.

## Collision theory {#urti}

For two molecules to react, they must meet. The **collision model** starts from this observation and adds two conditions: the collision must have sufficient energy and a suitable orientation.

The frequency of collisions in a gas is enormous. In the chapter on gases we estimated that a nitrogen molecule, at room temperature and at a pressure of one bar, undergoes about seven billion collisions per second. If every collision between reactant molecules led to the reaction, reactions between gases would be complete in billionths of a second. Most reactions are instead much slower: only a tiny fraction of the collisions is **effective**.

The first condition concerns energy. To rearrange their bonds the molecules must collide with an energy at least equal to a minimum value, the **activation energy**; weaker collisions merely make the molecules bounce. The fraction of molecules with sufficient energy grows rapidly with temperature, and this is why reactions speed up on heating, as we shall see in the next chapter.

The second condition concerns geometry. Even an energetic collision is ineffective if the molecules meet on the wrong side.

::: figura urti
{"w":640,"h":300,"items":[{"t":"circle","p":[80,70,16],"c":"body"},{"t":"text","p":[80,74.5],"s":"A","c":"ax","size":13},{"t":"circle","p":[108,70,16],"c":"body"},{"t":"text","p":[108,74.5],"s":"B","c":"force2","size":13},{"t":"arrow","p":[220,70,150,70],"c":"muted","w":2,"head":8},{"t":"circle","p":[240,70,16],"c":"body"},{"t":"text","p":[240,74.5],"s":"C","c":"force3","size":13},{"t":"arrow","p":[290,70,350,70],"c":"force3","w":2.4,"head":9},{"t":"circle","p":[400,70,16],"c":"body"},{"t":"text","p":[400,74.5],"s":"A","c":"ax","size":13},{"t":"circle","p":[480,70,16],"c":"body"},{"t":"text","p":[480,74.5],"s":"B","c":"force2","size":13},{"t":"circle","p":[508,70,16],"c":"body"},{"t":"text","p":[508,74.5],"s":"C","c":"force3","size":13},{"t":"text","p":[330,110],"s":"collision with the right orientation: B–C forms","c":"force3","size":12},{"t":"circle","p":[80,180,16],"c":"body"},{"t":"text","p":[80,184.5],"s":"A","c":"ax","size":13},{"t":"circle","p":[108,180,16],"c":"body"},{"t":"text","p":[108,184.5],"s":"B","c":"force2","size":13},{"t":"arrow","p":[36,248,52,200],"c":"muted","w":2,"head":8},{"t":"circle","p":[30,256,16],"c":"body"},{"t":"text","p":[30,260.5],"s":"C","c":"force3","size":13},{"t":"arrow","p":[290,200,350,200],"c":"force4","w":2.4,"head":9},{"t":"circle","p":[410,180,16],"c":"body"},{"t":"text","p":[410,184.5],"s":"A","c":"ax","size":13},{"t":"circle","p":[438,180,16],"c":"body"},{"t":"text","p":[438,184.5],"s":"B","c":"force2","size":13},{"t":"circle","p":[520,230,16],"c":"body"},{"t":"text","p":[520,234.5],"s":"C","c":"force3","size":13},{"t":"text","p":[330,286],"s":"C strikes on the side of A: the molecules bounce","c":"force4","size":12}]}
---
In the reaction $\mathrm{A{-}B}+\mathrm C\to\mathrm A+\mathrm{B{-}C}$ the collision is effective only if C strikes the molecule on the side of B, where the new bond must form; a collision on the side of A, even an energetic one, leaves the molecules as they were.
:::

The model explains the factors listed above in a natural way. Doubling the concentration of a reactant doubles the frequency of its collisions with the other; increasing the surface of a solid increases the number of molecules exposed to collisions; heating increases both the frequency of collisions and, much more, the fraction of collisions that are energetic enough. A catalyst offers the reaction a different path, with a smaller activation energy.

::: approfondimento How many collisions are effective
For a reaction between two gases at room temperature, if every collision were effective, the rate constant, which we shall define shortly, would be about $10^{11}\un{L/(mol\,s)}$. The constants measured for reactions between stable molecules are often millions or billions of times smaller. The ratio between the measured constant and that of the collisions is the fraction of effective collisions, and for many reactions it is of the order of one billionth or less. The few reactions that approach the collision limit are those between radicals or between atoms, which need break no bonds to react, and those between ions of opposite charge in solution, which attract each other at a distance.
:::

## The rate law {#legge}

For many reactions the rate, at constant temperature, is proportional to the product of the concentrations of the reactants, each raised to a power. For a reaction $a\,\mathrm A+b\,\mathrm B\to\text{products}$ the **rate law**, or rate equation, is written

::: legge Rate law
$$v=k\,[\mathrm A]^m\,[\mathrm B]^n,$$
where $k$ is the **rate constant**, which depends on the reaction and on the temperature, and the exponents $m$ and $n$ are the **orders of reaction** with respect to A and to B. Their sum, $m+n$, is the **overall order**.
:::

The orders are small numbers, usually $0$, $1$ or $2$, sometimes fractional, and must be **determined experimentally**: in general they do not coincide with the coefficients of the balanced equation. The reaction between gaseous hydrogen and iodine, $\mathrm H_2+\mathrm I_2\to2\,\mathrm{HI}$, has the rate law $v=k[\mathrm H_2][\mathrm{I_2}]$; that between hydrogen and bromine, $\mathrm H_2+\mathrm{Br_2}\to2\,\mathrm{HBr}$, which has the same form, has at the beginning the rate law $v=k[\mathrm H_2][\mathrm{Br_2}]^{1/2}$, as Max Bodenstein and Samuel Lind found in 1906. The difference comes from the way in which the reaction really takes place, through a sequence of elementary steps, its **mechanism**, which balanced equations do not show.

The units of the rate constant depend on the overall order, because the rate always has the units $\mathrm{mol/(L\,s)}$: for order zero $k$ is measured in $\mathrm{mol/(L\,s)}$, for the first order in $\mathrm s^{-1}$, for the second in $\mathrm{L/(mol\,s)}$, for the third in $\mathrm{L^2/(mol^2\,s)}$. The units of a rate constant therefore reveal the order of the reaction.

## The method of initial rates {#iniziali}

The most direct way of finding the orders is to measure the initial rate in several experiments, changing the initial concentration of one reactant at a time. The ratio between two rates depends only on the ratio between the concentrations of the reactant that was varied, raised to its order.

::: esempio Finding the orders
For the reaction $2\,\mathrm A+\mathrm B\to\text{products}$ the following initial rates, which are illustrative data, are measured at constant temperature.

| experiment | $[\mathrm A]_0$ (M) | $[\mathrm B]_0$ (M) | $v_0$ (M/s) |
|---|---|---|---|
| 1 | $0.10$ | $0.10$ | $2.0\times10^{-4}$ |
| 2 | $0.20$ | $0.10$ | $8.0\times10^{-4}$ |
| 3 | $0.10$ | $0.20$ | $4.0\times10^{-4}$ |

Derive the rate law and the rate constant.

Between experiments 1 and 2 $[\mathrm A]_0$ doubles and the rate becomes four times greater: $2^m=4$, so $m=2$. Between 1 and 3 $[\mathrm B]_0$ doubles and the rate doubles: $n=1$. The rate law is $v=k[\mathrm A]^2[\mathrm B]$, of the third order overall. From experiment 1 we obtain $k=v_0/([\mathrm A]_0^2[\mathrm B]_0)$, that is, $0.20\un{L^2/(mol^2\,s)}$, and the other experiments give the same value. The reaction between nitrogen monoxide and oxygen, $2\,\mathrm{NO}+\mathrm O_2\to2\,\mathrm{NO_2}$, which colours the polluted air of cities brown, has a rate law of precisely this form.
:::

## Zero-order reactions {#ordine-zero}

In **zero-order** reactions the rate is independent of the concentration of the reactant, $v=k$. The concentration decreases linearly in time,

$$[\mathrm A]=[\mathrm A]_0-kt,$$

until the reactant runs out. Zero-order reactions are almost always reactions in which the step that limits the rate concerns something other than the reactant in solution, such as a reaction on a fully occupied catalytic surface, or a reaction catalysed by an enzyme saturated with substrate, which works at its maximum rate whatever the amount of substrate available.

The best-known example is the elimination of ethyl alcohol from the body. The liver enzyme that oxidises it is already saturated at low concentrations of alcohol, and the concentration of alcohol in the blood decreases by an almost constant amount every hour, on average about $0.15\un{g/L}$, with considerable differences from person to person.

::: figura ordine-zero
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[205,""],"sx":80,"sy":220,"xt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]],"yt":[[0.2,"0.2"],[0.4,"0.4"],[0.6,"0.6"],[0.8,"0.8"]]},{"t":"text","p":[40,30],"s":"alcohol in the blood (g/L)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"time (h)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":80,"sy":220,"pts":[[0,0.8],[5.33333,0]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":80,"sy":220,"pts":[[0,0.5],[6.3,0.5]],"c":"force4","w":1.4,"dash":true},{"t":"text","p":[582,132],"s":"0.5 g/L","c":"force4","size":11,"a":"end"},{"t":"circle","p":[240,140,5],"c":"force4"},{"t":"text","p":[248,156],"s":"after 2 hours","c":"ax","size":11,"a":"start"},{"t":"text","p":[372,183.5],"s":"slope −0.15 g/L per hour","c":"muted","size":11,"a":"start"}]}
---
Typical trend of the concentration of alcohol in the blood after absorption, with a constant rate of elimination of $0.15\un{g/L}$ per hour. Starting from $0.8\un{g/L}$ it takes about two hours to fall below $0.5\un{g/L}$, the limit for driving in Italy for most drivers, and more than five hours to eliminate all the alcohol.
:::

Drinking plenty of water, having a coffee or taking a cold shower do not speed up the elimination, which depends on the amount of enzyme available: this is the practical consequence of zero-order kinetics.

## First-order reactions {#primo-ordine}

In **first-order** reactions the rate is proportional to the concentration of a single reactant: $v=-\mathrm d[\mathrm A]/\mathrm dt=k[\mathrm A]$. At every instant the same fraction of the remaining reactant is transformed, and the concentration decreases exponentially:

::: legge Integrated law of the first order
$$[\mathrm A]=[\mathrm A]_0\,e^{-kt},\qquad\ln[\mathrm A]=\ln[\mathrm A]_0-kt.$$
:::

The second form shows that the logarithm of the concentration decreases linearly in time: plotting $\ln[\mathrm A]$ as a function of $t$ we obtain a straight line of slope $-k$. This is the simplest way of recognising a first-order reaction and of measuring its constant.

::: figura logaritmo
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":1.5,"sy":180,"xt":[[100,"100"],[200,"200"],[300,"300"]],"yt":[[0.25,"−0.75"],[0.5,"−0.50"],[0.75,"−0.25"],[1,"0.00"]]},{"t":"text","p":[40,30],"s":"ln [A]","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"time (s)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":1.5,"sy":180,"pts":[[0,1],[330,0.01]],"c":"force2","w":2.4},{"t":"circle","p":[80,70,5],"c":"force2"},{"t":"circle","p":[230,124,5],"c":"force2"},{"t":"circle","p":[380,178,5],"c":"force2"},{"t":"circle","p":[530,232,5],"c":"force2"},{"t":"text","p":[390,166],"s":"slope −k","c":"force2","size":12,"a":"start"}]}
---
Logarithm of the concentration of a reactant as a function of time for a first-order reaction with $k=3.0\times10^{-3}\un{s^{-1}}$. The points lie on a straight line of slope $-k$.
:::

The **half-life**, $t_{1/2}$, is the time needed for the concentration to fall to half. Setting $[\mathrm A]=[\mathrm A]_0/2$ in the integrated law we obtain

$$t_{1/2}=\frac{\ln2}{k}\simeq\frac{0.693}k.$$

For a first-order reaction the half-life is independent of the initial concentration. After one half-life half of the reactant is left, after two a quarter, after three an eighth, after ten about a thousandth. The decay of radioactive nuclei follows this law exactly, and this is why radioisotopes are characterised by their half-life.

::: figura dimezzamento
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[520,""],"y":[210,""],"sx":12.5,"sy":2,"xt":[[8,"8"],[16,"16"],[24,"24"],[32,"32"],[40,"40"]],"yt":[[25,"25"],[50,"50"],[75,"75"],[100,"100"]]},{"t":"text","p":[40,30],"s":"residual activity (%)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"time (days)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":12.5,"sy":2,"pts":[[0,100],[0.25,97.8624923],[0.5,95.770674],[0.75,93.7235685],[1,91.72022],[1.25,89.7596933],[1.5,87.8410729],[1.75,85.9634632],[2,84.1259876],[2.25,82.3277881],[2.5,80.5680253],[2.75,78.8458776],[3,77.1605409],[3.25,75.5112284],[3.5,73.8971701],[3.75,72.3176124],[4,70.7718179],[4.25,69.2590648],[4.5,67.778647],[4.75,66.3298732],[5,64.9120671],[5.25,63.5245666],[5.5,62.1667242],[5.75,60.8379056],[6,59.5374907],[6.25,58.2648723],[6.5,57.0194562],[6.75,55.8006609],[7,54.6079175],[7.25,53.4406691],[7.5,52.2983706],[7.75,51.180489],[8,50.0865021],[8.25,49.0158992],[8.5,47.9681806],[8.75,46.9428571],[9,45.9394499],[9.25,44.9574906],[9.5,43.9965208],[9.75,43.0560918],[10,42.1357645],[10.25,41.2351093],[10.5,40.3537057],[10.75,39.4911421],[11,38.6470159],[11.25,37.820933],[11.5,37.0125076],[11.75,36.2213624],[12,35.447128],[12.25,34.6894429],[12.5,33.9479534],[12.75,33.2223133],[13,32.5121838],[13.25,31.8172334],[13.5,31.1371376],[13.75,30.4715789],[14,29.8202465],[14.25,29.1828365],[14.5,28.5590511],[14.75,27.9485992],[15,27.3511957],[15.25,26.7665618],[15.5,26.1944245],[15.75,25.6345167],[16,25.0865769],[16.25,24.5503494],[16.5,24.0255838],[16.75,23.5120351],[17,23.0094635],[17.25,22.5176345],[17.5,22.0363183],[17.75,21.5652903],[18,21.1043306],[18.25,20.6532239],[18.5,20.2117596],[18.75,19.7797317],[19,19.3569384],[19.25,18.9431824],[19.5,18.5382704],[19.75,18.1420134],[20,17.7542265],[20.25,17.3747286],[20.5,17.0033424],[20.75,16.6398946],[21,16.2842156],[21.25,15.9361393],[21.5,15.5955031],[21.75,15.262148],[22,14.9359184],[22.25,14.616662],[22.5,14.3042297],[22.75,13.9984757],[23,13.6992572],[23.25,13.4064345],[23.5,13.119871],[23.75,12.8394327],[24,12.5649889],[24.25,12.2964113],[24.5,12.0335745],[24.75,11.7763559],[25,11.5246354],[25.25,11.2782955],[25.5,11.037221],[25.75,10.8012996],[26,10.570421],[26.25,10.3444774],[26.5,10.1233634],[26.75,9.9069757],[27,9.6952134],[27.25,9.4879774],[27.5,9.2851712],[27.75,9.0866999],[28,8.892471],[28.25,8.7023938],[28.5,8.5163794],[28.75,8.3343412],[29,8.156194],[29.25,7.9818547],[29.5,7.811242],[29.75,7.6442761],[30,7.4808791],[30.25,7.3209747],[30.5,7.1644883],[30.75,7.0113468],[31,6.8614787],[31.25,6.7148141],[31.5,6.5712844],[31.75,6.4308227],[32,6.2933634],[32.25,6.1588423],[32.5,6.0271965],[32.75,5.8983648],[33,5.7722868],[33.25,5.6489037],[33.5,5.5281579],[33.75,5.4099931],[34,5.2943541],[34.25,5.1811869],[34.5,5.0704386],[34.75,4.9620576],[35,4.8559932],[35.25,4.752196],[35.5,4.6506175],[35.75,4.5512102],[36,4.4539277],[36.25,4.3587246],[36.5,4.2655566],[36.75,4.17438],[37,4.0851523],[37.25,3.9978318],[37.5,3.9123779],[37.75,3.8287505],[38,3.7469107],[38.25,3.6668201],[38.5,3.5884416],[38.75,3.5117384],[39,3.4366747],[39.25,3.3632155],[39.5,3.2913265],[39.75,3.2209742],[40,3.1521256],[40.25,3.0847487],[40.5,3.0188119],[40.75,2.9542846],[41,2.8911365]],"c":"force2","w":2.6},{"t":"plot","o":[80,250],"sx":12.5,"sy":2,"pts":[[8.02,0],[8.02,50]],"c":"muted","w":1.1,"dash":true},{"t":"plot","o":[80,250],"sx":12.5,"sy":2,"pts":[[0,50],[8.02,50]],"c":"muted","w":1.1,"dash":true},{"t":"circle","p":[180.2,150,4],"c":"force"},{"t":"text","p":[186.2,142],"s":"50%","c":"ax","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":12.5,"sy":2,"pts":[[16.04,0],[16.04,25]],"c":"muted","w":1.1,"dash":true},{"t":"plot","o":[80,250],"sx":12.5,"sy":2,"pts":[[0,25],[16.04,25]],"c":"muted","w":1.1,"dash":true},{"t":"circle","p":[280.5,200,4],"c":"force"},{"t":"text","p":[286.5,192],"s":"25%","c":"ax","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":12.5,"sy":2,"pts":[[24.06,0],[24.06,12.5]],"c":"muted","w":1.1,"dash":true},{"t":"plot","o":[80,250],"sx":12.5,"sy":2,"pts":[[0,12.5],[24.06,12.5]],"c":"muted","w":1.1,"dash":true},{"t":"circle","p":[380.8,225,4],"c":"force"},{"t":"text","p":[386.8,217],"s":"12.5%","c":"ax","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":12.5,"sy":2,"pts":[[32.08,0],[32.08,6.25]],"c":"muted","w":1.1,"dash":true},{"t":"plot","o":[80,250],"sx":12.5,"sy":2,"pts":[[0,6.25],[32.08,6.25]],"c":"muted","w":1.1,"dash":true},{"t":"circle","p":[481,237.5,4],"c":"force"},{"t":"text","p":[487,229.5],"s":"6.25%","c":"ax","size":11,"a":"start"},{"t":"text","p":[420,80],"s":"every 8.02 days the activity halves","c":"muted","size":11}]}
---
Residual activity of iodine-$131$, used in medicine for the diagnosis and treatment of thyroid diseases, as a function of time. The half-life, $8.02$ days, is the same whatever the initial amount.
:::

::: esempio Technetium in nuclear medicine
Technetium-$99$m, the most widely used isotope in diagnostic imaging, has a half-life of $6.01$ hours. What fraction of the injected activity is left after six hours, and after twenty-four?

After six hours, almost exactly one half-life, about half is left. After twenty-four hours, that is, $24/6.01\simeq4.0$ half-lives, $0.5^{4.0}\simeq0.063$ is left, about $6\%$. The short half-life is the reason for its widespread use: technetium stays long enough for the examination to be carried out, and disappears in a few days, reducing the dose of radiation received by the patient.
:::

::: approfondimento Carbon-14 dating
In the upper atmosphere the neutrons of cosmic rays continually transform a small part of the nitrogen into carbon-$14$, which is radioactive, is oxidised to carbon dioxide and, through photosynthesis and food chains, enters all living things. As long as an organism is alive, it exchanges carbon with the environment, and its carbon contains a constant fraction of carbon-$14$: about fourteen disintegrations per minute per gram of carbon. When it dies, the exchanges cease, and carbon-$14$ decays with a half-life of $5730$ years.

By measuring the residual activity of a sample we derive the time elapsed since death: $t=\ln(A_0/A)/k$, with $k=\ln2/5730\simeq1.21\times10^{-4}$ per year. A sample with $30\%$ of the original activity is about $9950$ years old. The method, developed by Willard Libby at the end of the 1940s and rewarded with the Nobel Prize in Chemistry in 1960, works up to about fifty thousand years, when the residual activity becomes too small to be measured; the most precise dates are obtained by correcting for the small past variations of atmospheric carbon-$14$ with tree-ring series.
:::

## Second-order reactions {#secondo-ordine}

In reactions of the **second order** with respect to a single reactant the rate is proportional to the square of its concentration, $v=k[\mathrm A]^2$. The integrated law is

$$\frac1{[\mathrm A]}=\frac1{[\mathrm A]_0}+kt:$$

plotting the inverse of the concentration as a function of time we obtain a straight line of slope $k$. The half-life is

$$t_{1/2}=\frac1{k[\mathrm A]_0},$$

and depends on the initial concentration: each halving requires twice the time of the previous one, because the rate falls with the square of the concentration. Second-order reactions therefore slow down much more than first-order ones when the reactants become dilute: this is the case for many reactions between two equal molecules, such as the combination of two radicals.

When a reaction depends on two reactants, $v=k[\mathrm A][\mathrm B]$, and one of the two is in large excess, its concentration stays practically constant, and the reaction behaves as if it were of the first order with respect to the other, with a constant $k'=k[\mathrm B]_0$. We then speak of a **pseudo-first-order** reaction. Many reactions in aqueous solution in which water itself takes part, being present in enormous excess, are pseudo-first-order. The same principle is the basis of the **isolation method**: to study the order with respect to one reactant all the others are put in large excess, so that the rate depends only on that one, and the experiment is repeated isolating each reactant in turn.

## Elementary steps and mechanism {#meccanismi}

Most reactions take place in several steps. Each **elementary step** describes a single molecular event: a molecule that breaks up, two molecules that collide and are transformed. Only for elementary steps can the rate law be written directly from the equation: a step in which two molecules react, called **bimolecular**, has a rate proportional to the product of their concentrations, because it depends on the frequency of their collisions; a **unimolecular** step has a rate proportional to the concentration of the only molecule involved. Simultaneous collisions of three molecules are extremely rare, and steps with more than three molecules do not exist in practice.

When one step is much slower than the others, it is the one that decides the overall rate, as the slowest checkout in a supermarket decides the length of the queue: it is called the **rate-determining step**. The reaction between nitrogen dioxide and carbon monoxide, $\mathrm{NO_2}+\mathrm{CO}\to\mathrm{NO}+\mathrm{CO_2}$, at temperatures below about $225\,^\circ\mathrm{C}$ has the rate law $v=k[\mathrm{NO_2}]^2$, in which carbon monoxide does not appear. The explanation is a mechanism in two steps: a first, slow step, $2\,\mathrm{NO_2}\to\mathrm{NO_3}+\mathrm{NO}$, followed by a second, fast step, $\mathrm{NO_3}+\mathrm{CO}\to\mathrm{NO_2}+\mathrm{CO_2}$. The sum of the two steps gives the overall reaction, and the rate is that of the first, which involves two molecules of nitrogen dioxide. Proposing a mechanism and checking its consistency with the measured rate law is one of the main tasks of chemical kinetics.

## Recognising the order from the data {#grafici}

When concentrations measured at different times are available, the order is recognised by trying out which graph is linear.

| order | linear graph | slope | $t_{1/2}$ |
|---|---|---|---|
| $0$ | $[\mathrm A]$ against $t$ | $-k$ | $[\mathrm A]_0/2k$ |
| $1$ | $\ln[\mathrm A]$ against $t$ | $-k$ | $\ln2/k$ |
| $2$ | $1/[\mathrm A]$ against $t$ | $k$ | $1/k[\mathrm A]_0$ |

A quick criterion is the half-life: if it stays constant during the reaction, the order is one; if it doubles at each halving, the order is two; if it halves, the order is zero.

::: quotidiano One tablet every eight hours
Almost all drugs are eliminated from the body with first-order kinetics: the liver and the kidneys remove the same fraction of the drug present every hour. The half-life of the drug in the blood decides the frequency of the doses. Caffeine, for example, has in a healthy adult a half-life of about five hours, with large differences from person to person: half of the afternoon coffee is still circulating at dinner time. After five half-lives about $3\%$ of a dose is left, and the drug is considered eliminated. If one dose is taken every half-life, the amount in the body grows at each intake until it settles between a minimum equal to one dose and a maximum equal to two: this is why some therapies start with a double dose, which brings the level straight to its steady value.
:::

::: figura dosi
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[200,""],"sx":52,"sy":80,"xt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"],[7,"7"],[8,"8"],[9,"9"]],"yt":[[0.5,"0.5"],[1,"1.0"],[1.5,"1.5"],[2,"2.0"]]},{"t":"text","p":[40,30],"s":"amount in the body (in doses)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"time (in half-lives)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":52,"sy":80,"pts":[[0,1],[0.05,0.9659363],[0.1,0.933033],[0.15,0.9012505],[0.2,0.8705506],[0.25,0.8408964],[0.3,0.8122524],[0.35,0.7845841],[0.4,0.7578583],[0.45,0.7320428],[0.5,0.7071068],[0.55,0.6830201],[0.6,0.659754],[0.65,0.6372803],[0.7,0.6155722],[0.75,0.5946036],[0.8,0.5743492],[0.85,0.5547847],[0.9,0.5358867],[0.95,0.5176325],[1,0.5],[1,1.5],[1.05,1.4489045],[1.1,1.3995495],[1.15,1.3518757],[1.2,1.3058258],[1.25,1.2613446],[1.3,1.2183786],[1.35,1.1768761],[1.4,1.1367874],[1.45,1.0980643],[1.5,1.0606602],[1.55,1.0245302],[1.6,0.9896309],[1.65,0.9559205],[1.7,0.9233583],[1.75,0.8919053],[1.8,0.8615238],[1.85,0.8321771],[1.9,0.8038301],[1.95,0.7764487],[2,0.75],[2,1.75],[2.05,1.6903886],[2.1,1.6328077],[2.15,1.5771883],[2.2,1.5234635],[2.25,1.4715687],[2.3,1.4214417],[2.35,1.3730222],[2.4,1.326252],[2.45,1.281075],[2.5,1.2374369],[2.55,1.1952852],[2.6,1.1545694],[2.65,1.1152405],[2.7,1.0772514],[2.75,1.0405562],[2.8,1.0051111],[2.85,0.9708733],[2.9,0.9378018],[2.95,0.9058568],[3,0.875],[3,1.875],[3.05,1.8111306],[3.1,1.7494369],[3.15,1.6898446],[3.2,1.6322823],[3.25,1.5766808],[3.3,1.5229732],[3.35,1.4710952],[3.4,1.4209843],[3.45,1.3725803],[3.5,1.3258252],[3.55,1.2806627],[3.6,1.2370387],[3.65,1.1949006],[3.7,1.1541979],[3.75,1.1148817],[3.8,1.0769047],[3.85,1.0402214],[3.9,1.0047876],[3.95,0.9705609],[4,0.9375],[4,1.9375],[4.05,1.8715016],[4.1,1.8077514],[4.15,1.7461728],[4.2,1.6866917],[4.25,1.6292368],[4.3,1.573739],[4.35,1.5201317],[4.4,1.4683504],[4.45,1.418333],[4.5,1.3700194],[4.55,1.3233515],[4.6,1.2782733],[4.65,1.2347306],[4.7,1.1926712],[4.75,1.1520444],[4.8,1.1128015],[4.85,1.0748954],[4.9,1.0382805],[4.95,1.0029129],[5,0.96875],[5,1.96875],[5.05,1.9016871],[5.1,1.8369087],[5.15,1.7743368],[5.2,1.7138964],[5.25,1.6555148],[5.3,1.5991219],[5.35,1.5446499],[5.4,1.4920335],[5.45,1.4412094],[5.5,1.3921165],[5.55,1.3446959],[5.6,1.2988906],[5.65,1.2546456],[5.7,1.2119078],[5.75,1.1706258],[5.8,1.1307499],[5.85,1.0922324],[5.9,1.055027],[5.95,1.0190889],[6,0.984375],[6,1.984375],[6.05,1.9167799],[6.1,1.8514873],[6.15,1.7884189],[6.2,1.7274988],[6.25,1.6686538],[6.3,1.6118133],[6.35,1.5569091],[6.4,1.503875],[6.45,1.4526475],[6.5,1.403165],[6.55,1.3553681],[6.6,1.3091993],[6.65,1.2646031],[6.7,1.2215261],[6.75,1.1799164],[6.8,1.1397241],[6.85,1.100901],[6.9,1.0634002],[6.95,1.0271769],[7,0.9921875],[7,1.9921875],[7.05,1.9243263],[7.1,1.8587767],[7.15,1.7954599],[7.2,1.7343],[7.25,1.6752233],[7.3,1.6181591],[7.35,1.5630386],[7.4,1.5097958],[7.45,1.4583666],[7.5,1.4086893],[7.55,1.3607042],[7.6,1.3143536],[7.65,1.2695819],[7.7,1.2263353],[7.75,1.1845618],[7.8,1.1442113],[7.85,1.1052352],[7.9,1.0675868],[7.95,1.0312209],[8,0.9960938],[8,1.9960938],[8.05,1.9280995],[8.1,1.8624213],[8.15,1.7989804],[8.2,1.7377005],[8.25,1.6785081],[8.3,1.6213319],[8.35,1.5661034],[8.4,1.5127562],[8.45,1.4612262],[8.5,1.4114514],[8.55,1.3633722],[8.6,1.3169307],[8.65,1.2720713],[8.7,1.2287398],[8.75,1.1868844],[8.8,1.1464548],[8.85,1.1074023],[8.9,1.0696802],[8.95,1.0332429],[9,0.9980469]],"c":"force3","w":2.4},{"t":"plot","o":[80,250],"sx":52,"sy":80,"pts":[[0,2],[9.4,2]],"c":"muted","w":1.1,"dash":true},{"t":"text","p":[566.8,82],"s":"limiting peak: 2 doses","c":"muted","size":11,"a":"end"},{"t":"plot","o":[80,250],"sx":52,"sy":80,"pts":[[0,1],[9.4,1]],"c":"muted","w":1.1,"dash":true},{"t":"text","p":[566.8,186],"s":"limiting minimum: 1 dose","c":"muted","size":11,"a":"end"}]}
---
Amount of a drug in the body, in units of one dose, when one dose is given at every half-life. After four or five doses the amount oscillates between one and two doses.
:::

::: storia Wilhelmy and the sugar that rotates light
The first rate law was written in 1850 by Ludwig Wilhelmy, a German pharmacist who had devoted himself to physics. He was studying the “inversion” of table sugar, sucrose, which in acidic solution splits into glucose and fructose, and he followed it with a polarimeter: sucrose rotates the plane of polarised light in one direction, the mixture of the products in the opposite direction, and the angle of rotation shows at every instant how much sugar is left. Wilhelmy found that the rate was proportional to the amount of sugar not yet transformed and to the amount of acid, and integrated the equation to obtain an exponential law. His work went almost unnoticed; it was Augustus Harcourt and William Esson, in Oxford, in the 1860s, who founded the systematic study of reaction rates, and only in 1884 did Wilhelm Ostwald draw attention back to Wilhelmy’s pioneering work.
:::

## Common mistakes {#errori}

::: errore The orders from the coefficients
The exponents of the rate law are derived from experiments. They coincide with the coefficients only for the single elementary steps of a mechanism; for an overall reaction they can be different, even fractional, as in the reaction between hydrogen and bromine.
:::

::: errore The rate is constant
In almost all reactions the rate decreases while the reactants are consumed. A constant rate is the signature of a zero-order reaction, a special case.
:::

::: errore The half-life is half the total time
For a first-order reaction, after two half-lives a quarter of the reactant is left, well above zero. The reaction never finishes completely in the mathematical sense; in practice it is considered complete after a certain number of half-lives.
:::

::: errore Rate and rate constant
The rate depends on the concentrations and changes in the course of the reaction; the rate constant, at a fixed temperature, stays the same. Doubling the concentration of a reactant can double the rate, and leaves $k$ unchanged.
:::

::: errore A fast reaction releases a lot of energy
The rate and the energy of the reaction are independent. The combustion of diamond releases a lot of energy and is extremely slow at room temperature; some reactions that absorb heat are fast. The rate depends on the activation energy, whatever the overall energy balance.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- The rate of reaction is the change in concentration in time, divided by the stoichiometric coefficient: $v=-\tfrac1a\Delta[\mathrm A]/\Delta t$.
- The instantaneous rate is the slope of the tangent to the concentration–time curve; the initial rate corresponds to the starting concentrations.
- The rate depends on the nature of the reactants, on the concentrations, on the temperature, on the surface of contact and on catalysts.
- According to collision theory only the molecules that collide with sufficient energy and with the right orientation react; effective collisions are a tiny fraction.
- The rate law $v=k[\mathrm A]^m[\mathrm B]^n$ has orders determined experimentally, for example with the method of initial rates.
- Zero order: $[\mathrm A]$ falls linearly. First order: $\ln[\mathrm A]$ falls linearly and $t_{1/2}=\ln2/k$ is constant. Second order: $1/[\mathrm A]$ grows linearly and $t_{1/2}=1/(k[\mathrm A]_0)$.
- Many reactions take place in several elementary steps; the slowest determines the rate and the form of the rate law.
- Radioactive decay and the elimination of most drugs follow first-order kinetics.
:::

## Glossary {#glossario}

- **Chemical kinetics**: study of the rate of reactions and of the factors that influence it.
- **Rate of reaction**: change in the concentration of a reactant or a product in unit time, divided by its coefficient.
- **Instantaneous rate**: rate at a given instant, slope of the tangent to the concentration–time curve.
- **Initial rate**: instantaneous rate at the beginning of the reaction.
- **Collision theory**: model according to which reactions take place through collisions between molecules with suitable energy and orientation.
- **Activation energy**: minimum energy that a collision must have to lead to the reaction.
- **Rate law**: relation between the rate and the concentrations of the reactants.
- **Rate constant**: constant of proportionality of the rate law, dependent on temperature.
- **Order of reaction**: exponent of a concentration in the rate law; the overall order is the sum of the exponents.
- **Reaction mechanism**: sequence of elementary steps through which a reaction takes place.
- **Integrated law**: relation between concentration and time obtained from the rate law.
- **Half-life**: time needed for the concentration of a reactant to fall to half.
- **Elementary step**: single molecular event that is part of a reaction mechanism.
- **Rate-determining step**: the slowest step of a mechanism, which fixes the overall rate.
- **Pseudo-first order**: first-order behaviour of a reaction in which a second reactant is in large excess.

## Exercises {#esercizi}

Useful data: $\ln2\simeq0.693$; $\ln10\simeq2.303$.

::: esercizio Rates of different substances [base]
In the reaction $2\,\mathrm{N_2O_5}\to4\,\mathrm{NO_2}+\mathrm O_2$, at a certain instant nitrogen dioxide forms at a rate of $4.0\times10^{-5}\un{mol/(L\,s)}$. At what rate does dinitrogen pentoxide disappear and does oxygen form? What is the rate of the reaction?
>>> soluzione
The pentoxide disappears at half the rate at which the dioxide forms, $2.0\times10^{-5}\un{mol/(L\,s)}$; the oxygen forms at a quarter of that rate, $1.0\times10^{-5}\un{mol/(L\,s)}$. The rate of the reaction, divided by the coefficients, is $1.0\times10^{-5}\un{mol/(L\,s)}$.
:::

::: esercizio An average rate [base]
The concentration of a reactant falls from $0.500$ to $0.410\un{M}$ in $60\un{s}$. Calculate the average rate in that interval.
>>> soluzione
The concentration decreases by $0.090\un{M}$, and $v=0.090/60=1.5\times10^{-3}\un{mol/(L\,s)}$.
:::

::: esercizio The units of the constant [base]
A rate constant is $4.2\times10^{-3}\un{L/(mol\,s)}$. What is the overall order of the reaction? What units would the constant of a zero-order reaction and of a first-order one have?
>>> soluzione
The units $\mathrm{L/(mol\,s)}$ correspond to the second order overall. For order zero the constant is measured in $\mathrm{mol/(L\,s)}$, for the first order in $\mathrm{s^{-1}}$.
:::

::: esercizio Radioactive iodine [base]
Iodine-$131$ has a half-life of $8.02$ days. What fraction of a sample is left after about $24$ days, and after $40$?
>>> soluzione
Twenty-four days are about three half-lives: one eighth is left. Forty days are about five half-lives: about one thirty-second is left, $3\%$.
:::

::: esercizio Powders that explode [base]
Flour and icing sugar, in a heap, burn with difficulty; dispersed in air they can explode, and have caused serious accidents in mills and sugar factories. Explain the phenomenon with the factors that influence the rate.
>>> soluzione
A very fine powder dispersed in air has an enormous surface in contact with oxygen, and every grain is surrounded by air. The reaction takes place at the same time over the whole surface, the heat released ignites the neighbouring grains, and the combustion spreads in a fraction of a second: the very high rate turns a combustion into an explosion.
:::

::: esercizio Initial rates [medio]
For the reaction $\mathrm A+\mathrm B\to\text{products}$ the following initial rates are obtained: with $[\mathrm A]_0=0.050$ and $[\mathrm B]_0=0.050\un{M}$, $1.2\times10^{-3}\un{M/s}$; with $[\mathrm A]_0=0.100$ and $[\mathrm B]_0=0.050\un{M}$, $2.4\times10^{-3}\un{M/s}$; with $[\mathrm A]_0=0.050$ and $[\mathrm B]_0=0.100\un{M}$, $1.2\times10^{-3}\un{M/s}$. Write the rate law and calculate $k$.
>>> soluzione
Doubling A the rate doubles: first order with respect to A. Doubling B the rate stays the same: order zero with respect to B. The law is $v=k[\mathrm A]$, with $k=1.2\times10^{-3}/0.050=0.024\un{s^{-1}}$.
:::

::: esercizio From the half-life to the constant [medio]
A first-order reaction has a half-life of $15\un{min}$. Calculate the rate constant and the time needed for $10\%$ of the reactant to be left.
>>> soluzione
$k=0.693/15\simeq0.046\un{min^{-1}}$. To get down to $10\%$ we need $t=\ln10/k=2.303/0.0462\simeq50\un{min}$, that is, $3.32$ half-lives.
:::

::: esercizio Alcohol in the blood [medio]
After dinner the concentration of alcohol in a person’s blood is $0.90\un{g/L}$. With a constant rate of elimination of $0.15\un{g/L}$ per hour, how long does it take to fall below $0.50\un{g/L}$? And to reach zero?
>>> soluzione
To fall by $0.40\un{g/L}$ we need $0.40/0.15\simeq2.7\un{h}$; to eliminate it all, $0.90/0.15=6.0\un{h}$. With zero-order kinetics the time is proportional to the amount to be eliminated.
:::

::: esercizio A second-order reaction [medio]
A reaction $2\,\mathrm A\to\text{products}$ is of the second order with $k=0.50\un{L/(mol\,s)}$, and $[\mathrm A]_0=0.100\un{M}$. Calculate the first half-life and the time to reach a quarter of the initial concentration.
>>> soluzione
$t_{1/2}=1/(k[\mathrm A]_0)$, that is, $1/0.050=20\un{s}$. To reach $0.025\un{M}$: $1/0.025-1/0.100=30\un{L/mol}=kt$, from which $t=60\un{s}$. The second halving took $40\un{s}$, twice as long as the first.
:::

::: esercizio Which order? [medio]
A reaction gives, at $t=0$, $100$, $200$ and $300\un{s}$, the concentrations $1.000$, $0.741$, $0.549$ and $0.407\un{M}$. Establish the order by calculating $\ln[\mathrm A]$ and $1/[\mathrm A]$, and derive $k$.
>>> soluzione
The logarithms are $0$, $-0.300$, $-0.600$, $-0.900$, and decrease by $0.300$ every $100\un{s}$: the graph is linear, and the reaction is of the first order, with $k=3.0\times10^{-3}\un{s^{-1}}$. The inverses, $1.00$, $1.35$, $1.82$, $2.46$, grow by increasing increments, and their graph is not linear.
:::

::: esercizio Dating a find [avanzato]
The carbon of a fragment of wood from an ancient village has an activity equal to $30\%$ of that of living wood. Calculate the age of the find, with a half-life of carbon-$14$ of $5730$ years. What residual activity is expected for a find $5300$ years old?
>>> soluzione
$k=0.693/5730\simeq1.21\times10^{-4}$ per year. With $\ln(1/0.30)\simeq1.204$ we obtain $t=1.204/k\simeq9950$ years. For $5300$ years the residual fraction is $e^{-kt}=0.5^{5300/5730}\simeq0.53$, that is, $53\%$.
:::

::: esercizio The half-life in the other orders [avanzato]
Derive from the integrated laws the half-life of a zero-order reaction and of a second-order one. How does it change in the two cases when the initial concentration doubles?
>>> soluzione
Order zero: $[\mathrm A]_0/2=[\mathrm A]_0-kt_{1/2}$, from which $t_{1/2}=[\mathrm A]_0/(2k)$: it doubles if the initial concentration doubles. Second order: $2/[\mathrm A]_0=1/[\mathrm A]_0+kt_{1/2}$, from which $t_{1/2}=1/(k[\mathrm A]_0)$: it halves if the initial concentration doubles.
:::

::: esercizio Pseudo-first order [avanzato]
A reaction $\mathrm A+\mathrm B\to\text{products}$ has the rate law $v=k[\mathrm A][\mathrm B]$ with $k=2.0\un{L/(mol\,s)}$. We start from $[\mathrm A]_0=1.0\times10^{-3}\un{M}$ and $[\mathrm B]_0=1.0\un{M}$. Calculate the pseudo-first-order constant and the half-life of A. By how much does $[\mathrm B]$ change during the reaction?
>>> soluzione
With B in large excess, $k'=k[\mathrm B]_0=2.0\un{s^{-1}}$, and $t_{1/2}=0.693/2.0\simeq0.35\un{s}$. Even when all of A has reacted, $[\mathrm B]$ falls only from $1.000$ to $0.999\un{M}$: the approximation is excellent.
:::

::: esercizio Repeated doses [avanzato]
A drug has a half-life of $8\un{h}$ and one dose is given every $8\un{h}$. Show that, immediately after the $n$-th dose, the amount in the body is $1+\tfrac12+\tfrac14+\cdots+\tfrac1{2^{n-1}}$ doses, and calculate it for $n=5$ and for very large $n$.
>>> soluzione
Each dose, after $j$ intervals, has been reduced to $1/2^j$. Immediately after the $n$-th dose there are the dose just taken, half of the previous one, a quarter of the one before, and so on: the sum of a geometric series with ratio $\tfrac12$, which is $2-1/2^{n-1}$. For $n=5$ we have $1.9375$ doses; for very large $n$ the sum tends to $2$.
:::

::: esercizio How many collisions work [avanzato]
A reaction between two gases has, at room temperature, a rate constant of $1\times10^{-5}\un{L/(mol\,s)}$. If every collision between the molecules were effective, the constant would be about $1\times10^{11}\un{L/(mol\,s)}$. Estimate the fraction of effective collisions and comment on it.
>>> soluzione
The fraction is about $10^{-5}/10^{11}=10^{-16}$: one collision in ten million billion leads to the reaction. Collisions are extremely frequent, but almost all of them have too little energy or the wrong orientation. The next chapter shows how this fraction depends on the activation energy and on the temperature.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original; the data on initial rates and on the generic reaction $\mathrm A\to\text{products}$ are illustrative. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 20-1–20-8. The numerical data come from the following sources.

1. Half-lives of iodine-$131$ and carbon-$14$: NUBASE2020 and conventions of radiocarbon dating.
2. Average rate of elimination of ethyl alcohol and half-life of caffeine: literature of clinical pharmacology and forensic toxicology. Blood alcohol limit for driving: Italian highway code, article 186.
3. Rate laws of the reactions between hydrogen and halogens: M. Bodenstein and S. C. Lind, Z. Phys. Chem. 57 (1906) 168.
4. For the history: L. Wilhelmy, Ann. Phys. Chem. 81 (1850) 413; A. G. Vernon Harcourt and W. Esson, Phil. Trans. R. Soc. (1866–1867); W. F. Libby (1949); Nobel Prizes in Chemistry 1967 and 1999.
