---
id: m12
titolo: The phototube of the first expedition
sottotitolo: Data from the notebook kept at the camp of the first expedition, which measured with a phototube and a series of coloured filters the stopping voltage of the electrons extracted by the light of the star, and an analysis that obtains from it Planck’s constant, the work function of the cathode, the threshold frequency and the confirmation that the intensity of the light changes the current while leaving the energy of the electrons unchanged
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: photoelectric effect; energy and momentum of the photon; black-body radiation and Planck's hypothesis
fonti: Book of the galaxy, chapter “Photons and quantised energy”, paragraph “The crisis of classical physics and the birth of quanta”, section “Photoelectric effect: the discrete energy of radiation”; the data of the notebook are invented
c-wm: flux*1361
---
## The notebook {#quaderno}

In the store of the first expedition’s camp, preserved as it was when its occupants moved to {{colonia}}, there is a crate of instruments with a notebook. In its first weeks on the planet the expedition had to find out how much of the star’s ultraviolet reached the ground, in order to choose the filters for the visors, and it measured this with a phototube, a bulb of quartz glass with a metal cathode and an anode. The notebook also contains a series of measurements that have nothing to do with protection, made by a technician who wanted to use the instrument to measure Planck’s constant. Ottavia Carrara has copied out his data.

## The method {#metodo}

The light of the star, which at the edge of the atmosphere brings about {{wm|0}} watts per square metre, passed through a filter that let in only a narrow band, about ten nanometres wide, around a known wavelength. The electrons extracted from the cathode reached the anode and produced a current. The technician made the anode more and more negative, until even the fastest electrons were repelled and the current vanished. The voltage at which the current vanishes, the stopping voltage $V_s$, measures the maximum kinetic energy of the electrons:

$$eV_s = K_{\max} = h\nu - \phi.$$

## The data {#dati}

| Filter (nm) | $\nu$ ($10^{14}$ Hz) | $V_s$ (V) |
|---|---|---|
| 300 | 9.99 | 1.85 |
| 340 | 8.82 | 1.38 |
| 380 | 7.89 | 0.99 |
| 420 | 7.14 | 0.70 |
| 460 | 6.52 | 0.45 |
| 500 | 6.00 | 0.24 |
| 540 | 5.55 | 0.07 |
| 580 | 5.17 | no current |

## The line {#retta}

Ottavia plots the first six voltages against the frequency. The points lie on a straight line with deviations of about a hundredth of a volt. The slope is about $4.03 \times 10^{-15}$ volts per hertz, and multiplied by the elementary charge it gives

$$h \approx 4.03 \times 10^{-15} \times 1.602 \times 10^{-19} \approx 6.45 \times 10^{-34}\ \text{J·s},$$

less than three per cent below the exact value. The line cuts the voltage axis at about $-2.18$ V, and so the work function of the cathode is about 2.18 electronvolts, a typical value for alkali metals such as potassium.

## The threshold {#soglia}

The line meets the frequency axis where $V_s = 0$, that is at the threshold frequency

$$\nu_0 = \frac{\phi}{h} \approx 5.40 \times 10^{14}\ \text{Hz},$$

which corresponds to a wavelength of about 555 nanometres. The last two filters of the notebook confirm it. With the 540-nanometre filter, just above the threshold in frequency, the line predicts a stopping voltage of about six hundredths of a volt, and the technician measured seven. With the 580-nanometre filter, below the threshold, the phototube stayed silent even with the anode positive, and the technician noted that he had left it exposed for an hour without result.

## The intensity {#intensita}

On another page the technician kept the 420-nanometre filter fixed and weakened the light with grey plates that let through known fractions of it. For each plate he measured the current with the anode at zero voltage and the stopping voltage.

| Light transmitted | Current (nA) | $V_s$ (V) |
|---|---|---|
| 100% | 32 | 0.70 |
| 50% | 16 | 0.70 |
| 25% | 8.1 | 0.69 |
| 10% | 3.2 | 0.70 |

