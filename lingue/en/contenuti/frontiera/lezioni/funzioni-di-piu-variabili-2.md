---
unit: funzioni-di-piu-variabili-2
titolo: Differentiability and the tangent plane
sottotitolo: When partial derivatives are enough to describe a function from close up
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Error on a cylindrical volume
A cylindrical tank has radius $5$ metres and height $10$. The radius is measured with an error of up to $5$ centimetres, the height with one of up to $10$. How wrong can the volume be? For one variable the answer is the tangent line. With two we need a plane, and before using it we must know when a surface has one.
:::

In the previous lesson a function had both partial derivatives at a point and was discontinuous right there. The partials look only along two roads; a surface can be approached by infinitely many others. To be able to say “from close up it is a plane” a stronger request is needed, called differentiability. Fortunately almost all the functions we meet satisfy it, and recognising it is easy.

## The idea in words {#idea}

::: idea Magnifying until the surface flattens
Magnify a surface around a point. If with magnification it becomes indistinguishable from a plane, whatever the direction from which we look, the function is **differentiable**. If an edge, a tip or a fold remains, no magnification will flatten it.
:::

The tiles of a floor are flat and the Earth is curved: nobody notices, because over a metre the deviation is about a thousandth of the thickness of a hair. The tangent plane is the tile. The two partial derivatives fix its inclination: one towards the east, one towards the north, and a plane is determined by these two.

The tip of a cone is an exception. $\sqrt{x^2+y^2}$ near the origin is a cone however much we magnify it, and no plane resembles it. Here the partials are missing. In other cases the partials are there and the plane they describe is wrong: it is the most insidious situation.

The analogy of the tile has two limits.

- A tile has a size. The tangent plane is better the closer we get, and the right question is how fast it improves.
- A floor is laid almost level. The tangent plane can be very steep, and we always measure it vertically, on the height.

## The guided experiment {#esperimento}

::: previsione Order of the tangent-plane error
For a smooth surface the tangent plane at distance $0.1$ from the point is wrong by $0.02$. At distance $0.01$ it is wrong by about:
( ) $0.002$
(x) $0.0002$
( ) $0.01$
>>> esito
The first term left out is of second degree: the distance is divided by $10$ and the error by $100$. If it were divided only by $10$ the plane would be the wrong one, or the surface would have a tip.
:::

::: laboratorio livelli
{"vista":"gradiente","f":"sqrt(x^2+y^2)","x":[-3,3],"x0":1,"y0":0.8,"angolo":40,"scelte":[{"nome":"cone","f":"sqrt(x^2+y^2)","x":[-3,3],"x0":1,"y0":0.8,"angolo":40},{"nome":"dome","f":"sqrt(16-x^2-y^2)","x":[-3,3],"x0":1,"y0":0.8,"angolo":40},{"nome":"x²y/(x² + y²)","f":"x^2*y/(x^2+y^2)","x":[-3,3],"x0":1,"y0":0.8,"angolo":40}]}
---
In the profile the green line has the slope predicted by the gradient. Bring the point close to the origin in the three cases and turn the direction: does the line still accompany the curve? For the cone, how long does the gradient remain near the tip?
:::

On the dome the line and the curve always touch well. On the cone the gradient has length $1$ at every point, even a millimetre from the tip, and at the origin its direction is undecided. In the third function the level curves all arrive at the origin from different angles: there the drawing stays the same at every magnification.

## The formalism {#formalismo}

::: definizione Limit and continuity in two variables
$f(x,y)\to L$ for $(x,y)\to(a,b)$ if for every $\varepsilon>0$ there is a disc of radius $\delta$ around $(a,b)$ in which, centre excluded, $|f-L|<\varepsilon$. The function is continuous at $(a,b)$ if $L=f(a,b)$.
:::

The disc contains all the roads, straight and curved. To **deny** a limit two roads with different values are enough. To **prove** it the roads are too many, and we bound: with $x=r\cos\theta$, $y=r\sin\theta$ we look for a ceiling depending only on $r$ and tending to zero.

