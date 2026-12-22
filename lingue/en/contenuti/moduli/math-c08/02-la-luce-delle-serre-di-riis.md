---
id: m02
titolo: The light of the Riis greenhouses
sottotitolo: [sottotitolo] A field chapter in the colony’s greenhouses, where the curve of natural light has to be shifted, reflected and compressed to program the lamps, to learn the graphs of the elementary functions, increasing and decreasing behaviour, even and odd functions, translations, reflections and stretches
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:serre
concetti: elementary functions; increase and decrease; even and odd functions; translations and reflections; dilations
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Grafici delle funzioni elementari” and “Crescita, simmetrie e trasformazioni”, with the sub-paragraph “Confrontare simmetrie e monotonia”; unit “Functions” of the guided path
c-D: dayH/4
c-kc: 24/dayH
c-u1: 1-1/pow(dayH/4,2)
---
## [tit] The lamps of the greenhouses {#serre}

In the Domus vitreae Riis three growers produce part of the food of {{colonia}}. The star, an orange dwarf, sends the planet {{flux|2}} times the light that the Sun sends the Earth, and lamps with red and blue light make up what is missing. The program that switches the lamps on is old, and Ginevra Salimbeni has to rewrite it. She needs a function that describes the natural light in the course of the day, and a second function, obtained from the first, that tells the lamps how much light to add.

The planet’s day lasts about {{dayH|1}} hours. Around the equinox the light lasts about half of the day, and the star stays above the horizon for about $2D$ hours, with $D\approx{{D|2}}$. Ginevra measures the time $t$ in hours from local noon, the instant when the star is highest, and describes the light as a fraction of the maximum value with a parabola:
$$u(t)=1-\frac{t^2}{D^2},\qquad -D\le t\le D.$$
The light equals 1 at noon and vanishes at sunrise, $t=-D$, and at sunset, $t=D$. The true shape depends on the atmosphere and on the latitude, and the parabola is a simple model, sufficient for the program.

Benedetta Marangoni takes the class to the greenhouses, and Tobia Ranuzzi recognises the shape at once: it is the parabola $y=x^2$ turned upside down and widened. To understand how Ginevra obtains her curves, the class reviews the basic shapes.

## [tit] A catalogue of shapes {#forme}

Some functions come back so often that they deserve a name, and knowing their graph makes it possible to draw many others.

1. The constant function $y=c$ has a horizontal line as its graph.
2. The affine function $y=mx+q$ has a straight line as its graph, and varies at a constant rate: to each unit increase in $x$ there corresponds a variation $m$ in $y$.
3. The square $y=x^2$ has a minimum at the origin and is symmetric about the $y$ axis.
4. The cube $y=x^3$ increases over the whole of $\mathbb R$ and is symmetric about the origin.
5. The absolute value $y=|x|$ joins two half-lines and measures the distance from zero.
6. The square root $y=\sqrt x$ has domain $[0;+\infty)$, starts from zero and grows more and more slowly.
7. The reciprocal $y=1/x$ has domain $\mathbb R\setminus\{0\}$ and two branches; the axes are its asymptotes.
8. The exponential $y=a^x$, with $a>0$ and $a\neq1$, is always positive; the logarithm $y=\log_a x$ has domain $(0;+\infty)$, and the two curves are symmetric about the bisector $y=x$.

Tobia remarks that square and absolute value have the same symmetry and the same minimum, and differ in shape: the absolute value has a sharp point at the origin, the square a smooth curve. Cube and reciprocal are both symmetric about the origin, but the first is defined and increasing everywhere, while the second is missing at zero and decreases separately on its two branches.

## [tit] Increasing and decreasing {#crescita}

A function is increasing on an interval if, for any two inputs $x_1<x_2$ in the interval, we have $f(x_1)\le f(x_2)$; it is strictly increasing if the inequality between the outputs is strict. The definitions of decreasing reverse the order of the outputs. A constant function satisfies the definition of increasing in the broad sense, because it gives back equal outputs.

The word “where” is essential. The square decreases on $(-\infty;0]$ and increases on $[0;+\infty)$; over the whole of $\mathbb R$ it is neither increasing nor decreasing. The light of the greenhouse increases from sunrise to noon, that is on $[-D;0]$, and decreases from noon to sunset. Tobia checks the decrease in the afternoon with the definition: if $0\le t_1<t_2\le D$, then $t_1^2<t_2^2$ and so $u(t_1)>u(t_2)$.

## Even and odd {#simmetrie}

