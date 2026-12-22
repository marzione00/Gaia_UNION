---
id: m03
titolo: Low tide at the Paca mine
sottotitolo: [sottotitolo] An advanced chapter on the coastal mine that works only at low tide, where two measured components merge into a single sinusoid, to learn the addition, double-angle and half-angle formulas, trigonometric equations with their families of solutions, the selection in an interval and inequalities
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:miniera
concetti: addition formulas; duplication and bisection; trigonometric equations; selecting solutions in an interval; trigonometric inequalities; sinusoids, amplitude, period and phase
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Le identità come conseguenze delle rotazioni”, with the sub-paragraph “Duplicazione e bisezione”, “Equazioni e famiglie di soluzioni”, with the sub-paragraphs “Ricondurre un’equazione a un rapporto noto” and “Selezione degli angoli in un intervallo”, “Disequazioni goniometriche” and “Dal cerchio al tempo: costruire una sinusoide”; the tide gauge data are invented
---
## [tit] Working with the tide {#marea}

In the Fodina Paca twelve people extract ore from the coastal sea floor near {{colonia}}. The sea floor emerges only at low tide, and the rovers can work there when the water above the digging point falls below one metre. The head of the mine wants to know in advance when the working windows open, and asks for help from Corrado Pallavicini, who runs the harbour’s tide gauge. Ottavia Lanzoni takes the class to the mine, because the answer requires almost the whole of trigonometry.

The tide gauge records the height of the water at the digging point. The recordings show a cycle that repeats itself about every 17.4 hours: a little more than half of the planet’s day, which lasts {{dayH|1}} hours, because while the planet rotates the moon also moves along its orbit. With the time $t$ in hours and the angular frequency $\omega=2\pi/17.4\approx0.361$ radians per hour, Corrado has fitted to the data the function
$$h(t)=2+0.9\cos(\omega t)+1.2\sin(\omega t),$$
with the height in metres and $t=0$ at the beginning of the recording. Real tides add up many components, tied to the moon, to the star and to the shape of the coast; Corrado’s model keeps only one, the largest.

## [tit] Two components, a single wave {#componenti}

Nicolò Fabbriani asks what the maximum height is and when low tide falls, because with two terms the function is hard to read. Ottavia shows that the sum of a cosine and a sine with the same angular frequency is still a sinusoid, with an amplitude and a phase to be found. We try to write
$$0.9\cos(\omega t)+1.2\sin(\omega t)=R\cos(\omega t-\varphi).$$

To expand the right-hand side we need the addition formula for the cosine: $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$. With $\alpha=\omega t$ and $\beta=\varphi$ the right-hand side becomes $R\cos\varphi\cos(\omega t)+R\sin\varphi\sin(\omega t)$, and comparing the coefficients:
$$R\cos\varphi=0.9,\qquad R\sin\varphi=1.2.$$
Squaring and adding, by the fundamental identity, $R^2=0.81+1.44=2.25$, so $R=1.5$. The cosine and the sine of $\varphi$ are positive, $0.6$ and $0.8$, so $\varphi$ lies in the first quadrant, and $\tan\varphi=1.2/0.9=\tfrac43$ gives $\varphi\approx0.927$ radians, about $53.1°$. The tide is
$$h(t)=2+1.5\cos(\omega t-\varphi).$$
The mean level is 2 metres, the amplitude 1.5. The water oscillates between 0.5 and 3.5 metres, and high tide falls when $\omega t=\varphi$, that is at $t=\varphi/\omega\approx2.57$ hours; low tide half a period later, at about 11.27 hours.

## [tit] The addition formulas and their consequences {#formule}

Ottavia sums up the addition formulas, which will be proved separately with a rotation:
$$\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta,\qquad\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta.$$
With the exact values we obtain other exact values: $\sin75°=\sin(45°+30°)=\tfrac{\sqrt2}2\cdot\tfrac{\sqrt3}2+\tfrac{\sqrt2}2\cdot\tfrac12=\tfrac{\sqrt6+\sqrt2}4\approx0.966$.

