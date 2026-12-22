---
id: m01
titolo: The floor of the harbour
sottotitolo: Field chapter on the floor of the colony’s harbour, described by a third-degree polynomial, to link zeros to factors with the remainder theorem, divide with Ruffini’s rule, recognise the multiplicity of a zero and the change of sign that depends on it, rebuild a polynomial from its zeros and read the behaviour far away from the leading term
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: zeros of a polynomial; remainder theorem; Ruffini's rule; factorisation and zeros; multiplicity of a zero; sign change and parity of the multiplicity; reconstructing a polynomial from its zeros; leading term and far behaviour
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraph “Multiplicity and change of sign”, and worked exercises A.01, A.09 and A.10; chapter “Algebra”, paragraphs on division of polynomials, the remainder theorem and Ruffini’s rule
---
## A sea floor to read {#fondale}

The colony {{colonia}} grew up around a natural harbour, and its barges carry the ore of the mines to the shuttles. Every season the river deposits sand at its mouth, and the harbour floor changes. Tiberio Sangalli, the researcher who studies the erosion of slopes and the transport of sediments, has measured the floor with a sounding line along a path that starts from the quay and crosses the channel as far as the open sea. He has summed up the measurements in a formula, and has brought the formula to the school, where Graziella Ingrassia, the teacher, always asks first of all where a polynomial vanishes.

Along the line, the distance $x$ is measured in hundreds of metres from a buoy, positive towards the sea and negative towards the quay. The height of the floor with respect to the water level at low tide, in metres, is described in the stretch measured by
$$h(x)=-\tfrac12\,x^3+\tfrac32\,x-1.$$
Where $h$ is negative the floor is under water; where it is positive the floor emerges.

## What to ask a polynomial {#domande}

Ilde Vaccari, the student who always wants to know whether a result is the only one, proposes drawing the graph point by point. Graziella suggests a shorter road: finding the zeros, that is, the points at which $h$ is zero, and understanding how the polynomial behaves near each. Those few pieces of information, together with the behaviour far from the origin, are enough for the whole course of the graph. On the sea floor the zeros have a precise meaning: they are the points at which the floor reaches exactly the water level.

It is convenient to work with the polynomial $P(x)=x^3-3x+2$, because $h(x)=-\tfrac12P(x)$: multiplying by a constant different from zero leaves the zeros unchanged and only exchanges the signs, if the constant is negative.

## A zero and the remainder theorem {#resto}

Ilde tries some simple values. $P(0)=2$, $P(1)=1-3+2=0$. The number 1 is a zero.

The remainder theorem links zeros to factors. Dividing a polynomial $P(x)$ by $x-r$ gives a quotient $Q(x)$ and a remainder, which is a number because the divisor has degree one: $P(x)=(x-r)\,Q(x)+R$. Substituting $x=r$, the first term vanishes and $P(r)=R$ remains. The remainder of the division by $x-r$ is therefore the value of the polynomial at $r$. In particular $r$ is a zero if and only if the remainder is zero, that is, if $x-r$ divides $P(x)$ exactly.

Since $P(1)=0$, the polynomial is written as $(x-1)$ times a polynomial of second degree.

## Division with Ruffini {#ruffini}

The quotient is found with Ruffini’s rule, which divides by $x-r$ using only the coefficients. We write the coefficients of $P$ in order of decreasing degree, without forgetting the zero ones: for $x^3+0\,x^2-3x+2$ they are 1, 0, $-3$, 2. We bring down the first coefficient; then, at every step, we multiply the last number obtained by $r=1$ and add it to the next coefficient.

| | 1 | 0 | $-3$ | 2 |
|---|---|---|---|---|
| $r=1$ | | 1 | 1 | $-2$ |
| | 1 | 1 | $-2$ | 0 |

