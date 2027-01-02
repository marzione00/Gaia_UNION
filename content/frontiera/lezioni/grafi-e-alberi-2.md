---
unit: grafi-e-alberi-2
titolo: Gradi, cammini, alberi
sottotitolo: Il vocabolario dei grafi, la tabella che li descrive, e il modo più economico di tenere tutto collegato
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Rete connessa con il minor numero di archi
Venti paesi di montagna sono senza strade. Si vogliono costruire **meno strade possibile**, ognuna fra due paesi, in modo che da ogni paese si raggiunga ogni altro, anche passando per paesi intermedi. Quante ne servono? E dipende da come si scelgono?
:::

Si possono mettere in fila, a stella attorno al più centrale, a grappoli. I disegni possibili sono un numero con ventiquattro cifre. Eppure la risposta è la stessa per tutti, e si trova senza guardarne nemmeno uno. Per trovarla servono le parole giuste: cammino, ciclo, connesso, albero.

## L'idea in parole {#idea}

::: idea Collegare senza sprechi
Una rete è senza sprechi quando ogni arco è indispensabile: toglierne uno qualsiasi la spezza in due. Un arco è di troppo quando i suoi estremi sono già uniti per un'altra strada, cioè quando sta su un **giro chiuso**. Una rete collegata senza giri si chiama **albero**.
:::

Il nome viene dai rami. Una formica su un ramo può raggiungere ogni foglia, e la strada è obbligata: due rami che si sono separati restano separati fino alla punta.

L'analogia ha due limiti.

- Una pianta ha una base da cui tutto comincia. In un albero della matematica ogni nodo può fare da radice, e la scelta è nostra.
- In natura capita che due rami si saldino. Qui basta una sola saldatura e la rete smette di essere un albero.

## L'esperimento guidato {#esperimento}

::: previsione Numero di archi di un albero
Qual è il minor numero di strade che collega i venti paesi?
( ) $10$, una ogni due paesi.
(x) $19$
( ) $20$, una per paese.
( ) $190$, una per ogni coppia.
>>> esito
All'inizio ci sono venti gruppi separati, uno per paese. Una strada nuova unisce al massimo due gruppi, quindi ne toglie al massimo uno. Per passare da venti gruppi a uno ne servono almeno diciannove. E diciannove bastano, purché ognuna unisca due gruppi diversi.
:::

::: laboratorio grafi
{"vista":"albero","nodi":{"A":[6,48],"B":[36,10],"C":[72,10],"D":[36,88],"E":[72,74],"F":[96,42]},"scelte":[{"nome":"Sei paesi","archi":[["A","B",4],["A","D",2],["B","D",1],["B","C",5],["D","E",8],["B","E",6],["C","E",2],["C","F",6],["E","F",3]]},{"nome":"Altri costi","archi":[["A","B",1],["A","D",3],["B","D",2],["B","C",6],["D","E",5],["B","E",4],["C","E",7],["C","F",9],["E","F",8]]}]}
---
Le strade si offrono dalla meno cara. Prima di ogni passo prevedi: verrà presa o scartata? Conta i gruppi separati, cioè i colori, a ogni strada presa e a ogni strada scartata. Poi cambia i costi: quante strade restano alla fine?
:::

Ogni strada presa fa sparire un colore, ogni strada scartata li lascia com'erano. Con sei paesi se ne prendono sempre cinque. I costi decidono **quali**, il numero dei paesi decide **quante**.

## Il formalismo {#formalismo}

Un **grafo semplice** $G=(V,E)$ ha un insieme finito $V$ di $n$ nodi e un insieme $E$ di $m$ archi, ciascuno formato da due nodi diversi. Due nodi uniti da un arco si dicono **adiacenti**, o vicini.

::: definizione Passeggiate, cammini, cicli
- Una **passeggiata** di lunghezza $k$ è una fila $v_0,v_1,\dots,v_k$ di nodi, ciascuno vicino al successivo.
- Un **cammino** è una passeggiata senza nodi ripetuti. Un **ciclo** torna al punto di partenza, ha almeno tre nodi e ripete soltanto il primo.
- La **distanza** fra due nodi è la lunghezza del cammino più corto che li unisce.
:::

