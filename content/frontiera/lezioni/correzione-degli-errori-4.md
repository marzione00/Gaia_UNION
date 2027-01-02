---
unit: correzione-degli-errori-4
titolo: Codici di superficie
sottotitolo: Domande corte fra vicini, un detective che indovina, e una soglia sotto la quale crescere conviene
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scalabilità dei codici
Nella lezione sull'[algoritmo di Shor](unit:algoritmo-di-shor-4) servivano migliaia di qubit con errori attorno a uno su dieci miliardi. I qubit di oggi sbagliano una volta su mille. Il codice con sette arriva a due su centomila, e per scendere ancora bisogna aumentare la distanza. Le domande però diventano più lunghe, coinvolgono qubit lontani, e ogni porta in più porta altri errori. Si può crescere quanto si vuole senza che il rimedio diventi il problema?
:::

La risposta arrivò nel $1997$ da Aleksej Kitaev: disporre i qubit su una **superficie**, e fare soltanto domande corte, fra vicini. La superficie può crescere, le domande restano da quattro qubit.

## L'idea in parole {#idea}

::: idea Impronte nella neve
Di notte qualcuno ha attraversato un campo innevato, e il vento ha cancellato quasi tutto: restano il punto dove è comparso e quello dove è sparito. Il guardiano non vede il percorso. Se le tracce sono due e vicine, conclude che la passeggiata è stata breve, dall'una all'altra. Se ce n'è una vicino alla recinzione, conclude che il visitatore è entrato da lì.
:::

Le tracce sono le domande accese, il percorso una fila di qubit colpiti, la recinzione il bordo della superficie. Il guardiano è un programma, il **decodificatore**: cerca la spiegazione più breve. Sbaglia solo quando il visitatore ha fatto un giro insolitamente lungo.

L'analogia ha due limiti.

- Al guardiano interessa il percorso. Al codice basta sapere se la passeggiata ha attraversato tutto il campo, da una recinzione a quella opposta: due percorsi con gli stessi estremi sono, di solito, equivalenti.
- Il campo si guarda una volta. Le domande si ripetono a ogni giro, e a volte mentono: il detective vero lavora su una pila di fotografie.

## L'esperimento guidato {#esperimento}

Nel laboratorio $25$ qubit formano un quadrato. Le caselle piene sono le domande che scoprono le $X$, ognuna con la sua luce; quelle tenui scoprono le $Z$. I cerchi segnano i qubit su cui il decodificatore vuole intervenire.

::: previsione Tre errori lungo una diagonale
Una superficie di distanza $5$ ripara due errori qualunque. Ne mettiamo tre, in una fila che si interrompe a un passo dal bordo di sopra e a un passo da quello di sotto. Quale rimedio propone il decodificatore?
( ) Ribaltare gli stessi tre qubit.
(x) Ribaltarne altri due.
( ) Nessuno: le luci restano spente.
( ) Ribaltarli tutti e venticinque.
>>> esito
Le luci sono due, ciascuna a un passo da un bordo. Due passeggiate da un qubit spiegano tutto, e sono più brevi di una da tre. Il decodificatore le sceglie: errori e rimedio insieme formano una fila di cinque che attraversa la superficie, e il dato si rovescia.
:::

::: laboratorio sindromi
{"vista":"superficie","distanza":5,"errori":[6,12,17],"p":0.05,"seme":1}
---
Togli il qubit al centro della fila: che cosa cambia? Poi porta la probabilità al $5\%$, premi «Duemila prove» e confronta le tre distanze. Ripeti al $10\%$ e al $15\%$. Per quali probabilità conviene la superficie più grande?
:::

Al $5\%$ la superficie grande vince, al $15\%$ perde. In mezzo, attorno al $10\%$, le tre distanze danno lo stesso risultato: è la **soglia**.

## Il formalismo {#formalismo}

Una superficie di distanza $d$ ha $d^2$ qubit per il dato, in quadrato, e $d^2-1$ di servizio, uno per domanda: in tutto $2d^2-1$.

Le domande si alternano come su una scacchiera. Metà sono prodotti di quattro $Z$ e scoprono le $X$, metà prodotti di quattro $X$ e scoprono le $Z$. Sul bordo ne bastano due. Caselle vicine di tipo diverso condividono un lato, cioè due qubit: per la [regola dei pari](unit:correzione-degli-errori-3) sono tutte compatibili.

