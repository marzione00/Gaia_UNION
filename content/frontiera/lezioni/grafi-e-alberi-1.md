---
unit: grafi-e-alberi-1
titolo: Grafi e cammini euleriani
sottotitolo: Disegnare soltanto chi è collegato con chi, e scoprire che basta contare i collegamenti di ciascuno
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Problema dei ponti di Königsberg
La città di Königsberg era divisa da un fiume in quattro quartieri, uniti da sette ponti. Gli abitanti si chiedevano se fosse possibile una passeggiata che attraversasse **ogni ponte una volta sola**. Tutti ci provavano, nessuno ci riusciva. Era sfortuna, oppure qualcosa lo impediva?
:::

Provare tutte le passeggiate richiede pazienza e lascia sempre il dubbio di averne saltata una. Nel 1735 Eulero trovò una risposta che si legge in un minuto. Si accorse che la lunghezza dei ponti, la forma delle isole e la direzione delle strade erano irrilevanti. Contava soltanto quali quartieri fossero uniti, e da quanti ponti. Buttato via tutto il resto, resta un disegno di quattro punti e sette linee.

## L'idea in parole {#idea}

::: idea Punti e linee
Un **grafo** è un insieme di punti, i **nodi**, con alcune linee fra loro, gli **archi**. I nodi sono le cose, gli archi i legami. Dove si mettono i punti sul foglio e come si curvano le linee è indifferente: due disegni con gli stessi legami sono lo stesso grafo.
:::

La pianta di una metropolitana è un grafo celebre. Le stazioni sono allineate con garbo, le distanze sono false, eppure la pianta risponde bene alla domanda «dove cambio?», perché conserva i collegamenti.

L'analogia ha due limiti.

- La pianta conserva più o meno il nord e il sud, e il centro sta al centro. In un grafo la posizione è priva di significato, anche se un disegno ordinato aiuta l'occhio.
- Sulla pianta due linee che si incrociano di solito si scambiano passeggeri. In un grafo due archi che si incrociano sul foglio restano estranei: ci si ferma soltanto nei nodi.

Una volta vista l'idea, i grafi compaiono dappertutto: atomi e legami di una molecola, pagine e rimandi, persone e amicizie, compiti e precedenze. Quando il legame ha un verso, come in un rimando fra pagine, l'arco diventa una freccia e il grafo si dice **orientato**. Quando ha un costo o una lunghezza, si scrive un numero accanto e il grafo si dice **pesato**.

## L'esperimento guidato {#esperimento}

::: previsione Parità della somma dei gradi
A una festa ci sono nove persone. Ognuna racconta di aver stretto la mano a esattamente cinque altre. È possibile?
( ) Sì, basta organizzarsi.
(x) No, qualcuno ricorda male.
( ) Dipende da chi si conosceva già.
>>> esito
Le strette raccontate sono $9\cdot5=45$. Ogni stretta viene raccontata due volte, una per ciascuna mano, quindi il totale deve essere pari. Con cinque strette a testa le persone devono essere in numero pari. Il conto vale per ogni festa, senza sapere nulla di chi ha salutato chi.
:::

::: laboratorio grafi
{"vista":"tratto","scelte":[{"nome":"I sette ponti","nodi":{"A":[14,50],"B":[52,4],"C":[52,96],"D":[90,50]},"archi":[["A","B"],["A","B"],["A","C"],["A","C"],["A","D"],["B","D"],["C","D"]]},{"nome":"Un ponte in più","nodi":{"A":[14,50],"B":[52,4],"C":[52,96],"D":[90,50]},"archi":[["A","B"],["A","B"],["A","C"],["A","C"],["A","D"],["B","D"],["C","D"],["B","C"]]},{"nome":"La casetta","nodi":{"P":[24,96],"Q":[76,96],"R":[76,40],"S":[24,40],"T":[50,2]},"archi":[["P","Q"],["Q","R"],["R","S"],["P","S"],["P","R"],["Q","S"],["S","T"],["R","T"]]}]}
---
Il numero accanto a ogni nodo conta i suoi archi. Guarda quali sono dispari nei tre disegni, poi fai avanzare la matita. Nella casetta, prova prima su un foglio a disegnarla senza staccare la penna, cominciando dal tetto e poi da un angolo in basso.
:::

