---
id: m11
titolo: The light that makes the forest grow
sottotitolo: [sottotitolo] At the outpost that studies the forest, a dialogue on the curve that links light to the photosynthesis of leaves: a piecewise model and a model that approaches the maximum without reaching it, the translation due to respiration, the compensation point as a zero, the inverse and the composition with the light of the day
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:avamposto
concetti: increase and decrease; image; piecewise-defined functions; translations and reflections; zeros and sign; inverse function; composition of functions
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Dominio, codominio e immagine”, “Crescita, simmetrie e trasformazioni”, “Iniettività, suriettività e possibilità di invertire”, “Comporre funzioni e controllare gli ingressi” and “Funzioni definite a tratti”; F. F. Blackman, Optima and limiting factors, Annals of Botany 19, 1905; the numerical values are indicative and the dialogue is invented
c-co2p: co2*100
---
## The scene {#scena}

The Excubitorium Tova stands in the forest, 2.3 kilometres from the base of {{colonia}}. Nine researchers study there the output of the forest and the carbon dioxide it absorbs, together with the endemic species Dendroluella silvatica, an umbrella tree. Ruggero Tassinari has set up a transparent chamber around a leaf, with an adjustable lamp, and measures how much carbon dioxide the leaf absorbs at each intensity of light. Tobia Ranuzzi and Benedetta Marangoni have come to see the measurements.

## The dialogue {#dialogo}

**Tobia.** More light, more photosynthesis. So a straight line?

**Ruggero.** At the beginning, yes. With little light the leaf absorbs carbon dioxide in proportion to the light it receives. Then the growth slows down, and beyond a certain intensity the extra light goes unused, and the curve flattens out.

**Benedetta.** Then let us try to write it. Let us call $I$ the intensity of the light and $P$ the absorption. What is the domain?

**Tobia.** The intensities greater than or equal to zero. A negative light makes no sense.

**Ruggero.** The simplest model was proposed by Blackman in 1905: photosynthesis grows in proportion to the light until it meets a limit, and from there it stays constant. With the numbers of this leaf, $P=0.05\,I$ up to $I=400$, and then $P=20$. The units are those of the physiologists, micromoles per square metre per second, but for the reasoning they matter little.

**Benedetta.** A piecewise function: $P(I)=0.05\,I$ for $0\le I\le400$, and $P(I)=20$ for $I>400$. The two pieces join at $(400;20)$.

**Tobia.** And can it be inverted? I would like to know how much light is needed for a certain absorption.

**Benedetta.** In the first piece yes, the function is strictly increasing. In the second all the intensities above 400 give the same value, 20, and from the value 20 it is impossible to go back to one intensity alone. On the whole domain the function is increasing in the broad sense, and it is not injective.

**Ruggero.** The real measurements, besides, change more gradually. Look at the table: at 200 the leaf absorbs 8, at 400 about 11.4, at 800 about 14.5, at 1600 almost 17. Never a corner.

**Benedetta.** A model that fits better is $P(I)=\dfrac{20\,I}{I+300}$. Tobia, check the table.

**Tobia.** $P(200)=4000/500=8$. $P(400)=8000/700\approx11.4$. $P(800)=16{,}000/1100\approx14.5$. $P(1600)=32{,}000/1900\approx16.8$. It works.

**Benedetta.** Now the image. What does $P$ equal for very large intensities?

**Tobia.** The fraction $I/(I+300)$ is always less than 1, and approaches 1 when $I$ grows. So $P$ approaches 20 without reaching it.

**Benedetta.** The image is the interval $[0;20)$, with 20 excluded. The value 20 is a limit that the function comes close to without ever touching, and this is why there is no maximum: for every value taken there is a larger one. Half of the maximum, 10, is reached with $I=300$: the constant in the denominator has a precise meaning.

**Ruggero.** Can this model be inverted?

**Benedetta.** It is strictly increasing, so yes. From $P=20I/(I+300)$ we obtain $P(I+300)=20I$, that is $I(20-P)=300P$, and so
$$I(P)=\frac{300\,P}{20-P},\qquad 0\le P<20.$$
The domain of the inverse is the image of the function we started from. For $P=16$ we need $300\cdot16/4=1200$ units of light.

**Tobia.** And for $P=20$ the denominator vanishes. Consistent: no light is enough.

