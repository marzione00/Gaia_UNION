---
unit: integrali-multipli-1
titolo: Integrale doppio e teorema di Fubini
sottotitolo: Dalle strisce alle colonne, e dalle colonne alle sezioni
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Volume di pioggia su un'area
Un temporale passa su una valle larga tre chilometri e profonda due. I pluviometri dicono che a ovest sono caduti trenta millimetri, a est quaranta, e che verso nord la pioggia cala. Il lago a fondovalle deve ricevere tutta quell'acqua. Quanti metri cubi?
:::

Con una pioggia uniforme basterebbe una moltiplicazione: altezza per area. Qui l'altezza cambia da punto a punto, in due direzioni. Il problema è quello dell'area sotto una curva, salito di una dimensione: sopra una regione del piano c'è un tetto irregolare, e serve il volume che sta sotto. La sorpresa è che per trovarlo non occorre una teoria nuova. Basta saper integrare una variabile alla volta.

## L'idea in parole {#idea}

::: idea Una pagnotta si misura in due modi
Si può tagliare la pagnotta a cubetti e sommare i volumi delle colonnine. Oppure tagliarla a fette, misurare l'area di ogni fetta e sommare le fette. Il pane è lo stesso, e i due conti danno lo stesso numero. Il primo modo **definisce** il volume, il secondo lo **calcola**.
:::

Le colonne sono l'erede naturale delle strisce di Riemann. Si copre la base con una scacchiera di quadratini, su ognuno si alza una colonna con l'altezza che il tetto ha in quel punto, e si sommano i volumi. Rimpicciolendo i quadratini gli scalini si confondono con il tetto.

Le fette sono il trucco. Fissata una posizione $x$, la sezione è una figura piana, e la sua area è un integrale ordinario in $y$. Quell'area dipende da $x$: è una funzione di una variabile sola, e sommarla lungo $x$ è un altro integrale ordinario. Un problema a due dimensioni è diventato due problemi a una.

L'analogia della pagnotta ha due limiti.

- Il tetto può scendere sotto la base. In quel caso le colonne contano come volumi negativi, e l'integrale dà la differenza fra ciò che sta sopra e ciò che sta sotto.
- L'altezza può essere tutt'altro che una lunghezza: una densità, una temperatura, una probabilità. Allora l'integrale è una massa, una media, la probabilità di un evento.

## L'esperimento guidato {#esperimento}

::: previsione Stima del volume con poche colonne
Il tetto $4-x^2-y^2$ copre un quadrato di lato $1$. Il volume esatto è $3{,}333$. Usando **una** sola colonna, con l'altezza presa al centro, si ottiene:
( ) circa $2{,}5$
(x) $3{,}5$
( ) circa $5$
>>> esito
Al centro, in $(0{,}5;\,0{,}5)$, il tetto è alto $3{,}5$. L'errore è del $5\%$ con una colonna, e si divide per quattro ogni volta che si dimezza il lato: $3{,}375$ con quattro colonne, $3{,}344$ con sedici. Il centro della cella compensa quasi tutto ciò che sporge con ciò che manca.
:::

::: laboratorio doppi
{"f":"4-x^2-y^2","x":[0,1],"y":[0,1],"n":2,"scelte":[{"nome":"un tetto a cupola","f":"4-x^2-y^2","x":[0,1],"y":[0,1],"n":2},{"nome":"la pioggia nella valle","f":"30+4*x-2*y","x":[0,3],"y":[0,2],"n":3},{"nome":"colline","f":"2+sin(3*x)*cos(2*y)","x":[-1.5,1.5],"y":[-1.5,1.5],"n":6},{"nome":"sopra e sotto","f":"x*y","x":[-1,1],"y":[-1,1],"n":8}]}
---
Aumenta le colonne e guarda gli scalini fondersi nella rete arancione. Con la pioggia, quante colonne servono per avere il volume esatto? Perché? Nell'ultima scelta gira la vista: dove sono le colonne rosse, e perché la somma è zero?
:::

Per la pioggia ne basta una: su un tetto piano l'altezza al centro è la media esatta. In «sopra e sotto» i quattro angoli si compensano due a due. Il volume di pane, senza segno, sarebbe $1$; l'integrale è $0$.

