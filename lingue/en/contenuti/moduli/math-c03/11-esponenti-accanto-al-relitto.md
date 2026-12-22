---
id: m11
titolo: Exponents beside the wreck
sottotitolo: [sottotitolo] Dialogue between the two halves of a crashed mining tug, on how powers with a fractional exponent turn the formulas of escape velocity and of falling into scaling laws, and on why a calculator refuses the cube root of a negative number
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:relitto
concetti: powers with rational exponents; scaling laws; even index and odd index; properties of product and quotient; approximation and significant figures
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Powers with rational exponents” and “Even index and odd index”; the dialogue is invented
c-ek: vesc^2/2
c-rr: R/6371
c-vt: 11.19*R/6371
c-v500: sqrt(2*g*500)
c-v2k: sqrt(2*g*2000)
---
## The scene {#scena}

The Naufragium Vaora is a mining tug of the same class as those still serving the system. It crashed fourteen years ago during the descent towards {{colonia}}, because of a failure of its braking engines. With {{pBar|3}} bar of air the atmosphere slows things very little, the descent depended entirely on the engines, and on impact the hull broke in two. The two halves lie a few tens of metres from each other.

Tiziano Ravizza is measuring the distance between the two sections for the map of the sites. Elena Castagnola and Nora Buscaglia join him, and Nora reads the colony’s sign aloud: to recover the hull it would have to be taken beyond the planet’s escape velocity, {{vesc|1}} km/s.

## The dialogue {#dialogo}

**Nora.** Where does that number come from? On Earth the escape velocity is 11.2 km/s. Here it is a little less, but why exactly this much?

**Tiziano.** There is a formula: $v=\sqrt{2GM/R}$, with $M$ the mass of the planet, $R$ its radius and $G$ the gravitational constant. It is the speed at which an object launched from the surface gets very far away without falling back, neglecting the air.

**Elena.** Try rewriting it without the root sign. The square root is the power with exponent one half.

**Nora.** Then $v=(2GM/R)^{1/2}$. And by the properties of powers I can distribute the exponent: $v=(2G)^{1/2}\,M^{1/2}\,R^{-1/2}$.

**Elena.** You can do that because all the quantities are positive. The rules $(ab)^r=a^rb^r$ and $(a^r)^s=a^{rs}$, with fractional exponents, hold for positive bases. What does this form tell you?

**Nora.** That if the mass becomes four times as large, the velocity doubles. And if the radius becomes four times as large, for the same mass, the velocity halves.

**Tiziano.** But a bigger planet is, as a rule, also more massive. The two things partly compensate.

**Elena.** Then let us make a hypothesis: two planets with the same mean density $\rho$. The mass is density times volume, $M=\tfrac43\pi\rho R^3$. Substitute.

**Nora.** $v=(2G)^{1/2}\left(\tfrac43\pi\rho\right)^{1/2}R^{3/2}\,R^{-1/2}$. The exponents of $R$ are added: three halves minus one half makes one. So $v=\left(\tfrac83\pi G\rho\right)^{1/2}R$.

**Tiziano.** For the same density, escape velocity is proportional to the radius. With the roots written in a column I would never have noticed.

**Elena.** Let us check it with the numbers. The radius of this planet is about {{rr|3}} times the Earth’s. If the density were the same, the escape velocity would be $11.19\cdot{{rr|3}}\approx{{vt|2}}$ km/s.

**Nora.** And the sign says {{vesc|1}}. Almost the same number.

**Elena.** It means that the mean density of the planet is very close to the Earth’s, about 5500 kilograms per cubic metre. A scaling law has told us something about the inside of the planet, beneath our feet, starting from two numbers read on a sign.

**Nora.** May I ask about something that confuses me? Yesterday I typed $(-8)^{1/3}$ on the calculator and it gave me an error. And yet $-2$ cubed makes $-8$.

**Elena.** The cube root of $-8$ exists, because the index is odd, and equals $-2$. Your calculator, though, receives one third as 0.333333, with a finite number of digits: a fraction whose denominator is a power of ten, hence an even number. As far as it can tell you are asking for a root of even index of a negative number, and it stops.

**Tiziano.** This is why in the colony’s programs we use a separate function, the cube root, which accepts negative numbers too.

**Elena.** And it is also the reason why the form $a^{m/n}$ is as a rule used only with positive bases. With negative bases the result would depend on the form of the fraction: $1/3$ and $2/6$ are equal as numbers, but $\sqrt[3]{-8}=-2$ while $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$.

