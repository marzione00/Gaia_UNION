---
id: m05
titolo: Twenty measurements of a pin
sottotitolo: Five operators, one caliper and a register to be read with care before deciding whether a part is good
tipo: dati
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: random errors and systematic errors; mean, standard deviation and uncertainty of the mean; compatibility between measurements; resolution, sensitivity and calibration; significant figures
fonti: JCGM 200:2012, International vocabulary of metrology (VIM), entries on repeatability and reproducibility; ISO 14253-1:2017, Geometrical product specifications. Decision rules for verifying conformity or nonconformity with specifications; the data of the register are invented
c-ma: (12.30+12.32+12.30+12.30)/4
c-me: (12.30+12.28+12.30+12.32)/4
c-mi: (12.24+12.24+12.26+12.24)/4
c-mn: (12.30+12.30+12.32+12.30)/4
c-mt: (12.30+12.30+12.80+12.28)/4
c-mt3: (12.30+12.30+12.28)/3
c-m20: (4*ma+4*me+4*mi+4*mn+4*mt)/20
c-m15: (4*ma+4*me+4*mn+3*mt3)/15
c-ss15: (12.30-m15)^2*10+(12.32-m15)^2*3+(12.28-m15)^2*2
c-sd15: sqrt(ss15/14)
c-se15: sd15/sqrt(15)
c-dif: m15-mi
---
## The register {#registro}

In the inhabited outpost nearest to the colony there is the workshop that produces the spare parts for the drills. A steel pin must have a diameter of 12.30 millimetres, with a tolerance of 5 hundredths more or less: a thicker pin does not enter its seat, a thinner one is loose and wears out. Before fitting a batch, the head of the workshop asked five operators to measure the same pin four times each, with the same caliper, which reads hundredths of a millimetre. The register, in millimetres, contains these values.

| Operator | First | Second | Third | Fourth | Mean |
|---|---|---|---|---|---|
| Ada | 12.30 | 12.32 | 12.30 | 12.30 | {{ma|3}} |
| Emeka | 12.30 | 12.28 | 12.30 | 12.32 | {{me|3}} |
| Ivo | 12.24 | 12.24 | 12.26 | 12.24 | {{mi|3}} |
| Nora | 12.30 | 12.30 | 12.32 | 12.30 | {{mn|3}} |
| Tomas | 12.30 | 12.30 | 12.80 | 12.28 | {{mt|3}} |

The mean of all twenty values is {{m20|3}} millimetres, within the tolerance. The head of the workshop would be ready to approve the pin. Nora Lindqvist, called in to check the register, asks him to wait.

## First reading: a value out of place {#anomalo}

The first detail leaps to the eye: Tomas’s third measurement, 12.80, deviates by half a millimetre from all the others. No pin changes diameter by half a millimetre between one measurement and the next, and no random dispersion of the caliper reaches that value. The most probable explanation is a reading mistake: on the vernier caliper the main scale has half-millimetre divisions in some models, and a distracted operator may read the wrong mark. Tomas, when asked, confirms that he read in a hurry.

A value like this is called an outlier. Eliminating it is legitimate only when the cause is known, as in this case, and the choice has to be written in the register. Eliminating a value only because we do not like it, without a physical reason, is one of the most serious forms of manipulation of data, because it cancels precisely the measurements that might reveal a problem. Without the outlier Tomas’s mean becomes {{mt3|3}} millimetres, in line with the others.

## Second reading: a different operator {#operatore}

The second detail is subtler. Ivo’s four measurements are consistent with one another, with a dispersion similar to that of the others, but their mean, {{mi|3}} millimetres, is about six hundredths lower than that of his colleagues. Ivo measured with the same repeatability as the others, and yet in a different way.

The difference is systematic, linked to the operator. Emeka, watching him, finds the cause: Ivo tightens the jaws of the caliper hard and rests them on the pin at a slight angle, near the tip instead of at the base, where the caliper is stiffer. The jaws bend and the caliper reads a smaller diameter. Ivo’s measurements are precise and inaccurate, the textbook example of a systematic error that repetition cannot discover. What discovered it was the comparison with other operators, that is a test of reproducibility.

## Third reading: the corrected result {#risultato}

Once the outlier has been excluded, for the known cause, and Ivo’s measurements, for the mistake of method identified, fifteen values remain. Their mean is {{m15|3}} millimetres and their standard deviation {{sd15|3}} millimetres; the uncertainty of the mean, with fifteen measurements, is about {{se15|3}} millimetres.

To this statistical uncertainty is added that of the instrument. The caliper has a resolution of two hundredths of a millimetre and a calibration certificate that declares an uncertainty of one hundredth. Combining the various items in quadrature, the overall uncertainty of the diameter turns out to be about a hundredth of a millimetre, dominated by the instrument more than by statistics.

## The decision {#decisione}

Does the pin conform to the specification? The diameter estimated, about 12.30 millimetres, is right at the centre of the interval admitted, from 12.25 to 12.35, and the uncertainty of one hundredth is small compared with the tolerance of five. The pin conforms with a wide margin.

The situation would be different if the diameter estimated fell close to a limit. A pin measured as 12.34 millimetres with an uncertainty of 0.01 might in reality be 12.36, out of tolerance. The international standards on the verification of conformity ask for a decision rule to be established in advance. A prudent rule narrows the acceptance interval by a guard band equal to the uncertainty, and accepts only parts measured between 12.26 and 12.34; a permissive rule does the opposite. The choice depends on the cost of an error in the two directions: a good pin discarded costs little, a bad pin fitted on a drill may cost much more.

## What the register teaches {#lezione}

The mean of all the values, {{m20|3}}, was within the tolerance by chance: Tomas’s outlier, too high, partly compensated Ivo’s measurements, which were too low. A superficial check would have approved the pin for the wrong reason, and Ivo’s method would have gone on producing wrong measurements on all the later batches. Reading a register means looking at the data one by one, grouping them by operator, instrument and day, and looking for the causes of what does not add up, before calculating a mean.

## Check questions {#controllo}

::: esercizio Ivo’s difference [base]
By how much does Ivo’s mean differ from the mean of the fifteen correct values? Why is this difference systematic instead of random?
>>> soluzione
By about {{dif|3}} mm. It is systematic because all four of Ivo’s measurements are shifted in the same direction, with an internal dispersion as small as that of the others: the cause is his way of using the caliper, which acts on every measurement in the same way.
:::

::: esercizio To eliminate or to keep [medio]
One operator proposes eliminating Emeka’s measurement 12.32 as well, “because it raises the mean”. Is it legitimate? What distinguishes this case from Tomas’s value?
>>> soluzione
It is not legitimate. The value 12.32 is compatible with the normal dispersion of the measurements and has no known cause of error. Tomas’s value 12.80 was incompatible with any plausible dispersion and had an identified cause, the reading mistake. Eliminating values without a cause alters the result and cancels information.
:::

::: esercizio The guard band [medio]
With the prudent rule and an uncertainty of 0.01 mm, is a pin measured as 12.345 mm accepted? And with the simple rule, which accepts all the values measured between 12.25 and 12.35?
>>> soluzione
With the prudent rule no, because the acceptance interval narrows down to 12.34. With the simple rule yes. The part might have a real diameter of up to about 12.355, beyond the tolerance: the prudent rule reduces the risk of fitting defective parts.
:::
