---
unit: funzioni-di-piu-variabili-1
titolo: Partial derivatives and gradient
sottotitolo: A quantity that depends on two others, its level curves, the steepest climb
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Steepest slope from local measurements
You are on a slope and the fog hides everything beyond a metre. You want to reach the top. With a trial step towards the east you feel the ground rise by $30$ centimetres per metre, with one towards the north by $40$. In which direction should you go, and how steep is it? Are two trials alone enough to answer?
:::

The height of a terrain depends on two numbers, how far east and how far north we go. In the same way the temperature of a plate depends on the point, the cost of a product on hours and materials, the error of a neural network on millions of weights. A function of two variables can still be drawn, and what we learn by looking at it holds when the variables are a million. In this lesson we read it as a topographic map.

## The idea in words {#idea}

::: idea An arrow that sums up all the slopes
At a point of a smooth surface the slope is different in every direction. And yet two numbers are enough, the slope towards the east and the one towards the north, to obtain them all. Put together they form an arrow, the **gradient**: it points to the steepest climb, and is as long as that slope.
:::

The reason is that from very close a smooth surface looks flat, as the floor of a house looks flat although the Earth is curved. On an inclined plane the slope in any direction is a mixture of the two basic slopes. For the opening problem: $0.3$ towards the east and $0.4$ towards the north give an arrow of length $\sqrt{0.09+0.16}=0.5$, at an angle of $53°$ from the east. Going in that direction we climb half a metre per metre.

On a topographic map the **level curves** join the points at the same height. Walking along one of them we stay level. The steepest climb is perpendicular: it is the shortest way of reaching the next curve. Where the curves are close together the gradient is long.

The analogy of the mountain has two limits.

- The gradient is a local indication. Following it we reach a summit, which may be a small hill far from the peak.
- An arrow of climb lives on the map, in the plane of the variables. The gradient says where to go with east and north; the height is the result.

## The guided experiment {#esperimento}

::: previsione Direction of zero derivative
At a point the gradient is $(3,4)$. In which of these directions does the height, for the moment, stay still?
( ) $(3,4)$
( ) $(1,0)$
(x) $(4,-3)$
( ) in none, because the gradient is different from zero
>>> esito
The slope along $(4,-3)$ is proportional to $3\cdot4+4\cdot(-3)=0$. It is the direction perpendicular to the gradient, that is the one of the level curve. There are always two, opposite, unless the gradient is zero.
:::

::: laboratorio livelli
{"vista":"gradiente","f":"x^2/2+y^2","x":[-3,3],"x0":1.5,"y0":1,"angolo":0,"scelte":[{"nome":"bowl","f":"x^2/2+y^2","x":[-3,3],"x0":1.5,"y0":1,"angolo":0},{"nome":"saddle","f":"x^2-y^2","x":[-3,3],"x0":1.5,"y0":1,"angolo":0},{"nome":"two peaks","f":"2*exp(-(x-1)^2-y^2)+3*exp(-(x+1)^2-y^2)","x":[-3,3],"x0":0.3,"y0":0.8,"angolo":0},{"nome":"inclined plane","f":"x+2*y","x":[-3,3],"x0":0,"y0":0,"angolo":0}]}
---
The blue arrow is the gradient, the orange one the direction you choose; below is the profile of the terrain in that direction. Turn the direction until the slope is greatest: where does it point? And when is it zero? Then touch other points of the map and look for those where the blue arrow disappears.
:::

The greatest slope occurs when the two arrows coincide, and equals the length of the gradient; at $90°$ it is zero, at $180°$ it is the steepest descent. The arrow disappears at the bottom of the bowl, at the centre of the saddle and on each of the two peaks. On the inclined plane it is the same everywhere.

## The formalism {#formalismo}

::: definizione Partial derivatives and gradient
The **partial derivative** of $f$ with respect to $x$ is the ordinary derivative keeping $y$ fixed:

