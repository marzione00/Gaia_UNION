---
unit: serie-di-potenze-e-di-fourier-3
titolo: Fourier series
sottotitolo: How much of each frequency there is in a signal, and how an integral measures it
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Timbre and harmonic content
A flute and a violin play the same note, $440$ vibrations per second. The ear tells them apart in an instant. The two waves repeat with the same period and have different shapes: soft the first, angular the second. How do we describe a shape with numbers, so as to be able to measure it, transmit it and rebuild it?
:::

Powers are a poor alphabet for waves: $x^n$ grows without end, a wave repeats. The right alphabet is made of functions that repeat too, sines and cosines whose frequencies are whole multiples of the basic one: the **harmonics**. The shape of the violin is a recipe: so much of the first harmonic, so much of the second, so much of the third. In this lesson we find the rule that reads the ingredients from a wave already made.

## The idea in words {#idea}

::: idea A sieve for each frequency
To know how much $\sin3x$ there is in a wave, multiply the wave by $\sin3x$ and take the mean over a period. Every other harmonic, multiplied by $\sin3x$, is positive as much as it is negative and on average vanishes. Only the part we are looking for remains.
:::

Whoever has pushed a swing knows the mechanism. Pushes at the rhythm of the swing add up one after the other. Pushes at a different rhythm sometimes help and sometimes brake, and after a while their effect is nil. The integral is the swing, $\sin3x$ is its rhythm, the wave is the hand that pushes.

Whoever has followed the linear algebra sector recognises a projection. The harmonics are perpendicular directions in a space of functions, the integral of the product is the dot product, and the ingredient is the component along that direction. The sum of the first harmonics is the point closest to the wave among all those reachable with those ingredients.

The analogy of the swing has two limits.

- A swing also responds a little to rhythms close to its own. Over an exact period the integral is a perfect sieve: the other harmonics give exactly zero.
- A swing receives one push at a time. For each frequency two trials are needed here, with the sine and with the cosine, because the wave may be early or late.

## The guided experiment {#esperimento}

::: previsione Square wave as a sum of sines
The square wave is $1$ for half a period and $-1$ for the other half. It has right angles, sines are smooth. Which harmonics are needed?
( ) only the first
( ) all of them, with the same weight
(x) the odd ones, with a weight that falls like $\tfrac1n$
( ) it is impossible to obtain it from smooth functions
>>> esito
$\tfrac4\pi\left(\sin x+\tfrac{\sin3x}3+\tfrac{\sin5x}5+\dots\right)$. The even ones are missing, because the second half of the period is the first turned upside down. The slow fall, like $\tfrac1n$, is the price of the jump: sharp corners need many high frequencies.
:::

::: laboratorio fourier
{"onda":"quadra","n":1,"singole":true,"scelte":["quadra","dente","triangolo"]}
---
Add the harmonics one at a time. Watch the bars: which stay at zero? Then compare the square wave with the triangular one, for the same number of harmonics: which can be copied faster? What is different in the two shapes?
:::

With five harmonics the triangular wave is already almost perfect, the square one still ripples. The triangular one is continuous and has only corners: its ingredients fall like $\tfrac1{n^2}$. In the square one there is a jump, and they fall like $\tfrac1n$. The speed at which the recipe runs out measures the smoothness of the wave.

## The formalism {#formalismo}

::: legge Orthogonality of the harmonics
For positive integers $m,n$, over a period:

$$\int_{-\pi}^\pi\sin mx\,\sin nx\,dx=\int_{-\pi}^\pi\cos mx\,\cos nx\,dx=\begin{cases}\pi&m=n\\0&m\neq n\end{cases}\qquad\int_{-\pi}^\pi\sin mx\,\cos nx\,dx=0.$$
:::

::: definizione Fourier series and coefficients
To a function $f$ of period $2\pi$ we associate the series $\dfrac{a_0}2+\sum_{n\ge1}\big(a_n\cos nx+b_n\sin nx\big)$, with

$$a_n=\frac1\pi\int_{-\pi}^\pi f(x)\cos nx\,dx,\qquad b_n=\frac1\pi\int_{-\pi}^\pi f(x)\sin nx\,dx.$$
:::

