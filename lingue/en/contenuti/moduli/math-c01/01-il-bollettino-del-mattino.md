---
id: m01
titolo: The morning bulletin
sottotitolo: Field chapter in the colony, where the data of the weather station arrive every day, to distinguish the numbers that count, those that measure and those that divide, and to translate the thresholds of the instruments into sets and intervals
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: number sets; fractions and operations; order of operations; sets and intervals; union, intersection and difference
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “From quantities to numbers” and “Sets and intervals”; unit “Language and mathematical reasoning” of the guided path
c-te: Teq-273.15
c-gh: Tc-te
---
## The radio room of {{colonia}} {#sala}

Every morning, a little after dawn, the radio room of {{colonia}} receives the bulletin of the Statio tempestatum Solten, an automatic station that the technicians visit once a month. The bulletin is a row of numbers: the temperature of the air, the pressure, the speed of the wind, the number of cold geysers that erupted during the night, the amount of snow that fell. Ginevra Altobelli, who runs the radio room, reads it aloud to the colony’s school, where the teacher Matilde Ferrabosco uses it as material for her lessons.

That morning the row says: temperature −46 °C, pressure 0.11 bar, wind 7.5 m/s, eruptions 3, snow 2/5 of a centimetre. Matilde asks the class what these numbers have in common, and the most honest answer is that they have very little in common. The number of eruptions is obtained by counting; the temperature is negative; the snow is written as a fraction; the speed of the wind is a measurement with a decimal point. In mathematics this difference has a precise name, because every type of number is born to answer a different question.

## Four sets of numbers {#insiemi}

The natural numbers serve to count: $0, 1, 2, 3, \dots$ Their set is denoted by $\mathbb{N}$, and in this path, as in the course book, zero belongs to it. The eruptions of the night, the colonists present in the canteen, the housing modules of the colony are natural numbers. A natural number always has a successor, and subtraction between naturals sometimes leaves the set: $3-5$ has no meaning if we are counting.

The integers, the set $\mathbb{Z}$, add the negative numbers. They are needed when a quantity has a direction: a temperature below the zero of the Celsius scale, a height below the reference level, a debt in the supplies. The average temperature of the ground, {{Tc|0}} degrees, is an integer if rounded to the degree.

The rational numbers, the set $\mathbb{Q}$, are the ratios $p/q$ of two integers with $q\neq0$. They are born from division into equal parts: the snow that fell, $2/5$ of a centimetre, indicates that a centimetre has been divided into five parts and two of them are counted. Every rational has a decimal form that is finite, like $2/5=0.4$, or recurring, like $1/3=0.333\dots$

The real numbers, the set $\mathbb{R}$, also include numbers that no ratio of integers expresses exactly. The diagonal of a square panel with a side of one metre measures $\sqrt2$ metres, and in the chapter on radicals it is proved that $\sqrt2$ is irrational. Physical measurements, such as the speed of the wind, are described with real numbers even when the instrument shows few digits of them.

The following inclusions hold
$$\mathbb{N}\subset\mathbb{Z}\subset\mathbb{Q}\subset\mathbb{R}.$$
Every natural is also an integer, every integer is also rational because $n=n/1$, every rational is also real. The way it is written does not on its own decide the category of a number. The bulletin might write the snow as $6/3$ of a centimetre, and that number would be the natural 2. Conversely, a measurement with many decimal digits remains an approximation: the value 1.414 is rational, is close to $\sqrt2$ and differs from it.

## Fractions with the same unit {#frazioni}

The school’s water tank is three fifths full. Severina Locatelli, who is in charge of the supplies, assigns a quarter of the capacity to the greenhouses. What part of the capacity remains in the tank? To subtract $1/4$ from $3/5$ the two quantities must be expressed with the same fractional unit. The least common multiple of the denominators is 20, and
$$\frac35-\frac14=\frac{12}{20}-\frac{5}{20}=\frac{7}{20}.$$
What remains is 35% of the capacity. Subtracting numerators and denominators separately would give $2/1$, a result without meaning, because it mixes fifths and quarters as if they were the same thing. The common denominator is the unit of measurement of the fraction, and only quantities measured in the same unit can be added or subtracted. The same reason will return in the chapter on algebraic fractions, where the denominators become polynomials.

Multiplication instead acts on numerators and denominators separately, because taking a fraction of a fraction means dividing again. Two thirds of three fifths are $\frac23\cdot\frac35=\frac{6}{15}=\frac25$. Dividing by a fraction is equivalent to multiplying by its reciprocal: how many rations of $3/20$ of the capacity fit into the $7/20$ that remain? $\frac{7}{20}:\frac{3}{20}=\frac{7}{3}$, that is, two whole rations and a third of a ration.

## The order of operations {#ordine}

The station also records the radiative equilibrium temperature, that is, the one that the ground would have without the greenhouse effect of the atmosphere: about {{te|0}} °C. The difference between the real temperature and the equilibrium one measures the contribution of the atmosphere:
$${{Tc|0}}-({{te|0}})\approx{{gh|0}}\ \text{°C}.$$
The brackets are indispensable. Taking away a negative number is equivalent to adding its opposite, and the difference is positive: the atmosphere warms the ground by about {{gh|0}} degrees.

