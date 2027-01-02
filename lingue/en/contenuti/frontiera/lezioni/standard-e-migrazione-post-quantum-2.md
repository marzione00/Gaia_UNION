---
unit: standard-e-migrazione-post-quantum-2
titolo: Security levels and cost of the attacks
sottotitolo: How to measure a protection that nobody has ever broken, against ordinary and quantum machines
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Comparison between different ciphers
ML-KEM exists in three sizes, $512$, $768$ and $1024$. AES in three, $128$, $192$ and $256$. RSA has one of $2048$, which is worth as much as AES with $112$. The numbers measure different things: unknowns, bits of key, digits of a product. An administrator must choose one for each system, and must justify it. With which yardstick are they compared?
:::

A single quantity is needed: the **work** of the best attack known. And since there are two kinds of machines, two computations are needed, of which the second hides a surprise. A quantum machine that must finish in useful time loses most of its advantage.

## The idea in words {#idea}

::: idea Safes classified by comparison
Safes are sold with a resistance class. No manufacturer writes "inviolable": they write that an expert thief, with tools of a certain type, would take at least a certain time. The class is assigned by comparing the new safe with a **reference** one, which everybody knows and which generations of burglars have tried to open. If the best attack costs at least as much as the one on the reference, the two are in the same class.
:::

In cryptography the references are AES and the hash functions. They have decades of failed attacks behind them, and against them only brute force is left.

The analogy has two limits.

- Safes are tested by really opening them. Here nobody has ever completed the attack: the cost is computed on small specimens and the curve is extended.
- A safe ages by itself, slowly. A cipher can lose its class in an afternoon, if someone finds an idea.

## The guided experiment {#esperimento}

For three security categories the laboratory shows the work of an ordinary attack on AES, that of a quantum attack on the same AES, and the ordinary one against the corresponding size of ML-KEM. The first slider tells how many gates the quantum machine can perform **in a row**, before the deadline.

::: previsione Duration of a quantum attack on AES-128
With $2^{64}$ gates in a row per machine, a quantum attack on AES-128 requires $2^{93}$ gates in all, against the $2^{143}$ of an ordinary one. It looks like a collapse. If a gate lasts a microsecond, how long must each machine work?
( ) About a month.
( ) About ten years.
( ) About a thousand years.
(x) About six hundred thousand years.
>>> esito
$2^{64}$ microseconds are $585\,000$ years, and $2^{29}$ machines are needed, half a billion. Whoever wants to finish in ten years has room for $2^{48}$ gates in a row, and the count of the machines rises to $2^{61}$.
:::

::: laboratorio migrazione
{"vista":"livelli","scelte":[{"nome":"one-microsecond gates","profondita":64,"nanosecondi":1000},{"nome":"one-nanosecond gates","profondita":58,"nanosecondi":1}]}
---
Lower the gates in a row until each machine works about ten years. How many machines are needed? What happens to the yellow bar of category $1$ when the gates in a row exceed $2^{78}$? Finally compare the grey bars with the blue ones.
:::

Beyond $2^{78}$ gates in a row a single machine is enough to finish the search, and more time no longer lowers the cost. The grey bars slightly exceed the blue ones: ML-KEM was sized for this.

## The formalism {#formalismo}

::: definizione Bits of security
A system has $\lambda$ **bits of security** against a type of machine if the best known attack requires about $2^\lambda$ elementary operations of that machine.
:::

The definition contains the word "known": a number of bits is a photograph, with a date.

For an ordinary attack the work is divided among many machines without losses, and counting the operations is enough. For quantum search a [different rule](unit:algoritmo-di-grover-4) holds: $p$ machines speed up by $\sqrt p$ only. Whoever is in a hurry pays more. NIST takes this into account with a limit on the depth.

::: definizione Maximum depth
The **maximum depth** $D$ is the number of gates that a quantum machine can perform one after the other before the deadline. NIST considers three values: $2^{40}$, about a year of work of the machines imagined today; $2^{64}$, what an ordinary computer performs in a row in a decade; $2^{96}$, the extreme limit of atoms exchanging signals at the speed of light for a millennium.
:::

::: legge Cost of a search with a deadline
If the whole search on a single machine would require $G$ gates and depth $D_0$, with a maximum depth $D<D_0$ the total work becomes

$$\frac{G\,D_0}D.$$

The product of work and duration stays constant.
:::

