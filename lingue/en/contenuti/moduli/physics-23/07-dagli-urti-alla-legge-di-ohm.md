---
id: m07
titolo: From collisions to Ohm's law
sottotitolo: Proof, at the foot of the monolith that dominates the plain, of Ohm’s law starting from Drude’s model, with the electrons accelerated by the field and stopped by collisions, followed by Sommerfeld’s correction to the speed of the electrons, by the plasma frequency that makes metals shiny and by the skin depth that confines rapid currents to the surface
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: Drude model; Sommerfeld's Fermi gas; plasma frequency and skin depth; Ohm's law and resistance; drift velocity; power and Joule effect
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraph “Electromagnetic response of solids: Drude and Sommerfeld”
---
## The monolith {#monolite}

The Ulfen monolith is an island of granite almost two hundred metres high, rising alone from the plain, half a day by rover from the village. Ignacio Valdivia has set up a radio repeater on it, and Pietro Sartori is helping him to replace the aerial cable, a copper conductor that has to carry signals of a hundred and twenty million oscillations per second. While they wait for the glue of the connector to harden in the cold, Ignacio suggests to Pietro that they prove Ohm’s law, which so far both have used as an experimental fact. The proof goes back to 1900, to Paul Drude.

## Drude’s model {#drude}

Drude imagined the conduction electrons of a metal as a gas of free particles, which move in all directions and now and then collide with the ions of the lattice. There are three hypotheses. Between one collision and the next an electron moves freely, accelerated only by the applied electric field. After each collision it starts again with a velocity in a random direction, which on average is zero. The mean time between two successive collisions, $\tau$, is independent of the field.

In a field $\vec E$ an electron, of charge $-e$ and mass $m$, undergoes the acceleration $\vec a = -e\vec E/m$. If a time $t$ has passed since the last collision, its velocity is the random velocity with which it started again plus the contribution of the field:

$$\vec v = \vec v_0 - \frac{e\vec E}{m}\,t.$$

Averaging over all the electrons, the random velocity gives zero, and the time elapsed since the last collision is on average $\tau$. The mean velocity, that is the drift velocity, is therefore

$$\vec v_d = -\frac{e\tau}{m}\,\vec E.$$

## Ohm’s law {#ohm}

The current density of $n$ electrons per unit volume drifting with $\vec v_d$ is $\vec J = -ne\vec v_d$, and substituting:

$$\vec J = \frac{ne^2\tau}{m}\,\vec E = \sigma\vec E, \qquad \sigma = \frac{ne^2\tau}{m}.$$

It is Ohm’s law in local form. The proportionality between current and field comes from the fact that the collisions keep resetting the contribution of the field to zero: without collisions the electrons would accelerate without limit, and the current would grow with time. The law holds as long as $\tau$ stays independent of the field, that is as long as the field is weak enough to change the disordered motion of the electrons only a little.

The model also accounts for the Joule effect. Between one collision and the next the field does work on the electrons, and at each collision they give up to the lattice the energy they have acquired. The power given up per unit volume is $\vec J \cdot \vec E = \sigma E^2$, the energy that becomes heat.

## The numbers for copper {#rame}

For copper the measured conductivity is $\sigma \approx 5.96 \times 10^7$ S/m, with $n \approx 8.5 \times 10^{28}$ m⁻³. Turning the formula round we obtain the time between two collisions:

$$\tau = \frac{m\sigma}{ne^2} = \frac{9.11 \times 10^{-31} \cdot 5.96 \times 10^7}{8.5 \times 10^{28} \cdot (1.602 \times 10^{-19})^2}\ \text{s} \approx 2.5 \times 10^{-14}\ \text{s}.$$

Twenty-five millionths of a billionth of a second. Drude thought that the electrons moved with the thermal speed of a classical gas, about $10^5$ m/s at room temperature, and in that case the path between two collisions would be about three nanometres, ten or so distances between neighbouring atoms. The picture seemed consistent: each electron struck the ions almost one after the other.

## Sommerfeld’s correction {#sommerfeld}

The model had a serious flaw, however. A classical gas of electrons ought to contribute to the specific heat of the metal as much as any gas, and measurements showed a contribution a hundred times smaller. In 1927 Arnold Sommerfeld remade the model with quantum mechanics. Electrons obey the Pauli exclusion principle: two electrons cannot occupy the same state, and in a metal they fill the available states up to a maximum energy, the Fermi energy, even at absolute zero. This is the Fermi gas.

There are two consequences for conduction. The electrons that conduct are those close to the Fermi energy, and they move at the Fermi velocity, for copper about $1.6 \times 10^6$ m/s, fifteen times the thermal estimate and almost independent of temperature. The mean free path then becomes $v_F\tau \approx 40$ nanometres, hundreds of interatomic distances. The electrons pass undisturbed through the ordered lattice of ions, a result that quantum mechanics explains by the wave nature of electrons: a perfect, motionless lattice would not deflect them at all. What scatters them is the thermal vibrations of the lattice, which grow with temperature, and the impurities. This is why the resistivity of metals grows with temperature, and why the copper of the village’s cables conducts better in the cold of the planet. The formula $\sigma = ne^2\tau/m$ stays valid, with a more precise meaning for $\tau$.

