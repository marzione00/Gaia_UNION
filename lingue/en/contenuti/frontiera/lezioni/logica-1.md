---
unit: logica-1
titolo: Conditional statements and logical consequence
sottotitolo: Four cards to turn over, and the difference between a true sentence and a valid argument
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Wason selection task
Every card has a letter on one side and a number on the other. We see $\mathsf E$, $\mathsf K$, $4$, $7$. Someone claims: "if there is a vowel on one side, there is an even number on the other". Which cards must be turned over to find out whether the claim is right?
:::

The psychologist Peter Wason proposed this game in the 1960s to educated people, and fewer than one in ten answered correctly. Almost everyone turns over $\mathsf E$ and $4$. The $\mathsf E$ is right. The $4$ is useless: whatever letter it hides, the rule remains intact. The $7$ is needed instead, because a vowel on its back would refute everything. The game shows that the most common word of reasoning, "if", is also the one we use worst. Mathematics, computer science and law rest on it.

## The idea in words {#idea}

::: idea Looking for a world that says no
A conclusion follows from the premises when it is impossible to imagine a situation in which the premises are true and the conclusion false. To check an argument we therefore look for such a situation, a **counterexample**. If a single one is found, the argument falls. If finding one is impossible, the argument is **valid**, whatever subject it is about.
:::

A valid argument resembles a pipe without leaks: if clean water goes in, clean water comes out. The pipe does not answer for the water that goes in. False premises can lead to a false conclusion, even through a perfect argument.

The analogy has two limits.

- Dirty water comes out dirty. From false premises, on the other hand, a conclusion can come out true by chance: "all fish fly, swallows are fish, therefore swallows fly".
- A pipe is tested with a lot of water. For validity all possible situations count: millions of favourable cases leave it uncertain, and a single contrary one denies it.

## The guided experiment {#esperimento}

::: previsione Affirming the consequent
"If it rains, the road is wet. The road is wet. Therefore it rains." Is the argument valid?
( ) Yes, because rain wets the road.
(x) No, because the road may be wet for another reason.
( ) Yes, if the first sentence is true.
( ) It depends on the weather.
>>> esito
A water truck washing the street is enough: the two premises are true and the conclusion false. The "if" goes in one direction only, from the rain to the water on the ground. The error is so frequent that it has a name, **affirming the consequent**, and it is the same one that prompts us to turn over the $4$.
:::

::: laboratorio verita
{"vista":"segue","scelte":[{"nome":"from p to q","formule":["p -> q","p","q"]},{"nome":"from q to p","formule":["p -> q","q","p"]},{"nome":"from ¬q to ¬p","formule":["p -> q","!q","!p"]},{"nome":"from ¬p to ¬q","formule":["p -> q","!p","!q"]}]}
---
Read $p$ as "it rains" and $q$ as "the road is wet". The arrow is "if… then". Every row of the table is a possible world. Go through the four arguments: in which does a row appear with all the premises true and the conclusion in red? What world does it describe?
:::

Two arguments hold and two fall, always because of the same world: wet road without rain. Going back to the cards, the rule "vowel, then even" is refuted in one way only, by a vowel next to an odd number. We therefore turn over the cards that could hide that pair, $\mathsf E$ and $7$.

## The formalism {#formalismo}

A **proposition** is a sentence that is either true or false: "$7$ is prime", "$7$ is even". A question, an order, a matter of taste stay out. Propositions are denoted by letters, $p,q,r$. From the sentence $p\to q$, read "if $p$, then $q$", three others are obtained.

::: definizione Direct, converse, inverse, contrapositive
Given the **direct** form $p\to q$, the **converse** is $q\to p$, the **inverse** is $\lnot p\to\lnot q$, the **contrapositive** is $\lnot q\to\lnot p$. The sign $\lnot$ is read "not".
:::

::: legge Equivalence of the contrapositive
The direct form and the contrapositive are true in the same worlds. The converse and the inverse are true in the same worlds as each other, which in general are different ones.
:::

