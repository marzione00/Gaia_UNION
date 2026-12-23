---
id: m03
titolo: The balance of the planet
sottotitolo: Field chapter at the Rari station, where two radiometers, one pointed at the star and one at the ice, measure the energy that arrives and the energy that leaves again, to understand how the Stefan-Boltzmann law gives the power of a star, how much of it reaches the planet, what temperature the planet would have without an atmosphere, how much the reflecting ice counts and how large the greenhouse effect of a thin carbon dioxide air is
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: Stefan-Boltzmann law; temperature, radius and luminosity of stars; equilibrium temperature of planets; greenhouse effect
fonti: Book of the galaxy, chapter “Thermal radiation and starlight”, paragraphs “The Stefan-Boltzmann law”, “Temperature, radius and luminosity of stars” and “The equilibrium temperature of planets”
c-rs: sqrt(Lstar)/(7760/5772)^2
c-ss: flux*1361
c-teq: (flux*1361*(1-albedo)/(4*5.67e-8))^0.25
c-teq0: (flux*1361/(4*5.67e-8))^0.25
c-teq3: (flux*1361*0.7/(4*5.67e-8))^0.25
c-gh: T-(flux*1361*(1-albedo)/(4*5.67e-8))^0.25
c-dh: dayH
c-q4: flux*1361/4
c-qa: flux*1361/4*(1-albedo)
c-qs: 5.67e-8*T^4
---
## The two radiometers {#radiometri}

The Rari station stands on a hump of rock between {{colonia}} and the expanse of ice, and it is the point where the planet keeps the accounts of its energy. On the roof two radiometers work day and night: one looks upwards and measures the radiation that arrives from the star and from the sky, the other looks downwards and measures the radiation that the ice reflects and emits. Elin Gustafsson takes Samuele Vianello there to show him the logs of a whole year. Before they look at them, she invites him to predict the numbers with three laws.

## The power of a star {#potenza}

The first law is that of Stefan and Boltzmann: a black body at temperature $T$ emits per unit area the power $\sigma T^4$. The Austrian physicist Josef Stefan obtained it from measurements in 1879, and his pupil Ludwig Boltzmann deduced it in 1884 from the thermodynamics of radiation. A star radiates almost like a spherical black body of radius $R$, and its total power, the luminosity, is

$$L = 4\pi R^2\sigma T^4.$$

The temperature that appears in the formula is called the effective temperature: it is that of the black body that emits the same power per unit area as the star. The photosphere of the Sun, at 5772 kelvin, emits about 63 million watts per square metre, and multiplying by the surface of the solar sphere we obtain a luminosity of $3.83 \times 10^{26}$ watts.

To compare a star with the Sun it is convenient to write the law in ratios:

$$\frac{L}{L_\odot} = \left(\frac{R}{R_\odot}\right)^2\left(\frac{T}{T_\odot}\right)^4.$$

The planet’s star has a temperature of about 7760 kelvin and a luminosity of about {{Lstar|0}} times that of the Sun. The ratio of the temperatures, raised to the fourth power, is about 3.3: to radiate ten times more than the Sun, the star must have a surface about three times as large, and a radius of about {{rs|2}} solar radii.

## How much of it arrives {#flusso}

The second law is geometrical. The power of the star is spread over larger and larger spheres, and at distance $d$ each square metre perpendicular to the rays receives

$$S = \frac{L}{4\pi d^2}.$$

At Earth’s distance from the Sun this flux is about 1361 watts per square metre, the solar constant. The planet receives from its star about {{ss|0}} watts per square metre: ten times the luminosity of the Sun, divided by the square of a distance about three and a half times as great. The radiometer facing upwards, at noon and with the star high, measures a slightly lower value, because the thin atmosphere absorbs and scatters a small part of the light.

## The temperature without an atmosphere {#equilibrio}

The third law is a balance. A planet without internal sources of heat receives energy from the star and re-emits it in the infrared. It intercepts light with its cross-section, a disc of area $\pi R_p^2$, and reflects a fraction $A$ of it into space, called the albedo; it radiates instead from its whole spherical surface, of area $4\pi R_p^2$, if rotation and air spread the heat between day and night. When the power absorbed and the power emitted are set equal, the radius of the planet cancels out and the equilibrium temperature remains:

$$T_{\text{eq}} = \left[\frac{S\,(1 - A)}{4\sigma}\right]^{1/4}.$$

The factor of four comes from the ratio between the surface of the sphere and that of the disc: on average each square metre of the planet receives a quarter of the flux that arrives perpendicularly. For Earth, with an albedo of about 0.30, the formula gives about 255 kelvin, eighteen degrees below zero.

The planet has an albedo of about 0.57, which is very high, because ice and carbon dioxide frost reflect more than half of the light. With this value the equilibrium temperature is about {{teq|0}} kelvin. Samuele notes that, if the planet were as black as coal, with zero albedo, it would rise to about {{teq0|0}} kelvin. The ice on its own cools the planet by some fifty degrees.

::: figura libro-equilibrio
{"w":760,"h":290,"items":[{"t":"axes","o":[90,255],"x":[640,"distance from the Sun, AU"],"y":[228,"temperature, K"],"sx":380,"sy":0.27,"xt":[[0.2,"0.5"],[0.7,"1"],[1.2,"1.5"]],"yt":[[0,"0"],[200,"200"],[400,"400"],[600,"600"],[800,"800"]]},{"t":"plot","o":[90,255],"sx":380,"sy":0.27,"pts":[[0,508.1430289],[0.02,492.0073721],[0.04,477.317262],[0.06,463.8689989],[0.08,451.4969294],[0.1,440.0647718],[0.12,429.4592429],[0.14,419.5852967],[0.16,410.3625156],[0.18,401.7223371],[0.2,393.6058977],[0.22,385.9623371],[0.24,378.7474516],[0.26,371.9226142],[0.28,365.4539014],[0.3,359.3113815],[0.32,353.4685307],[0.34,347.9017492],[0.36,342.5899602],[0.38,337.5142728],[0.4,332.6576991],[0.42,328.0049147],[0.44,323.5420549],[0.46,319.2565404],[0.48,315.1369286],[0.5,311.1727843],[0.52,307.3545687],[0.54,303.6735429],[0.56,300.1216833],[0.58,296.6916086],[0.6,293.3765145],[0.62,290.1701175],[0.64,287.0666046],[0.66,284.0605887],[0.68,281.1470698],[0.7,278.3213994],[0.72,275.5792497],[0.74,272.9165858],[0.76,270.3296404],[0.78,267.8148914],[0.8,265.3690421],[0.82,262.9890026],[0.84,260.6718737],[0.86,258.4149319],[0.88,256.2156159],[0.9,254.0715144],[0.92,251.9803553],[0.94,249.939995],[0.96,247.9484095],[0.98,246.003686],[1,244.1040153],[1.02,242.247684],[1.04,240.4330691],[1.06,238.658631],[1.08,236.9229089],[1.1,235.2245148],[1.12,233.56213],[1.14,231.9344995],[1.16,230.340429],[1.18,228.778781],[1.2,227.248471],[1.22,225.7484647],[1.24,224.277775],[1.26,222.8354592],[1.28,221.4206166],[1.3,220.0323859],[1.32,218.6699432],[1.34,217.3324998],[1.36,216.0193004],[1.38,214.7296214],[1.4,213.462769],[1.42,212.2180775],[1.44,210.9949083],[1.46,209.7926484],[1.48,208.6107085],[1.5,207.4485229]],"c":"force","w":2.2},{"t":"text","p":[118.8,119.8],"s":"albedo 0","c":"force","size":10,"a":"start"},{"t":"plot","o":[90,255],"sx":380,"sy":0.27,"pts":[[0,464.7939666],[0.02,450.034823],[0.04,436.5979084],[0.06,424.2969002],[0.08,412.9802768],[0.1,402.5233826],[0.12,392.8225985],[0.14,383.7909866],[0.16,375.3549897],[0.18,367.4518943],[0.2,360.0278584],[0.22,353.0363607],[0.24,346.4369683],[0.26,340.1943495],[0.28,334.2774746],[0.3,328.6589657],[0.32,323.3145613],[0.34,318.2226751],[0.36,313.3640284],[0.38,308.7213417],[0.4,304.2790764],[0.42,300.0232154],[0.44,295.9410766],[0.46,292.0211542],[0.48,288.2529814],[0.5,284.6270134],[0.52,281.1345252],[0.54,277.7675232],[0.56,274.5186685],[0.58,271.3812092],[0.6,268.3489218],[0.62,265.4160586],[0.64,262.5773025],[0.66,259.8277262],[0.68,257.162756],[0.7,254.5781401],[0.72,252.0699199],[0.74,249.6344047],[0.76,247.2681484],[0.78,244.9679295],[0.8,242.7307326],[0.82,240.5537314],[0.84,238.434274],[0.86,236.3698691],[0.88,234.3581741],[0.9,232.3969833],[0.92,230.4842184],[0.94,228.6179187],[0.96,226.796233],[0.98,225.0174115],[1,223.2797993],[1.02,221.5818294],[1.04,219.9220171],[1.06,218.2989542],[1.08,216.7113044],[1.1,215.1577983],[1.12,213.6372294],[1.14,212.1484501],[1.16,210.6903679],[1.18,209.2619421],[1.2,207.862181],[1.22,206.4901384],[1.24,205.1449114],[1.26,203.8256379],[1.28,202.5314938],[1.3,201.2616913],[1.32,200.0154769],[1.34,198.7921292],[1.36,197.5909573],[1.38,196.4112992],[1.4,195.2525204],[1.42,194.114012],[1.44,192.99519],[1.46,191.8954933],[1.48,190.8143833],[1.5,189.7513423]],"c":"force2","w":2.2},{"t":"text","p":[118.8,172.4],"s":"albedo 0.3","c":"force2","size":10,"a":"start"},{"t":"circle","p":[250.7,56,5],"c":"accent"},{"t":"circle","p":[250.7,193.7,4],"c":"muted"},{"t":"text","p":[259.7,60],"s":"Venus, 737 K","c":"accent","size":10,"a":"start"},{"t":"circle","p":[356,177.2,5],"c":"accent"},{"t":"circle","p":[356,186.1,4],"c":"muted"},{"t":"text","p":[365,181.2],"s":"Earth, 288 K","c":"accent","size":10,"a":"start"},{"t":"circle","p":[555.1,198.3,5],"c":"accent"},{"t":"circle","p":[555.1,198.3,4],"c":"muted"},{"t":"text","p":[564.1,188.3],"s":"Mars, 210 K","c":"accent","size":10,"a":"start"},{"t":"text","p":[269,207.7],"s":"equilibrium with the real albedo","c":"muted","size":10,"a":"start"}]}
---
Equilibrium temperature as a function of the distance from the Sun, for albedo $0$ and $0.3$, compared with the mean surface temperature of Venus, the Earth and Mars. The distance of Venus corresponds to an equilibrium temperature higher than that of the Earth for the same albedo; with its real albedo, about $0.77$, Venus would settle at about $227$ K, while the surface reaches about $737$ K.
:::