::: lettura Work and depth for AES-128
{"w":424,"h":246,"items":[{"t":"line","p":[64,196,408,196],"c":"muted","w":1.4},{"t":"line","p":[64,196,64,22],"c":"muted","w":1.4},{"t":"line","p":[64.0,48.4,404.0,48.4],"c":"force","w":2.6,"parte":"o"},{"t":"poly","pts":[[64.0,76.9],[299.6,163.1],[404.0,163.1]],"c":"accent","w":3,"parte":"g"},{"t":"circle","p":[299.6,163.1,6],"c":"accent","parte":"u"},{"t":"line","p":[112.6,192,112.6,200],"c":"muted","w":1.4},{"t":"text","p":[112.6,215],"s":"2⁴⁰","size":15,"c":"muted"},{"t":"line","p":[229.1,192,229.1,200],"c":"muted","w":1.4},{"t":"text","p":[229.1,215],"s":"2⁶⁴","size":15,"c":"muted"},{"t":"line","p":[384.6,192,384.6,200],"c":"muted","w":1.4},{"t":"text","p":[384.6,215],"s":"2⁹⁶","size":15,"c":"muted"},{"t":"text","p":[56,165.4],"s":"2⁸⁰","size":15,"c":"muted","a":"end"},{"t":"text","p":[56,112.1],"s":"2¹¹⁰","size":15,"c":"muted","a":"end"},{"t":"text","p":[56,53.4],"s":"2¹⁴³","size":15,"c":"muted","a":"end"},{"t":"text","p":[400,39.4],"s":"ordinary attack","size":15,"c":"force","a":"end","parte":"o"},{"t":"text","p":[168,96],"s":"Grover search","size":15,"c":"accent","a":"start","parte":"g"},{"t":"text","p":[404,236],"s":"gates in a row","size":14,"c":"muted","a":"end"},{"t":"text","p":[70,18],"s":"gates in all","size":14,"c":"muted","a":"start"}]}
---
$$\parte{o}{2^{143}}\qquad\text{against}\qquad\parte{g}{\frac{2^{157}}D},\quad\parte{u}{D\le2^{78}}$$

[o] $2^{143}$ : gates of an ordinary attack, however it is divided among the machines
[g] $2^{157}/D$ : gates of an attack with Grover: it falls only if every machine can work longer
[u] $2^{78}$ : from here on one machine finishes by itself
:::

::: definizione NIST security categories
A system belongs to a **category** if every known attack costs at least as much as the one on the corresponding reference, both for ordinary machines and for quantum ones.

| Category | Reference | Ordinary gates | Quantum gates | Systems |
|---|---|---|---|---|
| 1 | AES-128 | $2^{143}$ | $2^{157}/D$ | ML-KEM-512, SLH-DSA-128 |
| 2 | SHA-256 | $2^{146}$ |  | ML-DSA-44 |
| 3 | AES-192 | $2^{207}$ | $2^{221}/D$ | ML-KEM-768, ML-DSA-65 |
| 5 | AES-256 | $2^{272}$ | $2^{285}/D$ | ML-KEM-1024, ML-DSA-87 |
:::

The quantum numbers are those of an analysis of $2020$; the original NIST call, of $2016$, gave higher ones, $2^{170}$, $2^{233}$ and $2^{298}$. Here the ones most favourable to the attacker are used. The second category has as reference the search for two messages with the same hash, for which quantum machines offer no known practical advantage.

**The computation for lattices.** Attacks on ML-KEM look for a [short vector](unit:crittografia-su-reticoli-1) in a lattice with hundreds of dimensions. Its designers estimate $2^{151}$, $2^{215}$ and $2^{287}$ ordinary gates for the three sizes, and a modest quantum gain. They are estimates: the authors themselves indicate an uncertainty of a few tens of bits, up and down, and this is why the prudent choice is to go up by one category.

::: metodo Choice of a level
1. Establish for how many years the protection must hold.
2. For secret-key ciphers AES-128 is enough; AES-256 costs little more, and ends every discussion.
3. For young systems, like the lattice ones, one chooses a category more than necessary: usually $3$, and $5$ for State secrets.
4. All the links of the chain must have a similar category: what counts is the weakest one's.
:::

::: approfondimento Cost of a quantum gate
Counting ordinary and quantum gates in the same way is a gift to the attacker. An ordinary processor performs billions of gates per second for each of its units, at a tiny expense of energy for each. A Toffoli gate protected by a [correcting code](unit:correzione-degli-errori-4) occupies thousands of qubits for a few microseconds, inside a plant that cools and watches over them. The gap is many orders of magnitude, and translates into tens of bits that the tables leave out. The silence is deliberate: if one day quantum gates became cheap, the levels would remain valid.
:::

## The proofs {#dimostrazione}

**The constant product.** A search among $N$ keys lasts $T_0=\tfrac\pi4\sqrt N$ rounds. Divide the keys among $p$ machines: each searches among $\tfrac Np$ keys and takes $T=\tfrac{T_0}{\sqrt p}$ rounds. To respect a deadline of $T$ rounds one therefore needs $p=\bigl(\tfrac{T_0}T\bigr)^2$ machines, and the rounds in all are $pT=\tfrac{T_0^2}T$. If a round costs $g$ gates and has depth $d$, then $G=gT_0$, $D_0=dT_0$, $D=dT$, and the total work is

