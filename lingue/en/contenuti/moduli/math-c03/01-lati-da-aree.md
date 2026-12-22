---
id: m01
titolo: Sides from areas
sottotitolo: [sottotitolo] Field chapter in the sealed colony, where every living module is designed starting from the floor area it has to offer, to learn what the square root is and the root of any index, why an even index places a condition on the radicand and why the root of a square is an absolute value
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: square root and nth root; even index and odd index; domain of a radical; root of a square and absolute value; irrational numbers
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraph “Even index and odd index”; unit “Radicals” of the guided path
c-l50: sqrt(50)
c-l72: cbrt(72)
c-pk: pPa/1000
---
## [tit] A module of fifty square metres {#modulo}

The colony {{colonia}} lives on the floor of a canyon, in sealed modules linked by tunnels. Outside, the air has a pressure of about {{pk|1}} kilopascals, little more than a hundredth of the Earth’s, and the ground reaches {{Tc|0}} degrees on average: every habitable square metre has to be enclosed, pressurised and heated. When the school asked for a new classroom, the council granted fifty square metres, and Tiziano Ravizza, the surveyor, has to design a module with a square plan and that floor area.

The teacher Elena Castagnola turns the request into a lesson. If the side of the square measures $\ell$ metres, the area is $\ell^2$, and the condition is $\ell^2=50$. To find the side we have to go back from the area to the length, that is to carry out the inverse operation of squaring. That operation is called taking the square root, and the side we are looking for is written
$$\ell=\sqrt{50}\approx{{l50|2}}\ \text{m}.$$
Tiziano notes down the approximate value for cutting the metal sheets, but Elena asks the class to keep the exact form as well, $\sqrt{50}$, which says where that number comes from.

## [tit] The square root {#quadrata}

For a number $a\ge0$, the square root $\sqrt a$ is the only non-negative number whose square is $a$. The symbol always denotes the positive or zero value, and so $\sqrt{25}=5$, even though $(-5)^2=25$. It is a convention, chosen because a symbol must denote a single number. The distinction is important. The equation $x^2=25$ has two solutions, $5$ and $-5$, while the symbol $\sqrt{25}$ denotes a single number, 5. We therefore write
$$x^2=25\iff x=\sqrt{25}\ \text{or}\ x=-\sqrt{25},$$
often shortened to $x=\pm5$. The side of the module, which is a length, takes the positive solution.

For $a<0$ there is no real square root, because no real number has a negative square; indeed $3^2=9$ and $(-3)^2=9$, always positive, and $0^2=0$. An expression such as $\sqrt{-4}$ is not a real number. It will become a number only with the complex numbers, which are met on another planet of the path.