«Essere uniti da una passeggiata» è una relazione di equivalenza: le sue classi sono le **componenti connesse**. Un grafo è connesso se ne ha una sola.

Alcune famiglie ricorrono spesso. Nel grafo **completo** $K_n$ tutti sono vicini di tutti, e gli archi sono $\binom n2$. In un grafo **bipartito** i nodi si dividono in due squadre e ogni arco va da una all'altra: persone e lavori, studenti e corsi.

Un computer non vede disegni. Gli si dà una tabella: la **matrice di adiacenza** $A$, con $a_{ij}=1$ se $i$ e $j$ sono vicini e $0$ altrimenti.

::: lettura Una riga, un nodo
{"w":420,"h":244,"items":[{"t":"line","p":[40.0,77.0,40.0,159.0],"c":"force2","w":2.4,"parte":"s"},{"t":"line","p":[52.9,71.0,95.1,107.0],"c":"force","w":3.4,"parte":"r"},{"t":"line","p":[52.9,165.0,95.1,129.0],"c":"force","w":3.4,"parte":"r"},{"t":"line","p":[117.1,103.7,140.9,66.3],"c":"force","w":3.4,"parte":"r"},{"t":"line","p":[158.8,66.5,181.2,103.5],"c":"force2","w":2.4,"parte":"s"},{"t":"circle","p":[40,60,17],"c":"body","parte":"n"},{"t":"poly","pts":[[57.0,60.0],[56.9,58.5],[56.7,57.0],[56.4,55.6],[56.0,54.2],[55.4,52.8],[54.7,51.5],[53.9,50.2],[53.0,49.1],[52.0,48.0],[50.9,47.0],[49.8,46.1],[48.5,45.3],[47.2,44.6],[45.8,44.0],[44.4,43.6],[43.0,43.3],[41.5,43.1],[40.0,43.0],[38.5,43.1],[37.0,43.3],[35.6,43.6],[34.2,44.0],[32.8,44.6],[31.5,45.3],[30.2,46.1],[29.1,47.0],[28.0,48.0],[27.0,49.1],[26.1,50.2],[25.3,51.5],[24.6,52.8],[24.0,54.2],[23.6,55.6],[23.3,57.0],[23.1,58.5],[23.0,60.0],[23.1,61.5],[23.3,63.0],[23.6,64.4],[24.0,65.8],[24.6,67.2],[25.3,68.5],[26.1,69.8],[27.0,70.9],[28.0,72.0],[29.1,73.0],[30.2,73.9],[31.5,74.7],[32.8,75.4],[34.2,76.0],[35.6,76.4],[37.0,76.7],[38.5,76.9],[40.0,77.0],[41.5,76.9],[43.0,76.7],[44.4,76.4],[45.8,76.0],[47.2,75.4],[48.5,74.7],[49.8,73.9],[50.9,73.0],[52.0,72.0],[53.0,70.9],[53.9,69.8],[54.7,68.5],[55.4,67.2],[56.0,65.8],[56.4,64.4],[56.7,63.0],[56.9,61.5],[57.0,60.0]],"close":true,"c":"ax","w":2.2,"parte":"n"},{"t":"text","p":[40,65.5],"s":"1","c":"ax","size":16,"parte":"n"},{"t":"circle","p":[40,176,17],"c":"body","parte":"n"},{"t":"poly","pts":[[57.0,176.0],[56.9,174.5],[56.7,173.0],[56.4,171.6],[56.0,170.2],[55.4,168.8],[54.7,167.5],[53.9,166.2],[53.0,165.1],[52.0,164.0],[50.9,163.0],[49.8,162.1],[48.5,161.3],[47.2,160.6],[45.8,160.0],[44.4,159.6],[43.0,159.3],[41.5,159.1],[40.0,159.0],[38.5,159.1],[37.0,159.3],[35.6,159.6],[34.2,160.0],[32.8,160.6],[31.5,161.3],[30.2,162.1],[29.1,163.0],[28.0,164.0],[27.0,165.1],[26.1,166.2],[25.3,167.5],[24.6,168.8],[24.0,170.2],[23.6,171.6],[23.3,173.0],[23.1,174.5],[23.0,176.0],[23.1,177.5],[23.3,179.0],[23.6,180.4],[24.0,181.8],[24.6,183.2],[25.3,184.5],[26.1,185.8],[27.0,186.9],[28.0,188.0],[29.1,189.0],[30.2,189.9],[31.5,190.7],[32.8,191.4],[34.2,192.0],[35.6,192.4],[37.0,192.7],[38.5,192.9],[40.0,193.0],[41.5,192.9],[43.0,192.7],[44.4,192.4],[45.8,192.0],[47.2,191.4],[48.5,190.7],[49.8,189.9],[50.9,189.0],[52.0,188.0],[53.0,186.9],[53.9,185.8],[54.7,184.5],[55.4,183.2],[56.0,181.8],[56.4,180.4],[56.7,179.0],[56.9,177.5],[57.0,176.0]],"close":true,"c":"ax","w":2.2,"parte":"n"},{"t":"text","p":[40,181.5],"s":"2","c":"ax","size":16,"parte":"n"},{"t":"circle","p":[108,118,17],"c":"body","parte":"r"},{"t":"poly","pts":[[125.0,118.0],[124.9,116.5],[124.7,115.0],[124.4,113.6],[124.0,112.2],[123.4,110.8],[122.7,109.5],[121.9,108.2],[121.0,107.1],[120.0,106.0],[118.9,105.0],[117.8,104.1],[116.5,103.3],[115.2,102.6],[113.8,102.0],[112.4,101.6],[111.0,101.3],[109.5,101.1],[108.0,101.0],[106.5,101.1],[105.0,101.3],[103.6,101.6],[102.2,102.0],[100.8,102.6],[99.5,103.3],[98.2,104.1],[97.1,105.0],[96.0,106.0],[95.0,107.1],[94.1,108.2],[93.3,109.5],[92.6,110.8],[92.0,112.2],[91.6,113.6],[91.3,115.0],[91.1,116.5],[91.0,118.0],[91.1,119.5],[91.3,121.0],[91.6,122.4],[92.0,123.8],[92.6,125.2],[93.3,126.5],[94.1,127.8],[95.0,128.9],[96.0,130.0],[97.1,131.0],[98.2,131.9],[99.5,132.7],[100.8,133.4],[102.2,134.0],[103.6,134.4],[105.0,134.7],[106.5,134.9],[108.0,135.0],[109.5,134.9],[111.0,134.7],[112.4,134.4],[113.8,134.0],[115.2,133.4],[116.5,132.7],[117.8,131.9],[118.9,131.0],[120.0,130.0],[121.0,128.9],[121.9,127.8],[122.7,126.5],[123.4,125.2],[124.0,123.8],[124.4,122.4],[124.7,121.0],[124.9,119.5],[125.0,118.0]],"close":true,"c":"force","w":2.2,"parte":"r"},{"t":"text","p":[108,123.5],"s":"3","c":"force","size":16,"parte":"r"},{"t":"circle","p":[150,52,17],"c":"body","parte":"n"},{"t":"poly","pts":[[167.0,52.0],[166.9,50.5],[166.7,49.0],[166.4,47.6],[166.0,46.2],[165.4,44.8],[164.7,43.5],[163.9,42.2],[163.0,41.1],[162.0,40.0],[160.9,39.0],[159.8,38.1],[158.5,37.3],[157.2,36.6],[155.8,36.0],[154.4,35.6],[153.0,35.3],[151.5,35.1],[150.0,35.0],[148.5,35.1],[147.0,35.3],[145.6,35.6],[144.2,36.0],[142.8,36.6],[141.5,37.3],[140.2,38.1],[139.1,39.0],[138.0,40.0],[137.0,41.1],[136.1,42.2],[135.3,43.5],[134.6,44.8],[134.0,46.2],[133.6,47.6],[133.3,49.0],[133.1,50.5],[133.0,52.0],[133.1,53.5],[133.3,55.0],[133.6,56.4],[134.0,57.8],[134.6,59.2],[135.3,60.5],[136.1,61.8],[137.0,62.9],[138.0,64.0],[139.1,65.0],[140.2,65.9],[141.5,66.7],[142.8,67.4],[144.2,68.0],[145.6,68.4],[147.0,68.7],[148.5,68.9],[150.0,69.0],[151.5,68.9],[153.0,68.7],[154.4,68.4],[155.8,68.0],[157.2,67.4],[158.5,66.7],[159.8,65.9],[160.9,65.0],[162.0,64.0],[163.0,62.9],[163.9,61.8],[164.7,60.5],[165.4,59.2],[166.0,57.8],[166.4,56.4],[166.7,55.0],[166.9,53.5],[167.0,52.0]],"close":true,"c":"ax","w":2.2,"parte":"n"},{"t":"text","p":[150,57.5],"s":"4","c":"ax","size":16,"parte":"n"},{"t":"circle","p":[190,118,17],"c":"body","parte":"n"},{"t":"poly","pts":[[207.0,118.0],[206.9,116.5],[206.7,115.0],[206.4,113.6],[206.0,112.2],[205.4,110.8],[204.7,109.5],[203.9,108.2],[203.0,107.1],[202.0,106.0],[200.9,105.0],[199.8,104.1],[198.5,103.3],[197.2,102.6],[195.8,102.0],[194.4,101.6],[193.0,101.3],[191.5,101.1],[190.0,101.0],[188.5,101.1],[187.0,101.3],[185.6,101.6],[184.2,102.0],[182.8,102.6],[181.5,103.3],[180.2,104.1],[179.1,105.0],[178.0,106.0],[177.0,107.1],[176.1,108.2],[175.3,109.5],[174.6,110.8],[174.0,112.2],[173.6,113.6],[173.3,115.0],[173.1,116.5],[173.0,118.0],[173.1,119.5],[173.3,121.0],[173.6,122.4],[174.0,123.8],[174.6,125.2],[175.3,126.5],[176.1,127.8],[177.0,128.9],[178.0,130.0],[179.1,131.0],[180.2,131.9],[181.5,132.7],[182.8,133.4],[184.2,134.0],[185.6,134.4],[187.0,134.7],[188.5,134.9],[190.0,135.0],[191.5,134.9],[193.0,134.7],[194.4,134.4],[195.8,134.0],[197.2,133.4],[198.5,132.7],[199.8,131.9],[200.9,131.0],[202.0,130.0],[203.0,128.9],[203.9,127.8],[204.7,126.5],[205.4,125.2],[206.0,123.8],[206.4,122.4],[206.7,121.0],[206.9,119.5],[207.0,118.0]],"close":true,"c":"ax","w":2.2,"parte":"n"},{"t":"text","p":[190,123.5],"s":"5","c":"ax","size":16,"parte":"n"},{"t":"poly","pts":[[238,104],[402,104],[402,140],[238,140]],"close":true,"c":"force","w":2.6,"parte":"r"},{"t":"text","p":[226,64],"s":"1","c":"muted","size":14},{"t":"text","p":[256,33],"s":"1","c":"muted","size":14},{"t":"text","p":[256,64],"s":"0","c":"muted","size":17},{"t":"text","p":[288,64],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[320,64],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[352,64],"s":"0","c":"muted","size":17},{"t":"text","p":[384,64],"s":"0","c":"muted","size":17},{"t":"text","p":[226,96],"s":"2","c":"muted","size":14},{"t":"text","p":[288,33],"s":"2","c":"muted","size":14},{"t":"text","p":[256,96],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[288,96],"s":"0","c":"muted","size":17},{"t":"text","p":[320,96],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[352,96],"s":"0","c":"muted","size":17},{"t":"text","p":[384,96],"s":"0","c":"muted","size":17},{"t":"text","p":[226,128],"s":"3","c":"muted","size":14},{"t":"text","p":[320,33],"s":"3","c":"muted","size":14},{"t":"text","p":[256,128],"s":"1","c":"force","size":17,"parte":"r"},{"t":"text","p":[288,128],"s":"1","c":"force","size":17,"parte":"r"},{"t":"text","p":[320,128],"s":"0","c":"muted","size":17},{"t":"text","p":[352,128],"s":"1","c":"force","size":17,"parte":"r"},{"t":"text","p":[384,128],"s":"0","c":"muted","size":17},{"t":"text","p":[226,160],"s":"4","c":"muted","size":14},{"t":"text","p":[352,33],"s":"4","c":"muted","size":14},{"t":"text","p":[256,160],"s":"0","c":"muted","size":17},{"t":"text","p":[288,160],"s":"0","c":"muted","size":17},{"t":"text","p":[320,160],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[352,160],"s":"0","c":"muted","size":17},{"t":"text","p":[384,160],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[226,192],"s":"5","c":"muted","size":14},{"t":"text","p":[384,33],"s":"5","c":"muted","size":14},{"t":"text","p":[256,192],"s":"0","c":"muted","size":17},{"t":"text","p":[288,192],"s":"0","c":"muted","size":17},{"t":"text","p":[320,192],"s":"0","c":"muted","size":17},{"t":"text","p":[352,192],"s":"1","c":"force2","size":17,"parte":"s"},{"t":"text","p":[384,192],"s":"0","c":"muted","size":17},{"t":"text","p":[320.0,232],"s":"1 + 1 + 0 + 1 + 0 = 3","c":"force","size":15,"parte":"r"}]}
---
$$\parte{r}{\sum_{j}a_{3j}=\deg(3)=3}\qquad\parte{s}{a_{ij}=a_{ji}}$$