Setting $\alpha=\beta=x$ we obtain the double-angle formulas:
$$\sin2x=2\sin x\cos x,\qquad\cos2x=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1.$$
Solving the last two for the squares we obtain the half-angle formulas, $\sin^2(x/2)=(1-\cos x)/2$ and $\cos^2(x/2)=(1+\cos x)/2$. The sign of the root is chosen according to the quadrant of $x/2$: for example $\cos15°=\sqrt{(1+\cos30°)/2}\approx0.966$, with the positive sign because $15°$ lies in the first quadrant. Nicolò notes that $\cos15°$ and $\sin75°$ coincide, as they must, because the two angles are complementary.

One last consequence makes it possible to express sine and cosine with a single variable. Setting $t=\tan(x/2)$, the double-angle formulas and the identity $1+\tan^2(x/2)=1/\cos^2(x/2)$ give
$$\sin x=\frac{2t}{1+t^2},\qquad\cos x=\frac{1-t^2}{1+t^2}.$$
The substitution turns an equation in sine and cosine into an algebraic equation in $t$. However, it leaves out the angles $x=\pi+2k\pi$, where the tangent of $x/2$ is missing, and those angles have to be checked separately in the original equation.

## [tit] When the tide falls to one metre {#equazione}

The head of the mine wants to know when the water falls to exactly one metre. The equation is
$$2+1.5\cos(\omega t-\varphi)=1\quad\Longleftrightarrow\quad\cos(\omega t-\varphi)=-\tfrac23.$$
Ottavia recalls the method: first we look for all the solutions in one turn, then we add the periodicity. Calling $u=\omega t-\varphi$, on the unit circle the points with abscissa $-\tfrac23$ are two, symmetric about the horizontal axis, with angles $\pm\beta$, where $\beta=\arccos(-\tfrac23)\approx2.301$ radians, about $131.8°$. All the solutions are
$$u=\pm\beta+2k\pi,\qquad k\in\mathbb Z.$$
Going back to time, $\omega t=\varphi\pm\beta+2k\pi$, and dividing by $\omega$, periodic term included:
$$t=\frac{\varphi+\beta}\omega+k\cdot17.4\quad\text{or}\quad t=\frac{\varphi-\beta}\omega+k\cdot17.4.$$
The first family starts from about 8.94 hours, when the water falls below the metre; the second, for $k=1$, gives about 13.60 hours, when it rises again. Ottavia has the class draw the two sequences of instants on a time line: each family advances by 17.4 hours at every step, and the two alternate.

If the number on the right of the equation had been less than $-1$, for example if the water had to fall to 0.3 metres, the equation $\cos u=-\tfrac{17}{15}$ would have no real solutions, because the tide never falls so low.

## [tit] The working windows {#disequazione}

The rovers work when $h(t)\le1$, that is when $\cos u\le-\tfrac23$. On the circle, the points with abscissa less than or equal to $-\tfrac23$ form the arc on the left, between the angles $\beta$ and $2\pi-\beta$. In one turn the inequality holds for $\beta\le u\le2\pi-\beta$, and in general for
$$\beta+2k\pi\le\omega t-\varphi\le2\pi-\beta+2k\pi.$$
In the first cycle the window goes from about 8.94 to about 13.60 hours: it lasts about 4.66 hours and is centred on the low tide at 11.27. The end points are included, because the inequality is non-strict and at those instants the water is exactly one metre deep.

Nicolò checks with an instant inside, $t=11$: the angle $u=0.361\cdot11-0.927\approx3.05$ is close to $\pi$, the cosine is about $-1$ and the height about 0.5 metres, below the threshold. With an instant outside, $t=6$, we have $u\approx1.24$ and $\cos u\approx0.32$: the height is about 2.5 metres, above the threshold.