A function is even if its domain is symmetric about zero and $f(-x)=f(x)$ for every $x$: the graph is symmetric about the $y$ axis. It is odd if $f(-x)=-f(x)$: the graph is symmetric about the origin. The square is even, the cube odd, and $x^2+x$ has neither symmetry: for $x=1$ it equals 2, for $x=-1$ it equals 0, and 0 is different from both 2 and $-2$.

The light of the greenhouse is even: $u(-t)=1-(-t)^2/D^2=u(t)$. An hour before noon the same light arrives as an hour after. Benedetta reminds the class to check the domain first: the function $x^2$ restricted to $[0;5]$ has an asymmetric domain, and the question of parity loses its meaning.

## [tit] Shifting a curve {#traslazioni}

The program of the lamps uses the colony’s clock, and the local noon of the greenhouses, in this season, falls at hour $t_0$ of that clock. If $s$ is the time shown by the clock, the hours that have passed since noon are $s-t_0$, and the light is
$$L(s)=u(s-t_0).$$
The graph of $u(s-t_0)$ is that of $u$ shifted by $t_0$ to the right. Tobia is afraid of getting the direction wrong, because a minus sign appears in the formula. Benedetta suggests following a point: the maximum of $u$ is at $t=0$, and that of $L$ is where $s-t_0=0$, that is at $s=t_0$. The point $(0;1)$ becomes $(t_0;1)$, shifted to the right.

The general rules are four. The graph of $f(x)+k$ is that of $f$ translated vertically by $k$; that of $f(x-h)$ is translated horizontally by $h$, to the right if $h>0$. The graph of $-f(x)$ is the reflection of that of $f$ in the $x$ axis; that of $f(-x)$ is the reflection in the $y$ axis. For example $(x-2)^2+1$ is the parabola $y=x^2$ shifted two units to the right and one up, with minimum 1 at $x=2$.

