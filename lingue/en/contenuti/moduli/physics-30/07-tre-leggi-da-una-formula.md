---
id: m07
titolo: Three laws from one formula
sottotitolo: Proof written in a notebook resting against the Fenos monolith, to derive from Planck’s law alone the old classical formula that failed in the ultraviolet, Wien’s law with its constant, the Stefan-Boltzmann law with the value of the constant sigma and the mean energy of the photons of a black body
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:inselberg
concetti: Planck's law and quanta; Wien's law; Stefan-Boltzmann law; photons from a source
fonti: Book of the galaxy, chapter “Thermal radiation and starlight”, paragraphs “The ultraviolet catastrophe and Planck’s quanta”, “Wien’s law”, “The Stefan-Boltzmann law” and “Photons: how many there are”
---
## The notebook on the monolith {#quaderno}

The Fenos monolith is a tower of black rock that rises from the expanse of ice a few hours from {{colonia}}, and the settlers use it as a shelter during crossings. Maddalena Ruspoli and Samuele Vianello are waiting there for a gust of wind laden with frost to pass, and Maddalena opens her notebook. She proposes to him an exercise that she considers the most beautiful in twentieth-century physics: to derive from a single formula the three laws of thermal radiation that are used every day.

## The starting formula {#partenza}

Planck’s law gives the spectral radiance of a black body:

$$B_\lambda(T) = \frac{2hc^2}{\lambda^5}\,\frac{1}{e^{hc/(\lambda kT)} - 1}.$$

It is convenient to introduce a dimensionless variable, $x = hc/(\lambda kT)$, which compares the energy of a photon of wavelength $\lambda$ with the thermal energy $kT$. At a fixed temperature, $\lambda^{-5}$ is proportional to $x^5$, and the radiance becomes proportional to

$$\frac{x^5}{e^x - 1}.$$

All the physics of the black body is contained in the shape of this function, which looks the same at every temperature: the temperature sets only the scale of wavelengths.

## The classical formula {#classica}

For long wavelengths $x$ is small and the exponential can be replaced with the first two terms of its expansion, $e^x \approx 1 + x$. The denominator becomes $x$, and

$$B_\lambda \approx \frac{2hc^2}{\lambda^5}\,\frac{\lambda kT}{hc} = \frac{2ckT}{\lambda^4}.$$

Planck’s constant has disappeared: this is the Rayleigh-Jeans law, which classical physics had obtained by assigning to every standing wave of the cavity a mean energy $kT$. Samuele notices the trouble at once: as $\lambda$ tends to zero, $1/\lambda^4$ grows without limit, and the total energy emitted would be infinite. It is the ultraviolet catastrophe. With the complete formula, instead, for large $x$ the exponential in the denominator grows faster than any power, and the radiance collapses: quanta $hf$ much larger than $kT$ are rarely excited.

