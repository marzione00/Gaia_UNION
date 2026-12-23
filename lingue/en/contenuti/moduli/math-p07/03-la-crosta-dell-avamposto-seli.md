---
id: m03
titolo: The crust of the Seli outpost
sottotitolo: An advanced chapter on information, starting from the reports that a research outpost sends to the colony by radio link; the bit and fixed-length codes, self-information and entropy, prefix codes with Huffman’s algorithm, Kraft’s inequality, the lower limit given by entropy and relative divergence
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: bits and fixed-length codes; self-information and entropy; prefix codes and Huffman's algorithm; Kraft's inequality and the entropy bound; relative divergence
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Le parole binarie e il prezzo di una distinzione”, “Un messaggio raro e l’informazione che porta”, “Decodificare senza separatori” and “Un limite che nessun albero può oltrepassare”, and problem AV-P07.04; C. E. Shannon, “A Mathematical Theory of Communication”, Bell System Technical Journal 27 (1948); D. A. Huffman, “A Method for the Construction of Minimum-Redundancy Codes”, Proceedings of the IRE 40 (1952); the outpost’s reports and their frequencies are invented
---
## How many digits are needed for a state {#bit}

The Seli outpost stands little more than two kilometres from the colony {{colonia}}, on the edge of a salt flat. Five researchers study the salt crust, evaporation and an endemic species that lives in the surface layers. Gioconda Ferraresi, who leads the measurements on the crust, records every minute the state of a test square and sends the data to the colony through the outpost’s aerial. Feliciano Zambelli, who manages the computers of the command node, has to decide how to write those data in binary digits. Speranza Cavalcanti and Zelinda Rocchetti follow the discussion from the radio room.

Gioconda distinguishes four states: dry crust, damp crust, surfacing pool, fractured crust. The simplest way of transmitting them assigns to every state a word of two digits, 00, 01, 10 and 11. With $k$ digits $2^k$ different words are written, and to distinguish $N$ states with words of the same length we need $2^k\ge N$, that is $k\ge\log_2N$. The minimum length is therefore the first integer not less than $\log_2N$, which is indicated by $\lceil\log_2N\rceil$. For four states two digits are enough; for five three are needed, and three words are left unused. Every binary digit corresponds to a choice between two possibilities, and this unit is called a bit.

A local day lasts {{dayH|1}} hours, so the outpost produces 1608 recordings a day. With two bits each, the daily report takes up 3216 bits. Feliciano observes that the four states occur with very different frequencies, and asks whether advantage can be taken of it.

## The information of a rare outcome {#autoinformazione}

From the registers of one season Gioconda obtains the frequencies: the crust is dry half of the time, damp a quarter, with a surfacing pool an eighth, fractured the remaining eighth. Speranza introduces a measure of the surprise that an outcome brings. With an outcome of probability $p$ we associate the self-information
$$I=\log_2\frac1p\ \text{bit}.$$
A certain outcome has zero information; an outcome of probability $1/2$ brings one bit, like the toss of a coin; an outcome of probability $1/8$ brings three bits. For independent outcomes probabilities are multiplied and informations are added, because the logarithm turns products into sums. At the outpost, dry crust brings one bit, damp crust two, the pool and the fracture three each.

Zelinda objects that the fracture seems to her the most important news. Speranza distinguishes the two levels: self-information depends on the probabilistic model, and measures how unexpected an outcome was. Practical importance is another matter. An alarm that sounds every day brings little information even if it concerns a serious danger, and a trivial but rare event brings a lot of it.

## The entropy of a source {#entropia}

The mean of the self-informations, weighted with the probabilities, is called entropy:
$$H=\sum_{i=1}^m p_i\log_2\frac1{p_i}.$$
For the outpost’s frequencies we obtain
$$H=\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac18\cdot3=\tfrac74\ \text{bit}.$$
It is less than the two bits that would be needed for four equally probable states: knowing that the crust is dry half of the time reduces the average uncertainty. The entropy is zero for a source that always emits the same symbol and reaches its maximum, $\log_2m$, when the $m$ outcomes are equally probable.

