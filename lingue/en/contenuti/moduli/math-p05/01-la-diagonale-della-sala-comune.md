---
id: m01
titolo: The diagonal of the common room
sottotitolo: A basic chapter on the square root of two, starting from the square floor tiles of a symbiotic settlement; the continued fraction and its convergents, Pell’s equation and the descent that finds all its solutions, the quadratic field with its norm and its units, the lengths constructible with straightedge and compass, the tower law and the impossibility of doubling the cube
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: continued fractions and convergents; Pell's equation and descent; quadratic fields and norm; straightedge-and-compass constructions; degree of an extension and the tower law; impossibility of doubling the cube
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraphs “Una frazione che contiene la propria coda”, “Una quasi uguaglianza diventa un’equazione esatta”, “Abitare un campo quadratico”, “Le costruzioni geometriche scelgono le operazioni disponibili” and “Il cubo doppio e un ostacolo di grado tre”, and problem AV-P05.01; the tiles of the common room are invented
---
## A diagonal without a fraction {#diagonale}

The floor of the common room of the colony {{colonia}} is made of square resin tiles, a metre wide, laid over the ducts of the bioreactors. To strengthen the oldest tiles, the technicians fix some of them along the diagonal with a steel bar. Ermelinda Saporiti takes the class to look at the work and asks how long the bar has to be. By Pythagoras’ theorem the diagonal measures $\sqrt2$ metres, and Kesiro, the boy who comes from the {{villaggio}}, proposes writing it as a fraction so as to be able to measure it with a notched rule.

Ermelinda reminds the class that no fraction has square 2: if $p/q$, reduced to lowest terms, had square 2, we would have $p^2=2q^2$, so $p$ would be even, then $q$ would be even, against the choice of a reduced fraction. Giving up exact equality leaves open another question, more useful in the workshop: which fractions come close to the diagonal, and with what guaranteed error?

To answer, Ermelinda starts from an exact identity. Since $(\sqrt2-1)(\sqrt2+1)=1$, the part of $\sqrt2$ that exceeds 1 is the inverse of $1+\sqrt2$:
$$\sqrt2=1+\frac{1}{1+\sqrt2}=1+\frac{1}{2+(\sqrt2-1)}.$$
In the last denominator the same quantity $\sqrt2-1$ appears again, and it can be replaced once more by $1/(2+(\sqrt2-1))$. Repeating the substitution we obtain a nested expression, the continued fraction of $\sqrt2$, in which every denominator is 2 plus a new fraction. Kesiro observes that the expression never ends, and asks what the dots mean. Ermelinda answers that the resemblance between two infinite expressions is insufficient for giving them a value, and that we have to start from the finite expressions and prove that their values approach $\sqrt2$.

## Fractions that alternate {#convergenti}

By stopping the expression at deeper and deeper levels we obtain the fractions
$$1,\quad \frac32,\quad \frac75,\quad \frac{17}{12},\quad \frac{41}{29},\quad \frac{99}{70},\quad\dots$$
which are called convergents. There is no need to rewrite the whole continued fraction every time. If $r=p/q$ is a convergent, the next is $1+1/(1+r)=(p+2q)/(p+q)$, that is
$$p_{n+1}=p_n+2q_n,\qquad q_{n+1}=p_n+q_n,$$
starting from $p_0=q_0=1$. The class works out the first values: from $1/1$ we pass to $3/2$, then to $7/5$, to $17/12$. The values lie alternately below and above the diagonal: $1.4$ is too little, $1.41\overline{6}$ is too much, $1.41379$ is again too little.

The alternation has an exact reason. Ermelinda works out the quantity $p^2-2q^2$ for the first convergents: it is $-1$ for $1/1$, $1$ for $3/2$, $-1$ for $7/5$, $1$ for $17/12$. Expanding the squares we verify that the passage from one convergent to the next changes only the sign of this quantity:
$$(p+2q)^2-2(p+q)^2=-(p^2-2q^2).$$
By induction $p_n^2-2q_n^2=(-1)^{n+1}$. Two consequences follow. No convergent can be simplified, because a common divisor of $p_n$ and $q_n$ would also divide 1. And, dividing by $q_n^2$ and factorising the difference of squares, the error can be written exactly:
$$\frac{p_n}{q_n}-\sqrt2=\frac{(-1)^{n+1}}{q_n^2\,\big(p_n/q_n+\sqrt2\big)},\qquad \left|\frac{p_n}{q_n}-\sqrt2\right|<\frac1{q_n^2}.$$
The sign says on which side the convergent lies, the absolute value says how far it is. The denominators grow without limit, because $q_{n+1}=p_n+q_n\ge q_n+1$, and so the error tends to zero. Now the infinite expression has a precise meaning: it indicates the limit of the convergents.

