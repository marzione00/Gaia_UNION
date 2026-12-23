---
id: m18
titolo: Where the equation goes wrong
sottotitolo: Five cases in which Henderson–Hasselbalch gives the wrong value
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:masso
concetti: Henderson-Hasselbalch equation; apparent pH; ionic strength; dilution of a buffer; polyprotic acid; buffer capacity
fonti: R. G. Bates, Determination of pH: Theory and Practice, 2nd edition, Wiley, 1973, chapters 2 and 4; K. S. Pitzer, Activity Coefficients in Electrolyte Solutions, 2nd edition, CRC Press, 1991, chapter 3; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapter 9; W. Stumm, J. J. Morgan, Aquatic Chemistry, 3rd edition, Wiley, 1996, chapter 3; Book of the galaxy, chapter “Buffer solutions”, section “Common mistakes”
---

## What the equation assumes {#assume}

The Henderson–Hasselbalch equation is obtained from the dissociation constant in three steps, and each step carries an assumption with it.

The first is the use of concentrations in place of activities, which holds at low ionic strength.

The second is the identification of the equilibrium concentrations with the nominal ones, that is, with those weighed out, which holds when the dissociation of the acid and the hydrolysis of the conjugate base are negligible compared with the quantities present.

The third is the neglect of the ions of water, which holds when the concentrations of the pair are large compared with $10^{-7}$ molar.

The buffer register gathers on one page the five cases in which one of the three assumptions falls, and Pietro Sandri has everyone who enters the laboratory copy it out.

## First case: ionic strength {#ionica}

It is the most frequent case and the least serious.

At an ionic strength of 0.1 molar the activity coefficients of monovalent ions are about 0.78, and the equation written with concentrations gives a pH that departs from the measured one by about 0.1 units for a pair made of a neutral acid and a monovalent base.

The size of the departure depends on the charges of the two species. For the pair of acetic acid and acetate, which goes from neutral to monovalent, the departure is about 0.11 units at an ionic strength of 0.1. For the pair of dihydrogenphosphate and hydrogenphosphate, which goes from monovalent to divalent, it is about 0.33 units, three times as much.

The correction is made with the extended Debye–Hückel law or, in practice, by measuring the pH and correcting by addition. The register prescribes the second way for all operational buffers and the first for publishable work.

## Second case: very dilute buffers {#diluiti}

Below the millimolar level the equation ceases to hold, because the concentrations of the pair approach those of the ions of water.

The limiting case is instructive. An acetate buffer at $10^{-7}$ molar in all, with the two species equimolar, ought to have pH 4.74 according to the equation. The exact calculation, which imposes the charge balance together with the mass balances, gives pH 6.89, that is, more than two units higher.

The reason is that at those concentrations water dominates: the hydrogen ions that water supplies are more numerous than those that the pair can exchange, and the pH approaches that of pure water.

The practical rule that the laboratory applies is that below the millimolar level one solves the complete system and above it one uses the equation.

## Third case: pairs with extreme constants {#estreme}

For a very strong or a very weak acid, the second assumption falls even at ordinary concentrations.

Consider an acid with $K_a = 10^{-2}$, that is, pKa 2, and a 0.010 molar buffer with the two species equimolar. The equation would give pH 2.00. The exact calculation gives 2.55, because at that pH the dissociation of the acid is so extensive that the equilibrium concentrations depart a great deal from the nominal ones.

The rule, which the register gives, is that the equation holds when $K_a$ is small compared with the concentration of the pair. For $K_a$ greater than a hundredth of the concentration, the exact calculation is compulsory.

The symmetrical case concerns pairs whose conjugate base is not weak enough, and the rule is the same with $K_b$ in place of $K_a$.

## Fourth case: polyprotic acids {#poliprotici}

For an acid with several protons, the equation holds for one dissociation at a time, and only if the successive constants are sufficiently far apart.

For phosphoric acid, with pKa values at 2.15, 7.20 and 12.35, the separation is five units and the approximation holds: a buffer at pH 7.0 contains practically only the two central species, and the other two are negligible.

For citric acid, with pKa values at 3.13, 4.76 and 6.40, the separation is about 1.6 units, and at pH 4.76 four species are present in place of two, two of them in small quantities. The equation applied to the second dissociation is right for the equimolar mixture, where the two errors compensate, and is wrong by one to three tenths towards the ends of the range.

For an acid with constants even closer together, such as succinic acid with pKa values of 4.21 and 5.61, separated by 1.4 units, the equation is not usable and the complete treatment is needed.

