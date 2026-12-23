---
id: m03
titolo: Every channel and some channel
sottotitolo: Field chapter on the webs of dark channels that carbon dioxide ice digs every spring, to learn to use and to negate quantifiers, to build a counterexample and to distinguish a check from a proof, direct or by contradiction
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:ragni
concetti: quantifiers; negation with quantifiers; counterexample; direct proof; proof by contradiction
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “A conclusion must follow from the hypotheses” and “Quantifiers, negations and counterexamples”; for Fermat numbers, L. Euler, Observationes de theoremate quodam Fermatiano aliisque ad numeros primos spectantibus, Commentarii academiae scientiarum Petropolitanae 6, 1738, presented in 1732
---
## The webs of Fenton {#ragni}

A few hours’ walk from {{colonia}} the ground is marked by four webs of dark channels, up to twenty metres wide, which branch out from a central point. Tobia Venturelli, the glaciologist of the research outpost, has been studying them for three springs. The mechanism is known on Mars too, near the south pole: in winter a transparent slab of carbon dioxide ice is deposited on the ground; in spring the light of the star crosses it and warms the soil below, the ice sublimates from the base, the gas under pressure breaks the slab and comes out in jets that carry dark dust to the surface.

Tobia has brought with him Dario Pescarolo, who has to prepare a report for the school. The first page of the report contains four sentences: “Every web in the area has a central point”, “There exists a web wider than twenty-five metres”, “All the channels carry dark dust”, “In every spring at least one new channel forms”. Tobia asks him, first of all, to say what would be needed to decide whether each sentence is true.

## For every and there exists {#quantificatori}

The four sentences speak of many objects together, and they do so with two special words. The universal quantifier, “for every”, is written $\forall$: the sentence $\forall x\in A,\ P(x)$ states that every element of the set $A$ has the property $P$. The existential quantifier, “there exists”, is written $\exists$: the sentence $\exists x\in A,\ P(x)$ states that at least one element of $A$ has the property $P$. The set $A$ is called the domain, and is part of the sentence. “Every web in the area has a central point” is checked by visiting four webs; “every web on the planet has a central point” is a different sentence, about a domain that nobody has explored in full.

The two quantifiers ask for evidence of opposite kinds. A sentence with “there exists” is confirmed with a single example, which is called a witness; to refute it we must show that no element of the domain has the property. A sentence with “for every” is refuted with a single element without the property, which is called a counterexample; to confirm it we need an argument that holds for all the elements. Dario’s second sentence is false: Tobia’s measurements give a maximum width of twenty metres, and all four webs stay below twenty-five.

## Negating a sentence with quantifiers {#negazione}

Negating “all the channels carry dark dust” does not mean stating that no channel carries any. To make the sentence false one clean channel is enough, and so the negation is “there exists at least one channel without dark dust”. In symbols
$$\neg\,\big(\forall x\in A,\ P(x)\big)\iff\exists x\in A,\ \neg P(x),$$
$$\neg\,\big(\exists x\in A,\ P(x)\big)\iff\forall x\in A,\ \neg P(x).$$
The negation exchanges the quantifiers and negates the property. The two rules are relatives of De Morgan’s laws on the connectives: the negation of “$P$ and $Q$” is “not $P$ or not $Q$”, that of “$P$ or $Q$” is “not $P$ and not $Q$”. A “for every” on a finite domain is a long conjunction, a “there exists” a long disjunction, and the rules on quantifiers extend De Morgan to any domain.

The same rules hold for conditions written with inequalities. The condition $-50<T<-30$ abbreviates two simultaneous requests, $T>-50$ and $T<-30$. Its negation includes the values for which at least one of the two fails, that is, $T\le-50$ or $T\ge-30$. The ends pass to the negation: neither −50 nor −30 satisfies the original condition, which excludes them.

## The order of the quantifiers {#ordine}

Many sentences contain several quantifiers, and their order changes the meaning. “For every web there exists a point from which its channels branch out” states that each web has its own centre. “There exists a point from which the channels of every web branch out” states that a single point acts as the centre of all four, and on Tobia’s map it is false. In symbols, with $R$ the set of the webs and $S$ that of the points of the ground, the first sentence is $\forall r\in R\ \exists s\in S$ and the second $\exists s\in S\ \forall r\in R$: in the first the point can change from one web to another, in the second it is chosen once and for all.

With numbers the simplest example is this. “For every natural number $n$ there exists a natural number $m$ with $m>n$” is true, because it is enough to take $m=n+1$. “There exists a natural number $m$ such that, for every natural number $n$, $m>n$” is false, because no natural number exceeds all the others, itself included. The negation of a sentence with several quantifiers is built by applying the rule one layer at a time:
$$\neg\big(\forall n\ \exists m:\ m>n\big)\iff\exists n\ \forall m:\ m\le n.$$
These nested statements are the language of the definitions of limit and of continuity that are met further on in the path, and it is convenient to learn to negate them from now on.

## The domain is part of the sentence {#dominio}