::: lettura Three harmonics and their sum
{"w":412,"h":276,"items":[{"t":"line","p":[20,34,311.3,34],"c":"muted","w":1.4},{"t":"poly","pts":[[20.0,34.0],[21.0,33.1],[21.9,32.2],[22.9,31.3],[23.9,30.4],[24.8,29.5],[25.8,28.6],[26.7,27.7],[27.7,26.9],[28.7,26.0],[29.6,25.2],[30.6,24.4],[31.6,23.6],[32.5,22.8],[33.5,22.0],[34.5,21.3],[35.4,20.6],[36.4,19.9],[37.3,19.2],[38.3,18.5],[39.3,17.9],[40.2,17.3],[41.2,16.8],[42.2,16.2],[43.1,15.7],[44.1,15.3],[45.0,14.8],[46.0,14.4],[47.0,14.0],[47.9,13.7],[48.9,13.4],[49.9,13.2],[50.8,12.9],[51.8,12.7],[52.8,12.6],[53.7,12.5],[54.7,12.4],[55.6,12.4],[56.6,12.4],[57.6,12.4],[58.5,12.5],[59.5,12.6],[60.5,12.7],[61.4,12.9],[62.4,13.2],[63.4,13.4],[64.3,13.7],[65.3,14.0],[66.2,14.4],[67.2,14.8],[68.2,15.3],[69.1,15.7],[70.1,16.2],[71.1,16.8],[72.0,17.3],[73.0,17.9],[74.0,18.5],[74.9,19.2],[75.9,19.9],[76.8,20.6],[77.8,21.3],[78.8,22.0],[79.7,22.8],[80.7,23.6],[81.7,24.4],[82.6,25.2],[83.6,26.0],[84.5,26.9],[85.5,27.7],[86.5,28.6],[87.4,29.5],[88.4,30.4],[89.4,31.3],[90.3,32.2],[91.3,33.1],[92.3,34.0],[93.2,34.9],[94.2,35.8],[95.1,36.7],[96.1,37.6],[97.1,38.5],[98.0,39.4],[99.0,40.3],[100.0,41.1],[100.9,42.0],[101.9,42.8],[102.9,43.6],[103.8,44.4],[104.8,45.2],[105.7,46.0],[106.7,46.7],[107.7,47.4],[108.6,48.1],[109.6,48.8],[110.6,49.5],[111.5,50.1],[112.5,50.7],[113.5,51.2],[114.4,51.8],[115.4,52.3],[116.3,52.7],[117.3,53.2],[118.3,53.6],[119.2,54.0],[120.2,54.3],[121.2,54.6],[122.1,54.8],[123.1,55.1],[124.0,55.3],[125.0,55.4],[126.0,55.5],[126.9,55.6],[127.9,55.6],[128.9,55.6],[129.8,55.6],[130.8,55.5],[131.8,55.4],[132.7,55.3],[133.7,55.1],[134.6,54.8],[135.6,54.6],[136.6,54.3],[137.5,54.0],[138.5,53.6],[139.5,53.2],[140.4,52.7],[141.4,52.3],[142.4,51.8],[143.3,51.2],[144.3,50.7],[145.2,50.1],[146.2,49.5],[147.2,48.8],[148.1,48.1],[149.1,47.4],[150.1,46.7],[151.0,46.0],[152.0,45.2],[153.0,44.4],[153.9,43.6],[154.9,42.8],[155.8,42.0],[156.8,41.1],[157.8,40.3],[158.7,39.4],[159.7,38.5],[160.7,37.6],[161.6,36.7],[162.6,35.8],[163.5,34.9],[164.5,34.0],[165.5,33.1],[166.4,32.2],[167.4,31.3],[168.4,30.4],[169.3,29.5],[170.3,28.6],[171.3,27.7],[172.2,26.9],[173.2,26.0],[174.1,25.2],[175.1,24.4],[176.1,23.6],[177.0,22.8],[178.0,22.0],[179.0,21.3],[179.9,20.6],[180.9,19.9],[181.9,19.2],[182.8,18.5],[183.8,17.9],[184.7,17.3],[185.7,16.8],[186.7,16.2],[187.6,15.7],[188.6,15.3],[189.6,14.8],[190.5,14.4],[191.5,14.0],[192.5,13.7],[193.4,13.4],[194.4,13.2],[195.3,12.9],[196.3,12.7],[197.3,12.6],[198.2,12.5],[199.2,12.4],[200.2,12.4],[201.1,12.4],[202.1,12.4],[203.1,12.5],[204.0,12.6],[205.0,12.7],[205.9,12.9],[206.9,13.2],[207.9,13.4],[208.8,13.7],[209.8,14.0],[210.8,14.4],[211.7,14.8],[212.7,15.3],[213.6,15.7],[214.6,16.2],[215.6,16.8],[216.5,17.3],[217.5,17.9],[218.5,18.5],[219.4,19.2],[220.4,19.9],[221.4,20.6],[222.3,21.3],[223.3,22.0],[224.2,22.8],[225.2,23.6],[226.2,24.4],[227.1,25.2],[228.1,26.0],[229.1,26.9],[230.0,27.7],[231.0,28.6],[232.0,29.5],[232.9,30.4],[233.9,31.3],[234.8,32.2],[235.8,33.1],[236.8,34.0],[237.7,34.9],[238.7,35.8],[239.7,36.7],[240.6,37.6],[241.6,38.5],[242.6,39.4],[243.5,40.3],[244.5,41.1],[245.4,42.0],[246.4,42.8],[247.4,43.6],[248.3,44.4],[249.3,45.2],[250.3,46.0],[251.2,46.7],[252.2,47.4],[253.1,48.1],[254.1,48.8],[255.1,49.5],[256.0,50.1],[257.0,50.7],[258.0,51.2],[258.9,51.8],[259.9,52.3],[260.9,52.7],[261.8,53.2],[262.8,53.6],[263.7,54.0],[264.7,54.3],[265.7,54.6],[266.6,54.8],[267.6,55.1],[268.6,55.3],[269.5,55.4],[270.5,55.5],[271.5,55.6],[272.4,55.6],[273.4,55.6],[274.3,55.6],[275.3,55.5],[276.3,55.4],[277.2,55.3],[278.2,55.1],[279.2,54.8],[280.1,54.6],[281.1,54.3],[282.1,54.0],[283.0,53.6],[284.0,53.2],[284.9,52.7],[285.9,52.3],[286.9,51.8],[287.8,51.2],[288.8,50.7],[289.8,50.1],[290.7,49.5],[291.7,48.8],[292.6,48.1],[293.6,47.4],[294.6,46.7],[295.5,46.0],[296.5,45.2],[297.5,44.4],[298.4,43.6],[299.4,42.8],[300.4,42.0],[301.3,41.1],[302.3,40.3],[303.2,39.4],[304.2,38.5],[305.2,37.6],[306.1,36.7],[307.1,35.8],[308.1,34.9],[309.0,34.0]],"c":"force","w":2.6,"parte":"a"},{"t":"text","p":[360,39],"s":"n = 1","c":"force","size":15,"parte":"a"},{"t":"line","p":[20,92,311.3,92],"c":"muted","w":1.4},{"t":"poly","pts":[[20.0,92.0],[21.0,91.1],[21.9,90.2],[22.9,89.3],[23.9,88.5],[24.8,87.8],[25.8,87.1],[26.7,86.4],[27.7,85.9],[28.7,85.5],[29.6,85.1],[30.6,84.9],[31.6,84.8],[32.5,84.8],[33.5,84.9],[34.5,85.1],[35.4,85.5],[36.4,85.9],[37.3,86.4],[38.3,87.1],[39.3,87.8],[40.2,88.5],[41.2,89.3],[42.2,90.2],[43.1,91.1],[44.1,92.0],[45.0,92.9],[46.0,93.8],[47.0,94.7],[47.9,95.5],[48.9,96.2],[49.9,96.9],[50.8,97.6],[51.8,98.1],[52.8,98.5],[53.7,98.9],[54.7,99.1],[55.6,99.2],[56.6,99.2],[57.6,99.1],[58.5,98.9],[59.5,98.5],[60.5,98.1],[61.4,97.6],[62.4,96.9],[63.4,96.2],[64.3,95.5],[65.3,94.7],[66.2,93.8],[67.2,92.9],[68.2,92.0],[69.1,91.1],[70.1,90.2],[71.1,89.3],[72.0,88.5],[73.0,87.8],[74.0,87.1],[74.9,86.4],[75.9,85.9],[76.8,85.5],[77.8,85.1],[78.8,84.9],[79.7,84.8],[80.7,84.8],[81.7,84.9],[82.6,85.1],[83.6,85.5],[84.5,85.9],[85.5,86.4],[86.5,87.1],[87.4,87.8],[88.4,88.5],[89.4,89.3],[90.3,90.2],[91.3,91.1],[92.3,92.0],[93.2,92.9],[94.2,93.8],[95.1,94.7],[96.1,95.5],[97.1,96.2],[98.0,96.9],[99.0,97.6],[100.0,98.1],[100.9,98.5],[101.9,98.9],[102.9,99.1],[103.8,99.2],[104.8,99.2],[105.7,99.1],[106.7,98.9],[107.7,98.5],[108.6,98.1],[109.6,97.6],[110.6,96.9],[111.5,96.2],[112.5,95.5],[113.5,94.7],[114.4,93.8],[115.4,92.9],[116.3,92.0],[117.3,91.1],[118.3,90.2],[119.2,89.3],[120.2,88.5],[121.2,87.8],[122.1,87.1],[123.1,86.4],[124.0,85.9],[125.0,85.5],[126.0,85.1],[126.9,84.9],[127.9,84.8],[128.9,84.8],[129.8,84.9],[130.8,85.1],[131.8,85.5],[132.7,85.9],[133.7,86.4],[134.6,87.1],[135.6,87.8],[136.6,88.5],[137.5,89.3],[138.5,90.2],[139.5,91.1],[140.4,92.0],[141.4,92.9],[142.4,93.8],[143.3,94.7],[144.3,95.5],[145.2,96.2],[146.2,96.9],[147.2,97.6],[148.1,98.1],[149.1,98.5],[150.1,98.9],[151.0,99.1],[152.0,99.2],[153.0,99.2],[153.9,99.1],[154.9,98.9],[155.8,98.5],[156.8,98.1],[157.8,97.6],[158.7,96.9],[159.7,96.2],[160.7,95.5],[161.6,94.7],[162.6,93.8],[163.5,92.9],[164.5,92.0],[165.5,91.1],[166.4,90.2],[167.4,89.3],[168.4,88.5],[169.3,87.8],[170.3,87.1],[171.3,86.4],[172.2,85.9],[173.2,85.5],[174.1,85.1],[175.1,84.9],[176.1,84.8],[177.0,84.8],[178.0,84.9],[179.0,85.1],[179.9,85.5],[180.9,85.9],[181.9,86.4],[182.8,87.1],[183.8,87.8],[184.7,88.5],[185.7,89.3],[186.7,90.2],[187.6,91.1],[188.6,92.0],[189.6,92.9],[190.5,93.8],[191.5,94.7],[192.5,95.5],[193.4,96.2],[194.4,96.9],[195.3,97.6],[196.3,98.1],[197.3,98.5],[198.2,98.9],[199.2,99.1],[200.2,99.2],[201.1,99.2],[202.1,99.1],[203.1,98.9],[204.0,98.5],[205.0,98.1],[205.9,97.6],[206.9,96.9],[207.9,96.2],[208.8,95.5],[209.8,94.7],[210.8,93.8],[211.7,92.9],[212.7,92.0],[213.6,91.1],[214.6,90.2],[215.6,89.3],[216.5,88.5],[217.5,87.8],[218.5,87.1],[219.4,86.4],[220.4,85.9],[221.4,85.5],[222.3,85.1],[223.3,84.9],[224.2,84.8],[225.2,84.8],[226.2,84.9],[227.1,85.1],[228.1,85.5],[229.1,85.9],[230.0,86.4],[231.0,87.1],[232.0,87.8],[232.9,88.5],[233.9,89.3],[234.8,90.2],[235.8,91.1],[236.8,92.0],[237.7,92.9],[238.7,93.8],[239.7,94.7],[240.6,95.5],[241.6,96.2],[242.6,96.9],[243.5,97.6],[244.5,98.1],[245.4,98.5],[246.4,98.9],[247.4,99.1],[248.3,99.2],[249.3,99.2],[250.3,99.1],[251.2,98.9],[252.2,98.5],[253.1,98.1],[254.1,97.6],[255.1,96.9],[256.0,96.2],[257.0,95.5],[258.0,94.7],[258.9,93.8],[259.9,92.9],[260.9,92.0],[261.8,91.1],[262.8,90.2],[263.7,89.3],[264.7,88.5],[265.7,87.8],[266.6,87.1],[267.6,86.4],[268.6,85.9],[269.5,85.5],[270.5,85.1],[271.5,84.9],[272.4,84.8],[273.4,84.8],[274.3,84.9],[275.3,85.1],[276.3,85.5],[277.2,85.9],[278.2,86.4],[279.2,87.1],[280.1,87.8],[281.1,88.5],[282.1,89.3],[283.0,90.2],[284.0,91.1],[284.9,92.0],[285.9,92.9],[286.9,93.8],[287.8,94.7],[288.8,95.5],[289.8,96.2],[290.7,96.9],[291.7,97.6],[292.6,98.1],[293.6,98.5],[294.6,98.9],[295.5,99.1],[296.5,99.2],[297.5,99.2],[298.4,99.1],[299.4,98.9],[300.4,98.5],[301.3,98.1],[302.3,97.6],[303.2,96.9],[304.2,96.2],[305.2,95.5],[306.1,94.7],[307.1,93.8],[308.1,92.9],[309.0,92.0]],"c":"force2","w":2.6,"parte":"b"},{"t":"text","p":[360,97],"s":"n = 3","c":"force2","size":15,"parte":"b"},{"t":"line","p":[20,150,311.3,150],"c":"muted","w":1.4},{"t":"poly","pts":[[20.0,150.0],[21.0,149.1],[21.9,148.2],[22.9,147.5],[23.9,146.8],[24.8,146.3],[25.8,145.9],[26.7,145.7],[27.7,145.7],[28.7,145.9],[29.6,146.3],[30.6,146.8],[31.6,147.5],[32.5,148.2],[33.5,149.1],[34.5,150.0],[35.4,150.9],[36.4,151.8],[37.3,152.5],[38.3,153.2],[39.3,153.7],[40.2,154.1],[41.2,154.3],[42.2,154.3],[43.1,154.1],[44.1,153.7],[45.0,153.2],[46.0,152.5],[47.0,151.8],[47.9,150.9],[48.9,150.0],[49.9,149.1],[50.8,148.2],[51.8,147.5],[52.8,146.8],[53.7,146.3],[54.7,145.9],[55.6,145.7],[56.6,145.7],[57.6,145.9],[58.5,146.3],[59.5,146.8],[60.5,147.5],[61.4,148.2],[62.4,149.1],[63.4,150.0],[64.3,150.9],[65.3,151.8],[66.2,152.5],[67.2,153.2],[68.2,153.7],[69.1,154.1],[70.1,154.3],[71.1,154.3],[72.0,154.1],[73.0,153.7],[74.0,153.2],[74.9,152.5],[75.9,151.8],[76.8,150.9],[77.8,150.0],[78.8,149.1],[79.7,148.2],[80.7,147.5],[81.7,146.8],[82.6,146.3],[83.6,145.9],[84.5,145.7],[85.5,145.7],[86.5,145.9],[87.4,146.3],[88.4,146.8],[89.4,147.5],[90.3,148.2],[91.3,149.1],[92.3,150.0],[93.2,150.9],[94.2,151.8],[95.1,152.5],[96.1,153.2],[97.1,153.7],[98.0,154.1],[99.0,154.3],[100.0,154.3],[100.9,154.1],[101.9,153.7],[102.9,153.2],[103.8,152.5],[104.8,151.8],[105.7,150.9],[106.7,150.0],[107.7,149.1],[108.6,148.2],[109.6,147.5],[110.6,146.8],[111.5,146.3],[112.5,145.9],[113.5,145.7],[114.4,145.7],[115.4,145.9],[116.3,146.3],[117.3,146.8],[118.3,147.5],[119.2,148.2],[120.2,149.1],[121.2,150.0],[122.1,150.9],[123.1,151.8],[124.0,152.5],[125.0,153.2],[126.0,153.7],[126.9,154.1],[127.9,154.3],[128.9,154.3],[129.8,154.1],[130.8,153.7],[131.8,153.2],[132.7,152.5],[133.7,151.8],[134.6,150.9],[135.6,150.0],[136.6,149.1],[137.5,148.2],[138.5,147.5],[139.5,146.8],[140.4,146.3],[141.4,145.9],[142.4,145.7],[143.3,145.7],[144.3,145.9],[145.2,146.3],[146.2,146.8],[147.2,147.5],[148.1,148.2],[149.1,149.1],[150.1,150.0],[151.0,150.9],[152.0,151.8],[153.0,152.5],[153.9,153.2],[154.9,153.7],[155.8,154.1],[156.8,154.3],[157.8,154.3],[158.7,154.1],[159.7,153.7],[160.7,153.2],[161.6,152.5],[162.6,151.8],[163.5,150.9],[164.5,150.0],[165.5,149.1],[166.4,148.2],[167.4,147.5],[168.4,146.8],[169.3,146.3],[170.3,145.9],[171.3,145.7],[172.2,145.7],[173.2,145.9],[174.1,146.3],[175.1,146.8],[176.1,147.5],[177.0,148.2],[178.0,149.1],[179.0,150.0],[179.9,150.9],[180.9,151.8],[181.9,152.5],[182.8,153.2],[183.8,153.7],[184.7,154.1],[185.7,154.3],[186.7,154.3],[187.6,154.1],[188.6,153.7],[189.6,153.2],[190.5,152.5],[191.5,151.8],[192.5,150.9],[193.4,150.0],[194.4,149.1],[195.3,148.2],[196.3,147.5],[197.3,146.8],[198.2,146.3],[199.2,145.9],[200.2,145.7],[201.1,145.7],[202.1,145.9],[203.1,146.3],[204.0,146.8],[205.0,147.5],[205.9,148.2],[206.9,149.1],[207.9,150.0],[208.8,150.9],[209.8,151.8],[210.8,152.5],[211.7,153.2],[212.7,153.7],[213.6,154.1],[214.6,154.3],[215.6,154.3],[216.5,154.1],[217.5,153.7],[218.5,153.2],[219.4,152.5],[220.4,151.8],[221.4,150.9],[222.3,150.0],[223.3,149.1],[224.2,148.2],[225.2,147.5],[226.2,146.8],[227.1,146.3],[228.1,145.9],[229.1,145.7],[230.0,145.7],[231.0,145.9],[232.0,146.3],[232.9,146.8],[233.9,147.5],[234.8,148.2],[235.8,149.1],[236.8,150.0],[237.7,150.9],[238.7,151.8],[239.7,152.5],[240.6,153.2],[241.6,153.7],[242.6,154.1],[243.5,154.3],[244.5,154.3],[245.4,154.1],[246.4,153.7],[247.4,153.2],[248.3,152.5],[249.3,151.8],[250.3,150.9],[251.2,150.0],[252.2,149.1],[253.1,148.2],[254.1,147.5],[255.1,146.8],[256.0,146.3],[257.0,145.9],[258.0,145.7],[258.9,145.7],[259.9,145.9],[260.9,146.3],[261.8,146.8],[262.8,147.5],[263.7,148.2],[264.7,149.1],[265.7,150.0],[266.6,150.9],[267.6,151.8],[268.6,152.5],[269.5,153.2],[270.5,153.7],[271.5,154.1],[272.4,154.3],[273.4,154.3],[274.3,154.1],[275.3,153.7],[276.3,153.2],[277.2,152.5],[278.2,151.8],[279.2,150.9],[280.1,150.0],[281.1,149.1],[282.1,148.2],[283.0,147.5],[284.0,146.8],[284.9,146.3],[285.9,145.9],[286.9,145.7],[287.8,145.7],[288.8,145.9],[289.8,146.3],[290.7,146.8],[291.7,147.5],[292.6,148.2],[293.6,149.1],[294.6,150.0],[295.5,150.9],[296.5,151.8],[297.5,152.5],[298.4,153.2],[299.4,153.7],[300.4,154.1],[301.3,154.3],[302.3,154.3],[303.2,154.1],[304.2,153.7],[305.2,153.2],[306.1,152.5],[307.1,151.8],[308.1,150.9],[309.0,150.0]],"c":"force3","w":2.6,"parte":"c"},{"t":"text","p":[360,155],"s":"n = 5","c":"force3","size":15,"parte":"c"},{"t":"poly","pts":[[20.0,196],[92.3,196],[92.3,256],[164.5,256],[164.5,196],[236.8,196],[236.8,256],[309.0,256]],"c":"muted","w":1.8,"dash":true},{"t":"line","p":[20,226,311.3,226],"c":"muted","w":1.4},{"t":"poly","pts":[[20.0,226.0],[21.0,221.2],[21.9,216.5],[22.9,212.0],[23.9,207.8],[24.8,204.0],[25.8,200.5],[26.7,197.6],[27.7,195.1],[28.7,193.2],[29.6,191.7],[30.6,190.8],[31.6,190.4],[32.5,190.4],[33.5,190.8],[34.5,191.4],[35.4,192.3],[36.4,193.4],[37.3,194.5],[38.3,195.7],[39.3,196.7],[40.2,197.7],[41.2,198.5],[42.2,199.1],[43.1,199.4],[44.1,199.5],[45.0,199.4],[46.0,199.1],[47.0,198.6],[47.9,197.9],[48.9,197.2],[49.9,196.3],[50.8,195.5],[51.8,194.7],[52.8,194.1],[53.7,193.5],[54.7,193.1],[55.6,192.9],[56.6,192.9],[57.6,193.1],[58.5,193.5],[59.5,194.1],[60.5,194.7],[61.4,195.5],[62.4,196.3],[63.4,197.2],[64.3,197.9],[65.3,198.6],[66.2,199.1],[67.2,199.4],[68.2,199.5],[69.1,199.4],[70.1,199.1],[71.1,198.5],[72.0,197.7],[73.0,196.7],[74.0,195.7],[74.9,194.5],[75.9,193.4],[76.8,192.3],[77.8,191.4],[78.8,190.8],[79.7,190.4],[80.7,190.4],[81.7,190.8],[82.6,191.7],[83.6,193.2],[84.5,195.1],[85.5,197.6],[86.5,200.5],[87.4,204.0],[88.4,207.8],[89.4,212.0],[90.3,216.5],[91.3,221.2],[92.3,226.0],[93.2,230.8],[94.2,235.5],[95.1,240.0],[96.1,244.2],[97.1,248.0],[98.0,251.5],[99.0,254.4],[100.0,256.9],[100.9,258.8],[101.9,260.3],[102.9,261.2],[103.8,261.6],[104.8,261.6],[105.7,261.2],[106.7,260.6],[107.7,259.7],[108.6,258.6],[109.6,257.5],[110.6,256.3],[111.5,255.3],[112.5,254.3],[113.5,253.5],[114.4,252.9],[115.4,252.6],[116.3,252.5],[117.3,252.6],[118.3,252.9],[119.2,253.4],[120.2,254.1],[121.2,254.8],[122.1,255.7],[123.1,256.5],[124.0,257.3],[125.0,257.9],[126.0,258.5],[126.9,258.9],[127.9,259.1],[128.9,259.1],[129.8,258.9],[130.8,258.5],[131.8,257.9],[132.7,257.3],[133.7,256.5],[134.6,255.7],[135.6,254.8],[136.6,254.1],[137.5,253.4],[138.5,252.9],[139.5,252.6],[140.4,252.5],[141.4,252.6],[142.4,252.9],[143.3,253.5],[144.3,254.3],[145.2,255.3],[146.2,256.3],[147.2,257.5],[148.1,258.6],[149.1,259.7],[150.1,260.6],[151.0,261.2],[152.0,261.6],[153.0,261.6],[153.9,261.2],[154.9,260.3],[155.8,258.8],[156.8,256.9],[157.8,254.4],[158.7,251.5],[159.7,248.0],[160.7,244.2],[161.6,240.0],[162.6,235.5],[163.5,230.8],[164.5,226.0],[165.5,221.2],[166.4,216.5],[167.4,212.0],[168.4,207.8],[169.3,204.0],[170.3,200.5],[171.3,197.6],[172.2,195.1],[173.2,193.2],[174.1,191.7],[175.1,190.8],[176.1,190.4],[177.0,190.4],[178.0,190.8],[179.0,191.4],[179.9,192.3],[180.9,193.4],[181.9,194.5],[182.8,195.7],[183.8,196.7],[184.7,197.7],[185.7,198.5],[186.7,199.1],[187.6,199.4],[188.6,199.5],[189.6,199.4],[190.5,199.1],[191.5,198.6],[192.5,197.9],[193.4,197.2],[194.4,196.3],[195.3,195.5],[196.3,194.7],[197.3,194.1],[198.2,193.5],[199.2,193.1],[200.2,192.9],[201.1,192.9],[202.1,193.1],[203.1,193.5],[204.0,194.1],[205.0,194.7],[205.9,195.5],[206.9,196.3],[207.9,197.2],[208.8,197.9],[209.8,198.6],[210.8,199.1],[211.7,199.4],[212.7,199.5],[213.6,199.4],[214.6,199.1],[215.6,198.5],[216.5,197.7],[217.5,196.7],[218.5,195.7],[219.4,194.5],[220.4,193.4],[221.4,192.3],[222.3,191.4],[223.3,190.8],[224.2,190.4],[225.2,190.4],[226.2,190.8],[227.1,191.7],[228.1,193.2],[229.1,195.1],[230.0,197.6],[231.0,200.5],[232.0,204.0],[232.9,207.8],[233.9,212.0],[234.8,216.5],[235.8,221.2],[236.8,226.0],[237.7,230.8],[238.7,235.5],[239.7,240.0],[240.6,244.2],[241.6,248.0],[242.6,251.5],[243.5,254.4],[244.5,256.9],[245.4,258.8],[246.4,260.3],[247.4,261.2],[248.3,261.6],[249.3,261.6],[250.3,261.2],[251.2,260.6],[252.2,259.7],[253.1,258.6],[254.1,257.5],[255.1,256.3],[256.0,255.3],[257.0,254.3],[258.0,253.5],[258.9,252.9],[259.9,252.6],[260.9,252.5],[261.8,252.6],[262.8,252.9],[263.7,253.4],[264.7,254.1],[265.7,254.8],[266.6,255.7],[267.6,256.5],[268.6,257.3],[269.5,257.9],[270.5,258.5],[271.5,258.9],[272.4,259.1],[273.4,259.1],[274.3,258.9],[275.3,258.5],[276.3,257.9],[277.2,257.3],[278.2,256.5],[279.2,255.7],[280.1,254.8],[281.1,254.1],[282.1,253.4],[283.0,252.9],[284.0,252.6],[284.9,252.5],[285.9,252.6],[286.9,252.9],[287.8,253.5],[288.8,254.3],[289.8,255.3],[290.7,256.3],[291.7,257.5],[292.6,258.6],[293.6,259.7],[294.6,260.6],[295.5,261.2],[296.5,261.6],[297.5,261.6],[298.4,261.2],[299.4,260.3],[300.4,258.8],[301.3,256.9],[302.3,254.4],[303.2,251.5],[304.2,248.0],[305.2,244.2],[306.1,240.0],[307.1,235.5],[308.1,230.8],[309.0,226.0]],"c":"ax","w":3,"parte":"s"},{"t":"text","p":[360,231],"s":"sum","c":"ax","size":15,"parte":"s"}]}
---
$$\parte{s}{f(x)}\approx\parte{a}{\frac4\pi\sin x}+\parte{b}{\frac4{3\pi}\sin3x}+\parte{c}{\frac4{5\pi}\sin5x}$$

