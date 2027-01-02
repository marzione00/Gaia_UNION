---
unit: ottimizzazione-libera-e-vincolata-1
titolo: Minima and critical points
sottotitolo: Bowls, saddles and narrow valleys: how to look for a minimum when the variables are many
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Box of minimum surface
We need a box without a lid holding $32$ litres. Length, width and height can be chosen freely, and the volume ties one to the other two. Which shape uses the least cardboard? With one variable we would set the derivative to zero. With two the surface to be minimised is a landscape, and we must find its lowest point.
:::

Designing, investing, training a model, planning a journey: almost every quantitative decision consists in making a quantity as small or as large as possible. In this lesson we look for minima without limitations, first by looking at the map, then with an equation, finally by walking. We shall discover that with two variables a new shape appears, the saddle, and that with many variables saddles are the norm.

## The idea in words {#idea}

::: idea At the bottom the ground is flat
At a smooth minimum every direction is level: if one went down, there would be a lower point next to it. Hence the gradient is zero. The converse is false: the gradient is zero also at the top and in the middle of a saddle. First we look for the flat points, then we see how the terrain bends around them.
:::

Water knows the method. A drop goes down by the steepest way as long as it can, and stops in a puddle. The same strategy, written as a formula, is **gradient descent**: from a point we take a small step against $\nabla f$, read the slope again, repeat. It works with two variables and with two billion.

A saddle is the pass between two mountains: for whoever arrives from the valley it is the highest point of the road, for whoever walks along the ridge it is the lowest. A drop placed exactly there would stay balanced, and the slightest jolt would send it down.

The analogy of the drop has two limits.

- Water flows continuously. An algorithm jumps, and with too long a step it can leap over the valley and end up higher.
- A drop stops in the first hollow. So does the algorithm, and the hollow found may be much higher than the deepest one.

## The guided experiment {#esperimento}

::: previsione Excessive step in the descent
We go down on $x^2+4y^2$ with step $\eta=0.1$ and approach the bottom. Tripling the step, $\eta=0.3$:
( ) we arrive three times sooner
( ) we arrive at the same point with less precision
(x) we move farther and farther away
>>> esito
In the $y$ direction every step multiplies the distance by $1-8\eta$. With $\eta=0.1$ it is $0.2$, with $\eta=0.3$ it is $-1.4$: we jump to the other side, farther than before. The limit is $\eta=0.25$, and the steepest direction sets it.
:::

::: laboratorio livelli
{"vista":"discesa","f":"x^2+4*y^2","x":[-3,3],"x0":-2.5,"y0":1.5,"eta":0.1,"passi":20,"scelte":[{"nome":"bowl","f":"x^2+4*y^2","x":[-3,3],"x0":-2.5,"y0":1.5,"eta":0.1,"passi":20},{"nome":"two valleys","f":"x^4/4-x^2/2+y^2/2+x/8","x":[-2.2,2.2],"x0":0.4,"y0":1.2,"eta":0.1,"passi":40},{"nome":"saddle","f":"x^2/2+y^4/4-y^2/2","x":[-2.4,2.4],"x0":-2,"y0":0,"eta":0.1,"passi":60}]}
---
In the bowl raise $\eta$ until you find the value beyond which the descent runs away. In the two valleys touch the map to start from different points: from where do we end in the deepest valley? In the saddle start from $y=0$, then from a point just above.
:::

The two valleys have different depths, and the starting point decides which is reached. In the saddle, starting exactly from the ridge, the descent stops at the middle point with zero gradient, which is a minimum only for whoever looks along $x$; from a millimetre further on it moves away and finds a real valley.

## The formalism {#formalismo}

::: definizione Minima and critical points
$P$ is a **local minimum** of $f$ if $f(P)\le f(Q)$ for all $Q$ close enough, **global** if it holds for all $Q$ in the domain. $P$ is a **critical point** if $\nabla f(P)=\mathbf0$. It is a **saddle** if it is critical and in every neighbourhood $f$ takes values greater and smaller than $f(P)$.
:::

::: legge Fermat's theorem in several variables
If $P$ is a local minimum or maximum inside the domain and $f$ is differentiable at $P$, then $\nabla f(P)=\mathbf0$.
:::