For $99/70$ the estimate guarantees an error of less than $1/4900$, about two ten-thousandths; the direct comparison with $\sqrt2\approx1.4142136$ gives an error of about $0.0000722$. With a denominator of only two digits we obtain almost five correct digits. For the floor bar, one metre and forty-one centimetres and a few millimetres long, $41/29$ is already wrong by only about four ten-thousandths of a metre, less than half a millimetre.

## A hyperbola and its integer points {#pell}

The convergents with a positive sign solve a problem of arithmetic: finding integers $x$ and $y$ with
$$x^2-2y^2=1.$$
It is a case of the equation called Pell’s equation. The pairs $(3,2)$, $(17,12)$ and $(99,70)$ satisfy it. The problem asks for points with integer coordinates lying exactly on a hyperbola, while the problem of the convergents asked for fractions very close to an irrational slope; the identity of the error links the two requests, because every positive solution gives a fraction $x/y$ that approximates $\sqrt2$ from above with error $1/(y^2(x/y+\sqrt2))$.

Ermelinda shows how to produce infinitely many solutions by multiplying expressions of the form $x+y\sqrt2$. If two of them satisfy $x^2-2y^2=1$, their product satisfies it too, because $x^2-2y^2$ is the product of $x+y\sqrt2$ and $x-y\sqrt2$ and the factors can be grouped at will. The powers of $3+2\sqrt2$ therefore give solutions:
$$(3+2\sqrt2)^n=x_n+y_n\sqrt2,\qquad x_{n+1}=3x_n+4y_n,\quad y_{n+1}=2x_n+3y_n.$$
From $(1,0)$ we obtain $(3,2)$, $(17,12)$, $(99,70)$, $(577,408)$, with coordinates that always grow.

Kesiro asks whether there are other solutions, perhaps isolated and far away. Ermelinda answers with a descent. Let $(x,y)$ be a solution with $x>0$ and $y\ge2$; the case $y=1$ would require $x^2=3$. From the equation it follows that $\sqrt2<x/y\le3/2$. Multiplying $x+y\sqrt2$ by $3-2\sqrt2$, which has the same property, we obtain the pair $x'=3x-4y$, $y'=3y-2x$, which still satisfies the equation. The two inequalities guarantee $x'>0$ and $y'\ge0$, and from $x>y$ it follows that $y'<y$. Every solution with positive $y$ leads to another with a smaller $y$. A strictly decreasing sequence of natural numbers stops, and the only solution with $y=0$ and $x>0$ is $(1,0)$. Going back up the steps, we discover that every solution is a power of $3+2\sqrt2$. The descent works because the integers are discrete: among the positive real numbers the sequence $1$, $1/2$, $1/3$, … goes down without ever arriving at zero.

