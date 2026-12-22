---
unit: physics-26
titolo: Electromagnetic waves and light pressure
sottotitolo: Light as a wave of electric and magnetic fields, the energy it carries, the inverse-square law, the push it exerts on dust, comets and solar sails, and polarisation
volume: Physics volume
fonte: Original text; main reference D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, 12th ed., modules 33.1-33.4
---

## Before you start {#apertura}

In 1619 Johannes Kepler observed that the tails of comets always point away from the Sun and proposed an explanation that was bold for its time: the light of the Sun pushes the matter of the comet. There was no theory of light able to justify the idea, and for two and a half centuries the proposal remained an intuition. The justification came in 1865, when James Clerk Maxwell showed that the equations of electricity and magnetism admit waves of electric and magnetic fields that propagate in a vacuum at the speed of light. A wave of this kind carries energy and also momentum, and a surface that absorbs or reflects it receives a push.

This chapter opens the part of the volume devoted to astrophysics. Its theme is light as an electromagnetic wave: how it is made, how much energy it carries, how this energy is spread with distance from the source and what pressure it exerts. These are the foundations of everything we know about stars and galaxies, because almost all information about the cosmos arrives in the form of electromagnetic radiation. The same laws explain why the finest dust is expelled from the solar system, why comets have two tails and how a sheet of plastic a few micrometres thick can push a probe without using propellant.

The chapter [Electromagnetic induction](unit:physics-24) introduced Maxwell’s equations and electromagnetic waves in general form; here we take up the essential results and develop their quantitative consequences. The corpuscular aspect of light, photons, is treated in [Photons and quantised energy](unit:physics-25) and returns in the later chapters on telescopes, spectra and stars.

::: obiettivi
- describe a plane electromagnetic wave and the link between electric field, magnetic field and direction of propagation;
- place the main bands in the spectrum and explain which reach the ground and which require space telescopes;
- calculate the intensity of a wave from the maximum value of the electric field and vice versa;
- apply the inverse-square law to derive the luminosity of the Sun from the solar constant;
- calculate the radiation pressure on surfaces that absorb or reflect and compare it with gravity;
- use the ratio between the push of light and gravity to explain the behaviour of dust and of comet tails;
- estimate the acceleration of a solar sail and compare it with the data from IKAROS, LightSail 2 and ACS3;
- apply Malus’s law and describe the polarisation of skylight and of starlight.
:::

## Fields that propagate {#onde}

Maxwell’s equations connect electric and magnetic fields with charges and currents, and contain two links between the fields themselves: a magnetic field that varies in time generates an electric field, according to Faraday’s law, and an electric field that varies in time generates a magnetic field, according to the term that Maxwell added to Ampère’s law. These two links allow the fields to sustain each other even in the absence of charges: a disturbance of the electric field produces a variation of the magnetic field, which in turn produces an electric field further ahead, and so on. The result is a wave.

In a vacuum, far from the source, the simplest wave is the **plane wave**: the fields depend only on the distance along one direction and on time. If the wave propagates along the $x$ axis, the electric field can oscillate along $y$ and the magnetic field along $z$,

$$\begin{aligned}E_y&=E_m\sin(kx-\omega t),\\B_z&=B_m\sin(kx-\omega t),\end{aligned}$$

with wavenumber $k=2\pi/\lambda$ and angular frequency $\omega=2\pi f$. The two fields oscillate in phase, are perpendicular to each other and perpendicular to the direction of propagation: the electromagnetic wave is **transverse**. The direction of propagation is that of the vector product $\vec E\times\vec B$, as figure 1 shows.