::: lettura Three flat points
{"w":412,"h":172,"items":[{"t":"poly","pts":[[56.1,85.9],[56.2,86.2],[57.9,88.9],[58.0,89.1],[60.0,91.2],[60.5,91.6],[62.0,92.7],[64.0,93.9],[64.9,94.3],[66.0,94.8],[68.0,95.3],[70.0,95.7],[72.0,95.8],[74.0,95.7],[76.0,95.3],[78.0,94.8],[79.1,94.3],[80.0,93.9],[82.0,92.7],[83.5,91.6],[84.0,91.2],[86.0,89.1],[86.1,88.9],[87.8,86.2],[87.9,85.9],[88.9,83.4],[89.6,80.7],[89.8,78.0],[89.6,75.3],[88.9,72.6],[87.9,70.1],[87.8,69.8],[86.1,67.1],[86.0,66.9],[84.0,64.8],[83.5,64.4],[82.0,63.3],[80.0,62.1],[79.1,61.7],[78.0,61.2],[76.0,60.7],[74.0,60.3],[72.0,60.2],[70.0,60.3],[68.0,60.7],[66.0,61.2],[64.9,61.7],[64.0,62.1],[62.0,63.3],[60.5,64.4],[60.0,64.8],[58.0,66.9],[57.9,67.1],[56.2,69.8],[56.1,70.1],[55.1,72.6],[54.4,75.3],[54.2,78.0],[54.4,80.7],[55.1,83.4],[56.1,85.9]],"c":"force2","w":2,"parte":"m"},{"t":"poly","pts":[[40.1,84.3],[40.5,86.2],[41.4,88.9],[42.1,90.7],[42.5,91.6],[43.9,94.3],[44.1,94.7],[45.6,97.0],[46.1,97.6],[47.8,99.7],[48.1,100.0],[50.1,102.0],[50.6,102.5],[52.1,103.7],[54.1,105.1],[54.1,105.2],[56.1,106.3],[58.0,107.4],[59.2,107.9],[60.0,108.2],[62.0,108.9],[64.0,109.5],[66.0,110.0],[68.0,110.3],[70.0,110.5],[72.0,110.5],[74.0,110.5],[76.0,110.3],[78.0,110.0],[80.0,109.5],[82.0,108.9],[84.0,108.2],[84.8,107.9],[86.0,107.4],[87.9,106.3],[89.9,105.2],[89.9,105.1],[91.9,103.7],[93.4,102.5],[93.9,102.0],[95.9,100.0],[96.2,99.7],[97.9,97.6],[98.4,97.0],[99.9,94.7],[100.1,94.3],[101.5,91.6],[101.9,90.7],[102.6,88.9],[103.5,86.2],[103.9,84.3],[104.1,83.4],[104.4,80.7],[104.5,78.0],[104.4,75.3],[104.1,72.6],[103.9,71.7],[103.5,69.8],[102.6,67.1],[101.9,65.3],[101.5,64.4],[100.1,61.7],[99.9,61.3],[98.4,59.0],[97.9,58.4],[96.2,56.3],[95.9,56.0],[93.9,54.0],[93.4,53.5],[91.9,52.3],[89.9,50.9],[89.9,50.8],[87.9,49.7],[86.0,48.6],[84.8,48.1],[84.0,47.8],[82.0,47.1],[80.0,46.5],[78.0,46.0],[76.0,45.7],[74.0,45.5],[72.0,45.5],[70.0,45.5],[68.0,45.7],[66.0,46.0],[64.0,46.5],[62.0,47.1],[60.0,47.8],[59.2,48.1],[58.0,48.6],[56.1,49.7],[54.1,50.8],[54.1,50.9],[52.1,52.3],[50.6,53.5],[50.1,54.0],[48.1,56.0],[47.8,56.3],[46.1,58.4],[45.6,59.0],[44.1,61.3],[43.9,61.7],[42.5,64.4],[42.1,65.3],[41.4,67.1],[40.5,69.8],[40.1,71.7],[39.9,72.6],[39.6,75.3],[39.5,78.0],[39.6,80.7],[39.9,83.4],[40.1,84.3]],"c":"force2","w":2,"parte":"m"},{"t":"poly","pts":[[26.2,81.5],[26.3,83.4],[26.7,86.2],[27.3,88.9],[28.1,91.6],[28.1,91.9],[29.0,94.3],[30.1,97.0],[30.1,97.1],[31.5,99.7],[32.1,100.9],[33.1,102.5],[34.1,104.1],[34.9,105.2],[36.1,106.8],[37.1,107.9],[38.1,109.1],[39.6,110.6],[40.1,111.1],[42.1,112.9],[42.6,113.3],[44.1,114.5],[46.1,116.0],[46.2,116.1],[48.1,117.3],[50.1,118.4],[50.7,118.8],[52.1,119.4],[54.1,120.3],[56.1,121.1],[57.0,121.5],[58.0,121.8],[60.0,122.4],[62.0,122.9],[64.0,123.3],[66.0,123.6],[68.0,123.8],[70.0,123.9],[72.0,124.0],[74.0,123.9],[76.0,123.8],[78.0,123.6],[80.0,123.3],[82.0,122.9],[84.0,122.4],[86.0,121.8],[87.0,121.5],[87.9,121.1],[89.9,120.3],[91.9,119.4],[93.3,118.8],[93.9,118.4],[95.9,117.3],[97.8,116.1],[97.9,116.0],[99.9,114.5],[101.4,113.3],[101.9,112.9],[103.9,111.1],[104.4,110.6],[105.9,109.1],[106.9,107.9],[107.9,106.8],[109.1,105.2],[109.9,104.1],[110.9,102.5],[111.9,100.9],[112.5,99.7],[113.9,97.1],[113.9,97.0],[115.0,94.3],[115.9,91.9],[115.9,91.6],[116.7,88.9],[117.3,86.2],[117.7,83.4],[117.8,81.5],[117.9,80.7],[118.0,78.0],[117.9,75.3],[117.8,74.5],[117.7,72.6],[117.3,69.8],[116.7,67.1],[115.9,64.4],[115.9,64.1],[115.0,61.7],[113.9,59.0],[113.9,58.9],[112.5,56.3],[111.9,55.1],[110.9,53.5],[109.9,51.9],[109.1,50.8],[107.9,49.2],[106.9,48.1],[105.9,46.9],[104.4,45.4],[103.9,44.9],[101.9,43.1],[101.4,42.7],[99.9,41.5],[97.9,40.0],[97.8,39.9],[95.9,38.7],[93.9,37.6],[93.3,37.2],[91.9,36.6],[89.9,35.7],[87.9,34.9],[87.0,34.5],[86.0,34.2],[84.0,33.6],[82.0,33.1],[80.0,32.7],[78.0,32.4],[76.0,32.2],[74.0,32.1],[72.0,32.0],[70.0,32.1],[68.0,32.2],[66.0,32.4],[64.0,32.7],[62.0,33.1],[60.0,33.6],[58.0,34.2],[57.0,34.5],[56.1,34.9],[54.1,35.7],[52.1,36.6],[50.7,37.2],[50.1,37.6],[48.1,38.7],[46.2,39.9],[46.1,40.0],[44.1,41.5],[42.6,42.7],[42.1,43.1],[40.1,44.9],[39.6,45.4],[38.1,46.9],[37.1,48.1],[36.1,49.2],[34.9,50.8],[34.1,51.9],[33.1,53.5],[32.1,55.1],[31.5,56.3],[30.1,58.9],[30.1,59.0],[29.0,61.7],[28.1,64.1],[28.1,64.4],[27.3,67.1],[26.7,69.8],[26.3,72.6],[26.2,74.5],[26.1,75.3],[26.0,78.0],[26.1,80.7],[26.2,81.5]],"c":"force2","w":2,"parte":"m"},{"t":"poly","pts":[[14.2,84.5],[14.4,86.2],[14.8,88.9],[15.4,91.6],[16.1,94.3],[16.2,94.4],[17.0,97.0],[18.0,99.7],[18.2,100.1],[19.2,102.5],[20.2,104.4],[20.6,105.2],[22.1,107.9],[22.2,108.0],[23.8,110.6],[24.2,111.1],[25.8,113.3],[26.2,113.8],[28.0,116.1],[28.1,116.2],[30.1,118.4],[30.5,118.8],[32.1,120.4],[33.4,121.5],[34.1,122.2],[36.1,123.8],[36.7,124.2],[38.1,125.3],[40.1,126.7],[40.5,126.9],[42.1,127.9],[44.1,129.0],[45.2,129.6],[46.1,130.1],[48.1,131.0],[50.1,131.9],[51.3,132.4],[52.1,132.7],[54.1,133.3],[56.1,133.9],[58.0,134.5],[60.0,134.9],[60.8,135.1],[62.0,135.3],[64.0,135.6],[66.0,135.9],[68.0,136.0],[70.0,136.1],[72.0,136.2],[74.0,136.1],[76.0,136.0],[78.0,135.9],[80.0,135.6],[82.0,135.3],[83.2,135.1],[84.0,134.9],[86.0,134.5],[87.9,133.9],[89.9,133.3],[91.9,132.7],[92.7,132.4],[93.9,131.9],[95.9,131.0],[97.9,130.1],[98.8,129.6],[99.9,129.0],[101.9,127.9],[103.5,126.9],[103.9,126.7],[105.9,125.3],[107.3,124.2],[107.9,123.8],[109.9,122.2],[110.6,121.5],[111.9,120.4],[113.5,118.8],[113.9,118.4],[115.9,116.2],[116.0,116.1],[117.8,113.8],[118.2,113.3],[119.8,111.1],[120.2,110.6],[121.8,108.0],[121.9,107.9],[123.4,105.2],[123.8,104.4],[124.8,102.5],[125.8,100.1],[126.0,99.7],[127.0,97.0],[127.8,94.4],[127.9,94.3],[128.6,91.6],[129.2,88.9],[129.6,86.2],[129.8,84.5],[129.9,83.4],[130.1,80.7],[130.2,78.0],[130.1,75.3],[129.9,72.6],[129.8,71.5],[129.6,69.8],[129.2,67.1],[128.6,64.4],[127.9,61.7],[127.8,61.6],[127.0,59.0],[126.0,56.3],[125.8,55.9],[124.8,53.5],[123.8,51.6],[123.4,50.8],[121.9,48.1],[121.8,48.0],[120.2,45.4],[119.8,44.9],[118.2,42.7],[117.8,42.2],[116.0,39.9],[115.9,39.8],[113.9,37.6],[113.5,37.2],[111.9,35.6],[110.6,34.5],[109.9,33.8],[107.9,32.2],[107.3,31.8],[105.9,30.7],[103.9,29.3],[103.5,29.1],[101.9,28.1],[99.9,27.0],[98.8,26.4],[97.9,25.9],[95.9,25.0],[93.9,24.1],[92.7,23.6],[91.9,23.3],[89.9,22.7],[87.9,22.1],[86.0,21.5],[84.0,21.1],[83.2,20.9],[82.0,20.7],[80.0,20.4],[78.0,20.1],[76.0,20.0],[74.0,19.9],[72.0,19.8],[70.0,19.9],[68.0,20.0],[66.0,20.1],[64.0,20.4],[62.0,20.7],[60.8,20.9],[60.0,21.1],[58.0,21.5],[56.1,22.1],[54.1,22.7],[52.1,23.3],[51.3,23.6],[50.1,24.1],[48.1,25.0],[46.1,25.9],[45.2,26.4],[44.1,27.0],[42.1,28.1],[40.5,29.1],[40.1,29.3],[38.1,30.7],[36.7,31.8],[36.1,32.2],[34.1,33.8],[33.4,34.5],[32.1,35.6],[30.5,37.2],[30.1,37.6],[28.1,39.8],[28.0,39.9],[26.2,42.2],[25.8,42.7],[24.2,44.9],[23.8,45.4],[22.2,48.0],[22.1,48.1],[20.6,50.8],[20.2,51.6],[19.2,53.5],[18.2,55.9],[18.0,56.3],[17.0,59.0],[16.2,61.6],[16.1,61.7],[15.4,64.4],[14.8,67.1],[14.4,69.8],[14.2,71.5],[14.1,72.6],[13.9,75.3],[13.8,78.0],[13.9,80.7],[14.1,83.4],[14.2,84.5]],"c":"force2","w":2,"parte":"m"},{"t":"circle","p":[72,78,5.5],"c":"accent"},{"t":"text","p":[72,163.8],"s":"minimum","size":16,"c":"force2","parte":"m"},{"t":"poly","pts":[[165.1,137.8],[166.1,137.1],[168.1,135.8],[169.2,135.1],[170.1,134.5],[172.1,133.2],[173.6,132.4],[174.1,132.0],[176.1,130.9],[178.1,129.8],[178.4,129.6],[180.1,128.7],[182.1,127.7],[183.9,126.9],[184.1,126.8],[186.1,126.0],[188.1,125.2],[190.1,124.5],[190.8,124.2],[192.0,123.8],[194.0,123.2],[196.0,122.7],[198.0,122.3],[200.0,122.0],[202.0,121.8],[204.0,121.7],[206.0,121.6],[208.0,121.7],[210.0,121.8],[212.0,122.0],[214.0,122.3],[216.0,122.7],[218.0,123.2],[220.0,123.8],[221.2,124.2],[221.9,124.5],[223.9,125.2],[225.9,126.0],[227.9,126.8],[228.1,126.9],[229.9,127.7],[231.9,128.7],[233.6,129.6],[233.9,129.8],[235.9,130.9],[237.9,132.0],[238.4,132.4],[239.9,133.2],[241.9,134.5],[242.8,135.1],[243.9,135.8],[245.9,137.1],[246.9,137.8]],"c":"force","w":2,"parte":"s"},{"t":"poly","pts":[[165.1,18.2],[166.1,18.9],[168.1,20.2],[169.2,20.9],[170.1,21.5],[172.1,22.8],[173.6,23.6],[174.1,24.0],[176.1,25.1],[178.1,26.2],[178.4,26.4],[180.1,27.3],[182.1,28.3],[183.9,29.1],[184.1,29.2],[186.1,30.0],[188.1,30.8],[190.1,31.5],[190.8,31.8],[192.0,32.2],[194.0,32.8],[196.0,33.3],[198.0,33.7],[200.0,34.0],[202.0,34.2],[204.0,34.3],[206.0,34.4],[208.0,34.3],[210.0,34.2],[212.0,34.0],[214.0,33.7],[216.0,33.3],[218.0,32.8],[220.0,32.2],[221.2,31.8],[221.9,31.5],[223.9,30.8],[225.9,30.0],[227.9,29.2],[228.1,29.1],[229.9,28.3],[231.9,27.3],[233.6,26.4],[233.9,26.2],[235.9,25.1],[237.9,24.0],[238.4,23.6],[239.9,22.8],[241.9,21.5],[242.8,20.9],[243.9,20.2],[245.9,18.9],[246.9,18.2]],"c":"force","w":2,"parte":"s"},{"t":"poly","pts":[[151.8,137.8],[152.2,137.4],[154.2,135.6],[154.8,135.1],[156.2,133.8],[157.8,132.4],[158.2,132.1],[160.2,130.3],[160.9,129.6],[162.1,128.6],[164.1,126.9],[164.1,126.9],[166.1,125.1],[167.3,124.2],[168.1,123.5],[170.1,121.8],[170.6,121.5],[172.1,120.2],[173.9,118.8],[174.1,118.6],[176.1,117.1],[177.5,116.1],[178.1,115.6],[180.1,114.1],[181.2,113.3],[182.1,112.7],[184.1,111.4],[185.3,110.6],[186.1,110.1],[188.1,108.9],[189.9,107.9],[190.1,107.8],[192.0,106.8],[194.0,105.9],[195.8,105.2],[196.0,105.1],[198.0,104.4],[200.0,103.9],[202.0,103.5],[204.0,103.2],[206.0,103.2],[208.0,103.2],[210.0,103.5],[212.0,103.9],[214.0,104.4],[216.0,105.1],[216.2,105.2],[218.0,105.9],[220.0,106.8],[221.9,107.8],[222.1,107.9],[223.9,108.9],[225.9,110.1],[226.7,110.6],[227.9,111.4],[229.9,112.7],[230.8,113.3],[231.9,114.1],[233.9,115.6],[234.5,116.1],[235.9,117.1],[237.9,118.6],[238.1,118.8],[239.9,120.2],[241.4,121.5],[241.9,121.8],[243.9,123.5],[244.7,124.2],[245.9,125.1],[247.9,126.9],[247.9,126.9],[249.9,128.6],[251.1,129.6],[251.8,130.3],[253.8,132.1],[254.2,132.4],[255.8,133.8],[257.2,135.1],[257.8,135.6],[259.8,137.4],[260.2,137.8]],"c":"force","w":2,"parte":"s"},{"t":"poly","pts":[[151.8,18.2],[152.2,18.6],[154.2,20.4],[154.8,20.9],[156.2,22.2],[157.8,23.6],[158.2,23.9],[160.2,25.7],[160.9,26.4],[162.1,27.4],[164.1,29.1],[164.1,29.1],[166.1,30.9],[167.3,31.8],[168.1,32.5],[170.1,34.2],[170.6,34.5],[172.1,35.8],[173.9,37.2],[174.1,37.4],[176.1,38.9],[177.5,39.9],[178.1,40.4],[180.1,41.9],[181.2,42.7],[182.1,43.3],[184.1,44.6],[185.3,45.4],[186.1,45.9],[188.1,47.1],[189.9,48.1],[190.1,48.2],[192.0,49.2],[194.0,50.1],[195.8,50.8],[196.0,50.9],[198.0,51.6],[200.0,52.1],[202.0,52.5],[204.0,52.8],[206.0,52.8],[208.0,52.8],[210.0,52.5],[212.0,52.1],[214.0,51.6],[216.0,50.9],[216.2,50.8],[218.0,50.1],[220.0,49.2],[221.9,48.2],[222.1,48.1],[223.9,47.1],[225.9,45.9],[226.7,45.4],[227.9,44.6],[229.9,43.3],[230.8,42.7],[231.9,41.9],[233.9,40.4],[234.5,39.9],[235.9,38.9],[237.9,37.4],[238.1,37.2],[239.9,35.8],[241.4,34.5],[241.9,34.2],[243.9,32.5],[244.7,31.8],[245.9,30.9],[247.9,29.1],[247.9,29.1],[249.9,27.4],[251.1,26.4],[251.8,25.7],[253.8,23.9],[254.2,23.6],[255.8,22.2],[257.2,20.9],[257.8,20.4],[259.8,18.6],[260.2,18.2]],"c":"force","w":2,"parte":"s"},{"t":"poly","pts":[[146.2,132.2],[148.2,130.0],[148.5,129.6],[150.2,127.8],[151.0,126.9],[152.2,125.5],[153.4,124.2],[154.2,123.3],[155.7,121.5],[156.2,121.0],[158.1,118.8],[158.2,118.7],[160.2,116.3],[160.4,116.1],[162.1,113.9],[162.6,113.3],[164.1,111.4],[164.8,110.6],[166.1,108.9],[166.9,107.9],[168.1,106.2],[169.0,105.2],[170.1,103.5],[170.9,102.5],[172.1,100.6],[172.7,99.7],[174.1,97.5],[174.4,97.0],[176.0,94.3],[176.1,94.1],[177.4,91.6],[178.1,89.9],[178.6,88.9],[179.5,86.2],[180.1,84.0],[180.2,83.4],[180.7,80.7],[180.8,78.0],[180.7,75.3],[180.2,72.6],[180.1,72.0],[179.5,69.8],[178.6,67.1],[178.1,66.1],[177.4,64.4],[176.1,61.9],[176.0,61.7],[174.4,59.0],[174.1,58.5],[172.7,56.3],[172.1,55.4],[170.9,53.5],[170.1,52.5],[169.0,50.8],[168.1,49.8],[166.9,48.1],[166.1,47.1],[164.8,45.4],[164.1,44.6],[162.6,42.7],[162.1,42.1],[160.4,39.9],[160.2,39.7],[158.2,37.3],[158.1,37.2],[156.2,35.0],[155.7,34.5],[154.2,32.7],[153.4,31.8],[152.2,30.5],[151.0,29.1],[150.2,28.2],[148.5,26.4],[148.2,26.0],[146.2,23.8]],"c":"force","w":2,"parte":"s"},{"t":"poly","pts":[[265.8,132.2],[263.8,130.0],[263.5,129.6],[261.8,127.8],[261.0,126.9],[259.8,125.5],[258.6,124.2],[257.8,123.3],[256.3,121.5],[255.8,121.0],[253.9,118.8],[253.8,118.7],[251.8,116.3],[251.6,116.1],[249.9,113.9],[249.4,113.3],[247.9,111.4],[247.2,110.6],[245.9,108.9],[245.1,107.9],[243.9,106.2],[243.0,105.2],[241.9,103.5],[241.1,102.5],[239.9,100.6],[239.3,99.7],[237.9,97.5],[237.6,97.0],[236.0,94.3],[235.9,94.1],[234.6,91.6],[233.9,89.9],[233.4,88.9],[232.5,86.2],[231.9,84.0],[231.8,83.4],[231.3,80.7],[231.2,78.0],[231.3,75.3],[231.8,72.6],[231.9,72.0],[232.5,69.8],[233.4,67.1],[233.9,66.1],[234.6,64.4],[235.9,61.9],[236.0,61.7],[237.6,59.0],[237.9,58.5],[239.3,56.3],[239.9,55.4],[241.1,53.5],[241.9,52.5],[243.0,50.8],[243.9,49.8],[245.1,48.1],[245.9,47.1],[247.2,45.4],[247.9,44.6],[249.4,42.7],[249.9,42.1],[251.6,39.9],[251.8,39.7],[253.8,37.3],[253.9,37.2],[255.8,35.0],[256.3,34.5],[257.8,32.7],[258.6,31.8],[259.8,30.5],[261.0,29.1],[261.8,28.2],[263.5,26.4],[263.8,26.0],[265.8,23.8]],"c":"force","w":2,"parte":"s"},{"t":"poly","pts":[[146.2,118.9],[146.3,118.8],[148.1,116.1],[148.2,115.9],[149.9,113.3],[150.2,112.8],[151.5,110.6],[152.2,109.5],[153.1,107.9],[154.2,105.9],[154.6,105.2],[156.0,102.5],[156.2,102.0],[157.3,99.7],[158.2,97.6],[158.4,97.0],[159.4,94.3],[160.2,92.0],[160.3,91.6],[161.0,88.9],[161.6,86.2],[162.0,83.4],[162.1,82.1],[162.3,80.7],[162.4,78.0],[162.3,75.3],[162.1,73.9],[162.0,72.6],[161.6,69.8],[161.0,67.1],[160.3,64.4],[160.2,64.0],[159.4,61.7],[158.4,59.0],[158.2,58.4],[157.3,56.3],[156.2,54.0],[156.0,53.5],[154.6,50.8],[154.2,50.1],[153.1,48.1],[152.2,46.5],[151.5,45.4],[150.2,43.2],[149.9,42.7],[148.2,40.1],[148.1,39.9],[146.3,37.2],[146.2,37.1]],"c":"force","w":2,"parte":"s"},{"t":"poly","pts":[[265.8,118.9],[265.7,118.8],[263.9,116.1],[263.8,115.9],[262.1,113.3],[261.8,112.8],[260.5,110.6],[259.8,109.5],[258.9,107.9],[257.8,105.9],[257.4,105.2],[256.0,102.5],[255.8,102.0],[254.7,99.7],[253.8,97.6],[253.6,97.0],[252.6,94.3],[251.8,92.0],[251.7,91.6],[251.0,88.9],[250.4,86.2],[250.0,83.4],[249.9,82.1],[249.7,80.7],[249.6,78.0],[249.7,75.3],[249.9,73.9],[250.0,72.6],[250.4,69.8],[251.0,67.1],[251.7,64.4],[251.8,64.0],[252.6,61.7],[253.6,59.0],[253.8,58.4],[254.7,56.3],[255.8,54.0],[256.0,53.5],[257.4,50.8],[257.8,50.1],[258.9,48.1],[259.8,46.5],[260.5,45.4],[261.8,43.2],[262.1,42.7],[263.8,40.1],[263.9,39.9],[265.7,37.2],[265.8,37.1]],"c":"force","w":2,"parte":"s"},{"t":"line","p":[146.2,137.8,265.8,18.2],"c":"force","w":2.8,"parte":"s"},{"t":"line","p":[146.2,18.2,265.8,137.8],"c":"force","w":2.8,"parte":"s"},{"t":"circle","p":[206,78,5.5],"c":"accent"},{"t":"text","p":[206,163.8],"s":"saddle","size":16,"c":"force","parte":"s"},{"t":"poly","pts":[[325.5,137.8],[325.5,135.1],[325.5,132.4],[325.5,129.6],[325.5,126.9],[325.5,124.2],[325.5,121.5],[325.5,118.8],[325.5,116.1],[325.5,113.3],[325.5,110.6],[325.5,107.9],[325.5,105.2],[325.5,102.5],[325.5,99.7],[325.5,97.0],[325.5,94.3],[325.5,91.6],[325.5,88.9],[325.5,86.2],[325.5,83.4],[325.5,80.7],[325.5,78.0],[325.5,75.3],[325.5,72.6],[325.5,69.8],[325.5,67.1],[325.5,64.4],[325.5,61.7],[325.5,59.0],[325.5,56.3],[325.5,53.5],[325.5,50.8],[325.5,48.1],[325.5,45.4],[325.5,42.7],[325.5,39.9],[325.5,37.2],[325.5,34.5],[325.5,31.8],[325.5,29.1],[325.5,26.4],[325.5,23.6],[325.5,20.9],[325.5,18.2]],"c":"force3","w":2,"parte":"v"},{"t":"poly","pts":[[354.5,137.8],[354.5,135.1],[354.5,132.4],[354.5,129.6],[354.5,126.9],[354.5,124.2],[354.5,121.5],[354.5,118.8],[354.5,116.1],[354.5,113.3],[354.5,110.6],[354.5,107.9],[354.5,105.2],[354.5,102.5],[354.5,99.7],[354.5,97.0],[354.5,94.3],[354.5,91.6],[354.5,88.9],[354.5,86.2],[354.5,83.4],[354.5,80.7],[354.5,78.0],[354.5,75.3],[354.5,72.6],[354.5,69.8],[354.5,67.1],[354.5,64.4],[354.5,61.7],[354.5,59.0],[354.5,56.3],[354.5,53.5],[354.5,50.8],[354.5,48.1],[354.5,45.4],[354.5,42.7],[354.5,39.9],[354.5,37.2],[354.5,34.5],[354.5,31.8],[354.5,29.1],[354.5,26.4],[354.5,23.6],[354.5,20.9],[354.5,18.2]],"c":"force3","w":2,"parte":"v"},{"t":"poly","pts":[[310.9,137.8],[310.9,135.1],[310.9,132.4],[310.9,129.6],[310.9,126.9],[310.9,124.2],[310.9,121.5],[310.9,118.8],[310.9,116.1],[310.9,113.3],[310.9,110.6],[310.9,107.9],[310.9,105.2],[310.9,102.5],[310.9,99.7],[310.9,97.0],[310.9,94.3],[310.9,91.6],[310.9,88.9],[310.9,86.2],[310.9,83.4],[310.9,80.7],[310.9,78.0],[310.9,75.3],[310.9,72.6],[310.9,69.8],[310.9,67.1],[310.9,64.4],[310.9,61.7],[310.9,59.0],[310.9,56.3],[310.9,53.5],[310.9,50.8],[310.9,48.1],[310.9,45.4],[310.9,42.7],[310.9,39.9],[310.9,37.2],[310.9,34.5],[310.9,31.8],[310.9,29.1],[310.9,26.4],[310.9,23.6],[310.9,20.9],[310.9,18.2]],"c":"force3","w":2,"parte":"v"},{"t":"poly","pts":[[369.1,137.8],[369.1,135.1],[369.1,132.4],[369.1,129.6],[369.1,126.9],[369.1,124.2],[369.1,121.5],[369.1,118.8],[369.1,116.1],[369.1,113.3],[369.1,110.6],[369.1,107.9],[369.1,105.2],[369.1,102.5],[369.1,99.7],[369.1,97.0],[369.1,94.3],[369.1,91.6],[369.1,88.9],[369.1,86.2],[369.1,83.4],[369.1,80.7],[369.1,78.0],[369.1,75.3],[369.1,72.6],[369.1,69.8],[369.1,67.1],[369.1,64.4],[369.1,61.7],[369.1,59.0],[369.1,56.3],[369.1,53.5],[369.1,50.8],[369.1,48.1],[369.1,45.4],[369.1,42.7],[369.1,39.9],[369.1,37.2],[369.1,34.5],[369.1,31.8],[369.1,29.1],[369.1,26.4],[369.1,23.6],[369.1,20.9],[369.1,18.2]],"c":"force3","w":2,"parte":"v"},{"t":"poly","pts":[[296.4,137.8],[296.4,135.1],[296.4,132.4],[296.4,129.6],[296.4,126.9],[296.4,124.2],[296.4,121.5],[296.4,118.8],[296.4,116.1],[296.4,113.3],[296.4,110.6],[296.4,107.9],[296.4,105.2],[296.4,102.5],[296.4,99.7],[296.4,97.0],[296.4,94.3],[296.4,91.6],[296.4,88.9],[296.4,86.2],[296.4,83.4],[296.4,80.7],[296.4,78.0],[296.4,75.3],[296.4,72.6],[296.4,69.8],[296.4,67.1],[296.4,64.4],[296.4,61.7],[296.4,59.0],[296.4,56.3],[296.4,53.5],[296.4,50.8],[296.4,48.1],[296.4,45.4],[296.4,42.7],[296.4,39.9],[296.4,37.2],[296.4,34.5],[296.4,31.8],[296.4,29.1],[296.4,26.4],[296.4,23.6],[296.4,20.9],[296.4,18.2]],"c":"force3","w":2,"parte":"v"},{"t":"poly","pts":[[383.6,137.8],[383.6,135.1],[383.6,132.4],[383.6,129.6],[383.6,126.9],[383.6,124.2],[383.6,121.5],[383.6,118.8],[383.6,116.1],[383.6,113.3],[383.6,110.6],[383.6,107.9],[383.6,105.2],[383.6,102.5],[383.6,99.7],[383.6,97.0],[383.6,94.3],[383.6,91.6],[383.6,88.9],[383.6,86.2],[383.6,83.4],[383.6,80.7],[383.6,78.0],[383.6,75.3],[383.6,72.6],[383.6,69.8],[383.6,67.1],[383.6,64.4],[383.6,61.7],[383.6,59.0],[383.6,56.3],[383.6,53.5],[383.6,50.8],[383.6,48.1],[383.6,45.4],[383.6,42.7],[383.6,39.9],[383.6,37.2],[383.6,34.5],[383.6,31.8],[383.6,29.1],[383.6,26.4],[383.6,23.6],[383.6,20.9],[383.6,18.2]],"c":"force3","w":2,"parte":"v"},{"t":"line","p":[340,137.8,340,18.2],"c":"force3","w":2.8,"dash":true,"parte":"v"},{"t":"circle","p":[340,78,5.5],"c":"accent"},{"t":"text","p":[340,163.8],"s":"flat valley","size":16,"c":"force3","parte":"v"}]}
---
$$\nabla f=\mathbf0\qquad\parte{m}{x^2+y^2}\qquad\parte{s}{x^2-y^2}\qquad\parte{v}{x^2}$$