::: definizione Differentiability
$f$ is **differentiable** at $(a,b)$ if the partials exist and

$$f(a+h,b+k)=f(a,b)+f_x\,h+f_y\,k+o\left(\sqrt{h^2+k^2}\right).$$

The part $f_xh+f_yk$ is called the **differential**.
:::

::: lettura Two lines that make a plane
{"w":412,"h":262,"items":[{"t":"poly","pts":[[154.0,89.0],[159.6,85.6],[165.1,82.4],[170.7,79.6],[176.2,77.0],[181.8,74.7],[187.3,72.6],[192.8,70.8],[198.4,69.3],[203.9,68.0],[209.5,67.0],[215.1,66.3],[220.6,65.8],[226.2,65.6],[231.7,65.7],[237.2,66.0],[242.8,66.6],[248.3,67.5],[253.9,68.6],[259.4,70.0],[265.0,71.7],[270.6,73.6],[276.1,75.8],[281.6,78.3],[287.2,81.0],[292.8,84.0],[298.3,87.3],[303.9,90.8],[309.4,94.6],[314.9,98.7],[320.5,103.0],[326.1,107.6],[331.6,112.5],[337.1,117.6],[342.7,123.0],[348.2,128.7],[353.8,134.6],[359.4,140.8],[364.9,147.2],[370.4,154.0],[376.0,161.0]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[154.0,89.0],[150.6,87.0],[147.1,85.2],[143.7,83.7],[140.2,82.4],[136.8,81.3],[133.3,80.4],[129.8,79.7],[126.4,79.3],[123.0,79.0],[119.5,79.0],[116.0,79.2],[112.6,79.6],[109.1,80.2],[105.7,81.1],[102.2,82.1],[98.8,83.4],[95.3,84.9],[91.9,86.6],[88.5,88.5],[85.0,90.7],[81.5,93.0],[78.1,95.6],[74.7,98.4],[71.2,101.4],[67.8,104.6],[64.3,108.1],[60.9,111.7],[57.4,115.6],[54.0,119.7],[50.5,124.0],[47.0,128.5],[43.6,133.3],[40.1,138.2],[36.7,143.4],[33.2,148.8],[29.8,154.4],[26.4,160.2],[22.9,166.2],[19.5,172.5],[16.0,179.0]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[131.0,79.9],[136.6,76.5],[142.1,73.4],[147.7,70.5],[153.2,67.9],[158.8,65.6],[164.3,63.5],[169.8,61.8],[175.4,60.2],[180.9,59.0],[186.5,58.0],[192.1,57.2],[197.6,56.8],[203.2,56.6],[208.7,56.6],[214.2,57.0],[219.8,57.6],[225.3,58.4],[230.9,59.6],[236.4,61.0],[242.0,62.6],[247.6,64.6],[253.1,66.8],[258.6,69.2],[264.2,72.0],[269.8,75.0],[275.3,78.2],[280.9,81.8],[286.4,85.6],[291.9,89.6],[297.5,94.0],[303.1,98.6],[308.6,103.4],[314.1,108.6],[319.7,113.9],[325.2,119.6],[330.8,125.5],[336.4,131.7],[341.9,138.2],[347.4,144.9],[353.0,151.9]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[191.0,71.4],[187.6,69.4],[184.1,67.6],[180.7,66.1],[177.2,64.8],[173.8,63.7],[170.3,62.8],[166.8,62.1],[163.4,61.7],[159.9,61.4],[156.5,61.4],[153.1,61.6],[149.6,62.0],[146.2,62.6],[142.7,63.5],[139.2,64.5],[135.8,65.8],[132.3,67.3],[128.9,69.0],[125.5,70.9],[122.0,73.1],[118.5,75.4],[115.1,78.0],[111.7,80.8],[108.2,83.8],[104.8,87.0],[101.3,90.5],[97.9,94.1],[94.4,98.0],[91.0,102.1],[87.5,106.4],[84.0,110.9],[80.6,115.7],[77.2,120.6],[73.7,125.8],[70.2,131.2],[66.8,136.8],[63.4,142.6],[59.9,148.6],[56.5,154.9],[53.0,161.4]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[108.0,80.5],[113.6,77.1],[119.1,74.0],[124.7,71.1],[130.2,68.5],[135.8,66.2],[141.3,64.1],[146.8,62.3],[152.4,60.8],[157.9,59.5],[163.5,58.5],[169.1,57.8],[174.6,57.3],[180.2,57.1],[185.7,57.2],[191.2,57.5],[196.8,58.1],[202.3,59.0],[207.9,60.1],[213.4,61.5],[219.0,63.2],[224.6,65.1],[230.1,67.3],[235.7,69.8],[241.2,72.5],[246.8,75.5],[252.3,78.8],[257.9,82.3],[263.4,86.1],[268.9,90.2],[274.5,94.5],[280.1,99.1],[285.6,104.0],[291.1,109.1],[296.7,114.5],[302.2,120.2],[307.8,126.1],[313.4,132.3],[318.9,138.8],[324.4,145.5],[330.0,152.5]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[228.0,65.6],[224.6,63.6],[221.1,61.9],[217.7,60.3],[214.2,59.0],[210.8,57.9],[207.3,57.0],[203.8,56.4],[200.4,55.9],[196.9,55.7],[193.5,55.6],[190.1,55.8],[186.6,56.2],[183.2,56.9],[179.7,57.7],[176.2,58.8],[172.8,60.1],[169.3,61.5],[165.9,63.3],[162.4,65.2],[159.0,67.3],[155.6,69.7],[152.1,72.3],[148.7,75.0],[145.2,78.1],[141.8,81.3],[138.3,84.7],[134.8,88.4],[131.4,92.2],[128.0,96.3],[124.5,100.6],[121.0,105.2],[117.6,109.9],[114.2,114.9],[110.7,120.0],[107.2,125.4],[103.8,131.0],[100.3,136.8],[96.9,142.9],[93.5,149.1],[90.0,155.6]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[85.0,90.7],[90.6,87.3],[96.1,84.2],[101.7,81.3],[107.2,78.7],[112.8,76.4],[118.3,74.3],[123.8,72.5],[129.4,71.0],[134.9,69.7],[140.5,68.7],[146.1,68.0],[151.6,67.5],[157.2,67.3],[162.7,67.4],[168.2,67.7],[173.8,68.3],[179.3,69.2],[184.9,70.3],[190.4,71.7],[196.0,73.4],[201.6,75.3],[207.1,77.5],[212.7,80.0],[218.2,82.7],[223.8,85.7],[229.3,89.0],[234.8,92.5],[240.4,96.3],[245.9,100.4],[251.5,104.7],[257.1,109.3],[262.6,114.2],[268.1,119.3],[273.7,124.7],[279.2,130.4],[284.8,136.3],[290.4,142.5],[295.9,149.0],[301.4,155.7],[307.0,162.7]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[265.0,71.7],[261.6,69.7],[258.1,68.0],[254.7,66.4],[251.2,65.1],[247.8,64.0],[244.3,63.1],[240.8,62.4],[237.4,62.0],[233.9,61.7],[230.5,61.7],[227.1,61.9],[223.6,62.3],[220.2,63.0],[216.7,63.8],[213.2,64.9],[209.8,66.1],[206.3,67.6],[202.9,69.3],[199.4,71.3],[196.0,73.4],[192.6,75.8],[189.1,78.3],[185.7,81.1],[182.2,84.1],[178.8,87.4],[175.3,90.8],[171.8,94.5],[168.4,98.3],[164.9,102.4],[161.5,106.7],[158.1,111.2],[154.6,116.0],[151.2,120.9],[147.7,126.1],[144.2,131.5],[140.8,137.1],[137.3,142.9],[133.9,149.0],[130.4,155.2],[127.0,161.7]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[62.0,110.5],[67.6,107.1],[73.1,104.0],[78.7,101.1],[84.2,98.5],[89.8,96.2],[95.3,94.1],[100.8,92.3],[106.4,90.8],[111.9,89.5],[117.5,88.5],[123.1,87.8],[128.6,87.3],[134.2,87.1],[139.7,87.2],[145.2,87.5],[150.8,88.1],[156.3,89.0],[161.9,90.1],[167.4,91.5],[173.0,93.2],[178.6,95.1],[184.1,97.3],[189.7,99.8],[195.2,102.5],[200.8,105.5],[206.3,108.8],[211.8,112.3],[217.4,116.1],[222.9,120.2],[228.5,124.5],[234.1,129.1],[239.6,134.0],[245.1,139.1],[250.7,144.5],[256.2,150.2],[261.8,156.1],[267.4,162.3],[272.9,168.8],[278.4,175.5],[284.0,182.5]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[302.0,89.6],[298.6,87.6],[295.1,85.9],[291.6,84.3],[288.2,83.0],[284.8,81.9],[281.3,81.0],[277.9,80.4],[274.4,79.9],[270.9,79.7],[267.5,79.6],[264.1,79.8],[260.6,80.2],[257.1,80.9],[253.7,81.7],[250.2,82.8],[246.8,84.1],[243.3,85.5],[239.9,87.3],[236.4,89.2],[233.0,91.3],[229.6,93.7],[226.1,96.3],[222.7,99.0],[219.2,102.1],[215.8,105.3],[212.3,108.7],[208.8,112.4],[205.4,116.2],[201.9,120.3],[198.5,124.6],[195.1,129.2],[191.6,133.9],[188.2,138.9],[184.7,144.0],[181.2,149.4],[177.8,155.0],[174.3,160.8],[170.9,166.9],[167.4,173.1],[164.0,179.6]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[39.0,139.9],[44.6,136.5],[50.1,133.4],[55.7,130.5],[61.2,127.9],[66.8,125.6],[72.3,123.5],[77.8,121.8],[83.4,120.2],[88.9,119.0],[94.5,118.0],[100.1,117.2],[105.6,116.8],[111.2,116.6],[116.7,116.6],[122.2,117.0],[127.8,117.6],[133.3,118.4],[138.9,119.6],[144.4,121.0],[150.0,122.6],[155.6,124.6],[161.1,126.8],[166.7,129.2],[172.2,132.0],[177.8,135.0],[183.3,138.2],[188.8,141.8],[194.4,145.6],[199.9,149.6],[205.5,154.0],[211.1,158.6],[216.6,163.4],[222.1,168.6],[227.7,173.9],[233.2,179.6],[238.8,185.5],[244.4,191.7],[249.9,198.2],[255.4,204.9],[261.0,211.9]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[339.0,119.4],[335.6,117.4],[332.1,115.6],[328.6,114.1],[325.2,112.8],[321.8,111.7],[318.3,110.8],[314.9,110.1],[311.4,109.7],[307.9,109.4],[304.5,109.4],[301.1,109.6],[297.6,110.0],[294.1,110.6],[290.7,111.5],[287.2,112.5],[283.8,113.8],[280.4,115.3],[276.9,117.0],[273.4,118.9],[270.0,121.1],[266.6,123.4],[263.1,126.0],[259.6,128.8],[256.2,131.8],[252.8,135.0],[249.3,138.5],[245.8,142.1],[242.4,146.0],[238.9,150.1],[235.5,154.4],[232.1,158.9],[228.6,163.7],[225.2,168.6],[221.7,173.8],[218.2,179.2],[214.8,184.8],[211.3,190.6],[207.9,196.6],[204.4,202.9],[201.0,209.4]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[16.0,179.0],[21.6,175.6],[27.1,172.4],[32.7,169.6],[38.2,167.0],[43.8,164.7],[49.3,162.6],[54.8,160.8],[60.4,159.3],[65.9,158.0],[71.5,157.0],[77.1,156.3],[82.6,155.8],[88.2,155.6],[93.7,155.7],[99.2,156.0],[104.8,156.6],[110.3,157.5],[115.9,158.6],[121.4,160.0],[127.0,161.7],[132.6,163.6],[138.1,165.8],[143.7,168.3],[149.2,171.0],[154.8,174.0],[160.3,177.3],[165.8,180.8],[171.4,184.6],[176.9,188.7],[182.5,193.0],[188.1,197.6],[193.6,202.5],[199.1,207.6],[204.7,213.0],[210.2,218.7],[215.8,224.6],[221.4,230.8],[226.9,237.2],[232.4,244.0],[238.0,251.0]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[376.0,161.0],[372.6,159.0],[369.1,157.2],[365.6,155.7],[362.2,154.4],[358.8,153.3],[355.3,152.4],[351.9,151.7],[348.4,151.3],[344.9,151.0],[341.5,151.0],[338.1,151.2],[334.6,151.6],[331.1,152.2],[327.7,153.1],[324.2,154.1],[320.8,155.4],[317.4,156.9],[313.9,158.6],[310.4,160.5],[307.0,162.7],[303.6,165.0],[300.1,167.6],[296.6,170.4],[293.2,173.4],[289.8,176.6],[286.3,180.1],[282.9,183.7],[279.4,187.6],[275.9,191.7],[272.5,196.0],[269.1,200.5],[265.6,205.3],[262.1,210.2],[258.7,215.4],[255.2,220.8],[251.8,226.4],[248.3,232.2],[244.9,238.2],[241.4,244.5],[238.0,251.0]],"c":"muted","w":1.3,"parte":"z"},{"t":"poly","pts":[[64.3,108.1],[69.9,104.7],[75.4,101.6],[81.0,98.7],[86.5,96.1],[92.0,93.8],[97.6,91.7],[103.1,89.9],[108.7,88.4],[114.2,87.1],[119.8,86.1],[125.4,85.4],[130.9,84.9],[136.5,84.7],[142.0,84.8],[147.6,85.1],[153.1,85.7],[158.7,86.6],[164.2,87.7],[169.8,89.1],[175.3,90.8],[180.9,92.7],[186.4,94.9],[192.0,97.4],[197.5,100.1],[203.1,103.1],[208.6,106.4],[214.2,109.9],[219.7,113.7],[225.2,117.8],[230.8,122.1],[236.4,126.7],[241.9,131.6],[247.4,136.7],[253.0,142.1],[258.6,147.8],[264.1,153.7],[269.7,159.9],[275.2,166.4],[280.8,173.1],[286.3,180.1]],"c":"force","w":3,"parte":"x"},{"t":"poly","pts":[[305.7,92.1],[302.2,90.1],[298.8,88.3],[295.3,86.8],[291.9,85.5],[288.4,84.4],[285.0,83.5],[281.6,82.8],[278.1,82.3],[274.6,82.1],[271.2,82.1],[267.8,82.3],[264.3,82.7],[260.8,83.3],[257.4,84.2],[253.9,85.2],[250.5,86.5],[247.0,88.0],[243.6,89.7],[240.1,91.6],[236.7,93.8],[233.2,96.1],[229.8,98.7],[226.3,101.5],[222.9,104.5],[219.4,107.7],[216.0,111.2],[212.5,114.8],[209.1,118.7],[205.6,122.8],[202.2,127.1],[198.8,131.6],[195.3,136.3],[191.8,141.3],[188.4,146.5],[184.9,151.9],[181.5,157.5],[178.0,163.3],[174.6,169.3],[171.1,175.6],[167.7,182.1]],"c":"force2","w":3,"parte":"y"},{"t":"poly","pts":[[189.4,18.7],[330.0,113.8],[242.6,203.7],[102.0,108.6]],"close":true,"c":"force3","w":2.6,"parte":"p"},{"t":"line","p":[145.7,63.6,286.3,158.7],"c":"force","w":2,"dash":true,"parte":"x"},{"t":"line","p":[259.7,66.2,172.3,156.1],"c":"force2","w":2,"dash":true,"parte":"y"},{"t":"circle","p":[216.0,111.2,6],"c":"accent"},{"t":"text","p":[356,92],"s":"plane","c":"force3","size":16,"parte":"p"},{"t":"text","p":[310,198],"s":"f","sub":"x","c":"force","size":19,"parte":"x"},{"t":"text","p":[146,200],"s":"f","sub":"y","c":"force2","size":19,"parte":"y"}]}
---
$$\parte{p}{z}=f(a,b)+\parte{x}{f_x}\,(x-a)+\parte{y}{f_y}\,(y-b)$$

