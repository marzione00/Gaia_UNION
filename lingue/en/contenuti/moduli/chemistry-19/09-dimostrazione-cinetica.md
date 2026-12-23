---
id: m09
titolo: The constant from the two rates
sottotitolo: Deriving the law of mass action from kinetics, and seeing where the derivation stops
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: forward and reverse rate; law of mass action; equilibrium constant; dynamic equilibrium; combined constant
fonti: C. M. Guldberg, P. Waage, Über die chemische Affinität, Journal für praktische Chemie 19 (1879) 69-114; K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 1; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 6B and 17D; Book of the galaxy, chapter “Chemical equilibrium”, section “The law of mass action”
---

## The elementary case {#elementare}

Consider a reaction that takes place in a single step, with a collision between a molecule of A and one of B:

$$\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C} + \mathrm{D} .$$

For an elementary reaction the rate law follows the stoichiometry, so the forward rate is $v_d = k_d[\mathrm{A}][\mathrm{B}]$ and the reverse one $v_i = k_i[\mathrm{C}][\mathrm{D}]$.

At equilibrium the two rates become equal:

$$k_d[\mathrm{A}][\mathrm{B}] = k_i[\mathrm{C}][\mathrm{D}] .$$

Rearranging,

$$\frac{[\mathrm{C}][\mathrm{D}]}{[\mathrm{A}][\mathrm{B}]} = \frac{k_d}{k_i} = K .$$

The equilibrium constant is the ratio between the forward rate constant and the reverse one. The law of mass action, in this case, follows from kinetics.

## What is gained from the derivation {#guadagno}

The result gives three pieces of information that thermodynamics alone does not provide.

The first concerns the catalyst. If a catalyst multiplies $k_d$ by a factor, it has to multiply $k_i$ by the same factor too, otherwise their ratio would change and with it the equilibrium constant, which instead depends only on thermodynamics. The derivation therefore shows that the effect of a catalyst on the two directions is necessarily equal.

The second concerns temperature. Both rate constants follow the Arrhenius equation, with barriers $E_d$ and $E_i$. Their ratio is

$$K = \frac{A_d}{A_i}\exp\!\left(-\frac{E_d - E_i}{RT}\right) ,$$

and the difference $E_d - E_i$ coincides with the enthalpy of reaction. In this way one obtains, from kinetics, the dependence of the equilibrium constant on temperature, which the next planet will derive by another route.

The third concerns times. The time needed to reach equilibrium depends on the sum of the two rate constants, instead of on their ratio. An equilibrium shifted far towards the products may be slow and one shifted only a little may be fast, according to the absolute values.

## The case with exponents {#esponenti}

The derivation extends to elementary reactions with coefficients greater than one. For

$$2\,\mathrm{A} \rightleftharpoons \mathrm{B} ,$$

if the reaction is elementary in both directions, one has $k_d[\mathrm{A}]^2 = k_i[\mathrm{B}]$, from which

$$K = \frac{[\mathrm{B}]}{[\mathrm{A}]^2} = \frac{k_d}{k_i} ,$$

in agreement with the law of mass action written with the stoichiometric exponents.

## Where the derivation stops {#ferma}

Most reactions take place in several steps, and in that case the rate law does not follow the overall stoichiometry. The derivation then has to be redone step by step, and the result deserves attention.

Consider a mechanism in two steps, with an intermediate I:

$$\mathrm{A} \rightleftharpoons \mathrm{I}, \qquad \mathrm{I} + \mathrm{B} \rightleftharpoons \mathrm{C} .$$

At overall equilibrium, each step is separately at equilibrium, and this is the content of the **principle of detailed balance**. The two conditions give

$$K_1 = \frac{[\mathrm{I}]}{[\mathrm{A}]} = \frac{k_1}{k_{-1}}, \qquad K_2 = \frac{[\mathrm{C}]}{[\mathrm{I}][\mathrm{B}]} = \frac{k_2}{k_{-2}} ,$$

and on multiplying them the intermediate cancels:

$$K_1 K_2 = \frac{[\mathrm{C}]}{[\mathrm{A}][\mathrm{B}]} = K .$$

The law of mass action for the overall reaction is found again, and so is the rule by which the constants of reactions that are added are multiplied. The result holds whatever the mechanism, provided that every step is reversible.

## The delicate point {#delicato}

The kinetic derivation is elegant and has a limit of principle: it presupposes that the mechanism is known, and the law of mass action holds even when the mechanism is unknown.

The general justification comes from thermodynamics, through Gibbs energy, without any hypothesis on the path followed. The kinetic derivation shows that the two descriptions are compatible, and the deep reason why the constant exists lies in the fact that Gibbs energy is a state function.

Núria uses an image to fix the point: kinetics tells how the system arrives at the tie, thermodynamics says where the tie is. If the two descriptions gave different results, one could build a machine that turns by itself, and detailed balance is exactly the condition that prevents it.

## An experimental check {#verifica}

The relation between the equilibrium constant and the rate constants can be checked, and the check is one of the exercises that Nadia sets with data from the literature.

For the formation of hydrogen iodide from hydrogen and iodine, in the gas phase, the forward rate constant at 700 kelvins is $6.42\times10^{-2}$ litres per mole per second. The reverse reaction, the decomposition of hydrogen iodide, has a rate constant of $1.17\times10^{-3}$ in the same units, measured separately starting from the pure product.

The ratio is $55$, and the equilibrium constant of the same reaction, obtained from the final composition of the mixture, is $54$. The agreement to within two per cent between two independent measurements is the kind of check that gives confidence in a theoretical relation.

When the equilibrium constant is enormous the check becomes impossible, because the reverse reaction can no longer be observed. With a reverse rate constant of $10^{-27}$, a litre of concentrated solution would produce one molecule every half hour or so, and no instrument would detect it. The reaction is then written with the single arrow, and the double arrow remains true in principle.

## Questions {#esercizi}

::: esercizio The ratio of the constants [base]
An elementary reaction has $k_d = 2.4\times10^{-3}$ and $k_i = 6.0\times10^{-4}$, in the same units. What is $K$?
>>> soluzione
$K = k_d/k_i = 2.4\times10^{-3}/6.0\times10^{-4} = 4.0$.
:::

::: esercizio The catalyst in the two directions [medio]
Why must a catalyst speed up the reverse reaction to the same extent as the forward one?
>>> soluzione
Because the equilibrium constant is the ratio between the two rate constants and is fixed by thermodynamics. If the catalyst changed the ratio, it would change the equilibrium constant, which would require an alteration of the Gibbs energy of reaction.
:::

::: esercizio Detailed balance [avanzato]
A mechanism has three reversible steps with constants $K_1 = 20$, $K_2 = 0.05$ and $K_3 = 300$. What is the overall constant?
>>> soluzione
$K = K_1 K_2 K_3 = 20 \times 0.05 \times 300 = 300$. The intermediates cancel in the product, whatever their value.
:::

::: esercizio An equilibrium shifted and slow [medio]
Can there be a reaction with $K = 10^6$ that takes years to reach equilibrium? And one with $K = 10^{-3}$ that reaches it in a second?
>>> soluzione
Both are possible. The constant depends on the ratio of the rate constants, the time on their sum: a large ratio with both of them tiny gives an equilibrium shifted very far and extremely slow, and the opposite case gives an equilibrium shifted only a little and fast.
:::
