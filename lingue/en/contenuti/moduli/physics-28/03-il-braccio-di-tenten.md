---
id: m03
titolo: The arm of Tenten
sottotitolo: Field chapter in the tunnel of the Tenten outpost, where a geophysicist runs a laser beam along two perpendicular arms of a hundred metres to sense the ground as it deforms, to understand how the Michelson interferometer works, how displacements of a fraction of a micrometre are measured by counting fringes, why the experiment of Michelson and Morley changed physics and how interferometers kilometres long have revealed gravitational waves
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:avamposto
concetti: Michelson interferometer; length measurements with light; gravitational waves; path difference; coherence; intensity of the fringes
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraphs “The Michelson interferometer” and “Gravitational waves: LIGO and Virgo”
c-dl: 1.2e-5*100*0.1*1e6
c-nf: 1.2e-5*100*0.1/(1064e-9/2)
---
## The L-shaped tunnel {#galleria}

The Tenten outpost is a small geophysical observatory dug into the rock, a few hours by rover from {{colonia}}, where the ground is more compact and far from the vibrations of the village. Its two tunnels, perpendicular and a hundred metres long each, form a great L. Galina Petrova, the geophysicist who looks after them, has installed an interferometer there: a laser at the corner of the L, a plate that divides the beam in two, a mirror at the end of each tunnel. The instrument measures by how much one tunnel lengthens or shortens relative to the other, and from this obtains how the ground deforms under the tides of the star, under the heat of the day and under meteorite impacts. Nicolò Arena asks how a tunnel of a hundred metres can be measured to within a hair’s breadth.

## The Michelson interferometer {#michelson}

The design was invented by Albert Michelson in 1881. A beam of light falls on a half-silvered plate tilted at 45 degrees, the beam splitter: half the light continues along one arm, half is reflected along the perpendicular arm. At the end of each arm a mirror sends the light back, and the two beams, recombined by the splitter, reach a detector. Since they come from the same laser, they are coherent and interfere.

If the arms have lengths $L_1$ and $L_2$, the path difference is $\Delta = 2(L_1 - L_2)$, because each arm is travelled twice. With beams of equal intensity the detector receives

$$I = I_0\cos^2\frac{\pi\Delta}{\lambda}.$$

When a mirror moves by half a wavelength, the path difference changes by a whole wavelength and one complete fringe passes at the detector, from bright to dark and back to bright. By counting $N$ fringes a displacement $N\lambda/2$ is measured. With Galina’s infrared laser, at 1064 nanometres, each fringe corresponds to 532 nanometres; by interpolating the intensity between bright and dark one gets down to a hundredth of a fringe, a few nanometres.

::: figura libro-michelson
{"w":760,"h":320,"items":[{"t":"rect","p":[40,155,70,30],"c":"force","r":4},{"t":"text","p":[75,205],"s":"laser","c":"force","size":11},{"t":"line","p":[308,192,352,148],"c":"ax","w":3.2},{"t":"text","p":[360,204],"s":"splitter","c":"ax","size":11,"a":"start"},{"t":"line","p":[650,140,650,200],"c":"body","w":5},{"t":"text","p":[650,215],"s":"mirror 1","c":"body","size":11},{"t":"line","p":[300,40,360,40],"c":"body","w":5},{"t":"text","p":[372,44],"s":"mirror 2","c":"body","size":11,"a":"start"},{"t":"rect","p":[310,290,40,18],"c":"force3","r":3},{"t":"text","p":[372,304],"s":"detector","c":"force3","size":11,"a":"start"},{"t":"line","p":[110,170,330,170],"c":"force","w":2},{"t":"line","p":[330,170,650,170],"c":"force","w":2},{"t":"line","p":[330,170,330,40],"c":"force2","w":2},{"t":"line","p":[330,170,330,290],"c":"force3","w":2.2},{"t":"text","p":[490,160],"s":"arm L₁","c":"force","size":11},{"t":"text","p":[300,100],"s":"arm L₂","c":"force2","size":11,"a":"end"},{"t":"arrow","p":[660,170,700,170],"c":"muted","w":1.4,"head":8},{"t":"text","p":[700,190],"s":"λ/4","c":"muted","size":11}]}
---
Layout of the Michelson interferometer. The beam splitter separates the laser light along two perpendicular arms; the mirrors send it back and the two beams recombine at the detector. If one arm lengthens by $\lambda/4$, the path difference changes by $\lambda/2$ and a bright fringe becomes dark.
:::