[r] $\deg(3)=3$ : la riga $3$ elenca i vicini del nodo $3$, e la sua somma ne è il grado
[s] $a_{ij}=a_{ji}$ : ogni arco compare due volte, ai lati della diagonale: la tabella è simmetrica
[n] $1,\dots,5$ : i nodi, nell'ordine scelto per righe e colonne
:::

::: legge Potenze della matrice di adiacenza
La casella $(i,j)$ di $A^k$ è il numero di passeggiate di lunghezza $k$ da $i$ a $j$.
:::

È una legge sorprendente: il prodotto di matrici, nato per comporre trasformazioni, conta strade. Il motivo è nella formula $(A^2)_{ij}=\sum_\ell a_{i\ell}a_{\ell j}$, che somma $1$ per ogni tappa intermedia $\ell$ vicina a tutti e due.

::: definizione Albero
Un **albero** è un grafo connesso senza cicli. I nodi di grado $1$ si chiamano **foglie**.
:::

::: legge Caratterizzazioni degli alberi
Per un grafo con $n$ nodi le frasi seguenti sono equivalenti.

- È connesso e senza cicli.
- È connesso e ha $n-1$ archi.
- È senza cicli e ha $n-1$ archi.
- Fra due nodi qualsiasi esiste un cammino, e uno solo.
:::