[x] $f_x$ : the slope of the section with $y$ fixed
[y] $f_y$ : the slope of the section with $x$ fixed
[p] $z$ : the plane containing both tangents
[z] $f(x,y)$ : the surface, which from close up merges with the plane
:::

::: legge Sufficient condition for differentiability
If $f_x$ and $f_y$ exist near $(a,b)$ and are continuous there, $f$ is differentiable at $(a,b)$. A differentiable function is continuous, and $D_{\mathbf u}f=\nabla f\cdot\mathbf u$ holds in every direction.
:::

Polynomials, exponentials, sines, and everything obtained by composing them away from zero denominators and roots of zero, have continuous partials: the criterion settles almost every case at a glance. The arrows of the implications go in one direction only.

| If this holds | Then this holds | The converse fails for |
|---|---|---|
| continuous partials | differentiable | $x^2\sin\tfrac1x$, extended to two variables |
| differentiable | continuous | $\sqrt{x^2+y^2}$ at the origin |
| differentiable | slopes in every direction | $\tfrac{x^2y}{x^2+y^2}$ at the origin |

The differential is the tool of estimates. For small changes $\Delta f\approx f_x\,\Delta x+f_y\,\Delta y$: every variable contributes on its own, and the contributions add up. The error of the approximation is of second order.

