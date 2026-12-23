---
id: m08
titolo: Strong or concentrated?
sottotitolo: Three voices discuss the acidic gases of the lava lake; the reader weighs the arguments
tipo: dialogo
livello: applica
minuti: 30
luogo: raro:lava
concetti: strong acids and bases; weak acids and acid constant; Lewis acids and bases; polyprotic acids and carbonic acid; pH and pOH; dilution and pH
fonti: Book of the galaxy, chapter “Acids, bases and pH”, sections on strong acids, on weak acids and on Lewis; acidity constants at 25 °C from standard tables of analytical chemistry (sulfur dioxide pK₁ ≈ 1.86, carbon dioxide pK₁ ≈ 6.35)
c-ka1s: 10^(-1.86)
c-xs: (-ka1s+sqrt(ka1s^2+4*ka1s*0.01))/2
c-phs: -log10(xs)
c-als: 100*xs/0.01
c-phc: -log10(sqrt(10^(-6.35)*0.01))
c-phc1: -log10(sqrt(10^(-6.35)*0.034))
---
## The scene {#scena}

The observation point on the lava lake is a platform of dark rock, a few hundred metres from the edge. The wind brings in waves a whitish mist that stings the throat and fogs the visors. Davide Orsini has to decide which filters to fit on the masks of the maintenance team; Hana Rautio has collected samples of the condensate of the mist; Selin Arıkan knows the gases of volcanoes. The three discuss while they wait for the wind to change.

## The dialogue {#dialogo}

**Davide.** The lake’s probe says that the main gases, apart from steam, are carbon dioxide, sulfur dioxide and hydrochloric acid. Hydrochloric acid is a strong acid, the other two are weak. So the problem is the hydrochloric, and the filters should be chosen for that.

**Hana.** “Strong” doesn’t mean “dangerous”, and it doesn’t mean “very acidic” either. A strong acid is one that gives up its proton in water almost completely; a weak acid gives it up only in part. It’s a property of the molecule, measured by the acidity constant. How acidic the mist is depends also on how much gas has dissolved in each droplet, that is, on the concentration.

**Davide.** But at the same concentration the strong one is always more acidic.

**Hana.** Yes, and that’s the point to start from. The difference, though, may be large or small. In the laboratory, at 25 degrees, I’ve prepared three solutions with the same concentration, a hundredth of a mole per litre. Hydrochloric acid has a pH of 2.00. Sulfur dioxide, which in water forms an acid with a $\mathrm{p}K_1$ of about 1.86, has a pH of {{phs|2}}. Carbon dioxide has a pH of {{phc|2}}.

**Selin.** So sulfur dioxide is almost as strong as the hydrochloric.

**Hana.** At that concentration, yes. Its acidity constant is large, about a hundredth, that is, of the same order as the concentration. In these conditions the square-root approximation falls, and solving the equation of second degree one finds that about {{als|0}}% of the molecules have given up the proton. For an acid with such a large constant, “weak” is almost a misleading word. Carbon dioxide, with a constant tens of thousands of times smaller, really is weak.

**Davide.** So it’s a question of comparing the constant with the concentration.

**Hana.** Exactly. When the concentration is much greater than the constant, a weak acid dissociates little. When it’s of the same order or smaller, it dissociates a lot. Diluting a weak acid makes it dissociate more: in a very dilute droplet of mist even sulfur dioxide gives up almost all its first protons.

**Selin.** I’d like to add something that from a volcanologist’s point of view counts more than the constants. Sulfur dioxide in the air doesn’t stay as it is. In the hours and days after the emission it’s oxidised and becomes sulfur trioxide and then sulfuric acid, which is strong in its first dissociation. On terrestrial volcanoes, the acid fog that forms downwind, the one they call “vog” in Hawaii, is largely made of droplets of sulfuric acid. What you measure today in the condensate isn’t what you’ll find tomorrow further away.

**Davide.** And the carbon dioxide? If it’s so weak, can we neglect it?

