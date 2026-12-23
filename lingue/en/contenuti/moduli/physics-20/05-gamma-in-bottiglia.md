---
id: m05
titolo: Gamma in a bottle
sottotitolo: The Clément–Desormes experiment repeated in the restored laboratory of the observatory, with a demijohn, a small pump and a water manometer, to measure the ratio of the specific heats of the air of the modules and of a sample of the planet’s air, making use of a rapid adiabatic expansion followed by an isochoric return to room temperature
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: adiabatic processes; isobaric and isochoric processes; first law of thermodynamics; isothermal processes
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraph “Elementary transformations”; N. Clément and C. B. Desormes, “Détermination expérimentale du zéro absolu de la chaleur et du calorique spécifique des gaz”, Journal de physique 89 (1819)
c-g1: 20.0/(20.0-5.6)
c-g2: 20.0/(20.0-5.4)
c-cv: (1-co2)*2.5*8.314+co2*28.5
c-gt: ((1-co2)*2.5*8.314+co2*28.5+8.314)/((1-co2)*2.5*8.314+co2*28.5)
c-co2p: 100*co2
c-cs: sqrt(((1-co2)*2.5*8.314+co2*28.5+8.314)/((1-co2)*2.5*8.314+co2*28.5)*8.314*T/(co2*0.044+(1-co2)*0.028))
c-cn: sqrt(8.314*T/(co2*0.044+(1-co2)*0.028))
---
## The demijohn {#damigiana}

The Observatorium Tomar is a dome on a hill of red rock, abandoned by the first expedition and partly restored by the colony. One of its rooms, sealed again and pressurised, has become the school’s laboratory. There Fatou Ndiaye and Paloma Reyes are preparing an experiment more than two hundred years old: measuring the ratio $\gamma = C_P/C_V$ of the specific heats of a gas with a glass demijohn.

The demijohn has a volume of twenty litres and is closed by a stopper with three holes. Through the first passes a tube connected to a small hand pump; through the second, a tube connected to a water manometer, a U-tube that measures the difference between the pressure inside and that of the laboratory; the third is closed by a wide tap, which opens and closes with a flick of the wrist.

## The procedure {#procedimento}

Fatou pumps a little air into the demijohn, until the water of the manometer shows a difference of a few tens of centimetres. Then she waits a few minutes: the compression has warmed the air, which gives up heat to the glass and returns to the temperature of the laboratory. The pressure falls a little and settles. Fatou reads the difference in level $h_1$.

Then she opens the tap and closes it again at once, in less than a second. The air of the demijohn expands outwards until it reaches the pressure of the laboratory, and the manometer drops to zero. The expansion is so rapid that the air receives very little heat from the glass: it is almost adiabatic, and the air cools down.

Once the tap is closed, the cold air receives heat from the glass and slowly returns to room temperature, at constant volume. Its pressure rises again, and the manometer settles on a new difference $h_2$, smaller than $h_1$.

## Where the formula comes from {#formula}

Paloma explains to Fatou how to obtain $\gamma$ from the two readings. Let us follow a portion of air that stays in the demijohn from beginning to end. In the first phase, the adiabatic expansion, the portion goes from the pressure $p_0 + \rho g h_1$ to the pressure of the laboratory $p_0$, and its temperature drops. In the second phase, at constant volume, it returns to the initial temperature, and its pressure rises to $p_0 + \rho g h_2$.

The initial state and the final state of the portion are at the same temperature: they are connected by an isothermal. Comparing the adiabatic and the isothermal between the same pressures, and using the fact that the differences in pressure are small compared with $p_0$, we obtain an extremely simple relation:

$$\gamma \approx \frac{h_1}{h_1 - h_2}.$$

The volume of the demijohn and the temperature are superfluous: the two readings of the manometer are enough.

## The measurements {#misure}

With the air of the laboratory, the same as that of the modules, Fatou repeats the measurement five times, starting each time from $h_1 = 20.0$ cm. The mean of the final readings is $h_2 = 5.6$ cm, and the ratio is

$$\gamma \approx \frac{20.0}{20.0 - 5.6} \approx {{g1|2}}.$$

The theoretical value for a gas of diatomic molecules, such as nitrogen and oxygen, is $\gamma = \tfrac{7}{5} = 1.40$. The measurement is within one per cent of the expected value.

Then Paloma empties the demijohn with a vacuum pump and fills it with a sample of the air outside, compressed by her machines up to the pressure of the laboratory. The planet’s air contains {{co2p|0}} per cent of carbon dioxide, a linear molecule of three atoms that, at these temperatures, absorbs energy in some vibrations as well. Its molar specific heat is higher than that of nitrogen, and the $\gamma$ of the mixture lower. With the same procedure Fatou finds $h_2 = 5.4$ cm and

