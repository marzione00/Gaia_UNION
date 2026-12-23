---
id: m01
titolo: The leaf platforms of the harbour
sottotitolo: An introductory chapter on oscillations, starting from the floating platforms that rock in the colony’s harbour; the minimum of a potential energy approximated by a parabola, the harmonic oscillator and the exchange between kinetic and potential energy, damping and its regimes, the response to a periodic force and the three angular frequencies that are best kept apart
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: harmonic approximation of a minimum; harmonic oscillator and energy; damping and free response; forced oscillations and resonance
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Dal potenziale alla legge di richiamo” and “Smorzamento e forza periodica”; the platforms of the harbour and their measurements are invented, with a density of sea water taken as 1025 kilograms per cubic metre
---
## A platform that rocks {#piattaforma}

The harbour of the colony {{colonia}} is an inlet sheltered by two islands, and along the quay float the leaf platforms: broad sheets grown from the planet’s biomass, reinforced by ribs, on which the crates arriving from the boats are loaded. Every time someone steps onto one, the platform sinks by a few centimetres and then begins to rock up and down, with a regular rhythm that dies away in a few seconds. Filiberto Ferrigno, the harbour engineer, has measured the rhythm with a stopwatch: a little more than a second and a third for every rise and fall. Clementina Bertolini takes the class to the quay and proposes three questions. What does that rhythm depend on? Why does the motion die away? And what happens when the waves that enter the harbour push the platform with a rhythm close to its own?

To answer we have to understand why a stable equilibrium, almost any stable equilibrium, produces oscillations of the same type. The answer passes through the potential energy and its Taylor expansion.

## A minimum becomes a spring {#minimo}

Let $x$ be a coordinate measured from a position of equilibrium and let $U(x)$ be the potential energy of the system. At equilibrium the force $-U'(x)$ is zero, so $U'(0)=0$. The equilibrium is stable if the point is a minimum, and we call it non-degenerate when the second derivative is positive, that is $U''(0)=k>0$. The Taylor expansion to second order then gives
$$U(x)=U(0)+\tfrac12kx^2+O(x^3),\qquad F(x)=-U'(x)=-kx+O(x^2).$$
Near the minimum the force is a restoring one and proportional to the displacement, like that of an ideal spring with spring constant $k$. This is the harmonic approximation: the graph of the energy, looked at closely, merges with the parabola that has the same curvature at the bottom.

Rosolino Landolfi observes that the argument uses two hypotheses. The displacement must be small, for the third-degree term to become negligible compared with the quadratic one, and the second derivative must be different from zero. If we had $U''(0)=0$ with a minimum, as for $U=cx^4$, the parabola would disappear and the motion would have a period that depends on the amplitude. Clementina adds a familiar example. For a pendulum of length $\ell$ the potential energy is $mg\ell(1-\cos\theta)$, and the expansion gives $\tfrac12mg\ell\,\theta^2$; at 10 degrees the true energy is smaller than the parabola by about two and a half thousandths, at 30 degrees by a little more than two per cent. The approximation works well as long as the oscillations stay contained, and stops being reliable when they become wide.

## The buoyancy of water as a restoring force {#spinta}

For the platform the natural coordinate is the vertical displacement $z$ with respect to the floating position. At equilibrium the buoyancy of the water balances the weight. If the platform goes down by $z$, the immersed part grows by the volume $Az$, where $A$ is the area of the section at water level, and the buoyancy increases by $\rho_w g A z$, with $\rho_w$ the density of sea water. The resultant force is therefore
$$F=-\rho_w gA\,z,\qquad k=\rho_w gA.$$
For a sheet with vertical sides the relation stays linear as long as the platform remains partly immersed and the water stays below the rim, and in that field the potential energy is exactly a parabola. For a hull with sloping sides, by contrast, the area $A$ changes with depth and terms of higher degree appear. In that case too, for small displacements, only the area at the floating level counts, which is the second derivative of the energy.

Filiberto supplies the data of a loaded platform: a mass of 2000 kilograms and an area of 4 square metres. With a gravity of about 10.4 metres per second squared and a density of water of 1025 kilograms per cubic metre, the spring constant is about 42,500 newtons per metre. An 80-kilogram visitor who steps onto the platform makes it sink by $mg/k\approx2$ centimetres.

## The harmonic oscillator and its energy {#energia}

