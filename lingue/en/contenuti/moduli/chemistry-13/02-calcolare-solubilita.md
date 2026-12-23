---
id: m02
titolo: From the constant to the solubility and back
sottotitolo: How to calculate the molar solubility of a salt from its solubility product, for salts with one, two or three ions of the same type, how to go the other way, why the solubility products of different salts are not compared directly and how temperature changes them, in the laboratory of the station on {{pianeta}}
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:stazione
concetti: solubility product; molar solubility; comparison of solubilities; solubility product and temperature; orders of magnitude
fonti: D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, section 8; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 18-1 and 18-2; Book of the galaxy, chapter “Solubility and heterogeneous equilibrium”, sections “From the solubility product to the solubility”, “From the solubility to the solubility product”, “Comparing solubilities” and “Solubility product and temperature”
---
## The station’s table {#tabella}

The weather station of {{pianeta}}, a few hours’ journey from {{colonia}}, has a small laboratory where the technicians analyse the dust and the crusts of salt collected on the plain. On the wall hangs a table of solubility products at 25 degrees, with values going from $10^{-5}$ to $10^{-39}$. Iker Olabarria takes the class there and proposes an exercise: ordering the salts in the table from the most soluble to the least soluble. The first attempts, made by reading only the numbers in the table, get the order wrong. The module explains why, and how it is done correctly.

## Salts with two ions {#ab}

For a salt made of a cation and an anion in a one-to-one ratio, such as silver chloride, barium sulfate or calcium carbonate, the dissolving of $s$ moles per litre releases $s$ moles of each ion. The solubility product is $K_{\mathrm{sp}} = s \cdot s = s^2$, and the solubility is its square root:

$$s = \sqrt{K_{\mathrm{sp}}} .$$

For barium sulfate, with $K_{\mathrm{sp}} = 1.08\cdot10^{-10}$, one obtains $s \approx 1.04\cdot10^{-5}$ moles per litre, about 2.4 milligrams per litre. For calcium carbonate, with $3.4\cdot10^{-9}$, about $5.8\cdot10^{-5}$ moles per litre, about six milligrams.

## Salts with three ions {#ab2}

For a salt such as calcium fluoride, $\mathrm{CaF_2}$, the dissolving of $s$ moles per litre releases $s$ moles of calcium and $2s$ of fluoride. The solubility product is

$$K_{\mathrm{sp}} = s\,(2s)^2 = 4s^3 , \qquad s = \sqrt[3]{\frac{K_{\mathrm{sp}}}{4}} .$$

With $K_{\mathrm{sp}} = 3.45\cdot10^{-11}$ one obtains $s \approx 2.05\cdot10^{-4}$ moles per litre, about 16 milligrams of calcium fluoride per litre. The same formula holds for salts such as silver chromate, $\mathrm{Ag_2CrO_4}$, in which the two identical ions are the cations: $K_{\mathrm{sp}} = (2s)^2 s = 4s^3$. A frequent mistake is to forget the two inside the bracket, and to write $s \cdot s^2$: the result is wrong by a factor of $\sqrt[3]{4} \approx 1.6$.

