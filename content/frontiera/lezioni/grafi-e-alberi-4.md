---
unit: grafi-e-alberi-4
titolo: Mappe, reti, pagine
sottotitolo: La strada più veloce, i collegamenti da cui dipende tutto, e come si misura l'importanza di una pagina
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Tre strade o cinque
Il navigatore deve portarti da $A$ a $H$. C'è un percorso di tre strade che richiede $25$ minuti, e uno di cinque che ne richiede $23$. Quale propone? E come fa a essere sicuro che fra tutti i percorsi della città non ce ne sia uno migliore?
:::

Contare le strade è inutile: conta la somma dei tempi. Provare tutti i percorsi è impossibile, perché in una città vera sono troppi. L'algoritmo che i navigatori usano da decenni, con molte astuzie sopra, sta in dieci righe e **dimostra** la propria risposta mentre la trova. Dopo le mappe guarderemo due reti di altro genere: quelle che devono resistere ai guasti e quella delle pagine del web.

## L'idea in parole {#idea}

::: idea Il più vicino è già sistemato
Si parte da $A$ e si guardano i nodi raggiungibili con una strada. Il più vicino fra questi ha già la sua distanza definitiva: per arrivarci da un'altra parte bisognerebbe prima passare da un nodo più lontano, e poi aggiungere altro tempo. Lo si fissa, si guarda se passando da lui conviene andare altrove, e si ripete.
:::

Immagina di versare acqua in $A$, con tubi lunghi quanto i tempi di percorrenza e acqua che avanza di un metro al minuto. I nodi si bagnano in ordine di distanza, e l'istante in cui un nodo si bagna è la sua distanza da $A$. L'algoritmo salta da un istante interessante al successivo.

L'analogia ha due limiti.

- L'acqua va dappertutto, anche lontano dalla meta. I navigatori veri aiutano la ricerca con una stima della distanza che manca, e trascurano le direzioni senza speranza.
- Un tubo ha una lunghezza positiva. Se un arco avesse un costo negativo, un guadagno, il ragionamento «chi è più vicino è sistemato» crollerebbe.

## L'esperimento guidato {#esperimento}

::: previsione Un semaforo su ogni strada
In città il percorso più veloce da $A$ a $H$ dura $23$ minuti. Si aggiunge un semaforo su **ogni** strada, e ogni strada richiede due minuti in più. Il percorso più veloce resta lo stesso?
( ) Sì, perché tutte le strade peggiorano allo stesso modo.
(x) Può cambiare.
( ) Sì, ma dura due minuti in più.
>>> esito
Il percorso di cinque strade perde dieci minuti e arriva a $33$, quello di tre ne perde sei e arriva a $31$. Aggiungere la stessa quantità a ogni arco punisce i percorsi con molti archi. Se invece ogni tempo **raddoppia**, tutte le somme raddoppiano e la classifica resta com'era.
:::

::: laboratorio grafi
{"vista":"cammino","da":"A","a":"H","nodi":{"A":[2,50],"B":[26,10],"C":[26,92],"D":[48,50],"E":[62,4],"F":[62,98],"G":[80,42],"H":[98,84]},"archi":[["A","B",7],["A","C",3],["B","C",9],["B","D",4],["C","D",6],["C","F",14],["B","E",9],["D","E",5],["D","G",11],["D","F",7],["E","G",3],["F","G",4],["F","H",8],["G","H",6]],"scelte":[{"nome":"Un giorno normale","da":"A","archi":[["A","B",7],["A","C",3],["B","C",9],["B","D",4],["C","D",6],["C","F",14],["B","E",9],["D","E",5],["D","G",11],["D","F",7],["E","G",3],["F","G",4],["F","H",8],["G","H",6]]},{"nome":"Strada chiusa","da":"A","archi":[["A","B",7],["A","C",3],["B","C",9],["B","D",4],["C","D",6],["C","F",14],["B","E",9],["D","E",5],["D","G",11],["D","F",7],["F","G",4],["F","H",8],["G","H",6]]},{"nome":"Con i semafori","da":"A","archi":[["A","B",9],["A","C",5],["B","C",11],["B","D",6],["C","D",8],["C","F",16],["B","E",11],["D","E",7],["D","G",13],["D","F",9],["E","G",5],["F","G",6],["F","H",10],["G","H",8]]}]}
---
Il numero accanto a ogni nodo è il miglior tempo trovato finora. Vai avanti e segui $F$ e $G$: quante volte cambia il loro numero, e quando smette di cambiare? Poi prova con la strada $EG$ chiusa e con i semafori. Tocca un altro nodo per partire da lì.
:::

