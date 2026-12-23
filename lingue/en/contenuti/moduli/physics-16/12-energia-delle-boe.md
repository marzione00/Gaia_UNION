---
id: m12
titolo: How much energy the lagoon buoys dissipate
sottotitolo: A Fermi estimate with declared assumptions
tipo: stima
livello: base
minuti: 15
luogo: raro:masso, raro:barcane
concetti: kinetic energy and elastic potential energy; Hooke's law and spring constant; limits of the ideal model (large amplitudes, friction); period and frequency
fonti: Book of the galaxy, chapter “Harmonic oscillations”, sections 5.4 and 5.6; the numbers of the colony are assumptions declared in the text
c-Nb: 400
c-Sb: 0.25
c-kb: 1000*g*Sb
c-Ab: 0.02
c-Eb: 0.5*kb*Ab^2
c-fl: 0.3
c-Pw: 3
c-ncyc: dayH*3600/Pw
c-Eday: Eb*fl*ncyc
c-Etot: Eday*Nb
c-Pmean: Etot/(dayH*3600)
c-sun: 0.25*S*0.5
---
## The question {#domanda}

A settler with a passion for renewable energy, sitting on the large boulder that overlooks the lagoon, watches the hundreds of buoys of the walkways bobbing with the waves and wonders whether it would be worth collecting their energy. Before designing anything, it is best to estimate the order of magnitude: how much energy do the buoys of the lagoon dissipate in one day? An estimate of this kind, made with rough but declared assumptions, is called a Fermi estimate, after the physicist Enrico Fermi, who loved to ask his students questions of this sort.

## The hypotheses {#ipotesi}

1. The walkways rest on about {{Nb}} buoys. The number is arrived at by counting the spans visible from the boulder and multiplying by the buoys of each span; an error of a factor of two does not change the conclusion.
2. Each buoy has a cross-section of about {{Sb|2}} m² and so, as calculated in the first field chapter, an elastic constant $k = \rho g S \approx {{kb|0}}\un{N/m}$ on the planet.
3. With a light sea the waves make the buoys oscillate with a typical amplitude of {{Ab|2}} m, at the rhythm of the waves, with a period of about {{Pw}} s.
4. The water strongly damps the motion: at every cycle the buoy loses about {{fl|1}} of its energy, that is 30%, which the waves give back in the next cycle.
5. The waves are present throughout the planet’s day, of about {{dayH|1}} hours.

## The calculation {#calcolo}

The oscillation energy of a buoy is $\frac12 k A^2 \approx {{Eb|2}}\un{J}$. In one cycle the indicated fraction of it is dissipated, and the cycles in one day are about {{ncyc|0}}. The energy dissipated by a buoy in one day is therefore

$$E_{\text{buoy}} \approx {{Eb|2}}\un{J} \times {{fl|1}} \times {{ncyc|0}} \approx {{Eday|0}}\un{J},$$

and for all the buoys about {{Etot|0}} J, a little more than a megajoule. Spread over the day, it corresponds to an average power of about {{Pmean|0}} W.

## The comparison and the conclusion {#conclusione}

A number makes sense only if it is compared with something. The light of the star that reaches the surface of {{pianeta}}, averaged between day and night and taking clouds roughly into account, is of the order of {{sun|0}} watts for every square metre. A single square metre of solar panel, with an efficiency of 20%, would give on average a few tens of watts: more than all the buoys of the lagoon put together.

The conclusion of the estimate is clear: collecting the energy of the buoys of the walkways is not worth while. The machines that really exploit wave motion work in the open sea, with waves metres high instead of centimetres; since the energy grows with the square of the amplitude, a wave a hundred times higher carries ten thousand times more energy for each buoy. The estimate has also shown where to look: the decisive factor is the amplitude, much more than the number of the buoys.

## Check question {#controllo}

::: esercizio The most sensitive estimate [base]
Which of the assumptions, if it were wrong by a factor of two, would change the result most?
>>> soluzione
The amplitude: the energy is proportional to its square, so twice the amplitude makes the result four times as great. An error of a factor of two on the number of buoys, on the fraction dissipated or on the period of the waves changes the result only by a factor of two.
:::
