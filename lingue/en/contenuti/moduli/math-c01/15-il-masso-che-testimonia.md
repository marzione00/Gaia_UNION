---
id: m15
titolo: The boulder that bears witness
sottotitolo: Bridge between logic, geology, the philosophy of science and computer science, built next to an erratic boulder left in the balance, which by its mere presence excludes the great earthquakes of the past, to see the contrapositive and the counterexample at work outside mathematics
tipo: ponte
livello: applica
minuti: 30
luogo: raro:masso
concetti: converse and contrapositive; counterexample; quantifiers; necessary and sufficient conditions
fonti: Matematica di base, course book, chapter “Language and mathematical reasoning”, paragraphs “A conclusion must follow from the hypotheses” and “Quantifiers, negations and counterexamples”; K. R. Popper, Logik der Forschung, Springer, Vienna, 1935, issued at the end of 1934; J. N. Brune, Precariously balanced rocks and ground-motion maps for Southern California, Bulletin of the Seismological Society of America 86, 1996
c-wk: 535*g
c-wt: 535*9.80665
---
## A boulder in the balance {#masso}

The Saxum Tonbe weighs about 535 tonnes. A glacier carried it here and, retreating, left it resting on a smaller rock, in a balance that seems precarious. With the gravity of the planet its weight is about {{wk|0}} kN, against the {{wt|0}} kN that it would have on the Earth; the condition of equilibrium, however, is independent of the weight: the boulder stays standing as long as the vertical through its centre of gravity falls inside the support. Tobia Venturelli brings Dario Pescarolo there to show him that a stone can testify in court, if one knows how to reason.

The reasoning is this. An earthquake with ground accelerations equal to an appreciable fraction of gravity would make the boulder fall. The boulder is standing. Therefore, since the glacier left it, no earthquake that strong has shaken this valley.

## The contrapositive in geology {#geologia}

Tobia’s reasoning has a precise form. The physical rule is an implication: “if the ground shakes beyond a certain acceleration, the boulder falls”, $T\Rightarrow C$. The observation is the negation of the consequence: the boulder has not fallen, $\neg C$. The conclusion is the negation of the premise: no shaking beyond that threshold, $\neg T$. It is the contrapositive $\neg C\Rightarrow\neg T$ used as a rule of deduction, which the medieval logicians called *modus tollens*.

Dario tries to reason in the other direction: if the boulder had fallen, could we say that there was a strong earthquake? No, because a boulder also falls through the erosion of the supporting rock, through lightning, through frost in the cracks. From the fall we would go back to the premise by using the converse, which the rule does not guarantee. A standing boulder says a great deal; a fallen boulder says little.

On the Earth seismologists have been using this reasoning since the 1990s. In California and in Nevada they have recorded hundreds of rocks in precarious balance, have estimated with pulling tests and with models the acceleration necessary to make them fall, and with the dating of exposed surfaces have estimated how long they have been in the balance. The rocks still standing set an upper limit on the earthquakes of the last thousands of years, and in some areas they have shown that the maps of seismic hazard overestimated the strongest motions. The same rocks are silent about weak earthquakes, unable to knock them down; their testimony concerns only what would have made them fall.

## The contrapositive in the philosophy of science {#popper}

In 1934 the Austrian philosopher Karl Popper published in Vienna the Logik der Forschung, in which he observed that scientific laws have the form of universal propositions, “for every case, this happens”, and that no number of favourable cases can prove them. A single contrary case, instead, refutes them. The sentence “all swans are white” was confirmed by centuries of European observations, and fell when in 1697 a Dutch expedition led by Willem de Vlamingh saw black swans in Western Australia.

For Popper a theory is scientific if it declares which observations would refute it, that is, if it is falsifiable. Testing a theory is the search for a counterexample: we deduce a prediction from the theory, $T\Rightarrow P$, and check $P$. If $P$ is false, the theory falls by contrapositive. If $P$ is true, the theory is not proved, because affirming the consequence does not allow us to go back to the premise; it has only passed a test. The asymmetry between confirmation and refutation is the same one that separates a “for every” from a “there exists”.

The practice of science is more complicated than the scheme. When a prediction fails, the error may lie in the theory, in the instrument or in an auxiliary hypothesis, and scientists must decide which part to abandon. Tobia’s reasoning about the boulder contains hypotheses of this type: that the boulder arrived with the glacier, before the earthquakes to be excluded, that the supporting rock has not been eroded and rebuilt. Logic guarantees the step; the hypotheses must be checked one by one.

## The contrapositive in a court of law {#alibi}

An alibi follows the same scheme. The prosecution maintains that the defendant was in the warehouse at ten o’clock; the defence observes that, if he had been there, the camera at the entrance would have filmed him, and the camera did not film him. By contrapositive, the defendant was not in the warehouse. The reasoning is valid, and its strength depends entirely on the rule: if there is a second entrance without a camera, the implication “if he was there, the camera filmed him” is false, and the conclusion falls. Lawyers almost always attack the rules, and almost never the logic, because the logic is unassailable and the rules often are not.

The opposite error is just as common. “If he had stolen, he would have had money in his pocket; he had money in his pocket; so he stole” uses the converse of the rule, and on its own proves nothing, because money in a pocket has a thousand explanations. In trials, as in geology and in science, a confirmed consequence makes a hypothesis more credible, and only a refuted consequence excludes it with certainty.

## The contrapositive in a program {#programma}

Dario, who is learning to program at school, notices that the computer in the radio room uses the same scheme. To check that all the sensors of a station work, the program examines the sensors one at a time and stops at the first faulty one: a “for every” is false as soon as a counterexample is found, and the search can be interrupted. To check that at least one sensor signals snow, the program stops at the first sensor that signals it: a “there exists” is true as soon as a witness is found. In the two cases the program concludes “true for all” or “false for all” only after examining the whole list. The rule on quantifiers becomes a rule on stopping loops.

## What remains {#bilancio}

The boulder, the scientific theory and the program use the same structure. A rule $P\Rightarrow Q$ and the observation of $\neg Q$ allow us to conclude $\neg P$; the observation of $Q$ does not allow us to conclude $P$. One counterexample is enough to refute a universal; to confirm it we need an argument that covers all the cases, or else the complete examination of a finite domain. Tobia notes in his notebook the position of the centre of gravity of the boulder, measured with the rangefinder, for the catalogue of the balanced rocks of the valley.

## Check questions {#controllo}

::: esercizio What it testifies [medio]
A second boulder, near the first, has fallen. A colleague concludes that there was a strong earthquake in the valley. What error does he make? What can be concluded with certainty from the two boulders together?
>>> soluzione
He uses the converse of the rule: the fall has many possible causes. From the boulder still standing it follows, by contrapositive, that no earthquake strong enough to knock down the first boulder has struck the valley since the boulder has been there. The second boulder, if it was less stable, may have fallen because of a weaker earthquake or for other causes.
:::

::: esercizio A falsifiable theory [medio]
Is the sentence “every geyser in the valley erupts within three hours of sunset” falsifiable? Which observation would refute it? Which observation would confirm it definitively?
>>> soluzione
It is falsifiable: it is enough to observe a geyser that after a sunset stays still for more than three hours. No observation confirms it definitively, because it concerns all future sunsets; many favourable observations only make it more credible.
:::
