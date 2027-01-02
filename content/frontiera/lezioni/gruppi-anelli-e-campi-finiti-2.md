---
unit: gruppi-anelli-e-campi-finiti-2
titolo: Gruppi, anelli, campi
sottotitolo: Sottogruppi che dividono, generatori che bastano da soli, e strutture con due operazioni
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ordini possibili modulo $23$
Le potenze di un numero modulo $23$ tornano a $1$ dopo $1$, $2$, $11$ oppure $22$ passi. Provando tutte le basi, nessuna torna dopo $5$, dopo $7$ o dopo $10$. Che cosa vieta gli altri numeri?
:::

$1,2,11,22$ sono i divisori di $22$, il numero degli elementi invertibili. La stessa cosa accade nelle simmetrie del quadrato, dove si torna dopo $1$, $2$ o $4$ passi, divisori di $8$, e mai dopo $3$. La ragione è una sola per tutti i gruppi finiti, qualunque cosa siano gli elementi. È il guadagno dell'astrazione: un teorema dimostrato una volta vale per orologi, poligoni, codici e chiavi segrete.

## L'idea in parole {#idea}

::: idea Piastrelle tutte uguali
Dentro un gruppo ce ne possono essere di più piccoli, i **sottogruppi**. Un sottogruppo, spostato di peso con un elemento, produce una copia di se stesso. Le copie sono tutte della stessa grandezza e coprono il gruppo senza sovrapporsi, come piastrelle. Quindi la grandezza del sottogruppo **divide** quella del gruppo.
:::

Un'agenda settimanale divide l'anno in settimane tutte uguali. I lunedì formano la prima fila; spostandoli di un giorno si hanno i martedì, e così via. Se l'anno avesse un numero di giorni multiplo di sette le file sarebbero perfette.

L'analogia ha due limiti.

- L'anno avanza di qualche giorno e la copertura è imperfetta. In un gruppo la copertura è sempre esatta, e da qui viene il divieto.
- Un divisore del numero di elementi è un candidato, senza promesse. Un gruppo di $12$ elementi può mancare di un sottogruppo di $6$.

## L'esperimento guidato {#esperimento}

::: previsione Dimensione di un sottogruppo
Un gruppo ha $18$ elementi. Può contenere un sottogruppo con $4$ elementi?
( ) Sì, $4$ è minore di $18$.
( ) Dipende dal gruppo.
(x) No, in nessun caso.
( ) Sì, se è commutativo.
>>> esito
Le copie di un sottogruppo di $4$ elementi coprirebbero $4,8,12,16,20,\dots$ elementi, mai $18$. Le grandezze possibili sono i divisori: $1,2,3,6,9,18$.
:::

::: laboratorio gruppi
{"vista":"tabella","struttura":"Z6+","scelto":2,"scelte":[{"nome":"resti per 6, somma","struttura":"Z6+","scelto":2,"classi":true},{"nome":"resti per 6, prodotto","struttura":"Z6.","scelto":2},{"nome":"invertibili per 7, prodotto","struttura":"Z7*","scelto":1},{"nome":"invertibili per 12, prodotto","struttura":"Z12*","scelto":1},{"nome":"simmetrie del quadrato","struttura":"D4","scelto":4,"classi":true}]}
---
Scegli un elemento e leggi che cosa si ottiene ripetendolo. Accendi le classi laterali: la tabella si divide in blocchi colorati. Quanti sono, e quanto è grande ciascuno? In quali strutture un elemento solo genera tutto? Perché la seconda non è un gruppo?
:::

Nei resti per $6$ con la somma, ripetere $2$ dà $\{2,4,0\}$ e due blocchi da tre; ripetere $1$ o $5$ dà tutto. Con gli invertibili modulo $7$ bastano $3$ o $5$. Con quelli modulo $12$ nessun elemento basta: è di nuovo il materasso. I resti per $6$ con il prodotto falliscono perché a $0$, $2$, $3$ e $4$ manca l'inverso.

## Il formalismo {#formalismo}

::: definizione Sottogruppo, ordine, generatore
Un **sottogruppo** $H$ di $G$ è un sottoinsieme che, con la stessa operazione, è un gruppo. L'**ordine** di un gruppo finito è il numero dei suoi elementi. L'**ordine di un elemento** $a$ è il più piccolo $k\ge1$ con $a^k=1$; le potenze $\langle a\rangle=\{1,a,\dots,a^{k-1}\}$ formano un sottogruppo di $k$ elementi. Se $\langle g\rangle=G$ il gruppo è **ciclico** e $g$ è un **generatore**.
:::

::: legge Teorema di Lagrange
In un gruppo finito l'ordine di ogni sottogruppo divide l'ordine del gruppo. In particolare l'ordine di ogni elemento divide $|G|$, e $a^{|G|}=1$ per ogni $a$.
:::

Il teorema di Eulero è un caso particolare: gli invertibili modulo $n$ formano un gruppo di ordine $\varphi(n)$, quindi $a^{\varphi(n)}\equiv1$.

