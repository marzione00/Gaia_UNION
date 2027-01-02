---
unit: induzione-e-ricorrenze-3
titolo: Linear recurrences
sottotitolo: From the rule "each term from the previous ones" to a formula that gets straight to the desired term
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Closed formula for the Fibonacci numbers
$0,1,1,2,3,5,8,13,21,\dots$ Every Fibonacci number is the sum of the two that precede it. How large is the hundredth? And at what speed do they grow?
:::

The rule lets us compute any term, passing through all the others. About growth, on the other hand, it says little: we see that the terms increase, and it remains obscure whether they double, whether they grow like a square, or how. A formula that gives term $n$ directly answers both questions. The surprise is that for the Fibonacci numbers, all integers, the formula contains $\sqrt5$.

## The idea in words {#idea}

::: idea Look for the simplest solutions and add them
A rule like $a_n=p\,a_{n-1}+q\,a_{n-2}$ has very many sequences that respect it, one for each choice of the first two terms. Among them there are extremely simple ones, the **powers**: $1,x,x^2,x^3,\dots$ for certain values of $x$. Once those are found, all the others are obtained by mixing them in the right doses.
:::

A complicated sound is obtained by superposing pure notes. The powers are the pure notes of a recurrence: each grows or dies away at its own pace, and the sequence we hear contains two of them together.

The analogy has two limits.

- The notes are all heard. In a recurrence, after a few terms, the power with the larger base covers the other almost completely.
- A chord can be composed at will. Here the doses are forced by the first two terms, and are two precise numbers.

## The guided experiment {#esperimento}

::: previsione Golden ratio as a limit
The ratios between consecutive Fibonacci numbers are $\tfrac21,\tfrac32,\tfrac53,\tfrac85,\tfrac{13}8,\dots$ What do they do?
( ) They grow without bound.
( ) They tend to $2$.
(x) They tend to a number close to $1.618$.
( ) They oscillate forever between two values.
>>> esito
$2;\;1.5;\;1.667;\;1.6;\;1.625$: they oscillate less and less around $\varphi=\tfrac{1+\sqrt5}2\approx1.618$. So every term is about $1.618$ times the previous one, and the growth is exponential. The other power hidden in the formula has base $-0.618$: it changes sign, hence the oscillation, and dies away.
:::

::: laboratorio ricorrenze
{"vista":"lineare","p":1,"q":1,"inizio":[0,1],"quanti":12,"scelte":[{"nome":"Fibonacci","p":1,"q":1,"inizio":[0,1],"quanti":12},{"nome":"a double root","p":2,"q":-1,"inizio":[1,3],"quanti":12},{"nome":"an oscillation","p":1,"q":-1,"inizio":[1,1],"quanti":18},{"nome":"it dies away","p":0.5,"q":0.5,"inizio":[0,1],"quanti":12}]}
---
For every example read the roots and compare them with what the terms do. Then start from Fibonacci and change the second weight: for which values do the roots become complex, and what do you see in the drawing?
:::

The roots tell everything in advance. Greater than one in absolute value: growth. Less than one: it dies away. With the first weight equal to $1$ the roots are complex when the second drops below $-\tfrac14$, and the terms start going round. The last example has roots $1$ and $-\tfrac12$: the first stays, the second vanishes, and the terms settle at $\tfrac23$. In every case the drawing confirms what the roots announce, without exceptions.

## The formalism {#formalismo}

::: definizione Linear recurrence
A **second-order homogeneous linear recurrence** with constant coefficients is $a_n=p\,a_{n-1}+q\,a_{n-2}$, with $q\neq0$. The initial terms $a_0,a_1$ determine the whole sequence.
:::

Try $a_n=x^n$, $x\neq0$. Dividing by $x^{n-2}$ a quadratic equation remains.

::: legge Characteristic equation
$x^2=p\,x+q$. With roots $x_1\neq x_2$ the general solution is $a_n=A\,x_1^n+B\,x_2^n$. With a double root $x_1$ it is $a_n=(A+B\,n)\,x_1^n$. The constants $A$ and $B$ are found by imposing $a_0$ and $a_1$.
:::

For Fibonacci $x^2=x+1$, with roots $\varphi=\tfrac{1+\sqrt5}2$ and $\psi=\tfrac{1-\sqrt5}2$. From $a_0=0$ follows $B=-A$, from $a_1=1$ follows $A(\varphi-\psi)=1$, that is $A=\tfrac1{\sqrt5}$.

