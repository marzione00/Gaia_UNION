---
unit: induzione-e-ricorrenze-2
titolo: Strong induction and the least element principle
sottotitolo: When leaning on the previous case alone is not enough
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Postage with two denominations
A post office has only $4$-cent and $5$-cent stamps. With them we can pay $13=4+4+5$, while $11$ is impossible. Which postages can be composed?
:::

By trying we find $4,5,8,9,10$, then the gap at $11$, then $12,13,14,15,16,\dots$ From $12$ onwards it always seems to work. To prove it, simple induction is awkward: knowing how to pay $n$ says little about $n+1$. It says a lot about $n+4$ instead, because one more stamp is enough. The new case leans on one that is four places back, and the principle must be adapted.

## The idea in words {#idea}

::: idea Leaning on everything that is already certain
When we get to $n$, all the previous cases have already been proved. Nothing obliges us to use only the last one: we can take whichever is needed, one, two, or as many as we like. This is **strong induction**. In exchange the initial cases must be checked carefully, those in which the predecessor we need does not exist yet.
:::

Someone climbing a steep staircase can lean on the step just left, or on a handrail fixed lower down. The handrail helps from the point where it begins; the first steps must be taken without it.

The analogy has two limits.

- A handrail can be useful even if a stretch is missing. In induction a single uncovered case at the beginning brings down all those that lean on it.
- Climbing has a single direction. The same argument can be made going down: suppose that a case fails, take the smallest, and find one that is smaller still.

## The guided experiment {#esperimento}

::: previsione Invariant of breaking a chocolate bar
A bar has $4\times 6$ squares. At every move one piece is taken and broken in two along a line. How many moves are needed to obtain $24$ single squares?
( ) It depends on how it is broken.
( ) $8$, if one is clever.
(x) $23$, whatever one does.
( ) $24$
>>> esito
Every move turns one piece into two: the pieces increase by one. We start from $1$ and end with $24$, hence the moves are $23$, with any strategy. Strong induction arrives at the same point: breaking a piece of $n$ into two of $a$ and $b$ costs $1+(a-1)+(b-1)=n-1$.
:::

::: laboratorio ricorrenze
{"vista":"lineare","p":5,"q":-6,"inizio":[2,5],"quanti":8,"scelte":[{"nome":"start 2, 5","p":5,"q":-6,"inizio":[2,5],"quanti":8},{"nome":"start 2, 4","p":5,"q":-6,"inizio":[2,4],"quanti":8},{"nome":"start 1, 3","p":5,"q":-6,"inizio":[1,3],"quanti":8}]}
---
Every term is five times the previous one minus six times the one before that. With the start $2,5$ compare the terms with $2^n+3^n$. With the other two starts, which formula do you read? What does it teach about the number of initial cases to check?
:::

With $2,5$ we have $2,5,13,35,97,\dots=2^n+3^n$. With $2,4$ we have $2^{n+1}$, with $1,3$ we have $3^n$. The rule is identical and the sequences are different. Whoever checks only the first term, $2$, misses the difference: a rule that looks back **two** places needs **two** base cases.

## The formalism {#formalismo}

::: legge Strong induction
If for every $n\ge n_0$, supposing $P(n_0),P(n_0+1),\dots,P(n-1)$ true, we prove $P(n)$, then $P(n)$ is true for every $n\ge n_0$.
:::

The base case is included in the requirement: for $n=n_0$ the list of hypotheses is empty, and $P(n_0)$ must be proved on its own. In practice it is written like this. If the step uses case $n-k$, the cases from $n_0$ to $n_0+k-1$ are checked by hand, one by one.

