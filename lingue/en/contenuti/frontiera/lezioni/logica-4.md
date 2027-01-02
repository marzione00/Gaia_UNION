---
unit: logica-4
titolo: Circuits, constraints and satisfiability
sottotitolo: Writing a problem as a formula and letting a machine look for the right values
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Knights and knaves
On the island knights always tell the truth and knaves always lie. Ada says: "Bruno and Carla are of the same type". Bruno: "At least one of Ada and Carla is a knave". Carla: "Ada is a knight". Who is who?
:::

We can reason by trial, keeping in mind who lies and who does not. Or we write everything as a formula: three letters, three sentences, eight rows to check. The second way looks like pedantry applied to a riddle, and instead it is a general method. The same passage, from the problem to the formula and from the formula to the values, serves to compose timetables, to verify the circuits of a processor, to establish which versions of programs can live together on a computer.

## The idea in words {#idea}

::: idea First translate, then search
Every constraint becomes a sentence about the same letters, and the whole problem is their conjunction. A solution is an assignment of true and false that makes the formula true. At that point the meaning of the letters can be forgotten: looking for the values is mechanical work, the same for timetables and for knaves.
:::

It is like opening a combination lock with many dials. Trying all the combinations always works and takes too long. The expert moves one dial, feels that the click is wrong, and discards in one stroke all the combinations that begin that way.

The analogy has two limits.

- A lock has a single combination. A formula may have many, or none, and discovering that it has none is also a useful answer.
- The wrong click does not always come early. There are formulas in which the error reveals itself only at the last dial, and the search becomes extremely long again.

## The guided experiment {#esperimento}

::: previsione Exponential growth of the cases
A program tries one million combinations per second. With $30$ switches it takes about $18$ minutes to try them all. How long does it take with $60$?
( ) Twice as long, $36$ minutes.
( ) About a day.
( ) About a century.
(x) More than thirty thousand years.
>>> esito
Every extra switch doubles the work. Thirty more multiply it by $2^{30}$, a good billion: $18$ minutes become $36\,500$ years. Buying a machine a thousand times faster gains ten switches. For real problems, which have thousands of letters, we must discard without trying.
:::

::: laboratorio verita
{"vista":"tavola","scelte":[{"nome":"“at least one of us is a knave”","formule":["a <-> (!a | !b)"]},{"nome":"“we are of the same type”","formule":["a <-> (a <-> b)"]},{"nome":"“I am a knave”","formule":["a <-> !a"]},{"nome":"the three sentences of the problem","formule":["(a <-> (b <-> c)) & (b <-> (!a | !c)) & (c <-> a)"]}]}
---
The letter $a$ means "Ada is a knight". If Ada says a sentence $F$, Ada is a knight **if and only if** $F$ is true: $a\leftrightarrow F$. For each example count the rows with the last column true. What does a single row mean? And two? And none?
:::

A single row is a certain solution. Two rows leave a doubt: from the second sentence we understand who Bruno is, and Ada's type remains unknown. Zero rows say that the situation is impossible: on the island no one can say "I am a knave". For the initial problem the row is one: Ada and Carla are knaves, Bruno is a knight.

## The formalism {#formalismo}

A **literal** is a letter, $p$, or its negation, $\lnot p$. A **clause** is an "or" of literals, for example $p\lor\lnot q\lor r$.

::: definizione Conjunctive normal form and the SAT problem
A formula is in **conjunctive normal form** when it is an "and" of clauses. The **SAT** problem asks whether there is an assignment that makes it true; in that case the formula is **satisfiable**.
:::

The form is convenient because every clause is a separate constraint, and an assignment must respect them all. Every formula is brought to it in three moves: remove the arrows, carry the negations onto the letters with De Morgan, distribute $\lor$ over $\land$. So $p\leftrightarrow q$ becomes $(\lnot p\lor q)\land(\lnot q\lor p)$.

