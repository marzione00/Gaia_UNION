---
unit: induzione-e-ricorrenze-2
titolo: Induzione forte e principio del minimo
sottotitolo: Quando appoggiarsi al solo caso precedente è insufficiente
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Affrancature con due valori
Un ufficio postale ha soltanto francobolli da $4$ e da $5$ centesimi. Con essi si paga $13=4+4+5$, mentre $11$ è impossibile. Quali affrancature si riescono a comporre?
:::

Provando si trovano $4,5,8,9,10$, poi il buco di $11$, poi $12,13,14,15,16,\dots$ Da $12$ in avanti sembra andare sempre bene. Per dimostrarlo l'induzione semplice è scomoda: sapere come si paga $n$ dice poco su $n+1$. Dice molto invece su $n+4$, perché basta un francobollo in più. Il caso nuovo si appoggia a uno che sta quattro posti indietro, e il principio va adattato.

## L'idea in parole {#idea}

::: idea Appoggiarsi a tutto ciò che è già sicuro
Quando si arriva a $n$, tutti i casi precedenti sono già stati dimostrati. Niente obbliga a usare soltanto l'ultimo: si può prendere quello che serve, uno, due, o quanti se ne vuole. È l'**induzione forte**. In cambio bisogna controllare con cura i casi iniziali, quelli in cui il precedente di cui si ha bisogno ancora manca.
:::

Chi sale una scala ripida può appoggiarsi al gradino appena lasciato, oppure a un corrimano fissato più in basso. Il corrimano aiuta dal punto in cui comincia; i primi gradini vanno fatti senza.

L'analogia ha due limiti.

- Un corrimano può essere utile anche se manca un tratto. Nell'induzione un solo caso scoperto all'inizio fa crollare tutti quelli che vi si appoggiano.
- Salire ha una sola direzione. Lo stesso ragionamento si può fare scendendo: si suppone che un caso fallisca, si prende il più piccolo, e se ne trova uno più piccolo ancora.

## L'esperimento guidato {#esperimento}

::: previsione Invariante della divisione di una tavoletta
Una tavoletta ha $4\times 6$ quadretti. A ogni mossa si prende un pezzo e lo si spezza in due lungo una linea. Quante mosse servono per ottenere $24$ quadretti singoli?
( ) Dipende da come si spezza.
( ) $8$, se si è bravi.
(x) $23$, comunque si faccia.
( ) $24$
>>> esito
Ogni mossa trasforma un pezzo in due: i pezzi aumentano di uno. Si parte da $1$ e si finisce con $24$, quindi le mosse sono $23$, con qualunque strategia. L'induzione forte arriva allo stesso punto: spezzare un pezzo da $n$ in due da $a$ e $b$ costa $1+(a-1)+(b-1)=n-1$.
:::

::: laboratorio ricorrenze
{"vista":"lineare","p":5,"q":-6,"inizio":[2,5],"quanti":8,"scelte":[{"nome":"inizio 2, 5","p":5,"q":-6,"inizio":[2,5],"quanti":8},{"nome":"inizio 2, 4","p":5,"q":-6,"inizio":[2,4],"quanti":8},{"nome":"inizio 1, 3","p":5,"q":-6,"inizio":[1,3],"quanti":8}]}
---
Ogni termine è cinque volte il precedente meno sei volte quello prima ancora. Con l'inizio $2,5$ confronta i termini con $2^n+3^n$. Con gli altri due inizi, quale formula leggi? Che cosa insegna sul numero di casi iniziali da controllare?
:::

Con $2,5$ si ha $2,5,13,35,97,\dots=2^n+3^n$. Con $2,4$ si ha $2^{n+1}$, con $1,3$ si ha $3^n$. La regola è identica e le successioni sono diverse. Chi controlla soltanto il primo termine, $2$, si lascia sfuggire la differenza: una regola che guarda indietro di **due** posti vuole **due** casi di base.

## Il formalismo {#formalismo}

::: legge Induzione forte
Se per ogni $n\ge n_0$, supposte vere $P(n_0),P(n_0+1),\dots,P(n-1)$, si dimostra $P(n)$, allora $P(n)$ è vera per ogni $n\ge n_0$.
:::

La base è compresa nella richiesta: per $n=n_0$ l'elenco delle ipotesi è vuoto, e $P(n_0)$ va dimostrata da sola. In pratica si scrive così. Se il passo usa il caso $n-k$, i casi da $n_0$ a $n_0+k-1$ si controllano a mano, uno per uno.