$$\frac{\partial f}{\partial x}(x,y)=\lim_{h\to0}\frac{f(x+h,y)-f(x,y)}h.$$

It is also written $f_x$; $f_y$ is defined in a similar way. The **gradient** is the vector $\nabla f=(f_x,f_y)$.
:::

The calculation asks for no new rules. For $f=x^2y+3y$, differentiating in $x$ the $y$ is a constant: $f_x=2xy$. Differentiating in $y$ it is $x$ that stays still: $f_y=x^2+3$.

::: legge Directional derivative
For $f$ smooth and $\mathbf u$ of length $1$, the slope in the direction $\mathbf u$ is $D_{\mathbf u}f=\nabla f\cdot\mathbf u=|\nabla f|\cos\theta$, where $\theta$ is the angle between $\mathbf u$ and the gradient.
:::

::: lettura A map and its climb
{"w":412,"h":256,"items":[{"t":"poly","pts":[[172.9,142.7],[174.6,144.5],[179.5,148.3],[182.3,150.0],[186.2,151.8],[192.8,154.0],[199.4,155.3],[201.8,155.5],[206.0,155.7],[210.2,155.5],[212.6,155.3],[219.2,154.0],[225.8,151.8],[229.7,150.0],[232.5,148.3],[237.4,144.5],[239.1,142.7],[241.9,139.0],[244.3,133.5],[245.2,128.0],[244.3,122.5],[241.9,117.0],[239.1,113.3],[237.4,111.5],[232.5,107.7],[229.7,106.0],[225.8,104.2],[219.2,102.0],[212.6,100.7],[210.2,100.5],[206.0,100.3],[201.8,100.5],[199.4,100.7],[192.8,102.0],[186.2,104.2],[182.3,106.0],[179.5,107.7],[174.6,111.5],[172.9,113.3],[170.1,117.0],[167.7,122.5],[166.8,128.0],[167.7,133.5],[170.1,139.0],[172.9,142.7]],"c":"muted","w":1.7,"parte":"l"},{"t":"poly","pts":[[133.3,134.4],[134.3,139.0],[136.5,144.5],[139.6,150.0],[139.9,150.4],[143.9,155.5],[146.5,158.2],[149.5,161.0],[153.1,163.8],[156.9,166.5],[159.7,168.2],[166.3,171.6],[167.1,172.0],[172.9,174.2],[179.5,176.3],[184.1,177.5],[186.2,177.9],[192.8,179.0],[199.4,179.6],[206.0,179.8],[212.6,179.6],[219.2,179.0],[225.8,177.9],[227.9,177.5],[232.5,176.3],[239.1,174.2],[244.9,172.0],[245.7,171.6],[252.3,168.2],[255.1,166.5],[258.9,163.8],[262.5,161.0],[265.5,158.2],[268.1,155.5],[272.1,150.4],[272.4,150.0],[275.5,144.5],[277.7,139.0],[278.7,134.4],[278.9,133.5],[279.3,128.0],[278.9,122.5],[278.7,121.6],[277.7,117.0],[275.5,111.5],[272.4,106.0],[272.1,105.6],[268.1,100.5],[265.5,97.8],[262.5,95.0],[258.9,92.2],[255.1,89.5],[252.3,87.8],[245.7,84.4],[244.9,84.0],[239.1,81.8],[232.5,79.7],[227.9,78.5],[225.8,78.1],[219.2,77.0],[212.6,76.4],[206.0,76.2],[199.4,76.4],[192.8,77.0],[186.2,78.1],[184.1,78.5],[179.5,79.7],[172.9,81.8],[167.1,84.0],[166.3,84.4],[159.7,87.8],[156.9,89.5],[153.1,92.2],[149.5,95.0],[146.5,97.8],[143.9,100.5],[139.9,105.6],[139.6,106.0],[136.5,111.5],[134.3,117.0],[133.3,121.6],[133.1,122.5],[132.7,128.0],[133.1,133.5],[133.3,134.4]],"c":"muted","w":1.7,"parte":"l"},{"t":"poly","pts":[[67.1,146.5],[68.1,150.0],[70.1,155.5],[72.6,161.0],[73.7,163.2],[75.5,166.5],[79.0,172.0],[80.3,173.8],[83.2,177.5],[87.0,181.9],[87.9,183.0],[93.4,188.4],[93.6,188.6],[99.8,193.9],[100.2,194.3],[106.8,199.2],[107.1,199.4],[113.4,203.5],[115.8,204.9],[120.0,207.3],[126.0,210.4],[126.6,210.7],[133.3,213.7],[138.8,215.9],[139.9,216.3],[146.5,218.6],[153.1,220.7],[155.8,221.4],[159.7,222.4],[166.3,223.9],[172.9,225.2],[179.5,226.2],[185.6,226.9],[186.2,227.0],[192.8,227.5],[199.4,227.8],[206.0,227.9],[212.6,227.8],[219.2,227.5],[225.8,227.0],[226.4,226.9],[232.5,226.2],[239.1,225.2],[245.7,223.9],[252.3,222.4],[256.2,221.4],[258.9,220.7],[265.5,218.6],[272.1,216.3],[273.2,215.9],[278.7,213.7],[285.4,210.7],[286.0,210.4],[292.0,207.3],[296.2,204.9],[298.6,203.5],[304.9,199.4],[305.2,199.2],[311.8,194.3],[312.2,193.9],[318.4,188.6],[318.6,188.4],[324.1,183.0],[325.0,181.9],[328.8,177.5],[331.7,173.8],[333.0,172.0],[336.5,166.5],[338.3,163.2],[339.4,161.0],[341.9,155.5],[343.9,150.0],[344.9,146.5],[345.4,144.5],[346.5,139.0],[347.1,133.5],[347.3,128.0],[347.1,122.5],[346.5,117.0],[345.4,111.5],[344.9,109.5],[343.9,106.0],[341.9,100.5],[339.4,95.0],[338.3,92.8],[336.5,89.5],[333.0,84.0],[331.7,82.2],[328.8,78.5],[325.0,74.1],[324.1,73.0],[318.6,67.6],[318.4,67.4],[312.2,62.1],[311.8,61.7],[305.2,56.8],[304.9,56.6],[298.6,52.5],[296.2,51.1],[292.0,48.7],[286.0,45.6],[285.4,45.3],[278.7,42.3],[273.2,40.1],[272.1,39.7],[265.5,37.4],[258.9,35.3],[256.2,34.6],[252.3,33.6],[245.7,32.1],[239.1,30.8],[232.5,29.8],[226.4,29.1],[225.8,29.0],[219.2,28.5],[212.6,28.2],[206.0,28.1],[199.4,28.2],[192.8,28.5],[186.2,29.0],[185.6,29.1],[179.5,29.8],[172.9,30.8],[166.3,32.1],[159.7,33.6],[155.8,34.6],[153.1,35.3],[146.5,37.4],[139.9,39.7],[138.8,40.1],[133.3,42.3],[126.6,45.3],[126.0,45.6],[120.0,48.7],[115.8,51.1],[113.4,52.5],[107.1,56.6],[106.8,56.8],[100.2,61.7],[99.8,62.1],[93.6,67.4],[93.4,67.6],[87.9,73.0],[87.0,74.1],[83.2,78.5],[80.3,82.2],[79.0,84.0],[75.5,89.5],[73.7,92.8],[72.6,95.0],[70.1,100.5],[68.1,106.0],[67.1,109.5],[66.6,111.5],[65.5,117.0],[64.9,122.5],[64.7,128.0],[64.9,133.5],[65.5,139.0],[66.6,144.5],[67.1,146.5]],"c":"muted","w":1.7,"parte":"l"},{"t":"poly","pts":[[40.7,158.5],[41.6,161.0],[44.0,166.5],[46.8,172.0],[47.3,172.8],[50.1,177.5],[53.8,183.0],[53.9,183.1],[58.0,188.4],[60.5,191.4],[62.8,193.9],[67.1,198.4],[68.2,199.4],[73.7,204.5],[74.2,204.9],[80.3,209.9],[81.0,210.4],[87.0,214.7],[88.8,215.9],[93.6,219.0],[97.6,221.4],[100.2,222.9],[106.8,226.4],[107.8,226.9],[113.4,229.6],[119.9,232.4],[120.0,232.5],[126.6,235.0],[133.3,237.4],[135.0,237.9],[139.9,239.4],[146.5,241.3],[153.1,242.9],[155.3,243.4],[159.7,244.3],[166.3,245.5],[172.9,246.5],[179.5,247.4],[186.2,248.0],[192.8,248.5],[199.4,248.8],[206.0,248.9],[212.6,248.8],[219.2,248.5],[225.8,248.0],[232.5,247.4],[239.1,246.5],[245.7,245.5],[252.3,244.3],[256.7,243.4],[258.9,242.9],[265.5,241.3],[272.1,239.4],[277.0,237.9],[278.7,237.4],[285.4,235.0],[292.0,232.5],[292.1,232.4],[298.6,229.6],[304.2,226.9],[305.2,226.4],[311.8,222.9],[314.4,221.4],[318.4,219.0],[323.2,215.9],[325.0,214.7],[331.0,210.4],[331.7,209.9],[337.8,204.9],[338.3,204.5],[343.8,199.4],[344.9,198.4],[349.2,193.9],[351.5,191.4],[354.0,188.4],[358.1,183.1],[358.2,183.0],[361.9,177.5],[364.7,172.8],[365.2,172.0],[368.0,166.5],[370.4,161.0],[371.3,158.5],[372.4,155.5],[374.0,150.0],[375.3,144.5],[376.2,139.0],[376.7,133.5],[376.9,128.0],[376.7,122.5],[376.2,117.0],[375.3,111.5],[374.0,106.0],[372.4,100.5],[371.3,97.5],[370.4,95.0],[368.0,89.5],[365.2,84.0],[364.7,83.2],[361.9,78.5],[358.2,73.0],[358.1,72.9],[354.0,67.6],[351.5,64.6],[349.2,62.1],[344.9,57.6],[343.8,56.6],[338.3,51.5],[337.8,51.1],[331.7,46.1],[331.0,45.6],[325.0,41.3],[323.2,40.1],[318.4,37.0],[314.4,34.6],[311.8,33.1],[305.2,29.6],[304.2,29.1],[298.6,26.4],[292.1,23.6],[292.0,23.5],[285.4,21.0],[278.7,18.6],[277.0,18.1],[272.1,16.6],[265.5,14.7],[258.9,13.1],[256.7,12.6],[252.3,11.7],[245.7,10.5],[239.1,9.5],[232.5,8.6],[225.8,8.0],[219.2,7.5],[212.6,7.2],[206.0,7.1],[199.4,7.2],[192.8,7.5],[186.2,8.0],[179.5,8.6],[172.9,9.5],[166.3,10.5],[159.7,11.7],[155.3,12.6],[153.1,13.1],[146.5,14.7],[139.9,16.6],[135.0,18.1],[133.3,18.6],[126.6,21.0],[120.0,23.5],[119.9,23.6],[113.4,26.4],[107.8,29.1],[106.8,29.6],[100.2,33.1],[97.6,34.6],[93.6,37.0],[88.8,40.1],[87.0,41.3],[81.0,45.6],[80.3,46.1],[74.2,51.1],[73.7,51.5],[68.2,56.6],[67.1,57.6],[62.8,62.1],[60.5,64.6],[58.0,67.6],[53.9,72.9],[53.8,73.0],[50.1,78.5],[47.3,83.2],[46.8,84.0],[44.0,89.5],[41.6,95.0],[40.7,97.5],[39.6,100.5],[38.0,106.0],[36.7,111.5],[35.8,117.0],[35.3,122.5],[35.1,128.0],[35.3,133.5],[35.8,139.0],[36.7,144.5],[38.0,150.0],[39.6,155.5],[40.7,158.5]],"c":"muted","w":1.7,"parte":"l"},{"t":"poly","pts":[[93.6,140.7],[94.5,144.5],[96.5,150.0],[99.0,155.5],[100.2,157.7],[102.1,161.0],[106.0,166.5],[106.8,167.5],[110.6,172.0],[113.4,174.8],[116.2,177.5],[120.0,180.8],[122.8,183.0],[126.6,185.7],[130.8,188.4],[133.3,189.9],[139.9,193.6],[140.6,193.9],[146.5,196.6],[153.1,199.3],[153.4,199.4],[159.7,201.5],[166.3,203.5],[172.4,204.9],[172.9,205.1],[179.5,206.3],[186.2,207.3],[192.8,207.9],[199.4,208.4],[206.0,208.5],[212.6,208.4],[219.2,207.9],[225.8,207.3],[232.5,206.3],[239.1,205.1],[239.6,204.9],[245.7,203.5],[252.3,201.5],[258.6,199.4],[258.9,199.3],[265.5,196.6],[271.4,193.9],[272.1,193.6],[278.7,189.9],[281.2,188.4],[285.4,185.7],[289.2,183.0],[292.0,180.8],[295.8,177.5],[298.6,174.8],[301.4,172.0],[305.2,167.5],[306.0,166.5],[309.9,161.0],[311.8,157.7],[313.0,155.5],[315.5,150.0],[317.5,144.5],[318.4,140.7],[318.8,139.0],[319.6,133.5],[319.9,128.0],[319.6,122.5],[318.8,117.0],[318.4,115.3],[317.5,111.5],[315.5,106.0],[313.0,100.5],[311.8,98.3],[309.9,95.0],[306.0,89.5],[305.2,88.5],[301.4,84.0],[298.6,81.2],[295.8,78.5],[292.0,75.2],[289.2,73.0],[285.4,70.3],[281.2,67.6],[278.7,66.1],[272.1,62.4],[271.4,62.1],[265.5,59.4],[258.9,56.7],[258.6,56.6],[252.3,54.5],[245.7,52.5],[239.6,51.1],[239.1,50.9],[232.5,49.7],[225.8,48.7],[219.2,48.1],[212.6,47.6],[206.0,47.5],[199.4,47.6],[192.8,48.1],[186.2,48.7],[179.5,49.7],[172.9,50.9],[172.4,51.1],[166.3,52.5],[159.7,54.5],[153.4,56.6],[153.1,56.7],[146.5,59.4],[140.6,62.1],[139.9,62.4],[133.3,66.1],[130.8,67.6],[126.6,70.3],[122.8,73.0],[120.0,75.2],[116.2,78.5],[113.4,81.2],[110.6,84.0],[106.8,88.5],[106.0,89.5],[102.1,95.0],[100.2,98.3],[99.0,100.5],[96.5,106.0],[94.5,111.5],[93.6,115.3],[93.2,117.0],[92.4,122.5],[92.1,128.0],[92.4,133.5],[93.2,139.0],[93.6,140.7]],"c":"force3","w":3,"parte":"l"},{"t":"line","p":[347.2,129.7,250.8,33.3],"c":"muted","w":1.5,"dash":true},{"t":"arrow","p":[299.0,81.5,345.0,35.5],"c":"force","w":3.6,"parte":"g"},{"t":"arrow","p":[299.0,81.5,359.8,93.9],"c":"force2","w":3.2,"parte":"u"},{"t":"circle","p":[299.0,81.5,6],"c":"accent"},{"t":"text","p":[359.0,31.5],"s":"∇f","size":19,"c":"force","parte":"g"},{"t":"text","p":[373.8,101.9],"s":"u","size":19,"c":"force2","v":true,"parte":"u"},{"t":"text","p":[206,133],"s":"bottom","size":14,"c":"muted"},{"t":"text","p":[206,42.1],"s":"f = c","size":15,"c":"force3","parte":"l"}]}
---
$$D_{\mathbf u}f=\parte{g}{\nabla f}\cdot\parte{u}{\mathbf u}\qquad\parte{l}{f(x,y)=c}$$