## Il formalismo {#formalismo}

::: definizione Integrale doppio
Si divide il rettangolo $R=[a,b]\times[c,d]$ in celle di lati $\Delta x$, $\Delta y$, e in ciascuna si sceglie un punto. Se le somme

$$\sum_{i,j}f(x_i,y_j)\,\Delta x\,\Delta y$$

si avvicinano a un numero quando le celle rimpiccioliscono, comunque si scelgano i punti, quel numero è $\iint_Rf\,dA$. Per una $f$ continua accade sempre.
:::

::: lettura Una colonna, una fetta
{"w":412,"h":282,"items":[{"t":"poly","pts":[[66,216],[288.0,255.0],[364.0,201.0],[142.0,162.0]],"close":true,"c":"muted","w":1.6},{"t":"line","p":[103.0,222.5,179.0,168.5],"c":"muted","w":1},{"t":"line","p":[140.0,229.0,216.0,175.0],"c":"muted","w":1},{"t":"line","p":[177.0,235.5,253.0,181.5],"c":"muted","w":1},{"t":"line","p":[214.0,242.0,290.0,188.0],"c":"muted","w":1},{"t":"line","p":[251.0,248.5,327.0,194.5],"c":"muted","w":1},{"t":"line","p":[85.0,202.5,307.0,241.5],"c":"muted","w":1},{"t":"line","p":[104.0,189.0,326.0,228.0],"c":"muted","w":1},{"t":"line","p":[123.0,175.5,345.0,214.5],"c":"muted","w":1},{"t":"poly","pts":[[232.5,245.2],[232.5,117.1],[235.7,114.9],[238.8,113.0],[242.0,111.4],[245.2,109.9],[248.3,108.6],[251.5,107.6],[254.7,106.7],[257.8,106.0],[261.0,105.5],[264.2,105.1],[267.3,104.8],[270.5,104.6],[273.7,104.4],[276.8,104.3],[280.0,104.2],[283.2,104.1],[286.3,103.9],[289.5,103.7],[292.7,103.4],[295.8,103.0],[299.0,102.4],[302.2,101.7],[305.3,100.9],[308.5,99.8],[308.5,191.2]],"close":true,"c":"force2","w":2.8,"parte":"s"},{"t":"line","p":[242.0,238.5,242.0,111.4],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[251.5,231.8,251.5,107.6],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[261.0,225.0,261.0,105.5],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[270.5,218.2,270.5,104.6],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[280.0,211.5,280.0,104.2],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[289.5,204.8,289.5,103.7],"c":"force2","w":1,"parte":"s"},{"t":"line","p":[299.0,198.0,299.0,102.4],"c":"force2","w":1,"parte":"s"},{"t":"poly","pts":[[122.0,209.0],[159.0,215.5],[178.0,202.0],[141.0,195.5]],"close":true,"c":"force3","w":2.8,"parte":"b"},{"t":"poly","pts":[[122.0,73.9],[159.0,80.4],[178.0,66.9],[141.0,60.4]],"close":true,"c":"force","w":2.8,"parte":"h"},{"t":"line","p":[122.0,209.0,122.0,73.9],"c":"force","w":2.4,"parte":"h"},{"t":"line","p":[159.0,215.5,159.0,80.4],"c":"force","w":2.4,"parte":"h"},{"t":"line","p":[178.0,202.0,178.0,66.9],"c":"force","w":2.4,"parte":"h"},{"t":"line","p":[141.0,195.5,141.0,60.4],"c":"force","w":2.4,"parte":"h"},{"t":"poly","pts":[[66.0,84.9],[73.4,83.9],[80.8,83.1],[88.2,82.4],[95.6,81.9],[103.0,81.6],[110.4,81.5],[117.8,81.7],[125.2,82.2],[132.6,82.9],[140.0,83.9],[147.4,85.1],[154.8,86.7],[162.2,88.5],[169.6,90.6],[177.0,92.9],[184.4,95.5],[191.8,98.3],[199.2,101.4],[206.6,104.6],[214.0,108.0],[221.4,111.5],[228.8,115.2],[236.2,118.9],[243.6,122.8],[251.0,126.6],[258.4,130.4],[265.8,134.2],[273.2,138.0],[280.6,141.6],[288.0,145.1]],"c":"muted","w":1.3},{"t":"poly","pts":[[85.0,75.4],[92.4,74.5],[99.8,73.6],[107.2,72.9],[114.6,72.4],[122.0,72.1],[129.4,72.1],[136.8,72.3],[144.2,72.7],[151.6,73.4],[159.0,74.4],[166.4,75.7],[173.8,77.2],[181.2,79.0],[188.6,81.1],[196.0,83.4],[203.4,86.0],[210.8,88.9],[218.2,91.9],[225.6,95.1],[233.0,98.5],[240.4,102.1],[247.8,105.7],[255.2,109.5],[262.6,113.3],[270.0,117.1],[277.4,121.0],[284.8,124.8],[292.2,128.5],[299.6,132.2],[307.0,135.7]],"c":"muted","w":1.3},{"t":"poly","pts":[[104.0,72.4],[111.4,71.4],[118.8,70.6],[126.2,69.9],[133.6,69.4],[141.0,69.1],[148.4,69.1],[155.8,69.2],[163.2,69.7],[170.6,70.4],[178.0,71.4],[185.4,72.6],[192.8,74.2],[200.2,76.0],[207.6,78.1],[215.0,80.4],[222.4,83.0],[229.8,85.8],[237.2,88.9],[244.6,92.1],[252.0,95.5],[259.4,99.0],[266.8,102.7],[274.2,106.5],[281.6,110.3],[289.0,114.1],[296.4,117.9],[303.8,121.7],[311.2,125.5],[318.6,129.1],[326.0,132.6]],"c":"muted","w":1.3},{"t":"poly","pts":[[123.0,71.5],[130.4,70.6],[137.8,69.7],[145.2,69.0],[152.6,68.5],[160.0,68.2],[167.4,68.2],[174.8,68.4],[182.2,68.8],[189.6,69.5],[197.0,70.5],[204.4,71.7],[211.8,73.3],[219.2,75.1],[226.6,77.2],[234.0,79.5],[241.4,82.1],[248.8,84.9],[256.2,88.0],[263.6,91.2],[271.0,94.6],[278.4,98.2],[285.8,101.8],[293.2,105.6],[300.6,109.4],[308.0,113.2],[315.4,117.1],[322.8,120.9],[330.2,124.6],[337.6,128.2],[345.0,131.8]],"c":"muted","w":1.3},{"t":"poly","pts":[[142.0,67.7],[149.4,66.7],[156.8,65.8],[164.2,65.2],[171.6,64.7],[179.0,64.4],[186.4,64.3],[193.8,64.5],[201.2,64.9],[208.6,65.6],[216.0,66.6],[223.4,67.9],[230.8,69.4],[238.2,71.2],[245.6,73.3],[253.0,75.7],[260.4,78.3],[267.8,81.1],[275.2,84.1],[282.6,87.4],[290.0,90.8],[297.4,94.3],[304.8,98.0],[312.2,101.7],[319.6,105.5],[327.0,109.4],[334.4,113.2],[341.8,117.0],[349.2,120.7],[356.6,124.4],[364.0,127.9]],"c":"muted","w":1.3},{"t":"poly","pts":[[66.0,84.9],[69.8,82.4],[73.6,80.2],[77.4,78.3],[81.2,76.7],[85.0,75.4],[88.8,74.4],[92.6,73.7],[96.4,73.1],[100.2,72.7],[104.0,72.4],[107.8,72.2],[111.6,72.1],[115.4,72.0],[119.2,71.8],[123.0,71.5],[126.8,71.2],[130.6,70.6],[134.4,69.9],[138.2,68.9],[142.0,67.7]],"c":"muted","w":1.3},{"t":"poly","pts":[[121.5,81.9],[125.3,79.4],[129.1,77.2],[132.9,75.3],[136.7,73.7],[140.5,72.5],[144.3,71.4],[148.1,70.7],[151.9,70.1],[155.7,69.7],[159.5,69.4],[163.3,69.2],[167.1,69.1],[170.9,69.0],[174.7,68.8],[178.5,68.5],[182.3,68.2],[186.1,67.6],[189.9,66.9],[193.7,65.9],[197.5,64.7]],"c":"muted","w":1.3},{"t":"poly","pts":[[177.0,92.9],[180.8,90.4],[184.6,88.2],[188.4,86.3],[192.2,84.7],[196.0,83.4],[199.8,82.4],[203.6,81.6],[207.4,81.1],[211.2,80.7],[215.0,80.4],[218.8,80.2],[222.6,80.1],[226.4,80.0],[230.2,79.8],[234.0,79.5],[237.8,79.2],[241.6,78.6],[245.4,77.9],[249.2,76.9],[253.0,75.7]],"c":"muted","w":1.3},{"t":"poly","pts":[[232.5,117.1],[236.3,114.5],[240.1,112.3],[243.9,110.5],[247.7,108.9],[251.5,107.6],[255.3,106.6],[259.1,105.8],[262.9,105.2],[266.7,104.8],[270.5,104.6],[274.3,104.4],[278.1,104.3],[281.9,104.1],[285.7,103.9],[289.5,103.7],[293.3,103.3],[297.1,102.8],[300.9,102.0],[304.7,101.1],[308.5,99.8]],"c":"muted","w":1.3},{"t":"poly","pts":[[288.0,145.1],[291.8,142.6],[295.6,140.4],[299.4,138.5],[303.2,137.0],[307.0,135.7],[310.8,134.7],[314.6,133.9],[318.4,133.3],[322.2,132.9],[326.0,132.6],[329.8,132.5],[333.6,132.3],[337.4,132.2],[341.2,132.0],[345.0,131.8],[348.8,131.4],[352.6,130.9],[356.4,130.1],[360.2,129.1],[364.0,127.9]],"c":"muted","w":1.3},{"t":"text","p":[116,236],"s":"Δx Δy","c":"force3","size":16,"parte":"b"},{"t":"text","p":[84,128],"s":"f","c":"force","size":19,"i":true,"parte":"h"},{"t":"text","p":[330,176],"s":"A(x)","c":"force2","size":17,"parte":"s"},{"t":"text","p":[300,272],"s":"x","c":"muted","size":17,"i":true},{"t":"text","p":[380,214],"s":"y","c":"muted","size":17,"i":true}]}
---
$$\iint_Rf\,dA\approx\sum\parte{h}{f(x_i,y_j)}\,\parte{b}{\Delta x\,\Delta y}\qquad\parte{s}{A(x)=\int_c^df(x,y)\,dy}$$