::: lettura An "if" drawn with two circles
{"w":420,"h":244,"items":[{"t":"poly","pts":[[12,10],[408,10],[408,234],[12,234]],"close":true,"c":"force3","w":2,"parte":"f"},{"t":"poly","pts":[[300.0,122.0],[299.6,112.9],[298.4,103.9],[296.5,95.1],[293.7,86.4],[290.3,78.0],[286.1,70.0],[281.2,62.3],[275.7,55.2],[269.5,48.5],[262.8,42.3],[255.7,36.8],[248.0,31.9],[240.0,27.7],[231.6,24.3],[222.9,21.5],[214.1,19.6],[205.1,18.4],[196.0,18.0],[186.9,18.4],[177.9,19.6],[169.1,21.5],[160.4,24.3],[152.0,27.7],[144.0,31.9],[136.3,36.8],[129.2,42.3],[122.5,48.5],[116.3,55.2],[110.8,62.3],[105.9,70.0],[101.7,78.0],[98.3,86.4],[95.5,95.1],[93.6,103.9],[92.4,112.9],[92.0,122.0],[92.4,131.1],[93.6,140.1],[95.5,148.9],[98.3,157.6],[101.7,166.0],[105.9,174.0],[110.8,181.7],[116.3,188.8],[122.5,195.5],[129.2,201.7],[136.3,207.2],[144.0,212.1],[152.0,216.3],[160.4,219.7],[169.1,222.5],[177.9,224.4],[186.9,225.6],[196.0,226.0],[205.1,225.6],[214.1,224.4],[222.9,222.5],[231.6,219.7],[240.0,216.3],[248.0,212.1],[255.7,207.2],[262.8,201.7],[269.5,195.5],[275.7,188.8],[281.2,181.7],[286.1,174.0],[290.3,166.0],[293.7,157.6],[296.5,148.9],[298.4,140.1],[299.6,131.1],[300.0,122.0]],"close":true,"c":"force2","w":3,"parte":"q"},{"t":"poly","pts":[[226.0,136.0],[225.8,131.3],[225.2,126.6],[224.2,122.0],[222.7,117.5],[220.9,113.2],[218.8,109.0],[216.2,105.0],[213.4,101.3],[210.2,97.8],[206.7,94.6],[203.0,91.8],[199.0,89.2],[194.8,87.1],[190.5,85.3],[186.0,83.8],[181.4,82.8],[176.7,82.2],[172.0,82.0],[167.3,82.2],[162.6,82.8],[158.0,83.8],[153.5,85.3],[149.2,87.1],[145.0,89.2],[141.0,91.8],[137.3,94.6],[133.8,97.8],[130.6,101.3],[127.8,105.0],[125.2,109.0],[123.1,113.2],[121.3,117.5],[119.8,122.0],[118.8,126.6],[118.2,131.3],[118.0,136.0],[118.2,140.7],[118.8,145.4],[119.8,150.0],[121.3,154.5],[123.1,158.8],[125.2,163.0],[127.8,167.0],[130.6,170.7],[133.8,174.2],[137.3,177.4],[141.0,180.2],[145.0,182.8],[149.2,184.9],[153.5,186.7],[158.0,188.2],[162.6,189.2],[167.3,189.8],[172.0,190.0],[176.7,189.8],[181.4,189.2],[186.0,188.2],[190.5,186.7],[194.8,184.9],[199.0,182.8],[203.0,180.2],[206.7,177.4],[210.2,174.2],[213.4,170.7],[216.2,167.0],[218.8,163.0],[220.9,158.8],[222.7,154.5],[224.2,150.0],[225.2,145.4],[225.8,140.7],[226.0,136.0]],"close":true,"c":"force","w":3,"parte":"p"},{"t":"text","p":[172,129],"s":"rain","c":"force","size":17,"parte":"p"},{"t":"text","p":[196,44],"s":"wet","c":"force2","size":17,"parte":"q"},{"t":"text","p":[356,38],"s":"dry","c":"force3","size":17,"parte":"f"},{"t":"circle","p":[158,156,4.5],"c":"force","parte":"p"},{"t":"circle","p":[190,152,4.5],"c":"force","parte":"p"},{"t":"circle","p":[262,98,4.5],"c":"force2","parte":"q"},{"t":"circle","p":[258,160,4.5],"c":"force2","parte":"q"},{"t":"circle","p":[346,128,4.5],"c":"force3","parte":"f"},{"t":"circle","p":[62,206,4.5],"c":"force3","parte":"f"},{"t":"text","p":[322,212],"s":"water truck","c":"force2","size":14,"parte":"q"},{"t":"line","p":[290,200,264,168],"c":"force2","w":1.4,"dash":true,"parte":"q"}]}
---
$$\parte{p}{p}\;\to\;\parte{q}{q}\qquad\Longleftrightarrow\qquad\parte{f}{\lnot q}\;\to\;\lnot p$$

[p] $p$ : the days on which it rains, all inside the larger circle
[q] $q$ : the days with a wet road: the ring contains those without rain
[f] $\lnot q$ : the dry days: whoever is outside the large circle is outside the small one too
:::

The drawing contains everything. Being in the small circle guarantees being in the large one: this is the direct form. Being outside the large one guarantees being outside the small one: this is the contrapositive. Of whoever is in the large one, or outside the small one, too little is known, because there is the ring.

| Step | Name | Valid? |
|---|---|---|
| from $p\to q$ and $p$ to $q$ | *modus ponens* | yes |
| from $p\to q$ and $\lnot q$ to $\lnot p$ | *modus tollens* | yes |
| from $p\to q$ and $q$ to $p$ | affirming the consequent | no |
| from $p\to q$ and $\lnot p$ to $\lnot q$ | denying the antecedent | no |