[l] $f(x,y)=c$ : the level curves: along each one the height is still
[g] $\nabla f$ : perpendicular to the curve, towards the higher ground
[u] $\mathbf u$ : any direction: what counts is how much it resembles the gradient
:::

From the formula we read everything the laboratory has shown.

| Direction | $\cos\theta$ | Slope |
|---|---|---|
| that of the gradient | $1$ | $\lvert\nabla f\rvert$, the greatest |
| perpendicular | $0$ | $0$: we follow the level curve |
| opposite | $-1$ | $-\lvert\nabla f\rvert$, the steepest descent |

With $n$ variables nothing changes: the gradient has $n$ components, the level curves become level surfaces, the dot product remains. The isobars of a weather map are level curves of the pressure; the surfaces of equal temperature around a radiator are levels of a function of three variables.

The units of measurement remain a safe guide. If $f$ is a temperature in degrees and $x$, $y$ are metres, $\nabla f$ is in degrees per metre. If the two variables have different units, for example hours and kilograms, the components can be compared only after choosing a scale.

::: approfondimento Origin of contour lines
For centuries mountains on maps were little heaps in perspective. In 1774 the astronomer Nevil Maskelyne went to Scotland, to Mount Schiehallion, to measure how much the mass of a mountain deflects a plumb line and obtain from it the density of the Earth. The volume and the shape of the mountain were needed, and the mathematician Charles Hutton found himself with thousands of height measurements scattered over the map. He had the idea of joining with a line the points at the same height, and the shape appeared. Similar curves had been used for river beds and for the declination of the compass, and from then on they became the language of maps. The mean density came out about four and a half times that of water; the correct value is five and a half.
:::