The same statement may be true in one domain and false in another. “Every number has a reciprocal” is false among the reals, because zero has none, and is true among the reals different from zero. “For every $x$ there exists $y$ with $y^2=x$” is true if $x$ varies among the non-negative reals and is false among all the reals, because no real square equals −1. “There exists a number between 2 and 3” is false among the naturals and true among the rationals, where 2.5 acts as a witness. For this reason a sentence with quantifiers without the explicit domain is incomplete, and often the disagreement between two people who are discussing a statement comes from different domains, taken for granted by each.

In Dario’s report too the domain decides. “All the channels carry dark dust” may refer to the channels observed this spring, which can be checked one by one, or to all the channels that will form, and then it becomes a prediction. Tobia advises him always to write the domain in the first line of every sentence: “among the channels recorded on the 12th of the month” turns a vague statement into a proposition that the group can decide with an inspection.

## The counterexample {#controesempio}

A counterexample to a universal implication, “for every $x$, if $P(x)$ then $Q(x)$”, is an element for which the hypothesis is true and the conclusion false. To refute “if $x<3$ then $x^2<9$” we choose $x=-4$: the hypothesis holds, because $-4<3$, and the conclusion fails, because $16>9$. The value $x=4$ would be useless, because it makes the hypothesis false, and an implication with a false hypothesis is true.

History offers a famous counterexample. In 1640 Pierre de Fermat wrote that the numbers of the form $F_n=2^{2^n}+1$ seemed to him to be all prime. The first five are: 3, 5, 17, 257 and 65,537. In 1732 Leonhard Euler showed that the next one,
$$F_5=2^{32}+1=4{,}294{,}967{,}297,$$
is divisible by 641: $F_5=641\cdot6{,}700{,}417$. Five favourable cases were not enough, and a sixth case refuted the conjecture. Today no prime Fermat number is known beyond $F_4$.

## Proving for all cases {#dimostrazione}

If examples are not enough to prove a “for every”, we need reasoning that covers every element of the domain. A direct proof starts from the hypotheses and arrives at the thesis with justified steps. To prove that the product of two odd integers is odd we write the two numbers as $2k+1$ and $2h+1$, with $k$ and $h$ any integers:
$$(2k+1)(2h+1)=4kh+2k+2h+1=2(2kh+k+h)+1.$$
The result is a multiple of 2 plus 1, that is, an odd number. The letters make it possible to carry out the calculation for all the pairs of odd numbers at once, negative ones included.

Proof by contrapositive proves $P\Rightarrow Q$ by proving the equivalent $\neg Q\Rightarrow\neg P$. To prove that “if $n^2$ is even, then $n$ is even” it is convenient to prove that “if $n$ is odd, then $n^2$ is odd”, which is the case $h=k$ of the previous calculation.

Proof by contradiction supposes the negation of the thesis to be true and draws a contradiction from it. We want to prove that there is no positive rational smaller than all the others. Suppose by contradiction that it exists, and call it $r$. Then $r/2$ is again a rational, is positive and is smaller than $r$, against the hypothesis that $r$ was the smallest. The supposition leads to a contradiction, and so it is false. The module devoted to proofs applies the same scheme to the irrationality of $\sqrt2$ and to the infinity of the prime numbers.

## What remains {#bilancio}

Dario rewrites the page. The first sentence is true, checked on all four webs of the declared domain. The second is false, and its negation, “every web is at most twenty-five metres wide”, is confirmed by the measurements. The third requires a check channel by channel, and a single clean channel would refute it. The fourth concerns all future springs, and no series of observations will be able to prove it: it can only remain unrefuted. Tobia observes that the same asymmetry between confirmation and refutation accompanies every empirical law of glaciology. The report handed in to the school takes up a single page, and every sentence has its own domain written next to it.

## Check questions {#controllo}

::: esercizio Negating correctly [base]
Write the negation of “every geyser in the valley erupts at least once a day” and of “there exists a sensor that has never broken down”.
>>> soluzione
“There exists a geyser in the valley that on some day does not erupt”, and “every sensor has broken down at least once”. Writing “no geyser erupts every day” for the first would be wrong, because it is a stronger sentence than the negation.
:::

::: esercizio The order counts [medio]
For real $x$ and $y$, decide whether they are true: (a) $\forall x\ \exists y:\ x+y=0$; (b) $\exists y\ \forall x:\ x+y=0$.
>>> soluzione
(a) It is true: for every $x$ it is enough to choose $y=-x$. (b) It is false: a fixed $y$ cancels only $x=-y$, and for example $x=-y+1$ gives sum 1. The negation of (b) is $\forall y\ \exists x:\ x+y\neq0$.
:::

::: esercizio A useful counterexample [medio]
Find a counterexample to “for every real $x$, if $x^2>x$ then $x>1$”, and explain why $x=\tfrac12$ is useless.
>>> soluzione
$x=-1$: the hypothesis holds, $1>-1$, and the conclusion fails. With $x=\tfrac12$ we have $x^2=\tfrac14<\tfrac12$: the hypothesis is false, and a case with a false hypothesis makes the implication true.
:::