## The ice that defends itself {#ghiaccio}

Elin points out to Samuele a circle that climatologists know well. A colder planet forms more ice, ice increases the albedo, a higher albedo cools the planet further. A warmer planet loses ice, uncovers dark rock, absorbs more light and warms up further. If the planet’s albedo went down from 0.57 to 0.30, that of Earth, the equilibrium temperature would rise to about {{teq3|0}} kelvin, almost thirty degrees more. The ice makes the climate of the planet sensitive to every change in its surface, and this is why the Rari station also records the dust that settles on the expanse.

## The greenhouse effect of a thin air {#serra}

Now Elin opens the logs. The mean temperature of the surface, measured by the radiometers over a year, is about {{T|0}} kelvin, about {{gh|0}} degrees more than the equilibrium temperature. The difference is the greenhouse effect. Carbon dioxide is almost transparent to the light of the star, which falls mostly in the visible and in the near ultraviolet, and lets the light reach the ground. The ground emits in the infrared, at around thirteen micrometres, and in that region carbon dioxide has an intense absorption band, at around fifteen micrometres. Part of the radiation of the ground is absorbed by the air and partly sent back downwards, and the ground has to be warmer to get rid of the same power into space.

On the planet the atmosphere is thin, some forty times less dense than Earth’s, and the greenhouse effect is about ten degrees. On Earth, with the water vapour and the carbon dioxide of a denser atmosphere, it is about 33 degrees: the mean temperature of the surface is about 288 kelvin. Mars, with an atmosphere even thinner than that of the planet, has a mean temperature of about 210 kelvin, close to the equilibrium one. Venus is the extreme case: its clouds reflect more than three quarters of the Sun’s light, and its equilibrium temperature would be about 227 kelvin; its dense carbon dioxide atmosphere produces instead a greenhouse effect of about five hundred kelvin, and the surface reaches about 737.

