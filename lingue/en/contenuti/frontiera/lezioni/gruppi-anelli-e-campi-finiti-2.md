---
unit: gruppi-anelli-e-campi-finiti-2
titolo: Groups, rings, fields
sottotitolo: Subgroups that divide, generators that are enough by themselves, and structures with two operations
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Possible orders modulo $23$
The powers of a number modulo $23$ return to $1$ after $1$, $2$, $11$ or $22$ steps. Trying all the bases, none returns after $5$, after $7$ or after $10$. What forbids the other numbers?
:::

$1,2,11,22$ are the divisors of $22$, the number of invertible elements. The same thing happens in the symmetries of the square, where we return after $1$, $2$ or $4$ steps, divisors of $8$, and never after $3$. The reason is a single one for all finite groups, whatever the elements are. It is the gain of abstraction: a theorem proved once holds for clocks, polygons, codes and secret keys.

## The idea in words {#idea}

::: idea Tiles all equal
Inside a group there may be smaller ones, the **subgroups**. A subgroup, shifted bodily by an element, produces a copy of itself. The copies are all of the same size and cover the group without overlapping, like tiles. Hence the size of the subgroup **divides** that of the group.
:::

A weekly diary divides the year into equal weeks. The Mondays form the first row; shifting them by one day gives the Tuesdays, and so on. If the year had a number of days that is a multiple of seven the rows would be perfect.

The analogy has two limits.

- The year has a few days left over and the covering is imperfect. In a group the covering is always exact, and from here comes the prohibition.
- A divisor of the number of elements is a candidate, without promises. A group of $12$ elements may lack a subgroup of $6$.

## The guided experiment {#esperimento}

::: previsione Size of a subgroup
A group has $18$ elements. Can it contain a subgroup with $4$ elements?
( ) Yes, $4$ is less than $18$.
( ) It depends on the group.
(x) No, in no case.
( ) Yes, if it is commutative.
>>> esito
The copies of a subgroup of $4$ elements would cover $4,8,12,16,20,\dots$ elements, never $18$. The possible sizes are the divisors: $1,2,3,6,9,18$.
:::

::: laboratorio gruppi
{"vista":"tabella","struttura":"Z6+","scelto":2,"scelte":[{"nome":"remainders by 6, sum","struttura":"Z6+","scelto":2,"classi":true},{"nome":"remainders by 6, product","struttura":"Z6.","scelto":2},{"nome":"invertible by 7, product","struttura":"Z7*","scelto":1},{"nome":"invertible by 12, product","struttura":"Z12*","scelto":1},{"nome":"symmetries of the square","struttura":"D4","scelto":4,"classi":true}]}
---
Choose an element and read what is obtained by repeating it. Switch on the cosets: the table splits into coloured blocks. How many are there, and how large is each? In which structures does a single element generate everything? Why is the second not a group?
:::

In the remainders by $6$ with addition, repeating $2$ gives $\{2,4,0\}$ and two blocks of three; repeating $1$ or $5$ gives everything. With the invertible elements modulo $7$, $3$ or $5$ are enough. With those modulo $12$ no element is enough: it is the mattress again. The remainders by $6$ with multiplication fail because $0$, $2$, $3$ and $4$ lack an inverse.

## The formalism {#formalismo}

::: definizione Subgroup, order, generator
A **subgroup** $H$ of $G$ is a subset that, with the same operation, is a group. The **order** of a finite group is the number of its elements. The **order of an element** $a$ is the smallest $k\ge1$ with $a^k=1$; the powers $\langle a\rangle=\{1,a,\dots,a^{k-1}\}$ form a subgroup of $k$ elements. If $\langle g\rangle=G$ the group is **cyclic** and $g$ is a **generator**.
:::

::: legge Lagrange's theorem
In a finite group the order of every subgroup divides the order of the group. In particular the order of every element divides $|G|$, and $a^{|G|}=1$ for every $a$.
:::

Euler's theorem is a particular case: the invertible elements modulo $n$ form a group of order $\varphi(n)$, hence $a^{\varphi(n)}\equiv1$.