[m] $x^2+y^2$ : minimum: the level curves are ovals closing around the point
[s] $x^2-y^2$ : saddle: the curves cross at the point and move away from it
[v] $x^2$ : flat valley: a whole line of critical points, all minima
:::

To find the candidates we solve a system: as many equations as variables. If $f$ is of second degree the system is linear, and all the algebra of systems becomes useful. If it is of higher degree the solutions can be many, and often we factorise.

When the system is intractable we walk:

$$\mathbf x_{k+1}=\mathbf x_k-\eta\,\nabla f(\mathbf x_k).$$

$\eta$ is called the step, or learning rate. The choice is a compromise: short and safe, or long and fast, up to the limit beyond which we diverge. The last lesson of the station says what that limit is.

The candidates for a global minimum are three families: the internal critical points, the points where $f$ loses differentiability, the border of the domain. Forgetting one is the classic mistake.

| Shape around the critical point | Level curves | A drop placed nearby |
|---|---|---|
| minimum | closed ovals | returns to the point |
| maximum | closed ovals | leaves, in every direction |
| saddle | cross like an X | comes closer, then escapes sideways |

::: approfondimento Saddle points in many variables
At a critical point of a function of $n$ variables the surface can bend upwards or downwards in each of the $n$ principal directions. A minimum asks it to bend upwards in all of them. If every sign were decided by a coin, the probability would be $\tfrac1{2^n}$: with two variables one in four, with twenty one in a million. Real functions have a structure and coins are a rough image, yet the message holds. In neural networks, where $n$ is counted in millions, those who feared being trapped in poor minima discovered that the most common obstacles are saddles and long, almost flat plateaus. The good news is that one can leave a saddle: a little noise is enough, and methods that use randomly chosen data have plenty of it.
:::