$$g\,\frac{T_0^2}T=\frac{(gT_0)(dT_0)}{dT}=\frac{G\,D_0}D.\qquad\square$$

**Dividing is the best.** The [optimality theorem](unit:algoritmo-di-grover-4) says that a machine with $T$ rounds has a probability of success at most proportional to $\tfrac{T^2}N$. With $p$ machines the probability is at most $p$ times as much: to get near one, $pT^2\approx N$ is needed, whatever collaboration one imagines. $\square$

## Worked examples {#esempi}

::: esempio AES-128 with a ten-year deadline
One-microsecond gates, ten years of time. How many quantum machines are needed, and how many gates in all?

**The depth.** Ten years are $3.16\cdot10^{14}$ microseconds: $D=2^{48.2}$.

**The work.** $2^{157-48.2}=2^{108.8}$ gates.

**The machines.** $2^{157-2\cdot48.16}=2^{60.7}$, about $1.8$ billion billion, each with thousands of logical qubits.
:::

::: esempio Same deadline with gates a thousand times faster
If a gate lasted a nanosecond, how would the computation change?

**The depth.** A thousand times more, about $2^{10}$: $D=2^{58.1}$.

**The machines.** $2^{157-2\cdot58.13}=2^{40.7}$: almost two thousand billion. The speed enters squared, and the number stays out of reach.
:::

::: esempio Security of the weakest link
A service uses ML-KEM-1024 to exchange the key, AES-128 to encrypt and signs with $256$-bit ECDSA. What is its level?

**Against ordinary machines.** $128$ bits, for AES and for the signature: the category $5$ of the exchange is wasted.

**Against quantum ones.** Confidentiality has category $1$. Authenticity falls to [Shor](unit:algoritmo-di-shor-4), from when the machine exists.
:::

```python Machines and gates for every deadline
from math import log2

ANNO = 365.25 * 86400
references = (("AES-128", 143, 157), ("AES-192", 207, 221), ("AES-256", 272, 285))

def attack(product, D):
    """Gates in all and machines, in powers of two, for a depth 2^D."""
    D = min(D, product / 2)                       # beyond this, one machine finishes by itself
    return product - D, product - 2 * D

for gate_name, gate in (("1 us", 1e-6), ("1 ns", 1e-9)):
    print(f"a gate lasts {gate_name}")
    for years in (1, 10, 100):
        D = log2(years * ANNO / gate)
        row = []
        for name, ordinary, product in references:
            gates, machines = attack(product, D)
            row.append(f"{name}: 2^{gates:.0f} gates, 2^{machines:.0f} machines")
        print(f"  {years:3} years   " + "    ".join(row))
>>> uscita
a gate lasts 1 us
    1 years   AES-128: 2^112 gates, 2^67 machines    AES-192: 2^176 gates, 2^131 machines    AES-256: 2^240 gates, 2^195 machines
   10 years   AES-128: 2^109 gates, 2^61 machines    AES-192: 2^173 gates, 2^125 machines    AES-256: 2^237 gates, 2^189 machines
  100 years   AES-128: 2^106 gates, 2^54 machines    AES-192: 2^170 gates, 2^118 machines    AES-256: 2^234 gates, 2^182 machines
a gate lasts 1 ns
    1 years   AES-128: 2^102 gates, 2^47 machines    AES-192: 2^166 gates, 2^111 machines    AES-256: 2^230 gates, 2^175 machines
   10 years   AES-128: 2^99 gates, 2^41 machines    AES-192: 2^163 gates, 2^105 machines    AES-256: 2^227 gates, 2^169 machines
  100 years   AES-128: 2^96 gates, 2^34 machines    AES-192: 2^160 gates, 2^98 machines    AES-256: 2^224 gates, 2^162 machines
```

Every tenfold increase of the time removes a factor of a hundred from the count of the machines. Even with a century and one-nanosecond gates tens of billions of them are left, for the shortest key.

## Common mistakes {#errori}

::: errore Halving of the bits
"With Grover AES-128 is worth $64$ bits." The halving counts the rounds of a single machine without a deadline: $2^{64}$ rounds in a row, each of thousands of gates. Nobody can wait for them, and dividing them costs.
:::

::: errore Bits added across different links
Encrypting with a $128$-bit system a key protected by another of $192$ leaves $128$. Protections in a row are worth the weakest one, and the level of the strongest system only serves to use up battery.
:::

::: errore Precision to the unit
Saying that a system has $151$ bits against the $143$ of the reference suggests a pair of scales. For lattices the estimate depends on how one counts the memory, which the attack occupies in enormous quantities. The difference of eight bits lies within the uncertainty.
:::

## Exercises {#esercizi}