::: lettura A subgroup and its copies
{"w":420,"h":250,"items":[{"t":"poly","pts":[[128.0,30.0],[224.0,126.0],[128.0,222.0],[32.0,126.0]],"close":true,"c":"force","w":2.2,"parte":"h"},{"t":"poly","pts":[[176.0,42.9],[211.1,174.0],[80.0,209.1],[44.9,78.0]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"poly","pts":[[211.1,78.0],[176.0,209.1],[44.9,174.0],[80.0,42.9]],"close":true,"c":"force3","w":2.2,"parte":"c"},{"t":"circle","p":[128.0,30.0,15],"c":"body","parte":"h"},{"t":"poly","pts":[[143.0,30.0],[142.9,28.7],[142.8,27.4],[142.5,26.1],[142.1,24.9],[141.6,23.7],[141.0,22.5],[140.3,21.4],[139.5,20.4],[138.6,19.4],[137.6,18.5],[136.6,17.7],[135.5,17.0],[134.3,16.4],[133.1,15.9],[131.9,15.5],[130.6,15.2],[129.3,15.1],[128.0,15.0],[126.7,15.1],[125.4,15.2],[124.1,15.5],[122.9,15.9],[121.7,16.4],[120.5,17.0],[119.4,17.7],[118.4,18.5],[117.4,19.4],[116.5,20.4],[115.7,21.4],[115.0,22.5],[114.4,23.7],[113.9,24.9],[113.5,26.1],[113.2,27.4],[113.1,28.7],[113.0,30.0],[113.1,31.3],[113.2,32.6],[113.5,33.9],[113.9,35.1],[114.4,36.3],[115.0,37.5],[115.7,38.6],[116.5,39.6],[117.4,40.6],[118.4,41.5],[119.4,42.3],[120.5,43.0],[121.7,43.6],[122.9,44.1],[124.1,44.5],[125.4,44.8],[126.7,44.9],[128.0,45.0],[129.3,44.9],[130.6,44.8],[131.9,44.5],[133.1,44.1],[134.3,43.6],[135.5,43.0],[136.6,42.3],[137.6,41.5],[138.6,40.6],[139.5,39.6],[140.3,38.6],[141.0,37.5],[141.6,36.3],[142.1,35.1],[142.5,33.9],[142.8,32.6],[142.9,31.3],[143.0,30.0]],"close":true,"c":"force","w":2.2,"parte":"h"},{"t":"text","p":[128.0,35.5],"s":"0","c":"force","size":15,"parte":"h"},{"t":"circle","p":[176.0,42.9,15],"c":"body","parte":"c"},{"t":"poly","pts":[[191.0,42.9],[190.9,41.6],[190.8,40.3],[190.5,39.0],[190.1,37.8],[189.6,36.6],[189.0,35.4],[188.3,34.3],[187.5,33.3],[186.6,32.3],[185.6,31.4],[184.6,30.6],[183.5,29.9],[182.3,29.3],[181.1,28.8],[179.9,28.4],[178.6,28.1],[177.3,28.0],[176.0,27.9],[174.7,28.0],[173.4,28.1],[172.1,28.4],[170.9,28.8],[169.7,29.3],[168.5,29.9],[167.4,30.6],[166.4,31.4],[165.4,32.3],[164.5,33.3],[163.7,34.3],[163.0,35.4],[162.4,36.6],[161.9,37.8],[161.5,39.0],[161.2,40.3],[161.1,41.6],[161.0,42.9],[161.1,44.2],[161.2,45.5],[161.5,46.8],[161.9,48.0],[162.4,49.2],[163.0,50.4],[163.7,51.5],[164.5,52.5],[165.4,53.5],[166.4,54.4],[167.4,55.2],[168.5,55.9],[169.7,56.5],[170.9,57.0],[172.1,57.4],[173.4,57.7],[174.7,57.8],[176.0,57.9],[177.3,57.8],[178.6,57.7],[179.9,57.4],[181.1,57.0],[182.3,56.5],[183.5,55.9],[184.6,55.2],[185.6,54.4],[186.6,53.5],[187.5,52.5],[188.3,51.5],[189.0,50.4],[189.6,49.2],[190.1,48.0],[190.5,46.8],[190.8,45.5],[190.9,44.2],[191.0,42.9]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[176.0,48.4],"s":"1","c":"force2","size":15,"parte":"c"},{"t":"circle","p":[211.1,78.0,15],"c":"body","parte":"c"},{"t":"poly","pts":[[226.1,78.0],[226.0,76.7],[225.9,75.4],[225.6,74.1],[225.2,72.9],[224.7,71.7],[224.1,70.5],[223.4,69.4],[222.6,68.4],[221.7,67.4],[220.7,66.5],[219.7,65.7],[218.6,65.0],[217.4,64.4],[216.2,63.9],[215.0,63.5],[213.7,63.2],[212.4,63.1],[211.1,63.0],[209.8,63.1],[208.5,63.2],[207.2,63.5],[206.0,63.9],[204.8,64.4],[203.6,65.0],[202.5,65.7],[201.5,66.5],[200.5,67.4],[199.6,68.4],[198.8,69.4],[198.1,70.5],[197.5,71.7],[197.0,72.9],[196.6,74.1],[196.3,75.4],[196.2,76.7],[196.1,78.0],[196.2,79.3],[196.3,80.6],[196.6,81.9],[197.0,83.1],[197.5,84.3],[198.1,85.5],[198.8,86.6],[199.6,87.6],[200.5,88.6],[201.5,89.5],[202.5,90.3],[203.6,91.0],[204.8,91.6],[206.0,92.1],[207.2,92.5],[208.5,92.8],[209.8,92.9],[211.1,93.0],[212.4,92.9],[213.7,92.8],[215.0,92.5],[216.2,92.1],[217.4,91.6],[218.6,91.0],[219.7,90.3],[220.7,89.5],[221.7,88.6],[222.6,87.6],[223.4,86.6],[224.1,85.5],[224.7,84.3],[225.2,83.1],[225.6,81.9],[225.9,80.6],[226.0,79.3],[226.1,78.0]],"close":true,"c":"force3","w":2.2,"parte":"c"},{"t":"text","p":[211.1,83.5],"s":"2","c":"force3","size":15,"parte":"c"},{"t":"circle","p":[224.0,126.0,15],"c":"body","parte":"h"},{"t":"poly","pts":[[239.0,126.0],[238.9,124.7],[238.8,123.4],[238.5,122.1],[238.1,120.9],[237.6,119.7],[237.0,118.5],[236.3,117.4],[235.5,116.4],[234.6,115.4],[233.6,114.5],[232.6,113.7],[231.5,113.0],[230.3,112.4],[229.1,111.9],[227.9,111.5],[226.6,111.2],[225.3,111.1],[224.0,111.0],[222.7,111.1],[221.4,111.2],[220.1,111.5],[218.9,111.9],[217.7,112.4],[216.5,113.0],[215.4,113.7],[214.4,114.5],[213.4,115.4],[212.5,116.4],[211.7,117.4],[211.0,118.5],[210.4,119.7],[209.9,120.9],[209.5,122.1],[209.2,123.4],[209.1,124.7],[209.0,126.0],[209.1,127.3],[209.2,128.6],[209.5,129.9],[209.9,131.1],[210.4,132.3],[211.0,133.5],[211.7,134.6],[212.5,135.6],[213.4,136.6],[214.4,137.5],[215.4,138.3],[216.5,139.0],[217.7,139.6],[218.9,140.1],[220.1,140.5],[221.4,140.8],[222.7,140.9],[224.0,141.0],[225.3,140.9],[226.6,140.8],[227.9,140.5],[229.1,140.1],[230.3,139.6],[231.5,139.0],[232.6,138.3],[233.6,137.5],[234.6,136.6],[235.5,135.6],[236.3,134.6],[237.0,133.5],[237.6,132.3],[238.1,131.1],[238.5,129.9],[238.8,128.6],[238.9,127.3],[239.0,126.0]],"close":true,"c":"force","w":2.2,"parte":"h"},{"t":"text","p":[224.0,131.5],"s":"3","c":"force","size":15,"parte":"h"},{"t":"circle","p":[211.1,174.0,15],"c":"body","parte":"c"},{"t":"poly","pts":[[226.1,174.0],[226.0,172.7],[225.9,171.4],[225.6,170.1],[225.2,168.9],[224.7,167.7],[224.1,166.5],[223.4,165.4],[222.6,164.4],[221.7,163.4],[220.7,162.5],[219.7,161.7],[218.6,161.0],[217.4,160.4],[216.2,159.9],[215.0,159.5],[213.7,159.2],[212.4,159.1],[211.1,159.0],[209.8,159.1],[208.5,159.2],[207.2,159.5],[206.0,159.9],[204.8,160.4],[203.6,161.0],[202.5,161.7],[201.5,162.5],[200.5,163.4],[199.6,164.4],[198.8,165.4],[198.1,166.5],[197.5,167.7],[197.0,168.9],[196.6,170.1],[196.3,171.4],[196.2,172.7],[196.1,174.0],[196.2,175.3],[196.3,176.6],[196.6,177.9],[197.0,179.1],[197.5,180.3],[198.1,181.5],[198.8,182.6],[199.6,183.6],[200.5,184.6],[201.5,185.5],[202.5,186.3],[203.6,187.0],[204.8,187.6],[206.0,188.1],[207.2,188.5],[208.5,188.8],[209.8,188.9],[211.1,189.0],[212.4,188.9],[213.7,188.8],[215.0,188.5],[216.2,188.1],[217.4,187.6],[218.6,187.0],[219.7,186.3],[220.7,185.5],[221.7,184.6],[222.6,183.6],[223.4,182.6],[224.1,181.5],[224.7,180.3],[225.2,179.1],[225.6,177.9],[225.9,176.6],[226.0,175.3],[226.1,174.0]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[211.1,179.5],"s":"4","c":"force2","size":15,"parte":"c"},{"t":"circle","p":[176.0,209.1,15],"c":"body","parte":"c"},{"t":"poly","pts":[[191.0,209.1],[190.9,207.8],[190.8,206.5],[190.5,205.2],[190.1,204.0],[189.6,202.8],[189.0,201.6],[188.3,200.5],[187.5,199.5],[186.6,198.5],[185.6,197.6],[184.6,196.8],[183.5,196.1],[182.3,195.5],[181.1,195.0],[179.9,194.6],[178.6,194.3],[177.3,194.2],[176.0,194.1],[174.7,194.2],[173.4,194.3],[172.1,194.6],[170.9,195.0],[169.7,195.5],[168.5,196.1],[167.4,196.8],[166.4,197.6],[165.4,198.5],[164.5,199.5],[163.7,200.5],[163.0,201.6],[162.4,202.8],[161.9,204.0],[161.5,205.2],[161.2,206.5],[161.1,207.8],[161.0,209.1],[161.1,210.4],[161.2,211.7],[161.5,213.0],[161.9,214.2],[162.4,215.4],[163.0,216.6],[163.7,217.7],[164.5,218.7],[165.4,219.7],[166.4,220.6],[167.4,221.4],[168.5,222.1],[169.7,222.7],[170.9,223.2],[172.1,223.6],[173.4,223.9],[174.7,224.0],[176.0,224.1],[177.3,224.0],[178.6,223.9],[179.9,223.6],[181.1,223.2],[182.3,222.7],[183.5,222.1],[184.6,221.4],[185.6,220.6],[186.6,219.7],[187.5,218.7],[188.3,217.7],[189.0,216.6],[189.6,215.4],[190.1,214.2],[190.5,213.0],[190.8,211.7],[190.9,210.4],[191.0,209.1]],"close":true,"c":"force3","w":2.2,"parte":"c"},{"t":"text","p":[176.0,214.6],"s":"5","c":"force3","size":15,"parte":"c"},{"t":"circle","p":[128.0,222.0,15],"c":"body","parte":"h"},{"t":"poly","pts":[[143.0,222.0],[142.9,220.7],[142.8,219.4],[142.5,218.1],[142.1,216.9],[141.6,215.7],[141.0,214.5],[140.3,213.4],[139.5,212.4],[138.6,211.4],[137.6,210.5],[136.6,209.7],[135.5,209.0],[134.3,208.4],[133.1,207.9],[131.9,207.5],[130.6,207.2],[129.3,207.1],[128.0,207.0],[126.7,207.1],[125.4,207.2],[124.1,207.5],[122.9,207.9],[121.7,208.4],[120.5,209.0],[119.4,209.7],[118.4,210.5],[117.4,211.4],[116.5,212.4],[115.7,213.4],[115.0,214.5],[114.4,215.7],[113.9,216.9],[113.5,218.1],[113.2,219.4],[113.1,220.7],[113.0,222.0],[113.1,223.3],[113.2,224.6],[113.5,225.9],[113.9,227.1],[114.4,228.3],[115.0,229.5],[115.7,230.6],[116.5,231.6],[117.4,232.6],[118.4,233.5],[119.4,234.3],[120.5,235.0],[121.7,235.6],[122.9,236.1],[124.1,236.5],[125.4,236.8],[126.7,236.9],[128.0,237.0],[129.3,236.9],[130.6,236.8],[131.9,236.5],[133.1,236.1],[134.3,235.6],[135.5,235.0],[136.6,234.3],[137.6,233.5],[138.6,232.6],[139.5,231.6],[140.3,230.6],[141.0,229.5],[141.6,228.3],[142.1,227.1],[142.5,225.9],[142.8,224.6],[142.9,223.3],[143.0,222.0]],"close":true,"c":"force","w":2.2,"parte":"h"},{"t":"text","p":[128.0,227.5],"s":"6","c":"force","size":15,"parte":"h"},{"t":"circle","p":[80.0,209.1,15],"c":"body","parte":"c"},{"t":"poly","pts":[[95.0,209.1],[94.9,207.8],[94.8,206.5],[94.5,205.2],[94.1,204.0],[93.6,202.8],[93.0,201.6],[92.3,200.5],[91.5,199.5],[90.6,198.5],[89.6,197.6],[88.6,196.8],[87.5,196.1],[86.3,195.5],[85.1,195.0],[83.9,194.6],[82.6,194.3],[81.3,194.2],[80.0,194.1],[78.7,194.2],[77.4,194.3],[76.1,194.6],[74.9,195.0],[73.7,195.5],[72.5,196.1],[71.4,196.8],[70.4,197.6],[69.4,198.5],[68.5,199.5],[67.7,200.5],[67.0,201.6],[66.4,202.8],[65.9,204.0],[65.5,205.2],[65.2,206.5],[65.1,207.8],[65.0,209.1],[65.1,210.4],[65.2,211.7],[65.5,213.0],[65.9,214.2],[66.4,215.4],[67.0,216.6],[67.7,217.7],[68.5,218.7],[69.4,219.7],[70.4,220.6],[71.4,221.4],[72.5,222.1],[73.7,222.7],[74.9,223.2],[76.1,223.6],[77.4,223.9],[78.7,224.0],[80.0,224.1],[81.3,224.0],[82.6,223.9],[83.9,223.6],[85.1,223.2],[86.3,222.7],[87.5,222.1],[88.6,221.4],[89.6,220.6],[90.6,219.7],[91.5,218.7],[92.3,217.7],[93.0,216.6],[93.6,215.4],[94.1,214.2],[94.5,213.0],[94.8,211.7],[94.9,210.4],[95.0,209.1]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[80.0,214.6],"s":"7","c":"force2","size":15,"parte":"c"},{"t":"circle","p":[44.9,174.0,15],"c":"body","parte":"c"},{"t":"poly","pts":[[59.9,174.0],[59.8,172.7],[59.7,171.4],[59.4,170.1],[59.0,168.9],[58.5,167.7],[57.9,166.5],[57.2,165.4],[56.4,164.4],[55.5,163.4],[54.5,162.5],[53.5,161.7],[52.4,161.0],[51.2,160.4],[50.0,159.9],[48.8,159.5],[47.5,159.2],[46.2,159.1],[44.9,159.0],[43.6,159.1],[42.3,159.2],[41.0,159.5],[39.8,159.9],[38.6,160.4],[37.4,161.0],[36.3,161.7],[35.3,162.5],[34.3,163.4],[33.4,164.4],[32.6,165.4],[31.9,166.5],[31.3,167.7],[30.8,168.9],[30.4,170.1],[30.1,171.4],[30.0,172.7],[29.9,174.0],[30.0,175.3],[30.1,176.6],[30.4,177.9],[30.8,179.1],[31.3,180.3],[31.9,181.5],[32.6,182.6],[33.4,183.6],[34.3,184.6],[35.3,185.5],[36.3,186.3],[37.4,187.0],[38.6,187.6],[39.8,188.1],[41.0,188.5],[42.3,188.8],[43.6,188.9],[44.9,189.0],[46.2,188.9],[47.5,188.8],[48.8,188.5],[50.0,188.1],[51.2,187.6],[52.4,187.0],[53.5,186.3],[54.5,185.5],[55.5,184.6],[56.4,183.6],[57.2,182.6],[57.9,181.5],[58.5,180.3],[59.0,179.1],[59.4,177.9],[59.7,176.6],[59.8,175.3],[59.9,174.0]],"close":true,"c":"force3","w":2.2,"parte":"c"},{"t":"text","p":[44.9,179.5],"s":"8","c":"force3","size":15,"parte":"c"},{"t":"circle","p":[32.0,126.0,15],"c":"body","parte":"h"},{"t":"poly","pts":[[47.0,126.0],[46.9,124.7],[46.8,123.4],[46.5,122.1],[46.1,120.9],[45.6,119.7],[45.0,118.5],[44.3,117.4],[43.5,116.4],[42.6,115.4],[41.6,114.5],[40.6,113.7],[39.5,113.0],[38.3,112.4],[37.1,111.9],[35.9,111.5],[34.6,111.2],[33.3,111.1],[32.0,111.0],[30.7,111.1],[29.4,111.2],[28.1,111.5],[26.9,111.9],[25.7,112.4],[24.5,113.0],[23.4,113.7],[22.4,114.5],[21.4,115.4],[20.5,116.4],[19.7,117.4],[19.0,118.5],[18.4,119.7],[17.9,120.9],[17.5,122.1],[17.2,123.4],[17.1,124.7],[17.0,126.0],[17.1,127.3],[17.2,128.6],[17.5,129.9],[17.9,131.1],[18.4,132.3],[19.0,133.5],[19.7,134.6],[20.5,135.6],[21.4,136.6],[22.4,137.5],[23.4,138.3],[24.5,139.0],[25.7,139.6],[26.9,140.1],[28.1,140.5],[29.4,140.8],[30.7,140.9],[32.0,141.0],[33.3,140.9],[34.6,140.8],[35.9,140.5],[37.1,140.1],[38.3,139.6],[39.5,139.0],[40.6,138.3],[41.6,137.5],[42.6,136.6],[43.5,135.6],[44.3,134.6],[45.0,133.5],[45.6,132.3],[46.1,131.1],[46.5,129.9],[46.8,128.6],[46.9,127.3],[47.0,126.0]],"close":true,"c":"force","w":2.2,"parte":"h"},{"t":"text","p":[32.0,131.5],"s":"9","c":"force","size":15,"parte":"h"},{"t":"circle","p":[44.9,78.0,15],"c":"body","parte":"c"},{"t":"poly","pts":[[59.9,78.0],[59.8,76.7],[59.7,75.4],[59.4,74.1],[59.0,72.9],[58.5,71.7],[57.9,70.5],[57.2,69.4],[56.4,68.4],[55.5,67.4],[54.5,66.5],[53.5,65.7],[52.4,65.0],[51.2,64.4],[50.0,63.9],[48.8,63.5],[47.5,63.2],[46.2,63.1],[44.9,63.0],[43.6,63.1],[42.3,63.2],[41.0,63.5],[39.8,63.9],[38.6,64.4],[37.4,65.0],[36.3,65.7],[35.3,66.5],[34.3,67.4],[33.4,68.4],[32.6,69.4],[31.9,70.5],[31.3,71.7],[30.8,72.9],[30.4,74.1],[30.1,75.4],[30.0,76.7],[29.9,78.0],[30.0,79.3],[30.1,80.6],[30.4,81.9],[30.8,83.1],[31.3,84.3],[31.9,85.5],[32.6,86.6],[33.4,87.6],[34.3,88.6],[35.3,89.5],[36.3,90.3],[37.4,91.0],[38.6,91.6],[39.8,92.1],[41.0,92.5],[42.3,92.8],[43.6,92.9],[44.9,93.0],[46.2,92.9],[47.5,92.8],[48.8,92.5],[50.0,92.1],[51.2,91.6],[52.4,91.0],[53.5,90.3],[54.5,89.5],[55.5,88.6],[56.4,87.6],[57.2,86.6],[57.9,85.5],[58.5,84.3],[59.0,83.1],[59.4,81.9],[59.7,80.6],[59.8,79.3],[59.9,78.0]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[44.9,83.5],"s":"10","c":"force2","size":15,"parte":"c"},{"t":"circle","p":[80.0,42.9,15],"c":"body","parte":"c"},{"t":"poly","pts":[[95.0,42.9],[94.9,41.6],[94.8,40.3],[94.5,39.0],[94.1,37.8],[93.6,36.6],[93.0,35.4],[92.3,34.3],[91.5,33.3],[90.6,32.3],[89.6,31.4],[88.6,30.6],[87.5,29.9],[86.3,29.3],[85.1,28.8],[83.9,28.4],[82.6,28.1],[81.3,28.0],[80.0,27.9],[78.7,28.0],[77.4,28.1],[76.1,28.4],[74.9,28.8],[73.7,29.3],[72.5,29.9],[71.4,30.6],[70.4,31.4],[69.4,32.3],[68.5,33.3],[67.7,34.3],[67.0,35.4],[66.4,36.6],[65.9,37.8],[65.5,39.0],[65.2,40.3],[65.1,41.6],[65.0,42.9],[65.1,44.2],[65.2,45.5],[65.5,46.8],[65.9,48.0],[66.4,49.2],[67.0,50.4],[67.7,51.5],[68.5,52.5],[69.4,53.5],[70.4,54.4],[71.4,55.2],[72.5,55.9],[73.7,56.5],[74.9,57.0],[76.1,57.4],[77.4,57.7],[78.7,57.8],[80.0,57.9],[81.3,57.8],[82.6,57.7],[83.9,57.4],[85.1,57.0],[86.3,56.5],[87.5,55.9],[88.6,55.2],[89.6,54.4],[90.6,53.5],[91.5,52.5],[92.3,51.5],[93.0,50.4],[93.6,49.2],[94.1,48.0],[94.5,46.8],[94.8,45.5],[94.9,44.2],[95.0,42.9]],"close":true,"c":"force3","w":2.2,"parte":"c"},{"t":"text","p":[80.0,48.4],"s":"11","c":"force3","size":15,"parte":"c"},{"t":"poly","pts":[[254,42],[410,42],[410,76],[254,76]],"close":true,"c":"force","w":2,"parte":"h"},{"t":"text","p":[332,65],"s":"0   3   6   9","c":"force","size":17,"parte":"h"},{"t":"text","p":[332,35],"s":"H","c":"force","size":14,"parte":"h"},{"t":"poly","pts":[[254,104],[410,104],[410,138],[254,138]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[332,127],"s":"1   4   7   10","c":"force2","size":17,"parte":"c"},{"t":"text","p":[332,97],"s":"1 + H","c":"force2","size":14,"parte":"c"},{"t":"poly","pts":[[254,166],[410,166],[410,200],[254,200]],"close":true,"c":"force3","w":2,"parte":"c"},{"t":"text","p":[332,189],"s":"2   5   8   11","c":"force3","size":17,"parte":"c"},{"t":"text","p":[332,159],"s":"2 + H","c":"force3","size":14,"parte":"c"},{"t":"text","p":[332,238],"s":"12 = 3 · 4","c":"ax","size":18,"parte":"n"}]}
---
$$\parte{g}{|G|}=\parte{n}{3}\cdot\parte{h}{|H|}\qquad\parte{c}{xH}=\{xh : h\in\parte{h}{H}\}$$

[h] $H=\{0,3,6,9\}$ : the subgroup, in the clock of $12$ hours
[c] $1+H,\;2+H$ : the copies, or **cosets**: the same drawing, turned by one hour or two
[n] $3$ : how many copies are needed
[g] $12$ : all the elements, each in one copy only
:::

Many structures have **two** operations that cooperate.

::: definizione Ring and field
A **ring** is a set with sum and product such that: with the sum it is a commutative group, with identity $0$; the product is associative and has an identity $1$; $a(b+c)=ab+ac$ and $(b+c)a=ba+ca$ hold. If the product is commutative and every element other than $0$ has an inverse, with $1\neq0$, the ring is a **field**.
:::

| Structure | What it is | What is missing |
|---|---|---|
| $\mathbb Z$ | ring | the inverses, except $\pm1$ |
| $\mathbb Q,\mathbb R,\mathbb C$ | fields | nothing |
| $\mathbb Z_n$, $n$ composite | ring | the inverses of the divisors of $n$ and their multiples |
| $\mathbb Z_p$, $p$ prime | field | nothing: it has $p$ elements |
| $2\times2$ matrices | ring | inverses, and commutative product |
| polynomials with coefficients in a field | ring | the inverses, except the constants |

In a field we can solve first-degree equations, do Gaussian elimination, and a polynomial of degree $n$ has at most $n$ roots. In $\mathbb Z_8$, which is only a ring, $x^2=1$ has four: $1,3,5,7$.

Two groups with the same table, up to names, are called **isomorphic**. The remainders modulo $6$ with addition and the invertible elements modulo $7$ with multiplication are: to $k$ associate $3^k$, and $3^{h+k}=3^h3^k$ turns sums into products. It is the same service that logarithms render to the real numbers.

::: approfondimento Advantages of abstraction
At first sight a definition that ignores what the elements are seems a loss. Emmy Noether, in the 1920s, showed the opposite. Many theorems about numbers, polynomials and curves had long proofs, different case by case. By bringing out which properties were really needed, proofs of pages became proofs of lines and held for all together. She had already done something similar for physics: a theorem of hers from 1918 links every continuous symmetry of the laws to a conserved quantity. If the laws are the same today and tomorrow, energy is conserved; if they are the same here and further away, momentum. Noether taught for a long time in Göttingen without a salary, because she was a woman, and in 1933 she was removed because she was Jewish. The algebra studied today largely has the form that she gave it.
:::

## The proofs {#dimostrazione}

**Lagrange's theorem.** Let $H$ be a subgroup of $G$. Declare $x\sim y$ if $x^{-1}y\in H$. It is an equivalence: $x^{-1}x=1\in H$; if $x^{-1}y\in H$ its inverse $y^{-1}x$ is there too; and $x^{-1}y\cdot y^{-1}z=x^{-1}z$. The class of $x$ is $xH$. The function $h\mapsto xh$ is one-to-one between $H$ and $xH$, because it is inverted by multiplying by $x^{-1}$: all classes have $|H|$ elements. The classes form a partition, hence $|G|$ is their number times $|H|$. $\square$

**The consequence.** If $a$ has order $k$, $\langle a\rangle$ has $k$ elements and $|G|=km$. Then $a^{|G|}=(a^k)^m=1$. $\square$

**In a field a zero product has a zero factor.** If $ab=0$ and $a\neq0$, multiplying by $a^{-1}$ gives $b=0$. $\square$

## Worked examples {#esempi}

::: esempio Orders of the elements modulo thirteen
Which orders are possible for the non-zero elements of $\mathbb Z_{13}$? Is $2$ a generator?

**Lagrange.** The group has $12$ elements: the orders are among $1,2,3,4,6,12$.

**The quick test.** If the order of $2$ were less than $12$, it would divide $6$ or $4$. $2^6=64\equiv12$ and $2^4=16\equiv3$: neither is $1$.

**The conclusion.** $2$ generates everything. Two calculations were enough, instead of twelve.
:::

::: esempio Groups of prime order
What can be said of a group of $7$ elements, knowing nothing else?

**The orders.** They divide $7$: they are $1$ or $7$.

**Any element.** If it is different from the identity it has order $7$, hence it generates everything.

**The conclusion.** The group is cyclic, commutative, and equal to the clock of $7$ hours up to names. No other is possible.
:::

::: esempio Linear system over a finite field
In $\mathbb Z_5$: $\;x+2y=3$, $\;3x+y=2$.

**Elimination.** From the second subtract three times the first: $y-6y=2-9$, that is $-5y=-7$. Modulo $5$: $0\cdot y=3$.

**No solution** in $\mathbb Z_5$, whereas among the rationals $y=\tfrac75$.

**The reason.** The determinant is $1-6=-5\equiv0$. The rules of linear algebra stay the same, and the numbers are different.
:::

The program checks the axioms on a table, lists the orders, and looks for the generators.

```python Orders and generators
from math import gcd

def orders(G, op, one):
    result = {}
    for a in G:
        x, k = a, 1
        while x != one:
            x, k = op(x, a), k + 1
        result[a] = k
    return result

for n in (7, 12, 13, 15):
    U = [a for a in range(1, n) if gcd(a, n) == 1]
    o = orders(U, lambda a, b: a * b % n, 1)
    print(n, "orders", sorted(set(o.values())), "out of", len(U),
          "generators", [a for a in U if o[a] == len(U)] or "none")

print("x*x = 1:", [x for x in range(8) if x * x % 8 == 1], [x for x in range(7) if x * x % 7 == 1])
>>> uscita
7 orders [1, 2, 3, 6] out of 6 generators [3, 5]
12 orders [1, 2] out of 4 generators none
13 orders [1, 2, 3, 4, 6, 12] out of 12 generators [2, 6, 7, 11]
15 orders [1, 2, 4] out of 8 generators none
x*x = 1: [1, 3, 5, 7] [1, 6]
```

For every prime modulus there are always generators, a theorem of Gauss. For composite moduli, like $12$ and $15$, they are usually missing.

## Common mistakes {#errori}

::: errore Converse of Lagrange's theorem
If $H$ is a subgroup, $|H|$ divides $|G|$. That to every divisor there corresponds a subgroup is true for cyclic groups, and false in general.
:::

::: errore $\mathbb Z_4$ mistaken for a field
$2\cdot2\equiv0$ and $2$ has no inverse. A field with $4$ elements exists, and the next lesson builds it in another way.
:::

::: errore Order confused with value
The order of an element counts after how many repetitions we return to the identity. In $\mathbb Z_{12}$ with addition the order of $8$ is $3$, because $8+8+8=24\equiv0$.
:::

## Exercises {#esercizi}

::: esercizio Orders in $\mathbb Z_{12}$ [base]
In $\mathbb Z_{12}$ with addition find the order of $1,2,3,4,6,9$ and all the generators.
>>> soluzione
**The orders.** $12,6,4,3,2,4$: in general $\tfrac{12}{\gcd(a,12)}$.
---
**The generators.** Those of order $12$: $1,5,7,11$. They are the same numbers that are invertible with respect to multiplication.
:::

::: esercizio Classification of rings and fields [base]
Which of $\mathbb Z_9$, $\mathbb Z_{11}$, the numbers $a+b\sqrt2$ with $a,b$ integers, the numbers $a+b\sqrt2$ with $a,b$ rational are fields?
>>> soluzione
**$\mathbb Z_9$.** A ring: $3\cdot3\equiv0$.
---
**$\mathbb Z_{11}$.** A field, $11$ is prime.
---
**With integers.** A ring: the inverse of $2$ is $\tfrac12$, outside.
---
**With rationals.** A field: $\dfrac1{a+b\sqrt2}=\dfrac{a-b\sqrt2}{a^2-2b^2}$, with denominator different from zero because $\sqrt2$ is irrational.
:::

::: esercizio Subgroups of the dihedral group $D_4$ [medio]
List the subgroups of $D_4$ with $2$ elements and those with $4$. What does Lagrange say about the others?
>>> soluzione
**With two.** $\{1,x\}$ with $x^2=1$: $x=r^2,s,sr,sr^2,sr^3$. Five.
---
**With four.** The rotations $\{1,r,r^2,r^3\}$, and two of the mattress type: $\{1,r^2,s,sr^2\}$ and $\{1,r^2,sr,sr^3\}$.
---
**The others.** The possible sizes are $1,2,4,8$. $\{1\}$ and the whole group remain: ten in all.
:::

::: esercizio Isomorphism between groups of order four [medio]
The invertible elements modulo $5$ and those modulo $8$ both have four elements. Are they isomorphic?
>>> soluzione
**Modulo $5$.** $2$ has order $4$: $2,4,3,1$. It is cyclic.
---
**Modulo $8$.** $3^2=9\equiv1$, $5^2=25\equiv1$, $7^2=49\equiv1$: all of order $2$.
---
**The comparison.** An isomorphism preserves orders, hence it is impossible. The first is the rotation of the tyres, the second the mattress.
:::

::: esercizio Roots of unity in a finite field [avanzato]
In a finite field with $q$ elements, prove that for $d$ a divisor of $q-1$ the equation $x^d=1$ has at most $d$ solutions, and that if the multiplicative group is cyclic it has exactly $d$.
>>> soluzione
**At most $d$.** $x^d-1$ is a polynomial of degree $d$. If $c$ is a root, divide by $x-c$ and the degree falls by one; in a field a product vanishes only if a factor vanishes, hence the roots are at most $d$.
---
**When there is a generator $g$.** $g^k$ satisfies the equation if $q-1$ divides $kd$, that is if $k$ is a multiple of $\tfrac{q-1}d$.
---
**The count.** Between $0$ and $q-2$ the multiples of $\tfrac{q-1}d$ are $d$. $\square$
---
**An example.** In $\mathbb Z_{13}$, $x^3=1$ has the solutions $1,3,9$.
:::

## Did you get it? {#domande}

::: domanda Order incompatible with the group
In a group of $20$ elements which order is impossible for an element?
( ) $5$ | It divides $20$, so Lagrange allows it.
(x) $8$ | It is not among the divisors of $20$.
( ) $4$ | It divides $20$.
:::

::: domanda Obstacle to the field structure
Why does $\mathbb Z_{15}$ fail to be a field?
( ) Because it is finite. | Finite fields exist, for example $\mathbb Z_{13}$.
( ) Because its product lacks commutativity. | It is commutative.
(x) Because $3$ and $5$ have no inverse. | $3\cdot5\equiv0$, and an invertible element cannot annihilate other non-zero elements.
:::

::: domanda Number of cosets
A subgroup $H$ has $6$ elements in a group of $24$. Its cosets are:
(x) Four, disjoint, with $6$ elements each. | They cover the group without overlapping.
( ) Six, with $4$ elements each. | Every coset has as many elements as $H$.
( ) Four subgroups with $6$ elements. | Only $H$ contains the identity.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Lagrange: the order of a subgroup and that of an element divide the order of the group.
- $a^{|G|}=1$: from here the theorems of Fermat and Euler.
- Ring: sum and product. Field: division by every non-zero element too.
- $\mathbb Z_n$ is a field if and only if $n$ is prime.
:::

**Before this lesson**: [Symmetry groups](unit:gruppi-anelli-e-campi-finiti-1), [Modular powers and the Chinese remainder theorem](unit:aritmetica-modulare-3).

**After this lesson**: [Construction of a finite field](unit:gruppi-anelli-e-campi-finiti-3).

**Further reading**: I. N. Herstein, *Topics in Algebra*; M. Artin, *Algebra*.