[b] $\Delta x\,\Delta y$ : l'area della base di una colonna, che nel limite si scrive $dA$
[h] $f(x_i,y_j)$ : l'altezza del tetto sopra la cella
[s] $A(x)$ : l'area di una fetta: $x$ è ferma, si integra in $y$
:::

::: legge Teorema di Fubini, sul rettangolo
Se $f$ è continua su $[a,b]\times[c,d]$,

$$\iint_Rf\,dA=\int_a^b\!\left(\int_c^df(x,y)\,dy\right)\!dx=\int_c^d\!\left(\int_a^bf(x,y)\,dx\right)\!dy.$$
:::

Si calcola dall'interno. Nell'integrale interno l'altra variabile è un numero fermo, come nelle derivate parziali. Il risultato contiene soltanto la variabile esterna, e l'integrale esterno dà un numero.

Valgono le regole di sempre: l'integrale di una somma è la somma degli integrali, le costanti escono, una funzione più grande ha integrale più grande. Una scorciatoia si usa spesso: se $f(x,y)=g(x)\,h(y)$ su un rettangolo, l'integrale si spezza in un prodotto,

$$\iint_Rg(x)\,h(y)\,dA=\int_a^bg(x)\,dx\cdot\int_c^dh(y)\,dy.$$

**La media.** L'altezza uniforme che darebbe lo stesso volume è $\bar f=\dfrac1{|R|}\iint_Rf\,dA$, dove $|R|$ è l'area della base. È il modo giusto di dire «la pioggia media nella valle».