## The ground that breathes {#suolo}

On the airless planet, the Tenten interferometer does without vacuum tubes: the tunnels are open to the natural vacuum. The problem is temperature. The rock of the tunnels heats up and cools down with the day, much less than the exposed surface but enough to lengthen. With an expansion coefficient of about twelve millionths per degree, a tunnel of a hundred metres that warms by a tenth of a degree lengthens by about {{dl|0}} micrometres: about {{nf|0}} fringes passing at the detector. Galina counts the fringes one by one with a double detector that also distinguishes the direction of the displacement, and works out how the tunnels lengthen in the course of the day. The two tunnels expand in almost the same way, and their difference, which is what the interferometer measures, stays small: it is the first advantage of an instrument with two arms.

On this slow background rapid signals are superimposed. When a meteorite of a few kilograms hits the plain a few kilometres away, the seismic wave deforms the tunnels for a few seconds, and the detector records a train of oscillations of a few fringes. From this Galina obtains the time and direction of the impact, and the weather station keeps a log of them.

## The tides of the star {#maree}

Among the signals that Galina records there is an extremely slow and regular one, which repeats twice for every day of the planet. The gravity of the star and that of the moon do not pull equally on the nearer and the further parts of the planet, and the ground itself deforms, rising and falling by some tens of centimetres twice a day, like Earth’s oceans. The two tunnels, oriented differently relative to the direction of the star, lengthen at different times, and the interferometer measures the difference: a strain of a few parts in a hundred million, that is a few micrometres over a hundred metres. From the delay between the predicted tide and the measured one Galina obtains how rigid and how viscous the deep rock of the planet is, a piece of information that no drill could give her.

## The wind that was not there {#morley}

In 1887 Michelson and Edward Morley used an interferometer to look for the motion of Earth through the ether, the medium that was then thought to carry light. If light travelled in the ether like sound in air, an arm oriented in the direction of Earth’s motion and a perpendicular one ought to give slightly different round-trip times, and when the instrument was rotated the fringes ought to shift. The instrument, mounted on a slab of stone floating on mercury so that it could be rotated gently, had a path lengthened by multiple reflections to about eleven metres. The expected shift was about four tenths of a fringe; the measured one was less than a twentieth of that value. The speed of light turned out to be the same in all directions, whatever the motion of Earth. The null result was one of the clues from which special relativity was born in 1905.

## The metre made of light {#metro}

Michelson also understood that fringes could become a universal ruler. In 1892 and 1893 he compared the standard metre kept at Sèvres, near Paris, with the wavelength of the red line of cadmium, counting the fringes while a mirror was moving. It was the first step towards a definition of the metre based on light instead of on a metal bar. In 1960 the metre was defined as a fixed number of wavelengths of the light of krypton, and in 1983 as the distance travelled by light in a vacuum in a fixed fraction of a second.

## The waves of space {#onde}

General relativity predicts that accelerated masses produce gravitational waves, deformations of space that travel at the speed of light. A wave passing through an interferometer lengthens one arm and shortens the other, then reverses the effect half a period later. The deformation is measured by a number $h$, the relative change in length: an arm of length $L$ changes by about $hL/2$.