::: approfondimento Jacobian matrix
A function sending the plane into the plane, $(x,y)\mapsto(u,v)$, has four partial derivatives, which sit in a matrix: the **Jacobian**. From very close the transformation resembles that matrix, and everything we know about linear maps becomes useful for curved ones: the determinant says by how much areas expand, the eigenvalues whether a fixed point attracts or repels. Geographical maps are an ancient example. Mercator's, from 1569, stretches the regions far from the equator, and at every point its Jacobian is a multiple of a rotation: small shapes and the angles of the compass are preserved, areas are not. Gauss proved in 1827 that a map without any distortion is impossible, because the curvature of the sphere can be measured while staying on the surface, and a sheet has none.
:::

## The proofs {#dimostrazione}

**Continuous partials give the tangent plane.** We go from $(a,b)$ to $(a+h,b+k)$ with two steps parallel to the axes:

$$f(a+h,b+k)-f(a,b)=\big[f(a+h,b+k)-f(a,b+k)\big]+\big[f(a,b+k)-f(a,b)\big].$$

To each bracket we apply the mean value theorem for one variable: the first is $f_x(\xi,b+k)\,h$, the second $f_y(a,\eta)\,k$, with $\xi$ between $a$ and $a+h$ and $\eta$ between $b$ and $b+k$. For $(h,k)\to0$ the two points tend to $(a,b)$, and by continuity $f_x(\xi,b+k)=f_x(a,b)+o(1)$, $f_y(a,\eta)=f_y(a,b)+o(1)$. The deviation from the plane is therefore $o(1)\,h+o(1)\,k=o\left(\sqrt{h^2+k^2}\right)$. $\square$