::: approfondimento Metodo degli indivisibili
Calcolare un volume affettandolo è un'idea antica. Archimede confrontò le fette di una sfera con quelle di un cono e di un cilindro, appese idealmente a una bilancia, e trovò che la sfera occupa due terzi del cilindro che la contiene: ne fu tanto fiero da volere la figura sulla propria tomba. In Cina, nel quinto secolo, Zu Geng formulò il principio in modo generale: due solidi con sezioni di area uguale a ogni altezza hanno volume uguale. Nel 1615 Keplero, insospettito dal modo in cui un mercante misurava il vino delle sue nozze infilando un'asta nella botte, scrisse un libro sui volumi delle botti. Vent'anni dopo Bonaventura Cavalieri diede al principio il nome con cui lo si studia a scuola. A tutti mancava una regola per sommare le fette senza inventare un trucco diverso ogni volta. La regola è l'integrale.
:::

## Le dimostrazioni {#dimostrazione}

**Perché le due strade portano allo stesso numero.** Le somme sono finite, e si possono raggruppare per colonne o per righe:

$$\sum_{i,j}f(x_i,y_j)\,\Delta x\,\Delta y=\sum_i\Big(\sum_jf(x_i,y_j)\,\Delta y\Big)\Delta x=\sum_j\Big(\sum_if(x_i,y_j)\,\Delta x\Big)\Delta y.$$