A Königsberg i nodi dispari sono quattro, e la matita resta ferma. Un ponte in più fra $B$ e $C$ ne lascia due, e la passeggiata esiste: parte da uno e finisce nell'altro. La casetta si disegna soltanto partendo dagli angoli in basso. Dal tetto si resta bloccati, qualunque strada si prenda.

## Il formalismo {#formalismo}

::: definizione Grado
Il **grado** di un nodo è il numero di archi che vi arrivano. Si scrive $\deg(v)$. Un grafo è **connesso** se da ogni nodo si raggiunge ogni altro seguendo gli archi.
:::

::: legge Lemma delle strette di mano
Sommando i gradi di tutti i nodi si ottiene il doppio del numero $m$ di archi: $\displaystyle\sum_v\deg(v)=2m$. Di conseguenza i nodi di grado dispari sono sempre in numero pari.
:::

::: lettura Dalla mappa al grafo
{"w":420,"h":244,"items":[{"t":"rect","p":[8,10,192,44],"c":"body","parte":"n"},{"t":"poly","pts":[[8,10],[200,10],[200,54],[8,54]],"close":true,"c":"force2","w":1.8,"parte":"n"},{"t":"text","p":[32,38],"s":"B","c":"force2","size":17,"parte":"n"},{"t":"rect","p":[8,190,192,44],"c":"body","parte":"n"},{"t":"poly","pts":[[8,190],[200,190],[200,234],[8,234]],"close":true,"c":"force2","w":1.8,"parte":"n"},{"t":"text","p":[32,218],"s":"C","c":"force2","size":17,"parte":"n"},{"t":"rect","p":[28,96,84,52],"c":"body","parte":"n"},{"t":"poly","pts":[[28,96],[112,96],[112,148],[28,148]],"close":true,"c":"force2","w":1.8,"parte":"n"},{"t":"text","p":[70,128],"s":"A","c":"force2","size":17,"parte":"n"},{"t":"rect","p":[148,96,52,52],"c":"body","parte":"n"},{"t":"poly","pts":[[148,96],[200,96],[200,148],[148,148]],"close":true,"c":"force2","w":1.8,"parte":"n"},{"t":"text","p":[174,128],"s":"D","c":"force2","size":17,"parte":"n"},{"t":"line","p":[46,54,46,96],"c":"force","w":7,"parte":"a"},{"t":"line","p":[94,54,94,96],"c":"force","w":7,"parte":"a"},{"t":"line","p":[46,148,46,190],"c":"force","w":7,"parte":"a"},{"t":"line","p":[94,148,94,190],"c":"force","w":7,"parte":"a"},{"t":"line","p":[112,122,148,122],"c":"force","w":7,"parte":"a"},{"t":"line","p":[174,54,174,96],"c":"force","w":7,"parte":"a"},{"t":"line","p":[174,148,174,190],"c":"force","w":7,"parte":"a"},{"t":"poly","pts":[[250.0,122.0],[254.5,119.6],[258.8,117.1],[263.0,114.5],[267.0,111.7],[271.0,108.9],[274.7,106.0],[278.3,102.9],[281.8,99.7],[285.1,96.5],[288.3,93.1],[291.4,89.6],[294.3,85.9],[297.0,82.2],[299.7,78.4],[302.1,74.5],[304.5,70.4],[306.7,66.2],[308.7,62.0],[310.6,57.6],[312.4,53.1],[314.0,48.5],[315.5,43.8],[316.8,38.9],[318.0,34.0]],"c":"force","w":3,"parte":"a"},{"t":"poly","pts":[[250.0,122.0],[251.2,117.1],[252.5,112.2],[254.0,107.5],[255.6,102.9],[257.4,98.4],[259.3,94.0],[261.3,89.8],[263.5,85.6],[265.9,81.5],[268.3,77.6],[271.0,73.8],[273.7,70.1],[276.6,66.4],[279.7,62.9],[282.9,59.5],[286.2,56.3],[289.7,53.1],[293.3,50.0],[297.0,47.1],[301.0,44.3],[305.0,41.5],[309.2,38.9],[313.5,36.4],[318.0,34.0]],"c":"force","w":3,"parte":"a"},{"t":"poly","pts":[[250.0,122.0],[251.2,126.9],[252.5,131.8],[254.0,136.5],[255.6,141.1],[257.4,145.6],[259.3,150.0],[261.3,154.2],[263.5,158.4],[265.9,162.5],[268.3,166.4],[271.0,170.2],[273.7,173.9],[276.6,177.6],[279.7,181.1],[282.9,184.5],[286.2,187.7],[289.7,190.9],[293.3,194.0],[297.0,196.9],[301.0,199.7],[305.0,202.5],[309.2,205.1],[313.5,207.6],[318.0,210.0]],"c":"force","w":3,"parte":"a"},{"t":"poly","pts":[[250.0,122.0],[254.5,124.4],[258.8,126.9],[263.0,129.5],[267.0,132.3],[271.0,135.1],[274.7,138.0],[278.3,141.1],[281.8,144.3],[285.1,147.5],[288.3,150.9],[291.4,154.4],[294.3,158.1],[297.0,161.8],[299.7,165.6],[302.1,169.5],[304.5,173.6],[306.7,177.8],[308.7,182.0],[310.6,186.4],[312.4,190.9],[314.0,195.5],[315.5,200.2],[316.8,205.1],[318.0,210.0]],"c":"force","w":3,"parte":"a"},{"t":"line","p":[250,122,392,122],"c":"force","w":3,"parte":"a"},{"t":"line","p":[318,34,392,122],"c":"force","w":3,"parte":"a"},{"t":"line","p":[318,210,392,122],"c":"force","w":3,"parte":"a"},{"t":"circle","p":[250,122,17],"c":"body","parte":"n"},{"t":"poly","pts":[[267.0,122.0],[266.9,120.5],[266.7,119.0],[266.4,117.6],[266.0,116.2],[265.4,114.8],[264.7,113.5],[263.9,112.2],[263.0,111.1],[262.0,110.0],[260.9,109.0],[259.8,108.1],[258.5,107.3],[257.2,106.6],[255.8,106.0],[254.4,105.6],[253.0,105.3],[251.5,105.1],[250.0,105.0],[248.5,105.1],[247.0,105.3],[245.6,105.6],[244.2,106.0],[242.8,106.6],[241.5,107.3],[240.2,108.1],[239.1,109.0],[238.0,110.0],[237.0,111.1],[236.1,112.2],[235.3,113.5],[234.6,114.8],[234.0,116.2],[233.6,117.6],[233.3,119.0],[233.1,120.5],[233.0,122.0],[233.1,123.5],[233.3,125.0],[233.6,126.4],[234.0,127.8],[234.6,129.2],[235.3,130.5],[236.1,131.8],[237.0,132.9],[238.0,134.0],[239.1,135.0],[240.2,135.9],[241.5,136.7],[242.8,137.4],[244.2,138.0],[245.6,138.4],[247.0,138.7],[248.5,138.9],[250.0,139.0],[251.5,138.9],[253.0,138.7],[254.4,138.4],[255.8,138.0],[257.2,137.4],[258.5,136.7],[259.8,135.9],[260.9,135.0],[262.0,134.0],[263.0,132.9],[263.9,131.8],[264.7,130.5],[265.4,129.2],[266.0,127.8],[266.4,126.4],[266.7,125.0],[266.9,123.5],[267.0,122.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[250,127.5],"s":"A","c":"force2","size":16,"parte":"n"},{"t":"circle","p":[318,34,17],"c":"body","parte":"n"},{"t":"poly","pts":[[335.0,34.0],[334.9,32.5],[334.7,31.0],[334.4,29.6],[334.0,28.2],[333.4,26.8],[332.7,25.5],[331.9,24.2],[331.0,23.1],[330.0,22.0],[328.9,21.0],[327.8,20.1],[326.5,19.3],[325.2,18.6],[323.8,18.0],[322.4,17.6],[321.0,17.3],[319.5,17.1],[318.0,17.0],[316.5,17.1],[315.0,17.3],[313.6,17.6],[312.2,18.0],[310.8,18.6],[309.5,19.3],[308.2,20.1],[307.1,21.0],[306.0,22.0],[305.0,23.1],[304.1,24.2],[303.3,25.5],[302.6,26.8],[302.0,28.2],[301.6,29.6],[301.3,31.0],[301.1,32.5],[301.0,34.0],[301.1,35.5],[301.3,37.0],[301.6,38.4],[302.0,39.8],[302.6,41.2],[303.3,42.5],[304.1,43.8],[305.0,44.9],[306.0,46.0],[307.1,47.0],[308.2,47.9],[309.5,48.7],[310.8,49.4],[312.2,50.0],[313.6,50.4],[315.0,50.7],[316.5,50.9],[318.0,51.0],[319.5,50.9],[321.0,50.7],[322.4,50.4],[323.8,50.0],[325.2,49.4],[326.5,48.7],[327.8,47.9],[328.9,47.0],[330.0,46.0],[331.0,44.9],[331.9,43.8],[332.7,42.5],[333.4,41.2],[334.0,39.8],[334.4,38.4],[334.7,37.0],[334.9,35.5],[335.0,34.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[318,39.5],"s":"B","c":"force2","size":16,"parte":"n"},{"t":"circle","p":[318,210,17],"c":"body","parte":"n"},{"t":"poly","pts":[[335.0,210.0],[334.9,208.5],[334.7,207.0],[334.4,205.6],[334.0,204.2],[333.4,202.8],[332.7,201.5],[331.9,200.2],[331.0,199.1],[330.0,198.0],[328.9,197.0],[327.8,196.1],[326.5,195.3],[325.2,194.6],[323.8,194.0],[322.4,193.6],[321.0,193.3],[319.5,193.1],[318.0,193.0],[316.5,193.1],[315.0,193.3],[313.6,193.6],[312.2,194.0],[310.8,194.6],[309.5,195.3],[308.2,196.1],[307.1,197.0],[306.0,198.0],[305.0,199.1],[304.1,200.2],[303.3,201.5],[302.6,202.8],[302.0,204.2],[301.6,205.6],[301.3,207.0],[301.1,208.5],[301.0,210.0],[301.1,211.5],[301.3,213.0],[301.6,214.4],[302.0,215.8],[302.6,217.2],[303.3,218.5],[304.1,219.8],[305.0,220.9],[306.0,222.0],[307.1,223.0],[308.2,223.9],[309.5,224.7],[310.8,225.4],[312.2,226.0],[313.6,226.4],[315.0,226.7],[316.5,226.9],[318.0,227.0],[319.5,226.9],[321.0,226.7],[322.4,226.4],[323.8,226.0],[325.2,225.4],[326.5,224.7],[327.8,223.9],[328.9,223.0],[330.0,222.0],[331.0,220.9],[331.9,219.8],[332.7,218.5],[333.4,217.2],[334.0,215.8],[334.4,214.4],[334.7,213.0],[334.9,211.5],[335.0,210.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[318,215.5],"s":"C","c":"force2","size":16,"parte":"n"},{"t":"circle","p":[392,122,17],"c":"body","parte":"n"},{"t":"poly","pts":[[409.0,122.0],[408.9,120.5],[408.7,119.0],[408.4,117.6],[408.0,116.2],[407.4,114.8],[406.7,113.5],[405.9,112.2],[405.0,111.1],[404.0,110.0],[402.9,109.0],[401.8,108.1],[400.5,107.3],[399.2,106.6],[397.8,106.0],[396.4,105.6],[395.0,105.3],[393.5,105.1],[392.0,105.0],[390.5,105.1],[389.0,105.3],[387.6,105.6],[386.2,106.0],[384.8,106.6],[383.5,107.3],[382.2,108.1],[381.1,109.0],[380.0,110.0],[379.0,111.1],[378.1,112.2],[377.3,113.5],[376.6,114.8],[376.0,116.2],[375.6,117.6],[375.3,119.0],[375.1,120.5],[375.0,122.0],[375.1,123.5],[375.3,125.0],[375.6,126.4],[376.0,127.8],[376.6,129.2],[377.3,130.5],[378.1,131.8],[379.0,132.9],[380.0,134.0],[381.1,135.0],[382.2,135.9],[383.5,136.7],[384.8,137.4],[386.2,138.0],[387.6,138.4],[389.0,138.7],[390.5,138.9],[392.0,139.0],[393.5,138.9],[395.0,138.7],[396.4,138.4],[397.8,138.0],[399.2,137.4],[400.5,136.7],[401.8,135.9],[402.9,135.0],[404.0,134.0],[405.0,132.9],[405.9,131.8],[406.7,130.5],[407.4,129.2],[408.0,127.8],[408.4,126.4],[408.7,125.0],[408.9,123.5],[409.0,122.0]],"close":true,"c":"force2","w":2.2,"parte":"n"},{"t":"text","p":[392,127.5],"s":"D","c":"force2","size":16,"parte":"n"},{"t":"text","p":[224,127],"s":"5","c":"force3","size":17,"parte":"g"},{"t":"text","p":[348,26],"s":"3","c":"force3","size":17,"parte":"g"},{"t":"text","p":[348,226],"s":"3","c":"force3","size":17,"parte":"g"},{"t":"text","p":[392,158],"s":"3","c":"force3","size":17,"parte":"g"}]}
---
$$\parte{g}{5+3+3+3}=2\cdot\parte{a}{7}\qquad\parte{n}{n=4}$$

[n] $n=4$ : i quartieri diventano nodi, qualunque forma abbiano
[a] $7$ : i ponti diventano archi; due ponti fra gli stessi quartieri restano due archi
[g] $5,3,3,3$ : i gradi, cioè quanti ponti partono da ogni quartiere
:::

Perché i gradi dispari danno fastidio? Durante la passeggiata, ogni volta che si entra in un quartiere si usa un ponte, e per uscirne se ne usa un altro. I ponti si consumano a coppie. Se un quartiere ne ha un numero dispari, uno rimane spaiato: serve per la partenza o per l'arrivo. Di partenze e di arrivi ce n'è uno solo ciascuno.

::: legge Teorema di Eulero
In un grafo connesso esiste un percorso che usa ogni arco una volta sola se e solo se i nodi di grado dispari sono $0$ oppure $2$.

- Se sono $0$, il percorso torna al punto di partenza, che si può scegliere a piacere.
- Se sono $2$, il percorso comincia in uno dei due e finisce nell'altro.
:::

La forza del teorema sta nella sproporzione fra domanda e risposta. La domanda parla di tutte le passeggiate possibili, che in una città grande sono più degli atomi dell'universo. La risposta chiede di contare quanti ponti ha ogni quartiere.

::: approfondimento Paradosso dell'amicizia
Prendi una rete di amicizie e scegli una persona a caso: ha in media $\bar d$ amici. Ora scegli una persona, e fra i suoi amici guardane uno. In media quello ne ha di più. Il motivo è che chi ha molti amici compare in molti elenchi, chi ne ha pochi in pochi. Contando ogni persona una volta per ciascun amico, la media diventa $\tfrac{\sum d^2}{\sum d}$, che supera $\tfrac{\sum d}{n}$ appena i gradi sono diversi fra loro. Il sociologo Scott Feld lo descrisse nel 1991. L'effetto ha usi pratici: per sorvegliare un'epidemia con pochi controlli conviene seguire gli amici di persone scelte a caso, che stanno più vicini al centro della rete e si ammalano prima.
:::

## Le dimostrazioni {#dimostrazione}

**Il lemma.** Si mettano due segni su ogni arco, uno a ciascuna estremità. Contando per archi i segni sono $2m$. Contando per nodi, sul nodo $v$ ce ne sono $\deg(v)$. I due conti riguardano gli stessi segni. Se i nodi dispari fossero in numero dispari, la somma dei gradi sarebbe dispari, e $2m$ è pari. $\square$

**La condizione è necessaria.** Sia dato un percorso che usa ogni arco una volta. Ogni passaggio per un nodo consuma due archi. Un nodo diverso dalla partenza e dall'arrivo ha quindi grado pari. Restano al più due nodi dispari. $\square$

**La condizione è sufficiente.** Tutti i gradi siano pari. Si parte da un nodo e si cammina su archi nuovi finché si può. Ci si ferma soltanto alla partenza: in ogni altro nodo, chi è entrato ha usato un numero dispari di archi, e ne resta almeno uno per uscire. Si è chiuso un giro. Se avanzano archi, il grafo è connesso, quindi uno di essi tocca il giro in un nodo $v$. Gli archi rimasti hanno ancora gradi pari: da $v$ si chiude un secondo giro e lo si inserisce nel primo al passaggio per $v$. Si ripete finché gli archi finiscono. Se i nodi dispari sono due, si aggiunge un arco fra loro, si trova il giro e poi si toglie l'arco: il giro si apre in un percorso fra i due. $\square$

## Esempi svolti {#esempi}

::: esempio Cammino euleriano su una figura
Cinque nodi: $P$ e $Q$ in basso, $S$ e $R$ sopra di loro, $T$ sul tetto. Otto archi: i quattro lati, le due diagonali, i due spioventi.

**I gradi.** $P$ e $Q$ hanno $3$, $R$ e $S$ hanno $4$, $T$ ha $2$. La somma è $16=2\cdot8$: il conto degli archi torna.

**La risposta.** Due nodi dispari: si parte da $P$ e si finisce in $Q$, o viceversa.

**Un percorso.** $P\,Q\,R\,P\,S\,R\,T\,S\,Q$. Usa $PQ,QR,RP,PS,SR,RT,TS,SQ$: otto archi, tutti diversi.
:::

::: esempio Problema del postino cinese
Le strade di un quartiere formano la casetta di prima. Lo spazzaneve deve passare in tutte e tornare al deposito in $T$. Quante strade percorre al minimo?

**Il giro perfetto manca.** Per tornare alla partenza servono tutti gradi pari, e $P$, $Q$ sono dispari.

**Il rimedio.** Ripassare una strada equivale a raddoppiare un arco. Raddoppiando $PQ$ i due gradi dispari diventano $4$, e tutti sono pari.

**La risposta.** Nove passaggi per otto strade. Con meno è impossibile, perché qualche ripetizione serve. È il problema del postino: con molti nodi dispari si cerca l'abbinamento a coppie che fa ripercorrere meno strada.
:::

Il programma controlla i gradi, costruisce il percorso inserendo un giro dentro l'altro, e conta per prova quanti percorsi ha la casetta.

```python Gradi, percorsi, amici
import random
from collections import Counter

def gradi(archi):
    return Counter(v for a in archi for v in a)

def percorso(archi):
    dispari = sorted(v for v, g in gradi(archi).items() if g % 2)
    if len(dispari) > 2:
        return dispari, None
    liberi, pila, via = list(archi), [(dispari or [archi[0][0]])[0]], []
    while pila:
        v = pila[-1]
        arco = next((a for a in liberi if v in a), None)
        if arco:
            liberi.remove(arco)
            pila.append(arco[1] if arco[0] == v else arco[0])
        else:
            via.append(pila.pop())
    return dispari, "".join(via)

def quanti(v, liberi):
    if not liberi:
        return 1
    return sum(quanti(a[1] if a[0] == v else a[0], liberi[:i] + liberi[i + 1:])
               for i, a in enumerate(liberi) if v in a)

casetta = "PQ QR RS PS PR QS ST RT".split()
print("Königsberg", *percorso("AB AB AC AC AD BD CD".split()))
print("casetta", *percorso(casetta))
print({v: quanti(v, casetta) for v in "PQRST"})

random.seed(8)
rete = [(0, 1)]
for v in range(2, 2000):
    rete += [(v, random.choice(random.choice(rete))) for _ in range(2)]
g = gradi(rete)
print(round(sum(g.values()) / len(g), 2), round(sum(d * d for d in g.values()) / sum(g.values()), 2))
>>> uscita
Königsberg ['A', 'B', 'C', 'D'] None
casetta ['P', 'Q'] QSTRPSRQP
{'P': 44, 'Q': 44, 'R': 0, 'S': 0, 'T': 0}
4.0 12.11
```

La casetta si disegna in $88$ modi, metà da ciascun angolo in basso. L'ultima riga simula una rete di duemila persone, in cui chi arriva fa amicizia più facilmente con chi è già popolare: la media degli amici degli amici è molte volte quella degli amici.

## Gli errori tipici {#errori}

::: errore Disegno confuso con struttura
Un quadrato con le diagonali e un triangolo con un punto al centro sembrano figure diverse. Hanno quattro nodi, tutti uniti fra loro: sono lo stesso grafo. Prima di confrontare due grafi si scrive l'elenco degli archi.
:::

::: errore Cammini euleriani e cammini hamiltoniani
Passare una volta per ogni **ponte** si decide contando i gradi. Passare una volta per ogni **quartiere** è un'altra domanda, detta problema di Hamilton, e per quella nessuno conosce un criterio altrettanto semplice. Due domande quasi uguali possono avere difficoltà lontanissime.
:::

::: errore Connessione trascurata
Due triangoli separati hanno tutti i gradi pari, eppure la matita non può saltare da uno all'altro. La condizione sui gradi vale quando gli archi stanno tutti in una sola parte.
:::

## Esercizi {#esercizi}

::: esercizio Numero di archi dai gradi [base]
In un gruppo di $12$ persone ognuna ha esattamente $5$ amici nel gruppo. Quante sono le amicizie? In un torneo con $8$ squadre in cui tutte giocano una volta con tutte, quante partite si giocano?
>>> soluzione
**Il gruppo.** La somma dei gradi è $60$, gli archi $30$.
---
**Il torneo.** Ogni nodo ha grado $7$: $\tfrac{8\cdot7}2=28$, che è anche $\binom82$.
:::

::: esercizio Esistenza di cammini euleriani dai gradi [base]
Quattro disegni connessi hanno questi gradi: a) $4,4,4,4,4$; b) $3,3,3,3$; c) $2,3,4,3,2$; d) $1,2,3,3,3$. Quali si tracciano senza staccare la penna? In quali si torna al punto di partenza? Qualcuno è impossibile come grafo?
>>> soluzione
**a)** Tutti pari: si traccia e si torna alla partenza. È la stella a cinque punte dentro il pentagono.
---
**b)** Quattro dispari: impossibile da tracciare. È il quadrato con le diagonali.
---
**c)** Due dispari: si traccia, da un nodo di grado $3$ all'altro.
---
**d)** La somma è $12$, pari, quindi il lemma lo permette. I dispari sono quattro, $1,3,3,3$: la penna si stacca.
:::

