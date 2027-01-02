---
unit: progettazione-di-algoritmi-4
titolo: Algoritmi di approssimazione
sottotitolo: Il giro del commesso viaggiatore e l'arte di rinunciare a qualcosa sapendo esattamente a che cosa
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Problema del commesso viaggiatore
Un corriere parte dal deposito, fa diciannove consegne e torna. In che ordine, per fare meno strada? I giri possibili sono $\tfrac{19!}2$, circa sessanta milioni di miliardi: controllandone un miliardo al secondo ci vogliono due anni. Con dieci consegne in più, il tempo supera di molto l'età dell'universo. Nessuno ha mai trovato un metodo veloce che dia **sempre** il giro migliore, e si pensa che non esista. Eppure i corrieri partono ogni mattina. Che cosa si fa?
:::

Si rinuncia a qualcosa. Le possibilità sono tre: tempo, ottimalità, garanzia. Questa lezione le prova tutte e tre sullo stesso problema.

## L'idea in parole {#idea}

::: idea Tre modi di fare la valigia
La valigia perfetta esiste, e cercarla provando ogni disposizione farebbe perdere il treno. Puoi essere **furbo**: scarti in blocco interi gruppi di tentativi appena capisci che finiranno peggio di quanto hai già. Puoi accontentarti **con un certificato**: una valigia al più grande il doppio della migliore, e lo sai per certo. Oppure ti fidi dell'**esperienza**: butti dentro tutto, poi scambi due cose finché si chiude meglio. Di solito riesce benissimo, senza promesse.
:::

Sono la ricerca con **potatura**, l'algoritmo di **approssimazione** e l'**euristica**.

L'analogia ha due limiti.

- Di una valigia si vede a occhio se è fatta bene. Di un giro di cento città no: per dire quanto è buono serve un **confronto** con un numero che l'ottimo non può battere.
- Una valigia un poco più grande costa poco. Per un'azienda con mille furgoni l'uno per cento di strada in meno vale milioni.

## L'esperimento guidato {#esperimento}

::: previsione Euristica del vicino più prossimo
Dal deposito vai alla consegna più vicina, da lì alla più vicina fra le rimaste, e così via, poi torni. Con mille consegne sparse a caso, com'è il giro, di solito?
( ) Il migliore possibile.
(x) Un quarto più lungo del migliore, circa, con un ritorno molto lungo.
( ) Dieci volte più lungo.
( ) Lungo come un giro a caso.
>>> esito
Le prime tappe sono corte. Alla fine restano le città lasciate indietro, sparse agli angoli, e si paga tutto insieme. Su molti punti a caso l'eccesso è in media intorno al venticinque per cento, su una decina è più piccolo, e in casi costruiti apposta cresce senza limite.
:::

::: laboratorio progetto
{"vista":"giro","citta":[[65,75],[40,30],[10,15],[5,80],[65,10],[25,85],[30,10],[30,45],[75,55]],"scelte":[{"nome":"sempre alla più vicina","metodo":"vicino"},{"nome":"seguendo l'albero","metodo":"albero"}]}
---
Vai avanti: a ogni passo due tratti vengono sostituiti da altri due più corti. Da quale partenza si arriva al giro migliore? Prova a spostare una città: succede sempre lo stesso?
:::

Dalla prima partenza si scende dal $28\%$ in più all'$1{,}4\%$, e lì ci si ferma: ogni scambio di due tratti peggiora, eppure un giro migliore esiste. È un **minimo locale**. Dalla seconda, che cominciava meglio, si arriva in fondo. Con altre città può andare al contrario.

## Il formalismo {#formalismo}

::: definizione Algoritmo di approssimazione
In un problema di minimo, un algoritmo veloce è una **$\rho$-approssimazione** se su ogni ingresso dà una soluzione di costo al più $\rho$ volte quello ottimo, $OPT$. Un'**euristica** dà soluzioni di solito buone, senza un fattore dimostrato.
:::

Per dimostrare un fattore senza conoscere $OPT$ serve un **limite dal basso** facile da calcolare. Per i giri ce n'è uno bellissimo: togliendo un tratto da un giro resta un albero che collega tutte le città, quindi $OPT$ è almeno il peso dell'albero di costo **minimo**, che si trova in un attimo.