::: lettura Un sottogruppo e le sue copie
{"w":420,"h":250,"items":[{"t":"poly","pts":[[128.0,30.0],[224.0,126.0],[128.0,222.0],[32.0,126.0]],"close":true,"c":"force","w":2.2,"parte":"h"},{"t":"poly","pts":[[176.0,42.9],[211.1,174.0],[80.0,209.1],[44.9,78.0]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"poly","pts":[[211.1,78.0],[176.0,209.1],[44.9,174.0],[80.0,42.9]],"close":true,"c":"force3","w":2.2,"parte":"c"},{"t":"circle","p":[128.0,30.0,15],"c":"body","parte":"h"},{"t":"poly","pts":[[143.0,30.0],[142.9,28.7],[142.8,27.4],[142.5,26.1],[142.1,24.9],[141.6,23.7],[141.0,22.5],[140.3,21.4],[139.5,20.4],[138.6,19.4],[137.6,18.5],[136.6,17.7],[135.5,17.0],[134.3,16.4],[133.1,15.9],[131.9,15.5],[130.6,15.2],[129.3,15.1],[128.0,15.0],[126.7,15.1],[125.4,15.2],[124.1,15.5],[122.9,15.9],[121.7,16.4],[120.5,17.0],[119.4,17.7],[118.4,18.5],[117.4,19.4],[116.5,20.4],[115.7,21.4],[115.0,22.5],[114.4,23.7],[113.9,24.9],[113.5,26.1],[113.2,27.4],[113.1,28.7],[113.0,30.0],[113.1,31.3],[113.2,32.6],[113.5,33.9],[113.9,35.1],[114.4,36.3],[115.0,37.5],[115.7,38.6],[116.5,39.6],[117.4,40.6],[118.4,41.5],[119.4,42.3],[120.5,43.0],[121.7,43.6],[122.9,44.1],[124.1,44.5],[125.4,44.8],[126.7,44.9],[128.0,45.0],[129.3,44.9],[130.6,44.8],[131.9,44.5],[133.1,44.1],[134.3,43.6],[135.5,43.0],[136.6,42.3],[137.6,41.5],[138.6,40.6],[139.5,39.6],[140.3,38.6],[141.0,37.5],[141.6,36.3],[142.1,35.1],[142.5,33.9],[142.8,32.6],[142.9,31.3],[143.0,30.0]],"close":true,"c":"force","w":2.2,"parte":"h"},{"t":"text","p":[128.0,35.5],"s":"0","c":"force","size":15,"parte":"h"},{"t":"circle","p":[176.0,42.9,15],"c":"body","parte":"c"},{"t":"poly","pts":[[191.0,42.9],[190.9,41.6],[190.8,40.3],[190.5,39.0],[190.1,37.8],[189.6,36.6],[189.0,35.4],[188.3,34.3],[187.5,33.3],[186.6,32.3],[185.6,31.4],[184.6,30.6],[183.5,29.9],[182.3,29.3],[181.1,28.8],[179.9,28.4],[178.6,28.1],[177.3,28.0],[176.0,27.9],[174.7,28.0],[173.4,28.1],[172.1,28.4],[170.9,28.8],[169.7,29.3],[168.5,29.9],[167.4,30.6],[166.4,31.4],[165.4,32.3],[164.5,33.3],[163.7,34.3],[163.0,35.4],[162.4,36.6],[161.9,37.8],[161.5,39.0],[161.2,40.3],[161.1,41.6],[161.0,42.9],[161.1,44.2],[161.2,45.5],[161.5,46.8],[161.9,48.0],[162.4,49.2],[163.0,50.4],[163.7,51.5],[164.5,52.5],[165.4,53.5],[166.4,54.4],[167.4,55.2],[168.5,55.9],[169.7,56.5],[170.9,57.0],[172.1,57.4],[173.4,57.7],[174.7,57.8],[176.0,57.9],[177.3,57.8],[178.6,57.7],[179.9,57.4],[181.1,57.0],[182.3,56.5],[183.5,55.9],[184.6,55.2],[185.6,54.4],[186.6,53.5],[187.5,52.5],[188.3,51.5],[189.0,50.4],[189.6,49.2],[190.1,48.0],[190.5,46.8],[190.8,45.5],[190.9,44.2],[191.0,42.9]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[176.0,48.4],"s":"1","c":"force2","size":15,"parte":"c"},{"t":"circle","p":[211.1,78.0,15],"c":"body","parte":"c"},{"t":"poly","pts":[[226.1,78.0],[226.0,76.7],[225.9,75.4],[225.6,74.1],[225.2,72.9],[224.7,71.7],[224.1,70.5],[223.4,69.4],[222.6,68.4],[221.7,67.4],[220.7,66.5],[219.7,65.7],[218.6,65.0],[217.4,64.4],[216.2,63.9],[215.0,63.5],[213.7,63.2],[212.4,63.1],[211.1,63.0],[209.8,63.1],[208.5,63.2],[207.2,63.5],[206.0,63.9],[204.8,64.4],[203.6,65.0],[202.5,65.7],[201.5,66.5],[200.5,67.4],[199.6,68.4],[198.8,69.4],[198.1,70.5],[197.5,71.7],[197.0,72.9],[196.6,74.1],[196.3,75.4],[196.2,76.7],[196.1,78.0],[196.2,79.3],[196.3,80.6],[196.6,81.9],[197.0,83.1],[197.5,84.3],[198.1,85.5],[198.8,86.6],[199.6,87.6],[200.5,88.6],[201.5,89.5],[202.5,90.3],[203.6,91.0],[204.8,91.6],[206.0,92.1],[207.2,92.5],[208.5,92.8],[209.8,92.9],[211.1,93.0],[212.4,92.9],[213.7,92.8],[215.0,92.5],[216.2,92.1],[217.4,91.6],[218.6,91.0],[219.7,90.3],[220.7,89.5],[221.7,88.6],[222.6,87.6],[223.4,86.6],[224.1,85.5],[224.7,84.3],[225.2,83.1],[225.6,81.9],[225.9,80.6],[226.0,79.3],[226.1,78.0]],"close":true,"c":"force3","w":2.2,"parte":"c"},{"t":"text","p":[211.1,83.5],"s":"2","c":"force3","size":15,"parte":"c"},{"t":"circle","p":[224.0,126.0,15],"c":"body","parte":"h"},{"t":"poly","pts":[[239.0,126.0],[238.9,124.7],[238.8,123.4],[238.5,122.1],[238.1,120.9],[237.6,119.7],[237.0,118.5],[236.3,117.4],[235.5,116.4],[234.6,115.4],[233.6,114.5],[232.6,113.7],[231.5,113.0],[230.3,112.4],[229.1,111.9],[227.9,111.5],[226.6,111.2],[225.3,111.1],[224.0,111.0],[222.7,111.1],[221.4,111.2],[220.1,111.5],[218.9,111.9],[217.7,112.4],[216.5,113.0],[215.4,113.7],[214.4,114.5],[213.4,115.4],[212.5,116.4],[211.7,117.4],[211.0,118.5],[210.4,119.7],[209.9,120.9],[209.5,122.1],[209.2,123.4],[209.1,124.7],[209.0,126.0],[209.1,127.3],[209.2,128.6],[209.5,129.9],[209.9,131.1],[210.4,132.3],[211.0,133.5],[211.7,134.6],[212.5,135.6],[213.4,136.6],[214.4,137.5],[215.4,138.3],[216.5,139.0],[217.7,139.6],[218.9,140.1],[220.1,140.5],[221.4,140.8],[222.7,140.9],[224.0,141.0],[225.3,140.9],[226.6,140.8],[227.9,140.5],[229.1,140.1],[230.3,139.6],[231.5,139.0],[232.6,138.3],[233.6,137.5],[234.6,136.6],[235.5,135.6],[236.3,134.6],[237.0,133.5],[237.6,132.3],[238.1,131.1],[238.5,129.9],[238.8,128.6],[238.9,127.3],[239.0,126.0]],"close":true,"c":"force","w":2.2,"parte":"h"},{"t":"text","p":[224.0,131.5],"s":"3","c":"force","size":15,"parte":"h"},{"t":"circle","p":[211.1,174.0,15],"c":"body","parte":"c"},{"t":"poly","pts":[[226.1,174.0],[226.0,172.7],[225.9,171.4],[225.6,170.1],[225.2,168.9],[224.7,167.7],[224.1,166.5],[223.4,165.4],[222.6,164.4],[221.7,163.4],[220.7,162.5],[219.7,161.7],[218.6,161.0],[217.4,160.4],[216.2,159.9],[215.0,159.5],[213.7,159.2],[212.4,159.1],[211.1,159.0],[209.8,159.1],[208.5,159.2],[207.2,159.5],[206.0,159.9],[204.8,160.4],[203.6,161.0],[202.5,161.7],[201.5,162.5],[200.5,163.4],[199.6,164.4],[198.8,165.4],[198.1,166.5],[197.5,167.7],[197.0,168.9],[196.6,170.1],[196.3,171.4],[196.2,172.7],[196.1,174.0],[196.2,175.3],[196.3,176.6],[196.6,177.9],[197.0,179.1],[197.5,180.3],[198.1,181.5],[198.8,182.6],[199.6,183.6],[200.5,184.6],[201.5,185.5],[202.5,186.3],[203.6,187.0],[204.8,187.6],[206.0,188.1],[207.2,188.5],[208.5,188.8],[209.8,188.9],[211.1,189.0],[212.4,188.9],[213.7,188.8],[215.0,188.5],[216.2,188.1],[217.4,187.6],[218.6,187.0],[219.7,186.3],[220.7,185.5],[221.7,184.6],[222.6,183.6],[223.4,182.6],[224.1,181.5],[224.7,180.3],[225.2,179.1],[225.6,177.9],[225.9,176.6],[226.0,175.3],[226.1,174.0]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[211.1,179.5],"s":"4","c":"force2","size":15,"parte":"c"},{"t":"circle","p":[176.0,209.1,15],"c":"body","parte":"c"},{"t":"poly","pts":[[191.0,209.1],[190.9,207.8],[190.8,206.5],[190.5,205.2],[190.1,204.0],[189.6,202.8],[189.0,201.6],[188.3,200.5],[187.5,199.5],[186.6,198.5],[185.6,197.6],[184.6,196.8],[183.5,196.1],[182.3,195.5],[181.1,195.0],[179.9,194.6],[178.6,194.3],[177.3,194.2],[176.0,194.1],[174.7,194.2],[173.4,194.3],[172.1,194.6],[170.9,195.0],[169.7,195.5],[168.5,196.1],[167.4,196.8],[166.4,197.6],[165.4,198.5],[164.5,199.5],[163.7,200.5],[163.0,201.6],[162.4,202.8],[161.9,204.0],[161.5,205.2],[161.2,206.5],[161.1,207.8],[161.0,209.1],[161.1,210.4],[161.2,211.7],[161.5,213.0],[161.9,214.2],[162.4,215.4],[163.0,216.6],[163.7,217.7],[164.5,218.7],[165.4,219.7],[166.4,220.6],[167.4,221.4],[168.5,222.1],[169.7,222.7],[170.9,223.2],[172.1,223.6],[173.4,223.9],[174.7,224.0],[176.0,224.1],[177.3,224.0],[178.6,223.9],[179.9,223.6],[181.1,223.2],[182.3,222.7],[183.5,222.1],[184.6,221.4],[185.6,220.6],[186.6,219.7],[187.5,218.7],[188.3,217.7],[189.0,216.6],[189.6,215.4],[190.1,214.2],[190.5,213.0],[190.8,211.7],[190.9,210.4],[191.0,209.1]],"close":true,"c":"force3","w":2.2,"parte":"c"},{"t":"text","p":[176.0,214.6],"s":"5","c":"force3","size":15,"parte":"c"},{"t":"circle","p":[128.0,222.0,15],"c":"body","parte":"h"},{"t":"poly","pts":[[143.0,222.0],[142.9,220.7],[142.8,219.4],[142.5,218.1],[142.1,216.9],[141.6,215.7],[141.0,214.5],[140.3,213.4],[139.5,212.4],[138.6,211.4],[137.6,210.5],[136.6,209.7],[135.5,209.0],[134.3,208.4],[133.1,207.9],[131.9,207.5],[130.6,207.2],[129.3,207.1],[128.0,207.0],[126.7,207.1],[125.4,207.2],[124.1,207.5],[122.9,207.9],[121.7,208.4],[120.5,209.0],[119.4,209.7],[118.4,210.5],[117.4,211.4],[116.5,212.4],[115.7,213.4],[115.0,214.5],[114.4,215.7],[113.9,216.9],[113.5,218.1],[113.2,219.4],[113.1,220.7],[113.0,222.0],[113.1,223.3],[113.2,224.6],[113.5,225.9],[113.9,227.1],[114.4,228.3],[115.0,229.5],[115.7,230.6],[116.5,231.6],[117.4,232.6],[118.4,233.5],[119.4,234.3],[120.5,235.0],[121.7,235.6],[122.9,236.1],[124.1,236.5],[125.4,236.8],[126.7,236.9],[128.0,237.0],[129.3,236.9],[130.6,236.8],[131.9,236.5],[133.1,236.1],[134.3,235.6],[135.5,235.0],[136.6,234.3],[137.6,233.5],[138.6,232.6],[139.5,231.6],[140.3,230.6],[141.0,229.5],[141.6,228.3],[142.1,227.1],[142.5,225.9],[142.8,224.6],[142.9,223.3],[143.0,222.0]],"close":true,"c":"force","w":2.2,"parte":"h"},{"t":"text","p":[128.0,227.5],"s":"6","c":"force","size":15,"parte":"h"},{"t":"circle","p":[80.0,209.1,15],"c":"body","parte":"c"},{"t":"poly","pts":[[95.0,209.1],[94.9,207.8],[94.8,206.5],[94.5,205.2],[94.1,204.0],[93.6,202.8],[93.0,201.6],[92.3,200.5],[91.5,199.5],[90.6,198.5],[89.6,197.6],[88.6,196.8],[87.5,196.1],[86.3,195.5],[85.1,195.0],[83.9,194.6],[82.6,194.3],[81.3,194.2],[80.0,194.1],[78.7,194.2],[77.4,194.3],[76.1,194.6],[74.9,195.0],[73.7,195.5],[72.5,196.1],[71.4,196.8],[70.4,197.6],[69.4,198.5],[68.5,199.5],[67.7,200.5],[67.0,201.6],[66.4,202.8],[65.9,204.0],[65.5,205.2],[65.2,206.5],[65.1,207.8],[65.0,209.1],[65.1,210.4],[65.2,211.7],[65.5,213.0],[65.9,214.2],[66.4,215.4],[67.0,216.6],[67.7,217.7],[68.5,218.7],[69.4,219.7],[70.4,220.6],[71.4,221.4],[72.5,222.1],[73.7,222.7],[74.9,223.2],[76.1,223.6],[77.4,223.9],[78.7,224.0],[80.0,224.1],[81.3,224.0],[82.6,223.9],[83.9,223.6],[85.1,223.2],[86.3,222.7],[87.5,222.1],[88.6,221.4],[89.6,220.6],[90.6,219.7],[91.5,218.7],[92.3,217.7],[93.0,216.6],[93.6,215.4],[94.1,214.2],[94.5,213.0],[94.8,211.7],[94.9,210.4],[95.0,209.1]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[80.0,214.6],"s":"7","c":"force2","size":15,"parte":"c"},{"t":"circle","p":[44.9,174.0,15],"c":"body","parte":"c"},{"t":"poly","pts":[[59.9,174.0],[59.8,172.7],[59.7,171.4],[59.4,170.1],[59.0,168.9],[58.5,167.7],[57.9,166.5],[57.2,165.4],[56.4,164.4],[55.5,163.4],[54.5,162.5],[53.5,161.7],[52.4,161.0],[51.2,160.4],[50.0,159.9],[48.8,159.5],[47.5,159.2],[46.2,159.1],[44.9,159.0],[43.6,159.1],[42.3,159.2],[41.0,159.5],[39.8,159.9],[38.6,160.4],[37.4,161.0],[36.3,161.7],[35.3,162.5],[34.3,163.4],[33.4,164.4],[32.6,165.4],[31.9,166.5],[31.3,167.7],[30.8,168.9],[30.4,170.1],[30.1,171.4],[30.0,172.7],[29.9,174.0],[30.0,175.3],[30.1,176.6],[30.4,177.9],[30.8,179.1],[31.3,180.3],[31.9,181.5],[32.6,182.6],[33.4,183.6],[34.3,184.6],[35.3,185.5],[36.3,186.3],[37.4,187.0],[38.6,187.6],[39.8,188.1],[41.0,188.5],[42.3,188.8],[43.6,188.9],[44.9,189.0],[46.2,188.9],[47.5,188.8],[48.8,188.5],[50.0,188.1],[51.2,187.6],[52.4,187.0],[53.5,186.3],[54.5,185.5],[55.5,184.6],[56.4,183.6],[57.2,182.6],[57.9,181.5],[58.5,180.3],[59.0,179.1],[59.4,177.9],[59.7,176.6],[59.8,175.3],[59.9,174.0]],"close":true,"c":"force3","w":2.2,"parte":"c"},{"t":"text","p":[44.9,179.5],"s":"8","c":"force3","size":15,"parte":"c"},{"t":"circle","p":[32.0,126.0,15],"c":"body","parte":"h"},{"t":"poly","pts":[[47.0,126.0],[46.9,124.7],[46.8,123.4],[46.5,122.1],[46.1,120.9],[45.6,119.7],[45.0,118.5],[44.3,117.4],[43.5,116.4],[42.6,115.4],[41.6,114.5],[40.6,113.7],[39.5,113.0],[38.3,112.4],[37.1,111.9],[35.9,111.5],[34.6,111.2],[33.3,111.1],[32.0,111.0],[30.7,111.1],[29.4,111.2],[28.1,111.5],[26.9,111.9],[25.7,112.4],[24.5,113.0],[23.4,113.7],[22.4,114.5],[21.4,115.4],[20.5,116.4],[19.7,117.4],[19.0,118.5],[18.4,119.7],[17.9,120.9],[17.5,122.1],[17.2,123.4],[17.1,124.7],[17.0,126.0],[17.1,127.3],[17.2,128.6],[17.5,129.9],[17.9,131.1],[18.4,132.3],[19.0,133.5],[19.7,134.6],[20.5,135.6],[21.4,136.6],[22.4,137.5],[23.4,138.3],[24.5,139.0],[25.7,139.6],[26.9,140.1],[28.1,140.5],[29.4,140.8],[30.7,140.9],[32.0,141.0],[33.3,140.9],[34.6,140.8],[35.9,140.5],[37.1,140.1],[38.3,139.6],[39.5,139.0],[40.6,138.3],[41.6,137.5],[42.6,136.6],[43.5,135.6],[44.3,134.6],[45.0,133.5],[45.6,132.3],[46.1,131.1],[46.5,129.9],[46.8,128.6],[46.9,127.3],[47.0,126.0]],"close":true,"c":"force","w":2.2,"parte":"h"},{"t":"text","p":[32.0,131.5],"s":"9","c":"force","size":15,"parte":"h"},{"t":"circle","p":[44.9,78.0,15],"c":"body","parte":"c"},{"t":"poly","pts":[[59.9,78.0],[59.8,76.7],[59.7,75.4],[59.4,74.1],[59.0,72.9],[58.5,71.7],[57.9,70.5],[57.2,69.4],[56.4,68.4],[55.5,67.4],[54.5,66.5],[53.5,65.7],[52.4,65.0],[51.2,64.4],[50.0,63.9],[48.8,63.5],[47.5,63.2],[46.2,63.1],[44.9,63.0],[43.6,63.1],[42.3,63.2],[41.0,63.5],[39.8,63.9],[38.6,64.4],[37.4,65.0],[36.3,65.7],[35.3,66.5],[34.3,67.4],[33.4,68.4],[32.6,69.4],[31.9,70.5],[31.3,71.7],[30.8,72.9],[30.4,74.1],[30.1,75.4],[30.0,76.7],[29.9,78.0],[30.0,79.3],[30.1,80.6],[30.4,81.9],[30.8,83.1],[31.3,84.3],[31.9,85.5],[32.6,86.6],[33.4,87.6],[34.3,88.6],[35.3,89.5],[36.3,90.3],[37.4,91.0],[38.6,91.6],[39.8,92.1],[41.0,92.5],[42.3,92.8],[43.6,92.9],[44.9,93.0],[46.2,92.9],[47.5,92.8],[48.8,92.5],[50.0,92.1],[51.2,91.6],[52.4,91.0],[53.5,90.3],[54.5,89.5],[55.5,88.6],[56.4,87.6],[57.2,86.6],[57.9,85.5],[58.5,84.3],[59.0,83.1],[59.4,81.9],[59.7,80.6],[59.8,79.3],[59.9,78.0]],"close":true,"c":"force2","w":2.2,"parte":"c"},{"t":"text","p":[44.9,83.5],"s":"10","c":"force2","size":15,"parte":"c"},{"t":"circle","p":[80.0,42.9,15],"c":"body","parte":"c"},{"t":"poly","pts":[[95.0,42.9],[94.9,41.6],[94.8,40.3],[94.5,39.0],[94.1,37.8],[93.6,36.6],[93.0,35.4],[92.3,34.3],[91.5,33.3],[90.6,32.3],[89.6,31.4],[88.6,30.6],[87.5,29.9],[86.3,29.3],[85.1,28.8],[83.9,28.4],[82.6,28.1],[81.3,28.0],[80.0,27.9],[78.7,28.0],[77.4,28.1],[76.1,28.4],[74.9,28.8],[73.7,29.3],[72.5,29.9],[71.4,30.6],[70.4,31.4],[69.4,32.3],[68.5,33.3],[67.7,34.3],[67.0,35.4],[66.4,36.6],[65.9,37.8],[65.5,39.0],[65.2,40.3],[65.1,41.6],[65.0,42.9],[65.1,44.2],[65.2,45.5],[65.5,46.8],[65.9,48.0],[66.4,49.2],[67.0,50.4],[67.7,51.5],[68.5,52.5],[69.4,53.5],[70.4,54.4],[71.4,55.2],[72.5,55.9],[73.7,56.5],[74.9,57.0],[76.1,57.4],[77.4,57.7],[78.7,57.8],[80.0,57.9],[81.3,57.8],[82.6,57.7],[83.9,57.4],[85.1,57.0],[86.3,56.5],[87.5,55.9],[88.6,55.2],[89.6,54.4],[90.6,53.5],[91.5,52.5],[92.3,51.5],[93.0,50.4],[93.6,49.2],[94.1,48.0],[94.5,46.8],[94.8,45.5],[94.9,44.2],[95.0,42.9]],"close":true,"c":"force3","w":2.2,"parte":"c"},{"t":"text","p":[80.0,48.4],"s":"11","c":"force3","size":15,"parte":"c"},{"t":"poly","pts":[[254,42],[410,42],[410,76],[254,76]],"close":true,"c":"force","w":2,"parte":"h"},{"t":"text","p":[332,65],"s":"0   3   6   9","c":"force","size":17,"parte":"h"},{"t":"text","p":[332,35],"s":"H","c":"force","size":14,"parte":"h"},{"t":"poly","pts":[[254,104],[410,104],[410,138],[254,138]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[332,127],"s":"1   4   7   10","c":"force2","size":17,"parte":"c"},{"t":"text","p":[332,97],"s":"1 + H","c":"force2","size":14,"parte":"c"},{"t":"poly","pts":[[254,166],[410,166],[410,200],[254,200]],"close":true,"c":"force3","w":2,"parte":"c"},{"t":"text","p":[332,189],"s":"2   5   8   11","c":"force3","size":17,"parte":"c"},{"t":"text","p":[332,159],"s":"2 + H","c":"force3","size":14,"parte":"c"},{"t":"text","p":[332,238],"s":"12 = 3 · 4","c":"ax","size":18,"parte":"n"}]}
---
$$\parte{g}{|G|}=\parte{n}{3}\cdot\parte{h}{|H|}\qquad\parte{c}{xH}=\{xh : h\in\parte{h}{H}\}$$

[h] $H=\{0,3,6,9\}$ : il sottogruppo, nell'orologio di $12$ ore
[c] $1+H,\;2+H$ : le copie, o **classi laterali**: lo stesso disegno, ruotato di un'ora o di due
[n] $3$ : quante copie servono
[g] $12$ : tutti gli elementi, ciascuno in una copia sola
:::

Molte strutture hanno **due** operazioni che collaborano.

::: definizione Anello e campo
Un **anello** è un insieme con somma e prodotto tali che: con la somma è un gruppo commutativo, con neutro $0$; il prodotto è associativo e ha un neutro $1$; vale $a(b+c)=ab+ac$ e $(b+c)a=ba+ca$. Se il prodotto è commutativo e ogni elemento diverso da $0$ ha un inverso, con $1\neq0$, l'anello è un **campo**.
:::

| Struttura | Che cosa è | Che cosa manca |
|---|---|---|
| $\mathbb Z$ | anello | gli inversi, tranne $\pm1$ |
| $\mathbb Q,\mathbb R,\mathbb C$ | campi | niente |
| $\mathbb Z_n$, $n$ composto | anello | gli inversi dei divisori di $n$ e dei loro multipli |
| $\mathbb Z_p$, $p$ primo | campo | niente: ha $p$ elementi |
| matrici $2\times2$ | anello | inversi, e il prodotto commutativo |
| polinomi a coefficienti in un campo | anello | gli inversi, tranne le costanti |

In un campo si risolvono le equazioni di primo grado, si fa l'eliminazione di Gauss, e un polinomio di grado $n$ ha al più $n$ radici. In $\mathbb Z_8$, che è soltanto un anello, $x^2=1$ ne ha quattro: $1,3,5,7$.

Due gruppi con la stessa tabella, a meno dei nomi, si dicono **isomorfi**. I resti modulo $6$ con la somma e gli invertibili modulo $7$ con il prodotto lo sono: a $k$ si associa $3^k$, e $3^{h+k}=3^h3^k$ trasforma somme in prodotti. È lo stesso servizio che i logaritmi rendono ai numeri reali.

::: approfondimento Vantaggi dell'astrazione
A prima vista una definizione che ignora che cosa siano gli elementi sembra una perdita. Emmy Noether, negli anni Venti, mostrò il contrario. Molti teoremi su numeri, polinomi e curve avevano dimostrazioni lunghe, diverse caso per caso. Mettendo in evidenza quali proprietà servivano davvero, dimostrazioni di pagine diventavano di righe e valevano per tutti insieme. Aveva già fatto qualcosa di simile per la fisica: un suo teorema del 1918 collega ogni simmetria continua delle leggi a una quantità conservata. Se le leggi sono le stesse oggi e domani, si conserva l'energia; se sono le stesse qui e più in là, la quantità di moto. Noether insegnò a lungo a Gottinga senza stipendio, perché donna, e nel 1933 fu allontanata perché ebrea. L'algebra che si studia oggi ha in gran parte la forma che le diede lei.
:::

## Le dimostrazioni {#dimostrazione}

**Il teorema di Lagrange.** Sia $H$ un sottogruppo di $G$. Si dichiara $x\sim y$ se $x^{-1}y\in H$. È un'equivalenza: $x^{-1}x=1\in H$; se $x^{-1}y\in H$ anche il suo inverso $y^{-1}x$ vi sta; e $x^{-1}y\cdot y^{-1}z=x^{-1}z$. La classe di $x$ è $xH$. La funzione $h\mapsto xh$ è biunivoca fra $H$ e $xH$, perché si inverte moltiplicando per $x^{-1}$: tutte le classi hanno $|H|$ elementi. Le classi formano una partizione, quindi $|G|$ è il loro numero per $|H|$. $\square$

**La conseguenza.** Se $a$ ha ordine $k$, $\langle a\rangle$ ha $k$ elementi e $|G|=km$. Allora $a^{|G|}=(a^k)^m=1$. $\square$

**In un campo un prodotto nullo ha un fattore nullo.** Se $ab=0$ e $a\neq0$, moltiplicando per $a^{-1}$ si ha $b=0$. $\square$

## Esempi svolti {#esempi}

::: esempio Ordini degli elementi modulo tredici
Quali ordini sono possibili per gli elementi di $\mathbb Z_{13}$ diversi da zero? $2$ è un generatore?

**Lagrange.** Il gruppo ha $12$ elementi: gli ordini stanno fra $1,2,3,4,6,12$.

**La prova rapida.** Se l'ordine di $2$ fosse minore di $12$, dividerebbe $6$ o $4$. $2^6=64\equiv12$ e $2^4=16\equiv3$: nessuno dei due è $1$.

**La conclusione.** $2$ genera tutto. Sono bastati due calcoli, invece di dodici.
:::

::: esempio Gruppi di ordine primo
Che cosa si può dire di un gruppo di $7$ elementi, senza sapere altro?

**Gli ordini.** Dividono $7$: sono $1$ o $7$.

**Un elemento qualsiasi.** Se è diverso dal neutro ha ordine $7$, quindi genera tutto.

**La conclusione.** Il gruppo è ciclico, commutativo, e uguale all'orologio di $7$ ore a meno dei nomi. Nessun altro è possibile.
:::

::: esempio Sistema lineare in un campo finito
In $\mathbb Z_5$: $\;x+2y=3$, $\;3x+y=2$.

**Eliminazione.** Alla seconda si toglie tre volte la prima: $y-6y=2-9$, cioè $-5y=-7$. Modulo $5$: $0\cdot y=3$.

**Nessuna soluzione** in $\mathbb Z_5$, mentre fra i razionali $y=\tfrac75$.

**Il motivo.** Il determinante è $1-6=-5\equiv0$. Le regole dell'algebra lineare restano le stesse, e i numeri sono altri.
:::

Il programma controlla gli assiomi su una tabella, elenca gli ordini, e cerca i generatori.

```python Ordini e generatori
from math import gcd

def ordini(G, op, uno):
    esito = {}
    for a in G:
        x, k = a, 1
        while x != uno:
            x, k = op(x, a), k + 1
        esito[a] = k
    return esito

for n in (7, 12, 13, 15):
    U = [a for a in range(1, n) if gcd(a, n) == 1]
    o = ordini(U, lambda a, b: a * b % n, 1)
    print(n, "ordini", sorted(set(o.values())), "su", len(U),
          "generatori", [a for a in U if o[a] == len(U)] or "nessuno")

print("x*x = 1:", [x for x in range(8) if x * x % 8 == 1], [x for x in range(7) if x * x % 7 == 1])
>>> uscita
7 ordini [1, 2, 3, 6] su 6 generatori [3, 5]
12 ordini [1, 2] su 4 generatori nessuno
13 ordini [1, 2, 3, 4, 6, 12] su 12 generatori [2, 6, 7, 11]
15 ordini [1, 2, 4] su 8 generatori nessuno
x*x = 1: [1, 3, 5, 7] [1, 6]
```

Per ogni modulo primo i generatori ci sono sempre, un teorema di Gauss. Per i moduli composti, come $12$ e $15$, di solito mancano.

## Gli errori tipici {#errori}

::: errore Inversione del teorema di Lagrange
Se $H$ è un sottogruppo, $|H|$ divide $|G|$. Che a ogni divisore corrisponda un sottogruppo è vero per i gruppi ciclici, e falso in generale.
:::

::: errore $\mathbb Z_4$ scambiato per un campo
$2\cdot2\equiv0$ e il $2$ manca di inverso. Un campo con $4$ elementi esiste, e la prossima lezione lo costruisce in un altro modo.
:::

::: errore Ordine confuso con valore
L'ordine di un elemento conta dopo quante ripetizioni si torna al neutro. In $\mathbb Z_{12}$ con la somma l'ordine di $8$ è $3$, perché $8+8+8=24\equiv0$.
:::

## Esercizi {#esercizi}

::: esercizio Ordini in $\mathbb Z_{12}$ [base]
In $\mathbb Z_{12}$ con la somma trova l'ordine di $1,2,3,4,6,9$ e tutti i generatori.
>>> soluzione
**Gli ordini.** $12,6,4,3,2,4$: in generale $\tfrac{12}{\operatorname{MCD}(a,12)}$.
---
**I generatori.** Quelli di ordine $12$: $1,5,7,11$. Sono gli stessi numeri invertibili rispetto al prodotto.
:::

::: esercizio Classificazione di anelli e campi [base]
Quali fra $\mathbb Z_9$, $\mathbb Z_{11}$, i numeri $a+b\sqrt2$ con $a,b$ interi, i numeri $a+b\sqrt2$ con $a,b$ razionali sono campi?
>>> soluzione
**$\mathbb Z_9$.** Anello: $3\cdot3\equiv0$.
---
**$\mathbb Z_{11}$.** Campo, $11$ è primo.
---
**Con interi.** Anello: l'inverso di $2$ è $\tfrac12$, fuori.
---
**Con razionali.** Campo: $\dfrac1{a+b\sqrt2}=\dfrac{a-b\sqrt2}{a^2-2b^2}$, con denominatore diverso da zero perché $\sqrt2$ è irrazionale.
:::

::: esercizio Sottogruppi del gruppo diedrale $D_4$ [medio]
Elenca i sottogruppi di $D_4$ con $2$ elementi e quelli con $4$. Che cosa dice Lagrange sugli altri?
>>> soluzione
**Con due.** $\{1,x\}$ con $x^2=1$: $x=r^2,s,sr,sr^2,sr^3$. Cinque.
---
**Con quattro.** Le rotazioni $\{1,r,r^2,r^3\}$, e due del tipo materasso: $\{1,r^2,s,sr^2\}$ e $\{1,r^2,sr,sr^3\}$.
---
**Gli altri.** Le grandezze possibili sono $1,2,4,8$. Restano $\{1\}$ e tutto il gruppo: in tutto dieci.
:::

::: esercizio Isomorfismo fra gruppi di ordine quattro [medio]
Gli invertibili modulo $5$ e gli invertibili modulo $8$ hanno entrambi quattro elementi. Sono isomorfi?
>>> soluzione
**Modulo $5$.** $2$ ha ordine $4$: $2,4,3,1$. È ciclico.
---
**Modulo $8$.** $3^2=9\equiv1$, $5^2=25\equiv1$, $7^2=49\equiv1$: tutti di ordine $2$.
---
**Il confronto.** Un isomorfismo conserva gli ordini, quindi è impossibile. Il primo è la rotazione delle gomme, il secondo il materasso.
:::

::: esercizio Radici dell'unità in un campo finito [avanzato]
In un campo finito con $q$ elementi, dimostra che per $d$ divisore di $q-1$ l'equazione $x^d=1$ ha al più $d$ soluzioni, e che se il gruppo moltiplicativo è ciclico ne ha esattamente $d$.
>>> soluzione
**Al più $d$.** $x^d-1$ è un polinomio di grado $d$. Se $c$ è una radice, si divide per $x-c$ e il grado cala di uno; in un campo un prodotto si annulla soltanto se si annulla un fattore, quindi le radici sono al più $d$.
---
**Quando c'è un generatore $g$.** $g^k$ soddisfa l'equazione se $q-1$ divide $kd$, cioè se $k$ è multiplo di $\tfrac{q-1}d$.
---
**Il conto.** Fra $0$ e $q-2$ i multipli di $\tfrac{q-1}d$ sono $d$. $\square$
---
**Un esempio.** In $\mathbb Z_{13}$, $x^3=1$ ha le soluzioni $1,3,9$.
:::

## Hai capito? {#domande}

::: domanda Ordine incompatibile con il gruppo
In un gruppo di $20$ elementi quale ordine è impossibile per un elemento?
( ) $5$ | Divide $20$, quindi Lagrange lo permette.
(x) $8$ | È estraneo ai divisori di $20$.
( ) $4$ | Divide $20$.
:::

::: domanda Ostacolo alla struttura di campo
Perché $\mathbb Z_{15}$ manca di essere un campo?
( ) Perché è finito. | Esistono campi finiti, per esempio $\mathbb Z_{13}$.
( ) Perché il suo prodotto è privo della proprietà commutativa. | È commutativo.
(x) Perché $3$ e $5$ sono senza inverso. | $3\cdot5\equiv0$, e un elemento invertibile non può annullare altri elementi diversi da zero.
:::

::: domanda Numero di classi laterali
Un sottogruppo $H$ ha $6$ elementi in un gruppo di $24$. Le sue classi laterali sono:
(x) Quattro, disgiunte, da $6$ elementi ciascuna. | Coprono il gruppo senza sovrapporsi.
( ) Sei, da $4$ elementi ciascuna. | Ogni classe ha tanti elementi quanti $H$.
( ) Quattro sottogruppi da $6$ elementi. | Soltanto $H$ contiene il neutro.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lagrange: l'ordine di un sottogruppo e quello di un elemento dividono l'ordine del gruppo.
- $a^{|G|}=1$: da qui i teoremi di Fermat e di Eulero.
- Anello: somma e prodotto. Campo: anche la divisione per ogni elemento diverso da zero.
- $\mathbb Z_n$ è un campo se e solo se $n$ è primo.
:::

**Prima di questa lezione**: [Gruppi di simmetria](unit:gruppi-anelli-e-campi-finiti-1), [Potenze modulari e teorema cinese dei resti](unit:aritmetica-modulare-3).

**Dopo questa lezione**: [Costruzione di un campo finito](unit:gruppi-anelli-e-campi-finiti-3).

**Per approfondire**: I. N. Herstein, *Algebra*; M. Artin, *Algebra*.