With the restoring force alone Newton’s second law gives
$$m\ddot x+kx=0,\qquad x(t)=X\cos(\omega_0t+\varphi_0),\qquad \omega_0=\sqrt{\frac km}.$$
The amplitude $X$ and the phase $\varphi_0$ depend on the initial conditions, while the natural angular frequency $\omega_0$ depends only on mass and stiffness. For the platform $\omega_0\approx4.61$ radians per second, that is a frequency of about 0.73 oscillations per second and a period of 1.36 seconds, in agreement with Filiberto’s stopwatch.

The result hides an elegant simplification. The mass of the platform is equal to the mass of the water displaced, $m=\rho_wAd$, where $d$ is the depth of immersion. Substituting we obtain $\omega_0=\sqrt{g/d}$: the period depends only on how much the platform draws, like a pendulum as long as the immersed part. Here $d$ is about 49 centimetres, and a larger platform loaded with the same immersion rocks with the same rhythm.

Multiplying the equation of motion by the velocity we discover a quantity that stays constant:
$$E=\tfrac12m\dot x^2+\tfrac12kx^2,\qquad \frac{dE}{dt}=\dot x\,(m\ddot x+kx)=0.$$
The energy passes from the potential form, largest at the extremes where the velocity is zero, to the kinetic one, largest at the centre where the displacement is zero, and the total is $\tfrac12kX^2$. If the platform is pushed down by 5 centimetres and released, the energy is about 53 joules and the maximum speed, $\omega_0X$, about 23 centimetres per second. Clementina insists on this reading: in every oscillation we must know which two forms of energy are exchanged, because the same question will guide the study of circuits and of molecules.

## The water brakes {#smorzamento}

The real platform stops rocking. As it moves, it generates small waves that move away carrying off energy, and the water opposes a viscous resistance. The simplest model adds a force proportional to the velocity, $-b\dot x$ with $b\ge0$:
$$m\ddot x+b\dot x+kx=0,\qquad \gamma=\frac b{2m}.$$
Looking for exponential solutions $e^{\lambda t}$ we obtain the characteristic equation $\lambda^2+2\gamma\lambda+\omega_0^2=0$, with roots $\lambda=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$. The sign of the discriminant separates three regimes. If $\gamma<\omega_0$ the motion is underdamped: $x=e^{-\gamma t}(A\cos\omega_dt+B\sin\omega_dt)$, with damped free angular frequency $\omega_d=\sqrt{\omega_0^2-\gamma^2}$, and the oscillation dies away inside an exponential envelope. If $\gamma=\omega_0$ the damping is critical, and the system returns to equilibrium in the shortest time without oscillating. If $\gamma>\omega_0$ it is overdamped: two decreasing exponentials, and a slow return.

Rosolino asks which regime is best. It depends on the purpose. A platform on which crates are loaded must stop quickly, and an engineer would like to come close to critical damping; an oscillator that has to mark time, by contrast, must lose as little energy as possible. Pointer instruments, like manometers and analogue voltmeters, are usually built with a damping close to the critical one, so that the needle reaches the value to be read without oscillating around it for long.

The energy helps us to understand what happens. With friction the derivative becomes
$$\frac{dE}{dt}=-b\dot x^2\le0,$$
and the energy falls at every instant in which the platform is moving. Filiberto has observed that the amplitude is roughly halved at every oscillation. From the condition $e^{-\gamma T}=1/2$ with $T\approx1.36$ seconds we obtain $\gamma\approx0.51$ per second, so $b\approx2000$ kilograms per second. The damped free angular frequency turns out to be about 4.58 radians per second, only six thousandths less than the natural one: even a damping that extinguishes the motion in a few cycles changes the rhythm only a little.

## The waves that push {#forzante}