## The proofs {#dimostrazione}

**The slope in any direction.** Let $f$ be well approximated near $(x,y)$ by a plane, that is $f(x+h,y+k)=f(x,y)+f_xh+f_yk+$ a remainder negligible compared with the distance. Moving by $t$ along $\mathbf u=(u_1,u_2)$ we have $h=tu_1$, $k=tu_2$, and

$$\frac{f(x+tu_1,y+tu_2)-f(x,y)}t\longrightarrow f_xu_1+f_yu_2=\nabla f\cdot\mathbf u.$$

The dot product of a fixed vector and one of length $1$ is greatest when they are parallel, and then it equals $|\nabla f|$. $\square$

**The gradient is perpendicular to the levels.** Walk along a level curve $\mathbf r(t)$: the height $f(\mathbf r(t))$ is constant, hence has zero derivative. That derivative is $\nabla f\cdot\mathbf r'(t)$, the product with the direction of travel. A zero dot product means perpendicularity. $\square$

## Worked examples {#esempi}

::: esempio Gradient of an elevation
The height in metres is $q(x,y)=1000-0.01x^2-0.02y^2$, with $x$ towards the east and $y$ towards the north. You are at $(60,40)$. Where does the water run down, and how steep is it?

**The derivatives.** $q_x=-0.02x=-1.2$, $q_y=-0.04y=-1.6$.

