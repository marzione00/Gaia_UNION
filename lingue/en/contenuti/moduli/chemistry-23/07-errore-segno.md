---
id: m07
titolo: The sign reversed
sottotitolo: A mistake about the direction of the current, and how it is recognised
tipo: errore
livello: applica
minuti: 40
luogo: sito:serre
concetti: anode; cathode; electromotive force; electrolysis; galvanic cell; corrosion
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 20-2 and 20-8; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2nd edition, Wiley, 2001, chapter 1; D. A. Jones, Principles and Prevention of Corrosion, 2nd edition, Prentice Hall, 1996, chapter 4; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “Common mistakes”
---

## The episode {#episodio}

The electrode notebook reports the episode on page thirty-one, with Ivan Horvat’s signature and a date in the fourth year.

The greenhouses of {{colonia}} have an impressed-current cathodic protection system on the buried irrigation pipes, installed after two sections had been pierced by corrosion.

The system was fitted by a team that had done the same job on the main pipelines, with the same diagram. After one terrestrial year, the protected section showed perforations at six points in its 2.8 millimetre wall, that is, a corrosion rate of 2,800 micrometres per year, more than twenty times that of the unprotected section A.

## What had happened {#successo}

The diagnosis took ten minutes and a multimeter.

The power supply had been connected the wrong way round: the positive pole to the pipe and the negative one to the buried anode. In that configuration the pipe is the anode of the system, that is, the seat of oxidation, and the imposed current speeds up its dissolution instead of preventing it.

The quantitative sum confirms it. With a current of 1.8 amperes distributed over a section of four hundred metres of two-inch pipe, the loss of iron is

$$m = \frac{I\,t\,M}{nF} = \frac{1.8 \times 3.156\times10^{7} \times 55.85}{2 \times 96{,}485} = 16{,}440 \ \text{g all'anno} ,$$

that is, 16.4 kilograms of iron per year. Distributed uniformly over the surface of the section, which is 64 square metres, they would be 33 micrometres per year; concentrated at the points where the current prefers to leave, they give the rates measured.

The system, designed to protect, had worked as an electrolytic cell that was dissolving the pipe.

## Why the mistake is possible {#possibile}

The notebook devotes a page to the reason why this mistake is made, because it is instructive.

The difficulty lies in the fact that the names of the electrodes and the signs of the poles do not correspond in the same way in a galvanic cell and in an electrolytic one.

| | Galvanic cell | Electrolytic cell |
|---|---|---|
| Anode | oxidation, negative pole | oxidation, positive pole |
| Cathode | reduction, positive pole | reduction, negative pole |

In every row the reaction is constant: the anode is always where something is oxidised. The sign changes, because in a galvanic cell the electrons are produced by the reaction and in an electrolytic cell they are imposed from outside.

For cathodic protection, the structure to be protected must be the cathode, so it has to be connected to the negative pole of the power supply. The very name says so, and the team had fitted it the opposite way.

## The rule that the notebook prescribes {#regola}

After the episode, the acceptance procedure for every cathodic protection system requires three checks before it is put into service.

**The check on the connection**, with the multimeter on direct voltage between the structure and the anode: the structure must turn out negative with respect to the anode.

**The check on the potential**, with the buried reference electrode: the potential of the structure must fall, compared with the value with the system off, instead of rising.

**The check after twenty-four hours**, because the potential settles slowly and an immediate reading can deceive.

The second check is the decisive one, because it does not depend on the conventions about names. If the potential falls, the protection works; if it rises, the system is corroding the structure.

Ivan points out to new technicians that the second check takes thirty seconds and would have saved four hundred metres of pipe.

## The general form of the mistake {#forma}

The mistake has a form that the notebook states like this: trusting a name instead of a measurement.

The word “cathodic” in cathodic protection says exactly what to do, and anyone who reads it without remembering what cathode means may fit the system the wrong way round. The name is correct, and remains useless to those who do not understand it.

The same form appears elsewhere in the chapter. The oxidising agent is the species that is reduced, and calling it oxidising leads one to think the opposite. The anode of a galvanic cell is negative and that of an electrolytic cell positive, and anyone who remembers the sign instead of the definition gets one of the two cases wrong.

The remedy is always the same: going back to the definition, which is a single one and holds everywhere, instead of to the consequence, which changes from case to case.

## Questions {#esercizi}

::: esercizio The right connection [base]
To which pole of the power supply must a structure to be protected cathodically be connected, and why?
>>> soluzione
To the negative pole, because the structure must be the cathode, that is, the seat of reduction. In an electrolytic cell the cathode is connected to the negative pole.
:::

::: esercizio The decisive check [medio]
Why is the check on the potential more reliable than the one on the connection?
>>> soluzione
Because it measures the effect instead of the configuration, so it stays independent of the conventions about names and of the correctness of the diagram. If the potential of the structure falls compared with the value with the system off, the protection works.
:::

::: esercizio The name that deceives [medio]
Which other pair of terms in the chapter presents the same difficulty as “cathodic protection”?
>>> soluzione
Oxidising agent and reducing agent: the oxidising agent is the species that is reduced, and the reducing agent the one that is oxidised. The names describe the effect on the other species instead of their own fate.
:::

::: esercizio The sum for the loss [avanzato]
With a current of 1.8 amperes dissolving iron as iron(II), how many kilograms are lost in a terrestrial year?
>>> soluzione
$m = I\,t\,M/(nF) = 1.8 \times 3.156\times10^{7} \times 55.85/(2 \times 96{,}485) = 1.64\times10^{4}$ grams, that is, 16.4 kilograms.
:::