[a] $\tfrac4\pi\sin x$ : the first harmonic has the period of the wave
[b] $\tfrac4{3\pi}\sin3x$ : three times as dense and three times as low
[c] $\tfrac4{5\pi}\sin5x$ : corrects the details that the first two leave
[s] $f(x)$ : the sum, which begins to resemble the square wave
:::

Three observations save many integrals.

- $\tfrac{a_0}2$ is the **mean** of the wave.
- If $f$ is even, all the $b_n$ are zero; if it is odd, all the $a_n$ are zero.
- If the period is $T$, replace $x$ with $\omega t$, where $\omega=\tfrac{2\pi}T$: the frequencies are $\tfrac1T,\tfrac2T,\tfrac3T,\dots$

The two trials, sine and cosine, are summed up in an amplitude $A_n=\sqrt{a_n^2+b_n^2}$ and a phase. With the complex exponential they become one: $f(x)=\sum c_ne^{inx}$, where $n$ runs over the integers of both signs and $c_n=\tfrac1{2\pi}\int_{-\pi}^\pi f(x)\,e^{-inx}\,dx$. It is the form used by engineers and in quantum computing.

Does the series converge to $f$? **Dirichlet's theorem** gives a convenient answer: if in a period $f$ has a finite number of jumps and oscillations, the series converges to $f(x)$ where $f$ is continuous, and at the jumps converges to the halfway point, $\tfrac{f(x^-)+f(x^+)}2$.