**The directions.** The gradient $(-1.2,-1.6)$ points south-west, to the summit. The water goes the opposite way, towards $(1.2,1.6)$: more north than east.

**The slope.** $|\nabla q|=2$: two metres of drop for every metre on the map, an angle of $63°$. Walking north-east the slope is $-\tfrac{1.2+1.6}{\sqrt2}=-1.98$, almost the same.
:::

::: esempio Marginal productivities
The output of a workshop is $P=10\,L^{0.6}K^{0.4}$, with $L$ hours of labour and $K$ hours of machine. Today $L=100$ and $K=50$. Is it better to add an hour of labour or one of machine?

**The value.** $P=10\cdot15.85\cdot4.78=758$.

**The partials.** $P_L=0.6\tfrac PL=4.5$; $P_K=0.4\tfrac PK=6.1$.

**The reading.** An hour of machine yields more, although the exponent of labour is greater: what counts is the point where we are. The comparison becomes a decision when the costs of the two hours are added.
:::

The program climbs the hill with two peaks following the gradient, estimated with trial steps.

```python Climbing in the fog
from math import exp, hypot

def height(x, y):
    return 2 * exp(-((x - 1) ** 2) - y * y) + 3 * exp(-((x + 1) ** 2) - y * y)

def gradient(x, y, h=1e-5):
    return (
        (height(x + h, y) - height(x - h, y)) / (2 * h),
        (height(x, y + h) - height(x, y - h)) / (2 * h),
    )

for x, y in ((0.3, 0.8), (-0.3, 0.8), (2.0, -1.0)):
    start = f"({x}, {y})"
    steps = 0
    while hypot(*(g := gradient(x, y))) > 1e-4:
        x, y, steps = x + 0.1 * g[0], y + 0.1 * g[1], steps + 1
    print(f"from {start:12} to ({x:+.2f}, {y:+.2f}), "
          f"height {height(x, y):.3f}, {steps} steps")
>>> uscita
from (0.3, 0.8)   to (+0.93, +0.00), height 2.063, 35 steps
from (-0.3, 0.8)  to (-0.97, +0.00), height 3.039, 17 steps
from (2.0, -1.0)  to (+0.93, -0.00), height 2.063, 34 steps
```

