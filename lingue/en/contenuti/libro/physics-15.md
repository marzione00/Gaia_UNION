---
unit: physics-15
titolo: Buoyancy and Archimedes
sottotitolo: Buoyant force, effective weight and floating
volume: Physics volume
fonte: Dispensa di fisica, sections 2.7.2 and materials from sections 2.23
origine: dispensa
---
## Before you start {#apertura}

An object is gradually immersed in a fluid and the laboratory wants to predict the upward push that it receives. The push depends on the volume actually immersed and on the density of the fluid, and stays the same for bodies of different shape that displace the same volume.

The chapter starts from the section of the course notes on the buoyant force and on effective weight. The sections added for the site obtain the buoyant force from the difference of pressure between the faces of an immersed body, and discuss floating and the immersed fraction, hydrometers, balloons and the stability of boats. The chapter assumes [pressure in fluids](unit:physics-14).

## Buoyant force and effective weight {#s-2-7-2}

Pressure grows with depth, so the resultant of the pressure forces on an immersed body has an upward component. For a fluid in equilibrium,

::: legge Archimedes’ principle
$$F_A=\rho_f V_{\mathrm{sp}}g,$$
:::

where $\rho_f$ is the density of the fluid and $V_{\mathrm{sp}}$ the volume of fluid displaced. A body floats in equilibrium when the weight of the fluid displaced equals its own weight. For a homogeneous body that floats,

$$\frac{V_{\mathrm{in}}}{V}=\frac{\rho_{\mathrm{body}}}{\rho_f}.$$

The buoyant force also changes the terminal velocity. For a sphere that descends in a fluid and stays completely immersed, the effective weight is

$$W_{\mathrm{eff}}=(m-\rho_fV)g.$$

In the linear regime $v_t=W_{\mathrm{eff}}/b$; in the quadratic model

$$v_t=\sqrt{\frac{2W_{\mathrm{eff}}}{C_D\rho_fA}}.$$

The formulas require $m>\rho_fV$ and downward motion. If the body is less dense than the fluid, the spontaneous direction is reversed.

::: errore The buoyant force does not require the body to float
The buoyant force acts on a body that sinks too, provided that it is immersed in a fluid. Whether a body floats, hangs in equilibrium or sinks depends on the comparison between the buoyant force, the weight and the other forces; the buoyant force is present in every case.
:::

## Where the buoyant force comes from {#g-origine}

The buoyant force is the overall effect of the pressure forces that the fluid exerts on the surface of an immersed body. The case of a cube of side $L$, with horizontal faces, lets us see it with a direct calculation. The forces on the side faces balance in pairs, because points at the same depth are at the same pressure. On the upper face, at depth $h$, the fluid pushes downwards with force $F_1=(p_0+\rho_f gh)L^2$; on the lower face, at depth $h+L$, it pushes upwards with force $F_2=[p_0+\rho_f g(h+L)]L^2$. The resultant is directed upwards and is

$$F_A=F_2-F_1=\rho_f\,g\,L^3=\rho_f\,g\,V.$$

The depth $h$ and the atmospheric pressure have cancelled out: the buoyant force depends only on the immersed volume and on the density of the fluid.

::: figura cubo-immerso
{"w":520,"h":330,"items":[{"t":"rect","p":[40,60,440,255],"c":"muted","r":0},{"t":"line","p":[40,60,480,60],"c":"force2","w":2.2},{"t":"text","p":[470,50],"s":"free surface","c":"force2","size":12,"a":"end"},{"t":"rect","p":[200,120,120,120],"c":"body"},{"t":"arrow","p":[260,72,260,117],"c":"force","w":2.4,"s":"F","sub":"1","off":[22,-10]},{"t":"arrow","p":[260,305,260,243],"c":"force","w":3.4,"s":"F","sub":"2","off":[24,30]},{"t":"arrow","p":[150,180,197,180],"c":"muted","w":1.8},{"t":"arrow","p":[370,180,323,180],"c":"muted","w":1.8},{"t":"line","p":[100,120,198,120],"c":"muted","dash":true,"w":1},{"t":"line","p":[60,240,198,240],"c":"muted","dash":true,"w":1},{"t":"arrow","p":[110,62,110,118],"c":"ax","w":1.4,"head":7},{"t":"text","p":[96,96],"s":"h","c":"ax","size":15,"a":"end","i":true},{"t":"arrow","p":[70,62,70,238],"c":"ax","w":1.4,"head":7},{"t":"text","p":[56,160],"s":"h + L","c":"ax","size":14,"a":"end","i":true},{"t":"text","p":[260,186],"s":"L","c":"ax","size":15,"i":true}]}
---
Pressure forces on an immersed cube. The lateral forces cancel; the force $F_2$ on the lower face exceeds the force $F_1$ on the upper face by $\rho_f g L^3$, the weight of the fluid displaced.
:::

