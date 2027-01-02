---
unit: grafi-e-alberi-3
titolo: Visite, alberi di copertura, colorazioni
sottotitolo: Due modi di esplorare una rete, uno di collegarla spendendo il meno possibile, uno di dividerla senza conflitti
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Esplorazione di un labirinto
Sei in un labirinto al buio, con un gessetto. Vedi soltanto il corridoio in cui ti trovi e i suoi incroci. Come ti muovi per essere sicuro di trovare l'uscita, se esiste? E se hai con te molti amici, disposti a esplorare insieme, come vi organizzate per trovare l'uscita **più vicina**?
:::

Sull'intera mappa l'occhio trova la strada in un attimo. Un programma si trova sempre nel labirinto: conosce un nodo e l'elenco dei suoi vicini. Gli serve un metodo che raggiunga tutti, eviti di girare in tondo e prima o poi finisca. I due modi di muoversi del problema, da soli e in gruppo, sono i due algoritmi più usati sui grafi. Gli altri due di questa lezione collegano una rete al minor costo e dividono i nodi in gruppi senza conflitti.

## L'idea in parole {#idea}

::: idea Una lista di posti da vedere
Ogni visita tiene un elenco di nodi **scoperti e ancora da visitare**. Se ne prende uno, lo si segna, e si aggiungono i suoi vicini nuovi. Se si prende sempre **il più vecchio** dell'elenco, l'esplorazione si allarga a cerchi: è la visita **in ampiezza**. Se si prende **l'ultimo arrivato**, si va fino in fondo a una strada e poi si torna indietro: è la visita **in profondità**.
:::

Un sasso cade in uno stagno e l'onda raggiunge prima i punti vicini, poi quelli lontani. La visita in ampiezza si comporta così: al tempo $1$ tocca i nodi a distanza $1$, al tempo $2$ quelli a distanza $2$.

L'analogia ha due limiti.

- L'onda avanza in tutte le direzioni insieme. L'algoritmo visita un nodo alla volta, e simula l'onda tenendo i nodi in fila.
- L'onda percorre spazio. Qui la distanza è il numero di archi, lunghi o corti che siano. Quando le lunghezze contano serve un altro metodo, quello della prossima lezione.

## L'esperimento guidato {#esperimento}

::: previsione Colorazione e orario di esami
Una scuola ha $200$ esami da fissare. Due esami con uno studente in comune devono stare in fasce diverse, e ogni esame è in conflitto con al più quattro altri. Quante fasce bastano **di sicuro**?
( ) $2$
( ) $4$
(x) $5$
( ) $50$
>>> esito
Si fissano gli esami uno dopo l'altro, in qualunque ordine. Quando tocca a un esame, i suoi conflitti occupano al più quattro fasce, e fra cinque ne resta sempre una libera. Il numero totale degli esami è irrilevante. A volte ne bastano meno, e scoprire quante meno è una domanda molto più difficile.
:::

::: laboratorio grafi
{"vista":"visita","da":"A","nodi":{"A":[2,50],"B":[26,10],"C":[26,92],"D":[48,50],"E":[62,4],"F":[62,98],"G":[80,42],"H":[98,84]},"scelte":[{"nome":"La città","da":"A","archi":[["A","B"],["A","C"],["B","C"],["B","D"],["C","D"],["C","F"],["B","E"],["D","E"],["D","G"],["D","F"],["E","G"],["F","G"],["F","H"],["G","H"]]},{"nome":"Due isole","da":"A","archi":[["A","B"],["A","C"],["B","C"],["B","D"],["C","D"],["E","F"],["E","G"],["F","H"],["G","H"]]}]}
---
Fai la visita in ampiezza e scrivi l'ordine dei nodi, poi quella in profondità. Quali archi vengono usati nei due casi, e quanti sono? Tocca $H$ per partire da lì: i numeri accanto ai nodi sono le distanze. Poi passa alle due isole.
:::

Le due visite toccano gli stessi nodi e usano entrambe sette archi, un albero di copertura ciascuna. L'albero dell'ampiezza è basso e largo, quello della profondità lungo e sottile. Con due isole la visita si ferma quando ha esaurito la propria: è il modo più semplice per sapere se una rete è connessa.

::: laboratorio grafi
{"vista":"colori","scelte":[{"nome":"Sei esami","ordine":"nome","nodi":{"A":[6,48],"B":[36,10],"C":[72,10],"D":[36,88],"E":[72,74],"F":[96,42]},"archi":[["A","B"],["A","D"],["B","D"],["B","C"],["D","E"],["B","E"],["C","E"],["C","F"],["E","F"]]},{"nome":"Tre coppie","ordine":"nome","nodi":{"A":[14,2],"B":[86,2],"C":[14,50],"D":[86,50],"E":[14,98],"F":[86,98]},"archi":[["A","D"],["A","F"],["C","B"],["C","F"],["E","B"],["E","D"]]}]}
---
Ogni colore è una fascia oraria. Procedi per nome e conta i colori, poi ricomincia dal nodo più collegato. Nel secondo disegno i nodi a sinistra sono in conflitto soltanto con quelli a destra: quanti colori servirebbero, e quanti ne usa il procedimento?
:::