::: lettura Binet's formula
{"w":420,"h":246,"items":[{"t":"line","p":[29.6,176,399.2,176],"c":"muted","w":1.4},{"t":"line","p":[44,206.4,44,8.8],"c":"muted","w":1.4},{"t":"poly","pts":[[44.0,167.5],[48.9,167.1],[53.8,166.6],[58.8,166.1],[63.7,165.6],[68.6,165.1],[73.5,164.6],[78.4,164.0],[83.4,163.4],[88.3,162.8],[93.2,162.1],[98.1,161.4],[103.0,160.6],[108.0,159.9],[112.9,159.1],[117.8,158.2],[122.7,157.3],[127.6,156.3],[132.6,155.4],[137.5,154.3],[142.4,153.2],[147.3,152.1],[152.2,150.9],[157.2,149.6],[162.1,148.2],[167.0,146.8],[171.9,145.4],[176.8,143.8],[181.8,142.2],[186.7,140.5],[191.6,138.7],[196.5,136.8],[201.4,134.8],[206.4,132.7],[211.3,130.5],[216.2,128.2],[221.1,125.8],[226.0,123.3],[231.0,120.6],[235.9,117.8],[240.8,114.9],[245.7,111.8],[250.6,108.6],[255.6,105.1],[260.5,101.6],[265.4,97.8],[270.3,93.8],[275.2,89.7],[280.2,85.3],[285.1,80.7],[290.0,75.9],[294.9,70.9],[299.8,65.5],[304.8,60.0],[309.7,54.1],[314.6,47.9],[319.5,41.5],[324.4,34.7],[329.4,27.5],[334.3,20.0],[339.2,12.1]],"c":"force","w":3,"parte":"f"},{"t":"line","p":[44,176,380,176],"c":"muted","w":1.4},{"t":"line","p":[44,167.5,44,176],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[44,176,5.5],"c":"force4","parte":"p"},{"t":"text","p":[44,196],"s":"0","size":14,"c":"muted"},{"t":"line","p":[44,221.6,44,240.3],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[92,162.3,92,157],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[92,157,5.5],"c":"force4","parte":"p"},{"t":"text","p":[92,196],"s":"1","size":14,"c":"muted"},{"t":"line","p":[92,221.6,92,210.0],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[140,153.8,140,157],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[140,157,5.5],"c":"force4","parte":"p"},{"t":"text","p":[140,196],"s":"2","size":14,"c":"muted"},{"t":"line","p":[140,221.6,140,228.7],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[188,140.0,188,138],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[188,138,5.5],"c":"force4","parte":"p"},{"t":"text","p":[188,196],"s":"3","size":14,"c":"muted"},{"t":"text","p":[174,134],"s":"2","size":15,"c":"force4","parte":"p"},{"t":"line","p":[188,221.6,188,217.2],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[236,117.8,236,119],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[236,119,5.5],"c":"force4","parte":"p"},{"t":"text","p":[236,196],"s":"4","size":14,"c":"muted"},{"t":"text","p":[222,115],"s":"3","size":15,"c":"force4","parte":"p"},{"t":"line","p":[236,221.6,236,224.3],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[284,81.8,284,81],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[284,81,5.5],"c":"force4","parte":"p"},{"t":"text","p":[284,196],"s":"5","size":14,"c":"muted"},{"t":"text","p":[270,77],"s":"5","size":15,"c":"force4","parte":"p"},{"t":"line","p":[284,221.6,284,219.9],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[332,23.5,332,24],"c":"force2","w":3,"parte":"s"},{"t":"circle","p":[332,24,5.5],"c":"force4","parte":"p"},{"t":"text","p":[332,196],"s":"6","size":14,"c":"muted"},{"t":"text","p":[318,20],"s":"8","size":15,"c":"force4","parte":"p"},{"t":"line","p":[332,221.6,332,222.6],"c":"force2","w":5,"parte":"s"},{"t":"line","p":[29.6,221.6,360.8,221.6],"c":"force2","w":1.2,"parte":"s"},{"t":"text","p":[240.8,63.9],"s":"φⁿ/√5","size":18,"c":"force","parte":"f"},{"t":"text","p":[375.2,213.6],"s":"correction","size":14,"c":"force2","parte":"s"}]}
---
$$F_n=\parte{f}{\frac{\varphi^n}{\sqrt5}}-\parte{s}{\frac{\psi^n}{\sqrt5}}$$

[f] $\varphi^n/\sqrt5$ : the part that grows, an exponential curve
[s] $\psi^n/\sqrt5$ : the part that dies away: it corrects the first by less than half a unit, above and below
[p] $F_n$ : the integer points, straddling the curve
:::

