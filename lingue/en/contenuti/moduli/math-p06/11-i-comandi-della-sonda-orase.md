---
id: m11
titolo: The commands of the Orase probe
sottotitolo: A dialogue in front of the memory of a recovered probe, whose commands travelled protected by a key agreed on an elliptic curve; the multiples of a point calculated by doublings, how many points a curve has over a finite field, why the search through all the multiples becomes impossible, what the exchange guarantees and what is left without protection
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: elliptic curves over finite fields and cryptography; elliptic curves and group law; power laws and logarithmic scales
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “Corde, tangenti e casi eccezionali”, “Quando il campo è finito, il disegno diventa una tabella” and “Moltiplicare un punto, condividere un segreto”, and problem AV-P06.04; the probe, its command system and the dialogue are invented
---
## The scene {#scena}

The Orase probe was launched from the colony {{colonia}} to study the atmosphere. Many years ago it lost contact and came down by parachute, measuring pressure and temperature as far as the ground, where it recorded 0.17 bar and 30 degrees below zero. A team found it among the dunes and recovered its memory. Sabatino Battiston, the programmer who reconstructs the data of the probes, has discovered that the commands sent from the colony were encrypted with a key agreed on an elliptic curve. Gisella Frassinelli, who attended the lesson at the Topa outpost, joins him in the technical room.

## The dialogue {#dialogo}

**Gisella.** At the outpost we used a curve with nineteen points. Anyone could try all the multiples and discover the secret. Did the probe use a larger curve?

**Sabatino.** Much larger. The calculations are made modulo a prime with seventy-seven decimal digits, and the curve has about as many points. A number like that fills a whole line of the board, and trying its multiples one by one is unthinkable.

**Gisella.** But then calculating $kP$ should be impossible too, if $k$ has seventy digits. You have to add $P$ to itself an enormous number of times.

**Sabatino.** It would be, if we added one step at a time. We use doublings. To calculate $13P$ we calculate $2P$, $4P$ and $8P$, each by doubling the previous one, and then we add $8P$, $4P$ and $P$, because 13 in binary is 1101. For a number with $n$ binary digits about $n$ doublings and at most $n$ additions are enough. A number of seventy-seven decimal digits has about 256 binary digits: a few hundred operations, a fraction of a second for the probe’s processor.

**Gisella.** And doubling works because the addition of points is associative.

**Sabatino.** Yes: without associativity you couldn’t group the sums at will. It is the hardest property of the group law to prove, and it is the one that makes the calculation fast.

**Gisella.** And the point at infinity? A computer cannot store infinity.

**Sabatino.** The probe’s processor worked with the homogeneous coordinates $[X:Y:Z]$ of the projective plane, with $x=X/Z$ and $y=Y/Z$. The point at infinity of the curve is $[0:1:0]$, a triple like the others. There is also an advantage of speed: with homogeneous coordinates the formulas for addition are written without divisions, and divisions modulo a large prime are the slowest operations. The division is made only once, at the end, to return to ordinary coordinates.

**Gisella.** How many points does a curve modulo a prime $p$ have? Ours, modulo 17, had nineteen.

**Sabatino.** For every x-coordinate $x$ between 0 and $p-1$, the value $x^3+ax+b$ is a square modulo $p$ in more or less half of the cases, and then it gives two points; otherwise none. On average one point per x-coordinate, plus the point at infinity: about $p+1$. A theorem of Hasse’s states that the deviation from $p+1$ does not exceed twice the square root of $p$. For $p=17$ the number lies between 10 and 26, and nineteen is inside.

**Gisella.** Then a curve modulo a prime with 256 binary digits has about $2^{256}$ points. Trying them all is out of the question. But isn’t there a cleverer method?

**Sabatino.** There are methods better than trying all the multiples. The best methods known for a well-chosen curve require a number of steps of the order of the square root of the number of points, that is about $2^{128}$. If a computer made a billion billion steps per second, about $2^{60}$, it would need $2^{68}$ seconds, almost ten thousand billion years, about seven hundred times the age of the universe.

**Gisella.** So the exchange is proved secure.

**Sabatino.** No, and that is the point to remember. Nobody has proved that there is no fast method. Security rests on a hypothesis: decades of attempts have not found a method much better than the square root for well-chosen curves. For some particular curves, instead, fast methods do exist, and those curves must be avoided. It is a difference similar to the one between a theorem and an observed law.

**Gisella.** There is one thing that already worried me at the outpost. If an intruder intercepts the messages and gets in between, they could agree on a key with the colony pretending to be the probe, and on another with the probe pretending to be the colony.

**Sabatino.** The exchange by itself does not prevent it. The probe’s public point, $A=aP$, had been stored in the colony’s computer before the launch, and the colony’s in the memory of the probe. Each of the two knew which point to expect from the other, and an intruder with a different point would have been discovered. The mathematics of the group guarantees that the two parties obtain the same point; who the two parties are is guaranteed by an agreement made beforehand.

**Gisella.** And the probe’s secret $a$? What if someone had recovered the probe before us?

**Sabatino.** It is a good question, and it concerns people and machines more than points. The secret was written in a memory that was erased at every start-up after landing. I checked: the memory is empty. The recorded commands remain encrypted, and without the secret we shall never read them. We shall read instead the data on the atmosphere, which travelled unencrypted, because nobody had any reason to hide them.

**Gisella.** One last question. At the outpost the common point was $16P=(10,11)$. How do we pass from a point to a key?

**Sabatino.** We take for example the x-coordinate of the common point, which is a number like any other, and transform it with a fixed function into a sequence of bits of the length required. The two parties obtain the same sequence because they start from the same point. It is a technical step, and the geometry ends earlier: with the addition of chords and tangents, in a set of points that no drawing can represent any more.

## What remains {#bilancio}

On elliptic curves modulo a prime the multiples of a point are calculated with a number of operations proportional to the number of binary digits of the multiplier, thanks to associativity. The number of points is close to $p+1$, within twice the square root of $p$. For curves with about $2^{256}$ points the best methods known for inverting the calculation require about $2^{128}$ steps, and security rests on this experience, which no theorem guarantees. The exchange gives the two parties the same point; the identity of the parties and the keeping of the secrets require different agreements and procedures.

## Check questions {#controllo}

::: esercizio The doublings for 45 [base]
How many doublings and how many additions are needed to calculate $45P$ with the method of doublings?
>>> soluzione
45 in binary is 101101, that is $32+8+4+1$. Five doublings are needed, up to $32P$, and three additions.
:::

::: esercizio Hasse’s theorem [medio]
Between which values must the number of points of an elliptic curve modulo 101 lie, point at infinity included?
>>> soluzione
$p+1=102$ and $2\sqrt{101}\approx20.1$: the number lies between 82 and 122.
:::

::: esercizio The time of a search [medio]
A curve has about $2^{80}$ points. With a method that requires a number of steps of the order of the square root of the number of points, and a computer that makes $2^{30}$ steps per second, how long would it take? Is it a curve suitable for the probe?
>>> soluzione
About $2^{40}$ steps are needed, that is $2^{10}=1024$ seconds, about seventeen minutes. The curve is too small.
:::