The conventions on the order of operations establish that powers are carried out first, then multiplications and divisions, finally additions and subtractions, and that brackets take precedence over everything. Two very similar expressions thus give different results: $-3^2=-9$, because we square the 3 and then change the sign, while $(-3)^2=9$, because we square the negative number. A useful rule is to read every expression as a tree: the last operation carried out is the root, and the brackets indicate which branches are calculated first.

## Thresholds, sets and intervals {#intervalli}

The sensors of the station have ranges of operation. Thermometer A works correctly between −80 °C and −20 °C, ends included; thermometer B works above −50 °C, excluded, up to 10 °C, included. A set gathers the objects that satisfy a property, and the expression $x\in A$ is read “$x$ belongs to $A$”. Among the reals, the set of the values between two ends is called an interval, and contains all the intermediate numbers, decimals and irrationals included. Square brackets include an end, round ones exclude it:
$$A=[-80,\,-20],\qquad B=(-50,\,10].$$
The same information can be written with an inequality, $-50<x\le10$, or with a stretch on the number line, with a full dot on the included end and an empty one on the excluded end. When an interval is unlimited the symbol $\infty$ is used, which indicates a direction and never a number, and so is always accompanied by a round bracket: the condition “temperature above −30 °C” is written $(-30,+\infty)$.

## Union, intersection and difference {#operazioni}

Ginevra wants to know in which range of temperatures the two thermometers both work, so that she can compare them. It is the intersection $A\cap B$, the set of the elements that belong both to $A$ and to $B$:
$$A\cap B=(-50,\,-20].$$
The value −50 remains excluded because B excludes it; the value −20 remains included because both thermometers accept it. The union $A\cup B$ contains the elements that belong to at least one of the two sets, and is the range covered by at least one thermometer:
$$A\cup B=[-80,\,10].$$
The difference $A\setminus B$ keeps the elements of $A$ that do not belong to $B$, and is the range in which only thermometer A is reliable:
$$A\setminus B=[-80,\,-50].$$
Here −50 is included, because it belongs to A and is excluded from B. The ends always require a separate check, and a drawing on the line, with two overlapping stretches, makes every case visible.

The three operations correspond to three expressions of everyday language: “and”, “or”, “but excluding”. The “or” of mathematics is inclusive: an element that belongs to both sets belongs to the union too. In spoken language “or” sometimes has an exclusive meaning, as in “meat or fish”, and when it matters it must be specified.

::: figura calcolo-math-c01
{"w":560,"h":262,"items":[{"t":"arrow","p":[86,226,550,226],"c":"ax","w":1.4,"head":9},{"t":"text","p":[548,214],"s":"°C","c":"ax","size":13,"a":"end"},{"t":"line","p":[132.18,222,132.18,231],"c":"ax"},{"t":"text","p":[132.18,246],"s":"−80","c":"muted","size":12,"a":"middle"},{"t":"line","p":[132.18,24,132.18,222],"c":"muted","w":0.7,"dash":1},{"t":"line","p":[252.73,222,252.73,231],"c":"ax"},{"t":"text","p":[252.73,246],"s":"−50","c":"muted","size":12,"a":"middle"},{"t":"line","p":[252.73,24,252.73,222],"c":"muted","w":0.7,"dash":1},{"t":"line","p":[373.27,222,373.27,231],"c":"ax"},{"t":"text","p":[373.27,246],"s":"−20","c":"muted","size":12,"a":"middle"},{"t":"line","p":[373.27,24,373.27,222],"c":"muted","w":0.7,"dash":1},{"t":"line","p":[453.64,222,453.64,231],"c":"ax"},{"t":"text","p":[453.64,246],"s":"0","c":"muted","size":12,"a":"middle"},{"t":"line","p":[493.82,222,493.82,231],"c":"ax"},{"t":"text","p":[493.82,246],"s":"10","c":"muted","size":12,"a":"middle"},{"t":"line","p":[493.82,24,493.82,222],"c":"muted","w":0.7,"dash":1},{"t":"text","p":[70,39],"s":"A","c":"force2","size":14,"a":"end","i":false},{"t":"line","p":[132.18,34,373.27,34],"c":"force2","w":4},{"t":"circle","p":[132.18,34,6],"c":"force2"},{"t":"circle","p":[373.27,34,6],"c":"force2"},{"t":"text","p":[70,79],"s":"B","c":"force","size":14,"a":"end","i":false},{"t":"line","p":[252.73,74,493.82,74],"c":"force","w":4},{"t":"circle","p":[252.73,74,6],"c":"body"},{"t":"poly","pts":[[258.73,74],[258.52,75.55],[257.92,77],[256.97,78.24],[255.73,79.2],[254.28,79.8],[252.73,80],[251.17,79.8],[249.73,79.2],[248.48,78.24],[247.53,77],[246.93,75.55],[246.73,74],[246.93,72.45],[247.53,71],[248.48,69.76],[249.73,68.8],[251.17,68.2],[252.73,68],[254.28,68.2],[255.73,68.8],[256.97,69.76],[257.92,71],[258.52,72.45],[258.73,74]],"c":"force","w":2},{"t":"circle","p":[493.82,74,6],"c":"force"},{"t":"text","p":[70,119],"s":"A ∩ B","c":"force3","size":14,"a":"end","i":false},{"t":"line","p":[252.73,114,373.27,114],"c":"force3","w":4},{"t":"circle","p":[252.73,114,6],"c":"body"},{"t":"poly","pts":[[258.73,114],[258.52,115.55],[257.92,117],[256.97,118.24],[255.73,119.2],[254.28,119.8],[252.73,120],[251.17,119.8],[249.73,119.2],[248.48,118.24],[247.53,117],[246.93,115.55],[246.73,114],[246.93,112.45],[247.53,111],[248.48,109.76],[249.73,108.8],[251.17,108.2],[252.73,108],[254.28,108.2],[255.73,108.8],[256.97,109.76],[257.92,111],[258.52,112.45],[258.73,114]],"c":"force3","w":2},{"t":"circle","p":[373.27,114,6],"c":"force3"},{"t":"text","p":[70,159],"s":"A ∪ B","c":"force3","size":14,"a":"end","i":false},{"t":"line","p":[132.18,154,493.82,154],"c":"force3","w":4},{"t":"circle","p":[132.18,154,6],"c":"force3"},{"t":"circle","p":[493.82,154,6],"c":"force3"},{"t":"text","p":[70,199],"s":"A \\ B","c":"force3","size":14,"a":"end","i":false},{"t":"line","p":[132.18,194,252.73,194],"c":"force3","w":4},{"t":"circle","p":[132.18,194,6],"c":"force3"},{"t":"circle","p":[252.73,194,6],"c":"force3"}]}
---
The temperature ranges of the two thermometers and the three operations. A full circle indicates an included end, an empty one an excluded end.
:::