Two nearby starting points end on different peaks, and only one is the highest. The gradient looks beneath the feet.

## Common mistakes {#errori}

::: errore Gradient drawn on the surface
$\nabla f$ has two components and lies on the map, in the plane $(x,y)$. The arrow climbing along the slope, in space, has three components: $(f_x,f_y,|\nabla f|^2)$.
:::

::: errore Direction not normalised
For the slope along $(3,4)$ we divide by $5$. With the whole vector we get a number five times larger: it is the change for a step of length $5$.
:::

::: errore Zero gradient mistaken for a maximum
The gradient is zero also at the bottom of a valley and in the middle of a saddle. To distinguish we look at the curvature, and we shall do so in the station on optimisation.
:::

## Exercises {#esercizi}

::: esercizio Computation of partial derivatives [base]
Calculate $f_x$ and $f_y$ for $f=x^3y^2-2x$, $g=e^{xy}$, $h=\ln(x^2+y^2)$.
>>> soluzione
**The first.** $f_x=3x^2y^2-2$, $f_y=2x^3y$.
---
**The second.** $g_x=y\,e^{xy}$, $g_y=x\,e^{xy}$.
---
**The third.** $h_x=\tfrac{2x}{x^2+y^2}$, $h_y=\tfrac{2y}{x^2+y^2}$. The gradient points away from the origin.
:::

