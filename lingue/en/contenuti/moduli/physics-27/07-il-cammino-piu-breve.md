---
id: m07
titolo: The shortest path
sottotitolo: Proof carried out on the travertine terraces of Tonza, among pools of clear water that go down in steps, to derive the law of reflection and Snell’s law from the principle of least time, the equation of a refracting spherical surface in the small-angle approximation and, by putting two surfaces together, the lensmaker’s formula and the thin lens equation
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:travertino
concetti: refraction and Snell's law; reflection and plane mirrors; thin lenses and conjugate points; spherical mirrors
fonti: Book of the galaxy, chapter “Mirrors, lenses and telescopes”, paragraphs “Reflection and refraction”, “Spherical mirrors” and “Thin lenses”
---
## The pools of Tonza {#vasche}

The Tonza terraces are a staircase of white travertine pools, built over thousands of years by a hot spring that deposits calcium carbonate, on the hills behind {{colonia}}. The water comes down from one pool to the next as clear as glass, and on the bottom of each pool the white ripples of the travertine can be seen. Sakura Hayashi and Eitan Mizrahi sit on the edge of a pool, and Sakura proposes deriving all the laws of geometrical optics from a single principle.

## The principle of least time {#fermat}

In the seventeenth century Pierre de Fermat stated a principle that sums up the behaviour of rays: light, in going from one point to another, follows the path that takes the least time or, more exactly, a path whose time does not change, to first order, for small deviations. For a stretch travelled in a material of index $n$ the time is the length multiplied by $n/c$, and the principle therefore requires the optical path, the sum of the lengths multiplied by the indices, to be stationary.

## Reflection {#riflessione}

A ray leaves point $A$, at a height $a$ above a plane mirror, touches the mirror at the point at distance $x$ and arrives at point $B$, at a height $b$ and at a horizontal distance $d$ from $A$. The length of the path is

$$L(x) = \sqrt{a^2 + x^2} + \sqrt{b^2 + (d - x)^2}.$$

Setting the derivative with respect to $x$ to zero we obtain

$$\frac{x}{\sqrt{a^2 + x^2}} = \frac{d - x}{\sqrt{b^2 + (d - x)^2}},$$

that is the equality of the sines of the two angles with the normal: the angle of reflection is equal to the angle of incidence.

## Refraction {#snell}

Now point $A$ is in the air, at a height $a$ above the surface of the water, and $B$ is in the water, at a depth $b$. The ray crosses the surface at the point at distance $x$. The time is

$$t(x) = \frac{n_1}{c}\sqrt{a^2 + x^2} + \frac{n_2}{c}\sqrt{b^2 + (d - x)^2}.$$

Setting the derivative to zero,

$$n_1\frac{x}{\sqrt{a^2 + x^2}} = n_2\frac{d - x}{\sqrt{b^2 + (d - x)^2}},$$

and the two fractions are the sines of the angles with the normal: $n_1\sin\theta_1 = n_2\sin\theta_2$. This is Snell’s law. Eitan recognises the problem of the lifeguard who, to reach someone calling for help in the water, runs further on the sand, where he is fast, and swims less: the quickest route bends at the line of the shore exactly like light.

## A spherical surface {#superficie}

For lenses one more step is needed. A spherical surface of radius $R$ separates air, of index $n_1$, from a glass of index $n_2$, with the centre of curvature on the side of the glass. A point $P$ on the axis, at distance $p$ from the surface, sends out a ray that strikes the surface at a small height $h$ and, after refraction, cuts the axis again at point $Q$, at distance $q$ in the glass.

In the small-angle approximation, in which sines and tangents cannot be told apart from the angles, the incident ray makes with the axis an angle $h/p$, the refracted ray an angle $h/q$, and the normal, which passes through the centre, an angle $h/R$. The angles with the normal are therefore $\theta_1 = h/p + h/R$ and $\theta_2 = h/R - h/q$. Snell’s law for small angles, $n_1\theta_1 = n_2\theta_2$, gives

