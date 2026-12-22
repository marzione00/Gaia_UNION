---
id: m14
titolo: Six limits among the Obelisci Ulter
sottotitolo: Six points where the tools of calculus stop working or require caution; a tangent used too far away, a jump that wipes out the derivative, a neck of rock that breaks in a finite time, partial derivatives that are not enough, an ideal resonance that grows without end and a function that rectangles cannot measure
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:camini
concetti: derivative as linear approximation; continuity and the intermediate value theorem; separable equations, existence and uniqueness; partial derivatives and gradient; oscillations and second-order equations; Riemann sums and integral
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “La derivata come parte lineare della variazione”, “I reali, la continuità e i valori che vengono raggiunti”, “Quando l’incognita è una funzione del tempo”, “Equazioni del secondo ordine e oscillazioni”, “Più variabili e la lingua delle equazioni di campo” and “Rettangoli, sezioni e integrale di Riemann”; the models of erosion are invented
---
## Pinnacles with a hat {#camini}

The Obelisci Ulter are nine pinnacles of soft rock, up to twenty-four metres high, each protected by a cap of harder rock. As long as the cap holds, the column beneath is sheltered; when the cap falls, the soft rock crumbles rapidly until it is reduced to a conical heap of fragments. The sand raised by the wind strikes more often near the ground, where the grains bounce, and this is why several pinnacles are narrower at the bottom than at the top. Gilberta Mazzocchi brings the class of the colony {{colonia}} here to discuss what calculus does not guarantee. Olimpia Sbaraglia, who has measured the pinnacles for years, supplies the examples.

## First limit: a tangent that is too long {#tangente}

Olimpia has measured a pinnacle without a cap, which in the last five years has become lower by 4 cm a year. Ninfa Bellagamba extends the tangent: being 6 m high, it would disappear in 150 years. Olimpia shakes her head. A column without a cap wears away faster and faster, because its top becomes narrower and more crumbly, and the rate of 4 cm a year holds only now. The tangent is the best linear approximation near the point of contact, and its error grows with the square of the distance from that point: for the next few years the prediction is good, for the next few centuries it has no foundation. A derivative describes a local change, and no derivative, by itself, says how far one can extrapolate.

## Second limit: a jump {#salto}

When the cap of a pinnacle falls, its height decreases in an instant by a couple of metres. As a function of time, the height has a jump. At that instant there is no derivative, and the intermediate value theorem falls, because the height goes from 18 m to 16 m without taking the values in between. Ninfa observes that the integral, instead, survives jumps: the mean height over a century is calculated all the same, by adding the stretch before the jump and the one after, because a function with a finite number of jumps is still integrable. Gilberta adds that many natural phenomena are continuous for long stretches and discontinuous at a few instants, and that models must say where those instants are.

## Third limit: a neck that breaks {#collo}

The thinnest pinnacle has at its base a neck with a radius of only 40 cm. Olimpia proposes an invented model for its erosion: the thinner the neck, the faster the wind wears it away, at a rate inversely proportional to the radius, $r'=-k/r$. It is a separable equation: $r\,r'=-k$, that is $r^2=r_0^2-2kt$. The radius arrives at zero in the finite time $T=r_0^2/(2k)$, and from that moment the formula, which would give the root of a negative number, loses its meaning. Physically the pinnacle collapses earlier, when the neck no longer bears the weight. Gilberta connects the case with the equation $y'=y^2$, whose solution diverges in a finite time: in both cases the local law is regular, and the solution ceases to exist after a limited time. An existence theorem guarantees a solution for a while, and leaves open the question of how long.

## Fourth limit: partial derivatives that are not enough {#parziali}

Olimpia describes the density of the sand carried by the wind as a function of two variables, the height above the ground and the distance from the pinnacle. Gilberta introduces partial derivatives: the derivative with respect to one variable is calculated by keeping the other fixed. The vector of the two partial derivatives, the gradient, indicates the direction in which the function grows fastest, and is perpendicular to the contour lines. When the partial derivatives are continuous, the function is well approximated by a linear part in all directions.