Fissato $i$, la somma fra parentesi approssima l'area della fetta $A(x_i)$. Una funzione continua su un rettangolo chiuso è continua in modo **uniforme**: scelto un errore $\varepsilon$, esiste una misura delle celle per cui $f$ varia meno di $\varepsilon$ dentro ognuna di esse, dovunque si trovi.

Quindi l'errore su ogni fetta è al più $\varepsilon(d-c)$, lo stesso per tutte. Sommando le fette, l'errore totale è al più $\varepsilon(d-c)(b-a)$: tende a zero insieme a $\varepsilon$, e il doppio limite dà $\int_a^bA(x)\,dx$. Scambiando i ruoli si ottiene l'altro ordine. $\square$

L'uniformità è il punto delicato. Se gli errori delle fette fossero diversi e senza un limite comune, sommarli potrebbe dare qualunque cosa.

## Esempi svolti {#esempi}

::: esempio Integrale iterato di una precipitazione
Con $x$ verso est e $y$ verso nord, in chilometri, sono caduti $p=30+4x-2y$ millimetri. La valle è $[0,3]\times[0,2]$.

**L'interno, in $y$.** $\int_0^2(30+4x-2y)\,dy=60+8x-4=56+8x$.

**L'esterno, in $x$.** $\int_0^3(56+8x)\,dx=168+36=204$.

**Le unità.** Millimetri per chilometri quadrati: un millimetro su un chilometro quadrato sono mille metri cubi. Sono caduti $204\,000$ m³ d'acqua, in media $\tfrac{204}6=34$ millimetri.
:::

::: esempio Integranda a variabili separate
Calcolare $\iint_Rx\,e^{-y}\,dA$ su $[0,2]\times[0,1]$.

**La separazione.** $\int_0^2x\,dx\cdot\int_0^1e^{-y}\,dy=2\left(1-\tfrac1e\right)=1{,}264$.

**Dove si incontra.** Nelle probabilità: se la densità di due grandezze è un prodotto, le due sono indipendenti, e la probabilità di un rettangolo è il prodotto delle probabilità dei lati.
:::

::: esempio Scelta dell'ordine di integrazione
Calcolare $\iint_Ry\cos(xy)\,dA$ su $[0,1]\times[0,\pi]$.

**Prima in $y$.** Serve un'integrazione per parti, con $x$ al denominatore: sgradevole.

**Prima in $x$.** $\int_0^1y\cos(xy)\,dx=\big[\sin(xy)\big]_0^1=\sin y$, e $\int_0^\pi\sin y\,dy=2$.

**La lezione.** Il risultato è lo stesso, la fatica no. Prima di cominciare vale la pena di guardare i due ordini.
:::