::: figura libro-ksp-s
{"w":680,"h":250,"items":[{"t":"text","p":[255,22],"s":"Kₛₚ","c":"ax","size":12},{"t":"text","p":[505,22],"s":"solubility (mol/L)","c":"ax","size":12},{"t":"text","p":[100,54],"s":"AgCl","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,54],"s":"AB","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,41,178.6,22],"c":"force2","r":1},{"t":"text","p":[334.6,57],"s":"1.77×10⁻¹⁰","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,41,78.7,22],"c":"force","r":1},{"t":"text","p":[484.7,57],"s":"1.33×10⁻⁵","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,92],"s":"BaSO₄","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,92],"s":"AB","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,79,166.8,22],"c":"force2","r":1},{"t":"text","p":[322.8,95],"s":"1.08×10⁻¹⁰","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,79,71.2,22],"c":"force","r":1},{"t":"text","p":[477.2,95],"s":"1.04×10⁻⁵","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,130],"s":"Ag₂CrO₄","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,130],"s":"A₂B","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,117,57.7,22],"c":"force2","r":1},{"t":"text","p":[213.7,133],"s":"1.12×10⁻¹²","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,117,127.1,22],"c":"force","r":1},{"t":"text","p":[533.1,133],"s":"6.54×10⁻⁵","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,168],"s":"CaF₂","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,168],"s":"AB₂","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,155,139.6,22],"c":"force2","r":1},{"t":"text","p":[295.6,171],"s":"3.45×10⁻¹¹","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,155,161.8,22],"c":"force","r":1},{"t":"text","p":[567.8,171],"s":"2.05×10⁻⁴","c":"ax","size":10,"a":"start"},{"t":"text","p":[100,206],"s":"Mg(OH)₂","c":"ax","size":13,"a":"end"},{"t":"text","p":[108,206],"s":"AB₂","c":"muted","size":10,"a":"start"},{"t":"rect","p":[150,193,96.2,22],"c":"force2","r":1},{"t":"text","p":[252.2,209],"s":"5.61×10⁻¹²","c":"ax","size":10,"a":"start"},{"t":"rect","p":[400,193,143.4,22],"c":"force","r":1},{"t":"text","p":[549.4,209],"s":"1.12×10⁻⁴","c":"ax","size":10,"a":"start"},{"t":"text","p":[340,236],"s":"bars on a logarithmic scale: Ag₂CrO₄ has the smallest Kₛₚ and is the more soluble of the silver salts","c":"muted","size":10}]}
---
Solubility products, on the left, and molar solubilities, on the right, of some sparingly soluble salts. The order of the solubility products coincides with that of the solubilities only for salts of the same stoichiometric type.
:::

## Salts with four or five ions {#altri}

For iron(III) hydroxide, $\mathrm{Fe(OH)_3}$, one has $K_{\mathrm{sp}} = s\,(3s)^3 = 27s^4$; for calcium phosphate, $\mathrm{Ca_3(PO_4)_2}$, $K_{\mathrm{sp}} = (3s)^3(2s)^2 = 108s^5$. The general rule, for a salt $\mathrm{A}_x\mathrm{B}_y$, is

$$K_{\mathrm{sp}} = x^x\,y^y\,s^{x+y} .$$

For iron hydroxide, with $2.8\cdot10^{-39}$, the formula gives $s \approx 1.0\cdot10^{-10}$ moles per litre. But the result has a problem, which the module on the limits discusses: the hydroxide ion concentration that would follow from it, $3\cdot10^{-10}$, is much smaller than the one already present in water, $10^{-7}$. In that case it is the water that fixes the hydroxide, and the simple formula has to be abandoned.

## The other way round {#inverso}

By measuring the solubility one obtains the solubility product. Lead iodide, a bright yellow salt, dissolves at 25 degrees to about $1.35\cdot10^{-3}$ moles per litre. Since it releases two iodides for every lead,

$$K_{\mathrm{sp}} = 4s^3 = 4 \times (1.35\cdot10^{-3})^3 \approx 9.8\cdot10^{-9} .$$

For very sparingly soluble salts the residue after evaporation would be too small to weigh, and the solubility is measured with more sensitive methods: the conductivity of the saturated solution, the light absorbed or emitted by one of the ions, or the potential of an electrode sensitive to one of them.

## A second example {#esempio}

The notebook of the analytical laboratory reports a measurement made by Sunniva Bakke on a saturated solution of silver chromate, the brick-red salt used as an indicator in titrations of chloride. Carefully evaporating a litre of saturated solution, Sunniva found a residue of 21.7 milligrams. Divided by the molar mass, 331.7 grams per mole, this gives $6.54\cdot10^{-5}$ moles per litre. The solution contains twice that amount of silver ions and the same amount of chromate ions, and the solubility product is $4s^3 \approx 1.12\cdot10^{-12}$, in agreement with the table. Measuring by weighing works here because the residue, a few tens of milligrams, is easily weighed with an analytical balance; for barium sulfate, with two milligrams per litre, many litres would have to be evaporated.

## The comparison that deceives {#confronto}

Let us go back to Iker’s exercise. Silver chloride has $K_{\mathrm{sp}} = 1.77\cdot10^{-10}$; silver chromate $1.12\cdot10^{-12}$, more than a hundred times smaller. Reading only the numbers, the chromate seems less soluble. But the molar solubilities say the opposite: $1.33\cdot10^{-5}$ moles per litre for the chloride, $6.5\cdot10^{-5}$ for the chromate, five times more. The solubility product of the chromate is smaller because it contains one factor more, a concentration squared, and a small number squared becomes smaller still. Solubility products can be compared directly only between salts of the same type, with the same number of ions of each kind; otherwise the solubilities have to be calculated.

| Salt | $K_{\mathrm{sp}}$ at 25 °C | Molar solubility | mg/L |
|---|---|---|---|
| calcium sulfate | $4.9\cdot10^{-5}$ | $7.0\cdot10^{-3}$ | about 960 |
| lead iodide | $9.8\cdot10^{-9}$ | $1.35\cdot10^{-3}$ | about 620 |
| calcium fluoride | $3.45\cdot10^{-11}$ | $2.05\cdot10^{-4}$ | about 16 |
| magnesium hydroxide | $5.6\cdot10^{-12}$ | $1.1\cdot10^{-4}$ | about 6.5 |
| silver chromate | $1.12\cdot10^{-12}$ | $6.5\cdot10^{-5}$ | about 22 |
| calcium carbonate | $3.4\cdot10^{-9}$ | $5.8\cdot10^{-5}$ | about 6 |
| silver chloride | $1.77\cdot10^{-10}$ | $1.33\cdot10^{-5}$ | about 1.9 |
| barium sulfate | $1.08\cdot10^{-10}$ | $1.04\cdot10^{-5}$ | about 2.4 |

## Moles or milligrams {#unita}

The table also shows a second deception: the order in moles per litre and the order in milligrams per litre can differ, because the molar masses are different. Silver chromate, with a molar mass of 332 grams per mole, dissolves more than calcium fluoride in milligrams, though it dissolves less in moles. Which of the two measures matters depends on the question: for the chemistry of reactions moles count, for whether a water is fit to drink or for the weight of a residue milligrams count.

## How much water for a gram {#litri}

Iker proposes a concrete way of feeling the differences: how much water does it take to dissolve a gram of each salt? It is enough to divide one gram by the solubility in grams per litre. For calcium sulfate about a litre is enough; for calcium fluoride about sixty; for silver chloride more than five hundred; for barium sulfate about four hundred. For iron(III) hydroxide, if the simple formula were used, it would take tens of millions of litres, a whole lake. The sum explains a rule of the analytical laboratory: a precipitate of silver chloride can be washed with a few tens of millilitres of water, losing a negligible fraction of the salt, while a precipitate of calcium sulfate, washed with the same water, would largely dissolve. For moderately soluble salts the washing is done with a solution that already contains one of the two ions.

## The fluoride of the plain {#fluoruro}

The dust of the plain around the station contains small crystals of fluorite, calcium fluoride. A student asks whether the water that runs over it, when in summer the snow melts, could become dangerous. The sum is immediate: water saturated with calcium fluoride contains $2.05\cdot10^{-4}$ moles per litre of calcium and twice that of fluoride, $4.1\cdot10^{-4}$ moles per litre, that is, about 7.8 milligrams of fluoride per litre. The guidelines for drinking water indicate a maximum of 1.5 milligrams per litre, beyond which teeth become stained and, in the long run, bones are weakened. Water in equilibrium with fluorite exceeds that value five times over. It is the reason why springs that run over fluorite-rich rocks on Earth have to be checked with attention, and why Halvor’s plant measures fluoride in every sample.

## Gypsum, a salt in between {#gesso}

Calcium sulfate stands at the boundary between sparingly soluble and soluble salts. Its solubility product, about $4.9\cdot10^{-5}$, gives a calculated solubility of about seven millimoles per litre, a little under a gram per litre. But gypsum really dissolves to about two grams per litre: twice as much. The difference arises from the fact that part of the dissolved calcium and sulfate stays joined in neutral pairs, excluded from the solubility product and included instead in the quantity of salt dissolved. For very sparingly soluble salts the effect is negligible; for moderately soluble ones, with doubly charged ions, it is large, and the solubility product has to be used with caution.

## A check with the units {#controllo}

Iker closes the lesson with a check that the students have to make on every result. The solubility product has dimensions that depend on the formula: for a one-to-one salt they are moles squared per litre squared, for a one-to-two moles cubed per litre cubed. This is why tables usually write it without units, taking concentrations in moles per litre for granted. The solubility obtained from it, on the other hand, is always in moles per litre, and is turned into grams by multiplying by the molar mass. A result expressed in moles squared, or a solubility larger than a few moles per litre for a salt described as sparingly soluble, immediately signals an error in the calculation.

## Temperature {#temperatura}

The solubility product is a constant only at a fixed temperature. For most salts it grows with temperature, because dissolving absorbs heat; silver chloride, for example, dissolves more than twenty times as much at a hundred degrees as at ten. Some salts are an exception: calcium carbonate and calcium hydroxide dissolve less when hot, and this is why limescale is deposited in kettles. Tables almost always give the values at 25 degrees; for the water in the tunnels of {{colonia}}, which runs at about ten degrees, Halvor Strand uses values corrected with measurements made at the right temperature.

## What to remember {#ricordare}

For a salt $\mathrm{A}_x\mathrm{B}_y$ in pure water, the solubility product is $x^x y^y s^{x+y}$: for one-to-one salts $s^2$, for one-to-two or two-to-one salts $4s^3$. Solubilities are compared by calculating them; solubility products only between salts of the same type. The tables hold at a precise temperature, and the solubility in moles and that in milligrams can give different orders. For moderately soluble salts with doubly charged ions, such as gypsum, ion pairs make the real solubility greater than the calculated one, and the solubility product becomes an estimate.

## Questions {#esercizi}

::: esercizio Magnesium hydroxide [medio]
Calculate the molar solubility of magnesium hydroxide, with $K_{\mathrm{sp}} = 5.61\cdot10^{-12}$, and the concentration of hydroxide ion in the saturated solution.
>>> soluzione
$s = \sqrt[3]{5.61\cdot10^{-12}/4} \approx 1.12\cdot10^{-4}$ moles per litre; $[\mathrm{OH^-}] = 2s \approx 2.2\cdot10^{-4}$ moles per litre.
:::

::: esercizio From the residue to the constant [medio]
A litre of saturated solution of strontium fluoride, $\mathrm{SrF_2}$, molar mass 125.6 grams per mole, contains 0.122 grams of salt. Calculate the solubility product.
>>> soluzione
$s = 0.122/125.6 \approx 9.7\cdot10^{-4}$ moles per litre; $K_{\mathrm{sp}} = 4s^3 \approx 3.7\cdot10^{-9}$.
:::
