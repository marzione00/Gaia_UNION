---
id: m16
titolo: Report on the paper cones
sottotitolo: An assignment in scientific writing, with the data of a measurement made beside the boundary stone of the harbour, the structure required and the scheme with which the report is marked
tipo: relazione
livello: base
minuti: 60
luogo: minore:cippo
concetti: terminal velocity; quadratic drag; measuring forces; equilibrium condition
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Drag in a medium and terminal velocity” and “Case studies and experimental activities”; J. R. Taylor, An Introduction to Error Analysis (University Science Books, second edition 1997); measurements by Mei Zhou’s class, invented data built for the assignment
c-v1: sqrt(2*0.001*g/(pPa*0.029/(8.314*T)*1*0.0095))
c-ve: sqrt(2*0.001*9.80665/(1.2*1*0.0095))
c-tau: sqrt(2*0.001*g/(pPa*0.029/(8.314*T)*1*0.0095))/g
---
## The assignment {#consegna}

Mei Zhou’s class made a simple measurement, beside the stone that marks the boundary of the harbour, on a windless morning. From a height of 2.00 m they dropped paper cones, the paper filters of the canteen’s coffee machines, stacked one inside the other in growing numbers, from one to five, and timed the fall. Every filter has a mass of about one gram and a diameter of eleven centimetres. The question of the measurement is whether the terminal velocity of the cones grows with the square root of the mass, as the law of quadratic drag predicts, given that when the filters are stacked the mass grows and the shape stays the same.

The assignment asks every student to write a laboratory report of one or two pages, with the data of the table, following the structure indicated and taking account of the marking scheme.

## The data {#dati}

Every time is the mean of five falls, measured with a hand-held stopwatch. The dispersion of the five measurements, given beside the mean, is half the difference between the longest and the shortest time.

| filters stacked | mass (g) | mean time of fall (s) |
|---:|---:|---:|
| 1 | 1.0 | 9.5 ± 0.3 |
| 2 | 2.0 | 6.9 ± 0.2 |
| 3 | 3.0 | 5.6 ± 0.2 |
| 4 | 4.0 | 4.8 ± 0.2 |
| 5 | 5.0 | 4.3 ± 0.2 |

The time that a cone takes to reach terminal velocity is of the order of $v_\ell/g$, about {{tau|2}} s for one filter: the cone reaches the limit after a few millimetres, and for almost the whole fall it moves at constant velocity. The terminal velocity is therefore obtained by dividing the height by the time.

## The structure required {#struttura}

The report must contain, in order, seven parts.

1. **Title and authors**, with the date and the place of the measurement.
2. **Purpose**, in one or two sentences: what is to be checked and with what law.
3. **Model**, with the formula for terminal velocity in the quadratic regime and the prediction that follows from it for cones of equal shape and different mass. The prediction should be written in a form that can be checked with the data, for example as a proportionality between the square of the velocity and the mass.
4. **Materials and procedure**, described in such a way that another class can repeat the measurement.
5. **Data and analysis**, with the table of the terminal velocities and a graph of the square of the velocity as a function of the mass. The graph must have axes with quantities and units, and uncertainty bars.
6. **Discussion**, with the comparison between data and prediction, the possible causes of deviation and an estimate of the drag coefficient of the cone, using a cross-section of about 95 square centimetres and the density of the planet’s air.
7. **Conclusion**, in a few lines, with the answer to the initial question.

## The marking scheme {#griglia}

The report is worth twenty points in all, distributed over five criteria.

| criterion | what is assessed | points |
|---|---|---:|
| Clarity of the purpose and of the model | the question is precise; the formula is written and explained; the prediction can be checked | 4 |
| Correctness of the calculations | velocities and squares calculated correctly, with suitable units and significant figures | 4 |
| Quality of the graph | axes with quantities and units, uncertainty bars, comparison line | 4 |
| Discussion of the uncertainties | origin of the uncertainties, their propagation to the square of the velocity, causes of deviation | 4 |
| Writing | order of the parts, complete sentences, precise scientific language free from emphasis | 4 |

One warning holds for all the criteria: a report that arrives at the expected conclusion without discussing the uncertainties is worth less than one that arrives at a cautious conclusion, discussing them well.

## Suggestions for the discussion {#suggerimenti}

The graph of the square of the velocity as a function of the mass should show points lying on a straight line through the origin. If the points move away from the line, it is worth asking whether the shape of the stacked cones really is the same: the edges of five filters placed one inside the other are thicker than that of a single filter, and the paper, dampened by the coastal air, may have lost its shape. It is also worth asking whether the reaction time at the stopwatch, about two tenths of a second, weighs differently on long falls and on short ones.

For the estimate of the drag coefficient the formula for terminal velocity, solved for the coefficient, is needed. A value of around 1 is reasonable for an open cone that falls with its point downwards. The comparison with the Earth, where a filter falls at about {{ve|1}} m/s against the {{v1|2}} or so of the planet, may close the discussion with a note on the density of the air.

## Frequent mistakes in writing {#errori}

The reports of past years show some recurring mistakes, which the scheme penalises. The first is confusing the purpose with the procedure: the purpose says what is to be checked, the procedure how it was done. The second is presenting the data without units, or with more figures than the uncertainty justifies: a time measured with a hand-held stopwatch, with an uncertainty of two tenths of a second, should be written to the tenth, and a velocity calculated from that time cannot have five significant figures. The third is writing that the data “prove” the law. A measurement may be compatible with a law, within the uncertainties, and another measurement may contradict it; the right word is compatible, or in agreement. The fourth is closing the discussion with a generic list of causes of error, such as human error or the precision of the instruments, without saying how much each one weighs on the result. A good discussion chooses the two or three most important causes and estimates their effect with a number.

## Preparatory exercises {#esercizi}

::: esercizio The terminal velocities [base]
Work out the terminal velocity for one and for five filters, and the ratio between their squares. What ratio does the model predict?
>>> soluzione
One filter: $2.00/9.5 \approx 0.21$ m/s. Five filters: $2.00/4.3 \approx 0.47$ m/s. The ratio between the squares is about 4.9, close to the ratio between the masses, 5, predicted by the model.
:::

::: esercizio The uncertainty of the square [medio]
With a time of $9.5 \pm 0.3$ s, what is the relative uncertainty on the velocity of one filter? And on its square?
>>> soluzione
The relative uncertainty on the time, and so on the velocity, is about $0.3/9.5 \approx 3$ per cent. On the square it doubles, about 6 per cent.
:::

::: esercizio The coefficient of the cone [medio]
Estimate the drag coefficient of one filter from its terminal velocity, with a mass of 1.0 g and a cross-section of 95 cm².
>>> soluzione
$C = 2 m g/(\rho A v_\ell^2) = 2 \times 0.001 \times {{g|2}}/(44 \times 0.0095 \times 0.21^2) \approx 0.98$, close to 1.
:::