The waves that reach Earth from the most intense sources, the mergers of black holes and of neutron stars, have $h$ of about $10^{-21}$. With the four-kilometre arms of the American LIGO interferometers, the difference in length between the two arms is a few $10^{-18}$ metres, a few thousandths of the diameter of a proton. To measure it, each arm contains a cavity in which light bounces a few hundred times between two mirrors, multiplying the effect; the power of the laser is built up to hundreds of kilowatts in the cavities; and the mirrors, cylinders of fused silica of tens of kilograms, hang from suspensions that isolate them from the vibrations of the ground. The four-kilometre tubes are kept at a high vacuum, because even the molecules of air crossing the beam would change the optical path.

On 14 September 2015 the two LIGO detectors recorded the first gravitational wave, produced by the merger of two black holes more than a billion light years away. In 2017 the European interferometer Virgo, near Pisa, with arms of three kilometres, joined them, and on 17 August 2017 the network recorded the merger of two neutron stars, followed 1.7 seconds later by a flash of gamma rays observed by a satellite: gravitational waves travel at the speed of light.

::: figura libro-ligo
{"w":760,"h":235,"items":[{"t":"line","p":[50,170,717,170],"c":"ax","w":1.6},{"t":"line","p":[79,170,79,176],"c":"ax","w":1.2},{"t":"text","p":[79,194],"s":"10⁻¹⁸ m","c":"ax","size":10},{"t":"line","p":[137,170,137,176],"c":"ax","w":1.2},{"t":"text","p":[137,194],"s":"10⁻¹⁶ m","c":"ax","size":10},{"t":"line","p":[195,170,195,176],"c":"ax","w":1.2},{"t":"text","p":[195,194],"s":"10⁻¹⁴ m","c":"ax","size":10},{"t":"line","p":[253,170,253,176],"c":"ax","w":1.2},{"t":"text","p":[253,194],"s":"10⁻¹² m","c":"ax","size":10},{"t":"line","p":[311,170,311,176],"c":"ax","w":1.2},{"t":"text","p":[311,194],"s":"10⁻¹⁰ m","c":"ax","size":10},{"t":"line","p":[369,170,369,176],"c":"ax","w":1.2},{"t":"text","p":[369,194],"s":"10⁻⁸ m","c":"ax","size":10},{"t":"line","p":[427,170,427,176],"c":"ax","w":1.2},{"t":"text","p":[427,194],"s":"10⁻⁶ m","c":"ax","size":10},{"t":"line","p":[485,170,485,176],"c":"ax","w":1.2},{"t":"text","p":[485,194],"s":"10⁻⁴ m","c":"ax","size":10},{"t":"line","p":[543,170,543,176],"c":"ax","w":1.2},{"t":"text","p":[543,194],"s":"10⁻² m","c":"ax","size":10},{"t":"line","p":[601,170,601,176],"c":"ax","w":1.2},{"t":"text","p":[601,194],"s":"10⁰ m","c":"ax","size":10},{"t":"line","p":[659,170,659,176],"c":"ax","w":1.2},{"t":"text","p":[659,194],"s":"10² m","c":"ax","size":10},{"t":"line","p":[717,170,717,176],"c":"ax","w":1.2},{"t":"text","p":[717,194],"s":"10⁴ m","c":"ax","size":10},{"t":"line","p":[705.5,170,705.5,108],"c":"force2","w":1.6},{"t":"circle","p":[705.5,170,4.5],"c":"force2"},{"t":"text","p":[713.5,100],"s":"LIGO arm, 4 km","c":"force2","size":11,"a":"end"},{"t":"line","p":[427.8,170,427.8,138],"c":"force","w":1.6},{"t":"circle","p":[427.8,170,4.5],"c":"force"},{"t":"text","p":[427.8,130],"s":"laser, 1064 nm","c":"force","size":11},{"t":"line","p":[311,170,311,108],"c":"muted","w":1.6},{"t":"circle","p":[311,170,4.5],"c":"muted"},{"t":"text","p":[311,100],"s":"atom, 10⁻¹⁰ m","c":"muted","size":11},{"t":"line","p":[172.7,170,172.7,138],"c":"muted","w":1.6},{"t":"circle","p":[172.7,170,4.5],"c":"muted"},{"t":"text","p":[172.7,130],"s":"proton, 1.7·10⁻¹⁵ m","c":"muted","size":11},{"t":"line","p":[96.5,170,96.5,108],"c":"force4","w":1.6},{"t":"circle","p":[96.5,170,4.5],"c":"force4"},{"t":"text","p":[96.5,100],"s":"change hL, 4·10⁻¹⁸ m","c":"force4","size":11,"a":"start"},{"t":"text","p":[717,220],"s":"length","c":"ax","size":11,"a":"end"}]}
---
Lengths involved in detecting a gravitational wave, on a logarithmic scale: the LIGO arm, the wavelength of the laser, the diameter of an atom and of a proton, and the change in length produced by a wave with $h=10^{-21}$, a few thousandths of the diameter of a proton.
:::