$$\gamma \approx \frac{20.0}{20.0 - 5.4} \approx {{g2|2}}.$$

The theoretical value for the mixture, calculated from the molar capacities of the two gases weighted with their fractions, is about {{gt|2}}. The demijohn tells the two gases apart.

## The sources of error {#errori}

Paloma asks Fatou to think about what might distort the measurement.

The first source is the duration of the opening. If the tap stays open too long, the cold air begins to receive heat from the glass before the closing, and the expansion ceases to be adiabatic: the warming after the closing is smaller, $h_2$ turns out smaller, and $\gamma$ comes out smaller than the true one. If it stays open too briefly, the air does not get all the way to the pressure of the laboratory. Fatou tries different durations and chooses the one that gives the most repeatable readings.

The second source is oscillations. When the tap is opened, the air that comes out and the gas that expands may oscillate for an instant above and below the outside pressure, like a spring that bounces. A wide tap, opened abruptly, reduces the problem.

The third source is the temperature of the laboratory. Between the first reading and the second a few minutes go by, and if the room warms up or cools down the readings shift. Hamid Rahimi’s heat pumps keep the laboratory at a constant temperature to within a tenth of a degree.

## Why $\gamma$ matters {#perche}

The ratio of the specific heats decides how a gas behaves in all rapid transformations: how much it warms up in a compression, how much it cools in an expansion, how quickly sound travels in it. It was precisely the speed of sound that made it famous: at the beginning of the nineteenth century Pierre Simon Laplace showed that Newton’s formula for the speed of sound in air gave too low a value because it treated the compressions of the wave as isothermal, while they are adiabatic, and that the correction required precisely the factor $\gamma$. The Clément–Desormes experiment, published in 1819, was one of the first direct measurements of that factor.

## Sound in the planet’s air {#suono}

With the value of $\gamma$ measured, Fatou calculates the speed of sound in the air outside. For an ideal gas it is $c = \sqrt{\gamma RT/M}$, where $M$ is the molar mass. The planet’s air, with its mixture of nitrogen and carbon dioxide, has a molar mass of about 31 grams per mole, and at the average temperature of the planet sound runs through it at about {{cs|0}} metres per second.

If the compressions of the sound wave were isothermal, as Newton believed, the formula would be the same without the factor $\gamma$, and would give about {{cn|0}} metres per second, a value too low by almost fifteen per cent. The compressions and rarefactions of a sound wave are too rapid for heat to have time to pass from one zone to another: they are adiabatic, and the compressed gas warms up a little, making the air stiffer.

Fatou notes that, in the planet’s thin air, sound is extremely weak, because the air carries little energy, but travels almost at the same speed as on Earth. The speed depends on the temperature and on the mass of the molecules; the pressure cancels.

## Summary {#riassunto}

The Clément–Desormes experiment measures $\gamma = C_P/C_V$ with a demijohn, a small pump and a manometer. A little air is compressed and allowed to return to room temperature, and $h_1$ is read; the tap is opened for an instant, producing an adiabatic expansion; after the closing the air returns to room temperature at constant volume, and the manometer shows $h_2$. For small differences in pressure $\gamma \approx h_1/(h_1 - h_2)$. For the air of the modules the measurement gives a value close to 1.40, for the planet’s air, rich in carbon dioxide, a lower value. The main sources of error are the duration of the opening, the oscillations and the variations of the room temperature.

## Check questions {#controllo}

::: esercizio Helium [base]
If the demijohn were filled with helium, with $\gamma = 5/3$, and we started from $h_1 = 20.0$ cm, what reading $h_2$ would we expect?
>>> soluzione
From $\gamma = h_1/(h_1 - h_2)$ we obtain $h_2 = h_1(1 - 1/\gamma) = 20.0 \times 0.4 = 8.0$ cm.
:::

::: esercizio The slow tap [medio]
Fatou leaves the tap open for three seconds, and finds $h_2 = 5.0$ cm with the air of the modules. What value of $\gamma$ does she obtain, and why is it wrong?
>>> soluzione
$\gamma \approx 20/15 \approx 1.33$. During the long opening the air began to warm up; after the closing the warming that remains is smaller, $h_2$ comes out smaller and the result is distorted.
:::

::: esercizio Why it cools down [medio]
Explain with the first law why the air of the demijohn cools down while the tap is open.
>>> soluzione
During the rapid expansion the air does work on the air outside without receiving heat, and so $\Delta U = -W < 0$. The internal energy of an ideal gas depends only on the temperature, which therefore drops.
:::