Since the correction is always less than $\tfrac12$, $F_n$ is the integer closest to $\tfrac{\varphi^n}{\sqrt5}$. For $n=100$ we obtain about $3.54\cdot10^{20}$, a number with $21$ digits.

The roots may be complex, $x=r(\cos\theta\pm i\sin\theta)$. The real solution is then $a_n=r^n(A\cos n\theta+B\sin n\theta)$: it oscillates, and grows or dies down according to $r$. Those who have studied the damped oscillator find here the same three situations, with time advancing in jumps.

Often there is a constant term too. The recurrence $a_n=q\,a_{n-1}+c$, with $q\neq1$, has a constant solution, the **fixed point** $a^*=\tfrac c{1-q}$. The deviation from it behaves in an extremely simple way.

::: legge First-order recurrence
$a_n=a^*+(a_0-a^*)\,q^n$, with $a^*=\dfrac c{1-q}$. If $|q|<1$ the sequence tends to $a^*$, whatever the start.
:::

When the added term depends on $n$, $a_n=p\,a_{n-1}+q\,a_{n-2}+f(n)$, we proceed in two stages. Look for **one** solution, any one, of the same type as $f$, and add to it the general solution of the recurrence without $f$. The constants are fixed last.

| If $f(n)$ is | Try | Beware |
|---|---|---|
| a constant | a constant $\alpha$ | if $1$ is a root, $\alpha n$ |
| a polynomial in $n$ | a polynomial of the same degree | if $1$ is a root, multiply by $n$ |
| a power $c^n$ | $\alpha c^n$ | if $c$ is a root, $\alpha n c^n$ |

For example $a_n=2a_{n-1}+n$ with $a_0=0$. Try $\alpha n+\beta$, and by substituting we find $-n-2$. The general solution is $A\,2^n-n-2$, and $a_0=0$ gives $A=2$: $a_n=2^{n+1}-n-2$, that is $0,1,4,11,26,\dots$ The warning in the third column is the same as for the double root: when the attempt is already a solution without $f$, it cancels itself out, and must be multiplied by $n$. A check on the first two or three terms, made with the starting rule, reveals calculation mistakes at once.

::: approfondimento Matrix form of a recurrence
The pair $(F_{n+1},F_n)$ is obtained from the previous one by a multiplication: $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix}$. Hence $n$ steps are equivalent to the $n$-th power of the matrix. Two advantages come from here. The first is computational: a power is obtained by successive squaring, with about $2\log_2n$ multiplications, and the millionth Fibonacci number costs some forty products instead of a million sums. The second is conceptual: the characteristic equation of the recurrence is that of the matrix, $\varphi$ and $\psi$ are its eigenvalues, and the "pure notes" its eigenvectors. Every linear recurrence, of any order, can be read this way.
:::

## The proofs {#dimostrazione}

**The sum of two solutions is a solution.** If $u_n=p\,u_{n-1}+q\,u_{n-2}$ and the same holds for $v_n$, then $Au_n+Bv_n=p(Au_{n-1}+Bv_{n-1})+q(Au_{n-2}+Bv_{n-2})$. $\square$

**In this way we obtain them all.** With $x_1\neq x_2$ the system $A+B=a_0$, $Ax_1+Bx_2=a_1$ has determinant $x_2-x_1\neq0$, hence a solution. The sequence $Ax_1^n+Bx_2^n$ has the same two initial terms as $a_n$ and the same rule: by strong induction, with two base cases, it coincides with $a_n$ everywhere. $\square$

**The double root.** If $x_1$ is double, $p=2x_1$ and $q=-x_1^2$. Then $p(n-1)x_1^{n-1}+q(n-2)x_1^{n-2}=x_1^n\big(2(n-1)-(n-2)\big)=n\,x_1^n$: $n\,x_1^n$ is a solution too. $\square$

## Worked examples {#esempi}

::: esempio Recurrence with integer roots
$a_0=1$, $a_1=8$, $a_n=2a_{n-1}+8a_{n-2}$.

**The equation.** $x^2=2x+8$, roots $4$ and $-2$.

**The constants.** $A+B=1$ and $4A-2B=8$: $A=\tfrac53$, $B=-\tfrac23$.

**The check.** $a_n=\tfrac{5\cdot4^n-2(-2)^n}3$ gives $a_2=\tfrac{80-8}3=24$, and the rule $2\cdot8+8\cdot1=24$.
:::

::: esempio Complex roots and periodicity
$a_0=1$, $a_1=1$, $a_n=a_{n-1}-a_{n-2}$.