## The sum in watts {#conto}

Samuele translates the balance into watts per square metre of surface, averaged over the whole planet and over the whole year. From the star about {{q4|0}} watts per square metre arrive on average, a quarter of the perpendicular flux. The ice and the air send more than half of them back into space, and the planet absorbs about {{qa|0}}. In equilibrium the same power has to leave again for space as infrared radiation. The radiometer facing downwards, however, says that the ground, at its mean temperature, emits about {{qs|0}} watts per square metre, more than the planet absorbs. The difference corresponds to the radiation that carbon dioxide intercepts and sends back downwards, and the radiometer facing upwards records it, at night, as a faint infrared glow of the sky.

## A long day {#giorno}

The formula for the equilibrium temperature assumes that heat is well spread between day and night. On the planet the day lasts {{dh|1}} hours, and the thin air carries little heat: the radiometers show that the ice, at noon, is tens of degrees warmer than at dawn. If the heat were not spread at all, and every lit point radiated only the light it receives, the point beneath the star would reach a temperature given by the same formula without the factor of four, and the side in shadow would cool down much more. The mean temperature obtained in that case is lower, because the fourth power gives the warm areas a greater weight in the emission. The reality of the planet lies between the two extremes, and the equilibrium temperature remains a reference point, useful for estimating how much the atmosphere and the surface change things.

## Summary {#riassunto}

The luminosity of a star is $L = 4\pi R^2\sigma T^4$, and in ratios with the Sun $L/L_\odot = (R/R_\odot)^2(T/T_\odot)^4$: the planet’s star, ten times as luminous as the Sun at 7760 K, has a radius of about 1.75 solar radii. The flux at distance $d$ is $L/(4\pi d^2)$, about 1140 W/m² for the planet. A planet that spreads its heat has an equilibrium temperature $[S(1-A)/(4\sigma)]^{1/4}$: with the high albedo of the ice, 0.57, about 216 K, some fifty degrees less than with zero albedo. The ice amplifies changes in the climate. The mean temperature measured, about 226 K, exceeds the equilibrium one by some ten degrees: it is the greenhouse effect of the thin carbon dioxide, against the 33 K of Earth and the 500 K or so of Venus.

## Check questions {#controllo}

::: esercizio The luminosity of Sirius [base]
Sirius A has a radius of 1.71 solar radii and a temperature of 9850 K. How many times as luminous as the Sun is it?
>>> soluzione
$L/L_\odot = 1.71^2 \times (9850/5772)^4 \approx 2.92 \times 8.48 \approx 25$.
:::

::: esercizio The more distant planet [medio]
If the planet were twice as far from the star, with the same albedo, what would its equilibrium temperature be?
>>> soluzione
The flux would become four times smaller, and the temperature, which goes as $S^{1/4}$, would be divided by $\sqrt 2$: about $216/1.41 \approx 153$ K.
:::

::: esercizio The temperature beneath the star [avanzato]
A point of ice with albedo 0.57 receives at noon the full flux of the star, 1140 W/m², and re-emits all of it without spreading it. What temperature does it reach? And a point of dark rock with albedo 0.10?
>>> soluzione
For the ice $T = [1140 \times 0.43/5.67 \times 10^{-8}]^{1/4} \approx 305$ K; for the rock $[1140 \times 0.90/5.67 \times 10^{-8}]^{1/4} \approx 366$ K. In reality the ice stops sooner, because at those temperatures it sublimates or melts and uses up energy.
:::

::: esercizio The temperature of Mars [medio]
Mars receives from the Sun about 586 W/m² and has an albedo of about 0.25. What equilibrium temperature does it have, and how does it compare with its mean temperature of about 210 K?
>>> soluzione
$T_{\text{eq}} = [586 \times 0.75/(4 \times 5.67 \times 10^{-8})]^{1/4} \approx 210$ K: the thin atmosphere of Mars produces a greenhouse effect of a few kelvin.
:::
