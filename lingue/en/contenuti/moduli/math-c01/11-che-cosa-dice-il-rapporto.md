---
id: m11
titolo: What the report says
sottotitolo: Dialogue in front of the wreck of a courier that crashed during its descent, about the report of the inquiry that explains its fall, to separate the implication from its converse, the necessary condition from the sufficient one and a safety rule from a promise
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:relitto
concetti: implication and biconditional; converse and contrapositive; necessary and sufficient conditions; quantifiers; negation with quantifiers
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “A conclusion must follow from the hypotheses” and “Quantifiers, negations and counterexamples”; the dialogue is invented
c-ek: (vesc*1000)^2/2/1e6
---
## The scene {#scena}

The Naufragium Semo is what is left of a courier that crashed thirteen years ago during the descent towards {{colonia}}, because of a failure of the braking engines. With air at a mere {{pBar|2}} bar the atmosphere slowed the fall little, and yet enough for the hull to reach the ground broken in two and still recognisable. Recovering it would require taking it back beyond the escape velocity of the planet, {{vesc|1}} km/s, and nobody has ever done so. Ginevra Altobelli, Tobia Venturelli and Dario Pescarolo are sitting on a metal sheet, with the copy of the inquiry report that Dario has found in the archive of the radio room.

## The dialogue {#dialogo}

**Dario.** The report ends with a single sentence: “The failure of the braking engines caused the fall of the courier”. Then the rule is simple: if the engines fail, the courier falls.

**Ginevra.** The report speaks of this courier, in this descent. You have drawn a universal sentence from it: for every descent, if the engines fail, the courier falls. They are two different statements.

**Dario.** It does seem reasonable, though. With air this thin, without engines there is no braking.

**Tobia.** It seems reasonable at this altitude and with this load. In the archive there is the case of a lighter courier that lost one engine out of three and landed with the remaining two. For your universal sentence that case is a counterexample, if you mean “at least one engine fails”.

**Dario.** Then I correct it: if all the braking engines fail, the courier falls.

**Ginevra.** This version holds up better. Now look at what you can deduce from it. If it is true, which sentence is certainly true?

**Dario.** That if a courier does not fall, then at least one engine was working.

**Ginevra.** Exactly: it is the contrapositive, and it says the same thing as the rule. The negation of “all the engines fail” is “at least one engine works”; the sentence “no engine fails” is something else. Many people get it wrong precisely here.

**Tobia.** And the other direction? If all the engines work, does the courier land safely?

**Dario.** I would say so.

**Tobia.** It is the inverse, and the rule is silent about it. A courier can fall with perfect engines because of a navigation error, a gust, an unbalanced load. Working engines are a necessary condition for a safe landing, and not sufficient on their own.

**Dario.** Necessary because, if they are missing, the courier falls?

**Tobia.** Because without them the safe landing is impossible, that is, because “if it lands safely, then the engines were working” holds. Necessary and sufficient change places when the implication is read from right to left: in “$P$ implies $Q$”, $P$ is sufficient for $Q$ and $Q$ is necessary for $P$.

**Ginevra.** After the accident the council of the colony approved a new rule. I will read it to you: “A courier begins its descent only if at least two braking engines out of three are found to be working at the check in orbit”.

**Dario.** So if two engines work, the courier goes down.

**Ginevra.** No. “Only if” introduces a necessary condition. The rule forbids the descent when the working engines are fewer than two, and leaves the choice free when they are two or three. The pilot can postpone it because of the wind, of a doubtful sensor, of any reason at all.

**Dario.** And if we wanted a rule that orders it?

**Ginevra.** You would have to write “if and only if”, and it would become an obligation in both directions. No pilot would accept it, because it would take away every margin of judgement. Safety rules are almost always necessary conditions.

**Tobia.** There is another sentence in the report that has always made me curious: “For every descent, there exists a suitable emergency procedure”.

**Dario.** It sounds reassuring to me.

**Tobia.** Compare it with this: “There exists an emergency procedure suitable for every descent”. In the first the procedure can change from one descent to another; in the second a single procedure must be good for all. The second is much stronger, and it is false: the procedure for an engine failure is different from that for a fire on board.

**Dario.** And the negation of the first?

**Tobia.** There exists a descent for which no emergency procedure is suitable. If an inquiry found such a descent, the sentence of the report would fall, and the council would have to write a new procedure.

**Dario.** I still have a doubt. The report says that the failure caused the fall. How did they know, if the implication does not allow us to go back from the fall to the cause?

**Ginevra.** In fact they got there by another road. The engineers read the on-board recordings, found the moment of the failure and excluded the other possible causes one by one. A conclusion about the cause requires direct evidence, or else a list of alternatives eliminated with counterexamples. Logic says what follows from what; the evidence says what happened.

**Dario.** Then in my report I will write the correct rule, its contrapositive, and the note that the inverse is false, with the case of the perfect engines.

**Tobia.** And put in the domain: couriers of this class, with this load, on this planet. On a planet with air ten times denser, a parachute might be enough, and the rule would change.

## What remains {#bilancio}

The dialogue separates four operations that everyday language mixes. Generalising a single case produces a universal sentence to be checked, and a counterexample can refute it. From a true rule there follow the rule itself and its contrapositive, and nothing else: the converse and the inverse require separate evidence. The expressions “only if” and “if” indicate respectively necessary and sufficient conditions. The order of the quantifiers distinguishes a procedure suitable for each case from a procedure suitable for all. Before setting off again, Dario photographs the plate with the serial number of the courier, the only datum of the wreck that the report did not give.

## A rule for future reports {#regola}

After the visit, Ginevra proposes to the council a rule for writing the inquiry reports of the colony. Every conclusion must indicate whether it concerns the case examined or a class of cases; every general rule must declare its domain, that is, the class of vehicles, the load and the conditions to which it applies; every causal statement must list the direct evidence and the alternatives excluded. The council approves it with an amendment of Tobia’s: next to every safety rule written with “only if”, the report must also give its contrapositive in a note, because it is the form needed by those who, during a check, have to decide what to forbid.

## Check questions {#controllo}

::: esercizio The council’s rule [medio]
The rule says: “A courier goes down only if at least two engines out of three work”. A courier has all three engines working and stays in orbit. Has the rule been violated? And if it went down with only one working engine?
>>> soluzione
In the first case no: “only if” imposes a necessary condition, and staying in orbit is always compatible with the rule. In the second case yes: the descent takes place without the necessary condition, which is the only way of violating the implication “if it goes down, then at least two engines work”.
:::

::: esercizio Negating the procedure [avanzato]
Write in symbols “for every descent $d$ there exists a procedure $p$ suitable for $d$” and its negation.
>>> soluzione
$\forall d\ \exists p:\ A(p,d)$, with $A(p,d)$ meaning “$p$ is suitable for $d$”. The negation is $\exists d\ \forall p:\ \neg A(p,d)$: there exists a descent for which every procedure is unsuitable. Exchanging only the quantifiers without negating $A$ would produce a different sentence, and in general a false one.
:::