| Wave of period $2\pi$ | Series |
|---|---|
| square: $\pm1$ | $\tfrac4\pi\left(\sin x+\tfrac{\sin3x}3+\tfrac{\sin5x}5+\dots\right)$ |
| sawtooth: $x$ on $(-\pi,\pi)$ | $2\left(\sin x-\tfrac{\sin2x}2+\tfrac{\sin3x}3-\dots\right)$ |
| triangular: $\lvert x\rvert$ on $[-\pi,\pi]$ | $\tfrac\pi2-\tfrac4\pi\left(\cos x+\tfrac{\cos3x}9+\tfrac{\cos5x}{25}+\dots\right)$ |

::: approfondimento Fourier and the propagation of heat
Joseph Fourier was studying how a metal ring heated at one point cools. In 1807 he presented to the Academy in Paris a scandalous idea: any distribution of temperature, even with jumps, is a sum of sines and cosines. Lagrange opposed it strongly, because a sum of smooth functions seemed to him unable to make a corner. Meanwhile Fourier was prefect of the Isère, had marshes drained and edited the materials collected in Egypt with Napoleon. His treatise came out only in 1822. He was right in substance and wrong in the proofs, and to put things right Dirichlet, Riemann, Cantor and Lebesgue had to clarify what a function, an integral and an infinite set are. Few practical ideas have produced so much theory.
:::