Il numero di $F$ scende da $17$ a $16$, quello di $G$ da $20$ a $17$. Una volta che un nodo è fissato, il suo numero resta fermo per sempre. Con la strada chiusa si passa da $F$ e si perde un solo minuto: la rete aveva una riserva quasi altrettanto buona.

## Il formalismo {#formalismo}

**Mappe.** In un grafo pesato la lunghezza di un cammino è la somma dei pesi dei suoi archi, e la distanza $\delta(s,v)$ è la più piccola lunghezza possibile. L'**algoritmo di Dijkstra** tiene per ogni nodo un numero provvisorio $d(v)$.

1. $d(s)=0$ e $d(v)=\infty$ per gli altri. Nessun nodo è fissato.
2. Fra i nodi aperti si sceglie quello con $d$ più piccolo e lo si fissa.
3. Per ogni suo vicino $w$: se $d(v)+p(vw)<d(w)$, si aggiorna $d(w)$ e si annota di arrivare da $v$.
4. Si ripete finché restano nodi raggiungibili da fissare.

::: legge Correttezza dell'algoritmo di Dijkstra
Se tutti i pesi sono $\ge0$, nel momento in cui un nodo viene fissato vale $d(v)=\delta(s,v)$. Con una struttura adatta a trovare il minimo, il lavoro è dell'ordine di $(n+m)\log n$.
:::

**Reti che resistono.** Un arco è **critico** se togliendolo il grafo si spezza. Un nodo è critico se il grafo si spezza togliendo lui e i suoi archi. Gli archi critici sono esattamente quelli che stanno fuori da ogni ciclo, perché su un ciclo il resto del giro fa da deviazione. In un albero tutti gli archi sono critici, in un anello nessuno. Per questo le reti di calcolatori e quelle elettriche si progettano ad anelli, pagando qualche collegamento in più.

**Pagine.** Il web è un grafo orientato: le pagine sono nodi, i rimandi frecce. Contare i rimandi ricevuti misura male l'importanza, perché chiunque può crearne mille da pagine inutili. Larry Page e Sergey Brin, nel 1998, proposero di pesarli: un rimando vale quanto è importante chi lo fa, diviso per quanti ne fa.

::: definizione PageRank
In una rete di $n$ pagine, ciascuna con almeno un rimando, l'importanza $r_v$ soddisfa

$$r_v=\frac{1-d}n+d\sum_{u\to v}\frac{r_u}{\ell_u},$$

dove $\ell_u$ è il numero di rimandi che partono da $u$, e $d$ è un numero fra $0$ e $1$, di solito $0{,}85$. La somma di tutte le importanze è $1$.
:::

