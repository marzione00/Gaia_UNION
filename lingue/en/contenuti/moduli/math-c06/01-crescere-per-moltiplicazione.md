---
id: m01
titolo: Growing by multiplication
sottotitolo: [sottotitolo] Powers, exponents of every kind and the exponential function, starting from a tank of algae
tipo: capitolo
livello: base
minuti: 40
luogo: sito:serre
concetti: powers with integer, negative and fractional exponents; properties of powers; additive growth and multiplicative growth; growth factor and percentage rate; exponential function and its graph; doubling time
fonti: [fonti] Matematica di base, course book (chapter on powers and exponentials); unit “Exponentials and logarithms” of the guided path
c-m0: 40
c-q: 1.3
c-d: 50
c-m3: m0*q^3
c-m5: m0*q^5
c-m7: m0*q^7
c-m10: m0*q^10
c-l3: m0+3*d
c-l5: m0+5*d
c-l7: m0+7*d
c-l10: m0+10*d
c-t2: ln(2)/ln(q)
c-half: sqrt(q)
c-halfp: 100*(sqrt(q)-1)
c-down: 1.1*0.9
c-m1: m0*q
c-m2: m0*q^2
c-mneg: m0/q^2
---
## [tit] Two tanks in the greenhouse {#vasche}

In the main greenhouse of the colony {{colonia}}, under the transparent dome, the agronomist Lina Ostrova grows green algae in tanks of heated water. The algae serve to produce oxygen and food, and their growth has to be predicted with care: too slow and it leaves the colony without supplies, too fast and it exhausts the nutrients. Lina has prepared for the students of the school a comparison between two tanks.

In the first tank, every day, a technician adds {{d}} grams of algae taken from another culture. In the second tank nobody adds anything: the algae multiply by themselves, and in one day their mass increases by 30%, that is it is multiplied by {{q|1}}. Both tanks start from {{m0}} grams.

| Day | First tank ({{d}} g more a day) | Second tank (times {{q|1}} a day) |
|---|---|---|
| 0 | {{m0}} g | {{m0}} g |
| 3 | {{l3}} g | {{m3|0}} g |
| 5 | {{l5}} g | {{m5|0}} g |
| 7 | {{l7}} g | {{m7|0}} g |
| 10 | {{l10}} g | {{m10|0}} g |

At the beginning the first tank grows faster: fifty grams a day are a lot compared with 30% of forty grams. After a week the first tank is still ahead, but the gap is shrinking. On the tenth day the second tank has overtaken the first, and from that moment the difference increases every day. The comparison illustrates the difference between two ways of growing. In additive, or linear, growth the same quantity is added each time. In multiplicative, or exponential, growth we multiply each time by the same factor, and the quantity added grows together with the quantity present. This chapter builds the tools for describing the second.

## [tit] Powers {#potenze}

Multiplying a number $a$ by itself $n$ times is written $a^n$, and read “$a$ to the power $n$”. The number $a$ is called the base, the number $n$ the exponent. The mass of the second tank after $n$ days is therefore

$$m(n) = m_0 \cdot q^n = {{m0}} \cdot {{q|1}}^n \text{ grams}.$$

From the definition come the properties of powers, which it is better to derive than to memorise. Multiplying $a^m$ by $a^n$ means lining up $m$ factors equal to $a$ and then another $n$: in all $m + n$ factors. Raising $a^m$ to the power $n$ means repeating $n$ times a group of $m$ factors: in all $m \cdot n$ factors. Multiplying $a^n$ by $b^n$ means forming $n$ pairs $a \cdot b$.

::: legge [blocco] Properties of powers
For $a, b > 0$ and for any exponents:
$$a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \qquad (ab)^n = a^n b^n .$$
:::

The properties have a concrete meaning in the tank. Three days of growth followed by another two are equivalent to five days: ${{q|1}}^3 \cdot {{q|1}}^2 = {{q|1}}^5$. A growth by a factor ${{q|1}}^5$ repeated twice is equivalent to ten days: $({{q|1}}^5)^2 = {{q|1}}^{10}$. The rules of powers are the bookkeeping of multiplicative factors.

