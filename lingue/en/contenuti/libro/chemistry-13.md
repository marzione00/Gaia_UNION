---
unit: chemistry-13
titolo: Solubility and heterogeneous equilibrium
sottotitolo: Solubility product, common ion, precipitation and complex ions
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §18-1–18-7
---

## Before you start {#apertura}

In karst caves stalactites grow on average by fractions of a millimetre a year: the water dripping from the vault deposits calcium carbonate, an almost insoluble salt. In the photographic laboratories of the past the silver bromide of the film, blackened by light, formed the image, and what was left intact had to be dissolved away with a fixing bath. In treatment plants heavy metals are precipitated from waste water by adding carefully chosen reagents. How much of these salts stays in solution? And how can we make more of them dissolve, or less?

The answer lies in an equilibrium. In a saturated solution of a sparingly soluble salt, as we saw in the previous chapter, the solid continually dissolves and forms again at the same rate: it is a dynamic equilibrium between two phases, called a **heterogeneous equilibrium**. This chapter describes it with a single constant, the **solubility product**, and shows how to use it to calculate the solubility, to predict whether a salt precipitates, to separate different ions and to understand why some salts dissolve in acids or in the presence of ammonia.

::: obiettivi
- recognise soluble and sparingly soluble salts with the solubility rules;
- write the expression of the solubility product of a sparingly soluble salt;
- calculate the molar solubility from the solubility product and vice versa, for salts of different stoichiometry;
- predict the effect of a common ion on solubility;
- compare the reaction quotient with the solubility product to decide whether a salt precipitates;
- design a fractional precipitation;
- explain the increase in solubility due to acids and to the formation of complex ions.
:::

The chapter uses the molarity and solubility of the chapter [Solutions and concentration](unit:chemistry-12). Equilibrium constants in general will be treated in the chapter [Chemical equilibrium](unit:chemistry-19); the solubility product is the first example of them.

## Soluble salts and sparingly soluble salts {#regole}

Among ionic compounds some dissolve in water in amounts of hundreds of grams per litre, others in amounts of milligrams or less. No salt is absolutely insoluble; in practice salts with a solubility below about one hundredth of a mole per litre are called **sparingly soluble**, or insoluble. Some empirical rules, gathered from the experience of generations of analytical chemists, make it possible to predict the behaviour of the most common salts.

| ions | in general | main exceptions |
|---|---|---|
| $\mathrm{Na^+}$, $\mathrm{K^+}$, $\mathrm{NH_4^+}$, $\mathrm{NO_3^-}$ | soluble | few |
| $\mathrm{Cl^-}$, $\mathrm{Br^-}$, $\mathrm{I^-}$ | soluble | salts of $\mathrm{Ag^+}$, $\mathrm{Pb^{2+}}$, $\mathrm{Hg_2^{2+}}$ |
| $\mathrm{SO_4^{2-}}$ | soluble | $\mathrm{Ba^{2+}}$, $\mathrm{Sr^{2+}}$, $\mathrm{Pb^{2+}}$, slightly $\mathrm{Ca^{2+}}$ |
| $\mathrm{CO_3^{2-}}$, $\mathrm{PO_4^{3-}}$ | sparingly soluble | salts of the alkali metals and of ammonium |
| $\mathrm{OH^-}$, $\mathrm{S^{2-}}$ | sparingly soluble | alkali metals, ammonium, in part $\mathrm{Ba^{2+}}$ and $\mathrm{Ca^{2+}}$ |

The rules only say whether a salt dissolves a lot or a little. To know how much, and to make quantitative predictions, we need the solubility product.

## The solubility equilibrium {#equilibrio}

Let us put an excess of silver chloride in water. The ions at the surface of the crystal pass into solution, and the concentration of dissolved ions grows. As it grows, so does the frequency with which the ions in solution strike the crystal and settle on it again. When the two rates become equal, the concentration stops changing: the solution is saturated, and solid and solution are in equilibrium.

::: figura equilibrio
{"w":680,"h":326,"items":[{"t":"circle","p":[150,200,10],"c":"force2"},{"t":"circle","p":[150,230,14],"c":"force"},{"t":"circle","p":[150,260,10],"c":"force2"},{"t":"circle","p":[188,200,14],"c":"force"},{"t":"circle","p":[188,230,10],"c":"force2"},{"t":"circle","p":[188,260,14],"c":"force"},{"t":"circle","p":[226,200,10],"c":"force2"},{"t":"circle","p":[226,230,14],"c":"force"},{"t":"circle","p":[226,260,10],"c":"force2"},{"t":"circle","p":[264,200,14],"c":"force"},{"t":"circle","p":[264,230,10],"c":"force2"},{"t":"circle","p":[264,260,14],"c":"force"},{"t":"circle","p":[302,200,10],"c":"force2"},{"t":"circle","p":[302,230,14],"c":"force"},{"t":"circle","p":[302,260,10],"c":"force2"},{"t":"circle","p":[340,200,14],"c":"force"},{"t":"circle","p":[340,230,10],"c":"force2"},{"t":"circle","p":[340,260,14],"c":"force"},{"t":"circle","p":[378,200,10],"c":"force2"},{"t":"circle","p":[378,230,14],"c":"force"},{"t":"circle","p":[378,260,10],"c":"force2"},{"t":"circle","p":[416,200,14],"c":"force"},{"t":"circle","p":[416,230,10],"c":"force2"},{"t":"circle","p":[416,260,14],"c":"force"},{"t":"circle","p":[454,200,10],"c":"force2"},{"t":"circle","p":[454,230,14],"c":"force"},{"t":"circle","p":[454,260,10],"c":"force2"},{"t":"circle","p":[190,90,10],"c":"force2"},{"t":"circle","p":[270,120,14],"c":"force"},{"t":"circle","p":[360,80,10],"c":"force2"},{"t":"circle","p":[430,130,14],"c":"force"},{"t":"circle","p":[230,40,14],"c":"force"},{"t":"circle","p":[470,60,10],"c":"force2"},{"t":"line","p":[120,180,500,180],"c":"muted","w":1.2,"dash":true},{"t":"arrow","p":[320,190,350,110],"c":"force3","w":2.4,"head":9},{"t":"text","p":[356,150],"s":"dissolution","c":"force3","size":12,"a":"start"},{"t":"arrow","p":[240,104,212,178],"c":"force4","w":2.4,"head":9},{"t":"text","p":[206,140],"s":"precipitation","c":"force4","size":12,"a":"end"},{"t":"text","p":[560,90],"s":"saturated solution","c":"ax","size":12,"a":"start"},{"t":"text","p":[560,230],"s":"solid","c":"ax","size":12,"a":"start"},{"t":"text","p":[330,312],"s":"at equilibrium the two rates are equal","c":"muted","size":11}]}
---
The equilibrium between a sparingly soluble salt and its saturated solution. The ions continually leave the crystal and return to it; at equilibrium the two rates are equal and the concentrations in solution stay constant.
:::