::: figura calcolo-math-c08
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,258.4,552,258.4],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[222.76,284,222.76,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,292.4],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[231.76,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[91.41,258.4,91.41,263.4],"c":"ax"},{"t":"text","p":[91.41,277.4],"s":"−2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[157.08,258.4,157.08,263.4],"c":"ax"},{"t":"text","p":[157.08,277.4],"s":"−1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[288.43,258.4,288.43,263.4],"c":"ax"},{"t":"text","p":[288.43,277.4],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[354.11,258.4,354.11,263.4],"c":"ax"},{"t":"text","p":[354.11,277.4],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[419.78,258.4,419.78,263.4],"c":"ax"},{"t":"text","p":[419.78,277.4],"s":"3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[485.46,258.4,485.46,263.4],"c":"ax"},{"t":"text","p":[485.46,277.4],"s":"4","c":"muted","size":12,"a":"middle"},{"t":"line","p":[217.76,186.4,222.76,186.4],"c":"ax"},{"t":"text","p":[213.76,190.4],"s":"2","c":"muted","size":12,"a":"end"},{"t":"line","p":[217.76,114.4,222.76,114.4],"c":"ax"},{"t":"text","p":[213.76,118.4],"s":"4","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[61.85,42.31],[65.43,51.81],[69,61.09],[72.58,70.16],[76.15,79.02],[79.73,87.66],[83.31,96.09],[86.88,104.31],[90.46,112.31],[94.03,120.1],[97.61,127.68],[101.18,135.04],[104.76,142.19],[108.34,149.13],[111.91,155.85],[115.49,162.36],[119.06,168.66],[122.64,174.74],[126.21,180.61],[129.79,186.26],[133.36,191.71],[136.94,196.93],[140.52,201.95],[144.09,206.75],[147.67,211.34],[151.24,215.72],[154.82,219.88],[158.39,223.83],[161.97,227.56],[165.55,231.08],[169.12,234.39],[172.7,237.48],[176.27,240.37],[179.85,243.03],[183.42,245.49],[187,247.73],[190.58,249.76],[194.15,251.57],[197.73,253.17],[201.3,254.56],[204.88,255.73],[208.45,256.69],[212.03,257.44],[215.61,257.97],[219.18,258.29],[222.76,258.4],[226.33,258.29],[229.91,257.97],[233.48,257.44],[237.06,256.69],[240.64,255.73],[244.21,254.56],[247.79,253.17],[251.36,251.57],[254.94,249.76],[258.51,247.73],[262.09,245.49],[265.66,243.03],[269.24,240.37],[272.82,237.48],[276.39,234.39],[279.97,231.08],[283.54,227.56],[287.12,223.83],[290.69,219.88],[294.27,215.72],[297.85,211.34],[301.42,206.75],[305,201.95],[308.57,196.93],[312.15,191.71],[315.72,186.26],[319.3,180.61],[322.88,174.74],[326.45,168.66],[330.03,162.36],[333.6,155.85],[337.18,149.13],[340.75,142.19],[344.33,135.04],[347.91,127.68],[351.48,120.1],[355.06,112.31],[358.63,104.31],[362.21,96.09],[365.78,87.66],[369.36,79.02],[372.94,70.16],[376.51,61.09],[380.09,51.81],[383.66,42.31]],"c":"force2","w":2.4},{"t":"poly","pts":[[206.34,40.15],[209.62,48.16],[212.91,55.99],[216.19,63.64],[219.47,71.11],[222.76,78.4],[226.04,85.51],[229.32,92.44],[232.61,99.19],[235.89,105.76],[239.18,112.15],[242.46,118.36],[245.74,124.39],[249.03,130.24],[252.31,135.91],[255.59,141.4],[258.88,146.71],[262.16,151.84],[265.45,156.79],[268.73,161.56],[272.01,166.15],[275.3,170.56],[278.58,174.79],[281.86,178.84],[285.15,182.71],[288.43,186.4],[291.72,189.91],[295,193.24],[298.28,196.39],[301.57,199.36],[304.85,202.15],[308.14,204.76],[311.42,207.19],[314.7,209.44],[317.99,211.51],[321.27,213.4],[324.55,215.11],[327.84,216.64],[331.12,217.99],[334.41,219.16],[337.69,220.15],[340.97,220.96],[344.26,221.59],[347.54,222.04],[350.82,222.31],[354.11,222.4],[357.39,222.31],[360.68,222.04],[363.96,221.59],[367.24,220.96],[370.53,220.15],[373.81,219.16],[377.09,217.99],[380.38,216.64],[383.66,215.11],[386.95,213.4],[390.23,211.51],[393.51,209.44],[396.8,207.19],[400.08,204.76],[403.36,202.15],[406.65,199.36],[409.93,196.39],[413.22,193.24],[416.5,189.91],[419.78,186.4],[423.07,182.71],[426.35,178.84],[429.64,174.79],[432.92,170.56],[436.2,166.15],[439.49,161.56],[442.77,156.79],[446.05,151.84],[449.34,146.71],[452.62,141.4],[455.91,135.91],[459.19,130.24],[462.47,124.39],[465.76,118.36],[469.04,112.15],[472.32,105.76],[475.61,99.19],[478.89,92.44],[482.18,85.51],[485.46,78.4],[488.74,71.11],[492.03,63.64],[495.31,55.99],[498.59,48.16],[501.88,40.15]],"c":"force","w":2.4},{"t":"arrow","p":[222.76,258.4,354.11,222.4],"c":"force3","w":2.4},{"t":"arrow","p":[157.08,222.4,288.43,186.4],"c":"force3","w":2.4},{"t":"arrow","p":[91.41,114.4,222.76,78.4],"c":"force3","w":2.4},{"t":"circle","p":[222.76,258.4,4.5],"c":"force2"},{"t":"circle","p":[354.11,222.4,4.5],"c":"force"},{"t":"text","p":[77.14,56.8],"s":"y = x²","c":"force2","size":13,"a":"start"},{"t":"text","p":[478.03,60.4],"s":"y = (x − 2)² + 1","c":"force","size":13,"a":"end"}]}
---
The parabola $y=x^2$ and its translate $y=(x-2)^2+1$, two units to the right and one up. The vertex goes from $(0;0)$ to $(2;1)$, and every other point makes the same shift.
:::

## [tit] Reflecting and stretching {#dilatazioni}

The lamps must bring the total light to a constant level $C$, chosen for the crops. The light that is missing is $C-L(s)$, that is the curve of the light reflected in the horizontal axis, $-L(s)$, and then translated upwards by $C$. The program of the lamps is therefore
$$P(s)=C-u(s-t_0)\qquad\text{between sunrise and sunset},$$
and it equals $C$ at night. At noon the lamps give the minimum, $C-1$; at sunrise and at sunset the maximum. Ginevra chooses $C$ a little greater than 1, so that the lamps stay on at noon too and the total light never falls below the level required.

Stretches change the scale. Multiplying the output, $a\,f(x)$, stretches the graph vertically by a factor $a$; multiplying the input, $f(kx)$, compresses it horizontally by a factor $k$. For the square, the point $(1;1)$ becomes $(1;2)$ with $2x^2$, and $(\tfrac12;1)$ with $(2x)^2=4x^2$: the two operations produce different curves.