::: lettura Una fila si vede dai capi
{"w":432,"h":252,"items":[{"t":"rect","p":[40,34,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[132,34,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[224,34,18,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[22,80,18,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[86,80,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[178,80,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[40,126,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[132,126,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[224,126,18,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[22,172,18,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[86,172,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"rect","p":[178,172,46,46],"c":"force","r":2,"vuoto":false,"parte":"d"},{"t":"circle","p":[40,34,12],"c":"body"},{"t":"poly","pts":[[52.0,34.0],[51.8,36.3],[51.1,38.6],[50.0,40.7],[48.5,42.5],[46.7,44.0],[44.6,45.1],[42.3,45.8],[40.0,46.0],[37.7,45.8],[35.4,45.1],[33.3,44.0],[31.5,42.5],[30.0,40.7],[28.9,38.6],[28.2,36.3],[28.0,34.0],[28.2,31.7],[28.9,29.4],[30.0,27.3],[31.5,25.5],[33.3,24.0],[35.4,22.9],[37.7,22.2],[40.0,22.0],[42.3,22.2],[44.6,22.9],[46.7,24.0],[48.5,25.5],[50.0,27.3],[51.1,29.4],[51.8,31.7],[52.0,34.0]],"c":"ax","w":1.6},{"t":"circle","p":[86,34,12],"c":"body"},{"t":"poly","pts":[[98.0,34.0],[97.8,36.3],[97.1,38.6],[96.0,40.7],[94.5,42.5],[92.7,44.0],[90.6,45.1],[88.3,45.8],[86.0,46.0],[83.7,45.8],[81.4,45.1],[79.3,44.0],[77.5,42.5],[76.0,40.7],[74.9,38.6],[74.2,36.3],[74.0,34.0],[74.2,31.7],[74.9,29.4],[76.0,27.3],[77.5,25.5],[79.3,24.0],[81.4,22.9],[83.7,22.2],[86.0,22.0],[88.3,22.2],[90.6,22.9],[92.7,24.0],[94.5,25.5],[96.0,27.3],[97.1,29.4],[97.8,31.7],[98.0,34.0]],"c":"ax","w":1.6},{"t":"circle","p":[132,34,12],"c":"body"},{"t":"poly","pts":[[144.0,34.0],[143.8,36.3],[143.1,38.6],[142.0,40.7],[140.5,42.5],[138.7,44.0],[136.6,45.1],[134.3,45.8],[132.0,46.0],[129.7,45.8],[127.4,45.1],[125.3,44.0],[123.5,42.5],[122.0,40.7],[120.9,38.6],[120.2,36.3],[120.0,34.0],[120.2,31.7],[120.9,29.4],[122.0,27.3],[123.5,25.5],[125.3,24.0],[127.4,22.9],[129.7,22.2],[132.0,22.0],[134.3,22.2],[136.6,22.9],[138.7,24.0],[140.5,25.5],[142.0,27.3],[143.1,29.4],[143.8,31.7],[144.0,34.0]],"c":"ax","w":1.6},{"t":"circle","p":[178,34,12],"c":"body"},{"t":"poly","pts":[[190.0,34.0],[189.8,36.3],[189.1,38.6],[188.0,40.7],[186.5,42.5],[184.7,44.0],[182.6,45.1],[180.3,45.8],[178.0,46.0],[175.7,45.8],[173.4,45.1],[171.3,44.0],[169.5,42.5],[168.0,40.7],[166.9,38.6],[166.2,36.3],[166.0,34.0],[166.2,31.7],[166.9,29.4],[168.0,27.3],[169.5,25.5],[171.3,24.0],[173.4,22.9],[175.7,22.2],[178.0,22.0],[180.3,22.2],[182.6,22.9],[184.7,24.0],[186.5,25.5],[188.0,27.3],[189.1,29.4],[189.8,31.7],[190.0,34.0]],"c":"ax","w":1.6},{"t":"circle","p":[224,34,12],"c":"body"},{"t":"poly","pts":[[236.0,34.0],[235.8,36.3],[235.1,38.6],[234.0,40.7],[232.5,42.5],[230.7,44.0],[228.6,45.1],[226.3,45.8],[224.0,46.0],[221.7,45.8],[219.4,45.1],[217.3,44.0],[215.5,42.5],[214.0,40.7],[212.9,38.6],[212.2,36.3],[212.0,34.0],[212.2,31.7],[212.9,29.4],[214.0,27.3],[215.5,25.5],[217.3,24.0],[219.4,22.9],[221.7,22.2],[224.0,22.0],[226.3,22.2],[228.6,22.9],[230.7,24.0],[232.5,25.5],[234.0,27.3],[235.1,29.4],[235.8,31.7],[236.0,34.0]],"c":"ax","w":1.6},{"t":"circle","p":[40,80,12],"c":"body"},{"t":"poly","pts":[[52.0,80.0],[51.8,82.3],[51.1,84.6],[50.0,86.7],[48.5,88.5],[46.7,90.0],[44.6,91.1],[42.3,91.8],[40.0,92.0],[37.7,91.8],[35.4,91.1],[33.3,90.0],[31.5,88.5],[30.0,86.7],[28.9,84.6],[28.2,82.3],[28.0,80.0],[28.2,77.7],[28.9,75.4],[30.0,73.3],[31.5,71.5],[33.3,70.0],[35.4,68.9],[37.7,68.2],[40.0,68.0],[42.3,68.2],[44.6,68.9],[46.7,70.0],[48.5,71.5],[50.0,73.3],[51.1,75.4],[51.8,77.7],[52.0,80.0]],"c":"ax","w":1.6},{"t":"circle","p":[86,80,12],"c":"body"},{"t":"poly","pts":[[98.0,80.0],[97.8,82.3],[97.1,84.6],[96.0,86.7],[94.5,88.5],[92.7,90.0],[90.6,91.1],[88.3,91.8],[86.0,92.0],[83.7,91.8],[81.4,91.1],[79.3,90.0],[77.5,88.5],[76.0,86.7],[74.9,84.6],[74.2,82.3],[74.0,80.0],[74.2,77.7],[74.9,75.4],[76.0,73.3],[77.5,71.5],[79.3,70.0],[81.4,68.9],[83.7,68.2],[86.0,68.0],[88.3,68.2],[90.6,68.9],[92.7,70.0],[94.5,71.5],[96.0,73.3],[97.1,75.4],[97.8,77.7],[98.0,80.0]],"c":"force3","w":3.4,"parte":"x"},{"t":"text","p":[86,85],"s":"X","size":15,"c":"force3","parte":"x"},{"t":"circle","p":[132,80,12],"c":"body"},{"t":"poly","pts":[[144.0,80.0],[143.8,82.3],[143.1,84.6],[142.0,86.7],[140.5,88.5],[138.7,90.0],[136.6,91.1],[134.3,91.8],[132.0,92.0],[129.7,91.8],[127.4,91.1],[125.3,90.0],[123.5,88.5],[122.0,86.7],[120.9,84.6],[120.2,82.3],[120.0,80.0],[120.2,77.7],[120.9,75.4],[122.0,73.3],[123.5,71.5],[125.3,70.0],[127.4,68.9],[129.7,68.2],[132.0,68.0],[134.3,68.2],[136.6,68.9],[138.7,70.0],[140.5,71.5],[142.0,73.3],[143.1,75.4],[143.8,77.7],[144.0,80.0]],"c":"ax","w":1.6},{"t":"circle","p":[178,80,12],"c":"body"},{"t":"poly","pts":[[190.0,80.0],[189.8,82.3],[189.1,84.6],[188.0,86.7],[186.5,88.5],[184.7,90.0],[182.6,91.1],[180.3,91.8],[178.0,92.0],[175.7,91.8],[173.4,91.1],[171.3,90.0],[169.5,88.5],[168.0,86.7],[166.9,84.6],[166.2,82.3],[166.0,80.0],[166.2,77.7],[166.9,75.4],[168.0,73.3],[169.5,71.5],[171.3,70.0],[173.4,68.9],[175.7,68.2],[178.0,68.0],[180.3,68.2],[182.6,68.9],[184.7,70.0],[186.5,71.5],[188.0,73.3],[189.1,75.4],[189.8,77.7],[190.0,80.0]],"c":"ax","w":1.6},{"t":"circle","p":[224,80,12],"c":"body"},{"t":"poly","pts":[[236.0,80.0],[235.8,82.3],[235.1,84.6],[234.0,86.7],[232.5,88.5],[230.7,90.0],[228.6,91.1],[226.3,91.8],[224.0,92.0],[221.7,91.8],[219.4,91.1],[217.3,90.0],[215.5,88.5],[214.0,86.7],[212.9,84.6],[212.2,82.3],[212.0,80.0],[212.2,77.7],[212.9,75.4],[214.0,73.3],[215.5,71.5],[217.3,70.0],[219.4,68.9],[221.7,68.2],[224.0,68.0],[226.3,68.2],[228.6,68.9],[230.7,70.0],[232.5,71.5],[234.0,73.3],[235.1,75.4],[235.8,77.7],[236.0,80.0]],"c":"ax","w":1.6},{"t":"circle","p":[40,126,12],"c":"body"},{"t":"poly","pts":[[52.0,126.0],[51.8,128.3],[51.1,130.6],[50.0,132.7],[48.5,134.5],[46.7,136.0],[44.6,137.1],[42.3,137.8],[40.0,138.0],[37.7,137.8],[35.4,137.1],[33.3,136.0],[31.5,134.5],[30.0,132.7],[28.9,130.6],[28.2,128.3],[28.0,126.0],[28.2,123.7],[28.9,121.4],[30.0,119.3],[31.5,117.5],[33.3,116.0],[35.4,114.9],[37.7,114.2],[40.0,114.0],[42.3,114.2],[44.6,114.9],[46.7,116.0],[48.5,117.5],[50.0,119.3],[51.1,121.4],[51.8,123.7],[52.0,126.0]],"c":"ax","w":1.6},{"t":"circle","p":[86,126,12],"c":"body"},{"t":"poly","pts":[[98.0,126.0],[97.8,128.3],[97.1,130.6],[96.0,132.7],[94.5,134.5],[92.7,136.0],[90.6,137.1],[88.3,137.8],[86.0,138.0],[83.7,137.8],[81.4,137.1],[79.3,136.0],[77.5,134.5],[76.0,132.7],[74.9,130.6],[74.2,128.3],[74.0,126.0],[74.2,123.7],[74.9,121.4],[76.0,119.3],[77.5,117.5],[79.3,116.0],[81.4,114.9],[83.7,114.2],[86.0,114.0],[88.3,114.2],[90.6,114.9],[92.7,116.0],[94.5,117.5],[96.0,119.3],[97.1,121.4],[97.8,123.7],[98.0,126.0]],"c":"ax","w":1.6},{"t":"circle","p":[132,126,12],"c":"body"},{"t":"poly","pts":[[144.0,126.0],[143.8,128.3],[143.1,130.6],[142.0,132.7],[140.5,134.5],[138.7,136.0],[136.6,137.1],[134.3,137.8],[132.0,138.0],[129.7,137.8],[127.4,137.1],[125.3,136.0],[123.5,134.5],[122.0,132.7],[120.9,130.6],[120.2,128.3],[120.0,126.0],[120.2,123.7],[120.9,121.4],[122.0,119.3],[123.5,117.5],[125.3,116.0],[127.4,114.9],[129.7,114.2],[132.0,114.0],[134.3,114.2],[136.6,114.9],[138.7,116.0],[140.5,117.5],[142.0,119.3],[143.1,121.4],[143.8,123.7],[144.0,126.0]],"c":"force3","w":3.4,"parte":"x"},{"t":"text","p":[132,131],"s":"X","size":15,"c":"force3","parte":"x"},{"t":"circle","p":[178,126,12],"c":"body"},{"t":"poly","pts":[[190.0,126.0],[189.8,128.3],[189.1,130.6],[188.0,132.7],[186.5,134.5],[184.7,136.0],[182.6,137.1],[180.3,137.8],[178.0,138.0],[175.7,137.8],[173.4,137.1],[171.3,136.0],[169.5,134.5],[168.0,132.7],[166.9,130.6],[166.2,128.3],[166.0,126.0],[166.2,123.7],[166.9,121.4],[168.0,119.3],[169.5,117.5],[171.3,116.0],[173.4,114.9],[175.7,114.2],[178.0,114.0],[180.3,114.2],[182.6,114.9],[184.7,116.0],[186.5,117.5],[188.0,119.3],[189.1,121.4],[189.8,123.7],[190.0,126.0]],"c":"ax","w":1.6},{"t":"circle","p":[224,126,12],"c":"body"},{"t":"poly","pts":[[236.0,126.0],[235.8,128.3],[235.1,130.6],[234.0,132.7],[232.5,134.5],[230.7,136.0],[228.6,137.1],[226.3,137.8],[224.0,138.0],[221.7,137.8],[219.4,137.1],[217.3,136.0],[215.5,134.5],[214.0,132.7],[212.9,130.6],[212.2,128.3],[212.0,126.0],[212.2,123.7],[212.9,121.4],[214.0,119.3],[215.5,117.5],[217.3,116.0],[219.4,114.9],[221.7,114.2],[224.0,114.0],[226.3,114.2],[228.6,114.9],[230.7,116.0],[232.5,117.5],[234.0,119.3],[235.1,121.4],[235.8,123.7],[236.0,126.0]],"c":"ax","w":1.6},{"t":"circle","p":[40,172,12],"c":"body"},{"t":"poly","pts":[[52.0,172.0],[51.8,174.3],[51.1,176.6],[50.0,178.7],[48.5,180.5],[46.7,182.0],[44.6,183.1],[42.3,183.8],[40.0,184.0],[37.7,183.8],[35.4,183.1],[33.3,182.0],[31.5,180.5],[30.0,178.7],[28.9,176.6],[28.2,174.3],[28.0,172.0],[28.2,169.7],[28.9,167.4],[30.0,165.3],[31.5,163.5],[33.3,162.0],[35.4,160.9],[37.7,160.2],[40.0,160.0],[42.3,160.2],[44.6,160.9],[46.7,162.0],[48.5,163.5],[50.0,165.3],[51.1,167.4],[51.8,169.7],[52.0,172.0]],"c":"ax","w":1.6},{"t":"circle","p":[86,172,12],"c":"body"},{"t":"poly","pts":[[98.0,172.0],[97.8,174.3],[97.1,176.6],[96.0,178.7],[94.5,180.5],[92.7,182.0],[90.6,183.1],[88.3,183.8],[86.0,184.0],[83.7,183.8],[81.4,183.1],[79.3,182.0],[77.5,180.5],[76.0,178.7],[74.9,176.6],[74.2,174.3],[74.0,172.0],[74.2,169.7],[74.9,167.4],[76.0,165.3],[77.5,163.5],[79.3,162.0],[81.4,160.9],[83.7,160.2],[86.0,160.0],[88.3,160.2],[90.6,160.9],[92.7,162.0],[94.5,163.5],[96.0,165.3],[97.1,167.4],[97.8,169.7],[98.0,172.0]],"c":"ax","w":1.6},{"t":"circle","p":[132,172,12],"c":"body"},{"t":"poly","pts":[[144.0,172.0],[143.8,174.3],[143.1,176.6],[142.0,178.7],[140.5,180.5],[138.7,182.0],[136.6,183.1],[134.3,183.8],[132.0,184.0],[129.7,183.8],[127.4,183.1],[125.3,182.0],[123.5,180.5],[122.0,178.7],[120.9,176.6],[120.2,174.3],[120.0,172.0],[120.2,169.7],[120.9,167.4],[122.0,165.3],[123.5,163.5],[125.3,162.0],[127.4,160.9],[129.7,160.2],[132.0,160.0],[134.3,160.2],[136.6,160.9],[138.7,162.0],[140.5,163.5],[142.0,165.3],[143.1,167.4],[143.8,169.7],[144.0,172.0]],"c":"force3","w":3.4,"parte":"x"},{"t":"text","p":[132,177],"s":"X","size":15,"c":"force3","parte":"x"},{"t":"circle","p":[178,172,12],"c":"body"},{"t":"poly","pts":[[190.0,172.0],[189.8,174.3],[189.1,176.6],[188.0,178.7],[186.5,180.5],[184.7,182.0],[182.6,183.1],[180.3,183.8],[178.0,184.0],[175.7,183.8],[173.4,183.1],[171.3,182.0],[169.5,180.5],[168.0,178.7],[166.9,176.6],[166.2,174.3],[166.0,172.0],[166.2,169.7],[166.9,167.4],[168.0,165.3],[169.5,163.5],[171.3,162.0],[173.4,160.9],[175.7,160.2],[178.0,160.0],[180.3,160.2],[182.6,160.9],[184.7,162.0],[186.5,163.5],[188.0,165.3],[189.1,167.4],[189.8,169.7],[190.0,172.0]],"c":"ax","w":1.6},{"t":"circle","p":[224,172,12],"c":"body"},{"t":"poly","pts":[[236.0,172.0],[235.8,174.3],[235.1,176.6],[234.0,178.7],[232.5,180.5],[230.7,182.0],[228.6,183.1],[226.3,183.8],[224.0,184.0],[221.7,183.8],[219.4,183.1],[217.3,182.0],[215.5,180.5],[214.0,178.7],[212.9,176.6],[212.2,174.3],[212.0,172.0],[212.2,169.7],[212.9,167.4],[214.0,165.3],[215.5,163.5],[217.3,162.0],[219.4,160.9],[221.7,160.2],[224.0,160.0],[226.3,160.2],[228.6,160.9],[230.7,162.0],[232.5,163.5],[234.0,165.3],[235.1,167.4],[235.8,169.7],[236.0,172.0]],"c":"ax","w":1.6},{"t":"circle","p":[40,218,12],"c":"body"},{"t":"poly","pts":[[52.0,218.0],[51.8,220.3],[51.1,222.6],[50.0,224.7],[48.5,226.5],[46.7,228.0],[44.6,229.1],[42.3,229.8],[40.0,230.0],[37.7,229.8],[35.4,229.1],[33.3,228.0],[31.5,226.5],[30.0,224.7],[28.9,222.6],[28.2,220.3],[28.0,218.0],[28.2,215.7],[28.9,213.4],[30.0,211.3],[31.5,209.5],[33.3,208.0],[35.4,206.9],[37.7,206.2],[40.0,206.0],[42.3,206.2],[44.6,206.9],[46.7,208.0],[48.5,209.5],[50.0,211.3],[51.1,213.4],[51.8,215.7],[52.0,218.0]],"c":"ax","w":1.6},{"t":"circle","p":[86,218,12],"c":"body"},{"t":"poly","pts":[[98.0,218.0],[97.8,220.3],[97.1,222.6],[96.0,224.7],[94.5,226.5],[92.7,228.0],[90.6,229.1],[88.3,229.8],[86.0,230.0],[83.7,229.8],[81.4,229.1],[79.3,228.0],[77.5,226.5],[76.0,224.7],[74.9,222.6],[74.2,220.3],[74.0,218.0],[74.2,215.7],[74.9,213.4],[76.0,211.3],[77.5,209.5],[79.3,208.0],[81.4,206.9],[83.7,206.2],[86.0,206.0],[88.3,206.2],[90.6,206.9],[92.7,208.0],[94.5,209.5],[96.0,211.3],[97.1,213.4],[97.8,215.7],[98.0,218.0]],"c":"ax","w":1.6},{"t":"circle","p":[132,218,12],"c":"body"},{"t":"poly","pts":[[144.0,218.0],[143.8,220.3],[143.1,222.6],[142.0,224.7],[140.5,226.5],[138.7,228.0],[136.6,229.1],[134.3,229.8],[132.0,230.0],[129.7,229.8],[127.4,229.1],[125.3,228.0],[123.5,226.5],[122.0,224.7],[120.9,222.6],[120.2,220.3],[120.0,218.0],[120.2,215.7],[120.9,213.4],[122.0,211.3],[123.5,209.5],[125.3,208.0],[127.4,206.9],[129.7,206.2],[132.0,206.0],[134.3,206.2],[136.6,206.9],[138.7,208.0],[140.5,209.5],[142.0,211.3],[143.1,213.4],[143.8,215.7],[144.0,218.0]],"c":"ax","w":1.6},{"t":"circle","p":[178,218,12],"c":"body"},{"t":"poly","pts":[[190.0,218.0],[189.8,220.3],[189.1,222.6],[188.0,224.7],[186.5,226.5],[184.7,228.0],[182.6,229.1],[180.3,229.8],[178.0,230.0],[175.7,229.8],[173.4,229.1],[171.3,228.0],[169.5,226.5],[168.0,224.7],[166.9,222.6],[166.2,220.3],[166.0,218.0],[166.2,215.7],[166.9,213.4],[168.0,211.3],[169.5,209.5],[171.3,208.0],[173.4,206.9],[175.7,206.2],[178.0,206.0],[180.3,206.2],[182.6,206.9],[184.7,208.0],[186.5,209.5],[188.0,211.3],[189.1,213.4],[189.8,215.7],[190.0,218.0]],"c":"ax","w":1.6},{"t":"circle","p":[224,218,12],"c":"body"},{"t":"poly","pts":[[236.0,218.0],[235.8,220.3],[235.1,222.6],[234.0,224.7],[232.5,226.5],[230.7,228.0],[228.6,229.1],[226.3,229.8],[224.0,230.0],[221.7,229.8],[219.4,229.1],[217.3,228.0],[215.5,226.5],[214.0,224.7],[212.9,222.6],[212.2,220.3],[212.0,218.0],[212.2,215.7],[212.9,213.4],[214.0,211.3],[215.5,209.5],[217.3,208.0],[219.4,206.9],[221.7,206.2],[224.0,206.0],[226.3,206.2],[228.6,206.9],[230.7,208.0],[232.5,209.5],[234.0,211.3],[235.1,213.4],[235.8,215.7],[236.0,218.0]],"c":"ax","w":1.6},{"t":"circle","p":[63.0,57.0,8],"c":"accent","parte":"l"},{"t":"circle","p":[109.0,195.0,8],"c":"accent","parte":"l"},{"t":"text","p":[272,66],"s":"una domanda","size":14.5,"c":"force","a":"start","parte":"d"},{"t":"text","p":[272,86],"s":"ogni quattro qubit","size":14.5,"c":"force","a":"start","parte":"d"},{"t":"text","p":[272,128],"s":"una fila di errori","size":14.5,"c":"force3","a":"start","parte":"x"},{"t":"text","p":[272,170],"s":"due luci, ai capi","size":14.5,"c":"accent","a":"start","parte":"l"}]}
---
$$\parte{l}{s_k}=\Bigl(\parte{x}{\textstyle\sum_{q\in k}e_q}\Bigr)\bmod2\qquad\parte{d}{k=\{q_1,q_2,q_3,q_4\}}$$

[d] le domande : ognuna guarda i quattro qubit ai suoi angoli
[x] $e_q$ : gli errori: $1$ se il qubit $q$ ha subito una $X$
[l] $s_k$ : le luci: la fila tocca due volte le caselle di mezzo, e una volta sola quelle ai capi
:::

**Il dato.** $\bar X$ è una colonna di $X$ dal bordo di sopra a quello di sotto; $\bar Z$ una riga di $Z$ da sinistra a destra. Una colonna e una riga si incontrano in un qubit, quindi anticommutano, come devono. Il più corto attraversamento conta $d$ qubit: ecco la distanza.

**Il decodificatore.** Le luci accese si abbinano a due a due, oppure con il bordo, in modo che il totale dei passi sia minimo. È un problema sui [grafi](unit:grafi-e-alberi-2), e Jack Edmonds ne trovò nel $1965$ una soluzione efficiente. Il programma deve rispondere in fretta: su una macchina superconduttrice arriva un giro di risposte ogni milionesimo di secondo.

::: legge Legge di scala sotto la soglia
Se $p$ è l'errore dei qubit e $p_s$ la soglia, l'errore del dato è circa

$$\varepsilon_d\simeq A\Bigl(\frac p{p_s}\Bigr)^{(d+1)/2},\qquad\Lambda=\frac{\varepsilon_d}{\varepsilon_{d+2}}\simeq\frac{p_s}p.$$

$\Lambda$ dice di quante volte cala l'errore quando la distanza cresce di due.
:::

L'esponente è il numero minimo di errori che ingannano il codice. Sotto la soglia la protezione cresce in modo esponenziale, mentre i qubit crescono come un quadrato. È lo scambio che rende possibile una macchina grande.

**La soglia vera.** Il $10\%$ del laboratorio vale quando le domande dicono sempre il vero. Con porte e misure imperfette le risposte sbagliano, si ripetono i giri, e gli abbinamenti si fanno nello spazio e nel tempo. La soglia scende attorno all'$1\%$, e per avere un $\Lambda$ utile servono operazioni ben al di sotto.

::: metodo Stima dei qubit fisici
1. Prendi un valore misurato, $\varepsilon$ alla distanza $d_0$, e il suo $\Lambda$.
2. Dividi per $\Lambda$ finché non scendi sotto l'errore voluto. Ogni divisione costa due unità di distanza.
3. I qubit fisici sono $2d^2-1$. Moltiplica per i qubit logici del calcolo.
:::

::: approfondimento Realizzazioni sperimentali
Alla fine del $2024$ il gruppo di Google mostrò tre superfici sullo stesso tipo di circuito, con distanza $3$, $5$ e $7$: l'errore calava ogni volta di $2{,}14$. La più grande, con $101$ qubit, sbagliava lo $0{,}14\%$ dei giri, e il dato viveva $2{,}4$ volte più a lungo del migliore dei suoi componenti. Nella stessa serie una fila di qubit protetta dai soli scambi, lunga $29$, incontrava ogni ora circa un guasto collettivo, che nessun modello di errori indipendenti prevede. È un promemoria: la teoria suppone errori sparsi, e la natura a volte li manda in gruppo.

Altri codici risparmiano qubit chiedendo collegamenti più lunghi. Nel $2024$ un gruppo di IBM descrisse un codice a **bassa densità** che ospita dodici qubit logici, a distanza $12$, in $288$ qubit fisici: con le superfici, a parità di protezione, ne servirebbero quasi tremila. Ogni domanda resta corta, sei qubit, e alcuni sono lontani. Atomi e ioni, che si possono spostare, sono candidati naturali.
:::

## Le dimostrazioni {#dimostrazione}

**Due luci per fila.** Due errori consecutivi di una fila stanno nella stessa casella, che ne conta due e tace. Le caselle ai capi ne contano uno. Se un capo sta sul bordo di sopra o di sotto, oltre non c'è alcuna casella di quel tipo, e la luce manca. $\square$

**Quando il rimedio salva il dato.** Errori e rimedio accendono le stesse luci, quindi la loro somma non ne accende alcuna. È fatta di anelli chiusi e di file da bordo a bordo. Un anello è un prodotto di domande dell'altro tipo, e lo stato non lo sente. Una fila che torna allo stesso bordo pure. Resta l'attraversamento da sopra a sotto, che è $\bar X$. Il dato è salvo se gli attraversamenti sono in numero pari. $\square$

**Perché esiste una soglia.** Perché il decodificatore sbagli, su una fila di lunghezza $\ell\ge d$ almeno metà dei qubit deve essere colpita: la probabilità è al più $2^\ell p^{\ell/2}$. Le file di lunghezza $\ell$ che partono da un bordo sono al più $d\cdot3^\ell$, perché a ogni passo ci sono al massimo tre modi di proseguire. La somma è controllata da $(6\sqrt p)^d$. Se $p<\tfrac1{36}$ la base è minore di uno, e l'errore svanisce al crescere di $d$. La stima è grossolana, il valore vero è attorno al $10\%$, e basta a provare che la soglia c'è. $\square$

## Esempi svolti {#esempi}

::: esempio Errore logico a tre distanze
Con domande perfette, l'errore del dato è questo. Dove conviene crescere?

| $p$ | $d=3$ | $d=5$ | $d=7$ |
|---|---|---|---|
| $2\%$ | $0{,}67\%$ | $0{,}20\%$ | $0{,}06\%$ |
| $5\%$ | $3{,}7\%$ | $2{,}5\%$ | $1{,}7\%$ |
| $10\%$ | $12{,}0\%$ | $12{,}4\%$ | $12{,}8\%$ |
| $15\%$ | $22\%$ | $26\%$ | $29\%$ |

**Sotto.** Al $2\%$ ogni passo divide per più di tre. Al $5\%$ per uno e mezzo.

**Sopra.** Al $15\%$ la superficie grande è la peggiore: troppi errori, e le file si confondono fra loro.

**La lettura.** Lontano dalla soglia la stessa tecnologia, un poco migliore, rende molto di più. Dimezzare $p$ vale quanto raddoppiare $\Lambda$.
:::

::: esempio Distanza per un errore logico assegnato
Alla distanza $7$ l'errore per giro è $1{,}43\cdot10^{-3}$, con $\Lambda=2{,}14$. Quale distanza porta a uno su un milione? Quanti qubit? E con $\Lambda=4$?

**I passi.** Bisogna dividere per $1430$. $2{,}14^9\simeq941$ è poco, $2{,}14^{10}\simeq2014$ basta: dieci passi, $d=27$.

**I qubit.** $2\cdot27^2-1=1457$ per ogni qubit logico.

**Un $\Lambda$ migliore.** $4^5=1024$, $4^6=4096$: sei passi, $d=19$, $721$ qubit. Con lo stesso obiettivo la macchina si dimezza.
:::

::: esempio Qubit fisici per RSA-$2048$
Un calcolo chiede $6200$ qubit logici. Con $1457$ qubit fisici ciascuno, quanti sono in tutto? Perché le stime pubblicate arrivano a venti milioni oppure scendono sotto il milione?

**Il prodotto.** $6200\cdot1457\simeq9$ milioni.

**Verso l'alto.** Servono spazio per spostare i dati e officine per gli [stati magici](unit:universalita-e-compilazione-4) delle porte $T$.

**Verso il basso.** Algoritmi con meno qubit logici, e codici più densi per quelli che aspettano. In sei anni la stima per RSA è calata di venti volte, con lo stesso errore fisico di uno su mille.
:::

```python Una superficie e il suo decodificatore
import random
from itertools import combinations

def superficie(d):
    """Per ogni qubit, le domande che una X accende, scritte come bit."""
    tocca, k = [0] * (d * d), 0
    for i in range(1, d):
        for j in range(d + 1):
            if (i + j) % 2:
                continue
            for r, c in ((i - 1, j - 1), (i - 1, j), (i, j - 1), (i, j)):
                if 0 <= c < d:
                    tocca[r * d + c] |= 1 << k
            k += 1
    return tocca, k

def rimedi(d):
    """Per ogni sindrome il rimedio più corto, cercato in ampiezza."""
    tocca, _ = superficie(d)
    tabella, fronte = {0: 0}, [0]
    while fronte:
        nuovo = []
        for s in fronte:
            for q, t in enumerate(tocca):
                if s ^ t not in tabella:
                    tabella[s ^ t] = tabella[s] ^ (1 << q)
                    nuovo.append(s ^ t)
        fronte = nuovo
    return tocca, tabella

def salvo(d, errori, tocca, tabella):
    s = e = 0
    for q in errori:
        s ^= tocca[q]
        e ^= 1 << q
    resto = (e ^ tabella[s]) & ((1 << d) - 1)   # la prima riga: quante file la attraversano
    return resto.bit_count() % 2 == 0

codici = {d: rimedi(d) for d in (3, 5)}
for d, (tocca, tabella) in codici.items():
    k = (d + 1) // 2
    gruppi = list(combinations(range(d * d), k))
    male = sum(not salvo(d, g, tocca, tabella) for g in gruppi)
    print(f"d = {d}: {len(tabella)} sindromi, {male} gruppi di {k} errori ingannano, su {len(gruppi)}")

random.seed(7)
PROVE = 20000
for p in (0.02, 0.05, 0.10, 0.15):
    esiti = []
    for d, (tocca, tabella) in codici.items():
        male = sum(
            not salvo(d, [q for q in range(d * d) if random.random() < p], tocca, tabella) for _ in range(PROVE)
        )
        esiti.append(f"d = {d}: {100 * male / PROVE:5.2f} %")
    print(f"p = {p:.2f}  ", "   ".join(esiti))
>>> uscita
d = 3: 16 sindromi, 18 gruppi di 2 errori ingannano, su 36
d = 5: 4096 sindromi, 292 gruppi di 3 errori ingannano, su 2300
p = 0.02   d = 3:  0.64 %   d = 5:  0.20 %
p = 0.05   d = 3:  3.60 %   d = 5:  2.48 %
p = 0.10   d = 3: 12.03 %   d = 5: 12.45 %
p = 0.15   d = 3: 21.50 %   d = 5: 25.53 %
```

La tabella dei rimedi ha una riga per ogni combinazione di luci: $4096$ per la distanza cinque, sedici milioni per la sette. Per questo i decodificatori veri abbinano le luci invece di consultare un elenco.

## Gli errori tipici {#errori}

::: errore Protezione crescente con i qubit
Vale soltanto sotto la soglia. Sopra, ogni qubit aggiunto porta più errori di quanti ne aiuta a trovare. La prima domanda da fare a un annuncio è quanto vale $\Lambda$, e se è maggiore di uno.
:::

::: errore Errore vero e correzione equivalente
Trova una spiegazione breve, spesso diversa da quella vera. Se le due differiscono per un anello, il dato è salvo lo stesso. Conta l'attraversamento, e il percorso è indifferente.
:::

::: errore Durata del ciclo di correzione trascurata
Un errore è dato per giro di domande. Un giro dura un milionesimo di secondo nei circuiti superconduttori, e frazioni di secondo negli ioni. Una macchina con errori dieci volte più piccoli e giri centomila volte più lenti può perdere la gara, o vincerla: dipende dal calcolo.
:::

## Esercizi {#esercizi}

::: esercizio Parametri di una superficie [base]
Quanti qubit, quante domande e quanti errori riparabili ha una superficie di distanza $9$?
>>> soluzione
**I qubit.** $81$ per il dato e $80$ di servizio, uno per domanda: $161$.
---
**Gli errori.** $\tfrac{9-1}2=4$ qualunque.
:::

::: esercizio Sindrome isolata nel reticolo [base]
Si accende una luce sola, nel mezzo della superficie. Che cosa è successo? Quale rimedio propone il decodificatore?
>>> soluzione
**L'errore.** Una fila ha due capi. Se uno solo si vede, l'altro è sul bordo di sopra o di sotto.
---
**Il rimedio.** La fila più corta dalla luce al bordo più vicino.
:::

::: esercizio Fattore di soppressione degli errori [medio]
Con distanza $3$, $5$ e $7$ si misurano errori per giro di $5{,}5\cdot10^{-4}$, $3{,}8\cdot10^{-5}$ e $5\cdot10^{-6}$. Quanto vale $\Lambda$ nei due passi? Quale errore ti aspetti alla distanza $9$, con lo stesso fattore dell'ultimo passo?
>>> soluzione
**I passi.** $\tfrac{5{,}5\cdot10^{-4}}{3{,}8\cdot10^{-5}}\simeq14$ e $\tfrac{3{,}8\cdot10^{-5}}{5\cdot10^{-6}}\simeq8$.
---
**La previsione.** $\tfrac{5\cdot10^{-6}}8\simeq6\cdot10^{-7}$.
---
**La cautela.** Il fattore cala da un passo all'altro. Può essere un'incertezza della misura, oppure il primo segno di errori che il codice ignora.
:::

::: esercizio Termine dominante dell'errore logico [medio]
Alla distanza $3$ ingannano $18$ coppie di errori su $36$, alla distanza $5$ ingannano $292$ terne su $2300$. Con $p=1\%$, stima i due errori finali e il loro rapporto.
>>> soluzione
**I due valori.** $18\cdot10^{-4}=0{,}18\%$ e $292\cdot10^{-6}=0{,}029\%$. Il conto completo dà $0{,}17\%$ e $0{,}027\%$.
---
**Il rapporto.** Circa $6$: è $\Lambda$ a questa probabilità. Con $p=0{,}1\%$ sarebbe circa $62$.
:::

::: esercizio Distanza necessaria per un calcolo lungo [avanzato]
Un calcolo usa $1000$ qubit logici per $10^9$ giri. Quale errore per qubit e per giro lascia una probabilità di successo di almeno $\tfrac12$? Quale distanza serve con $\varepsilon_7=1{,}43\cdot10^{-3}$ e $\Lambda=4$? Quanti qubit fisici?
>>> soluzione
**L'errore.** Le occasioni di sbagliare sono $10^{12}$. $e^{-10^{12}\varepsilon}\ge\tfrac12$ chiede $\varepsilon\le7\cdot10^{-13}$.
---
**La distanza.** Bisogna dividere per $2\cdot10^9$. $4^{15}\simeq1{,}07\cdot10^9$ è poco, $4^{16}\simeq4{,}3\cdot10^9$ basta: sedici passi, $d=39$.
---
**I qubit.** $2\cdot39^2-1=3041$ per ognuno, tre milioni in tutto. Con giri da un microsecondo il calcolo dura un quarto d'ora.
:::

## Hai capito? {#domande}

::: domanda Informazione disponibile al decodificatore
Una fila di quattro $X$, tutta interna alla superficie, accende quante luci?
( ) Quattro, una per errore. | Le caselle fra due errori ne contano due, e restano spente.
(x) Due, ai capi. | Dove la fila passa, la parità è pari.
( ) Nessuna, perché quattro è pari. | Ogni casella conta i suoi vicini: quelle ai capi ne trovano uno.
:::

::: domanda Comportamento sopra la soglia
Un gruppo costruisce superfici di distanza $3$, $5$ e $7$, e trova errori del $3\%$, del $3{,}3\%$ e del $3{,}6\%$. Che cosa consigli?
( ) Ripetere le domande più di rado. | Gli errori avrebbero più tempo per accumularsi.
(x) Migliorare porte e misure prima di crescere. | Sono di poco sopra la soglia: un piccolo miglioramento dei componenti inverte la tendenza.
( ) Passare alla distanza $9$. | Con $\Lambda<1$ la prossima sarà peggiore.
:::

::: domanda Strategie per ridurre i qubit fisici
Per ridurre i qubit fisici di un calcolo, quale di questi progressi aiuta meno?
(x) Un frigorifero più spazioso. | Permette di metterne di più, e il numero necessario resta lo stesso.
( ) Codici che proteggono più qubit insieme. | Dodici qubit logici in $288$ fisici, contro migliaia.
( ) Porte con errore dimezzato. | $\Lambda$ raddoppia, e la distanza necessaria cala.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Nella superficie ogni domanda riguarda al più quattro qubit vicini, a qualunque distanza.
- Una fila di errori si vede dai capi. Il decodificatore sceglie la spiegazione più corta, e sbaglia se la fila vera copre più di metà della superficie.
- Sotto la soglia ogni passo di distanza divide l'errore per $\Lambda\simeq\tfrac{p_s}p$; sopra, lo aumenta.
- Un qubit logico affidabile costa oggi da centinaia a migliaia di qubit fisici, $2d^2-1$ per le superfici.
:::

**Prima di questa lezione**: [Codice di Steane e stabilizzatori](unit:correzione-degli-errori-3); [Metriche di prestazione](unit:piattaforme-fisiche-4).

**Dopo questa lezione**: [Hamiltoniana e livelli di energia](unit:simulazione-quantistica-1); [Simulatori analogici e digitali](unit:simulazione-quantistica-4).

**Per approfondire**: A. Yu. Kitaev, «Fault-tolerant quantum computation by anyons», 1997; E. Dennis, A. Kitaev, A. Landahl, J. Preskill, «Topological quantum memory», 2002; Google Quantum AI, «Quantum error correction below the surface code threshold», 2025; S. Bravyi e altri, «High-threshold and low-overhead fault-tolerant quantum memory», 2024.
