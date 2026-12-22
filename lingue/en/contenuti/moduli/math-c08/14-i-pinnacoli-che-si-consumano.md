---
id: m14
titolo: The pinnacles that wear away
sottotitolo: [sottotitolo] In front of the rock chimneys protected by a hard cap, the question of how long they will stay standing shows the limits of functions as models: formulas beyond the domain, events that change the law, quantities that depend on several variables, graphs seen in a window and iterations that amplify errors
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:camini
concetti: function, domain and codomain; piecewise-defined functions; graph of a function; increase and decrease; reconstructing the law from data
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Dominio, codominio e immagine”, “Leggere un grafico”, “Funzioni definite a tratti”, “Dati assegnati e ricostruzione della legge” and “Ripasso e collegamenti”; the rates of erosion are working hypotheses
---
## [tit] The chimneys {#camini}

The Obelisci Silfen are ten pinnacles of soft rock, up to 25 metres high, each covered by a cap of harder rock. As long as the cap holds, the column below stays standing; when it falls, the column wears away quickly and becomes a cone of debris. With an average temperature of {{Tc|0}} degrees the water in the cracks freezes and thaws many times, and every time it freezes its volume increases by about 9%, widening the fractures.

Tobia Ranuzzi wants to know how long the chimneys will stay standing, and Benedetta Marangoni proposes that he look for a function that gives the height as a function of time. The search becomes a review of the limits of functions as models.

## [tit] First limit: beyond the domain {#dominio}

One of the chimneys has lost its cap. Ruggero Tassinari, who has been measuring its height for some years, estimates that it is getting lower by about 3 centimetres a year. Tobia writes the affine law $h(t)=12-0.03\,t$, with the height in metres and the time in years from today, and works out that the chimney would vanish in 400 years.

Benedetta points out that the law was obtained from a few recent measurements, and that extending it for four centuries is an extrapolation very far from the data. Besides, the cone of debris grows at the base of the chimney and protects it: the lower the chimney becomes, the more its lower part stays buried, and the erosion slows down. The true law is probably decreasing and slower and slower, and the straight line overestimates the wear. Beyond 400 years, moreover, the formula gives negative heights, without meaning: the domain of the function ends when the chimney disappears, even if the formula would go on.

## [tit] Second limit: an event that changes the law {#evento}

For a chimney with its cap, the story has two stages. As long as the cap holds, the height stays almost constant; when it falls, the rapid descent begins. The height is therefore a piecewise function, with two different formulas before and after the fall. The difficulty is that the instant of the fall is unknown: it depends on an invisible fracture, on a freezing night, on a tremor.

The function exists, but no formula makes it possible to predict where the two pieces join. We can estimate, by observing many chimneys, how many caps fall on average each century, and move from a prediction for the single chimney to a prediction for the whole set: out of ten chimneys, how many will still be standing in a hundred years. It is the passage from deterministic functions to probability, which requires other tools.

## [tit] Third limit: a single variable {#variabili}

Tobia remarks that the two tallest chimneys are about the same age, as obtained from the layers of the rock, but have very different heights, 25 and 14 metres. The relation “age, height” therefore violates the definition of a function of the age, because two heights correspond to the same age. The height also depends on the hardness of the cap, on the quantity of water in the cracks, on the exposure to the wind. A function of a single variable describes a quantity well only when the other causes stay fixed, or count for little.

Benedetta adds that mathematics can handle functions of several variables, such as the height as a function of age and hardness together. For each pair of inputs there is then a single output, and the definition of function holds again; the price is a much larger number of measurements for reconstructing the law.

## [tit] Fourth limit: the window of the graph {#finestra}

Ruggero shows the graph of the measurements of one chimney over the last five years: the curve falls steadily, almost a straight line. Tobia concludes that the chimney always gets lower at the same rate. Benedetta stops him. A graph on a limited window suggests a behaviour without proving it: the same curve, seen over fifty years, might reveal still stretches and rapid stretches, or a seasonal pattern. Global properties, such as monotonicity on the whole domain, require an argument valid for every input: a proved formula, or a physical law.

## [tit] Fifth limit: iterations {#iterazioni}

The last limit concerns frost. Each cycle of freezing and thawing widens a crack by a small fraction of its width. If in each cycle the width grows by 0.2%, the width after one cycle is $f(w)=1.002\,w$, and after $n$ cycles it is obtained by applying $f$ $n$ times: $1.002^n\,w$. With 500 cycles the crack becomes about 2.7 times as wide.

The problem is the sensitivity. If the true growth were 0.3% per cycle, after 500 cycles the factor would be about 4.5. A difference of a tenth of a point in a single application changes the result by two thirds after many repetitions. Functions applied repeatedly amplify the errors in the parameters, and a distant prediction requires parameters measured with great precision. In mathematics these repetitions are called iterations, and their study shows both processes that settle down and processes sensitive to every slightest variation in the initial data.

## [tit] A function without a formula {#senza-formula}

Tobia asks whether, after all, the height of a chimney really is a function, given that no formula describes it. Benedetta answers with Dirichlet’s definition: to each instant there corresponds a single height, and this is enough. The function exists even if nobody knows how to write it, and Ruggero’s measurements know some of its values. Formulas are tools for describing a part of a function, or for approximating it; the function is the correspondence itself, between time and the height of the rock.

## What remains {#bilancio}

A function is a model, and the model has boundaries. The formula holds in the domain covered by the data, and the physical domain ends where the phenomenon ends. An unpredictable event may change the law, and then the prediction becomes probabilistic. A relation that depends on several causes may stop being a function of only one of them. A function may exist without a formula that describes it. A graph in a window suggests without proving, and iterations amplify the errors in the parameters. Tobia concludes that the chimneys will stay standing for a long time, and that nobody can say with a formula which will fall first.

## Check questions {#controllo}

::: esercizio Extrapolation [avanzato]
With the law $h(t)=12-0.03\,t$, what height would the chimney have in 50 years’ time? And in 500? Which of the two results is more reliable, and why?
>>> soluzione
$h(50)=10.5$ metres; $h(500)=-3$ metres, without meaning. The first stays closer to the data, but it is still an extrapolation; the second lies outside the physical domain.
:::

::: esercizio [blocco] A relation that is not a function [avanzato]
Explain why the relation that associates with each age a height of the chimneys is not a function, and how it can be made into a function.
>>> soluzione
To one age there correspond several heights, as for the two chimneys of 25 and 14 metres. It becomes a function if the input also includes the other causes, for example the pair of age and hardness of the cap, or if we consider a single chimney over time.
:::

::: esercizio [blocco] Sensitivity [avanzato]
Work out the growth factor of a crack after 1000 cycles with a growth of 0.2% and of 0.3% per cycle.
>>> soluzione
$1.002^{1000}\approx7.4$ and $1.003^{1000}\approx20$. The difference between the parameters is small, that between the results almost a factor of three.
:::