::: figura libro-catastrofe
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[640,"wavelength, μm"],"y":[220,"relative radiance"],"sx":220,"sy":40,"xt":[[0,"0.1"],[1,"1"],[2,"10"]],"yt":[[0,"10⁻⁴"],[1,"10⁻³"],[2,"10⁻²"],[3,"10⁻¹"],[4,"10⁰"],[5,"10¹"]]},{"t":"plot","o":[90,250],"sx":220,"sy":40,"pts":[[0.07,0.0929018],[0.08,0.2526396],[0.09,0.4076032],[0.1,0.5579013],[0.11,0.70364],[0.12,0.8449231],[0.13,0.9818522],[0.14,1.1145261],[0.15,1.243042],[0.16,1.3674943],[0.17,1.4879756],[0.18,1.6045763],[0.19,1.7173846],[0.2,1.8264871],[0.21,1.9319679],[0.22,2.0339095],[0.23,2.1323926],[0.24,2.2274957],[0.25,2.319296],[0.26,2.4078685],[0.27,2.4932868],[0.28,2.5756227],[0.29,2.6549463],[0.3,2.7313262],[0.31,2.8048295],[0.32,2.8755217],[0.33,2.9434668],[0.34,3.0087275],[0.35,3.0713648],[0.36,3.1314386],[0.37,3.1890073],[0.38,3.2441281],[0.39,3.2968568],[0.4,3.347248],[0.41,3.3953551],[0.42,3.4412304],[0.43,3.4849248],[0.44,3.5264884],[0.45,3.5659699],[0.46,3.6034172],[0.47,3.6388769],[0.48,3.6723948],[0.49,3.7040156],[0.5,3.7337832],[0.51,3.7617404],[0.52,3.7879292],[0.53,3.8123906],[0.54,3.835165],[0.55,3.8562918],[0.56,3.8758095],[0.57,3.8937561],[0.58,3.9101685],[0.59,3.9250832],[0.6,3.9385357],[0.61,3.9505609],[0.62,3.9611932],[0.63,3.970466],[0.64,3.9784122],[0.65,3.9850642],[0.66,3.9904536],[0.67,3.9946114],[0.68,3.9975681],[0.69,3.9993535],[0.7,3.999997],[0.71,3.9995271],[0.72,3.9979722],[0.73,3.9953597],[0.74,3.9917168],[0.75,3.98707],[0.76,3.9814453],[0.77,3.9748681],[0.78,3.9673634],[0.79,3.9589557],[0.8,3.9496689],[0.81,3.9395264],[0.82,3.9285512],[0.83,3.9167657],[0.84,3.9041919],[0.85,3.8908512],[0.86,3.8767647],[0.87,3.8619529],[0.88,3.8464357],[0.89,3.8302329],[0.9,3.8133635],[0.91,3.7958462],[0.92,3.7776991],[0.93,3.7589401],[0.94,3.7395865],[0.95,3.7196552],[0.96,3.6991627],[0.97,3.6781249],[0.98,3.6565575],[0.99,3.6344758],[1,3.6118945],[1.01,3.5888281],[1.02,3.5652906],[1.03,3.5412955],[1.04,3.5168563],[1.05,3.4919858],[1.06,3.4666966],[1.07,3.4410007],[1.08,3.4149101],[1.09,3.3884363],[1.1,3.3615905],[1.11,3.3343834],[1.12,3.3068256],[1.13,3.2789275],[1.14,3.2506987],[1.15,3.2221491],[1.16,3.193288],[1.17,3.1641244],[1.18,3.1346671],[1.19,3.1049247],[1.2,3.0749054],[1.21,3.0446172],[1.22,3.0140681],[1.23,2.9832654],[1.24,2.9522165],[1.25,2.9209286],[1.26,2.8894085],[1.27,2.8576629],[1.28,2.8256982],[1.29,2.7935208],[1.3,2.7611367],[1.31,2.7285518],[1.32,2.6957718],[1.33,2.6628022],[1.34,2.6296486],[1.35,2.5963159],[1.36,2.5628094],[1.37,2.5291339],[1.38,2.4952941],[1.39,2.4612947],[1.4,2.4271401],[1.41,2.3928346],[1.42,2.3583825],[1.43,2.3237878],[1.44,2.2890545],[1.45,2.2541863],[1.46,2.2191871],[1.47,2.1840604],[1.48,2.1488096],[1.49,2.1134383],[1.5,2.0779497],[1.51,2.0423469],[1.52,2.0066332],[1.53,1.9708114],[1.54,1.9348845],[1.55,1.8988553],[1.56,1.8627266],[1.57,1.8265011],[1.58,1.7901812],[1.59,1.7537697],[1.6,1.7172688],[1.61,1.680681],[1.62,1.6440085],[1.63,1.6072536],[1.64,1.5704185],[1.65,1.5335053],[1.66,1.4965159],[1.67,1.4594525],[1.68,1.422317],[1.69,1.3851111],[1.7,1.3478368],[1.71,1.3104958],[1.72,1.2730899],[1.73,1.2356207],[1.74,1.1980898],[1.75,1.1604989],[1.76,1.1228494],[1.77,1.0851429],[1.78,1.0473809],[1.79,1.0095646],[1.8,0.9716956],[1.81,0.9337752],[1.82,0.8958046],[1.83,0.8577851],[1.84,0.819718],[1.85,0.7816044],[1.86,0.7434456],[1.87,0.7052426],[1.88,0.6669966],[1.89,0.6287086],[1.9,0.5903797],[1.91,0.5520109],[1.92,0.5136032],[1.93,0.4751575],[1.94,0.4366749],[1.95,0.3981561],[1.96,0.3596022],[1.97,0.3210139],[1.98,0.2823922],[1.99,0.2437378],[2,0.2050515],[2.01,0.1663342],[2.02,0.1275865],[2.03,0.0888093],[2.04,0.0500032],[2.05,0.0111689]],"c":"force2","w":2.4},{"t":"plot","o":[90,250],"sx":220,"sy":40,"pts":[[0.82,4.9803032],[0.83,4.9403032],[0.84,4.9003032],[0.85,4.8603032],[0.86,4.8203032],[0.87,4.7803032],[0.88,4.7403032],[0.89,4.7003032],[0.9,4.6603032],[0.91,4.6203032],[0.92,4.5803032],[0.93,4.5403032],[0.94,4.5003032],[0.95,4.4603032],[0.96,4.4203032],[0.97,4.3803032],[0.98,4.3403032],[0.99,4.3003032],[1,4.2603032],[1.01,4.2203032],[1.02,4.1803032],[1.03,4.1403032],[1.04,4.1003032],[1.05,4.0603032],[1.06,4.0203032],[1.07,3.9803032],[1.08,3.9403032],[1.09,3.9003032],[1.1,3.8603032],[1.11,3.8203032],[1.12,3.7803032],[1.13,3.7403032],[1.14,3.7003032],[1.15,3.6603032],[1.16,3.6203032],[1.17,3.5803032],[1.18,3.5403032],[1.19,3.5003032],[1.2,3.4603032],[1.21,3.4203032],[1.22,3.3803032],[1.23,3.3403032],[1.24,3.3003032],[1.25,3.2603032],[1.26,3.2203032],[1.27,3.1803032],[1.28,3.1403032],[1.29,3.1003032],[1.3,3.0603032],[1.31,3.0203032],[1.32,2.9803032],[1.33,2.9403032],[1.34,2.9003032],[1.35,2.8603032],[1.36,2.8203032],[1.37,2.7803032],[1.38,2.7403032],[1.39,2.7003032],[1.4,2.6603032],[1.41,2.6203032],[1.42,2.5803032],[1.43,2.5403032],[1.44,2.5003032],[1.45,2.4603032],[1.46,2.4203032],[1.47,2.3803032],[1.48,2.3403032],[1.49,2.3003032],[1.5,2.2603032],[1.51,2.2203032],[1.52,2.1803032],[1.53,2.1403032],[1.54,2.1003032],[1.55,2.0603032],[1.56,2.0203032],[1.57,1.9803032],[1.58,1.9403032],[1.59,1.9003032],[1.6,1.8603032],[1.61,1.8203032],[1.62,1.7803032],[1.63,1.7403032],[1.64,1.7003032],[1.65,1.6603032],[1.66,1.6203032],[1.67,1.5803032],[1.68,1.5403032],[1.69,1.5003032],[1.7,1.4603032],[1.71,1.4203032],[1.72,1.3803032],[1.73,1.3403032],[1.74,1.3003032],[1.75,1.2603032],[1.76,1.2203032],[1.77,1.1803032],[1.78,1.1403032],[1.79,1.1003032],[1.8,1.0603032],[1.81,1.0203032],[1.82,0.9803032],[1.83,0.9403032],[1.84,0.9003032],[1.85,0.8603032],[1.86,0.8203032],[1.87,0.7803032],[1.88,0.7403032],[1.89,0.7003032],[1.9,0.6603032],[1.91,0.6203032],[1.92,0.5803032],[1.93,0.5403032],[1.94,0.5003032],[1.95,0.4603032],[1.96,0.4203032],[1.97,0.3803032],[1.98,0.3403032],[1.99,0.3003032],[2,0.2603032],[2.01,0.2203032],[2.02,0.1803032],[2.03,0.1403032],[2.04,0.1003032],[2.05,0.0603032],[2.06,0.0203032]],"c":"force4","w":2.2,"dash":true},{"t":"text","p":[189,138],"s":"Planck","c":"force2","size":11,"a":"start"},{"t":"text","p":[280.4,54],"s":"Rayleigh-Jeans","c":"force4","size":11,"a":"start"},{"t":"text","p":[541,206],"s":"the curves coincide","c":"ax","size":10,"a":"start"}]}
---
Spectral radiance of a black body at $5772$ K according to Planck’s law and according to the classical Rayleigh-Jeans law, in units of the maximum of the Planck curve and on logarithmic scales. The two curves coincide at long wavelengths; at short wavelengths the classical prediction grows without limit. At $500$ nm it exceeds the true value by about thirty times.
:::

