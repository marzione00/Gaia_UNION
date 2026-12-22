---
id: m07
titolo: Why the scalar product ignores the axes
sottotitolo: From the geometrical definition to the formula with components, with every step justified, and what is obtained from it under the rock arch
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: scalar product; invariance of the magnitude and of the scalar product; change of axes and rotations; Cartesian components; vector product; trigonometry and radians
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraphs “Scalar product: measuring alignment” and “Change of axes: the vector stays, the components change”; the proof follows the classic route of the law of cosines
c-du: -12*10+18*18
c-nu: sqrt(144+324)
c-nv: sqrt(100+324)
c-ct: du/(nu*nv)
c-an: acos(ct)*180/pi
c-hw: 10*cos(20*pi/180)
c-cw: 10*sin(20*pi/180)
---
## What we want to prove {#enunciato}

The scalar product of two vectors has two definitions, which texts often present one after the other as if they were obviously the same thing. The first is geometrical: if $\theta$ is the angle between the two arrows,

$$ \vec a \cdot \vec b = |\vec a|\,|\vec b|\cos\theta . $$

The second uses the components in a system of orthogonal Cartesian axes:

$$ \vec a \cdot \vec b = a_x b_x + a_y b_y + a_z b_z . $$

The first definition depends only on the arrows, that is on their lengths and on the angle between them; the second depends on the components, which change when the axes change. If the two definitions coincide, the sum of the products of the components must give the same number in any system of orthogonal axes. It is far from being an evident fact, and this module proves it. The proof is written in the plane, with two components; the passage to three dimensions is identical.

## The first tool: the law of cosines {#coseno}

In a triangle with sides $a$, $b$, $c$, where $\theta$ is the angle included between the sides $a$ and $b$, we have

$$ c^2 = a^2 + b^2 - 2ab\cos\theta . $$

The theorem generalises that of Pythagoras, which is found again for $\theta = 90^\circ$, when the cosine vanishes. It is proved by drawing the height relative to the side $a$ and applying Pythagoras to the two right-angled triangles that are formed; the Book of the galaxy recalls it in the paragraph on trigonometry. Here it is used as a known result.

## The second tool: the magnitude with components {#modulo}

In a system of orthogonal axes the square of the magnitude of a vector is the sum of the squares of its components, $|\vec v|^2 = v_x^2 + v_y^2$. It is Pythagoras’ theorem again, applied to the right-angled triangle that has the two components as its shorter sides and the vector as its hypotenuse. The hypothesis that the axes are orthogonal is essential: with oblique axes one more term would be needed.

## The proof {#dimostrazione}

We draw $\vec a$ and $\vec b$ from the same point. The arrow that goes from the tip of $\vec b$ to the tip of $\vec a$ is the difference vector $\vec a - \vec b$, and the three arrows form a triangle, with the angle $\theta$ between $\vec a$ and $\vec b$.

*Step 1.* The law of cosines applied to this triangle gives

$$ |\vec a - \vec b|^2 = |\vec a|^2 + |\vec b|^2 - 2\,|\vec a|\,|\vec b|\cos\theta . $$

*Step 2.* The same square is calculated with components. The components of the difference are the differences of the components, so

$$ |\vec a - \vec b|^2 = (a_x - b_x)^2 + (a_y - b_y)^2 . $$

*Step 3.* The squares are expanded:

$$ (a_x - b_x)^2 + (a_y - b_y)^2 = (a_x^2 + a_y^2) + (b_x^2 + b_y^2) - 2\,(a_x b_x + a_y b_y) . $$

The first two brackets are $|\vec a|^2$ and $|\vec b|^2$, by the second tool.

*Step 4.* The expressions of steps 1 and 3 are compared. Both give the same number, $|\vec a - \vec b|^2$, and contain the same terms $|\vec a|^2$ and $|\vec b|^2$. Subtracting them from both sides and dividing by $-2$ there remains

$$ |\vec a|\,|\vec b|\cos\theta = a_x b_x + a_y b_y . $$

The two definitions coincide. Since the left-hand side depends only on lengths and angles, the right-hand side has the same value in any system of orthogonal axes in which the components are calculated. The proof is complete.

## A direct check with the rotation {#verifica}

The same conclusion can be checked with algebra, using the formulas for the change of axes. If the axes rotate by an angle $\varphi$, the new components of $\vec a$ are $a_x' = a_x\cos\varphi + a_y\sin\varphi$ and $a_y' = -a_x\sin\varphi + a_y\cos\varphi$, and the same holds for $\vec b$. The product with the new components is

$$ a_x' b_x' + a_y' b_y' = (a_x\cos\varphi + a_y\sin\varphi)(b_x\cos\varphi + b_y\sin\varphi) + (-a_x\sin\varphi + a_y\cos\varphi)(-b_x\sin\varphi + b_y\cos\varphi) . $$

