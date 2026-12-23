---
id: m03
titolo: Penalty kicks at the foot of the Algi monolith
sottotitolo: An advanced chapter on zero-sum games, starting from the penalty kicks of a match played in the clearing beside the monolith; the guarantees of fixed choices, mixed strategies and their guarantees, the simplex of probabilities, the two dual linear problems, the minimax theorem, indifference on the support, dominance and a variant of rock, paper, scissors
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: raro:inselberg
concetti: mixed strategy and guarantee; minimax theorem and value of the game; duality in linear programming; indifference on the support and dominance
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Dalla scelta fissa alla strategia mista”, “Il simplesso e i due problemi lineari” and “Simmetria e limiti dell’interpretazione”; I. Palacios-Huerta, Professionals Play Minimax, Review of Economic Studies 70 (2003) 395-415; the percentages of the penalty kicks in the colony are invented
---
## A match at the foot of the monolith {#partita}

The Algi monolith is a block of granite 57 metres high and 175 long, left standing while erosion carried away the rocks around it, which were more fractured. At its base the heath leaves an almost level clearing, and the inhabitants of the colony {{colonia}} have made a playing field of it. With a gravity {{gRel|2}} times that of the Earth the ball flies further, and the goals have been widened a little; for the rest the rules are those of any match. At the end of the season the colony’s two best players challenge each other at penalty kicks, and Corradino Scarpellini, who keeps the statistics, has collected the percentages of goals for each combination of choices.

The kicker decides whether to shoot to the left or to the right, the goalkeeper whether to dive to the left or to the right, and the two decisions are in fact simultaneous: the ball reaches the goal in too short a time for the goalkeeper to wait and see it leave. Corradino’s percentages, with the kicker on the rows and the goalkeeper on the columns, are
$$G=\begin{array}{c|cc}&\text{dive to the left}&\text{dive to the right}\\\hline\text{shot to the left}&50&90\\\text{shot to the right}&80&60\end{array}$$
When the goalkeeper guesses the side, the shot to the left goes in one time in two and the one to the right six times in ten; when he guesses wrong, the shots almost always go in, apart from a few misses. Rosalinda Sanfelice makes of it an example of a zero-sum game: the probability of a goal is what the kicker wants to make large and the goalkeeper small, and what one gains the other loses. The hypotheses have to be declared: the matrix is known to both, neither observes the other’s choice before deciding, and the criterion is the probability of a goal, which is the expected value of an outcome that is 1 if the ball goes in and 0 otherwise.

## The guarantees of fixed choices {#pure}

Suppose that the kicker announces, or makes predictable, a fixed choice. If he always shoots to the left, the goalkeeper dives to the left and leaves 50 per cent; if he always shoots to the right, the goalkeeper dives to the right and leaves 60. With a fixed choice the kicker can therefore guarantee himself at most 60 per cent, the largest of the minima of the rows. In the same way the goalkeeper, with a fixed choice, can limit the probability of a goal to the smallest of the maxima of the columns: always diving to the left he concedes at most 80 per cent, always diving to the right 90. His guarantee is therefore 80.

The two guarantees do not coincide. Between the 60 per cent that the kicker can obtain and the 80 per cent to which the goalkeeper can limit him there remains a gap that fixed choices leave uncovered. Those who make their choice predictable give the opponent the chance to respond in the best way; the game rewards instead those who manage to stay unpredictable.

## Drawing one’s own move {#miste}

The kicker can do better by drawing the side at random, with a probability $p$ for the left and $1-p$ for the right, and keeping the outcome of the draw to himself. A probability distribution over the moves is called a mixed strategy. Against the dive to the left the mean probability of a goal is $50p+80(1-p)=80-30p$; against the dive to the right it is $90p+60(1-p)=60+30p$. Whatever the goalkeeper does, even by drawing in his turn, he obtains a mean of these two numbers, so the kicker guarantees himself at least
$$g(p)=\min\{80-30p,\ 60+30p\},\qquad0\le p\le1.$$
The first line falls, the second rises, and the minimum of the two is greatest where they meet: $80-30p=60+30p$ gives $p=1/3$, with common value 70. Shooting to the left one time in three, the kicker guarantees himself 70 per cent of goals against any behaviour of the goalkeeper. Corradino notes that the percentage of shots to the left is low precisely because on the left the shot succeeds less often when the goalkeeper guesses; it would seem reasonable, but the calculation shows that the real reason is another, as we shall see shortly.