## [tit] Zero exponent and negative exponents {#negativi}

The definition as a repeated product makes sense only for positive integer exponents. It is useful to extend it, however, and there is a natural way of doing so: we ask that the properties of powers should go on holding. From the quotient rule, $a^n/a^n = a^{n-n} = a^0$; but a number divided by itself makes 1. So, for every positive base,

$$a^0 = 1 .$$

In the tank the meaning is immediate: after zero days the mass is the initial one, multiplied by a factor 1. By the same reasoning, $a^0/a^n = a^{-n}$, and so

$$a^{-n} = \frac{1}{a^n} .$$

A negative exponent indicates a time in the past. Two days before the beginning of the experiment the mass of the second tank was $m_0 \cdot {{q|1}}^{-2} = {{mneg|1}}$ grams: to go back two days we divide twice by the growth factor. The formula $m(n) = m_0 q^n$ therefore works for all days, past and future.

## [tit] Fractional exponents {#frazionari}

What happens in half a day? If in one day the mass is multiplied by ${{q|1}}$, in half a day it is multiplied by a factor $f$ such that two half days give one day: $f \cdot f = {{q|1}}$. The factor we are looking for is the square root of ${{q|1}}$, that is ${{half|4}}$: in twelve hours the mass grows by {{halfp|1}}%, a little less than half of 30%. The property $(a^m)^n = a^{mn}$, applied with $m = 1/2$ and $n = 2$, says that $(a^{1/2})^2 = a^1$, and so suggests the definition

$$a^{1/n} = \sqrt[n]{a}, \qquad a^{m/n} = \left(\sqrt[n]{a}\right)^m .$$

A fractional exponent describes growth over a fraction of the period. With this definition $a^x$ makes sense for every rational exponent $x$. For irrational exponents, such as $\sqrt2$ or $\pi$, $a^x$ is defined as the limit of the values $a^{r}$ with $r$ rational and closer and closer to $x$: for example $2^{\sqrt2}$ is the value approached by $2^{1.4}$, $2^{1.41}$, $2^{1.414}$ and so on. The result is that for every positive base $a$ the power $a^x$ is defined for every real number $x$, and the properties of powers go on holding.

::: errore [blocco] The negative base
Powers with a real exponent are defined only for positive bases. With a negative base, $(-8)^{1/3} = -2$ makes sense, but $(-8)^{1/2}$ is not a real number, and $(-8)^{2/6}$ would give a result different from $(-8)^{1/3}$ if the square were worked out first. To avoid these ambiguities the exponential function uses only positive bases.
:::

## The exponential function {#funzione}

Once we fix a base $a > 0$, different from 1, the function that assigns to every real number $x$ the value $a^x$ is called the exponential function with base $a$. Its graph has some features that can be read from the properties of powers.

- It always passes through the point $(0; 1)$, because $a^0 = 1$.
- It is always positive: a product of positive factors is positive, and the same holds for roots and reciprocals.
- If $a > 1$ it is increasing: going to the right we multiply by factors greater than 1. If $0 < a < 1$ it is decreasing.
- For $a > 1$, going to the left the graph approaches the horizontal axis without ever touching it: the axis is a horizontal asymptote.
- It has a property that characterises it: moving a fixed step to the right always multiplies the value by the same factor. Indeed $a^{x+h} = a^x \cdot a^h$.

The last property is the key to recognising an exponential phenomenon in data. In linear growth, equal intervals of time correspond to equal differences. In exponential growth, equal intervals of time correspond to equal ratios. In the table of the tanks, the first column grows by {{d}} grams every day; in the second the ratio between two successive days is always {{q|1}}.

## [tit] Growth factor and percentage rate {#tasso}

A percentage variation translates into a factor. Growing by 30% means going from $m$ to $m + 0.30\,m = 1.30\,m$: the factor is $q = 1 + r$, with $r$ the rate written as a decimal number. Decreasing by 10% means multiplying by $0.90$. A decrease is therefore described by an exponential function with a base less than 1, and the same mathematics describes growth and decay.

