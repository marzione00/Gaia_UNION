---
unit: insiemi-e-relazioni-2
titolo: Relations, functions, classes
sottotitolo: Saying who is linked to whom, and recognising when a link splits everyone into groups
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Duplicate records and transitivity
A hospital has five cards. $1$ and $2$ have the same email address, $2$ and $3$ the same telephone, $4$ and $5$ the same customer code. How many people are there?
:::

If sharing a piece of data means being the same person, cards $1$ and $3$ must be merged, even though all they have in common is an intermediary. The link "they have a piece of data in common" joins two cards at a time. "They are the same person" splits all the cards into groups. The first is easy to check, the second is the one we need, and passing from one to the other is a precise mathematical operation. Relations of these two types appear everywhere: equal fractions written in different ways, hours that repeat, similar triangles.

## The idea in words {#idea}

::: idea A relation is a table of yes and no
Giving a relation means saying, for every pair, whether the link is there. Everything that can be asked is in the table: whether each is linked to itself, whether the link is mutual, whether it passes through intermediaries. When all three things hold, the set splits into **classes**. A **function** is another special case: every element has one arrow, and only one.
:::

Sorting the mail is building a function: every letter goes into one pigeonhole, and only one. The letters that end up in the same pigeonhole form a class. Function and classes are the two faces of the same gesture.

The analogy has two limits.

- Sorting starts from pigeonholes that are already labelled. Often only the link between the letters is known, and the pigeonholes have to be discovered.
- A postman can make mistakes or hesitate. A function assigns the same pigeonhole every time it is asked.

## The guided experiment {#esperimento}

::: previsione Relations that generate a partition
Which of these relations between people splits everyone into separate groups, without overlaps?
( ) "Is a friend of"
( ) "Is taller than"
(x) "Was born in the same year as"
( ) "Lives less than one kilometre from"
>>> esito
With the same year of birth the groups are the years. Friendship and closeness are mutual, and are lost through an intermediary: my friend's friend may be unknown to me, and in a line along a street each is close to the next, while the first and the last are far apart. "Taller" passes through intermediaries, and lacks reciprocity: instead of splitting, it lines people up.
:::

::: laboratorio relazioni
{"vista":"proprieta","scelte":[{"nome":"the five cards","righe":["11000","11100","01100","00011","00011"],"nomi":["1","2","3","4","5"]},{"nome":"same remainder by 3","righe":["100100","010010","001001","100100","010010","001001"],"nomi":["1","2","3","4","5","6"]},{"nome":"less than or equal","righe":["1111","0111","0011","0001"],"nomi":["1","2","3","4"]}]}
---
A lit box in row $a$ and column $b$ is an arrow from $a$ to $b$. In the first example the relation is reflexive and symmetric: what is it missing? Press "transitive" and look at the colours. Then take the second example and switch off a single box: how many properties break?
:::

By adding the missing arrows, the five cards split into $\{1,2,3\}$ and $\{4,5\}$: two people. The operation is called **transitive closure**, and it adds only what is compulsory. The second example already has its three groups, the numbers with the same remainder. The third is of another species, an order.

## The formalism {#formalismo}

A **relation** between $A$ and $B$ is a subset $R$ of $A\times B$. We write $a\,R\,b$ when $(a,b)\in R$. If $A=B$ we speak of a relation **on** $A$, and the properties to check are four.

| Property | Requirement | In the table |
|---|---|---|
| reflexive | $\forall a\;\;a\,R\,a$ | the diagonal is all lit |
| symmetric | $a\,R\,b\to b\,R\,a$ | the table equals its mirror image |
| antisymmetric | $a\,R\,b\land b\,R\,a\to a=b$ | off the diagonal, never a box and its mirror image |
| transitive | $a\,R\,b\land b\,R\,c\to a\,R\,c$ | every path of two arrows has its shortcut |

::: definizione Equivalence and classes
A reflexive, symmetric and transitive relation is an **equivalence relation**, written $a\sim b$. The **class** of $a$ is $[a]=\{x\in A : x\sim a\}$. The set of classes is the **quotient** $A/{\sim}$.
:::

::: legge Equivalences and partitions
The classes of an equivalence cover $A$, and two different classes have no elements in common: they form a **partition**. Conversely, from every partition an equivalence is born, "being in the same part".
:::

