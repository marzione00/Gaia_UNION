---
id: m04
titolo: The lamps of the lighthouse
sottotitolo: Analogy built among the rubble of a collapsed radio lighthouse, whose signal panel, made of a thousand small lamps, had gone dark a little at a time, to see how a constant probability of failure produces an exponential law, what a half-life means and where lamps and nuclei stop being alike
tipo: analogia
livello: base
minuti: 30
luogo: sito:faro
concetti: decay law and half-life; activity and decay chains
fonti: Book of the galaxy, chapter “Nuclei, decays and dating”, paragraphs “The law of radioactive decay”, “An experiment: decay with dice” and “Common mistakes”
c-dh: dayH
c-fr: 22.8/dayH
---
## The Riten lighthouse {#riten}

The Riten lighthouse was a radio lighthouse. It guided the ships of the first expedition to the site of {{colonia}}, 1.7 kilometres away, until the colony switched on its own and nobody repaired it any more; thirteen years ago the tower collapsed. At the top it carried, besides the aerial, a panel of a thousand small light sources, each with its own circuit, which marked the tower for the shuttles at night. Gualtiero Sormani, the engineer of {{colonia}}, goes with Arnaldo Sabatini among the rubble to recover the memory of the automatic register, which has stayed intact in a shielded box.

The panel had been replaced with a new one a little over three years before the collapse, and from then on the lighthouse’s automatic register noted, every day, how many sources were working. Gualtiero downloads it and shows it to Arnaldo: an almost perfect analogy with the decay of nuclei, and a good way of understanding where the analogy gives way.

## A thousand lamps and one probability {#probabilita}

The designers had chosen sources with no parts subject to wear. Each one, as long as it works, has every day the same small probability of failing, through a random defect of the circuit, and that probability stays the same on the first day and on the thousandth. The register shows that every day about one source in five hundred of those still lit went out. With a thousand sources lit, on average two went out a day; when five hundred were left, one a day; when two hundred were left, one every two and a half days.

It is the same rule as for unstable nuclei. The number of failures per day is proportional to the number of sources still lit, and the consequence is an exponential decrease. Arnaldo draws the graph: the lit sources go from a thousand to five hundred in about 350 days, from five hundred to two hundred and fifty in another 350, and so on. The **half-life** of the panel is about 350 Earth days, a little more than one of the planet’s years, and it does not depend on the number of sources. With ten thousand sources the panel would have taken the same time to halve.

## What a single lamp says {#singola}

Arnaldo picks out in the register a source that stayed lit for years and asks whether the day of its failure could have been predicted. Gualtiero answers that nobody could have said it. Every day the source had the same probability of going out as a source mounted the day before, and having already held out for a long time left it as far from failure as a new one. The half-life describes the population, and for a single source it says only that it had one chance in two of being still lit 350 days later.

For the same reason the register, read a few days apart, is irregular. One day four sources go out, the next day none. The fluctuations around the expected value are of the order of the square root of the number of events: if sixty are expected in a month, one often counts fifty-two or sixty-eight. With a thousand sources the curve is a little jagged; with a million sources it would be as smooth as a formula. A microgram of uranium contains millions of billions of nuclei, and this is why the law of decay, in real samples, is so regular.

## Lamps that age {#invecchiano}

Gualtiero then shows Arnaldo the register of another lighthouse, that of Elel, whose tower was marked by filament lamps. There the curve is different. In the first few weeks a few defective lamps failed; then for months almost none; then, after a certain number of hours of operation, the lamps began to burn out by the dozen, because the filament thins with use. Engineers call this shape the bathtub curve: early failures, a long quiet period, then wear. Filament lamps age, and their probability of failing grows with age.

Nuclei behave like the Riten sources, and never like the Elel lamps. Every measurement made on nuclei of different ages, up to nuclei formed billions of years ago in the oldest rocks, shows that the probability of decay stays the same. A nucleus has no parts that wear out, and stays identical to itself until the instant when it changes. This is the property that makes decay a clock.

## Where the analogy stops {#limiti}

The first difference concerns causes. A source of the lighthouse fails for a material reason, a defect, an impurity, a jump in voltage, which a microscope could find after the failure. A nucleus decays without an external cause: quantum mechanics gives the probability of the decay, and nothing more. The second concerns conditions. The lighthouse panel fails more often on the hottest days, when the light of the star beats down on the tower. The probability of decay of a nucleus stays the same in heat and in cold, under pressure and in vacuum, in a salt or in a metal, with differences that, in the few cases where they can be measured, are minute. The third concerns the result: a dead source stays a dead source, while a nucleus that decays becomes another nucleus, often unstable in its turn, and emits a particle that carries away energy.

Arnaldo proposes a last test: throwing a hundred dice, removing those that show a six and repeating. It is the same experiment as with the sources, with a probability of one sixth per throw and a half-life of about 3.8 throws. If every throw lasted six hours, says Arnaldo, the dice would halve in a little less than an Earth day; on the planet, where the day lasts {{dh|1}} hours, in about {{fr|2}} local days. Gualtiero prefers dice to the lighthouse sources: the panel needs a year to halve.

## The panel as a clock {#orologio}

Gualtiero proposes a game in reverse. Suppose we find among the rubble only the panel, without the register, and count the sources that still work: they are 120 out of a thousand. If the half-life is known, the count says how long the panel had been lit. The number of halvings that have passed is $\log_2(1000/120)\approx3.1$, and with 350 days per halving one obtains about 1070 days, a little less than three Earth years. The register, checked afterwards, confirms it: the panel had been mounted three years before the collapse.

Arnaldo recognises the reasoning of radiometric dating, with one difference: here the initial number of sources was known, written on the panel’s label. For a rock the initial number of radioactive nuclei is unknown, and it is reconstructed by counting the daughters, that is, by analogy, the dead sources. Gualtiero adds that the count carries an uncertainty with it: with 120 sources lit the fluctuations are about eleven, and the age comes out uncertain by about a month and a half. This is why laboratories count millions of atoms, and their dates have uncertainties of one part in a thousand.

## Check questions {#controllo}

::: esercizio The half-life of the panel [base]
Every day on average one source in 500 of those lit fails. What is the half-life of the panel?
>>> soluzione
The daily probability is $\lambda=1/500=0.002$ per day, and $T_{1/2}=\ln2/\lambda\approx0.693/0.002\approx347$ days.
:::

::: esercizio How many are left [base]
With a thousand sources at the start and a half-life of 350 days, how many sources are lit after 1050 days? And after 3500?
>>> soluzione
1050 days are three half-lives: about $1000/8=125$ sources are left. 3500 days are ten half-lives: about one is left.
:::

::: esercizio Fluctuations [medio]
In a month 60 failures are expected. Within what range does the number observed usually fall? And if the panel had a million sources, and 60,000 were expected?
>>> soluzione
Typical fluctuations are $\sqrt{60}\approx8$: usually between 52 and 68 failures, that is 13% of the expected value. With 60,000 failures expected the fluctuations are about 245, or 0.4%.
:::