::: esercizio Ponti necessari per un cammino euleriano [medio]
Il sindaco vuole costruire il minor numero di ponti. Quanti ne servono perché la passeggiata esista? Quanti perché si possa anche tornare a casa? E se invece volesse demolirne uno?
>>> soluzione
**Per la passeggiata.** Uno. Un ponte nuovo fra due quartieri qualsiasi rende pari quei due, e ne restano due dispari.
---
**Per tornare a casa.** Due, su coppie disgiunte: per esempio $BC$ e $AD$. I gradi diventano $6,4,4,4$.
---
**Demolendo.** Anche togliere un ponte cambia la parità di due quartieri: basta uno qualsiasi, e la città resta connessa.
:::

::: esercizio Nodi con lo stesso grado [medio]
Dimostra che in ogni gruppo di almeno due persone ce ne sono due con lo stesso numero di amici nel gruppo.
>>> soluzione
**I valori possibili.** Con $n$ persone il grado va da $0$ a $n-1$: sono $n$ valori, quanti le persone. Il principio dei cassetti da solo si ferma qui.
---
**Due valori incompatibili.** Se qualcuno ha $n-1$ amici, è amico di tutti, e nessuno ne ha $0$. I valori $0$ e $n-1$ si escludono a vicenda.
---
**La conclusione.** I valori presenti sono al più $n-1$ per $n$ persone: due coincidono. $\square$
:::

