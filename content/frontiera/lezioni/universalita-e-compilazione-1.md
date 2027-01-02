---
unit: universalita-e-compilazione-1
titolo: Insiemi universali di porte
sottotitolo: Come avvicinarsi a ogni porta con H e T
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Approssimazione con un insieme finito di porte
Una macchina ha due pulsanti per ogni qubit: $H$ e $T$. Nessun cursore, nessun angolo da regolare. Il tuo programma chiede un giro di $20°$ attorno a $z$. Premendo i due pulsanti in un ordine qualunque, quante volte vuoi, puoi ottenerlo?
:::

Esattamente no. Le file di pulsanti si possono elencare una dopo l'altra, gli angoli riempiono un intervallo, e un elenco non riempie mai un intervallo. Eppure per ogni precisione richiesta, un milionesimo di grado o meno, esiste una fila che ci arriva. La domanda utile diventa allora un'altra: **quanto è lunga**?

## L'idea in parole {#idea}

::: idea L'orologio che non si ripete
Una lancetta avanza sempre dello stesso scatto. Se lo scatto è un quarto di giro, visita quattro posizioni e ricomincia. Se è un angolo che non sta in nessuna frazione di giro, ogni scatto porta in un punto nuovo, e a lungo andare la lancetta passa vicino a **ogni** punto del quadrante, vicino quanto si vuole. Per fermarla dove serve basta saper contare gli scatti.
:::

$T$ da sola è una lancetta con otto posizioni. $H$ ne ha due. Una dopo l'altra fanno un giro di circa $148{,}6°$, che è uno scatto del secondo tipo.

L'analogia ha due limiti.

- La lancetta si muove su un cerchio. Le porte di un qubit formano un insieme con tre dimensioni, e servono due lancette con assi diversi per visitarlo tutto.
- Contare gli scatti di una sola lancetta è un modo lentissimo. Mescolando $H$ e $T$ senza un ordine fisso si arriva molto prima.

## L'esperimento guidato {#esperimento}

Nel laboratorio i puntini sulla sfera sono i luoghi in cui le parole finora disponibili mandano $\ket+$. Il cerchio vuoto è l'arrivo voluto. A destra si legge quanto manca, con la parola migliore, al crescere delle lettere $T$.

::: previsione Crescita del numero di porte ottenibili
Senza $T$ le porte diverse sono $24$. Con al più dieci lettere $T$ quante diventano?
( ) $240$.
( ) $1024$.
( ) Circa settemila.
(x) Oltre settantamila.
>>> esito
Ogni $T$ in più raddoppia le parole nuove. Con al più $t$ lettere $T$ le porte sono $24\,(3\cdot2^t-2)$, che per $t=10$ fa $73\,680$. Le porte si affollano, e la distanza fra una e la vicina si restringe.
:::

::: laboratorio officina
{"vista":"parole","angolo":30,"lettere":4}
---
Aumenta le lettere $T$ una alla volta: la distanza cala a ogni passo o a scatti? Prova $45°$ e $90°$: perché bastano pochissime lettere? Infine prova $20°$, il giro del problema: con dodici $T$ quanto ci si avvicina?
:::

Alcune porte sono fortunate e si scrivono esattamente. Per tutte le altre la distanza scende a gradini irregolari. In media, tre lettere $T$ in più la dimezzano.

## Il formalismo {#formalismo}

Serve una misura di quanto due porte differiscono.

::: definizione Distanza fra porte
La distanza $D(U,V)$ è il massimo, su tutti gli stati, della lunghezza di $U\ket\psi-e^{i\alpha}V\ket\psi$, con la fase $\alpha$ scelta nel modo migliore. Per un qubit, se il giro che porta da $V$ a $U$ è di un angolo $\delta$, vale $D=2\sin\tfrac\delta4$.
:::

Una distanza piccola garantisce risultati quasi uguali: la probabilità di qualunque lettura cambia al più di $2D$.

::: definizione Insieme universale
Un insieme di porte è **universale** se, per ogni porta $U$ e ogni $\varepsilon>0$, un circuito fatto con quelle porte ha distanza da $U$ minore di $\varepsilon$.
:::

::: legge Universalità di $H$, $T$ e CNOT
$\{H,T\}$ è universale per le porte a un qubit. $\{H,T,\mathrm{CNOT}\}$ è universale per le porte su qualunque numero di qubit.
:::