The last row gives the coefficients of the quotient, $x^2+x-2$, and the remainder, 0, as expected. The quotient factorises in its turn: two numbers with sum 1 and product $-2$ are 2 and $-1$, so $x^2+x-2=(x+2)(x-1)$. In all
$$P(x)=(x-1)^2\,(x+2).$$
Ilde checks by expanding: $(x-1)^2=x^2-2x+1$, and $(x^2-2x+1)(x+2)=x^3-3x+2$. The zeros are 1 and $-2$. There are no others, because a product is zero only if one of its factors is.

## The remainder as a calculator {#calcolo}

Ilde notices that Ruffini’s rule is useful even when the remainder is not zero. Dividing $P$ by $x-2$, with the same coefficients 1, 0, $-3$, 2, we obtain 1, 2, 1 and the remainder 4: by the remainder theorem $P(2)=4$, and indeed $8-6+2=4$. The Ruffini row calculates the value of a polynomial with one multiplication and one addition for every coefficient, and is the quickest way to fill a table of values. With $r=-2$ the same row gives 1, $-2$, 1 and remainder 0, and confirms the zero already found.

There is a limit to the number of zeros. Every zero $r$ of a polynomial of degree $n$ supplies a factor $x-r$ and leaves a quotient of degree $n-1$; the zeros of the polynomial are $r$ and the zeros of the quotient. Repeating the reasoning, after $n$ zeros there remains a quotient of degree zero, that is, a constant different from zero, with no zeros. A polynomial of degree $n\ge1$ therefore has at most $n$ zeros, counted with their multiplicity. The polynomial of the harbour floor, of third degree, already has its three zeros, $-2$ and 1 counted twice.

## Multiplicity {#molteplicita}

The factor $x-1$ appears twice, the factor $x+2$ once. We say that 1 is a zero of multiplicity 2, or a double zero, and $-2$ a zero of multiplicity 1, or a simple zero. In general, writing $P(x)=(x-a)^m\,Q(x)$ with $Q(a)\neq0$ means that the factor $x-a$ appears exactly $m$ times; the sum of the multiplicities of the zeros does not exceed the degree of the polynomial.

## Crossing or touching {#segno}

The multiplicity decides how the graph behaves near the zero. Near $a$, the factor $Q(x)$ has a value different from zero and, being a polynomial, changes little: it keeps its sign. The sign of the product therefore depends only on $(x-a)^m$. If $m$ is odd, $(x-a)^m$ changes sign going from left to right of $a$, and the graph crosses the axis. If $m$ is even, $(x-a)^m$ stays positive on both sides, and the graph touches the axis and returns on the same side.

For $P(x)=(x-1)^2(x+2)$: near $-2$ the sign changes, near 1 it does not. For $h=-\tfrac12P$ the signs are reversed. On the harbour floor this means that at $x=-2$, two hundred metres before the buoy, the floor crosses the water level: it is the shoreline, with the emerged beach on one side and the channel on the other. At $x=1$, a hundred metres beyond the buoy, the floor rises to the water level and then goes down again: it is a sandbar that, at low tide, comes exactly to the surface. Tiberio confirms: the bar is the most dangerous point for the barges, which must wait for high tide to pass it.

## The behaviour far away {#lontano}

Far from the origin the term of highest degree counts, the leading term. For large $|x|$, $x^3$ greatly exceeds $3x$ and 2, and $P(x)$ has the sign of $x^3$: negative on the left, positive on the right. For $h$, with the factor $-\tfrac12$, the floor rises above the water towards the quay and goes ever deeper towards the open sea.

Graziella warns that the model is valid only in the stretch measured. For $x=4$, four hundred metres beyond the buoy, the formula would give a depth of 27 m, while Tiberio knows that the floor settles at around 12 m. The leading term describes the polynomial, and the polynomial describes the harbour floor only where the data support it.

## The whole picture {#quadro}