Tobia finds a use for both. An Earth day at the equinox has about twelve hours of light, and a curve like Ginevra’s would be $u_T(t)=1-t^2/36$. On the planet the day lasts {{dayH|1}} hours, and the same shape is obtained by compressing the Earth curve by a factor $k=24/{{dayH|2}}\approx{{kc|2}}$: $u(t)=u_T(kt)$. If we then want to compare the maximum light with the Earth’s, neglecting the differences between the atmospheres, we multiply by {{flux|2}}: the curve becomes ${{flux|2}}\,u(t)$, lower and narrower than the Earth’s. The horizontal compression comes from the rotation of the planet, the vertical reduction from the distance and the luminosity of the star.

## [tit] The curves of the other seasons {#stagioni}

The planet’s year lasts {{year|0}} days, and its axis is tilted by about twenty degrees: in the course of the year the length of daylight and the height of the star at noon change. Ginevra does not want to write a new program for every season, and tries to obtain the seasonal curves from the equinox curve with two stretches.

Suppose that in a summer week the light lasts 1.2 times as long and the maximum stays 1, and that in a winter week the light lasts 0.8 times as long and the maximum falls to 0.7. The summer curve is $u(t/1.2)$: dividing the input by 1.2 widens the graph horizontally by the same factor, and sunrise shifts from $-D$ to $-1.2D$. The winter curve is $0.7\,u(t/0.8)$: the graph narrows horizontally and is lowered vertically. Tobia checks with the points: the winter maximum is $0.7\,u(0)=0.7$, at noon, and the light vanishes where $t/0.8=\pm D$, that is at $t=\pm0.8D$.

The order of the operations matters little in this case, because one stretch acts on the input and the other on the output. The case of a translation and a stretch on the same axis is different: $u(2(t-1))$ and $u(2t-1)$ are different curves, with the maximum at $t=1$ in the first and at $t=\tfrac12$ in the second. By following the maximum, Tobia avoids mixing them up.

## [tit] A check with points {#controllo-punti}

Before loading the program, Ginevra checks three points. At sunrise, $s=t_0-D$, the light is $u(-D)=0$ and the lamps give $C$. At noon, $s=t_0$, the light is 1 and the lamps give $C-1$. One hour after noon the light is $1-1/D^2\approx{{u1|2}}$, and the lamps give $C$ minus this value. The symmetry of the program around $t_0$ follows from the parity of $u$, and halves the checks: it is enough to verify the afternoon.

## What remains {#bilancio}

The elementary functions have shapes to be recognised at a glance, with domains, symmetries and behaviour of their own. Increase and decrease must be stated on an interval. An even function has a graph symmetric about the $y$ axis, an odd one about the origin, and the domain must be symmetric. Transformations reuse a known graph: $f(x)+k$ and $f(x-h)$ translate, $-f(x)$ and $f(-x)$ reflect, $a\,f(x)$ and $f(kx)$ stretch; to avoid getting the direction wrong it is best to follow a point. The curves of the seasons come from that of the equinox with two stretches, one on the input and one on the output. The program of the lamps of Riis is the curve of the light reflected, translated and shifted onto the colony’s clock.

## Check questions {#controllo}

::: esercizio [blocco] A translation [medio]
Describe the graph of $f(x)=(x+3)^2-2$ starting from that of $y=x^2$ and find the minimum.
>>> soluzione
$(x+3)^2=(x-(-3))^2$: the parabola shifts 3 units to the left and 2 down. The minimum is $-2$, at $x=-3$. The point $(0;0)$ becomes $(-3;-2)$.
:::

::: esercizio [blocco] Even, odd or neither [medio]
Establish whether they are even, odd or neither: $f(x)=x^4-3x^2$, $g(x)=x^3+x$, $h(x)=x^2-2x$.
>>> soluzione
$f(-x)=x^4-3x^2=f(x)$: even. $g(-x)=-x^3-x=-g(x)$: odd. $h(-x)=x^2+2x$, different from both $h(x)$ and $-h(x)$: neither.
:::

::: esercizio [blocco] Output or input [medio]
Starting from $f(x)=\sqrt x$, describe the graphs of $3\sqrt x$ and of $\sqrt{3x}$, following the point $(4;2)$.
>>> soluzione
$3\sqrt x$ stretches vertically: $(4;2)$ becomes $(4;6)$. $\sqrt{3x}$ compresses horizontally by a factor of 3: the output 2 is now obtained for $3x=4$, that is $x=\tfrac43$, and the point becomes $(\tfrac43;2)$.
:::
