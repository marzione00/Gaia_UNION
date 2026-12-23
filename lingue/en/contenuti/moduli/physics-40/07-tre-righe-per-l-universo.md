---
id: m07
titolo: Three lines for the universe
sottotitolo: Proof worked out on the table of the greenhouses, among the registers of the seasons, to derive from a single hypothesis, uniform expansion, the Hubble-Lemaître law, redshift as a ratio between scale factors and the cooling of radiation, and to complete the picture with the range of forces fixed by the mass of their mediators
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:serre
concetti: expansion and the Hubble-Lemaître law; cosmological redshift; cosmic background radiation; mediators and standard model
fonti: Book of the galaxy, chapter “Particles, expansion and the Big Bang”, paragraphs “The standard model”, “The expansion of the universe” and “The cosmic background radiation”
c-yd: year
---
## The greenhouse table {#serre}

In the Marlo greenhouses eight growers produce the food of {{colonia}}. The planet’s year lasts {{yd|0}} Earth days, and the greenhouses follow seasons of their own, noted in a register that takes up half a wall. Teodolinda Sanseverino has asked to borrow the office table for a lesson to Mirko Bellotti and Kesaru. The two youngsters have learned three facts: the galaxies move away with speeds proportional to their distance, their light arrives shifted towards the red, and the background radiation is a black body at less than three kelvins. Teodolinda wants to show that the three facts follow from a single hypothesis, and that three lines of calculation are enough.

## First line: the Hubble-Lemaître law {#hubble}

The hypothesis is that the universe, on a large scale, is homogeneous and expands uniformly: all the distances between distant galaxies grow in the same ratio. The distance between two galaxies can be written as
$$r(t)=a(t)\,x,$$
where $x$ is a fixed distance, measured on a grid that expands with the universe, and $a(t)$ is the **scale factor**, the same for all pairs. The speed of recession is the derivative of the distance:
$$v=\frac{dr}{dt}=\dot a\,x=\frac{\dot a}{a}\,r.$$
The speed is proportional to the distance, with a coefficient $H=\dot a/a$ equal for all galaxies: it is the Hubble-Lemaître law, and the Hubble constant measured today is the value of $H$ at this instant. Kesaru notices that the same relation holds if any galaxy is chosen as the origin, because the distance $x$ between two galaxies is the same for whoever measures it, and this is why the expansion has no centre.

::: figura libro-hubble
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[650,"distance, Mpc"],"y":[225,"velocity, km/s"],"sx":0.56,"sy":0.0028,"xt":[[0,"0"],[250,"250"],[500,"500"],[750,"750"]],"yt":[[0,"0"],[20000,"20,000"],[40000,"40,000"],[60000,"60,000"]]},{"t":"plot","o":[90,250],"sx":0.56,"sy":0.0028,"pts":[[0,0],[1000,67400]],"c":"force2","w":2.4},{"t":"text","p":[492,135.9],"s":"H₀ = 67.4 from the background radiation","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":0.56,"sy":0.0028,"pts":[[0,0],[1000,73000]],"c":"force","w":2.4},{"t":"text","p":[308,158.2],"s":"H₀ = 73.0 from the distance scale","c":"force","size":10,"a":"end"},{"t":"plot","o":[90,250],"sx":0.56,"sy":0.0028,"pts":[[500,33700],[500,36500]],"c":"ax","w":2},{"t":"text","p":[378,151.7],"s":"about 2800 km/s","c":"ax","size":10,"a":"start"}]}
---
The recession velocity of galaxies as a function of distance according to the Hubble-Lemaître law, for the two values of the Hubble constant derived from the background radiation and from the local distance scale. At $500$ megaparsecs the two straight lines differ by almost $3000$ km/s.
:::

## Second line: redshift {#rosso}

The second line concerns light. A wave travelling between galaxies has its maxima separated by one wavelength; that distance too, in the uniform expansion, grows as the scale factor. If the wave is emitted with wavelength $\lambda_e$ when the scale factor is $a_e$, and received when it is $a_0$, one has
$$\frac{\lambda_0}{\lambda_e}=\frac{a_0}{a_e}\quad\Rightarrow\quad1+z=\frac{a_0}{a_e}.$$
The redshift measures directly by how much the universe expanded during the journey of the light. For nearby galaxies, with a short journey, the scale factor grows by little: $a_0\approx a_e(1+H\Delta t)$, and with $\Delta t=r/c$ one finds $z\approx Hr/c=v/c$. The Doppler formula for small speeds reappears as a special case.

## Third line: temperature {#temperatura}