## Which set for which question {#scelta}

Choosing the right set is part of the answer. If the bulletin announces “between 2 and 5 eruptions in the coming night”, the possibilities are four, that is, 2, 3, 4 and 5, because eruptions are counted. If it announces “a temperature between −50 and −45 degrees”, the possibilities are infinite, because between two different measurements there is always another, for example their mean. Between two different rationals too there is always another rational, and yet the rationals leave holes in the line, precisely at points such as $\sqrt2$. The same stretch drawn on the line therefore describes different things: a set of four isolated points in the first case, a full interval in the second. Matilde asks the class always to write next to a condition the set in which it is read, because the sentence “$x$ is between 2 and 5” has four solutions among the naturals and infinitely many among the reals.

## What remains {#bilancio}

Matilde closes the lesson with a table hung up in the classroom. The numbers of the eruptions are naturals; the temperature is an integer; the snow is a rational; the speed of the wind is a real measurement reported with an approximation. The thresholds of the instruments are intervals; the common range is an intersection, the one covered is a union, the one reserved to a single instrument is a difference. Dario Pescarolo, the youngest in the class, notices that in the bulletin of the day the hours of light were written as a fraction of the day of the planet, which lasts about {{dayH|1}} Earth hours, and asks to which set that fraction belongs. The answer, a rational as long as whole hours and minutes are used, opens the next lesson.

## Check questions {#controllo}

::: esercizio The common range [base]
A hygrometer works between −60 °C and −10 °C, ends excluded; thermometer A between −80 °C and −20 °C, ends included. Write the intersection and the union of the two ranges, and explain what happens at the ends −60 and −20.
>>> soluzione
The intersection is $(-60,\,-20]$: −60 is excluded because the hygrometer excludes it, −20 is included because it belongs to both sets (the hygrometer goes up to −10). The union is $[-80,\,-10)$. Those who write $[-60,-20]$ forget that a single exclusion is enough to exclude an end from the intersection.
:::

::: esercizio Two rations [base]
The tank is $5/6$ full; $1/4$ of the capacity is taken for the greenhouses and $1/3$ for the kitchen. What fraction of the capacity remains?
>>> soluzione
The common denominator is 12: $\frac{10}{12}-\frac{3}{12}-\frac{4}{12}=\frac{3}{12}=\frac14$. A quarter of the capacity remains. Subtracting $1+1$ from $5$ and $4+3$ from $6$ would mix different units.
:::

::: esercizio Brackets and signs [base]
Calculate $-2^4$, $(-2)^4$ and $-(-2)^3$, indicating in each case the last operation carried out.
>>> soluzione
$-2^4=-16$: we calculate the power $2^4=16$ and the last operation is the change of sign. $(-2)^4=16$: the last operation is the power of a negative number with an even exponent. $-(-2)^3=-(-8)=8$: the last operation is again the change of sign.
:::
