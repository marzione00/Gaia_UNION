---
id: m14
titolo: The target and the arrows
sottotitolo: The classic picture of precision and accuracy, how much it helps and where it hides the essential
tipo: analogia
livello: base
minuti: 25
luogo: raro:arco
concetti: random errors and systematic errors; mean, standard deviation and uncertainty of the mean; resolution, sensitivity and calibration; compatibility between measurements
fonti: JCGM 200:2012, International vocabulary of metrology (VIM), entries on accuracy, precision, trueness; Book of the galaxy, chapter “Measurements, units and uncertainty”
---
## Four targets in the dust {#bersagli}

Under the great rock arch to the north of the colony, where Nora Lindqvist’s team takes a break during outings, Nora draws four targets in the black dust with a stick. Then, with the point of the stick, she marks five shots in each. In the first the shots are close around the centre. In the second they are close to one another, but gathered in a corner, far from the centre. In the third they are scattered, but distributed around the centre. In the fourth they are scattered and far from the centre. “Here is the vocabulary of measurement in a drawing,” she says. It is an analogy found in almost all textbooks, and it is worth examining with care.

## Where the image works {#funziona}

**Two different qualities.** The target clearly separates two properties of measurements. The closeness of the shots to one another is precision; the closeness of their group to the centre is accuracy, which the international vocabulary calls trueness when it refers to the mean of many measurements. The second target, with the shots close together and shifted, is the picture of the pin measured by Ivo: precise and inaccurate measurements.

**Two types of error.** The shift of the group with respect to the centre is the systematic error; the dispersion of the shots around the centre of the group is the random error. An archer with a crooked sight always hits the same wrong point, like an instrument with a wrong calibration; an archer with a trembling hand scatters the shots, like an operator with variable reflexes.

**The mean corrects only one of the two.** If the centre of the group of shots of the third target is calculated, we obtain a point close to the centre: the mean has cancelled the random errors. If the same is done with the second target, the centre of the group stays far from the centre of the target, however many shots are fired. The picture makes visible in an instant the rule that the second chapter explains with formulas.

**The remedy depends on the defect.** For the first archer a steadier hand is needed, that is a less noisy instrument or more measurements; for the second a straightened sight is needed, that is a calibration. Practising by shooting many arrows does not help the one who has a crooked sight.

## Where the image stops working {#smette}

**The centre is invisible.** In archery the centre of the target is painted, and anyone can see how far the shots are from it. In a measurement the centre, that is the true value, is precisely what is not known. A metrologist sees only the shots, and has to understand where the centre is and whether the group is far from it. If Nora rubbed out the circles of the second target, the five close shots would seem an excellent measurement. The systematic error is discovered only with an external reference: another method, a standard, a comparison between laboratories.

**Uncertainty includes what is not seen.** The picture suggests that the quality of a measurement is read from the dispersion of the shots. The uncertainty of a measurement, however, also includes the estimate of the possible systematic errors, invisible in the dispersion: the calibration of the stopwatch, the temperature of the caliper, the delay of a light gate. An honest uncertainty budget contains items that no drawn target could represent.

**Shots in the same hole.** A very precise archer may hit the same hole several times, and the target no longer shows the dispersion. The same happens with an instrument of coarse resolution, which always gives the same reading: the apparent dispersion is zero, but the uncertainty is not. The target, with arrows of negligible thickness, hides this case.

**The target moves.** In archery the target stays still. In a measurement the measurand may change during the measurement, like the temperature of the ground under the probe, or may be badly defined, like a diameter measured by each operator at a different section of the pin. Then the scattered shots depend on the fact that every arrow aims at a different centre, more than on the archer.

**One dimension only.** The target is two-dimensional, while most measurements give a single number. Dispersion on a plane and dispersion on a line follow different rules: it is a technical detail, but enough to advise against using the drawing to calculate anything.

## A second drawing: the heap of stones {#mucchio}

Ivo proposes another picture, closer to the work of the laboratory. Every measurement is a stone dropped along a line traced in the dust, at the point indicated by the reading. After a hundred measurements the stones form a heap, high in the centre and low at the sides: it is the histogram of the readings, which for many instruments has the shape of a bell. The width of the heap represents the standard deviation of the single measurements; the position of its top represents the mean.

The heap adds two pieces of information to the target. The first is the difference between the width of the heap and the uncertainty on the position of its top. With ten stones the top is hard to locate; with a hundred it is located about three times better, with a thousand about ten times better, because the uncertainty of the mean decreases like the inverse of the square root of the number of measurements. The width of the heap stays the same instead, whatever the number of stones: it depends on the instrument and on the operator.

The second is the shape. A heap with two tops suggests two populations of measurements, for example two operators with different habits or an instrument that jumps between two states; a heap with a long tail on one side suggests a disturbance that acts in one direction only, like a friction that always delays the stopping of a stopwatch. The target, with five shots, hides both things.

The heap, however, shares the main defect of the target. The line in the dust too has a zero, and nobody knows whether that zero corresponds to the true value: a perfectly symmetrical heap may be all shifted to one side. To know where the true value is an external reference is still needed.

## What to keep {#tenere}

The target remains the best picture for remembering the difference between precision and accuracy and between random and systematic error, and for understanding why the mean corrects the former and leaves the latter intact. It has to be abandoned when we pass to uncertainty: in real measurement the centre is hidden, and the metrologist’s most important work is to estimate where it might be with respect to the shots that are seen. Nora ends the break by rubbing out with her foot the circles of the four targets and leaving only the shots. “This,” she says, “is the real situation.”

## Check questions {#controllo}

::: esercizio Which target [base]
To which of the four targets does each situation correspond? a) A thermometer calibrated with care but with noisy readings. b) A stable electronic caliper with its zero shifted. c) A hand-held stopwatch with a clock that runs fast.
>>> soluzione
a) Third target: shots scattered around the centre. b) Second target: shots close together and shifted. c) Fourth target: the operator’s reflexes scatter the shots and the clock that runs fast shifts them all in the same direction.
:::

::: esercizio The circles rubbed out [medio]
With the circles rubbed out, how can we discover that the close shots of the second target are far from the centre? Propose two ways referring to a real measurement.
>>> soluzione
By comparing the instrument with a standard of known value, that is by calibrating it; or by measuring the same quantity with a different method, which has different systematic errors, and comparing the results within the uncertainties.
:::