::: figura calcolo-math-p10
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,280,552,280],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,284,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,314],"s":"p","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"goals per cent","c":"ax","size":13,"a":"start"},{"t":"line","p":[52,280,52,285],"c":"ax"},{"t":"text","p":[52,299],"s":"0","c":"muted","size":12,"a":"middle"},{"t":"line","p":[204.83,280,204.83,285],"c":"ax"},{"t":"text","p":[204.83,299],"s":"1/3","c":"muted","size":12,"a":"middle"},{"t":"line","p":[510.49,280,510.49,285],"c":"ax"},{"t":"text","p":[510.49,299],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,250.92,52,250.92],"c":"ax"},{"t":"text","p":[43,254.92],"s":"50","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,202.46,52,202.46],"c":"ax"},{"t":"text","p":[43,206.46],"s":"60","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,154,52,154],"c":"ax"},{"t":"text","p":[43,158],"s":"70","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,105.54,52,105.54],"c":"ax"},{"t":"text","p":[43,109.54],"s":"80","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,57.08,52,57.08],"c":"ax"},{"t":"text","p":[43,61.08],"s":"90","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52,105.54],[510.49,250.92]],"c":"force","w":1.8},{"t":"poly","pts":[[52,202.46],[510.49,57.08]],"c":"force2","w":1.8},{"t":"poly","pts":[[52,202.46],[204.83,154],[510.49,250.92]],"c":"force3","w":5},{"t":"poly","pts":[[204.83,280],[204.83,154]],"c":"ax","w":1.6,"dash":1},{"t":"circle","p":[204.83,154,5],"c":"ax"},{"t":"text","p":[65.75,98.9],"s":"dive to the left","c":"force","size":13,"a":"start"},{"t":"text","p":[408.79,76.15],"s":"dive to the right","c":"force2","size":13,"a":"end"},{"t":"text","p":[107.85,208.41],"s":"guarantee","c":"force3","size":13,"a":"start"}]}
---
The mean percentage of goals as a function of the probability $p$ of shooting to the left, against the two dives of the goalkeeper. The kicker’s guarantee is the lowest line, highlighted, and is greatest where the two lines meet: $p=\tfrac13$, with 70 per cent.
:::

## The goalkeeper’s guarantee {#portiere}

The goalkeeper reasons in the same way. If he dives to the left with probability $q$, the shot to the left goes in on average in $50q+90(1-q)=90-40q$ per cent of cases, the shot to the right in $80q+60(1-q)=60+20q$. The goalkeeper wants to make the larger of the two smallest:
$$f(q)=\max\{90-40q,\ 60+20q\}.$$
The two lines meet for $q=1/2$, with value 70. Diving at random with equal probabilities, the goalkeeper concedes at most 70 per cent.

We now have two certificates that fit together. With $p=1/3$ the kicker obtains at least 70 against every choice of the goalkeeper; with $q=1/2$ the goalkeeper concedes at most 70 against every choice of the kicker. Neither of the two can improve his expected result by changing strategy alone. The number 70 is called the value of the game, and the pair of strategies is an equilibrium. Rosalinda points out a detail: the kicker’s mixture is calculated with the rows that describe the goalkeeper’s responses, and the goalkeeper’s with the kicker’s rows. Each chooses his own probabilities to make the opponent indifferent, and the percentage of a kicker therefore depends on the goalkeeper’s abilities. Here is the real reason for the choice of $p=1/3$: it is the value that leaves the goalkeeper without a preferred side.

## What a mean guarantees {#media}

The guarantee concerns the probability of a goal, that is a mean over many penalty kicks, and leaves every single shot uncertain. If both use the optimal mixtures and draw independently, the four combinations have probabilities $1/6$, $1/6$, $1/3$, $1/3$, in the order left-left, left-right, right-left, right-right, and the mean is
$$50\cdot\frac16+90\cdot\frac16+80\cdot\frac13+60\cdot\frac13=\frac{140}{6}+\frac{140}{3}=70.$$
The kicker may miss a penalty even when playing optimally, and the goalkeeper may let in three in a row. Moreover the draw must stay secret. If the goalkeeper recognised from the run-up the side chosen, he could respond to the actual shot, and the kicker’s guarantee would fall to the 60 per cent of fixed choices. Unpredictability is part of the model as much as the matrix of the numbers.

