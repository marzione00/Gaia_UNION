---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from the muons that cross the dense air of the planet to the clocks of the satellites, from the velocities that are composed to the jets of distant galaxies
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: postulates of relativity; relativity of simultaneity; time dilation; length contraction; Lorentz transformations; interval and Minkowski diagram; composition of velocities; relativistic Doppler effect; relativistic momentum and energy; mass-energy equivalence; twin paradox; relativity and satellite navigation
fonti: Book of the galaxy, chapter “Special relativity”, paragraph “Exercises”; original problems written for this planet
c-tl: 2*R*1000/299792458*1000
c-gm: g*(R*1000)^2
c-r2: R+20000
c-v2: sqrt(gm/(r2*1000))
c-sr2: v2^2/(2*299792458^2)*86400e6
c-gr2: gm/299792458^2*(1/(R*1000)-1/(r2*1000))*86400e6
c-n2: gr2-sr2
c-mar: g*300/299792458^2*86400e9
---
## The data {#dati}

The problems use $c=3.00\times10^8$ m/s, the muon’s proper mean life of 2.2 μs, the rest energy of the muon of 106 MeV, that of the electron of 0.511 MeV and that of the proton of 938 MeV. The planet of {{colonia}} has a radius of {{R|0}} km and a gravity of {{g|2}} m/s². Cosmic-ray muons are born at an altitude of about 40 km, and the Marra weather station stands 300 m above the plain of the colony. The satellites of the navigation network orbit 15,000 km above the ground, and their clocks, without corrections, would run ahead by some tens of microseconds a day. Where nothing else is stated, bodies move along the axis $x$ and positive velocities point in the direction of increasing $x$.

## How to check a result {#verifica}

In relativity the first check is a limit. Every formula must reduce to that of Galileo and Newton when $v$ is small compared with $c$: if a relativistic result for a rover or for an aeroplane differs much from the classical one, there is an error. The second check is a ceiling: no speed of a body, calculated by composing velocities or from its energy, can reach or exceed $c$, and a $\gamma$ smaller than one is impossible.

It is then worth asking who measures what. The proper time is always the shortest of the times measured for two events, and the proper length the longest of the lengths measured for an object; if the dilated time comes out smaller than the proper one, the two roles have been swapped. Finally the units: $\gamma$ and $\beta$ are pure numbers, and an energy in electronvolts must be converted into joules before being divided by $c^2$. In the Lorentz transformations it is best to fix at the outset the positive direction of the axis $x$ and the sign of $v$: many errors come from a frame that moves in the direction opposite to the one supposed, and they can be recognised because they lead to composed velocities greater than $c$ or to intervals that change from one frame to the other.

## Basic level {#base}

::: esercizio The muon at eight tenths [base]
What is $\gamma$ for $v=0.80\,c$, and how long, for an observer on the ground, is the mean life of a muon at that speed?
>>> soluzione
$\gamma=1/\sqrt{1-0.64}=5/3\approx1.67$; the measured mean life is $1.67\times2.2\approx3.7$ μs.
:::

::: esercizio The air for a fast muon [base]
For a muon with $\gamma=100$, how thick is the 40 km layer of air it has to cross?
>>> soluzione
$L=40/100=0.40$ km, that is 400 m.
:::

::: esercizio A gram of mass [base]
How much energy corresponds to a mass of 1.0 g?
>>> soluzione
$E=mc^2=1.0\times10^{-3}\times(3.00\times10^8)^2=9.0\times10^{13}$ J.
:::

::: esercizio Two probes [base]
A shuttle moves away at $0.60\,c$ and launches forward a probe at $0.60\,c$ with respect to itself. At what speed does the probe move with respect to the planet?
>>> soluzione
$u=1.20\,c/(1+0.36)\approx0.88\,c$.
:::

::: esercizio Across the planet [base]
How long does a radio signal take to travel a stretch as long as the diameter of the planet?
>>> soluzione
$t=2\times{{R|0}}\times10^3/(3.00\times10^8)$, about {{tl|1}} ms.
:::

