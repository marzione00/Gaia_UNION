---
unit: basi-di-dati-1
titolo: Queries in SQL
sottotitolo: We describe what we want, and the machine finds how to get it: the language of questions to data
volume: Logimachina, galaxy of computer science
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Archive of astronomical observations
A group of enthusiasts notes every night which stars it has seen, who saw them and how bright they were. After a year there are ten thousand rows. The questions come by word of mouth: which stars of Orion have we observed more than once? Which have we never looked at? Who made most of the measurements? For each a program with its loops could be written. Tomorrow the questions will be different. Can we **ask** without programming?
:::

In 1970 Edgar Codd proposed keeping data in simple tables and querying them with a few operations, without saying **how** to carry them out. It seemed slow and theoretical. Today almost every booking, school report, bank account goes through a language born from that idea, called **SQL**.

## The idea in words {#idea}

::: idea Describing the dish, not the recipe
At a restaurant we order "a hot soup without onion". The cook decides which pot to start from. With SQL we do the same: "I want the names of the stars closer than a hundred light years, from the closest". Which row to look at first, and whether to use an index, is decided by the machine, which knows the data better than we do.
:::

A question is built like a workshop with stations. Whole tables come in. The first station joins them, the second discards rows, the third gathers them into groups, the fourth discards groups, the fifth calculates what we want to see, the last puts it in order. Every station receives a table and returns one.

The analogy with the restaurant has two limits.

- A cook interprets. SQL answers the question as **written**: if it is slightly wrong, the answer is plausible and false.
- A menu is read from the top. An SQL question is written starting from `SELECT`, which is one of the last stations to work.

## The guided experiment {#esperimento}

::: previsione Number of rows of a join
The table of stars has $5$ rows, that of observations $7$, each with the number of the observed star. We join them writing next to every observation the data of its star. How many rows does the result have?
( ) $5$
(x) $7$
( ) $12$
( ) $35$
>>> esito
Every observation finds a single star, hence the rows remain seven, wider. A star observed three times appears three times. One never observed disappears. $35$ would be all the possible pairs: the join is that list reduced to the pairs that correspond.
:::

::: laboratorio tabelle
{"vista":"interroga","base":{"stars":{"colonne":["id","name","constellation","light_years"],"righe":[[1,"Sirius","Canis Major",8.6],[2,"Vega","Lyra",25],[3,"Altair","Aquila",17],[4,"Rigel","Orion",860],[5,"Betelgeuse","Orion",550]]},"observations":{"colonne":["star","night","who","brightness"],"righe":[[1,1,"Ada",-1.4],[4,1,"Ada",0.2],[5,1,"Bruno",0.6],[5,2,"Ada",0.8],[2,2,"Carla",0.0],[4,3,"Bruno",0.1],[5,3,"Carla",null]]}},"scelte":[{"nome":"nearby, in order","sql":"SELECT name, light_years FROM stars WHERE light_years < 100 ORDER BY light_years"},{"nome":"who saw Orion","sql":"SELECT name, night, who FROM observations JOIN stars ON star = id WHERE constellation = 'Orion' ORDER BY night"},{"nome":"observed more than once","sql":"SELECT name, COUNT(*) AS times FROM observations JOIN stars ON star = id GROUP BY name HAVING COUNT(*) > 1 ORDER BY times DESC"},{"nome":"never observed","sql":"SELECT name FROM stars LEFT JOIN observations ON star = id WHERE star IS NULL"}]}
---
Run every question one clause at a time. When the groups appear, predict how many there will be before looking. In the last example, which row has empty boxes, and why? Then write yourself: how many observations did each person make?
:::

The working order is different from the writing order: `FROM`, `JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`. Altair, never observed, survives only with `LEFT JOIN`, which keeps every row of the first table and fills what is missing with blanks.

## The formalism {#formalismo}