## The proofs {#dimostrazione}

**Perpendicularity.** $\sin mx\sin nx=\tfrac12\big(\cos(m-n)x-\cos(m+n)x\big)$. The cosine of a whole multiple of $x$, over a period, has zero integral. Only the case $m=n$ remains, in which the first term is $\tfrac12$ and the integral is $\tfrac12\cdot2\pi=\pi$. The other two formulas are similar. $\square$

**The formula for the coefficients.** Let $f$ be a finite sum of harmonics. Multiply by $\sin kx$ and integrate: by perpendicularity all the terms vanish except $b_k\int\sin^2kx\,dx=\pi b_k$. Dividing by $\pi$ we read $b_k$. For infinite sums the step is allowed if the convergence is uniform; in the other cases the formula is taken as the definition. $\square$

## Worked examples {#esempi}

::: esempio Coefficients of the square wave
$f(x)=1$ on $(0,\pi)$, $-1$ on $(-\pi,0)$.

**Parity.** It is odd: $a_n=0$ for every $n$. For $b_n$ the product of two odd functions is even, and twice half the area is enough.

**The integral.** $b_n=\tfrac2\pi\int_0^\pi\sin nx\,dx=\tfrac2{\pi n}(1-\cos n\pi)$.

**The values.** $\cos n\pi=(-1)^n$: for even $n$ we have $b_n=0$, for odd $n$ we have $b_n=\tfrac4{\pi n}$.