::: esercizio Computation of a directional derivative [base]
For $f=x^2y$ at the point $(2,1)$ find the slope in the direction $(3,4)$ and the greatest slope.
>>> soluzione
**The gradient.** $(2xy,x^2)=(4,4)$.
---
**The direction.** $\mathbf u=\left(\tfrac35,\tfrac45\right)$: $D_{\mathbf u}f=\tfrac{12+16}5=5.6$.
---
**The greatest.** $|\nabla f|=4\sqrt2=5.66$, at $45°$. The direction $(3,4)$ is $8°$ away from it.
:::

::: esercizio Slope from a contour map [medio]
On a map the level curves every $20$ metres are $50$ metres apart at one point and $200$ at another. What is $|\nabla q|$ at the two points? A path crosses the curves at the first point at $30°$: with what slope does it climb?
>>> soluzione
**The gradients.** $\tfrac{20}{50}=0.4$ and $\tfrac{20}{200}=0.1$.
---
**The path.** It makes $30°$ with the curve, hence $60°$ with the gradient: $0.4\cos60°=0.2$.
---
**The use.** It is the reason for hairpin bends: by cutting obliquely we choose the slope.
:::

::: esercizio Gradient from two directional derivatives [medio]
At a point the slope is $0.2$ in the direction $(1,0)$ and $0.5$ in the direction $\left(\tfrac{\sqrt2}2,\tfrac{\sqrt2}2\right)$. Find the gradient.
>>> soluzione
**The first trial.** $f_x=0.2$.
---
**The second.** $\tfrac{\sqrt2}2(f_x+f_y)=0.5$ gives $f_x+f_y=0.707$, hence $f_y=0.507$.
---
**The best climb.** $|\nabla f|=0.545$, at $68°$ from the east. Any two directions are enough, provided they are different and not opposite.
:::