The limit lies in the word continuous. Gilberta shows the function $f(x,y)=xy/(x^2+y^2)$, with $f(0,0)=0$. On the axes it is always zero, so at the origin the two partial derivatives exist and are zero. Along the diagonal $y=x$, however, it is always $\tfrac12$, and the function is not even continuous at the origin. The partial derivatives at a point look only along two directions, and by themselves leave all the others uncovered. To use the gradient we need partial derivatives that are continuous in a neighbourhood.

## Fifth limit: an ideal resonance {#risonanza}

Olimpia tells that the wind makes the slenderest pinnacles oscillate very slightly, and that engineers fear resonance. Gilberta writes the ideal model of an oscillator without friction pushed at its own frequency, $y''+y=\cos t$. One solution is $y=\tfrac12\,t\sin t$, as can be checked by differentiating twice: its amplitude grows without limit. Ninfa asks whether the pinnacle will then certainly collapse. Gilberta answers that the model has removed friction, and that with even a small friction the amplitude stops growing and settles; moreover the wind does not blow with a perfectly constant frequency. Unlimited growth signals a real risk, and its numerical value, projected to infinity, describes only the model.

## Sixth limit: a function that rectangles do not measure {#dirichlet}

The last limit is purely mathematical. Gilberta considers the function that is 1 at the rational numbers and 0 at the irrational ones, on the interval from 0 to 1. In every small interval there are both rational and irrational numbers, so every upper sum is 1 and every lower sum is 0, however fine the partition. The Riemann sums do not approach a common number, and the function is not integrable in the sense of Riemann. Ninfa notes that no real measurement could distinguish rational from irrational numbers, and Gilberta confirms: the example describes a mathematical object without a physical counterpart, and shows that the definition of the integral has a domain of validity, which includes continuous functions and those with a finite number of jumps.

## What remains {#bilancio}

The derivative describes a change near a point, and the tangent holds only there. A jump wipes out the derivative and the intermediate value theorem, while the integral bears it. A solution of a differential equation may cease to exist in a finite time, even when the law is regular. Partial derivatives guarantee a linear approximation only if they are continuous in a neighbourhood of the point. A model without friction can predict unlimited growth that a real system does not reach. And some functions escape the Riemann integral. As the pinnacles depend on their cap, every tool depends on its hypotheses.

## Check questions {#controllo}

::: esercizio The neck of the pinnacle [base]
With $r_0=0.4$ m and $k=0.0008$ m² a year, after how long does the model predict that the radius vanishes? What happens at half of that time?
>>> soluzione
$T=0.16/0.0016=100$ years. At half time $r^2=0.16-0.08=0.08$, so $r\approx0.28$ m: the radius has fallen by only 29%, and the rest of the descent is faster and faster.
:::

::: esercizio The ideal resonance [medio]
Check that $y=\tfrac12t\sin t$ solves $y''+y=\cos t$.
>>> soluzione
$y'=\tfrac12\sin t+\tfrac12t\cos t$, $y''=\cos t-\tfrac12t\sin t$. Then $y''+y=\cos t$.
:::

::: esercizio A gradient [medio]
Work out the gradient of $f(x,y)=x^2+xy$ at the point $(1;2)$ and the approximate change of $f$ for a displacement of $(0.1;-0.1)$.
>>> soluzione
$f_x=2x+y=4$, $f_y=x=1$. The change is about $4\cdot0.1+1\cdot(-0.1)=0.3$; the exact value is $f(1.1;1.9)-f(1;2)=3.30-3=0.30$, because the remainder $h^2+hk$ is $0.01-0.01=0$.
:::

::: esercizio A jump and an integral [base]
The height of a pinnacle is 18 m for 40 years, then the cap falls and it is 16 m for another 60 years. What is the mean height over the century? Is there an instant at which the height is 17 m?
>>> soluzione
The mean is $(18\cdot40+16\cdot60)/100=16.8$ m: the integral bears the jump. No instant has height 17 m, because the function jumps from 18 to 16 without values in between.
:::
