---
id: m01
titolo: Ten checks and one proof
sottotitolo: A basic chapter on the passage from checks to proofs, from the logic gates of the bioreactors to the sum of the odd numbers, to learn Boolean algebra, the binary adder, the exhaustive check, the principle of induction and recursive definitions up to the towers of Hanoi
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: Boolean algebra; binary adder; exhaustive check on a finite domain; principle of induction; strong induction; recursive definition; towers of Hanoi and optimality
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraphs “Dalla logica a un circuito che somma” and “Una dimostrazione che accompagna il successore”, with the sub-paragraph “Una regola ricorsiva può contenere un’intera famiglia”
---
## The valve of the bioreactors {#valvola}

In the colony {{colonia}} the bioreactors work day and night: cultures of micro-organisms that turn carbon dioxide and light into food and oxygen. Each reactor has a valve that lets in the outside air, and Nazzareno Pagliarani, the technician who looks after the control circuits, explains to the class the rule by which the valve opens. It must open when the internal pressure is within limits and the temperature of the culture is within limits, or when an operator presses the manual control.

The circuit does not know the words “and” and “or”. It knows only two states, on and off, which mathematics indicates with 1 and 0. A true proposition is 1, a false one is 0. Cesira Bellincioni, the teacher, writes on the board how the three operations of logic become operations between numbers. The negation of $a$ is $1-a$: it swaps 0 and 1. The conjunction of $a$ and $b$ is the product $ab$, which is 1 only when both factors are 1. The inclusive disjunction, the “or” that also admits the case in which both conditions are true, is $a+b-ab$: if $a$ and $b$ are both 1, the sum would give 2, and the term $-ab$ brings it back to 1.

Taoni, the student who comes from the {{villaggio}} and attends the colony’s school, tries the formulas on numbers of any kind: with $a=0.5$ and $b=0.5$, the disjunction would give $0.75$. Cesira makes clear that the formulas hold for inputs equal to 0 or 1, and that outside those two values they lose their logical meaning. The structure formed by these operations on $\{0;1\}$ is called Boolean algebra, from the name of the English mathematician George Boole, who in the middle of the nineteenth century proposed treating reasoning with rules of calculation.

The rule of the valve, with $p$ for the pressure, $t$ for the temperature and $m$ for the manual control, becomes $(p\wedge t)\vee m$, where $\wedge$ indicates the conjunction and $\vee$ the disjunction. In numbers: $pt+m-ptm$.

## Eight cases, one proof {#esaustivo}

Nazzareno wants to simplify the circuit of another reactor, where the rule is written as $p\wedge(t\vee m)$. It suits him to replace it with $(p\wedge t)\vee(p\wedge m)$, which uses gates already fitted. Do the two rules always give the same answer?

Taoni asks how many cases need to be tried. Each input is 0 or 1, and there are three inputs: the combinations are $2\cdot2\cdot2=8$. The class fills in the table, which logicians call a truth table, and finds the same outputs in all eight rows. Cesira stresses a fact that will return throughout the path: here checking all the cases is a proof, because the possible cases are exactly eight and all of them have been tried. The law just verified is called the distributive property of conjunction over disjunction, and its proof by exhaustive check is complete.

The same method becomes impracticable when the cases grow. With thirty inputs the combinations are $2^{30}$, more than a billion; with sixty, more than a billion billion. An exhaustive check is still a proof in principle, but other tools are needed when the cases are too many, and above all when they are infinite.

## Adding with gates {#sommatore}

Nazzareno then shows how logic gates do arithmetic. To add two binary digits $a$ and $b$ two outputs are needed: the units digit $s$ and the carry $c$, with $a+b=s+2c$. The carry is 1 only when $a=b=1$, so $c=ab$. The digit $s$ is 1 when just one of the two inputs is 1: this operation is called exclusive disjunction and is indicated by $a\oplus b$. It is built with the gates already seen, as $(a\vee b)\wedge\neg(a\wedge b)$: “at least one, but the two together excluded”.

With $a=b=1$ the circuit gives $s=0$ and $c=1$, that is the binary writing 10, which is the number two. This circuit is called a half adder. To add numbers with many digits the carry that arrives from the previous column is needed too. The full adder first adds $a$ and $b$, then adds the carry $r$: the digit is $(a\oplus b)\oplus r$, and the new carry is $(a\wedge b)\vee\big(r\wedge(a\oplus b)\big)$. The two cases that produce the carry exclude each other, because when $a=b=1$ we have $a\oplus b=0$. By lining up eight full adders we add numbers of eight binary digits: each digit of the sum is a small function of three inputs, which can be verified with a table of eight rows.

## Ten checks {#dieci}

The next day Cesira brings to class a box of pebbles and arranges them in squares: one pebble, then a square of four, then one of nine. To pass from the square of side $n$ to that of side $n+1$ we add a row of $n$ pebbles, a column of $n$ and the new corner, that is $2n+1$ pebbles: an odd number. The drawing suggests a rule: the sum of the first $n$ odd numbers is $n^2$.