## Wien’s law {#wien}

The maximum of the radiance is found where the derivative of the function $x^5/(e^x - 1)$ vanishes. Differentiating and simplifying, the condition becomes

$$5\,(1 - e^{-x}) = x.$$

The equation is solved by trial, because there is no solution written with elementary functions. With $x = 5$ the first member is $5 \times (1 - 0.0067) = 4.966$, just less than 5; with $x = 4.965$ the two members coincide to within a thousandth. The maximum therefore falls at $hc/(\lambda kT) = 4.965$, that is

$$\lambda_{\max}T = \frac{hc}{4.965\,k} = \frac{1.439 \times 10^{-2}}{4.965}\ \text{m}\cdot\text{K} = 2.898 \times 10^{-3}\ \text{m}\cdot\text{K}.$$

This is Wien’s law, with the value of its constant. Wien had found it in 1893 without knowing Planck’s formula, and its constant could only be measured in the laboratory.

## The maximum in frequency {#frequenza}

Maddalena asks Samuele to do the calculation again with the radiance per frequency interval, $B_\nu$, which is obtained from $B_\lambda$ by taking into account that an interval of frequencies $d\nu$ corresponds to an interval of wavelengths $d\lambda = c\,d\nu/\nu^2$. At a fixed temperature, $B_\nu$ is proportional to $x^3/(e^x - 1)$, and the condition for the maximum becomes $3(1 - e^{-x}) = x$, with solution $x \approx 2.821$. The maximum in frequency falls at $\nu_{\max} = 2.821\,kT/h$, about $5.88 \times 10^{10}$ hertz for every kelvin. For the Sun this corresponds to a wavelength of about 880 nanometres, a long way from the 502 of the maximum per wavelength. The two maxima describe the same curve seen with two different rulers, and both are correct.