Expanding, the terms in $a_x b_x$ have coefficient $\cos^2\varphi + \sin^2\varphi = 1$, and so do those in $a_y b_y$. The mixed terms $a_x b_y$ and $a_y b_x$ appear twice, with coefficients $\cos\varphi\sin\varphi$ and $-\sin\varphi\cos\varphi$, and cancel. There remains $a_x b_x + a_y b_y$: the check confirms the theorem. With $\vec a = \vec b$ the same check shows that the magnitude is invariant too, as had already been seen.

## What we obtain from it {#conseguenze}

The theorem turns the scalar product into an instrument for measuring angles. Obtaining the cosine from the equality, $\cos\theta = (\vec a\cdot\vec b)/(|\vec a|\,|\vec b|)$, the angle between two directions is calculated from the components alone, without a protractor.

Under the rock arch to the north of the colony Ada Ferri’s team checks it in earnest. With a total station they measure the positions of the two feet of the arch and of the highest point, and express them in a frame with the $x$ axis horizontal along the base and the $y$ axis vertical. From the top, the vector that leads to the west foot has components $(-12,\ -18)$ m, the one that leads to the east foot $(10,\ -18)$ m. The scalar product is $(-12)(10) + (-18)(-18) = {{du|0}}$ m², the magnitudes are about {{nu|2}} m and {{nv|2}} m, and the cosine of the angle at the vertex is about {{ct|3}}. The angle is about {{an|1}} degrees. Direct measurement with a protractor resting on the rock would have been impossible.

The theorem also allows two perpendicular vectors to be recognised: they are perpendicular if and only if their scalar product is zero, because the cosine of 90 degrees is zero. And it gives at once the Cauchy-Schwarz inequality, $|\vec a\cdot\vec b| \le |\vec a|\,|\vec b|$, because the cosine does not exceed one in absolute value. In physics the scalar product measures the work of a force along a displacement, $L = \vec F\cdot\vec s$, and the theorem guarantees that the work calculated by two observers with different axes is the same.

## The projection on a direction {#proiezione}

The theorem has another consequence, perhaps the one most used in practice. If $\hat u$ is a unit vector, the scalar product $\vec a\cdot\hat u = |\vec a|\cos\theta$ is the component of $\vec a$ along the direction of $\hat u$, whatever it is. The Cartesian components are the particular case in which $\hat u$ is one of the unit vectors of the axes; the scalar product allows a vector to be projected on an oblique direction without rotating the axes.

The colony’s drone pad is a strip oriented from east to west, and the drones land towards the west, that is on a course of 270 degrees, against the prevailing wind. On a day when the wind blows at 10 m/s from 250 degrees, the velocity vector of the air and the unit vector of the strip make an angle of 20 degrees. The component of the wind along the strip, which pilots call the headwind, is $10\cos 20^\circ \approx {{hw|2}}$ m/s; the perpendicular component, the crosswind, is $10\sin 20^\circ \approx {{cw|2}}$ m/s. The regulations of the pad set a limit to the crosswind, and the calculation says in a few seconds whether landing is permitted.

## The vector product and an identity of Lagrange’s {#lagrange}

A similar argument holds for the vector product, whose magnitude is $|\vec a\times\vec b| = |\vec a|\,|\vec b|\sin\theta$, that is the area of the parallelogram built on the two vectors. Adding the squares of the magnitude of the vector product and of the scalar product we obtain

$$ |\vec a\times\vec b|^2 + (\vec a\cdot\vec b)^2 = |\vec a|^2\,|\vec b|^2\,(\sin^2\theta + \cos^2\theta) = |\vec a|^2\,|\vec b|^2 . $$

It is Lagrange’s identity, and it shows that the magnitude of the vector product too is invariant under rotation of the axes, because it is written with invariant quantities. The components of the vector product change with the axes like those of every vector; its magnitude stays the same.

## Check questions {#controllo}

::: esercizio Two perpendicular vectors [base]
Check with the scalar product that the vectors $(3,\ 4)$ and $(-8,\ 6)$ are perpendicular. What is the area of the rectangle they form?
>>> soluzione
$3 \cdot (-8) + 4 \cdot 6 = 0$, so they are perpendicular. The area is the product of the magnitudes, $5 \times 10 = 50$, which coincides with the magnitude of the vector product.
:::

::: esercizio Oblique axes [avanzato]
With axes that are not orthogonal, which make an angle $\gamma$ with each other, the square of the magnitude of a vector with components $(v_1,\ v_2)$ is $v_1^2 + v_2^2 + 2v_1v_2\cos\gamma$. Which step of the proof ceases to hold, and what expression does the scalar product then take?
>>> soluzione
The second tool falls, used in steps 2 and 3. Repeating the calculation with the new formula for the magnitude we obtain $\vec a\cdot\vec b = a_1b_1 + a_2b_2 + (a_1b_2 + a_2b_1)\cos\gamma$, which reduces to the usual formula for $\gamma = 90^\circ$.
:::
