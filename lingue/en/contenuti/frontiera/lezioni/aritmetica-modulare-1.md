---
unit: aritmetica-modulare-1
titolo: Arithmetic of residue classes
sottotitolo: Counting in circles: adding and multiplying while watching only the remainder
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Last digit of a power
The number $7^{2026}$ has more than seventeen hundred digits. What is the last one?
:::

Computing it all to look at a single digit is a waste. The last digits of the powers of $7$ are $7,9,3,1,7,9,3,1,\dots$: they repeat every four. Divided by $4$, $2026$ leaves remainder $2$, so the digit is the second of the round, $9$. The argument has ignored everything except the remainders, twice. Clocks, calendars, guard duties, check codes and encrypted messages work in the same way: what counts is where we stop after many rounds.

## The idea in words {#idea}

::: idea Wrapping the line around a circle
Take the line of the integers and wrap it around a circle with $n$ places. Numbers that fall in the same place are considered equal. $n$ of them remain, and with them we can still add, subtract and multiply: the result always falls in the right place, whichever representative was chosen.
:::

At $22$ we leave for a journey of $9$ hours, and we arrive at $7$. Nobody says at $31$. The clock adds and throws away the whole rounds, and whoever reads it is happy with that.

The analogy has two limits.

- On a clock we add hours, and multiplying hours by hours is meaningless. In modular arithmetic multiplication is there, and it is the most interesting part.
- Throwing away the rounds loses something: from the arrival time it is impossible to go back to how many days have passed. Comparisons, "greater" and "less", are lost too.

## The guided experiment {#esperimento}

::: previsione Period of a repeated sum
On a clock with $12$ hours we start from $0$ and always move forward by $5$. How many different hours are touched before coming back to $0$?
( ) $3$
( ) $5$
( ) $6$
(x) All $12$.
>>> esito
$0,5,10,3,8,1,6,11,4,9,2,7$ and then $0$. With step $4$ only $0,4,8$ would be touched. The difference lies in the common divisor: $5$ and $12$ have none, $4$ and $12$ have a large one.
:::

::: laboratorio orologio
{"vista":"giri","n":12,"a":5,"operazione":"piu","scelte":[{"nome":"add 5","n":12,"a":5,"operazione":"piu"},{"nome":"add 8","n":12,"a":8,"operazione":"piu"},{"nome":"multiply by 5","n":12,"a":5,"operazione":"per"},{"nome":"multiply by 3","n":12,"a":3,"operazione":"per"}]}
---
Every arrow leads from one hour to the one obtained with the move. With "add" change the step and count the loops: how many are there, and how long is each? With "multiply" there are arrows that collide: for which numbers does it happen?
:::

Adding $a$ on a dial of $n$ hours, the loops are as many as the greatest common divisor of $a$ and $n$, all of the same length. With multiplication things change. By $5$ every hour goes to a different one. By $3$ hours $1$, $5$ and $9$ all end up at $3$, and from there it is impossible to go back. Here too the common divisor decides, and the next lesson explains how.

## The formalism {#formalismo}

Dividing $a$ by $n>0$ means writing $a=qn+r$ with $0\le r<n$. The **quotient** $q$ and the **remainder** $r$ exist and are unique, for negative $a$ too: $-7=(-2)\cdot5+3$, so $-7$ divided by $5$ leaves remainder $3$.

::: definizione Congruence
$a$ and $b$ are **congruent modulo $n$**, written $a\equiv b\pmod n$, if they have the same remainder on division by $n$, that is if $n$ divides $a-b$.
:::