## The proofs {#dimostrazione}

**At the minimum the gradient is zero.** Let $P$ be an internal local minimum and $\mathbf u$ any direction. The function of one variable $\varphi(t)=f(P+t\mathbf u)$ has a minimum at $t=0$, hence $\varphi'(0)=0$ by Fermat's theorem. Now $\varphi'(0)=\nabla f(P)\cdot\mathbf u$. A vector perpendicular to every direction is zero. $\square$

**A small step against the gradient goes down.** By differentiability $f(\mathbf x-\eta\nabla f)=f(\mathbf x)-\eta|\nabla f|^2+o(\eta)$. If $\nabla f\neq\mathbf0$, for $\eta$ small enough the term $-\eta|\nabla f|^2$ is in command and the value falls. How small depends on the curvature. $\square$

## Worked examples {#esempi}

::: esempio Optimal dimensions of a box
Volume $32$ dm³, base $x\times y$, height $z=\tfrac{32}{xy}$. The cardboard is $S=xy+2xz+2yz$.

**The function.** Substituting $z$: $S(x,y)=xy+\tfrac{64}y+\tfrac{64}x$.

**The system.** $S_x=y-\tfrac{64}{x^2}=0$ and $S_y=x-\tfrac{64}{y^2}=0$. From the first $y=\tfrac{64}{x^2}$; in the second $x=\tfrac{x^4}{64}$, hence $x^3=64$.