::: figura calcolo-math-c09
{"w":620,"h":320,"items":[{"t":"arrow","p":[48,280,612,280],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,284,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[612,314],"s":"[fig] t (hours)","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"h (m)","c":"ax","size":13,"a":"start"},{"t":"line","p":[154.38,280,154.38,285],"c":"ax"},{"t":"text","p":[154.38,299],"s":"6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[256.75,280,256.75,285],"c":"ax"},{"t":"text","p":[256.75,299],"s":"12","c":"muted","size":12,"a":"middle"},{"t":"line","p":[359.12,280,359.12,285],"c":"ax"},{"t":"text","p":[359.12,299],"s":"18","c":"muted","size":12,"a":"middle"},{"t":"line","p":[461.5,280,461.5,285],"c":"ax"},{"t":"text","p":[461.5,299],"s":"24","c":"muted","size":12,"a":"middle"},{"t":"line","p":[563.88,280,563.88,285],"c":"ax"},{"t":"text","p":[563.88,299],"s":"30","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,215.38,52,215.38],"c":"ax"},{"t":"text","p":[43,219.38],"s":"1","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,150.77,52,150.77],"c":"ax"},{"t":"text","p":[43,154.77],"s":"2","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,86.15,52,86.15],"c":"ax"},{"t":"text","p":[43,90.15],"s":"3","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52,92.59],[55.36,87.23],[58.72,82.19],[62.08,77.5],[65.44,73.18],[68.8,69.25],[72.16,65.73],[75.51,62.64],[78.87,60],[82.23,57.82],[85.59,56.1],[88.95,54.86],[92.31,54.11],[95.67,53.85],[99.03,54.07],[102.39,54.79],[105.75,55.99],[109.11,57.66],[112.47,59.81],[115.82,62.42],[119.18,65.47],[122.54,68.96],[125.9,72.86],[129.26,77.15],[132.62,81.81],[135.98,86.82],[139.34,92.16],[142.7,97.79],[146.06,103.69],[149.42,109.83],[152.78,116.17],[156.13,122.69],[159.49,129.35],[162.85,136.12],[166.21,142.96],[169.57,149.84],[172.93,156.73],[176.29,163.58],[179.65,170.38],[183.01,177.07],[186.37,183.63],[189.73,190.02],[193.09,196.22],[196.44,202.18],[199.8,207.89],[203.16,213.31],[206.52,218.41],[209.88,223.17],[213.24,227.56],[216.6,231.57],[219.96,235.17],[223.32,238.34],[226.68,241.07],[230.04,243.34],[233.4,245.15],[236.75,246.48],[240.11,247.32],[243.47,247.68],[246.83,247.55],[250.19,246.93],[253.55,245.82],[256.91,244.23],[260.27,242.17],[263.63,239.65],[266.99,236.68],[270.35,233.28],[273.71,229.46],[277.07,225.24],[280.42,220.64],[283.78,215.7],[287.14,210.42],[290.5,204.84],[293.86,198.99],[297.22,192.9],[300.58,186.59],[303.94,180.1],[307.3,173.47],[310.66,166.72],[314.02,159.89],[317.38,153.01],[320.73,146.12],[324.09,139.26],[327.45,132.45],[330.81,125.73],[334.17,119.15],[337.53,112.72],[340.89,106.48],[344.25,100.47],[347.61,94.71],[350.97,89.24],[354.33,84.07],[357.69,79.25],[361.04,74.78],[364.4,70.7],[367.76,67.02],[371.12,63.77],[374.48,60.95],[377.84,58.59],[381.2,56.7],[384.56,55.28],[387.92,54.34],[391.28,53.89],[394.64,53.93],[398,54.46],[401.35,55.47],[404.71,56.97],[408.07,58.94],[411.43,61.37],[414.79,64.26],[418.15,67.58],[421.51,71.32],[424.87,75.47],[428.23,79.99],[431.59,84.87],[434.95,90.09],[438.31,95.61],[441.66,101.41],[445.02,107.46],[448.38,113.73],[451.74,120.19],[455.1,126.8],[458.46,133.53],[461.82,140.35],[465.18,147.22],[468.54,154.11],[471.9,160.98],[475.26,167.8],[478.62,174.53],[481.97,181.15],[485.33,187.61],[488.69,193.88],[492.05,199.94],[495.41,205.75],[498.77,211.28],[502.13,216.51],[505.49,221.4],[508.85,225.94],[512.21,230.09],[515.57,233.85],[518.93,237.18],[522.29,240.08],[525.64,242.53],[529,244.52],[532.36,246.03],[535.72,247.06],[539.08,247.6],[542.44,247.66],[545.8,247.22],[549.16,246.3],[552.52,244.89],[555.88,243.01],[559.24,240.67],[562.6,237.86],[565.95,234.62],[569.31,230.96],[572.67,226.89],[576.03,222.44],[579.39,217.62],[582.75,212.47],[586.11,207],[589.47,201.25]],"c":"force2","w":2.4},{"t":"poly","pts":[[52,215.38],[589.47,215.38]],"c":"force","w":1.6,"dash":1},{"t":"poly","pts":[[204.5,215.38],[204.5,280]],"c":"force3","w":1.6,"dash":1},{"t":"poly","pts":[[283.99,215.38],[283.99,280]],"c":"force3","w":1.6,"dash":1},{"t":"line","p":[204.5,280,283.99,280],"c":"force3","w":5},{"t":"circle","p":[204.5,215.38,4],"c":"force3"},{"t":"circle","p":[283.99,215.38,4],"c":"force3"},{"t":"poly","pts":[[501.39,215.38],[501.39,280]],"c":"force3","w":1.6,"dash":1},{"t":"poly","pts":[[580.87,215.38],[580.87,280]],"c":"force3","w":1.6,"dash":1},{"t":"line","p":[501.39,280,580.87,280],"c":"force3","w":5},{"t":"circle","p":[501.39,215.38,4],"c":"force3"},{"t":"circle","p":[580.87,215.38,4],"c":"force3"},{"t":"text","p":[198.5,272],"s":"8.94","c":"force3","size":12,"a":"end"},{"t":"text","p":[289.99,272],"s":"13.60","c":"force3","size":12,"a":"start"},{"t":"text","p":[352.3,207.38],"s":"[fig] one metre","c":"force","size":12,"a":"middle"}]}
---
The height of the water $h(t)=2+1.5\cos(\omega t-\varphi)$ in a cycle of 17.4 hours. The green bars on the axis mark the two windows in which $h\le1$: the first goes from about 8.94 to about 13.60 hours, around low tide.
:::