::: lettura From numbers to remainders
{"w":420,"h":230,"items":[{"t":"arrow","p":[34,58,54,142],"c":"force","w":2,"parte":"f"},{"t":"circle","p":[34,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[51.0,40.0],[50.9,38.5],[50.7,37.0],[50.4,35.6],[50.0,34.2],[49.4,32.8],[48.7,31.5],[47.9,30.2],[47.0,29.1],[46.0,28.0],[44.9,27.0],[43.8,26.1],[42.5,25.3],[41.2,24.6],[39.8,24.0],[38.4,23.6],[37.0,23.3],[35.5,23.1],[34.0,23.0],[32.5,23.1],[31.0,23.3],[29.6,23.6],[28.2,24.0],[26.8,24.6],[25.5,25.3],[24.2,26.1],[23.1,27.0],[22.0,28.0],[21.0,29.1],[20.1,30.2],[19.3,31.5],[18.6,32.8],[18.0,34.2],[17.6,35.6],[17.3,37.0],[17.1,38.5],[17.0,40.0],[17.1,41.5],[17.3,43.0],[17.6,44.4],[18.0,45.8],[18.6,47.2],[19.3,48.5],[20.1,49.8],[21.0,50.9],[22.0,52.0],[23.1,53.0],[24.2,53.9],[25.5,54.7],[26.8,55.4],[28.2,56.0],[29.6,56.4],[31.0,56.7],[32.5,56.9],[34.0,57.0],[35.5,56.9],[37.0,56.7],[38.4,56.4],[39.8,56.0],[41.2,55.4],[42.5,54.7],[43.8,53.9],[44.9,53.0],[46.0,52.0],[47.0,50.9],[47.9,49.8],[48.7,48.5],[49.4,47.2],[50.0,45.8],[50.4,44.4],[50.7,43.0],[50.9,41.5],[51.0,40.0]],"close":true,"c":"force","w":2.2,"parte":"a"},{"t":"text","p":[34,45.5],"s":"0","c":"force","size":16,"parte":"a"},{"t":"arrow","p":[78,58,184,142],"c":"force2","w":2,"parte":"f"},{"t":"circle","p":[78,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[95.0,40.0],[94.9,38.5],[94.7,37.0],[94.4,35.6],[94.0,34.2],[93.4,32.8],[92.7,31.5],[91.9,30.2],[91.0,29.1],[90.0,28.0],[88.9,27.0],[87.8,26.1],[86.5,25.3],[85.2,24.6],[83.8,24.0],[82.4,23.6],[81.0,23.3],[79.5,23.1],[78.0,23.0],[76.5,23.1],[75.0,23.3],[73.6,23.6],[72.2,24.0],[70.8,24.6],[69.5,25.3],[68.2,26.1],[67.1,27.0],[66.0,28.0],[65.0,29.1],[64.1,30.2],[63.3,31.5],[62.6,32.8],[62.0,34.2],[61.6,35.6],[61.3,37.0],[61.1,38.5],[61.0,40.0],[61.1,41.5],[61.3,43.0],[61.6,44.4],[62.0,45.8],[62.6,47.2],[63.3,48.5],[64.1,49.8],[65.0,50.9],[66.0,52.0],[67.1,53.0],[68.2,53.9],[69.5,54.7],[70.8,55.4],[72.2,56.0],[73.6,56.4],[75.0,56.7],[76.5,56.9],[78.0,57.0],[79.5,56.9],[81.0,56.7],[82.4,56.4],[83.8,56.0],[85.2,55.4],[86.5,54.7],[87.8,53.9],[88.9,53.0],[90.0,52.0],[91.0,50.9],[91.9,49.8],[92.7,48.5],[93.4,47.2],[94.0,45.8],[94.4,44.4],[94.7,43.0],[94.9,41.5],[95.0,40.0]],"close":true,"c":"force2","w":2.2,"parte":"a"},{"t":"text","p":[78,45.5],"s":"1","c":"force2","size":16,"parte":"a"},{"t":"arrow","p":[122,58,314,142],"c":"force3","w":2,"parte":"f"},{"t":"circle","p":[122,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[139.0,40.0],[138.9,38.5],[138.7,37.0],[138.4,35.6],[138.0,34.2],[137.4,32.8],[136.7,31.5],[135.9,30.2],[135.0,29.1],[134.0,28.0],[132.9,27.0],[131.8,26.1],[130.5,25.3],[129.2,24.6],[127.8,24.0],[126.4,23.6],[125.0,23.3],[123.5,23.1],[122.0,23.0],[120.5,23.1],[119.0,23.3],[117.6,23.6],[116.2,24.0],[114.8,24.6],[113.5,25.3],[112.2,26.1],[111.1,27.0],[110.0,28.0],[109.0,29.1],[108.1,30.2],[107.3,31.5],[106.6,32.8],[106.0,34.2],[105.6,35.6],[105.3,37.0],[105.1,38.5],[105.0,40.0],[105.1,41.5],[105.3,43.0],[105.6,44.4],[106.0,45.8],[106.6,47.2],[107.3,48.5],[108.1,49.8],[109.0,50.9],[110.0,52.0],[111.1,53.0],[112.2,53.9],[113.5,54.7],[114.8,55.4],[116.2,56.0],[117.6,56.4],[119.0,56.7],[120.5,56.9],[122.0,57.0],[123.5,56.9],[125.0,56.7],[126.4,56.4],[127.8,56.0],[129.2,55.4],[130.5,54.7],[131.8,53.9],[132.9,53.0],[134.0,52.0],[135.0,50.9],[135.9,49.8],[136.7,48.5],[137.4,47.2],[138.0,45.8],[138.4,44.4],[138.7,43.0],[138.9,41.5],[139.0,40.0]],"close":true,"c":"force3","w":2.2,"parte":"a"},{"t":"text","p":[122,45.5],"s":"2","c":"force3","size":16,"parte":"a"},{"t":"arrow","p":[166,58,80,142],"c":"force","w":2,"parte":"f"},{"t":"circle","p":[166,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[183.0,40.0],[182.9,38.5],[182.7,37.0],[182.4,35.6],[182.0,34.2],[181.4,32.8],[180.7,31.5],[179.9,30.2],[179.0,29.1],[178.0,28.0],[176.9,27.0],[175.8,26.1],[174.5,25.3],[173.2,24.6],[171.8,24.0],[170.4,23.6],[169.0,23.3],[167.5,23.1],[166.0,23.0],[164.5,23.1],[163.0,23.3],[161.6,23.6],[160.2,24.0],[158.8,24.6],[157.5,25.3],[156.2,26.1],[155.1,27.0],[154.0,28.0],[153.0,29.1],[152.1,30.2],[151.3,31.5],[150.6,32.8],[150.0,34.2],[149.6,35.6],[149.3,37.0],[149.1,38.5],[149.0,40.0],[149.1,41.5],[149.3,43.0],[149.6,44.4],[150.0,45.8],[150.6,47.2],[151.3,48.5],[152.1,49.8],[153.0,50.9],[154.0,52.0],[155.1,53.0],[156.2,53.9],[157.5,54.7],[158.8,55.4],[160.2,56.0],[161.6,56.4],[163.0,56.7],[164.5,56.9],[166.0,57.0],[167.5,56.9],[169.0,56.7],[170.4,56.4],[171.8,56.0],[173.2,55.4],[174.5,54.7],[175.8,53.9],[176.9,53.0],[178.0,52.0],[179.0,50.9],[179.9,49.8],[180.7,48.5],[181.4,47.2],[182.0,45.8],[182.4,44.4],[182.7,43.0],[182.9,41.5],[183.0,40.0]],"close":true,"c":"force","w":2.2,"parte":"a"},{"t":"text","p":[166,45.5],"s":"3","c":"force","size":16,"parte":"a"},{"t":"arrow","p":[210,58,210,142],"c":"force2","w":2,"parte":"f"},{"t":"circle","p":[210,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[227.0,40.0],[226.9,38.5],[226.7,37.0],[226.4,35.6],[226.0,34.2],[225.4,32.8],[224.7,31.5],[223.9,30.2],[223.0,29.1],[222.0,28.0],[220.9,27.0],[219.8,26.1],[218.5,25.3],[217.2,24.6],[215.8,24.0],[214.4,23.6],[213.0,23.3],[211.5,23.1],[210.0,23.0],[208.5,23.1],[207.0,23.3],[205.6,23.6],[204.2,24.0],[202.8,24.6],[201.5,25.3],[200.2,26.1],[199.1,27.0],[198.0,28.0],[197.0,29.1],[196.1,30.2],[195.3,31.5],[194.6,32.8],[194.0,34.2],[193.6,35.6],[193.3,37.0],[193.1,38.5],[193.0,40.0],[193.1,41.5],[193.3,43.0],[193.6,44.4],[194.0,45.8],[194.6,47.2],[195.3,48.5],[196.1,49.8],[197.0,50.9],[198.0,52.0],[199.1,53.0],[200.2,53.9],[201.5,54.7],[202.8,55.4],[204.2,56.0],[205.6,56.4],[207.0,56.7],[208.5,56.9],[210.0,57.0],[211.5,56.9],[213.0,56.7],[214.4,56.4],[215.8,56.0],[217.2,55.4],[218.5,54.7],[219.8,53.9],[220.9,53.0],[222.0,52.0],[223.0,50.9],[223.9,49.8],[224.7,48.5],[225.4,47.2],[226.0,45.8],[226.4,44.4],[226.7,43.0],[226.9,41.5],[227.0,40.0]],"close":true,"c":"force2","w":2.2,"parte":"a"},{"t":"text","p":[210,45.5],"s":"4","c":"force2","size":16,"parte":"a"},{"t":"arrow","p":[254,58,340,142],"c":"force3","w":2,"parte":"f"},{"t":"circle","p":[254,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[271.0,40.0],[270.9,38.5],[270.7,37.0],[270.4,35.6],[270.0,34.2],[269.4,32.8],[268.7,31.5],[267.9,30.2],[267.0,29.1],[266.0,28.0],[264.9,27.0],[263.8,26.1],[262.5,25.3],[261.2,24.6],[259.8,24.0],[258.4,23.6],[257.0,23.3],[255.5,23.1],[254.0,23.0],[252.5,23.1],[251.0,23.3],[249.6,23.6],[248.2,24.0],[246.8,24.6],[245.5,25.3],[244.2,26.1],[243.1,27.0],[242.0,28.0],[241.0,29.1],[240.1,30.2],[239.3,31.5],[238.6,32.8],[238.0,34.2],[237.6,35.6],[237.3,37.0],[237.1,38.5],[237.0,40.0],[237.1,41.5],[237.3,43.0],[237.6,44.4],[238.0,45.8],[238.6,47.2],[239.3,48.5],[240.1,49.8],[241.0,50.9],[242.0,52.0],[243.1,53.0],[244.2,53.9],[245.5,54.7],[246.8,55.4],[248.2,56.0],[249.6,56.4],[251.0,56.7],[252.5,56.9],[254.0,57.0],[255.5,56.9],[257.0,56.7],[258.4,56.4],[259.8,56.0],[261.2,55.4],[262.5,54.7],[263.8,53.9],[264.9,53.0],[266.0,52.0],[267.0,50.9],[267.9,49.8],[268.7,48.5],[269.4,47.2],[270.0,45.8],[270.4,44.4],[270.7,43.0],[270.9,41.5],[271.0,40.0]],"close":true,"c":"force3","w":2.2,"parte":"a"},{"t":"text","p":[254,45.5],"s":"5","c":"force3","size":16,"parte":"a"},{"t":"arrow","p":[298,58,106,142],"c":"force","w":2,"parte":"f"},{"t":"circle","p":[298,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[315.0,40.0],[314.9,38.5],[314.7,37.0],[314.4,35.6],[314.0,34.2],[313.4,32.8],[312.7,31.5],[311.9,30.2],[311.0,29.1],[310.0,28.0],[308.9,27.0],[307.8,26.1],[306.5,25.3],[305.2,24.6],[303.8,24.0],[302.4,23.6],[301.0,23.3],[299.5,23.1],[298.0,23.0],[296.5,23.1],[295.0,23.3],[293.6,23.6],[292.2,24.0],[290.8,24.6],[289.5,25.3],[288.2,26.1],[287.1,27.0],[286.0,28.0],[285.0,29.1],[284.1,30.2],[283.3,31.5],[282.6,32.8],[282.0,34.2],[281.6,35.6],[281.3,37.0],[281.1,38.5],[281.0,40.0],[281.1,41.5],[281.3,43.0],[281.6,44.4],[282.0,45.8],[282.6,47.2],[283.3,48.5],[284.1,49.8],[285.0,50.9],[286.0,52.0],[287.1,53.0],[288.2,53.9],[289.5,54.7],[290.8,55.4],[292.2,56.0],[293.6,56.4],[295.0,56.7],[296.5,56.9],[298.0,57.0],[299.5,56.9],[301.0,56.7],[302.4,56.4],[303.8,56.0],[305.2,55.4],[306.5,54.7],[307.8,53.9],[308.9,53.0],[310.0,52.0],[311.0,50.9],[311.9,49.8],[312.7,48.5],[313.4,47.2],[314.0,45.8],[314.4,44.4],[314.7,43.0],[314.9,41.5],[315.0,40.0]],"close":true,"c":"force","w":2.2,"parte":"a"},{"t":"text","p":[298,45.5],"s":"6","c":"force","size":16,"parte":"a"},{"t":"arrow","p":[342,58,236,142],"c":"force2","w":2,"parte":"f"},{"t":"circle","p":[342,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[359.0,40.0],[358.9,38.5],[358.7,37.0],[358.4,35.6],[358.0,34.2],[357.4,32.8],[356.7,31.5],[355.9,30.2],[355.0,29.1],[354.0,28.0],[352.9,27.0],[351.8,26.1],[350.5,25.3],[349.2,24.6],[347.8,24.0],[346.4,23.6],[345.0,23.3],[343.5,23.1],[342.0,23.0],[340.5,23.1],[339.0,23.3],[337.6,23.6],[336.2,24.0],[334.8,24.6],[333.5,25.3],[332.2,26.1],[331.1,27.0],[330.0,28.0],[329.0,29.1],[328.1,30.2],[327.3,31.5],[326.6,32.8],[326.0,34.2],[325.6,35.6],[325.3,37.0],[325.1,38.5],[325.0,40.0],[325.1,41.5],[325.3,43.0],[325.6,44.4],[326.0,45.8],[326.6,47.2],[327.3,48.5],[328.1,49.8],[329.0,50.9],[330.0,52.0],[331.1,53.0],[332.2,53.9],[333.5,54.7],[334.8,55.4],[336.2,56.0],[337.6,56.4],[339.0,56.7],[340.5,56.9],[342.0,57.0],[343.5,56.9],[345.0,56.7],[346.4,56.4],[347.8,56.0],[349.2,55.4],[350.5,54.7],[351.8,53.9],[352.9,53.0],[354.0,52.0],[355.0,50.9],[355.9,49.8],[356.7,48.5],[357.4,47.2],[358.0,45.8],[358.4,44.4],[358.7,43.0],[358.9,41.5],[359.0,40.0]],"close":true,"c":"force2","w":2.2,"parte":"a"},{"t":"text","p":[342,45.5],"s":"7","c":"force2","size":16,"parte":"a"},{"t":"arrow","p":[386,58,366,142],"c":"force3","w":2,"parte":"f"},{"t":"circle","p":[386,40,17],"c":"body","parte":"a"},{"t":"poly","pts":[[403.0,40.0],[402.9,38.5],[402.7,37.0],[402.4,35.6],[402.0,34.2],[401.4,32.8],[400.7,31.5],[399.9,30.2],[399.0,29.1],[398.0,28.0],[396.9,27.0],[395.8,26.1],[394.5,25.3],[393.2,24.6],[391.8,24.0],[390.4,23.6],[389.0,23.3],[387.5,23.1],[386.0,23.0],[384.5,23.1],[383.0,23.3],[381.6,23.6],[380.2,24.0],[378.8,24.6],[377.5,25.3],[376.2,26.1],[375.1,27.0],[374.0,28.0],[373.0,29.1],[372.1,30.2],[371.3,31.5],[370.6,32.8],[370.0,34.2],[369.6,35.6],[369.3,37.0],[369.1,38.5],[369.0,40.0],[369.1,41.5],[369.3,43.0],[369.6,44.4],[370.0,45.8],[370.6,47.2],[371.3,48.5],[372.1,49.8],[373.0,50.9],[374.0,52.0],[375.1,53.0],[376.2,53.9],[377.5,54.7],[378.8,55.4],[380.2,56.0],[381.6,56.4],[383.0,56.7],[384.5,56.9],[386.0,57.0],[387.5,56.9],[389.0,56.7],[390.4,56.4],[391.8,56.0],[393.2,55.4],[394.5,54.7],[395.8,53.9],[396.9,53.0],[398.0,52.0],[399.0,50.9],[399.9,49.8],[400.7,48.5],[401.4,47.2],[402.0,45.8],[402.4,44.4],[402.7,43.0],[402.9,41.5],[403.0,40.0]],"close":true,"c":"force3","w":2.2,"parte":"a"},{"t":"text","p":[386,45.5],"s":"8","c":"force3","size":16,"parte":"a"},{"t":"poly","pts":[[28,146],[132,146],[132,192],[28,192]],"close":true,"c":"force","w":2.6,"parte":"q"},{"t":"text","p":[80,175],"s":"0  3  6","c":"force","size":18,"parte":"q"},{"t":"text","p":[80,216],"s":"remainder 0","c":"force","size":15,"parte":"q"},{"t":"poly","pts":[[158,146],[262,146],[262,192],[158,192]],"close":true,"c":"force2","w":2.6,"parte":"q"},{"t":"text","p":[210,175],"s":"1  4  7","c":"force2","size":18,"parte":"q"},{"t":"text","p":[210,216],"s":"remainder 1","c":"force2","size":15,"parte":"q"},{"t":"poly","pts":[[288,146],[392,146],[392,192],[288,192]],"close":true,"c":"force3","w":2.6,"parte":"q"},{"t":"text","p":[340,175],"s":"2  5  8","c":"force3","size":18,"parte":"q"},{"t":"text","p":[340,216],"s":"remainder 2","c":"force3","size":15,"parte":"q"}]}
---
$$\parte{a}{A}\;\xrightarrow{\;\parte{f}{f}\;}\;\parte{q}{A/{\sim}}\qquad a\sim b\iff f(a)=f(b)$$

