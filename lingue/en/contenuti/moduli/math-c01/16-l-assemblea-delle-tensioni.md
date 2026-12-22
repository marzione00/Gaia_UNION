---
id: m16
titolo: The assembly of the voltages
sottotitolo: Science and society in an assembly of the colony called after an alarming notice about the outpost that watches over the stresses of the ice, to read with precision percentages, percentage points, sentences with “all” and “some” and rules written with “if” and “only if”
tipo: societa
livello: base
minuti: 25
luogo: sito:avamposto
concetti: percentages and successive changes; negation with quantifiers; necessary and sufficient conditions; approximation and error
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “Percentages and successive variations” and “Quantifiers, negations and counterexamples”; the assembly is invented
c-rel: 100*(3-2)/2
---
## A notice on the board {#avviso}

At the Excubitorium Duca, two kilometres from the base, four researchers study the stresses in the ice and a biological crust that grows only on these slabs, Crustilaina cryophila. One morning on the noticeboard of {{colonia}} there appears a handwritten notice: “The fractures in the ice near the Excubitorium Duca have increased by 50%. Not all the sensors work. The outpost must be closed”. Within a few hours the canteen is talking about it, and the council calls an assembly for the evening.

Severina Locatelli chairs it. Ottavio Brunetti, the oldest researcher of the outpost, brings the data; Ginevra Altobelli brings the register of the sensors from the radio room. Dario Pescarolo, at the back of the hall, takes notes for the school newspaper. The assembly lasts two hours, and almost all the time is needed to understand what the notice really says.

## “Increased by 50%” {#percentuali}

Ottavio shows the register of the fractures. Last month the sensors had detected two new ones, this month three. The increase is of one fracture, and with respect to the two of the previous month it is
$$\frac{3-2}{2}=0.5,$$
that is, {{rel|0}}%. The notice is exact, and says very little. A percentage variation describes the ratio of the change to the starting value, and when the starting value is small even a minimal change produces a large percentage. The month before that the fractures had been four: with respect to that month, today’s three are a fall of 25%. Choosing the reference month changes the percentage, and sometimes the sign too.

Severina proposes a rule for future announcements: next to every percentage the absolute value from which it is calculated must be written, “from 2 to 3 fractures”, with a comparison with a long period, for example the average of the last year, which Ottavio gives as three fractures a month.

A colonist asks for the difference between percentages and percentage points, which he has read about in an old bulletin. Ginevra answers with an example from her register: the share of faulty sensors has gone from 10% to 15% of the total. It is an increase of 5 percentage points, because the two percentages are subtracted; and it is an increase of 50%, because 5 is half of 10. The two sentences describe the same fact, and confusing them makes a piece of news seem three times or ten times more serious than it is.

## “Not all the sensors work” {#tutti}

The second sentence of the notice produced more fear than the first. Many read it as “the sensors do not work”, that is, as if none worked. The negation of “all the sensors work” is instead “at least one sensor does not work”. Ginevra opens the register: of the twenty sensors of the outpost, three are faulty, that is, 15%. The sentence of the notice is true, and describes a situation in which seventeen sensors out of twenty work.

Dario notes a rule for the newspaper: “not all” means “at least one does not”, and may mean just one; “none” means “all do not”. Those who write a sentence with a negated quantifier should add the number, because the reader tends to read the stronger version.

## “The outpost must be closed” {#regola}

The third sentence is a conclusion, and Severina asks from which rules it should follow. The regulations of the colony say: “An outpost is closed if the fractures within 500 metres exceed ten a month, or if less than half of the sensors work”. It is an implication with a disjunction in the premise: each of the two conditions is sufficient for the closure. Neither of the two is satisfied: the fractures are three, the working sensors seventeen out of twenty. From the regulations the closure does not follow.

A colonist objects that the regulations say “is closed if”, and so leave open the possibility of closing for other reasons. It is true: the regulations indicate sufficient conditions, and the council can decide on a closure even when none is satisfied, provided that it gives its reasons. Ottavio then proposes another rule, to be added: “The outpost stays open only if every faulty sensor is replaced within ten days”. Severina rereads it aloud: “only if” introduces a necessary condition; the replacement of the sensors becomes indispensable for staying open, without guaranteeing the opening on its own.

## Graphs that exaggerate {#grafici}

The author of the notice had attached a bar chart: this month’s bar was three times as high as last month’s. Ottavio shows it to the assembly and points to the vertical axis, which began from 1.5 fractures instead of from zero. With the axis cut, the difference between 2 and 3 fractures appears as a difference between 0.5 and 1.5, that is, three times as much. The same datum, drawn with the axis starting from zero, shows two bars of heights 2 and 3, and the change appears for what it is.

A cut axis is sometimes legitimate, when we want to show small variations of a quantity that never comes near zero, such as a temperature in kelvins or the pressure at the ground on any day. In that case, however, the cut must be signalled with a symbol on the axis and the values must be written next to the bars. Dario notes a second rule for the newspaper: before reading the height of a bar, read where its axis starts from. He adds that the same caution holds for the colour maps of the bulletins, where a badly chosen colour scale can turn a variation of one degree into a violent contrast between blue and red.

## The right digits {#cifre}

Before closing, Ottavio corrects a detail of his own graph. He had written that the average fractures of the year were 2.916667 a month, the result from the calculator. With data that are whole counts and vary from month to month by one or two units, writing six decimals suggests a precision that does not exist. The correct value for an announcement is “about three a month”. The digits of a number are a statement about its precision, and must be chosen as one chooses a word.

## What remains {#bilancio}

The assembly decides to leave the Excubitorium Duca open, to replace the three faulty sensors and to publish every month a bulletin of the fractures with the absolute values, the yearly average and the number of active sensors. The author of the notice, a technician worried about his colleagues, offers to write the first bulletin with Ottavio. Dario closes his article with a sentence: the words “all”, “none”, “if” and “only if” and the numbers with the percentage symbol deserve the same care as measurements.

## Check questions {#controllo}

::: esercizio Points and percentages [base]
The share of colonists vaccinated against a greenhouse disease goes from 40% to 50%. Express the variation in percentage points and as a percentage.
>>> soluzione
The increase is of 10 percentage points, because $50-40=10$, and it is an increase of 25%, because $10/40=0.25$. Those who write “an increase of 10%” confuse the two measures.
:::

::: esercizio A sentence to be rewritten [base]
Rewrite “not all the rovers are ready for the winter” so that the reader does not mistake it for “no rover is ready”, knowing that the rovers are 8 and two are not ready.
>>> soluzione
“Six rovers out of eight are ready for the winter; two still have to be prepared.” The number makes explicit what the negation of the universal left undetermined, that is, how many elements do not have the property.
:::