## Worked examples {#esempi}

::: esempio Differential of the volume of a cylinder
$V=\pi r^2h$ with $r=5$, $h=10$, errors $\Delta r=0.05$ and $\Delta h=0.1$.

**The partials.** $V_r=2\pi rh=314$, $V_h=\pi r^2=78.5$.

**The error.** $\Delta V\approx314\cdot0.05+78.5\cdot0.1=15.7+7.9=23.6$ cubic metres, on a volume of $785$: $3\%$.

**Where to invest.** The radius weighs twice as much, although it is measured better. In relative terms $\tfrac{\Delta V}V\approx2\tfrac{\Delta r}r+\tfrac{\Delta h}h=2\%+1\%$: the exponent becomes a multiplier.
:::

::: esempio Estimate of a root by the differential
Estimate $\sqrt{3.02^2+3.97^2}$ without a calculator.

**The convenient point.** $f=\sqrt{x^2+y^2}$ at $(3,4)$ is $5$; $f_x=\tfrac x f=0.6$, $f_y=\tfrac y f=0.8$.

**The differential.** $0.6\cdot0.02+0.8\cdot(-0.03)=-0.012$.

**The estimate.** $4.988$. The true value is $4.98812$, a difference of one ten-thousandth.
:::

::: esempio Existence of limits in two variables
Study at $(0,0)$ the functions $f=\tfrac{x^2y}{x^4+y^2}$ and $g=\tfrac{x^2y}{x^2+y^2}$.