Reasoning with factors avoids a frequent mistake. An increase of 10% followed by a decrease of 10% leaves us below the starting value, because the overall factor is $1.10 \cdot 0.90 = {{down|2}}$, that is a loss of 1%. Successive percentages do not add up, their factors multiply. The “Colonist’s error” module of this planet shows how much it can cost to forget this.

Another consequence concerns intervals of time. If a quantity grows by 30% a day, in two days it grows by a factor ${{q|1}}^2 = 1.69$, that is by 69%, more than the 60% that the sum of the rates would give. In ten days it grows by a factor ${{q|1}}^{10}$, about 13.8, that is by 1279%. The compound rate over many periods always exceeds the sum of the rates, and the difference grows with the number of periods.

## [tit] The doubling time {#raddoppio}

For exponential growth there is an interval of time, always the same, after which the quantity doubles. It is called the doubling time. That it is constant follows from the characteristic property: if $q^{t_2} = 2$, then from whatever instant we start, after a time $t_2$ the quantity is multiplied by 2. For the second tank the doubling time can already be estimated from the table: between day 0 and day 3 the mass goes from {{m0}} to about {{m3|0}} grams, a little more than double. The exact value, which the second field chapter teaches how to calculate with logarithms, is about {{t2|2}} days.

The doubling time makes it possible to do sums in your head. Ten doublings multiply by $2^{10} = 1024$, about a thousand. Twenty doublings multiply by about a million, thirty by about a billion. If the algae in the second tank went on growing at the initial rate, in a month, a little more than eleven doublings, their mass would become more than two thousand times the starting one: a hundred kilograms or so in a tank designed for a few kilograms. In reality the growth slows down much earlier, because the nutrients, the light or the space run out. The “Model and limits” module describes how mathematics takes these brakes into account.

By the same reasoning we define, for a quantity that decreases, the halving time: the interval after which the quantity is reduced to half. For a radioactive substance it is called the half-life, and it is a characteristic of the isotope, independent of how much substance there is and of how much time has already passed.

## [tit] Exponential against power {#potenza}

The functions $x^2$ and $2^x$ look alike on the page and are very different in behaviour. In the first the base varies and the exponent is fixed; in the second the base is fixed and the exponent varies. A table shows what happens. For $x = 2$ and for $x = 4$ the two functions have the same value, 4 and 16. For $x = 3$ the square wins, 9 against 8. From $x = 5$ onwards the exponential takes the lead and stays ahead for ever. For $x = 10$ we compare 1024 and 100, for $x = 20$ about a million and 400.

The result holds in general. Any exponential with a base greater than 1 ends up overtaking any power, even with a large exponent. The overtaking may come late: $1.1^x$ exceeds $x^{10}$ only for $x$ greater than about 685. The reason is the way in which the two functions grow. When $x$ increases by 1, the power $x^{10}$ is multiplied by $(1 + 1/x)^{10}$, a factor that approaches 1 as $x$ grows; the exponential is always multiplied by 1.1. For $x$ large enough the factor of the power falls below that of the exponential, and from that point the distance between the two functions increases without limit.

In the greenhouse the difference has practical consequences. Imagine widening a square tank, one metre long and one metre wide, by one metre of side every day: after $t$ days its area is $(1 + t)^2$ square metres, a growth like the square of time. The algae of the second tank, which start from {{m0}} grams and grow by 30% a day, need one square metre for every three hundred grams or so. At the beginning the tank is enormously larger than necessary; after about 35 days the algae no longer fit, even though the tank has reached over one thousand three hundred square metres. Every project that has to contain exponential growth with means that grow like a power has an expiry date, and it is useful to work it out in advance.

::: sintesi [blocco] What to take away
- In additive growth the same quantity is always added; in exponential growth we always multiply by the same factor.
- The properties of powers count the factors: $a^m a^n = a^{m+n}$, $(a^m)^n = a^{mn}$; from them follow $a^0 = 1$, $a^{-n} = 1/a^n$, $a^{1/n} = \sqrt[n]{a}$.
- The exponential function $a^x$, with $a > 0$, is positive, passes through $(0; 1)$ and at equal steps multiplies by equal factors.
- A percentage rate $r$ corresponds to the factor $1 + r$; successive factors multiply.
- The doubling time, or halving time, is constant: ten doublings multiply by about a thousand.
- An exponential with a base greater than 1 ends up overtaking any power of $x$.
:::