Nel primo grafo l'ordine alfabetico spende quattro colori, quello per grado tre. Nel secondo ne basterebbero due, sinistra e destra, e il procedimento ne usa tre in entrambi i casi. Scegliere bene a ogni passo può portare a un risultato finale mediocre.

## Il formalismo {#formalismo}

**Visita in ampiezza** da un nodo $s$. Si tiene una **fila**: si entra in coda, si esce dalla testa.

1. Si segna $s$ con distanza $0$ e lo si mette in fila.
2. Si toglie il primo nodo $v$ della fila.
3. Ogni vicino di $v$ ancora senza segno riceve distanza $d(v)+1$, ricorda di essere arrivato da $v$, e va in coda.
4. Si torna al punto 2 finché la fila è vuota.

Per la **visita in profondità** si sostituisce la fila con una **pila**, da cui esce l'ultimo entrato. Lo stesso effetto si ottiene con una funzione che visita un nodo e chiama se stessa su ogni vicino nuovo.

::: lettura Le onde di una visita in ampiezza
{"w":420,"h":262,"items":[{"t":"rect","p":[14,12,64,220],"c":"body","parte":"d"},{"t":"text","p":[46,252],"s":"0","c":"force3","size":18,"parte":"d"},{"t":"rect","p":[118,12,64,220],"c":"body","parte":"d"},{"t":"text","p":[150,252],"s":"1","c":"force3","size":18,"parte":"d"},{"t":"rect","p":[230,12,64,220],"c":"body","parte":"d"},{"t":"text","p":[262,252],"s":"2","c":"force3","size":18,"parte":"d"},{"t":"rect","p":[342,12,64,220],"c":"body","parte":"d"},{"t":"text","p":[374,252],"s":"3","c":"force3","size":18,"parte":"d"},{"t":"line","p":[150.0,83.0,150.0,161.0],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[165.2,170.4,246.8,129.6],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[262.0,105.0,262.0,57.0],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[262.0,139.0,262.0,187.0],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[278.6,43.8,357.4,62.2],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[272.7,190.8,363.3,79.2],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[374.0,83.0,374.0,161.0],"c":"muted","w":1.8,"dash":true,"parte":"x"},{"t":"line","p":[61.0,113.9,135.0,74.1],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[61.0,130.1,135.0,169.9],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[165.2,73.6,246.8,114.4],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[166.6,62.2,245.4,43.8],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[166.6,181.8,245.4,200.2],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[277.2,114.4,358.8,73.6],"c":"force2","w":3.2,"parte":"t"},{"t":"line","p":[278.6,200.2,357.4,181.8],"c":"force2","w":3.2,"parte":"t"},{"t":"circle","p":[46,122,17],"c":"body"},{"t":"poly","pts":[[63.0,122.0],[62.9,120.5],[62.7,119.0],[62.4,117.6],[62.0,116.2],[61.4,114.8],[60.7,113.5],[59.9,112.2],[59.0,111.1],[58.0,110.0],[56.9,109.0],[55.8,108.1],[54.5,107.3],[53.2,106.6],[51.8,106.0],[50.4,105.6],[49.0,105.3],[47.5,105.1],[46.0,105.0],[44.5,105.1],[43.0,105.3],[41.6,105.6],[40.2,106.0],[38.8,106.6],[37.5,107.3],[36.2,108.1],[35.1,109.0],[34.0,110.0],[33.0,111.1],[32.1,112.2],[31.3,113.5],[30.6,114.8],[30.0,116.2],[29.6,117.6],[29.3,119.0],[29.1,120.5],[29.0,122.0],[29.1,123.5],[29.3,125.0],[29.6,126.4],[30.0,127.8],[30.6,129.2],[31.3,130.5],[32.1,131.8],[33.0,132.9],[34.0,134.0],[35.1,135.0],[36.2,135.9],[37.5,136.7],[38.8,137.4],[40.2,138.0],[41.6,138.4],[43.0,138.7],[44.5,138.9],[46.0,139.0],[47.5,138.9],[49.0,138.7],[50.4,138.4],[51.8,138.0],[53.2,137.4],[54.5,136.7],[55.8,135.9],[56.9,135.0],[58.0,134.0],[59.0,132.9],[59.9,131.8],[60.7,130.5],[61.4,129.2],[62.0,127.8],[62.4,126.4],[62.7,125.0],[62.9,123.5],[63.0,122.0]],"close":true,"c":"force","w":2.2},{"t":"text","p":[46,127.5],"s":"A","c":"force","size":16},{"t":"circle","p":[150,66,17],"c":"body"},{"t":"poly","pts":[[167.0,66.0],[166.9,64.5],[166.7,63.0],[166.4,61.6],[166.0,60.2],[165.4,58.8],[164.7,57.5],[163.9,56.2],[163.0,55.1],[162.0,54.0],[160.9,53.0],[159.8,52.1],[158.5,51.3],[157.2,50.6],[155.8,50.0],[154.4,49.6],[153.0,49.3],[151.5,49.1],[150.0,49.0],[148.5,49.1],[147.0,49.3],[145.6,49.6],[144.2,50.0],[142.8,50.6],[141.5,51.3],[140.2,52.1],[139.1,53.0],[138.0,54.0],[137.0,55.1],[136.1,56.2],[135.3,57.5],[134.6,58.8],[134.0,60.2],[133.6,61.6],[133.3,63.0],[133.1,64.5],[133.0,66.0],[133.1,67.5],[133.3,69.0],[133.6,70.4],[134.0,71.8],[134.6,73.2],[135.3,74.5],[136.1,75.8],[137.0,76.9],[138.0,78.0],[139.1,79.0],[140.2,79.9],[141.5,80.7],[142.8,81.4],[144.2,82.0],[145.6,82.4],[147.0,82.7],[148.5,82.9],[150.0,83.0],[151.5,82.9],[153.0,82.7],[154.4,82.4],[155.8,82.0],[157.2,81.4],[158.5,80.7],[159.8,79.9],[160.9,79.0],[162.0,78.0],[163.0,76.9],[163.9,75.8],[164.7,74.5],[165.4,73.2],[166.0,71.8],[166.4,70.4],[166.7,69.0],[166.9,67.5],[167.0,66.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[150,71.5],"s":"B","c":"force2","size":16},{"t":"circle","p":[150,178,17],"c":"body"},{"t":"poly","pts":[[167.0,178.0],[166.9,176.5],[166.7,175.0],[166.4,173.6],[166.0,172.2],[165.4,170.8],[164.7,169.5],[163.9,168.2],[163.0,167.1],[162.0,166.0],[160.9,165.0],[159.8,164.1],[158.5,163.3],[157.2,162.6],[155.8,162.0],[154.4,161.6],[153.0,161.3],[151.5,161.1],[150.0,161.0],[148.5,161.1],[147.0,161.3],[145.6,161.6],[144.2,162.0],[142.8,162.6],[141.5,163.3],[140.2,164.1],[139.1,165.0],[138.0,166.0],[137.0,167.1],[136.1,168.2],[135.3,169.5],[134.6,170.8],[134.0,172.2],[133.6,173.6],[133.3,175.0],[133.1,176.5],[133.0,178.0],[133.1,179.5],[133.3,181.0],[133.6,182.4],[134.0,183.8],[134.6,185.2],[135.3,186.5],[136.1,187.8],[137.0,188.9],[138.0,190.0],[139.1,191.0],[140.2,191.9],[141.5,192.7],[142.8,193.4],[144.2,194.0],[145.6,194.4],[147.0,194.7],[148.5,194.9],[150.0,195.0],[151.5,194.9],[153.0,194.7],[154.4,194.4],[155.8,194.0],[157.2,193.4],[158.5,192.7],[159.8,191.9],[160.9,191.0],[162.0,190.0],[163.0,188.9],[163.9,187.8],[164.7,186.5],[165.4,185.2],[166.0,183.8],[166.4,182.4],[166.7,181.0],[166.9,179.5],[167.0,178.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[150,183.5],"s":"C","c":"force2","size":16},{"t":"circle","p":[262,122,17],"c":"body"},{"t":"poly","pts":[[279.0,122.0],[278.9,120.5],[278.7,119.0],[278.4,117.6],[278.0,116.2],[277.4,114.8],[276.7,113.5],[275.9,112.2],[275.0,111.1],[274.0,110.0],[272.9,109.0],[271.8,108.1],[270.5,107.3],[269.2,106.6],[267.8,106.0],[266.4,105.6],[265.0,105.3],[263.5,105.1],[262.0,105.0],[260.5,105.1],[259.0,105.3],[257.6,105.6],[256.2,106.0],[254.8,106.6],[253.5,107.3],[252.2,108.1],[251.1,109.0],[250.0,110.0],[249.0,111.1],[248.1,112.2],[247.3,113.5],[246.6,114.8],[246.0,116.2],[245.6,117.6],[245.3,119.0],[245.1,120.5],[245.0,122.0],[245.1,123.5],[245.3,125.0],[245.6,126.4],[246.0,127.8],[246.6,129.2],[247.3,130.5],[248.1,131.8],[249.0,132.9],[250.0,134.0],[251.1,135.0],[252.2,135.9],[253.5,136.7],[254.8,137.4],[256.2,138.0],[257.6,138.4],[259.0,138.7],[260.5,138.9],[262.0,139.0],[263.5,138.9],[265.0,138.7],[266.4,138.4],[267.8,138.0],[269.2,137.4],[270.5,136.7],[271.8,135.9],[272.9,135.0],[274.0,134.0],[275.0,132.9],[275.9,131.8],[276.7,130.5],[277.4,129.2],[278.0,127.8],[278.4,126.4],[278.7,125.0],[278.9,123.5],[279.0,122.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[262,127.5],"s":"D","c":"force2","size":16},{"t":"circle","p":[262,40,17],"c":"body"},{"t":"poly","pts":[[279.0,40.0],[278.9,38.5],[278.7,37.0],[278.4,35.6],[278.0,34.2],[277.4,32.8],[276.7,31.5],[275.9,30.2],[275.0,29.1],[274.0,28.0],[272.9,27.0],[271.8,26.1],[270.5,25.3],[269.2,24.6],[267.8,24.0],[266.4,23.6],[265.0,23.3],[263.5,23.1],[262.0,23.0],[260.5,23.1],[259.0,23.3],[257.6,23.6],[256.2,24.0],[254.8,24.6],[253.5,25.3],[252.2,26.1],[251.1,27.0],[250.0,28.0],[249.0,29.1],[248.1,30.2],[247.3,31.5],[246.6,32.8],[246.0,34.2],[245.6,35.6],[245.3,37.0],[245.1,38.5],[245.0,40.0],[245.1,41.5],[245.3,43.0],[245.6,44.4],[246.0,45.8],[246.6,47.2],[247.3,48.5],[248.1,49.8],[249.0,50.9],[250.0,52.0],[251.1,53.0],[252.2,53.9],[253.5,54.7],[254.8,55.4],[256.2,56.0],[257.6,56.4],[259.0,56.7],[260.5,56.9],[262.0,57.0],[263.5,56.9],[265.0,56.7],[266.4,56.4],[267.8,56.0],[269.2,55.4],[270.5,54.7],[271.8,53.9],[272.9,53.0],[274.0,52.0],[275.0,50.9],[275.9,49.8],[276.7,48.5],[277.4,47.2],[278.0,45.8],[278.4,44.4],[278.7,43.0],[278.9,41.5],[279.0,40.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[262,45.5],"s":"E","c":"force2","size":16},{"t":"circle","p":[262,204,17],"c":"body"},{"t":"poly","pts":[[279.0,204.0],[278.9,202.5],[278.7,201.0],[278.4,199.6],[278.0,198.2],[277.4,196.8],[276.7,195.5],[275.9,194.2],[275.0,193.1],[274.0,192.0],[272.9,191.0],[271.8,190.1],[270.5,189.3],[269.2,188.6],[267.8,188.0],[266.4,187.6],[265.0,187.3],[263.5,187.1],[262.0,187.0],[260.5,187.1],[259.0,187.3],[257.6,187.6],[256.2,188.0],[254.8,188.6],[253.5,189.3],[252.2,190.1],[251.1,191.0],[250.0,192.0],[249.0,193.1],[248.1,194.2],[247.3,195.5],[246.6,196.8],[246.0,198.2],[245.6,199.6],[245.3,201.0],[245.1,202.5],[245.0,204.0],[245.1,205.5],[245.3,207.0],[245.6,208.4],[246.0,209.8],[246.6,211.2],[247.3,212.5],[248.1,213.8],[249.0,214.9],[250.0,216.0],[251.1,217.0],[252.2,217.9],[253.5,218.7],[254.8,219.4],[256.2,220.0],[257.6,220.4],[259.0,220.7],[260.5,220.9],[262.0,221.0],[263.5,220.9],[265.0,220.7],[266.4,220.4],[267.8,220.0],[269.2,219.4],[270.5,218.7],[271.8,217.9],[272.9,217.0],[274.0,216.0],[275.0,214.9],[275.9,213.8],[276.7,212.5],[277.4,211.2],[278.0,209.8],[278.4,208.4],[278.7,207.0],[278.9,205.5],[279.0,204.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[262,209.5],"s":"F","c":"force2","size":16},{"t":"circle","p":[374,66,17],"c":"body"},{"t":"poly","pts":[[391.0,66.0],[390.9,64.5],[390.7,63.0],[390.4,61.6],[390.0,60.2],[389.4,58.8],[388.7,57.5],[387.9,56.2],[387.0,55.1],[386.0,54.0],[384.9,53.0],[383.8,52.1],[382.5,51.3],[381.2,50.6],[379.8,50.0],[378.4,49.6],[377.0,49.3],[375.5,49.1],[374.0,49.0],[372.5,49.1],[371.0,49.3],[369.6,49.6],[368.2,50.0],[366.8,50.6],[365.5,51.3],[364.2,52.1],[363.1,53.0],[362.0,54.0],[361.0,55.1],[360.1,56.2],[359.3,57.5],[358.6,58.8],[358.0,60.2],[357.6,61.6],[357.3,63.0],[357.1,64.5],[357.0,66.0],[357.1,67.5],[357.3,69.0],[357.6,70.4],[358.0,71.8],[358.6,73.2],[359.3,74.5],[360.1,75.8],[361.0,76.9],[362.0,78.0],[363.1,79.0],[364.2,79.9],[365.5,80.7],[366.8,81.4],[368.2,82.0],[369.6,82.4],[371.0,82.7],[372.5,82.9],[374.0,83.0],[375.5,82.9],[377.0,82.7],[378.4,82.4],[379.8,82.0],[381.2,81.4],[382.5,80.7],[383.8,79.9],[384.9,79.0],[386.0,78.0],[387.0,76.9],[387.9,75.8],[388.7,74.5],[389.4,73.2],[390.0,71.8],[390.4,70.4],[390.7,69.0],[390.9,67.5],[391.0,66.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[374,71.5],"s":"G","c":"force2","size":16},{"t":"circle","p":[374,178,17],"c":"body"},{"t":"poly","pts":[[391.0,178.0],[390.9,176.5],[390.7,175.0],[390.4,173.6],[390.0,172.2],[389.4,170.8],[388.7,169.5],[387.9,168.2],[387.0,167.1],[386.0,166.0],[384.9,165.0],[383.8,164.1],[382.5,163.3],[381.2,162.6],[379.8,162.0],[378.4,161.6],[377.0,161.3],[375.5,161.1],[374.0,161.0],[372.5,161.1],[371.0,161.3],[369.6,161.6],[368.2,162.0],[366.8,162.6],[365.5,163.3],[364.2,164.1],[363.1,165.0],[362.0,166.0],[361.0,167.1],[360.1,168.2],[359.3,169.5],[358.6,170.8],[358.0,172.2],[357.6,173.6],[357.3,175.0],[357.1,176.5],[357.0,178.0],[357.1,179.5],[357.3,181.0],[357.6,182.4],[358.0,183.8],[358.6,185.2],[359.3,186.5],[360.1,187.8],[361.0,188.9],[362.0,190.0],[363.1,191.0],[364.2,191.9],[365.5,192.7],[366.8,193.4],[368.2,194.0],[369.6,194.4],[371.0,194.7],[372.5,194.9],[374.0,195.0],[375.5,194.9],[377.0,194.7],[378.4,194.4],[379.8,194.0],[381.2,193.4],[382.5,192.7],[383.8,191.9],[384.9,191.0],[386.0,190.0],[387.0,188.9],[387.9,187.8],[388.7,186.5],[389.4,185.2],[390.0,183.8],[390.4,182.4],[390.7,181.0],[390.9,179.5],[391.0,178.0]],"close":true,"c":"force2","w":2.2},{"t":"text","p":[374,183.5],"s":"H","c":"force2","size":16}]}
---
$$|\,d(v)-d(w)\,|\le1\;\text{ per ogni arco }vw\qquad\parte{t}{n-1=7}$$

[d] $0,1,2,3$ : gli strati: i nodi con la stessa distanza da $A$
[t] $7$ : gli archi dell'albero, quelli che hanno scoperto un nodo nuovo
[x] $vw$ : gli altri archi, che restano dentro uno strato o uniscono due strati consecutivi
:::

::: legge Correttezza delle visite
- Le due visite toccano tutti e soli i nodi raggiungibili da $s$, con un lavoro proporzionale a $n+m$.
- Nella visita in ampiezza $d(v)$ è la distanza di $v$ da $s$, e risalendo i «da chi sono arrivato» si legge un cammino più corto.
:::

**Collegare al minor costo.** In un grafo pesato si cerca l'albero di copertura con la somma dei pesi più piccola. L'algoritmo di Joseph Kruskal ordina gli archi dal meno costoso, poi li esamina uno per volta: prende quelli che uniscono due gruppi separati, scarta quelli che chiuderebbero un ciclo.

::: definizione Colorazione
Una **colorazione** assegna un colore a ogni nodo in modo che due nodi vicini abbiano colori diversi. Il minor numero di colori possibile è il **numero cromatico** $\chi(G)$.
:::

::: legge Alberi di copertura e colorazione golosa
- L'algoritmo di Kruskal trova un albero di copertura di costo minimo.
- Colorando i nodi in un ordine qualsiasi, ognuno con il primo colore libero, bastano $\Delta+1$ colori, dove $\Delta$ è il grado massimo.
:::

I procedimenti di questo tipo si chiamano **golosi**: a ogni passo prendono ciò che sembra meglio e non ci ripensano. Per l'albero minimo la golosità dà sempre il risultato migliore. Per i colori dà soltanto un risultato accettabile. Distinguere i due casi richiede una dimostrazione.

Una visita risolve anche altre domande. Se durante l'ampiezza un arco unisce due nodi dello stesso strato, il grafo ha un ciclo dispari, quindi manca di una divisione in due squadre. In un grafo orientato senza giri, la visita in profondità dà un **ordine dei lavori** in cui ogni compito viene dopo quelli da cui dipende: è ciò che fa un programma che installa pacchetti.

::: approfondimento Teorema dei quattro colori
Nel 1852 Francis Guthrie, colorando una carta delle contee inglesi, notò che quattro colori bastavano sempre perché due contee confinanti fossero diverse. Una carta è un grafo planare: ogni regione un nodo, ogni confine un arco. Dimostrare che quattro colori bastano per **ogni** carta richiese più di un secolo e molte prove sbagliate. Nel 1976 Kenneth Appel e Wolfgang Haken ridussero il problema a quasi duemila configurazioni e le fecero controllare da un computer, per oltre mille ore. Fu il primo grande teorema con una parte che nessuno aveva letto, e aprì una discussione su che cosa sia una dimostrazione. Nel 2005 Georges Gonthier ne scrisse una versione verificata riga per riga da un programma, l'assistente Coq. Che ne bastino cinque si dimostra invece in una pagina.
:::

## Le dimostrazioni {#dimostrazione}

**L'ampiezza trova le distanze.** I nodi escono dalla fila in ordine di distanza, dalla più piccola alla più grande. Infatti chi entra ha una distanza in più di chi sta uscendo, e tutti quelli già in fila hanno l'una o l'altra. Supponiamo che per qualche nodo il numero assegnato sia sbagliato, e prendiamo il più vicino a $s$ fra questi, $w$, con distanza vera $k$. Il suo predecessore $v$ su un cammino più corto ha distanza vera $k-1$ e numero giusto. Quando $v$ esce dalla fila, $w$ riceve $k$, oppure lo aveva già ricevuto da un nodo uscito prima, quindi con un numero al più $k$. Un numero più piccolo della distanza vera è impossibile, perché descrive un cammino che esiste. $\square$

**Kruskal trova il minimo.** Diciamo buono un insieme di archi contenuto in qualche albero minimo. L'insieme vuoto è buono. Sia $S$ buono, contenuto nell'albero minimo $T$, e sia $e$ il prossimo arco preso. Se $e$ sta in $T$, tutto bene. Altrimenti $T+e$ ha un ciclo. L'arco $e$ unisce due gruppi separati di $S$, quindi nel ciclo c'è un altro arco $f$ di $T$ che esce dal primo gruppo. Quell'arco era ancora disponibile, perciò costa almeno quanto $e$. Lo scambio $T+e-f$ è un albero, costa al più quanto $T$, e contiene $S$ con $e$: anche il nuovo insieme è buono. Alla fine l'insieme è un albero intero, dunque minimo. $\square$

**I colori.** Quando tocca a un nodo, i suoi vicini già colorati sono al più $\Delta$. Fra $\Delta+1$ colori almeno uno è libero. $\square$

## Esempi svolti {#esempi}

::: esempio Visita in ampiezza con la coda
La città del laboratorio ha gli archi $AB,AC,BC,BD,BE$, $CD,CF,DE,DF,DG$, $EG,FG,FH,GH$. Visita in ampiezza da $A$, a parità di scelta in ordine alfabetico.

| Esce | Entrano | Fila | Distanza dei nuovi |
| --- | --- | --- | --- |
| $A$ | $B,C$ | $B,C$ | $1$ |
| $B$ | $D,E$ | $C,D,E$ | $2$ |
| $C$ | $F$ | $D,E,F$ | $2$ |
| $D$ | $G$ | $E,F,G$ | $3$ |
| $E$ | nessuno | $F,G$ | |
| $F$ | $H$ | $G,H$ | $3$ |

**Il cammino.** $H$ è arrivato da $F$, $F$ da $C$, $C$ da $A$: tre archi, $A\,C\,F\,H$.
:::

::: esempio Albero di copertura di costo minimo
Costi: $AB\,4$, $AD\,2$, $BD\,1$, $BC\,5$, $DE\,8$, $BE\,6$, $CE\,2$, $CF\,6$, $EF\,3$.

**In ordine di costo.** $BD\,1$ si prende. $AD\,2$ e $CE\,2$ si prendono. $EF\,3$ si prende. I gruppi ora sono $\{A,B,D\}$ e $\{C,E,F\}$.

**Uno scarto.** $AB\,4$ unisce due nodi dello stesso gruppo: si scarta.

**L'ultimo.** $BC\,5$ unisce i due gruppi. Cinque archi per sei nodi, costo $1+2+2+3+5=13$.
:::

::: esempio Numero cromatico di un grafo di conflitti
Conflitti: $AB,AC,AD,BC,BE,CF,DE,DG,EG,FG$. Quante fasce servono?

**Dal basso.** $A,B,C$ sono in conflitto a due a due: ne servono almeno $3$.

**Dall'alto.** In ordine: $A\,1$, $B\,2$, $C\,3$, $D\,2$, $E\,1$, $F\,1$, $G\,3$. Tre bastano.

**La risposta.** $\chi=3$. Il procedimento goloso da solo dice «al più tre»; il triangolo dice «almeno tre». Servono tutti e due.
:::

Il programma esce da un labirinto con la visita in ampiezza, collega i sei paesi, e prova tutti gli ordini possibili per colorare le tre coppie.

```python Fila, gruppi, colori
from collections import Counter, deque
from itertools import permutations

mappa = ["#########", "#A..#...#", "###.#.#.#", "#.....#.#", "#.###.#.#", "#...#..B#", "#########"]
posto = {c: (r, k) for r, riga in enumerate(mappa) for k, c in enumerate(riga) if c in "AB"}
fila, da = deque([posto["A"]]), {posto["A"]: None}
while fila:
    r, k = fila.popleft()
    for v in ((r + 1, k), (r - 1, k), (r, k + 1), (r, k - 1)):
        if mappa[v[0]][v[1]] != "#" and v not in da:
            da[v] = (r, k)
            fila.append(v)
via, v = [], da[posto["B"]]
while da[v]:
    via.append(v)
    v = da[v]
for r, riga in enumerate(mappa):
    print("".join("o" if (r, k) in via else c for k, c in enumerate(riga)))
print("passi:", len(via) + 1)

costi = {"AB": 4, "AD": 2, "BD": 1, "BC": 5, "DE": 8, "BE": 6, "CE": 2, "CF": 6, "EF": 3}
gruppo, presi = {v: v for v in "ABCDEF"}, []
for a, b in sorted(costi, key=costi.get):
    if gruppo[a] != gruppo[b]:
        presi.append(a + b)
        vecchio = gruppo[a]
        gruppo = {v: gruppo[b] if g == vecchio else g for v, g in gruppo.items()}
print(*presi, sum(costi[a] for a in presi))

conflitti = {"A": "DF", "B": "CE", "C": "BF", "D": "AE", "E": "BD", "F": "AC"}
def colori(ordine):
    c = {}
    for v in ordine:
        c[v] = min(set(range(6)) - {c.get(u) for u in conflitti[v]})
    return max(c.values()) + 1
print(Counter(map(colori, permutations("ABCDEF"))))
>>> uscita
#########
#Aoo#...#
###o#.#.#
#..ooo#.#
#.###o#.#
#...#ooB#
#########
passi: 10
BD AD CE EF BC 13
Counter({2: 480, 3: 240})
```

Su $720$ ordini, $480$ arrivano ai due colori indispensabili e $240$ ne sprecano uno. L'ordine giusto esiste sempre; trovarlo è la parte difficile.

## Gli errori tipici {#errori}

::: errore Nodi segnati all'uscita dalla coda
Un nodo va segnato **quando entra**. Se si aspetta l'uscita, nel frattempo altri vicini lo rimettono in fila, e in un grafo fitto la fila si riempie di copie.
:::

::: errore Visita in ampiezza su archi pesati
L'ampiezza minimizza il numero di archi. Se ogni arco ha un tempo diverso, tre autostrade possono battere un solo sentiero.
:::

::: errore Ottimalità attribuita alla scelta golosa
Per l'albero minimo l'argomento dello scambio funziona. Per i colori, per il resto in monete, per lo zaino da riempire, il passo migliore adesso può costare caro dopo.
:::

## Esercizi {#esercizi}

::: esercizio Distanze da un nodo assegnato [base]
Nel grafo dei sei paesi, ignorando i costi, fai la visita in ampiezza partendo da $F$. Scrivi l'ordine e le distanze.
>>> soluzione
**Primo strato.** I vicini di $F$ sono $C$ ed $E$: distanza $1$.
---
**Secondo strato.** Da $C$ si scopre $B$, da $E$ si scopre $D$: distanza $2$.
---
**Terzo strato.** Da $B$ si scopre $A$: distanza $3$. L'ordine è $F,C,E,B,D,A$.
:::

::: esercizio Algoritmo di Kruskal [base]
Collega cinque nodi con i costi $AB\,3$, $AC\,1$, $BC\,2$, $BD\,5$, $CD\,6$, $CE\,7$, $DE\,4$. Quale arco viene scartato, e quanto si spende?
>>> soluzione
**In ordine.** $AC\,1$, $BC\,2$ presi. $AB\,3$ chiuderebbe il triangolo: scartato. $DE\,4$ preso. $BD\,5$ unisce i due gruppi: preso.
---
**Il costo.** $1+2+4+5=12$. Gli ultimi due archi restano senza esame, perché quattro archi bastano a cinque nodi.
:::

::: esercizio Bipartizione di un grafo di conflitti [medio]
Sei persone, e le coppie che litigano: $12,23,34,14,45,56,36$. Si possono fare due squadre senza litigi interni? Usa una visita in ampiezza da $1$. Che cosa cambia se litigano anche $1$ e $3$?
>>> soluzione
**Gli strati.** $\{1\}$, $\{2,4\}$, $\{3,5\}$, $\{6\}$.
---
**Le squadre.** Strati pari $\{1,3,5\}$, strati dispari $\{2,4,6\}$. Nessun litigio cade dentro uno strato: si può.
---
**Con un litigio in più.** $1,2,3$ litigano a due a due, un ciclo di tre: due squadre sono impossibili, ne servono tre.
:::

::: esercizio Algoritmo di Prim [medio]
L'algoritmo di Robert Prim costruisce l'albero minimo a macchia d'olio: parte da un nodo e aggiunge ogni volta l'arco meno costoso che esce dalla macchia. Applicalo ai sei paesi partendo da $A$ e confronta con l'esempio. Perché il risultato ha lo stesso costo?
>>> soluzione
**I passi.** Da $A$: $AD\,2$. Da $\{A,D\}$: $DB\,1$. Da $\{A,B,D\}$ il meno costoso è $BC\,5$, contro $BE\,6$ e $DE\,8$. Poi $CE\,2$, infine $EF\,3$.
---
**Il confronto.** Gli stessi cinque archi, in un altro ordine: $13$.
---
**Il motivo.** Anche qui ogni arco è il meno costoso fra quelli che separano la macchia dal resto, e l'argomento dello scambio si ripete identico. Due alberi minimi hanno per definizione lo stesso costo. $\square$
:::

::: esercizio Caso peggiore della colorazione golosa [avanzato]
Un grafo ha $k$ nodi $a_1,\dots,a_k$ e $k$ nodi $b_1,\dots,b_k$; $a_i$ e $b_j$ sono vicini quando $i\neq j$, gli altri mai. Quanti colori servono? Quanti ne usa la golosità nell'ordine $a_1,b_1,a_2,b_2,\dots$? Dimostra infine che in ogni grafo esiste un ordine per cui la golosità usa esattamente $\chi(G)$ colori.
>>> soluzione
**Quanti servono.** Il grafo è bipartito: $2$ colori, uno per gli $a$ e uno per i $b$, se $k\ge2$.
---
**Quanti ne usa.** Per induzione la coppia $i$ riceve il colore $i$. Infatti $a_i$ è vicino a $b_1,\dots,b_{i-1}$, che hanno i colori da $1$ a $i-1$, e prende $i$. Lo stesso vale per $b_i$. In tutto $k$ colori.
---
**L'ordine buono.** Si prenda una colorazione con $\chi$ colori e si elenchino prima tutti i nodi di colore $1$, poi quelli di colore $2$, e così via.
---
**Funziona.** Per induzione la golosità dà a un nodo del gruppo $j$ un colore al più $j$: fra i nodi già colorati, i suoi vicini stanno nei gruppi precedenti, perché nel proprio gruppo non ne ha, e usano colori al più $j-1$. $\square$
:::

## Hai capito? {#domande}

::: domanda Scelta fra coda e pila
In un gioco si cerca la soluzione con meno mosse. Quale visita conviene?
(x) In ampiezza: la prima volta che si raggiunge la soluzione è con il minor numero di mosse. | I nodi escono dalla fila in ordine di distanza.
( ) In profondità: arriva più lontano in meno tempo. | Trova una soluzione, spesso molto lunga.
( ) Una qualsiasi: visitano gli stessi nodi. | Li visitano in ordini diversi, e l'ordine decide la lunghezza del cammino trovato.
:::

::: domanda Arco costoso e tagli del grafo
L'arco più costoso di una rete può stare nell'albero di costo minimo?
( ) Mai: Kruskal prende i meno costosi. | Prende i meno costosi fra quelli utili, e l'ultimo utile può essere il più caro.
(x) Sì, quando è l'unico a collegare una parte della rete. | Senza di lui la rete si spezza, qualunque sia il prezzo.
( ) Sì, se i costi sono tutti diversi. | Con costi diversi l'albero minimo è unico, e può lasciarlo fuori.
:::

::: domanda Limite superiore al numero cromatico
Il procedimento goloso colora un grafo con $6$ colori. Che cosa si sa del numero cromatico?
( ) È $6$. | Un altro ordine potrebbe usarne meno.
(x) È al più $6$. | Una colorazione esibita dà un limite dall'alto; per quello dal basso serve un altro argomento.
( ) È almeno $6$. | Per dirlo servirebbero, per esempio, sei nodi tutti vicini fra loro.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Fila: ampiezza, distanze in numero di archi. Pila: profondità, strade fino in fondo.
- Una visita costa $n+m$ passi e dice anche se il grafo è connesso o bipartito.
- Kruskal: gli archi dal meno costoso, saltando chi chiude un ciclo. Il risultato è il minimo.
- Colorare in modo goloso garantisce $\Delta+1$ colori; il minimo può essere molto più basso.
:::

**Prima di questa lezione**: [Gradi, cammini, alberi](unit:grafi-e-alberi-2), [Induzione forte e principio del minimo](unit:induzione-e-ricorrenze-2).

**Dopo questa lezione**: [Cammini minimi, reti, PageRank](unit:grafi-e-alberi-4).

**Per approfondire**: T. Cormen, C. Leiserson, R. Rivest e C. Stein, *Introduzione agli algoritmi e strutture dati*, la parte sui grafi; R. Wilson, *Four Colors Suffice*.
