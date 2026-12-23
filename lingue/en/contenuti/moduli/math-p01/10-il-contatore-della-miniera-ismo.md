---
id: m10
titolo: The counter of the Ismo mine
sottotitolo: The load counter of a coastal mine adds with logic gates; adding 1 as a chain of full adders, the carry that runs along the digits, the overflow after 255 loads, the exhaustive check of an eight-digit adder and the proof by induction that holds for any number of digits
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: binary adder; Boolean algebra; exhaustive check on a finite domain; principle of induction; invariant
fonti: Matematica di base, course book, advanced topic P01 “Ragionamento, conteggio e infinito”, paragraphs “Dalla logica a un circuito che somma” and “Una dimostrazione che accompagna il successore”; the counter and its registers are invented
---
## A counter that goes back to zero {#contatore}

At the Fodina Ismo ten people extract ore from the coastal sea floor, and a rover carries it to the colony {{colonia}}, a kilometre and a half away. On the loading platform a sensor sends a pulse every time the rover leaves full, and a small circuit counts the pulses. Elvira Montanaro, the head of the mine, has noticed something odd: every three weeks or so the counter seems to start again from zero, even though nobody resets it. She asks Nazzareno Pagliarani to find out why, and Nazzareno takes the circuit to school.

## Eight binary digits {#registro}

The counter keeps the number of loads in a register of eight cells, each of which is 0 or 1: a number of eight binary digits. The register $00010110$, for example, contains $16+4+2=22$. At each pulse the circuit adds 1 to the number stored, and the sum is made by eight full adders in a row, one per digit.

Cesira Bellincioni reminds the class how a full adder works. It receives three inputs, the two digits to be added $a$ and $b$ and the carry $r$ from the previous digit, and produces the digit of the sum $s=(a\oplus b)\oplus r$ and the new carry $c=(a\wedge b)\vee\big(r\wedge(a\oplus b)\big)$, with $a+b+r=s+2c$. To add 1, the second number is $00000001$: a 1 arrives at the lowest digit, zeros arrive at the others, and the carries do the rest.

## The carry that runs {#riporto}

Taoni tries by hand to add 1 to $01011111$, that is 95. At the lowest digit $1+1$ gives 0 with carry 1. At the second digit $1+0+1$ again gives 0 with carry 1, and so on for the five low digits, all equal to 1. At the sixth digit the carry meets a 0 and stops: $0+0+1=1$, without a carry. The result is $01100000$, that is 96. The calculation involved six adders, one after the other.

Nazzareno explains that every adder has to wait for the carry of the previous one before giving its own output. In this circuit, called a ripple-carry adder, the calculation time grows with the number of digits. For eight digits the delay is negligible; in the processors that add numbers of sixty-four digits more complex circuits are used, which work out in advance where the carries will arise.

## The overflow {#traboccamento}

The largest number that the register can contain is $11111111$, that is $2^8-1=255$. Taoni adds 1: the carry crosses all eight digits, turns them all to 0, and leaves the last adder without finding a cell in which to stop. The register goes back to $00000000$. The carry that leaves the last digit represents 256, which the register is incapable of storing, and is called overflow.

Elvira confirms the numbers: the rover makes on average twelve trips a day, and 256 loads are reached in a little more than twenty-one days, three weeks. The counter overflows, instead of being reset, and keeps only the remainder of the division by 256 of the true number of loads. A reading of 40, after twenty-five days, really means $256+40=296$ loads. Nazzareno proposes two remedies. The first is to connect the outgoing carry to a second register, which counts the overflows: with sixteen digits the counter reaches $2^{16}-1=65{,}535$, more than fourteen years of loads. The second, cheaper, is a signal that lights up at the first overflow, so that whoever reads it knows that the number has to be corrected.

Taoni tries to go further. With thirty-two digits the counter would reach $2^{32}-1$, more than four billion loads: at twelve trips a day, almost a million years before overflowing. Each digit added doubles the duration, and a few more digits are enough to make overflow irrelevant for any mine.

## Eight rows, then sixty-five thousand {#esaustivo}

Before installing the new counter, Nazzareno wants to be sure that the circuit adds correctly. A full adder has three inputs, and the possible cases are $2^3=8$: the class checks them all with a truth table, and in every row finds $a+b+r=s+2c$. The exhaustive check is a proof, because the cases are exactly eight.

For the eight-digit adder, which receives two numbers of eight digits, the cases are $2^8\cdot2^8=2^{16}=65{,}536$ pairs. A computer checks them all in less than a second. With sixty-four digits the pairs become $2^{128}$, a number with thirty-nine decimal digits: no computer could check them all, not even in an extremely long time. Taoni asks how one can then be sure of the adders of processors.

## A proof for every number of digits {#induzione}

Cesira answers with induction on the number of digits. Let $a$ and $b$ be two numbers of $n$ binary digits, and let us look only at the $k$ lowest digits of each, which form two numbers $a_k$ and $b_k$. The statement to be proved, for every $k$ from 0 to $n$, is this: the $k$ sum digits produced by the first $k$ adders, together with the carry that leaves adder $k$, represent exactly $a_k+b_k$, with the carry worth $2^k$.

For $k=0$ there are no digits, the initial carry is 0 and $a_0+b_0=0$ too. If the statement holds for $k$, adder $k+1$ receives the digits $a$ and $b$ in position $k$, worth $2^k$ each, and the carry $r$, which is also worth $2^k$. The full adder guarantees that $a+b+r=s+2c$, that is, multiplying by $2^k$, that the digit $s$ in position $k$ and the new carry $c$, worth $2^{k+1}$, represent exactly what came in. Adding to what was already represented we obtain $a_{k+1}+b_{k+1}$. By induction the statement holds for $k=n$, and the circuit correctly adds numbers of any length.

Taoni notes the structure of the proof. The exhaustive check of eight rows proves the step, once and for all; induction extends it to any number of digits. What is preserved from one adder to the next, that is the equality between what has come in and what is represented in the output, is an invariant of the chain.

## What remains {#bilancio}

A binary counter adds 1 with a chain of full adders, and the carry may cross many digits. A register of $n$ digits counts up to $2^n-1$ and then overflows, keeping only the remainder of the division by $2^n$. The exhaustive check proves the correctness of the full adder and, with the help of a computer, that of an eight-digit adder; for any number of digits induction is needed. Elvira has the sixteen-digit counter installed, with the overflow signal, and reconstructs from the registers the true number of loads of the last year.

## Check questions {#controllo}

::: esercizio An addition to be done by hand [medio]
Add 1 to $00111011$ and count how many adders the carry crosses. Check the result in base ten.
>>> soluzione
$00111011=59$. The two low digits are 1 and become 0, at the third the carry stops: $00111100=60$. The carry crosses two adders before stopping at the third.
:::

::: esercizio The reading after two months [medio]
In two months the rover has made 731 trips. What does an eight-digit counter without an overflow signal read?
>>> soluzione
$731=2\cdot256+219$: the counter reads 219, in binary $11011011$.
:::

::: esercizio The twelve-digit adder [medio]
How many pairs of inputs does a twelve-digit adder have? Up to what number of loads does a twelve-digit counter go?
>>> soluzione
$2^{12}\cdot2^{12}=2^{24}=16{,}777{,}216$ pairs. The counter goes up to $2^{12}-1=4095$.
:::