Dentro ogni grafo connesso si trova un albero che ne tocca tutti i nodi: si toglie un arco da un ciclo, poi da un altro, finché i cicli finiscono. Si chiama **albero di copertura**, ed è lo scheletro della rete.

::: approfondimento Grafi planari e formula di Eulero
Un grafo è **planare** se si può disegnare senza che gli archi si taglino. Il disegno divide il foglio in $f$ regioni, contando anche quella esterna. Eulero trovò che per un grafo connesso vale sempre $n-m+f=2$. Con gli alberi si vede perché. Un albero ha $m=n-1$ e una sola regione: $n-(n-1)+1=2$. Ogni arco aggiunto chiude un ciclo e taglia una regione in due: $m$ e $f$ crescono insieme, e il totale resta $2$. Vale anche per i solidi, dove un cubo ha $8-12+6=2$. La formula ha una conseguenza pratica: un circuito stampato su un solo strato può realizzare soltanto grafi planari, e con $n\ge3$ nodi quelli hanno al massimo $3n-6$ archi. Cinque componenti tutti collegati fra loro ne chiedono $10$, uno più dei $9$ permessi: serve un secondo strato.
:::

## Le dimostrazioni {#dimostrazione}

**Archi e gruppi.** Si parta da $n$ nodi senza archi e si aggiungano gli archi uno per volta. Se i due estremi stanno in componenti diverse, l'arco le fonde e le componenti calano di uno. Se stanno nella stessa, erano già uniti da un cammino, che con il nuovo arco forma un ciclo, e le componenti restano quante erano. Dunque un grafo con $c$ componenti ha $m\ge n-c$ archi, con l'uguaglianza esattamente quando i cicli mancano. $\square$