**Ruggero.** One piece is missing. The leaf breathes in the dark too, and gives back carbon dioxide. For this species, about 2 units. What I measure with the chamber is the net balance.

**Benedetta.** Then the net balance is the previous curve shifted down by 2: $N(I)=\dfrac{20\,I}{I+300}-2$. A vertical translation. In the dark it equals $-2$: the leaf loses carbon.

**Tobia.** The zero of $N$ is the intensity at which the leaf breaks even.

**Ruggero.** We call it the compensation point.

**Tobia.** $\dfrac{20\,I}{I+300}=2$ gives $20I=2I+600$, that is $I=600/18\approx33$. Below that light the balance is negative, above it positive.

**Benedetta.** The zero divides the domain into two stretches of constant sign, as for any increasing function. One last question: how does the absorption vary during the day?

**Ruggero.** The light of the day is in its turn a function of time. Ginevra has written a parabola for the greenhouses: the light grows from sunrise to noon and then falls. In the forest the maximum light, at noon and at the top of the canopy, reaches about 900 of our units.

**Benedetta.** Then the absorption as a function of time is a composition: first the time becomes light, then the light becomes absorption. If $L(t)$ is the light, the net absorption is $N(L(t))$.

**Tobia.** And the composition behaves strangely: at noon the light is three times that of mid-morning, say 900 against 300, but the net absorption is only $15-2=13$ against $10-2=8$, less than double.

**Ruggero.** That is saturation. The leaf works well with moderate light, and above a certain intensity the extra light yields little. This is why the forest has so many leaves in the shade: each one makes efficient use of the little light it receives.

**Tobia.** In the planet’s air there is a great deal of carbon dioxide. Doesn’t that count too?

**Ruggero.** It does, and here there is about {{co2p|0}}% of it, hundreds of times more than on Earth. With so much carbon dioxide available, almost the only thing left to limit the leaf is light. This is why my curves have light as their only input.

**Benedetta.** And the leaves lower down, under the canopy?

**Ruggero.** They receive the light filtered by the leaves above. In canopies the light falls exponentially with the thickness of leaves crossed: after a layer that botanists measure with an index, the light is reduced by a factor $e^{-0.5}$ for each unit. Under two units about 37% of it arrives.

**Tobia.** Then the light of a leaf deep down is a function of the thickness, $I(s)=900\,e^{-0.5\,s}$, and the absorption is once again a composition, $N(I(s))$. With $s=2$ the light is about 330, and the net absorption about $20\cdot330/630-2\approx8.5$, against 13 at the top.

**Ruggero.** Exactly. The leaf in the shade receives a little more than a third of the light, and absorbs two thirds of what the one at the top absorbs. Saturation works in favour of the forest.

## What remains {#bilancio}

The photosynthesis of a leaf is an increasing function of light. Blackman’s model is a piecewise function, with a constant second piece that prevents its being inverted; the gradual model is strictly increasing, has image $[0;20)$ and approaches the limit without reaching it, and its inverse is defined on the image. Respiration translates the curve downwards, and the zero of the translated curve is the compensation point. Composed with the light that falls inside the canopy, it shows why leaves in the shade work efficiently. Composed with the light of the day, the curve shows saturation: tripling the light increases the absorption much less than threefold.

## Check questions {#controllo}

::: esercizio [blocco] Half of the maximum [avanzato]
With the model $P(I)=\dfrac{P_{max}\,I}{I+K}$, prove that half of the limiting value is reached for $I=K$.
>>> soluzione
$P(K)=\dfrac{P_{max}K}{2K}=\dfrac{P_{max}}2$. The constant $K$ is the half-saturation intensity.
:::

::: esercizio The compensation point [avanzato]
With $P_{max}=20$, $K=300$ and a respiration of 3 units, find the compensation point. Does it rise or fall with respect to the case with respiration 2?
>>> soluzione
$20I/(I+300)=3$ gives $17I=900$, $I\approx53$. The point rises: a leaf that respires more needs more light to break even.
:::

::: esercizio [blocco] Blackman’s model inverted [avanzato]
On what domain is Blackman’s model invertible? Write the inverse on that domain.
>>> soluzione
On the first piece, $[0;400]$, where $P=0.05\,I$ is strictly increasing. The inverse is $I=20\,P$, defined for $0\le P\le20$.
:::