**The shape.** $x=y=4$, $z=2$, $S=48$ dm². Square base and height half the side: it is half a cube, because the lid is missing.

**Is it a minimum?** For $x$ or $y$ close to zero or very large $S$ blows up, and the critical point is unique: the lowest value is there.
:::

::: esempio Minimum of the sum of squared distances
Where to put a warehouse serving the shops at $(0,0)$, $(6,0)$, $(0,9)$, making the sum of the squares of the distances as small as possible?

**The function.** $f=\sum\big((x-x_i)^2+(y-y_i)^2\big)$.

**The gradient.** $f_x=2\sum(x-x_i)=0$ gives $x=\tfrac{0+6+0}3=2$; in the same way $y=3$.

**The reading.** It is the mean of the points, the centroid. With plain distances in place of squares the result changes and there is no formula: we walk with the descent.
:::

The program looks for exactly that point, with the sum of the distances, descending from two positions.

```python The best warehouse
from math import hypot

shops = [(0, 0), (6, 0), (0, 9)]

def total(x, y):
    return sum(hypot(x - a, y - b) for a, b in shops)

for x, y in ((2.0, 3.0), (5.0, 8.0)):
    print(f"from ({x:.0f}, {y:.0f}): {total(x, y):.4f}", end="")
    for step in range(5000):
        gx = sum((x - a) / hypot(x - a, y - b) for a, b in shops)
        gy = sum((y - b) / hypot(x - a, y - b) for a, b in shops)
        x, y = x - 0.05 * gx, y - 0.05 * gy
        if hypot(gx, gy) < 1e-9:
            break
    print(f"  ->  ({x:.4f}, {y:.4f}), total {total(x, y):.4f}, {step} steps")
>>> uscita
from (2, 3): 14.9301  ->  (1.5985, 1.4359), total 14.5097, 1519 steps
from (5, 8): 22.5953  ->  (1.5985, 1.4359), total 14.5097, 1628 steps
```