**Le equivalenze.** Dal conto precedente, due qualsiasi fra «connesso», «senza cicli» e «$m=n-1$» danno il terzo: è l'uguaglianza $m=n-c$ con $c=1$. Resta il cammino unico. Se fra due nodi ci fossero due cammini diversi, seguendo l'uno all'andata e l'altro al ritorno, dal punto in cui si separano a quello in cui si ritrovano, si chiuderebbe un ciclo. Viceversa un ciclo offre due strade fra due suoi nodi. $\square$

**Le passeggiate.** Per induzione su $k$. Per $k=1$ è la definizione di $A$. Una passeggiata di $k+1$ passi da $i$ a $j$ è una di $k$ passi fino a un nodo $\ell$, seguita da un arco da $\ell$ a $j$: in tutto $\sum_\ell(A^k)_{i\ell}\,a_{\ell j}=(A^{k+1})_{ij}$. $\square$

**Bipartiti e cicli dispari.** Un grafo è bipartito se e solo se tutti i suoi cicli hanno lunghezza pari. In un grafo bipartito ogni passo cambia squadra, e per tornare alla propria servono passi in numero pari. Viceversa, in ogni componente si fissa un nodo e si mettono in una squadra i nodi a distanza pari, nell'altra quelli a distanza dispari. Un arco fra due nodi della stessa squadra chiuderebbe, insieme ai due cammini più corti, un giro di lunghezza dispari, che contiene un ciclo dispari. $\square$