When short waves enter the harbour, the platform receives a push that is repeated with the angular frequency $\Omega$ of the waves. The model becomes
$$m\ddot x+b\dot x+kx=F_0\cos\Omega t.$$
The general solution is the sum of a free response, which depends on the initial conditions and dies away with the factor $e^{-\gamma t}$, and of a forced response that oscillates with the angular frequency of the force. After a few seconds only the second remains:
$$x(t)=X\cos(\Omega t-\varphi),\qquad X=\frac{F_0/m}{\sqrt{(\omega_0^2-\Omega^2)^2+4\gamma^2\Omega^2}},\qquad \tan\varphi=\frac{2\gamma\Omega}{\omega_0^2-\Omega^2}.$$
For very slow waves the platform follows the force in phase, with the static displacement $F_0/k$. For very rapid waves the amplitude becomes small and the motion is in antiphase. In between there is the critical zone: with $\Omega=\omega_0$ the phase shift is a quarter of a period and the amplitude is $(F_0/k)\,\omega_0/(2\gamma)$. For the platform the factor $\omega_0/(2\gamma)$ is about 4.5, and a wave that by itself would raise it by one centimetre makes it oscillate by four and a half centimetres.

The energy balance explains the maximum. The power received from the force is $F_0\dot x\cos\Omega t$, the power dissipated $b\dot x^2$. In the steady state, averaged over a period, the two powers are equal; the force gives up energy with the greatest efficiency when the velocity is in phase with the push, and this is precisely what happens for $\Omega=\omega_0$.

## Three angular frequencies to be kept apart {#tre}

The word resonance must always be accompanied by the quantity whose maximum is sought. The amplitude of the velocity, $\Omega X$, has its maximum exactly at $\omega_0$. The amplitude of the displacement, by contrast, has its maximum at
$$\Omega_r=\sqrt{\omega_0^2-2\gamma^2},$$
which exists only if $b^2<2mk$; otherwise the displacement always decreases as $\Omega$ grows. For the platform $\Omega_r\approx4.55$, the damped free angular frequency is 4.58 and the natural one 4.61. The three angular frequencies are close because the damping is modest, and move apart when the damping grows. Confusing them produces small errors in lightly damped systems, and large ones in those that are heavily damped.

## What remains to be checked {#controlli}

Rosolino asks whether the model is enough to design a new platform. Filiberto lists what the model neglects. The water that moves together with the platform behaves like an added mass and makes the true period a little longer. The resistance of the water depends partly on the square of the speed, and then the damping changes with the amplitude. Real waves have many frequencies together. Each of these corrections is studied starting from the linear model, which remains the reference with which to compare the measurements. To keep the platforms away from resonance with the waves of the harbour, Filiberto has two roads: changing the immersion, and so the period, or adding fins that increase the damping.

::: esercizio The period from the immersion [base]
A platform with vertical sides draws 30 centimetres. Use $\omega_0=\sqrt{g/d}$ with $g=10.4$ metres per second squared to find the angular frequency and the period. Explain why the result requires neither the mass nor the area.
>>> soluzione
$\omega_0=\sqrt{10.4/0.30}\approx5.89$ radians per second, period $2\pi/\omega_0\approx1.07$ seconds. Mass and area appear in the ratio $k/m=\rho_wgA/(\rho_wAd)=g/d$, and cancel.
:::

::: esercizio Energy and maximum speed [base]
An oscillator with $k=800$ newtons per metre and $m=2$ kilograms starts from rest from a displacement of 6 centimetres. Find the energy, the angular frequency and the maximum speed, and indicate where the speed is largest.
>>> soluzione
$E=\tfrac12\cdot800\cdot0.06^2=1.44$ joules, $\omega_0=20$ radians per second, $v_{\max}=\omega_0X=1.2$ metres per second, reached on passing through equilibrium, where the energy is all kinetic.
:::

::: esercizio The damping from an amplitude [medio]
In the platform of the module let the amplitude be reduced to 80 per cent at every period of 1.36 seconds. Find $\gamma$ and the factor $\omega_0/(2\gamma)$, with $\omega_0=4.61$.
>>> soluzione
$\gamma=-\ln0.8/1.36\approx0.164$ per second and $\omega_0/(2\gamma)\approx14$. With less damping the amplification at resonance would be about three times that of the module.
:::

::: esercizio Which maximum [medio]
An oscillator has $m=1$ kilogram, $k=36$ newtons per metre and $b=9$ kilograms per second. Establish whether the amplitude of the forced displacement has a maximum and work out the natural and the damped free angular frequencies.
>>> soluzione
$b^2=81$ exceeds $2mk=72$, so the displacement always decreases with $\Omega$ and there is no maximum. We have $\omega_0=6$, $\gamma=4.5$ and $\omega_d=\sqrt{36-20.25}\approx3.97$ per second; the velocity has its maximum at $\omega_0$ in any case.
:::