**The first, along lines.** With $y=mx$ we have $\tfrac{mx}{x^2+m^2}\to0$: every line gives zero.

**The first, along a parabola.** With $y=x^2$ it is $\tfrac12$. Two roads, two values: the limit does not exist, although all the lines agree.

**The second.** In polar coordinates $g=r\cos^2\theta\sin\theta$, hence $|g|\le r$. The ceiling depends only on $r$ and tends to zero: the limit is $0$.
:::

The program measures the deviation from the tangent plane, divided by the distance, in three cases. If the ratio tends to zero the function is differentiable.

```python An exam for the tangent plane
from math import cos, exp, hypot, pi, sin

cases = {
    "e^x cos y": (lambda x, y: exp(x) * cos(y), 1, 0),
    "cone": (lambda x, y: hypot(x, y), 0, 0),
    "x²y/(x²+y²)": (lambda x, y: x * x * y / (x * x + y * y) if x or y else 0, 0, 0),
}
print("distance     0.1     0.01    0.001")
for name, (f, fx, fy) in cases.items():
    row = []
    for r in (0.1, 0.01, 0.001):
        errors = []
        for k in range(360):
            h, l = r * cos(k * pi / 180), r * sin(k * pi / 180)
            errors.append(abs(f(h, l) - f(0, 0) - fx * h - fy * l) / r)
        row.append(max(errors))
    print(f"{name:12}", *[f"{v:7.4f}" for v in row])
>>> uscita
distance     0.1     0.01    0.001
e^x cos y     0.0517  0.0050  0.0005
cone          1.0000  1.0000  1.0000
x²y/(x²+y²)   0.3849  0.3849  0.3849
```