## [tit] The windows of one day {#selezione}

A day of the planet lasts about {{dayH|1}} hours, and the head of the mine wants the windows between $t=0$ and $t=33.85$. The windows repeat themselves every 17.4 hours: the first goes from 8.94 to 13.60, the second from 26.34 to 31.00. A third would begin at 43.74 hours, outside the day. Ottavia shows the general procedure: we impose the constraints on the complete expression of $t$ and obtain the allowed integers. For the beginning of the windows, $0\le8.94+17.4\,k\le33.85$ gives $-0.51\le k\le1.43$, that is $k=0$ or $k=1$.

Every day the mine therefore has two windows of about four hours and forty minutes. Since the period of the tide slightly exceeds half of the day, the windows shift a little later every day, and the mine’s calendar has to be redone with the same formula.

## [tit] Other equations with sine and cosine {#altre}

Before leaving the mine, Ottavia shows the class two types of equation that are solved with the same ideas. The first combines sine and cosine with different coefficients, such as $\sin x+\cos x=1$. With the method of amplitude and phase, $R=\sqrt2$ and $\varphi=\pi/4$, the equation becomes $\sqrt2\sin(x+\pi/4)=1$, that is $\sin(x+\pi/4)=\sqrt2/2$. The angles of one turn with that sine are $\pi/4$ and $3\pi/4$, so $x=2k\pi$ or $x=\pi/2+2k\pi$. Nicolò checks: $\sin0+\cos0=1$ and $\sin\tfrac\pi2+\cos\tfrac\pi2=1$.

The second type is homogeneous: all the terms have the same degree in sine and cosine, such as $2\sin^2x-3\sin x\cos x+\cos^2x=0$. First we check the angles with $\cos x=0$: there the left-hand side is 2, and those angles are excluded. For the others we divide by $\cos^2x$ and obtain $2\tan^2x-3\tan x+1=0$, that is $(2\tan x-1)(\tan x-1)=0$. The solutions are $x=\pi/4+k\pi$ or $x=\arctan\tfrac12+k\pi$, with the period of the tangent. Ottavia insists on the initial check: dividing by a quantity that may vanish loses solutions, and in other equations the angles with zero cosine might be precisely the solutions.

## [tit] Checking the model {#controllo-modello}

Corrado compares the model with the recordings. At the initial instant the model gives $h(0)=2+0.9=2.9$ metres, and the tide gauge read 2.9; at high tide, around 2.6 hours, the model gives 3.5 metres and the tide gauge 3.45. The deviations of a few centimetres come from the wind and the waves, which the model neglects. Corrado adds a prudent rule: the working windows are shortened by a quarter of an hour at each end, to absorb the deviations.