## The Stefan-Boltzmann law {#stefan}

For the total power the radiance has to be added up over all wavelengths and over all the directions in which a surface emits. The integral over the directions of an emitter that radiates equally in every direction gives a factor $\pi$. The integral over wavelengths, with the change of variable from $\lambda$ to $x$, reduces to a pure number multiplied by $T^4$:

$$F = \pi\int_0^\infty B_\lambda\,d\lambda = \frac{2\pi k^4T^4}{h^3c^2}\int_0^\infty \frac{x^3}{e^x - 1}\,dx.$$

The integral is exactly $\pi^4/15$, about 6.494, a result obtained by expanding $1/(e^x - 1)$ in a series of exponentials. We obtain

$$F = \frac{2\pi^5k^4}{15h^3c^2}\,T^4 = \sigma T^4.$$

The fourth power arises from the change of variable: $\lambda^{-5}$ brings five powers of $T$, and the passage from $d\lambda$ to $dx$ takes one away. Putting in the values of the constants we find $\sigma = 5.670 \times 10^{-8}$ watts per square metre and per kelvin to the fourth. Stefan had measured it in 1879 and Boltzmann had proved in 1884 the dependence on $T^4$; Planck’s law provides its value from $h$, $k$ and $c$, which since 2019 have had exact values in the International System.

## The mean energy of the photons {#fotoni}