## Esempi svolti {#esempi}

::: esempio Passeggiate dalla matrice di adiacenza
Il grafo della lettura ha gli archi $12,13,23,34,45$. Quante passeggiate di due passi partono da $3$ e tornano in $3$? Quanti triangoli contiene?

**Andata e ritorno.** $(A^2)_{33}=1+1+0+1+0=3$. Sono $3\,1\,3$, $3\,2\,3$, $3\,4\,3$: sulla diagonale di $A^2$ si leggono i gradi.

**Tre passi.** La diagonale di $A^3$ è $2,2,2,0,0$. I giri di tre passi sono $6$.

**I triangoli.** Ogni triangolo si percorre partendo da tre nodi e in due versi, quindi conta sei volte: ce n'è $1$. Nelle reti sociali lo stesso conto misura quanto gli amici sono amici fra loro.
:::

::: esempio Struttura ad albero degli alcani
Negli alcani gli atomi formano un albero. Ogni carbonio ha quattro legami, ogni idrogeno uno. Quanti idrogeni ci sono con $c$ atomi di carbonio?

**I nodi e gli archi.** I nodi sono $c+h$. In un albero gli archi sono $c+h-1$.

**I gradi.** La loro somma è $4c+h$, e vale il doppio degli archi: $4c+h=2(c+h-1)$.

**Il risultato.** $h=2c+2$. Metano $\mathrm{CH_4}$, etano $\mathrm{C_2H_6}$, propano $\mathrm{C_3H_8}$. La formula vale per ogni forma ramificata, perché usa soltanto il fatto che la molecola è un albero. Con un anello, come nel cicloesano, gli archi sono uno in più e gli idrogeni due in meno.
:::

Il programma conta le componenti mentre arrivano gli archi, legge le potenze della matrice, e per pochi nodi elenca tutti gli alberi possibili.