::: figura calcolo-math-c06
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,263.2,552,263.2],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[74.09,284,74.09,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,297.2],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[83.09,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[147.73,263.2,147.73,268.2],"c":"ax"},{"t":"text","p":[147.73,282.2],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[221.36,263.2,221.36,268.2],"c":"ax"},{"t":"text","p":[221.36,282.2],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[295,263.2,295,268.2],"c":"ax"},{"t":"text","p":[295,282.2],"s":"3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[368.64,263.2,368.64,268.2],"c":"ax"},{"t":"text","p":[368.64,282.2],"s":"4","c":"muted","size":12,"a":"middle"},{"t":"line","p":[442.27,263.2,442.27,268.2],"c":"ax"},{"t":"text","p":[442.27,282.2],"s":"5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[515.91,263.2,515.91,268.2],"c":"ax"},{"t":"text","p":[515.91,282.2],"s":"6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[69.09,207.2,74.09,207.2],"c":"ax"},{"t":"text","p":[65.09,211.2],"s":"10","c":"muted","size":12,"a":"end"},{"t":"line","p":[69.09,151.2,74.09,151.2],"c":"ax"},{"t":"text","p":[65.09,155.2],"s":"20","c":"muted","size":12,"a":"end"},{"t":"line","p":[69.09,95.2,74.09,95.2],"c":"ax"},{"t":"text","p":[65.09,99.2],"s":"30","c":"muted","size":12,"a":"end"},{"t":"line","p":[69.09,39.2,74.09,39.2],"c":"ax"},{"t":"text","p":[65.09,43.2],"s":"40","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[74.09,263.2],[79.16,263.17],[84.24,263.09],[89.31,262.96],[94.38,262.77],[99.45,262.54],[104.53,262.24],[109.6,261.9],[114.67,261.5],[119.75,261.05],[124.82,260.54],[129.89,259.98],[134.96,259.37],[140.04,258.71],[145.11,257.99],[150.18,257.22],[155.25,256.4],[160.33,255.52],[165.4,254.59],[170.47,253.61],[175.55,252.57],[180.62,251.48],[185.69,250.34],[190.76,249.14],[195.84,247.89],[200.91,246.59],[205.98,245.23],[211.05,243.83],[216.13,242.36],[221.2,240.85],[226.27,239.28],[231.35,237.66],[236.42,235.99],[241.49,234.26],[246.56,232.48],[251.64,230.64],[256.71,228.76],[261.78,226.82],[266.85,224.82],[271.93,222.78],[277,220.68],[282.07,218.53],[287.15,216.32],[292.22,214.06],[297.29,211.75],[302.36,209.38],[307.44,206.97],[312.51,204.49],[317.58,201.97],[322.65,199.39],[327.73,196.76],[332.8,194.08],[337.87,191.34],[342.95,188.55],[348.02,185.7],[353.09,182.81],[358.16,179.86],[363.24,176.86],[368.31,173.8],[373.38,170.69],[378.45,167.53],[383.53,164.31],[388.6,161.04],[393.67,157.72],[398.75,154.35],[403.82,150.92],[408.89,147.44],[413.96,143.9],[419.04,140.31],[424.11,136.67],[429.18,132.98],[434.25,129.23],[439.33,125.43],[444.4,121.58],[449.47,117.67],[454.55,113.71],[459.62,109.7],[464.69,105.63],[469.76,101.51],[474.84,97.34],[479.91,93.11],[484.98,88.84],[490.05,84.5],[495.13,80.12],[500.2,75.68],[505.27,71.19],[510.35,66.65],[515.42,62.05],[520.49,57.4],[525.56,52.69],[530.64,47.94]],"c":"force","w":2.4},{"t":"poly","pts":[[52,258.65],[56.62,258.45],[61.25,258.24],[65.87,258.02],[70.49,257.79],[75.11,257.55],[79.74,257.29],[84.36,257.03],[88.98,256.76],[93.6,256.47],[98.23,256.17],[102.85,255.86],[107.47,255.53],[112.1,255.19],[116.72,254.84],[121.34,254.46],[125.96,254.07],[130.59,253.67],[135.21,253.24],[139.83,252.8],[144.45,252.34],[149.08,251.86],[153.7,251.35],[158.32,250.83],[162.95,250.27],[167.57,249.7],[172.19,249.1],[176.81,248.47],[181.44,247.82],[186.06,247.13],[190.68,246.42],[195.3,245.67],[199.93,244.89],[204.55,244.08],[209.17,243.23],[213.8,242.34],[218.42,241.41],[223.04,240.44],[227.66,239.43],[232.29,238.37],[236.91,237.27],[241.53,236.12],[246.15,234.91],[250.78,233.65],[255.4,232.34],[260.02,230.97],[264.65,229.53],[269.27,228.04],[273.89,226.47],[278.51,224.84],[283.14,223.13],[287.76,221.35],[292.38,219.49],[297,217.55],[301.63,215.52],[306.25,213.4],[310.87,211.18],[315.5,208.87],[320.12,206.45],[324.74,203.93],[329.36,201.29],[333.99,198.54],[338.61,195.66],[343.23,192.66],[347.85,189.52],[352.48,186.24],[357.1,182.82],[361.72,179.25],[366.35,175.51],[370.97,171.61],[375.59,167.54],[380.21,163.28],[384.84,158.84],[389.46,154.2],[394.08,149.35],[398.7,144.29],[403.33,139],[407.95,133.47],[412.57,127.71],[417.2,121.68],[421.82,115.38],[426.44,108.81],[431.06,101.94],[435.69,94.77],[440.31,87.28],[444.93,79.46],[449.55,71.29],[454.18,62.75],[458.8,53.84],[463.42,44.52],[468.05,34.8]],"c":"force2","w":2.4},{"t":"circle","p":[221.36,240.8,4.5],"c":"force3"},{"t":"circle","p":[368.64,173.6,4.5],"c":"force3"},{"t":"text","p":[213.36,230.8],"s":"(2; 4)","c":"force3","size":13,"a":"end"},{"t":"text","p":[358.64,165.6],"s":"(4; 16)","c":"force3","size":13,"a":"end"},{"t":"text","p":[445,57.35],"s":"2ˣ","c":"force2","size":16,"a":"end"},{"t":"text","p":[515.59,84.23],"s":"x²","c":"force","size":16,"a":"start"}]}
---
The functions $x^2$ and $2^x$ coincide for $x=2$ and for $x=4$. Between the two points the square is above; beyond the second the exponential takes the lead and stays there.
:::