For just two outcomes of probability $p$ and $1-p$ the entropy is
$$h(p)=-p\log_2p-(1-p)\log_2(1-p).$$
It is one bit for $p=1/2$ and falls towards zero at the ends: with $p=0.1$ we have $h\approx0.469$ bits, with $p=0.2$ about $0.722$. Gioconda notes that a fracture sensor that signals an event in one case out of ten produces less than half a bit of information per reading, although every reading takes up a whole digit.

::: figura calcolo-math-p07
{"w":560,"h":320,"items":[{"t":"arrow","p":[48,280,552,280],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,284,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,314],"s":"p","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"h(p) in bits","c":"ax","size":13,"a":"start"},{"t":"line","p":[98.29,280,98.29,285],"c":"ax"},{"t":"text","p":[98.29,299],"s":"0.1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[144.57,280,144.57,285],"c":"ax"},{"t":"text","p":[144.57,299],"s":"0.2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[283.43,280,283.43,285],"c":"ax"},{"t":"text","p":[283.43,299],"s":"0.5","c":"muted","size":12,"a":"middle"},{"t":"line","p":[514.86,280,514.86,285],"c":"ax"},{"t":"text","p":[514.86,299],"s":"1","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,167.5,52,167.5],"c":"ax"},{"t":"text","p":[43,171.5],"s":"0.5","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,55,52,55],"c":"ax"},{"t":"text","p":[43,59],"s":"1","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52,280],[52.08,279.46],[52.32,278.16],[52.71,276.26],[53.27,273.87],[53.98,271.04],[54.85,267.84],[55.88,264.3],[57.06,260.45],[58.39,256.34],[59.89,252],[61.53,247.43],[63.33,242.68],[65.27,237.76],[67.37,232.7],[69.62,227.5],[72.01,222.2],[74.54,216.8],[77.22,211.33],[80.05,205.8],[83.01,200.22],[86.1,194.61],[89.34,188.98],[92.7,183.35],[96.2,177.73],[99.82,172.13],[103.57,166.55],[107.45,161.03],[111.44,155.55],[115.56,150.14],[119.78,144.8],[124.12,139.55],[128.57,134.39],[133.13,129.33],[137.79,124.39],[142.54,119.56],[147.4,114.86],[152.35,110.29],[157.38,105.86],[162.51,101.58],[167.71,97.46],[173,93.5],[178.36,89.71],[183.8,86.09],[189.3,82.64],[194.86,79.39],[200.49,76.32],[206.18,73.44],[211.91,70.76],[217.7,68.27],[223.53,66],[229.4,63.93],[235.31,62.07],[241.25,60.42],[247.23,58.99],[253.22,57.77],[259.24,56.78],[265.27,56],[271.32,55.44],[277.37,55.11],[283.43,55],[289.49,55.11],[295.54,55.44],[301.59,56],[307.62,56.78],[313.64,57.77],[319.63,58.99],[325.6,60.42],[331.55,62.07],[337.45,63.93],[343.33,66],[349.16,68.27],[354.94,70.76],[360.68,73.44],[366.37,76.32],[371.99,79.39],[377.56,82.64],[383.06,86.09],[388.49,89.71],[393.86,93.5],[399.14,97.46],[404.35,101.58],[409.47,105.86],[414.51,110.29],[419.46,114.86],[424.31,119.56],[429.07,124.39],[433.73,129.33],[438.28,134.39],[442.73,139.55],[447.07,144.8],[451.3,150.14],[455.41,155.55],[459.41,161.03],[463.28,166.55],[467.03,172.13],[470.66,177.73],[474.15,183.35],[477.52,188.98],[480.75,194.61],[483.85,200.22],[486.81,205.8],[489.63,211.33],[492.31,216.8],[494.85,222.2],[497.24,227.5],[499.49,232.7],[501.58,237.76],[503.53,242.68],[505.33,247.43],[506.97,252],[508.46,256.34],[509.8,260.45],[510.98,264.3],[512.01,267.84],[512.88,271.04],[513.59,273.87],[514.14,276.26],[514.54,278.16],[514.78,279.46],[514.86,280]],"c":"force2","w":2.6},{"t":"poly","pts":[[98.29,280],[98.29,174.48]],"c":"force","w":1,"dash":1},{"t":"circle","p":[98.29,174.48,4.5],"c":"force"},{"t":"text","p":[89.29,169.48],"s":"0.469","c":"force","size":12,"a":"end"},{"t":"poly","pts":[[144.57,280],[144.57,117.57]],"c":"force","w":1,"dash":1},{"t":"circle","p":[144.57,117.57,4.5],"c":"force"},{"t":"text","p":[135.57,112.57],"s":"0.722","c":"force","size":12,"a":"end"},{"t":"poly","pts":[[283.43,280],[283.43,55]],"c":"force","w":1,"dash":1},{"t":"circle","p":[283.43,55,4.5],"c":"force"},{"t":"text","p":[283.43,45],"s":"1","c":"force","size":12,"a":"middle"}]}
---
The entropy of two outcomes with probabilities $p$ and $1-p$. It is greatest, one bit, when the outcomes are equally probable, and tends to zero at the ends, where the outcome is almost certain.
:::