## Intermediate level {#medio}

::: esercizio The muons that survive [medio]
Muons with $\gamma=30$ are born at an altitude of 40 km and come down vertically at almost the speed of light. Neglecting the loss of energy, what fraction reaches the ground?
>>> soluzione
The average decay distance is $\gamma c\tau=30\times3.00\times10^8\times2.2\times10^{-6}\approx19.8$ km; the fraction is $e^{-40/19.8}\approx0.13$.
:::

::: esercizio The fleeing galaxy [medio]
A source recedes at $0.50\,c$. What is its relativistic redshift, and what would the approximate formula $z\approx\beta$ give?
>>> soluzione
$1+z=\sqrt{1.50/0.50}=\sqrt3\approx1.73$, so $z\approx0.73$; the approximate formula would give 0.50.
:::

::: esercizio The fast electron [medio]
Work out the kinetic energy of an electron at $0.99\,c$ with the relativistic formula and with the classical one.
>>> soluzione
$\gamma\approx7.09$ and $K=(\gamma-1)\times0.511\approx3.1$ MeV; the classical formula gives $\tfrac12\times0.511\times0.99^2\approx0.25$ MeV.
:::

::: esercizio A higher orbit [medio]
A satellite orbits 20,000 km above the ground of the planet. Its clock loses {{sr2|1}} μs a day because of speed and gains {{gr2|1}} because of altitude. By how much does it run ahead every day, and to what distance error does this correspond?
>>> soluzione
It runs ahead by about {{n2|1}} μs a day; multiplying by $c$, the error is about {{n2|1}} times 300 m, that is more than 9 km a day.
:::

::: esercizio The journey at six tenths [medio]
A traveller goes to a star 4.0 light years away at $0.60\,c$. How long does the outward journey last for those who stay and for her?
>>> soluzione
For those who stay $4.0/0.60\approx6.7$ years; for her, with $\gamma=1.25$, about 5.3 years.
:::

## Advanced level {#avanzato}

::: esercizio The two distant flashes [avanzato]
Two flashes happen at the same instant at two points 1.0 km apart along the axis $x$ of the frame $S$. What interval of time separates them in a frame that moves at $0.60\,c$ along $x$?
>>> soluzione
$\Delta t'=\gamma(\Delta t-v\Delta x/c^2)=-1.25\times0.60\times1000/(3.00\times10^8)\approx-2.5$ μs: for that frame the flash further ahead happens first.
:::

::: esercizio The protons of the great accelerator [avanzato]
A proton has a total energy of 6.8 TeV. What is its $\gamma$? By how many metres per second is it slower than light, using $1-\beta\approx1/(2\gamma^2)$?
>>> soluzione
$\gamma=6.8\times10^6/938\approx7.25\times10^3$; $c(1-\beta)\approx3.00\times10^8/(2\times5.26\times10^7)\approx2.9$ m/s.
:::

::: esercizio The jet at fifteen degrees [avanzato]
A jet travels at $0.95\,c$ at 15° to the line of sight. What is its apparent transverse speed?
>>> soluzione
$\beta_{\rm app}=0.95\times\sin15°/(1-0.95\times\cos15°)\approx0.246/0.082\approx3.0$.
:::

::: esercizio The one-kilogram shuttle [avanzato]
How much energy is needed to bring a mass of 1.0 kg to $0.10\,c$? Compare it with the classical formula.
>>> soluzione
$\gamma-1\approx0.00504$, so $K\approx0.00504\times9.0\times10^{16}\approx4.5\times10^{14}$ J. The classical formula gives $\tfrac12\times1.0\times(3.0\times10^7)^2=4.5\times10^{14}$ J: at a tenth of $c$ the difference is still less than one per cent.
:::

::: esercizio The Marra clock [avanzato]
A clock at the Marra station stands 300 m above one in the colony. By how many nanoseconds a day does it run ahead of it?
>>> soluzione
The fraction is $g\,h/c^2$; multiplied by 86,400 s it gives about {{mar|1}} ns a day.
:::