::: esercizio Work at the three depths [base]
Compute the quantum gates for AES-192 at the depths $2^{40}$, $2^{64}$ and $2^{96}$. In which case is the cost smaller than the ordinary one for AES-128?
>>> soluzione
**The values.** $2^{181}$, $2^{157}$ and $2^{125}$.
---
**The comparison.** Only at $2^{96}$ does one go below $2^{143}$: a millennium of work of a machine at the limit of physics.
:::

::: esercizio Break-even depth [base]
At which depth does the quantum attack on AES-128 cost as much as the ordinary one, counting the two kinds of gates equally? And if a quantum gate costs as much as $2^{20}$ ordinary gates?
>>> soluzione
**Equally.** $157-D=143$: $D=2^{14}$, sixteen thousand gates in a row.
---
**With the gap.** $157-D+20=143$: $D=2^{34}$, seventeen billion. Below that the ordinary machine is better.
:::

::: esercizio Growth of ordinary computers [medio]
Suppose that today a large computing centre performs $2^{95}$ gates in a year. If the power at equal expense doubled every two and a half years, when would $2^{143}$ gates become the work of a year?
>>> soluzione
**The doublings.** $143-95=48$.
---
**The time.** $48\cdot2.5=120$ years, supposing the pace holds. The physical limits of energy consumption would stop it much earlier.
:::

::: esercizio Attack that gains twenty bits [medio]
A new idea reduces by $2^{20}$ times the cost of the attacks on lattices. With the estimates $2^{151}$, $2^{215}$, $2^{287}$, which sizes of ML-KEM lose their category? Which stay above category $1$ anyway?
>>> soluzione
**The new costs.** $2^{131}$, $2^{195}$, $2^{267}$, against the references $2^{143}$, $2^{207}$, $2^{272}$: all three fall below their own.
---
**Category 1.** ML-KEM-768 and 1024 stay well beyond $2^{143}$. Whoever had chosen one size more goes on sleeping.
:::

::: esercizio Many targets together [avanzato]
A spy owns $2^{40}$ messages encrypted with AES-128, all with the same known first line and different keys, and opening one is enough for her. How much ordinary work is needed? How is this advantage neutralised without lengthening the key?
>>> soluzione
**The attack.** For every key tried the known line is encrypted and the result is looked up in the list of the $2^{40}$. Every attempt holds for all the targets: on average $\tfrac{2^{128}}{2^{40}}=2^{88}$ keys are enough.
---
**The remedy.** A different random number at the head of every message: the encrypted line changes from one to the other, and every attempt holds for a single target.
---
**Alternatively.** AES-256 takes the count to $2^{216}$. The measure of security must also count how many targets the attacker has in front. $\square$
:::

## Did you get it? {#domande}

::: domanda Meaning of a category
ML-KEM-768 belongs to category $3$. What is being claimed?
( ) That nobody will ever be able to break it. | The category concerns the known attacks.
(x) That the best known attacks cost at least as much as trying the keys of AES-192. | It is a comparison with a reference.
( ) That its secret key has $192$ bits. | It is $2400$ bytes long.
:::

::: domanda Effect of a deadline
Whoever attacks AES-128 with quantum machines halves the available time. What happens to the number of machines and to the total work?
(x) The machines quadruple, the work doubles. | $p$ machines speed up by $\sqrt p$.
( ) The machines double, the work quadruples. | The two roles are swapped.
( ) The machines double, the work stays the same. | It holds for ordinary machines.
:::

::: domanda Choice for a twenty-year archive
An archive must stay secret for twenty years. Which choice is the most reasonable?
( ) ML-KEM-512 with AES-256. | The youngest system is also at the lowest level.
( ) RSA at $15\,360$ bits with AES-256. | It falls to Shor, whatever the reasonable length.
(x) ML-KEM-1024 with AES-256. | An extra margin where the estimates are less certain.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Security is measured by the work of the best known attack, in powers of two.
- The NIST categories compare every system with AES or with a hash function.
- In a quantum search with a deadline the product of work and duration is constant: whoever is in a hurry pays.
- AES-128 stays out of reach, and AES-256 costs little more.
- For young systems one goes up by a category, because the estimates have tens of bits of uncertainty.
:::

**Before this lesson**: [Quantum threat and migration times](unit:standard-e-migrazione-post-quantum-1); [Optimality and break-even point](unit:algoritmo-di-grover-4).

**After this lesson**: [Hash-based signatures](unit:standard-e-migrazione-post-quantum-3).

**Further reading**: NIST, *Submission Requirements and Evaluation Criteria for the Post-Quantum Cryptography Standardization Process*, 2016; S. Jaques, M. Naehrig, M. Roetteler, F. Virdia, “Implementing Grover oracles for quantum key search on AES and LowMC”, *Eurocrypt*, 2020.