```python Componenti, passeggiate, alberi
from itertools import combinations

def componenti(n, archi):
    gruppo = list(range(n))
    for a, b in archi:
        via, resta = gruppo[a], gruppo[b]
        gruppo = [resta if g == via else g for g in gruppo]
    return len(set(gruppo))

archi = [(0, 1), (0, 2), (1, 2), (2, 3), (3, 4)]
print("componenti:", [componenti(5, archi[:k]) for k in range(6)])

def per(A, B):
    return [[sum(x * y for x, y in zip(riga, col)) for col in zip(*B)] for riga in A]

A = [[int((i, j) in archi or (j, i) in archi) for j in range(5)] for i in range(5)]
A2 = per(A, A)
A3 = per(A2, A)
print("gradi:", [A2[i][i] for i in range(5)])
print("triangoli:", sum(A3[i][i] for i in range(5)) // 6)

for n in range(2, 7):
    tutti = list(combinations(range(n), 2))
    alberi = sum(componenti(n, s) == 1 for s in combinations(tutti, n - 1))
    print(n, alberi, n ** (n - 2))
>>> uscita
componenti: [5, 4, 3, 3, 2, 1]
gradi: [2, 2, 3, 2, 1]
triangoli: 1
2 1 1
3 3 3
4 16 16
5 125 125
6 1296 1296
```

Le componenti scendono da cinque a tre, poi il terzo arco chiude il triangolo e il numero resta fermo. Le ultime righe confermano una formula di Arthur Cayley: con $n$ nodi numerati gli alberi sono $n^{n-2}$. Per venti paesi fa $20^{18}$, circa $2{,}6\cdot10^{23}$.

## Gli errori tipici {#errori}

::: errore Albero dedotto dal numero di archi
Un triangolo e un nodo isolato hanno $n=4$, $m=3=n-1$. Il conto torna, eppure c'è un ciclo e un nodo è tagliato fuori. Oltre al numero serve una delle altre due proprietà.
:::

::: errore Passeggiate contate come cammini
$A^k$ conta anche chi torna sui propri passi. Nel grafo dell'esempio $(A^3)_{34}=4$, eppure di cammini da $3$ a $4$ ce n'è uno solo. Contare i cammini senza ripetizioni è molto più difficile, e nessuna potenza di matrice lo fa.
:::

::: errore Efficienza confusa con robustezza
In un albero ogni guasto isola qualcuno. Le reti elettriche e i collegamenti in rete tengono apposta alcuni archi in più: i cicli sono la strada di riserva.
:::

## Esercizi {#esercizi}

::: esercizio Grafo da una matrice di adiacenza [base]
Una matrice di adiacenza ha le righe $0\,1\,0\,1$, $\;1\,0\,1\,0$, $\;0\,1\,0\,1$, $\;1\,0\,1\,0$. Trova i gradi, il numero di archi e il disegno. È un albero? È bipartito?
>>> soluzione
**I numeri.** Ogni riga somma $2$: gradi $2,2,2,2$ e $\tfrac82=4$ archi.
---
**Il disegno.** $12,14,23,34$: un quadrato.
---
**Le risposte.** Ha un ciclo e $4>3$ archi: manca la condizione di albero. Il ciclo è pari: le squadre sono $\{1,3\}$ e $\{2,4\}$.
:::

::: esercizio Foreste e componenti connesse [base]
Una rete di $30$ computer è formata da $4$ parti separate, tutte senza cicli. Quanti cavi ha? Quanti ne mancano, al minimo, per collegare tutto? Quanti cavi in più si potrebbero aggiungere dopo, al massimo?
>>> soluzione
**I cavi.** $m=n-c=26$.
---
**Per collegare.** Ogni cavo toglie al più una componente: ne servono $3$.
---
**Il massimo.** Il grafo completo ha $\binom{30}2=435$ archi. Dopo averne messi $29$, ne restano $406$.
:::

::: esercizio Numero di foglie di un albero [medio]
Un albero ha tre nodi di grado $4$, due di grado $2$, e tutti gli altri sono foglie. Quante foglie ha? Dimostra poi che ogni albero con almeno due nodi ha almeno due foglie.
>>> soluzione
**Il conto.** Con $\ell$ foglie i nodi sono $5+\ell$. La somma dei gradi è $12+4+\ell=2(5+\ell-1)$, quindi $16+\ell=8+2\ell$ e $\ell=8$.
---
**In generale.** La somma dei gradi è $2n-2$. Se al più un nodo avesse grado $1$, gli altri ne avrebbero almeno $2$ e la somma sarebbe almeno $2(n-1)+1=2n-1$. Troppo. $\square$
:::