::: lettura The numbers wrapped around five places
{"w":420,"h":274,"items":[{"t":"line","p":[206.0,122.0,206.0,14.0],"c":"force3","w":1.2,"dash":true,"parte":"n"},{"t":"line","p":[221.2,133.1,323.9,99.7],"c":"force3","w":1.2,"dash":true,"parte":"n"},{"t":"line","p":[215.4,150.9,278.9,238.3],"c":"force3","w":1.2,"dash":true,"parte":"n"},{"t":"line","p":[196.6,150.9,133.1,238.3],"c":"force3","w":1.2,"dash":true,"parte":"n"},{"t":"line","p":[190.8,133.1,88.1,99.7],"c":"force3","w":1.2,"dash":true,"parte":"n"},{"t":"poly","pts":[[206.0,110.0],[212.1,109.5],[218.3,110.4],[224.5,112.6],[230.2,116.2],[235.2,121.2],[239.1,127.2],[241.7,134.2],[242.9,141.9],[242.3,149.8],[240.1,157.7],[236.1,165.1],[230.5,171.7],[223.4,177.0],[215.1,180.9],[206.0,183.0],[196.4,183.1],[186.8,181.2],[177.6,177.2],[169.2,171.1],[162.1,163.3],[156.7,154.0],[153.4,143.5],[152.2,132.3],[153.5,120.9],[157.2,109.8],[163.3,99.5],[171.6,90.6],[181.7,83.4],[193.3,78.5],[206.0,76.0],[219.1,76.2],[232.1,79.3],[244.4,85.1],[255.4,93.5],[264.6,104.2],[271.4,116.7],[275.6,130.7],[276.7,145.4],[274.7,160.3],[269.5,174.7],[261.3,187.8],[250.4,199.2],[237.2,208.1],[222.2,214.2],[206.0,217.0],[189.3,216.4],[172.9,212.2],[157.6,204.7],[143.9,193.9],[132.7,180.3],[124.4,164.5],[119.5,147.1],[118.4,128.8],[121.2,110.4],[127.8,92.8],[138.0,76.8],[151.6,63.1],[167.9,52.4],[186.3,45.2],[206.0,42.0],[226.2,43.0],[246.0,48.2],[264.4,57.6],[280.7,70.7],[294.0,87.2],[303.8,106.2],[309.4,127.1],[310.5,149.0],[307.0,170.8],[299.0,191.7],[286.6,210.6],[270.4,226.7],[251.0,239.2],[229.3,247.4],[206.0,251.0],[182.3,249.6],[159.1,243.3],[137.6,232.2],[118.7,216.6],[103.2,197.3],[92.1,175.0],[85.7,150.6],[84.6,125.2],[88.8,99.9]],"c":"muted","w":2},{"t":"circle","p":[206.0,110.0,11.5],"c":"body"},{"t":"poly","pts":[[217.5,110.0],[217.5,109.0],[217.3,108.0],[217.1,107.0],[216.8,106.1],[216.4,105.1],[216.0,104.2],[215.4,103.4],[214.8,102.6],[214.1,101.9],[213.4,101.2],[212.6,100.6],[211.8,100.0],[210.9,99.6],[209.9,99.2],[209.0,98.9],[208.0,98.7],[207.0,98.5],[206.0,98.5],[205.0,98.5],[204.0,98.7],[203.0,98.9],[202.1,99.2],[201.1,99.6],[200.2,100.0],[199.4,100.6],[198.6,101.2],[197.9,101.9],[197.2,102.6],[196.6,103.4],[196.0,104.2],[195.6,105.1],[195.2,106.1],[194.9,107.0],[194.7,108.0],[194.5,109.0],[194.5,110.0],[194.5,111.0],[194.7,112.0],[194.9,113.0],[195.2,113.9],[195.6,114.9],[196.0,115.8],[196.6,116.6],[197.2,117.4],[197.9,118.1],[198.6,118.8],[199.4,119.4],[200.2,120.0],[201.1,120.4],[202.1,120.8],[203.0,121.1],[204.0,121.3],[205.0,121.5],[206.0,121.5],[207.0,121.5],[208.0,121.3],[209.0,121.1],[209.9,120.8],[210.9,120.4],[211.8,120.0],[212.6,119.4],[213.4,118.8],[214.1,118.1],[214.8,117.4],[215.4,116.6],[216.0,115.8],[216.4,114.9],[216.8,113.9],[217.1,113.0],[217.3,112.0],[217.5,111.0],[217.5,110.0]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[206.0,115.5],"s":"0","c":"ax","size":13},{"t":"circle","p":[239.1,127.2,11.5],"c":"body"},{"t":"poly","pts":[[250.6,127.2],[250.6,126.2],[250.4,125.2],[250.2,124.2],[249.9,123.3],[249.5,122.3],[249.1,121.5],[248.5,120.6],[247.9,119.8],[247.2,119.1],[246.5,118.4],[245.7,117.8],[244.8,117.2],[244.0,116.8],[243.0,116.4],[242.1,116.1],[241.1,115.9],[240.1,115.7],[239.1,115.7],[238.1,115.7],[237.1,115.9],[236.1,116.1],[235.2,116.4],[234.2,116.8],[233.3,117.2],[232.5,117.8],[231.7,118.4],[231.0,119.1],[230.3,119.8],[229.7,120.6],[229.1,121.5],[228.7,122.3],[228.3,123.3],[228.0,124.2],[227.8,125.2],[227.6,126.2],[227.6,127.2],[227.6,128.2],[227.8,129.2],[228.0,130.2],[228.3,131.1],[228.7,132.1],[229.1,133.0],[229.7,133.8],[230.3,134.6],[231.0,135.3],[231.7,136.0],[232.5,136.6],[233.3,137.2],[234.2,137.6],[235.2,138.0],[236.1,138.3],[237.1,138.5],[238.1,138.7],[239.1,138.7],[240.1,138.7],[241.1,138.5],[242.1,138.3],[243.0,138.0],[244.0,137.6],[244.8,137.2],[245.7,136.6],[246.5,136.0],[247.2,135.3],[247.9,134.6],[248.5,133.8],[249.1,132.9],[249.5,132.1],[249.9,131.1],[250.2,130.2],[250.4,129.2],[250.6,128.2],[250.6,127.2]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[239.1,132.7],"s":"1","c":"ax","size":13},{"t":"circle","p":[230.5,171.7,11.5],"c":"body","parte":"b"},{"t":"poly","pts":[[242.0,171.7],[242.0,170.7],[241.8,169.7],[241.6,168.7],[241.3,167.8],[240.9,166.8],[240.5,165.9],[239.9,165.1],[239.3,164.3],[238.6,163.6],[237.9,162.9],[237.1,162.3],[236.2,161.7],[235.4,161.3],[234.4,160.9],[233.5,160.6],[232.5,160.4],[231.5,160.2],[230.5,160.2],[229.5,160.2],[228.5,160.4],[227.5,160.6],[226.6,160.9],[225.6,161.3],[224.8,161.7],[223.9,162.3],[223.1,162.9],[222.4,163.6],[221.7,164.3],[221.1,165.1],[220.5,165.9],[220.1,166.8],[219.7,167.8],[219.4,168.7],[219.2,169.7],[219.0,170.7],[219.0,171.7],[219.0,172.7],[219.2,173.7],[219.4,174.7],[219.7,175.6],[220.1,176.6],[220.5,177.4],[221.1,178.3],[221.7,179.1],[222.4,179.8],[223.1,180.5],[223.9,181.1],[224.8,181.7],[225.6,182.1],[226.6,182.5],[227.5,182.8],[228.5,183.0],[229.5,183.2],[230.5,183.2],[231.5,183.2],[232.5,183.0],[233.5,182.8],[234.4,182.5],[235.4,182.1],[236.2,181.7],[237.1,181.1],[237.9,180.5],[238.6,179.8],[239.3,179.1],[239.9,178.3],[240.5,177.4],[240.9,176.6],[241.3,175.6],[241.6,174.7],[241.8,173.7],[242.0,172.7],[242.0,171.7]],"close":true,"c":"force","w":2.2,"parte":"b"},{"t":"text","p":[230.5,177.2],"s":"2","c":"force","size":13,"parte":"b"},{"t":"circle","p":[177.6,177.2,11.5],"c":"body"},{"t":"poly","pts":[[189.1,177.2],[189.1,176.2],[188.9,175.2],[188.7,174.2],[188.4,173.3],[188.0,172.3],[187.6,171.4],[187.0,170.6],[186.4,169.8],[185.7,169.1],[185.0,168.4],[184.2,167.8],[183.3,167.2],[182.5,166.8],[181.5,166.4],[180.6,166.1],[179.6,165.9],[178.6,165.7],[177.6,165.7],[176.6,165.7],[175.6,165.9],[174.6,166.1],[173.7,166.4],[172.7,166.8],[171.8,167.2],[171.0,167.8],[170.2,168.4],[169.5,169.1],[168.8,169.8],[168.2,170.6],[167.6,171.4],[167.2,172.3],[166.8,173.3],[166.5,174.2],[166.3,175.2],[166.1,176.2],[166.1,177.2],[166.1,178.2],[166.3,179.2],[166.5,180.2],[166.8,181.1],[167.2,182.1],[167.6,182.9],[168.2,183.8],[168.8,184.6],[169.5,185.3],[170.2,186.0],[171.0,186.6],[171.8,187.2],[172.7,187.6],[173.7,188.0],[174.6,188.3],[175.6,188.5],[176.6,188.7],[177.6,188.7],[178.6,188.7],[179.6,188.5],[180.6,188.3],[181.5,188.0],[182.5,187.6],[183.3,187.2],[184.2,186.6],[185.0,186.0],[185.7,185.3],[186.4,184.6],[187.0,183.8],[187.6,182.9],[188.0,182.1],[188.4,181.1],[188.7,180.2],[188.9,179.2],[189.1,178.2],[189.1,177.2]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[177.6,182.7],"s":"3","c":"ax","size":13},{"t":"circle","p":[153.5,120.9,11.5],"c":"body"},{"t":"poly","pts":[[165.0,120.9],[165.0,119.9],[164.8,118.9],[164.6,117.9],[164.3,117.0],[163.9,116.0],[163.5,115.2],[162.9,114.3],[162.3,113.5],[161.6,112.8],[160.9,112.1],[160.1,111.5],[159.2,110.9],[158.4,110.5],[157.4,110.1],[156.5,109.8],[155.5,109.6],[154.5,109.4],[153.5,109.4],[152.5,109.4],[151.5,109.6],[150.5,109.8],[149.6,110.1],[148.6,110.5],[147.8,110.9],[146.9,111.5],[146.1,112.1],[145.4,112.8],[144.7,113.5],[144.1,114.3],[143.5,115.2],[143.1,116.0],[142.7,117.0],[142.4,117.9],[142.2,118.9],[142.0,119.9],[142.0,120.9],[142.0,121.9],[142.2,122.9],[142.4,123.9],[142.7,124.8],[143.1,125.8],[143.5,126.7],[144.1,127.5],[144.7,128.3],[145.4,129.0],[146.1,129.7],[146.9,130.3],[147.8,130.9],[148.6,131.3],[149.6,131.7],[150.5,132.0],[151.5,132.2],[152.5,132.4],[153.5,132.4],[154.5,132.4],[155.5,132.2],[156.5,132.0],[157.4,131.7],[158.4,131.3],[159.2,130.9],[160.1,130.3],[160.9,129.7],[161.6,129.0],[162.3,128.3],[162.9,127.5],[163.5,126.7],[163.9,125.8],[164.3,124.8],[164.6,123.9],[164.8,122.9],[165.0,121.9],[165.0,120.9]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[153.5,126.4],"s":"4","c":"ax","size":13},{"t":"circle","p":[206.0,76.0,11.5],"c":"body"},{"t":"poly","pts":[[217.5,76.0],[217.5,75.0],[217.3,74.0],[217.1,73.0],[216.8,72.1],[216.4,71.1],[216.0,70.2],[215.4,69.4],[214.8,68.6],[214.1,67.9],[213.4,67.2],[212.6,66.6],[211.8,66.0],[210.9,65.6],[209.9,65.2],[209.0,64.9],[208.0,64.7],[207.0,64.5],[206.0,64.5],[205.0,64.5],[204.0,64.7],[203.0,64.9],[202.1,65.2],[201.1,65.6],[200.2,66.0],[199.4,66.6],[198.6,67.2],[197.9,67.9],[197.2,68.6],[196.6,69.4],[196.0,70.2],[195.6,71.1],[195.2,72.1],[194.9,73.0],[194.7,74.0],[194.5,75.0],[194.5,76.0],[194.5,77.0],[194.7,78.0],[194.9,79.0],[195.2,79.9],[195.6,80.9],[196.0,81.8],[196.6,82.6],[197.2,83.4],[197.9,84.1],[198.6,84.8],[199.4,85.4],[200.2,86.0],[201.1,86.4],[202.1,86.8],[203.0,87.1],[204.0,87.3],[205.0,87.5],[206.0,87.5],[207.0,87.5],[208.0,87.3],[209.0,87.1],[209.9,86.8],[210.9,86.4],[211.8,86.0],[212.6,85.4],[213.4,84.8],[214.1,84.1],[214.8,83.4],[215.4,82.6],[216.0,81.8],[216.4,80.9],[216.8,79.9],[217.1,79.0],[217.3,78.0],[217.5,77.0],[217.5,76.0]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[206.0,81.5],"s":"5","c":"ax","size":13},{"t":"circle","p":[271.4,116.7,11.5],"c":"body"},{"t":"poly","pts":[[282.9,116.7],[282.9,115.7],[282.7,114.7],[282.5,113.7],[282.2,112.8],[281.8,111.8],[281.4,111.0],[280.8,110.1],[280.2,109.3],[279.5,108.6],[278.8,107.9],[278.0,107.3],[277.1,106.7],[276.3,106.3],[275.3,105.9],[274.4,105.6],[273.4,105.4],[272.4,105.2],[271.4,105.2],[270.4,105.2],[269.4,105.4],[268.4,105.6],[267.5,105.9],[266.5,106.3],[265.6,106.7],[264.8,107.3],[264.0,107.9],[263.3,108.6],[262.6,109.3],[262.0,110.1],[261.4,111.0],[261.0,111.8],[260.6,112.8],[260.3,113.7],[260.1,114.7],[259.9,115.7],[259.9,116.7],[259.9,117.7],[260.1,118.7],[260.3,119.7],[260.6,120.6],[261.0,121.6],[261.4,122.5],[262.0,123.3],[262.6,124.1],[263.3,124.8],[264.0,125.5],[264.8,126.1],[265.6,126.7],[266.5,127.1],[267.5,127.5],[268.4,127.8],[269.4,128.0],[270.4,128.2],[271.4,128.2],[272.4,128.2],[273.4,128.0],[274.4,127.8],[275.3,127.5],[276.3,127.1],[277.1,126.7],[278.0,126.1],[278.8,125.5],[279.5,124.8],[280.2,124.1],[280.8,123.3],[281.4,122.5],[281.8,121.6],[282.2,120.6],[282.5,119.7],[282.7,118.7],[282.9,117.7],[282.9,116.7]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[271.4,122.2],"s":"6","c":"ax","size":13},{"t":"circle","p":[250.4,199.2,11.5],"c":"body","parte":"c"},{"t":"poly","pts":[[261.9,199.2],[261.9,198.2],[261.7,197.2],[261.5,196.2],[261.2,195.3],[260.8,194.3],[260.4,193.4],[259.8,192.6],[259.2,191.8],[258.5,191.1],[257.8,190.4],[257.0,189.8],[256.2,189.2],[255.3,188.8],[254.3,188.4],[253.4,188.1],[252.4,187.9],[251.4,187.7],[250.4,187.7],[249.4,187.7],[248.4,187.9],[247.4,188.1],[246.5,188.4],[245.5,188.8],[244.7,189.2],[243.8,189.8],[243.0,190.4],[242.3,191.1],[241.6,191.8],[241.0,192.6],[240.4,193.4],[240.0,194.3],[239.6,195.3],[239.3,196.2],[239.1,197.2],[238.9,198.2],[238.9,199.2],[238.9,200.2],[239.1,201.2],[239.3,202.2],[239.6,203.1],[240.0,204.1],[240.4,204.9],[241.0,205.8],[241.6,206.6],[242.3,207.3],[243.0,208.0],[243.8,208.6],[244.7,209.2],[245.5,209.6],[246.5,210.0],[247.4,210.3],[248.4,210.5],[249.4,210.7],[250.4,210.7],[251.4,210.7],[252.4,210.5],[253.4,210.3],[254.3,210.0],[255.3,209.6],[256.1,209.2],[257.0,208.6],[257.8,208.0],[258.5,207.3],[259.2,206.6],[259.8,205.8],[260.4,204.9],[260.8,204.1],[261.2,203.1],[261.5,202.2],[261.7,201.2],[261.9,200.2],[261.9,199.2]],"close":true,"c":"force4","w":2.2,"parte":"c"},{"t":"text","p":[250.4,204.7],"s":"7","c":"force4","size":13,"parte":"c"},{"t":"circle","p":[157.6,204.7,11.5],"c":"body"},{"t":"poly","pts":[[169.1,204.7],[169.1,203.7],[168.9,202.7],[168.7,201.7],[168.4,200.8],[168.0,199.8],[167.6,198.9],[167.0,198.1],[166.4,197.3],[165.7,196.6],[165.0,195.9],[164.2,195.3],[163.3,194.7],[162.5,194.3],[161.5,193.9],[160.6,193.6],[159.6,193.4],[158.6,193.2],[157.6,193.2],[156.6,193.2],[155.6,193.4],[154.6,193.6],[153.7,193.9],[152.7,194.3],[151.8,194.7],[151.0,195.3],[150.2,195.9],[149.5,196.6],[148.8,197.3],[148.2,198.1],[147.6,198.9],[147.2,199.8],[146.8,200.8],[146.5,201.7],[146.3,202.7],[146.1,203.7],[146.1,204.7],[146.1,205.7],[146.3,206.7],[146.5,207.7],[146.8,208.6],[147.2,209.6],[147.6,210.4],[148.2,211.3],[148.8,212.1],[149.5,212.8],[150.2,213.5],[151.0,214.1],[151.8,214.7],[152.7,215.1],[153.7,215.5],[154.6,215.8],[155.6,216.0],[156.6,216.2],[157.6,216.2],[158.6,216.2],[159.6,216.0],[160.6,215.8],[161.5,215.5],[162.5,215.1],[163.3,214.7],[164.2,214.1],[165.0,213.5],[165.7,212.8],[166.4,212.1],[167.0,211.3],[167.6,210.4],[168.0,209.6],[168.4,208.6],[168.7,207.7],[168.9,206.7],[169.1,205.7],[169.1,204.7]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[157.6,210.2],"s":"8","c":"ax","size":13},{"t":"circle","p":[121.2,110.4,11.5],"c":"body"},{"t":"poly","pts":[[132.7,110.4],[132.7,109.4],[132.5,108.4],[132.3,107.4],[132.0,106.5],[131.6,105.5],[131.2,104.7],[130.6,103.8],[130.0,103.0],[129.3,102.3],[128.6,101.6],[127.8,101.0],[127.0,100.4],[126.1,100.0],[125.1,99.6],[124.2,99.3],[123.2,99.1],[122.2,98.9],[121.2,98.9],[120.2,98.9],[119.2,99.1],[118.2,99.3],[117.3,99.6],[116.3,100.0],[115.5,100.4],[114.6,101.0],[113.8,101.6],[113.1,102.3],[112.4,103.0],[111.8,103.8],[111.2,104.7],[110.8,105.5],[110.4,106.5],[110.1,107.4],[109.9,108.4],[109.7,109.4],[109.7,110.4],[109.7,111.4],[109.9,112.4],[110.1,113.4],[110.4,114.3],[110.8,115.3],[111.2,116.2],[111.8,117.0],[112.4,117.8],[113.1,118.5],[113.8,119.2],[114.6,119.8],[115.5,120.4],[116.3,120.8],[117.3,121.2],[118.2,121.5],[119.2,121.7],[120.2,121.9],[121.2,121.9],[122.2,121.9],[123.2,121.7],[124.2,121.5],[125.1,121.2],[126.1,120.8],[126.9,120.4],[127.8,119.8],[128.6,119.2],[129.3,118.5],[130.0,117.8],[130.6,117.0],[131.2,116.2],[131.6,115.3],[132.0,114.3],[132.3,113.4],[132.5,112.4],[132.7,111.4],[132.7,110.4]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[121.2,115.9],"s":"9","c":"ax","size":13},{"t":"circle","p":[206.0,42.0,11.5],"c":"body"},{"t":"poly","pts":[[217.5,42.0],[217.5,41.0],[217.3,40.0],[217.1,39.0],[216.8,38.1],[216.4,37.1],[216.0,36.2],[215.4,35.4],[214.8,34.6],[214.1,33.9],[213.4,33.2],[212.6,32.6],[211.8,32.0],[210.9,31.6],[209.9,31.2],[209.0,30.9],[208.0,30.7],[207.0,30.5],[206.0,30.5],[205.0,30.5],[204.0,30.7],[203.0,30.9],[202.1,31.2],[201.1,31.6],[200.2,32.0],[199.4,32.6],[198.6,33.2],[197.9,33.9],[197.2,34.6],[196.6,35.4],[196.0,36.2],[195.6,37.1],[195.2,38.1],[194.9,39.0],[194.7,40.0],[194.5,41.0],[194.5,42.0],[194.5,43.0],[194.7,44.0],[194.9,45.0],[195.2,45.9],[195.6,46.9],[196.0,47.8],[196.6,48.6],[197.2,49.4],[197.9,50.1],[198.6,50.8],[199.4,51.4],[200.2,52.0],[201.1,52.4],[202.1,52.8],[203.0,53.1],[204.0,53.3],[205.0,53.5],[206.0,53.5],[207.0,53.5],[208.0,53.3],[209.0,53.1],[209.9,52.8],[210.9,52.4],[211.8,52.0],[212.6,51.4],[213.4,50.8],[214.1,50.1],[214.8,49.4],[215.4,48.6],[216.0,47.8],[216.4,46.9],[216.8,45.9],[217.1,45.0],[217.3,44.0],[217.5,43.0],[217.5,42.0]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[206.0,47.5],"s":"10","c":"ax","size":13},{"t":"circle","p":[303.8,106.2,11.5],"c":"body"},{"t":"poly","pts":[[315.3,106.2],[315.3,105.2],[315.1,104.2],[314.9,103.2],[314.6,102.3],[314.2,101.3],[313.8,100.5],[313.2,99.6],[312.6,98.8],[311.9,98.1],[311.2,97.4],[310.4,96.8],[309.6,96.2],[308.7,95.8],[307.7,95.4],[306.8,95.1],[305.8,94.9],[304.8,94.7],[303.8,94.7],[302.8,94.7],[301.8,94.9],[300.8,95.1],[299.9,95.4],[298.9,95.8],[298.1,96.2],[297.2,96.8],[296.4,97.4],[295.7,98.1],[295.0,98.8],[294.4,99.6],[293.8,100.5],[293.4,101.3],[293.0,102.3],[292.7,103.2],[292.5,104.2],[292.3,105.2],[292.3,106.2],[292.3,107.2],[292.5,108.2],[292.7,109.2],[293.0,110.1],[293.4,111.1],[293.8,112.0],[294.4,112.8],[295.0,113.6],[295.7,114.3],[296.4,115.0],[297.2,115.6],[298.1,116.2],[298.9,116.6],[299.9,117.0],[300.8,117.3],[301.8,117.5],[302.8,117.7],[303.8,117.7],[304.8,117.7],[305.8,117.5],[306.8,117.3],[307.7,117.0],[308.7,116.6],[309.6,116.2],[310.4,115.6],[311.2,115.0],[311.9,114.3],[312.6,113.6],[313.2,112.8],[313.8,112.0],[314.2,111.1],[314.6,110.1],[314.9,109.2],[315.1,108.2],[315.3,107.2],[315.3,106.2]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[303.8,111.7],"s":"11","c":"ax","size":13},{"t":"circle","p":[270.4,226.7,11.5],"c":"body","parte":"a"},{"t":"poly","pts":[[281.9,226.7],[281.9,225.7],[281.7,224.7],[281.5,223.7],[281.2,222.8],[280.8,221.8],[280.4,220.9],[279.8,220.1],[279.2,219.3],[278.5,218.6],[277.8,217.9],[277.0,217.3],[276.1,216.7],[275.3,216.3],[274.3,215.9],[273.4,215.6],[272.4,215.4],[271.4,215.2],[270.4,215.2],[269.4,215.2],[268.4,215.4],[267.4,215.6],[266.5,215.9],[265.5,216.3],[264.6,216.7],[263.8,217.3],[263.0,217.9],[262.3,218.6],[261.6,219.3],[261.0,220.1],[260.4,220.9],[260.0,221.8],[259.6,222.8],[259.3,223.7],[259.1,224.7],[258.9,225.7],[258.9,226.7],[258.9,227.7],[259.1,228.7],[259.3,229.7],[259.6,230.6],[260.0,231.6],[260.4,232.4],[261.0,233.3],[261.6,234.1],[262.3,234.8],[263.0,235.5],[263.8,236.1],[264.6,236.7],[265.5,237.1],[266.5,237.5],[267.4,237.8],[268.4,238.0],[269.4,238.2],[270.4,238.2],[271.4,238.2],[272.4,238.0],[273.4,237.8],[274.3,237.5],[275.3,237.1],[276.1,236.7],[277.0,236.1],[277.8,235.5],[278.5,234.8],[279.2,234.1],[279.8,233.3],[280.4,232.4],[280.8,231.6],[281.2,230.6],[281.5,229.7],[281.7,228.7],[281.9,227.7],[281.9,226.7]],"close":true,"c":"force2","w":2.2,"parte":"a"},{"t":"text","p":[270.4,232.2],"s":"12","c":"force2","size":13,"parte":"a"},{"t":"circle","p":[137.6,232.2,11.5],"c":"body"},{"t":"poly","pts":[[149.1,232.2],[149.1,231.2],[148.9,230.2],[148.7,229.2],[148.4,228.3],[148.0,227.3],[147.6,226.4],[147.0,225.6],[146.4,224.8],[145.7,224.1],[145.0,223.4],[144.2,222.8],[143.3,222.2],[142.5,221.8],[141.5,221.4],[140.6,221.1],[139.6,220.9],[138.6,220.7],[137.6,220.7],[136.6,220.7],[135.6,220.9],[134.6,221.1],[133.7,221.4],[132.7,221.8],[131.8,222.2],[131.0,222.8],[130.2,223.4],[129.5,224.1],[128.8,224.8],[128.2,225.6],[127.6,226.4],[127.2,227.3],[126.8,228.3],[126.5,229.2],[126.3,230.2],[126.1,231.2],[126.1,232.2],[126.1,233.2],[126.3,234.2],[126.5,235.2],[126.8,236.1],[127.2,237.1],[127.6,237.9],[128.2,238.8],[128.8,239.6],[129.5,240.3],[130.2,241.0],[131.0,241.6],[131.8,242.2],[132.7,242.6],[133.7,243.0],[134.6,243.3],[135.6,243.5],[136.6,243.7],[137.6,243.7],[138.6,243.7],[139.6,243.5],[140.6,243.3],[141.5,243.0],[142.5,242.6],[143.3,242.2],[144.2,241.6],[145.0,241.0],[145.7,240.3],[146.4,239.6],[147.0,238.8],[147.6,237.9],[148.0,237.1],[148.4,236.1],[148.7,235.2],[148.9,234.2],[149.1,233.2],[149.1,232.2]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[137.6,237.7],"s":"13","c":"ax","size":13},{"t":"circle","p":[88.8,99.9,11.5],"c":"body"},{"t":"poly","pts":[[100.3,99.9],[100.3,98.9],[100.1,97.9],[99.9,96.9],[99.6,96.0],[99.2,95.0],[98.8,94.2],[98.2,93.3],[97.6,92.5],[96.9,91.8],[96.2,91.1],[95.4,90.5],[94.5,89.9],[93.7,89.5],[92.7,89.1],[91.8,88.8],[90.8,88.6],[89.8,88.4],[88.8,88.4],[87.8,88.4],[86.8,88.6],[85.8,88.8],[84.9,89.1],[83.9,89.5],[83.0,89.9],[82.2,90.5],[81.4,91.1],[80.7,91.8],[80.0,92.5],[79.4,93.3],[78.8,94.2],[78.4,95.0],[78.0,96.0],[77.7,96.9],[77.5,97.9],[77.3,98.9],[77.3,99.9],[77.3,100.9],[77.5,101.9],[77.7,102.9],[78.0,103.8],[78.4,104.8],[78.8,105.7],[79.4,106.5],[80.0,107.3],[80.7,108.0],[81.4,108.7],[82.2,109.3],[83.0,109.9],[83.9,110.3],[84.9,110.7],[85.8,111.0],[86.8,111.2],[87.8,111.4],[88.8,111.4],[89.8,111.4],[90.8,111.2],[91.8,111.0],[92.7,110.7],[93.7,110.3],[94.5,109.9],[95.4,109.3],[96.2,108.7],[96.9,108.0],[97.6,107.3],[98.2,106.5],[98.8,105.7],[99.2,104.8],[99.6,103.8],[99.9,102.9],[100.1,101.9],[100.3,100.9],[100.3,99.9]],"close":true,"c":"ax","w":2.2},{"t":"text","p":[88.8,105.4],"s":"14","c":"ax","size":13},{"t":"text","p":[320,259],"s":"2, 7, 12","c":"force4","size":15,"parte":"c"}]}
---
$$\parte{c}{\{\dots,-3,\,2,\,7,\,12,\dots\}}\qquad \parte{a}{12}\equiv\parte{b}{2}\pmod{\parte{n}{5}}$$

[n] $5$ : the places around the centre, one for each remainder
[c] $2,7,12$ : a class: the numbers on the same ray, a multiple of $5$ apart
[b] $2$ : the most convenient representative, the remainder
[a] $12$ : another representative of the same class, two turns further out
:::

Congruence is an equivalence, and splits the integers into $n$ classes. The set of classes is denoted $\mathbb Z_n$. We can calculate with them, because the operations **respect** the congruence.

::: legge Compatibility with the operations
If $a\equiv a'$ and $b\equiv b'\pmod n$, then $a+b\equiv a'+b'$, $a-b\equiv a'-b'$, $ab\equiv a'b'$ and $a^k\equiv a'^k$ for every $k\ge0$.
:::

The rule authorises us to replace every number by its remainder, at every step of the calculation, before the numbers become large. To find the remainder of $2024\cdot2025+2026$ modulo $7$ reduce the three numbers to $1,2,3$ and calculate $1\cdot2+3=5$. It is also convenient to choose the representative smallest in absolute value, negative ones included: modulo $7$ it is easier to use $-1$ than $6$, because its powers can be read at a glance, and $6^{50}\equiv(-1)^{50}=1$ without any calculation.

Three things change with respect to the integers, and it is best to know them before making mistakes. The first two disappear when the modulus is a prime number.

| In the integers | Modulo $n$ | Example |
|---|---|---|
| $ab=0$ forces $a=0$ or $b=0$ | may fail | $3\cdot4\equiv0\pmod{12}$ |
| from $ca=cb$, $c\neq0$, follows $a=b$ | may fail | $3\cdot1\equiv3\cdot5\pmod{12}$ |
| exponents are reduced like bases | false | $2^5=32\equiv2\pmod5$, and $2^0=1$ |

The third row is the most common mistake. The exponent counts how many times we multiply, it is a genuine integer, and follows another clock: in the initial problem the bases were reduced modulo $10$ and the exponents modulo $4$.

::: approfondimento Casting out nines
A number is congruent modulo $9$ to the sum of its digits, because $10\equiv1$ and so every power of ten is worth $1$. From here comes **casting out nines**, taught for centuries to accountants. To check $347\cdot582=201\,954$ reduce the factors: $3+4+7=14\to5$ and $5+8+2=15\to6$. The product is $30\to3$. The result: $2+0+1+9+5+4=21\to3$. It works. The check discovers many mistakes, and lets some through. Two swapped digits give the same sum, and an error of $9$ or a multiple of it is invisible: if the check fails the calculation is wrong, if it succeeds the calculation **may** be right. It is a necessary condition. Modern methods for checking computer algebra calculations use the same idea with enormous prime numbers chosen at random, and the probability of an unseen error becomes extremely small.
:::

## The proofs {#dimostrazione}

**The remainder exists and is unique.** Among the numbers $a-kn$ with $k$ an integer some are non-negative; let $r$ be the smallest, which exists by the least number principle. If $r\ge n$, $r-n$ too would be in the list, and smaller. Hence $0\le r<n$. If $a=qn+r=q'n+r'$, then $r-r'$ is a multiple of $n$ between $-n$ and $n$, ends excluded: it is zero. $\square$

**The operations respect congruence.** Let $a'=a+hn$ and $b'=b+kn$. Then $a'+b'=a+b+(h+k)n$ and $a'b'=ab+(ak+bh+hkn)n$: the differences are multiples of $n$. Powers are obtained by repeating the product, by induction on $k$. $\square$

## Worked examples {#esempi}

::: esempio Day of the week after many days
Today is Monday. What day will it be in $100$ days? And in $10^{20}$?

**The first.** $100=14\cdot7+2$: two days later, Wednesday.

**The powers of ten.** $10\equiv3$, $10^2\equiv9\equiv2$, $10^3\equiv6\equiv-1\pmod7$. Hence $10^6\equiv1$.

**The second.** $10^{20}=(10^6)^3\cdot10^2\equiv2$: Wednesday again.
:::

::: esempio Divisibility criterion for eleven
Find a divisibility rule for $11$ and apply it to $918\,082$.

**The idea.** $10\equiv-1\pmod{11}$, hence $10^k\equiv(-1)^k$.

**The rule.** The number is congruent to the sum of its digits with alternating signs, starting from the right with plus.

**The case.** $2-8+0-8+1-9=-22$, a multiple of $11$. And indeed $918\,082=11\cdot83\,462$.
:::

::: esempio Equation without integer solutions
Show that $x^2-5y^2=2$ has no integer solutions.

**Look modulo $5$.** The term $5y^2$ disappears, and $x^2\equiv2$ remains.

**The squares.** $0,1,4,9,16$ leave remainders $0,1,4,4,1$. $2$ is missing.

**The conclusion.** No pair of integers works. Five checks have excluded infinitely many cases.
:::

The program looks for the last digit in three ways, and counts the loops on the clock.

```python Remainders and loops
from math import gcd

print(7**2026 % 10, pow(7, 2026, 10), [1, 7, 9, 3][2026 % 4])

def loops(n, a):
    seen, lengths = set(), []
    for start in range(n):
        x, steps = start, 0
        while x not in seen:
            seen.add(x)
            x, steps = (x + a) % n, steps + 1
        if steps:
            lengths.append(steps)
    return lengths

for a in (5, 8, 9, 6):
    print(a, loops(12, a), gcd(12, a))
print(-7 % 5, -7 // 5)
>>> uscita
9 9 9
5 [12] 1
8 [3, 3, 3, 3] 4
9 [4, 4, 4] 3
6 [2, 2, 2, 2, 2, 2] 6
3 -2
```

The last line recalls that in Python the remainder is always between $0$ and $n-1$. In C++ and in other languages `-7 % 5` is `-2`: congruent to $3$, and different as a number. Many program bugs are born here.

## Common mistakes {#errori}

::: errore Exponent reduced modulo the base
The last digit of $3^{12}$ is $1$. Reducing the exponent modulo $10$ would give $3^2$, which ends in $9$. The exponent must be reduced with the length of the cycle, which here is $4$: $12\equiv0$, and $3^0=1$.
:::

::: errore Simplification of a congruence
Deducing $x\equiv1$ from $6x\equiv6\pmod{12}$ loses $x=3,5,7,9,11$. Dividing by $c$ requires a condition on $c$ and $n$, which the next lesson makes precise.
:::

::: errore Off-by-one error in cycles
From Monday the $1$st to Monday the $15$th $14$ days pass, and the days listed, ends included, are $15$. Before dividing decide what is being counted.
:::

## Exercises {#esercizi}

::: esercizio Computation of remainders [base]
Calculate the remainder modulo $7$ of: $50$; $-3$; $23\cdot45$; $15^{10}$.
>>> soluzione
**The first two.** $1$ and $4$.
---
**The product.** $23\equiv2$, $45\equiv3$: $6$.
---
**The power.** $15\equiv1$, hence $1$.
:::

::: esercizio Coincidence of two periods [base]
A nurse works one night every $5$ days, and the first falls on a Tuesday. After how many days will she work a night on a Tuesday again? Will she work nights on every day of the week?
>>> soluzione
**The clock.** Seven places, step $5$, with no common divisors: every day is touched.
---
**The return.** After $7$ nights, that is $35$ days.
---
**The order.** Tuesday, Sunday, Friday, Wednesday, Monday, Saturday, Thursday.
:::

::: esercizio Last digits of powers [medio]
Find the last digit of $3^{100}$ and of $2^{77}+3^{77}$, and the remainder of $2^{1000}$ modulo $7$.
>>> soluzione
**$3^{100}$.** Cycle $3,9,7,1$, of length $4$; $100\equiv0$: digit $1$.
---
**The sum.** $77\equiv1\pmod4$: $2+3=5$.
---
**Modulo $7$.** $2^3=8\equiv1$, a cycle of length $3$; $1000\equiv1$: remainder $2$.
:::

::: esercizio Reconstruction of a missing digit [medio]
In $5?7\,304$ one digit is erased, and we know that the number is divisible by $9$. Which is it? And if we knew it to be divisible by $11$?
>>> soluzione
**By $9$.** $5+x+7+3+0+4=19+x\equiv0$: $x=8$.
---
**By $11$.** From the right: $4-0+3-7+x-5=x-5\equiv0$: $x=5$.
---
**The check.** $587\,304=9\cdot65\,256$ and $557\,304=11\cdot50\,664$.
:::

::: esercizio Order of an element in $\mathbb Z_n$ [avanzato]
Prove that adding $a$ on a clock of $n$ hours the loops are $d$, the greatest common divisor of $a$ and $n$, each of length $\tfrac nd$.
>>> soluzione
**When we come back.** From $x$, after $k$ steps we are at $x+ka$. We are back if $n$ divides $ka$.
---
**Divide by $d$.** Let $n=dn'$ and $a=da'$, with $a'$ and $n'$ without common divisors. $n\mid ka$ is equivalent to $n'\mid ka'$, and hence to $n'\mid k$.
---
**The length.** The first positive $k$ is $n'=\tfrac nd$, the same for every start $x$.
---
**The number.** The loops are disjoint and cover the $n$ hours: there are $n:\tfrac nd=d$ of them. $\square$
:::

## Did you get it? {#domande}

::: domanda Check of a congruence
Which congruence is true?
( ) $25\equiv11\pmod6$ | The difference is $14$, which leaves a remainder on division by $6$.
(x) $25\equiv-11\pmod6$ | The difference is $36$, a multiple of $6$.
( ) $25\equiv5\pmod6$ | $25$ leaves remainder $1$.
:::

::: domanda Zero product and zero divisors
Modulo $15$ we have $6\cdot10\equiv0$. What do we conclude?
( ) That $6\equiv0$ or $10\equiv0$. | In the integers it would be so; modulo $15$ both are different from zero.
( ) That there is a calculation mistake. | $60=4\cdot15$: the calculation is right.
(x) That a product can vanish even with non-zero factors. | $6$ brings the factor $3$, $10$ the factor $5$.
:::

::: domanda Permitted reductions in a power
To calculate $38^{50}$ modulo $9$ we can:
(x) Replace $38$ by $2$ and then look for the cycle of $2^k$. | $38\equiv2$, and the cycle of the powers of $2$ modulo $9$ has length $6$.
( ) Replace $50$ by $5$, its remainder modulo $9$. | $2^{50}\equiv4$, whereas $2^5\equiv5$.
( ) Only calculate the power in full. | We can reduce at every step.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $a\equiv b\pmod n$ if $n$ divides $a-b$: same place on the clock.
- Sums, products and powers are calculated by reducing the bases whenever we like.
- Exponents follow another clock, as long as the cycle of the powers.
- An equation impossible modulo $n$ is impossible among the integers.
:::

**Before this lesson**: [Relations, functions, classes](unit:insiemi-e-relazioni-2).

**After this lesson**: [Congruences and inverses](unit:aritmetica-modulare-2).

**Further reading**: H. Davenport, *The Higher Arithmetic*; G. H. Hardy and E. M. Wright, *An Introduction to the Theory of Numbers*.