**Nora.** Back to the wreck. If the tug had fallen without engines from 500 metres, at what speed would it have touched the ground?

**Tiziano.** Without air, $v=\sqrt{2gh}$. Here that is about {{v500|0}} metres per second.

**Elena.** Write it as a power: $v=(2g)^{1/2}h^{1/2}$. What happens if the height becomes four times as great?

**Nora.** The speed doubles. From 2000 metres it would be about {{v2k|0}} metres per second. On Earth the air would have slowed it, here almost not at all.

**Tiziano.** And escape velocity? How much energy is needed for each kilogram?

**Elena.** The kinetic energy per kilogram is $v^2/2$. With {{vesc|1}} km/s that makes about {{ek|0}} million joules for each kilogram of hull. It is one of the reasons why the wreck stays here.

## [tit] Why one half {#mezzo}

Rereading her exercise book, Nora asks why the square root should be precisely the power one half, and Elena shows her with the rules of powers. If we want the rule $(a^r)^s=a^{rs}$ to go on holding with fractional exponents too, then $(a^{1/2})^2$ must give $a^1=a$. The number $a^{1/2}$ is therefore a number whose square is $a$, and for $a>0$ we choose the positive one, that is $\sqrt a$. By the same reasoning $a^{1/n}=\sqrt[n]a$ and $a^{m/n}=(\sqrt[n]a)^m$. The definition comes from the rules already known, because it is the only one compatible with them, and this is why the rules go on working.

## [tit] The check on the units {#unita}

Before leaving, Elena asks Nora to check that the formula for escape velocity really gives a velocity. The constant $G$ is measured in $\text{m}^3\,\text{kg}^{-1}\,\text{s}^{-2}$; multiplied by a mass and divided by a length it gives $\text{m}^2\,\text{s}^{-2}$, and the power one half of this unit is $\text{m}\,\text{s}^{-1}$. Fractional exponents apply to units with the same rules that hold for numbers, and the check on the units becomes a check on the exponents: if in the end a velocity came out in metres to the three halves per second, there would be a mistake in the steps.

The same check on the law $v\propto R$ at constant density requires one more step: $G\rho$ has units $\text{s}^{-2}$, its root $\text{s}^{-1}$, and multiplied by a radius it gives metres per second again.

## What remains {#bilancio}

Writing roots as powers with a fractional exponent makes it possible to apply all the rules of powers and to read at once how one quantity depends on the others: exponent one half means that making the cause four times as large doubles the effect, exponent one means direct proportionality. The conversion requires positive bases, and Nora’s calculator was a rather blunt reminder of it. The comparison between the escape velocity predicted and the one measured has given, almost for free, a piece of information about the density of the planet.

## Check questions {#controllo}

::: esercizio [blocco] A double planet [avanzato]
A planet has the same radius as the Earth and twice the mass. What is its escape velocity? And that of a planet with the same density as the Earth and twice the radius?
>>> soluzione
In the first case $v\propto M^{1/2}$ at fixed radius, so the velocity grows by $\sqrt2\approx1.41$: about 15.8 km/s. In the second case, at fixed density, $v\propto R$, so the velocity doubles: about 22.4 km/s. The mass of that planet would be eight times the Earth’s.
:::

::: esercizio [blocco] Exponents and units [avanzato]
The time to fall from a height $h$ is $t=(2h/g)^{1/2}$. Write how $t$ changes if $h$ becomes nine times as great, and check that the expression has the units of a time.
>>> soluzione
Since $t\propto h^{1/2}$, multiplying the height by nine triples the time. For the units: $h/g$ has units $\text{m}/(\text{m}\,\text{s}^{-2})=\text{s}^2$, and the power one half gives seconds.
:::

::: esercizio [blocco] Two ways of writing the same fraction [avanzato]
Work out $64^{1/3}$ and $64^{2/6}$, then $(-64)^{1/3}$ as a cube root and $\sqrt[6]{(-64)^2}$. What does the comparison show?
>>> soluzione
For the positive base the two forms both give 4. For the negative base the cube root gives $-4$, while $\sqrt[6]{(-64)^2}=\sqrt[6]{4096}=4$. With negative bases the form of the exponent changes the result, and this is why powers with a fractional exponent are defined for positive bases.
:::