**A free check.** At $x=\tfrac\pi2$ the series gives $1=\tfrac4\pi\left(1-\tfrac13+\tfrac15-\dots\right)$, which is Leibniz's formula for $\tfrac\pi4$.
:::

::: esempio Sawtooth wave
The string of a violin, dragged by the bow, almost follows a sawtooth: $f(x)=x$ on $(-\pi,\pi)$. What are the coefficients?

**Parity.** Odd again: only sines.

**By parts.** $b_n=\tfrac2\pi\int_0^\pi x\sin nx\,dx=\tfrac2\pi\left(\left[-\tfrac{x\cos nx}n\right]_0^\pi+\tfrac1n\int_0^\pi\cos nx\,dx\right)=-\tfrac2n(-1)^n$.

**The recipe.** $2$, $-1$, $\tfrac23$, $-\tfrac12$, … All the harmonics are there, even ones included: this is why the violin has a richer and sharper sound than a square wave or a flute, which is dominated by the first.
:::

The program measures the coefficients without knowing the formula: it takes a hundred values of the wave in a period and does the averages.

```python Reading the recipe of a wave
from math import cos, pi, sin

N = 100
points = [-pi + 2 * pi * (k + 0.5) / N for k in range(N)]
waves = {
    "square": lambda x: 1 if x > 0 else -1,
    "saw": lambda x: x,
    "mixed": lambda x: 2 + 3 * cos(x) - 0.5 * sin(4 * x),
}
for name, f in waves.items():
    mean = sum(f(x) for x in points) / N
    a = [2 / N * sum(f(x) * cos(n * x) for x in points) for n in range(1, 5)]
    b = [2 / N * sum(f(x) * sin(n * x) for x in points) for n in range(1, 5)]
    print(f"{name:7} mean {abs(mean):.2f}")
    print("   cos", *[f"{v + 0.0:6.3f}".replace("-0.000", " 0.000") for v in a])
    print("   sin", *[f"{v + 0.0:6.3f}".replace("-0.000", " 0.000") for v in b])
>>> uscita
square  mean 0.00
   cos  0.000  0.000  0.000  0.000
   sin  1.273  0.000  0.425  0.000
saw     mean 0.00
   cos  0.000  0.000  0.000  0.000
   sin  2.000 -1.001  0.668 -0.501
mixed   mean 2.00
   cos  3.000  0.000  0.000  0.000
   sin  0.000  0.000  0.000 -0.500
```

