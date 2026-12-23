---
id: m02
titolo: The gas of the mine
sottotitolo: Chapter written in the tunnels of a working mine, where the counter measures a rock more radioactive than average and a detector records the radon in the air, to derive the law of decay, the half-life and the activity, follow the uranium chain down to lead and understand why a noble gas is the main radiological risk for those who live underground
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:miniera
concetti: decay law and half-life; activity and decay chains; radiation dose and protection
fonti: Book of the galaxy, chapter “Nuclei, decays and dating”, paragraphs “The law of radioactive decay”, “Alpha decay and the tunnel effect”, “Radiation dose” and “Common mistakes”; for the limits on radon, the World Health Organization’s 2009 handbook on indoor radon
c-rd: 3.8235*24/dayH
c-ug: 1000/238*6.022e23
c-lu: 0.6931/(4.468e9*3.156e7)
c-au: lu*ug/1e6
---
## A visit to the mine {#visita}

The Marmar mine opens in a side canyon, less than a kilometre from {{colonia}}. Four people extract silicates there for glass and semiconductors from a pegmatite, a coarse-grained rock rich in quartz and feldspars that contains here and there small crystals of uranium and thorium minerals, and its tunnels, like those of the city, are pressurised and ventilated. Clotilde Bonacossa, the doctor who follows the settlers’ dosimetry, goes down once a month to read the miners’ dosimeters and check the radon detector. This time she brings with her Arnaldo Sabatini and his counter. At the entrance the counter crackles as in class; in front of the vein, twenty metres further down, the clicks become a shower, dozens a second. Arnaldo wants to know whether those clicks follow a rule, or whether the rock emits at random.

Clotilde answers that the right reply is both: every single click arrives at random, and their sum follows a precise rule. To see it one has to look at one nucleus at a time, and then at an enormous population of nuclei.

## Nuclei that never age {#caso}

An unstable nucleus changes into another nucleus at an instant that no law allows one to predict. A nucleus of uranium-238 may decay in a second or in ten billion years, and the probability that it decays in the next second is the same as it was a billion years ago. Nuclei neither age nor wear out. Every unstable species has its own probability of decay per unit time, the **decay constant** $\lambda$. In a sample with $N$ nuclei, in a short interval $dt$ on average $\lambda N\,dt$ of them decay, and the decrease in the number of nuclei follows the equation
$$\frac{dN}{dt}=-\lambda N.$$
Its solution is an exponential function:
$$N(t)=N_0\,e^{-\lambda t}.$$
Arnaldo remarks that it is the same equation that, in another course, described the charge of a capacitor discharging through a resistance. Clotilde confirms it: in both cases the quantity that decreases does so in proportion to how much of it there is.

The **half-life** $T_{1/2}$ is the time in which half the nuclei present decay. After one half-life half of them are left, after two a quarter, after three an eighth, after ten about a thousandth. The relation with the decay constant is $T_{1/2}=\ln2/\lambda$. The **mean life** $\tau=1/\lambda$ is the average survival time of a nucleus, a little longer than the half-life: $\tau\approx1.44\,T_{1/2}$. The known half-lives cover a dizzying range, from minute fractions of a second to billions of times the age of the universe.

## Activity {#attivita}

The counter records decays, one by one. The number of decays per second of a sample is its **activity**, $R=\lambda N$, and it is measured in becquerels: one becquerel is one decay per second. The activity decreases with the same exponential trend as the number of nuclei, and halves in the same time. The old unit, the curie, was the activity of one gram of radium-226, about $3.7\cdot10^{10}$ becquerels.

Clotilde shows Arnaldo how the activity depends on the half-life. One kilogram of uranium-238 contains about $2.53\cdot10^{24}$ nuclei, and with a half-life of 4.47 billion years the decay constant is about $4.9\cdot10^{-18}$ per second. The activity is about {{au|1}} million becquerels. One gram of radium-226, with a half-life of 1600 years, has an activity almost three million times greater than one gram of uranium. Nuclides that live a short time are very active and disappear quickly; nuclides that live a long time have little activity and stay.

## The uranium chain {#catena}

Uranium-238 does not decay directly into a stable nucleus. It emits an alpha particle and becomes thorium-234, which decays in its turn, and so on, along a chain of fourteen decays, eight alpha and six beta, that ends at lead-206, which is stable. Among the links of the chain are radium-226, with a half-life of 1600 years, **radon-222**, with a half-life of 3.82 days, and a series of short-lived nuclides: polonium-218, lead-214, bismuth-214, polonium-214. Thorium-232 and uranium-235 have similar chains, which end at lead-208 and lead-207.

