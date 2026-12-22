---
id: m05
titolo: The balanced metre rule
sottotitolo: A quick laboratory with a wooden metre rule resting on the edge of a marker stone and a few standard masses, to weigh the rule itself and a rock sample with the equilibrium of torques alone, and to discover that the result is the same on every planet
tipo: laboratorio
livello: base
minuti: 35
luogo: minore:cippo
concetti: levers and mechanical advantage; torque of a force; centroid; equilibrium conditions of the rigid body; arm and line of action
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraph “Levers”; measurements by Kofi Asante at the marker stone, invented data built for the exercise
c-wd: 0.0435*g
c-we: 0.0435*9.81
---
## The question {#domanda}

On the road to the terraces, a marker stone shows the boundary of the pastures of the colony’s goats. Its top is cut to a sharp, horizontal edge, and Kofi Asante, who passes there every day, has had the idea of using it as a fulcrum. He has with him a carpenter’s metre rule, a wooden rod graduated in centimetres, two standard masses of 100 and 200 grams and a rock sample picked up on the road. The question of the laboratory is a single one: can the rule, and then the rock, be weighed using only the edge of the stone and the standard masses?

## First: the centre of gravity of the rule {#baricentro}

Kofi rests the rule across the edge and slides it until it balances. The rule is in equilibrium when its centre of gravity is exactly above the edge: in that case the weight has zero lever arm with respect to the fulcrum. The reading gives 50.2 cm. The rule is almost uniform; the two millimetres of deviation from the centre come from one of the ends, reinforced with a brass plate.

## Second: the mass of the rule {#massa}

Then Kofi places the 100 g mass on the rule, centred on the 10 cm mark, and looks for the new position of equilibrium. The fulcrum has to move towards the mass. The rule balances with the edge beneath the 34.1 cm mark.

With respect to the fulcrum, the standard mass is on the side of the small numbers, at $34.1 - 10 = 24.1$ cm; the centre of gravity of the rule on the opposite side, at $50.2 - 34.1 = 16.1$ cm. Equating the two torques, and cancelling the gravity that appears on both sides,

$$ 100\ \text{g} \times 24.1 = M_\text{rule} \times 16.1 , $$

and the mass of the rule is about 149.7 g. Kofi repeats the trial with the 200 g mass on the 20 cm mark: equilibrium falls at 32.9 cm, and the calculation gives $200 \times 12.9/17.3 \approx 149.1$ g. The two measurements agree to within half a gram or so, and Kofi takes the mean, 149.4 g.

## Third: the rock {#roccia}

With the rule now calibrated, Kofi places the rock sample on the 5 cm mark. The rule balances with the fulcrum at 40.0 cm. The rock is 35.0 cm from the fulcrum, the centre of gravity of the rule 10.2 cm on the opposite side, and the equilibrium of the torques gives

$$ m_\text{rock} = 149.4\ \text{g} \times \frac{10.2}{35.0} \approx 43.5\ \text{g} . $$

## The data {#dati}

| trial | mass placed (g) | position of the mass (cm) | fulcrum at equilibrium (cm) | result |
|---:|---:|---:|---:|---|
| 1 | none | | 50.2 | centre of gravity of the rule |
| 2 | 100 | 10.0 | 34.1 | rule 149.7 g |
| 3 | 200 | 20.0 | 32.9 | rule 149.1 g |
| 4 | rock | 5.0 | 40.0 | rock 43.5 g |

## The uncertainty {#incertezza}

Kofi estimates that he can read the position of the fulcrum with an uncertainty of about one millimetre, because the edge of the stone is not perfectly sharp and the rule stays balanced over a small stretch. In the measurement of the rock the shorter arm, 10.2 cm, is the most sensitive to that error: one millimetre in ten centimetres is one per cent, and the mass of the rock has an uncertainty of about half a gram. To reduce it the rock would have to be placed closer to the fulcrum, making the rule work with more similar arms, or else a standard mass would have to be used together with the rock.

## What Kofi did not expect {#gravita}

In the laboratory notebook Kofi notes a conclusion that surprises him. In all the equations gravity appears on both sides, multiplied by every mass, and cancels. The lever compares two masses through their torques, and the result is the same on every planet: the rule has a mass of 149.4 g here as on Earth. A spring dynamometer, instead, measures weight. Hung from a dynamometer, the rock would pull the spring with about {{wd|2}} N on {{pianeta}} and with about {{we|2}} N on Earth, and a dynamometer calibrated on Earth would show here a mass smaller than the true one. For this reason the store of the colony weighs goods with beam balances and steelyards, and uses dynamometers only for measuring forces.

## An improvised steelyard {#stadera}

Kofi pushes the idea one step further. He fixes the fulcrum once and for all at the 40 cm mark, with a nail pushed through a hole and resting on the edge of the stone, and hangs a hook at the 5 cm mark for the load. Then he uses the 100-gram mass as a sliding weight on the other side. Now the rule is a steelyard: for each load the sliding mass is moved until there is equilibrium and the position is read. With the hook 35 cm from the fulcrum, every centimetre of displacement of the sliding mass corresponds to $100/35$, about 2.9 grams of load, and the scale is uniform.

There remains the weight of the rule, which with the fulcrum at 40 cm has its centre of gravity on the side opposite the hook, at 10.2 cm, the same side as the sliding mass. Its torque adds to that of the sliding mass and shifts the beginning of the scale: even with the sliding mass above the fulcrum, the hook has to carry 43.5 g for the rule to stay horizontal. The improvised steelyard therefore weighs only loads greater than that value, and the mass is obtained by adding 43.5 g to that shown by the position of the sliding mass. Kofi checks it with the rock, which he now knows to be 43.5 g: the rock balances the rule with the sliding mass exactly above the fulcrum, as it must. The steelyard is much quicker to use than the rule with its fulcrum shifted at every weighing, and Kofi leaves it hanging in the school laboratory.

::: esercizio The scale of the steelyard [medio]
With the improvised steelyard, fulcrum at 40 cm and hook at 5 cm, where must the 100 g sliding mass be for a load of 100 g?
>>> soluzione
Torques with respect to the fulcrum: $100 \times 35 = 149.4 \times 10.2 + 100\,x$, so $x \approx 19.8$ cm from the fulcrum, on the 59.8 cm mark.
:::

## Check questions {#controllo}

::: esercizio Checking one row [base]
With the data of trial 3, work out the mass of the rule again.
>>> soluzione
Mass at $32.9 - 20.0 = 12.9$ cm from the fulcrum, centre of gravity at $50.2 - 32.9 = 17.3$ cm: $M = 200 \times 12.9/17.3 \approx 149.1$ g.
:::

::: esercizio The prediction [medio]
Where should the fulcrum be put if the 200 g mass were placed on the 5 cm mark?
>>> soluzione
With the fulcrum at $p$: $200\,(p - 5) = 149.4\,(50.2 - p)$, so $p = (1000 + 7500)/349.4 \approx 24.3$ cm.
:::
