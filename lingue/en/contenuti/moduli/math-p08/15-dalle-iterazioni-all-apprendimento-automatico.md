---
id: m15
titolo: From iterations to machine learning
sottotitolo: A bridge between the iterations of the path and the methods with which machines learn from data, starting from a program that estimates the age of lavas in a research outpost; gradient descent as a fixed-point iteration, the learning rate that decides stability, the conditioning that slows training down, Newton as a descent corrected by curvature and backward automatic differentiation
tipo: ponte
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: contractions and error estimates; stability and derivative at the fixed point; conditioning; Newton's method and quadratic convergence; dual numbers and automatic differentiation
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Un intero intervallo che si contrae”, “Una pendenza misura l’effetto delle perturbazioni”, “Condizionamento: quanto cambia la soluzione se cambia il dato” and “Numeri duali: il valore e la sua variazione nello stesso calcolo”; A. G. Baydin, B. A. Pearlmutter, A. A. Radul and J. M. Siskind, “Automatic Differentiation in Machine Learning: a Survey”, Journal of Machine Learning Research 18 (2018); D. E. Rumelhart, G. E. Hinton and R. J. Williams, “Learning representations by back-propagating errors”, Nature 323 (1986); the outpost’s program and its parameters are invented
---
## A program that learns from lavas {#lave}

The Verora outpost stands on the volcanic plateau, about a kilometre from the colony {{colonia}}, and ten researchers study there the age of the lava flows. Dating a flow with radiometric methods requires weeks of laboratory work; to have a quick first estimate the researchers use a program that obtains the age from two measurements that are easy to collect on the spot, the thickness of the weathering crust and the concentration of a trace element. Romualdo Pezzimenti, who looks after the colony’s computers and installed the program, shows it to Benvenuta Lazzarotto’s class. The program does not know at the start the link between the measurements and the age, and learns it from the flows already dated in the laboratory, correcting its own parameters to reduce the error between the age predicted and the one measured. Soravi, a student who comes from the {{villaggio}}, asks what it means, for a machine, to learn. Romualdo answers that, in this case, learning means repeating a function until a fixed point is reached.

## Gradient descent {#gradiente}

The error of the program is measured with a function $L(w)$ of the parameters $w$, called the loss function, which is zero when the predictions coincide with the measurements. To reduce it the program moves in the direction in which the function descends most quickly, opposite to the derivative:
$$w_{n+1}=w_n-\eta\,L'(w_n),$$
where the positive number $\eta$ is called the learning rate. Benvenuta recognises a fixed-point iteration: the fixed points are the points at which $L'(w)=0$, that is the candidates for the minimum. The procedure was proposed by Augustin Cauchy in 1847 for solving systems of equations, and today it is the basis of the training of neural networks.

To understand when it works, Benvenuta takes the simplest loss, a parabola $L(w)=\frac c2(w-w^*)^2$ with curvature $c>0$ and minimum at $w^*$. The iteration becomes
$$w_{n+1}-w^*=(1-\eta c)\,(w_n-w^*).$$
It is the same recurrence as that of the regulator of the Riri mine: the deviation from the minimum is multiplied at every step by $1-\eta c$. The iteration converges if $|1-\eta c|<1$, that is for $0<\eta<2/c$. With $c=4$, a step of 0.1 reduces the deviation by 40 per cent at every iteration; a step of 0.4 makes it oscillate, with factor $-0.6$, but it converges; a step of 0.6 gives the factor $-1.4$, and the iterations move away from the minimum with growing oscillations. Soravi observes that too large a step, instead of speeding up learning, destroys it.

## Conditioning slows learning down {#condizionamento}

The outpost’s program has two parameters: one multiplies the thickness of the weathering crust, measured in millimetres, the other the concentration of the trace element, measured in parts per million. Romualdo shows that the loss has a very different curvature in the two directions: near the minimum it behaves like $\frac12(w_1^2+100\,w_2^2)$. The learning rate is the same for both parameters and has to respect the condition in the more curved direction, $\eta<2/100=0.02$. With $\eta=0.019$ the deviation in the second direction is multiplied by $-0.9$ at every step, while in the first it is multiplied by $0.981$: after a hundred iterations it has been reduced only to about 15 per cent, and to arrive at 1 per cent about 240 are needed.

