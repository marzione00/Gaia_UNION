---
id: m10
titolo: The leak in the dome
sottotitolo: [sottotitolo] A case from the sealed colony, where the time for a decision is worked out with a logarithm
tipo: caso
livello: applica
minuti: 40
luogo: colonia
concetti: exponential equations; half-life; the number e and continuous growth; natural logarithm; semi-logarithmic graphs; growth factor and percentage rate
fonti: [fonti] Matematica di base, course book; NASA, International Space Station, procedures for locating air leaks (public reports 2018–2021); the data of the dome are invented
c-p0: 101.3
c-pout: pPa/1000
c-p1: 100.8
c-tau: -1/ln((p1-pout)/(p0-pout))
c-thalf: tau*ln(2)
c-t90: -tau*ln((90-pout)/(p0-pout))
c-t70: -tau*ln((70-pout)/(p0-pout))
c-t70d: t70/24
c-rate: (p0-pout)/tau
c-tdet: -tau*ln((p0-0.1-pout)/(p0-pout))*60
c-tau2: tau/2
c-t70b: -tau2*ln((70-pout)/(p0-pout))
---
## [tit] The alarm in the night {#allarme}

The colony {{colonia}} lives under sealed domes, because outside the planet’s air has a pressure of just {{pPa|0}} pascals, too little for breathing and even for water to stay liquid at room temperature. Inside the domes the air is kept at the Earth’s pressure, about {{p0|1}} kilopascals. One night the monitoring system of the laboratory dome reports a slight decrease in pressure: in one hour it has fallen from {{p0|1}} to {{p1|1}} kilopascals. The officer on duty, Amira Selassié, has to decide what to do and with what urgency.

The case is built on a real fact: space stations and sealed habitats lose air, sometimes through micro-cracks that are hard to find. On the International Space Station, between 2019 and 2021, the crews searched for months for a small leak, isolating the modules one at a time. The case asks us to answer three questions: how much time is left before the situation becomes dangerous, how soon it could have been noticed, and which strategy to choose.

## The model {#modello}

Through a small hole the air escapes at a rate which, to a first approximation and as long as the difference in pressure is large, is proportional to the difference between the internal and the external pressure. The more air there is inside, the faster it escapes. It is the condition of continuous growth with a negative sign, studied in the third field chapter: the pressure difference $D = p - p_{\text{out}}$ decreases exponentially,

$$D(t) = D_0\, e^{-t/\tau} .$$

The model is a simplification. For larger holes and very high pressure differences the flow depends on the pressure in a different way, and a complete engineering analysis uses the laws of gases escaping from a nozzle. For a small leak and for estimating the urgency, however, the exponential model is adequate, and it has the advantage of depending on a single number, the characteristic time $\tau$, which is obtained from the measurement.

## [tit] The characteristic time from the measurement {#tau}

In one hour the pressure difference has gone from $D_0 = {{p0|1}} - {{pout|2}}$ to $D_1 = {{p1|1}} - {{pout|2}}$ kilopascals. From the exponential law, $D_1/D_0 = e^{-1/\tau}$ with the time in hours, and so

$$\tau = -\frac{1}{\ln(D_1/D_0)} \approx {{tau|0}} \text{ h}.$$

The characteristic time is about eight days. The pressure difference halves every $\tau\ln 2 \approx {{thalf|0}}$ hours. At the beginning the dome loses about {{rate|2}} kilopascals an hour, and the leak slows down as the pressure falls.

## [tit] How much time is left {#tempo}

The colony’s regulations provide for two thresholds. Below 90 kilopascals activities that require physical effort are stopped and the evacuation is prepared; below 70 kilopascals, a value comparable to that of a high mountain on Earth, evacuation is compulsory. The time needed to reach a threshold $p_s$ is found by solving $p_s - p_{\text{out}} = D_0 e^{-t/\tau}$:

$$t = -\tau\,\ln\frac{p_s - p_{\text{out}}}{D_0} .$$