::: esercizio Catena chiusa di tessere del domino [avanzato]
Le tessere del domino portano due numeri da $0$ a $6$, e ci sono tutte le coppie, doppioni compresi: sono $28$. Si possono mettere tutte in fila rispettando la regola che i numeri vicini siano uguali? E togliendo tutte le tessere con il $6$?
>>> soluzione
**La traduzione.** I numeri sono nodi, le tessere archi. Una fila è un percorso che usa ogni arco una volta. I doppioni sono archi che tornano sullo stesso nodo e contano due nel grado.
---
**Da $0$ a $6$.** Ogni numero è unito agli altri sei: grado $6+2=8$, pari. La fila esiste, e si chiude ad anello.
---
**Da $0$ a $5$.** Grado $5+2=7$ per tutti e sei i nodi: troppi dispari, la fila completa è impossibile.
---
**Quante se ne sistemano.** Togliendo una tessera si aggiustano due nodi. Ne bastano due, per esempio $0$–$1$ e $2$–$3$, per lasciare soltanto due dispari: $21-2=19$ tessere in fila.
:::

## Hai capito? {#domande}

::: domanda Successioni di gradi impossibili
Quale di questi elenchi di gradi è impossibile per qualunque grafo?
(x) $1,2,2,3,3$ | La somma è $11$, dispari, e dovrebbe essere il doppio degli archi.
( ) $2,2,2,2$ | È un quadrato.
( ) $1,1,1,3$ | È una stella con tre raggi.
:::