The current is proportional to the intensity of the light, while the stopping voltage stays the same to within a hundredth of a volt. Halving the light halves the number of photons, and so of extracted electrons, leaving unchanged the energy of each photon and so the maximum energy of the electrons. It is Einstein’s prediction of 1905, contrary to that of the wave theory.

## The corrections {#correzioni}

The technician noted two cautions. The first concerns the contact between two different metals, the cathode and the anode, which creates a small potential difference between them even with the circuit open. This difference shifts all the stopping voltages by the same amount, and so leaves the slope unchanged, while the intercept in reality measures a combination of the work functions of the two metals. The Planck’s constant obtained from the slope is reliable; the work function is only indicative.

The second concerns the anode itself, which when hit by a little scattered light can emit electrons in its turn and produce a weak reverse current. For this reason the point at which the current vanishes is a little uncertain, and the technician preferred to measure the voltage at which the current stops decreasing.

## The star as a lamp {#sorgente}

Ottavia wonders why the technician used the light of the star, which has a continuous spectrum, instead of a lamp with well-defined lines. The answer is in the notebook: the expedition did not yet have ultraviolet lamps, and the star offered for nothing an intense source over the whole range between 300 and 600 nanometres. The filters chose a narrow band each time, and the width of the band introduced an uncertainty of a few hundredths of an electronvolt in the energy of the photons, comparable to the other errors of the measurement.

The star also offered an unexpected advantage. Over a day its height above the horizon changes, and with it the intensity of the light that passes through the filters. The technician noted that the current with the anode at zero voltage varied by a factor of almost two between morning and noon, while the stopping voltage for each filter stayed the same to within a hundredth of a volt. The planet itself had carried out the check on the intensity that the table of the grey plates would later confirm in a tidier way.

## What the expedition did with it {#spedizione}

The measurement of Planck’s constant remained a curiosity. The protection measurements, on the following pages, showed that daylight contained ultraviolet down to about 200 nanometres, where the carbon dioxide of the air begins to absorb strongly, and the expedition adopted for the visors a filter that cuts out everything below 400 nanometres.

## Summary {#riassunto}

The expedition measured with a phototube the stopping voltage of the electrons extracted by the light of the star filtered at different wavelengths. The voltages grow linearly with the frequency, with slope $h/e$, and give $h \approx 6.45 \times 10^{-34}$ J·s. The intercept indicates a work function of about 2.18 eV and a threshold close to 555 nm, confirmed by the absence of current with the 580 nm filter. When the light is weakened, the current decreases in proportion while the stopping voltage stays unchanged. The contact potential between the metals shifts the intercept without changing the slope.

## Check questions {#controllo}

::: esercizio The energy of the electrons [base]
With the 300 nm filter, what is the maximum kinetic energy of the electrons in joules?
>>> soluzione
$K = eV_s = 1.602 \times 10^{-19} \times 1.85 \approx 3.0 \times 10^{-19}$ J.
:::

::: esercizio The prediction at 360 nm [medio]
Use the line to predict the stopping voltage with a 360 nm filter.
>>> soluzione
$\nu = 8.33 \times 10^{14}$ Hz, and $V_s \approx 4.03 \times 10^{-15} \times 8.33 \times 10^{14} - 2.18 \approx 1.18$ V.
:::

::: esercizio The caesium cathode [medio]
Would a cathode with a work function of 1.9 eV have given a current with the 580 nm filter? And with a 700 nm one?
>>> soluzione
A photon of 580 nm carries $1240/580 \approx 2.14$ eV, more than 1.9 eV: yes, with $V_s \approx 0.24$ V. A photon of 700 nm carries 1.77 eV, too little: no current.
:::

::: esercizio The slope unchanged [avanzato]
If a contact potential of 0.30 V had added the same amount to all the measured voltages, what value of $h$ and what apparent work function would the technician have obtained?
>>> soluzione
The slope does not change, so $h \approx 6.45 \times 10^{-34}$ J·s. The intercept rises by 0.30 V, to $-1.88$ V, and the apparent work function goes down to 1.88 eV.
:::