Taoni checks it: $1=1$, $1+3=4$, $1+3+5=9$, and so on up to $n=10$, where the sum of the first ten odd numbers gives 100. Ten successful checks. Is that enough? Cesira answers with an example that the class will meet again. The polynomial $n^2+n+41$ gives a prime number for $n=0,1,2,\dots,39$: forty successful checks. For $n=40$ it gives $1681=41^2$, which is composite. No number of checks, however large, guarantees the next case: the natural numbers are infinite, while checks are always finite in number.

## The principle of induction {#induzione}

To prove the rule of the odd numbers for all $n$ we need an argument that follows the construction of the natural numbers, in which each number is obtained from the previous one by adding 1. Let $P(n)$ be the statement
$$1+3+5+\dots+(2n-1)=n^2.$$
For $n=1$ it is true. We then suppose that it is true for a certain $n$, without fixing its value, and add to both sides the next odd number, $2n+1$:
$$1+3+\dots+(2n-1)+(2n+1)=n^2+2n+1=(n+1)^2.$$
In this way we have proved that $P(n)$ implies $P(n+1)$, for every $n\ge1$. The principle of induction allows us to join this step to the initial case and to conclude that $P(n)$ holds for all positive natural numbers. The principle is a fundamental property of the natural numbers, and it is assumed when they are constructed.

Taoni notes that the inductive step is precisely the drawing with the pebbles, written for any square instead of for the square of side 3. Cesira insists on two points. In the induction hypothesis only one case is supposed true, the one with index $n$, in order to prove the next; the universal conclusion arrives only at the end. And both parts are needed. The false statement “$n>n+1$” satisfies the step, because if one case were true the next would be too, but no case is true and the chain does not begin. Conversely, checking the first case without the step leaves the chain broken after the first link.

## Strong induction {#forte}

Sometimes all the previous cases are needed to prove one case. Taoni wants to prove that every integer $m\ge2$ is a product of prime numbers. If $m$ is prime, it is a product with a single factor. If it is composite, we write $m=ab$ with $a$ and $b$ between 2 and $m-1$. Supposing that all the integers smaller than $m$ are products of primes, $a$ and $b$ are too, and multiplying their decompositions we obtain that of $m$. The initial case $m=2$ starts the chain. This argument is called strong induction, and it follows from the ordinary principle applied to the statement “all the cases up to $n$ are true”. Cesira specifies that the existence of the decomposition has been proved; its uniqueness, apart from the order of the factors, requires an argument about divisibility that is missing here.

## Recursive rules and towers of Hanoi {#hanoi}

A recursive definition gives one or more initial values and a rule for obtaining the next ones from the previous ones. With $a_0=1$ and $a_{n+1}=2a_n$ we obtain 1, 2, 4, 8, and induction proves that $a_n=2^n$. The recursive rule describes a procedure step by step; the explicit formula gives any term without calculating the previous ones.

Nazzareno has in the laboratory a game with three pegs and a stack of discs of different diameters, from the largest at the bottom to the smallest at the top: the towers of Hanoi. One disc is moved at a time, without ever putting a disc on top of a smaller one, and the aim is to carry the whole tower from the first to the third peg. The recursive procedure is this: carry the first $n-1$ discs to the middle peg, move the largest disc to the third, carry the $n-1$ discs back on top of it. If $T_n$ is the number of moves, then $T_0=0$ and $T_n=2T_{n-1}+1$.

Taoni calculates 1, 3, 7, 15, 31 and recognises the rule: adding 1 gives the powers of 2. Indeed, setting $U_n=T_n+1$, the relation becomes $U_n=2U_{n-1}$ with $U_0=1$, and so $T_n=2^n-1$. Three discs require seven moves, ten discs 1023. The module on the shore of the stromatolites will also prove that no strategy can use fewer moves.

## What remains {#bilancio}

On a finite set of cases checking all the cases is a proof, and logic gates make it concrete: a truth table of eight rows proves a law of logic and describes an adder. On the natural numbers no quantity of checks is sufficient. The principle of induction replaces the infinite checks with two finite proofs, the initial case and the step from one case to the next; strong induction uses all the previous cases. Recursive definitions build a sequence step by step, and induction proves its explicit formula.

## Check questions {#controllo}

::: esercizio The rule of the valve [base]
Write the truth table of $(p\wedge t)\vee m$ and count in how many of the eight combinations the valve opens.
>>> soluzione
The valve opens when $m=1$ (four cases) or when $p=t=1$ and $m=0$ (one case): five combinations out of eight.
:::

::: esercizio The sum of the first numbers [base]
Prove by induction that $1+2+\dots+n=\dfrac{n(n+1)}{2}$ for every $n\ge1$.
>>> soluzione
For $n=1$: $1=1$. If the formula holds for $n$, adding $n+1$ we obtain $\dfrac{n(n+1)}{2}+n+1=\dfrac{(n+1)(n+2)}{2}$, the formula for $n+1$.
:::

::: esercizio Four discs [base]
How many moves does the recursive procedure require with four discs? And with twenty?
>>> soluzione
$T_4=2^4-1=15$ and $T_{20}=2^{20}-1=1{,}048{,}575$.
:::