## Heat and electricity together {#wiedemann}

Drude’s model had a success that surprised his contemporaries. As early as 1853 Gustav Wiedemann and Rudolph Franz had noticed that good conductors of electricity are also good conductors of heat, and that the ratio between thermal conductivity $\kappa$ and electrical conductivity $\sigma$ is almost the same for all metals at a given temperature, and grows in proportion to the absolute temperature. In Drude’s model the same electrons carry both charge and heat, and the ratio $\kappa/\sigma T$ turns out to be a combination of universal constants, independent of the metal.

The numerical value calculated by Drude was close to the measured one, but by a coincidence: two errors of the classical model, on the speed of the electrons and on their specific heat, compensated each other almost exactly. Sommerfeld’s Fermi gas corrected both and gave

$$\frac{\kappa}{\sigma T} = \frac{\pi^2}{3}\left(\frac{k_B}{e}\right)^2 \approx 2.44 \times 10^{-8}\ \text{W}\,\Omega/\text{K}^2,$$

in excellent agreement with measurements on pure metals at room temperature. It is one of the first triumphs of quantum mechanics applied to solids.

::: esercizio The thermal conductivity of copper [medio]
With the Wiedemann–Franz law, what thermal conductivity is predicted for copper at 293 K, with $\sigma = 5.96 \times 10^7$ S/m?
>>> soluzione
$\kappa = 2.44 \times 10^{-8} \cdot 5.96 \times 10^7 \cdot 293 \approx 426$ W/(m·K), close to the measured value of about 400.
:::

## Why metals are shiny {#plasma}

Drude’s model also says what happens when the field oscillates. If the field changes slowly compared with $\tau$, the electrons follow it as in direct current. If it oscillates much faster, the electrons have no time to collide and they oscillate like a system of free charges, which responds to the field by opposing it. There is a characteristic frequency, the plasma frequency,

$$\omega_p = \sqrt{\frac{ne^2}{\varepsilon_0 m}},$$

below which electromagnetic waves are reflected by the metal, and above which they can pass through it. For copper $\omega_p \approx 1.6 \times 10^{16}$ rad/s, which corresponds to a wavelength of about 115 nanometres, in the ultraviolet. All visible light has lower frequencies, and the metal reflects it: this is why metals are shiny. The reddish colour of copper comes from an effect that the free-electron model neglects, the absorption of part of the blue light by more tightly bound electrons.

## Skin depth {#pelle}

A field that oscillates at a frequency lower than $\omega_p$ enters the metal only to a small depth, and the current it produces is concentrated near the surface. For a good conductor the characteristic thickness, the skin depth, is

$$\delta = \sqrt{\frac{2}{\mu_0\sigma\omega}},$$

where $\mu_0 = 4\pi \times 10^{-7}$ H/m is the magnetic constant. In copper, at 50 Hz, $\delta \approx 9$ mm: the cables of the grid use the whole of their cross-section. At 120 MHz, the frequency of the repeater, $\delta \approx 6$ µm: the current of the aerial cable flows in a film a few micrometres thick at the surface of the central conductor. This is why, Ignacio explains, the conductors of high-frequency cables are sometimes made of steel coated with a thin layer of copper or silver: the inner part serves only for strength.

## Summary {#riassunto}

In Drude’s model the electrons are accelerated by the field between one collision and the next and lose in the collisions the velocity they have acquired; the drift velocity turns out proportional to the field, and with it the current density, with $\sigma = ne^2\tau/m$: this is Ohm’s law. The collisions transfer to the lattice the energy of the field, which becomes heat. Sommerfeld corrected the model with the Fermi gas: the electrons that conduct move at the Fermi velocity, and their free path is tens of nanometres, limited by the vibrations of the lattice and by impurities. Below the plasma frequency the metal reflects electromagnetic waves, and alternating currents are concentrated in a surface layer as thick as the skin depth.

## Check questions {#controllo}

::: esercizio Drift in a field [medio]
With $\tau = 2.5 \times 10^{-14}$ s, what drift velocity does an electron of copper acquire in a field of 1 V/m?
>>> soluzione
$v_d = e\tau E/m = 1.602 \times 10^{-19} \cdot 2.5 \times 10^{-14}/9.11 \times 10^{-31} \approx 4.4 \times 10^{-3}$ m/s.
:::

::: esercizio The conductivity of aluminium [medio]
Aluminium has $n \approx 1.8 \times 10^{29}$ m⁻³ and $\sigma \approx 3.8 \times 10^7$ S/m. What is the time between two collisions?
>>> soluzione
$\tau = m\sigma/ne^2 \approx 9.11 \times 10^{-31} \cdot 3.8 \times 10^7/(1.8 \times 10^{29} \cdot 2.57 \times 10^{-38}) \approx 7.5 \times 10^{-15}$ s.
:::

::: esercizio The skin at 50 kHz [avanzato]
What is the skin depth of copper at 50 kHz, a thousand times the mains frequency?
>>> soluzione
$\delta$ is proportional to $1/\sqrt{\omega}$: a thousand times the frequency reduces $\delta$ by a factor of $\sqrt{1000} \approx 32$, from 9 mm to about 0.3 mm.
:::