::: lettura Dall'albero al giro
{"w":400,"h":196,"items":[{"t":"line","p":[28.3,106.6,65.7,91.4],"c":"force3","w":3,"parte":"a"},{"t":"line","p":[27.6,114.8,76.4,145.2],"c":"force3","w":3,"parte":"a"},{"t":"line","p":[78.1,80.0,97.9,42.0],"c":"force3","w":3,"parte":"a"},{"t":"line","p":[83.0,88.9,147.0,95.1],"c":"force3","w":3,"parte":"a"},{"t":"circle","p":[20,110,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[74,88,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[84,150,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[102,34,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[156,96,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[88,182],"s":"l'albero","c":"force3","size":15,"parte":"a"},{"t":"line","p":[252.3,106.6,289.7,91.4],"c":"muted","w":1.6,"dash":true,"parte":"a"},{"t":"line","p":[251.6,114.8,300.4,145.2],"c":"muted","w":1.6,"dash":true,"parte":"a"},{"t":"line","p":[302.1,80.0,321.9,42.0],"c":"muted","w":1.6,"dash":true,"parte":"a"},{"t":"line","p":[307.0,88.9,371.0,95.1],"c":"muted","w":1.6,"dash":true,"parte":"a"},{"t":"arrow","p":[251.41600935399035,101.56852299522625,286.8160093539903,87.16852299522624],"c":"force","w":2.4,"parte":"g"},{"t":"arrow","p":[298.16271244126443,76.79555231756274,316.9627124412644,40.59555231756274],"c":"force","w":2.4,"parte":"g"},{"t":"arrow","p":[333.2,42.3,372.8,87.7],"c":"force","w":2.4,"parte":"g"},{"t":"arrow","p":[371.2,102.6,316.8,143.4],"c":"force","w":2.4,"parte":"g"},{"t":"arrow","p":[298.7,144.2,253.3,115.8],"c":"force","w":2.4,"parte":"g"},{"t":"circle","p":[244,110,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[298,88,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[308,150,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[326,34,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"circle","p":[380,96,6],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[312,182],"s":"il giro","c":"force","size":15,"parte":"g"},{"t":"arrow","p":[178,100,226,100],"c":"muted","w":2.2,"parte":"d"}]}
---
$$\parte{a}{\text{albero}}\;\le\;OPT\;\le\;\parte{g}{\text{giro}}\;\le\;\parte{d}{2\cdot\text{albero}}$$

[a] $\text{albero}$ : l'albero di costo minimo: sta sotto ogni giro
[d] $2$ : camminando intorno all'albero ogni ramo si percorre due volte
[g] $\text{giro}$ : si salta dritti alla prossima città mai vista: una scorciatoia è sempre più corta
:::

::: legge Approssimazione con fattore due
Se le distanze rispettano la **disuguaglianza triangolare**, $d(a,c)\le d(a,b)+d(b,c)$, il giro ottenuto visitando l'albero di costo minimo in profondità e saltando le città già viste è lungo al più $2\,OPT$.
:::

**Migliorare con gli scambi.** Si tolgono due tratti $a\to b$ e $c\to d$, si rovescia il pezzo in mezzo, e si ricuce con $a\to c$ e $b\to d$. Se accorcia si tiene. Si va avanti finché nessuna coppia aiuta. In pratica si arriva al cinque per cento dall'ottimo, e versioni più ricche scendono sotto il due.

**Essere esatti e furbi.** Si costruisce il giro una città alla volta, come un albero di scelte. A ogni punto si calcola un limite dal basso: la strada fatta, più il minimo che resta da fare. Se supera il miglior giro già trovato, tutto quel ramo si **pota**. Il caso peggiore resta terribile, e la potatura porta da venti a qualche centinaio di città; con idee molto più raffinate si è arrivati a decine di migliaia.

| Metodo | Tempo | Che cosa promette |
|---|---|---|
| tutti i giri | $\tfrac{(n-1)!}2$ | l'ottimo |
| tabella sui sottoinsiemi | $n^22^n$ | l'ottimo |
| albero e scorciatoie | $n^2$ | al più $2\,OPT$ |
| la più vicina, poi scambi | poche volte $n^2$ | niente, e va bene |

::: approfondimento Problema delle quarantanove città
Nel $1954$ George Dantzig, Delbert Fulkerson e Selmer Johnson presero una città per ognuno degli Stati Uniti di allora, più Washington: quarantanove. Stesero uno spago su una carta e trovarono un buon giro. Poi scrissero disuguaglianze che ogni giro deve rispettare, e a mano, aggiungendone poche per volta, dimostrarono che quello spago era il più corto possibile. Nel $2006$ lo stesso metodo, cresciuto per cinquant'anni, trovò il giro ottimo fra $85\,900$ punti di un circuito. Sul lato delle garanzie, Nicos Christofides scese nel $1976$ da $2$ a $\tfrac32$. Per quarantaquattro anni nessuno fece meglio. Nel $2020$ tre ricercatori hanno abbassato quel fattore di un numero con trentacinque zeri dopo la virgola: quasi niente, e una porta che si credeva chiusa si è aperta.
:::

## Le dimostrazioni {#dimostrazione}

**L'albero sta sotto.** Un giro ottimo senza un tratto è un cammino che tocca tutte le città: un albero che le collega. Il suo peso è almeno quello dell'albero minimo $A$. Quindi $A\le OPT$. $\square$

**Il giro sta sopra di poco.** Camminando intorno all'albero, tenendo la mano sul muro, si percorre ogni ramo una volta all'andata e una al ritorno: $2A$. Questa passeggiata tocca ogni città, alcune più volte. Leggendo le città nell'ordine della **prima** visita e andando dritti dall'una alla successiva si sostituisce ogni tratto di passeggiata con una linea diretta. Per la disuguaglianza triangolare, applicata più volte, la linea diretta è lunga al più quanto il tratto. Il giro costa al più $2A\le2\,OPT$. $\square$

## Esempi svolti {#esempi}

::: esempio Stima della qualità di una soluzione
Su trenta città l'albero minimo pesa $410$ km. Con gli scambi hai trovato un giro di $498$ km. Quanto può essere lontano dal migliore?

**Il limite.** $OPT\ge410$.

**Il rapporto.** $\tfrac{498}{410}\approx1{,}215$: al più il $21{,}5\%$ in più, garantito.

**In realtà.** L'albero di solito sta parecchio sotto il giro migliore, quindi l'eccesso vero è molto minore. Un limite dal basso più alto darebbe un certificato più bello, **con lo stesso giro**: metà del lavoro sui problemi difficili è migliorare i limiti.
:::

::: esempio Bilanciamento del carico fra macchine
Lavori di durata $5,5,4,4,3,3,3$ su $3$ macchine uguali. Si dà ogni lavoro alla macchina più libera. Quando si finisce? Quanto si può sbagliare?

**In quest'ordine.** $5,5,4$; poi $4$ alla terza ($8$), $3$ e $3$ alle prime due ($8,8$), $3$ a una qualunque: $11$.

**I limiti.** Il totale è $27$: almeno $9$ ore. L'ottimo le raggiunge: $5+4$, $5+4$, $3+3+3$.

**La garanzia.** La macchina che finisce ultima era la più libera quando ha ricevuto l'ultimo lavoro: fino a lì aveva al più la media, che è $\le OPT$, e quel lavoro è $\le OPT$. In tutto al più $2\,OPT$. Qui il rapporto è $\tfrac{11}9$.
:::

Il programma confronta i metodi con l'ottimo vero su quaranta gruppi di nove città, e conta quanti rami visita la ricerca con potatura.

```python Quanto si perde
import random
from math import dist, factorial

def lungo(g, C):
    return sum(dist(C[a], C[b]) for a, b in zip(g, g[1:] + g[:1]))

def piu_vicina(C):
    g, resto = [0], set(range(1, len(C)))
    while resto:
        g.append(min(resto, key=lambda k: dist(C[g[-1]], C[k])))
        resto.remove(g[-1])
    return g

def albero(C):
    figli, fuori, peso = {0: []}, set(range(1, len(C))), 0
    while fuori:
        a, b = min(((a, b) for a in figli for b in fuori), key=lambda t: dist(C[t[0]], C[t[1]]))
        figli[a].append(b)
        figli[b] = []
        fuori.remove(b)
        peso += dist(C[a], C[b])
    visita = lambda a: [a] + [x for b in figli[a] for x in visita(b)]
    return visita(0), peso

def scambi(g, C):
    n, meglio = len(g), True
    while meglio:
        meglio = False
        for i in range(n - 1):
            for j in range(i + 1, n):
                h = g[: i + 1] + g[i + 1 : j + 1][::-1] + g[j + 1 :]
                if lungo(h, C) < lungo(g, C) - 1e-9:
                    g, meglio = h, True
    return g

def esatto(C, record):
    rami, n = 0, len(C)

    def prova(g, fatti):
        nonlocal record, rami
        rami += 1
        resto = [k for k in range(n) if k not in g]
        if not resto:
            record = min(record, fatti + dist(C[g[-1]], C[0]))
            return
        limite = fatti + sum(min(dist(C[a], C[b]) for b in range(n) if b != a) for a in resto)
        if limite < record - 1e-9:
            for k in sorted(resto, key=lambda k: dist(C[g[-1]], C[k])):
                prova(g + [k], fatti + dist(C[g[-1]], C[k]))

    prova([0], 0)
    return record, rami

random.seed(1954)
S = dict.fromkeys(["albero minimo", "la più vicina", "giro dell'albero", "poi gli scambi"], 0)
visti = 0
for _ in range(40):
    C = [(random.random(), random.random()) for _ in range(9)]
    v, (a, peso) = piu_vicina(C), albero(C)
    s = lungo(scambi(v, C), C)
    ottimo, r = esatto(C, s)
    visti += r
    for k, x in zip(S, (peso, lungo(v, C), lungo(a, C), s)):
        S[k] += x / ottimo / 40
for k, x in S.items():
    print(f"{k:18}{x:6.3f}")
print("rami visitati:", visti // 40, "su", sum(factorial(8) // factorial(8 - k) for k in range(9)))
>>> uscita
albero minimo      0.713
la più vicina      1.104
giro dell'albero   1.138
poi gli scambi     1.002
rami visitati: 12469 su 109601
```

L'albero sta sotto l'ottimo, i due giri rapidi poco sopra, gli scambi quasi lo toccano. La potatura guarda una piccola parte dell'albero delle scelte, e dà la certezza.

## Gli errori tipici {#errori}

::: errore Qualità dichiarata senza un limite
Un giro di $498$ km può essere eccellente o pessimo. Senza un limite dal basso, o un altro metodo, il numero da solo è muto.
:::

::: errore Minimo locale creduto globale
Quando nessuno scambio aiuta, si è in fondo a **una** valle. Si riparte da altri giri, o si accetta ogni tanto un passo in salita, e si tiene il migliore trovato.
:::

::: errore Disuguaglianza triangolare non verificata
Con i prezzi dei biglietti aerei un volo diretto può costare più di due voli con scalo. Allora la garanzia del doppio cade, perché le scorciatoie possono allungare.
:::

## Esercizi {#esercizi}

::: esercizio Numero di percorsi chiusi [base]
Quanti giri diversi ci sono fra $5$ città? E fra $10$? A un miliardo al secondo, quanto si impiega per $15$?
>>> soluzione
**La formula.** Fissata la partenza, $(n-1)!$ ordini, e ogni giro è contato nei due versi: $\tfrac{(n-1)!}2$. Quindi $12$ e $181\,440$.
---
**Quindici.** $\tfrac{14!}2\approx4{,}36\cdot10^{10}$: quarantaquattro secondi.
:::

::: esercizio Caso sfavorevole del vicino più prossimo [base]
Le città sono sui chilometri $0,1,-2,5$ di una strada dritta, e si parte da $0$. Quanto è lungo il giro della più vicina? E il migliore? Trova la regola generale.
>>> soluzione
**La più vicina.** $0\to1\to-2\to5\to0$: $1+3+7+5=16$. Da $1$ la città a $-2$ dista $3$, quella a $5$ ne dista $4$.
---
**Il migliore.** Fino a un estremo, poi all'altro, poi a casa: $2\cdot7=14$. In generale il doppio della distanza fra gli estremi, perché ogni punto intermedio va attraversato almeno due volte.
:::

::: esercizio Ordine dei lavori e carico massimo [medio]
Sulle macchine dell'esempio prova i lavori nell'ordine $3,3,3,4,4,5,5$, sempre alla macchina più libera. Quando si finisce? Perché conviene cominciare dai lavori lunghi?
>>> soluzione
**Dal piccolo.** $3,3,3$; $4$ e $4$: $7,7,3$; $5$ alla terza: $8$; $5$ a una da $7$: $12$.
---
**Il confronto.** $12$ contro $11$ dell'ordine decrescente, e $9$ dell'ottimo.
---
**Perché.** Il guaio lo fa un lavoro lungo arrivato alla fine, quando le macchine sono pari. Mettendo i grandi per primi l'ultimo lavoro è piccolo: la garanzia migliora da $2$ a $\tfrac43$, e si dimostra.
:::

::: esercizio Eliminazione di un incrocio [medio]
In un giro nel piano due tratti $a\to b$ e $c\to d$ si incrociano in un punto $x$. Dimostra che sostituendoli con $a\to c$ e $b\to d$ il giro si accorcia. Che cosa segue sul giro migliore?
>>> soluzione
**Le disuguaglianze.** $|ac|<|ax|+|xc|$ e $|bd|<|bx|+|xd|$, strette perché i punti non sono allineati.
---
**La somma.** $|ac|+|bd|<|ax|+|xb|+|cx|+|xd|=|ab|+|cd|$. Rovesciando il pezzo fra $b$ e $c$ il giro resta un giro solo.
---
**La conseguenza.** Il giro migliore nel piano è senza incroci. Il contrario è falso: un giro senza incroci può essere lungo.
:::

::: esercizio Inapprossimabilità senza disuguaglianza triangolare [avanzato]
Un **ciclo hamiltoniano** di un grafo è un giro che tocca ogni nodo una volta sola, usando soltanto archi del grafo. Decidere se esiste è un problema per cui nessuno conosce un metodo veloce. Supponi che esista una $\rho$-approssimazione veloce per i giri con distanze **qualunque**. Costruisci distanze che le facciano decidere se un grafo ha un ciclo hamiltoniano. Che cosa concludi?
>>> soluzione
**Le distanze.** Fra due nodi collegati nel grafo $1$, fra gli altri $\rho n+1$.
---
**I due casi.** Se il ciclo esiste, $OPT=n$, e l'algoritmo dà un giro lungo al più $\rho n$. Se il ciclo manca, ogni giro usa almeno una distanza grande e costa più di $\rho n$.
---
**La decisione.** Basta guardare se il risultato supera $\rho n$: il problema difficile sarebbe risolto in fretta. Quindi una tale approssimazione, per qualunque $\rho$, è impossibile quanto un metodo veloce per i cicli hamiltoniani. È una **riduzione**, il ragionamento su cui poggia tutta l'informatica teorica. $\square$
:::

## Hai capito? {#domande}

::: domanda Significato di un fattore di approssimazione
Un algoritmo è una $\tfrac32$-approssimazione per un problema di minimo. Che cosa è certo?
(x) Che il costo trovato è sempre al più una volta e mezza quello ottimo. | Anche se l'ottimo resta sconosciuto.
( ) Che sbaglia sempre del $50\%$. | È il caso peggiore, e spesso fa molto meglio.
( ) Che trova l'ottimo in due casi su tre. | Il fattore riguarda il costo, e vale su ogni ingresso.
:::

::: domanda Utilità di un limite inferiore
Hai un giro di $120$ km e sai che ogni giro è lungo almeno $100$. Che cosa puoi dire?
( ) Che esiste un giro da $110$. | Nessuna delle due informazioni lo assicura.
( ) Che il migliore è lungo $100$ km. | Il limite può essere irraggiungibile.
(x) Che il tuo è al più il $20\%$ sopra il migliore. | $OPT\ge100$, quindi $\tfrac{120}{OPT}\le1{,}2$.
:::

::: domanda Potatura nella ricerca esatta
Quando la ricerca esatta può abbandonare un gruppo di giri senza esaminarli?
( ) Quando i primi tratti sembrano lunghi. | Un inizio lungo può finire bene.
( ) Quando ne ha già visti abbastanza. | Perderebbe la garanzia dell'ottimo.
(x) Quando un limite dal basso per tutto il gruppo supera il miglior giro noto. | Nessuno di loro può vincere.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per certi problemi nessuno conosce un metodo veloce ed esatto: si sceglie a che cosa rinunciare.
- Un'approssimazione ha un fattore dimostrato, grazie a un limite dal basso.
- Gli scambi locali migliorano molto, e si fermano in minimi locali.
- La potatura resta esatta e guarda una piccola parte dei casi.
:::

**Prima di questa lezione**: [Cammini, ordini, flussi](unit:progettazione-di-algoritmi-3), [Visite, alberi di copertura, colorazioni](unit:grafi-e-alberi-3).

**Dopo questa lezione**: [Minimi e punti critici](unit:ottimizzazione-libera-e-vincolata-1) mostra i minimi locali nel continuo.

**Per approfondire**: W. J. Cook, *In Pursuit of the Traveling Salesman*, 2012; V. V. Vazirani, *Approximation Algorithms*, i primi capitoli.