## Words that are read without separators {#prefissi}

Feliciano proposes words of variable length: 0 for dry crust, 10 for damp crust, 110 for the pool, 111 for the fracture. No word is the beginning of another, and a code with this property is called a prefix code. The receiver reads the digits one at a time and recognises the end of every word as soon as it has read it, without waiting for the following digits and without separators. The sequence 011010111 is divided in only one way, 0, 110, 10, 111: dry, pool, damp, fracture.

The mean length of the code is
$$L=\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac18\cdot3=\tfrac74,$$
equal to the entropy. The daily report goes down from 3216 to about 2814 bits, a saving of an eighth. Zelinda tries a shorter code, 0, 01, 10, and discovers that the sequence 010 can be read as 0 followed by 10 or as 01 followed by 0: a code in which one word is the beginning of another may make the reading ambiguous.

The words of a binary prefix code correspond to the leaves of a tree in which every node divides into two branches, labelled 0 and 1. The word of a symbol is the sequence of the labels along the path from the root to its leaf, and the length of the word is the depth of the leaf.

## The tree built from below {#huffman}

In another season Gioconda adds a fifth state, dust-covered crust, and the frequencies become 0.35 for dry crust, 0.25 for damp crust, 0.20 for dust, 0.15 for the pool and 0.05 for the fracture. To find the prefix code of minimum mean length Feliciano uses the procedure that David Huffman published in 1952. The two least probable symbols are joined in a node that has as its weight the sum of their weights, and the step is repeated until only one node is left.

The first step joins 0.05 and 0.15 in a node of weight 0.20. There remain 0.35, 0.25, 0.20 and 0.20; the two weights 0.20 are joined in a node of weight 0.40. There remain 0.35, 0.25 and 0.40; 0.25 and 0.35 are joined in a node of weight 0.60. The last step joins 0.40 and 0.60 in the root. Dry crust, damp crust and dust receive words of two digits, the pool and the fracture words of three digits, and the mean length is
$$L=0.35\cdot2+0.25\cdot2+0.20\cdot2+0.15\cdot3+0.05\cdot3=2.2\ \text{bit}.$$
The entropy of this source is about $2.12$ bits, and a fixed-length code would require three.

Optimality is proved with two observations. In an optimal code a more probable symbol has a word at most as long as that of a less probable symbol, because otherwise exchanging them would shorten the mean; moreover the two least probable symbols can be chosen as sister leaves at the maximum depth. Joining them we obtain a problem with one symbol fewer, whose mean length differs from the original one by the sum of the two weights, and induction on the number of symbols completes the argument.

## Kraft’s inequality {#kraft}

Speranza asks which lengths are possible for a prefix code. A word of length $\ell$ can be thought of as the interval of the binary numbers in $[0,1)$ that begin with those digits, of width $2^{-\ell}$. In a prefix code the intervals of the different words are disjoint, because no word is the beginning of another, and so the sum of the widths is at most one:
$$\sum_i2^{-\ell_i}\le1.$$
It is Kraft’s inequality. The lengths 1, 2, 3, 3 of the outpost’s code give $\frac12+\frac14+\frac18+\frac18=1$; the lengths 1, 1, 2 would give $\frac54$, and no prefix code with three words can have them. The converse holds too: for every choice of lengths that satisfies the inequality there is a prefix code with those lengths, which is built by assigning the intervals in order of increasing length.