In $p\to q$ we say that $p$ is **sufficient** for $q$, and that $q$ is **necessary** for $p$. Being twenty years old is sufficient for being of age; being of age is necessary for being twenty. When both $p\to q$ and $q\to p$ hold we write $p\leftrightarrow q$, "$p$ if and only if $q$", and each is necessary and sufficient for the other: the two circles coincide.

::: approfondimento Context and conditional reasoning
The same game changes its face if the cards represent customers: the drink on one side, the age on the other. The rule is "if someone drinks beer, they are at least eighteen". We see beer, orange juice, $25$, $16$. Almost everyone checks the one drinking beer and the one who is sixteen, that is the right cards. The structure is identical to Wason's, and yet the percentage of correct answers rises from below ten to above seventy. Psychologists still discuss the reason: familiarity with certain rules, or a special ability to spot cheats. For those who study logic the practical lesson is another. When an abstract "if" confuses, it is worth translating it into a rule with an offender, and asking where the offender could be hiding.
:::

## The proofs {#dimostrazione}

**The contrapositive says the same thing.** Let $p\to q$ be true and suppose $\lnot q$. If $p$ held, $q$ would follow from the direct form, against the hypothesis. Hence $p$ is false, that is $\lnot p$ holds: the contrapositive is true. Starting from the contrapositive $\lnot q\to\lnot p$ and repeating the argument we obtain $\lnot\lnot p\to\lnot\lnot q$, which is $p\to q$. Each follows from the other. $\square$

**The converse can say something else.** A world in which the direct form is true and the converse false is enough. Take $q$ true and $p$ false. The rule "if $p$ then $q$" speaks only of the cases in which $p$ holds, and here it is respected. The rule "if $q$ then $p$" is violated. $\square$

## Worked examples {#esempi}

::: esempio Necessary condition in a call for applications
"Whoever obtains the scholarship has an average of at least $27$." Anna has $29$, Bruno has $25$, Carla obtained the scholarship. What can be concluded?

**The form.** $p$: obtains the scholarship; $q$: average at least $27$. The sentence is $p\to q$.

**Carla.** $p$ holds: her average is at least $27$, by *modus ponens*.

**Bruno.** $\lnot q$ holds: he does not get the scholarship, by *modus tollens*.

**Anna.** $q$ holds, and nothing follows. The average is a necessary condition; the call may ask for more.
:::

::: esempio Diagnosis from a symptom
"If the disk is broken, the computer does not start. The computer does not start. Therefore the disk is broken."

**The form.** From $p\to q$ and $q$ we pass to $p$: the consequent is affirmed.

**The counterexample.** An unplugged cable: healthy disk, computer still.

**What remains.** The symptom makes the fault more probable than before, and Bayes' theorem measures by how much. Logic certifies only certainties.
:::

::: esempio Transitivity of implication
"If the server is off, the page does not open. If the page does not open, a warning arrives." Today no warning. Is the server on?

**The chain.** From $p\to q$ and $q\to r$ follows $p\to r$: server off, then warning.

**The contrapositive.** No warning, then server on. The conclusion is valid; whether it is also true depends on the two rules, for example on the warning mail working.
:::

The program checks the four forms as the laboratory does: it goes through all the worlds, keeps those in which the premises are true, and looks for a false conclusion.

```python An argument checker
from itertools import product

implies = lambda a, b: (not a) or b
forms = {
    "modus ponens":  ([lambda p, q: implies(p, q), lambda p, q: p], lambda p, q: q),
    "modus tollens": ([lambda p, q: implies(p, q), lambda p, q: not q], lambda p, q: not p),
    "consequent   ": ([lambda p, q: implies(p, q), lambda p, q: q], lambda p, q: p),
    "antecedent   ": ([lambda p, q: implies(p, q), lambda p, q: not p], lambda p, q: not q),
}
for name, (premises, conclusion) in forms.items():
    counter = [(p, q) for p, q in product([True, False], repeat=2)
              if all(f(p, q) for f in premises) and not conclusion(p, q)]
    print(f"{name:14}", "valid" if not counter else f"fails with (p, q) = {counter[0]}")
>>> uscita
modus ponens   valid
modus tollens  valid
consequent     fails with (p, q) = (False, True)
antecedent     fails with (p, q) = (False, True)
```

The check is complete because the worlds are four. With sentences that speak of infinitely many numbers the list is impossible, and in its place a proof is needed: it is the theme of the third lesson.

## Common mistakes {#errori}

::: errore Confusion between implication and converse
"All squares are rectangles" and "all rectangles are squares" have the same words and different meanings. Before using a theorem it is worth asking which of the two directions has been proved.
:::