For a body of any shape we use an argument by substitution. Imagine removing the body and filling the cavity with the same fluid. That portion of fluid stays in equilibrium, so the pressure forces on its boundary support exactly its weight, $\rho_f gV$, and are applied at the centre of gravity of the fluid that takes the body’s place. The pressure forces depend only on the shape of the boundary and on the depth of its points, so they act in the same way on the body that occupies that cavity. The point of application of the buoyant force, the **centre of buoyancy**, is the centre of gravity of the immersed volume.

::: legge Archimedes’ principle
A body immersed, wholly or partly, in a fluid at rest receives a vertical upward force equal to the weight of the fluid displaced:
$$F_A=\rho_f\,g\,V_\mathrm{in}.$$
The buoyant force is applied at the centre of gravity of the immersed volume.
:::

## Floating: the immersed fraction {#g-galleggiamento}

A body of average density $\rho_c$ completely immersed in a fluid of density $\rho_f$ receives a buoyant force $\rho_f gV$ and has weight $\rho_c gV$. If $\rho_c>\rho_f$ the weight prevails and the body sinks; if $\rho_c<\rho_f$ the buoyant force prevails and the body rises. Once at the surface, it emerges until the buoyant force, which now depends only on the part still immersed, equals the weight:

$$\rho_f\,g\,V_\mathrm{in}=\rho_c\,g\,V\qquad\Longrightarrow\qquad\frac{V_\mathrm{in}}{V}=\frac{\rho_c}{\rho_f}.$$

A block of wood with density $600\un{kg/m^3}$ floats in fresh water with $60\%$ of its volume immersed. Ice has a density of about $917\un{kg/m^3}$ and sea water of about $1025\un{kg/m^3}$: an iceberg stays immersed for about $89\%$ of its volume.

A steel ship floats even though steel is almost eight times denser than water, because what counts is the average density of the hull with everything it encloses, air included. When the ship is loaded its weight increases, the ship sinks lower and displaces more water until the buoyant force again equals the weight; the waterline rises. If a leak lets water in, the average density grows and the ship may sink.

::: errore The buoyant force on a floating body
In a body that floats in equilibrium, the buoyant force equals the weight, whatever the density of the fluid. A boat that passes from sea water to the fresh water of a river receives the same buoyant force: it sinks slightly lower, because to displace the same weight of a less dense fluid it must displace a greater volume of it.
:::

## Apparent weight and measurements of density {#g-densita}

A body hung from a dynamometer and completely immersed in a liquid shows an apparent weight smaller than its weight in air, $P_\mathrm{app}=P-\rho_\ell gV$. The difference gives the volume of the body, and from this the density:

$$\rho_c=\rho_\ell\,\frac{P}{P-P_\mathrm{app}}.$$

A sample that weighs $2.70\un{N}$ in air and $1.70\un{N}$ in water has density $1000\cdot2.70/1.00\un{kg/m^3}=2700\un{kg/m^3}$, compatible with aluminium. The method does away with measuring the volume with callipers and works for objects of irregular shape.

::: storia Hiero’s crown
Vitruvius, in the ninth book of *De architectura*, relates that Archimedes discovered a fraud in the crown of King Hiero by comparing the volume of water displaced by the crown with that displaced by equal masses of gold and silver. The story was written about two centuries after the death of Archimedes. Galileo, in the short treatise *La bilancetta* of 1586, judged more plausible a comparison based on the buoyant force, carried out with an equal-arm balance immersed in water, because the differences in volume involved would have been too small to be noticed on the level of a vessel.
:::

The **hydrometer** exploits the immersed fraction. It is a glass cylinder with ballast at the bottom and a graduated scale on its neck: it floats deeper in less dense liquids. It is used to check the concentration of sugar in grape must, alcohol content and the state of charge of lead-acid batteries.

## Balloons and air {#g-aerostati}

Air exerts a buoyant force too, a small one because its density is small: at $20\,{}^\circ\mathrm{C}$ and standard atmospheric pressure dry air has a density of about $1.20\un{kg/m^3}$. A balloon rises if its average density is smaller than that of the surrounding air.

In a hot-air balloon the air inside is heated. At constant pressure the density of an ideal gas is inversely proportional to the absolute temperature; at $100\,{}^\circ\mathrm{C}$ air has density $1.20\cdot293/373\un{kg/m^3}\simeq0.95\un{kg/m^3}$. Every cubic metre of envelope therefore supplies a net push corresponding to about $0.26\un{kg}$. An envelope of $2800\un{m^3}$ can support about $720\un{kg}$, including envelope, basket, burners and passengers. With helium, which at $20\,{}^\circ\mathrm{C}$ has a density of about $0.17\un{kg/m^3}$, every cubic metre supports about $1.0\un{kg}$, four times as much.

## Stability of a floating body {#g-stabilita}