The last calculation concerns photons. The number of photons is obtained by dividing the energy at each wavelength by the energy of one photon, $hc/\lambda$, proportional to $x$. The mean energy per photon is therefore the ratio between two integrals, that of $x^3/(e^x - 1)$ and that of $x^2/(e^x - 1)$, multiplied by $kT$. The first is 6.494, the second about 2.404, and the ratio is about 2.70. The mean energy of the photons of a black body is $2.70\,kT$: for the Sun 1.34 electronvolts, for the planet’s star about 1.8.

## The severest test {#prova}

Samuele asks how we know that the formula is right, given that all the laws in the notebook come from it. Maddalena answers with two measurements. In 1900, in Berlin, Heinrich Rubens and Ferdinand Kurlbaum measured the radiation of cavities heated to many hundreds of degrees in the far infrared, where the classical law works, and Otto Lummer and Ernst Pringsheim in the near infrared, where a formula proposed by Wien was wrong by a little but systematically; Planck’s formula described all the measurements together. Ninety years later, in 1990, the FIRAS instrument on board the COBE satellite measured the spectrum of the cosmic microwave background, the radiation that fills the universe at about 2.725 kelvin, and found it equal to that of a black body to within fifty parts per million of the maximum. A formula born to explain a laboratory cavity describes with that precision the oldest light in the cosmos.

The notebook also shows something else: no property of the material appears in the formula. Everything that distinguishes a real body from a black body lies in the emissivity, which says what fraction of the Planck radiance the body emits at each wavelength.

## Summary {#riassunto}

With the variable $x = hc/(\lambda kT)$ Planck’s law becomes, at a fixed temperature, proportional to $x^5/(e^x - 1)$. For small $x$ we find again the classical Rayleigh-Jeans law, $2ckT/\lambda^4$, which diverges in the ultraviolet. The maximum, from the condition $5(1 - e^{-x}) = x$, falls at $x = 4.965$ and gives Wien’s law with $b = 2.898 \times 10^{-3}$ m·K; in frequency the maximum falls at $x = 2.821$. The integral over wavelengths and directions gives $\sigma T^4$ with $\sigma = 2\pi^5k^4/(15h^3c^2)$, thanks to the integral $\pi^4/15$. The ratio between two integrals gives the mean energy of the photons, $2.70\,kT$.

## Check questions {#controllo}

::: esercizio The value of x [base]
What is $x = hc/(\lambda kT)$ for light of 500 nm emitted by a body at 5800 K, with $hc/k = 1.439 \times 10^{-2}$ m·K?
>>> soluzione
$x = 1.439 \times 10^{-2}/(5.0 \times 10^{-7} \times 5800) \approx 4.96$: we are right next to the maximum of the curve.
:::

::: esercizio The error of the classical law [medio]
By how many times does the Rayleigh-Jeans law overestimate the radiance for $x = 5$?
>>> soluzione
The ratio between the classical law and Planck’s is $(e^x - 1)/x = (148.4 - 1)/5 \approx 29$.
:::

::: esercizio The maximum of the cosmic background [medio]
With Wien’s law, where does the maximum of $B_\lambda$ fall for a black body at 2.725 K? And the maximum in frequency?
>>> soluzione
$\lambda_{\max} = 2.898 \times 10^{-3}/2.725 \approx 1.06$ mm; $\nu_{\max} = 5.88 \times 10^{10} \times 2.725 \approx 1.60 \times 10^{11}$ Hz, about 160 GHz.
:::

::: esercizio Sigma from the constants [avanzato]
Calculate $\sigma$ with $k = 1.381 \times 10^{-23}$ J/K, $h = 6.626 \times 10^{-34}$ J·s and $c = 2.998 \times 10^{8}$ m/s.
>>> soluzione
$\sigma = 2\pi^5k^4/(15h^3c^2) = 2 \times 306.0 \times 3.637 \times 10^{-92}/(15 \times 2.909 \times 10^{-100} \times 8.988 \times 10^{16}) \approx 2.226 \times 10^{-89}/3.922 \times 10^{-82} \approx 5.67 \times 10^{-8}$ W/(m²K⁴).
:::