From the two starts we reach the same point, from which the shops are seen at angles of $120°$: Torricelli had found it with ruler and compasses.

## Common mistakes {#errori}

::: errore Critical point accepted as a minimum
$\nabla f=\mathbf0$ produces candidates. For $x^2-y^2$ the only candidate is a saddle, and there is no minimum at all.
:::

::: errore Neglected boundary of the domain
On a closed domain the minimum can be on the border, with non-zero gradient. The lowest temperature of a room is often at the window.
:::

::: errore Solutions lost in a division
In $2xy=0$, $x^2+y^2=1$, simplifying the first by $x$ makes the points with $x=0$ disappear. We factorise and treat the cases one by one.
:::

## Exercises {#esercizi}

::: esercizio Search for critical points [base]
Find the critical points of $f=x^2+y^2-4x+6y$ and of $g=x^2+xy+y^2-3x$.
>>> soluzione
**The first.** $2x-4=0$, $2y+6=0$: $(2,-3)$. Completing the squares, $f=(x-2)^2+(y+3)^2-13$: it is a minimum.
---
**The second.** $2x+y=3$, $x+2y=0$: $x=2$, $y=-1$.
:::

::: esercizio Gradient descent steps [base]
For $f=x^2+4y^2$ start from $(2,1)$ and take two steps with $\eta=0.1$. What is $f$ each time?
>>> soluzione
**The start.** $f=8$, $\nabla f=(4,8)$.
---
**The first step.** $(1.6;\,0.2)$, $f=2.72$. The gradient is $(3.2;\,1.6)$.
---
**The second.** $(1.28;\,0.04)$, $f=1.64$. The steep direction is already exhausted, the gentle one advances slowly.
:::