::: legge Simplification rules
- **Unit clause.** If a clause has a single literal, that literal must be true.
- **Simplification.** Once a literal is set true, the clauses containing it are deleted, and its negation is removed from the others. A clause left empty signals a dead end.
:::

With the two shortcuts the search becomes a tree: choose a letter, try a value, simplify as long as there are unit clauses, and go back when an empty one appears. It is the method of Davis, Putnam, Logemann and Loveland, from the 1960s, and today's programs are its descendants.

::: lettura A search with a dead end
{"w":420,"h":252,"items":[{"t":"line","p":[196.2,41.9,117.8,98.1],"c":"force","w":3,"parte":"v"},{"t":"line","p":[222.0,44.0,288.0,110.0],"c":"force2","w":3,"parte":"f"},{"t":"circle","p":[210,32,17],"c":"body"},{"t":"poly","pts":[[227.0,32.0],[226.9,30.5],[226.7,29.0],[226.4,27.6],[226.0,26.2],[225.4,24.8],[224.7,23.5],[223.9,22.2],[223.0,21.1],[222.0,20.0],[220.9,19.0],[219.8,18.1],[218.5,17.3],[217.2,16.6],[215.8,16.0],[214.4,15.6],[213.0,15.3],[211.5,15.1],[210.0,15.0],[208.5,15.1],[207.0,15.3],[205.6,15.6],[204.2,16.0],[202.8,16.6],[201.5,17.3],[200.2,18.1],[199.1,19.0],[198.0,20.0],[197.0,21.1],[196.1,22.2],[195.3,23.5],[194.6,24.8],[194.0,26.2],[193.6,27.6],[193.3,29.0],[193.1,30.5],[193.0,32.0],[193.1,33.5],[193.3,35.0],[193.6,36.4],[194.0,37.8],[194.6,39.2],[195.3,40.5],[196.1,41.8],[197.0,42.9],[198.0,44.0],[199.1,45.0],[200.2,45.9],[201.5,46.7],[202.8,47.4],[204.2,48.0],[205.6,48.4],[207.0,48.7],[208.5,48.9],[210.0,49.0],[211.5,48.9],[213.0,48.7],[214.4,48.4],[215.8,48.0],[217.2,47.4],[218.5,46.7],[219.8,45.9],[220.9,45.0],[222.0,44.0],[223.0,42.9],[223.9,41.8],[224.7,40.5],[225.4,39.2],[226.0,37.8],[226.4,36.4],[226.7,35.0],[226.9,33.5],[227.0,32.0]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[210,37.5],"s":"a","c":"ax","size":16},{"t":"text","p":[140,62],"s":"T","c":"force","size":18,"parte":"v"},{"t":"text","p":[274,62],"s":"F","c":"force2","size":18,"parte":"f"},{"t":"text","p":[104,114],"s":"c  ∧  ¬c","c":"force4","size":18,"parte":"x"},{"t":"line","p":[90,128,118,156],"c":"force4","w":4,"parte":"x"},{"t":"line","p":[118,128,90,156],"c":"force4","w":4,"parte":"x"},{"t":"text","p":[104,182],"s":"go back","c":"force4","size":14,"parte":"x"},{"t":"circle","p":[300,122,17],"c":"body","parte":"f"},{"t":"poly","pts":[[317.0,122.0],[316.9,120.5],[316.7,119.0],[316.4,117.6],[316.0,116.2],[315.4,114.8],[314.7,113.5],[313.9,112.2],[313.0,111.1],[312.0,110.0],[310.9,109.0],[309.8,108.1],[308.5,107.3],[307.2,106.6],[305.8,106.0],[304.4,105.6],[303.0,105.3],[301.5,105.1],[300.0,105.0],[298.5,105.1],[297.0,105.3],[295.6,105.6],[294.2,106.0],[292.8,106.6],[291.5,107.3],[290.2,108.1],[289.1,109.0],[288.0,110.0],[287.0,111.1],[286.1,112.2],[285.3,113.5],[284.6,114.8],[284.0,116.2],[283.6,117.6],[283.3,119.0],[283.1,120.5],[283.0,122.0],[283.1,123.5],[283.3,125.0],[283.6,126.4],[284.0,127.8],[284.6,129.2],[285.3,130.5],[286.1,131.8],[287.0,132.9],[288.0,134.0],[289.1,135.0],[290.2,135.9],[291.5,136.7],[292.8,137.4],[294.2,138.0],[295.6,138.4],[297.0,138.7],[298.5,138.9],[300.0,139.0],[301.5,138.9],[303.0,138.7],[304.4,138.4],[305.8,138.0],[307.2,137.4],[308.5,136.7],[309.8,135.9],[310.9,135.0],[312.0,134.0],[313.0,132.9],[313.9,131.8],[314.7,130.5],[315.4,129.2],[316.0,127.8],[316.4,126.4],[316.7,125.0],[316.9,123.5],[317.0,122.0]],"close":true,"c":"force2","w":2.2,"parte":"f"},{"t":"text","p":[300,127.5],"s":"b","c":"force2","size":16,"parte":"f"},{"t":"line","p":[300.0,139.0,300.0,171.0],"c":"force3","w":3,"parte":"s"},{"t":"text","p":[318,160],"s":"T","c":"force3","size":18,"parte":"s"},{"t":"circle","p":[300,202,17],"c":"body","parte":"s"},{"t":"poly","pts":[[317.0,202.0],[316.9,200.5],[316.7,199.0],[316.4,197.6],[316.0,196.2],[315.4,194.8],[314.7,193.5],[313.9,192.2],[313.0,191.1],[312.0,190.0],[310.9,189.0],[309.8,188.1],[308.5,187.3],[307.2,186.6],[305.8,186.0],[304.4,185.6],[303.0,185.3],[301.5,185.1],[300.0,185.0],[298.5,185.1],[297.0,185.3],[295.6,185.6],[294.2,186.0],[292.8,186.6],[291.5,187.3],[290.2,188.1],[289.1,189.0],[288.0,190.0],[287.0,191.1],[286.1,192.2],[285.3,193.5],[284.6,194.8],[284.0,196.2],[283.6,197.6],[283.3,199.0],[283.1,200.5],[283.0,202.0],[283.1,203.5],[283.3,205.0],[283.6,206.4],[284.0,207.8],[284.6,209.2],[285.3,210.5],[286.1,211.8],[287.0,212.9],[288.0,214.0],[289.1,215.0],[290.2,215.9],[291.5,216.7],[292.8,217.4],[294.2,218.0],[295.6,218.4],[297.0,218.7],[298.5,218.9],[300.0,219.0],[301.5,218.9],[303.0,218.7],[304.4,218.4],[305.8,218.0],[307.2,217.4],[308.5,216.7],[309.8,215.9],[310.9,215.0],[312.0,214.0],[313.0,212.9],[313.9,211.8],[314.7,210.5],[315.4,209.2],[316.0,207.8],[316.4,206.4],[316.7,205.0],[316.9,203.5],[317.0,202.0]],"close":true,"c":"force3","w":2.2,"parte":"s"},{"t":"text","p":[300,207.5],"s":"c","c":"force3","size":16,"parte":"s"},{"t":"text","p":[330,207],"s":"T","c":"force3","size":18,"parte":"s"},{"t":"text","p":[300,242],"s":"solution","c":"force3","size":15,"parte":"s"},{"t":"arrow","p":[148,150,226,60],"c":"muted","w":1.6,"dash":true,"parte":"x"}]}
---
$$(a\lor b)\land(\lnot a\lor c)\land(\lnot b\lor c)\land(\lnot a\lor\lnot c)\qquad\parte{v}{a=\text{T}}\;\Rightarrow\;\parte{x}{c\land\lnot c}\qquad\parte{f}{a=\text{F}}\;\Rightarrow\;\parte{s}{b=c=\text{T}}$$

[v] $a$ : first attempt, $a$ true: what remains is $c$, $\lnot c$ and $\lnot b\lor c$
[x] $c\land\lnot c$ : two conflicting unit clauses: go back
[f] $\lnot a$ : second attempt, $a$ false: the first clause reduces to $b$
[s] $b=c$ : $b$ is forced, then $c$ is too: solution found
:::

Of the eight assignments only one was examined in full, and four were discarded in one move. The saving grows with the number of letters, and depends on the formula. Nobody knows a method that is fast on **all** of them: it is one of the great open questions of computer science.

The opposite direction, from the table to the formula, is equally useful. For every row in which the output is true write the "and" of the literals of that row, and join them with "or": it is the **disjunctive normal form**. A circuit designer usually starts from there: describes in a table what must happen, obtains the formula, and simplifies it to use fewer gates.

::: approfondimento Phase transition in satisfiability
Take at random clauses of three literals on $n$ letters. With few clauses a solution is found at once, because the constraints are loose. With very many we soon discover that satisfying them is impossible. The formulas that make programs struggle lie in the middle, around $4.27$ clauses per letter, where the probability of having a solution collapses from almost one to almost zero. The passage becomes sharper as $n$ grows, like ice melting at a precise temperature, and physicists of disordered matter have helped to study it with their methods. The formulas that arise in practice are different from random ones: they have a structure, and modern programs exploit it to solve enormous ones, with millions of clauses, in a few minutes. The missing guarantee remains: a small, nasty formula can block them for years.
:::

## The proofs {#dimostrazione}

**Every table has its formula.** For a row with true output let $m$ be the "and" of its literals: $p$ where $p$ is true, $\lnot p$ where it is false. $m$ is true in that row only. The "or" of all these $m$ is true in the desired rows and false in the others. If no row is true take $p\land\lnot p$. $\square$

**Simplification is correct.** Let $\ell$ be true. A clause containing $\ell$ is already satisfied, and removing it leaves the problem unchanged. A clause $\lnot\ell\lor D$ is true if and only if $D$ is. Hence the formula has a solution with $\ell$ true if and only if the reduced formula has one. Trying $\ell$ and then $\lnot\ell$ exhausts the cases, and at every step the letters decrease: the search terminates and the answer is exact. $\square$

## Worked examples {#esempi}

::: esempio Formalisation of three statements
The three sentences of the problem become $a\leftrightarrow(b\leftrightarrow c)$, $b\leftrightarrow(\lnot a\lor\lnot c)$, $c\leftrightarrow a$.

**The simplest first.** The third says that $a$ and $c$ have the same value.

**Case $a$ and $c$ true.** The first requires $b\leftrightarrow c$ true, hence $b$ true. The second requires $\lnot a\lor\lnot c$ true, and it is false. Dead end.

**Case $a$ and $c$ false.** The second gives $b$ true. The first requires $b\leftrightarrow c$ false, and it is. Unique solution: only Bruno is a knight.
:::

::: esempio Majority circuit
Three sensors monitor a valve, and we act when at least two agree. Which formula realises the circuit?

**The table.** The output is true in four rows out of eight: three with two sensors on, one with all three.

**The disjunctive form.** $(a\land b\land\lnot c)\lor(a\land\lnot b\land c)$ $\lor\,(\lnot a\land b\land c)\lor(a\land b\land c)$.

**The simplification.** Every pair that is on is enough: $(a\land b)\lor(a\land c)\lor(b\land c)$. Five operations instead of fourteen, and one faulty sensor alone leaves the output as it was.
:::

::: esempio Exam timetable as a constraint problem
Mathematics and physics have students in common, and so do physics and computer science, mathematics and computer science. Are two days enough?

**The letters.** $m,f,i$: true if the exam is on the first day, false if on the second.

**The constraints.** Different days for every pair: $(m\lor f)\land(\lnot m\lor\lnot f)$, and the same for the other two.

**The search.** With $m$ true: $f$ false, $i$ false, and the pair $f,i$ fails. With $m$ false, the same with values swapped. The formula is unsatisfiable: three days are needed.
:::

The program contains the whole method, in a few lines. A literal is an integer, with a minus sign for negation.

```python A small constraint solver
def solve(clauses, choices=()):
    if [] in clauses:
        return None
    if not clauses:
        return choices
    unit = next((c for c in clauses if len(c) == 1), None)
    k = (unit or clauses[0])[0]
    for l in [k] if unit else [k, -k]:
        rest = [[x for x in c if x != -l] for c in clauses if l not in c]
        s = solve(rest, choices + (l,))
        if s is not None:
            return s
    return None

island = [[1, 2, 3], [1, -2, -3], [-1, 2, -3], [-1, -2, 3],
         [-2, -1, -3], [2, 1], [2, 3], [-3, 1], [3, -1]]
print("island:", sorted(solve(island), key=abs))

def timetable(exams, days, conflicts):
    x = lambda e, g: 1 + exams.index(e) * days + g
    c = [[x(e, g) for g in range(days)] for e in exams]
    c += [[-x(a, g), -x(b, g)] for a, b in conflicts for g in range(days)]
    s = solve(c)
    return s and {e: next(g + 1 for g in range(days) if x(e, g) in s) for e in exams}

for days in (2, 3):
    print(days, "days:", timetable("MFIC", days, ["MF", "MI", "FI", "IC"]))
>>> uscita
island: [-1, 2, -3]
2 days: None
3 days: {'M': 1, 'F': 2, 'I': 3, 'C': 1}
```

The first result confirms the reasoning: letters $1$ and $3$, Ada and Carla, are false. The second adds chemistry, in conflict with computer science only: three days are enough for four exams.

## Common mistakes {#errori}

::: errore Wrong translation of a statement
If Ada says $F$, the formula is $a\leftrightarrow F$. Writing only $a\to F$ uses half of the rule, that of the knights, and leaves the knaves free to tell the truth.
:::

::: errore Omitted implicit constraint
Whoever writes the timetable knows that every exam must take place. The formula does not know it as long as the clause "day 1 or day 2 or day 3" is missing, and the most convenient solution becomes scheduling no exam at all. A machine solves what is written.
:::

::: errore Unsatisfiability confused with falsity
A formula may be false with today's values and true with others. Unsatisfiable means false with **all** values, and it is much stronger information: the negation is a tautology.
:::

## Exercises {#esercizi}

::: esercizio Deduction about two inhabitants [base]
Ada says: "I am a knave or Bruno is a knight". What are they?
>>> soluzione
**The formula.** $a\leftrightarrow(\lnot a\lor b)$.
---
**Case $a$ false.** $\lnot a\lor b$ is true, and should be false. Impossible.
---
**Case $a$ true.** $\lnot a\lor b$ must be true, hence $b$ true. They are both knights.
:::

::: esercizio Conjunctive normal form [base]
Bring to conjunctive normal form: $p\to(q\land r)$; $(p\lor q)\to r$.
>>> soluzione
**The first.** $\lnot p\lor(q\land r)\equiv(\lnot p\lor q)\land(\lnot p\lor r)$.
---
**The second.** $\lnot(p\lor q)\lor r\equiv(\lnot p\land\lnot q)\lor r\equiv(\lnot p\lor r)\land(\lnot q\lor r)$.
:::

::: esercizio Manual search for an assignment [medio]
Find a solution of $(p\lor q)\land(\lnot p\lor r)\land(\lnot q\lor\lnot r)\land(p\lor\lnot r)$, starting with $p$ true. Then say whether solutions with $p$ false exist.
>>> soluzione
**With $p$ true.** What remains is $r$ and $\lnot q\lor\lnot r$. The unit clause forces $r$ true, then $q$ false. Solution: $p,r$ true, $q$ false.
---
**With $p$ false.** What remains is $q$, $\lnot q\lor\lnot r$, $\lnot r$: $q$ true and $r$ false, everything satisfied. A second solution exists.
:::

::: esercizio Switches and exclusive disjunction [medio]
A light has two switches: pressing either one changes its state. It is off when both are down. Write the table with $a,b$ true for "up", the disjunctive form, and the corresponding connective.
>>> soluzione
**The table.** Both down: off. Only one up: on. Both up: off, because the second press changes the state again.
---
**The formula.** $(a\land\lnot b)\lor(\lnot a\land b)$.
---
**The connective.** $a\oplus b$. With three switches the same idea gives $a\oplus b\oplus c$.
:::

::: esercizio Sudoku as a propositional formula [avanzato]
A $2\times2$ grid is to be filled with $1$ and $2$ so that rows and columns have different numbers. At the top left there is $1$. Write the problem as clauses, solve it, and count the letters and clauses of a $9\times9$ sudoku using one letter for each triple row, column, number.
>>> soluzione
**The letters.** With only two numbers one per cell is enough: $a,b$ above, $c,d$ below, true if there is $1$.
---
**The constraints.** Adjacent cells different: $(a\lor b)\land(\lnot a\lor\lnot b)$, and likewise for $a,c$; $b,d$; $c,d$. In addition the clause $a$.
---
**The solution.** $a$ true forces $b$ and $c$ false, which force $d$ true: $1,2$ above and $2,1$ below.
---
**The sudoku.** $9^3=729$ letters. Every cell has at least one number: $81$ clauses. In each of the $27$ zones, for every number, at most one of any two cells contains it: $27\cdot 9\cdot 36=8748$ clauses. A solver gets through it in an instant.
:::

## Did you get it? {#domande}

::: domanda Unit propagation
During a search the clauses $\lnot q$, $p\lor q$, $\lnot p\lor r$ remain. What can be derived without guessing?
(x) $q$ false, $p$ true, $r$ true. | Every simplification produces a new unit clause.
( ) Only $q$ false. | Once $q$ is removed from the second, $p$ remains, which is a unit clause.
( ) That the formula is unsatisfiable. | No clause becomes empty.
:::

::: domanda Conclusion from a false statement
An inhabitant asserts $F$, and we know that $F$ is false. What do we conclude?
( ) Nothing, there may have been a mistake. | On the island a knight always tells the truth.
( ) They are a knight. | A knight asserts only true sentences.
(x) They are a knave. | $a\leftrightarrow F$ with $F$ false gives $a$ false.
:::

::: domanda Actual difficulty and number of variables
For a formula with $300$ letters a solver answers "unsatisfiable" in one second. Is this credible?
( ) No, it would have to try $2^{300}$ rows. | One move can discard an enormous quantity of them.
(x) Yes, if the dead ends come early. | The tree visited can be tiny.
( ) Yes, because the algorithm is fast on every formula. | A method fast on all of them is unknown.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A constraint problem is a formula, and a solution is an assignment that makes it true.
- Clauses joined by "and": every clause is a separate constraint.
- Unit clauses and simplifications avoid trying all the $2^n$ rows, when things go well.
- From every table we obtain a formula, and from the formula a circuit.
:::

**Before this lesson**: [Connectives and quantifiers](unit:logica-2), [Proof techniques](unit:logica-3).

**After this lesson**: [Sets and operations](unit:insiemi-e-relazioni-1), [Shortest paths, networks, PageRank](unit:grafi-e-alberi-4).

**Further reading**: R. Smullyan, *What Is the Name of This Book?*; D. Knuth, *The Art of Computer Programming*, volume 4B, on satisfiability.
