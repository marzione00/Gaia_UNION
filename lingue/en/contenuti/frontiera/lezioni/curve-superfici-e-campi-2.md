---
unit: curve-superfici-e-campi-2
titolo: Surfaces and the flux of a field
sottotitolo: The area of a curved sheet, and how much of a flow crosses it
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Area and flux of a spherical cap
An umbrella has the shape of a cap. The tailor wants to know how much cloth is needed. The person carrying it wants to know how much rain it collects. The cloth is larger than the shadow the umbrella casts on the ground. Does the collected rain follow the cloth or the shadow?
:::

They are two different questions about the same surface. The first concerns only the shape: it is an area. The second concerns the shape and something crossing it, with a direction of its own: it is a **flux**. Both are solved by dividing the surface into pieces so small that they look flat, and of every piece we need to know two things: how large it is and which way it faces.

## The idea in words {#idea}

::: idea A sheet that bends without tearing
A squared rubber rectangle is bent in space until it matches the surface. Every small square becomes a small parallelogram. A single vector says everything about it: it is **perpendicular** to the piece, and its **length** is the area.
:::

That vector is the cross product of the two sides. It is the same mechanism as the determinant in the plane, which measured how much a cell is stretched; in space the cell can also tilt, and we need to remember the direction.

For the flux think of a window in the wind. If the window faces the wind, much air passes. If it is edge on the air slides past it. In between, what counts is the part of the wind perpendicular to the pane: the dot product between the arrow of the wind and that of the window.

The image of the sheet has two limits.

- The rubber stretches differently from point to point. For the sphere the small squares near the poles shrink almost to nothing, and at the poles the sheet collapses to a point.
- The perpendicular arrow has two possible directions. For a closed surface we choose the outward one. There are surfaces, such as the Möbius strip, where a continuous choice is impossible.

## The guided experiment {#esperimento}

::: previsione Areas of parallel slices of a sphere
A perfectly spherical orange is cut into ten slices of the same thickness. Which slice has the most peel?
( ) the central ones, because they are wider
( ) the two caps at the ends, because they are more tilted
(x) they all have the same amount
>>> esito
Towards the poles the circle narrows, and to the same extent the peel tilts and becomes wider: the two effects cancel exactly. The area of a slice is $2\pi Rh$, with $h$ the thickness. Archimedes proved it.
:::

::: laboratorio campi
{"vista":"superficie","scelte":[{"nome":"sphere","mappa":["sin(u)*cos(v)","sin(u)*sin(v)","cos(u)"],"nomi":["θ","φ"],"u":[0,3.141592654],"v":[0,6.283185307],"scatola":[-1.2,1.2],"maglie":[16,32],"cella":[5,24],"giro":30,"zoom":1.6,"tex":"\\mathbf r=(\\sin\\theta\\cos\\varphi;\\;\\sin\\theta\\sin\\varphi;\\;\\cos\\theta)"},{"nome":"doughnut","mappa":["(1+0.4*cos(v))*cos(u)","(1+0.4*cos(v))*sin(u)","0.4*sin(v)"],"nomi":["θ","φ"],"u":[0,6.283185307],"v":[0,6.283185307],"scatola":[-1.4,1.4],"quote":[-0.4,0.4],"maglie":[32,16],"cella":[20,1],"giro":30,"zoom":1.1,"tex":"\\mathbf r=\\big((1+0.4\\cos\\varphi)\\cos\\theta;\\;(1+0.4\\cos\\varphi)\\sin\\theta;\\;0.4\\sin\\varphi\\big)"},{"nome":"dish antenna","mappa":["u*cos(v)","u*sin(v)","u^2/2"],"nomi":["r","θ"],"u":[0,1],"v":[0,6.283185307],"scatola":[-1,1],"quote":[0,0.5],"maglie":[10,28],"cella":[8,19],"giro":30,"zoom":1.1,"tex":"\\mathbf r=\\left(r\\cos\\theta;\\;r\\sin\\theta;\\;\\tfrac{r^2}2\\right)"}]}
---
On the sphere move the row from the pole to the equator and read the area factor. On the doughnut compare a piece on the outer rim with one in the hole. For the antenna compare the total area with that of the disc with the same rim, $\pi$.
:::