::: esercizio Optimal prices of two products [medio]
A company sells two products at prices $p$ and $q$, with sales $40-2p+q$ and $30+p-2q$. Which prices make the revenue largest?
>>> soluzione
**The revenue.** $R=p(40-2p+q)+q(30+p-2q)=40p+30q-2p^2-2q^2+2pq$.
---
**The system.** $40-4p+2q=0$, $30-4q+2p=0$. Hence $q=2p-20$, and $30-8p+80+2p=0$ gives $p=\tfrac{55}3\approx18.3$, $q=\tfrac{50}3\approx16.7$.
---
**The maximum.** The quadratic terms pull downwards in every direction, and $R\approx617$.
:::

::: esercizio Critical points of a separable polynomial [medio]
Find the critical points of $f=x^3-3x+y^3-12y$. Without other tools, which can be a minimum?
>>> soluzione
**The system.** $3x^2=3$ and $3y^2=12$: $x=\pm1$, $y=\pm2$, four points.
---
**The separation.** $f$ is the sum of a function of $x$ and one of $y$. $x^3-3x$ has a minimum at $1$ and a maximum at $-1$; $y^3-12y$ a minimum at $2$, a maximum at $-2$.
---
**The answer.** Local minimum at $(1,2)$, local maximum at $(-1,-2)$, two saddles at the others. There is no global minimum: for $x\to-\infty$ $f$ goes down without end.
:::