In a rock left undisturbed for millions of years the chain reaches **secular equilibrium**: every link decays with the same activity as the head of the chain. A daughter that lives a short time builds up until the number of nuclei decaying every second equals the number arriving from the parent. In the Marmar vein, then, for every decay of uranium-238 there are on average fourteen decays along the chain, and this is why a rock with little uranium makes the counter crackle so much. Most of the clicks Arnaldo hears come from the gamma rays of the daughters, in particular of lead-214 and bismuth-214, which follow the alpha and beta particles and pass through the casing of the tube.

## The noble gas {#radon}

One of the links of the chain is unlike the others. Radon is a noble gas, chemically inert. When it is born inside a grain of rock, some of the atoms manage to get out into the pores and cracks, mix with the air and move with it. In a closed tunnel, in a cellar or in a house dug into the rock, radon builds up. The gas itself is breathed in and out again; the trouble is its daughters, polonium-218, lead-214, bismuth-214 and polonium-214, which are born within a few minutes, attach themselves to dust particles and settle in the bronchi. There two of them emit alpha particles, which deposit all their energy in a few hundredths of a millimetre of tissue.

The history of radon is a long one. In the sixteenth century Georgius Agricola described the disease of the lungs that killed young the miners of the silver mines in the Ore Mountains, between Saxony and Bohemia; in 1879 two doctors, Härting and Hesse, recognised it as a tumour of the lung. The link with radon was clarified in the twentieth century, and today the World Health Organization regards radon as the second cause of lung cancer after smoking. Its 2009 handbook recommends keeping the average concentration in homes below 100 becquerels per cubic metre and, where this is not possible, in any case below 300.

The Marmar detector shows, in the tunnel of the vein, some hundreds of becquerels per cubic metre; in the service tunnels, which are better ventilated, a few tens. Clotilde explains why ventilation works so well. Radon decays with a half-life of 3.82 days, about {{rd|1}} of the planet’s days. If the air of a tunnel is renewed every two hours, most of the radon is carried out long before it decays, and the concentration stays tens of times lower than it would be in a closed tunnel. In a sealed city like {{colonia}}, where the air is cleaned and recirculated, radon has to be removed with filters or by changing the air with air from outside, and its concentration is monitored room by room.

## Doses and precautions {#dose}

Clotilde reminds Arnaldo that a high activity does not in itself mean a high risk. What counts for the body is the energy that the radiation deposits in it. The **absorbed dose** is measured in grays, one joule per kilogram of tissue; the **equivalent dose**, in sieverts, multiplies the absorbed dose by a factor that measures the biological effectiveness of the radiation: 1 for gamma rays, X-rays and electrons, 20 for alpha particles. On Earth a person receives from nature on average about 2.4 millisieverts a year, and about half of this dose comes from radon itself. The dosimeters of the Marmar miners show a little more, and the colony keeps them below the working limits with shifts, ventilation and filter masks in the most heavily laden tunnels.

On the way back up to the exit, Arnaldo sums up the day. Every nucleus decays at random; a large sample decays with an exponential law; a chain of decays reaches equilibrium; a noble gas can carry the radioactivity of the rock right into the lungs. Clotilde adds the last point: the same law that makes radon dangerous makes rocks precious, because their decay, extremely slow and regular, is a clock.

## Check questions {#controllo}

::: esercizio A sample of radon [base]
A sample of air contains radon with an activity of 800 Bq. What is the activity after 3.82 days, and after 15.3 days?
>>> soluzione
After one half-life it is 400 Bq; 15.3 days are four half-lives, and the activity is $800/16=50$ Bq.
:::

::: esercizio The activity of uranium [medio]
Work out the activity of one kilogram of uranium-238, with $T_{1/2}=4.47\times10^9$ years and a year of $3.156\times10^7$ s.
>>> soluzione
$N=1000/238\times6.022\times10^{23}\approx2.53\times10^{24}$; $\lambda=0.693/(4.47\times10^9\times3.156\times10^7)\approx4.9\times10^{-18}$ s⁻¹; $R=\lambda N\approx{{au|1}}\times10^6$ Bq.
:::

::: esercizio The mean life [base]
What is the mean life of radon-222? What fraction of the nuclei survives after one mean life?
>>> soluzione
$\tau=T_{1/2}/\ln2=3.82/0.693\approx5.5$ days. After one mean life the fraction $e^{-1}\approx0.37$ survives.
:::

::: esercizio The ventilated tunnel [avanzato]
In a tunnel radon enters at a constant rate and leaves both by decaying, with $\lambda=0.0076$ per hour, and with the air, which is renewed at a rate $k$. At equilibrium the concentration is proportional to $1/(\lambda+k)$. By how much is it reduced on going from a closed tunnel to one with $k=0.5$ per hour?
>>> soluzione
The ratio is $(\lambda+k)/\lambda=(0.0076+0.5)/0.0076\approx67$: the concentration drops almost seventyfold.
:::