On the sphere the factor is $\sin\theta$: zero at the pole, one at the equator. On the doughnut the outer piece is worth more than twice the inner one. The antenna has area $3.83$: bending the disc has cost $22\%$ more material.

## The formalism {#formalismo}

::: definizione Surface and normal vector
A **parametric surface** is $\mathbf r(u,v)=(x,y,z)$ as $(u,v)$ varies in a region $S$. The derivatives $\mathbf r_u$ and $\mathbf r_v$ are tangent to the surface; their cross product $\mathbf r_u\times\mathbf r_v$ is perpendicular to it. If it is non-zero the surface is **regular** at that point.
:::

::: legge Area and flux
The area of the surface and the flux of a field $\mathbf F$ crossing it are

$$A=\iint_S|\mathbf r_u\times\mathbf r_v|\,du\,dv,\qquad\Phi=\iint_S\mathbf F\cdot(\mathbf r_u\times\mathbf r_v)\,du\,dv.$$
:::

::: lettura A small piece of surface
{"w":412,"h":262,"items":[{"t":"poly","pts":[[149.0,136.1],[159.5,132.4],[170.0,129.2],[180.5,126.5],[191.0,124.3],[201.5,122.4],[212.0,121.1],[222.5,120.2],[233.0,119.8],[243.5,119.8],[254.0,120.3],[264.5,121.3],[275.0,122.7],[285.5,124.6],[296.0,126.9],[306.5,129.7],[317.0,133.0],[327.5,136.7],[338.0,140.9],[348.5,145.5],[359.0,150.6],[369.5,156.1],[380.0,162.2],[390.5,168.6],[401.0,175.6]],"c":"muted","w":1.3},{"t":"poly","pts":[[149.0,136.1],[143.2,132.5],[137.5,129.6],[131.8,127.2],[126.0,125.4],[120.2,124.2],[114.5,123.5],[108.8,123.4],[103.0,123.9],[97.2,125.0],[91.5,126.6],[85.8,128.8],[80.0,131.6],[74.2,135.0],[68.5,138.9],[62.8,143.5],[57.0,148.5],[51.2,154.2],[45.5,160.5],[39.8,167.3],[34.0,174.7],[28.2,182.6],[22.5,191.2],[16.8,200.3],[11.0,210.0]],"c":"muted","w":1.3},{"t":"poly","pts":[[126.0,125.4],[136.5,121.7],[147.0,118.6],[157.5,115.8],[168.0,113.6],[178.5,111.8],[189.0,110.4],[199.5,109.5],[210.0,109.1],[220.5,109.2],[231.0,109.6],[241.5,110.6],[252.0,112.0],[262.5,113.9],[273.0,116.2],[283.5,119.0],[294.0,122.3],[304.5,126.0],[315.0,130.2],[325.5,134.8],[336.0,139.9],[346.5,145.5],[357.0,151.5],[367.5,158.0],[378.0,164.9]],"c":"muted","w":1.3},{"t":"poly","pts":[[191.0,124.3],[185.2,120.7],[179.5,117.8],[173.8,115.4],[168.0,113.6],[162.2,112.3],[156.5,111.7],[150.8,111.6],[145.0,112.1],[139.2,113.2],[133.5,114.8],[127.8,117.0],[122.0,119.8],[116.2,123.2],[110.5,127.1],[104.8,131.6],[99.0,136.7],[93.2,142.4],[87.5,148.6],[81.8,155.5],[76.0,162.9],[70.2,170.8],[64.5,179.4],[58.8,188.5],[53.0,198.2]],"c":"muted","w":1.3},{"t":"poly","pts":[[103.0,123.9],[113.5,120.3],[124.0,117.1],[134.5,114.4],[145.0,112.1],[155.5,110.3],[166.0,108.9],[176.5,108.1],[187.0,107.6],[197.5,107.7],[208.0,108.2],[218.5,109.1],[229.0,110.5],[239.5,112.4],[250.0,114.8],[260.5,117.5],[271.0,120.8],[281.5,124.5],[292.0,128.7],[302.5,133.3],[313.0,138.4],[323.5,144.0],[334.0,150.0],[344.5,156.5],[355.0,163.4]],"c":"muted","w":1.3},{"t":"poly","pts":[[233.0,119.8],[227.2,116.3],[221.5,113.3],[215.8,110.9],[210.0,109.1],[204.2,107.9],[198.5,107.2],[192.8,107.1],[187.0,107.6],[181.2,108.7],[175.5,110.3],[169.8,112.6],[164.0,115.4],[158.2,118.7],[152.5,122.7],[146.8,127.2],[141.0,132.3],[135.2,137.9],[129.5,144.2],[123.8,151.0],[118.0,158.4],[112.2,166.4],[106.5,174.9],[100.8,184.0],[95.0,193.7]],"c":"muted","w":1.3},{"t":"poly","pts":[[80.0,131.6],[90.5,128.0],[101.0,124.8],[111.5,122.1],[122.0,119.8],[132.5,118.0],[143.0,116.7],[153.5,115.8],[164.0,115.4],[174.5,115.4],[185.0,115.9],[195.5,116.8],[206.0,118.3],[216.5,120.1],[227.0,122.5],[237.5,125.3],[248.0,128.5],[258.5,132.2],[269.0,136.4],[279.5,141.1],[290.0,146.1],[300.5,151.7],[311.0,157.7],[321.5,164.2],[332.0,171.1]],"c":"muted","w":1.3},{"t":"poly","pts":[[275.0,122.7],[269.2,119.2],[263.5,116.2],[257.8,113.8],[252.0,112.0],[246.2,110.8],[240.5,110.1],[234.8,110.0],[229.0,110.5],[223.2,111.6],[217.5,113.3],[211.8,115.5],[206.0,118.3],[200.2,121.6],[194.5,125.6],[188.8,130.1],[183.0,135.2],[177.2,140.8],[171.5,147.1],[165.8,153.9],[160.0,161.3],[154.2,169.3],[148.5,177.8],[142.8,186.9],[137.0,196.6]],"c":"muted","w":1.3},{"t":"poly","pts":[[57.0,148.5],[67.5,144.9],[78.0,141.7],[88.5,139.0],[99.0,136.7],[109.5,134.9],[120.0,133.6],[130.5,132.7],[141.0,132.3],[151.5,132.3],[162.0,132.8],[172.5,133.8],[183.0,135.2],[193.5,137.1],[204.0,139.4],[214.5,142.2],[225.0,145.4],[235.5,149.2],[246.0,153.3],[256.5,158.0],[267.0,163.1],[277.5,168.6],[288.0,174.6],[298.5,181.1],[309.0,188.1]],"c":"muted","w":1.3},{"t":"poly","pts":[[317.0,133.0],[311.2,129.4],[305.5,126.5],[299.8,124.1],[294.0,122.3],[288.2,121.1],[282.5,120.4],[276.8,120.3],[271.0,120.8],[265.2,121.9],[259.5,123.5],[253.8,125.7],[248.0,128.5],[242.2,131.9],[236.5,135.8],[230.8,140.4],[225.0,145.4],[219.2,151.1],[213.5,157.4],[207.8,164.2],[202.0,171.6],[196.2,179.5],[190.5,188.1],[184.8,197.2],[179.0,206.9]],"c":"muted","w":1.3},{"t":"poly","pts":[[34.0,174.7],[44.5,171.0],[55.0,167.8],[65.5,165.1],[76.0,162.9],[86.5,161.0],[97.0,159.7],[107.5,158.8],[118.0,158.4],[128.5,158.4],[139.0,158.9],[149.5,159.9],[160.0,161.3],[170.5,163.2],[181.0,165.5],[191.5,168.3],[202.0,171.6],[212.5,175.3],[223.0,179.5],[233.5,184.1],[244.0,189.2],[254.5,194.7],[265.0,200.8],[275.5,207.2],[286.0,214.2]],"c":"muted","w":1.3},{"t":"poly","pts":[[359.0,150.6],[353.2,147.1],[347.5,144.1],[341.8,141.7],[336.0,139.9],[330.2,138.7],[324.5,138.0],[318.8,137.9],[313.0,138.4],[307.2,139.5],[301.5,141.1],[295.8,143.4],[290.0,146.1],[284.2,149.5],[278.5,153.5],[272.8,158.0],[267.0,163.1],[261.2,168.7],[255.5,175.0],[249.8,181.8],[244.0,189.2],[238.2,197.2],[232.5,205.7],[226.8,214.8],[221.0,224.5]],"c":"muted","w":1.3},{"t":"poly","pts":[[11.0,210.0],[21.5,206.3],[32.0,203.2],[42.5,200.4],[53.0,198.2],[63.5,196.4],[74.0,195.0],[84.5,194.1],[95.0,193.7],[105.5,193.8],[116.0,194.2],[126.5,195.2],[137.0,196.6],[147.5,198.5],[158.0,200.8],[168.5,203.6],[179.0,206.9],[189.5,210.6],[200.0,214.8],[210.5,219.4],[221.0,224.5],[231.5,230.1],[242.0,236.1],[252.5,242.6],[263.0,249.5]],"c":"muted","w":1.3},{"t":"poly","pts":[[401.0,175.6],[395.2,172.0],[389.5,169.1],[383.8,166.7],[378.0,164.9],[372.2,163.7],[366.5,163.0],[360.8,162.9],[355.0,163.4],[349.2,164.5],[343.5,166.1],[337.8,168.3],[332.0,171.1],[326.2,174.5],[320.5,178.4],[314.8,183.0],[309.0,188.1],[303.2,193.7],[297.5,200.0],[291.8,206.8],[286.0,214.2],[280.2,222.1],[274.5,230.7],[268.8,239.8],[263.0,249.5]],"c":"muted","w":1.3},{"t":"poly","pts":[[206.0,118.3],[211.2,119.1],[216.5,120.1],[221.8,121.2],[227.0,122.5],[232.2,123.8],[237.5,125.3],[242.8,126.8],[248.0,128.5],[248.0,128.5],[245.1,130.1],[242.2,131.9],[239.4,133.8],[236.5,135.8],[233.6,138.0],[230.8,140.4],[227.9,142.8],[225.0,145.4],[225.0,145.4],[219.8,143.8],[214.5,142.2],[209.2,140.7],[204.0,139.4],[198.8,138.2],[193.5,137.1],[188.2,136.1],[183.0,135.2],[183.0,135.2],[185.9,132.6],[188.8,130.1],[191.6,127.8],[194.5,125.6],[197.4,123.5],[200.2,121.6],[203.1,119.9],[206.0,118.3]],"close":true,"c":"accent","w":2.6},{"t":"arrow","p":[206,118.3,290.0,138.7],"c":"force","w":3.6,"parte":"u"},{"t":"arrow","p":[206,118.3,160.0,152.09999999999997],"c":"force2","w":3.6,"parte":"v"},{"t":"arrow","p":[206,118.3,192,26.299999999999997],"c":"force3","w":3.8,"parte":"n"},{"t":"circle","p":[206,118.3,5.5],"c":"ax"},{"t":"text","p":[308.0,134.7],"s":"r","sub":"u","c":"force","size":18,"v":true,"parte":"u"},{"t":"text","p":[140.0,160.09999999999997],"s":"r","sub":"v","c":"force2","size":18,"v":true,"parte":"v"},{"t":"text","p":[238,44.3],"s":"rᵤ × rᵥ","c":"force3","size":17,"parte":"n"}]}
---
$$d\mathbf S=\parte{n}{\mathbf r_u\times\mathbf r_v}\,du\,dv\qquad\parte{u}{\mathbf r_u}\,du\qquad\parte{v}{\mathbf r_v}\,dv$$