## A detector on the planet? {#pianeta}

Nicolò asks whether the planet, with its natural vacuum, would be the ideal place for a gravitational wave detector. Galina answers that the vacuum would save the tubes, but it is not enough. The ground of the planet is continually shaken by meteorite impacts, and the swings of temperature between day and night are enormous: the mirrors would have to be isolated from both better than on Earth. For low-frequency waves, in any case, the best place is space: in 2024 the European space agency approved the LISA mission, three satellites millions of kilometres apart that will exchange laser beams.

## Summary {#riassunto}

The Michelson interferometer divides a beam into two perpendicular arms and recombines them: the path difference $2(L_1 - L_2)$ sets the intensity $I_0\cos^2(\pi\Delta/\lambda)$, and every displacement of a mirror by $\lambda/2$ makes one fringe pass. By counting fringes, displacements of nanometres are measured: at Tenten the thermal lengthening of the tunnels and the seismic waves of the impacts. In 1887 Michelson and Morley found no motion of Earth relative to the ether, a clue towards relativity. Light has become the standard of the metre. The LIGO and Virgo interferometers, with arms of kilometres, cavities, powerful lasers and isolated mirrors, have been revealing since 2015 gravitational waves that change lengths by one part in $10^{21}$.

## Check questions {#controllo}

::: esercizio The counted fringes [base]
If 2000 fringes are counted with a laser of 633 nm, how far has the mirror moved?
>>> soluzione
$2000 \times 633/2 = 633{,}000$ nm, that is 0.633 mm.
:::

::: esercizio A quarter of a fringe [medio]
With a laser of 1064 nm, by how much must the difference between the arms change for the intensity to go from the maximum to half of it?
>>> soluzione
We need $\Delta = \lambda/4 = 266$ nm, that is a displacement of the mirror of 133 nm.
:::

::: esercizio The strain at LIGO [medio]
A wave with $h = 10^{-21}$ passes through an arm of 4 km. By how much does the length of the arm change?
>>> soluzione
$hL/2 = 10^{-21} \times 4000/2 = 2 \times 10^{-18}$ m.
:::

::: esercizio The fringes of Michelson and Morley [avanzato]
With a path of 11 m and light of 550 nm, the expected shift was $2L(v/c)^2/\lambda$ fringes, on rotating by 90°. With $v/c = 10^{-4}$, how much is this?
>>> soluzione
$2 \times 11 \times 10^{-8}/5.5 \times 10^{-7} = 0.4$ fringes.
:::

::: esercizio The tide in the tunnel [medio]
A strain of $3 \times 10^{-8}$ lengthens a tunnel of 100 m. How many fringes pass at the detector with a laser of 1064 nm?
>>> soluzione
The lengthening is $3 \times 10^{-6}$ m; each fringe corresponds to 532 nm, and $3 \times 10^{-6}/5.32 \times 10^{-7} \approx 5.6$ fringes pass.
:::