::: figura calcolo-math-c03
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,262.42,552,262.42],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[295,284,295,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,296.42],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[304,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[110.91,262.42,110.91,267.42],"c":"ax"},{"t":"text","p":[110.91,281.42],"s":"−5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[479.09,262.42,479.09,267.42],"c":"ax"},{"t":"text","p":[479.09,281.42],"s":"5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[290,203.81,295,203.81],"c":"ax"},{"t":"text","p":[286,207.81],"s":"10","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[66.73,37.14],[71.8,47.04],[76.87,56.72],[81.95,66.18],[87.02,75.41],[92.09,84.42],[97.16,93.21],[102.24,101.78],[107.31,110.12],[112.38,118.24],[117.45,126.14],[122.53,133.82],[127.6,141.27],[132.67,148.5],[137.75,155.51],[142.82,162.3],[147.89,168.86],[152.96,175.2],[158.04,181.32],[163.11,187.22],[168.18,192.89],[173.25,198.34],[178.33,203.57],[183.4,208.57],[188.47,213.36],[193.55,217.92],[198.62,222.26],[203.69,226.37],[208.76,230.27],[213.84,233.94],[218.91,237.39],[223.98,240.61],[229.05,243.62],[234.13,246.4],[239.2,248.96],[244.27,251.29],[249.35,253.41],[254.42,255.3],[259.49,256.97],[264.56,258.41],[269.64,259.64],[274.71,260.64],[279.78,261.42],[284.85,261.97],[289.93,262.31],[295,262.42],[300.07,262.31],[305.15,261.97],[310.22,261.42],[315.29,260.64],[320.36,259.64],[325.44,258.41],[330.51,256.97],[335.58,255.3],[340.65,253.41],[345.73,251.29],[350.8,248.96],[355.87,246.4],[360.95,243.62],[366.02,240.61],[371.09,237.39],[376.16,233.94],[381.24,230.27],[386.31,226.37],[391.38,222.26],[396.45,217.92],[401.53,213.36],[406.6,208.57],[411.67,203.57],[416.75,198.34],[421.82,192.89],[426.89,187.22],[431.96,181.32],[437.04,175.2],[442.11,168.86],[447.18,162.3],[452.25,155.51],[457.33,148.5],[462.4,141.27],[467.47,133.82],[472.55,126.14],[477.62,118.24],[482.69,110.12],[487.76,101.78],[492.84,93.21],[497.91,84.42],[502.98,75.41],[508.05,66.18],[513.13,56.72],[518.2,47.04],[523.27,37.14]],"c":"force2","w":2.4},{"t":"poly","pts":[[52,115.91],[538,115.91]],"c":"force","w":2,"dash":1},{"t":"text","p":[530.64,107.91],"s":"y = 25","c":"force","size":13,"a":"end"},{"t":"text","p":[491.18,51.44],"s":"y = x²","c":"force2","size":13,"a":"end"},{"t":"poly","pts":[[110.91,262.42],[110.91,115.91]],"c":"force3","w":1.6,"dash":1},{"t":"circle","p":[110.91,115.91,4.5],"c":"force3"},{"t":"poly","pts":[[479.09,262.42],[479.09,115.91]],"c":"force3","w":1.6,"dash":1},{"t":"circle","p":[479.09,115.91,4.5],"c":"force3"},{"t":"text","p":[471.09,252.42],"s":"√25 = 5","c":"force3","size":13,"a":"end"},{"t":"text","p":[118.91,252.42],"s":"−√25 = −5","c":"force3","size":13,"a":"start"}]}
---
The equation $x^2=25$ has two solutions, $5$ and $-5$, because the line $y=25$ meets the parabola at two points. The symbol $\sqrt{25}$ denotes only the positive one.
:::

## [tit] Roots of any index {#indice}

Beside the square root there are the cube root, the fourth root and so on. For an integer $n\ge2$, the $n$-th root of $a$, written $\sqrt[n]{a}$, is the number whose $n$-th power is $a$. The number $n$ is called the index, $a$ the radicand. The behaviour depends on whether the index is even or odd.

With an even index, as for the square root, the root exists only for $a\ge0$ and the positive or zero value is chosen, for example $\sqrt[4]{16}=2$, while $\sqrt[4]{-16}$ does not exist among the reals, because every fourth power is non-negative.

With an odd index the root exists for every real number and is unique, with the same sign as the radicand: $\sqrt[3]{27}=3$ and $\sqrt[3]{-8}=-2$, because $(-2)^3=-8$. An odd power of a negative number is negative, and so every negative number has its negative cube root.

In the colony the cube root is needed for the tanks. Agata Morosini, who directs glass production at the silicate mine, has to build a cubic tank of 72 cubic metres for the cooling water of the furnaces. The colony’s glass and semiconductors come from the silicates extracted a few hundred metres from the base, and the furnaces use more water than any other plant. The edge measures
$$s=\sqrt[3]{72}\approx{{l72|2}}\ \text{m},$$
little more than four metres, because $4^3=64$ and $5^3=125$.

## [tit] The domain of a radical {#dominio}

When the radicand contains a variable, the first question concerns the values allowed. For $\sqrt{3-2x}$, with an even index, we need $3-2x\ge0$. Subtracting 3 and dividing by $-2$, which reverses the direction of the inequality, we obtain $x\le\tfrac32$. The domain of the expression is the interval $\left(-\infty,\tfrac32\right]$. For $\sqrt[3]{3-2x}$, with an odd index, the domain is instead the whole set of the reals.

The domain comes before the calculation. Elena repeats it every time: an expression with a radical of even index is defined only where the radicand is non-negative, and that condition has to be written before any transformation, because the transformations that follow may hide it. In designing the colony the condition has a concrete meaning: there is no such thing as a negative area, and a side worked out from a negative area makes no sense.

## [tit] The root of a square {#assoluto}

What is $\sqrt{x^2}$ equal to? The temptation is to answer $x$, because the root seems to cancel the square. With $x=-3$, however, $\sqrt{(-3)^2}=\sqrt9=3$ instead of $-3$. The square root always gives a non-negative value, and so
$$\sqrt{x^2}=|x|,$$
where $|x|$, the absolute value, equals $x$ if $x\ge0$ and $-x$ if $x<0$. The absolute value represents the distance of $x$ from zero on the number line. For an odd index the situation is different: $\sqrt[3]{x^3}=x$ for every $x$, because the cube root preserves the sign.

Nora Buscaglia, the most sceptical student in the class, tries a case: $\sqrt{(x-2)^2}$ equals $|x-2|$, that is $x-2$ if $x\ge2$ and $2-x$ if $x<2$. For $x=0$ it gives 2, while writing $x-2$ without conditions would have given $-2$, a negative number that a square root cannot produce.

## [tit] Roots that never end {#irrazionali}

Tiziano has to cut the side of the module, and the calculator shows $\sqrt{50}\approx7.0710678\dots$, with digits that go on without repeating. This is no fault of the calculator. Many square roots of integers are irrational numbers, that is numbers that cannot be written as a ratio of two integers; their decimal form is infinite and non-periodic. The square root of a positive integer is rational only if the integer is a perfect square, such as 1, 4, 9, 16, 25; in all other cases it is irrational. The module devoted to proofs proves one case of this fact.

For the building site three decimal places are enough, and Tiziano cuts the sheets at 7.071 metres. The exact form $\sqrt{50}$ is still useful, however, because it allows further calculations without accumulating errors: the square of $\sqrt{50}$ is exactly 50, while the square of 7.071 is 49.999041. In intermediate calculations it is best to keep the radicals, and to approximate only at the end. Tiziano adds a rule from the site: the approximation is chosen according to its use. For a sheet that will be welded, 7.071 metres rounded down leave a gap of less than a tenth of a millimetre, which the weld fills; for a gasket that has to press against the edge, it is better to round up, to 7.072 metres, and trim. The same irrational number becomes two different numbers, both correct, depending on whether we need a piece a little shorter or a little longer than the exact value. Elena adds that, in mathematics, the choice must always be declared, with the symbol $\approx$ and with the number of digits, because the reader has to know how far the value written may differ from the true one.

## [tit] Doubling the classroom {#scala}

Two years later, the school asks for the classroom to be doubled, to one hundred square metres. Nora suggests doubling the side. Tiziano shows her that in this way the area would become four times as large: a square of double side contains four squares equal to the initial one. To double the area the side must grow by a factor $\sqrt2$:
$$\sqrt{100}=\sqrt{2\cdot50}=\sqrt2\cdot\sqrt{50}\approx1.414\cdot7.071\approx10.$$
In general, if the area of a figure is multiplied by a factor $k$ while its shape is kept, the lengths are multiplied by $\sqrt k$; if the volume of a solid is multiplied by $k$, the edges are multiplied by $\sqrt[3]k$. To double Agata’s tank, from 72 to 144 cubic metres, the edge has to grow by about 26%, because $\sqrt[3]2\approx1.26$. These scaling laws explain why roots appear wherever we pass from areas and volumes to lengths, and the module on scaling laws shows their consequences for trees and animals.

## [tit] Roots in the planet’s formulas {#formule}

The formulas of the colony’s physics are full of roots too, because many quantities arise from a square. The minimum speed at which an object launched from the ground escapes the planet’s gravity, the escape velocity, is $\sqrt{2GM/R}$, and here it is about {{vesc|1}} kilometres per second. The time a stone takes to fall from a height $h$, with no air to slow it, is $\sqrt{2h/g}$: from a wall of 20 metres, with the planet’s gravity, about two seconds. In both cases the quantity we are looking for appears squared in a simpler relation, the one between energy and speed or the one between distance and time, and to obtain it we have to take a root.

## What remains {#bilancio}

The square root of a non-negative number is the non-negative number that, when squared, gives it back; a root of even index requires a non-negative radicand, one of odd index always exists and preserves the sign. The domain of an expression with radicals is written before the calculation. The root of a square is the absolute value. Many roots are irrational, and it is best to approximate them only at the end. The new classroom of {{colonia}} is assembled with a side of 7.071 metres, and on the door the class writes, in marker pen, $\sqrt{50}$.

## Check questions {#controllo}

::: esercizio [blocco] Does it exist or not [base]
Which of these expressions are real numbers? $\sqrt{-9}$, $\sqrt[3]{-27}$, $\sqrt[4]{0}$, $-\sqrt{9}$. Work out the ones that are.
>>> soluzione
$\sqrt{-9}$ is not real, because the index is even and the radicand negative. $\sqrt[3]{-27}=-3$, because an odd index allows negative radicands. $\sqrt[4]{0}=0$. $-\sqrt9=-3$: here the minus sign is outside the root, which equals 3, and so the expression is real and negative. Anyone who confuses $-\sqrt9$ with $\sqrt{-9}$ swaps a real number for one that does not exist.
:::

::: esercizio [blocco] The domain [base]
Find the domain of $\sqrt{2x+6}$ and of $\sqrt[5]{2x+6}$.
>>> soluzione
For the square root we need $2x+6\ge0$, that is $x\ge-3$: the domain is $[-3,+\infty)$. For the fifth root, with an odd index, the domain is all of $\mathbb{R}$. The same expression under the root gives different domains depending on whether the index is even or odd.
:::

::: esercizio [blocco] Root of a square [base]
Write $\sqrt{(x+1)^2}$ without radicals, distinguishing the cases, and work out its value for $x=-4$.
>>> soluzione
$\sqrt{(x+1)^2}=|x+1|$, that is $x+1$ if $x\ge-1$ and $-x-1$ if $x<-1$. For $x=-4$ it equals $|-3|=3$. Writing $x+1$ without distinguishing the cases would give $-3$, a negative number, while a square root is never negative.
:::
