---
unit: correzione-degli-errori-4
titolo: Surface codes
sottotitolo: Short questions between neighbours, a detective who guesses, and a threshold below which growing pays
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Scalability of codes
In the lesson on [Shor's algorithm](unit:algoritmo-di-shor-4) thousands of qubits were needed with errors around one in ten billion. Today's qubits err once in a thousand. The code with seven reaches two in a hundred thousand, and to go lower the distance must be increased. But the questions grow longer, involve distant qubits, and every extra gate brings further errors. Can one grow at will without the remedy becoming the problem?
:::

The answer came in $1997$ from Alexei Kitaev: arrange the qubits on a **surface**, and ask only short questions, between neighbours. The surface can grow, the questions stay at four qubits.

## The idea in words {#idea}

::: idea Footprints in the snow
At night someone crossed a snowy field, and the wind has erased almost everything: what remains is the point where he appeared and the one where he vanished. The guard does not see the path. If the traces are two and close, he concludes that the walk was short, from one to the other. If there is one near the fence, he concludes that the visitor came in from there.
:::

The traces are the lit questions, the path a chain of hit qubits, the fence the edge of the surface. The guard is a program, the **decoder**: it looks for the shortest explanation. It is wrong only when the visitor took an unusually long way round.

The analogy has two limits.

- The guard cares about the path. The code only needs to know whether the walk crossed the whole field, from one fence to the opposite one: two paths with the same ends are, usually, equivalent.
- The field is looked at once. The questions are repeated at every round, and at times they lie: the real detective works on a stack of photographs.

## The guided experiment {#esperimento}

In the laboratory $25$ qubits form a square. The solid tiles are the questions that discover the $X$s, each with its light; the faint ones discover the $Z$s. The circles mark the qubits on which the decoder wants to act.

::: previsione Three errors along a diagonal
A surface of distance $5$ repairs any two errors. We put in three, in a chain that stops one step from the top edge and one step from the bottom one. What remedy does the decoder propose?
( ) Flipping the same three qubits.
(x) Flipping two others.
( ) None: the lights stay off.
( ) Flipping all twenty-five.
>>> esito
The lights are two, each one step from an edge. Two walks of one qubit explain everything, and are shorter than one of three. The decoder chooses them: errors and remedy together form a chain of five that crosses the surface, and the data is flipped.
:::

::: laboratorio sindromi
{"vista":"superficie","distanza":5,"errori":[6,12,17],"p":0.05,"seme":1}
---
Remove the qubit at the centre of the chain: what changes? Then set the probability to $5\%$, press “Two thousand trials” and compare the three distances. Repeat at $10\%$ and at $15\%$. For which probabilities does the largest surface pay?
:::

At $5\%$ the large surface wins, at $15\%$ it loses. In between, around $10\%$, the three distances give the same result: that is the **threshold**.

## The formalism {#formalismo}

A surface of distance $d$ has $d^2$ qubits for the data, in a square, and $d^2-1$ service ones, one per question: in all $2d^2-1$.

The questions alternate as on a chessboard. Half are products of four $Z$s and discover the $X$s, half products of four $X$s and discover the $Z$s. On the edge two are enough. Neighbouring tiles of different type share a side, that is two qubits: by the [rule of evens](unit:correzione-degli-errori-3) they are all compatible.

::: lettura A chain is seen from its ends
{"w":432,"h":252,"items":[{"t":"rect","p":[40,34,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[132,34,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[224,34,18,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[22,80,18,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[86,80,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[178,80,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[40,126,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[132,126,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[224,126,18,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[22,172,18,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[86,172,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[178,172,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"circle","p":[40,34,12],"c":"body"},{"t":"poly","pts":[[52.0,34.0],[51.8,36.3],[51.1,38.6],[50.0,40.7],[48.5,42.5],[46.7,44.0],[44.6,45.1],[42.3,45.8],[40.0,46.0],[37.7,45.8],[35.4,45.1],[33.3,44.0],[31.5,42.5],[30.0,40.7],[28.9,38.6],[28.2,36.3],[28.0,34.0],[28.2,31.7],[28.9,29.4],[30.0,27.3],[31.5,25.5],[33.3,24.0],[35.4,22.9],[37.7,22.2],[40.0,22.0],[42.3,22.2],[44.6,22.9],[46.7,24.0],[48.5,25.5],[50.0,27.3],[51.1,29.4],[51.8,31.7],[52.0,34.0]],"c":"ax","w":1.6},{"t":"circle","p":[86,34,12],"c":"body"},{"t":"poly","pts":[[98.0,34.0],[97.8,36.3],[97.1,38.6],[96.0,40.7],[94.5,42.5],[92.7,44.0],[90.6,45.1],[88.3,45.8],[86.0,46.0],[83.7,45.8],[81.4,45.1],[79.3,44.0],[77.5,42.5],[76.0,40.7],[74.9,38.6],[74.2,36.3],[74.0,34.0],[74.2,31.7],[74.9,29.4],[76.0,27.3],[77.5,25.5],[79.3,24.0],[81.4,22.9],[83.7,22.2],[86.0,22.0],[88.3,22.2],[90.6,22.9],[92.7,24.0],[94.5,25.5],[96.0,27.3],[97.1,29.4],[97.8,31.7],[98.0,34.0]],"c":"ax","w":1.6},{"t":"circle","p":[132,34,12],"c":"body"},{"t":"poly","pts":[[144.0,34.0],[143.8,36.3],[143.1,38.6],[142.0,40.7],[140.5,42.5],[138.7,44.0],[136.6,45.1],[134.3,45.8],[132.0,46.0],[129.7,45.8],[127.4,45.1],[125.3,44.0],[123.5,42.5],[122.0,40.7],[120.9,38.6],[120.2,36.3],[120.0,34.0],[120.2,31.7],[120.9,29.4],[122.0,27.3],[123.5,25.5],[125.3,24.0],[127.4,22.9],[129.7,22.2],[132.0,22.0],[134.3,22.2],[136.6,22.9],[138.7,24.0],[140.5,25.5],[142.0,27.3],[143.1,29.4],[143.8,31.7],[144.0,34.0]],"c":"ax","w":1.6},{"t":"circle","p":[178,34,12],"c":"body"},{"t":"poly","pts":[[190.0,34.0],[189.8,36.3],[189.1,38.6],[188.0,40.7],[186.5,42.5],[184.7,44.0],[182.6,45.1],[180.3,45.8],[178.0,46.0],[175.7,45.8],[173.4,45.1],[171.3,44.0],[169.5,42.5],[168.0,40.7],[166.9,38.6],[166.2,36.3],[166.0,34.0],[166.2,31.7],[166.9,29.4],[168.0,27.3],[169.5,25.5],[171.3,24.0],[173.4,22.9],[175.7,22.2],[178.0,22.0],[180.3,22.2],[182.6,22.9],[184.7,24.0],[186.5,25.5],[188.0,27.3],[189.1,29.4],[189.8,31.7],[190.0,34.0]],"c":"ax","w":1.6},{"t":"circle","p":[224,34,12],"c":"body"},{"t":"poly","pts":[[236.0,34.0],[235.8,36.3],[235.1,38.6],[234.0,40.7],[232.5,42.5],[230.7,44.0],[228.6,45.1],[226.3,45.8],[224.0,46.0],[221.7,45.8],[219.4,45.1],[217.3,44.0],[215.5,42.5],[214.0,40.7],[212.9,38.6],[212.2,36.3],[212.0,34.0],[212.2,31.7],[212.9,29.4],[214.0,27.3],[215.5,25.5],[217.3,24.0],[219.4,22.9],[221.7,22.2],[224.0,22.0],[226.3,22.2],[228.6,22.9],[230.7,24.0],[232.5,25.5],[234.0,27.3],[235.1,29.4],[235.8,31.7],[236.0,34.0]],"c":"ax","w":1.6},{"t":"circle","p":[40,80,12],"c":"body"},{"t":"poly","pts":[[52.0,80.0],[51.8,82.3],[51.1,84.6],[50.0,86.7],[48.5,88.5],[46.7,90.0],[44.6,91.1],[42.3,91.8],[40.0,92.0],[37.7,91.8],[35.4,91.1],[33.3,90.0],[31.5,88.5],[30.0,86.7],[28.9,84.6],[28.2,82.3],[28.0,80.0],[28.2,77.7],[28.9,75.4],[30.0,73.3],[31.5,71.5],[33.3,70.0],[35.4,68.9],[37.7,68.2],[40.0,68.0],[42.3,68.2],[44.6,68.9],[46.7,70.0],[48.5,71.5],[50.0,73.3],[51.1,75.4],[51.8,77.7],[52.0,80.0]],"c":"ax","w":1.6},{"t":"circle","p":[86,80,12],"c":"body"},{"t":"poly","pts":[[98.0,80.0],[97.8,82.3],[97.1,84.6],[96.0,86.7],[94.5,88.5],[92.7,90.0],[90.6,91.1],[88.3,91.8],[86.0,92.0],[83.7,91.8],[81.4,91.1],[79.3,90.0],[77.5,88.5],[76.0,86.7],[74.9,84.6],[74.2,82.3],[74.0,80.0],[74.2,77.7],[74.9,75.4],[76.0,73.3],[77.5,71.5],[79.3,70.0],[81.4,68.9],[83.7,68.2],[86.0,68.0],[88.3,68.2],[90.6,68.9],[92.7,70.0],[94.5,71.5],[96.0,73.3],[97.1,75.4],[97.8,77.7],[98.0,80.0]],"c":"force3","w":3.4,"parte":"x"},{"t":"text","p":[86,85],"s":"X","size":15,"c":"force3","parte":"x"},{"t":"circle","p":[132,80,12],"c":"body"},{"t":"poly","pts":[[144.0,80.0],[143.8,82.3],[143.1,84.6],[142.0,86.7],[140.5,88.5],[138.7,90.0],[136.6,91.1],[134.3,91.8],[132.0,92.0],[129.7,91.8],[127.4,91.1],[125.3,90.0],[123.5,88.5],[122.0,86.7],[120.9,84.6],[120.2,82.3],[120.0,80.0],[120.2,77.7],[120.9,75.4],[122.0,73.3],[123.5,71.5],[125.3,70.0],[127.4,68.9],[129.7,68.2],[132.0,68.0],[134.3,68.2],[136.6,68.9],[138.7,70.0],[140.5,71.5],[142.0,73.3],[143.1,75.4],[143.8,77.7],[144.0,80.0]],"c":"ax","w":1.6},{"t":"circle","p":[178,80,12],"c":"body"},{"t":"poly","pts":[[190.0,80.0],[189.8,82.3],[189.1,84.6],[188.0,86.7],[186.5,88.5],[184.7,90.0],[182.6,91.1],[180.3,91.8],[178.0,92.0],[175.7,91.8],[173.4,91.1],[171.3,90.0],[169.5,88.5],[168.0,86.7],[166.9,84.6],[166.2,82.3],[166.0,80.0],[166.2,77.7],[166.9,75.4],[168.0,73.3],[169.5,71.5],[171.3,70.0],[173.4,68.9],[175.7,68.2],[178.0,68.0],[180.3,68.2],[182.6,68.9],[184.7,70.0],[186.5,71.5],[188.0,73.3],[189.1,75.4],[189.8,77.7],[190.0,80.0]],"c":"ax","w":1.6},{"t":"circle","p":[224,80,12],"c":"body"},{"t":"poly","pts":[[236.0,80.0],[235.8,82.3],[235.1,84.6],[234.0,86.7],[232.5,88.5],[230.7,90.0],[228.6,91.1],[226.3,91.8],[224.0,92.0],[221.7,91.8],[219.4,91.1],[217.3,90.0],[215.5,88.5],[214.0,86.7],[212.9,84.6],[212.2,82.3],[212.0,80.0],[212.2,77.7],[212.9,75.4],[214.0,73.3],[215.5,71.5],[217.3,70.0],[219.4,68.9],[221.7,68.2],[224.0,68.0],[226.3,68.2],[228.6,68.9],[230.7,70.0],[232.5,71.5],[234.0,73.3],[235.1,75.4],[235.8,77.7],[236.0,80.0]],"c":"ax","w":1.6},{"t":"circle","p":[40,126,12],"c":"body"},{"t":"poly","pts":[[52.0,126.0],[51.8,128.3],[51.1,130.6],[50.0,132.7],[48.5,134.5],[46.7,136.0],[44.6,137.1],[42.3,137.8],[40.0,138.0],[37.7,137.8],[35.4,137.1],[33.3,136.0],[31.5,134.5],[30.0,132.7],[28.9,130.6],[28.2,128.3],[28.0,126.0],[28.2,123.7],[28.9,121.4],[30.0,119.3],[31.5,117.5],[33.3,116.0],[35.4,114.9],[37.7,114.2],[40.0,114.0],[42.3,114.2],[44.6,114.9],[46.7,116.0],[48.5,117.5],[50.0,119.3],[51.1,121.4],[51.8,123.7],[52.0,126.0]],"c":"ax","w":1.6},{"t":"circle","p":[86,126,12],"c":"body"},{"t":"poly","pts":[[98.0,126.0],[97.8,128.3],[97.1,130.6],[96.0,132.7],[94.5,134.5],[92.7,136.0],[90.6,137.1],[88.3,137.8],[86.0,138.0],[83.7,137.8],[81.4,137.1],[79.3,136.0],[77.5,134.5],[76.0,132.7],[74.9,130.6],[74.2,128.3],[74.0,126.0],[74.2,123.7],[74.9,121.4],[76.0,119.3],[77.5,117.5],[79.3,116.0],[81.4,114.9],[83.7,114.2],[86.0,114.0],[88.3,114.2],[90.6,114.9],[92.7,116.0],[94.5,117.5],[96.0,119.3],[97.1,121.4],[97.8,123.7],[98.0,126.0]],"c":"ax","w":1.6},{"t":"circle","p":[132,126,12],"c":"body"},{"t":"poly","pts":[[144.0,126.0],[143.8,128.3],[143.1,130.6],[142.0,132.7],[140.5,134.5],[138.7,136.0],[136.6,137.1],[134.3,137.8],[132.0,138.0],[129.7,137.8],[127.4,137.1],[125.3,136.0],[123.5,134.5],[122.0,132.7],[120.9,130.6],[120.2,128.3],[120.0,126.0],[120.2,123.7],[120.9,121.4],[122.0,119.3],[123.5,117.5],[125.3,116.0],[127.4,114.9],[129.7,114.2],[132.0,114.0],[134.3,114.2],[136.6,114.9],[138.7,116.0],[140.5,117.5],[142.0,119.3],[143.1,121.4],[143.8,123.7],[144.0,126.0]],"c":"force3","w":3.4,"parte":"x"},{"t":"text","p":[132,131],"s":"X","size":15,"c":"force3","parte":"x"},{"t":"circle","p":[178,126,12],"c":"body"},{"t":"poly","pts":[[190.0,126.0],[189.8,128.3],[189.1,130.6],[188.0,132.7],[186.5,134.5],[184.7,136.0],[182.6,137.1],[180.3,137.8],[178.0,138.0],[175.7,137.8],[173.4,137.1],[171.3,136.0],[169.5,134.5],[168.0,132.7],[166.9,130.6],[166.2,128.3],[166.0,126.0],[166.2,123.7],[166.9,121.4],[168.0,119.3],[169.5,117.5],[171.3,116.0],[173.4,114.9],[175.7,114.2],[178.0,114.0],[180.3,114.2],[182.6,114.9],[184.7,116.0],[186.5,117.5],[188.0,119.3],[189.1,121.4],[189.8,123.7],[190.0,126.0]],"c":"ax","w":1.6},{"t":"circle","p":[224,126,12],"c":"body"},{"t":"poly","pts":[[236.0,126.0],[235.8,128.3],[235.1,130.6],[234.0,132.7],[232.5,134.5],[230.7,136.0],[228.6,137.1],[226.3,137.8],[224.0,138.0],[221.7,137.8],[219.4,137.1],[217.3,136.0],[215.5,134.5],[214.0,132.7],[212.9,130.6],[212.2,128.3],[212.0,126.0],[212.2,123.7],[212.9,121.4],[214.0,119.3],[215.5,117.5],[217.3,116.0],[219.4,114.9],[221.7,114.2],[224.0,114.0],[226.3,114.2],[228.6,114.9],[230.7,116.0],[232.5,117.5],[234.0,119.3],[235.1,121.4],[235.8,123.7],[236.0,126.0]],"c":"ax","w":1.6},{"t":"circle","p":[40,172,12],"c":"body"},{"t":"poly","pts":[[52.0,172.0],[51.8,174.3],[51.1,176.6],[50.0,178.7],[48.5,180.5],[46.7,182.0],[44.6,183.1],[42.3,183.8],[40.0,184.0],[37.7,183.8],[35.4,183.1],[33.3,182.0],[31.5,180.5],[30.0,178.7],[28.9,176.6],[28.2,174.3],[28.0,172.0],[28.2,169.7],[28.9,167.4],[30.0,165.3],[31.5,163.5],[33.3,162.0],[35.4,160.9],[37.7,160.2],[40.0,160.0],[42.3,160.2],[44.6,160.9],[46.7,162.0],[48.5,163.5],[50.0,165.3],[51.1,167.4],[51.8,169.7],[52.0,172.0]],"c":"ax","w":1.6},{"t":"circle","p":[86,172,12],"c":"body"},{"t":"poly","pts":[[98.0,172.0],[97.8,174.3],[97.1,176.6],[96.0,178.7],[94.5,180.5],[92.7,182.0],[90.6,183.1],[88.3,183.8],[86.0,184.0],[83.7,183.8],[81.4,183.1],[79.3,182.0],[77.5,180.5],[76.0,178.7],[74.9,176.6],[74.2,174.3],[74.0,172.0],[74.2,169.7],[74.9,167.4],[76.0,165.3],[77.5,163.5],[79.3,162.0],[81.4,160.9],[83.7,160.2],[86.0,160.0],[88.3,160.2],[90.6,160.9],[92.7,162.0],[94.5,163.5],[96.0,165.3],[97.1,167.4],[97.8,169.7],[98.0,172.0]],"c":"ax","w":1.6},{"t":"circle","p":[132,172,12],"c":"body"},{"t":"poly","pts":[[144.0,172.0],[143.8,174.3],[143.1,176.6],[142.0,178.7],[140.5,180.5],[138.7,182.0],[136.6,183.1],[134.3,183.8],[132.0,184.0],[129.7,183.8],[127.4,183.1],[125.3,182.0],[123.5,180.5],[122.0,178.7],[120.9,176.6],[120.2,174.3],[120.0,172.0],[120.2,169.7],[120.9,167.4],[122.0,165.3],[123.5,163.5],[125.3,162.0],[127.4,160.9],[129.7,160.2],[132.0,160.0],[134.3,160.2],[136.6,160.9],[138.7,162.0],[140.5,163.5],[142.0,165.3],[143.1,167.4],[143.8,169.7],[144.0,172.0]],"c":"force3","w":3.4,"parte":"x"},{"t":"text","p":[132,177],"s":"X","size":15,"c":"force3","parte":"x"},{"t":"circle","p":[178,172,12],"c":"body"},{"t":"poly","pts":[[190.0,172.0],[189.8,174.3],[189.1,176.6],[188.0,178.7],[186.5,180.5],[184.7,182.0],[182.6,183.1],[180.3,183.8],[178.0,184.0],[175.7,183.8],[173.4,183.1],[171.3,182.0],[169.5,180.5],[168.0,178.7],[166.9,176.6],[166.2,174.3],[166.0,172.0],[166.2,169.7],[166.9,167.4],[168.0,165.3],[169.5,163.5],[171.3,162.0],[173.4,160.9],[175.7,160.2],[178.0,160.0],[180.3,160.2],[182.6,160.9],[184.7,162.0],[186.5,163.5],[188.0,165.3],[189.1,167.4],[189.8,169.7],[190.0,172.0]],"c":"ax","w":1.6},{"t":"circle","p":[224,172,12],"c":"body"},{"t":"poly","pts":[[236.0,172.0],[235.8,174.3],[235.1,176.6],[234.0,178.7],[232.5,180.5],[230.7,182.0],[228.6,183.1],[226.3,183.8],[224.0,184.0],[221.7,183.8],[219.4,183.1],[217.3,182.0],[215.5,180.5],[214.0,178.7],[212.9,176.6],[212.2,174.3],[212.0,172.0],[212.2,169.7],[212.9,167.4],[214.0,165.3],[215.5,163.5],[217.3,162.0],[219.4,160.9],[221.7,160.2],[224.0,160.0],[226.3,160.2],[228.6,160.9],[230.7,162.0],[232.5,163.5],[234.0,165.3],[235.1,167.4],[235.8,169.7],[236.0,172.0]],"c":"ax","w":1.6},{"t":"circle","p":[40,218,12],"c":"body"},{"t":"poly","pts":[[52.0,218.0],[51.8,220.3],[51.1,222.6],[50.0,224.7],[48.5,226.5],[46.7,228.0],[44.6,229.1],[42.3,229.8],[40.0,230.0],[37.7,229.8],[35.4,229.1],[33.3,228.0],[31.5,226.5],[30.0,224.7],[28.9,222.6],[28.2,220.3],[28.0,218.0],[28.2,215.7],[28.9,213.4],[30.0,211.3],[31.5,209.5],[33.3,208.0],[35.4,206.9],[37.7,206.2],[40.0,206.0],[42.3,206.2],[44.6,206.9],[46.7,208.0],[48.5,209.5],[50.0,211.3],[51.1,213.4],[51.8,215.7],[52.0,218.0]],"c":"ax","w":1.6},{"t":"circle","p":[86,218,12],"c":"body"},{"t":"poly","pts":[[98.0,218.0],[97.8,220.3],[97.1,222.6],[96.0,224.7],[94.5,226.5],[92.7,228.0],[90.6,229.1],[88.3,229.8],[86.0,230.0],[83.7,229.8],[81.4,229.1],[79.3,228.0],[77.5,226.5],[76.0,224.7],[74.9,222.6],[74.2,220.3],[74.0,218.0],[74.2,215.7],[74.9,213.4],[76.0,211.3],[77.5,209.5],[79.3,208.0],[81.4,206.9],[83.7,206.2],[86.0,206.0],[88.3,206.2],[90.6,206.9],[92.7,208.0],[94.5,209.5],[96.0,211.3],[97.1,213.4],[97.8,215.7],[98.0,218.0]],"c":"ax","w":1.6},{"t":"circle","p":[132,218,12],"c":"body"},{"t":"poly","pts":[[144.0,218.0],[143.8,220.3],[143.1,222.6],[142.0,224.7],[140.5,226.5],[138.7,228.0],[136.6,229.1],[134.3,229.8],[132.0,230.0],[129.7,229.8],[127.4,229.1],[125.3,228.0],[123.5,226.5],[122.0,224.7],[120.9,222.6],[120.2,220.3],[120.0,218.0],[120.2,215.7],[120.9,213.4],[122.0,211.3],[123.5,209.5],[125.3,208.0],[127.4,206.9],[129.7,206.2],[132.0,206.0],[134.3,206.2],[136.6,206.9],[138.7,208.0],[140.5,209.5],[142.0,211.3],[143.1,213.4],[143.8,215.7],[144.0,218.0]],"c":"ax","w":1.6},{"t":"circle","p":[178,218,12],"c":"body"},{"t":"poly","pts":[[190.0,218.0],[189.8,220.3],[189.1,222.6],[188.0,224.7],[186.5,226.5],[184.7,228.0],[182.6,229.1],[180.3,229.8],[178.0,230.0],[175.7,229.8],[173.4,229.1],[171.3,228.0],[169.5,226.5],[168.0,224.7],[166.9,222.6],[166.2,220.3],[166.0,218.0],[166.2,215.7],[166.9,213.4],[168.0,211.3],[169.5,209.5],[171.3,208.0],[173.4,206.9],[175.7,206.2],[178.0,206.0],[180.3,206.2],[182.6,206.9],[184.7,208.0],[186.5,209.5],[188.0,211.3],[189.1,213.4],[189.8,215.7],[190.0,218.0]],"c":"ax","w":1.6},{"t":"circle","p":[224,218,12],"c":"body"},{"t":"poly","pts":[[236.0,218.0],[235.8,220.3],[235.1,222.6],[234.0,224.7],[232.5,226.5],[230.7,228.0],[228.6,229.1],[226.3,229.8],[224.0,230.0],[221.7,229.8],[219.4,229.1],[217.3,228.0],[215.5,226.5],[214.0,224.7],[212.9,222.6],[212.2,220.3],[212.0,218.0],[212.2,215.7],[212.9,213.4],[214.0,211.3],[215.5,209.5],[217.3,208.0],[219.4,206.9],[221.7,206.2],[224.0,206.0],[226.3,206.2],[228.6,206.9],[230.7,208.0],[232.5,209.5],[234.0,211.3],[235.1,213.4],[235.8,215.7],[236.0,218.0]],"c":"ax","w":1.6},{"t":"circle","p":[63.0,57.0,8],"c":"accent","parte":"l"},{"t":"circle","p":[109.0,195.0,8],"c":"accent","parte":"l"},{"t":"text","p":[272,66],"s":"one question","size":14.5,"c":"force","a":"start","parte":"d"},{"t":"text","p":[272,86],"s":"every four qubits","size":14.5,"c":"force","a":"start","parte":"d"},{"t":"text","p":[272,128],"s":"a chain of errors","size":14.5,"c":"force3","a":"start","parte":"x"},{"t":"text","p":[272,170],"s":"two lights, at the ends","size":14.5,"c":"accent","a":"start","parte":"l"}]}
---
$$\parte{l}{s_k}=\Bigl(\parte{x}{\textstyle\sum_{q\in k}e_q}\Bigr)\bmod2\qquad\parte{d}{k=\{q_1,q_2,q_3,q_4\}}$$

[d] the questions : each looks at the four qubits at its corners
[x] $e_q$ : the errors: $1$ if qubit $q$ has undergone an $X$
[l] $s_k$ : the lights: the chain touches the tiles in the middle twice, and only once those at the ends
:::

**The data.** $\bar X$ is a column of $X$s from the top edge to the bottom one; $\bar Z$ a row of $Z$s from left to right. A column and a row meet at one qubit, so they anticommute, as they must. The shortest crossing counts $d$ qubits: that is the distance.

**The decoder.** The lit lights are paired two by two, or with the edge, so that the total number of steps is smallest. It is a problem on [graphs](unit:grafi-e-alberi-2), and Jack Edmonds found an efficient solution to it in $1965$. The program must answer quickly: on a superconducting machine a round of answers arrives every millionth of a second.

::: legge Scaling law below the threshold
If $p$ is the error of the qubits and $p_s$ the threshold, the error of the data is about

$$\varepsilon_d\simeq A\Bigl(\frac p{p_s}\Bigr)^{(d+1)/2},\qquad\Lambda=\frac{\varepsilon_d}{\varepsilon_{d+2}}\simeq\frac{p_s}p.$$

$\Lambda$ tells how many times the error falls when the distance grows by two.
:::

The exponent is the minimum number of errors that deceive the code. Below the threshold the protection grows exponentially, while the qubits grow as a square. It is the trade that makes a large machine possible.

**The true threshold.** The $10\%$ of the laboratory holds when the questions always tell the truth. With imperfect gates and measurements the answers err, the rounds are repeated, and the pairings are made in space and time. The threshold falls to around $1\%$, and for a useful $\Lambda$ operations well below it are needed.

::: metodo Estimate of the physical qubits
1. Take a measured value, $\varepsilon$ at distance $d_0$, and its $\Lambda$.
2. Divide by $\Lambda$ until you fall below the wanted error. Each division costs two units of distance.
3. The physical qubits are $2d^2-1$. Multiply by the logical qubits of the computation.
:::

::: approfondimento Experimental realisations
At the end of $2024$ the Google group showed three surfaces on the same type of circuit, with distance $3$, $5$ and $7$: the error fell each time by $2.14$. The largest, with $101$ qubits, erred in $0.14\%$ of the rounds, and the data lived $2.4$ times longer than the best of its components. In the same series a line of qubits protected from flips only, $29$ long, met about once an hour a collective failure, which no model of independent errors foresees. It is a reminder: the theory assumes scattered errors, and nature at times sends them in groups.

Other codes save qubits by asking for longer connections. In $2024$ an IBM group described a **low-density** code that hosts twelve logical qubits, at distance $12$, in $288$ physical qubits: with surfaces, for equal protection, nearly three thousand would be needed. Each question stays short, six qubits, and some of them are far away. Atoms and ions, which can be moved, are natural candidates.
:::

## The proofs {#dimostrazione}

**Two lights per chain.** Two consecutive errors of a chain are in the same tile, which counts two and is silent. The tiles at the ends count one. If an end is on the top or bottom edge, beyond it there is no tile of that type, and the light is missing. $\square$

**When the remedy saves the data.** Errors and remedy light the same lights, so their sum lights none. It is made of closed loops and of chains from edge to edge. A loop is a product of questions of the other type, and the state does not feel it. So is a chain that comes back to the same edge. There remains the crossing from top to bottom, which is $\bar X$. The data is safe if the crossings are even in number. $\square$

**Why a threshold exists.** For the decoder to be wrong, on a chain of length $\ell\ge d$ at least half of the qubits must be hit: the probability is at most $2^\ell p^{\ell/2}$. The chains of length $\ell$ that start from an edge are at most $d\cdot3^\ell$, because at each step there are at most three ways of going on. The sum is controlled by $(6\sqrt p)^d$. If $p<\tfrac1{36}$ the base is less than one, and the error vanishes as $d$ grows. The estimate is rough, the true value is around $10\%$, and it is enough to prove that the threshold is there. $\square$

## Worked examples {#esempi}

::: esempio Logical error at three distances
With perfect questions, the error of the data is this. Where does growing pay?

| $p$ | $d=3$ | $d=5$ | $d=7$ |
|---|---|---|---|
| $2\%$ | $0.67\%$ | $0.20\%$ | $0.06\%$ |
| $5\%$ | $3.7\%$ | $2.5\%$ | $1.7\%$ |
| $10\%$ | $12.0\%$ | $12.4\%$ | $12.8\%$ |
| $15\%$ | $22\%$ | $26\%$ | $29\%$ |

**Below.** At $2\%$ each step divides by more than three. At $5\%$ by about one and a half.

**Above.** At $15\%$ the large surface is the worst: too many errors, and the chains get mixed up.

**The reading.** Far from the threshold the same technology, a little better, yields much more. Halving $p$ is worth doubling $\Lambda$.
:::

::: esempio Distance for a given logical error
At distance $7$ the error per round is $1.43\cdot10^{-3}$, with $\Lambda=2.14$. What distance leads to one in a million? How many qubits? And with $\Lambda=4$?

**The steps.** One must divide by $1430$. $2.14^9\simeq941$ is too little, $2.14^{10}\simeq2014$ is enough: ten steps, $d=27$.

**The qubits.** $2\cdot27^2-1=1457$ for each logical qubit.

**A better $\Lambda$.** $4^5=1024$, $4^6=4096$: six steps, $d=19$, $721$ qubits. With the same target the machine is halved.
:::

::: esempio Physical qubits for RSA-$2048$
A computation asks for $6200$ logical qubits. With $1457$ physical qubits each, how many are they in all? Why do published estimates reach twenty million or fall below a million?

**The product.** $6200\cdot1457\simeq9$ million.

**Upwards.** Room is needed for moving the data, and workshops for the [magic states](unit:universalita-e-compilazione-4) of the $T$ gates.

**Downwards.** Algorithms with fewer logical qubits, and denser codes for those that wait. In six years the estimate for RSA has fallen twenty times, with the same physical error of one in a thousand.
:::

```python A surface and its decoder
import random
from itertools import combinations

def surface(d):
    """For each qubit, the questions an X lights, written as bits."""
    touches, k = [0] * (d * d), 0
    for i in range(1, d):
        for j in range(d + 1):
            if (i + j) % 2:
                continue
            for r, c in ((i - 1, j - 1), (i - 1, j), (i, j - 1), (i, j)):
                if 0 <= c < d:
                    touches[r * d + c] |= 1 << k
            k += 1
    return touches, k

def remedies(d):
    """For each syndrome the shortest remedy, found breadth first."""
    touches, _ = surface(d)
    table, frontier = {0: 0}, [0]
    while frontier:
        following = []
        for s in frontier:
            for q, t in enumerate(touches):
                if s ^ t not in table:
                    table[s ^ t] = table[s] ^ (1 << q)
                    following.append(s ^ t)
        frontier = following
    return touches, table

def safe(d, errors, touches, table):
    s = e = 0
    for q in errors:
        s ^= touches[q]
        e ^= 1 << q
    rest = (e ^ table[s]) & ((1 << d) - 1)   # the first row: how many chains cross it
    return rest.bit_count() % 2 == 0

codes = {d: remedies(d) for d in (3, 5)}
for d, (touches, table) in codes.items():
    k = (d + 1) // 2
    groups = list(combinations(range(d * d), k))
    bad = sum(not safe(d, g, touches, table) for g in groups)
    print(f"d = {d}: {len(table)} syndromes, {bad} groups of {k} errors deceive, out of {len(groups)}")

random.seed(7)
TRIALS = 20000
for p in (0.02, 0.05, 0.10, 0.15):
    results = []
    for d, (touches, table) in codes.items():
        bad = sum(
            not safe(d, [q for q in range(d * d) if random.random() < p], touches, table) for _ in range(TRIALS)
        )
        results.append(f"d = {d}: {100 * bad / TRIALS:5.2f} %")
    print(f"p = {p:.2f}  ", "   ".join(results))
>>> uscita
d = 3: 16 syndromes, 18 groups of 2 errors deceive, out of 36
d = 5: 4096 syndromes, 292 groups of 3 errors deceive, out of 2300
p = 0.02   d = 3:  0.64 %   d = 5:  0.20 %
p = 0.05   d = 3:  3.60 %   d = 5:  2.48 %
p = 0.10   d = 3: 12.03 %   d = 5: 12.45 %
p = 0.15   d = 3: 21.50 %   d = 5: 25.53 %
```

The table of remedies has a row for each combination of lights: $4096$ for distance five, sixteen million for seven. That is why real decoders pair the lights instead of consulting a list.

## Common mistakes {#errori}

::: errore Protection growing with the qubits
It holds only below the threshold. Above it, each added qubit brings more errors than it helps to find. The first question to ask of an announcement is how large $\Lambda$ is, and whether it exceeds one.
:::

::: errore True error and equivalent correction
It finds a short explanation, often different from the true one. If the two differ by a loop, the data is safe all the same. What counts is the crossing, and the path makes no difference.
:::

::: errore Neglected duration of the correction cycle
An error is given per round of questions. A round lasts a millionth of a second in superconducting circuits, and fractions of a second in ions. A machine with errors ten times smaller and rounds a hundred thousand times slower may lose the race, or win it: it depends on the computation.
:::

## Exercises {#esercizi}

::: esercizio Parameters of a surface [base]
How many qubits, how many questions and how many repairable errors does a surface of distance $9$ have?
>>> soluzione
**The qubits.** $81$ for the data and $80$ service ones, one per question: $161$.
---
**The errors.** Any $\tfrac{9-1}2=4$.
:::

::: esercizio Isolated syndrome in the lattice [base]
A single light goes on, in the middle of the surface. What happened? What remedy does the decoder propose?
>>> soluzione
**The error.** A chain has two ends. If only one is seen, the other is on the top or bottom edge.
---
**The remedy.** The shortest chain from the light to the nearest edge.
:::

::: esercizio Error suppression factor [medio]
With distance $3$, $5$ and $7$ errors per round of $5.5\cdot10^{-4}$, $3.8\cdot10^{-5}$ and $5\cdot10^{-6}$ are measured. What is $\Lambda$ in the two steps? What error do you expect at distance $9$, with the same factor as in the last step?
>>> soluzione
**The steps.** $\tfrac{5.5\cdot10^{-4}}{3.8\cdot10^{-5}}\simeq14$ and $\tfrac{3.8\cdot10^{-5}}{5\cdot10^{-6}}\simeq8$.
---
**The prediction.** $\tfrac{5\cdot10^{-6}}8\simeq6\cdot10^{-7}$.
---
**The caution.** The factor falls from one step to the next. It may be an uncertainty of the measurement, or the first sign of errors the code does not know about.
:::

::: esercizio Leading term of the logical error [medio]
At distance $3$, $18$ pairs of errors out of $36$ deceive, at distance $5$, $292$ triples out of $2300$ do. With $p=1\%$, estimate the two final errors and their ratio.
>>> soluzione
**The two values.** $18\cdot10^{-4}=0.18\%$ and $292\cdot10^{-6}=0.029\%$. The full count gives $0.17\%$ and $0.027\%$.
---
**The ratio.** About $6$: it is $\Lambda$ at this probability. With $p=0.1\%$ it would be about $62$.
:::

::: esercizio Distance required for a long computation [avanzato]
A computation uses $1000$ logical qubits for $10^9$ rounds. What error per qubit and per round leaves a success probability of at least $\tfrac12$? What distance is needed with $\varepsilon_7=1.43\cdot10^{-3}$ and $\Lambda=4$? How many physical qubits?
>>> soluzione
**The error.** The chances of erring are $10^{12}$. $e^{-10^{12}\varepsilon}\ge\tfrac12$ requires $\varepsilon\le7\cdot10^{-13}$.
---
**The distance.** One must divide by $2\cdot10^9$. $4^{15}\simeq1.07\cdot10^9$ is too little, $4^{16}\simeq4.3\cdot10^9$ is enough: sixteen steps, $d=39$.
---
**The qubits.** $2\cdot39^2-1=3041$ for each, three million in all. With rounds of one microsecond the computation lasts a quarter of an hour.
:::

## Did you get it? {#domande}

::: domanda Information available to the decoder
A chain of four $X$s, entirely inside the surface, lights how many lights?
( ) Four, one per error. | The tiles between two errors count two, and stay off.
(x) Two, at the ends. | Where the chain passes, the parity is even.
( ) None, because four is even. | Each tile counts its own neighbours: those at the ends find one.
:::

::: domanda Behaviour above the threshold
A group builds surfaces of distance $3$, $5$ and $7$, and finds errors of $3\%$, $3.3\%$ and $3.6\%$. What do you advise?
( ) Repeat the questions less often. | The errors would have more time to accumulate.
(x) Improve gates and measurements before growing. | They are slightly above the threshold: a small improvement of the components reverses the trend.
( ) Move to distance $9$. | With $\Lambda<1$ the next will be worse.
:::

::: domanda Strategies for reducing the physical qubits
To reduce the physical qubits of a computation, which of these advances helps least?
(x) A roomier refrigerator. | It lets one put in more of them, and the number needed stays the same.
( ) Codes that protect several qubits together. | Twelve logical qubits in $288$ physical ones, against thousands.
( ) Gates with half the error. | $\Lambda$ doubles, and the necessary distance falls.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- In the surface each question concerns at most four neighbouring qubits, at any distance.
- A chain of errors is seen from its ends. The decoder chooses the shortest explanation, and is wrong if the true chain covers more than half of the surface.
- Below the threshold each step of distance divides the error by $\Lambda\simeq\tfrac{p_s}p$; above, it increases it.
- A reliable logical qubit costs today from hundreds to thousands of physical qubits, $2d^2-1$ for surfaces.
:::

**Before this lesson**: [The Steane code and stabilizers](unit:correzione-degli-errori-3); [Performance metrics](unit:piattaforme-fisiche-4).

**After this lesson**: [Hamiltonian and energy levels](unit:simulazione-quantistica-1); [Analogue and digital simulators](unit:simulazione-quantistica-4).

**Further reading**: A. Yu. Kitaev, “Fault-tolerant quantum computation by anyons”, 1997; E. Dennis, A. Kitaev, A. Landahl, J. Preskill, “Topological quantum memory”, 2002; Google Quantum AI, “Quantum error correction below the surface code threshold”, 2025; S. Bravyi and others, “High-threshold and low-overhead fault-tolerant quantum memory”, 2024.