For the mixed wave the ingredients come out exactly. For the other two a hundred samples already give the right coefficients to within a few thousandths.

## Common mistakes {#errori}

::: errore Coefficient $a_0$ and mean value
$a_0=\tfrac1\pi\int f$ is twice the mean. In the series $\tfrac{a_0}2$ appears, so that the formula for the $a_n$ holds for $n=0$ too.
:::

::: errore Orthogonality outside a full period
On $[0,\pi]$ the product of sine and cosine has a non-zero integral in many cases. The sieve works over a whole period.
:::

::: errore Value of the series at a jump
At $x=0$ the series of the square wave is $0$, whatever value was assigned to $f(0)$. At jumps the series always chooses the halfway point.
:::

## Exercises {#esercizi}

::: esercizio Coefficients read directly [base]
Find the Fourier coefficients of $f(x)=3+2\sin x-\cos4x$ and of $g(x)=\sin^2x$.
>>> soluzione
**The first.** It is already written as a series: $a_0=6$, $b_1=2$, $a_4=-1$, the others zero.
---
**The second.** $\sin^2x=\tfrac12-\tfrac12\cos2x$: $a_0=1$, $a_2=-\tfrac12$. An identity is worth as much as an integral.
:::

::: esercizio Parity and zero coefficients [base]
Without calculating, say which coefficients are zero for $x^3$ on $(-\pi,\pi)$, for $|\sin x|$ and for $x\cos x$ on $(-\pi,\pi)$.
>>> soluzione
**The first and the third.** They are odd: all the $a_n$ are zero, mean included.
---
**The second.** It is even: $b_n=0$. Moreover it repeats every $\pi$, so the odd harmonics are missing: there remain $\cos2x,\cos4x,\dots$ and the mean $\tfrac2\pi$.
:::