::: lettura The stamps, four places back
{"w":420,"h":214,"items":[{"t":"circle","p":[40,96,19],"c":"body","parte":"b"},{"t":"poly","pts":[[59.0,96.0],[58.9,94.3],[58.7,92.7],[58.4,91.1],[57.9,89.5],[57.2,88.0],[56.5,86.5],[55.6,85.1],[54.6,83.8],[53.4,82.6],[52.2,81.4],[50.9,80.4],[49.5,79.5],[48.0,78.8],[46.5,78.1],[44.9,77.6],[43.3,77.3],[41.7,77.1],[40.0,77.0],[38.3,77.1],[36.7,77.3],[35.1,77.6],[33.5,78.1],[32.0,78.8],[30.5,79.5],[29.1,80.4],[27.8,81.4],[26.6,82.6],[25.4,83.8],[24.4,85.1],[23.5,86.5],[22.8,88.0],[22.1,89.5],[21.6,91.1],[21.3,92.7],[21.1,94.3],[21.0,96.0],[21.1,97.7],[21.3,99.3],[21.6,100.9],[22.1,102.5],[22.8,104.0],[23.5,105.5],[24.4,106.9],[25.4,108.2],[26.6,109.4],[27.8,110.6],[29.1,111.6],[30.5,112.5],[32.0,113.2],[33.5,113.9],[35.1,114.4],[36.7,114.7],[38.3,114.9],[40.0,115.0],[41.7,114.9],[43.3,114.7],[44.9,114.4],[46.5,113.9],[48.0,113.2],[49.5,112.5],[50.9,111.6],[52.2,110.6],[53.4,109.4],[54.6,108.2],[55.6,106.9],[56.5,105.5],[57.2,104.0],[57.9,102.5],[58.4,100.9],[58.7,99.3],[58.9,97.7],[59.0,96.0]],"close":true,"c":"force","w":2.2,"parte":"b"},{"t":"text","p":[40,101.5],"s":"12","c":"force","size":16,"parte":"b"},{"t":"circle","p":[88,96,19],"c":"body","parte":"b"},{"t":"poly","pts":[[107.0,96.0],[106.9,94.3],[106.7,92.7],[106.4,91.1],[105.9,89.5],[105.2,88.0],[104.5,86.5],[103.6,85.1],[102.6,83.8],[101.4,82.6],[100.2,81.4],[98.9,80.4],[97.5,79.5],[96.0,78.8],[94.5,78.1],[92.9,77.6],[91.3,77.3],[89.7,77.1],[88.0,77.0],[86.3,77.1],[84.7,77.3],[83.1,77.6],[81.5,78.1],[80.0,78.8],[78.5,79.5],[77.1,80.4],[75.8,81.4],[74.6,82.6],[73.4,83.8],[72.4,85.1],[71.5,86.5],[70.8,88.0],[70.1,89.5],[69.6,91.1],[69.3,92.7],[69.1,94.3],[69.0,96.0],[69.1,97.7],[69.3,99.3],[69.6,100.9],[70.1,102.5],[70.8,104.0],[71.5,105.5],[72.4,106.9],[73.4,108.2],[74.6,109.4],[75.8,110.6],[77.1,111.6],[78.5,112.5],[80.0,113.2],[81.5,113.9],[83.1,114.4],[84.7,114.7],[86.3,114.9],[88.0,115.0],[89.7,114.9],[91.3,114.7],[92.9,114.4],[94.5,113.9],[96.0,113.2],[97.5,112.5],[98.9,111.6],[100.2,110.6],[101.4,109.4],[102.6,108.2],[103.6,106.9],[104.5,105.5],[105.2,104.0],[105.9,102.5],[106.4,100.9],[106.7,99.3],[106.9,97.7],[107.0,96.0]],"close":true,"c":"force","w":2.2,"parte":"b"},{"t":"text","p":[88,101.5],"s":"13","c":"force","size":16,"parte":"b"},{"t":"circle","p":[136,96,19],"c":"body","parte":"b"},{"t":"poly","pts":[[155.0,96.0],[154.9,94.3],[154.7,92.7],[154.4,91.1],[153.9,89.5],[153.2,88.0],[152.5,86.5],[151.6,85.1],[150.6,83.8],[149.4,82.6],[148.2,81.4],[146.9,80.4],[145.5,79.5],[144.0,78.8],[142.5,78.1],[140.9,77.6],[139.3,77.3],[137.7,77.1],[136.0,77.0],[134.3,77.1],[132.7,77.3],[131.1,77.6],[129.5,78.1],[128.0,78.8],[126.5,79.5],[125.1,80.4],[123.8,81.4],[122.6,82.6],[121.4,83.8],[120.4,85.1],[119.5,86.5],[118.8,88.0],[118.1,89.5],[117.6,91.1],[117.3,92.7],[117.1,94.3],[117.0,96.0],[117.1,97.7],[117.3,99.3],[117.6,100.9],[118.1,102.5],[118.8,104.0],[119.5,105.5],[120.4,106.9],[121.4,108.2],[122.6,109.4],[123.8,110.6],[125.1,111.6],[126.5,112.5],[128.0,113.2],[129.5,113.9],[131.1,114.4],[132.7,114.7],[134.3,114.9],[136.0,115.0],[137.7,114.9],[139.3,114.7],[140.9,114.4],[142.5,113.9],[144.0,113.2],[145.5,112.5],[146.9,111.6],[148.2,110.6],[149.4,109.4],[150.6,108.2],[151.6,106.9],[152.5,105.5],[153.2,104.0],[153.9,102.5],[154.4,100.9],[154.7,99.3],[154.9,97.7],[155.0,96.0]],"close":true,"c":"force","w":2.2,"parte":"b"},{"t":"text","p":[136,101.5],"s":"14","c":"force","size":16,"parte":"b"},{"t":"circle","p":[184,96,19],"c":"body","parte":"b"},{"t":"poly","pts":[[203.0,96.0],[202.9,94.3],[202.7,92.7],[202.4,91.1],[201.9,89.5],[201.2,88.0],[200.5,86.5],[199.6,85.1],[198.6,83.8],[197.4,82.6],[196.2,81.4],[194.9,80.4],[193.5,79.5],[192.0,78.8],[190.5,78.1],[188.9,77.6],[187.3,77.3],[185.7,77.1],[184.0,77.0],[182.3,77.1],[180.7,77.3],[179.1,77.6],[177.5,78.1],[176.0,78.8],[174.5,79.5],[173.1,80.4],[171.8,81.4],[170.6,82.6],[169.4,83.8],[168.4,85.1],[167.5,86.5],[166.8,88.0],[166.1,89.5],[165.6,91.1],[165.3,92.7],[165.1,94.3],[165.0,96.0],[165.1,97.7],[165.3,99.3],[165.6,100.9],[166.1,102.5],[166.8,104.0],[167.5,105.5],[168.4,106.9],[169.4,108.2],[170.6,109.4],[171.8,110.6],[173.1,111.6],[174.5,112.5],[176.0,113.2],[177.5,113.9],[179.1,114.4],[180.7,114.7],[182.3,114.9],[184.0,115.0],[185.7,114.9],[187.3,114.7],[188.9,114.4],[190.5,113.9],[192.0,113.2],[193.5,112.5],[194.9,111.6],[196.2,110.6],[197.4,109.4],[198.6,108.2],[199.6,106.9],[200.5,105.5],[201.2,104.0],[201.9,102.5],[202.4,100.9],[202.7,99.3],[202.9,97.7],[203.0,96.0]],"close":true,"c":"force","w":2.2,"parte":"b"},{"t":"text","p":[184,101.5],"s":"15","c":"force","size":16,"parte":"b"},{"t":"circle","p":[232,96,19],"c":"body","parte":"n"},{"t":"poly","pts":[[251.0,96.0],[250.9,94.3],[250.7,92.7],[250.4,91.1],[249.9,89.5],[249.2,88.0],[248.5,86.5],[247.6,85.1],[246.6,83.8],[245.4,82.6],[244.2,81.4],[242.9,80.4],[241.5,79.5],[240.0,78.8],[238.5,78.1],[236.9,77.6],[235.3,77.3],[233.7,77.1],[232.0,77.0],[230.3,77.1],[228.7,77.3],[227.1,77.6],[225.5,78.1],[224.0,78.8],[222.5,79.5],[221.1,80.4],[219.8,81.4],[218.6,82.6],[217.4,83.8],[216.4,85.1],[215.5,86.5],[214.8,88.0],[214.1,89.5],[213.6,91.1],[213.3,92.7],[213.1,94.3],[213.0,96.0],[213.1,97.7],[213.3,99.3],[213.6,100.9],[214.1,102.5],[214.8,104.0],[215.5,105.5],[216.4,106.9],[217.4,108.2],[218.6,109.4],[219.8,110.6],[221.1,111.6],[222.5,112.5],[224.0,113.2],[225.5,113.9],[227.1,114.4],[228.7,114.7],[230.3,114.9],[232.0,115.0],[233.7,114.9],[235.3,114.7],[236.9,114.4],[238.5,113.9],[240.0,113.2],[241.5,112.5],[242.9,111.6],[244.2,110.6],[245.4,109.4],[246.6,108.2],[247.6,106.9],[248.5,105.5],[249.2,104.0],[249.9,102.5],[250.4,100.9],[250.7,99.3],[250.9,97.7],[251.0,96.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[232,101.5],"s":"16","c":"force2","size":16,"parte":"n"},{"t":"poly","pts":[[232.0,72.0],[231.2,66.3],[228.7,60.6],[224.7,55.2],[219.1,50.0],[212.2,45.2],[203.9,40.9],[194.4,37.1],[184.0,33.9],[172.7,31.3],[160.8,29.5],[148.5,28.4],[136.0,28.0],[123.5,28.4],[111.2,29.5],[99.3,31.3],[88.0,33.9],[77.6,37.1],[68.1,40.9],[59.8,45.2],[52.9,50.0],[47.3,55.2],[43.3,60.6],[40.8,66.3]],"c":"force3","w":1.8,"parte":"i"},{"t":"text","p":[136,22],"s":"+4","c":"force4","size":15,"parte":"q"},{"t":"circle","p":[280,96,19],"c":"body","parte":"n"},{"t":"poly","pts":[[299.0,96.0],[298.9,94.3],[298.7,92.7],[298.4,91.1],[297.9,89.5],[297.2,88.0],[296.5,86.5],[295.6,85.1],[294.6,83.8],[293.4,82.6],[292.2,81.4],[290.9,80.4],[289.5,79.5],[288.0,78.8],[286.5,78.1],[284.9,77.6],[283.3,77.3],[281.7,77.1],[280.0,77.0],[278.3,77.1],[276.7,77.3],[275.1,77.6],[273.5,78.1],[272.0,78.8],[270.5,79.5],[269.1,80.4],[267.8,81.4],[266.6,82.6],[265.4,83.8],[264.4,85.1],[263.5,86.5],[262.8,88.0],[262.1,89.5],[261.6,91.1],[261.3,92.7],[261.1,94.3],[261.0,96.0],[261.1,97.7],[261.3,99.3],[261.6,100.9],[262.1,102.5],[262.8,104.0],[263.5,105.5],[264.4,106.9],[265.4,108.2],[266.6,109.4],[267.8,110.6],[269.1,111.6],[270.5,112.5],[272.0,113.2],[273.5,113.9],[275.1,114.4],[276.7,114.7],[278.3,114.9],[280.0,115.0],[281.7,114.9],[283.3,114.7],[284.9,114.4],[286.5,113.9],[288.0,113.2],[289.5,112.5],[290.9,111.6],[292.2,110.6],[293.4,109.4],[294.6,108.2],[295.6,106.9],[296.5,105.5],[297.2,104.0],[297.9,102.5],[298.4,100.9],[298.7,99.3],[298.9,97.7],[299.0,96.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[280,101.5],"s":"17","c":"force2","size":16,"parte":"n"},{"t":"poly","pts":[[280.0,72.0],[279.2,66.3],[276.7,60.6],[272.7,55.2],[267.1,50.0],[260.2,45.2],[251.9,40.9],[242.4,37.1],[232.0,33.9],[220.7,31.3],[208.8,29.5],[196.5,28.4],[184.0,28.0],[171.5,28.4],[159.2,29.5],[147.3,31.3],[136.0,33.9],[125.6,37.1],[116.1,40.9],[107.8,45.2],[100.9,50.0],[95.3,55.2],[91.3,60.6],[88.8,66.3]],"c":"force3","w":1.8,"parte":"i"},{"t":"text","p":[184,22],"s":"+4","c":"force4","size":15,"parte":"q"},{"t":"circle","p":[328,96,19],"c":"body","parte":"n"},{"t":"poly","pts":[[347.0,96.0],[346.9,94.3],[346.7,92.7],[346.4,91.1],[345.9,89.5],[345.2,88.0],[344.5,86.5],[343.6,85.1],[342.6,83.8],[341.4,82.6],[340.2,81.4],[338.9,80.4],[337.5,79.5],[336.0,78.8],[334.5,78.1],[332.9,77.6],[331.3,77.3],[329.7,77.1],[328.0,77.0],[326.3,77.1],[324.7,77.3],[323.1,77.6],[321.5,78.1],[320.0,78.8],[318.5,79.5],[317.1,80.4],[315.8,81.4],[314.6,82.6],[313.4,83.8],[312.4,85.1],[311.5,86.5],[310.8,88.0],[310.1,89.5],[309.6,91.1],[309.3,92.7],[309.1,94.3],[309.0,96.0],[309.1,97.7],[309.3,99.3],[309.6,100.9],[310.1,102.5],[310.8,104.0],[311.5,105.5],[312.4,106.9],[313.4,108.2],[314.6,109.4],[315.8,110.6],[317.1,111.6],[318.5,112.5],[320.0,113.2],[321.5,113.9],[323.1,114.4],[324.7,114.7],[326.3,114.9],[328.0,115.0],[329.7,114.9],[331.3,114.7],[332.9,114.4],[334.5,113.9],[336.0,113.2],[337.5,112.5],[338.9,111.6],[340.2,110.6],[341.4,109.4],[342.6,108.2],[343.6,106.9],[344.5,105.5],[345.2,104.0],[345.9,102.5],[346.4,100.9],[346.7,99.3],[346.9,97.7],[347.0,96.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[328,101.5],"s":"18","c":"force2","size":16,"parte":"n"},{"t":"poly","pts":[[328.0,72.0],[327.2,66.3],[324.7,60.6],[320.7,55.2],[315.1,50.0],[308.2,45.2],[299.9,40.9],[290.4,37.1],[280.0,33.9],[268.7,31.3],[256.8,29.5],[244.5,28.4],[232.0,28.0],[219.5,28.4],[207.2,29.5],[195.3,31.3],[184.0,33.9],[173.6,37.1],[164.1,40.9],[155.8,45.2],[148.9,50.0],[143.3,55.2],[139.3,60.6],[136.8,66.3]],"c":"force3","w":1.8,"parte":"i"},{"t":"text","p":[232,22],"s":"+4","c":"force4","size":15,"parte":"q"},{"t":"circle","p":[376,96,19],"c":"body","parte":"n"},{"t":"poly","pts":[[395.0,96.0],[394.9,94.3],[394.7,92.7],[394.4,91.1],[393.9,89.5],[393.2,88.0],[392.5,86.5],[391.6,85.1],[390.6,83.8],[389.4,82.6],[388.2,81.4],[386.9,80.4],[385.5,79.5],[384.0,78.8],[382.5,78.1],[380.9,77.6],[379.3,77.3],[377.7,77.1],[376.0,77.0],[374.3,77.1],[372.7,77.3],[371.1,77.6],[369.5,78.1],[368.0,78.8],[366.5,79.5],[365.1,80.4],[363.8,81.4],[362.6,82.6],[361.4,83.8],[360.4,85.1],[359.5,86.5],[358.8,88.0],[358.1,89.5],[357.6,91.1],[357.3,92.7],[357.1,94.3],[357.0,96.0],[357.1,97.7],[357.3,99.3],[357.6,100.9],[358.1,102.5],[358.8,104.0],[359.5,105.5],[360.4,106.9],[361.4,108.2],[362.6,109.4],[363.8,110.6],[365.1,111.6],[366.5,112.5],[368.0,113.2],[369.5,113.9],[371.1,114.4],[372.7,114.7],[374.3,114.9],[376.0,115.0],[377.7,114.9],[379.3,114.7],[380.9,114.4],[382.5,113.9],[384.0,113.2],[385.5,112.5],[386.9,111.6],[388.2,110.6],[389.4,109.4],[390.6,108.2],[391.6,106.9],[392.5,105.5],[393.2,104.0],[393.9,102.5],[394.4,100.9],[394.7,99.3],[394.9,97.7],[395.0,96.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[376,101.5],"s":"19","c":"force2","size":16,"parte":"n"},{"t":"poly","pts":[[376.0,72.0],[375.2,66.3],[372.7,60.6],[368.7,55.2],[363.1,50.0],[356.2,45.2],[347.9,40.9],[338.4,37.1],[328.0,33.9],[316.7,31.3],[304.8,29.5],[292.5,28.4],[280.0,28.0],[267.5,28.4],[255.2,29.5],[243.3,31.3],[232.0,33.9],[221.6,37.1],[212.1,40.9],[203.8,45.2],[196.9,50.0],[191.3,55.2],[187.3,60.6],[184.8,66.3]],"c":"force3","w":1.8,"parte":"i"},{"t":"text","p":[280,22],"s":"+4","c":"force4","size":15,"parte":"q"},{"t":"poly","pts":[[28,126],[52,126],[52,148],[28,148]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[40,142],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[28,153],[52,153],[52,175],[28,175]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[40,169],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[28,180],[52,180],[52,202],[28,202]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[40,196],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[76,126],[100,126],[100,148],[76,148]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[88,142],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[76,153],[100,153],[100,175],[76,175]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[88,169],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[76,180],[100,180],[100,202],[76,202]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[88,196],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[124,126],[148,126],[148,148],[124,148]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[136,142],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[124,153],[148,153],[148,175],[124,175]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[136,169],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[124,180],[148,180],[148,202],[124,202]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[136,196],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[172,126],[196,126],[196,148],[172,148]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[184,142],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[172,153],[196,153],[196,175],[172,175]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[184,169],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[172,180],[196,180],[196,202],[172,202]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[184,196],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[220,126],[244,126],[244,148],[220,148]],"close":true,"c":"force4","w":1.6,"parte":"q"},{"t":"text","p":[232,142],"s":"4","c":"force4","size":14,"parte":"q"},{"t":"text","p":[232,172],"s":"+ 12","c":"force3","size":14,"parte":"i"},{"t":"poly","pts":[[268,126],[292,126],[292,148],[268,148]],"close":true,"c":"force4","w":1.6,"parte":"q"},{"t":"text","p":[280,142],"s":"4","c":"force4","size":14,"parte":"q"},{"t":"text","p":[280,172],"s":"+ 13","c":"force3","size":14,"parte":"i"},{"t":"poly","pts":[[316,126],[340,126],[340,148],[316,148]],"close":true,"c":"force4","w":1.6,"parte":"q"},{"t":"text","p":[328,142],"s":"4","c":"force4","size":14,"parte":"q"},{"t":"text","p":[328,172],"s":"+ 14","c":"force3","size":14,"parte":"i"},{"t":"poly","pts":[[364,126],[388,126],[388,148],[364,148]],"close":true,"c":"force4","w":1.6,"parte":"q"},{"t":"text","p":[376,142],"s":"4","c":"force4","size":14,"parte":"q"},{"t":"text","p":[376,172],"s":"+ 15","c":"force3","size":14,"parte":"i"}]}
---
$$\parte{b}{12,\,13,\,14,\,15}\qquad\parte{n}{n}=\parte{i}{(n-4)}+\parte{q}{4}$$

[b] $12,\dots,15$ : four base cases, checked by hand: $4{+}4{+}4$, $4{+}4{+}5$, $4{+}5{+}5$, $5{+}5{+}5$
[i] $n-4$ : the case already proved on which we lean
[q] $4$ : the stamp that is added
[n] $n$ : the new case, from $16$ onwards
:::

There is a third way of saying the same thing, often the most convenient in proofs by contradiction.

::: legge Least number principle
Every non-empty set of natural numbers has a smallest element.
:::

It is applied to the set of counterexamples. If a sentence fails for some $n$, there is the **smallest counterexample** $m$: below $m$ everything works, at $m$ it does not. Almost always this is enough to reach an absurdity.

| Form | When it is convenient | Base cases |
|---|---|---|
| simple | case $n+1$ contains case $n$ | one |
| $k$ steps back | the rule looks back $k$ places | $k$ |
| strong | the object splits into two of unpredictable size | one, often |
| least number | we want an absurdity | none, replaced by the minimum |

The four forms prove the same things. Choosing the right one makes the proof readable, and the hypotheses evident.

Beside the four forms there is an idea that always goes with them, the **invariant**: a quantity that every move leaves equal, or changes in a known way. In the chocolate it is the difference between pieces and moves, which is $1$ at the start and stays $1$. Once the invariant is found, induction on the number of moves is one line, and the conclusion holds for any strategy.

::: approfondimento Fermat's infinite descent
Pierre de Fermat used the least number principle in a way he was proud of, and called it infinite descent. Suppose that a problem has a solution in natural numbers, and from it build a smaller one. By repeating we obtain a sequence of naturals that goes down forever, which is impossible. A short example: $\sqrt2$ is irrational. If $\sqrt2=\tfrac pq$, a square of side $p$ has twice the area of the one of side $q$, and a calculation shows that $\tfrac{2q-p}{p-q}$ too equals $\sqrt2$, with denominator $p-q$ positive and less than $q$. From every fraction we obtain one with a smaller denominator, without end: absurd. By descent Fermat proved that the area of a right triangle with integer sides is never a perfect square. A century and a half after his death other mathematicians were still using the same method for particular cases of his last theorem.
:::

## The proofs {#dimostrazione}

**From simple to strong.** Let $Q(n)$ be the sentence "$P$ holds for all numbers from $n_0$ to $n$". If the requirement of strong induction is satisfied, $Q(n_0)$ is true, and from $Q(n)$ follows $P(n+1)$, hence $Q(n+1)$. By simple induction $Q(n)$ always holds, and with it $P(n)$. $\square$

**From strong to least number.** Let $S\subseteq\mathbb N$ have no minimum, and $P(n)$: "$n\notin S$". If $0,\dots,n-1$ are outside $S$ and $n$ were in it, it would be the minimum; hence $n\notin S$. By strong induction $S$ is empty. $\square$

**From least number to simple.** This is the proof of the previous lesson: the circle closes, and the three principles are equivalent. $\square$

## Worked examples {#esempi}

::: esempio Existence of prime factorisation
Prove that every $n\ge2$ is prime or a product of prime numbers.

**Suppose** it true for all numbers from $2$ to $n-1$.

**First case.** $n$ is prime: nothing to do. The base case $n=2$ is included here.

**Second case.** $n=ab$ with $2\le a,b<n$. Both are products of primes by hypothesis, and joining the two lists so is $n$. $\square$

**Why strong.** The factors of $n$ may be anywhere below $n$; about $n-1$ we know everything and it is useless.
:::

::: esempio Closed formula with two base cases
Let $a_0=2$, $a_1=5$, $a_n=5a_{n-1}-6a_{n-2}$. Prove that $a_n=2^n+3^n$.

**The base cases.** $2^0+3^0=2$ and $2^1+3^1=5$.

**The step.** $5\left(2^{n-1}+3^{n-1}\right)-6\left(2^{n-2}+3^{n-2}\right)=2^{n-2}(10-6)+3^{n-2}(15-6)=2^{n-2}\cdot4+3^{n-2}\cdot9$.

**The close.** That is $2^n+3^n$. $\square$ How such a formula is found will be told by the next lesson.
:::

::: esempio Symmetry strategy in a game
Two piles with the same number of stones. In turn, players remove as many stones as they like, from one pile only. Whoever removes the last one wins. Who has a sure plan?

**The strategy.** The second player copies: when $k$ stones are removed from one pile, they remove $k$ from the other.

**Strong induction on the number $n$ of stones per pile.** After a pair of moves the piles are equal, with $n-k<n$ stones. From there the second player wins by hypothesis. If $k=n$, they have just taken the last one.

**Why strong.** The opponent chooses $k$, so we need victory in **all** the smaller cases. $\square$
:::

The program follows the proof about the stamps: four base cases, then one more stamp.

```python The stamps, as in the proof
bases = {12: [4, 4, 4], 13: [4, 4, 5], 14: [4, 5, 5], 15: [5, 5, 5]}

def stamp(n):
    return bases[n] if n in bases else stamp(n - 4) + [4]

for n in (13, 16, 23, 39):
    print(n, stamp(n))
print(all(sum(stamp(n)) == n for n in range(12, 2000)))

impossible = [n for n in range(1, 60)
               if not any((n - 5 * b) % 4 == 0 for b in range(n // 5 + 1))]
print("impossible:", impossible)
>>> uscita
13 [4, 4, 5]
16 [4, 4, 4, 4]
23 [5, 5, 5, 4, 4]
39 [5, 5, 5, 4, 4, 4, 4, 4, 4]
True
impossible: [1, 2, 3, 6, 7, 11]
```

The function contains the proof: the base cases, and leaning on $n-4$. The second part searches exhaustively and finds six impossible postages, the largest being $11$. For stamps of $a$ and $b$ coprime the largest impossible one is always $ab-a-b$, a result of Sylvester.

## Common mistakes {#errori}

::: errore Inductive step invalid for $n=1$
"One horse has a single colour. Given $n+1$ horses, the first $n$ have the same colour and so do the last $n$; the two groups overlap, hence all $n+1$ are the same." The step fails for $n=1$: with two horses the groups are $\{1\}$ and $\{2\}$, with nothing in common. A step must be checked for the smallest $n$ too.
:::

::: errore Insufficient number of base cases
With the stamps, a single base case, $12$, would prove only $12,16,20,\dots$ Every place from which the step draws before the beginning requires a base case.
:::

::: errore Minimum of a set that has none
The principle holds for the natural numbers. The positive rationals have no minimum, and a "smallest counterexample" among the real numbers may not exist.
:::

## Exercises {#esercizi}

::: esercizio Postage of three and five [base]
With stamps of $3$ and $5$ prove that every postage from $8$ up can be composed. How many base cases are needed?
>>> soluzione
**The base cases.** $8=3+5$, $9=3+3+3$, $10=5+5$: three, because the step adds a $3$.
---
**The step.** For $n\ge11$, $n-3\ge8$ can be composed by hypothesis, and $n=(n-3)+3$. $\square$
---
**Comparison with the formula.** $3\cdot5-3-5=7$ is the largest impossible one.
:::

::: esercizio Binary representation [base]
Prove by strong induction that every $n\ge1$ is a sum of distinct powers of $2$.
>>> soluzione
**The move.** Let $2^k$ be the largest power $\le n$. If $n=2^k$, we are done.
---
**The remainder.** Otherwise $n-2^k<2^k$, because $n<2^{k+1}$. By hypothesis $n-2^k$ is a sum of distinct powers, all less than $2^k$. $\square$
:::

::: esercizio Recurrence with a double root [medio]
$a_0=1$, $a_1=4$, $a_n=4a_{n-1}-4a_{n-2}$. Calculate the first six terms, conjecture that $a_n=(n+1)2^n$, and prove it.
>>> soluzione
**The terms.** $1,4,12,32,80,192$, that is $1\cdot1,2\cdot2,3\cdot4,4\cdot8,5\cdot16,6\cdot32$.
---
**The base cases.** $n=0$ and $n=1$, two because the rule looks back two places.
---
**The step.** $4\cdot n\,2^{n-1}-4(n-1)2^{n-2}=2^n\big(2n-(n-1)\big)=(n+1)2^n$. $\square$
:::

::: esercizio Number of matches in a tournament [medio]
In a knockout tournament every match eliminates one player. Prove that with $n$ entrants $n-1$ matches are played, however the draw is made, in two ways: by strong induction and with an invariant.
>>> soluzione
**Strong induction.** With one entrant, zero matches. The final opposes the winners of two parts with $a$ and $b$ entrants, $a+b=n$: the matches are $(a-1)+(b-1)+1=n-1$. $\square$
---
**Invariant.** Players still in the running plus matches played is constant. At the start it equals $n$, at the end $1$ plus the matches. $\square$
:::

::: esercizio Equation $a^2+b^2=3c^2$ [avanzato]
Prove with the least number principle that among the natural numbers the equation $a^2+b^2=3c^2$ has only the solution $a=b=c=0$.
>>> soluzione
**The remainders.** A square divided by $3$ leaves remainder $0$ or $1$, because $(3k\pm1)^2=9k^2\pm6k+1$. If $a^2+b^2$ is a multiple of $3$, the two remainders are $0$: $a=3a'$ and $b=3b'$.
---
**Substitute.** $9a'^2+9b'^2=3c^2$, hence $c^2=3(a'^2+b'^2)$ and $c=3c'$ too.
---
**The smaller solution.** Dividing by $9$: $a'^2+b'^2=3c'^2$. From a solution with $c>0$ we obtain one with $c'=\tfrac c3<c$.
---
**The absurdity.** Take the one with smallest $c>0$: a smaller one exists, a contradiction. Hence $c=0$, and then $a=b=0$. $\square$
:::

## Did you get it? {#domande}

::: domanda Number of bases required by the step
The step of a proof derives $P(n)$ from $P(n-3)$. To conclude from $n=10$ onwards we check by hand:
( ) $P(10)$ | We would obtain only $10,13,16,\dots$
( ) $P(7)$ | Case $7$ serves for $10$; $11$ and $12$ remain uncovered.
(x) $P(10)$, $P(11)$, $P(12)$ | Every larger number reaches one of these, by removing $3$.
:::

::: domanda Choice of the form of induction
We want to prove that a program, which sorts a list by dividing it into two pieces of any length and calling itself on each, is correct. Which form is convenient?
( ) Simple induction on the length. | The pieces may be much shorter than $n-1$.
(x) Strong induction on the length. | The hypothesis covers all smaller lengths.
( ) None: it is enough to try it on many lists. | Trials discover errors; correctness requires an argument.
:::

::: domanda Properties of the minimal counterexample
Let $m$ be the smallest number for which a sentence fails. What do we know about $m-1$, if it is among the cases considered?
(x) The sentence holds for $m-1$. | Otherwise $m$ would have a smaller counterexample.
( ) The sentence fails for $m-1$ too. | It contradicts the choice of $m$.
( ) Nothing, it must be checked separately. | The minimality of $m$ already says so.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Strong induction: to prove $P(n)$ all the previous cases may be used.
- If the step looks back $k$ places, $k$ base cases are needed.
- The smallest counterexample is the quickest way to reach an absurdity.
- An invariant, with induction on the moves, gives conclusions valid for every strategy.
:::

**Before this lesson**: [The principle of induction](unit:induzione-e-ricorrenze-1).

**After this lesson**: [Linear recurrences](unit:induzione-e-ricorrenze-3), [Congruences and inverses](unit:aritmetica-modulare-2).

**Further reading**: R. Graham, D. Knuth and O. Patashnik, *Concrete Mathematics*; A. Engel, *Problem-Solving Strategies*, the chapter on invariants.
