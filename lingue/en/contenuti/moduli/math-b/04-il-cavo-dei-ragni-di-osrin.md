---
id: m04
titolo: The cable of the Osrin spiders
sottotitolo: A cable more than a kilometre long breaks somewhere between the colony and the sensors laid on the radiating channels of the spiders of Osrin; looking for the fault by checking halfway, and then halfway through the half, becomes the image of bisection, with its counted steps, its guaranteed error and its limits
tipo: analogia
livello: base
minuti: 30
luogo: raro:ragni
concetti: bisection method; interval containing the root; number of steps needed; continuity as a hypothesis; sign computed with rounded values; comparison between methods
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraph “Bisection: an interval that certifies the answer”, and worked exercise B.05
---
## The spiders and their sensors {#ragni}

The Aranei Osrin are three webs of dark channels, up to 23 m wide, which branch out from a central point. In spring the light of the star passes through a clear slab of carbon dioxide ice and warms the ground below; the ice evaporates from underneath, and the gas, compressed under the slab, breaks it and escapes in jets loaded with dark dust. Baldassarre Spadoni, the researcher who studies the alteration of bare rocks, has laid some sensors on the channels to observe the jets, connected to the colony {{colonia}} by a cable 1600 m long, stretched out on the ground.

One morning the sensors fall silent. The cable has broken somewhere, perhaps because of the frost, perhaps because of a fallen stone. Nerina Orlandini accompanies the class with the technicians, because the way in which they will look for the fault is the best image of a method that the class has just studied.

## Halving the cable {#dimezzare}

The technician does not walk along the cable metre by metre. He goes halfway, 800 m from the colony, opens the sheath at a point intended for inspections and checks whether the signal that starts from the colony gets that far. It does: the fault lies in the second half, between 800 and 1600 m. He then goes to 1200 m and repeats the check. The signal is missing, and so the fault lies between 800 and 1200 m. Then to 1000 m: it arrives, and the fault lies between 1000 and 1200 m. At every check the suspect stretch is halved.

Iacopo Testoni recognises bisection at once. The cable is the interval; the point at which the signal stops passing is the root; checking the signal at a point is calculating the sign of the function at the midpoint; the half kept is the one in which the signal is there at one end and missing at the other, like the half at whose ends the signs are opposite.

## How many checks {#controlli}

The technician knows in advance how many checks he will need. To repair the cable he must know where to cut the sheath with an error of one metre. After $n$ checks the suspect stretch is $\tfrac{1600}{2^n}$ metres long. We need $\tfrac{1600}{2^n}\le2$, because, digging at the midpoint of the last stretch, the error is at most half its length; so $2^n\ge800$. Since $2^9=512$ and $2^{10}=1024$, ten checks are enough. Walking along the cable metre by metre would require up to 1600 of them.

Iacopo notices the reason for the speed: every check halves the uncertainty, and ten halvings divide by more than a thousand. To get to the tenth of a metre three more checks would be enough.

## The technician’s walk {#cammino}

Quirino Lazzarini, who accompanies the technicians, points out a cost that the count of the checks neglects: for every check it is necessary to reach the point at which to open the sheath. From the colony the technician walks 800 m to the first point, then 400 m to the second, then 200 m, and every move is half of the one before. The sum of the moves stays below 1600 m, the length of the cable. A technician who walked along the cable from the beginning checking every 100 m would walk, in the worst case, the same distance, would make sixteen checks and would know only in which stretch of 100 m to look.

For the walk, then, bisection is worth as much as the search in a row. The advantage lies entirely in the number of checks, which here are the slow part, because each time the sheath must be opened and closed again tight against dust. In the search for a root moving from one point of the interval to another is free, and every evaluation of the function costs more or less the same everywhere. The analogy therefore shows that the advantage of bisection depends on which operation is expensive.

## What the analogy teaches {#lezioni}

The cable makes three properties of bisection concrete. The first: for the method it is enough to know whether the signal passes or not, without measuring its strength, just as for bisection the sign of the function is enough. The second: after every check the technician knows with certainty in which stretch the fault lies, and how long that stretch is; bisection always carries with it an interval that contains the root and its maximum error. The third: the number of checks is decided from the precision required, before beginning.

## Where the analogy gives way {#limiti}

Iacopo asks what would happen if the cable were broken at two points. The check at 800 m would say only whether the signal gets that far, and the method would lead to the first fault starting from the colony. Bisection too, with several roots in the interval, finds one of them, without saying which or how many there are: uniqueness must be established separately.

The second limit concerns uncertain checks. An oxidised connector may let the signal through intermittently, and a check made at the wrong moment would indicate the wrong half. From that moment on the technician would look carefully, and uselessly, in a stretch without a fault. It is what happens to bisection when the sign of $f$ near the root is calculated with too few digits.

The third limit concerns continuity. At 600 m the cable passes through a junction box that, for safety, is opened during the particle storms of the star. With the box open, the signal stops at 600 m even if the cable is intact, and produces a jump, similar to the discontinuity of $\tfrac1x$, which produces a change of sign without there being a zero. Before searching, the technician checks that the box is closed, just as before applying the intermediate zero theorem we check that the function is continuous.

The last limit concerns speed. There are instruments that send a pulse into the cable and measure the time after which the echo reflected by the fault comes back: from the speed of the pulse the distance is obtained directly, with a single check. They are faster because they use one more piece of information, the time of the echo, just as numerical methods that use the slope of the function are faster than bisection. In exchange they require a more delicate instrument, and their answer must be verified.

## What remains {#bilancio}

Looking for a fault by checking halfway along the suspect stretch is bisection: only a yes-or-no type of information is used, the stretch is halved at every check and the number of checks is decided from the precision required. The analogy also shows the limits of the method: with several faults it finds one, an uncertain check leads astray, a discontinuity feigns a fault that is not there, and one more piece of information allows faster methods. The technician finds the fault at 1143 m, where a stone has crushed the cable, and repairs it before evening.

## Check questions {#controllo}

::: esercizio A longer cable [base]
How many checks are needed to locate a fault to within one metre on a cable of 5000 m, digging at the midpoint of the last stretch?
>>> soluzione
We need $5000/2^n\le2$, that is, $2^n\ge2500$. Since $2^{11}=2048$ and $2^{12}=4096$, 12 checks are enough.
:::

::: esercizio The three halves [base]
Starting from $[0;1600]$, the signal arrives at 800 m, is missing at 1200 m and arrives at 1000 m. In which stretch does the fault lie, and how long is it?
>>> soluzione
Between 1000 and 1200 m, a stretch 200 m long. The midpoint, 1100 m, is at most 100 m away from the fault.
:::

::: esercizio The wrong check [base]
If the check at 1200 m had been wrong, and the signal had seemed to arrive, where would the technician have looked? How would he have realised it?
>>> soluzione
He would have kept the stretch between 1200 and 1600 m, which does not contain the fault. All the later checks would have found the signal absent, and the stretch would have narrowed towards 1200 m; digging there he would have found the cable intact, and repeating the check at 1200 m he would have realised the error.
:::