The weight of a floating body is applied at the centre of gravity $G$; the buoyant force at the centre of buoyancy $B$, the centre of gravity of the immersed part. In equilibrium the two forces lie on the same vertical. If the body tilts, the shape of the immersed part changes and the centre of buoyancy moves towards the side that sinks. Weight and buoyant force then form a couple. The equilibrium is stable if this couple tends to right the body.

For small tilts the vertical through the new centre of buoyancy crosses the axis of symmetry of the body at a point called the **metacentre**. The condition for stability is that the metacentre lies above the centre of gravity. For this reason ships carry ballast at the bottom, which lowers the centre of gravity, and a wide hull is more stable than a narrow one, because on tilting it moves the centre of buoyancy further. A long cylindrical log floats lying down instead of upright for the same reason.

::: esercizio Iceberg [base]
With the densities given in the text, calculate what fraction of the volume of an iceberg emerges from sea water. If the part above water has a volume of $5.0\times10^{3}\un{m^3}$, what is the total volume?
>>> soluzione
The immersed fraction is $917/1025\simeq0.895$, so about $10.5\%$ of the volume emerges. The total volume is $5.0\times10^{3}/0.105\un{m^3}\simeq4.7\times10^{4}\un{m^3}$.
:::

::: esercizio Density of a stone [base]
A stone weighs $3.6\un{N}$ in air and $2.3\un{N}$ when it is completely immersed in water. Calculate the volume and the density of the stone.
>>> soluzione
The buoyant force is $3.6-2.3=1.3\un{N}$, so $V=F_A/(\rho_w g)=1.3/(1000\cdot9.81)\un{m^3}\simeq1.3\times10^{-4}\un{m^3}$. The density is $\rho=1000\cdot3.6/1.3\un{kg/m^3}\simeq2.8\times10^{3}\un{kg/m^3}$.
:::

::: esercizio Loaded raft [medio]
A wooden raft ($\rho=600\un{kg/m^3}$) has volume $0.80\un{m^3}$. What is the maximum mass that it can carry in fresh water before its upper surface reaches the level of the water?
>>> soluzione
At the limit the whole raft is immersed and the buoyant force is $1000\cdot g\cdot0.80$, corresponding to $800\un{kg}$. The raft has mass $600\cdot0.80=480\un{kg}$; the mass that can be carried is therefore $800-480=320\un{kg}$.
:::

::: esercizio Helium balloon [medio]
A weather balloon contains $4.0\un{m^3}$ of helium at $20\,{}^\circ\mathrm{C}$. The envelope with the instruments has mass $2.5\un{kg}$. Using the densities given in the text, calculate the initial upward acceleration, neglecting air resistance and the mass of air dragged along.
>>> soluzione
The buoyant force is $1.20\cdot4.0\cdot g$, that is, the weight of $4.8\un{kg}$. The total mass is $2.5+0.17\cdot4.0\simeq3.18\un{kg}$. The net force is $(4.8-3.18)\cdot9.81\un{N}\simeq15.9\un{N}$ and the initial acceleration is $15.9/3.18\un{m/s^2}\simeq5.0\un{m/s^2}$. The real value is smaller, because the balloon must also set the surrounding air in motion and the resistance grows at once with the speed.
:::

::: esercizio Oscillations of a float [avanzato]
A wooden cylinder floats in water with its axis vertical and an immersed height of $12\un{cm}$. It is pushed slightly downwards and released. Show that, neglecting friction and the mass of water set in motion, the cylinder oscillates in simple harmonic motion, and calculate the period.
>>> soluzione
In equilibrium the buoyant force $\rho_f gAh$ equals the weight $mg$. If the cylinder is lowered by $y$ with respect to equilibrium, the buoyant force increases by $\rho_f gAy$, and the resultant force is $-\rho_f gA\,y$: a restoring force proportional to the displacement, like that of a spring with $k=\rho_f gA$. Using $m=\rho_f Ah$,
$$\omega=\sqrt{\frac{k}{m}}=\sqrt{\frac{g}{h}},\qquad T=2\pi\sqrt{\frac{h}{g}}=2\pi\sqrt{\frac{0.12}{9.81}}\un{s}\simeq0.69\un{s}.$$
The period depends only on the immersed height. [Harmonic oscillations](unit:physics-16) have a chapter of their own.
:::

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Summary problems: dynamics {#problemi-di-sintesi-dinamica}

::: esercizio Apparent weight immersed in water [base]
An object of mass $2.2\un{kg}$ and volume $0.003\un{m^3}$ is completely immersed in water. Calculate the buoyant force and the downward or upward force needed to hold it still.
>>> soluzione
**Buoyant force.**  $F_A=\rho gV=29.4\un{N}$.

**Comparison.**  The weight is $mg=21.6\un{N}$. Since the buoyant force is greater, a downward force of $F_A-mg=7.85\un{N}$ is needed.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 2.7.2 and materials from sections 2.23), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.