**Selin.** As an acid yes, for the masks. As a gas no. Carbon dioxide is denser than air and collects in hollows and caves near volcanoes. The danger is asphyxia, far more than acidity. A filter for acid gases doesn’t protect you from an atmosphere without oxygen.

**Hana.** There’s also a chemical reason why the filters capture sulfur dioxide and carbon dioxide well, although they’re molecules without protons. They’re Lewis acids: they accept a pair of electrons from a base. Filters for acid gases contain bases, for example carbonates or hydroxides, which react with them. The hydrochloric, which is instead a Brønsted acid, reacts with the same bases by giving up its proton. The practical result is similar.

**Davide.** Then my conclusion was right for the wrong reason?

**Hana.** In part. The hydrochloric has to be filtered, but sulfur dioxide is no less important just because the table calls it weak. And there’s one last comparison that makes things clear. Water saturated with carbon dioxide at one atmosphere, about 0.034 moles per litre, has a pH of about {{phc1|1}}. A solution of hydrochloric acid a hundred times more dilute than the one before, $1.0 \times 10^{-4}$ moles per litre, has a pH of 4.0. A concentrated weak acid can be more acidic than a dilute strong one.

## The reader judges {#giudizio}

The dialogue contains statements of varying solidity. Try to classify them before reading the comment.

1. “Hydrochloric acid is strong, so it is the main problem” (Davide, at the beginning).
2. “At the same concentration the strong one is always more acidic” (Davide).
3. “For an acid with such a large constant, weak is almost a misleading word” (Hana).
4. “What you measure today in the condensate isn’t what you’ll find tomorrow” (Selin).
5. “A concentrated weak acid can be more acidic than a dilute strong one” (Hana).

**Comment.** The first statement confuses strength with danger and with concentration: it is a weak inference. The second is correct, and it is the right comparison for defining strength. The third is correct and useful, provided one remembers that the classification into strong or weak remains defined by the constant, whatever the pH of a particular solution. The fourth introduces a piece of information that equilibrium constants do not contain, that is, the chemical transformation of the gases over time, and it is decisive for safety. The fifth is correct and well supported by the numbers.

## Check questions {#controllo}

::: esercizio The equation of second degree [medio]
Verify the pH of the 0.010 mol/L solution of sulfur dioxide, with $K_1 = 10^{-1.86}$, by solving the equation for $x = [\mathrm{H_3O^+}]$. Why would the square-root approximation give a wrong result?
>>> soluzione
One solves $x^2/(0.010 - x) = K_1$, that is, $x^2 + K_1 x - 0.010\,K_1 = 0$, and finds $x \approx {{xs|3}}$ mol/L, pH {{phs|2}}. The approximation $x = \sqrt{K_1 C}$ would give about 0.012 mol/L, more than the acid present: the assumption that a small fraction dissociates is false, because the constant is of the same order as the concentration.
:::

::: esercizio Strong or concentrated [base]
Arrange from the most acidic to the least acidic: hydrochloric acid $1.0 \times 10^{-4}$ mol/L; carbon dioxide 0.034 mol/L; sulfur dioxide 0.010 mol/L.
>>> soluzione
Sulfur dioxide (pH about {{phs|1}}), carbon dioxide (pH about {{phc1|1}}), hydrochloric acid (pH 4.0). The order depends on the constants and on the concentrations together.
:::

::: esercizio Two kinds of acid in the filter [medio]
Write the reaction of hydrochloric acid and that of carbon dioxide with the hydroxide ion of a filter. Which is a Brønsted reaction and which a Lewis one?
>>> soluzione
$\mathrm{HCl} + \mathrm{OH^-} \rightarrow \mathrm{Cl^-} + \mathrm{H_2O}$: transfer of a proton, a Brønsted reaction. $\mathrm{CO_2} + \mathrm{OH^-} \rightarrow \mathrm{HCO_3^-}$: the hydroxide ion gives up a pair of electrons to the carbon, a reaction between a Lewis acid and a Lewis base.
:::
