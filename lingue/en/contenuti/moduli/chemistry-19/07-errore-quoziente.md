---
id: m07
titolo: The charge calculated the wrong way round
sottotitolo: A mistake about the reaction quotient, and the correction
tipo: errore
livello: applica
minuti: 35
luogo: sito:stazione
concetti: reaction quotient; equilibrium constant; reaction mixture; table of quantities; conversion
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 15-4; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6B; O. Levenspiel, Chemical Reaction Engineering, 3rd edition, Wiley, 1999, chapter 1; Book of the galaxy, chapter “Chemical equilibrium”, section “The reaction quotient”
---

## The batch that went backwards {#indietro}

The equilibrium register reports the episode on page forty-one, with Núria Bastida’s signature and a date in the colony’s third year.

The synthesis station had to produce a batch of acetate for painting the solar panels. The reactor still contained the bottoms of the previous batch, rich in ester, and the technician on duty decided to recover them by adding the new charge on top, saving himself an emptying.

After twelve hours the analysis showed less ester than before. The reactor had worked backwards, hydrolysing part of the product it contained.

## What the technician had calculated {#calcolato}

The technician had done a sum, and the sum was right. He had calculated the composition at equilibrium starting from the new charge, finding a conversion of sixty-seven per cent, and had concluded that the reactor would produce ester.

The mistake lay in the starting point. The calculation of the equilibrium composition says where the system will end up, and the comparison between that composition and the starting one says in which direction it will move. The technician had calculated the end point while neglecting the bottoms of the previous batch, that is, starting from a composition different from the real one.

Once the sum had been redone with the actual contents, the situation was this: 0.62 molar in ester, 0.48 in water, 0.18 in acid, 0.22 in alcohol. The quotient was

$$Q = \frac{0.62 \times 0.48}{0.18 \times 0.22} = 7.5 ,$$

against a constant of 4.1. The quotient exceeded the constant, so the system was going to move towards the reactants, hydrolysing the ester until the ratio was brought back to 4.1.

## The general form of the mistake {#forma}

The mistake has a form that keeps coming back, and the register states it like this: calculating the equilibrium from the charge being added instead of from the total contents.

It appears every time a reactor does not start empty, that is, almost always in continuous plants or in consecutive batches. The correction is simple to state and easy to forget: the quotient is calculated on the total contents of the vessel, residual quantities included.

A second form of the same mistake concerns recycles. When a stream of product is sent back to the inlet to recover the unconverted reactant, the reactor receives a mixture already rich in products, and the direction of the reaction at the inlet depends on the quotient of that mixture.

## How the sum is done properly {#bene}

The correct procedure has four steps, and in the station it is written on the panel beside the reactor.

The complete contents of the vessel after charging are measured or calculated, species by species, as concentrations.

The quotient is calculated with those concentrations and compared with the constant at the working temperature.

The table of amounts is set up with those concentrations as the initial row, and the sign of the extent is chosen on the basis of the comparison: positive extent if $Q$ is smaller than $K$, negative if it is greater.

The equation is solved and one checks that all the final concentrations are positive. A result with a negative concentration points to a sign error in the extent.

Applying the four steps to the case in the register: the table starts from the measured concentrations, the extent is negative, and the solution gives 0.57 molar of ester and 0.43 of water at equilibrium, with the acid risen to 0.23 and the alcohol to 0.27. The reactor was going to lose 0.05 molar of ester, and that is what it did.

## What was done afterwards {#dopo}

The solution adopted avoided emptying the reactor. Núria calculated that, by adding an excess of alcohol to the charge, the quotient would fall below the constant even in the presence of the bottoms.

With 0.62 of ester, 0.48 of water, 0.18 of acid and 1.10 of alcohol, the quotient is $0.62 \times 0.48/(0.18 \times 1.10) = 1.50$, well below 4.1: the reactor works towards the products, and the bottoms of the previous batch are recovered instead of being hydrolysed.

The excess alcohol is distilled off at the end and goes back to the head of the process. The procedure costs one more distillation and saves an emptying, and the balance, redone every year, remains in its favour.

## A related mistake {#imparentato}

Two pages later the register reports an episode with the same root and a different look, because the lesson is complete only when they are placed side by side.

The station was producing a salt by crystallisation, and the technician wanted to increase the yield by adding an excess of the common ion, that is, a substance that supplied one of the two ions of the salt. The reasoning was correct, and in the execution the excess was added before the dissolution instead of after it.

The effect was that the starting salt dissolved badly, because the solution was already saturated with respect to one of its ions, and half of the batch stayed undissolved at the bottom. The yield fell instead of growing.

The common root of the two episodes is the same: the reaction quotient depends on the contents of the vessel at the instant when one looks, and an addition that is useful at one moment can be harmful at another. The direction of a reaction is a property of the mixture at that instant.

Núria drew from it the rule that the station follows today: before every addition one writes down the quotient there will be afterwards, and compares it with the constant. The sum costs a minute and is done with the calculator on the panel.

## Questions {#esercizi}

::: esercizio The total contents [base]
What rule did the episode in the register produce?
>>> soluzione
That the reaction quotient is calculated on the total contents of the vessel after charging, including the residual quantities of the previous batch, instead of on the added charge alone.
:::

::: esercizio The sign of the extent [medio]
In a table of amounts, how does one decide whether the extent is positive or negative?
>>> soluzione
By comparing $Q$ with $K$: if $Q$ is smaller than $K$ the reaction proceeds towards the products and the extent is positive; if it is greater, it proceeds towards the reactants and the extent is negative.
:::

::: esercizio The excess of alcohol [avanzato]
Starting from 0.62 molar of ester, 0.48 of water and 0.18 of acid, how much alcohol is needed for the quotient to fall to 2.0?
>>> soluzione
$Q = 0.62 \times 0.48/(0.18 \times [\text{alcohol}]) = 2.0$, from which alcohol $= 0.2976/0.36 = 0.83$ molar.
:::

::: esercizio The negative concentration [medio]
Solving a table of amounts gives a final concentration of minus 0.05 molar. What has happened?
>>> soluzione
The wrong sign was chosen for the extent, or else the wrong root of the equation of second degree was used. The comparison between $Q$ and $K$ is checked again and the calculation is redone with the correct sign.
:::