## The simplex of probabilities {#simplesso}

With $m$ moves for the first player and $n$ for the second, a mixed strategy of the first is a vector $p$ with components $p_i\ge0$ and sum 1. These vectors form the simplex of probabilities: for $m=2$ it is a segment, for $m=3$ a filled triangle, in general a convex set, because a mixture of two distributions is again a distribution. The same holds for the strategies $q$ of the second player. If the draws are independent, the expected gain of the first is
$$p^TGq=\sum_{i=1}^m\sum_{j=1}^np_iG_{ij}q_j.$$
With $p$ fixed, the second player finds the best response among the pure columns: a mean of the numbers $(G^Tp)_j$ cannot be less than the smallest of them. With $q$ fixed, the first finds the best response among the pure rows. Randomness serves each to protect himself from the opponent; against a distribution already known, instead, a fixed move is enough.

## Two dual linear problems {#dualita}

The best guarantee of the first player is found by solving a linear programming problem:
$$\text{maximise }v\quad\text{with}\quad G^Tp\ge v\mathbf 1,\quad\mathbf 1^Tp=1,\quad p\ge0.$$
The variable $v$ is real and may be negative. Every inequality requires that a pure response of the opponent should leave at least $v$. The second player solves the problem
$$\text{minimise }w\quad\text{with}\quad Gq\le w\mathbf 1,\quad\mathbf 1^Tq=1,\quad q\ge0.$$
The two problems are dual, and a part of the duality can be seen directly. For any pair of admissible solutions,
$$v=v\,\mathbf 1^Tq\le p^TGq\le w\,\mathbf 1^Tp=w.$$
The first inequality uses the constraints of the first problem, multiplied by the non-negative weights $q_j$; the second uses those of the second, multiplied by $p_i$. Every lower guarantee of the first player is less than or equal to every upper guarantee of the second. It is weak duality: a certificate of one of the two supplies a limit valid for all the choices of the other.

## The minimax theorem {#minimax}

For linear programs with admissible solutions and a finite optimal value strong duality holds: the optimal values of the two problems coincide. Here we assume it, while for penalty kicks the certificates have been built and checked by hand. The hypotheses are satisfied by every finite game matrix, because the distributions exist and every expected gain is between the smallest and the largest entry of $G$. Von Neumann’s minimax theorem follows:
$$\max_p\min_qp^TGq=\min_q\max_pp^TGq,$$
with the maxima and minima attained on the respective simplexes. Two hypotheses are essential: the finite number of moves and the use of mixed strategies. With fixed choices alone, as we have seen, the two sides stay different, 60 and 80. The theorem says that randomisation always closes the gap, in every finite zero-sum game.

## Indifference and dominance {#indifferenza}

Optimal strategies have a property that simplifies calculations. If a move receives positive probability in an optimal strategy, against the opponent’s optimal strategy it must yield exactly the value of the game. Indeed every row of the first player, against the optimal $q^*$, yields at most the value $v^*$; if a row used with positive weight yielded strictly less, the mean would be lower than $v^*$. The rows that are not used, by contrast, may yield less. The set of the moves used with positive probability is called the support, and the condition of indifference holds on the support.

Suppose that the kicker has a third possibility, a high central shot, which goes in in 40 per cent of cases if the goalkeeper dives to the left and in 55 per cent if he dives to the right. The row $(40,55)$ is strictly worse than the row $(50,90)$ in both columns: it is said to be dominated. Moving probability from the central shot to the shot to the left improves the result against any behaviour of the goalkeeper, so an optimal strategy never uses the central shot. Against $q=1/2$ that row yields 47.5, less than the value 70, as the property of the support allows. Anyone who imposed instead that all three rows yield the same value would be looking for a solution that does not exist. The first two rows are equal only for $q=1/2$, and there the third yields 47.5. The condition of indifference should be applied only to the moves that are used, and deciding which they are is part of the problem.

## Rock, paper, scissors {#simmetria}