The first passes the exam. The cone does not, with any plane. The third is the most instructive: it has both partials equal to zero, it is continuous, and the horizontal plane they indicate is always wrong by the same fraction.

## Common mistakes {#errori}

::: errore Continuity inferred from the partial derivatives
In one variable differentiable implies continuous. In two the partials may exist and the function jump: differentiability is needed, or continuous partials.
:::

::: errore Limit checked along lines only
$\tfrac{x^2y}{x^4+y^2}$ gives zero on every line and $\tfrac12$ on the parabola. Roads serve to refute; to confirm we need a bound.
:::

::: errore Tangent plane used far from the point
For the tank with an error of one metre on the radius the differential gives $314$ cubic metres, the exact calculation $346$. The second order grows with the square.
:::

## Exercises {#esercizi}

::: esercizio Equation of a tangent plane [base]
Find the tangent plane to $z=x^2+3xy$ at $(1,2)$ and use it to estimate $f(1.1;\,1.9)$.
>>> soluzione
**The plane.** $f=7$, $f_x=2x+3y=8$, $f_y=3x=3$: $z=7+8(x-1)+3(y-2)$.
---
**The estimate.** $7+0.8-0.3=7.5$. The exact value is $1.21+6.27=7.48$.
:::

::: esercizio Propagation of relative errors [base]
Resistance is measured as $R=\tfrac VI$, with $V$ uncertain by $2\%$ and $I$ by $3\%$. How large can the relative uncertainty on $R$ be?
>>> soluzione
**The differential.** $\Delta R\approx\tfrac{\Delta V}I-\tfrac{V\,\Delta I}{I^2}$.
---
**In relative terms.** Dividing by $R$: $\tfrac{\Delta R}R\approx\tfrac{\Delta V}V-\tfrac{\Delta I}I$. In the worst case the two errors have opposite signs and add up: $5\%$.
:::