Il confronto con il calcolo classico aiuta a orientarsi.

| Calcolo | Porte che bastano | In che senso |
|---|---|---|
| classico | NAND | esatto |
| classico reversibile | Toffoli, con bit di servizio | esatto |
| quantistico | $H$, $T$, CNOT | vicino quanto si vuole |

**Quanto è lunga la parola.** Contiamo soltanto le $T$: sono le porte costose, per ragioni che si vedranno nella [quarta lezione](unit:universalita-e-compilazione-4).

::: lettura Riempire un cerchio a scatti
{"w":490,"h":252,"items":[{"t":"circle","p":[116,118,82],"c":"body"},{"t":"poly","pts":[[198.0,118.0],[197.6,126.6],[196.2,135.0],[194.0,143.3],[190.9,151.4],[187.0,159.0],[182.3,166.2],[176.9,172.9],[170.9,178.9],[164.2,184.3],[157.0,189.0],[149.4,192.9],[141.3,196.0],[133.0,198.2],[124.6,199.6],[116.0,200.0],[107.4,199.6],[99.0,198.2],[90.7,196.0],[82.6,192.9],[75.0,189.0],[67.8,184.3],[61.1,178.9],[55.1,172.9],[49.7,166.2],[45.0,159.0],[41.1,151.4],[38.0,143.3],[35.8,135.0],[34.4,126.6],[34.0,118.0],[34.4,109.4],[35.8,101.0],[38.0,92.7],[41.1,84.6],[45.0,77.0],[49.7,69.8],[55.1,63.1],[61.1,57.1],[67.8,51.7],[75.0,47.0],[82.6,43.1],[90.7,40.0],[99.0,37.8],[107.4,36.4],[116.0,36.0],[124.6,36.4],[133.0,37.8],[141.3,40.0],[149.4,43.1],[157.0,47.0],[164.2,51.7],[170.9,57.1],[176.9,63.1],[182.3,69.8],[187.0,77.0],[190.9,84.6],[194.0,92.7],[196.2,101.0],[197.6,109.4],[198.0,118.0]],"c":"muted","w":1.4},{"t":"arrow","p":[198.0,118.0,55.12830454601777,77.84057757772837],"c":"muted","w":1.4},{"t":"arrow","p":[46.008834623423155,75.27721018907272,147.03363829508953,183.99284666463757],"c":"muted","w":1.4},{"t":"arrow","p":[153.4820300188129,190.9321426098864,123.89412203572671,45.50292865213197],"c":"muted","w":1.4},{"t":"arrow","p":[122.00553216446589,36.22021286759444,71.49029339014405,175.7670194335605],"c":"muted","w":1.4},{"t":"circle","p":[198.0,118.0,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[46.008834623423155,75.27721018907272,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[153.4820300188129,190.9321426098864,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[122.00553216446589,36.22021286759444,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[68.26591644710221,184.6742624058562,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[191.48139798310012,85.96004746387959,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[34.87966869703499,106.02119165788207,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[178.9992489346689,170.48899535776636,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[89.57421299109822,40.374760670512856,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[98.11225420548325,198.02517447897722,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[172.96198637763786,59.01413637223067,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[36.64784802047831,138.6696873759351,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[194.50019879762942,141.700607349447,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[61.34433743954482,56.870968026005364,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[130.80256991054588,198.65286060669763,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[145.38617186271478,41.44640502722952,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[51.032249244874194,168.03190343990372,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[197.5203790457299,109.14405283210652,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[41.80418169778662,83.08609809166356,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[161.13942068696957,186.45752478759937,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[113.13824127039511,36.04995218443415,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[75.74589220355817,189.43953251185536,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[187.57961033612463,77.99550795062432,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[34.06044085432909,114.85219965482278,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[184.2995417382278,163.3781070379548,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[81.34530253726287,43.68276146299459,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[106.85954755908152,199.48896937116893,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[166.25837839954448,53.2072889851937,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[39.3442945355268,147.1187709174672,4.4],"c":"accent","parte":"p"},{"t":"circle","p":[196.6006986302633,133.0840107502438,4.4],"c":"accent","parte":"p"},{"t":"text","p":[214.39999999999998,123.0],"s":"0","size":14,"c":"ax","parte":"p"},{"t":"text","p":[32.0106015481078,71.73265222688727],"s":"1","size":14,"c":"ax","parte":"p"},{"t":"text","p":[160.97843602257547,210.5185711318637],"s":"2","size":14,"c":"ax","parte":"p"},{"t":"text","p":[123.20663859735906,24.864255441113343],"s":"3","size":14,"c":"ax","parte":"p"},{"t":"text","p":[58.71909973652266,203.00911488702747],"s":"4","size":14,"c":"ax","parte":"p"},{"t":"line","p":[286.0,196.0,470.4,196.0],"c":"muted","w":1.4},{"t":"line","p":[286.0,196.0,286.0,31.7],"c":"muted","w":1.4},{"t":"line","p":[286.0,196.0,460.0,41.5],"c":"force","w":3.2,"parte":"t"},{"t":"line","p":[390.4,196.0,390.4,103.3],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[286.0,103.3,390.4,103.3],"c":"muted","w":1.2,"dash":true},{"t":"circle","p":[390.4,103.3,5.5],"c":"force","parte":"t"},{"t":"text","p":[278,108.3],"s":"60","size":14.5,"c":"force","a":"end","parte":"t"},{"t":"text","p":[278,46.0],"s":"t","size":17,"c":"force","a":"end","i":true,"parte":"t"},{"t":"line","p":[320.8,192.0,320.8,200.0],"c":"muted","w":1.4},{"t":"text","p":[320.8,217.0],"s":"10⁻²","size":14,"c":"force2","parte":"e"},{"t":"line","p":[390.4,192.0,390.4,200.0],"c":"muted","w":1.4},{"t":"text","p":[390.4,217.0],"s":"10⁻⁶","size":14,"c":"force2","parte":"e"},{"t":"line","p":[460.0,192.0,460.0,200.0],"c":"muted","w":1.4},{"t":"text","p":[460.0,217.0],"s":"10⁻¹⁰","size":14,"c":"force2","parte":"e"},{"t":"text","p":[373.0,240],"s":"precisione ε","size":14.5,"c":"force2","parte":"e"},{"t":"text","p":[116,240],"s":"gli arrivi di HT","size":14.5,"c":"accent","parte":"p"}]}
---
$$\parte{t}{t}\approx3\log_2\frac1{\parte{e}{\varepsilon}}$$

[t] $t$ : le lettere $T$ che servono in un caso tipico
[e] $\varepsilon$ : la precisione voluta, come distanza fra porte
[p] punti : gli arrivi della stessa coppia di porte, ripetuta: ogni scatto cade in un posto nuovo
:::

Il fattore $3$ si capisce contando. Le porte a un qubit formano uno spazio con tre dimensioni. Per coprirlo con palline di raggio $\varepsilon$ ne servono circa $\tfrac1{\varepsilon^3}$, e con $t$ lettere $T$ si hanno circa $2^t$ porte. Uguagliando, $2^t\approx\varepsilon^{-3}$. Un giro con precisione di un milionesimo costa circa $60$ lettere $T$, uno con precisione di un decimiliardesimo circa $100$. La lunghezza cresce con il logaritmo, e per questo il conto resta abbordabile.

::: approfondimento Algoritmi di sintesi
Sapere che la parola esiste è diverso dal trovarla. Provarle tutte raddoppia il lavoro a ogni lettera. Robert Solovay e Alexei Kitaev mostrarono negli anni Novanta che si può costruire in fretta, correggendo una prima parola con un'altra, a prezzo di una lunghezza maggiore. Dal $2014$ il metodo di Neil Ross e Peter Selinger, che usa la teoria dei numeri, trova per i giri attorno a $z$ parole quasi più corte possibile, con $3\log_2\tfrac1\varepsilon$ lettere $T$ nel caso tipico, in una frazione di secondo.
:::

## Le dimostrazioni {#dimostrazione}

**Lo scatto di $HT$ non sta in nessuna frazione di giro.** Sia $\theta$ l'angolo del giro $HT$. Dalla traccia calcolata nella lezione su [asse e angolo](unit:porte-a-un-qubit-2) segue $x=2\bigl|\cos\tfrac\theta2\bigr|=\sqrt{1-\tfrac1{\sqrt2}}$, cioè

$$2x^4-4x^2+1=0.$$

Se $\theta$ fosse una frazione di giro, $e^{i\theta/2}$ sarebbe una radice dell'unità, e $2\cos\tfrac\theta2$ sarebbe una somma di due radici dell'unità. Un numero così risolve sempre un'equazione a coefficienti interi con **primo coefficiente** $1$. L'equazione più semplice di $x$ comincia invece con $2$, e nessuna fattorizzazione la abbassa. Quindi $\theta$ non è una frazione di giro. $\square$

**Dagli scatti a tutti gli angoli.** Dividiamo il cerchio in $N$ archi uguali. Fra i primi $N+1$ scatti due cadono nello stesso arco, e la loro differenza è un giro più corto di $\tfrac{360°}N$, diverso da zero. Ripetendo quel giro piccolo si passa vicino a ogni angolo, a meno di $\tfrac{360°}N$. $\square$

**Dai due assi a tutte le porte.** Le potenze di $HT$ danno quindi tutti i giri attorno al suo asse, vicino quanto si vuole. La fila $H(HT)H=TH$ ha lo stesso angolo e un asse diverso, spostato da $H$. Con giri qualunque attorno a due assi diversi si raggiunge ogni porta: con assi perpendicolari ne bastano [tre](unit:porte-a-un-qubit-3), con assi obliqui qualcuno in più. $\square$

## Esempi svolti {#esempi}

::: esempio Gruppo di Clifford su un qubit
Con $H$ e $S=TT$ soltanto, quante porte diverse si ottengono? Perché proprio $24$?

**Che cosa conservano.** $H$ e $S$ mandano i tre assi $x$, $y$, $z$ negli stessi tre assi, magari capovolti.

**Il conto.** L'asse $z$ può finire in sei direzioni; per ciascuna l'asse $x$ ha quattro posti. In tutto $6\cdot4=24$, che sono i giri di un cubo su se stesso.

**La lettura.** Senza $T$ ci si muove fra gli spigoli di un cubo, e il resto della sfera è irraggiungibile. Una sola lettera in più rompe la gabbia.
:::

::: esempio Ritorni vicini all'identità
Ripetendo $HT$, quando si torna vicino alla partenza per la prima volta a meno di $1°$?

**Gli avvicinamenti.** Dopo $5$ scatti si è a $23°$, dopo $12$ a $16{,}8°$, dopo $17$ a $6{,}2°$, dopo $46$ a $4{,}4°$, dopo $63$ a $1{,}8°$, dopo $172$ a $0{,}75°$.

**Il confronto.** $172$ scatti usano $172$ lettere $T$. Con parole mescolate bene, per la stessa precisione ne bastano circa $16$.

**La lettura.** La dimostrazione con la lancetta prova che la strada esiste. Per percorrerla si usa un'altra mappa.
:::

::: esempio Conteggio delle porte $T$ di un programma
Un programma contiene $1000$ giri di angoli diversi, e si vuole un errore complessivo sotto l'$1\%$. Quante $T$ servono, all'incirca?

**La precisione di ciascuno.** Le distanze si sommano al più: basta $\varepsilon=\tfrac{0{,}01}{1000}=10^{-5}$ per ogni giro.

**Le lettere.** $3\log_210^5\approx50$ per giro, e quindi circa $50\,000$ in tutto.

**La lettura.** Se i giri fossero mille volte di più la precisione dovrebbe crescere di mille volte, e ogni giro costerebbe solo $30$ lettere in più.
:::

```python Parole sempre più vicine
from math import cos, degrees, acos, pi, sin

def poi(a, b):      # prima a, dopo b: giri scritti come quattro numeri
    w, x, y, z = b
    p, q, r, s = a
    return (w*p - x*q - y*r - z*s, w*q + x*p + y*s - z*r, w*r - x*s + y*p + z*q, w*s + x*r - y*q + z*p)

def chiave(g):          # un giro e il suo opposto di segno sono la stessa porta
    k = tuple(round(v, 6) + 0.0 for v in g)
    return max(k, tuple(-v + 0.0 for v in k))

c = 0.5 ** 0.5
H, S, T = (0, c, 0, c), (c, 0, 0, c), (cos(pi / 8), 0, 0, sin(pi / 8))
senza_t = {chiave((1, 0, 0, 0)): (1, 0, 0, 0)}
nuove = list(senza_t.values())
while nuove:
    altre = [poi(g, p) for g in nuove for p in (H, S)]
    nuove = []
    for g in altre:
        if chiave(g) not in senza_t:
            senza_t[chiave(g)] = g
            nuove.append(g)

meta = (cos(pi / 12), 0, 0, sin(pi / 12))                         # 30 gradi attorno a z
viste, strato, meglio = dict(senza_t), list(senza_t.values()), 180.0
print(" T   porte   mancano")
for t in range(8):
    if t:
        vecchio, strato = strato, []
        for g in vecchio:
            for d in senza_t.values():
                n = poi(poi(g, T), d)
                if chiave(n) not in viste:
                    viste[chiave(n)] = n
                    strato.append(n)
    for g in strato:
        w = min(1, abs(sum(u * v for u, v in zip(g, meta))))
        meglio = min(meglio, 2 * degrees(acos(w)))
    print(f"{t:2} {len(viste):7} {meglio:7.2f}°")
>>> uscita
 T   porte   mancano
 0      24   30.00°
 1      96   15.00°
 2     240   15.00°
 3     528   15.00°
 4    1104   15.00°
 5    2256   15.00°
 6    4560   15.00°
 7    9168   10.18°
```

La colonna «porte» segue la formula $24\,(3\cdot2^t-2)$. Il bersaglio è il giro di $30°$ del laboratorio. La prima lettera dimezza la distanza, le cinque seguenti lasciano tutto com'era, la settima migliora di nuovo. Con parole corte la fortuna conta molto.

## Gli errori tipici {#errori}

::: errore Esattezza attesa da un insieme finito
Un insieme finito di porte costruisce soltanto porte che si possono elencare. Il giro di $20°$ resta sempre un poco più in là. Nessun esperimento può accorgersene, se la distanza è molto più piccola degli altri errori della macchina.
:::

::: errore Universalità attribuita a $H$ e $S$
Sono comodissime, e insieme fanno $24$ porte in tutto. Aggiungendo CNOT si ottengono molti stati intrecciati, e il calcolatore che ne risulta si può imitare in fretta con uno ordinario.
:::

::: errore Universalità confusa con efficienza
Universale vuol dire che ogni porta si può avvicinare. Per una porta qualunque su molti qubit il circuito può essere lungo in modo smisurato, come mostra la [prossima lezione](unit:universalita-e-compilazione-2).
:::

## Esercizi {#esercizi}

::: esercizio Rotazioni rappresentabili esattamente [base]
Quali di questi giri attorno a $z$ si scrivono esattamente con $H$ e $T$, e con quante $T$: $90°$, $135°$, $180°$, $225°$? Puoi usare $S$ e $Z$ come se fossero gratuite.
>>> soluzione
**Multipli di novanta.** $90°$ è $S$, $180°$ è $Z$: nessuna $T$.
---
**Gli altri due.** $135°=90°+45°$: $S$ e una $T$. $225°=180°+45°$: $Z$ e una $T$. Una $T$ ciascuno.
:::

::: esercizio Conteggio delle porte con poche $T$ [base]
Quante porte si hanno con al più $5$ lettere $T$? Quante con **esattamente** $5$?
>>> soluzione
**Al più cinque.** $24\,(3\cdot32-2)=24\cdot94=2256$.
---
**Esattamente cinque.** Si tolgono quelle con al più quattro: $24\,(3\cdot16-2)=1104$. Restano $1152$, più di metà del totale.
:::

::: esercizio Costo di una cifra di precisione [medio]
Un giro è stato approssimato con precisione $10^{-4}$. Quante $T$ in più servono, nel caso tipico, per aggiungere una cifra decimale? E per passare a $10^{-12}$?
>>> soluzione
**Una cifra.** $3\log_210\approx3\cdot3{,}32\approx10$.
---
**Otto cifre.** Circa $80$ in più, da $40$ a $120$. La precisione è cresciuta di cento milioni di volte, il costo è triplicato.
:::

::: esercizio Rotazioni del cubo [medio]
Quale giro del cubo è la porta «$H$ e poi $S$»? Quante volte va ripetuta per tornare alla partenza?
>>> soluzione
**Gli assi.** $H$ porta $z$ in $x$, $x$ in $z$ e $y$ in $-y$. $S$ porta poi $x$ in $y$ e $y$ in $-x$. In fila: $z\to x\to y$, $x\to z\to z$, $y\to-y\to x$.
---
**Il giro.** $x\to z\to y\to x$: i tre assi si scambiano in tondo. È un giro di $120°$ attorno alla diagonale del cubo.
---
**Le ripetizioni.** Tre.
:::

::: esercizio Limite inferiore alla lunghezza delle parole [avanzato]
Qualcuno propone un alfabeto con $10$ porte e parole lunghe al più $L$. Mostra che, qualunque sia l'alfabeto, per raggiungere ogni porta con precisione $\varepsilon$ serve $L$ almeno proporzionale a $\log\tfrac1\varepsilon$. Che cosa succede con $n$ qubit?
>>> soluzione
**Le parole.** Sono al più $10^{L+1}$.
---
**Lo spazio da coprire.** Le porte hanno tre parametri: ogni parola copre una zona di volume proporzionale a $\varepsilon^3$, e ne servono almeno $\tfrac c{\varepsilon^3}$, con $c$ costante.
---
**Il confronto.** $10^{L+1}\ge\tfrac c{\varepsilon^3}$ dà $L\ge3\log_{10}\tfrac1\varepsilon+$ costante. Un alfabeto più ricco cambia il fattore, mai il logaritmo.
---
**Con più qubit.** I parametri diventano $4^n-1$, e prendono il posto del $3$: la lunghezza cresce in modo esponenziale con il numero di qubit.
:::

## Hai capito? {#domande}

::: domanda Lunghezza e precisione richiesta
Per approssimare un giro mille volte meglio, di quanto si allunga la parola nel caso tipico?
(x) Di circa trenta lettere $T$. | $3\log_21000\approx30$.
( ) Resta uguale, scegliendo le lettere giuste. | Con un numero fisso di lettere le porte sono in numero finito.
( ) Diventa mille volte più lunga. | Succede contando gli scatti di una sola lancetta.
:::

::: domanda Ruolo della porta $T$ nell'universalità
Perché aggiungere $T$ a $\{H,S\}$ cambia tutto, mentre aggiungere $X$ non cambia niente?
( ) Perché $T$ agisce su due qubit. | Agisce su uno, come $X$.
(x) Perché $X$ è già una parola di $H$ e $S$, e $T$ porta fuori dai giri del cubo. | $X=HSSH$; un giro di $45°$ lascia gli assi a metà strada.
( ) Perché $X$ è una porta classica. | Anche il CNOT lo è, e a più qubit è indispensabile.
:::

::: domanda Errore complessivo di una sostituzione
Un programma sostituisce un giro di $20°$ con una parola a distanza $10^{-6}$. Di quanto può cambiare, al più, la probabilità di una lettura?
( ) Di un millesimo di miliardesimo. | È il quadrato della distanza, che riguarda un altro confronto.
(x) Di circa due milionesimi. | Al più il doppio della distanza.
( ) Di quanto si vuole, perché la porta è un'altra. | Una distanza piccola limita il cambiamento per ogni stato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $H$ e $T$ bastano ad avvicinare ogni porta a un qubit; con CNOT, ogni porta su più qubit.
- Quasi nessuna porta si ottiene esattamente, e una distanza piccola rende la differenza invisibile.
- $H$ e $S$ da sole fanno $24$ porte; ogni $T$ in più raddoppia quelle disponibili.
- Una precisione $\varepsilon$ costa circa $3\log_2\tfrac1\varepsilon$ lettere $T$ per giro.
:::

**Prima di questa lezione**: [Porte come rotazioni della sfera](unit:porte-a-un-qubit-2); [Decomposizione in angoli di Eulero](unit:porte-a-un-qubit-3); [Porte logiche](unit:logica-digitale-1), per l'universalità della NAND.

**Dopo questa lezione**: [Decomposizione delle porte controllate](unit:universalita-e-compilazione-2).

**Per approfondire**: M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezione 4.5; N. J. Ross e P. Selinger, «Optimal ancilla-free Clifford+T approximation of z-rotations», 2016; K. Matsumoto e K. Amano, «Representation of Quantum Circuits with Clifford and π/8 Gates», 2008.