::: figura calcolo-math-p05
{"w":560,"h":380,"items":[{"t":"arrow","p":[48,318.63,552,318.63],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,344,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,352.63],"s":"x","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"y","c":"ax","size":13,"a":"start"},{"t":"line","p":[128.74,318.63,128.74,323.63],"c":"ax"},{"t":"text","p":[128.74,337.63],"s":"3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[486.84,318.63,486.84,323.63],"c":"ax"},{"t":"text","p":[486.84,337.63],"s":"17","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,275.89,52,275.89],"c":"ax"},{"t":"text","p":[43,279.89],"s":"2","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,62.19,52,62.19],"c":"ax"},{"t":"text","p":[43,66.19],"s":"12","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52,318.63],[538,31.53]],"c":"muted","w":1.6,"dash":1},{"t":"poly","pts":[[77.58,318.63],[78.12,315.5],[79.69,312.36],[82.13,309.23],[85.24,306.09],[88.85,302.96],[92.84,299.82],[97.1,296.69],[101.56,293.56],[106.17,290.42],[110.9,287.29],[115.72,284.15],[120.61,281.02],[125.56,277.88],[130.56,274.75],[135.59,271.62],[140.66,268.48],[145.75,265.35],[150.87,262.21],[156,259.08],[161.15,255.95],[166.31,252.81],[171.49,249.68],[176.68,246.54],[181.88,243.41],[187.08,240.27],[192.3,237.14],[197.52,234.01],[202.74,230.87],[207.97,227.74],[213.21,224.6],[218.45,221.47],[223.69,218.33],[228.94,215.2],[234.19,212.07],[239.45,208.93],[244.7,205.8],[249.96,202.66],[255.23,199.53],[260.49,196.39],[265.76,193.26],[271.03,190.13],[276.3,186.99],[281.57,183.86],[286.84,180.72],[292.12,177.59],[297.39,174.45],[302.67,171.32],[307.95,168.19],[313.23,165.05],[318.51,161.92],[323.79,158.78],[329.07,155.65],[334.35,152.52],[339.64,149.38],[344.92,146.25],[350.21,143.11],[355.5,139.98],[360.78,136.84],[366.07,133.71],[371.36,130.58],[376.65,127.44],[381.94,124.31],[387.23,121.17],[392.52,118.04],[397.81,114.9],[403.1,111.77],[408.39,108.64],[413.68,105.5],[418.97,102.37],[424.27,99.23],[429.56,96.1],[434.85,92.96],[440.15,89.83],[445.44,86.7],[450.74,83.56],[456.03,80.43],[461.33,77.29],[466.62,74.16],[471.92,71.02],[477.21,67.89],[482.51,64.76],[487.81,61.62],[493.1,58.49],[498.4,55.35],[503.7,52.22],[508.99,49.08],[514.29,45.95],[519.59,42.82],[524.88,39.68],[530.18,36.55]],"c":"force2","w":2.4},{"t":"poly","pts":[[128.74,318.63],[128.74,275.89],[52,275.89]],"c":"force","w":1,"dash":1},{"t":"poly","pts":[[486.84,318.63],[486.84,62.19],[52,62.19]],"c":"force","w":1,"dash":1},{"t":"circle","p":[77.58,318.63,4.5],"c":"force"},{"t":"circle","p":[128.74,275.89,4.5],"c":"force"},{"t":"circle","p":[486.84,62.19,4.5],"c":"force"},{"t":"text","p":[77.58,336.63],"s":"(1, 0)","c":"force","size":13,"a":"middle"},{"t":"text","p":[138.74,289.89],"s":"(3, 2)","c":"force","size":13,"a":"start"},{"t":"text","p":[478.84,54.19],"s":"(17, 12)","c":"force","size":13,"a":"end"},{"t":"text","p":[246.63,187.74],"s":"x = √2 y","c":"muted","size":13,"a":"end"}]}
---
The right branch of the hyperbola $x^2-2y^2=1$ with the first integer solutions, $(1,0)$, $(3,2)$ and $(17,12)$. The curve approaches the line $x=\sqrt2\,y$: this is why the ratios $x/y$ approximate $\sqrt2$.
:::

## A closed number system {#campo}

The expressions $a+b\sqrt2$ with $a$ and $b$ rational form a set that is indicated by $\mathbb Q(\sqrt2)$. The way of writing each element is unique: if $a+b\sqrt2=c+d\sqrt2$ with $b\ne d$, we would have $\sqrt2=(c-a)/(b-d)$, a rational number. Sums and products stay in the set:
$$(a+b\sqrt2)(c+d\sqrt2)=(ac+2bd)+(ad+bc)\sqrt2,$$
where the 2 recalls that $(\sqrt2)^2=2$. The inverse of an element different from zero stays inside too:
$$\frac1{a+b\sqrt2}=\frac{a-b\sqrt2}{a^2-2b^2}.$$
The denominator does not vanish, because $a^2=2b^2$ with $b\ne0$ would give a fraction of square 2. We can therefore carry out the four operations without leaving the set, which is a field.

The product of an element and its conjugate $a-b\sqrt2$ is called the norm, $N(a+b\sqrt2)=a^2-2b^2$. It is a rational number and may be negative, like $N(\sqrt2)=-2$: the word indicates an algebraic property, without any reference to a length. The decisive property is $N(uv)=N(u)N(v)$, the same one that produced the solutions of Pell’s equation. If we ask for integer coefficients, we obtain the set $\mathbb Z[\sqrt2]$, closed under sum and product and lacking many inverses: $1/2$ does not belong to it. An element of this set has an inverse with integer coefficients exactly when its norm is $1$ or $-1$, and these elements are called units. The unit $1+\sqrt2$ has norm $-1$, and its powers $(1+\sqrt2)^{n+1}=p_n+q_n\sqrt2$ give back precisely the convergents: the alternating sign of the norm is the alternation of the errors observed on the floor.

## What straightedge and compass construct {#costruzioni}

Kesiro asks whether the bar can at least be drawn exactly. Ermelinda fixes the rules of the classical game: an unmarked straightedge draws the line through two points already constructed, a compass draws the circle with centre and radius given by constructed points, and the new points are the intersections. The tools are part of the problem: a marked ruler, or paper folding, allow further operations.

With straightedge and compass we add and subtract segments, and with similar triangles we construct products and quotients of lengths, using the unit segment as a term of a proportion. We can also construct the square root of a length $a$. On a line we place the points $A$, $O$, $B$ with $AO=1$ and $OB=a$, we draw the semicircle of diameter $AB$ and the perpendicular at $O$, which meets it at $C$. The triangle $ACB$ has a right angle at $C$, and the similarity of the two smaller triangles gives $OC^2=AO\cdot OB=a$, that is $OC=\sqrt a$. By nesting these moves we obtain lengths such as $\sqrt{2+\sqrt2}$.

To understand what stays outside, coordinates are introduced. If the coordinates of the points already constructed lie in a field $K$, the intersection of two lines is calculated with operations in $K$; that of a line and a circle leads to an equation of second degree; and subtracting the equations of two circles the terms $x^2+y^2$ cancel, and we return to the previous case. Every new point requires at most the addition of one square root. Constructible coordinates therefore lie in a chain of fields
$$\mathbb Q=K_0\subseteq K_1\subseteq\dots\subseteq K_m,\qquad K_{j+1}=K_j\big(\sqrt{d_j}\big).$$

## A cube that does not double {#cubo}

The degree of an extension $L$ of a field $K$ is the number of elements of a basis with which every element of $L$ can be written as a combination with coefficients in $K$. For $\mathbb Q(\sqrt2)$ the basis is formed by 1 and $\sqrt2$, and the degree is 2. For fields $K\subseteq L\subseteq M$ the tower law holds: the degree of $M$ over $K$ is the product of the intermediate degrees, because from the products of the elements of the two bases we obtain a basis of $M$ over $K$. After $m$ effective square roots the degree is $2^m$.

An algebraic number $\alpha$ has a minimal polynomial, the monic polynomial with rational coefficients of lowest degree that vanishes at it, and the degree of $\mathbb Q(\alpha)$ coincides with the degree of that polynomial. If $\alpha$ is constructible, it lies in a chain of quadratic extensions, and by the tower law its degree divides a power of 2: it is itself a power of 2.

To double the volume of a cube of edge 1 we need an edge $\sqrt[3]2$. The polynomial $x^3-2$ has no rational roots. A reduced root $p/q$ would give $p^3=2q^3$, so $q=1$ and $p$ a divisor of 2, but none of 1, $-1$, 2 and $-2$ has cube 2. A polynomial of third degree that split over the rational numbers would have a factor of first degree, that is a rational root; hence $x^3-2$ is the minimal polynomial of $\sqrt[3]2$, which has degree 3. Since 3 does not divide any power of 2, the cube cannot be doubled with straightedge and compass.

Kesiro protests that the edge can still be drawn with any precision we like. Ermelinda confirms: every rational length is constructible, and fractions such as $63/50$ approximate $\sqrt[3]2$ to within one ten-thousandth. The theorem concerns exact construction with a finite number of moves, and no finite precision turns an estimate into an equality. The same criterion excludes the squaring of the circle: the side of a square of area $\pi$ would be $\sqrt\pi$, and since $\pi$ is transcendental, so is $\sqrt\pi$, and it stays outside every chain of quadratic extensions.

## Check questions {#controllo}

::: esercizio The next convergent [base]
Starting from $99/70$, work out the next convergent with the rule $p'=p+2q$, $q'=p+q$, and check the sign of $p'^2-2q'^2$.
>>> soluzione
$p'=99+140=239$ and $q'=99+70=169$. We have $239^2-2\cdot169^2=57121-57122=-1$: the convergent $239/169$ lies below $\sqrt2$, with an error of less than $1/169^2$, about $3.5\cdot10^{-5}$.
:::

::: esercizio A solution from the cube [base]
Work out $(3+2\sqrt2)^3$ and check that it produces a solution of $x^2-2y^2=1$.
>>> soluzione
$(3+2\sqrt2)^2=17+12\sqrt2$ and $(17+12\sqrt2)(3+2\sqrt2)=51+48+(34+36)\sqrt2=99+70\sqrt2$. Indeed $99^2-2\cdot70^2=9801-9800=1$.
:::

::: esercizio An inverse in the field [medio]
Find the inverse of $3+\sqrt2$ in $\mathbb Q(\sqrt2)$. Does it belong to $\mathbb Z[\sqrt2]$?
>>> soluzione
The norm is $9-2=7$, and the inverse is $(3-\sqrt2)/7$. It has coefficients $3/7$ and $-1/7$, so it is outside $\mathbb Z[\sqrt2]$, as the norm, different from $\pm1$, predicts.
:::

::: esercizio The degree of a cube root [medio]
Explain why $\sqrt[3]3$ is not constructible with straightedge and compass.
>>> soluzione
A rational root of $x^3-3$ would be an integer divisor of 3, and none of $\pm1$ and $\pm3$ has cube 3. The polynomial is therefore irreducible and the degree of $\sqrt[3]3$ is 3, which does not divide any power of 2.
:::