Il programma confronta le colonne con le fette per il tetto a cupola, e misura come cala l'errore.

```python Colonne sempre più sottili
def f(x, y):
    return 4 - x * x - y * y

def colonne(n):
    h = 1 / n
    centri = [(k + 0.5) * h for k in range(n)]
    return sum(f(x, y) for x in centri for y in centri) * h * h

esatto = 10 / 3
prima = None
for n in (1, 2, 4, 8, 16, 32):
    errore = colonne(n) - esatto
    rapporto = "" if prima is None else f"diviso per {prima / errore:.2f}"
    print(f"{n * n:5} colonne  {colonne(n):.6f}  {errore:.6f}  {rapporto}")
    prima = errore
>>> uscita
    1 colonne  3.500000  0.166667  
    4 colonne  3.375000  0.041667  diviso per 4.00
   16 colonne  3.343750  0.010417  diviso per 4.00
   64 colonne  3.335938  0.002604  diviso per 4.00
  256 colonne  3.333984  0.000651  diviso per 4.00
 1024 colonne  3.333496  0.000163  diviso per 4.00
```

Raddoppiando le divisioni per lato l'errore si divide per quattro, come in una dimensione. Le colonne, però, quadruplicano: in dieci dimensioni la stessa precisione ne chiederebbe un numero proibitivo.

## Gli errori tipici {#errori}

::: errore Variabile costante nell'integrale interno
In $\int_0^2(30+4x-2y)\,dy$ il termine $4x$ è una costante, e dà $8x$. Integrarlo come $2x^2$ mescola le due variabili.
:::

::: errore Estremi e differenziali scambiati
In $\int_0^3\int_0^2f\,dy\,dx$ gli estremi interni, $0$ e $2$, sono quelli di $y$, il differenziale interno. Cambiando ordine viaggiano insieme alla loro variabile: $\int_0^2\int_0^3f\,dx\,dy$.
:::

::: errore Separazione di una somma in un prodotto
$\iint(x+y)\,dA$ è una somma di due integrali. La scorciatoia del prodotto vale per $g(x)\,h(y)$ su un rettangolo, e soltanto lì.
:::

## Esercizi {#esercizi}

::: esercizio Volume sotto un piano inclinato [base]
Trova il volume sotto $z=6-x-2y$ sopra $[0,2]\times[0,1]$, nei due ordini.
>>> soluzione
**Prima $y$.** $\int_0^1(6-x-2y)\,dy=5-x$, poi $\int_0^2(5-x)\,dx=8$.
---
**Prima $x$.** $\int_0^2(6-x-2y)\,dx=10-4y$, poi $\int_0^1(10-4y)\,dy=8$.
---
**Il controllo.** Al centro, in $(1;\,0{,}5)$, l'altezza è $4$ e l'area $2$: su un tetto piano il prodotto è esatto.
:::

::: esercizio Somma di Riemann su quattro colonne [base]
Stima $\iint_R(x^2+y)\,dA$ su $[0,2]\times[0,2]$ con quattro colonne, altezza al centro. Confronta con il valore esatto.
>>> soluzione
**I centri.** $x,y\in\{0{,}5;\,1{,}5\}$, basi di area $1$.
---
**La somma.** $0{,}75+1{,}75+2{,}75+3{,}75=9$.
---
**L'esatto.** $\int_0^2(2x^2+2)\,dx=\tfrac{16}3+4=\tfrac{28}3=9{,}33$. L'errore viene tutto da $x^2$: la parte lineare in $y$ è già giusta.
:::

::: esercizio Temperatura media di una piastra [medio]
Una piastra $[0,1]\times[0,1]$ ha temperatura $T=20+60\sin(\pi x)\,y$ gradi. Trova la temperatura media. In quale punto del lato $x=\tfrac12$ si legge esattamente quel valore?
>>> soluzione
**La parte costante.** Dà $20$.
---
**Il prodotto.** $60\int_0^1\sin(\pi x)\,dx\cdot\int_0^1y\,dy=60\cdot\tfrac2\pi\cdot\tfrac12=\tfrac{60}\pi=19{,}1$.
---
**La media.** $39{,}1$ gradi. Per $x=\tfrac12$, $20+60y=39{,}1$ in $y=\tfrac1\pi=0{,}318$.
:::