**The terms.** $1,1,0,-1,-1,0,1,1,\dots$: they repeat every six.

**The roots.** $x^2-x+1=0$, $x=\tfrac{1\pm i\sqrt3}2$: modulus $1$, angle $60°$.

**The agreement.** Modulus $1$: no growth. Six rotations of $60°$ make one turn: period $6$.
:::

::: esempio Affine recurrence and fixed point
A tank loses a fifth of its water every hour and receives $30$ litres. It starts with $50$. What happens?

**The recurrence.** $a_n=0.8\,a_{n-1}+30$, fixed point $\tfrac{30}{0.2}=150$.

**The formula.** $a_n=150-100\cdot0.8^n$. After $5$ hours $117.2$ litres, after $20$ about $148.8$.

**The equilibrium.** At $150$ litres $30$ go out and $30$ come in. Starting from $200$ we would come down to the same level.
:::

::: esempio Gambler's ruin
A corridor has $5$ tiles numbered from $0$ to $4$. From $1$, $2$ and $3$ one goes right with probability $\tfrac23$ and left with $\tfrac13$. Whoever reaches $4$ gets out, whoever reaches $0$ falls. With what probability does one get out starting from $1$?

**The recurrence.** Looking at the **first** step, $u_k=\tfrac23u_{k+1}+\tfrac13u_{k-1}$, with $u_0=0$ and $u_4=1$.

**The roots.** $\tfrac23x^2-x+\tfrac13=0$: $1$ and $\tfrac12$. Hence $u_k=A+B\left(\tfrac12\right)^k$.

**The ends in place of the beginnings.** $A+B=0$ and $A+\tfrac B{16}=1$ give $A=\tfrac{16}{15}$. Then $u_1=\tfrac{16}{15}\cdot\tfrac12=\tfrac8{15}\approx0.53$. The two conditions can sit at the two ends, instead of at the beginning.
:::

The program compares the exact sum with Binet's formula computed in floating point, and finds where rounding betrays it.

```python Binet and the limits of the computer
from math import sqrt

phi = (1 + sqrt(5)) / 2
F = [0, 1]
while len(F) < 101:
    F.append(F[-1] + F[-2])

wrong = next(n for n in range(101) if round(phi**n / sqrt(5)) != F[n])
print("ratios:", *(f"{F[n + 1] / F[n]:.4f}" for n in (2, 5, 10, 20)))
print("first error at n =", wrong, ":", F[wrong], round(phi**wrong / sqrt(5)))

def doubling(n):
    """(F(n), F(n+1)), by halving n."""
    if n == 0:
        return 0, 1
    a, b = doubling(n // 2)
    c, d = a * (2 * b - a), a * a + b * b
    return (d, c + d) if n % 2 else (c, d)

print("F(100) =", doubling(100)[0], doubling(100)[0] == F[100])
print("digits of F(1000000):", int(1000000 * 0.20898764024997873 - 0.3494850021680094) + 1)
>>> uscita
ratios: 2.0000 1.6000 1.6182 1.6180
first error at n = 71 : 308061521170129 308061521170130
F(100) = 354224848179261915075 True
digits of F(1000000): 208988
```

The formula is exact on paper and approximate in a machine that keeps sixteen digits. The function that halves uses only integers, and gets to term $n$ in some twenty steps even when $n$ is one million. The last line uses Binet the other way round: $\log_{10}\varphi\approx0.209$ says how many digits are added at every term.

## Common mistakes {#errori}

::: errore Omitted second root
$a_n=A\varphi^n$ is a solution of Fibonacci's rule and, with a single constant, it misses one of the two initial terms. The second root weighs little in the long run, and at the beginning it decides.
:::

::: errore Double root treated as simple
$Ax_1^n+Bx_1^n=(A+B)x_1^n$ contains only one constant. The second solution $n\,x_1^n$ is needed.
:::

::: errore Characteristic equation with variable coefficients
In $a_n=n\,a_{n-1}$ the coefficient changes at every step, and the solution is $n!\,a_0$, which grows faster than any power. The method requires constant coefficients.
:::

## Exercises {#esercizi}

::: esercizio Second-order recurrence [base]
Solve $a_n=7a_{n-1}-10a_{n-2}$ with $a_0=2$, $a_1=7$, and check $a_2$.
>>> soluzione
**The roots.** $x^2-7x+10=0$: $2$ and $5$.
---
**The constants.** $A+B=2$, $2A+5B=7$: $A=B=1$, hence $a_n=2^n+5^n$.
---
**The check.** $4+25=29$ and $7\cdot7-10\cdot2=29$.
:::