::: lettura I francobolli, quattro posti indietro
{"w":420,"h":214,"items":[{"t":"circle","p":[40,96,19],"c":"body","parte":"b"},{"t":"poly","pts":[[59.0,96.0],[58.9,94.3],[58.7,92.7],[58.4,91.1],[57.9,89.5],[57.2,88.0],[56.5,86.5],[55.6,85.1],[54.6,83.8],[53.4,82.6],[52.2,81.4],[50.9,80.4],[49.5,79.5],[48.0,78.8],[46.5,78.1],[44.9,77.6],[43.3,77.3],[41.7,77.1],[40.0,77.0],[38.3,77.1],[36.7,77.3],[35.1,77.6],[33.5,78.1],[32.0,78.8],[30.5,79.5],[29.1,80.4],[27.8,81.4],[26.6,82.6],[25.4,83.8],[24.4,85.1],[23.5,86.5],[22.8,88.0],[22.1,89.5],[21.6,91.1],[21.3,92.7],[21.1,94.3],[21.0,96.0],[21.1,97.7],[21.3,99.3],[21.6,100.9],[22.1,102.5],[22.8,104.0],[23.5,105.5],[24.4,106.9],[25.4,108.2],[26.6,109.4],[27.8,110.6],[29.1,111.6],[30.5,112.5],[32.0,113.2],[33.5,113.9],[35.1,114.4],[36.7,114.7],[38.3,114.9],[40.0,115.0],[41.7,114.9],[43.3,114.7],[44.9,114.4],[46.5,113.9],[48.0,113.2],[49.5,112.5],[50.9,111.6],[52.2,110.6],[53.4,109.4],[54.6,108.2],[55.6,106.9],[56.5,105.5],[57.2,104.0],[57.9,102.5],[58.4,100.9],[58.7,99.3],[58.9,97.7],[59.0,96.0]],"close":true,"c":"force","w":2.2,"parte":"b"},{"t":"text","p":[40,101.5],"s":"12","c":"force","size":16,"parte":"b"},{"t":"circle","p":[88,96,19],"c":"body","parte":"b"},{"t":"poly","pts":[[107.0,96.0],[106.9,94.3],[106.7,92.7],[106.4,91.1],[105.9,89.5],[105.2,88.0],[104.5,86.5],[103.6,85.1],[102.6,83.8],[101.4,82.6],[100.2,81.4],[98.9,80.4],[97.5,79.5],[96.0,78.8],[94.5,78.1],[92.9,77.6],[91.3,77.3],[89.7,77.1],[88.0,77.0],[86.3,77.1],[84.7,77.3],[83.1,77.6],[81.5,78.1],[80.0,78.8],[78.5,79.5],[77.1,80.4],[75.8,81.4],[74.6,82.6],[73.4,83.8],[72.4,85.1],[71.5,86.5],[70.8,88.0],[70.1,89.5],[69.6,91.1],[69.3,92.7],[69.1,94.3],[69.0,96.0],[69.1,97.7],[69.3,99.3],[69.6,100.9],[70.1,102.5],[70.8,104.0],[71.5,105.5],[72.4,106.9],[73.4,108.2],[74.6,109.4],[75.8,110.6],[77.1,111.6],[78.5,112.5],[80.0,113.2],[81.5,113.9],[83.1,114.4],[84.7,114.7],[86.3,114.9],[88.0,115.0],[89.7,114.9],[91.3,114.7],[92.9,114.4],[94.5,113.9],[96.0,113.2],[97.5,112.5],[98.9,111.6],[100.2,110.6],[101.4,109.4],[102.6,108.2],[103.6,106.9],[104.5,105.5],[105.2,104.0],[105.9,102.5],[106.4,100.9],[106.7,99.3],[106.9,97.7],[107.0,96.0]],"close":true,"c":"force","w":2.2,"parte":"b"},{"t":"text","p":[88,101.5],"s":"13","c":"force","size":16,"parte":"b"},{"t":"circle","p":[136,96,19],"c":"body","parte":"b"},{"t":"poly","pts":[[155.0,96.0],[154.9,94.3],[154.7,92.7],[154.4,91.1],[153.9,89.5],[153.2,88.0],[152.5,86.5],[151.6,85.1],[150.6,83.8],[149.4,82.6],[148.2,81.4],[146.9,80.4],[145.5,79.5],[144.0,78.8],[142.5,78.1],[140.9,77.6],[139.3,77.3],[137.7,77.1],[136.0,77.0],[134.3,77.1],[132.7,77.3],[131.1,77.6],[129.5,78.1],[128.0,78.8],[126.5,79.5],[125.1,80.4],[123.8,81.4],[122.6,82.6],[121.4,83.8],[120.4,85.1],[119.5,86.5],[118.8,88.0],[118.1,89.5],[117.6,91.1],[117.3,92.7],[117.1,94.3],[117.0,96.0],[117.1,97.7],[117.3,99.3],[117.6,100.9],[118.1,102.5],[118.8,104.0],[119.5,105.5],[120.4,106.9],[121.4,108.2],[122.6,109.4],[123.8,110.6],[125.1,111.6],[126.5,112.5],[128.0,113.2],[129.5,113.9],[131.1,114.4],[132.7,114.7],[134.3,114.9],[136.0,115.0],[137.7,114.9],[139.3,114.7],[140.9,114.4],[142.5,113.9],[144.0,113.2],[145.5,112.5],[146.9,111.6],[148.2,110.6],[149.4,109.4],[150.6,108.2],[151.6,106.9],[152.5,105.5],[153.2,104.0],[153.9,102.5],[154.4,100.9],[154.7,99.3],[154.9,97.7],[155.0,96.0]],"close":true,"c":"force","w":2.2,"parte":"b"},{"t":"text","p":[136,101.5],"s":"14","c":"force","size":16,"parte":"b"},{"t":"circle","p":[184,96,19],"c":"body","parte":"b"},{"t":"poly","pts":[[203.0,96.0],[202.9,94.3],[202.7,92.7],[202.4,91.1],[201.9,89.5],[201.2,88.0],[200.5,86.5],[199.6,85.1],[198.6,83.8],[197.4,82.6],[196.2,81.4],[194.9,80.4],[193.5,79.5],[192.0,78.8],[190.5,78.1],[188.9,77.6],[187.3,77.3],[185.7,77.1],[184.0,77.0],[182.3,77.1],[180.7,77.3],[179.1,77.6],[177.5,78.1],[176.0,78.8],[174.5,79.5],[173.1,80.4],[171.8,81.4],[170.6,82.6],[169.4,83.8],[168.4,85.1],[167.5,86.5],[166.8,88.0],[166.1,89.5],[165.6,91.1],[165.3,92.7],[165.1,94.3],[165.0,96.0],[165.1,97.7],[165.3,99.3],[165.6,100.9],[166.1,102.5],[166.8,104.0],[167.5,105.5],[168.4,106.9],[169.4,108.2],[170.6,109.4],[171.8,110.6],[173.1,111.6],[174.5,112.5],[176.0,113.2],[177.5,113.9],[179.1,114.4],[180.7,114.7],[182.3,114.9],[184.0,115.0],[185.7,114.9],[187.3,114.7],[188.9,114.4],[190.5,113.9],[192.0,113.2],[193.5,112.5],[194.9,111.6],[196.2,110.6],[197.4,109.4],[198.6,108.2],[199.6,106.9],[200.5,105.5],[201.2,104.0],[201.9,102.5],[202.4,100.9],[202.7,99.3],[202.9,97.7],[203.0,96.0]],"close":true,"c":"force","w":2.2,"parte":"b"},{"t":"text","p":[184,101.5],"s":"15","c":"force","size":16,"parte":"b"},{"t":"circle","p":[232,96,19],"c":"body","parte":"n"},{"t":"poly","pts":[[251.0,96.0],[250.9,94.3],[250.7,92.7],[250.4,91.1],[249.9,89.5],[249.2,88.0],[248.5,86.5],[247.6,85.1],[246.6,83.8],[245.4,82.6],[244.2,81.4],[242.9,80.4],[241.5,79.5],[240.0,78.8],[238.5,78.1],[236.9,77.6],[235.3,77.3],[233.7,77.1],[232.0,77.0],[230.3,77.1],[228.7,77.3],[227.1,77.6],[225.5,78.1],[224.0,78.8],[222.5,79.5],[221.1,80.4],[219.8,81.4],[218.6,82.6],[217.4,83.8],[216.4,85.1],[215.5,86.5],[214.8,88.0],[214.1,89.5],[213.6,91.1],[213.3,92.7],[213.1,94.3],[213.0,96.0],[213.1,97.7],[213.3,99.3],[213.6,100.9],[214.1,102.5],[214.8,104.0],[215.5,105.5],[216.4,106.9],[217.4,108.2],[218.6,109.4],[219.8,110.6],[221.1,111.6],[222.5,112.5],[224.0,113.2],[225.5,113.9],[227.1,114.4],[228.7,114.7],[230.3,114.9],[232.0,115.0],[233.7,114.9],[235.3,114.7],[236.9,114.4],[238.5,113.9],[240.0,113.2],[241.5,112.5],[242.9,111.6],[244.2,110.6],[245.4,109.4],[246.6,108.2],[247.6,106.9],[248.5,105.5],[249.2,104.0],[249.9,102.5],[250.4,100.9],[250.7,99.3],[250.9,97.7],[251.0,96.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[232,101.5],"s":"16","c":"force2","size":16,"parte":"n"},{"t":"poly","pts":[[232.0,72.0],[231.2,66.3],[228.7,60.6],[224.7,55.2],[219.1,50.0],[212.2,45.2],[203.9,40.9],[194.4,37.1],[184.0,33.9],[172.7,31.3],[160.8,29.5],[148.5,28.4],[136.0,28.0],[123.5,28.4],[111.2,29.5],[99.3,31.3],[88.0,33.9],[77.6,37.1],[68.1,40.9],[59.8,45.2],[52.9,50.0],[47.3,55.2],[43.3,60.6],[40.8,66.3]],"c":"force3","w":1.8,"parte":"i"},{"t":"text","p":[136,22],"s":"+4","c":"force4","size":15,"parte":"q"},{"t":"circle","p":[280,96,19],"c":"body","parte":"n"},{"t":"poly","pts":[[299.0,96.0],[298.9,94.3],[298.7,92.7],[298.4,91.1],[297.9,89.5],[297.2,88.0],[296.5,86.5],[295.6,85.1],[294.6,83.8],[293.4,82.6],[292.2,81.4],[290.9,80.4],[289.5,79.5],[288.0,78.8],[286.5,78.1],[284.9,77.6],[283.3,77.3],[281.7,77.1],[280.0,77.0],[278.3,77.1],[276.7,77.3],[275.1,77.6],[273.5,78.1],[272.0,78.8],[270.5,79.5],[269.1,80.4],[267.8,81.4],[266.6,82.6],[265.4,83.8],[264.4,85.1],[263.5,86.5],[262.8,88.0],[262.1,89.5],[261.6,91.1],[261.3,92.7],[261.1,94.3],[261.0,96.0],[261.1,97.7],[261.3,99.3],[261.6,100.9],[262.1,102.5],[262.8,104.0],[263.5,105.5],[264.4,106.9],[265.4,108.2],[266.6,109.4],[267.8,110.6],[269.1,111.6],[270.5,112.5],[272.0,113.2],[273.5,113.9],[275.1,114.4],[276.7,114.7],[278.3,114.9],[280.0,115.0],[281.7,114.9],[283.3,114.7],[284.9,114.4],[286.5,113.9],[288.0,113.2],[289.5,112.5],[290.9,111.6],[292.2,110.6],[293.4,109.4],[294.6,108.2],[295.6,106.9],[296.5,105.5],[297.2,104.0],[297.9,102.5],[298.4,100.9],[298.7,99.3],[298.9,97.7],[299.0,96.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[280,101.5],"s":"17","c":"force2","size":16,"parte":"n"},{"t":"poly","pts":[[280.0,72.0],[279.2,66.3],[276.7,60.6],[272.7,55.2],[267.1,50.0],[260.2,45.2],[251.9,40.9],[242.4,37.1],[232.0,33.9],[220.7,31.3],[208.8,29.5],[196.5,28.4],[184.0,28.0],[171.5,28.4],[159.2,29.5],[147.3,31.3],[136.0,33.9],[125.6,37.1],[116.1,40.9],[107.8,45.2],[100.9,50.0],[95.3,55.2],[91.3,60.6],[88.8,66.3]],"c":"force3","w":1.8,"parte":"i"},{"t":"text","p":[184,22],"s":"+4","c":"force4","size":15,"parte":"q"},{"t":"circle","p":[328,96,19],"c":"body","parte":"n"},{"t":"poly","pts":[[347.0,96.0],[346.9,94.3],[346.7,92.7],[346.4,91.1],[345.9,89.5],[345.2,88.0],[344.5,86.5],[343.6,85.1],[342.6,83.8],[341.4,82.6],[340.2,81.4],[338.9,80.4],[337.5,79.5],[336.0,78.8],[334.5,78.1],[332.9,77.6],[331.3,77.3],[329.7,77.1],[328.0,77.0],[326.3,77.1],[324.7,77.3],[323.1,77.6],[321.5,78.1],[320.0,78.8],[318.5,79.5],[317.1,80.4],[315.8,81.4],[314.6,82.6],[313.4,83.8],[312.4,85.1],[311.5,86.5],[310.8,88.0],[310.1,89.5],[309.6,91.1],[309.3,92.7],[309.1,94.3],[309.0,96.0],[309.1,97.7],[309.3,99.3],[309.6,100.9],[310.1,102.5],[310.8,104.0],[311.5,105.5],[312.4,106.9],[313.4,108.2],[314.6,109.4],[315.8,110.6],[317.1,111.6],[318.5,112.5],[320.0,113.2],[321.5,113.9],[323.1,114.4],[324.7,114.7],[326.3,114.9],[328.0,115.0],[329.7,114.9],[331.3,114.7],[332.9,114.4],[334.5,113.9],[336.0,113.2],[337.5,112.5],[338.9,111.6],[340.2,110.6],[341.4,109.4],[342.6,108.2],[343.6,106.9],[344.5,105.5],[345.2,104.0],[345.9,102.5],[346.4,100.9],[346.7,99.3],[346.9,97.7],[347.0,96.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[328,101.5],"s":"18","c":"force2","size":16,"parte":"n"},{"t":"poly","pts":[[328.0,72.0],[327.2,66.3],[324.7,60.6],[320.7,55.2],[315.1,50.0],[308.2,45.2],[299.9,40.9],[290.4,37.1],[280.0,33.9],[268.7,31.3],[256.8,29.5],[244.5,28.4],[232.0,28.0],[219.5,28.4],[207.2,29.5],[195.3,31.3],[184.0,33.9],[173.6,37.1],[164.1,40.9],[155.8,45.2],[148.9,50.0],[143.3,55.2],[139.3,60.6],[136.8,66.3]],"c":"force3","w":1.8,"parte":"i"},{"t":"text","p":[232,22],"s":"+4","c":"force4","size":15,"parte":"q"},{"t":"circle","p":[376,96,19],"c":"body","parte":"n"},{"t":"poly","pts":[[395.0,96.0],[394.9,94.3],[394.7,92.7],[394.4,91.1],[393.9,89.5],[393.2,88.0],[392.5,86.5],[391.6,85.1],[390.6,83.8],[389.4,82.6],[388.2,81.4],[386.9,80.4],[385.5,79.5],[384.0,78.8],[382.5,78.1],[380.9,77.6],[379.3,77.3],[377.7,77.1],[376.0,77.0],[374.3,77.1],[372.7,77.3],[371.1,77.6],[369.5,78.1],[368.0,78.8],[366.5,79.5],[365.1,80.4],[363.8,81.4],[362.6,82.6],[361.4,83.8],[360.4,85.1],[359.5,86.5],[358.8,88.0],[358.1,89.5],[357.6,91.1],[357.3,92.7],[357.1,94.3],[357.0,96.0],[357.1,97.7],[357.3,99.3],[357.6,100.9],[358.1,102.5],[358.8,104.0],[359.5,105.5],[360.4,106.9],[361.4,108.2],[362.6,109.4],[363.8,110.6],[365.1,111.6],[366.5,112.5],[368.0,113.2],[369.5,113.9],[371.1,114.4],[372.7,114.7],[374.3,114.9],[376.0,115.0],[377.7,114.9],[379.3,114.7],[380.9,114.4],[382.5,113.9],[384.0,113.2],[385.5,112.5],[386.9,111.6],[388.2,110.6],[389.4,109.4],[390.6,108.2],[391.6,106.9],[392.5,105.5],[393.2,104.0],[393.9,102.5],[394.4,100.9],[394.7,99.3],[394.9,97.7],[395.0,96.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[376,101.5],"s":"19","c":"force2","size":16,"parte":"n"},{"t":"poly","pts":[[376.0,72.0],[375.2,66.3],[372.7,60.6],[368.7,55.2],[363.1,50.0],[356.2,45.2],[347.9,40.9],[338.4,37.1],[328.0,33.9],[316.7,31.3],[304.8,29.5],[292.5,28.4],[280.0,28.0],[267.5,28.4],[255.2,29.5],[243.3,31.3],[232.0,33.9],[221.6,37.1],[212.1,40.9],[203.8,45.2],[196.9,50.0],[191.3,55.2],[187.3,60.6],[184.8,66.3]],"c":"force3","w":1.8,"parte":"i"},{"t":"text","p":[280,22],"s":"+4","c":"force4","size":15,"parte":"q"},{"t":"poly","pts":[[28,126],[52,126],[52,148],[28,148]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[40,142],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[28,153],[52,153],[52,175],[28,175]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[40,169],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[28,180],[52,180],[52,202],[28,202]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[40,196],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[76,126],[100,126],[100,148],[76,148]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[88,142],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[76,153],[100,153],[100,175],[76,175]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[88,169],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[76,180],[100,180],[100,202],[76,202]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[88,196],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[124,126],[148,126],[148,148],[124,148]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[136,142],"s":"4","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[124,153],[148,153],[148,175],[124,175]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[136,169],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[124,180],[148,180],[148,202],[124,202]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[136,196],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[172,126],[196,126],[196,148],[172,148]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[184,142],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[172,153],[196,153],[196,175],[172,175]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[184,169],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[172,180],[196,180],[196,202],[172,202]],"close":true,"c":"force","w":1.6,"parte":"b"},{"t":"text","p":[184,196],"s":"5","c":"force","size":14,"parte":"b"},{"t":"poly","pts":[[220,126],[244,126],[244,148],[220,148]],"close":true,"c":"force4","w":1.6,"parte":"q"},{"t":"text","p":[232,142],"s":"4","c":"force4","size":14,"parte":"q"},{"t":"text","p":[232,172],"s":"+ 12","c":"force3","size":14,"parte":"i"},{"t":"poly","pts":[[268,126],[292,126],[292,148],[268,148]],"close":true,"c":"force4","w":1.6,"parte":"q"},{"t":"text","p":[280,142],"s":"4","c":"force4","size":14,"parte":"q"},{"t":"text","p":[280,172],"s":"+ 13","c":"force3","size":14,"parte":"i"},{"t":"poly","pts":[[316,126],[340,126],[340,148],[316,148]],"close":true,"c":"force4","w":1.6,"parte":"q"},{"t":"text","p":[328,142],"s":"4","c":"force4","size":14,"parte":"q"},{"t":"text","p":[328,172],"s":"+ 14","c":"force3","size":14,"parte":"i"},{"t":"poly","pts":[[364,126],[388,126],[388,148],[364,148]],"close":true,"c":"force4","w":1.6,"parte":"q"},{"t":"text","p":[376,142],"s":"4","c":"force4","size":14,"parte":"q"},{"t":"text","p":[376,172],"s":"+ 15","c":"force3","size":14,"parte":"i"}]}
---
$$\parte{b}{12,\,13,\,14,\,15}\qquad\parte{n}{n}=\parte{i}{(n-4)}+\parte{q}{4}$$

[b] $12,\dots,15$ : quattro basi, controllate a mano: $4{+}4{+}4$, $4{+}4{+}5$, $4{+}5{+}5$, $5{+}5{+}5$
[i] $n-4$ : il caso già dimostrato a cui ci si appoggia
[q] $4$ : il francobollo che si aggiunge
[n] $n$ : il caso nuovo, da $16$ in poi
:::

C'è un terzo modo di dire la stessa cosa, spesso il più comodo nelle dimostrazioni per assurdo.

::: legge Principio del minimo
Ogni insieme non vuoto di numeri naturali ha un elemento più piccolo di tutti.
:::

Si applica all'insieme dei controesempi. Se una frase fallisce per qualche $n$, c'è il **controesempio minimo** $m$: sotto $m$ tutto funziona, in $m$ no. Quasi sempre basta questo per arrivare a un assurdo.

| Forma | Quando conviene | Basi |
|---|---|---|
| semplice | il caso $n+1$ contiene il caso $n$ | una |
| a $k$ passi | la regola guarda indietro di $k$ posti | $k$ |
| forte | l'oggetto si spezza in due di misura imprevedibile | una, spesso |
| del minimo | si vuole un assurdo | nessuna, sostituita dal minimo |

Le quattro forme dimostrano le stesse cose. Scegliere quella giusta rende la dimostrazione leggibile, e le ipotesi evidenti.

Accanto alle quattro forme c'è un'idea che le accompagna sempre, l'**invariante**: una quantità che ogni mossa lascia uguale, o fa cambiare in un modo noto. Nella cioccolata è la differenza fra pezzi e mosse, che vale $1$ all'inizio e resta $1$. Trovato l'invariante, l'induzione sul numero delle mosse è una riga, e la conclusione vale per qualunque strategia.

::: approfondimento Discesa infinita di Fermat
Pierre de Fermat usava il principio del minimo in un modo che gli dava orgoglio, e lo chiamava discesa infinita. Si suppone che un problema abbia una soluzione in numeri naturali, e da essa se ne costruisce una più piccola. Ripetendo si ottiene una successione di naturali che scende per sempre, ed è impossibile. Un esempio breve: $\sqrt2$ è irrazionale. Se $\sqrt2=\tfrac pq$, un quadrato di lato $p$ ha area doppia di quello di lato $q$, e un conto mostra che anche $\tfrac{2q-p}{p-q}$ vale $\sqrt2$, con denominatore $p-q$ positivo e minore di $q$. Da ogni frazione se ne ricava una con denominatore più piccolo, senza fine: assurdo. Con la discesa Fermat dimostrò che l'area di un triangolo rettangolo con lati interi è sempre diversa da un quadrato perfetto. Un secolo e mezzo dopo la sua morte altri matematici usavano ancora lo stesso metodo per casi particolari del suo ultimo teorema.
:::

## Le dimostrazioni {#dimostrazione}

**Dalla semplice alla forte.** Sia $Q(n)$ la frase «$P$ vale per tutti i numeri da $n_0$ a $n$». Se è soddisfatta la richiesta dell'induzione forte, $Q(n_0)$ è vera, e da $Q(n)$ segue $P(n+1)$, quindi $Q(n+1)$. Per l'induzione semplice $Q(n)$ vale sempre, e con essa $P(n)$. $\square$

**Dalla forte al minimo.** Sia $S\subseteq\mathbb N$ senza minimo, e $P(n)$: «$n\notin S$». Se $0,\dots,n-1$ sono fuori da $S$ e $n$ vi fosse, sarebbe il minimo; quindi $n\notin S$. Per induzione forte $S$ è vuoto. $\square$

**Dal minimo alla semplice.** È la dimostrazione della lezione precedente: il cerchio si chiude, e i tre principi sono equivalenti. $\square$

## Esempi svolti {#esempi}

::: esempio Esistenza della fattorizzazione in primi
Dimostrare che ogni $n\ge2$ è primo oppure prodotto di numeri primi.

**Si suppone** vero per tutti i numeri da $2$ a $n-1$.

**Primo caso.** $n$ è primo: niente da fare. La base $n=2$ è compresa qui.

**Secondo caso.** $n=ab$ con $2\le a,b<n$. Entrambi sono prodotti di primi per ipotesi, e unendo i due elenchi lo è anche $n$. $\square$

**Perché forte.** I fattori di $n$ possono essere ovunque sotto $n$; di $n-1$ si sa tutto ed è inutile.
:::

::: esempio Formula chiusa con due casi base
Sia $a_0=2$, $a_1=5$, $a_n=5a_{n-1}-6a_{n-2}$. Dimostrare che $a_n=2^n+3^n$.

**Le basi.** $2^0+3^0=2$ e $2^1+3^1=5$.

**Il passo.** $5\left(2^{n-1}+3^{n-1}\right)-6\left(2^{n-2}+3^{n-2}\right)=2^{n-2}(10-6)+3^{n-2}(15-6)=2^{n-2}\cdot4+3^{n-2}\cdot9$.

**La chiusura.** Cioè $2^n+3^n$. $\square$ Come si trovi una formula simile lo dirà la prossima lezione.
:::

::: esempio Strategia di simmetria in un gioco
Due mucchi con lo stesso numero di sassi. A turno si tolgono quanti sassi si vuole, da un mucchio solo. Vince chi toglie l'ultimo. Chi ha un piano sicuro?

**La strategia.** Il secondo giocatore copia: tolti $k$ sassi da un mucchio, ne toglie $k$ dall'altro.

**Induzione forte sul numero $n$ di sassi per mucchio.** Dopo una coppia di mosse i mucchi sono uguali, con $n-k<n$ sassi. Da lì il secondo vince per ipotesi. Se $k=n$, ha appena preso l'ultimo.

**Perché forte.** $k$ lo sceglie l'avversario, quindi serve la vittoria su **tutti** i casi più piccoli. $\square$
:::

Il programma segue la dimostrazione sui francobolli: quattro basi, poi un francobollo in più.

```python I francobolli, come nella dimostrazione
basi = {12: [4, 4, 4], 13: [4, 4, 5], 14: [4, 5, 5], 15: [5, 5, 5]}

def affranca(n):
    return basi[n] if n in basi else affranca(n - 4) + [4]

for n in (13, 16, 23, 39):
    print(n, affranca(n))
print(all(sum(affranca(n)) == n for n in range(12, 2000)))

impossibili = [n for n in range(1, 60)
               if not any((n - 5 * b) % 4 == 0 for b in range(n // 5 + 1))]
print("impossibili:", impossibili)
>>> uscita
13 [4, 4, 5]
16 [4, 4, 4, 4]
23 [5, 5, 5, 4, 4]
39 [5, 5, 5, 4, 4, 4, 4, 4, 4]
True
impossibili: [1, 2, 3, 6, 7, 11]
```

La funzione contiene la dimostrazione: i casi di base, e l'appoggio a $n-4$. La seconda parte cerca a tappeto e trova sei affrancature impossibili, la più grande è $11$. Per francobolli da $a$ e $b$ primi fra loro la più grande impossibile è sempre $ab-a-b$, un risultato di Sylvester.

## Gli errori tipici {#errori}

::: errore Passo induttivo non valido per $n=1$
«Un cavallo ha un solo colore. Dati $n+1$ cavalli, i primi $n$ hanno lo stesso colore e gli ultimi $n$ pure; i due gruppi si sovrappongono, quindi tutti e $n+1$ sono uguali.» Il passo cede per $n=1$: con due cavalli i gruppi sono $\{1\}$ e $\{2\}$, senza niente in comune. Un passo va controllato anche per l'$n$ più piccolo.
:::

::: errore Numero insufficiente di casi base
Con i francobolli, una sola base, $12$, dimostrerebbe soltanto $12,16,20,\dots$ Ogni posto da cui il passo pesca prima dell'inizio chiede una base.
:::

::: errore Minimo di un insieme che ne è privo
Il principio vale per i numeri naturali. I razionali positivi sono senza un minimo, e un «più piccolo controesempio» fra i numeri reali può mancare.
:::

## Esercizi {#esercizi}

::: esercizio Affrancature da tre e da cinque [base]
Con francobolli da $3$ e da $5$ dimostra che si compone ogni affrancatura da $8$ in su. Quante basi servono?
>>> soluzione
**Le basi.** $8=3+5$, $9=3+3+3$, $10=5+5$: tre, perché il passo aggiunge un $3$.
---
**Il passo.** Per $n\ge11$, $n-3\ge8$ si compone per ipotesi, e $n=(n-3)+3$. $\square$
---
**Il confronto con la formula.** $3\cdot5-3-5=7$ è la più grande impossibile.
:::

::: esercizio Rappresentazione binaria [base]
Dimostra per induzione forte che ogni $n\ge1$ è somma di potenze di $2$ tutte diverse.
>>> soluzione
**La mossa.** Sia $2^k$ la più grande potenza $\le n$. Se $n=2^k$, si è finito.
---
**Il resto.** Altrimenti $n-2^k<2^k$, perché $n<2^{k+1}$. Per ipotesi $n-2^k$ è somma di potenze diverse, tutte minori di $2^k$. $\square$
:::

::: esercizio Ricorrenza con radice doppia [medio]
$a_0=1$, $a_1=4$, $a_n=4a_{n-1}-4a_{n-2}$. Calcola i primi sei termini, congettura che $a_n=(n+1)2^n$, e dimostralo.
>>> soluzione
**I termini.** $1,4,12,32,80,192$, cioè $1\cdot1,2\cdot2,3\cdot4,4\cdot8,5\cdot16,6\cdot32$.
---
**Le basi.** $n=0$ e $n=1$, due perché la regola guarda indietro di due.
---
**Il passo.** $4\cdot n\,2^{n-1}-4(n-1)2^{n-2}=2^n\big(2n-(n-1)\big)=(n+1)2^n$. $\square$
:::

::: esercizio Numero di partite di un torneo [medio]
In un torneo a eliminazione diretta ogni partita elimina un giocatore. Dimostra che con $n$ iscritti si giocano $n-1$ partite, comunque sia fatto il tabellone, in due modi: con l'induzione forte e con un invariante.
>>> soluzione
**Induzione forte.** Con un iscritto, zero partite. La finale oppone i vincitori di due parti con $a$ e $b$ iscritti, $a+b=n$: le partite sono $(a-1)+(b-1)+1=n-1$. $\square$
---
**Invariante.** Giocatori ancora in gara più partite giocate è costante. All'inizio vale $n$, alla fine $1$ più le partite. $\square$
:::

::: esercizio Equazione $a^2+b^2=3c^2$ [avanzato]
Dimostra con il principio del minimo che l'equazione $a^2+b^2=3c^2$ ha tra i numeri naturali soltanto la soluzione $a=b=c=0$.
>>> soluzione
**I resti.** Un quadrato diviso per $3$ dà resto $0$ o $1$, perché $(3k\pm1)^2=9k^2\pm6k+1$. Se $a^2+b^2$ è multiplo di $3$, i due resti sono $0$: $a=3a'$ e $b=3b'$.
---
**Si sostituisce.** $9a'^2+9b'^2=3c^2$, quindi $c^2=3(a'^2+b'^2)$ e anche $c=3c'$.
---
**La soluzione più piccola.** Dividendo per $9$: $a'^2+b'^2=3c'^2$. Da una soluzione con $c>0$ se ne ottiene una con $c'=\tfrac c3<c$.
---
**L'assurdo.** Si prende quella con $c>0$ minimo: ne esiste una più piccola, contraddizione. Quindi $c=0$, e poi $a=b=0$. $\square$
:::

## Hai capito? {#domande}

::: domanda Numero di basi richiesto dal passo
Il passo di una dimostrazione ricava $P(n)$ da $P(n-3)$. Per concludere da $n=10$ in poi si controllano a mano:
( ) $P(10)$ | Si otterrebbero $10,13,16,\dots$ soltanto.
( ) $P(7)$ | Il caso $7$ serve per $10$; $11$ e $12$ restano scoperti.
(x) $P(10)$, $P(11)$, $P(12)$ | Ogni numero più grande arriva a uno di questi, togliendo $3$.
:::

::: domanda Scelta della forma di induzione
Si vuole dimostrare che un programma, che ordina un elenco dividendolo in due pezzi di lunghezza qualsiasi e richiamandosi su ciascuno, è corretto. Quale forma conviene?
( ) Induzione semplice sulla lunghezza. | I pezzi possono essere molto più corti di $n-1$.
(x) Induzione forte sulla lunghezza. | L'ipotesi copre tutte le lunghezze minori.
( ) Nessuna: basta provarlo su molti elenchi. | Le prove scoprono errori; la correttezza chiede un ragionamento.
:::

::: domanda Proprietà del controesempio minimo
Sia $m$ il più piccolo numero per cui una frase fallisce. Che cosa si sa di $m-1$, se appartiene ai casi considerati?
(x) La frase vale per $m-1$. | Altrimenti $m$ avrebbe un controesempio più piccolo.
( ) La frase fallisce anche per $m-1$. | Contraddice la scelta di $m$.
( ) Niente, va controllato a parte. | La minimalità di $m$ lo dice già.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Induzione forte: per dimostrare $P(n)$ si possono usare tutti i casi precedenti.
- Se il passo guarda indietro di $k$ posti, servono $k$ basi.
- Il controesempio minimo è il modo più rapido di arrivare a un assurdo.
- Un invariante, con l'induzione sulle mosse, dà conclusioni valide per ogni strategia.
:::

**Prima di questa lezione**: [Principio di induzione](unit:induzione-e-ricorrenze-1).

**Dopo questa lezione**: [Ricorrenze lineari](unit:induzione-e-ricorrenze-3), [Congruenze e inversi](unit:aritmetica-modulare-2).

**Per approfondire**: R. Graham, D. Knuth e O. Patashnik, *Matematica discreta*; A. Engel, *Problem-Solving Strategies*, il capitolo sugli invarianti.