$$\frac{n_1}{p} + \frac{n_2}{q} = \frac{n_2 - n_1}{R}.$$

The height $h$ has disappeared: all the rays close to the axis that leave $P$ pass through the same point $Q$, which is therefore the image of $P$. For rays far from the axis the approximation gives way, and the rays converge at different points depending on the height: this is the origin of spherical aberration.

::: figura libro-snell
{"w":760,"h":285,"items":[{"t":"rect","p":[60,150,640,120],"c":"muted","r":0},{"t":"line","p":[60,150,700,150],"c":"ax","w":1.6},{"t":"line","p":[380,30,380,270],"c":"ax","w":1.2,"dash":true},{"t":"arrow","p":[288.1,58.1,380,150],"c":"force","w":2.4,"head":8},{"t":"arrow","p":[380,150,471.9,58.1],"c":"force3","w":2,"head":8},{"t":"arrow","p":[380,150,449,260.2],"c":"force2","w":2.4,"head":8},{"t":"poly","pts":[[346.1,116.1],[347.4,114.8],[348.8,113.5],[350.3,112.3],[351.8,111.2],[353.3,110.1],[354.9,109.1],[356.5,108.1],[358.2,107.2],[359.9,106.4],[361.6,105.7],[363.4,105],[365.2,104.3],[367,103.8],[368.8,103.3],[370.6,102.9],[372.5,102.6],[374.4,102.3],[376.2,102.1],[378.1,102],[380,102]],"c":"force","w":1.4},{"t":"text","p":[346,94],"s":"45°","c":"force","size":11},{"t":"poly","pts":[[380,102],[381.9,102],[383.8,102.1],[385.6,102.3],[387.5,102.6],[389.4,102.9],[391.2,103.3],[393,103.8],[394.8,104.3],[396.6,105],[398.4,105.7],[400.1,106.4],[401.8,107.2],[403.5,108.1],[405.1,109.1],[406.7,110.1],[408.2,111.2],[409.7,112.3],[411.2,113.5],[412.6,114.8],[413.9,116.1]],"c":"force3","w":1.4},{"t":"text","p":[414,94],"s":"45°","c":"force3","size":11},{"t":"poly","pts":[[380,198],[381.3,198],[382.7,197.9],[384,197.8],[385.4,197.7],[386.7,197.5],[388,197.3],[389.3,197.1],[390.6,196.8],[392,196.5],[393.2,196.1],[394.5,195.7],[395.8,195.3],[397.1,194.9],[398.3,194.4],[399.5,193.8],[400.8,193.3],[402,192.7],[403.1,192],[404.3,191.4],[405.5,190.7]],"c":"force2","w":1.4},{"t":"text","p":[410,216],"s":"32°","c":"force2","size":11},{"t":"text","p":[90,136],"s":"air, n = 1.000","c":"ax","size":12,"a":"start"},{"t":"text","p":[90,178],"s":"water, n = 1.333","c":"ax","size":12,"a":"start"},{"t":"text","p":[282.1,50.1],"s":"incident","c":"force","size":11,"a":"end"},{"t":"text","p":[477.9,50.1],"s":"reflected","c":"force3","size":11,"a":"start"},{"t":"text","p":[457,260.2],"s":"refracted","c":"force2","size":11,"a":"start"},{"t":"text","p":[386,40],"s":"normal","c":"muted","size":10,"a":"start"}]}
---
A ray that passes from air into water with an angle of incidence of $45°$ is partly reflected at the same angle and partly refracted towards the normal, at about $32°$, according to Snell’s law.
:::

## Two surfaces, one lens {#lente}

A thin lens has two surfaces, of radii $R_1$ and $R_2$, with the convention that a radius is positive if the centre of curvature is on the side from which the light comes out. The first surface, from air to glass, forms an intermediate image at distance $q_1$:

$$\frac{1}{p} + \frac{n}{q_1} = \frac{n - 1}{R_1}.$$

