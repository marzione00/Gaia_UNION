---
unit: basi-di-dati-2
titolo: Functional dependencies and normal forms
sottotitolo: Every fact written once only: how a repetition is discovered, and how a table is split without losing anything
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Redundancy and update anomalies
A school office keeps the exams in a single sheet: id, name, course, room, grade. The physics room changes, and somebody corrects the row in front of them. The other two hundred stay as they were. A newly created course, still without exams, has no place. The only exam of a course is deleted, and with it the room disappears. The data were all right. What was wrong?
:::

The **shape** was wrong. The physics room is a single fact, written two hundred times, and moreover attached to the exams. A good design writes every fact in one place, and makes everybody consult it there.

## The idea in words {#idea}

::: idea An address book in place of slips of paper
You write a friend's number on every slip that concerns her: the one for the party, the one for the dentist, the one for the trip. When she changes number you must find them all again. If you keep an address book, and on the slips write only the name, it is enough to correct one line. The name acts as a reference.
:::

To split well we need to know **what depends on what**. The name depends on the id. The room depends on the course. The grade depends on both. Three dependencies, three address books.

The analogy has two limits.

- Two friends can have the same name. A reference must identify a single row, and this is why codes such as an id are used.
- An address book is consulted by hand. Split tables must be put together again at every question, and putting together costs: at times one chooses to repeat a datum on purpose, knowing it will have to be kept up to date.

## The guided experiment {#esperimento}

::: previsione Closure and keys
We know that the id determines the name, the course determines the room, and id and course together determine the grade. Which group of columns is enough to identify a whole row?
( ) The id.
( ) Id and name.
(x) Id and course.
( ) All five are needed.
>>> esito
From the id we derive the name, from the course the room, from the two together the grade. Everything is determined, and removing either of the two something is missing: it is a **key**. Adding the name to the id does not help, because the name could already be derived.
:::

::: laboratorio tabelle
{"vista":"dipendenze","scelte":[{"nome":"the exams","colonne":["id","name","course","room","grade"],"dipendenze":["id -> name","course -> room","id, course -> grade"],"partenza":["id"]},{"nome":"a chain","colonne":["A","B","C","D","E"],"dipendenze":["A -> B","B -> C","CD -> E"],"partenza":["A"]},{"nome":"three keys","colonne":["A","B","C","D"],"dipendenze":["AB -> C","C -> D","D -> A"],"partenza":["C"]}]}
---
Touch the columns and watch the arrows light up. Find all the keys of the second and third examples. Which arrows start from columns that alone are not a key? They are the points where the table repeats something.
:::

In the chain the only key is $AD$: $A$ gives $B$, which gives $C$, which with $D$ gives $E$. In the third example the keys are three, $AB$, $BC$ and $BD$, and $B$ is in all of them because no arrow reaches it: what cannot be derived must be chosen.

## The formalism {#formalismo}

::: definizione Functional dependency
In a table the group of columns $X$ **determines** $Y$, written $X\to Y$, if two rows with the same values in $X$ necessarily have the same values in $Y$. It is a rule about the world described, valid for all rows present and future.
:::

From the known dependencies others are derived. If $A\to B$ and $B\to C$ then $A\to C$. The handiest way of finding them all is the **closure**: we start from $X$ and add what the arrows allow, until nothing changes. The result is written $X^+$.

::: definizione Key, normal form
A group $X$ is a **superkey** if $X^+$ contains all the columns, and is a **key** if no part of it is already one. A table is in **Boyce–Codd normal form** if every dependency $X\to Y$ with $Y\not\subseteq X$ starts from a superkey.
:::

In words: every column says something about the key, the whole key, and nothing else. When an arrow starts from elsewhere, the fact it describes is repeated in every row with the same starting point.

::: legge Decomposition into normal form
If $X\to Y$ violates the normal form, split the table $R$ into two: one with the columns $X\cup Y$, the other with all except those of $Y$ outside $X$. Repeat on each, until no arrow violates the rule.
:::