::: lettura Quattro pagine e i loro rimandi
{"w":420,"h":244,"items":[{"t":"arrow","p":[108.8,102.9,182.3,60.1],"c":"force2","w":2.8,"parte":"u"},{"t":"text","p":[138,68],"s":"½","c":"force2","size":16,"parte":"u"},{"t":"arrow","p":[114.0,113.0,302.0,113.0],"c":"force2","w":2.8,"parte":"u"},{"t":"text","p":[208,100],"s":"½","c":"force2","size":16,"parte":"u"},{"t":"arrow","p":[234.2,58.1,307.7,100.9],"c":"force2","w":2.8,"parte":"u"},{"t":"text","p":[279,66],"s":"1","c":"force2","size":16,"parte":"u"},{"t":"arrow","p":[311.6,141.8,237.3,187.3],"c":"force2","w":2.8,"parte":"u"},{"t":"text","p":[282,187],"s":"½","c":"force2","size":16,"parte":"u"},{"t":"arrow","p":[306.0,131.0,118.0,131.0],"c":"force","w":2.8,"parte":"i"},{"t":"text","p":[212,153],"s":"½","c":"force","size":16,"parte":"i"},{"t":"arrow","p":[186.1,189.4,111.8,143.9],"c":"force","w":2.8,"parte":"i"},{"t":"text","p":[141,189],"s":"1","c":"force","size":16,"parte":"i"},{"t":"circle","p":[76,122,38],"c":"body","parte":"c"},{"t":"poly","pts":[[114.0,122.0],[113.9,118.7],[113.4,115.4],[112.7,112.2],[111.7,109.0],[110.4,105.9],[108.9,103.0],[107.1,100.2],[105.1,97.6],[102.9,95.1],[100.4,92.9],[97.8,90.9],[95.0,89.1],[92.1,87.6],[89.0,86.3],[85.8,85.3],[82.6,84.6],[79.3,84.1],[76.0,84.0],[72.7,84.1],[69.4,84.6],[66.2,85.3],[63.0,86.3],[59.9,87.6],[57.0,89.1],[54.2,90.9],[51.6,92.9],[49.1,95.1],[46.9,97.6],[44.9,100.2],[43.1,103.0],[41.6,105.9],[40.3,109.0],[39.3,112.2],[38.6,115.4],[38.1,118.7],[38.0,122.0],[38.1,125.3],[38.6,128.6],[39.3,131.8],[40.3,135.0],[41.6,138.1],[43.1,141.0],[44.9,143.8],[46.9,146.4],[49.1,148.9],[51.6,151.1],[54.2,153.1],[57.0,154.9],[59.9,156.4],[63.0,157.7],[66.2,158.7],[69.4,159.4],[72.7,159.9],[76.0,160.0],[79.3,159.9],[82.6,159.4],[85.8,158.7],[89.0,157.7],[92.1,156.4],[95.0,154.9],[97.8,153.1],[100.4,151.1],[102.9,148.9],[105.1,146.4],[107.1,143.8],[108.9,141.0],[110.4,138.1],[111.7,135.0],[112.7,131.8],[113.4,128.6],[113.9,125.3],[114.0,122.0]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[76,120],"s":"A","c":"force3","size":18,"parte":"c"},{"t":"text","p":[76,138],"s":"32%","c":"force3","size":14,"parte":"c"},{"t":"circle","p":[210,44,28],"c":"body"},{"t":"poly","pts":[[238.0,44.0],[237.9,41.6],[237.6,39.1],[237.0,36.8],[236.3,34.4],[235.4,32.2],[234.2,30.0],[232.9,27.9],[231.4,26.0],[229.8,24.2],[228.0,22.6],[226.1,21.1],[224.0,19.8],[221.8,18.6],[219.6,17.7],[217.2,17.0],[214.9,16.4],[212.4,16.1],[210.0,16.0],[207.6,16.1],[205.1,16.4],[202.8,17.0],[200.4,17.7],[198.2,18.6],[196.0,19.8],[193.9,21.1],[192.0,22.6],[190.2,24.2],[188.6,26.0],[187.1,27.9],[185.8,30.0],[184.6,32.2],[183.7,34.4],[183.0,36.8],[182.4,39.1],[182.1,41.6],[182.0,44.0],[182.1,46.4],[182.4,48.9],[183.0,51.2],[183.7,53.6],[184.6,55.8],[185.8,58.0],[187.1,60.1],[188.6,62.0],[190.2,63.8],[192.0,65.4],[193.9,66.9],[196.0,68.2],[198.2,69.4],[200.4,70.3],[202.8,71.0],[205.1,71.6],[207.6,71.9],[210.0,72.0],[212.4,71.9],[214.9,71.6],[217.2,71.0],[219.6,70.3],[221.8,69.4],[224.0,68.2],[226.1,66.9],[228.0,65.4],[229.8,63.8],[231.4,62.0],[232.9,60.1],[234.2,58.0],[235.4,55.8],[236.3,53.6],[237.0,51.2],[237.6,48.9],[237.9,46.4],[238.0,44.0]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[210,42],"s":"B","c":"ax","size":18},{"t":"text","p":[210,60],"s":"18%","c":"ax","size":14},{"t":"circle","p":[344,122,38],"c":"body"},{"t":"poly","pts":[[382.0,122.0],[381.9,118.7],[381.4,115.4],[380.7,112.2],[379.7,109.0],[378.4,105.9],[376.9,103.0],[375.1,100.2],[373.1,97.6],[370.9,95.1],[368.4,92.9],[365.8,90.9],[363.0,89.1],[360.1,87.6],[357.0,86.3],[353.8,85.3],[350.6,84.6],[347.3,84.1],[344.0,84.0],[340.7,84.1],[337.4,84.6],[334.2,85.3],[331.0,86.3],[327.9,87.6],[325.0,89.1],[322.2,90.9],[319.6,92.9],[317.1,95.1],[314.9,97.6],[312.9,100.2],[311.1,103.0],[309.6,105.9],[308.3,109.0],[307.3,112.2],[306.6,115.4],[306.1,118.7],[306.0,122.0],[306.1,125.3],[306.6,128.6],[307.3,131.8],[308.3,135.0],[309.6,138.1],[311.1,141.0],[312.9,143.8],[314.9,146.4],[317.1,148.9],[319.6,151.1],[322.2,153.1],[325.0,154.9],[327.9,156.4],[331.0,157.7],[334.2,158.7],[337.4,159.4],[340.7,159.9],[344.0,160.0],[347.3,159.9],[350.6,159.4],[353.8,158.7],[357.0,157.7],[360.1,156.4],[363.0,154.9],[365.8,153.1],[368.4,151.1],[370.9,148.9],[373.1,146.4],[375.1,143.8],[376.9,141.0],[378.4,138.1],[379.7,135.0],[380.7,131.8],[381.4,128.6],[381.9,125.3],[382.0,122.0]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[344,120],"s":"C","c":"ax","size":18},{"t":"text","p":[344,138],"s":"32%","c":"ax","size":14},{"t":"circle","p":[210,204,28],"c":"body"},{"t":"poly","pts":[[238.0,204.0],[237.9,201.6],[237.6,199.1],[237.0,196.8],[236.3,194.4],[235.4,192.2],[234.2,190.0],[232.9,187.9],[231.4,186.0],[229.8,184.2],[228.0,182.6],[226.1,181.1],[224.0,179.8],[221.8,178.6],[219.6,177.7],[217.2,177.0],[214.9,176.4],[212.4,176.1],[210.0,176.0],[207.6,176.1],[205.1,176.4],[202.8,177.0],[200.4,177.7],[198.2,178.6],[196.0,179.8],[193.9,181.1],[192.0,182.6],[190.2,184.2],[188.6,186.0],[187.1,187.9],[185.8,190.0],[184.6,192.2],[183.7,194.4],[183.0,196.8],[182.4,199.1],[182.1,201.6],[182.0,204.0],[182.1,206.4],[182.4,208.9],[183.0,211.2],[183.7,213.6],[184.6,215.8],[185.8,218.0],[187.1,220.1],[188.6,222.0],[190.2,223.8],[192.0,225.4],[193.9,226.9],[196.0,228.2],[198.2,229.4],[200.4,230.3],[202.8,231.0],[205.1,231.6],[207.6,231.9],[210.0,232.0],[212.4,231.9],[214.9,231.6],[217.2,231.0],[219.6,230.3],[221.8,229.4],[224.0,228.2],[226.1,226.9],[228.0,225.4],[229.8,223.8],[231.4,222.0],[232.9,220.1],[234.2,218.0],[235.4,215.8],[236.3,213.6],[237.0,211.2],[237.6,208.9],[237.9,206.4],[238.0,204.0]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[210,202],"s":"D","c":"ax","size":18},{"t":"text","p":[210,220],"s":"18%","c":"ax","size":14}]}
---
$$\parte{c}{r_A}=\frac{1-d}4+d\left(\parte{i}{\frac{r_C}2+r_D}\right)$$

[c] $r_A$ : l'importanza di $A$, circa il $32\%$
[i] $\tfrac{r_C}2+r_D$ : ciò che riceve: $C$ divide la propria fra due rimandi, $D$ la dà tutta
[u] $\tfrac12,1$ : le quote degli altri rimandi: quelle in uscita da una pagina sommano sempre a $1$
:::

Dietro la formula c'è un navigatore distratto. Da ogni pagina, con probabilità $d$ segue un rimando a caso; con probabilità $1-d$ si stanca e salta su una pagina qualsiasi. Dopo molto tempo, $r_v$ è la probabilità di trovarlo su $v$. Con le matrici la definizione dice che $\vect r$ è un autovettore: la stessa idea delle vibrazioni e delle popolazioni, applicata a miliardi di pagine.

::: approfondimento Piccoli mondi
Negli anni Sessanta lo psicologo Stanley Milgram affidò alcune lettere a persone scelte nel Midwest, con la regola di passarle soltanto a conoscenti, fino a un agente di cambio di Boston. Arrivarono meno di un terzo delle lettere, con cinque o sei passaggi in media: di lì vengono i «sei gradi di separazione». Nel 2011 uno studio su $721$ milioni di utenti di una rete sociale trovò una distanza media di $4{,}74$. Il conto grossolano è incoraggiante: con cento conoscenti a testa, in cinque passaggi si raggiungono $100^5=10^{10}$ persone. In realtà i conoscenti di una persona si conoscono fra loro, e i passaggi si sprecano. Duncan Watts e Steven Strogatz mostrarono nel 1998 che bastano pochissimi legami lontani, aggiunti a una rete tutta locale, per far crollare le distanze. La stessa struttura rende veloci le notizie e le epidemie.
:::

## Le dimostrazioni {#dimostrazione}

**Dijkstra.** Il numero $d(v)$ è sempre la lunghezza di un cammino vero, quindi $d(v)\ge\delta(s,v)$. Si mostra per induzione che per ogni nodo fissato vale l'uguaglianza. Sia $v$ il prossimo da fissare, e si consideri un cammino qualunque da $s$ a $v$. Parte da un nodo fissato e finisce in uno aperto: sia $xy$ il primo arco che esce dai fissati. Per ipotesi $d(x)=\delta(s,x)$, e quando $x$ è stato fissato si è aggiornato $y$, quindi $d(y)$ è al più la lunghezza del cammino fino a $y$. Il resto del cammino ha lunghezza $\ge0$, e $v$ è stato scelto perché ha il $d$ più piccolo. Il cammino intero è lungo almeno $d(y)\ge d(v)$. Nessun cammino batte $d(v)$. $\square$

**PageRank esiste ed è unico.** Sia $F(\vect r)$ il secondo membro della definizione, e si misuri la distanza fra due vettori con $\|\vect r-\vect q\|=\sum_v|r_v-q_v|$. Ogni pagina ridistribuisce la propria differenza senza aumentarla, quindi $\|F(\vect r)-F(\vect q)\|\le d\,\|\vect r-\vect q\|$. Se le soluzioni fossero due, la loro distanza $D$ soddisferebbe $D\le dD$ con $d<1$, cioè $D=0$. Partendo da un vettore qualsiasi con somma $1$ e applicando $F$ più volte, due iterazioni successive distano sempre meno, come i termini di una serie geometrica di ragione $d$: la successione converge a una soluzione, e dopo $k$ giri l'errore è al più $2d^k$. $\square$

## Esempi svolti {#esempi}

::: esempio La tabella del navigatore
Città del laboratorio, da $A$ a $H$. Ogni riga fissa un nodo; si scrivono soltanto i numeri che cambiano.

| Fissato | Aggiornamenti | Aperti dopo |
| --- | --- | --- |
| $A\;0$ | $B\,7$, $C\,3$ | $C\,3$, $B\,7$ |
| $C\;3$ | $D\,9$, $F\,17$ | $B\,7$, $D\,9$, $F\,17$ |
| $B\;7$ | $E\,16$ | $D\,9$, $E\,16$, $F\,17$ |
| $D\;9$ | $E\,14$, $F\,16$, $G\,20$ | $E\,14$, $F\,16$, $G\,20$ |
| $E\;14$ | $G\,17$ | $F\,16$, $G\,17$ |
| $F\;16$ | $H\,24$ | $G\,17$, $H\,24$ |
| $G\;17$ | $H\,23$ | $H\,23$ |

**Il percorso.** Si risale da $H$: è arrivato da $G$, che è arrivato da $E$, poi $D$, $C$, $A$. Cinque strade, $3+6+5+3+6=23$.

**Il regalo.** La stessa tabella contiene i percorsi migliori da $A$ verso tutti gli altri nodi.
:::

::: esempio Dove si spezza la rete
Sei uffici: $1,2,3$ collegati ad anello, $4,5,6$ collegati ad anello, e un solo cavo fra $3$ e $4$.

**Gli archi critici.** Uno, $34$: è l'unico fuori dai cicli.

**I nodi critici.** $3$ e $4$: senza $3$ gli uffici $1$ e $2$ restano isolati dagli altri.

**Il rimedio.** Un cavo fra $1$ e $6$. Ora $34$ sta sul ciclo $1\,3\,4\,6$, e togliendo un nodo qualsiasi gli altri restano uniti. Un cavo fra $3$ e $5$ avrebbe salvato l'arco e lasciato critico il nodo $3$.
:::

::: esempio Importanza con carta e penna
Le quattro pagine della lettura, con $d=1$: $A$ rimanda a $B$ e $C$, $B$ a $C$, $C$ ad $A$ e $D$, $D$ ad $A$.

**Le equazioni.** $r_B=\tfrac{r_A}2$, $\;r_D=\tfrac{r_C}2$, $\;r_C=\tfrac{r_A}2+r_B=r_A$, $\;r_A=\tfrac{r_C}2+r_D=r_C$.

**La somma.** $r_A\left(1+\tfrac12+1+\tfrac12\right)=1$, quindi $r_A=r_C=\tfrac13$, $r_B=r_D=\tfrac16$.

**Con $d=0{,}85$.** $r_A=r_C=\tfrac{37}{114}\approx0{,}325$ e $r_B=r_D=\tfrac{10}{57}\approx0{,}175$: i salti a caso avvicinano un poco le pagine fra loro.
:::

Il programma cerca i percorsi nelle tre situazioni del laboratorio, poi fa girare il navigatore distratto finché i numeri si fermano.

```python Percorsi e importanza
import heapq

strade = {"AB": 7, "AC": 3, "BC": 9, "BD": 4, "CD": 6, "CF": 14, "BE": 9,
          "DE": 5, "DG": 11, "DF": 7, "EG": 3, "FG": 4, "FH": 8, "GH": 6}

def dijkstra(strade, da, a):
    aperti, fissati = [(0, da)], set()
    while aperti:
        d, via = heapq.heappop(aperti)
        v = via[-1]
        if v == a:
            return d, via
        if v in fissati:
            continue
        fissati.add(v)
        for s, minuti in strade.items():
            if v in s:
                heapq.heappush(aperti, (d + minuti, via + s.replace(v, "")))

print("normale", *dijkstra(strade, "A", "H"))
print("chiusa EG", *dijkstra({s: m for s, m in strade.items() if s != "EG"}, "A", "H"))
print("semafori", *dijkstra({s: m + 2 for s, m in strade.items()}, "A", "H"))

rimandi = {"A": "BC", "B": "C", "C": "AD", "D": "A"}
def importanza(d, soglia=1e-6):
    n, r, giri = len(rimandi), {v: float(v == "B") for v in rimandi}, 0
    while True:
        q = {v: (1 - d) / n + d * sum(r[u] / len(x) for u, x in rimandi.items() if v in x) for v in r}
        giri += 1
        if sum(abs(q[v] - r[v]) for v in r) < soglia:
            return giri, {v: round(x, 3) for v, x in q.items()}
        r = q
for d in (0.5, 0.85, 1):
    print(d, *importanza(d))
>>> uscita
normale 23 ACDEGH
chiusa EG 24 ACDFH
semafori 31 ACFH
0.5 16 {'A': 0.3, 'B': 0.2, 'C': 0.3, 'D': 0.2}
0.85 30 {'A': 0.325, 'B': 0.175, 'C': 0.325, 'D': 0.175}
1 45 {'A': 0.333, 'B': 0.167, 'C': 0.333, 'D': 0.167}
```

Il navigatore parte sempre da $B$, e la partenza sparisce dal risultato. Con $d$ più piccolo si dimentica prima, e le pagine si somigliano di più: $0{,}85$ è un compromesso fra velocità e capacità di distinguere.

## Gli errori tipici {#errori}

::: errore Usare Dijkstra con pesi negativi
Archi orientati $A\to B$ di costo $2$, $A\to C$ di costo $3$, $C\to B$ di costo $-2$. L'algoritmo fissa $B$ a $2$, mentre passando da $C$ costa $1$. Con guadagni lungo la strada servono altri metodi, come quello di Bellman e Ford, che ricontrolla tutti gli archi più volte.
:::

::: errore Confondere albero minimo e cammini minimi
L'albero di costo minimo rende minima la spesa totale della rete. Dentro quell'albero la strada fra due nodi può essere molto più lunga del necessario. Sono due domande, e due algoritmi.
:::

::: errore Credere che molti rimandi facciano una pagina importante
Un rimando da una pagina autorevole che ne fa pochi vale più di cento rimandi da pagine che nessuno visita. Il PageRank misura inoltre quanto una pagina è citata: se dica il vero è un'altra questione.
:::

## Esercizi {#esercizi}

::: esercizio Un navigatore a mano [base]
Strade: $AB\,4$, $AC\,1$, $CB\,2$, $BD\,5$, $CD\,8$. Trova con Dijkstra le distanze da $A$ e il percorso migliore fino a $D$. Quante volte cambia il numero di $B$?
>>> soluzione
**Si fissa $A$.** $B\,4$, $C\,1$.
---
**Si fissa $C$ a $1$.** $B$ scende a $3$, $D$ diventa $9$.
---
**Si fissa $B$ a $3$.** $D$ scende a $8$, e si fissa.
---
**Il percorso.** $A\,C\,B\,D$, lungo $8$. Il numero di $B$ passa da $\infty$ a $4$ a $3$: due cambiamenti.
:::

::: esercizio Il cavo indispensabile [base]
Una rete ha i cavi $AB,BC,CA,CD,DE,EF,FD$. Quali cavi sono critici, e quali nodi? Aggiungi un solo cavo in modo che nessun nodo sia più critico.
>>> soluzione
**I cavi.** Soltanto $CD$, fuori dai due triangoli.
---
**I nodi.** $C$ e $D$.
---
**Il cavo nuovo.** Uno fra $\{A,B\}$ e $\{E,F\}$, per esempio $BE$. Senza $C$ si passa da $BE$, e lo stesso senza $D$.
:::

::: esercizio Tre pagine [medio]
$A$ rimanda a $B$ e a $C$, $B$ rimanda a $C$, $C$ rimanda ad $A$. Calcola l'importanza con $d=1$. $B$ e $A$ ricevono un rimando ciascuna: perché $A$ è più importante?
>>> soluzione
**Le equazioni.** $r_B=\tfrac{r_A}2$, $r_C=\tfrac{r_A}2+r_B=r_A$, $r_A=r_C$.
---
**La somma.** $r_A+\tfrac{r_A}2+r_A=1$: $r_A=r_C=\tfrac25$, $r_B=\tfrac15$.
---
**Il motivo.** $A$ riceve tutta l'importanza di $C$, $B$ soltanto metà di quella di $A$.
:::

::: esercizio Il percorso più affidabile [medio]
Ogni collegamento funziona con una certa probabilità, indipendente dagli altri: $AB\;0{,}9$, $BD\;0{,}9$, $AC\;0{,}99$, $CD\;0{,}8$, $AD\;0{,}75$. Quale percorso da $A$ a $D$ ha la probabilità più alta? Come si può usare Dijkstra, che somma e cerca il minimo?
>>> soluzione
**A mano.** $ABD$: $0{,}81$. $ACD$: $0{,}792$. $AD$: $0{,}75$. Vince $ABD$.
---
**La traduzione.** Il logaritmo cambia i prodotti in somme. Si dà a ogni arco il peso $-\log p$.
---
**I pesi sono leciti.** Con $0<p\le1$ vale $-\log p\ge0$, e la somma più piccola corrisponde al prodotto più grande.
:::

::: esercizio Una fattoria di rimandi [avanzato]
In una rete di $n$ pagine qualcuno ne crea $k$ finte. Ognuna rimanda soltanto alla pagina $X$, e $X$ rimanda soltanto a loro. Nessun altro cita queste pagine. Calcola $r_X$ e confrontalo con l'importanza media $\tfrac1n$ quando $k=100$ e $d=0{,}85$. Come si difende un motore di ricerca?
>>> soluzione
**Una pagina finta.** Riceve da $X$ una parte su $k$: $f=\tfrac{1-d}n+\tfrac{d\,r_X}k$.
---
**La pagina $X$.** Riceve tutto da ognuna: $r_X=\tfrac{1-d}n+dkf=\tfrac{(1-d)(1+dk)}n+d^2r_X$.
---
**La soluzione.** $r_X=\dfrac{(1-d)(1+dk)}{n(1-d^2)}=\dfrac{1+dk}{n(1+d)}$.
---
**Il numero.** $\tfrac{1+85}{1{,}85}\approx46$ volte la media, senza che nessun estraneo l'abbia mai citata.
---
**La difesa.** I salti a caso si dirigono verso un elenco di pagine fidate anziché verso pagine qualsiasi: chi è lontano da quelle riceve quasi nulla. I motori di oggi usano poi centinaia di altri segnali.
:::

## Hai capito? {#domande}

::: domanda Quando basta l'ampiezza
In quale caso la visita in ampiezza e l'algoritmo di Dijkstra danno di sicuro le stesse distanze?
(x) Quando tutti gli archi pesano $1$. | La somma dei pesi coincide con il numero di archi.
( ) Quando il grafo è connesso. | Con pesi diversi le distanze cambiano anche in un grafo connesso.
( ) Quando i pesi sono tutti positivi. | È la condizione perché Dijkstra funzioni; l'ampiezza i pesi li ignora.
:::

::: domanda Un nodo fissato
In Dijkstra, perché il numero di un nodo fissato resta fermo?
( ) Perché tutti i suoi vicini sono già stati fissati. | Di solito alcuni sono ancora aperti.
( ) Perché l'algoritmo smette di guardarlo, anche se si potrebbe migliorare. | Migliorarlo è impossibile, e la dimostrazione lo garantisce.
(x) Perché ogni altra strada passa da un nodo aperto, che dista almeno altrettanto. | Con pesi non negativi il resto della strada può soltanto aggiungere.
:::

::: domanda Due rimandi
Una pagina riceve un rimando da $P$, importanza $0{,}10$ e due rimandi in uscita, e uno da $Q$, importanza $0{,}20$ e cento rimandi in uscita. Quale conta di più?
( ) Quello di $Q$, che è più importante. | La sua importanza si divide per cento: $0{,}002$.
(x) Quello di $P$. | $\tfrac{0{,}10}2=0{,}05$, venticinque volte l'altro.
( ) Contano uguale: è un rimando ciascuno. | Il PageRank pesa i rimandi, e qui i pesi sono molto diversi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Dijkstra: si fissa il nodo aperto più vicino, si aggiornano i suoi vicini. Vale con pesi non negativi.
- Un arco è critico quando nessun ciclo lo contiene: i cicli sono la riserva della rete.
- PageRank: un rimando vale l'importanza di chi lo fa, divisa per quanti ne fa.
- Prima si sceglie che cosa minimizzare, poi l'algoritmo.
:::

**Prima di questa lezione**: [Visitare, collegare, colorare](unit:grafi-e-alberi-3), [Circuiti, programmi, rompicapi](unit:logica-4).

**Dopo questa lezione**: [Vibrazioni, inerzia, nuvole di dati](unit:teorema-spettrale-e-forme-quadratiche-4), [Password, mani di carte, reti](unit:combinatoria-4).

**Per approfondire**: J. Kleinberg e É. Tardos, *Algorithm Design*; A. Langville e C. Meyer, *Google's PageRank and Beyond*.