## Check questions {#controllo}

::: esercizio [blocco] The day before [base]
How many grams of algae were there in the second tank the day before the experiment began?
>>> soluzione
$m(-1) = m_0 \cdot q^{-1} = {{m0}}/{{q|1}} \approx 30.8$ grams. A frequent mistake is to take 30% off 40 grams, obtaining 28: but the 30% has to be worked out on the mass of the day before, which is the unknown. Dividing by the factor is the correct way to go back.
:::

::: esercizio [blocco] Half a day and a day and a half [medio]
By what factor does the mass of the second tank grow in a day and a half? Write it as a power of {{q|1}} and work it out.
>>> soluzione
A day and a half corresponds to the exponent $3/2$: the factor is ${{q|1}}^{3/2} = {{q|1}} \cdot \sqrt{{{q|1}}} \approx 1.48$. The mass therefore grows by about 48%, more than the 45% we would obtain by adding the 30% of one day and the 15% of half a day: the factors multiply, and the growth of each period also applies to that of the previous periods.
:::

::: esercizio [blocco] Recognising growth [base]
A quantity equals 5, 7.5, 11.25, 16.875 in four measurements made at intervals of one hour. Is the growth linear or exponential? With which factor or with which increment?
>>> soluzione
The differences are 2.5, 3.75, 5.625: they are not constant, so the growth is not linear. The ratios are all 1.5: the growth is exponential with a factor of 1.5 per hour, that is with a rate of 50% per hour.
:::