::: definizione Table, key, reference
A **table** has columns with a name and a type, and a set of rows. A **primary key** is a column, or a group of columns, whose value identifies a single row. A **foreign key** is a column that contains values of the primary key of another table: it is a reference.
:::

| Clause | What it does | In Codd's algebra |
|---|---|---|
| `FROM a JOIN b ON c` | the pairs of rows that satisfy $c$ | $a\bowtie_c b=\sigma_c(a\times b)$ |
| `WHERE p` | keeps the rows for which $p$ is true | $\sigma_p$ |
| `GROUP BY g` | gathers the rows with the same $g$ | $\gamma_g$ |
| `HAVING q` | keeps the groups for which $q$ is true | $\sigma_q$ after $\gamma_g$ |
| `SELECT e` | calculates the wanted columns | $\pi_e$ |
| `ORDER BY`, `LIMIT n` | sorts, keeps the first $n$ | outside the algebra: a set has no order |

::: lettura One question, station by station
{"w":420,"h":240,"items":[{"t":"text","p":[104,32],"s":"FROM","c":"force","size":16,"a":"end","parte":"f"},{"t":"poly","pts":[[120,12],[285,12],[285,40],[120,40]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[132,32],"s":"7","c":"force","size":16,"a":"start","parte":"f"},{"t":"text","p":[295,32],"s":"rows","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[60,39,60,52],"c":"muted","w":1.4},{"t":"text","p":[104,70],"s":"JOIN","c":"force","size":16,"a":"end","parte":"f"},{"t":"poly","pts":[[120,50],[285,50],[285,78],[120,78]],"close":true,"c":"force","w":2,"parte":"f"},{"t":"text","p":[132,70],"s":"7","c":"force","size":16,"a":"start","parte":"f"},{"t":"text","p":[295,70],"s":"wider rows","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[60,77,60,90],"c":"muted","w":1.4},{"t":"text","p":[104,108],"s":"GROUP BY","c":"force2","size":16,"a":"end","parte":"g"},{"t":"poly","pts":[[120,88],[250,88],[250,116],[120,116]],"close":true,"c":"force2","w":2,"parte":"g"},{"t":"text","p":[132,108],"s":"4","c":"force2","size":16,"a":"start","parte":"g"},{"t":"text","p":[260,108],"s":"groups","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[60,115,60,128],"c":"muted","w":1.4},{"t":"text","p":[104,146],"s":"HAVING","c":"force2","size":16,"a":"end","parte":"g"},{"t":"poly","pts":[[120,126],[200,126],[200,154],[120,154]],"close":true,"c":"force2","w":2,"parte":"g"},{"t":"text","p":[132,146],"s":"2","c":"force2","size":16,"a":"start","parte":"g"},{"t":"text","p":[210,146],"s":"groups","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[60,153,60,166],"c":"muted","w":1.4},{"t":"text","p":[104,184],"s":"SELECT","c":"force3","size":16,"a":"end","parte":"s"},{"t":"poly","pts":[[120,164],[200,164],[200,192],[120,192]],"close":true,"c":"force3","w":2,"parte":"s"},{"t":"text","p":[132,184],"s":"2","c":"force3","size":16,"a":"start","parte":"s"},{"t":"text","p":[210,184],"s":"new rows","c":"muted","size":14,"a":"start"},{"t":"arrow","p":[60,191,60,204],"c":"muted","w":1.4},{"t":"text","p":[104,222],"s":"ORDER BY","c":"force4","size":16,"a":"end","parte":"o"},{"t":"poly","pts":[[120,202],[200,202],[200,230],[120,230]],"close":true,"c":"force4","w":2,"parte":"o"},{"t":"text","p":[132,222],"s":"2","c":"force4","size":16,"a":"start","parte":"o"},{"t":"text","p":[210,222],"s":"sorted","c":"muted","size":14,"a":"start"}]}
---
$$\parte{s}{\pi}\Big(\parte{g}{\sigma_{n>1}\big(\gamma_{\text{name}}}(\parte{f}{\text{observations}\bowtie\text{stars}})\parte{g}{\big)}\Big)$$

[f] $\bowtie$ : seven observations, each with the data of its star
[g] $\gamma,\;\sigma$ : four groups, one per observed star; two with more than one row remain
[s] $\pi$ : every group becomes one row: the name and how many times
[o] order : Betelgeuse with $3$, then Rigel with $2$
:::

**The blank.** `NULL` means "unknown value". A comparison with the unknown gives a third result, neither true nor false, and `WHERE` keeps only what is **true**. To look for blanks we write `IS NULL`. The summary functions, `COUNT(column)`, `SUM`, `AVG`, skip them; `COUNT(*)` counts the rows anyway.

::: legge Three-valued logic
With $T$ true, $F$ false and $?$ unknown: $T\land{?}={?}$, $\;F\land{?}=F$, $\;T\lor{?}=T$, $\;F\lor{?}={?}$, $\;\lnot{?}={?}$. The result is certain only when it would be the same with any value in place of the blank.
:::

::: approfondimento Birth of SQL
Codd worked at IBM, which already sold a database of a different type: the data formed a tree, and programs walked inside it one step at a time. Tables were seen as a threat to that product. Two researchers, Donald Chamberlin and Raymond Boyce, looked for a way of writing Codd's questions without mathematical symbols, readable by people who do not program, and in 1974 published SEQUEL, later shortened to SQL. Relational Software, a small company that had read the articles, sold the first product in 1979, before IBM; today it is called Oracle. Codd received the Turing award in 1981. Since then the language has been declared outdated many times, and whoever replaced it has usually ended up adding something to it.
:::

## The proofs {#dimostrazione}

**Discarding before or after joining.** If the condition $p$ concerns only the columns of $a$, then $\sigma_p(a\bowtie b)=\sigma_p(a)\bowtie b$. A row of the first side is a pair $(r,s)$ that corresponds, with $p(r)$ true. A row of the second is a pair that corresponds, with $r$ already chosen among those that satisfy $p$. They are the same pairs. $\square$

It looks like a quibble, and it is the reason why SQL can be fast. The machine rewrites the question into an equivalent and cheaper one, joining five rows instead of a million, with the guarantee that the answer is the same.

**An always true condition that loses rows.** "`brightness < 0.5 OR brightness >= 0.5`" seems to hold for everybody. Where `brightness` is blank it becomes ${?}\lor{?}={?}$, and the row is discarded. In two-valued logic $p\lor\lnot p$ is always true; here it stops being so. $\square$

## Worked examples {#esempi}

::: esempio Creation and querying of two tables
Create the two tables, then find the stars observed more than once and those never observed.

**The references.** `star` is a foreign key: the machine rejects an observation of a star missing from the list.

**More than once.** Groups are needed, and the condition concerns the group: `HAVING`.

**Never.** We are looking for an absence. `LEFT JOIN` makes it visible as a blank.
:::

```sql The notebook in tables
CREATE TABLE stars (id INTEGER PRIMARY KEY, name TEXT, constellation TEXT, light_years REAL);
CREATE TABLE observations (star INTEGER REFERENCES stars(id), night INTEGER, who TEXT, brightness REAL);
INSERT INTO stars VALUES (1, 'Sirius', 'Canis Major', 8.6), (2, 'Vega', 'Lyra', 25),
  (3, 'Altair', 'Aquila', 17), (4, 'Rigel', 'Orion', 860), (5, 'Betelgeuse', 'Orion', 550);
INSERT INTO observations VALUES (1, 1, 'Ada', -1.4), (4, 1, 'Ada', 0.2), (5, 1, 'Bruno', 0.6),
  (5, 2, 'Ada', 0.8), (2, 2, 'Carla', 0.0), (4, 3, 'Bruno', 0.1), (5, 3, 'Carla', NULL);

SELECT name, COUNT(*) AS times FROM observations JOIN stars ON star = id
GROUP BY name HAVING COUNT(*) > 1 ORDER BY times DESC;

SELECT name FROM stars LEFT JOIN observations ON star = id WHERE star IS NULL;

INSERT INTO observations VALUES (9, 4, 'Ada', 1.0);
>>> uscita
name | times
Betelgeuse | 3
Rigel | 2
name
Altair
Error: FOREIGN KEY constraint failed
```

The first line of every answer contains the names of the columns. The last statement mentions a star number $9$ that nobody has recorded, and is rejected.

::: esempio Counts with missing values
Betelgeuse has three observations, and in one the brightness is missing. What do `COUNT(*)`, `COUNT(brightness)` and `AVG(brightness)` give?

**The counts.** $3$ rows, $2$ values present.

**The mean.** $(0.6+0.8)/2=0.7$. The blank is excluded from the divisor too. Treating it as zero would give $0.47$, a star brighter than it is.
:::

```sql Blanks and conditions
SELECT COUNT(*) AS n_rows, COUNT(brightness) AS measured, ROUND(AVG(brightness), 2) AS mean
FROM observations WHERE star = 5;

SELECT COUNT(*) AS everything FROM observations;
SELECT COUNT(*) AS below_or_above FROM observations WHERE brightness < 0.5 OR brightness >= 0.5;

SELECT who, COUNT(*) AS how_many FROM observations GROUP BY who ORDER BY how_many DESC, who;
>>> uscita
n_rows | measured | mean
3 | 2 | 0.7
everything
7
below_or_above
6
who | how_many
Ada | 3
Bruno | 2
Carla | 2
```

## Common mistakes {#errori}

::: errore Group condition in `WHERE`
`WHERE COUNT(*) > 1` is rejected: `WHERE` looks at one row at a time, before the groups exist. Conditions on rows go in `WHERE`, those on groups in `HAVING`.
:::

::: errore Sums after a multiple join
If a star has three observations and two photographs, joining the three tables it appears in $3\cdot2=6$ rows, and every sum is inflated. Summarise **before** joining, or count distinct values.
:::

::: errore Comparison with `NULL`
The comparison with the unknown is unknown, even between two blanks: `brightness = NULL` always returns zero rows, without any error. We write `IS NULL`.
:::

## Exercises {#esercizi}

::: esercizio Translation of requests into SQL [base]
Write in SQL: the names of the stars of Orion, from the farthest. Then: on how many different nights did Ada observe?
>>> soluzione
**The first.** `SELECT name FROM stars WHERE constellation = 'Orion' ORDER BY light_years DESC`. Rigel, Betelgeuse.
---
**The second.** `SELECT COUNT(DISTINCT night) FROM observations WHERE who = 'Ada'`. Without `DISTINCT` it would give $3$, the observations; the nights are $2$.
:::

::: esercizio Logical order of the clauses [base]
In the data of the example, how many rows remain after each clause of `SELECT who, COUNT(*) FROM observations WHERE brightness < 0.5 GROUP BY who`?
>>> soluzione
**`FROM`.** $7$.
---
**`WHERE`.** $-1.4$, $0.2$, $0.0$, $0.1$: $4$. The blank is discarded.
---
**`GROUP BY` and `SELECT`.** Three groups: Ada $2$, Bruno $1$, Carla $1$.
:::

::: esercizio Counting with an outer join [medio]
We want, for every star, how many times it has been observed, zero included. Why does `COUNT(*)` with `LEFT JOIN` give a wrong result for Altair? Write the right version.
>>> soluzione
**The flaw.** Altair appears in one row, with blanks on the side of the observations: `COUNT(*)` counts that row and gives $1$.
---
**The right version.** `SELECT name, COUNT(star) AS times FROM stars LEFT JOIN observations ON star = id GROUP BY name`. It counts the values present: Altair $0$, Sirius $1$, Vega $1$, Rigel $2$, Betelgeuse $3$.
:::

::: esercizio Minimum by group [medio]
Brightness is a magnitude: the **smaller** it is, the brighter the star. For every night find the brightest star among those measured. Why is `SELECT night, star, MIN(brightness) … GROUP BY night` ambiguous? How is it got round?
>>> soluzione
**The ambiguity.** In a group there are several stars, and `star` alone does not say which. Many systems reject the question.
---
**The way round.** First calculate the minimum of every night, then join the observations to that table: `SELECT o.night, o.star FROM observations o JOIN (SELECT night, MIN(brightness) AS m FROM observations GROUP BY night) b ON o.night = b.night AND o.brightness = b.m`.
---
**The result.** Night $1$: Sirius. Night $2$: Vega. Night $3$: Rigel. If two stars were equal, both would appear.
:::

::: esercizio Relational division [avanzato]
Find who has observed **all** the stars of Orion. SQL has no "for every". Use a double negation, then a count, and explain why the two roads give the same result. What do they answer if the constellation has no stars?
>>> soluzione
**Double negation.** "Has seen them all" is equivalent to "there is no star of Orion that they have not seen": two nested `NOT EXISTS`. It is the law $\forall x\,P\equiv\lnot\exists x\,\lnot P$.
---
**The count.** Count, for every person, the **distinct** stars of Orion observed, and compare with how many there are: `HAVING COUNT(DISTINCT star) = 2`. The stars seen are a finite subset of those of Orion, and a subset with the same number of elements is the whole set.
---
**The data.** Ada has seen $4$ and $5$, Bruno $5$ and $4$, Carla only $5$: Ada and Bruno.
---
**No stars.** The double negation answers "everybody", because a "for every" over the empty set is true. The count answers "nobody": without rows to group there are no groups. In extreme cases the two roads part. $\square$
:::

## Did you get it? {#domande}

::: domanda Visibility of computed columns
Why in many systems is a column calculated in `SELECT` unusable in `WHERE`?
( ) To avoid confusion between equal names. | The reason is the order in which the clauses act.
(x) Because `WHERE` works before, when that column has yet to be born. | The writing order misleads.
( ) Because `WHERE` accepts only numbers. | It accepts any condition on the rows it receives.
:::

::: domanda Rows excluded by an inner join
Joining customers and orders with `JOIN`, the number of customers in the result is smaller than at the start. What has happened?
( ) Some customers have been deleted. | A question reads and leaves everything as it was.
( ) Customers with many orders have been merged into one. | Those appear several times, once per order.
(x) Those without orders have disappeared. | To keep them `LEFT JOIN` is needed.
:::

::: domanda Missing values in a filter
Ten people, two without a recorded age. `WHERE age <> 30` returns six rows. How many are thirty?
( ) Four. | The two without an age are missing from both sides.
(x) Two, among those with a known age. | $10-2-6=2$; for the unknown the comparison gives "unknown", and the row is discarded.
( ) It is impossible to know from the given numbers. | The rows with a known age are eight, and the sum works out.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- SQL describes the result; the machine chooses how to get it.
- The working order: join, discard rows, group, discard groups, calculate, sort.
- `JOIN` loses whoever has no companion, `LEFT JOIN` keeps them with blanks.
- A blank makes every comparison unknown: we look for it with `IS NULL`.
:::

**Before this lesson**: [Databases, orders, paradoxes](unit:insiemi-e-relazioni-4), [Connectives and quantifiers](unit:logica-2).

**After this lesson**: [Functional dependencies and normal forms](unit:basi-di-dati-2).

**Further reading**: E. Codd, *A Relational Model of Data for Large Shared Data Banks*, 1970; R. Ramakrishnan and J. Gehrke, *Database Management Systems*.