## A limit that no code goes beyond {#limite}

From Kraft’s inequality it follows that the mean length of any prefix code is at least the entropy. We set $K=\sum_i2^{-\ell_i}\le1$ and $q_i=2^{-\ell_i}/K$, which is a probability distribution. The inequality $\ln z\le z-1$, applied to $z=q_i/p_i$ and added with weights $p_i$, gives $\sum_ip_i\log_2(q_i/p_i)\le0$, and from this
$$L-H=\sum_ip_i\log_2\frac{p_i}{q_i}-\log_2K\ \ge0.$$
Equality holds only if $K=1$ and $p_i=2^{-\ell_i}$ for every symbol, as happens at the outpost, where all the probabilities are powers of $1/2$.

An upper limit comes from the lengths $\ell_i=\lceil\log_2(1/p_i)\rceil$, which satisfy Kraft’s inequality because $2^{-\ell_i}\le p_i$. The code that uses them has $L<H+1$: for the source with five states the lengths are 2, 2, 3, 3 and 5, with mean $2.5$, below the limit of $3.12$ and above Huffman’s value $2.2$. To come closer to the entropy blocks of symbols are encoded. The fracture sensor with probabilities 0.9 and 0.1 requires one bit per reading, against an entropy of $0.469$; encoding pairs of readings, with probabilities 0.81, 0.09, 0.09 and 0.01, Huffman assigns words of length 1, 2, 3 and 3, and the mean goes down to $1.29$ bits per pair, that is $0.645$ bits per reading. With blocks of $n$ readings the limit becomes $H+1/n$ per reading.

## The price of a wrong model {#divergenza}

With the arrival of the hot season, Gioconda notes that the four original states become almost equally probable, while the code 0, 10, 110, 111 is still tuned to the old frequencies. The mean length becomes $\frac14(1+2+3+3)=\frac94$ bits, against an entropy of 2 bits. The difference is the relative divergence between the true distribution $p$ and the one $q$ for which the code had been built:
$$D(p\,\|\,q)=\sum_ip_i\log_2\frac{p_i}{q_i}=\tfrac14\left(\log_2\tfrac12+\log_21+\log_22+\log_22\right)=\tfrac14.$$
The divergence is always greater than or equal to zero and vanishes only if the two distributions coincide; this is why it measures the cost, in bits per symbol, of a wrong model. Feliciano decides to recalculate the code at every change of season.

## Check questions {#controllo}

::: esercizio Words for six states [base]
How many binary digits are needed, with a fixed-length code, for six states? How many words are left unused?
>>> soluzione
We need $2^k\ge6$, so $k=3$. Of the eight words six are used, and two are left free.
:::

::: esercizio A sequence to be decoded [base]
With the code 0, 10, 110, 111 for dry, damp, pool and fracture, decode 1101000111.
>>> soluzione
The reading is 110, 10, 0, 0, 111: pool, damp, dry, dry, fracture.
:::

::: esercizio Admissible lengths [medio]
Is there a binary prefix code with lengths 2, 2, 2, 3, 3? And with lengths 1, 2, 2, 3?
>>> soluzione
In the first case $\frac34+\frac14=1$, and the code exists, for example 00, 01, 10, 110, 111. In the second $\frac12+\frac12+\frac18=\frac98>1$, and no prefix code has those lengths.
:::

::: esercizio The cost of the old code [avanzato]
The frequencies become $\frac14$, $\frac12$, $\frac18$, $\frac18$ for dry, damp, pool and fracture, with the code 0, 10, 110, 111. Work out the mean length, the entropy and the divergence.
>>> soluzione
$L=\frac14+1+\frac38+\frac38=2$ bits. The entropy is the same as in the original case, $\frac74$, because the probabilities are the same in another order. The divergence is $L-H=\frac14$ bits, as can also be checked from the formula: $\frac14\log_2\frac12+\frac12\log_22=\frac14$.
:::