::: esercizio Rectangular pulse train [medio]
$f$ is $1$ for $|x|<\tfrac\pi6$ and $0$ in the rest of the period. Find the coefficients. Which harmonic vanishes first?
>>> soluzione
**The mean.** $\tfrac1{2\pi}\cdot\tfrac\pi3=\tfrac16$.
---
**The cosines.** $f$ is even: $a_n=\tfrac1\pi\int_{-\pi/6}^{\pi/6}\cos nx\,dx=\tfrac2{n\pi}\sin\tfrac{n\pi}6$.
---
**The zero.** $\sin\tfrac{n\pi}6=0$ for the first time at $n=6$: in a pulse one sixth of a period wide fits exactly one full oscillation of $\cos6x$, which cancels out. A narrower pulse shifts the zero higher: short signals occupy many frequencies.
:::

::: esercizio Spectrum of a $1$ kHz square wave [medio]
A square wave between $-5$ V and $5$ V has frequency $1$ kHz. Which frequencies does it contain, and with what amplitudes the first three?
>>> soluzione
**The frequencies.** The odd multiples: $1$, $3$, $5$ kHz and so on.
---
**The amplitudes.** $5\cdot\tfrac4{\pi n}$: $6.37$ V, $2.12$ V, $1.27$ V. The first harmonic is higher than the wave itself, and the others correct it.
:::

::: esercizio Basel problem [avanzato]
Calculate the Fourier series of $f(x)=x^2$ on $[-\pi,\pi]$ and, choosing a point, find $\sum_{n\ge1}\tfrac1{n^2}$.
>>> soluzione
**The mean.** $\tfrac1{2\pi}\int_{-\pi}^\pi x^2dx=\tfrac{\pi^2}3$.
---
**The cosines.** By parts twice, $a_n=\tfrac{4(-1)^n}{n^2}$. The sines are missing.
---
**The point.** At $x=\pi$ the extended function is continuous and $\cos n\pi=(-1)^n$: $\pi^2=\tfrac{\pi^2}3+4\sum\tfrac1{n^2}$.
---
**The sum.** $\sum\tfrac1{n^2}=\tfrac{\pi^2}6\approx1.645$. Euler found it in 1735 by another road.
:::

## Did you get it? {#domande}

::: domanda Meaning of a zero coefficient
$b_7=0$ for a certain wave. What does it mean?
( ) The wave vanishes seven times in a period. | The coefficient is a mean, and is silent about the zeros.
(x) The wave is perpendicular to $\sin7x$. | The product of the two has zero mean over a period.
( ) Frequency $7$ is completely absent. | $\cos7x$ could be there: $a_7=0$ is needed too.
:::

::: domanda Regularity and decay of the coefficients
Of two waves, one has coefficients falling like $\tfrac1n$, the other like $\tfrac1{n^3}$. Which has a jump?
(x) The first. | A jump leaves in the recipe a slow fall like $\tfrac1n$.
( ) The second. | Coefficients that fall fast indicate a very smooth wave.
( ) It is impossible to say. | The speed of the fall is precisely the fingerprint of smoothness.
:::

::: domanda Best quadratic approximation
We want to approximate $f$ with $\alpha+\beta\sin x$ making the mean squared error smallest. Which values should we choose?
( ) Those that make the curve pass through two points of $f$. | The curve would pass through the two points and could be very wrong elsewhere.
(x) The mean of $f$ and $b_1$. | The Fourier coefficients are the projection, and the projection is the closest point.
( ) They depend on how many other harmonics will be added. | By perpendicularity every coefficient stays the same, however we continue.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A periodic wave is a sum of sines and cosines with multiple frequencies.
- Every ingredient is read by multiplying by that harmonic and taking the mean.
- Jumps ask for coefficients like $\tfrac1n$, corners like $\tfrac1{n^2}$.
- At jumps the series converges to the halfway point.
:::

**Before this lesson**: [The radius of convergence](unit:serie-di-potenze-e-di-fourier-2). For projections: [Dot product, orthonormal bases, projections](unit:ortogonalita-e-minimi-quadrati-2).

**After this lesson**: [Parseval's identity and sampling](unit:serie-di-potenze-e-di-fourier-4).

**Further reading**: T. W. Körner, *Fourier Analysis*; E. M. Stein and R. Shakarchi, *Fourier Analysis: An Introduction*, chapters 1 and 2.