With the numbers of the dome, the first threshold is reached after about {{t90|0}} hours and the second after about {{t70|0}} hours, a little more than {{t70d|1}} days. The situation makes it possible to put off the evacuation and leaves one day before the first restrictions: enough to search for the leak methodically, too little to postpone the search.

::: nota [blocco] The external pressure hardly counts
In the calculations the external pressure, {{pout|2}} kilopascals, changes the results very little, because it is a hundredth of the internal one. On a planet with a denser atmosphere the pressure difference would be smaller and the leak slower: for the same hole, a dome on a planet with half the Earth’s atmosphere would lose air at about half the speed.
:::

## [tit] How soon it could have been noticed {#presto}

The dome’s sensors measure the pressure with a resolution of 0.1 kilopascals, and the pressure oscillates by a few hundredths with the temperature between day and night. A decrease becomes recognisable when it exceeds the resolution. With the characteristic time we have found, the pressure falls by 0.1 kilopascals in about

$$t = -\tau\ln\frac{D_0 - 0.1}{D_0} \approx {{tdet|0}} \text{ minutes}.$$

The monitoring system could therefore have reported the leak after a quarter of an hour; the alarm came after an hour because the monitoring program compares hourly averages, so as not to go off at every oscillation due to temperature. It is a typical compromise in alarm systems: a threshold that is too sensitive gives false alarms, one that is too cautious delays the true ones. The colony can improve it by correcting the measurements for temperature, so as to use shorter averages.

## [tit] Three strategies {#strategie}

**Strategy A: compensate.** More air is let in from the reserve tanks, so as to balance the leak, while the hole is being searched for. With an initial leak of about {{rate|2}} kilopascals an hour, the reserve has to supply air at that rate. It is the quickest choice, but it uses up precious air and does not solve the problem.

**Strategy B: isolate.** The bulkheads between the modules of the dome are closed and we observe in which module the pressure goes on falling. The method works because, once isolated, the module with the leak has a smaller volume and its characteristic time becomes shorter: if the module contains half the volume of the dome, the characteristic time is halved to about {{tau2|0}} hours, and the evacuation threshold in that module is reached in {{t70b|0}} hours. The search becomes faster, but the module with the leak has to be evacuated earlier.

**Strategy C: search for the hole directly.** With ultrasonic detectors, which hear the hiss of the escaping air, or with small quantities of a tracer gas, the leak is sought throughout the dome without closing anything. It is the most effective strategy if the hole is accessible, the least effective if it is hidden behind the panels.

## The decision {#decisione}

Amira chooses a combination. She starts the compensation at once, to keep the pressure above 95 kilopascals while the work goes on; she isolates the dome into two halves to halve the search area; she sends a team with an ultrasonic detector to the half in which the pressure is falling. The leak is found in four hours, in the seal of a window of the geology laboratory, and closed with a sealant.

The case shows the most practical use of logarithms: turning the question “how much time do we have?” into a calculation. The exponential model, with a single parameter measured in one hour, made it possible to estimate the thresholds, the detection time and the effect of isolation. None of these estimates is exact, but all are good enough for taking reasonable decisions quickly.

## Check questions {#controllo}

::: esercizio [blocco] A double leak [medio]
If the leak had been double, that is if in one hour the pressure difference had fallen by twice as much, how would the time needed to reach the evacuation threshold change?
>>> soluzione
A double leak corresponds to a halved characteristic time. Since $t = -\tau\ln((p_s - p_{\text{out}})/D_0)$ is proportional to $\tau$, the time to the threshold is halved too, to about half of {{t70|0}} hours.
:::

::: esercizio [blocco] Why isolating speeds up the search [medio]
Explain why, when the module with the leak is isolated, the pressure in that module falls faster.
>>> soluzione
The flow of air escaping from the hole depends on the pressure difference and not on the volume. If the volume is smaller, the same flow is drawn from a smaller quantity of air, and the pressure falls more rapidly: the characteristic time is proportional to the volume.
:::