::: esercizio Fixed point and closed formula [base]
$a_0=10$, $a_n=\tfrac12a_{n-1}+3$. Find the fixed point, the formula and the limit.
>>> soluzione
**The fixed point.** $a^*=\tfrac12a^*+3$ gives $a^*=6$.
---
**The formula.** $a_n=6+4\cdot\left(\tfrac12\right)^n$: $10,8,7,6.5,\dots$
---
**The limit.** $6$, with the deviation halving at every step.
:::

::: esercizio Solution with a double root [medio]
Solve $a_n=6a_{n-1}-9a_{n-2}$ with $a_0=1$, $a_1=9$.
>>> soluzione
**The root.** $x^2-6x+9=(x-3)^2$: $3$, double.
---
**The constants.** $a_n=(A+Bn)3^n$: $A=1$, $(1+B)\cdot3=9$, $B=2$.
---
**The check.** $a_n=(1+2n)3^n$ gives $a_2=45$, and the rule $54-9=45$.
:::

::: esercizio Recurrence from a given formula [medio]
A sequence is $a_n=3\cdot2^n+(-1)^n$. Write the second-order recurrence that generates it, with the initial terms.
>>> soluzione
**From the roots to the equation.** $(x-2)(x+1)=x^2-x-2$, that is $x^2=x+2$.
---
**The rule.** $a_n=a_{n-1}+2a_{n-2}$, with $a_0=4$ and $a_1=5$.
---
**The check.** $a_2=5+8=13$, and $3\cdot4+1=13$.
:::

::: esercizio Fibonacci identities [avanzato]
Prove that $F_0+F_1+\dots+F_n=F_{n+2}-1$ and that $F_{n-1}F_{n+1}-F_n^2=(-1)^n$ for $n\ge1$.
>>> soluzione
**The first.** Base case $n=0$: $0=F_2-1$. Step: $(F_{n+2}-1)+F_{n+1}=F_{n+3}-1$. $\square$
---
**The second, base case.** $F_0F_2-F_1^2=0-1=-1$.
---
**The step.** $F_nF_{n+2}-F_{n+1}^2=F_n(F_{n+1}+F_n)-F_{n+1}^2=F_n^2-F_{n+1}(F_{n+1}-F_n)=F_n^2-F_{n+1}F_{n-1}$, the opposite of case $n$. $\square$
---
**With matrices.** It is the determinant of $\begin{pmatrix}1&1\\1&0\end{pmatrix}^n$, that is $(-1)^n$.
:::

## Did you get it? {#domande}

::: domanda Asymptotic behaviour from the roots
A recurrence has roots $0.9$ and $-1.1$, both present in the solution. In the long run the terms:
( ) Die away. | The second root exceeds $1$ in absolute value.
(x) Grow in absolute value, with alternating signs. | $(-1.1)^n$ is in command.
( ) Grow, always positive. | The dominant base is negative.
:::

::: domanda Constants of the general solution
The general solution of $a_n=a_{n-1}+a_{n-2}+a_{n-3}$ contains:
( ) Two constants. | This happens when the rule looks back two places.
(x) Three constants. | As many as the initial terms to impose.
( ) One constant for every $n$. | Once the first terms are fixed everything else is forced.
:::

::: domanda Stability of a fixed point
$a_n=1.2\,a_{n-1}-10$, with fixed point $50$. Starting from $51$:
( ) We go back to $50$. | The deviation is multiplied by $1.2$ at every step.
( ) We stay at $51$. | The only value that repeats is $50$.
(x) We move further and further away. | $a_n=50+1.2^n$: the equilibrium is unstable.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Look for the powers that respect the rule: $x^2=px+q$.
- General solution: $Ax_1^n+Bx_2^n$, or $(A+Bn)x_1^n$ if the root is double.
- In the long run the root of greatest absolute value is in command.
- $a_n=qa_{n-1}+c$ is read as a deviation from the fixed point, multiplied by $q$ at every step.
:::

**Before this lesson**: [Strong induction and the least element principle](unit:induzione-e-ricorrenze-2).

**After this lesson**: [Loan repayment, tilings, populations](unit:induzione-e-ricorrenze-4), [Oscillations, epidemics, circuits](unit:equazioni-differenziali-4).

**Further reading**: R. Graham, D. Knuth and O. Patashnik, *Concrete Mathematics*, chapters 1 and 6; M. Livio, *The Golden Ratio*.