## Fifth case: buffers with a volatile component {#volatile}

The case of the carbonate system is the fifth, and it is the one that cost {{colonia}} a circuit.

The equation presupposes that the quantities of the two species remain the ones weighed out, and for the carbonate system this requires that carbon dioxide does not escape. In a closed vessel the condition holds; in a ventilated circuit the acid component is lost.

The equation remains formally true: the pH goes on being given by the ratio between the species present. What falls is the use made of it, that is, calculating the pH from the quantities weighed out instead of from the residual ones.

The same limit concerns buffers that precipitate, such as phosphate in the presence of calcium, and those that are metabolised, such as acetate in the greenhouses.

## How to recognise when the exact calculation is needed {#riconoscere}

The register sums up in five checks, to be made before using the equation.

Is the concentration of the pair above the millimolar level?

Is the constant small compared with the concentration, that is, $K_a < C/100$?

Are the successive constants, for a polyprotic acid, at least three units apart?

Is the ionic strength below 0.05 molar, or has the correction been applied?

Do the species of the pair stay in the solution, without evaporating, precipitating or being consumed?

Five answers in the affirmative authorise the equation. One in the negative requires the exact calculation or direct measurement, and the laboratory prefers the second, because it takes five minutes against the thirty of the first.

## What to do when the equation falls {#cade}

The five cases have different remedies, and the register lines them up with the time that each requires.

**For ionic strength**, two ways. The correction with the extended Debye–Hückel law requires ten minutes of calculation and a knowledge of the size parameters of the ions. Direct measurement with correction by addition requires fifteen minutes in the laboratory and no parameter. The register prescribes the second for operational buffers.

**For dilute buffers**, the exact calculation. The system to be solved comprises the dissociation constant, the ionic product of water, the mass balance on the pair and the charge balance: four equations in four unknowns, which reduce to a cubic equation in $[\mathrm{H^+}]$ and are solved numerically in a few seconds.

**For pairs with extreme constants**, the same exact calculation, with the same structure.

**For polyprotic acids with constants close together**, the complete calculation with all the species, which for a triprotic acid gives a quintic equation. The laboratory uses a program written by Pietro Sandri.

**For buffers with volatile or reactive components**, no calculation is a remedy: periodic measurement of the capacity is needed, because the real composition departs from the nominal one in an unpredictable way.

The last case is the one that the register considers most important, because it is the only one in which the remedy is a procedure instead of a calculation.

## A rule that sums up {#regola}

The module closes with the rule that Pietro repeats to those who enter the laboratory.

The Henderson–Hasselbalch equation is exact when it is used with activities and with equilibrium concentrations. Everything that makes it go wrong is the use of nominal concentrations in place of equilibrium activities, and the five cases of the module are five different ways in which that substitution falls.

The reformulation is useful because it reduces five rules to one. Faced with a new case, the question to ask is whether the nominal concentrations coincide with the equilibrium activities, and the answer is obtained by asking what could make the two differ: ions that attract one another, water that contributes, species that dissociate too much, other species of the same family, components that leave.

## Questions {#esercizi}

::: esercizio The divalent pair [medio]
Why is the departure due to ionic strength greater for the phosphate pair than for the acetate one?
>>> soluzione
Because the phosphate pair goes from a monovalent ion to a divalent one, and the activity coefficient of a divalent ion departs from one much more than that of a monovalent one. The departure is about three times greater.
:::

::: esercizio The extremely dilute buffer [avanzato]
Why does an equimolar acetate buffer at $10^{-7}$ molar in all have pH 6.89 instead of 4.74?
>>> soluzione
Because at that concentration the hydrogen ions supplied by water exceed those that the pair can exchange, so the pH is dominated by the self-ionisation of water and approaches 7.
:::

::: esercizio The acid that is too strong [avanzato]
Why does the equation go wrong for an acid with $K_a = 10^{-2}$ in a 0.010 molar buffer?
>>> soluzione
Because at that pH the dissociation of the acid is extensive, so the equilibrium concentrations depart a great deal from the nominal ones. The equation presupposes that the two coincide, and the condition requires $K_a$ to be small compared with the concentration.
:::

::: esercizio The five checks [medio]
List the five checks to be made before using the equation.
>>> soluzione
Concentration above the millimolar level; constant small compared with the concentration; successive constants at least three units apart; ionic strength low or corrected; species that stay in solution without evaporating, precipitating or being consumed.
:::