That the equilibrium is dynamic can be verified with a radioactive tracer. If a small amount of iodide containing the radioactive isotope iodine-$131$ is added to a saturated solution of lead iodide, in contact with the solid, after some time the radioactivity is found in the solid as well, while the concentration of the solution has stayed the same. Ions from the solution have entered the crystal and as many have left it. At equilibrium nothing changes in the macroscopic amounts, while at the level of the particles the exchange continues without pause.

The equilibrium is written with a double arrow:

$$\mathrm{AgCl(s)}\rightleftharpoons\mathrm{Ag^+(aq)}+\mathrm{Cl^-(aq)}.$$

Experience shows that, at a fixed temperature, the product of the concentrations of the two ions in the saturated solution is constant, whatever the amount of solid present and however equilibrium has been reached. This constant is the **solubility product**:

$$K_\mathrm{sp}=[\mathrm{Ag^+}][\mathrm{Cl^-}],$$

where the square brackets indicate the molar concentrations at equilibrium. The solid stays out of the expression, because its “concentration”, the amount of substance per unit volume of the solid itself, stays the same when part of it dissolves, and is included in the constant.

For a salt that releases ions in a ratio other than one to one, each concentration is raised to its own stoichiometric coefficient.

::: definizione Solubility product
For a salt $\mathrm{M}_a\mathrm{X}_b$ that dissolves according to $\mathrm{M}_a\mathrm{X}_b(\mathrm s)\rightleftharpoons a\,\mathrm{M}^{m+}(\mathrm{aq})+b\,\mathrm{X}^{x-}(\mathrm{aq})$,
$$K_\mathrm{sp}=[\mathrm M^{m+}]^a\,[\mathrm X^{x-}]^b.$$
:::

For calcium fluoride, $\mathrm{CaF_2(s)}\rightleftharpoons\mathrm{Ca^{2+}}+2\,\mathrm{F^-}$, we have $K_\mathrm{sp}=[\mathrm{Ca^{2+}}][\mathrm{F^-}]^2$; for calcium phosphate, $\mathrm{Ca_3(PO_4)_2}$, $K_\mathrm{sp}=[\mathrm{Ca^{2+}}]^3[\mathrm{PO_4^{3-}}]^2$. The solubility product, like all equilibrium constants, depends on temperature; the tabulated values usually refer to $25\,^\circ\mathrm{C}$. Some values are: $1.77\times10^{-10}$ for silver chloride, $5.35\times10^{-13}$ for the bromide, $8.52\times10^{-17}$ for the iodide, $1.08\times10^{-10}$ for barium sulfate, $3.36\times10^{-9}$ for calcium carbonate, $3.45\times10^{-11}$ for calcium fluoride.

## From the solubility product to the solubility {#solubilita-molare}

The **molar solubility** $s$ of a salt is the amount of salt, in moles, that dissolves in one litre of saturated solution. From the stoichiometric relations we derive the concentrations of the ions as a function of $s$, and from these the link with the solubility product.

For a salt of the type $\mathrm{AB}$, such as silver chloride, each formula unit that dissolves releases one ion of each type: $[\mathrm{Ag^+}]=[\mathrm{Cl^-}]=s$, and $K_\mathrm{sp}=s^2$. So

$$s=\sqrt{K_\mathrm{sp}}=\sqrt{1.77\times10^{-10}}\simeq1.33\times10^{-5}\un{mol/L},$$

which, multiplied by the molar mass, $143.32\un{g/mol}$, correspond to $1.9\un{mg}$ per litre. To dissolve one gram of silver chloride we would need more than five hundred litres of water.

::: esempio Calcium fluoride
Calculate the molar solubility of calcium fluoride, $K_\mathrm{sp}=3.45\times10^{-11}$, and its solubility in milligrams per litre, with $M=78.07\un{g/mol}$.

Each formula unit that dissolves releases one calcium ion and two fluoride ions: $[\mathrm{Ca^{2+}}]=s$, $[\mathrm{F^-}]=2s$. So $K_\mathrm{sp}=s\,(2s)^2=4s^3$, and
$$s=\sqrt[3]{\frac{K_\mathrm{sp}}4}=\sqrt[3]{8.6\times10^{-12}}\simeq2.05\times10^{-4}\un{mol/L},$$
that is, about $16\un{mg/L}$. The mineral fluorite, made of calcium fluoride, is one of the main sources of fluorine for industry.
:::

::: metodo Calculating a solubility from the solubility product
1. Write the solubility equilibrium with the correct coefficients.
2. Express the concentration of each ion as a function of the molar solubility $s$, taking account of the coefficients and of any ions already present in solution.
3. Substitute into the expression of the solubility product and solve for $s$, simplifying when one term is negligible with respect to another.
4. Check the simplifications afterwards, and convert $s$ into the units required with the molar mass.
:::

In the same way, for a salt $\mathrm{A_2B}$ or $\mathrm{AB_2}$ we have $K_\mathrm{sp}=4s^3$, for a salt $\mathrm{AB_3}$ or $\mathrm{A_3B}$ $K_\mathrm{sp}=27s^4$.

## From the solubility to the solubility product {#da-s-a-ksp}

The reverse path makes it possible to derive the solubility product from a measurement of solubility. For lead iodide, $\mathrm{PbI_2}$, a bright yellow salt, the measured molar solubility is $1.35\times10^{-3}\un{mol/L}$ at $25\,^\circ\mathrm{C}$. The concentrations of the ions are $[\mathrm{Pb^{2+}}]=s$ and $[\mathrm{I^-}]=2s$, and

$$K_\mathrm{sp}=4s^3=4\times(1.35\times10^{-3})^3\simeq9.8\times10^{-9}.$$

The tabulated values of the solubility product are largely obtained in this way, or else from electrochemical measurements or from the thermodynamic quantities of formation of the salts and ions.

## Comparing solubilities {#confronto}

For salts of the same stoichiometric type, comparing the solubility products puts the solubilities directly in order. Among the silver halides, all of the type $\mathrm{AB}$, the chloride is the most soluble and the iodide the least soluble, in the same order as the solubility products.

For salts of different types a direct comparison is misleading. Silver chromate, $\mathrm{Ag_2CrO_4}$, has a solubility product of $1.12\times10^{-12}$, more than a hundred times smaller than that of silver chloride; yet its molar solubility, $\sqrt[3]{K_\mathrm{sp}/4}\simeq6.5\times10^{-5}\un{mol/L}$, is five times greater. The solubility product of the chromate contains a square and has different units, and to compare two salts one must always calculate the solubilities.