[u] $\mathbf r_u\,du$ : the first side: we move by $du$ keeping $v$ fixed
[v] $\mathbf r_v\,dv$ : the second side
[n] $\mathbf r_u\times\mathbf r_v$ : perpendicular to both, as long as the area of the parallelogram
:::

**A graph.** For $z=f(x,y)$ we take $\mathbf r=(x,y,f)$, and the cross product is $(-f_x,-f_y,1)$. The area becomes

$$A=\iint_S\sqrt{1+f_x^2+f_y^2}\,dx\,dy,$$

the big sister of the formula for the length of a graph.

**A vector field** assigns an arrow to every point: $\mathbf F(x,y,z)$. It can be the velocity of a fluid, a force, a flow of heat. If $\mathbf F$ is the velocity of the water in metres per second, the flux is in cubic metres per second: how much water crosses the surface. The sign says which way.

| Surface | Parameters | $|\mathbf r_u\times\mathbf r_v|$ | Area |
|---|---|---|---|
| sphere of radius $R$ | $\theta$, $\varphi$ | $R^2\sin\theta$ | $4\pi R^2$ |
| cylinder, radius $R$, height $h$ | $\theta$, $z$ | $R$ | $2\pi Rh$ |
| doughnut, radii $R>r$ | $\theta$, $\varphi$ | $r(R+r\cos\varphi)$ | $4\pi^2Rr$ |