## [tit] The current on the sea floor {#corrente}

The tidal current carries sediment along, and its strength matters for the safety of the rovers. Corrado explains that the current is strongest when the level changes fastest, halfway between high and low tide, and that its speed follows a sinusoid in its turn, $v(t)=v_0\sin(\omega t-\varphi)$, zero at the moments of high and low tide. The push of the water on the rovers grows with the square of the speed, and by the double-angle formula
$$\sin^2(\omega t-\varphi)=\frac{1-\cos(2\omega t-2\varphi)}2.$$
The push therefore oscillates with double the angular frequency, that is with a period of 8.7 hours: two maxima for each tidal cycle, one with the water rising and one with the water falling. Its mean value is half of the maximum, because the cosine has zero mean over one period. The head of the mine sets the return of the rovers before the maximum of the current that follows each window.

## [tit] The formulas in practice {#pratica}

Corrado confesses that at the tide gauge nobody solves the equations by hand: the harbour program calculates the windows with a numerical method. Ottavia replies that the numerical method needs to know how many solutions to look for and where, and that the formulas give precisely this information: two instants per cycle, symmetric about low tide, separated by one period in the following cycles. The program merely refines the instants, and the formulas check its results. A program that found three instants in one cycle, or windows not centred on low tide, would signal an error in the data or in the code.

## What remains {#bilancio}

The addition formulas make it possible to merge a cosine and a sine of the same angular frequency into a single sinusoid, with the amplitude given by the fundamental identity and the phase chosen with the quadrant. From them follow the double-angle and half-angle formulas, and the double-angle formula shows that the push of the current oscillates with half the period. A trigonometric equation is solved by finding the solutions of one turn and adding the periodicity; if the argument is $\omega t-\varphi$, we solve for the argument and then divide the whole family, periodic term included. An inequality is read as an arc of the circle, and the selection in an interval goes through the constraints on the integers. In homogeneous equations the angles with zero cosine are checked before dividing. The harbour’s numerical programs refine the instants, and the formulas say how many solutions to look for and where. The windows of the Paca mine are now posted on the notice board, recalculated every week.

## Check questions {#controllo}

::: esercizio [blocco] Amplitude and phase [avanzato]
Write $3\sin x+4\cos x$ in the form $R\sin(x+\varphi)$.
>>> soluzione
$R\sin(x+\varphi)=R\cos\varphi\sin x+R\sin\varphi\cos x$, so $R\cos\varphi=3$ and $R\sin\varphi=4$. $R=\sqrt{9+16}=5$, $\tan\varphi=\tfrac43$ with $\varphi$ in the first quadrant: $\varphi\approx0.927$ radians. The maximum is 5.
:::

::: esercizio [blocco] An equation with a double argument [avanzato]
Solve $\sin2x=\tfrac12$ in the interval $[0;2\pi)$.
>>> soluzione
$2x=\tfrac\pi6+2k\pi$ or $2x=\tfrac{5\pi}6+2k\pi$, so $x=\tfrac\pi{12}+k\pi$ or $x=\tfrac{5\pi}{12}+k\pi$. In $[0;2\pi)$: $\tfrac\pi{12}$, $\tfrac{5\pi}{12}$, $\tfrac{13\pi}{12}$, $\tfrac{17\pi}{12}$.
:::

::: esercizio [blocco] A wider window [avanzato]
If the rovers could work with 1.5 metres of water, how long would each window last?
>>> soluzione
$2+1.5\cos u\le1.5$ gives $\cos u\le-\tfrac13$, with $\beta=\arccos(-\tfrac13)\approx1.911$. The window in $u$ goes from $\beta$ to $2\pi-\beta$, with a width of $2\pi-2\beta\approx2.461$ radians, that is $2.461/0.361\approx6.8$ hours.
:::

::: esercizio [blocco] The period of the current [avanzato]
If the tide had a period of 12.4 hours, what period would the push of the current, proportional to $\sin^2(\omega t)$, have?
>>> soluzione
By the double-angle formula $\sin^2(\omega t)=\tfrac12(1-\cos2\omega t)$: the angular frequency doubles and the period is halved, 6.2 hours.
:::