::: esercizio Mosse del cavallo e grafi bipartiti [medio]
Il cavallo si muove di due caselle in una direzione e di una nell'altra. Può visitare tutte le caselle di una scacchiera $5\times5$, ciascuna una volta, e con l'ultima mossa tornare a quella di partenza?
>>> soluzione
**Il grafo.** I nodi sono le $25$ caselle, gli archi le mosse. Ogni mossa cambia colore: il grafo è bipartito, con caselle bianche e nere.
---
**Il giro.** Sarebbe un ciclo di lunghezza $25$, dispari. In un grafo bipartito è impossibile. $\square$
---
**Che cosa resta possibile.** Un giro aperto, che finisce altrove: su $5\times5$ esiste, partendo da una casella del colore più numeroso.
:::

::: esercizio Non planarità di $K_{3,3}$ [avanzato]
Tre case vanno collegate ciascuna ad acqua, luce e gas, senza che i tubi si incrocino. Dimostra che sul piano è impossibile, usando $n-m+f=2$.
>>> soluzione
**I numeri.** $n=6$, $m=9$. Se il disegno esistesse, avrebbe $f=2-6+9=5$ regioni.
---
**I bordi.** Il grafo è bipartito, case da una parte e servizi dall'altra: i cicli hanno almeno $4$ archi, e così il bordo di ogni regione.
---
**Contare due volte.** Ogni arco sta sul bordo di al più due regioni: $4f\le2m$, cioè $20\le18$. Assurdo. $\square$
---
**Un'uscita.** Su una ciambella la formula diventa $n-m+f=0$, e il disegno riesce. Su un circuito si passa sull'altro lato.
:::

## Hai capito? {#domande}

::: domanda Aggiunta di un arco a un albero
A un albero si aggiunge un arco fra due nodi già presenti. Quanti cicli compaiono?
( ) Nessuno, se i nodi sono lontani. | Fra due nodi di un albero un cammino c'è sempre, vicini o lontani che siano.
(x) Uno solo. | Il cammino fra i due nodi era unico, e l'arco nuovo lo chiude.
( ) Dipende dal grado dei due nodi. | Il grado è irrilevante: conta quanti cammini li univano.
:::

::: domanda Interpretazione di un elemento di $A^2$
In una rete di amicizie $(A^2)_{ij}=4$ con $i\neq j$. Che cosa significa?
(x) $i$ e $j$ hanno quattro amici in comune. | Ogni passeggiata di due passi passa per un amico di entrambi.
( ) $i$ e $j$ sono amici da quattro anni. | La matrice conosce soltanto chi è vicino a chi.
( ) La distanza fra $i$ e $j$ è quattro. | La distanza è al più due, perché due passi bastano.
:::

::: domanda Condizioni che caratterizzano un albero
Un grafo ha $50$ nodi e $49$ archi. Che cosa si può concludere?
( ) È un albero. | Potrebbe avere un ciclo da una parte e un nodo isolato dall'altra.
( ) È connesso. | Vale soltanto se si sa che i cicli mancano.
(x) È connesso esattamente quando è privo di cicli. | Con $m=n-1$ le due proprietà vanno insieme.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Matrice di adiacenza: le righe danno i gradi, le potenze contano passeggiate.
- Ogni arco nuovo toglie una componente oppure chiude un ciclo.
- Albero: connesso, senza cicli, $n-1$ archi, un solo cammino fra due nodi.
- Bipartito equivale a «nessun ciclo dispari».
:::

**Prima di questa lezione**: [Grafi e cammini euleriani](unit:grafi-e-alberi-1), [Prodotto, inversa, determinante](unit:matrici-e-determinanti-2).

**Dopo questa lezione**: [Visite, alberi di copertura, colorazioni](unit:grafi-e-alberi-3).

**Per approfondire**: R. Diestel, *Graph Theory*, il capitolo 1; M. Aigner e G. Ziegler, *Proofs from THE BOOK*, le quattro dimostrazioni della formula di Cayley.
