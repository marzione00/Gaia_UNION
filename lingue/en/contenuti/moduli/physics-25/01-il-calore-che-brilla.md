---
id: m01
titolo: The heat that glows
sottotitolo: Field chapter on the pillars of the city, where an infrared camera looks for the heat losses of the housing blocks, on the radiation that every body emits according to its temperature, on the black body and the laws of Wien and of Stefan and Boltzmann, on the catastrophe that classical physics predicted, on Planck’s hypothesis and on photons with their energy and momentum
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: black-body radiation and Planck's hypothesis; energy and momentum of the photon; photoelectric effect
fonti: Book of the galaxy, chapter “Photons and quantised energy”, paragraph “The crisis of classical physics and the birth of quanta”, with the sections “Thermal radiation and the black body” and “Photoelectric effect: the discrete energy of radiation”
c-lp: 2.898e-3/T*1e6
c-sp: 5.670e-8*T^4
c-te: ((1-albedo)*flux*1361/(4*5.67e-8))^0.25
c-dt: T-((1-albedo)*flux*1361/(4*5.67e-8))^0.25
---
## The camera on the pillars {#telecamera}

The housing blocks of {{colonia}} are raised on steel pillars, two metres above the permafrost, so that the heat of the houses does not melt the frozen ground that holds them up. Each block is an insulated hull, and a loss of heat through a faulty joint costs energy and can, in the long run, soften the ground under a pillar. Hye-jin Yoon, the base’s sensor engineer, inspects the blocks once a month with an infrared camera, and this time she takes Ottavia Carrara with her. On the screen of the camera the block appears in false colours: dark violet where the walls are cold, orange in a patch beside a door, where a seal has given way. Ottavia asks how a camera can see heat in the dark, and why the same camera, pointed at the clear sky, shows a deep black.

## Every body glows {#emissione}

Every body emits electromagnetic radiation simply because it has a temperature. The charges of its atoms jostle with thermal agitation, and accelerated charges radiate. At room temperature almost all this radiation is infrared, invisible to the eye; a piece of iron heated in a forge begins to glow dark red at around 500 degrees, then orange, then white. Hye-jin’s camera is sensitive to infrared with wavelengths between 8 and 14 micrometres, where bodies at the temperatures of the base emit.

To describe this emission physicists use an ideal model, the black body: a body that absorbs all the radiation it receives, without reflecting any of it. A black body in thermal equilibrium emits a spectrum that depends only on its temperature. A closed cavity with a small hole is a good approximation: the radiation that enters through the hole bounces around inside until it is absorbed, and that which leaves through the hole has the spectrum of the black body. The dark walls of the blocks and human skin behave in the infrared almost like black bodies.

## Two laws for the spectrum {#leggi}

The spectrum of the black body is bell-shaped, with a maximum at a wavelength that shifts towards shorter wavelengths as the temperature grows. Wien’s law says it in one line:

$$\lambda_{\max}\,T = b, \qquad b \approx 2.898 \times 10^{-3}\ \text{m·K}.$$

The permafrost, at the mean temperature of {{Tc|0}} degrees, emits most strongly at around {{lp|1}} micrometres; the outer walls of the blocks, some forty degrees below zero, at around 12.4 micrometres; the warm patch beside the door, at $-10$ degrees, at around 11. Ottavia’s body, at 37 degrees, at around 9.3. The star of the planet, with a surface at about 6550 kelvin, has its maximum at around 440 nanometres, in the blue; the Sun, which is cooler, at around 500.

The second law concerns the total power. A black surface at temperature $T$ emits for every square metre the power

$$\frac{P}{A} = \sigma T^4, \qquad \sigma \approx 5.67 \times 10^{-8}\ \text{W/(m}^2\text{K}^4).$$

This is the Stefan-Boltzmann law, and the fourth power makes it extremely sensitive to temperature. The cold wall, at 233 kelvin, emits about 170 watts per square metre; the warm patch, at 263 kelvin, about 270. A few degrees of difference are enough to make the loss stand out on the screen.

## The balance of the planet {#bilancio-pianeta}

The same laws set the temperature of the whole planet. The planet absorbs the part of the star’s light that its ice does not reflect, and re-emits it into space as infrared radiation, by the Stefan-Boltzmann law. In equilibrium the two powers are equal. The light arrives on the disc of the planet, of area $\pi R^2$, while the infrared leaves from the whole sphere, of area $4\pi R^2$: this is why a factor of four appears in the balance. With the intensity of the star at the planet and the fraction reflected by the ice, more than half, the equilibrium temperature turns out to be about {{te|0}} kelvin.

The measured mean temperature is higher, about {{T|0}} kelvin, by about {{dt|0}} degrees: a difference too large to be a measurement error. The difference comes from the carbon dioxide of the atmosphere, which is transparent to the visible light of the star and opaque to part of the infrared that the ground emits, above all at around 15 micrometres: a share of that radiation is absorbed in the air and partly sent back downwards, and the ground has to warm up more to get rid of the same power. It is the greenhouse effect, the same that on Earth raises the mean temperature by over thirty degrees above the equilibrium value. Hye-jin sees it on the screen of the camera every time she points it at the sky: the air is not completely transparent in the infrared.