With the zeros, the multiplicities and the leading term, the class draws the qualitative graph of $h$. Towards the quay, for $x<-2$, the floor is above water; at $x=-2$ it crosses the water level; between $-2$ and 1 it stays under water, with the greatest depth somewhere in the middle; at $x=1$ it touches the surface; beyond 1 it goes back under water and descends. A polynomial is defined on the whole line and varies without jumps, and for this reason between two consecutive zeros its sign stays constant: one value is enough to know the sign of a whole interval. A few values confirm the drawing: $h(-1)=-2$, $h(0)=-1$, $h(2)=-2$. The greatest depth of the channel, between the shore and the bar, is found near $x=-1$, a hundred metres before the buoy.

::: figura calcolo-math-a
{"w":560,"h":320,"items":[{"t":"poly","pts":[[52,162.04],[538,162.04],[538,280],[52,280]],"c":"body","w":0,"fill":1,"close":1},{"t":"arrow","p":[48,162.04,552,162.04],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[304.35,284,304.35,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,150.04],"s":"x (hundreds of metres)","c":"ax","size":13,"a":"end"},{"t":"text","p":[313.35,22],"s":"h (m)","c":"ax","size":13,"a":"start"},{"t":"line","p":[117.42,162.04,117.42,167.04],"c":"ax"},{"t":"text","p":[117.42,181.04],"s":"−2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[210.88,162.04,210.88,167.04],"c":"ax"},{"t":"text","p":[210.88,181.04],"s":"−1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[397.81,162.04,397.81,167.04],"c":"ax"},{"t":"text","p":[397.81,181.04],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[491.27,162.04,491.27,167.04],"c":"ax"},{"t":"text","p":[491.27,181.04],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[299.35,269.28,304.35,269.28],"c":"ax"},{"t":"text","p":[295.35,273.28],"s":"−4","c":"muted","size":12,"a":"end"},{"t":"line","p":[299.35,215.66,304.35,215.66],"c":"ax"},{"t":"text","p":[295.35,219.66],"s":"−2","c":"muted","size":12,"a":"end"},{"t":"line","p":[299.35,108.43,304.35,108.43],"c":"ax"},{"t":"text","p":[295.35,112.43],"s":"2","c":"muted","size":12,"a":"end"},{"t":"line","p":[299.35,54.81,304.35,54.81],"c":"ax"},{"t":"text","p":[295.35,58.81],"s":"4","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[61.35,57.81],[66.54,70.36],[71.73,82.27],[76.92,93.57],[82.12,104.27],[87.31,114.37],[92.5,123.9],[97.69,132.86],[102.88,141.28],[108.08,149.16],[113.27,156.52],[118.46,163.37],[123.65,169.73],[128.85,175.61],[134.04,181.02],[139.23,185.98],[144.42,190.5],[149.62,194.6],[154.81,198.29],[160,201.58],[165.19,204.48],[170.38,207.02],[175.58,209.2],[180.77,211.04],[185.96,212.55],[191.15,213.74],[196.35,214.64],[201.54,215.24],[206.73,215.58],[211.92,215.65],[217.12,215.48],[222.31,215.08],[227.5,214.46],[232.69,213.64],[237.88,212.63],[243.08,211.44],[248.27,210.08],[253.46,208.58],[258.65,206.94],[263.85,205.19],[269.04,203.32],[274.23,201.36],[279.42,199.32],[284.62,197.21],[289.81,195.06],[295,192.86],[300.19,190.64],[305.38,188.4],[310.58,186.17],[315.77,183.96],[320.96,181.78],[326.15,179.64],[331.35,177.56],[336.54,175.55],[341.73,173.62],[346.92,171.8],[352.12,170.09],[357.31,168.5],[362.5,167.06],[367.69,165.77],[372.88,164.65],[378.08,163.71],[383.27,162.97],[388.46,162.43],[393.65,162.12],[398.85,162.05],[404.04,162.23],[409.23,162.67],[414.42,163.39],[419.62,164.4],[424.81,165.72],[430,167.36],[435.19,169.33],[440.38,171.66],[445.58,174.34],[450.77,177.39],[455.96,180.84],[461.15,184.69],[466.35,188.95],[471.54,193.65],[476.73,198.79],[481.92,204.39],[487.12,210.46],[492.31,217.01],[497.5,224.06],[502.69,231.63],[507.88,239.72],[513.08,248.36],[518.27,257.55],[523.46,267.3],[528.65,277.64]],"c":"force2","w":2.4},{"t":"circle","p":[117.42,162.04,4.5],"c":"force"},{"t":"circle","p":[397.81,162.04,4.5],"c":"force"},{"t":"circle","p":[210.88,215.66,4.5],"c":"force3"},{"t":"text","p":[129.42,150.04],"s":"crosses","c":"force","size":13,"a":"start"},{"t":"text","p":[383.81,150.04],"s":"touches","c":"force","size":13,"a":"middle"},{"t":"text","p":[210.88,235.66],"s":"−2 m","c":"force3","size":13,"a":"middle"}]}
---
The harbour floor $h(x)=-\tfrac12x^3+\tfrac32x-1$. At $x=-2$, a simple zero, the graph crosses the water level; at $x=1$, a double zero, it touches it. The greatest depth between the shore and the bar is two metres, at $x=-1$.
:::

## Rebuilding a polynomial from its zeros {#ricostruire}

Tiberio asks to follow the opposite path. Next year he would like to describe a new profile with a shore at $x=-2$, a bar just at the surface at $x=1$ and a depth of 2 m under the buoy, that is, $h(0)=-2$. A third-degree polynomial with simple zero $-2$ and double zero 1 must have the factors $(x+2)$ and $(x-1)^2$, which already use up the degree: only a constant $c\neq0$ remains,
$$h(x)=c\,(x+2)(x-1)^2.$$
The condition $h(0)=-2$ gives $c\cdot2\cdot1=-2$, that is, $c=-1$. The new profile has the same zeros, the same multiplicities and ordinates doubled with respect to the present one: the channel is twice as deep.

Ilde asks whether the zeros are enough to determine the polynomial. On their own they are not: $(x+2)(x-1)^2$ and $5(x+2)(x-1)^2$ have the same zeros, and so does $(x+2)(x-1)^4$, of higher degree. We need the degree, the multiplicities and one more piece of information, such as a value of the polynomial or its leading coefficient.

## What remains {#bilancio}

The remainder of the division of $P(x)$ by $x-r$ is $P(r)$, and so $r$ is a zero if and only if $x-r$ is a factor. Ruffini’s rule divides by $x-r$ with the coefficients alone, including the zero ones. The multiplicity of a zero is the number of times that its factor appears: with odd multiplicity the graph crosses the axis, with even multiplicity it touches it and turns back. Far from the origin the leading term decides. Zeros, multiplicities, degree and one value are enough to rebuild a polynomial. Tiberio marks the bar for the barges with a new buoy.

## Check questions {#controllo}

::: esercizio Zeros and crossings [base]
For $P(x)=(x-2)^3(x+1)^2$ find the zeros, the multiplicities and the points at which the graph crosses the axis.
>>> soluzione
Zeros 2, with multiplicity 3, and $-1$, with multiplicity 2. At 2 the multiplicity is odd and the graph crosses the axis; at $-1$ it is even and the graph touches it without crossing.
:::

::: esercizio A parameter to find [base]
Find $k$ so that $x-2$ divides $x^3+kx-6$, then factorise the polynomial.
>>> soluzione
We need $P(2)=8+2k-6=0$, that is, $k=-1$. Ruffini with coefficients 1, 0, $-1$, $-6$ and root 2 gives 1, 2, 3 and remainder 0: $P=(x-2)(x^2+2x+3)$. The discriminant $4-12=-8$ is negative, and the quadratic factor has no real zeros.
:::

::: esercizio A monic polynomial [base]
Build the monic polynomial of lowest degree with simple zero $-1$ and double zero 2, and expand it.
>>> soluzione
$P=(x+1)(x-2)^2=(x+1)(x^2-4x+4)=x^3-3x^2+4$.
:::