::: figura ksp-s
{"w":680,"h":250,"items":[{"t":"text","p":[255,22],"s":"Kₛₚ","c":"ax","size":12},{"t":"text","p":[505,22],"s":"solubility (mol/L)","c":"ax","size":12},{"t":"text","p":[100,54],"s":"AgCl","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,54],"s":"AB","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,41,178.6,22],"c":"force2","r":1},{"t":"text","p":[334.6,57],"s":"1.77×10⁻¹⁰","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,41,78.7,22],"c":"force","r":1},{"t":"text","p":[484.7,57],"s":"1.33×10⁻⁵","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,92],"s":"BaSO₄","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,92],"s":"AB","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,79,166.8,22],"c":"force2","r":1},{"t":"text","p":[322.8,95],"s":"1.08×10⁻¹⁰","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,79,71.2,22],"c":"force","r":1},{"t":"text","p":[477.2,95],"s":"1.04×10⁻⁵","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,130],"s":"Ag₂CrO₄","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,130],"s":"A₂B","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,117,57.7,22],"c":"force2","r":1},{"t":"text","p":[213.7,133],"s":"1.12×10⁻¹²","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,117,127.1,22],"c":"force","r":1},{"t":"text","p":[533.1,133],"s":"6.54×10⁻⁵","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,168],"s":"CaF₂","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,168],"s":"AB₂","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,155,139.6,22],"c":"force2","r":1},{"t":"text","p":[295.6,171],"s":"3.45×10⁻¹¹","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,155,161.8,22],"c":"force","r":1},{"t":"text","p":[567.8,171],"s":"2.05×10⁻⁴","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,206],"s":"Mg(OH)₂","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,206],"s":"AB₂","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,193,96.2,22],"c":"force2","r":1},{"t":"text","p":[252.2,209],"s":"5.61×10⁻¹²","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,193,143.4,22],"c":"force","r":1},{"t":"text","p":[549.4,209],"s":"1.12×10⁻⁴","c":"ax","size":10,"a":"start"},{"t":"text","p":[340,236],"s":"bars on a logarithmic scale: Ag₂CrO₄ has the smallest Kₛₚ and is the more soluble of the silver salts","c":"muted","size":10}]}
---
Solubility products, on the left, and molar solubilities, on the right, of some sparingly soluble salts. The order of the solubility products coincides with that of the solubilities only for salts of the same stoichiometric type.
:::

## Why some salts are sparingly soluble {#perche}

Dissolving a salt means separating the ions of the lattice, spending the lattice energy of the chapter [Ionic bonding and electrostatic interactions](unit:chemistry-06), and surrounding them with water, recovering the enthalpy of hydration of the chapter [Intermolecular forces](unit:chemistry-09). The two energies are large, hundreds or thousands of kilojoules per mole, and almost equal; the solubility depends on their small difference and on the increase in disorder that accompanies dissolution. This is why it is difficult to predict it from general principles, and the solubility rules remain empirical.

Some trends, however, can be understood. The sulfates of the metals of group 2 become less soluble on going down the group: the molar solubility, calculated from the solubility products, goes from about $7\times10^{-3}\un{mol/L}$ for calcium sulfate to $6\times10^{-4}$ for strontium sulfate and to $1\times10^{-5}$ for barium sulfate. The hydroxides show the opposite trend: magnesium hydroxide is almost insoluble, about one hundredth of a mole of calcium hydroxide dissolves per litre, and two tenths of a mole of barium hydroxide. The explanation lies in the size of the anions. With a large anion such as sulfate, the lattice energy changes little as the cation grows, because the distance between the ions is dominated by the anion; the enthalpy of hydration of the cation, instead, decreases a lot, and the salt becomes less soluble. With a small anion such as hydroxide, it is the lattice energy that decreases more, and the salt becomes more soluble.

## Solubility product and temperature {#temperatura}

Like all equilibrium constants, the solubility product changes with temperature. For most salts dissolution absorbs heat, and the solubility grows on heating, as we saw for potassium nitrate in the previous chapter. For some salts dissolution releases heat, and the solubility decreases as the temperature grows: this is the case for calcium sulfate and calcium carbonate, and is one of the reasons why scale forms precisely on the hottest surfaces, such as the heating elements of water heaters and the pipes of boilers. The quantitative link between the equilibrium constant, the enthalpy of reaction and the temperature will be derived in the chapter [Disturbing the equilibrium](unit:chemistry-20).

## The common ion effect {#ione-comune}

What happens if we try to dissolve silver chloride in a solution that already contains chloride ions, for example in salt water? The product $[\mathrm{Ag^+}][\mathrm{Cl^-}]$ must remain equal to $K_\mathrm{sp}$; if $[\mathrm{Cl^-}]$ is already high because of the table salt, the concentration of silver ions that can stay in solution is lower. The solubility decreases: this is the **common ion effect**.

::: esempio Silver chloride in salt water
Calculate the solubility of silver chloride in a $0.10\un{M}$ solution of sodium chloride.

The silver chloride that dissolves, $s$, brings $[\mathrm{Ag^+}]=s$ and adds $s$ chloride ions to those already present: $[\mathrm{Cl^-}]=0.10+s$. Since $s$ will be much smaller than $0.10$, we can write $[\mathrm{Cl^-}]\simeq0.10$, and
$$s=\frac{K_\mathrm{sp}}{0.10}=1.8\times10^{-9}\un{mol/L},$$
ten thousand times less than in pure water. The approximation is amply justified: $s$ is one fifty-millionth of $0.10$. The result is the concentration of free silver ions; further on we shall see that, at these concentrations of chloride, a small part of the dissolved silver is in other forms.
:::

::: esempio Calcium fluoride and sodium fluoride
Calculate the solubility of calcium fluoride in a $0.010\un{M}$ solution of sodium fluoride, and compare it with that in pure water, $2.05\times10^{-4}\un{mol/L}$.

With $[\mathrm{F^-}]\simeq0.010\un{M}$ and $[\mathrm{Ca^{2+}}]=s$, the solubility product gives $s=K_\mathrm{sp}/(0.010)^2=3.45\times10^{-7}\un{mol/L}$, about six hundred times less than in pure water. The common ion appears squared, and its effect is stronger than that of an ion with an exponent of one.
:::

::: figura ione-comune
{"w":640,"h":306,"items":[{"t":"axes","o":[90,250],"x":[520,""],"y":[200,""],"sx":80,"sy":30,"xt":[[1,"−6"],[2,"−5"],[3,"−4"],[4,"−3"],[5,"−2"],[6,"−1"],[7,"0"]],"yt":[[1,"−9"],[2,"−8"],[3,"−7"],[4,"−6"],[5,"−5"]]},{"t":"text","p":[40,30],"s":"log s (s in mol/L)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"log [Cl⁻] added","c":"ax","size":13,"a":"end"},{"t":"plot","o":[90,250],"sx":80,"sy":30,"pts":[[0,5.1223545],[0.05333,5.1221412],[0.10667,5.1219001],[0.16,5.1216274],[0.21333,5.1213192],[0.26667,5.1209706],[0.32,5.1205766],[0.37333,5.120131],[0.42667,5.1196272],[0.48,5.1190576],[0.53333,5.1184136],[0.58667,5.1176855],[0.64,5.1168622],[0.69333,5.1159314],[0.74667,5.1148791],[0.8,5.1136892],[0.85333,5.1123441],[0.90667,5.1108232],[0.96,5.1091039],[1.01333,5.1071602],[1.06667,5.1049629],[1.12,5.1024791],[1.17333,5.0996716],[1.22667,5.0964986],[1.28,5.0929126],[1.33333,5.0888607],[1.38667,5.0842831],[1.44,5.0791126],[1.49333,5.0732742],[1.54667,5.066684],[1.6,5.0592485],[1.65333,5.0508641],[1.70667,5.0414169],[1.76,5.0307817],[1.81333,5.0188231],[1.86667,5.005396],[1.92,4.990347],[1.97333,4.9735177],[2.02667,4.9547486],[2.08,4.9338847],[2.13333,4.9107829],[2.18667,4.8853207],[2.24,4.8574053],[2.29333,4.8269833],[2.34667,4.7940478],[2.4,4.7586433],[2.45333,4.7208653],[2.50667,4.6808563],[2.56,4.6387965],[2.61333,4.5948918],[2.66667,4.5493612],[2.72,4.5024244],[2.77333,4.4542916],[2.82667,4.4051565],[2.88,4.3551921],[2.93333,4.3045487],[2.98667,4.2533544],[3.04,4.2017162],[3.09333,4.1497228],[3.14667,4.0974462],[3.2,4.0449449],[3.25333,3.9922657],[3.30667,3.9394461],[3.36,3.8865159],[3.41333,3.8334987],[3.46667,3.7804131],[3.52,3.7272739],[3.57333,3.6740926],[3.62667,3.6208783],[3.68,3.5676381],[3.73333,3.5143777],[3.78667,3.4611014],[3.84,3.4078128],[3.89333,3.3545144],[3.94667,3.3012084],[4,3.2478964],[4.05333,3.1945798],[4.10667,3.1412596],[4.16,3.0879365],[4.21333,3.0346112],[4.26667,2.9812841],[4.32,2.9279557],[4.37333,2.8746262],[4.42667,2.8212958],[4.48,2.7679648],[4.53333,2.7146333],[4.58667,2.6613014],[4.64,2.6079692],[4.69333,2.5546368],[4.74667,2.5013041],[4.8,2.4479713],[4.85333,2.3946384],[4.90667,2.3413054],[4.96,2.2879723],[5.01333,2.2346392],[5.06667,2.181306],[5.12,2.1279728],[5.17333,2.0746396],[5.22667,2.0213063],[5.28,1.9679731],[5.33333,1.9146398],[5.38667,1.8613065],[5.44,1.8079732],[5.49333,1.7546399],[5.54667,1.7013065],[5.6,1.6479732],[5.65333,1.5946399],[5.70667,1.5413066],[5.76,1.4879732],[5.81333,1.4346399],[5.86667,1.3813066],[5.92,1.3279733],[5.97333,1.2746399],[6.02667,1.2213066],[6.08,1.1679733],[6.13333,1.1146399],[6.18667,1.0613066],[6.24,1.0079733],[6.29333,0.9546399],[6.34667,0.9013066],[6.4,0.8479733]],"c":"force2","w":2.4},{"t":"plot","o":[90,250],"sx":80,"sy":30,"pts":[[0,5.1239866],[6.4,5.1239866]],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[98,88.3],"s":"pure water: 1.33×10⁻⁵ M","c":"muted","size":11,"a":"start"},{"t":"circle","p":[570,212.6,5],"c":"force4"},{"t":"text","p":[560,216.6],"s":"NaCl 0.10 M: 1.8×10⁻⁹ M","c":"force4","size":11,"a":"end"}]}
---
Solubility of silver chloride as a function of the concentration of added chloride ion, on a logarithmic scale, calculated with the solubility product alone. As long as the added chloride is much less than $1.3\times10^{-5}\un{M}$ the solubility stays the same as in pure water; beyond that, the concentration of free silver ions decreases tenfold for every tenfold increase in chloride.
:::

The common ion effect is used to make a precipitation complete: by adding an excess of the precipitating reagent, the amount of salt that stays in solution becomes negligible. In analytical practice a precipitation is considered complete when it leaves in solution less than one thousandth of the ion to be removed.

::: approfondimento When the solubility product is not enough
Calculating the solubility from the solubility product is an approximation, which works well for very sparingly soluble salts and less well for the others. The main causes of the deviations are four.

- **Attractions between ions.** In a solution that contains many ions, even foreign ones, each ion is surrounded by ions of opposite charge that screen its charge: silver chloride is slightly more soluble in a solution of potassium nitrate than in pure water. The rigorous calculation uses **activities** in place of concentrations.
- **Ion pairs.** Some of the dissolved ions remain associated in neutral pairs, which do not count in the solubility product. For calcium sulfate, the solubility calculated from the solubility product, about $7\times10^{-3}\un{mol/L}$, is about half of that measured.
- **Reactions of the ions with water.** Carbonate, sulfide and phosphate ions react in part with water, and their concentration is lower than predicted: their salts are more soluble than the simple calculation says.
- **Complexes with the common ion.** Already at chloride concentrations of a few thousandths of a mole per litre, part of the dissolved silver is bound to chloride as $\mathrm{AgCl(aq)}$ and as $\mathrm{AgCl_2^-}$. In $0.10\un{M}$ sodium chloride the silver dissolved in all its forms is a few micromoles per litre, a thousand times more than the value calculated with the solubility product alone, which correctly gives only the concentration of the free $\mathrm{Ag^+}$ ions. At even higher chloride concentrations the total solubility grows, and silver chloride dissolves in concentrated hydrochloric acid.
:::

## Does it precipitate or not? {#precipitazione}

On mixing two solutions that contain the ions of a sparingly soluble salt, the salt precipitates only if the concentrations are high enough. To decide this we calculate the **reaction quotient** $Q$, which has the same form as the solubility product, but with the concentrations of the moment, immediately after mixing, instead of those at equilibrium:

- if $Q>K_\mathrm{sp}$ the solution is supersaturated, and the salt precipitates until $Q$ falls to the value of $K_\mathrm{sp}$;
- if $Q=K_\mathrm{sp}$ the solution is exactly saturated;
- if $Q<K_\mathrm{sp}$ the solution is unsaturated, and no precipitate forms.

::: esempio A drop of silver
We mix $10\un{mL}$ of $1.0\times10^{-3}\un{M}$ silver nitrate and $10\un{mL}$ of $1.0\times10^{-3}\un{M}$ sodium chloride. Does a precipitate form?

Mixing doubles the volume and halves the concentrations: $[\mathrm{Ag^+}]=[\mathrm{Cl^-}]=5.0\times10^{-4}\un{M}$. The quotient is $Q=(5.0\times10^{-4})^2=2.5\times10^{-7}$, more than a thousand times the solubility product, $1.77\times10^{-10}$. Silver chloride precipitates, and the solution becomes cloudy. This is the reaction by which chloride is recognised in water: traces of chloride ion are enough to see the white opalescence.
:::

::: figura precipitazione
{"w":640,"h":316,"items":[{"t":"axes","o":[90,260],"x":[510,""],"y":[215,""],"sx":60,"sy":26,"xt":[[1,"−7"],[2,"−6"],[3,"−5"],[4,"−4"],[5,"−3"],[6,"−2"],[7,"−1"]],"yt":[[1,"−7"],[2,"−6"],[3,"−5"],[4,"−4"],[5,"−3"],[6,"−2"],[7,"−1"]]},{"t":"text","p":[40,30],"s":"log [Ag⁺]","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,302],"s":"log [Cl⁻]","c":"ax","size":13,"a":"end"},{"t":"plot","o":[90,260],"sx":60,"sy":26,"pts":[[0.1,6.1479733],[6.1,0.1479733]],"c":"force2","w":2.6},{"t":"text","p":[438,241.2],"s":"[Ag⁺][Cl⁻] = Kₛₚ","c":"force2","size":12,"a":"start"},{"t":"text","p":[390,104],"s":"Q > Kₛₚ: precipitates","c":"force4","size":13},{"t":"text","p":[186,223.6],"s":"Q < Kₛₚ: unsaturated solution","c":"force3","size":13},{"t":"circle","p":[371.9,137.8,5],"c":"force4"},{"t":"text","p":[379.9,129.8],"s":"example in the text","c":"ax","size":11,"a":"start"}]}
---
The precipitation criterion for silver chloride, on the plane of the logarithms of the concentrations. Above the line $[\mathrm{Ag^+}][\mathrm{Cl^-}]=K_\mathrm{sp}$ the salt precipitates; below it, the solution is unsaturated. The dot marks the concentrations of the example.
:::

## Fractional precipitation {#frazionata}

When a solution contains several ions that form sparingly soluble salts with the same reagent, on adding the reagent little by little the first salt to precipitate is the one that requires the lowest concentration of reagent. If the solubility products are different enough, the ions can be separated almost completely: this is **fractional precipitation**.

::: figura frazionata
{"w":700,"h":254,"items":[{"t":"text","p":[380,22],"s":"[Ag⁺] at which precipitation starts, anions 0.010 M (mol/L)","c":"ax","size":12},{"t":"line","p":[206,34,206,196],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[206,214],"s":"10⁻¹⁵","c":"muted","size":11},{"t":"line","p":[278,34,278,196],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[278,214],"s":"10⁻¹³","c":"muted","size":11},{"t":"line","p":[350,34,350,196],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[350,214],"s":"10⁻¹¹","c":"muted","size":11},{"t":"line","p":[422,34,422,196],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[422,214],"s":"10⁻⁹","c":"muted","size":11},{"t":"line","p":[494,34,494,196],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[494,214],"s":"10⁻⁷","c":"muted","size":11},{"t":"line","p":[566,34,566,196],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[566,214],"s":"10⁻⁵","c":"muted","size":11},{"t":"text","p":[160,58],"s":"AgI","c":"ax","size":13,"a":"end"},{"t":"rect","p":[170,45,69.5,22],"c":"force2","r":1},{"t":"text","p":[160,96],"s":"AgBr","c":"ax","size":13,"a":"end"},{"t":"rect","p":[170,83,206.2,22],"c":"force2","r":1},{"t":"text","p":[160,134],"s":"AgCl","c":"ax","size":13,"a":"end"},{"t":"rect","p":[170,121,296.9,22],"c":"force2","r":1},{"t":"text","p":[160,172],"s":"Ag₂CrO₄","c":"ax","size":13,"a":"end"},{"t":"rect","p":[170,159,396.9,22],"c":"force","r":1},{"t":"text","p":[380,240],"s":"the slow addition of Ag⁺ precipitates the anions one after the other, starting from the most insoluble","c":"muted","size":11}]}
---
Concentration of silver ion at which the precipitation of silver iodide, bromide, chloride and chromate starts, in solutions containing $0.010\un{M}$ of the anion. The thresholds differ by many orders of magnitude.
:::

::: esempio The Mohr method
In the Mohr method, introduced in 1856 to determine chloride, the solution is titrated with silver nitrate in the presence of a small amount of potassium chromate. A solution contains $0.010\un{M}$ chloride ion and $0.010\un{M}$ chromate ion. Calculate the concentration of silver ion at which each salt starts to precipitate, and the concentration of chloride left when silver chromate starts to precipitate.

Silver chloride starts to precipitate when $[\mathrm{Ag^+}]=K_\mathrm{sp}/[\mathrm{Cl^-}]$, that is, $1.8\times10^{-8}\un{M}$. Silver chromate, brick red, when $[\mathrm{Ag^+}]^2[\mathrm{CrO_4^{2-}}]=K_\mathrm{sp}$, that is, at $[\mathrm{Ag^+}]\simeq1.1\times10^{-5}\un{M}$, the square root of $1.12\times10^{-10}$: six hundred times more. At that point the chloride left is $K_\mathrm{sp}/[\mathrm{Ag^+}]\simeq1.7\times10^{-5}\un{M}$: $99.8\%$ of the chloride has already precipitated. The appearance of the red colour signals the end of the titration.
:::

## Solubility and acids {#ph}

Many sparingly soluble salts contain anions that react with the hydrogen ions of acids: hydroxides, carbonates, sulfides, phosphates, fluorides. An acid removes the anion from the solubility equilibrium, and the salt dissolves to compensate. Magnesium hydroxide, the milk of magnesia used against stomach acidity, is almost insoluble in water, $K_\mathrm{sp}=5.61\times10^{-12}$; in the acid of the stomach it dissolves, because the hydroxide ions react with the hydrogen ions to form water:

$$\mathrm{Mg(OH)_2(s)}+2\,\mathrm{H^+(aq)}\longrightarrow\mathrm{Mg^{2+}(aq)}+2\,\mathrm{H_2O(l)}.$$

Calcium carbonate dissolves in acids and releases carbon dioxide; this can be seen by letting a drop of vinegar fall on a piece of marble, which fizzes. The carbon dioxide dissolved in water too, which makes it weakly acidic, dissolves calcium carbonate, turning it into soluble hydrogencarbonate:

$$\mathrm{CaCO_3(s)}+\mathrm{CO_2(aq)}+\mathrm{H_2O(l)}\rightleftharpoons\mathrm{Ca^{2+}(aq)}+2\,\mathrm{HCO_3^-(aq)}.$$

Rainwater, on passing through the soil, becomes richer in carbon dioxide produced by roots and microorganisms, and hollows out limestone rocks. When that water drips into the air of a cave, which is poorer in carbon dioxide, the gas escapes, the equilibrium shifts to the left and calcium carbonate is deposited, layer upon layer, in stalactites and stalagmites. Acids and bases will be studied in the chapter [Acids, bases and pH](unit:chemistry-21).

::: quotidiano Limescale in the kettle
The water of many aqueducts is “hard”: it contains calcium and hydrogencarbonate ions, taken from the limestone rocks it has crossed. When it is heated, the dissolved carbon dioxide becomes less soluble and escapes, and the equilibrium between calcium carbonate and hydrogencarbonate shifts towards the solid: limescale is deposited on the bottom of the kettle, on the heating elements of washing machines and in hot water pipes. To remove it we use a weak acid, such as vinegar or citric acid, which dissolves the carbonate and releases carbon dioxide.
:::

## Precipitation at work {#applicazioni}

Precipitation is one of the most widely used tools for removing unwanted ions from water. In treatment plants the phosphate in waste water, which in lakes feeds the excessive growth of algae, is precipitated by adding salts of iron(III) or aluminium, which form sparingly soluble phosphates. The heavy metals of industrial waters, such as lead, cadmium and chromium, are removed by precipitating them as hydroxides or as sulfides, some of which have tiny solubility products. In some plants hard water is softened by adding calcium hydroxide and sodium carbonate, which precipitate the calcium as carbonate and the magnesium as hydroxide.

Other precipitations are unwanted. The most common kidney stones are made of calcium oxalate, $K_\mathrm{sp}\simeq2\times10^{-9}$, which precipitates when the concentrations of calcium and oxalate in the urine exceed the saturation limit; drinking plenty of water, by diluting the urine, reduces the reaction quotient and the risk. Scale of barium sulfate and calcium carbonate in oil wells and heat exchangers is a costly technical problem, which is fought with additives able to bind the ions or to slow down the growth of the crystals.

## The qualitative analysis of cations {#analisi}

Before modern instruments became widespread, the presence of metals in a sample was recognised by a sequence of selective precipitations, **qualitative analysis**. The cations were divided into groups by adding different reagents in order. Hydrochloric acid precipitated the sparingly soluble chlorides of silver, lead and mercury(I); hydrogen sulfide in acidic conditions precipitated the least soluble sulfides, such as those of copper, cadmium and bismuth; in basic conditions other sulfides and the hydroxides precipitated, such as those of iron, aluminium, zinc and nickel; ammonium carbonate finally precipitated calcium, strontium and barium, leaving the alkali metals in solution. Each group was then separated and analysed with specific reactions, often based on the formation of coloured complexes.

The scheme uses the very principles of this chapter: the choice of the anion and of the pH decides which solubility products are exceeded. Today the same metals are determined by atomic spectroscopy or mass spectrometry, which are faster and more sensitive; qualitative analysis remains, however, a formative exercise, because it forces us to reason about equilibria.

## Complex ions {#complessi}

Silver chloride, almost insoluble in water, dissolves easily in a solution of ammonia. The silver ions bind to two ammonia molecules and form a **complex ion**, diamminesilver:

$$\mathrm{Ag^+(aq)}+2\,\mathrm{NH_3(aq)}\rightleftharpoons\mathrm{[Ag(NH_3)_2]^+(aq)}.$$

The formation of the complex removes silver ions from the solubility equilibrium, as acids remove basic anions, and more silver chloride dissolves. The equilibrium of formation is characterised by a **formation constant**, $K_\mathrm f=[\mathrm{Ag(NH_3)_2^+}]/([\mathrm{Ag^+}][\mathrm{NH_3}]^2)$, which for this complex is about $1.6\times10^7$. Combining the two constants we find that in $1.0\un{M}$ ammonia almost five hundredths of a mole of silver chloride dissolve per litre, more than three thousand times as much as in pure water.

::: figura complessi
{"w":640,"h":306,"items":[{"t":"axes","o":[90,250],"x":[520,""],"y":[210,""],"sx":250,"sy":2000,"xt":[[0.5,"0.5"],[1,"1.0"],[1.5,"1.5"],[2,"2.0"]],"yt":[[0.02,"0.02"],[0.04,"0.04"],[0.06,"0.06"],[0.08,"0.08"]]},{"t":"text","p":[40,30],"s":"solubility of AgCl (mol/L)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"concentration of ammonia (mol/L)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[90,250],"sx":250,"sy":2000,"pts":[[0,0],[0.025,0.0012024],[0.05,0.0024049],[0.075,0.0036073],[0.1,0.0048097],[0.125,0.0060122],[0.15,0.0072146],[0.175,0.008417],[0.2,0.0096195],[0.225,0.0108219],[0.25,0.0120243],[0.275,0.0132268],[0.3,0.0144292],[0.325,0.0156317],[0.35,0.0168341],[0.375,0.0180365],[0.4,0.019239],[0.425,0.0204414],[0.45,0.0216438],[0.475,0.0228463],[0.5,0.0240487],[0.525,0.0252511],[0.55,0.0264536],[0.575,0.027656],[0.6,0.0288584],[0.625,0.0300609],[0.65,0.0312633],[0.675,0.0324657],[0.7,0.0336682],[0.725,0.0348706],[0.75,0.036073],[0.775,0.0372755],[0.8,0.0384779],[0.825,0.0396803],[0.85,0.0408828],[0.875,0.0420852],[0.9,0.0432876],[0.925,0.0444901],[0.95,0.0456925],[0.975,0.046895],[1,0.0480974],[1.025,0.0492998],[1.05,0.0505023],[1.075,0.0517047],[1.1,0.0529071],[1.125,0.0541096],[1.15,0.055312],[1.175,0.0565144],[1.2,0.0577169],[1.225,0.0589193],[1.25,0.0601217],[1.275,0.0613242],[1.3,0.0625266],[1.325,0.063729],[1.35,0.0649315],[1.375,0.0661339],[1.4,0.0673363],[1.425,0.0685388],[1.45,0.0697412],[1.475,0.0709436],[1.5,0.0721461],[1.525,0.0733485],[1.55,0.0745509],[1.575,0.0757534],[1.6,0.0769558],[1.625,0.0781583],[1.65,0.0793607],[1.675,0.0805631],[1.7,0.0817656],[1.725,0.082968],[1.75,0.0841704],[1.775,0.0853729],[1.8,0.0865753],[1.825,0.0877777],[1.85,0.0889802],[1.875,0.0901826],[1.9,0.091385],[1.925,0.0925875],[1.95,0.0937899],[1.975,0.0949923],[2,0.0961948]],"c":"force3","w":2.6},{"t":"circle","p":[340,153.8,5],"c":"force3"},{"t":"text","p":[330,145.8],"s":"1.0 M: 0.048 mol/L","c":"ax","size":11,"a":"end"},{"t":"text","p":[586,240],"s":"in pure water: 1.3×10⁻⁵ mol/L","c":"muted","size":11,"a":"end"}]}
---
Solubility of silver chloride in solutions of ammonia, calculated with the solubility product and the formation constant of the diamminesilver complex. In $1\un{M}$ ammonia the solubility is more than three thousand times that in pure water.
:::

Complex ions are everywhere in chemistry: haemoglobin carries oxygen by binding it to an iron complex, the deep blue colour that appears on adding ammonia to a solution of copper sulfate is that of the complex $\mathrm{[Cu(NH_3)_4]^{2+}}$, and many anti-cancer drugs are platinum complexes.

::: storia The fixing of photographs
In the first photographs the images, imprinted by light on layers of silver salts, continued to blacken in daylight, because the unexposed grains of salt remained sensitive. In 1819 John Herschel had discovered that sodium thiosulfate, then called hyposulfite, dissolves sparingly soluble silver salts; twenty years later, as soon as the first photographic processes were announced, he proposed using it to remove the unexposed salt and make the images stable. Thiosulfate forms with silver a very stable complex, $\mathrm{[Ag(S_2O_3)_2]^{3-}}$, with a formation constant of about $3\times10^{13}$, enough to dissolve silver bromide, the least soluble of the salts used in film. “Fixing” with thiosulfate remained a step of every black-and-white chemical photograph for a century and a half.
:::

## Common mistakes {#errori}

::: errore The solid in the expression of the constant
The solid does not appear in the solubility product. Its amount is irrelevant, provided there is some; a saturated solution in contact with a gram or a kilogram of silver chloride has the same concentration of ions.
:::

::: errore Forgetting the coefficients
For calcium fluoride $[\mathrm{F^-}]=2s$, and in the solubility product it appears squared: $K_\mathrm{sp}=s\,(2s)^2=4s^3$. Writing $K_\mathrm{sp}=s^2$ leads to a solubility wrong by many orders of magnitude.
:::

::: errore Smaller solubility product, less soluble salt
The comparison holds only between salts of the same type. Silver chromate has a solubility product a hundred times smaller than silver chloride and is five times more soluble.
:::

::: errore The common ion changes the constant
The common ion reduces the solubility and leaves unchanged the solubility product, which depends only on temperature. The concentrations of the single ions change, and their product stays the same.
:::

::: errore Mixing without diluting
When two solutions are mixed the total volume grows, and the concentrations of both ions decrease. The quotient $Q$ must be calculated with the concentrations after mixing.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- The solubility rules indicate qualitatively which salts are soluble; the solubility product gives the quantitative answer.
- A sparingly soluble salt in equilibrium with its saturated solution obeys $K_\mathrm{sp}=[\mathrm M^{m+}]^a[\mathrm X^{x-}]^b$; the solid does not appear in the expression.
- For salts $\mathrm{AB}$ $K_\mathrm{sp}=s^2$, for salts $\mathrm{AB_2}$ or $\mathrm{A_2B}$ $K_\mathrm{sp}=4s^3$, for salts $\mathrm{AB_3}$ or $\mathrm{A_3B}$ $K_\mathrm{sp}=27s^4$.
- Solubility products put solubilities in order only for salts of the same stoichiometric type.
- A common ion reduces the solubility; the solubility product stays unchanged.
- A salt precipitates if the quotient $Q$, calculated with the concentrations after mixing, exceeds $K_\mathrm{sp}$.
- Fractional precipitation separates ions whose salts have very different solubility products.
- Acids increase the solubility of salts with basic anions; the formation of complex ions increases the solubility of the salts of the metals that form them.
:::

## Glossary {#glossario}

- **Heterogeneous equilibrium**: equilibrium between substances in different phases, such as a solid and its solution.
- **Solubility product**, $K_\mathrm{sp}$: equilibrium constant of the dissolution of a sparingly soluble salt, product of the concentrations of the ions raised to their respective coefficients.
- **Molar solubility**: moles of salt that dissolve in one litre of saturated solution.
- **Common ion effect**: decrease in the solubility of a salt in a solution that already contains one of its ions.
- **Reaction quotient**, $Q$: expression with the same form as the equilibrium constant, calculated with the concentrations of the moment.
- **Fractional precipitation**: separation of ions by successive precipitation with the same reagent.
- **Titration**: determination of the amount of a substance by measuring the volume of a solution of known concentration that reacts with it.
- **Complex ion**: species formed by a metal ion bound to molecules or ions that donate pairs of electrons to it.
- **Formation constant**, $K_\mathrm f$: equilibrium constant of the formation of a complex ion.
- **Hard water**: water with high concentrations of calcium and magnesium ions.

## Exercises {#esercizi}

Useful data, solubility products at $25\,^\circ\mathrm{C}$: $\mathrm{AgCl}$ $1.77\times10^{-10}$; $\mathrm{AgBr}$ $5.35\times10^{-13}$; $\mathrm{AgI}$ $8.52\times10^{-17}$; $\mathrm{BaSO_4}$ $1.08\times10^{-10}$; $\mathrm{CaF_2}$ $3.45\times10^{-11}$; $\mathrm{Mg(OH)_2}$ $5.61\times10^{-12}$; $\mathrm{Fe(OH)_3}$ $2.79\times10^{-39}$. Formation constant of $\mathrm{[Ag(NH_3)_2]^+}$: $1.6\times10^7$.

::: esercizio Writing the expressions [base]
Write the solubility equilibrium and the expression of the solubility product for $\mathrm{AgBr}$, $\mathrm{PbI_2}$, $\mathrm{Ca_3(PO_4)_2}$ and $\mathrm{Fe(OH)_3}$.
>>> soluzione
$K_\mathrm{sp}=[\mathrm{Ag^+}][\mathrm{Br^-}]$; $K_\mathrm{sp}=[\mathrm{Pb^{2+}}][\mathrm{I^-}]^2$; $K_\mathrm{sp}=[\mathrm{Ca^{2+}}]^3[\mathrm{PO_4^{3-}}]^2$; $K_\mathrm{sp}=[\mathrm{Fe^{3+}}][\mathrm{OH^-}]^3$. In each equilibrium the solid is on the left and the hydrated ions on the right, with the coefficients of the formula.
:::

::: esercizio Soluble or not [base]
Using the solubility rules, establish which of the salts $\mathrm{KNO_3}$, $\mathrm{BaSO_4}$, $\mathrm{AgCl}$, $\mathrm{Na_2CO_3}$, $\mathrm{CaCO_3}$ and $\mathrm{NH_4Cl}$ are soluble in water.
>>> soluzione
The soluble ones are $\mathrm{KNO_3}$, $\mathrm{Na_2CO_3}$ and $\mathrm{NH_4Cl}$, which contain alkali metal ions, ammonium or nitrate. The sparingly soluble ones are $\mathrm{BaSO_4}$, an exception to the rule for sulfates, $\mathrm{AgCl}$, an exception to the rule for chlorides, and $\mathrm{CaCO_3}$, like almost all carbonates.
:::

::: esercizio Silver bromide [base]
Calculate the molar solubility of silver bromide and compare it with that of silver chloride.
>>> soluzione
$s=\sqrt{5.35\times10^{-13}}\simeq7.3\times10^{-7}\un{mol/L}$, about eighteen times less than silver chloride, $1.33\times10^{-5}\un{mol/L}$. The two salts are of the same type, and comparing the solubility products is enough to put them in order.
:::

::: esercizio Barium sulfate in water [base]
Calculate the solubility of barium sulfate, $M=233.39\un{g/mol}$, in moles and in milligrams per litre.
>>> soluzione
$s=\sqrt{1.08\times10^{-10}}\simeq1.04\times10^{-5}\un{mol/L}$, that is, about $2.4\un{mg/L}$. It is because of this very low solubility that barium sulfate can be given as a contrast medium for X-rays of the intestine, even though dissolved barium ions are toxic.
:::

::: esercizio Water or sodium sulfate [base]
Is barium sulfate more soluble in pure water or in a solution of sodium sulfate? Explain without calculations.
>>> soluzione
In pure water. In the solution of sodium sulfate the sulfate ion, a common ion, is already present: the product $[\mathrm{Ba^{2+}}][\mathrm{SO_4^{2-}}]$ reaches the value of $K_\mathrm{sp}$ with far fewer barium ions in solution.
:::

::: esercizio Calcium fluoride [medio]
Calculate the concentration of fluoride ion in a saturated solution of calcium fluoride, and compare it with the fluoride concentration recommended in drinking water for the prevention of tooth decay, about $1\un{mg/L}$, with $M(\mathrm F)=19.00\un{g/mol}$.
>>> soluzione
$s\simeq2.05\times10^{-4}\un{mol/L}$ and $[\mathrm{F^-}]=2s\simeq4.1\times10^{-4}\un{mol/L}$, that is, about $7.8\un{mg/L}$. Water that flows over rocks rich in fluorite may contain more fluoride than is recommended.
:::

::: esercizio From the solubility to the product [medio]
The solubility of silver chromate, $\mathrm{Ag_2CrO_4}$, $M=331.73\un{g/mol}$, is $21.7\un{mg/L}$ at $25\,^\circ\mathrm{C}$. Calculate its solubility product.
>>> soluzione
$s=0.0217/331.73\simeq6.54\times10^{-5}\un{mol/L}$; $[\mathrm{Ag^+}]=2s$, $[\mathrm{CrO_4^{2-}}]=s$, and $K_\mathrm{sp}=4s^3\simeq1.12\times10^{-12}$.
:::

::: esercizio Does it precipitate? [medio]
We mix equal volumes of barium chloride and sodium sulfate, both $2.0\times10^{-4}\un{M}$. Does a precipitate form? And if the two solutions were $2.0\times10^{-6}\un{M}$?
>>> soluzione
After mixing the concentrations are halved. In the first case $Q=(1.0\times10^{-4})^2=1.0\times10^{-8}$, greater than $1.08\times10^{-10}$: barium sulfate precipitates. In the second $Q=(1.0\times10^{-6})^2=1.0\times10^{-12}$, smaller than $K_\mathrm{sp}$: the solution stays clear.
:::

::: esercizio Silver chloride and salt [medio]
Calculate the solubility of silver chloride in a $0.010\un{M}$ solution of calcium chloride, which releases two chloride ions per formula unit.
>>> soluzione
The concentration of chloride is $0.020\un{M}$, and $s=K_\mathrm{sp}/0.020\simeq8.9\times10^{-9}\un{mol/L}$, fifteen hundred times less than in pure water.
:::

::: esercizio Milk of magnesia [medio]
Calculate the molar solubility of magnesium hydroxide, $M=58.32\un{g/mol}$, the concentration of hydroxide ion in the saturated solution and the mass of hydroxide dissolved in one litre.
>>> soluzione
From $K_\mathrm{sp}=4s^3$ we obtain $s=\sqrt[3]{K_\mathrm{sp}/4}\simeq1.12\times10^{-4}\un{mol/L}$; $[\mathrm{OH^-}]=2s\simeq2.2\times10^{-4}\un{mol/L}$; the mass dissolved is about $6.5\un{mg}$ per litre. The rest of the medicine is a suspension of solid, which dissolves in the acid of the stomach.
:::

::: esercizio Separating iodide and chloride [avanzato]
A solution contains $0.010\un{M}$ iodide and $0.010\un{M}$ chloride. Silver nitrate is added slowly. Which salt precipitates first? What fraction of the iodide stays in solution when silver chloride starts to precipitate?
>>> soluzione
Silver iodide starts to precipitate at $[\mathrm{Ag^+}]\simeq8.5\times10^{-15}\un{M}$, the chloride at $1.8\times10^{-8}\un{M}$. When the second starts, the iodide left is $K_\mathrm{sp}(\mathrm{AgI})/[\mathrm{Ag^+}]$, that is, about $4.8\times10^{-9}\un{M}$, less than five parts in ten million of the initial amount: the separation is practically complete.
:::

::: esercizio Completing a precipitation [avanzato]
To remove the chloride from a $0.10\un{M}$ solution we add silver nitrate so as to leave an excess of silver ion of $1.0\times10^{-3}\un{M}$. Calculate the concentration of chloride that stays in solution and the fraction removed.
>>> soluzione
$[\mathrm{Cl^-}]=K_\mathrm{sp}/[\mathrm{Ag^+}]\simeq1.8\times10^{-7}\un{M}$. Less than two parts per million of the initial chloride are left: more than $99.99\%$ of it has been removed.
:::

::: esercizio Silver chloride in ammonia [avanzato]
The dissolution of silver chloride in ammonia can be written as $\mathrm{AgCl(s)}+2\,\mathrm{NH_3}\rightleftharpoons\mathrm{[Ag(NH_3)_2]^+}+\mathrm{Cl^-}$, with constant $K=K_\mathrm{sp}K_\mathrm f$. Calculate $K$ and the solubility in $1.0\un{M}$ ammonia, taking into account that each mole dissolved consumes two moles of ammonia.
>>> soluzione
The product of the two constants is $K\simeq2.8\times10^{-3}$. At equilibrium $[\mathrm{Ag(NH_3)_2^+}]=[\mathrm{Cl^-}]=s$ and $[\mathrm{NH_3}]=1.0-2s$, and $s^2/(1.0-2s)^2=K$. Taking the square root, $s/(1.0-2s)\simeq0.053$, from which $s\simeq0.048\un{mol/L}$, about three thousand six hundred times the solubility in pure water.
:::

::: esercizio The limits of the simple calculation [avanzato]
Calculate the solubility of iron(III) hydroxide with the relation $K_\mathrm{sp}=27s^4$, and the concentration of hydroxide ion that would result. Compare it with the concentration of hydroxide ion in pure water, $1.0\times10^{-7}\un{M}$. Which calculation is more correct?
>>> soluzione
We obtain $s=\sqrt[4]{K_\mathrm{sp}/27}\simeq1.0\times10^{-10}\un{mol/L}$ and $[\mathrm{OH^-}]=3s\simeq3\times10^{-10}\un{M}$, much less than that already present in the water. The concentration of hydroxide ion is fixed by the water, $1.0\times10^{-7}\un{M}$, and so $[\mathrm{Fe^{3+}}]=K_\mathrm{sp}/(10^{-7})^3\simeq2.8\times10^{-18}\un{M}$. The simple relation holds only when the ions from the salt prevail over those coming from other sources.
:::

::: esercizio One gram of salt [avanzato]
Calculate the minimum volume of water needed to dissolve $1.00\un{g}$ of silver chloride and $1.00\un{g}$ of silver bromide, $M=187.77\un{g/mol}$. What do the results suggest about washing precipitates with water?
>>> soluzione
Silver chloride dissolves to the extent of $1.33\times10^{-5}\times143.32\simeq1.9\times10^{-3}\un{g/L}$, and about $520\un{L}$ are needed; the bromide to the extent of $7.3\times10^{-7}\times187.77\simeq1.4\times10^{-4}\un{g/L}$, and about $7300\un{L}$ are needed. Washing a precipitate with a few tens of millilitres of water loses a negligible amount of it; in the most accurate analyses the washing is done with a dilute solution containing a common ion, to reduce the losses still further.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 18-1–18-7. The numerical data come from the following sources.

1. Solubility products at $25\,^\circ\mathrm{C}$: table *Solubility Product Constants* of the CRC Handbook of Chemistry and Physics.
2. Formation constants of the complexes of silver with ammonia and thiosulfate: A. E. Martell and R. M. Smith, *Critical Stability Constants*, Plenum, in the NIST SRD 46 version.
3. Molar masses: IUPAC/CIAAW standard atomic weights. Recommended concentration of fluoride in drinking water: guidelines of the World Health Organization.
4. For the history and the methods: K. F. Mohr (1856); J. F. W. Herschel, Edinb. Phil. J. 1 (1819) 8, and communications of 1839.