::: esercizio Quadrato di un integrale come integrale doppio [medio]
Mostra che $\left(\int_0^1f(x)\,dx\right)^2=\iint_{[0,1]^2}f(x)\,f(y)\,dA$. Usalo con $f(x)=e^{-x^2}$: che cosa diventa l'integrando?
>>> soluzione
**Il nome della variabile.** $\int_0^1f(x)\,dx=\int_0^1f(y)\,dy$: la lettera dentro un integrale è muta.
---
**Il prodotto.** Letta da destra a sinistra, la scorciatoia dei prodotti dà la tesi.
---
**La gaussiana.** $e^{-x^2}e^{-y^2}=e^{-(x^2+y^2)}$: dipende soltanto dalla distanza dall'origine. È l'indizio con cui, due lezioni più avanti, si calcolerà l'area della campana.
:::

::: esercizio Fallimento dello scambio degli ordini [avanzato]
Sia $f(x,y)=\dfrac{x-y}{(x+y)^3}$ su $[0,1]\times[0,1]$. Sapendo che una primitiva in $y$ è $\dfrac y{(x+y)^2}$, calcola i due integrali iterati. Che cosa è andato storto?
>>> soluzione
**Prima in $y$.** $\Big[\tfrac y{(x+y)^2}\Big]_0^1=\tfrac1{(1+x)^2}$, e $\int_0^1\tfrac{dx}{(1+x)^2}=\tfrac12$.
---
**Prima in $x$.** Scambiando le lettere $f$ cambia segno: l'altro ordine dà $-\tfrac12$.
---
**La colpa.** Vicino all'origine $f$ è illimitata, e l'ipotesi di continuità manca. La parte positiva e quella negativa hanno volume infinito: il risultato dipende dal modo in cui le si compensa, come in una serie che converge soltanto grazie ai segni.
:::

## Hai capito? {#domande}

::: domanda Risultato dell'integrale interno
Di $\int_0^1\int_0^2f(x,y)\,dy\,dx$ si è calcolata la parte interna. Il risultato è:
( ) Un numero. | Il numero arriva dopo il secondo integrale.
(x) Una funzione di $x$. | È l'area della sezione, che cambia spostando la fetta.
( ) Una funzione di $y$. | $y$ è stata sommata, e nel risultato è sparita.
:::

::: domanda Conclusioni da un integrale doppio nullo
$\iint_Rf\,dA=0$. Che cosa si può concludere?
( ) $f$ è zero ovunque. | Accadrebbe sapendo anche che $f\ge0$ ed è continua.
( ) La regione ha area zero. | Una regione grande può dare zero per compensazione.
(x) La media di $f$ su $R$ è zero. | La media è l'integrale diviso l'area: il volume sopra pareggia quello sotto.
:::

::: domanda Scala di un integrale su un rettangolo
Se $f=5$ è costante e si raddoppiano entrambi i lati del rettangolo, l'integrale:
( ) Raddoppia. | Raddoppia per ciascuno dei due lati.
(x) Si moltiplica per quattro. | L'area della base si moltiplica per quattro, l'altezza resta.
( ) Si moltiplica per otto. | Servirebbe raddoppiare anche l'altezza.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'integrale doppio è il limite di una somma di colonne: altezza per area della base.
- Per calcolarlo si affetta: un integrale interno con una variabile ferma, poi uno esterno.
- Su un rettangolo, per una funzione continua, i due ordini danno lo stesso numero.
- Diviso per l'area della base, l'integrale è la media.
:::

**Prima di questa lezione**: [Integrale definito](unit:integrali-propri-e-impropri-1), [Derivate parziali e gradiente](unit:funzioni-di-piu-variabili-1).

**Dopo questa lezione**: [Integrazione su regioni generali](unit:integrali-multipli-2).

**Per approfondire**: Archimede, *Il metodo*; M. Bramanti, C. D. Pagani e S. Salsa, *Analisi matematica 2*, il capitolo sugli integrali multipli.
