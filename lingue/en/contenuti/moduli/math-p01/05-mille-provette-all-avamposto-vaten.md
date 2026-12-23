---
id: m05
titolo: A thousand test tubes at the Vaten outpost
sottotitolo: A laboratory on the search for one contaminated culture among a thousand with tests on mixtures of drops; the limit of ten tests given by the decision tree, the halving search carried out in sequence, the binary scheme that does all the tests together and the check that finds out when the contaminated test tubes are two
tipo: laboratorio
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: decision tree and lower bound; binary search and order of the cost; binary adder; necessary condition and sufficient condition
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraph “Trovare un numero con poche domande”, and problem AV-P01.04; the test tubes, the test and the times are invented
---
## A contaminated culture {#coltura}

At the Excubitorium Vaten, a little more than a kilometre from the colony {{colonia}}, ten researchers study the organisms that tolerate salt. Adelmo Sabbatini keeps a thousand test tubes in the laboratory, numbered from 1 to 1000, each with a different culture collected along the coast. A routine check has revealed that a fungus has got into one of the test tubes, and Adelmo has to find it before the fungus spreads in the incubator.

The laboratory has a strip test that changes colour in the presence of an enzyme produced by the fungus, even a very dilute one: the strip reacts down to a dilution of one in a thousand. Each test takes twenty minutes. Trying the test tubes one at a time would require, in the worst case, 999 tests: the last can be deduced without trying it. Adelmo invites Cesira Bellincioni’s class to design a faster procedure.

## How many tests are needed at least {#limite}

Taoni proposes mixing drops from many test tubes in a single mixture: if the test of the mixture is negative, all those test tubes are clean; if it is positive, the fungus is among them. Each test answers yes or no, like a question. Before looking for the best procedure, Cesira asks how many tests are needed as a minimum, whatever procedure is used.

Any procedure can be represented by a tree: at each node there is a test, and the two branches correspond to the two answers. If the procedure always ends within $k$ tests, the leaves of the tree are at most $2^k$, and each leaf indicates a single test tube. To distinguish a thousand test tubes at least a thousand leaves are needed, so $2^k\ge1000$. Since $2^9=512$ and $2^{10}=1024$, nine tests are always insufficient, because nine answers distinguish at most 512 situations. At least ten tests are needed. It is a limit on the worst case, which holds for every procedure, however ingenious.

## The search by halves {#meta}

The procedure that reaches the limit divides at each step the remaining test tubes into two groups as equal as possible. Drops from test tubes 1 to 500 are mixed: the test is negative, and the fungus lies between 501 and 1000. Then test tubes 501 to 750 are tried: positive. The class carries out the procedure and notes the answers:

| test | test tubes in the mixture | result | test tubes left |
|---|---|---|---|
| 1 | 1–500 | no | 501–1000 |
| 2 | 501–750 | yes | 501–750 |
| 3 | 501–625 | no | 626–750 |
| 4 | 626–688 | yes | 626–688 |
| 5 | 626–657 | no | 658–688 |
| 6 | 658–673 | no | 674–688 |
| 7 | 674–681 | no | 682–688 |
| 8 | 682–685 | yes | 682–685 |
| 9 | 682–683 | yes | 682–683 |
| 10 | 682 | no | 683 |

After ten tests test tube 683 is left, and a direct test confirms it. The procedure is binary search on an ordered list: at each answer the compatible half is kept. Its cost grows like the logarithm to base 2 of the number of test tubes. For a million test tubes twenty tests would be enough, because $2^{20}=1{,}048{,}576$ exceeds a million; for a billion, thirty.

Taoni notes the price of the halving search: the tests have to be done one after the other, because each depends on the answer of the previous one. Ten twenty-minute tests make more than three hours.

Taoni also compares the average cases. Trying the test tubes one at a time, the contaminated one is found on average after about five hundred tests, if its position is random; the halving search always uses ten, whichever the test tube is. In the luckiest case the one-by-one search wins, because the first test tube tried could be precisely the right one, but with a thousand test tubes the probability of this luck is one in a thousand. Adelmo observes that, in a laboratory, what counts is the guarantee on the worst case: the fungus does not wait.