That image acts as the object for the second surface, from glass to air. If the lens is thin, the object for the second surface is at the same distance $q_1$, but on the side from which the light comes out, and it has to be counted with the opposite sign:

$$-\frac{n}{q_1} + \frac{1}{q} = \frac{1 - n}{R_2}.$$

If we add the two equations the term $n/q_1$ cancels out, and what remains is

$$\frac{1}{p} + \frac{1}{q} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right).$$

The first member is that of the lens equation, and the second is the inverse of the focal length: it is the lensmaker’s formula. For very large $p$ the image goes to the focus, at distance $f$, and we find $1/p + 1/q = 1/f$ again.

## Ellipses and parabolas {#ellissi}

Fermat’s principle also explains why certain mirror shapes are special. In an ellipse the sum of the distances of each point from the two foci is constant: all the paths that go from one focus to the other bouncing off the curve have the same length, and so light that has left one focus, reflected at any point, always arrives at the other. It is the principle of whispering galleries, in which a low voice at one focus is heard clearly at the other, and of mirror furnaces that concentrate the light of a lamp on a sample.

If one of the two foci moves away to infinity, the ellipse becomes a parabola, and the rays that arrive parallel from infinity are all reflected to the remaining focus. This is why a parabolic mirror has no spherical aberration for stars on the axis, while the sphere, which approximates the parabola only near the vertex, does have it.

## The spherical mirror {#specchio}

Sakura ends with the concave mirror, which is treated in the same way. A ray that leaves a point on the axis and is reflected by the surface at a height $h$ makes two equal angles with the normal, which passes through the centre. With the same small angles, the condition of reflection gives

$$\frac{1}{p} + \frac{1}{q} = \frac{2}{R},$$

and the focus, the image of a point at infinity, lies halfway between the mirror and the centre of curvature: $f = R/2$.

## Summary {#riassunto}

Fermat’s principle requires the optical path of light to be stationary. Minimising the length of a reflected path gives the equality of the angles of incidence and reflection; minimising the time of a path that crosses two materials gives Snell’s law. For a spherical surface, with small angles, $n_1/p + n_2/q = (n_2 - n_1)/R$ holds, independent of the height of the ray: there is an image. Two surfaces in a thin lens give the lensmaker’s formula and the lens equation, and a spherical mirror gives $1/p + 1/q = 2/R$, with $f = R/2$. Beyond small angles spherical aberration arises.

## Check questions {#controllo}

::: esercizio The glass sphere [medio]
A glass sphere with $n = 1.5$ and radius 2 cm receives parallel rays. Where does the first surface form the image?
>>> soluzione
With $p \to \infty$: $1.5/q = 0.5/2$, so $q = 6$ cm from the first surface, beyond the back of the sphere, which is at 4 cm.
:::

::: esercizio The coin in the water [medio]
Use the equation of the flat surface, $R \to \infty$, to derive the apparent depth of a coin at depth $d$ under water, looking from above.
>>> soluzione
With light going from water, $n_1 = 1.33$, to air, $n_2 = 1$: $1.33/d + 1/q = 0$, so $q = -d/1.33$. The image is virtual, at depth $d/1.33$.
:::

::: esercizio The convex mirror [avanzato]
A convex mirror has a radius of curvature of $-1.0$ m. Where does it form the image of an object at 2.0 m?
>>> soluzione
$1/q = 2/R - 1/p = -2 - 0.5 = -2.5$, so $q = -0.40$ m: a virtual image behind the mirror, at 40 cm.
:::

::: esercizio The lifeguard [base]
A lifeguard runs at 6 m/s on the sand and swims at 1.5 m/s. What is the ratio between the sines of the angles of his quickest route relative to the perpendicular to the shore?
>>> soluzione
$\sin\theta_{\text{sand}}/\sin\theta_{\text{water}} = 6/1.5 = 4$, as for a relative index equal to 4.
:::