::: esercizio Partial derivatives without continuity [avanzato]
Let $f(x,y)=\tfrac{xy}{x^2+y^2}$ with $f(0,0)=0$. Calculate $f_x(0,0)$ and $f_y(0,0)$, then look at $f$ along the line $y=x$. What do we conclude?
>>> soluzione
**The partials.** On the axes $f=0$, hence both are zero.
---
**The diagonal.** For $y=x\neq0$ we have $f=\tfrac12$: approaching the origin the value stays $\tfrac12$ and at the origin jumps to $0$.
---
**The conclusion.** The two partials exist, and the function at that point is even discontinuous. Looking only along the axes can hide a cliff: the next lesson says when the partials are enough.
:::

## Did you get it? {#domande}

::: domanda Density of contour lines
On a level map the curves are close together at $A$ and sparse at $B$, with the same interval between heights. Then:
( ) The height at $A$ is greater. | The density of the curves speaks of slope, and is silent about height.
(x) The gradient at $A$ is longer. | The same change of height is made over a shorter distance.
( ) At $A$ there is a summit. | Near a smooth summit the curves spread out.
:::

::: domanda Direction of contour lines
$\nabla f=(0,5)$ at a point. To stay at the same height we set off:
( ) Towards the north. | That is the direction of the gradient: the steepest climb.
( ) Towards the south. | That is the steepest descent.
(x) Towards the east or towards the west. | The two directions perpendicular to the gradient.
:::

::: domanda Meaning of a zero partial derivative
$f_x(2,3)=0$. What does it mean?
(x) Moving from $(2,3)$ parallel to the $x$ axis, for the moment $f$ stays still. | The partial looks in one direction only.
( ) $f$ is constant near $(2,3)$. | It could vary a lot moving in $y$.
( ) $(2,3)$ is a maximum or a minimum. | $f_y=0$ would be needed too, and even that would not be enough.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A partial derivative is an ordinary derivative with the other variables fixed.
- The gradient points to the steepest climb, is as long as its slope and perpendicular to the level curves.
- The slope in every direction is $\nabla f\cdot\mathbf u$, with $\mathbf u$ of length $1$.
- It is local information: alone it does not find the highest summit.
:::

**Before this lesson**: [The derivative at a point](unit:derivate-e-studio-di-funzione-1). For the dot product: [Orthogonal projection](unit:ortogonalita-e-minimi-quadrati-1).

**After this lesson**: [Differentiability and the tangent plane](unit:funzioni-di-piu-variabili-2).

**Further reading**: H. M. Schey, *Div, Grad, Curl, and All That*, chapter IV; E. Danson, *Weighing the World*.