## All the tests together {#binario}

Nazzareno Pagliarani, who has come from the colony with the class, proposes another scheme, inspired by the circuits he knows. Every number from 1 to 1000 is written in base 2 with ten digits: 683, for example, is $1010101011$, because $683=512+128+32+8+2+1$. Ten mixtures are prepared, one for each digit: mixture number $k$ contains a drop from every test tube that has the digit 1 in position $k$. The ten mixtures are tested together, in twenty minutes.

If there is only one contaminated test tube, a mixture turns out positive exactly when it contains that test tube, that is when the test tube has the digit 1 in that position. The ten answers, read as binary digits, write the number of the test tube. The class tries the scheme with test tube 683, contaminated on purpose with a sample of the fungus: the positive mixtures are those of positions 9, 7, 5, 3, 1 and 0, and the reading gives $1010101011$, that is 683.

The scheme uses ten tests, like the halving search, and reaches the same limit given by the tree. But all the tests are done together, and the answer arrives in twenty minutes instead of three hours. In exchange each mixture contains about five hundred drops, and the fungus is diluted in it about five hundred times: the strip, which reacts down to one in a thousand, still detects it. With ten thousand test tubes the mixtures would contain about five thousand drops, and the dilution would exceed the sensitivity of the test.

## When the test tubes are two {#due}

Adelmo asks what happens if the fungus has got into two test tubes. The class tries it with test tubes 683 and 300, which in base 2 is $0100101100$. A mixture is positive when it contains at least one of the two, that is when at least one of the two has the digit 1 in that position: the answers give $1110101111$, the number 943. Test tube 943 is clean. The scheme, in these conditions, points to the wrong test tube without signalling any error.

Cesira points out that the scheme works under a precise hypothesis, only one contaminated test tube, and that the conclusion has to be checked. The direct test of the test tube indicated is the check: if it is negative, the hypothesis was false and the contaminated test tubes are more than one. With two contaminated test tubes the situations to be distinguished become the pairs, which are $1000\cdot999/2=499{,}500$; the tree then requires at least 19 tests, because $2^{18}=262{,}144$ is not enough and $2^{19}=524{,}288$ is. The halving search can be adapted: when both halves turn out positive, each is searched separately.

## What remains {#bilancio}

Every procedure that uses yes or no answers is described by a tree, and a tree of depth $k$ distinguishes at most $2^k$ cases: for a thousand test tubes at least ten tests are needed. The halving search reaches this limit with tests in sequence, and its cost grows like the logarithm of the number of cases. The binary scheme reaches the same limit with simultaneous tests, under the hypothesis that there is only one contaminated test tube. A direct test of the test tube indicated checks the hypothesis. Adelmo isolates test tube 683 and sterilises the incubator before evening.

## Check questions {#controllo}

::: esercizio How many test tubes for seven tests [medio]
What is the greatest number of test tubes among which the contaminated one can be found, with certainty, using seven tests? And how many tests are needed for a hundred test tubes?
>>> soluzione
Seven tests distinguish at most $2^7=128$ test tubes. For a hundred test tubes seven tests are needed, because $2^6=64<100\le128$.
:::

::: esercizio The mixtures of test tube 37 [medio]
With the ten-mixture binary scheme, into which mixtures does a drop from test tube 37 go?
>>> soluzione
$37=32+4+1$, that is $0000100101$: the test tube goes into the mixtures of positions 5, 2 and 0.
:::

::: esercizio A reading to be deciphered [medio]
The positive mixtures are those of positions 9, 8 and 0. Which test tube is contaminated, if there is only one? How do you check the answer?
>>> soluzione
$512+256+1=769$. Test tube 769 is tried directly: a positive result confirms, a negative one indicates that the contaminated test tubes are more than one.
:::