::: esercizio Unique local maximum that is not global [avanzato]
Show that $f=3xe^y-x^3-e^{3y}$ has a single critical point, which is a local maximum, and that $f$ is unbounded above. Could this happen with one variable?
>>> soluzione
**The system.** $f_x=3e^y-3x^2=0$, $f_y=3xe^y-3e^{3y}=0$. From the first $e^y=x^2$; in the second $x\cdot x^2=x^6$, hence $x=1$ (with $x=0$ excluded), $y=0$.
---
**The shape.** With $x=1+h$, $y=k$ and second order: $f\approx1-3h^2+3hk-3k^2$, which falls in every direction. It is a local maximum with $f=1$.
---
**The surprise.** For $x\to-\infty$ with $y=0$ we have $f\approx-x^3\to\infty$. In one variable, between a local maximum and a higher point there must be a minimum, that is another critical point. In two the terrain can go down and up again without ever being flat.
:::

## Did you get it? {#domande}

::: domanda Conclusions from a zero gradient
At $P$ we have $\nabla f=\mathbf0$. We can state that:
( ) $P$ is a minimum or a maximum. | It could be a saddle.
(x) Moving a little from $P$, the change of $f$ is of second order. | The linear term is missing, and the quadratic one is in command.
( ) $f$ is constant around $P$. | It is constant only at first order.
:::

::: domanda Oscillations during the descent
During a descent the value of $f$ goes up and down from one step to the next, and on average grows. What should we try?
(x) Reducing $\eta$. | The steps leap over the valley: shorter ones go down.
( ) Increasing $\eta$ to arrive sooner. | They would jump even farther.
( ) Starting from another point. | In this bowl the problem would recur everywhere.
:::

::: domanda Candidates for the global minimum
$f$ is smooth on a closed disc. The candidates for the global minimum are:
( ) The internal critical points. | The border is missing, where the gradient can be non-zero.
( ) The points of the border. | The internal ones are missing.
(x) The internal critical points and the points of the border. | The values are compared, and the smallest wins.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- At an internal minimum the gradient is zero; a zero gradient can hide a maximum or a saddle.
- The candidates are found by solving a system, and the points of the border are added.
- Gradient descent walks towards a valley; the step must be chosen with care.
- The valley reached depends on the start.
:::

**Before this lesson**: [Partial derivatives and gradient](unit:funzioni-di-piu-variabili-1).

**After this lesson**: [Sufficient conditions and convexity](unit:ottimizzazione-libera-e-vincolata-2).

**Further reading**: S. Boyd and L. Vandenberghe, *Convex Optimization*, chapter 9; I. Goodfellow, Y. Bengio and A. Courville, *Deep Learning*, chapter 4.