::: esercizio Without ice [medio]
If the planet reflected only 30% of the light instead of 54%, how would its equilibrium temperature change?
>>> soluzione
The equilibrium temperature is proportional to the fourth root of the power absorbed: $(0.70/0.46)^{1/4} \approx 1.11$, that is about 11% more, some twenty kelvin.
:::

## The catastrophe {#catastrofe}

At the end of the nineteenth century the shape of the black-body spectrum had been measured precisely, but nobody could explain it. The classical calculation treated the radiation inside a cavity as a set of standing waves, the modes of the cavity, and assigned to each mode the same mean energy, $k_BT$, as the equipartition theorem requires. The number of modes, though, grows without limit as the frequency grows, and the calculation gave an infinite energy, concentrated in the highest frequencies: a hot body should have emitted a boundless quantity of ultraviolet. The result, later called the ultraviolet catastrophe, agreed with the measurements only for low frequencies.

## Planck’s hypothesis {#planck}

In 1900 Max Planck found a formula that described the measured spectrum exactly. To justify it he had to introduce a hypothesis that he himself regarded as a mathematical device: the oscillators of matter that emit and absorb radiation of frequency $f$ can exchange energy only in whole multiples of a minimum quantity,

$$E = hf,$$

where $h \approx 6.626 \times 10^{-34}$ J·s is Planck’s constant, now fixed by definition. With this hypothesis the high-frequency modes, for which a single quantum costs more than the thermal energy available, stay almost dark, and the catastrophe disappears. Planck’s formula contains the laws of Wien and of Stefan and Boltzmann as consequences, and it allowed Planck to obtain from the measurements the value of $h$ and that of Boltzmann’s constant.

## Quanta of light {#fotoni}

In 1905 Albert Einstein took a bolder step than Planck’s: he proposed that light itself is made of quanta, packets of energy $hf$ that move at the speed of light, now called photons. With the relation $f = c/\lambda$, the energy of a photon is

$$E = \frac{hc}{\lambda}, \qquad hc \approx 1240\ \text{eV·nm}.$$

The last form is extremely convenient: a photon of red light at 650 nanometres carries $1240/650 \approx 1.9$ electronvolts, one of blue light at 440 nanometres about 2.8, one of ultraviolet at 250 nanometres almost 5, one of infrared at 10 micrometres only 0.12. A photon also carries momentum, $p = E/c = h/\lambda$, and the radiation pressure that light exerts on surfaces is the sum of the pushes of countless photons.

## The proof of the electrons {#fotoelettrico}

Einstein’s idea explained a phenomenon that waves could not explain, the photoelectric effect. A metal emits electrons when it is lit, but only if the frequency of the light exceeds a threshold that depends on the metal; below the threshold no intensity is enough, above it even an extremely weak light makes some come out at once. For Einstein each electron absorbs a single photon, and uses its energy to overcome the binding to the metal, the work function $\Phi$; the rest becomes kinetic energy:

$$K_{\max} = hf - \Phi.$$

The intensity of the light changes the number of photons, and so the number of electrons emitted, but the frequency sets the energy of each photon, and with it the maximum energy of the electrons. For this explanation Einstein received the Nobel Prize for 1921.

## Summary {#riassunto}

Every body emits radiation according to its temperature; the ideal black body has a spectrum that depends only on $T$, with its maximum at $\lambda_{\max} = b/T$ and a power per unit area $\sigma T^4$. Classical physics, with equipartition, predicted an infinite emission at high frequencies. Planck solved the problem in 1900 by supposing that energy is exchanged in quanta $hf$; Einstein, in 1905, attributed the quanta to light itself. A photon carries the energy $hc/\lambda$, conveniently $1240\ \text{eV·nm}/\lambda$, and the momentum $h/\lambda$. The photoelectric effect, with its frequency threshold and the energy of the electrons independent of the intensity, is explained by the absorption of single photons.

## Check questions {#controllo}

::: esercizio The maximum of the lamp [base]
The filament of an incandescent lamp is at 2800 K. At what wavelength does it emit most strongly, and in which region of the spectrum does this fall?
>>> soluzione
$\lambda_{\max} = 2.898 \times 10^{-3}/2800 \approx 1.03$ µm, in the near infrared: the lamp emits mostly heat.
:::

::: esercizio The green photon [base]
What energy does a photon of 532 nm have, in electronvolts and in joules?
>>> soluzione
$E = 1240/532 \approx 2.33$ eV $\approx 3.7 \times 10^{-19}$ J.
:::

::: esercizio Twice the temperature [medio]
By how much does the power emitted by a black surface grow if its absolute temperature doubles?
>>> soluzione
By a factor of $2^4 = 16$.
:::

::: esercizio The threshold of the metal [medio]
A metal has a work function of 2.3 eV. What is the longest wavelength that can extract electrons, and what maximum kinetic energy do the electrons extracted by light of 400 nm have?
>>> soluzione
$\lambda_0 = 1240/2.3 \approx 540$ nm. At 400 nm the photon carries 3.1 eV, and $K_{\max} = 3.1 - 2.3 = 0.8$ eV.
:::
