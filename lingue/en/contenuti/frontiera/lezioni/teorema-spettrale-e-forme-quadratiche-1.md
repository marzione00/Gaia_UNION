---
unit: teorema-spettrale-e-forme-quadratiche-1
titolo: Quadratic forms in two variables
sottotitolo: The shape of a surface near a point, read in a symmetric matrix
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Nature of a stationary point
A hiker in the fog feels that the ground underfoot is horizontal. He could be on top of a hill, at the bottom of a valley, or on a pass, where the ground rises on two sides and falls on the other two. The slope is zero in all three cases. Which piece of information tells them apart?
:::

The answer lies in the curvature, which can differ in every direction. Near a point where the ground is level the height behaves like a function of second degree, $ax^2+2bxy+cy^2$, and the three numbers $a,b,c$ are collected in a symmetric matrix. Studying that matrix means knowing whether a structure is stable, whether a point is a minimum of the costs, whether a cloud of data is elongated, and in which direction.

## The idea in words {#idea}

::: idea Turn the map until the axes match the shape
A valley stretched along a diagonal has a complicated formula, with a mixed term $xy$. The same valley, seen by someone who turns the map by forty-five degrees, has a formula without the mixed term. For every surface of second degree there are two perpendicular directions in which the description becomes the simplest possible: a sum of squares, each with its own coefficient. The signs of those coefficients say whether we go up or down.
:::

It is what we do with a rectangular carpet lying at an angle in a room. Measuring it along the walls gives confusing numbers. It is enough to stand along its sides, and two measurements describe it entirely.

The analogy has two limits.

- A carpet has perpendicular sides because it was woven that way. For a form of second degree the perpendicularity of the axes is a theorem, and it holds in every dimension.
- Of a carpet we measure two positive lengths. Here the two numbers can be negative or zero, and the signs count more than the sizes.

## The guided experiment {#esperimento}

::: previsione Positive coefficients and saddle point
The surface $z=x^2+4xy+y^2$ rises along the $x$ axis and rises along the $y$ axis. Is there the bottom of a valley at the origin?
( ) Yes, because it rises in both main directions.
( ) Yes, because all the coefficients are positive.
(x) No, it is a saddle.
( ) No, it is a hill.
>>> esito
Along the diagonal $y=-x$ we have $z=x^2-4x^2+x^2=-2x^2$: we go down. Along $y=x$ we have $z=6x^2$: we go up. The origin is a saddle, and checking only the axes would have misled us. The directions that count are those of the surface, which here coincide with the diagonals.
:::

::: laboratorio trasformazioni
{"vista":"forma","matrice":[[1,2],[2,1]]}
---
The curves are contour lines, as on a topographic map. Decrease the mixed term step by step, from $2$ to $0$, and observe when the saddle becomes a valley. Watch also what the two axes do.
:::

With $b=1$ the transition happens: $z=x^2+2xy+y^2=(x+y)^2$ is a flat valley, a channel along which the height stays zero. With smaller $b$ the contour lines close into ellipses, with larger $b$ they open into hyperbolas. The two axes stay on the diagonals for every $b$ different from zero, because $a$ and $c$ are equal and neither of the usual directions is favoured. Changing $a$ the axes rotate and remain perpendicular: the rest of the chapter rests on this fact.

## The formalism {#formalismo}

::: definizione Quadratic form
A **quadratic form** in $n$ variables is a function $q(\vect{x})=\vect{x}^{\mathsf T}A\vect{x}=\sum_{i,j}a_{ij}x_ix_j$, with $A$ a **symmetric** $n\times n$ matrix, that is $a_{ij}=a_{ji}$.
:::

