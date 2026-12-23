---
id: m05
titolo: The vibrating screen of the Tenmar mine
sottotitolo: A laboratory on the frequencies of a machine, recorded with an accelerometer at different sampling rates; the peaks that appear in the transform, the frequencies in disguise when we sample too rarely, the rule of half the sampling frequency, a stroboscopic light that stops a wheel and the resolution fixed by the duration of the recording
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:miniera
concetti: sampling and aliasing; discrete Fourier transform; fast Fourier transform; translations, phases and filters
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Quattro campioni, quattro frequenze”, “Raddoppiare il problema dividendolo in due”, “Misure regolari e frequenze indistinguibili” and “Dal blocco di dati a un segnale continuo”; the screen, the wheel and the measurements are invented
---
## A machine that vibrates {#vaglio}

In the Tenmar mine three people extract silicates for the glass and for the semiconductors of the colony {{colonia}}, and a rover takes the load to the base, seven hundred metres away. Before being transported the ore passes over a vibrating screen, a steel mesh shaken by a motor with an eccentric counterweight, which separates the fine grains from the coarse ones. Nevio Bortolotti, who is in charge of the mine, has mounted an accelerometer on the frame of the screen to monitor its vibrations, and asks Gelsomina Rapisarda’s class to help him read the data. Arduino Tamburrini brings a recorder that can sample the signal at different rates.

## The materials and the method {#metodo}

The motor of the screen turns at 24 revolutions per second, and the counterweight shakes the frame at the same frequency, 24 cycles per second. A small imbalance of the mesh also produces an oscillation at 48 cycles per second, and the bearings of the shaft give off a weak vibration at about 130 cycles per second. The class records one second of signal at three sampling rates: 1000, 200 and 50 samples per second. For every recording Arduino calculates the discrete Fourier transform with the fast algorithm, and the class reads the frequencies of the peaks. With one second of recording the coefficients correspond to frequencies one cycle per second apart.

## The measurements {#misure}

The class gives the peaks observed, between zero and half the sampling frequency, in the following table.

| samples per second | peaks observed, in cycles per second |
|---|---|
| 1000 | 24, 48, 130 |
| 200 | 24, 48, 70 |
| 50 | 24, 2, 20 |

With 1000 samples per second the three expected vibrations appear. With 200 samples per second the peak at 130 has vanished and a peak at 70 has appeared. With 50 samples per second we see 24, 2 and 20 cycles per second, and neither of the two new peaks corresponds to anything physical in the screen. Olindo Ceccarelli asks whether the recorder is faulty.

## Frequencies in disguise {#aliasing}

Gelsomina explains that the recorder works. An oscillation of frequency $f$ sampled at the instants $j/f_s$ gives the values $e^{2\pi ifj/f_s}$, and replacing $f$ by $f+mf_s$, with $m$ an integer, every sample is multiplied by $e^{2\pi imj}=1$: the samples stay identical. For a real signal, moreover, the frequencies $f$ and $-f$ give the same sequence of values. So every frequency is seen as the frequency between $0$ and $f_s/2$ that corresponds to it apart from multiples of $f_s$ and a change of sign. The phenomenon is called aliasing.

With 200 samples per second, the vibration at 130 is equivalent to $130-200=-70$, that is to 70 cycles per second. With 50 samples per second, the vibration at 48 is equivalent to $48-50=-2$, that is to 2 cycles per second, and the one at 130 is equivalent to $130-150=-20$, that is to 20. Only the vibration at 24, below half of 50, is seen correctly in all three recordings. The class obtains the rule: a frequency is represented faithfully only if it is less than half of the sampling frequency.

Nevio asks how the deception can be avoided when it is not known in advance which frequencies are present. Arduino shows the filter that stands in front of the recorder: a circuit that attenuates the vibrations above a certain frequency before sampling. With the filter inserted and set below 100 cycles per second, the recording at 200 samples shows only the peaks at 24 and at 48: the vibration of the bearings is lost, but at least it does not appear in disguise. To monitor the bearings a higher sampling frequency is needed, above 260 samples per second, with a suitable filter.

## A wheel that seems still {#stroboscopio}

Arduino proposes a second experiment, which makes aliasing visible to the naked eye. On the shaft of the screen there is a wheel with six spokes; at 24 revolutions per second a spoke passes through the same position 144 times a second. The class switches off the lights in the shed and lights the wheel with a stroboscopic lamp, which emits very short flashes at an adjustable frequency. With 144 flashes per second the wheel seems still, because at every flash a spoke takes the position of the previous one. With 72 flashes per second it still seems still, because between one flash and the next exactly two spokes pass. With 145 flashes per second the wheel seems to turn slowly backwards: between one flash and the next the spokes advance a little less than the distance between two spokes, and the eye interprets the movement as a retreat.

Gelsomina links the experiment to the formula. The apparent frequency is $144-145=-1$ spoke passage per second, that is the wheel seems to turn backwards at a sixth of a revolution per second. It is the same effect as that of the wagon wheels that seem to turn the wrong way in films, shot with a fixed number of frames per second.

## The resolution of frequencies {#risoluzione}

In the last trial Nevio asks to distinguish the vibration of the motor, at 24 cycles per second, from that of a second motor installed beside it, which turns at 24.5 revolutions per second. With one second of recording the coefficients are one cycle per second apart, and the two motors end up in the same widened peak. With four seconds of recording the coefficients are a quarter of a cycle per second apart, and the two peaks separate. Olindo observes that the sampling frequency fixes the highest frequency that can be seen, while the duration of the recording fixes the smallest distance between two frequencies that can be distinguished.

Gelsomina adds a warning. If the recorded block does not contain a whole number of oscillations, the transform treats it as a period that repeats with a jump between the end and the beginning, and the energy of a single frequency is scattered over many neighbouring coefficients. The motor at 24.5 revolutions, in one second of recording, makes 24 and a half turns, and its peak is smeared between the coefficients of 24 and 25.

## What remains {#bilancio}

The laboratory shows the two quantities that govern a recording. The sampling frequency decides which frequencies are seen correctly: only those below half of it, while the others appear in disguise, unless a filter eliminates them first. The duration decides how close two distinguishable frequencies can be. The stroboscopic lamp makes visible the same phenomenon that the transform reveals in the numbers.

## Check questions {#controllo}

::: esercizio The disguise of 90 cycles [base]
With 100 samples per second, at what frequency between 0 and 50 does a vibration at 90 cycles per second appear?
>>> soluzione
$90-100=-10$, so at 10 cycles per second.
:::

::: esercizio The minimum sampling frequency [base]
What sampling frequency is needed, at least, to see correctly a vibration at 130 cycles per second?
>>> soluzione
A sampling frequency greater than $2\cdot130=260$ samples per second is needed.
:::

::: esercizio The wheel at 140 flashes [medio]
The six-spoked wheel turns at 24 revolutions per second, lit by 140 flashes per second. How does it seem to move?
>>> soluzione
The spokes pass 144 times a second, and the apparent frequency is $144-140=4$ passages per second forwards: the wheel seems to turn slowly in the right direction, at $4/6$ of a revolution per second.
:::