::: figura onda
{"w":760,"h":295,"items":[{"t":"arrow","p":[70,150,730,150],"c":"ax","w":1.8,"head":8},{"t":"text","p":[734,168],"s":"x","c":"ax","size":13,"a":"start"},{"t":"poly","pts":[[70,150],[74,142.4],[78,134.8],[82,127.4],[86,120.1],[90,113.1],[94,106.4],[98,100],[102,94.1],[106,88.6],[110,83.5],[114,79.1],[118,75.1],[122,71.8],[126,69.2],[130,67.1],[134,65.8],[138,65.1],[142,65.1],[146,65.8],[150,67.1],[154,69.2],[158,71.8],[162,75.1],[166,79.1],[170,83.5],[174,88.6],[178,94.1],[182,100],[186,106.4],[190,113.1],[194,120.1],[198,127.4],[202,134.8],[206,142.4],[210,150],[214,157.6],[218,165.2],[222,172.6],[226,179.9],[230,186.9],[234,193.6],[238,200],[242,205.9],[246,211.4],[250,216.5],[254,220.9],[258,224.9],[262,228.2],[266,230.8],[270,232.9],[274,234.2],[278,234.9],[282,234.9],[286,234.2],[290,232.9],[294,230.8],[298,228.2],[302,224.9],[306,220.9],[310,216.5],[314,211.4],[318,205.9],[322,200],[326,193.6],[330,186.9],[334,179.9],[338,172.6],[342,165.2],[346,157.6],[350,150],[354,142.4],[358,134.8],[362,127.4],[366,120.1],[370,113.1],[374,106.4],[378,100],[382,94.1],[386,88.6],[390,83.5],[394,79.1],[398,75.1],[402,71.8],[406,69.2],[410,67.1],[414,65.8],[418,65.1],[422,65.1],[426,65.8],[430,67.1],[434,69.2],[438,71.8],[442,75.1],[446,79.1],[450,83.5],[454,88.6],[458,94.1],[462,100],[466,106.4],[470,113.1],[474,120.1],[478,127.4],[482,134.8],[486,142.4],[490,150],[494,157.6],[498,165.2],[502,172.6],[506,179.9],[510,186.9],[514,193.6],[518,200],[522,205.9],[526,211.4],[530,216.5],[534,220.9],[538,224.9],[542,228.2],[546,230.8],[550,232.9],[554,234.2],[558,234.9],[562,234.9],[566,234.2],[570,232.9],[574,230.8],[578,228.2],[582,224.9],[586,220.9],[590,216.5],[594,211.4],[598,205.9],[602,200],[606,193.6],[610,186.9],[614,179.9],[618,172.6],[622,165.2],[626,157.6],[630,150],[634,142.4],[638,134.8],[642,127.4],[646,120.1],[650,113.1],[654,106.4],[658,100],[662,94.1],[666,88.6],[670,83.5],[674,79.1],[678,75.1],[682,71.8],[686,69.2],[690,67.1],[694,65.8],[698,65.1]],"c":"force","w":2.4},{"t":"poly","pts":[[70,150],[71,152.4],[72.1,154.8],[73.2,157.2],[74.4,159.5],[75.7,161.7],[77.1,163.8],[78.6,165.9],[80.3,167.8],[82.1,169.5],[84.2,171.1],[86.5,172.5],[88.9,173.8],[91.7,174.8],[94.6,175.7],[97.8,176.3],[101.3,176.8],[105,177],[109,177],[113.3,176.8],[117.8,176.3],[122.6,175.7],[127.7,174.8],[132.9,173.8],[138.5,172.5],[144.2,171.1],[150.1,169.5],[156.3,167.8],[162.6,165.9],[169.1,163.8],[175.7,161.7],[182.4,159.5],[189.2,157.2],[196.1,154.8],[203,152.4],[210,150],[217,147.6],[223.9,145.2],[230.8,142.8],[237.6,140.5],[244.3,138.3],[250.9,136.2],[257.4,134.1],[263.7,132.2],[269.9,130.5],[275.8,128.9],[281.5,127.5],[287.1,126.2],[292.3,125.2],[297.4,124.3],[302.2,123.7],[306.7,123.2],[311,123],[315,123],[318.7,123.2],[322.2,123.7],[325.4,124.3],[328.3,125.2],[331.1,126.2],[333.5,127.5],[335.8,128.9],[337.9,130.5],[339.7,132.2],[341.4,134.1],[342.9,136.2],[344.3,138.3],[345.6,140.5],[346.8,142.8],[347.9,145.2],[349,147.6],[350,150],[351,152.4],[352.1,154.8],[353.2,157.2],[354.4,159.5],[355.7,161.7],[357.1,163.8],[358.6,165.9],[360.3,167.8],[362.1,169.5],[364.2,171.1],[366.5,172.5],[368.9,173.8],[371.7,174.8],[374.6,175.7],[377.8,176.3],[381.3,176.8],[385,177],[389,177],[393.3,176.8],[397.8,176.3],[402.6,175.7],[407.7,174.8],[412.9,173.8],[418.5,172.5],[424.2,171.1],[430.1,169.5],[436.3,167.8],[442.6,165.9],[449.1,163.8],[455.7,161.7],[462.4,159.5],[469.2,157.2],[476.1,154.8],[483,152.4],[490,150],[497,147.6],[503.9,145.2],[510.8,142.8],[517.6,140.5],[524.3,138.3],[530.9,136.2],[537.4,134.1],[543.7,132.2],[549.9,130.5],[555.8,128.9],[561.5,127.5],[567.1,126.2],[572.3,125.2],[577.4,124.3],[582.2,123.7],[586.7,123.2],[591,123],[595,123],[598.7,123.2],[602.2,123.7],[605.4,124.3],[608.3,125.2],[611.1,126.2],[613.5,127.5],[615.8,128.9],[617.9,130.5],[619.7,132.2],[621.4,134.1],[622.9,136.2],[624.3,138.3],[625.6,140.5],[626.8,142.8],[627.9,145.2],[629,147.6],[630,150],[631,152.4],[632.1,154.8],[633.2,157.2],[634.4,159.5],[635.7,161.7],[637.1,163.8],[638.6,165.9],[640.3,167.8],[642.1,169.5],[644.2,171.1],[646.5,172.5],[648.9,173.8],[651.7,174.8],[654.6,175.7],[657.8,176.3],[661.3,176.8],[665,177]],"c":"force2","w":2.4},{"t":"arrow","p":[105,150,105,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[105,150,81.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[140,150,140,65],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[140,150,107,177],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[175,150,175,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[175,150,151.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[245,150,245,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[245,150,268.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[280,150,280,235],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[280,150,313,123],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[315,150,315,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[315,150,338.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[385,150,385,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[385,150,361.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[420,150,420,65],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[420,150,387,177],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[455,150,455,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[455,150,431.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[525,150,525,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[525,150,548.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[560,150,560,235],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[560,150,593,123],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[595,150,595,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[595,150,618.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[665,150,665,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[665,150,641.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"text","p":[140,55],"s":"E","c":"force","size":15},{"t":"text","p":[108,198],"s":"B","c":"force2","size":15},{"t":"line","p":[280,50,560,50],"c":"muted","w":1.2},{"t":"line","p":[280,44,280,56],"c":"muted","w":1.2},{"t":"line","p":[560,44,560,56],"c":"muted","w":1.2},{"t":"text","p":[420,40],"s":"λ","c":"muted","size":13},{"t":"arrow","p":[560,262,660,262],"c":"accent","w":2.2,"head":8},{"t":"text","p":[610,282],"s":"propagation at speed c","c":"accent","size":11},{"t":"text","p":[150,262],"s":"E ⊥ B ⊥ direction of propagation,  E/B = c","c":"ax","size":11,"a":"start"}]}
---
A plane electromagnetic wave propagating along $x$. The electric field oscillates in the vertical plane, the magnetic field in the horizontal plane; the two fields are in phase and their values are in the ratio $E/B=c$. The relative amplitudes are chosen for legibility.
:::

Substituting these expressions in Maxwell’s equations gives two conditions. The first fixes the speed of propagation, the same for all frequencies in a vacuum:

::: legge Speed of electromagnetic waves
$$c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}=\frac{\omega}{k}=\lambda f$$

The second links the amplitudes of the two fields:

$$\frac{E_m}{B_m}=c$$

Since 1983 the speed of light in a vacuum has been fixed by definition at $c=299{,}792{,}458$ m/s, and the metre is defined from it.
:::

In 1865 Maxwell calculated $1/\sqrt{\mu_0\varepsilon_0}$ with the values of the electric and magnetic constants measured in the laboratory, obtained a value very close to the speed of light measured by Fizeau and Foucault and concluded that light is an electromagnetic wave. Between 1886 and 1888 Heinrich Hertz produced and detected waves of this kind with oscillating circuits, measuring their wavelength and reflection; today the same waves carry communications with the probes in the solar system.

The ratio $E/B=c$ has a practical consequence. In SI units the magnetic field of a wave is very small compared with the electric field expressed in volts per metre: an electric field of $1000$ V/m is accompanied by a magnetic field of about $3.3$ μT, a tenth of the Earth’s magnetic field at the ground. This is why the effects of waves on charges at rest are dominated by the electric field, and a dipole antenna responds to the electric field of the wave.

A real wave departs from the plane wave in two ways. Near the source the wavefronts are curved; a star, seen from very far away, nevertheless produces practically plane fronts, and the waves reach a telescope parallel. Moreover, real light is a superposition of many frequencies and of many directions of the electric field; the monochromatic plane wave is the brick with which every real radiation is built, like the pure notes with which a sound is built.

## The electromagnetic spectrum and the windows of the sky {#spettro}

Maxwell’s equations set no limits to the frequency of the waves. The electromagnetic waves known to us range from wavelengths of thousands of kilometres, like those of the radio storms of the Earth’s magnetosphere, to less than a thousandth of the diameter of an atomic nucleus, like the gamma rays produced by cosmic rays. All these waves together form the **electromagnetic spectrum**, divided by convention into bands: radio waves, microwaves, infrared, visible, ultraviolet, X-rays and gamma rays. The boundaries between the bands are conventional and depend more on detection techniques than on physics: they are all the same wave with different wavelengths.

The human eye responds to a narrow band, between about $380$ and $750$ nm, where the maximum of the Sun’s emission falls and where the Earth’s atmosphere is transparent. The two coincidences have an evolutionary explanation: eyes adapted to the light available. Each wavelength, however, carries different information. Radio waves reveal cold gas and fast electrons in magnetic fields; infrared passes through dust and shows stars being formed and cold planets; X-rays come from the gas at millions of degrees in clusters of galaxies and from the discs around black holes.

The astronomers’ problem is that the atmosphere absorbs a large part of the spectrum. The ozone layer blocks the ultraviolet below about $300$ nm; oxygen and nitrogen absorb X-rays and gamma rays at high altitude; water vapour and carbon dioxide absorb wide bands of the infrared; the ionosphere reflects radio waves longer than some ten metres. Two large **windows** remain, the optical one and the radio one, plus some narrow windows in the near and mid infrared, exploited by high-altitude observatories such as those in the Chilean Andes and on Mauna Kea. Figure 2 summarises the situation.

::: figura spettro
{"w":800,"h":285,"items":[{"t":"axes","o":[90,250],"x":[680,"λ, m"],"y":[175,"altitude, km"],"sx":44,"sy":1.3,"xt":[[0,"10⁻¹²"],[2,"10⁻¹⁰"],[4,"10⁻⁸"],[6,"10⁻⁶"],[8,"10⁻⁴"],[10,"10⁻²"],[12,"10⁰"],[14,"10²"]],"yt":[[0,"0"],[50,"50"],[100,"100"]]},{"t":"poly","pts":[[90,217.5],[134,211],[178,191.5],[222,126.5],[266,81],[288,68],[310,113.5],[323.2,191.5],[329.8,213.6],[332.9,250],[349.6,250],[356.2,244.8],[360.6,250],[371.6,242.2],[380.4,247.4],[389.2,234.4],[395.8,246.1],[402.4,244.8],[411.2,231.8],[420,208.4],[433.2,211],[455.2,226.6],[472.8,237],[486,242.2],[499.2,246.1],[516.8,249.3],[530,250],[662,250],[670.8,198],[679.6,107],[728,107],[728,250],[90,250]],"c":"muted","w":1.2,"close":true,"fill":true},{"t":"poly","pts":[[90,217.5],[134,211],[178,191.5],[222,126.5],[266,81],[288,68],[310,113.5],[323.2,191.5],[329.8,213.6],[332.9,250],[349.6,250],[356.2,244.8],[360.6,250],[371.6,242.2],[380.4,247.4],[389.2,234.4],[395.8,246.1],[402.4,244.8],[411.2,231.8],[420,208.4],[433.2,211],[455.2,226.6],[472.8,237],[486,242.2],[499.2,246.1],[516.8,249.3],[530,250],[662,250],[670.8,198],[679.6,107],[728,107]],"c":"force2","w":2.2},{"t":"line","p":[90,55,90,68],"c":"ax","w":1.2},{"t":"text","p":[112,57],"s":"γ","c":"ax","size":11},{"t":"line","p":[134,55,134,68],"c":"ax","w":1.2},{"t":"text","p":[200,57],"s":"X-rays","c":"ax","size":11},{"t":"line","p":[266,55,266,68],"c":"ax","w":1.2},{"t":"text","p":[301.2,57],"s":"UV","c":"ax","size":11},{"t":"line","p":[336.4,55,336.4,68],"c":"ax","w":1.2},{"t":"line","p":[349.6,55,349.6,68],"c":"ax","w":1.2},{"t":"text","p":[411.2,57],"s":"infrared","c":"ax","size":11},{"t":"line","p":[472.8,55,472.8,68],"c":"ax","w":1.2},{"t":"text","p":[508,57],"s":"micro","c":"ax","size":11},{"t":"line","p":[543.2,55,543.2,68],"c":"ax","w":1.2},{"t":"text","p":[635.6,57],"s":"radio","c":"ax","size":11},{"t":"line","p":[728,55,728,68],"c":"ax","w":1.2},{"t":"rect","p":[336.4,53,13.2,12],"c":"force4","r":1},{"t":"text","p":[343,81],"s":"visible","c":"force4","size":10},{"t":"text","p":[343,240],"s":"optical window","c":"force4","size":10},{"t":"text","p":[596,240],"s":"radio window","c":"force4","size":10},{"t":"text","p":[701.6,97],"s":"ionosphere","c":"muted","size":10},{"t":"text","p":[200,159],"s":"absorption","c":"muted","size":10}]}
---
The electromagnetic spectrum on a logarithmic scale, from radio waves to gamma rays, with the approximate altitude at which the atmosphere absorbs half of the radiation coming from space. Only the optical and radio windows reach sea level; the other bands require balloons, aircraft or satellites.
:::

This is why the astronomy of the second half of the twentieth century became a space enterprise. The Uhuru satellite opened the X-ray sky in 1970; IRAS mapped the infrared sky in 1983; the Hubble Space Telescope has been working since 1990 in the ultraviolet, the visible and the near infrared; the James Webb Space Telescope has been observing in the infrared since 2022 from a position one and a half million kilometres from the Earth. From the ground we continue to observe through the windows, with ever larger radio telescopes and optical telescopes.

The link between wavelength and frequency, $\lambda f=c$, allows us to pass from one description to the other. Radio astronomers speak of frequencies, $1420$ MHz for the line of neutral hydrogen; optical astronomers of wavelengths, $656$ nm for the red line of hydrogen; X-ray astronomers of photon energies, in kiloelectronvolts. The three quantities are linked by the relations $\lambda f=c$ and $E=hf$, and the choice depends on the habits of each field.

## The energy carried and the intensity {#intensita}

An electric field and a magnetic field contain energy: per unit volume, $u_E=\varepsilon_0E^2/2$ and $u_B=B^2/(2\mu_0)$. In an electromagnetic wave the two densities are equal at every point, because $B=E/c$ and $c^2=1/(\mu_0\varepsilon_0)$, and the energy moves with the wave at speed $c$. The power that crosses a unit surface perpendicular to the propagation is described by the **Poynting vector**, introduced by John Henry Poynting in 1884:

$$\vec S=\frac{1}{\mu_0}\,\vec E\times\vec B .$$

In a plane wave $\vec S$ points in the direction of propagation and its magnitude is $EB/\mu_0=E^2/(c\mu_0)$. The instantaneous value oscillates at twice the frequency of the wave, too fast for any detector in the visible; what is measured is the average over time, called the **intensity**.

::: legge Intensity of an electromagnetic wave
The time average of the magnitude of the Poynting vector is

$$I=\frac{E_m^2}{2c\mu_0}=\frac{c\,\varepsilon_0E_m^2}{2}=\frac{E_{\rm rms}^2}{c\mu_0},$$

where $E_m$ is the amplitude of the electric field and $E_{\rm rms}=E_m/\sqrt2$ its root-mean-square value. Intensity is measured in watts per square metre.
:::

The formula allows us to pass from the field to the intensity and back. At the mean distance of the Earth from the Sun, outside the atmosphere, the intensity of sunlight is about $1361$ W/m². Inverting the law gives the amplitude of the electric field,

$$E_m=\sqrt{\frac{2I}{c\,\varepsilon_0}}\approx1.01\cdot10^{3}\ {\rm V/m},$$

and the corresponding magnetic field, $B_m=E_m/c\approx3.4$ μT. These are modest values: an electric field of a thousand volts per metre is common near a monitor or beneath a thundercloud. Sunlight is intense because of the enormous surface it falls on and because of its continuity, more than because of the amplitude of its fields. A laser instead concentrates the power in a thin beam: a $1$ mW pointer over a diameter of $1$ mm produces about $1300$ W/m², as much as the Sun, and a laboratory laser focused onto a few micrometres reaches fields billions of times more intense.

## The inverse square and the solar constant {#quadrato}

A star radiates in all directions. If the space around it is empty, the energy emitted every second crosses without loss any sphere centred on the star; the area of a sphere of radius $d$ is $4\pi d^2$, so the intensity decreases with the square of the distance.

::: legge Inverse-square law
A source that emits the power $L$ equally in all directions produces, at distance $d$, the intensity

$$I=\frac{L}{4\pi d^2}.$$

The total power $L$ of a star is called its **luminosity**; the intensity received is also called the **flux**.
:::

The law has two opposite uses. If the distance is known, the measured intensity gives the luminosity; if the luminosity is known, the measured intensity gives the distance. The second use underlies the “standard candles” with which the distances of galaxies are measured, from Cepheids to type Ia supernovae, which return in the chapter [Particles, expansion and the Big Bang](unit:physics-40).

For the Sun the quantity measured is the **total solar irradiance**, the intensity received at one astronomical unit, $1\ {\rm AU}=1.496\cdot10^{11}$ m, outside the atmosphere. The historical value of about $1366$ W/m² was corrected in 2011, when Greg Kopp and Judith Lean showed that the older instruments overestimated the radiation because of light scattered inside the radiometers: the current value, measured by the TIM instrument of the SORCE satellite and confirmed by later missions, is $1360.8\pm0.5$ W/m² at the minimum of the solar cycle. In 2015 the International Astronomical Union adopted the nominal value $S_0=1361$ W/m². During the eleven-year cycle the irradiance varies by about one part in a thousand.

From the solar constant and the distance follows the luminosity of the Sun:

$$\begin{aligned}L_\odot&=4\pi d^2S_0=4\pi(1.496\cdot10^{11}\ {\rm m})^2\\&\quad\cdot1361\ {\rm W/m^2}\approx3.83\cdot10^{26}\ {\rm W},\end{aligned}$$

in agreement with the nominal value adopted by the International Astronomical Union, $3.828\cdot10^{26}$ W. Every second the Sun emits an energy equal to what humanity consumes in more than half a million years.

Figure 3 shows the solar intensity at the distance of the planets. Mercury, at $0.39$ AU, receives about $9100$ W/m², more than six times as much as the Earth; Jupiter, at $5.2$ AU, about $50$ W/m²; Neptune, at $30$ AU, about $1.5$ W/m², nine hundred times less than the Earth. These numbers fix the temperature of the planets, the power available for the solar panels of probes and the difficulty of observing distant bodies, which reflect a light that is already faint.

::: figura quadrato
{"w":760,"h":300,"items":[{"t":"axes","o":[90,262],"x":[640,"distance from the Sun, AU"],"y":[240,"intensity, W/m²"],"sx":180,"sy":36,"xt":[[0,"0.1"],[1,"1"],[2,"10"]],"yt":[[0,"10⁻¹"],[1,"10⁰"],[2,"10¹"],[3,"10²"],[4,"10³"],[5,"10⁴"],[6,"10⁵"]]},{"t":"plot","o":[90,262],"sx":180,"sy":36,"pts":[[0,6.1338581],[0.05,6.0338581],[0.1,5.9338581],[0.15,5.8338581],[0.2,5.7338581],[0.25,5.6338581],[0.3,5.5338581],[0.35,5.4338581],[0.4,5.3338581],[0.45,5.2338581],[0.5,5.1338581],[0.55,5.0338581],[0.6,4.9338581],[0.65,4.8338581],[0.7,4.7338581],[0.75,4.6338581],[0.8,4.5338581],[0.85,4.4338581],[0.9,4.3338581],[0.95,4.2338581],[1,4.1338581],[1.05,4.0338581],[1.1,3.9338581],[1.15,3.8338581],[1.2,3.7338581],[1.25,3.6338581],[1.3,3.5338581],[1.35,3.4338581],[1.4,3.3338581],[1.45,3.2338581],[1.5,3.1338581],[1.55,3.0338581],[1.6,2.9338581],[1.65,2.8338581],[1.7,2.7338581],[1.75,2.6338581],[1.8,2.5338581],[1.85,2.4338581],[1.9,2.3338581],[1.95,2.2338581],[2,2.1338581],[2.05,2.0338581],[2.1,1.9338581],[2.15,1.8338581],[2.2,1.7338581],[2.25,1.6338581],[2.3,1.5338581],[2.35,1.4338581],[2.4,1.3338581],[2.45,1.2338581],[2.5,1.1338581],[2.55,1.0338581],[2.6,0.9338581],[2.65,0.8338581],[2.7,0.7338581],[2.75,0.6338581],[2.8,0.5338581],[2.85,0.4338581],[2.9,0.3338581],[2.95,0.2338581],[3,0.1338581]],"c":"force2","w":2.2},{"t":"circle","p":[195.8,83.5,4],"c":"force"},{"t":"text","p":[203.8,75.5],"s":"Mercury","c":"ax","size":10,"a":"start"},{"t":"circle","p":[244.6,103,4],"c":"force"},{"t":"text","p":[236.6,119],"s":"Venus","c":"ax","size":10,"a":"end"},{"t":"circle","p":[270,113.2,4],"c":"force"},{"t":"text","p":[278,105.2],"s":"Earth","c":"ax","size":10,"a":"start"},{"t":"circle","p":[302.9,126.4,4],"c":"force"},{"t":"text","p":[310.9,118.4],"s":"Mars","c":"ax","size":10,"a":"start"},{"t":"circle","p":[398.9,164.8,4],"c":"force"},{"t":"text","p":[406.9,156.8],"s":"Jupiter","c":"ax","size":10,"a":"start"},{"t":"circle","p":[446.3,183.7,4],"c":"force"},{"t":"text","p":[454.3,199.7],"s":"Saturn","c":"ax","size":10,"a":"start"},{"t":"circle","p":[501,205.6,4],"c":"force"},{"t":"text","p":[509,197.6],"s":"Uranus","c":"ax","size":10,"a":"start"},{"t":"circle","p":[536.1,219.6,4],"c":"force"},{"t":"text","p":[544.1,211.6],"s":"Neptune","c":"ax","size":10,"a":"start"},{"t":"line","p":[558.4,228.5,575.8,235.5],"c":"force3","w":6},{"t":"text","p":[553.6,258.2],"s":"Kuiper belt","c":"force3","size":10,"a":"end"},{"t":"text","p":[126,215.2],"s":"slope −2","c":"muted","size":11,"a":"start"}]}
---
Intensity of sunlight as a function of the distance from the Sun, on logarithmic scales, with the planets and the Kuiper belt. The straight line of slope $-2$ is the inverse-square law: every factor of ten in distance reduces the intensity by a factor of one hundred.
:::

The technical consequence is immediate. The Juno probe, in orbit around Jupiter since 2016, is the first solar-powered mission to operate around Jupiter: it carries three wings with a total area of more than $60$ m², which at the Earth’s distance would supply about $14$ kW and at Jupiter about $500$ W. The probes that head further out, such as New Horizons towards Pluto, instead use radioisotope generators, because at $30$ AU a panel would have to be nine hundred times larger to give the same power.

## Light pushes: radiation pressure {#pressione}

An electromagnetic wave that strikes a surface also carries momentum. A simple argument shows why: the electric field of the wave sets the charges of the material in motion along the direction of the field, and the magnetic field acts on these moving charges with a force $q\vec v\times\vec B$ directed along the propagation. The complete calculation gives a general result: a wave that carries the energy $U$ also carries the momentum $U/c$.

::: legge Radiation pressure
A surface perpendicular to a beam of intensity $I$ receives the pressure

$$\begin{aligned}p&=\frac{I}{c}&&\text{if it absorbs all the light},\\p&=\frac{2I}{c}&&\text{if it reflects it all}.\end{aligned}$$

In reflection the momentum of the light is reversed, and the change is double. For a surface of area $A$ the force is $F=pA$.
:::

The pressure of light is tiny. At one astronomical unit from the Sun it is $1361/c\approx4.5$ μPa for a black surface and $9.1$ μPa for a perfect mirror: about twenty billion times less than atmospheric pressure at sea level. This is why it was measured only at the beginning of the twentieth century, by Pyotr Lebedev in Moscow and by Ernest Nichols and Gordon Hull in the United States, with torsion balances in a vacuum in which the effect had to be carefully separated from the forces due to the heated residual gas.

On the whole Earth sunlight exerts a force of

$$F=\frac{I}{c}\,\pi R_\oplus^2\approx5.8\cdot10^{8}\ {\rm N},$$

equal to the weight of about sixty thousand tonnes. The gravitational attraction of the Sun on the Earth is about $3.5\cdot10^{22}$ N, some sixty trillion times greater. For a planet the pressure of light is irrelevant; for a dust grain of one micrometre the two forces become comparable, and this changes the fate of dust in the solar system.

## Dust, comets and the ratio between light and gravity {#polvere}

For a spherical grain of radius $s$ and density $\rho$ at distance $r$ from the Sun, the force due to light is the pressure $I/c$ multiplied by the cross-section $\pi s^2$, with an efficiency factor $Q_{\rm pr}$ that is about $1$ for grains larger than the wavelength and decreases for much smaller grains. Gravity is $GMm/r^2$, with $m=\tfrac43\pi s^3\rho$. Both forces decrease as $1/r^2$, and their ratio depends only on the grain:

::: legge Ratio between radiation pressure and gravity
$$\beta=\frac{F_{\rm rad}}{F_{\rm grav}}=\frac{3L_\odot Q_{\rm pr}}{16\pi GM_\odot c\,\rho\,s}$$

With $\rho$ in grams per cubic centimetre and $s$ in micrometres it is about $\beta\approx0.57\,Q_{\rm pr}/(\rho s)$. The ratio does not depend on the distance from the Sun.
:::

A grain with $\beta>0$ moves as if the Sun had a mass reduced by the factor $1-\beta$. If $\beta>1$ light wins and the grain is expelled from the solar system. Even smaller values are enough, if the grain comes from a moving body: a grain released by a body in circular orbit keeps the velocity of the body, but feels a reduced gravity, and becomes unbound when $\beta>1/2$. For a silicate grain with $\rho\approx2.5$ g/cm³ and $Q_{\rm pr}\approx1$ the threshold falls at a radius of about half a micrometre: the finest dust produced by collisions between asteroids and by comets leaves the solar system in a few decades, and the probes that measure dust detect it as a flow directed outwards.

Figure 4 shows how $\beta$ varies with the radius of the grain. For grains much smaller than the wavelength of sunlight, around $0.5$ μm, the efficiency $Q_{\rm pr}$ collapses because the light goes round the grain without being absorbed; the ratio thus reaches a maximum for radii of a few tenths of a micrometre and then decreases. The exact shape of the curve depends on the material: carbon, which absorbs well, reaches larger values of $\beta$ than silicates.

::: figura beta
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[640,"radius of the grain, μm"],"y":[220,"β"],"sx":150,"sy":100,"xt":[[0,"0.01"],[1,"0.1"],[2,"1"],[3,"10"]],"yt":[[0,"0"],[0.5,"0.5"],[1,"1"],[1.5,"1.5"],[2,"2"]]},{"t":"plot","o":[90,250],"sx":150,"sy":100,"pts":[[1.08,1.8964214],[1.12,1.7295569],[1.16,1.5773746],[1.2,1.4385827],[1.24,1.3120031],[1.28,1.196561],[1.32,1.0912766],[1.36,0.9952561],[1.4,0.9076843],[1.44,0.827818],[1.48,0.754979],[1.52,0.688549],[1.56,0.6279641],[1.6,0.5727101],[1.64,0.5223178],[1.68,0.4763595],[1.72,0.434445],[1.76,0.3962186],[1.8,0.3613556],[1.84,0.3295603],[1.88,0.3005625],[1.92,0.2741163],[1.96,0.249997],[2,0.228],[2.04,0.2079385],[2.08,0.1896421],[2.12,0.1729557],[2.16,0.1577375],[2.2,0.1438583],[2.24,0.1312003],[2.28,0.1196561],[2.32,0.1091277],[2.36,0.0995256],[2.4,0.0907684],[2.44,0.0827818],[2.48,0.0754979],[2.52,0.0688549],[2.56,0.0627964],[2.6,0.057271],[2.64,0.0522318],[2.68,0.047636],[2.72,0.0434445],[2.76,0.0396219],[2.8,0.0361356],[2.84,0.032956],[2.88,0.0300563],[2.92,0.0274116],[2.96,0.0249997],[3,0.0228],[3.04,0.0207938],[3.08,0.0189642],[3.12,0.0172956],[3.16,0.0157737],[3.2,0.0143858],[3.24,0.01312],[3.28,0.0119656],[3.32,0.0109128],[3.36,0.0099526],[3.4,0.0090768],[3.44,0.0082782],[3.48,0.0075498],[3.52,0.0068855],[3.56,0.0062796],[3.6,0.0057271],[3.64,0.0052232],[3.68,0.0047636],[3.72,0.0043445],[3.76,0.0039622],[3.8,0.0036136],[3.84,0.0032956],[3.88,0.0030056],[3.92,0.0027412],[3.96,0.0025],[4,0.00228]],"c":"muted","w":2,"dash":true},{"t":"plot","o":[90,250],"sx":150,"sy":100,"pts":[[0,0.0568579],[0.04,0.062312],[0.08,0.0682823],[0.12,0.0748156],[0.16,0.081962],[0.2,0.0897751],[0.24,0.0983124],[0.28,0.1076343],[0.32,0.1178043],[0.36,0.1288884],[0.4,0.1409541],[0.44,0.1540692],[0.48,0.1683],[0.52,0.1837089],[0.56,0.2003516],[0.6,0.2182726],[0.64,0.2375003],[0.68,0.2580407],[0.72,0.2798696],[0.76,0.3029239],[0.8,0.3270913],[0.84,0.3522002],[0.88,0.3780089],[0.92,0.4041964],[0.96,0.4303573],[1,0.456],[1.04,0.4805543],[1.08,0.5033869],[1.12,0.5238288],[1.16,0.5412124],[1.2,0.554917],[1.24,0.5644178],[1.28,0.5693324],[1.32,0.5694567],[1.36,0.5647855],[1.4,0.5555129],[1.44,0.542013],[1.48,0.5248043],[1.52,0.5045038],[1.56,0.4817778],[1.6,0.4572963],[1.64,0.4316951],[1.68,0.4055482],[1.72,0.3793514],[1.76,0.3535147],[1.8,0.3283632],[1.84,0.3041425],[1.88,0.2810277],[1.92,0.2591338],[1.96,0.2385262],[2,0.2192308],[2.04,0.201243],[2.08,0.1845354],[2.12,0.1690642],[2.16,0.1547743],[2.2,0.1416033],[2.24,0.1294852],[2.28,0.1183522],[2.32,0.1081368],[2.36,0.0987728],[2.4,0.0901966],[2.44,0.0823476],[2.48,0.0751682],[2.52,0.0686046],[2.56,0.0626064],[2.6,0.0571268],[2.64,0.0521224],[2.68,0.0475529],[2.72,0.0433815],[2.76,0.0395741],[2.8,0.0360993],[2.84,0.0329285],[2.88,0.0300354],[2.92,0.0273958],[2.96,0.0249877],[3,0.0227909],[3.04,0.0207869],[3.08,0.018959],[3.12,0.0172916],[3.16,0.0157707],[3.2,0.0143835],[3.24,0.0131183],[3.28,0.0119643],[3.32,0.0109118],[3.36,0.0099518],[3.4,0.0090763],[3.44,0.0082777],[3.48,0.0075495],[3.52,0.0068852],[3.56,0.0062795],[3.6,0.005727],[3.64,0.0052231],[3.68,0.0047635],[3.72,0.0043444],[3.76,0.0039621],[3.8,0.0036135],[3.84,0.0032956],[3.88,0.0030056],[3.92,0.0027411],[3.96,0.0025],[4,0.00228]],"c":"force2","w":2.4},{"t":"line","p":[90,200,690,200],"c":"force3","w":1.3,"dash":true},{"t":"text","p":[682.5,194],"s":"β = 1/2","c":"force3","size":10,"a":"end"},{"t":"line","p":[90,150,690,150],"c":"force3","w":1.3,"dash":true},{"t":"text","p":[682.5,144],"s":"β = 1","c":"force3","size":10,"a":"end"},{"t":"text","p":[297,65],"s":"Q = 1","c":"muted","size":10,"a":"start"},{"t":"text","p":[180,238],"s":"reduced efficiency","c":"force2","size":10,"a":"start"},{"t":"text","p":[412.5,175],"s":"above β = 1/2: expelled if released from a circular orbit","c":"ax","size":10,"a":"start"}]}
---
Ratio $\beta$ between the pressure of sunlight and gravity for spherical silicate grains ($\rho=2.5$ g/cm³), in the simple form with $Q_{\rm pr}=1$ and with a schematic reduction of the efficiency for grains smaller than $0.2$ μm. Above the line $\beta=1/2$ a grain released by a body in circular orbit leaves the solar system.
:::

Comets make this effect visible. When a comet approaches the Sun the ice sublimates and releases gas and dust. The gas is ionised by ultraviolet radiation and dragged along by the solar wind, the flow of charged particles that the Sun emits continuously: it forms a straight **ion tail**, bluish because of the emission of carbon monoxide ions, which points away from the Sun. It was precisely the study of these tails that led Ludwig Biermann to propose in 1951 the existence of a continuous wind of particles from the Sun, confirmed by the first probes ten years later. Dust instead feels the pressure of light: each grain follows an orbit of its own with reduced gravity, and the grains arrange themselves in a broad, curved **dust tail**, yellow because it scatters sunlight. Kepler’s intuition was correct for this second tail.

Light also produces a subtler effect. A grain in orbit absorbs the light that arrives from the Sun and re-emits it in all directions in its own reference frame; because of the aberration due to the orbital motion, the absorbed light has a small component opposite to the velocity. The grain thus loses angular momentum and slowly spirals towards the Sun: this is the **Poynting-Robertson effect**. The time to fall from a circular orbit of radius $r$ is about

$$t\approx\frac{400\ {\rm years}}{\beta}\left(\frac{r}{1\ {\rm AU}}\right)^2,$$

so a grain with $\beta=0.1$ starting from the Earth’s orbit reaches the Sun in about four thousand years. Interplanetary dust, seen at night as zodiacal light, must therefore be continually replenished by comets and asteroids.

## Solar sails {#vele}

A solar sail is a thin, reflecting membrane that uses the pressure of light as propulsion. The thrust is small but continuous and requires no propellant; over long times it accumulates changes in velocity that no chemical engine could give with the same mass. For a perfectly reflecting sail perpendicular to the Sun, the force is $2IA/c$ and the acceleration depends on the ratio between the total mass and the area of the sail, the **areal density** $\sigma$:

$$a=\frac{2S_0}{c\,\sigma}\left(\frac{1\ {\rm AU}}{r}\right)^2.$$

The value at one astronomical unit is called the **characteristic acceleration** of the sail. Figure 5 shows how it varies with distance for three areal densities: approaching the Sun increases the thrust considerably, and every gram per square metre saved counts.

::: figura vela
{"w":760,"h":300,"items":[{"t":"axes","o":[90,262],"x":[640,"distance from the Sun, AU"],"y":[240,"acceleration, mm/s²"],"sx":110,"sy":46,"xt":[[0,"0"],[1,"1"],[2,"2"],[3,"3"],[4,"4"]],"yt":[[0,"10⁻³"],[1,"10⁻²"],[2,"10⁻¹"],[3,"10⁰"],[4,"10¹"]]},{"t":"plot","o":[90,262],"sx":110,"sy":46,"pts":[[0.3,4.3048549],[0.35,4.1709613],[0.4,4.0549774],[0.45,3.9526724],[0.5,3.8611574],[0.55,3.778372],[0.6,3.7027949],[0.65,3.6332707],[0.7,3.5689013],[0.75,3.5089749],[0.8,3.4529174],[0.85,3.4002596],[0.9,3.3506124],[0.95,3.3036502],[1,3.2590974],[1.05,3.2167188],[1.1,3.176312],[1.15,3.1377017],[1.2,3.1007349],[1.25,3.0652774],[1.3,3.0312107],[1.35,2.9984299],[1.4,2.9668413],[1.45,2.9363614],[1.5,2.9069149],[1.55,2.878434],[1.6,2.8508574],[1.65,2.8241295],[1.7,2.7981996],[1.75,2.7730213],[1.8,2.7485524],[1.85,2.724754],[1.9,2.7015902],[1.95,2.6790282],[2,2.6570374],[2.05,2.6355897],[2.1,2.6146588],[2.15,2.5942205],[2.2,2.5742521],[2.25,2.5547324],[2.3,2.5356417],[2.35,2.5169617],[2.4,2.4986749],[2.45,2.4807652],[2.5,2.4632174],[2.55,2.4460171],[2.6,2.4291507],[2.65,2.4126057],[2.7,2.3963699],[2.75,2.380432],[2.8,2.3647814],[2.85,2.3494077],[2.9,2.3343014],[2.95,2.3194534],[3,2.3048549],[3.05,2.2904977],[3.1,2.276374],[3.15,2.2624763],[3.2,2.2487975],[3.25,2.2353307],[3.3,2.2220695],[3.35,2.2090078],[3.4,2.1961396],[3.45,2.1834592],[3.5,2.1709613],[3.55,2.1586407],[3.6,2.1464924],[3.65,2.1345117],[3.7,2.122694],[3.75,2.1110349],[3.8,2.0995302],[3.85,2.088176],[3.9,2.0769682],[3.95,2.0659032],[4,2.0549774],[4.05,2.0441874],[4.1,2.0335297],[4.15,2.0230012],[4.2,2.0125988],[4.25,2.0023196],[4.3,1.9921605],[4.35,1.9821189],[4.4,1.9721921],[4.45,1.9623774],[4.5,1.9526724],[4.55,1.9430746],[4.6,1.9335818],[4.65,1.9241915],[4.7,1.9149017],[4.75,1.9057102],[4.8,1.8966149],[4.85,1.8876139],[4.9,1.8787053],[4.95,1.869887],[5,1.8611574]],"c":"force","w":2.2},{"t":"text","p":[637.8,168.2],"s":"σ = 5 g/m²","c":"force","size":10,"a":"end"},{"t":"plot","o":[90,262],"sx":110,"sy":46,"pts":[[0.3,4.0038249],[0.35,3.8699313],[0.4,3.7539474],[0.45,3.6516424],[0.5,3.5601274],[0.55,3.477342],[0.6,3.4017649],[0.65,3.3322407],[0.7,3.2678713],[0.75,3.2079449],[0.8,3.1518874],[0.85,3.0992296],[0.9,3.0495824],[0.95,3.0026202],[1,2.9580674],[1.05,2.9156888],[1.1,2.875282],[1.15,2.8366717],[1.2,2.7997049],[1.25,2.7642474],[1.3,2.7301807],[1.35,2.6973999],[1.4,2.6658113],[1.45,2.6353314],[1.5,2.6058849],[1.55,2.577404],[1.6,2.5498275],[1.65,2.5230995],[1.7,2.4971696],[1.75,2.4719913],[1.8,2.4475224],[1.85,2.423724],[1.9,2.4005602],[1.95,2.3779982],[2,2.3560074],[2.05,2.3345597],[2.1,2.3136288],[2.15,2.2931905],[2.2,2.2732221],[2.25,2.2537024],[2.3,2.2346117],[2.35,2.2159317],[2.4,2.1976449],[2.45,2.1797352],[2.5,2.1621874],[2.55,2.1449871],[2.6,2.1281207],[2.65,2.1115757],[2.7,2.0953399],[2.75,2.079402],[2.8,2.0637514],[2.85,2.0483777],[2.9,2.0332714],[2.95,2.0184234],[3,2.0038249],[3.05,1.9894677],[3.1,1.975344],[3.15,1.9614463],[3.2,1.9477675],[3.25,1.9343007],[3.3,1.9210395],[3.35,1.9079778],[3.4,1.8951096],[3.45,1.8824292],[3.5,1.8699313],[3.55,1.8576107],[3.6,1.8454624],[3.65,1.8334817],[3.7,1.821664],[3.75,1.8100049],[3.8,1.7985002],[3.85,1.787146],[3.9,1.7759382],[3.95,1.7648732],[4,1.7539474],[4.05,1.7431574],[4.1,1.7324997],[4.15,1.7219712],[4.2,1.7115688],[4.25,1.7012896],[4.3,1.6911305],[4.35,1.6810889],[4.4,1.6711621],[4.45,1.6613474],[4.5,1.6516424],[4.55,1.6420446],[4.6,1.6325518],[4.65,1.6231615],[4.7,1.6138717],[4.75,1.6046802],[4.8,1.5955849],[4.85,1.5865839],[4.9,1.5776753],[4.95,1.568857],[5,1.5601274]],"c":"force2","w":2.2},{"t":"text","p":[486,193.1],"s":"σ = 10 g/m²","c":"force2","size":10},{"t":"plot","o":[90,262],"sx":110,"sy":46,"pts":[[0.3,3.3048549],[0.35,3.1709613],[0.4,3.0549774],[0.45,2.9526724],[0.5,2.8611574],[0.55,2.778372],[0.6,2.7027949],[0.65,2.6332707],[0.7,2.5689013],[0.75,2.5089749],[0.8,2.4529174],[0.85,2.4002596],[0.9,2.3506124],[0.95,2.3036502],[1,2.2590974],[1.05,2.2167188],[1.1,2.176312],[1.15,2.1377017],[1.2,2.1007349],[1.25,2.0652774],[1.3,2.0312107],[1.35,1.9984299],[1.4,1.9668413],[1.45,1.9363614],[1.5,1.9069149],[1.55,1.878434],[1.6,1.8508574],[1.65,1.8241295],[1.7,1.7981996],[1.75,1.7730213],[1.8,1.7485524],[1.85,1.724754],[1.9,1.7015902],[1.95,1.6790282],[2,1.6570374],[2.05,1.6355897],[2.1,1.6146588],[2.15,1.5942205],[2.2,1.5742521],[2.25,1.5547324],[2.3,1.5356417],[2.35,1.5169617],[2.4,1.4986749],[2.45,1.4807652],[2.5,1.4632174],[2.55,1.4460171],[2.6,1.4291507],[2.65,1.4126057],[2.7,1.3963699],[2.75,1.380432],[2.8,1.3647814],[2.85,1.3494077],[2.9,1.3343014],[2.95,1.3194534],[3,1.3048549],[3.05,1.2904977],[3.1,1.276374],[3.15,1.2624763],[3.2,1.2487975],[3.25,1.2353307],[3.3,1.2220695],[3.35,1.2090078],[3.4,1.1961396],[3.45,1.1834592],[3.5,1.1709613],[3.55,1.1586407],[3.6,1.1464924],[3.65,1.1345117],[3.7,1.122694],[3.75,1.1110349],[3.8,1.0995302],[3.85,1.088176],[3.9,1.0769682],[3.95,1.0659032],[4,1.0549774],[4.05,1.0441874],[4.1,1.0335297],[4.15,1.0230012],[4.2,1.0125988],[4.25,1.0023196],[4.3,0.9921605],[4.35,0.9821189],[4.4,0.9721921],[4.45,0.9623774],[4.5,0.9526724],[4.55,0.9430746],[4.6,0.9335818],[4.65,0.9241915],[4.7,0.9149017],[4.75,0.9057102],[4.8,0.8966149],[4.85,0.8876139],[4.9,0.8787053],[4.95,0.869887],[5,0.8611574]],"c":"force4","w":2.2},{"t":"text","p":[637.8,214.2],"s":"σ = 50 g/m²","c":"force4","size":10,"a":"end"},{"t":"circle","p":[200,236.7,5],"c":"accent"},{"t":"text","p":[210,240.7],"s":"IKAROS, measured thrust","c":"accent","size":10,"a":"start"}]}
---
Acceleration of an ideal sail, perfectly reflecting and perpendicular to the light, as a function of the distance from the Sun for areal densities of $5$, $10$ and $50$ g/m². The scale is logarithmic. The model in the lab of the unit calculates the same curve.
:::

With $\sigma=10$ g/m², which includes the sail and the payload, the characteristic acceleration is about $0.91$ mm/s². It seems little, but in one day the velocity increases by about $78$ m/s and in one year by almost $29$ km/s, if the sail stayed at one astronomical unit. Real sails are heavier, because they carry structures, electronics and instruments, and reach smaller accelerations.

The first solar sail in interplanetary flight was IKAROS of the Japanese space agency JAXA, launched on 21 May 2010 towards Venus. Its square sail with a side of $14$ m, with an area of $196$ m², spun in order to stay taut and carried thin-film solar cells. On 9 July 2010 JAXA announced that it had measured, by Doppler tracking of the probe, a thrust of $1.12$ mN, equal to the expected value. For a probe of about $315$ kg the acceleration is about $3.6\cdot10^{-6}$ m/s²: the overall areal density is high, about $1.6$ kg/m², because the body of the probe weighs much more than the sail. The measured thrust is about $63$ per cent of that of an ideal sail of the same area at one astronomical unit, a difference explained by the imperfect reflection of the membrane and by its inclination with respect to the Sun’s rays.

In 2019 the Planetary Society launched LightSail 2, a small satellite of about $5$ kg with a Mylar sail of $32$ m², $4.5$ μm thick. After the sail was opened, on 23 July 2019, the satellite raised the highest point of its orbit by about $1.7$ km in four days, turning the sail towards the Sun in one half of the orbit and edge-on in the other. It was the first demonstration of sailing flight in Earth orbit; the satellite re-entered the atmosphere on 17 November 2022, after three and a half years. In April 2024 NASA launched ACS3, a small satellite that in August of the same year opened a sail of about $80$ m² supported by four booms of composite material $7$ m long, lighter and more stable than the metal booms of earlier sails.

## Polarisation {#polarizzazione}

In a plane wave the electric field oscillates along a fixed direction: the wave is **linearly polarised**, and the plane that contains the electric field and the direction of propagation is called the plane of polarisation. The light of a bulb or of the Sun is instead the sum of a very large number of waves emitted by independent atoms, with field directions that change at random in extremely short times: it is **unpolarised**.

A **polariser** is a material that transmits only the component of the electric field parallel to one direction, its axis. Unpolarised light that passes through it loses half of its intensity and comes out polarised along the axis. If instead the light is already polarised and its field forms an angle $\theta$ with the axis, the component $E\cos\theta$ passes, and the intensity, proportional to the square of the field, becomes

$$I=I_0\cos^2\theta .$$

This is **Malus’s law**, named after the French physicist who formulated it in 1809. Two polarisers with perpendicular axes extinguish the light; if a third is inserted between the two, inclined at $45°$, part of the light passes again, because each polariser projects the field onto its own direction. Figure 6 shows the trend.

::: figura malus
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[660,"angle θ, degrees"],"y":[220,"I/I₀"],"sx":3.4,"sy":200,"xt":[[0,"0"],[45,"45"],[90,"90"],[135,"135"]],"yt":[[0,"0"],[0.5,"0.5"],[1,"1"]]},{"t":"plot","o":[90,250],"sx":3.4,"sy":200,"pts":[[0,1],[2,0.998782],[4,0.995134],[6,0.9890738],[8,0.9806308],[10,0.9698463],[12,0.9567727],[14,0.9414738],[16,0.924024],[18,0.9045085],[20,0.8830222],[22,0.8596699],[24,0.8345653],[26,0.8078307],[28,0.7795965],[30,0.75],[32,0.7191856],[34,0.6873033],[36,0.6545085],[38,0.6209609],[40,0.5868241],[42,0.5522642],[44,0.5174497],[46,0.4825503],[48,0.4477358],[50,0.4131759],[52,0.3790391],[54,0.3454915],[56,0.3126967],[58,0.2808144],[60,0.25],[62,0.2204035],[64,0.1921693],[66,0.1654347],[68,0.1403301],[70,0.1169778],[72,0.0954915],[74,0.075976],[76,0.0585262],[78,0.0432273],[80,0.0301537],[82,0.0193692],[84,0.0109262],[86,0.004866],[88,0.001218],[90,0],[92,0.001218],[94,0.004866],[96,0.0109262],[98,0.0193692],[100,0.0301537],[102,0.0432273],[104,0.0585262],[106,0.075976],[108,0.0954915],[110,0.1169778],[112,0.1403301],[114,0.1654347],[116,0.1921693],[118,0.2204035],[120,0.25],[122,0.2808144],[124,0.3126967],[126,0.3454915],[128,0.3790391],[130,0.4131759],[132,0.4477358],[134,0.4825503],[136,0.5174497],[138,0.5522642],[140,0.5868241],[142,0.6209609],[144,0.6545085],[146,0.6873033],[148,0.7191856],[150,0.75],[152,0.7795965],[154,0.8078307],[156,0.8345653],[158,0.8596699],[160,0.8830222],[162,0.9045085],[164,0.924024],[166,0.9414738],[168,0.9567727],[170,0.9698463],[172,0.9806308],[174,0.9890738],[176,0.995134],[178,0.998782],[180,1]],"c":"force2","w":2.4},{"t":"plot","o":[90,250],"sx":3.4,"sy":200,"pts":[[0,0.5],[180,0.5]],"c":"muted","w":1.8,"dash":true},{"t":"circle","p":[243,150,4],"c":"force"},{"t":"circle","p":[396,250,4],"c":"force"},{"t":"text","p":[251,140],"s":"45°: half","c":"force","size":10,"a":"start"},{"t":"text","p":[396,142],"s":"unpolarised light","c":"muted","size":10},{"t":"text","p":[430,228],"s":"crossed polarisers","c":"force","size":10,"a":"start"}]}
---
Malus’s law: fraction of polarised light transmitted by a polariser as a function of the angle between the plane of polarisation and the axis. At $45°$ half of the intensity passes, at $90°$ none. For unpolarised light the fraction transmitted is $1/2$ at every angle.
:::

Skylight is partially polarised. The molecules of the air scatter the light of the Sun, blue more than red, and the light scattered at right angles to the solar rays is polarised because the electrons of the molecules oscillate perpendicularly to the direction of arrival and do not radiate along their own direction of oscillation. This is why, with polarised glasses, the sky appears darker in a band at $90°$ from the Sun. Many insects, bees among them, perceive this polarisation and use it to find their way even when the Sun is hidden.

In astronomy polarisation is precious information. In 1949 William Hiltner and John Hall independently discovered that the light of distant stars is polarised by a few per cent, and that the direction of polarisation is similar for stars close together in the sky: the elongated grains of interstellar dust align with the magnetic field of the Galaxy and absorb light better when its electric field is parallel to their long axis. The polarisation of starlight and of the infrared emission of dust, mapped by the Planck satellite, is used today to reconstruct the galactic magnetic field. The cosmic background radiation too is weakly polarised, and the measurement of this polarisation, obtained for the first time in 2002, is one of the main tools of cosmology.

## An experiment: Malus’s law with a phone screen {#esperienza}

The liquid-crystal screens of many laptops, monitors and phones emit linearly polarised light, because they work by means of two crossed polarisers with a layer of liquid crystals in between. With a pair of polarised sunglasses, or with a polarising lens for a camera, Malus’s law can be verified without laboratory instruments.

::: metodo Malus’s law with a screen
1. Show a uniform white image on the screen and dim the light in the room.
2. Look at the screen through one lens of the glasses and rotate the glasses in front of your eyes: in one position the screen appears bright, and on rotating by $90°$ it becomes almost black. If the screen stays bright at every angle, the manufacturer has added a layer that makes the polarisation circular, a choice adopted in some phones precisely so that the screen stays readable with sunglasses; in that case it is better to use another device, for example a computer monitor.
3. With a second phone as a light meter, using an app that reads the brightness sensor, place the lens on the sensor and point it towards the screen at a fixed distance.
4. Rotate the lens in steps of $15°$, from $0°$ to $90°$, marking the angle with a paper protractor, and record the reading of the sensor. Repeat the measurement without the lens to have the reference intensity, and with the screen off for the background.
5. Subtract the background, divide each reading by the maximum and compare the values with $\cos^2\theta$. The measurements should follow the law to within a few per cent, except near $90°$, where imperfect polarisation lets a little light through.
6. Finally, tilt the lens at about $45°$ and look at the blue sky far from the Sun, without ever looking at the Sun: as the lens rotates, the brightness of the sky changes, a sign that the light scattered by the air is also polarised.
:::

The experiment shows two facts: the screen emits polarised light, and a polariser transmits the component of the field along its own axis. The ratio between the light transmitted in the best position and the light without the lens should be close to one for the light of the screen and close to one half for an incandescent lamp, which emits unpolarised light.

## Common mistakes {#errori}

::: errore Thinking that the magnetic field of the wave is negligible
The magnetic field of a light wave, measured in tesla, seems tiny compared with the electric field in volts per metre, but the two energy densities are equal and the magnetic field is indispensable for propagation and for radiation pressure. Comparing numbers with different units is meaningless.
:::

::: errore Applying the inverse-square law to a collimated beam
The law $I=L/(4\pi d^2)$ holds for a source that radiates in all directions. A well-collimated laser beam spreads much less, and its intensity decreases slowly until diffraction opens it out; a headlight or a directional antenna also concentrates the power in a small solid angle.
:::

::: errore Forgetting the factor of two in reflection
A surface that reflects light receives twice the pressure of one that absorbs it, because the momentum of the light is reversed. For a solar sail this factor counts: a black sail would have half the thrust and would heat up much more.
:::

::: errore Believing that the pressure of light pushes comet tails uniformly
The ion tail is pushed by the solar wind and follows its direction, which is almost radial; the dust tail responds to the pressure of light and to the orbit of each grain, and it curves. A bright comet often shows the two tails separately.
:::

::: errore Thinking that a polariser adds something to the light
A polariser removes the components of the field perpendicular to its own axis: the transmitted intensity is always less than or equal to the incident one. The third polariser inclined between two crossed ones seems to create light, but in reality it changes the direction of the field that reaches the second, and each filter keeps removing light.
:::

## Summary {#sintesi}

::: sintesi In short
- Light is a transverse electromagnetic wave: electric field and magnetic field oscillate in phase, perpendicular to each other and to the direction of propagation, with $E/B=c$ and $c=1/\sqrt{\mu_0\varepsilon_0}$.
- The spectrum runs from radio waves to gamma rays; the atmosphere lets the optical and radio windows through, and the other bands are observed from space.
- Energy travels with the Poynting vector; the intensity of a wave is $I=E_m^2/(2c\mu_0)$.
- An isotropic source produces $I=L/(4\pi d^2)$: from the solar constant, $1361$ W/m², we obtain the luminosity of the Sun, $3.83\cdot10^{26}$ W.
- Light carries momentum: the pressure is $I/c$ on a surface that absorbs and $2I/c$ on one that reflects.
- For dust the ratio $\beta$ between the push of light and gravity does not depend on the distance; grains below half a micrometre leave the solar system, and comets show a dust tail distinct from the ion tail.
- An ideal solar sail has acceleration $2S_0/(c\sigma)$ at one astronomical unit; IKAROS, LightSail 2 and ACS3 have demonstrated sailing flight.
- A polariser transmits $I_0\cos^2\theta$ of polarised light and half of unpolarised light; the polarisation of skylight, starlight and the cosmic background carries information on scattering, dust and magnetic fields.
:::

## Glossary {#glossario}

- **Electromagnetic wave**: disturbance of the electric and magnetic fields that propagates in a vacuum at speed $c$.
- **Electromagnetic spectrum**: set of electromagnetic waves ordered by wavelength or frequency.
- **Atmospheric window**: interval of wavelengths for which the atmosphere is transparent.
- **Poynting vector**: vector $\vec E\times\vec B/\mu_0$ that describes the energy flux of a wave.
- **Intensity**: average power carried per unit surface perpendicular to the propagation.
- **Luminosity**: total power emitted by a star.
- **Solar constant**: intensity of sunlight at one astronomical unit, outside the atmosphere.
- **Radiation pressure**: pressure exerted by light on a surface that absorbs or reflects it.
- **Ratio β**: ratio between the push of light and gravity for a dust grain.
- **Poynting-Robertson effect**: loss of angular momentum of a grain that absorbs and re-emits light, which leads it to spiral towards the Sun.
- **Solar sail**: reflecting membrane that uses the pressure of light as propulsion.
- **Characteristic acceleration**: acceleration of a sail perpendicular to the Sun at one astronomical unit.
- **Polarisation**: direction of oscillation of the electric field of a wave.
- **Malus’s law**: law $I=I_0\cos^2\theta$ for polarised light passing through a polariser.

## Exercises {#esercizi}

::: esercizio Sunlight on Mars [base]
Mars orbits at a mean distance of $1.52$ AU from the Sun. Calculate the intensity of sunlight at its distance and the amplitude of the electric field of the wave.
>>> soluzione
We apply the inverse-square law:

$$I=\frac{1361}{1.52^2}\ {\rm W/m^2}\approx589\ {\rm W/m^2}.$$

The amplitude of the field is $E_m=\sqrt{2I/(c\varepsilon_0)}\approx666$ V/m, about two thirds of that at one astronomical unit.
:::

::: esercizio Frequencies and wavelengths [base]
The line of neutral hydrogen has frequency $1420.4$ MHz; green light has wavelength $550$ nm. Calculate the wavelength of the former and the frequency of the latter.
>>> soluzione
From $\lambda f=c$ we obtain $\lambda=c/f\approx0.211$ m, that is, about $21$ cm, for the hydrogen line, and $f=c/\lambda\approx5.45\cdot10^{14}$ Hz for green light. The two waves differ by a factor of about four hundred thousand in frequency.
:::

::: esercizio The luminosity of a star [base]
A star at $10$ pc, that is, $3.086\cdot10^{17}$ m, produces a flux of $1.0\cdot10^{-9}$ W/m² outside the atmosphere. Calculate its luminosity in watts and in solar luminosities.
>>> soluzione
We multiply the flux by the area of the sphere of radius $d$:

$$L=4\pi d^2F\approx1.2\cdot10^{27}\ {\rm W},$$

that is, about $3.1$ times the luminosity of the Sun, $3.83\cdot10^{26}$ W.
:::

::: esercizio The push on a solar panel [base]
A solar panel of $10$ m² absorbs all the light of the Sun at one astronomical unit, perpendicular to the rays. Calculate the force due to the pressure of light.
>>> soluzione
The pressure is $I/c=1361/(2.998\cdot10^8)\approx4.54\cdot10^{-6}$ Pa; multiplied by the area it gives $F\approx4.5\cdot10^{-5}$ N, the weight on the ground of about five milligrams.
:::

::: esercizio Two polarisers [base]
Unpolarised light of intensity $I_0$ passes through two polarisers whose axes form an angle of $60°$. What fraction of the intensity comes out?
>>> soluzione
The first polariser transmits half of the light, which comes out polarised along its axis. The second transmits, by Malus’s law, the fraction $\cos^260°=1/4$. In all $I_0/8$ passes, $12.5$ per cent.
:::

::: esercizio The delay of light [base]
Calculate how long light takes to travel one astronomical unit and the mean distance of Neptune from the Sun, $30.07$ AU.
>>> soluzione
We divide the distance by $c$: $1.496\cdot10^{11}/2.998\cdot10^8\approx499$ s, a little more than eight minutes. For Neptune the time is $30.07$ times greater, about $1.50\cdot10^4$ s, almost four hours and ten minutes.
:::

::: esercizio The Moon pushed by light [medio]
The Moon has radius $1737$ km and mass $7.35\cdot10^{22}$ kg. Calculate the force of sunlight on the Moon, treated as a disc that absorbs everything, and compare it with the gravitational attraction of the Sun, at one astronomical unit.
>>> soluzione
We multiply the pressure by the cross-section of the disc:

$$\begin{aligned}F_{\rm rad}&=\frac{1361}{c}\,\pi(1.737\cdot10^6)^2\\&\approx4.3\cdot10^{7}\ {\rm N}.\end{aligned}$$

Gravity is $GM_\odot m/r^2\approx4.4\cdot10^{20}$ N: the ratio is about $10^{-13}$, and the pressure of light has no appreciable effect on the orbit of the Moon.
:::

::: esercizio Which grains leave [medio]
With $\beta\approx0.57/(\rho s)$, $\rho$ in g/cm³ and $s$ in μm, calculate $\beta$ for silicate grains with $\rho=2.5$ g/cm³ of radius $1$ μm and $0.3$ μm. Which of the two leaves the solar system if it is released by an asteroid in circular orbit?
>>> soluzione
We obtain $\beta\approx0.23$ for the $1$ μm grain and $\beta\approx0.76$ for the $0.3$ μm one. The threshold for a body released from a circular orbit is $\beta=1/2$: only the smaller grain leaves the solar system.
:::

::: esercizio The dust of the asteroid belt [medio]
A grain with $\beta=0.05$ is on a circular orbit at $2.5$ AU, in the asteroid belt. Estimate the time it takes to fall into the Sun through the Poynting-Robertson effect.
>>> soluzione
We use the estimate in the text:

$$t\approx\frac{400\ {\rm years}}{0.05}\cdot2.5^2=5.0\cdot10^{4}\ {\rm years}.$$

The time is short compared with the age of the solar system: zodiacal dust must be produced continually.
:::

::: esercizio A hundred days of IKAROS [medio]
IKAROS, of mass $315$ kg, received from light a thrust of $1.12$ mN. Calculate the acceleration and the change in velocity in a hundred days, assuming a constant thrust.
>>> soluzione
The acceleration is $a=F/m\approx3.56\cdot10^{-6}$ m/s². In a hundred days, $8.64\cdot10^6$ s, the velocity changes by about $31$ m/s. It is little for an interplanetary probe, but it is obtained without using propellant.
:::

::: esercizio A sail that cancels the Sun [medio]
For which areal density $\sigma$ does an ideal sail perpendicular to the Sun receive a push equal to the gravitational attraction? Use $L_\odot=3.828\cdot10^{26}$ W and $GM_\odot=1.327\cdot10^{20}$ m³/s².
>>> soluzione
The push per unit area is $2L_\odot/(4\pi r^2c)$, gravity per unit area $\sigma GM_\odot/r^2$. Setting them equal, the distance cancels:

$$\sigma=\frac{L_\odot}{2\pi c\,GM_\odot}\approx1.53\cdot10^{-3}\ {\rm kg/m^2},$$

about $1.5$ grams per square metre, a little more than a Mylar film one micrometre thick, which weighs about $1.4$ g/m².
:::

::: esercizio A pointer more intense than the Sun [medio]
A $5$ mW laser pointer produces a beam $2$ mm in diameter. Calculate the intensity and the amplitude of the electric field, and compare them with sunlight at one astronomical unit.
>>> soluzione
The intensity is the power divided by the area of the beam:

$$\begin{aligned}I&=\frac{5\cdot10^{-3}}{\pi(10^{-3})^2}\ {\rm W/m^2}\\&\approx1.6\cdot10^{3}\ {\rm W/m^2},\end{aligned}$$

a little more than sunlight. The field is $E_m=\sqrt{2I/(c\varepsilon_0)}\approx1.1\cdot10^3$ V/m. The beam, however, concentrates all this intensity in a single direction, and this is why it must never be looked at.
:::

::: esercizio The mass that the Sun loses as light [avanzato]
Calculate the mass that the Sun converts into radiation every second, with $L_\odot=3.828\cdot10^{26}$ W, and the fraction of its mass, $1.989\cdot10^{30}$ kg, lost in this way in $4.6$ billion years.
>>> soluzione
From the relation between energy and mass:

$$\frac{\Delta m}{\Delta t}=\frac{L_\odot}{c^2}\approx4.26\cdot10^{9}\ {\rm kg/s}.$$

In $4.6\cdot10^9$ years, that is, $1.45\cdot10^{17}$ s, the mass lost is about $6.2\cdot10^{26}$ kg, $3\cdot10^{-4}$ of the mass of the Sun.
:::

::: esercizio Juno’s panels [avanzato]
Juno’s panels would supply about $14$ kW at the Earth’s distance. Estimate the power at $5.20$ AU and at $5.46$ AU, the maximum distance of Jupiter from the Sun, assuming that the efficiency of the cells does not change.
>>> soluzione
The power is proportional to the intensity, that is, to the inverse of the square of the distance: $14{,}000/5.20^2\approx518$ W and $14{,}000/5.46^2\approx470$ W. The real efficiency of the cells increases a little in the cold and decreases with radiation damage, and the effective power is about $500$ W.
:::

::: esercizio Many polarisers [avanzato]
Unpolarised light passes through a first polariser with its axis at $0°$ and then through another $N$ polarisers, each rotated by $90°/N$ with respect to the previous one, so that the last is at $90°$ from the first. Calculate the fraction transmitted for $N=1$ and $N=6$ and the limit for very large $N$.
>>> soluzione
After the first polariser $I_0/2$ remains; each of the $N$ that follow transmits $\cos^2(90°/N)$. For $N=1$, with a single step of $90°$, the fraction is zero: two crossed polarisers extinguish the light. For $N=6$ there are six steps of $15°$ and

$$\frac{I}{I_0}=\frac12\cos^{12}15°\approx0.330.$$

For large $N$ each step removes a fraction of the order of $(\pi/2N)^2$, the total loss, about $\pi^2/(4N)$, tends to zero and the fraction tends to $1/2$: the polarisation is rotated almost without loss.
:::

::: esercizio A sail close to the Sun [avanzato]
An ideal sail with $\sigma=10$ g/m² is at $0.3$ AU from the Sun. Calculate the acceleration due to light, the acceleration due to the Sun’s gravity at that distance and their ratio.
>>> soluzione
The acceleration due to light grows as $1/r^2$:

$$a=\frac{0.908\ {\rm mm/s^2}}{0.3^2}\approx10.1\ {\rm mm/s^2}.$$

Gravity is $GM_\odot/r^2\approx6.6\cdot10^{-2}$ m/s². The ratio is about $0.15$, the same at every distance and equal to $1.53/10$, the ratio between the critical density of the earlier exercise and that of the sail: the sail behaves as if the Sun had $15$ per cent less mass.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is D. Halliday, R. Resnick, J. Walker, *Fundamentals of Physics*, 12th extended edition, Wiley, 2022, modules 33.1 (electromagnetic waves), 33.2 (energy transport and Poynting vector), 33.3 (radiation pressure) and 33.4 (polarisation); the astrophysical orientation and the data come from the following primary sources.

1. J. C. Maxwell, *Philosophical Transactions of the Royal Society* 155, 459 (1865): the dynamical theory of the electromagnetic field; J. H. Poynting, *Philosophical Transactions of the Royal Society* 175, 343 (1884): the flow of energy.
2. G. Kopp, J. L. Lean, *Geophysical Research Letters* 38, L01706 (2011): the new value of the total solar irradiance; A. Prša and co-workers, *Astronomical Journal* 152, 41 (2016): the nominal values of resolution B3 of the International Astronomical Union.
3. P. Lebedev, *Annalen der Physik* 6, 433 (1901), and E. F. Nichols, G. F. Hull, *Physical Review* 13, 307 (1901): the first measurements of radiation pressure.
4. J. A. Burns, P. L. Lamy, S. Soter, *Icarus* 40, 1 (1979): the ratio $\beta$ and the Poynting-Robertson effect; L. Biermann, *Zeitschrift für Astrophysik* 29, 274 (1951): ion tails and the solar wind.
5. JAXA, press release of 9 July 2010: the thrust measured on IKAROS; D. A. Spencer and co-workers, *Advances in Space Research* 67, 2878 (2021): the LightSail 2 mission; NASA, press release of 29 August 2024: the opening of the ACS3 sail.
6. NASA and Jet Propulsion Laboratory, Juno press kit (2016): area and power of the solar panels.
7. W. A. Hiltner, *Science* 109, 165 (1949), and J. S. Hall, *Science* 109, 166 (1949): interstellar polarisation; Planck Collaboration, *Astronomy & Astrophysics* 576, A104 (2015): the polarisation of dust emission; J. M. Kovac and co-workers, *Nature* 420, 772 (2002): the first detection of the polarisation of the cosmic background.