::: lettura From the coefficients to the matrix
{"w":460,"h":216,"items":[{"t":"line","p":[20,92,144,92],"c":"muted","w":1},{"t":"line","p":[82,30,82,154],"c":"muted","w":1},{"t":"poly","pts":[[98.4,75.6],[95.3,73.0],[91.8,70.9],[88.0,69.6],[84.0,68.9],[80.0,68.9],[76.0,69.6],[72.2,70.9],[68.7,73.0],[65.6,75.6],[63.0,78.7],[60.9,82.2],[59.6,86.0],[58.9,90.0],[58.9,94.0],[59.6,98.0],[60.9,101.8],[63.0,105.3],[65.6,108.4],[68.7,111.0],[72.2,113.1],[76.0,114.4],[80.0,115.1],[84.0,115.1],[88.0,114.4],[91.8,113.1],[95.3,111.0],[98.4,108.4],[101.0,105.3],[103.1,101.8],[104.4,98.0],[105.1,94.0],[105.1,90.0],[104.4,86.0],[103.1,82.2],[101.0,78.7]],"close":true,"c":"force","w":1.8},{"t":"poly","pts":[[107.1,66.9],[102.4,62.9],[97.0,59.8],[91.2,57.7],[85.1,56.6],[78.9,56.6],[72.8,57.7],[67.0,59.8],[61.6,62.9],[56.9,66.9],[52.9,71.6],[49.8,77.0],[47.7,82.8],[46.6,88.9],[46.6,95.1],[47.7,101.2],[49.8,107.0],[52.9,112.4],[56.9,117.1],[61.6,121.1],[67.0,124.2],[72.8,126.3],[78.9,127.4],[85.1,127.4],[91.2,126.3],[97.0,124.2],[102.4,121.1],[107.1,117.1],[111.1,112.4],[114.2,107.0],[116.3,101.2],[117.4,95.1],[117.4,88.9],[116.3,82.8],[114.2,77.0],[111.1,71.6]],"close":true,"c":"force","w":1.8},{"t":"poly","pts":[[116.2,57.8],[109.7,52.4],[102.4,48.2],[94.5,45.3],[86.2,43.8],[77.8,43.8],[69.5,45.3],[61.6,48.2],[54.3,52.4],[47.8,57.8],[42.4,64.3],[38.2,71.6],[35.3,79.5],[33.8,87.8],[33.8,96.2],[35.3,104.5],[38.2,112.4],[42.4,119.7],[47.8,126.2],[54.3,131.6],[61.6,135.8],[69.5,138.7],[77.8,140.2],[86.2,140.2],[94.5,138.7],[102.4,135.8],[109.7,131.6],[116.2,126.2],[121.6,119.7],[125.8,112.4],[128.7,104.5],[130.2,96.2],[130.2,87.8],[128.7,79.5],[125.8,71.6],[121.6,64.3]],"close":true,"c":"force","w":1.8},{"t":"text","p":[82,182],"s":"valley","size":15,"c":"force"},{"t":"text","p":[82,202],"s":"b = 0","size":14,"i":true,"c":"muted","parte":"b"},{"t":"line","p":[168,92,292,92],"c":"muted","w":1},{"t":"line","p":[230,30,230,154],"c":"muted","w":1},{"t":"poly","pts":[[243.0,79.0],[238.3,74.7],[233.3,70.9],[228.3,67.8],[223.3,65.3],[218.4,63.7],[214.0,63.0],[210.0,63.1],[206.7,64.2],[204.0,66.0],[202.2,68.7],[201.1,72.0],[201.0,76.0],[201.7,80.4],[203.3,85.3],[205.8,90.3],[208.9,95.3],[212.7,100.3],[217.0,105.0],[221.7,109.3],[226.7,113.1],[231.7,116.2],[236.7,118.7],[241.6,120.3],[246.0,121.0],[250.0,120.9],[253.3,119.8],[256.0,118.0],[257.8,115.3],[258.9,112.0],[259.0,108.0],[258.3,103.6],[256.7,98.7],[254.2,93.7],[251.1,88.7],[247.3,83.7]],"close":true,"c":"force2","w":1.8},{"t":"poly","pts":[[249.8,72.2],[242.7,65.6],[235.1,59.8],[227.3,55.0],[219.7,51.3],[212.4,48.8],[205.6,47.7],[199.5,47.9],[194.4,49.5],[190.3,52.3],[187.5,56.4],[185.9,61.5],[185.7,67.6],[186.8,74.4],[189.3,81.7],[193.0,89.3],[197.8,97.1],[203.6,104.7],[210.2,111.8],[217.3,118.4],[224.9,124.2],[232.7,129.0],[240.3,132.7],[247.6,135.2],[254.4,136.3],[260.5,136.1],[265.6,134.5],[269.7,131.7],[272.5,127.6],[274.1,122.5],[274.3,116.4],[273.2,109.6],[270.7,102.3],[267.0,94.7],[262.2,86.9],[256.4,79.3]],"close":true,"c":"force2","w":1.8},{"t":"poly","pts":[[257.0,65.0],[247.2,56.0],[236.9,48.1],[226.4,41.5],[216.0,36.5],[206.0,33.2],[196.7,31.6],[188.4,31.9],[181.4,34.0],[175.9,37.9],[172.0,43.4],[169.9,50.4],[169.6,58.7],[171.2,68.0],[174.5,78.0],[179.5,88.4],[186.1,98.9],[194.0,109.2],[203.0,119.0],[212.8,128.0],[223.1,135.9],[233.6,142.5],[244.0,147.5],[254.0,150.8],[263.3,152.4],[271.6,152.1],[278.6,150.0],[284.1,146.1],[288.0,140.6],[290.1,133.6],[290.4,125.3],[288.8,116.0],[285.5,106.0],[280.5,95.6],[273.9,85.1],[266.0,74.8]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[230,182],"s":"tilted valley","size":15,"c":"force2"},{"t":"text","p":[230,202],"s":"b = 0.6","size":14,"i":true,"c":"muted","parte":"b"},{"t":"line","p":[316,92,440,92],"c":"muted","w":1},{"t":"line","p":[378,30,378,154],"c":"muted","w":1},{"t":"poly","pts":[[435.3,104.7],[428.4,102.5],[422.2,100.4],[416.8,98.5],[411.9,96.7],[407.6,94.9],[403.8,93.2],[400.4,91.6],[397.3,89.9],[394.5,88.1],[391.9,86.4],[389.6,84.5],[387.5,82.5],[385.5,80.4],[383.6,78.1],[381.9,75.5],[380.1,72.7],[378.4,69.6],[376.8,66.2],[375.1,62.4],[373.3,58.1],[371.5,53.2],[369.6,47.8],[367.5,41.6],[365.3,34.7]],"c":"accent","w":1.8},{"t":"poly","pts":[[319.1,73.5],[325.9,75.0],[331.8,76.2],[337.0,77.1],[341.5,77.8],[345.5,78.3],[348.9,78.5],[351.9,78.6],[354.5,78.4],[356.8,78.0],[358.7,77.4],[360.3,76.6],[361.6,75.6],[362.6,74.3],[363.4,72.7],[364.0,70.8],[364.4,68.5],[364.6,65.9],[364.5,62.9],[364.3,59.5],[363.8,55.5],[363.1,51.0],[362.2,45.8],[361.0,39.9],[359.5,33.1]],"c":"force3","w":1.8},{"t":"poly","pts":[[320.7,79.3],[327.6,81.5],[333.8,83.6],[339.2,85.5],[344.1,87.3],[348.4,89.1],[352.2,90.8],[355.6,92.4],[358.7,94.1],[361.5,95.9],[364.1,97.6],[366.4,99.5],[368.5,101.5],[370.5,103.6],[372.4,105.9],[374.1,108.5],[375.9,111.3],[377.6,114.4],[379.2,117.8],[380.9,121.6],[382.7,125.9],[384.5,130.8],[386.4,136.2],[388.5,142.4],[390.7,149.3]],"c":"accent","w":1.8},{"t":"poly","pts":[[436.9,110.5],[430.1,109.0],[424.2,107.8],[419.0,106.9],[414.5,106.2],[410.5,105.7],[407.1,105.5],[404.1,105.4],[401.5,105.6],[399.2,106.0],[397.3,106.6],[395.7,107.4],[394.4,108.4],[393.4,109.7],[392.6,111.3],[392.0,113.2],[391.6,115.5],[391.4,118.1],[391.5,121.1],[391.7,124.5],[392.2,128.5],[392.9,133.0],[393.8,138.2],[395.0,144.1],[396.5,150.9]],"c":"force3","w":1.8},{"t":"poly","pts":[[437.3,101.9],[429.9,99.1],[423.3,96.5],[417.4,93.9],[412.1,91.3],[407.4,88.7],[403.2,86.1],[399.3,83.4],[395.8,80.5],[392.5,77.5],[389.5,74.2],[386.6,70.7],[383.9,66.8],[381.3,62.6],[378.7,57.9],[376.1,52.6],[373.5,46.7],[370.9,40.1],[368.1,32.7]],"c":"accent","w":1.8},{"t":"poly","pts":[[315.3,69.2],[322.2,70.3],[328.3,71.0],[333.6,71.4],[338.2,71.5],[342.1,71.2],[345.6,70.7],[348.5,69.8],[350.9,68.5],[352.9,66.9],[354.5,64.9],[355.8,62.5],[356.7,59.6],[357.2,56.1],[357.5,52.2],[357.4,47.6],[357.0,42.3],[356.3,36.2],[355.2,29.3]],"c":"force3","w":1.8},{"t":"poly","pts":[[318.7,82.1],[326.1,84.9],[332.7,87.5],[338.6,90.1],[343.9,92.7],[348.6,95.3],[352.8,97.9],[356.7,100.6],[360.2,103.5],[363.5,106.5],[366.5,109.8],[369.4,113.3],[372.1,117.2],[374.7,121.4],[377.3,126.1],[379.9,131.4],[382.5,137.3],[385.1,143.9],[387.9,151.3]],"c":"accent","w":1.8},{"t":"poly","pts":[[440.7,114.8],[433.8,113.7],[427.7,113.0],[422.4,112.6],[417.8,112.5],[413.9,112.8],[410.4,113.3],[407.5,114.2],[405.1,115.5],[403.1,117.1],[401.5,119.1],[400.2,121.5],[399.3,124.4],[398.8,127.9],[398.5,131.8],[398.6,136.4],[399.0,141.7],[399.7,147.8],[400.8,154.7]],"c":"force3","w":1.8},{"t":"poly","pts":[[439.7,98.1],[431.7,94.6],[424.5,91.1],[418.1,87.6],[412.3,84.0],[407.0,80.3],[402.2,76.4],[397.7,72.3],[393.6,67.8],[389.7,63.0],[386.0,57.7],[382.4,51.9],[378.9,45.5],[375.4,38.3],[371.9,30.3]],"c":"accent","w":1.8},{"t":"poly","pts":[[317.5,64.0],[323.7,64.1],[329.1,63.7],[333.8,62.9],[337.7,61.7],[341.1,60.0],[343.8,57.8],[346.0,55.1],[347.7,51.7],[348.9,47.8],[349.7,43.1],[350.1,37.7],[350.0,31.5]],"c":"force3","w":1.8},{"t":"poly","pts":[[316.3,85.9],[324.3,89.4],[331.5,92.9],[337.9,96.4],[343.7,100.0],[349.0,103.7],[353.8,107.6],[358.3,111.7],[362.4,116.2],[366.3,121.0],[370.0,126.3],[373.6,132.1],[377.1,138.5],[380.6,145.7],[384.1,153.7]],"c":"accent","w":1.8},{"t":"poly","pts":[[438.5,120.0],[432.3,119.9],[426.9,120.3],[422.2,121.1],[418.3,122.3],[414.9,124.0],[412.2,126.2],[410.0,128.9],[408.3,132.3],[407.1,136.2],[406.3,140.9],[405.9,146.3],[406.0,152.5]],"c":"force3","w":1.8},{"t":"text","p":[378,182],"s":"saddle","size":15,"c":"accent"},{"t":"text","p":[378,202],"s":"b = 2","size":14,"i":true,"c":"muted","parte":"b"}]}
---
$$q(x,y)=\parte{a}{a}\,x^2+\parte{b}{2b}\,xy+\parte{c}{c}\,y^2=\begin{pmatrix}x&y\end{pmatrix}\begin{pmatrix}\parte{a}{a}&\parte{b}{b}\\\parte{b}{b}&\parte{c}{c}\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$$

[a] $a$ : how much we rise along the $x$ axis: $q(1,0)=a$
[c] $c$ : how much we rise along the $y$ axis: $q(0,1)=c$
[b] $b$ : half of the coefficient of $xy$, written in two places: it tilts the axes of the figure
:::

Forms are classified according to the signs they can take.

| Name | Condition, for $\vect{x}\neq\vect{0}$ | Surface | Contour lines |
|---|---|---|---|
| positive definite | $q(\vect{x})>0$ always | valley | ellipses |
| negative definite | $q(\vect{x})<0$ always | hill | ellipses |
| indefinite | takes both signs | saddle | hyperbolas |
| positive semidefinite | $q(\vect{x})\ge 0$, with some zeros | channel | parallel lines |

::: legge Criterion for two variables
Let $A=\begin{pmatrix}a&b\\b&c\end{pmatrix}$. The form is positive definite if $a>0$ and $\det A>0$; negative definite if $a<0$ and $\det A>0$; indefinite if $\det A<0$; semidefinite if $\det A=0$.
:::

The determinant $ac-b^2$ compares the two pure terms with the mixed one: when $b$ prevails, somewhere we go down even if along the axes we go up.

The symmetry of the matrix is a choice of convenience and has deep consequences. The polynomial $x^2+4xy+y^2$ could also be written with $4$ in one place and $0$ in the other, and the values of the form would be the same. Dividing the mixed term into two equal parts we obtain the only symmetric matrix, and it is the one that has perpendicular axes. The next lesson proves that this always happens.

The link with the hiker goes through derivatives. Near a **stationary point** of a function $f(x,y)$, where both partial derivatives are zero, moving by $(h,k)$ the height changes by about $\tfrac12\left(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2\right)$. The matrix of the second derivatives, called the **Hessian**, is symmetric, and the corresponding quadratic form decides whether the point is a minimum, a maximum or a saddle.

::: approfondimento Saddle points in high dimension
A function of two variables has valleys, hills and saddles in similar proportions. With a thousand variables a stationary point is a minimum only if the surface rises in a thousand perpendicular directions. If the sign of each were decided by tossing a coin, the probability would be $2^{-1000}$: almost all still points would be saddles. Real problems have more structure than a coin, and the indication remains valid. Whoever trains a neural network, going down the slope in a space with millions of dimensions, usually slows down near saddles, and leaves them by following the direction in which the curvature is negative.
:::

## The proofs {#dimostrazione}

**The criterion, by completing the square.** If $a\neq 0$,

$$ax^2+2bxy+cy^2=a\left(x+\frac ba y\right)^2+\frac{ac-b^2}{a}\,y^2.$$

It is verified by expanding the square: the term $\tfrac{b^2}{a}y^2$ that appears is removed by the last addend.

*First case: $a>0$ and $ac-b^2>0$.* The form is a sum of two squares with positive coefficients. It equals zero only if $y=0$ and $x+\tfrac bay=0$, that is at the origin. It is positive definite. With $a<0$ and $ac-b^2>0$ both coefficients are negative: negative definite.

*Second case: $ac-b^2<0$.* The two coefficients have opposite signs. At the point $(1,0)$ the form equals $a$; at the point $\left(-\tfrac ba,1\right)$ the first square vanishes and the form equals $\tfrac{ac-b^2}{a}$, of opposite sign to $a$. It is indefinite.

*Third case: $ac-b^2=0$.* A single square remains, which vanishes along the line $x=-\tfrac bay$: semidefinite.

*If $a=0$.* Then $\det A=-b^2\le 0$. With $b\neq 0$ the form $2bxy+cy^2=y(2bx+cy)$ changes sign by choosing $x$ very large, positive or negative: indefinite. With $b=0$ what remains is $cy^2$, semidefinite. $\square$

## Worked examples {#esempi}

::: esempio Classification of three quadratic forms
Classify $q_1=2x^2+2xy+3y^2$, $q_2=-x^2+4xy-5y^2$, $q_3=x^2-6xy+9y^2$.

**The first.** $A=\begin{pmatrix}2&1\\1&3\end{pmatrix}$, $\det=5>0$, $a=2>0$: valley.

**The second.** $A=\begin{pmatrix}-1&2\\2&-5\end{pmatrix}$, $\det=5-4=1>0$, $a<0$: hill.

**The third.** $A=\begin{pmatrix}1&-3\\-3&9\end{pmatrix}$, $\det=0$: channel. Indeed $q_3=(x-3y)^2$, zero on the line $x=3y$.
:::

::: esempio Minimum of a quadratic cost
The production cost, in thousands of euros, is $f(x,y)=x^2+xy+y^2-9x-6y+30$, with $x$ and $y$ quantities of two raw materials. Where is it lowest?

**The stationary point.** $2x+y-9=0$ and $x+2y-6=0$: $x=4$, $y=1$.

**The curvature.** The Hessian is $\begin{pmatrix}2&1\\1&2\end{pmatrix}$, with determinant $3$ and first element positive: it is a minimum.

**The value.** $16+4+1-36-6+30=9$: nine thousand euros. Since $f$ is of second degree the approximation is exact, and the valley has a single bottom: the minimum is absolute.
:::

::: esempio Stability of a structure
The energy of a structure with two hinges, near the vertical position, is $E=\tfrac12\left(3u^2-4uv+kv^2\right)$, where $u$ and $v$ are small displacements and $k$ the stiffness of a spring. For which $k$ is the position stable?

**The requirement.** The position is stable if every displacement increases the energy, that is if the form is positive definite.

**The criterion.** $A=\begin{pmatrix}3&-2\\-2&k\end{pmatrix}$: we need $3k-4>0$, that is $k>\tfrac43$.

**The reading.** With $k=1$ each hinge, moved alone, returns to its place, because $3>0$ and $1>0$. Moving them together, with $u=\tfrac23$ and $v=1$, the energy decreases: $\tfrac12\left(\tfrac43-\tfrac83+1\right)=-\tfrac16$. The structure gives way in a combination that separate checks would have missed.
:::

## Common mistakes {#errori}

::: errore Mixed coefficient not halved
In $3x^2+8xy+y^2$ the number off the diagonal is $4$. The coefficient $8$ is shared between the two places, because $xy$ and $yx$ add up.
:::

::: errore Sign of the form from the coefficients
$x^2+4xy+y^2$ has all its coefficients positive and is a saddle; $5x^2-4xy+y^2$ has a negative one and is a valley, with determinant $5-4=1$.
:::

::: errore Degenerate Hessian
In that case the second degree is silent along one direction, and the next terms decide. $x^2+y^4$ has a minimum at the origin, $x^2-y^4$ a kind of saddle, and the two Hessians are equal.
:::

## Exercises {#esercizi}

::: esercizio Matrix of a quadratic form [base]
Write the matrix of $q=4x^2-10xy+7y^2$ and classify it.
>>> soluzione
**The matrix.** $\begin{pmatrix}4&-5\\-5&7\end{pmatrix}$.
---
**The determinant.** $28-25=3>0$, and $4>0$: positive definite, a valley.
:::

::: esercizio Quadratic form in three variables [base]
Write the matrix of $q=x^2+2y^2+3z^2+4xy-2yz$.
>>> soluzione
**The diagonal.** $1,2,3$.
---
**The mixed terms.** $xy$: $2$ in places $(1,2)$ and $(2,1)$; $yz$: $-1$ in places $(2,3)$ and $(3,2)$; $xz$: $0$.
---
**The matrix.** $\begin{pmatrix}1&2&0\\2&2&-1\\0&-1&3\end{pmatrix}$.
:::

::: esercizio Stationary points of a cubic [medio]
Find and classify the stationary points of $f(x,y)=x^3-3x+y^2$.
>>> soluzione
**The points.** $3x^2-3=0$ and $2y=0$: $(1,0)$ and $(-1,0)$.
---
**The Hessian.** $\begin{pmatrix}6x&0\\0&2\end{pmatrix}$.
---
**The classification.** At $(1,0)$ it is $\begin{pmatrix}6&0\\0&2\end{pmatrix}$: minimum, with $f=-2$. At $(-1,0)$ it is $\begin{pmatrix}-6&0\\0&2\end{pmatrix}$: saddle.
:::

::: esercizio Completing the square [medio]
Write $q=2x^2+8xy+5y^2$ as a sum of squares with coefficients, classify it and find a point where it is negative.
>>> soluzione
**The square.** $2(x+2y)^2=2x^2+8xy+8y^2$, so $q=2(x+2y)^2-3y^2$.
---
**The class.** One plus sign and one minus sign: indefinite. Indeed $\det=10-16=-6$.
---
**The point.** The first square vanishes with $y=1$, $x=-2$: $q=8-16+5=-3$.
:::

::: esercizio Semidefiniteness of $B^{\mathsf T}B$ [avanzato]
Let $B$ be any $m\times n$ matrix. Prove that $B^{\mathsf T}B$ is symmetric and positive semidefinite, and find when it is positive definite.
>>> soluzione
**The symmetry.** $(B^{\mathsf T}B)^{\mathsf T}=B^{\mathsf T}(B^{\mathsf T})^{\mathsf T}=B^{\mathsf T}B$.
---
**The sign.** $\vect{x}^{\mathsf T}B^{\mathsf T}B\vect{x}=(B\vect{x})\cdot(B\vect{x})=\lVert B\vect{x}\rVert^2\ge 0$.
---
**The definite case.** It equals zero when $B\vect{x}=\vect{0}$. If the columns of $B$ are independent this happens only for $\vect{x}=\vect{0}$, and the form is positive definite.
---
**Where we meet it.** It is the matrix of the normal equations. The sum of the squared deviations is therefore a valley, and this is why it has a minimum.
:::

## Did you get it? {#domande}

::: domanda Quadratic form from its level curves
The contour lines of a quadratic form are hyperbolas. What do we know about the determinant?
( ) It is positive. | With a positive determinant the lines are ellipses.
(x) It is negative. | Hyperbolas belong to saddles, that is to indefinite forms.
( ) It is zero. | In that case the lines would be parallel lines.
:::

::: domanda Insufficiency of the values on the axes
A technician checks that $q(1,0)>0$ and $q(0,1)>0$ and concludes that the form is positive definite. Is he right?
( ) Yes, because $(1,0)$ and $(0,1)$ are a basis. | The form contains squares, and its value on a combination also depends on the mixed term.
(x) No, the check on the mixed term is missing. | We also need $ac-b^2>0$. With large $b$ the form goes down along a diagonal.
( ) No, because infinitely many checks are needed. | Two numbers are enough, provided they are $a$ and the determinant.
:::

::: domanda Trace and determinant of a negative form
$A$ is a negative definite $2\times 2$ matrix. What can we say about $\det A$?
( ) It is negative. | A negative determinant indicates a saddle.
(x) It is positive. | For $2\times 2$ matrices changing the sign of $A$ multiplies the determinant by $(-1)^2=1$, and $-A$ is positive definite.
( ) It can have any sign. | The criterion fixes it: hill and valley both have $ac-b^2>0$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A quadratic form is $\vect{x}^{\mathsf T}A\vect{x}$ with $A$ symmetric; the coefficient of $xy$ is split in two.
- Valley, hill, saddle, channel: positive definite, negative definite, indefinite, semidefinite.
- In two variables $a$ and $ac-b^2$ decide.
- At the stationary points of a function the Hessian decides.
- Checking along the axes can mislead: the surface's own directions count.
:::

**Before this lesson**: [Dot product, orthonormal bases, projections](unit:ortogonalita-e-minimi-quadrati-2).

**After this lesson**: [The spectral theorem](unit:teorema-spettrale-e-forme-quadratiche-2), which finds the surface's own directions in every dimension.

**Further reading**: G. Strang, *Introduction to Linear Algebra*, the chapter on positive definite matrices; J. Milnor, *Morse Theory*, the first pages, on valleys and saddles.