The third line concerns radiation. A black-body spectrum at temperature $T$ has its maximum at a wavelength $\lambda_{\max}$ inversely proportional to $T$, according to Wien’s law. If all wavelengths grow as $a$, $\lambda_{\max}$ too grows as $a$, and the spectrum stays that of a black body, but with a temperature that decreases:
$$T\propto\frac1a,\qquad T=T_0\,(1+z).$$
The radiation emitted when the universe was a thousand times smaller, at about 3000 kelvins, arrives today as a black body at about 3 kelvins. The almost perfect black-body spectrum measured by the satellites has a simple explanation: a black body, uniformly stretched, stays a black body.

## The time of the expansion {#tempo}

Mirko asks how much time has passed. If $\dot a$ had always been constant, the scale factor would grow in proportion to time, and $H=\dot a/a=1/t$: the age of the universe would be $1/H_0$, about 14 billion years for $H_0=70$ kilometres per second per megaparsec. But the expansion is not constant. A universe filled with matter alone slows down, attracted by its own gravity, and the theory gives $a\propto t^{2/3}$, that is $H=2/(3t)$ and an age of two thirds of the Hubble time, about 9.3 billion years: less than the age of the oldest stars. Dark energy, which has made the expansion accelerate in the last few billion years, brings the age back close to $1/H_0$, and the complete models give 13.8 billion years. Teodolinda remarks that this very conflict between ages was one of the first clues that in the universe there was something besides matter.

## A proof from time {#supernove}

Kesaru asks whether the second line, $1+z=a_\text{today}/a_\text{emission}$, can be checked in another way as well. Teodolinda answers that it can: if the expansion lengthens the waves of light, it must lengthen in the same way every interval of time carried by light. A type Ia supernova lights up and fades in a few weeks, with a light curve of known shape. Seen at $z=1$, the same curve must last twice as long, because every signal arrives with a delay that grows during the journey.

The observations of many hundreds of supernovae at different distances, begun in the 1990s, show precisely this: the light curves lengthen by the factor $1+z$, and the spectra too, which change from day to day during the explosion, evolve more slowly in the same proportion. In 2023 the same effect was observed in the brightness variations of extremely distant quasars. A static universe, in which light lost energy for some other reason during its journey, would redden the lines while leaving the duration of phenomena unchanged. Time dilation therefore rules out this alternative and confirms the second line: from one and the same relation come both the wavelengths and the intervals of time.

## One more line: the range of forces {#yukawa}

Before leaving the table, Teodolinda adds a line that concerns particles. The forces between particles are transmitted by exchanging other particles, the mediators. A mediator of mass $m$ can exist for a short time, according to the uncertainty principle, $\Delta t\approx\hbar/(mc^2)$, and in that time it covers at most a distance
$$R\approx c\,\Delta t=\frac{\hbar c}{mc^2}.$$
With $\hbar c\approx197$ MeV fm, the pion, with a mass of 140 MeV, gives about 1.4 femtometres, the range of the nuclear force: it is the reasoning by which Hideki Yukawa, in 1935, predicted the pion twelve years before its discovery. The $W$ bosons, at about 80 GeV, give about $2\cdot10^{-3}$ femtometres, and this is why the weak interaction seems so weak. The photon, which has no mass, gives an infinite range, and the electric force reaches everywhere.

Kesaru gathers up the sheets and points out that, in all, there have been more than three lines. Teodolinda agrees, and proposes naming the lesson after the number of ideas: a uniform expansion, a light that stretches, a mass that decides how far a force reaches.

## Check questions {#controllo}

::: esercizio The constant from the scale factor [medio]
If in an interval of a million years the scale factor grows by 0.007%, what is $H$ in units of inverse time, and in km/s per Mpc? With 1 Mpc $=3.086\times10^{19}$ km.
>>> soluzione
$H=\Delta a/(a\,\Delta t)=7\times10^{-5}/10^6\ \text{years}=7\times10^{-11}$ per year, that is $7\times10^{-11}/3.156\times10^7\approx2.2\times10^{-18}$ s⁻¹. Multiplying by $3.086\times10^{19}$ km one obtains about 68 km/s per Mpc.
:::

::: esercizio The age of a universe of matter [medio]
With $a\propto t^{2/3}$, check that $H=\dot a/a=2/(3t)$. What is the age for $H_0=70$ km/s per Mpc?
>>> soluzione
$\dot a/a=(2/3)t^{-1/3}/t^{2/3}=2/(3t)$. The age is $t=2/(3H_0)=\tfrac23\times14.0\approx9.3$ billion years.
:::

::: esercizio The range of the mediators [base]
With $\hbar c\approx197$ MeV fm, work out the range of mediators with a mass of 140 MeV and of 91,200 MeV.
>>> soluzione
$197/140\approx1.4$ fm for the pion; $197/91{,}200\approx2.2\times10^{-3}$ fm for the $Z$ boson.
:::