::: domanda Circuito euleriano di una rete stradale
Un camion deve percorrere ogni strada una volta e tornare al deposito. La rete è connessa. Che cosa deve valere?
( ) A ogni incrocio arrivano almeno quattro strade. | Anche un anello di strade, con due per incrocio, va benissimo.
(x) A ogni incrocio arriva un numero pari di strade. | Ogni volta che si entra si deve poter uscire.
( ) Gli incroci con un numero dispari di strade sono esattamente due. | In quel caso il percorso esiste, e finisce lontano dalla partenza.
:::

::: domanda Grado medio dei vicini
Perché in media gli amici di una persona hanno più amici di lei?
( ) Perché ognuno sottovaluta la propria popolarità. | Il fenomeno sta nei numeri, prima di ogni impressione.
( ) Perché le reti crescono nel tempo. | Accade anche in una rete ferma.
(x) Perché chi ha molti amici compare in molti elenchi di amici. | Contando per amicizie i nodi di grado alto pesano di più.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un grafo tiene i legami e dimentica forme, distanze e posizioni.
- La somma dei gradi è il doppio degli archi: i nodi dispari sono sempre in numero pari.
- Un percorso su tutti gli archi esiste, in un grafo connesso, quando i nodi dispari sono $0$ o $2$.
- Contare per nodi e contare per amicizie dà medie diverse.
:::

**Prima di questa lezione**: [Insiemi e operazioni](unit:insiemi-e-relazioni-1), [Inclusione ed esclusione](unit:combinatoria-3).

**Dopo questa lezione**: [Gradi, cammini, alberi](unit:grafi-e-alberi-2).

**Per approfondire**: R. Trudeau, *Introduction to Graph Theory*; A.-L. Barabási, *Link. La scienza delle reti*.
