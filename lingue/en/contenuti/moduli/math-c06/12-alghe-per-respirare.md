---
id: m12
titolo: How many days to fill the tanks
sottotitolo: [sottotitolo] A Fermi estimate that uses logarithms to count doublings
tipo: stima
livello: base
minuti: 20
luogo: raro:barcane, minore:grotta
concetti: doubling time; definition of logarithm; change of base; additive growth and multiplicative growth; limits of exponential growth and logistic model
fonti: [fonti] NASA, Human Integration Design Handbook (2014), average oxygen consumption of an astronaut; average data on the productivity of cultures of microalgae in open ponds, order of magnitude from manuals of algal biotechnology; the numbers of the colony are stated assumptions
c-col: 120
c-o2: 0.84
c-prod: 28
c-sup: o2*1000/prod
c-atot: col*sup
c-dens: 300
c-mtot: atot*dens/1000
c-m0: 0.001
c-ratio: mtot/m0
c-n: log2(ratio)
c-t2: 2.64
c-days: n*t2
c-n10: log10(ratio)
c-dd: t2*4
c-lo: days-dd
c-hi: days+dd
c-t4: 4
c-days4: n*t4
---
## [tit] The question {#domanda}

Sitting on the crest of a dune from which the domes of the colony can be seen, a young colonist asks himself a practical question. The colony wants to produce part of its own oxygen with the algae of the greenhouses. If a ship brought from the Earth a single test tube of algae, one gram, how many days would be needed to have tanks full enough to supply oxygen to everyone? Nobody knows the exact numbers; a Fermi estimate, with stated and rounded assumptions, is enough to understand whether we are talking of weeks or of years.

## [tit] The assumptions {#ipotesi}

1. The colony has about {{col}} inhabitants.
2. A person consumes about {{o2|2}} kg of oxygen a day: it is the average value used by NASA for astronauts.
3. A well-lit tank of algae produces about {{prod}} grams of oxygen a day per square metre. The light of the star on the planet is plentiful, but algae make rather inefficient use of intense light; the value is a reasonable order of magnitude for well-tended cultures.
4. A tank in full production contains about {{dens}} grams of algae per square metre.
5. As long as there are space and nutrients, the algae double their mass every {{t2|2}} days, the value measured in the colony’s greenhouses.

## [tit] The calculation {#calcolo}

Each inhabitant needs ${{o2|2}}\un{kg} \div {{prod}}\un{g/m^2}$ a day, that is about {{sup|0}} square metres of tanks. For the whole colony about {{atot|0}} square metres are needed, which when running at full capacity contain about {{mtot|0}} kilograms of algae.

From the test tube of one gram we have to reach about {{mtot|0}} kilograms, that is a factor of about {{ratio}}. How many doublings are needed? The number of doublings is the logarithm to base 2 of the factor:

$$n = \log_2 {{ratio}} = \frac{\log_{10} {{ratio}}}{\log_{10} 2} \approx {{n|1}} .$$

The calculation can also be done in one’s head, with the trick of doublings seen in the first chapter: ten doublings multiply by about a thousand, twenty by about a million, thirty by about a billion. A factor just above a million therefore requires about twenty doublings. With one doubling every {{t2|2}} days, we need about

$${{n|1}} \times {{t2|2}} \approx {{days|0}} \text{ days}.$$

## [tit] How well the estimate withstands errors {#errori}

Every assumption in the list may be wrong. The oxygen consumption of a colonist working outdoors in a suit may exceed that of an astronaut in an orbiting station; the output of the tanks depends on the temperature and on the care with which they are stirred; the colony may grow. It is worth asking how much the result would change if one of the assumptions were wrong by a factor of two.

The answer is surprising for anyone who sees it for the first time. The factor to be covered is the product of all the assumptions: inhabitants, consumption, density of the algae, inverse of the output. An error of a factor of two in any one of them doubles or halves the final factor, and the logarithm to base 2 turns this doubling into one unit more or less: a single doubling time, about {{t2|2}} days. Even in the worst case, with all four assumptions wrong by a factor of two in the same direction, the final factor would change sixteenfold and the time by four doublings, about {{dd|0}} days. The estimate would still lie between about {{lo|0}} and {{hi|0}} days.

This robustness is the reason why logarithms lend themselves so well to Fermi estimates. Errors in the assumptions multiply, and the logarithm converts them into errors that add up and stay small compared with the result. A different assumption, however, has a much greater weight: the doubling time. The number of doublings stays the same, but the length of each one multiplies the whole result. If the algae doubled every {{t4}} days, the wait would rise to about {{days4|0}} days. Before trusting the estimate it is therefore best to measure with care precisely the doubling time, and to accept a greater uncertainty in the other numbers.

## [tit] What the estimate says {#conclusione}

The answer is almost two months. The number is striking for two reasons. The first is that a factor of a million, which seems enormous, is covered in a modest time because the growth is exponential: the logarithm of a large number is a small number. The second is that the time depends very little on the starting quantity. If the ship brought ten grams instead of one, the factor would be reduced by ten, that is by $\log_2 10 \approx 3.3$ doublings, and less than nine days would be saved. If it brought one kilogram, ten doublings would be saved, less than a month.

The estimate also has an obvious limit: exponential growth has been assumed for the whole time. In the last weeks the algae would have to be moved into larger and larger tanks, and every transfer slows the growth; near full capacity limited resources slow the pace, as the module on the register of the abandoned greenhouse shows. The real time will therefore be longer, perhaps double. The order of magnitude, weeks rather than years, remains valid.

## [tit] Check question {#controllo}

::: esercizio [blocco] The larger test tube [base]
By how many days would the wait be shortened if the ship brought a hundred grams of algae instead of one?
>>> soluzione
The factor to be covered is reduced a hundredfold, that is by $\log_2 100 \approx 6.6$ doublings. With one doubling every {{t2|2}} days about seventeen and a half days are saved.
:::

::: esercizio [blocco] The assumption that weighs most [base]
One colleague proposes redoing the estimate with double the oxygen consumption. Another proposes measuring the doubling time better, as it might be {{t4}} days instead of {{t2|2}}. Which of the two revisions changes the result more?
>>> soluzione
Double the consumption adds just one doubling, about {{t2|2}} days. A doubling time of {{t4}} days multiplies the length of all the {{n|0}} or so doublings and takes the wait to about {{days4|0}} days, so the second revision weighs much more.
:::