::: errore Validity confused with truth
"All prime numbers are odd, $2$ is prime, therefore $2$ is odd" is a valid argument with a false premise. Validity concerns the step; the truth of the conclusion also requires true premises.
:::

::: errore Implication read as causation
$p\to q$ says in which worlds we may find ourselves, and is silent about why. "If the barometer falls, bad weather comes" can be a reliable rule; pushing the needle with a finger leaves the sky as it was.
:::

## Exercises {#esercizi}

::: esercizio Translation into conditional form [base]
Write in the form $p\to q$: "entry only with a ticket"; "the card is enough to get the discount"; "to pass the exam it is necessary to hand in the project".
>>> soluzione
**The first.** If someone enters, then they have the ticket. "Only with" introduces the necessary condition, which goes after the arrow.
---
**The second.** If someone has the card, then they get the discount: the card is sufficient.
---
**The third.** If someone passes the exam, then they have handed in the project.
:::

::: esercizio Converse, inverse and contrapositive [base]
Write the converse, inverse and contrapositive of "if a number ends in $0$, it is divisible by $5$", and say which are true.
>>> soluzione
**Converse.** If it is divisible by $5$, it ends in $0$: false, for example $15$.
---
**Inverse.** If the last digit is different from $0$, dividing it by $5$ is impossible: false, with the same $15$.
---
**Contrapositive.** If dividing it by $5$ is impossible, the last digit is different from $0$: true, like the direct form.
:::

::: esercizio Checking a rule with the fewest inspections [medio]
Rule: "if a parcel is fragile, it carries the red label". We see four cards, each with the content on one side and the label on the other: glass (fragile), books (sturdy), red label, blue label. Which ones are turned over?
>>> soluzione
**The offender.** It is a fragile parcel with a label different from the red one.
---
**Where it can hide.** Behind the glass and behind the blue label: those two are turned over.
---
**The others.** The books may have any label, and a red label on a sturdy parcel respects the rule.
:::

::: esercizio Necessary and sufficient conditions [medio]
For an integer $n$ say whether the condition is necessary, sufficient, both or neither for $n$ to be divisible by $6$: $n$ is even; $n$ is divisible by $12$; $n$ is even and divisible by $3$; $n$ is greater than $6$.
>>> soluzione
**Even.** Necessary, because the multiples of $6$ are even; insufficient, for example $4$.
---
**Divisible by $12$.** Sufficient; not required by $6$ itself, so necessity is missing.
---
**Even and divisible by $3$.** Both: $2$ and $3$ are coprime.
---
**Greater than $6$.** Neither: $7$ is greater and is excluded, $6$ is a multiple of itself.
:::

::: esercizio Inscriptions and deduction by cases [avanzato]
One box contains the gold, the other two are empty. On the first is written "the gold is here", on the second "the gold is not here", on the third "the gold is not in the first". Only one inscription is true. Where is the gold?
>>> soluzione
**The key observation.** The first and third inscriptions deny each other: one of the two is true, and one false, in every world.
---
**The consequence.** The only true inscription is already among those two, so the second is false: the gold is in the second box.
---
**The check.** With the gold in the second: first false, second false, third true. Only one true, as required.
:::

## Did you get it? {#domande}

::: domanda Equivalence with the contrapositive
"If a function is differentiable, it is continuous." Which sentence says the same thing?
( ) If it is continuous, it is differentiable. | It is the converse, and the absolute value at zero refutes it.
(x) If it is discontinuous, it has no derivative. | It is the contrapositive.
( ) If it has no derivative, it is discontinuous. | It is the inverse, equivalent to the converse.
:::

::: domanda Refutation of an implication
A regulation says: "if the alarm sounds, we evacuate". Which fact violates it?
( ) We evacuate without the alarm sounding. | The rule is silent about the cases without alarm.
(x) The alarm sounds and everyone stays. | True premise and false conclusion: the only way to violate an "if".
( ) The alarm is silent and everyone stays. | Here the rule is respected.
:::

::: domanda Valid reasoning with a false conclusion
A valid argument leads to a false conclusion. What do we gather from it?
(x) At least one premise is false. | It is the contrapositive of "all premises true, then conclusion true".
( ) All the premises are false. | One is enough.
( ) The argument was actually wrong. | Validity is given; the fault lies in what went in.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An argument is valid if no world makes the premises true and the conclusion false.
- $p\to q$ is violated in one way only: $p$ true and $q$ false.
- $p\to q$ is equivalent to $\lnot q\to\lnot p$; the converse $q\to p$ is another sentence.
- Sufficient comes before the arrow, necessary comes after.
:::

**After this lesson**: [Connectives and quantifiers](unit:logica-2).

**Further reading**: R. Smullyan, *What Is the Name of This Book?*; D. Velleman, *How to Prove It*, chapter 1.
