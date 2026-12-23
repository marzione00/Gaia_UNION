---
id: m11
titolo: The telemetry of the Elpa probe
sottotitolo: A dialogue in front of the memory of a recovered probe, which transmitted the measurements of its descent with a variable-length code; the differences between successive readings as a source with little entropy, Huffman’s code and Kraft’s inequality, the price of a transmission error and the cost of a code tuned to the wrong phase
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: prefix codes and Huffman's algorithm; Kraft's inequality and the entropy bound; self-information and entropy; relative divergence; Markov chains and stationary distribution
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Un messaggio raro e l’informazione che porta”, “Decodificare senza separatori” and “Un limite che nessun albero può oltrepassare”, and problem AV-P07.04; the probe, its transmission system and the dialogue are invented
---
## The scene {#scena}

The Elpa probe was launched from the colony {{colonia}} to study the atmosphere. It lost contact twelve years ago and came down on its retrorockets alone, because the air was too thin for a parachute; during the descent it measured pressure and temperature down to the ground, where it recorded {{pBar|3}} bar and {{Tc|0}} degrees. A team has recovered its memory, and Feliciano Zambelli, who manages the computers of the command node, has discovered that the measurements were transmitted with a variable-length code. Zelinda Rocchetti joins him in the computer room, where the probe’s data scroll across a screen.

## The dialogue {#dialogo}

**Zelinda.** The probe measured the pressure on sixteen levels. Four bits per reading were enough. Why make life complicated with a variable code?

**Feliciano.** Because the radio link was slow, and during the descent the readings changed little from one second to the next. The designers transmitted the difference between the present level and the previous one. In ninety per cent of cases it was zero, one or minus one.

**Zelinda.** So the probe sent only the changes. But a difference can be anything from minus fifteen to fifteen: the possible words are doubled.

**Feliciano.** In theory, yes. In practice the descent trials gave zero with probability 0.6, plus one and minus one with probability 0.15 each, plus two and minus two with probability 0.05 each. The rest was so rare that it was handled separately, with a special message followed by the complete level.

**Zelinda.** Then the entropy of the difference is $0.6\log_2\frac1{0.6}+2\cdot0.15\log_2\frac1{0.15}+2\cdot0.05\log_2\frac1{0.05}$. It comes to about 1.7 bits, less than half of the four bits of the level.

**Feliciano.** It is the gain obtained by exploiting the dependence on the present. The level now says a lot about the level a second later, and the uncertainty that remains, once the present is known, is much smaller than the uncertainty about the level taken alone.

**Zelinda.** And the code? Did they build it with Huffman?

**Feliciano.** See for yourself. You join the two 0.05 in a node of 0.1, then that node with one of the two 0.15, then the result with the other 0.15, and finally with the zero. Zero receives one digit, one of the two differences of one receives two, the other three, the differences of two four digits each.

**Zelinda.** The mean length is $0.6+0.3+0.45+0.2+0.2=1.75$ bits. A little above the entropy. And the lengths 1, 2, 3, 4, 4 satisfy Kraft with the equals sign: $\frac12+\frac14+\frac18+\frac1{16}+\frac1{16}=1$.

**Feliciano.** No branch of the tree is left unused. Every sequence of digits can be read as a sequence of words, with nothing left over.

**Zelinda.** Then why do you say that the designers had problems?

**Feliciano.** For two reasons. The first is noise. If a single bit arrives wrong, with a fixed-length code one reading is lost. With a variable code the receiver may mistake the boundary between words, and all the following readings slip. What is more, the probe transmitted differences: one wrong level is carried into all the levels reconstructed afterwards.

**Zelinda.** They could send the complete level every so often.

**Feliciano.** They did: every sixty-four readings the probe sent a synchronisation sequence and the absolute level. The price was a few extra bits, and the reward was that an error damaged at most one block. Compression removes redundancy, and redundancy is precisely what protects from errors. A serious design decides how much redundancy to put back, and where.

**Zelinda.** And the second reason?

**Feliciano.** The wrong phase. After landing the probe went on transmitting from the ground, where the pressure was almost constant. The differences were zero with probability 0.95, one or minus one with 0.02 each, two or minus two with 0.005 each. The code was still that of the descent.

**Zelinda.** The mean length becomes $0.95+0.04+0.06+0.02+0.02=1.09$ bits. But the entropy on the ground is much lower, about 0.37 bits.

**Feliciano.** And no code that assigns a word to every reading can go below one bit, because every word has at least one digit. To come close to the entropy they would have had to encode blocks of readings, or transmit the length of the runs of zeros.

**Zelinda.** So the designers lost twice: once for the code tuned to the descent, once for the minimum word of one digit.

**Feliciano.** Less than you think. If you build the Huffman tree for the frequencies on the ground, you obtain the lengths 1, 2, 3, 4 and 4 again: the same code. With words of whole length, the wrong tuning costs nothing here, and the whole loss comes from the limit of one digit per reading. The divergence would be seen with ideal lengths, equal to $\log_2(1/q_i)$ for the frequencies $q_i$ of the descent: on the ground they would cost on average the entropy plus the relative divergence between the two distributions, about 0.85 bits, against the 0.37 of an ideal code tuned to the ground.

**Zelinda.** In any case the probe was spending almost three times as many bits as necessary.

**Zelinda.** After landing, though, the radio link had time to spare. Perhaps it did not matter.

**Feliciano.** Indeed nobody worried about it. It is a lesson about design: an efficient code depends on the distribution of the measurements, which may change during the mission. The most recent probes recalculate the code at every phase, or use one that adapts to the frequencies observed.

**Zelinda.** And the measurements of the last day?

**Feliciano.** We have them all. The probe recorded the pressure on the ground for hours, before shutting down. The code was inefficient, but every bit arrived.

## What remains {#bilancio}

The dialogue brings together almost the whole chapter on information. Transmitting differences exploits the dependence between successive measurements, and the entropy of a difference is much smaller than that of a level. Huffman’s code comes close to the entropy, and Kraft’s inequality shows when the tree is full. Compression makes messages fragile, and redundancy has to be put back in a controlled way. A code tuned to one distribution and used on another pays the divergence between the two, and a symbol-by-symbol code never goes below one digit per symbol.

## Check questions {#controllo}

::: esercizio The saving during the descent [base]
A descent lasts twenty minutes, with one reading per second. How many bits are needed with four bits per reading and how many, on average, with the Huffman code of the differences?
>>> soluzione
The readings are 1200: 4800 bits are needed with the fixed code and about $1200\cdot1.75=2100$ bits with the variable code, without counting the synchronisation sequences.
:::

::: esercizio The cost of synchronisation [medio]
If every sixty-four readings the probe adds 20 bits of synchronisation and 4 bits for the absolute level, how many bits per reading does it spend on average during the descent?
>>> soluzione
Every block costs $64\cdot1.75+24=136$ bits, that is $136/64=2.125$ bits per reading.
:::

::: esercizio Pairs of readings on the ground [avanzato]
On the ground consider only two outcomes for the difference: zero with probability 0.95 and different from zero with probability 0.05. Work out the entropy and the mean length of a Huffman code applied to pairs of readings.
>>> soluzione
The entropy is $h(0.05)\approx0.286$ bits per reading. The pairs have probabilities 0.9025, 0.0475, 0.0475 and 0.0025; Huffman assigns lengths 1, 2, 3 and 3, with mean $0.9025+0.095+0.1425+0.0075=1.1475$ bits per pair, that is about 0.574 bits per reading.
:::