::: esercizio Limits at the origin [medio]
Study for $(x,y)\to(0,0)$ the functions $\tfrac{x^2-y^2}{x^2+y^2}$ and $\tfrac{x^3+y^3}{x^2+y^2}$.
>>> soluzione
**The first.** Along the $x$ axis it is $1$, along the $y$ axis it is $-1$: there is no limit.
---
**The second.** In polar form it is $r(\cos^3\theta+\sin^3\theta)$, at most $2r$ in absolute value: it tends to $0$.
:::

::: esercizio Normal vector to a surface [medio]
The sphere $x^2+y^2+z^2=14$ passes through $(1,2,3)$. Find a perpendicular vector and the tangent plane at that point.
>>> soluzione
**The idea.** The sphere is a level surface of $F=x^2+y^2+z^2$, and the gradient is perpendicular to the levels.
---
**The normal.** $\nabla F=(2,4,6)$, parallel to the radius $(1,2,3)$.
---
**The plane.** $1(x-1)+2(y-2)+3(z-3)=0$, that is $x+2y+3z=14$.
:::

::: esercizio Directional derivatives without differentiability [avanzato]
For $g=\tfrac{x^2y}{x^2+y^2}$, $g(0,0)=0$, calculate the derivative in every direction at the origin and show that $g$ is not differentiable there.
>>> soluzione
**The directions.** Along $\mathbf u=(\cos\theta,\sin\theta)$: $g(t\mathbf u)=t\cos^2\theta\sin\theta$, hence $D_{\mathbf u}g=\cos^2\theta\sin\theta$. They all exist.
---
**The partials.** For $\theta=0$ and $\theta=\tfrac\pi2$ we get $0$: the gradient is zero.
---
**The contradiction.** If $g$ were differentiable, every directional derivative would be $\nabla g\cdot\mathbf u=0$. At $45°$ it is instead $\tfrac{\sqrt2}4\approx0.354$. The slopes exist and do not combine like those of a plane.
:::

## Did you get it? {#domande}

::: domanda Differentiability criterion
$f_x$ and $f_y$ are continuous in the whole plane. Then:
(x) $f$ is differentiable everywhere, and hence continuous too. | It is the recognition criterion.
( ) $f$ coincides with its tangent plane. | That holds only for first degree functions.
( ) $f$ is continuous, and for differentiability something more is needed. | Continuous partials are enough for both.
:::

::: domanda Refutation of a limit
We find two curves through the origin along which $f$ tends to $1$ and to $1.001$. We conclude that:
( ) The limit is about $1$. | A limit is a single number, and here there are two candidates.
(x) There is no limit. | Two roads with different values are enough, however close the values are.
( ) More roads are needed to decide. | To refute, two are enough.
:::

::: domanda Exponents and relative error
The period of a pendulum is $T=2\pi\sqrt{\tfrac\ell g}$. An error of $1\%$ on $\ell$ produces on $T$ an error of about:
( ) $1\%$ | That would hold for direct proportionality.
(x) $0.5\%$ | The exponent of $\ell$ is $\tfrac12$, and multiplies the relative error.
( ) $2\%$ | That is what happens in the opposite direction, from $T$ to $\ell$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Differentiable means that from close up the surface is a plane, with a deviation smaller than the distance.
- Continuous partials are enough; partials that merely exist are not.
- A limit in two variables concerns all roads together.
- The differential $f_x\,\Delta x+f_y\,\Delta y$ estimates errors and says which measurement counts more.
:::

**Before this lesson**: [Partial derivatives and gradient](unit:funzioni-di-piu-variabili-1).

**After this lesson**: [The chain rule and second derivatives](unit:funzioni-di-piu-variabili-3).

**Further reading**: J. H. Hubbard and B. B. Hubbard, *Vector Calculus, Linear Algebra, and Differential Forms*, chapter 1; T. M. Apostol, *Calculus*, volume 2.
