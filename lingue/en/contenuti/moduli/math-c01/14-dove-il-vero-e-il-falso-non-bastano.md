---
id: m14
titolo: Where true and false are not enough
sottotitolo: Model and limits discussed in an outpost crushed by the advance of the ice, to see where two-valued logic meets blurred thresholds, where naive sets produce paradoxes and where a formal system, however rich, leaves questions without an answer
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:abbandonato
concetti: propositions and open statements; sets and intervals; proof by contradiction; quantifiers
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”; B. Russell, letter to G. Frege of 16 June 1902, in J. van Heijenoort, From Frege to Gödel, Harvard University Press, 1967; K. Gödel, Monatshefte für Mathematik und Physik 38, 1931; A. M. Turing, Proceedings of the London Mathematical Society 42, 1936; L. A. Zadeh, Fuzzy sets, Information and Control 8, 1965
---
## An outpost beyond the threshold {#avamposto}

The Excubitorium Nelo was abandoned twenty-two years ago. The front of the glacier advanced more than expected and crushed the most exposed modules; the instruments are still in their places, covered by the dust of the snowfield. Tobia Venturelli brings Matilde Ferrabosco and Dario Pescarolo there, and shows them the register of the designers. One line says: “The front stays more than 400 metres from the modules”. For years the sentence was true; one winter it became false, and nobody realised it in time because the front has no sharp edge. Where does the glacier end and the loose snow begin?

The question introduces a theme that runs through logic: propositions with only two values, true and false, work very well for numbers, and meet precise limits when words are blurred, when sets speak of themselves, when a system tries to prove all the truths that it contains. Matilde proposes examining them one at a time.

## First limit: blurred thresholds {#soglie}

A grain of snow is not a snowfield. Adding a grain to something that is not a snowfield does not turn it into a snowfield. Repeating the reasoning a million times we conclude that a million grains do not form a snowfield, which is false. It is the sorites paradox, that is, the paradox of the heap, attributed to Eubulides of Miletus, in the 4th century BC. Every step seems correct, and the conclusion is absurd.

The paradox is born from a blurred word. “Snowfield”, “near”, “cold”, “front of the glacier” describe properties that grow by degrees, and for them the question “true or false?” has no natural answer near the threshold. Mathematics has two strategies. The first is to fix a threshold by convention, as the course book does with intervals: “the front is the point where the thickness of the ice exceeds one metre”, and from that moment the proposition has a precise truth value, even if the choice of the metre is arbitrary. The second is to admit degrees of truth. In 1965 Lotfi Zadeh proposed fuzzy sets, in which an element belongs to a set to a degree between 0 and 1. The fuzzy logic that derives from them is used in the automatic control of many devices, and keeps two-valued logic as a particular case.

At the Excubitorium Nelo the first strategy was missing. The register said “the front”, without defining it, and the technicians each measured it in their own way.

## Second limit: the set of all sets {#russell}

Sets seem the simplest object of mathematics: we gather the objects that satisfy a property. At the end of the nineteenth century Gottlob Frege built on this idea a system that was to provide the foundation for the whole of arithmetic. In 1901 Bertrand Russell discovered a problem, and on 16 June 1902 he communicated it to Frege in a letter.

Consider the property “being a set that does not contain itself as an element”. The set of mammals is not a mammal, and so does not contain itself. Let $R$ be the set of all the sets that do not contain themselves. We ask whether $R$ belongs to $R$. If $R\in R$, then $R$ has the property that defines $R$, and so it is excluded from itself, that is, $R\notin R$. If $R\notin R$, then $R$ satisfies the property, and so $R\in R$. Both possibilities lead to their own negation.

It is the scheme of proof by contradiction, with a decisive difference: the contradiction follows from the definition of the set itself, without any hypothesis to be discarded. Frege recognised that his system was compromised. The solution adopted by mathematicians in the following decades was to limit the way of forming sets: in a modern axiomatic system a property defines a set only within a set already given. For this reason the course book, like every mathematics text, always declares the domain of a condition.

## Third limit: truth without proof {#godel}

At the beginning of the twentieth century David Hilbert hoped that every well-formulated mathematical statement could be proved or refuted within a suitable system of axioms. In 1931 the young Kurt Gödel proved that every consistent formal system, rich enough to contain the arithmetic of the natural numbers and with axioms that can be listed mechanically, contains statements that the system can neither prove nor refute. Gödel built a statement that, in a precise sense, affirms its own unprovability, a rigorous version of the liar paradox. If the system proved it, it would prove a falsehood; so, if the system is consistent, the statement is true and unprovable.

In 1936 Alan Turing arrived at a related result by another road: there is no mechanical procedure that decides, for every program and every input, whether the program will sooner or later stop. His proof too is by contradiction, and uses a self-referential argument similar to Russell’s.

These results do not weaken everyday mathematics. The proofs of the modules of this planet remain valid, and undecidable theorems are carefully built to be so. They do, however, mark a boundary: mathematical truth is wider than what a single system of rules can reach.

## Those who reject the excluded middle {#brouwer}

The principle of the excluded middle, according to which every proposition is true or false, seems the safest in logic. At the beginning of the twentieth century the Dutch mathematician Luitzen Egbertus Jan Brouwer questioned it for statements that concern infinite sets. For Brouwer to state that a number with a certain property exists means knowing how to construct it, or at least having a method for finding it. A proof by contradiction that concludes “it exists” without indicating the number, because its non-existence would lead to a contradiction, seemed to him insufficient. The school born from his ideas is called intuitionism, and the logic that derives from it, called intuitionistic, gives up the excluded middle as a general principle.

Brouwer’s position remained a minority one among mathematicians, who go on using proofs by contradiction as a legitimate tool. It has had, however, an unexpected offspring in computer science: a constructive proof contains a procedure, and some programs that check proofs by computer work in a logic of this type, because from a constructive proof one can extract a program that calculates the object whose existence is affirmed. Tobia observes that the distinction has a familiar flavour for those who make measurements: knowing that a value exists is different from having measured it.

## What remains {#bilancio}

Two-valued logic holds where propositions are precise. Blurred words require a declared threshold, or else a logic of degrees. Sets require a domain, to avoid paradoxes such as Russell’s. Formal systems have proven limits, discovered with the very tools of logic. Tobia writes on the door of the outpost a definition of the front, with the threshold of one metre of thickness, for those who will one day return to measure it.

## Check questions {#controllo}

::: esercizio A declared threshold [medio]
Rewrite the sentence “last night was very cold” as a proposition with a precise truth value, and indicate what is lost and what is gained.
>>> soluzione
For example: “the minimum temperature last night was lower than −60 °C”. We gain a truth value that can be checked with the register of the station; we lose the shading, because a night at −59 °C turns out to be “not cold” like one at −40 °C, even though the difference from −61 °C is minimal.
:::

::: esercizio The barber [avanzato]
In a village a barber shaves all and only the men who do not shave themselves. Show that the description is contradictory, if the barber is a man of the village.
>>> soluzione
If the barber shaves himself, he is among those who shave themselves, and so the barber, who shaves only the others, refrains from shaving him; a contradiction arises. If he does not shave himself, he is among those whom the barber shaves, and so he shaves himself: a contradiction. The conclusion is that such a barber cannot exist, and it is the popular version of Russell’s paradox.
:::