::: approfondimento Cartographic distortions
A geographical map is a parametrisation of the sphere, and the area factor says how much it lies. In Mercator's projection, born in 1569 for navigators, the angles are right and the areas grow towards the poles: Greenland looks as large as Africa, which is fourteen times more extensive. Exploiting the theorem of the orange, in 1772 Johann Heinrich Lambert projected the sphere horizontally onto a cylinder: the areas are exact again, and the shapes are squashed. Can angles, areas and distances be saved together? In 1827 Carl Friedrich Gauss proved that it is impossible. The curvature of a surface can be measured while staying on it, by adding up the angles of a triangle, and no way of bending it without tearing changes it. That of the sphere is positive, that of the sheet is zero. He himself called the result the remarkable theorem.
:::

## The proofs {#dimostrazione}

**The area of a piece.** The small square $[u,u+h]\times[v,v+h]$ goes, up to an error negligible with respect to $h$, into the parallelogram with sides $h\mathbf r_u$ and $h\mathbf r_v$. Its area is $h^2|\mathbf r_u||\mathbf r_v|\sin\alpha=h^2|\mathbf r_u\times\mathbf r_v|$. Adding up we obtain a Riemann sum. $\square$

**The sphere.** With $\mathbf r=R(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$ the two tangent vectors are perpendicular to each other, of lengths $R$ and $R\sin\theta$: the factor is $R^2\sin\theta$. The band between $\theta_1$ and $\theta_2$ has area

$$2\pi R^2\int_{\theta_1}^{\theta_2}\sin\theta\,d\theta=2\pi R\,(R\cos\theta_1-R\cos\theta_2)=2\pi Rh,$$

where $h$ is the difference in height. It is the theorem of the orange. $\square$

## Worked examples {#esempi}

::: esempio Area and flux of an umbrella
The umbrella is the part of a sphere of radius $0.8$ m opening up to $50°$ from the vertical. How much cloth? How much vertical rain of $5$ millimetres per hour does it collect in an hour?

**The cloth.** $2\pi Rh$ with $h=0.8\,(1-\cos50°)=0.286$ m: $1.44$ m².

**The rain.** The field is vertical, $\mathbf F=(0,0,-1)$ in suitable units. With the surface written as a graph $\mathbf F\cdot(-f_x,-f_y,1)=-1$: the flux is the area of the base, a disc of radius $0.8\sin50°=0.613$ m, that is $1.18$ m².

**The answer.** The rain follows the shadow: $5.9$ litres. A more rounded shape costs cloth and gives the same shelter.
:::

::: esempio Area of a paraboloid
Find the area of $z=\tfrac{x^2+y^2}2$ with $x^2+y^2\le1$.

**The factor.** $f_x=x$, $f_y=y$: $\sqrt{1+x^2+y^2}=\sqrt{1+r^2}$.

**In polar coordinates.** $2\pi\int_0^1\sqrt{1+r^2}\,r\,dr=\tfrac{2\pi}3\left(2^{3/2}-1\right)=3.83$.
:::

::: esempio Flux of a radial field
The field $\mathbf F=\dfrac{\mathbf r}{|\mathbf r|^3}$ points outwards and weakens with the square of the distance. How much flux crosses a sphere of radius $R$ centred at the origin?

**On the sphere.** $\mathbf F$ is perpendicular to the surface and equals $\tfrac1{R^2}$ everywhere.

**The flux.** $\tfrac1{R^2}\cdot4\pi R^2=4\pi$, the same for every radius: the light thins out, the sphere grows, and the total remains.
:::

The program asks for the same flux through a cube of side two around the light bulb, where the field changes from point to point in both strength and direction.

```python From the sphere to the cube
from math import pi

def face(n):
    """Flux through the face z = 1, where the normal is (0, 0, 1)."""
    h = 2 / n
    c = [-1 + (k + 0.5) * h for k in range(n)]
    return sum(h * h / (x * x + y * y + 1) ** 1.5 for x in c for y in c)

for n in (2, 4, 8, 16, 32):
    print(f"{n * n:5} cells per face   flux {6 * face(n):.5f}")
print(f"4π = {4 * pi:.5f}")
>>> uscita
    4 cells per face   flux 13.06395
   16 cells per face   flux 12.75821
   64 cells per face   flux 12.61449
  256 cells per face   flux 12.57840
 1024 cells per face   flux 12.56938
4π = 12.56637
```

The cube too gives $4\pi$. The flux of this field seems to depend only on what lies inside the surface: it is a foretaste of a theorem of the next two lessons.

## Common mistakes {#errori}

::: errore Omission of the area factor
$\int_0^\pi\int_0^{2\pi}d\varphi\,d\theta=2\pi^2$ is the area of the rectangle of the parameters. The area of the sphere needs $\sin\theta$, and equals $4\pi$.
:::

::: errore Order of the factors in the cross product
$\mathbf r_v\times\mathbf r_u=-\mathbf r_u\times\mathbf r_v$: the flux changes sign. For the area it makes no difference, for the flux the chosen direction must be stated.
:::

::: errore Flux as a product of intensity and area
It holds when the field is perpendicular to the surface and uniform. A wind of $10$ m/s blowing along a sail crosses it with zero flux.
:::

## Exercises {#esercizi}

::: esercizio Normal vector and area factor [base]
For $z=x^2+y^2$ find the normal vector and the area factor at $(1,1,2)$.
>>> soluzione
**The normal.** $(-f_x,-f_y,1)=(-2,-2,1)$.
---
**The factor.** $\sqrt{4+4+1}=3$: there one square centimetre of plan corresponds to three of surface.
:::

::: esercizio Area of a pitched roof [base]
A flat roof follows $z=8-\tfrac34x$ above a plan of $8\times10$ metres. How many square metres of tiles are needed?
>>> soluzione
**The factor.** $\sqrt{1+\tfrac9{16}}=\tfrac54$.
---
**The area.** $80\cdot\tfrac54=100$ m². On a plane the factor is constant, the inverse of the cosine of the slope.
:::

::: esercizio Lateral surface of the cone [medio]
Parametrise the cone $z=\sqrt{x^2+y^2}\cdot\tfrac hR$, with $r\le R$, and recover the formula $A=\pi R\sqrt{R^2+h^2}$.
>>> soluzione
**The vectors.** $\mathbf r=(r\cos\theta,r\sin\theta,\tfrac{h}Rr)$. $\mathbf r_r=(\cos\theta,\sin\theta,\tfrac hR)$ has length $\sqrt{1+\tfrac{h^2}{R^2}}$; $\mathbf r_\theta$ has length $r$ and is perpendicular to the first.
---
**The area.** $2\pi\cdot\tfrac{R^2}2\sqrt{1+\tfrac{h^2}{R^2}}=\pi R\sqrt{R^2+h^2}$.
---
**By hand.** Cutting the cone and laying it flat we get a wedge of radius $\sqrt{R^2+h^2}$: the cone can be flattened without tearing, the sphere cannot.
:::

::: esercizio Volume from the flux of a field [medio]
Calculate the outward flux of $\mathbf F=(0,0,z)$ through the sphere of radius $1$. Which number do you recognise?
>>> soluzione
**The integrand.** On the sphere the normal is $\mathbf r$, hence $\mathbf F\cdot\mathbf n=z^2=\cos^2\theta$.
---
**The integral.** $2\pi\int_0^\pi\cos^2\theta\sin\theta\,d\theta=2\pi\cdot\tfrac23=\tfrac{4\pi}3$.
---
**The volume of the ball.** It is a coincidence with a reason: we shall see it with the divergence theorem.
:::

::: esercizio Uniform flux through a graph [avanzato]
An awning has the shape of the graph $z=f(x,y)$ above a disc $D$, with its rim at height zero. The wind slants the rain: $\mathbf F=(a,0,-1)$. Show that the water collected still depends only on the area of $D$.
>>> soluzione
**The flux.** $\iint_D(a,0,-1)\cdot(-f_x,-f_y,1)\,dA=-a\iint_Df_x\,dA-|D|$.
---
**The first term.** Integrating first in $x$ we get the difference of $f$ between two points of the rim: zero, because the rim is all at the same height.
---
**The meaning.** The rim counts, the shape of the awning makes no difference. If a drop crosses the disc, it has crossed the awning first.
:::

## Did you get it? {#domande}

::: domanda Modulus of the cross product
$|\mathbf r_u\times\mathbf r_v|=0.5$ at a point. It means that there:
( ) The surface is tilted by $30°$. | The factor alone does not determine a tilt.
(x) A small square of the parameters arrives with half its area. | It is the ratio of the areas.
( ) The surface has area $0.5$. | The total area is the integral of this factor.
:::

::: domanda Flux and orientation of the surface
A window of $2$ m² is hit by a uniform wind of $3$ m/s forming an angle of $60°$ with its normal. The flux is:
( ) $6$ m³/s | It holds if the wind arrives perpendicular to the pane.
(x) $3$ m³/s | What counts is the component along the normal: $6\cos60°$.
( ) $5.2$ m³/s | It uses the sine, that is the part of the wind sliding along the pane.
:::

::: domanda Area of caps of the same sphere
From a sphere of radius $10$ we cut a cap $2$ high and an equatorial band $2$ high. Their areas:
( ) The band has more. | It is longer, and in exchange it is steeper, hence narrower.
( ) The cap has more. | It is more tilted, and in exchange its circle is small.
(x) They are equal. | $2\pi Rh=40\pi$ for both.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A surface is a sheet of parameters carried into space; $\mathbf r_u\times\mathbf r_v$ gives the direction and area of every piece.
- The area is the integral of the length of that vector.
- The flux adds up the part of the field perpendicular to the surface, with a sign.
- A flat map of the sphere always distorts something.
:::

**Before this lesson**: [Parametric curves and curvature](unit:curve-superfici-e-campi-1), [Change of variables](unit:integrali-multipli-3).

**After this lesson**: [Work and conservative fields](unit:curve-superfici-e-campi-3).

**Further reading**: M. do Carmo, *Differential Geometry of Curves and Surfaces*, chapter 2; H. M. Schey, *Div, Grad, Curl, and All That*.