In the game of rock, paper, scissors with win 1, draw 0 and loss $-1$, the uniform distribution yields zero against every move of the opponent, because every column of the matrix has sum zero; the uniform pair certifies the value zero. Rosalinda proposes a variant: whoever wins with rock gains 2, while the other wins are worth 1. In the order rock, paper, scissors the matrix is
$$G=\begin{pmatrix}0&-1&2\\1&0&-1\\-2&1&0\end{pmatrix}.$$
It is antisymmetric, $G^T=-G$, and an antisymmetric game has value zero, because the two players are in the same position. The optimal mixture $x=(x_S,x_C,x_F)$ must yield at least zero against every column: $x_C-2x_F\ge0$ against rock, $x_F-x_S\ge0$ against paper, $2x_S-x_C\ge0$ against scissors. With the equalities we obtain $x_C=2x_F$, $x_F=x_S$, so $x=(1/4,1/2,1/4)$.

The class expected more rock, seeing that it is worth more. The optimal mixture, instead, plays rock one time in four and doubles paper, which beats rock. The greater prize makes rock more attractive for the opponent too, and the optimal response shifts to the move that defeats it. The symmetry of the original game suggested the uniform mixture; the calculations with the new prizes show that the mixture depends on the numbers of the matrix, even when the names of the moves stay the same.

## When the model stops holding {#limiti}

Zero-sum games describe exactly opposite interests. Many real situations have a different structure. Two firms, two countries or two animals may have outcomes that improve or worsen together, and the minimax theorem does not replace the theory of equilibria of those games. The criterion of the expected value too may be inadequate, for example when a rare loss has serious consequences. Changing the information available, the objective or the relation between the gains means changing problem.

Penalty kicks, however, are one of the cases in which the model has been put to the test with real data. Ignacio Palacios-Huerta analysed over a thousand penalty kicks taken in professional championships and found that kickers and goalkeepers, as a whole, behave as the theory predicts: the percentages of goals on the two sides turn out similar, as indifference requires, and the successive choices of the same player appear independent. Corradino has compared his own statistics with that prediction: the colony’s best kicker shoots to the left in 38 per cent of cases, close to a third.

## Check questions {#controllo}

::: esercizio The pure guarantees [base]
For the matrix $G$ with rows $(2,-1)$ and $(0,3)$, find the best guarantee of the first player with a fixed choice and the best limit of the second with a fixed choice.
>>> soluzione
The minima of the rows are $-1$ and 0, so the first player guarantees himself 0 by choosing the second row. The maxima of the columns are 2 and 3, so the second limits the gain to 2 by choosing the first column. Between 0 and 2 there remains a gap.
:::

::: esercizio The optimal mixtures [medio]
For the same matrix find the optimal mixed strategies and the value of the game, and check the two certificates.
>>> soluzione
With $p$ on the first row: against the first column $2p$, against the second $-p+3(1-p)=3-4p$. The lines meet for $p=1/2$, value 1. With $q$ on the first column: the first row yields $2q-(1-q)=3q-1$, the second $3(1-q)=3-3q$; they are equal for $q=2/3$, value 1. With $p=1/2$ the first obtains 1 against both columns, with $q=2/3$ the second concedes 1 to both rows.
:::

::: esercizio A dominated row [medio]
To the matrix of the penalty kicks add the row $(45,58)$. Show that it is dominated and that the value of the game is still 70.
>>> soluzione
We have $45<50$ and $58<90$, so the new row is strictly worse than the first in every column. An optimal strategy assigns it weight zero, and the problem is reduced to the original one, with value 70 and mixtures $p=(1/3,2/3,0)$, $q=(1/2,1/2)$. Against $q$ the new row yields $51.5<70$.
:::

::: esercizio A different prize for scissors [avanzato]
In the game of rock, paper, scissors, whoever wins with scissors gains 3, while the other wins are worth 1. Find the optimal mixture and comment on the result.
>>> soluzione
The rows are $(0,-1,1)$, $(1,0,-3)$, $(-1,3,0)$; the matrix is antisymmetric and the value is zero. From $x_C=x_F$, $x_S=3x_F$ and $x_S=3x_C$ it follows that $x=(3/5,1/5,1/5)$: the prize for scissors makes rock grow, which beats them.
:::