[a] $A$ : the numbers from $0$ to $8$, each with its arrow
[f] $f$ : the function that takes the remainder on division by $3$
[q] $A/{\sim}$ : the three classes: whoever ends up in the same pigeonhole is equivalent
:::

A **function** $f:A\to B$ is a relation in which every $a\in A$ has **exactly one** $b\in B$, written $f(a)$. It is worth looking at the same thing from the arrival side.

::: definizione Injective, surjective, bijective
$f$ is **injective** if at most one arrow arrives at every $b$: $f(a)=f(a')\to a=a'$. It is **surjective** if at least one arrives at every $b$. It is **bijective** if exactly one arrives; then the **inverse** $f^{-1}:B\to A$ exists, which travels the arrows backwards.
:::

::: laboratorio relazioni
{"vista":"funzione","scelte":[{"nome":"two arrows meet","righe":["100","001","001"],"x":["a","b","c"],"y":["1","2","3"]},{"nome":"bijective","righe":["010","001","100"],"x":["a","b","c"],"y":["1","2","3"]},{"nome":"four into three","righe":["100","010","001","010"],"x":["a","b","c","d"],"y":["1","2","3"]},{"nome":"three into four","righe":["1000","0100","0001"],"x":["a","b","c"],"y":["1","2","3","4"]}]}
---
In the third example try to make the function injective; in the fourth try to make it surjective. Why is it impossible? In the first, move a single arrow to obtain a one-to-one correspondence.
:::

Between finite sets the arrows count the elements. An injective function from $A$ to $B$ exists only if $|A|\le|B|$; a surjective one, with $A$ non-empty, only if $|A|\ge|B|$. The first observation, read backwards, is the **pigeonhole principle**: if there are more objects than drawers, in one there are at least two. If $|A|=|B|$, injective and surjective are the same thing. In the infinite world this coincidence breaks, and that is the theme of the next lesson.

::: approfondimento Fractions as equivalence classes
What is one half? $\tfrac12$, $\tfrac24$ and $\tfrac{50}{100}$ are different notations, and none has more right to the title than the others. Mathematics answers as follows: take all the pairs $(a,b)$ of integers with $b\neq0$, declare $(a,b)\sim(c,d)$ when $ad=bc$, and call a whole class a **rational number**. One half is the set of all its notations. To add two classes choose a notation of each, do the sum, and take the class of the result. At this point there is a check to be made, the most important one: if the chosen notations change, the result must fall in the same class. We say that the operation is **well defined**. An example that fails: "adding above and below", that is $\tfrac ab\star\tfrac cd=\tfrac{a+c}{b+d}$, gives $\tfrac12\star\tfrac13=\tfrac25$ and $\tfrac24\star\tfrac13=\tfrac37$. Same numbers in, different ones out: it is an operation on notations, and numbers escape it.
:::

## The proofs {#dimostrazione}

**The classes form a partition.** By reflexivity $a\in[a]$, so the classes cover $A$. Suppose that $[a]$ and $[b]$ have a common element $x$: $x\sim a$ and $x\sim b$. By symmetry $a\sim x$, and by transitivity $a\sim b$. Then every $y\sim a$ also satisfies $y\sim b$, and vice versa: $[a]=[b]$. Two classes are either disjoint or equal. $\square$

**The way back.** Given a partition, let $a\sim b$ when they are in the same part. Every element is with itself; if $a$ is with $b$, $b$ is with $a$; if $a$ is with $b$ and $b$ with $c$, the three are in the same part, because $b$ has only one. $\square$

**Finite and equally many.** Let $|A|=|B|=n$ and $f$ injective. The images are $n$ distinct elements of $B$, which has $n$: they are all of them, and $f$ is surjective. Conversely, if $f$ is surjective and two elements had the same image, the images would be at most $n-1$. Absurd. $\square$

## Worked examples {#esempi}

::: esempio Properties of four relations
On the integers: $a\le b$; $a-b$ is even; $a\cdot b>0$; $|a-b|\le1$.

**$a\le b$.** Reflexive, transitive, antisymmetric: an order.

**$a-b$ even.** An equivalence with two classes, even and odd. Transitive because $(a-b)+(b-c)=a-c$.

**$a\cdot b>0$.** Symmetric and transitive; reflexivity fails, because of $0$ only. With $0$ removed, it is an equivalence: positive and negative.

**$|a-b|\le1$.** Reflexive and symmetric. $1$ is linked to $2$, $2$ to $3$, and $1$ is at distance $2$ from $3$: transitivity is missing.
:::

::: esempio Dependence on domain and codomain
$f(x)=x^2$, considered on different sets.

**From $\mathbb R$ to $\mathbb R$.** Neither injective, $f(2)=f(-2)$, nor surjective: the negatives are left out.

**From $[0,\infty)$ to $[0,\infty)$.** Bijective, with inverse $\sqrt y$.

**The moral.** Domain and codomain are part of the function. Changing them changes the answers, with the same formula.
:::

::: esempio Collisions of a hash function
A program computes a fingerprint of $256$ bits for every file. Can it be injective?

**Counting.** The fingerprints are $2^{256}$, the possible files unlimited. By the pigeonhole principle there are different files with the same fingerprint.

**Why it works all the same.** Finding two of them requires, for a good function, a number of attempts of the order of $2^{128}$: nobody has ever succeeded.

**The lesson.** Logic says that the collision exists. Security lies in the cost of finding it, which is another matter.
:::

The program takes the links between the cards and merges the groups one link at a time, instead of computing the whole closure.

```python From links to classes
def classes(elements, links):
    head = {x: x for x in elements}

    def find(x):
        while head[x] != x:
            x = head[x]
        return x

    for a, b in links:
        head[find(a)] = find(b)
    groups = {}
    for x in elements:
        groups.setdefault(find(x), []).append(x)
    return sorted(groups.values())

print(classes(range(1, 6), [(1, 2), (2, 3), (4, 5)]))
print(classes(range(12), [(n, (n + 4) % 12) for n in range(12)]))
>>> uscita
[[1, 2, 3], [4, 5]]
[[0, 4, 8], [1, 5, 9], [2, 6, 10], [3, 7, 11]]
```

Every group has a head, and merging two groups means making one head point to the other. In the second line every hour is linked to the one four hours later: the twelve hours split into four classes of three.

## Common mistakes {#errori}

::: errore Reflexivity inferred from symmetry and transitivity
"If $a\,R\,b$, by symmetry $b\,R\,a$, by transitivity $a\,R\,a$." The step requires that some $b$ linked to $a$ exists. An isolated element may be unrelated even to itself, like $0$ in $a\cdot b>0$.
:::

::: errore Antisymmetry mistaken for lack of symmetry
Equality has both properties. A relation with one mutual pair and one one-way pair has lost both.
:::

::: errore Function confused with injectivity
"Every $x$ has exactly one $y$" is the definition of function; "every $y$ has at most one $x$" is injectivity. The inverse exists when the reversed relation is itself a function.
:::

## Exercises {#esercizi}

::: esercizio Properties read from a table [base]
On $\{1,2,3\}$ let $R=\{(1,1),(2,2),(3,3),(1,2),(2,1),(2,3)\}$. Which properties does it have? Which pairs must be added to make it an equivalence?
>>> soluzione
**The properties.** Reflexive. For symmetry $(3,2)$ is missing. For transitivity, from $(1,2)$ and $(2,3)$, $(1,3)$ is missing. Antisymmetry fails on $(1,2)$ and $(2,1)$.
---
**The closure.** Add $(3,2)$, $(1,3)$ and $(3,1)$: they are all the pairs, and there is a single class.
:::

::: esercizio Classification of functions between integers [base]
Say whether they are injective, surjective or bijective from $\mathbb Z$ to $\mathbb Z$: $n\mapsto n+3$; $n\mapsto 2n$; $n\mapsto\lfloor n/2\rfloor$ (the integer part).
>>> soluzione
**$n+3$.** Bijective, with inverse $n-3$.
---
**$2n$.** Injective; the odd numbers are left out.
---
**$\lfloor n/2\rfloor$.** Surjective, because $k$ is reached from $2k$; $2k+1$ gets there too, so injectivity is missing.
:::

::: esercizio Direction as a class of parallel lines [medio]
Among the lines of the plane, is "having the same direction" an equivalence? And "being perpendicular"? Describe the classes.
>>> soluzione
**The same direction.** Yes. A class is a bundle of parallel lines, and corresponds to an angle in $[0,\pi)$: the quotient can be thought of as the set of directions.
---
**Perpendicular.** Only symmetric. No line is perpendicular to itself, and two perpendiculars to a third are parallel.
:::

::: esercizio Number of equivalence relations [medio]
How many equivalence relations are there on a set of $3$ elements? And on one of $4$?
>>> soluzione
**Count the partitions.** With $3$: a single part, $1$ way; a pair and a single, $3$ ways; three singles, $1$. In all $5$.
---
**With $4$.** All together $1$; three and one $4$; two pairs $3$; a pair and two singles $6$; four singles $1$. In all $15$.
---
**The comparison.** The relations on $4$ elements are $2^{16}=65\,536$: equivalences are extremely rare.
:::

::: esercizio Pigeonhole principle and divisibility [avanzato]
Prove that among any $n+1$ integers there are always two whose difference is divisible by $n$.
>>> soluzione
**The drawers.** The function $f(a)=$ remainder of $a$ divided by $n$ has $n$ possible values, from $0$ to $n-1$.
---
**The objects.** The numbers are $n+1$, more than the drawers: $f$ fails to be injective on them, and two numbers $a,b$ have the same remainder $r$.
---
**The conclusion.** $a=nh+r$ and $b=nk+r$, hence $a-b=n(h-k)$. $\square$
:::

## Did you get it? {#domande}

::: domanda Missing property of a relation
"$x$ and $y$ have at least one parent in common." Among people, why does it fail to be an equivalence?
( ) Reflexivity is missing. | Everyone has their own parents in common with themselves.
( ) Symmetry is missing. | Having something in common is mutual.
(x) Transitivity is missing. | A half-sibling on the mother's side and one on the father's side may be unrelated.
:::

::: domanda Functions between finite sets of equal size
A function from a set of $5$ elements to one of $5$ is surjective. Then:
(x) It is also injective. | With the same finite number of elements the two things coincide.
( ) It may reach the same element twice. | The arrows are five: one wasted would leave someone out.
( ) We need the formula to know. | Counting is enough.
:::

::: domanda Cardinality of the classes
On a set with $12$ elements there is an equivalence, and one class has $5$ elements. What is certain?
( ) All classes have $5$ elements. | The classes may have different sizes, and $12$ has no factor $5$.
( ) There are at least three classes. | They could be two, of $5$ and of $7$.
(x) The other classes contain $7$ elements in all. | The classes are disjoint and cover the set.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A relation is a set of pairs, that is a table of yes and no.
- Reflexive, symmetric, transitive: it is an equivalence, and splits into classes.
- Function: one arrow each. Injective, surjective, bijective are read at the arrival.
- More objects than drawers: in one there are at least two.
:::

**Before this lesson**: [Sets and operations](unit:insiemi-e-relazioni-1).

**After this lesson**: [Cardinality of infinite sets](unit:insiemi-e-relazioni-3), [Arithmetic of residue classes](unit:aritmetica-modulare-1).

**Further reading**: P. Halmos, *Naive Set Theory*, sections 6 to 8; K. Rosen, *Discrete Mathematics and Its Applications*.