::: lettura One table, three address books
{"w":420,"h":268,"items":[{"t":"poly","pts":[[38,34],[122,34],[122,62],[38,62]],"close":true,"c":"muted","w":2,"parte":"t"},{"t":"text","p":[80.0,53],"s":"id","c":"muted","size":14,"parte":"t"},{"t":"line","p":[46,57,114,57],"c":"muted","w":1.6,"parte":"t"},{"t":"poly","pts":[[122,34],[184,34],[184,62],[122,62]],"close":true,"c":"muted","w":2,"parte":"t"},{"t":"text","p":[153.0,53],"s":"name","c":"muted","size":14,"parte":"t"},{"t":"poly","pts":[[184,34],[250,34],[250,62],[184,62]],"close":true,"c":"muted","w":2,"parte":"t"},{"t":"text","p":[217.0,53],"s":"course","c":"muted","size":14,"parte":"t"},{"t":"line","p":[192,57,242,57],"c":"muted","w":1.6,"parte":"t"},{"t":"poly","pts":[[250,34],[316,34],[316,62],[250,62]],"close":true,"c":"muted","w":2,"parte":"t"},{"t":"text","p":[283.0,53],"s":"room","c":"muted","size":14,"parte":"t"},{"t":"poly","pts":[[316,34],[382,34],[382,62],[316,62]],"close":true,"c":"muted","w":2,"parte":"t"},{"t":"text","p":[349.0,53],"s":"grade","c":"muted","size":14,"parte":"t"},{"t":"text","p":[210,22],"s":"one table, repeated data","c":"muted","size":14,"parte":"t"},{"t":"poly","pts":[[20,134],[104,134],[104,162],[20,162]],"close":true,"c":"force","w":2,"parte":"s"},{"t":"text","p":[62.0,153],"s":"id","c":"force","size":14,"parte":"s"},{"t":"line","p":[28,157,96,157],"c":"force","w":1.6,"parte":"s"},{"t":"poly","pts":[[104,134],[166,134],[166,162],[104,162]],"close":true,"c":"force","w":2,"parte":"s"},{"t":"text","p":[135.0,153],"s":"name","c":"force","size":14,"parte":"s"},{"t":"poly","pts":[[262,134],[328,134],[328,162],[262,162]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[295.0,153],"s":"course","c":"force2","size":14,"parte":"c"},{"t":"line","p":[270,157,320,157],"c":"force2","w":1.6,"parte":"c"},{"t":"poly","pts":[[328,134],[394,134],[394,162],[328,162]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[361.0,153],"s":"room","c":"force2","size":14,"parte":"c"},{"t":"poly","pts":[[104,204],[188,204],[188,232],[104,232]],"close":true,"c":"force3","w":2,"parte":"e"},{"t":"text","p":[146.0,223],"s":"id","c":"force3","size":14,"parte":"e"},{"t":"line","p":[112,227,180,227],"c":"force3","w":1.6,"parte":"e"},{"t":"poly","pts":[[188,204],[254,204],[254,232],[188,232]],"close":true,"c":"force3","w":2,"parte":"e"},{"t":"text","p":[221.0,223],"s":"course","c":"force3","size":14,"parte":"e"},{"t":"line","p":[196,227,246,227],"c":"force3","w":1.6,"parte":"e"},{"t":"poly","pts":[[254,204],[316,204],[316,232],[254,232]],"close":true,"c":"force3","w":2,"parte":"e"},{"t":"text","p":[285.0,223],"s":"grade","c":"force3","size":14,"parte":"e"},{"t":"arrow","p":[130,66,94,130],"c":"force","w":2,"parte":"s"},{"t":"arrow","p":[282,66,320,130],"c":"force2","w":2,"parte":"c"},{"t":"arrow","p":[206,66,210,200],"c":"force3","w":2,"parte":"e"},{"t":"line","p":[146,204,84,164],"c":"force","w":1.4,"dash":true,"parte":"k"},{"t":"line","p":[221,204,286,164],"c":"force2","w":1.4,"dash":true,"parte":"k"},{"t":"text","p":[210,256],"s":"the underlined columns are keys","c":"muted","size":14}]}
---
$$\parte{s}{\text{id}\to\text{name}}\qquad\parte{c}{\text{course}\to\text{room}}\qquad\parte{e}{\text{id, course}\to\text{grade}}$$

[t] at the top : the single table: the key is the pair, and two arrows start from one half only
[s] id : the students: one row each, the name written once
[c] course : the courses: one room each, even for a course still without exams
[e] grade : the exams: what concerns the pair
[k] references : the foreign keys: an exam can mention only existing students and courses
:::

Tables are usually born earlier, from a drawing of the **things** and their **relationships**. Students and courses are things, and each becomes a table. A "one to many" relationship, such as a department with its employees, becomes a column on the side of the many. A "many to many" relationship, such as students and courses, becomes a table of its own with the two keys, and it is there that the information about the relationship is written.

::: approfondimento Boyce-Codd form and lost dependencies
A table says which teacher of which course each student follows. Every teacher gives one course only, hence "teacher $\to$ course". And a student has one teacher per course, hence "student, course $\to$ teacher". The first arrow violates the normal form. Splitting into (teacher, course) and (student, teacher) the repetitions disappear, and yet the **second** rule can no longer be checked in a single table: nothing prevents assigning two physics teachers to a student. There is a slightly more permissive form, the **third**, which tolerates arrows pointing at columns of some key: it can always be reached keeping every rule within a table. The choice between the two is between zero repetitions and zero cross checks.
:::

## The proofs {#dimostrazione}

**The closure finds everything.** Every step of the algorithm adds columns determined by those already present, hence $X\to X^+$ holds. It remains to see that none escapes. Let $Z$ be a column outside $X^+$. Build a table of two rows, equal on the columns of $X^+$ and different on all the others. It respects every given dependency $U\to V$: if $U\subseteq X^+$ then $V$ is there too, because the algorithm would have added it; otherwise the two rows already differ in $U$. And yet the rows agree in $X$ and differ in $Z$. Hence $X\to Z$ does not follow from the given rules. $\square$

**Splitting without losing.** Let $R$ be a table with columns $X,Y,W$ and let $X\to Y$ hold. Then joining $\pi_{XY}(R)$ and $\pi_{XW}(R)$ again we obtain exactly $R$. Every row of $R$ is found again, joining its two parts. Conversely, a row $(x,y,w)$ of the join is born from $(x,y,w')$ and $(x,y',w)$ in $R$. They have the same $x$, hence $y=y'$, and $(x,y,w)$ is a row of $R$. $\square$

Without the dependency the join can **invent** rows. With student, sport, language, splitting into (student, sport) and (student, language), whoever practises two sports and studies two languages comes back with four rows. If the rows were two, two are false.

## Worked examples {#esempi}

::: esempio Normalisation of a library
A library notes: code of the book, title, publisher, city of the publisher, reader, date of the loan. The following hold: code $\to$ title, publisher; publisher $\to$ city; code, date $\to$ reader. Find the key and split.

**The key.** Code and date: they give title and publisher, then the city, then the reader. No arrow reaches code or date, hence every key contains them: it is the only one.

**The flaws.** The first two arrows start from parts that are not keys.

**The splitting.** Publishers (publisher, city). Books (code, title, publisher). Loans (code, date, reader). Three different facts, three tables.
:::

::: esempio Constraints declared in the tables
Declared keys become automatic checks. The three tables of the exams, with one right row and three wrong ones.
:::

```sql Tables that reject mistakes
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE courses (course TEXT PRIMARY KEY, room TEXT);
CREATE TABLE exams (
  id INTEGER REFERENCES students(id),
  course TEXT REFERENCES courses(course),
  grade INTEGER CHECK (grade BETWEEN 18 AND 30),
  PRIMARY KEY (id, course)
);
INSERT INTO students VALUES (101, 'Ada'), (102, 'Bruno');
INSERT INTO courses VALUES ('physics', 'A1'), ('logic', 'B2');
INSERT INTO exams VALUES (101, 'physics', 28);
INSERT INTO exams VALUES (101, 'physics', 30);
INSERT INTO exams VALUES (103, 'physics', 25);
INSERT INTO exams VALUES (102, 'logic', 31);

UPDATE courses SET room = 'C3' WHERE course = 'physics';
SELECT name, course, room, grade FROM exams JOIN students USING (id) JOIN courses USING (course);
>>> uscita
Error: UNIQUE constraint failed: exams.id, exams.course
Error: FOREIGN KEY constraint failed
Error: CHECK constraint failed: grade BETWEEN 18 AND 30
name | course | room | grade
Ada | physics | C3 | 28
```

The three rejections say, in order: that exam is already there, that student is missing, that grade is off the scale. The change of room is a single row, and the final question puts the tables together as if the single sheet still existed.

The following program does the designer's work: closure, keys, and automatic splitting.

```python Keys and automatic splitting
from itertools import combinations

def closure(X, rules):
    X = set(X)
    while any(U <= X and not V <= X for U, V in rules):
        for U, V in rules:
            if U <= X:
                X |= V
    return X

def keys(R, rules):
    found = []
    for k in range(1, len(R) + 1):
        for X in map(set, combinations(sorted(R), k)):
            if closure(X, rules) >= R and not any(K <= X for K in found):
                found.append(X)
    return found

def split(R, rules):
    for k in range(1, len(R)):
        for X in map(set, combinations(sorted(R), k)):
            C = closure(X, rules) & R
            if X < C < R:
                return split(C, rules) + split(R - (C - X), rules)
    return [R]

def read(text):
    return [tuple(map(set, r.split(">"))) for r in text.split()]

for R, text in (("ABCDE", "A>B B>C CD>E"), ("ABCD", "AB>C C>D D>A"), ("SCI", "SC>I I>C")):
    rules = read(text)
    print(R, ["".join(sorted(K)) for K in keys(set(R), rules)],
          ["".join(sorted(T)) for T in split(set(R), rules)])
>>> uscita
ABCDE ['AD'] ['BC', 'AB', 'ADE']
ABCD ['AB', 'BC', 'BD'] ['AD', 'CD', 'BC']
SCI ['CS', 'IS'] ['CI', 'IS']
```

The last line is the case of the box above, with $S$ student, $C$ course, $I$ instructor: two keys, and a splitting in which the rule $SC\to I$ stays astride two tables.

## Common mistakes {#errori}

::: errore Dependencies inferred from present data
In a list of ten people no surname is repeated, and one concludes that the surname determines the person. At the eleventh the program breaks. The dependencies are asked of whoever knows the subject; the data can only refute them.
:::

::: errore List in a single cell
A column `courses` containing "physics, logic" prevents searching, counting and linking. A relationship with many elements wants a table of its own, with one row for each.
:::

::: errore Key subject to change
An e-mail address or a telephone number seem unique. When they change all the references must be corrected. A code without meaning stays valid for ever.
:::

## Exercises {#esercizi}

::: esercizio Computation of closures and keys [base]
With $A\to B$, $\;BC\to D$, $\;D\to E$, find $A^+$, $\;AC^+$ and all the keys of $ABCDE$.
>>> soluzione
**The closures.** $A^+=AB$. $\;AC^+=ACBDE$, everything.
---
**The keys.** No arrow reaches $A$ or $C$: every key contains them, and together they are enough. The only one is $AC$.
:::

::: esercizio Dependency causing a repetition [base]
A table has postcode, city, street, number, inhabitant. With the rules postcode $\to$ city, and street, number, postcode $\to$ inhabitant, which fact is repeated? How is it split?
>>> soluzione
**The repetition.** The city is rewritten for every house with the same postcode: the arrow postcode $\to$ city starts from a part of the key.
---
**The splitting.** (postcode, city) and (postcode, street, number, inhabitant).
:::

::: esercizio Design of the tables of a cinema [medio]
A cinema has halls with a number of seats, films with title and length, screenings of a film in a hall at a certain time, and tickets for a screening, each with a seat. Which tables, keys and references are needed? How is selling the same seat twice prevented?
>>> soluzione
**The tables.** Halls (**hall**, seats). Films (**film**, title, length). Screenings (**screening**, film, hall, time). Tickets (**screening, seat**, price).
---
**The references.** Screenings to films and halls, tickets to screenings.
---
**The prohibition.** The key of the tickets is the pair screening and seat: a second sale is rejected. In the same way, hall and time together must be declared unique among the screenings.
:::

::: esercizio Lossy decomposition [medio]
The table (student, sport, language) contains (Ada, sailing, English) and (Ada, swimming, Greek). It is split into (student, sport) and (student, language). What do we get putting them together again? In which real situation would the split instead be correct?
>>> soluzione
**Putting together.** Four rows: sailing and swimming, each with English and Greek. Two are invented, and which were true is lost.
---
**When it is correct.** If sports and languages are **independent** facts, and the single row meant only "Ada practises this and studies that". Then the initial table should have contained all four combinations, and the split removes the repetition. If instead the row meant "Ada sails with an English coach", the two values must be kept together.
:::

::: esercizio Normal form of binary tables [avanzato]
Prove that every table with only two columns is in Boyce–Codd normal form, whatever the dependencies. Deduce that the splitting method always ends. Why then not split everything into two-column tables?
>>> soluzione
**Two columns.** Let them be $A$ and $B$. A non-trivial dependency is $A\to B$ or $B\to A$. If $A\to B$ holds, then $A^+=AB$ and $A$ is a superkey; the same for the other. An empty starting point would mean a constant column, a case treated separately. No arrow violates the rule.
---
**The end.** Every split produces two tables with fewer columns than the initial one. On reaching two columns we certainly stop. $\square$
---
**Why not.** Splitting where a dependency is missing invents rows on putting together. And even where it is allowed, every question would cost many joins. We split as much as is needed to remove the repetitions, and then stop.
:::

## Did you get it? {#domande}

::: domanda Meaning of a functional dependency
In a table course $\to$ room holds. What can be said?
( ) The course is a key of the table. | It is so only if it determines all the columns.
(x) Two rows with the same course have the same room. | It is the definition, read on the rows.
( ) Every room hosts one course only. | It would be the opposite arrow.
:::

::: domanda Signs of a table to be split
Which signal indicates that a table should be split?
(x) To correct one fact many rows must be modified. | That fact depends on something that is repeated in the table.
( ) It has many columns. | A hundred columns that all depend on the key are fine together.
( ) It has millions of rows. | Quantity concerns indexes and disks.
:::

::: domanda Many-to-many relationship
An actor plays in many films, a film has many actors. Where is the name of the character written?
( ) In the table of actors. | An actor has a different character for every film.
(x) In a table with actor and film as references. | The character depends on the pair.
( ) In the table of films. | A film has as many characters as actors.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $X\to Y$: same $X$, same $Y$; it is a rule about the world, and the data can only refute it.
- The closure $X^+$ finds the keys.
- Normal form: every arrow starts from a key, and every fact is written once.
- We split following a dependency: in this way putting together gives back the exact table.
:::

**Before this lesson**: [Queries in SQL](unit:basi-di-dati-1), [Relations, functions, classes](unit:insiemi-e-relazioni-2).

**After this lesson**: [Indexes and query plans](unit:basi-di-dati-3).

**Further reading**: R. Ramakrishnan and J. Gehrke, *Database Management Systems*, the chapters on design and normal forms.