Benvenuta recognises conditioning. The ratio between the largest and the smallest curvature, here 100, plays for gradient descent the part of the condition number of a linear system: the larger it is, the more steps are needed, in proportion. One remedy is to change the scale of the parameters, so that the curvatures become similar; with equal curvatures, a single well-chosen step would lead to the minimum.

## Newton as a corrected descent {#newton}

Soravi notes that the ideal step for the parabola is $\eta=1/c$, the inverse of the curvature: with that step the factor $1-\eta c$ is zero and the minimum is reached at once. Benvenuta links the observation to Newton’s method. Looking for the minimum of $L$ means looking for a zero of the derivative $L'$, and Newton applied to $L'$ gives
$$w_{n+1}=w_n-\frac{L'(w_n)}{L''(w_n)}.$$
It is a gradient descent in which the step adapts to the local curvature. For a parabola it converges in one step; for a regular function it converges quadratically near a minimum with positive curvature. Romualdo explains why neural networks, with millions of parameters, rarely use Newton in its complete form: the table of all the second derivatives would be needed, with a number of elements equal to the square of the number of parameters. Intermediate methods are used instead, which estimate the curvature approximately.

## Backward derivatives {#indietro}

To apply gradient descent the derivatives of the loss with respect to all the parameters are needed. Dual numbers, which calculate a derivative in one direction together with the value, would require one calculation for every parameter. With a million parameters and a single loss it is too much. Backward automatic differentiation reverses the order: it first carries out the calculation of the value, keeping the intermediate results, then goes through the operations from the last to the first, propagating the derivative of the loss with respect to each intermediate result with the chain rule. With a single backward pass, at a cost comparable to that of calculating the value, all the partial derivatives are obtained.

The method was described by Seppo Linnainmaa in 1970 and made famous for neural networks in 1986 by David Rumelhart, Geoffrey Hinton and Ronald Williams with the name of error back-propagation. Romualdo stresses that the cautions about dual numbers hold here too: conditional branches, functions that are not differentiable such as the absolute value at zero, loops interrupted by a tolerance call for attention.

## Where the bridge calls for caution {#cautele}

Benvenuta points out two differences between the outpost’s program and a neural network. The first: the losses of networks are not parabolas, and may have many minima, saddle points and flat regions; the guarantees of convergence seen for contractions hold only near a minimum with positive curvature. The second: networks are trained with gradients estimated on small groups of data, which carry a random error. The iteration then oscillates around the minimum, without stopping exactly on it, with an amplitude that depends on the step, and for this reason the step is reduced during training.

## What remains {#bilancio}

Gradient descent is a fixed-point iteration, and its stability is read like that of every iteration: the factor $1-\eta c$ must have absolute value less than 1. The conditioning of the loss fixes the number of steps, Newton corrects the step with the curvature, and backward automatic differentiation makes it possible to calculate the gradients of functions with a very large number of parameters. The tools of the path, born for calculating roots and populations, also govern the way in which machines learn.

## Check questions {#controllo}

::: esercizio The largest step [base]
For a loss $L(w)=\frac52(w-3)^2$, which learning rate makes gradient descent converge? Which step leads to the minimum in one iteration?
>>> soluzione
The curvature is $c=5$: we need $0<\eta<0.4$, and the step $\eta=0.2$ leads to the minimum in one iteration.
:::

::: esercizio A step that oscillates [base]
With $c=5$ and $\eta=0.3$, by what factor is the deviation from the minimum multiplied at every step? Does the iteration oscillate?
>>> soluzione
$1-0.3\cdot5=-0.5$: the deviation is halved and changes sign at every step, so the iteration converges while oscillating.
:::

::: esercizio Two curvatures [medio]
A loss has curvatures 2 and 50 in the two directions. With the largest cautious step $\eta=1/50$, by what factor is the deviation reduced in the less curved direction, and how many steps are needed to reduce it to one thousandth?
>>> soluzione
The factor is $1-2/50=0.96$. We need $0.96^n<10^{-3}$, that is $n>\ln1000/\ln(1/0.96)\approx169$: about 170 steps.
:::
