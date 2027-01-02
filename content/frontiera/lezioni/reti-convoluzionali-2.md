---
unit: reti-convoluzionali-2
titolo: Condivisione dei pesi
sottotitolo: Riconoscere una cosa ovunque si trovi, dopo averla vista in un posto solo
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Spostamento di una cifra
Una rete ha imparato a leggere le cifre scritte a mano, tutte ben centrate. Ne riconosce $191$ su duecento mai viste. Poi le stesse duecento cifre vengono spostate di **un** quadretto a destra. Ne riconosce $70$. Che cosa aveva imparato davvero?
:::

Aveva imparato **dove** sta l'inchiostro. Uno strato denso ha un peso per ogni coppia formata da un quadretto e un neurone: ciò che impara sul quadretto $(4,5)$ resta sul quadretto $(4,5)$. Per l'occhio una cifra spostata è la stessa cifra. Bisogna mettere questa convinzione nella struttura della rete.

## L'idea in parole {#idea}

::: idea Il cercatore di funghi
Un cercatore impara a riconoscere un porcino guardandone alcuni sotto un certo castagno. Poi cammina per il bosco e lo riconosce sotto qualunque altro albero: porta con sé **un** modo di guardare, e lo usa dappertutto. Uno strato denso lavora in un altro modo: mette un guardiano a ogni albero, e ognuno impara da solo, dai funghi che spuntano davanti a lui. Molti guardiani, nella loro vita, un porcino non lo hanno mai visto.
:::

Un filtro è il cercatore. Alla fine della camminata basta chiedergli: «ne hai trovato almeno uno?». La risposta è la stessa, ovunque fosse il fungo.

L'analogia ha due limiti.

- Il cercatore riconosce il fungo anche storto o più lontano. Un filtro tollera gli spostamenti; rotazioni e ingrandimenti sono per lui immagini nuove.
- A volte il posto conta. In una radiografia il cuore sta quasi sempre a sinistra, e dimenticare la posizione butta via un'informazione.

## L'esperimento guidato {#esperimento}

::: previsione Rete densa e rete convoluzionale a confronto
Due reti hanno visto solo cifre centrate, su un foglio di dodici quadretti per dodici. La prima ha uno strato denso. La seconda usa filtri e alla fine tiene, per ogni mappa, soltanto il valore più alto. Le cifre nuove si spostano di due quadretti a destra e due in basso. Quante ne riconosce la seconda?
( ) Circa il $10\%$, come tirando a sorte.
( ) Circa la metà.
(x) Il $95\%$, quasi come al centro.
( ) Dipende dalla cifra: le più larghe spariscono.
>>> esito
Ne riconosce $190$ su duecento, mentre al centro erano $189$. La rete densa scende da $191$ a $9$: peggio della sorte, perché l'inchiostro cade nei posti che per lei indicavano altre cifre.
:::

::: laboratorio filtri
{"vista":"sposta","quale":0,"dx":1,"dy":0}
---
Muovi la stessa cifra in tutte le direzioni e confronta le due colonne di probabilità. Poi portala tutta in alto: anche la rete a filtri perde qualcosa. Sai dire perché?
:::

Con la cifra contro il margine alto la rete a filtri scende a $162$ su duecento. Alcuni filtri rispondono nella riga appena sopra il primo tratto, dove il nero finisce: con la cifra contro il margine quella riga manca. La regola «ovunque lo stesso» vale lontano dagli orli.

## Il formalismo {#formalismo}

**Due conti a confronto.** Un'immagine di lato $n$ con $c$ canali diventa $m$ mappe dello stesso lato.

| strato | pesi | con $n=32$, $c=3$, $m=16$, $k=3$ |
|---|---|---|
| denso | $(n^2c+1)\,n^2m$ | $50\,348\,032$ |
| a filtri | $(k^2c+1)\,m$ | $448$ |

Il risparmio viene da due scelte. La prima è guardare **vicino**: ogni uscita dipende da una finestra piccola. La seconda è **condividere**: gli stessi pesi valgono in ogni posto.

::: lettura Due strade, lo stesso foglio
{"w":420,"h":222,"items":[{"t":"rect","p":[40,24,78,78],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[54,38,11,11],"c":"force","r":1},{"t":"rect","p":[54,51,11,11],"c":"force","r":1},{"t":"rect","p":[54,64,11,11],"c":"force","r":1},{"t":"rect","p":[67,64,11,11],"c":"force","r":1},{"t":"rect","p":[300,24,78,78],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[340,38,11,11],"c":"force","r":1},{"t":"rect","p":[340,51,11,11],"c":"force","r":1},{"t":"rect","p":[340,64,11,11],"c":"force","r":1},{"t":"rect","p":[353,64,11,11],"c":"force","r":1},{"t":"rect","p":[40,134,78,78],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[54,148,11,11],"c":"force","r":1},{"t":"rect","p":[67,148,11,11],"c":"force2","r":1},{"t":"rect","p":[54,161,11,11],"c":"force","r":1},{"t":"rect","p":[67,161,11,11],"c":"force2","r":1},{"t":"rect","p":[54,174,11,11],"c":"force","r":1},{"t":"rect","p":[80,174,11,11],"c":"force2","r":1},{"t":"rect","p":[300,134,78,78],"c":"muted","r":2,"vuoto":true},{"t":"rect","p":[340,148,11,11],"c":"force","r":1},{"t":"rect","p":[353,148,11,11],"c":"force2","r":1},{"t":"rect","p":[340,161,11,11],"c":"force","r":1},{"t":"rect","p":[353,161,11,11],"c":"force2","r":1},{"t":"rect","p":[340,174,11,11],"c":"force","r":1},{"t":"rect","p":[366,174,11,11],"c":"force2","r":1},{"t":"arrow","p":[128,63,290,63],"c":"force3","w":2.6,"parte":"s"},{"t":"arrow","p":[128,173,290,173],"c":"force3","w":2.6,"parte":"s"},{"t":"arrow","p":[79,106,79,130],"c":"accent","w":2.6,"parte":"f"},{"t":"arrow","p":[339,106,339,130],"c":"accent","w":2.6,"parte":"f"},{"t":"text","p":[209,54],"s":"sposta di due","size":15,"c":"force3","parte":"s"},{"t":"text","p":[209,164],"s":"sposta di due","size":15,"c":"force3","parte":"s"},{"t":"text","p":[92,123],"s":"filtra","size":15,"c":"accent","a":"start","parte":"f"},{"t":"text","p":[326,123],"s":"filtra","size":15,"c":"accent","a":"end","parte":"f"}]}
---
Spostare e poi filtrare dà lo stesso foglio di filtrare e poi spostare. Se $T$ è lo spostamento e $F$ il filtro,

$$\parte{f}{F}\big(\parte{s}{T}x\big)=\parte{s}{T}\big(\parte{f}{F}x\big)$$

[s] sposta : muove tutto il foglio, senza toccare i valori
[f] filtra : lo stesso conto in ogni posto, quindi indifferente a dove si comincia
:::

**Equivariante e invariante.** Una mappa si sposta insieme alla cifra: è **equivariante**. La domanda «che cifra è?» vuole una risposta che resti ferma: **invariante**. Si passa dalla prima alla seconda riassumendo ogni mappa in un numero solo, per esempio il valore più alto:

$$v_f=\max_{r,c}M^{(f)}_{r,c},\qquad \text{punteggi}=Wv+b.$$

La rete del laboratorio ha tre strati, con $8$, $12$ e $20$ filtri $3\times3$, e poi questo massimo. In tutto $3346$ pesi, contro i $3730$ della rete densa.

::: legge Convoluzione e simmetria per traslazioni
Una trasformazione lineare che commuta con tutti gli spostamenti è un filtro. Scegliere i filtri significa dichiarare, prima di vedere i dati, che un oggetto resta lo stesso quando cambia posto.
:::

**L'altra strada: mostrare di più.** Anche una rete densa può imparare gli spostamenti, se glieli si mostra: ogni cifra si presenta in molte posizioni. È l'**aumento dei dati**, e si usa comunque per ciò che i filtri da soli lasciano fuori, come piccole rotazioni, cambi di luce, ritagli. Ogni trasformazione aggiunta è un'altra dichiarazione, e può essere sbagliata: un $6$ capovolto è un $9$.

**Il gradiente di un peso condiviso** è la somma dei contributi di tutti i posti in cui il peso è stato usato. Un solo esempio istruisce il filtro centinaia di volte.

::: approfondimento Hubel, Wiesel e il neocognitron
Intorno al $1960$ David Hubel e Torsten Wiesel scoprirono che nella corteccia visiva del gatto alcune cellule rispondono a un bordo con una certa inclinazione in un punto preciso, e altre allo stesso bordo in una zona più ampia. Nel $1980$ Kunihiko Fukushima costruì il *neocognitron*, una rete con le stesse due specie di unità. Nel $1989$ Yann LeCun e colleghi addestrarono con la retropropagazione una rete a pesi condivisi sui codici postali scritti a mano. Negli anni seguenti le sue discendenti lessero una parte importante degli assegni bancari americani.
:::

## Le dimostrazioni {#dimostrazione}

**Chi commuta con gli spostamenti è un filtro.** Per semplicità, una riga infinita di toni. Sia $A$ lineare e tale che $A(Tx)=T(Ax)$ per ogni spostamento $T$. Chiamiamo $e_s$ la riga con un solo $1$ nel posto $s$, e $g=A(e_0)$ la risposta a un punto nell'origine. Poiché $e_s$ è $e_0$ spostato di $s$, si ha $A(e_s)_t=g_{t-s}$. Ogni riga è $x=\sum_sx_se_s$, e per linearità

$$(Ax)_t=\sum_sx_s\,g_{t-s}:$$

gli stessi pesi $g$ in ogni posto. Tutto il comportamento di $A$ sta nella sua risposta a un punto solo. $\square$

**Il massimo è invariante.** Se la mappa si sposta senza perdere valori oltre il margine, l'insieme dei suoi valori resta lo stesso, e con lui il più alto. Vale anche per la somma e per la media. $\square$

**Il gradiente si somma.** Sia $w$ usato in posti diversi, con copie $w_1,\dots,w_q$ che per costruzione valgono tutte $w$. Allora $\tfrac{\partial L}{\partial w}=\sum_i\tfrac{\partial L}{\partial w_i}\tfrac{\partial w_i}{\partial w}=\sum_i\tfrac{\partial L}{\partial w_i}$. $\square$

## Esempi svolti {#esempi}

::: esempio Parametri di uno strato convoluzionale e di uno denso
Da un'immagine $32\times32$ a tre canali si vogliono $16$ mappe $32\times32$. Quanti pesi servono con uno strato denso e con filtri $3\times3$?

**Denso.** Ingressi $3072$, uscite $16\,384$: $3073\cdot16\,384=50\,348\,032$.

**A filtri.** $16\cdot(9\cdot3+1)=448$.

**La lettura.** Il rapporto supera centomila. E i $448$ pesi restano gli stessi se l'immagine raddoppia di lato.
:::

::: esempio Spostamenti ammessi in un'immagine
Una cifra di otto quadretti per otto sta in un foglio di dodici. Quante posizioni sono possibili? Per insegnarle tutte a una rete densa, quanti esempi servono al posto di trecento?

**Le posizioni.** $12-8+1=5$ per lato, $25$ in tutto.

**Gli esempi.** $300\cdot25=7500$.

**La lettura.** I filtri danno gratis ciò che la rete densa compra con venticinque volte il lavoro. Con immagini di mille quadretti per lato il conto diventa impossibile.
:::

::: esempio Derivata di un peso condiviso
Il filtro $(w_1,w_2)$ scorre su $(1,3,2)$ e dà due uscite, che poi si sommano: $L=u_1+u_2$. Quanto vale $\tfrac{\partial L}{\partial w_1}$?

**Le uscite.** $u_1=w_1+3w_2$ e $u_2=3w_1+2w_2$.

**La derivata.** $1+3=4$: un contributo per ogni posto in cui $w_1$ ha lavorato.

**La lettura.** Rispetto a $w_2$ si ha $3+2=5$. Un'immagine sola ha corretto ogni peso due volte.
:::

```python Imparare in un posto, riconoscere altrove
from random import Random

caso = Random(1)
segno, n = [1, -1, 1], 16

def riga(posto):
    x = [caso.gauss(0, 0.3) for _ in range(n)]
    if posto is not None:
        for j, v in enumerate(segno):
            x[posto + j] += v
    return x

esempi = [(riga(6 if k % 2 else None), k % 2) for k in range(200)]
w = [0.0] * n
b = 0.0
for _ in range(30):
    for x, y in esempi:
        e = y - (sum(p * q for p, q in zip(w, x)) + b > 0)
        w = [p + 0.1 * e * q for p, q in zip(w, x)]
        b += 0.1 * e

def denso(x):
    return sum(p * q for p, q in zip(w, x)) + b > 0

def filtro(x):
    return max(sum(f * x[r + j] for j, f in enumerate(segno)) for r in range(n - 2)) > 1.8

for posto in (6, 7, 2, 12):
    prove = [riga(posto) for _ in range(500)]
    print(posto, sum(map(denso, prove)) / 500, sum(map(filtro, prove)) / 500)
vuote = [riga(None) for _ in range(500)]
print("-", sum(map(denso, vuote)) / 500, sum(map(filtro, vuote)) / 500)
>>> uscita
6 0.97 0.992
7 0.0 0.99
2 0.0 0.99
12 0.0 0.994
- 0.0 0.004
```

La prima colonna dice dove sta il segno, le altre quante volte lo trovano il neurone denso e il filtro seguito dal massimo. L'ultima riga conta i falsi allarmi su righe senza segno. Il neurone denso ha visto il segno soltanto nel posto $6$, e altrove è cieco.

## Gli errori tipici {#errori}

::: errore Invarianze non garantite
La condivisione protegge dagli spostamenti. Una cifra girata di trenta gradi, ingrandita o in negativo è un'immagine nuova: si impara mostrandola.
:::

::: errore Prova su sole immagini centrate
Al centro le due reti del laboratorio si equivalgono, $191$ contro $189$. La differenza si vede solo cambiando le condizioni della prova. Una prova troppo simile all'addestramento nasconde ciò che la rete ha capito.
:::

::: errore Condivisione con posizione informativa
Su una carta geografica con il nord in alto, o in un modulo in cui ogni campo ha il suo riquadro, la posizione è informazione. Un massimo su tutta la mappa la cancella.
:::

## Esercizi {#esercizi}

::: esercizio Parametri di uno strato condiviso [base]
Uno strato riceve $32$ mappe $20\times20$ e ne produce $64$ con filtri $3\times3$ e cornice $1$. Quanti pesi ha? Quante volte si usa ogni peso di un filtro, per una immagine?
>>> soluzione
**I pesi.** $64\cdot(9\cdot32+1)=64\cdot289=18\,496$.
---
**Gli usi.** Uno per ogni posto della mappa: $20\cdot20=400$.
:::

::: esercizio Distinzione fra equivarianza e invarianza [base]
Di ognuna di queste risposte di' se deve spostarsi con l'immagine, restare ferma, o altro: «c'è un gatto»; «il gatto è qui», con un riquadro; «quanti gatti ci sono»; «il gatto è nella metà sinistra».
>>> soluzione
**Ferme**: la prima e la terza. **Si sposta** il riquadro della seconda.
---
**L'ultima** cambia quando il gatto attraversa la metà: dipende dalla posizione assoluta, che i filtri con un massimo finale hanno dimenticato.
:::

::: esercizio Riassunto per massimo, media e somma [medio]
Una mappa $4\times4$ ha un solo valore $8$ e quindici zeri. Un'altra ha tutti i valori uguali a $1$. Quale riassunto le distingue meglio, il massimo o la media? E se la domanda fosse «quanta parte del campo è malata»?
>>> soluzione
**Il massimo.** $8$ contro $1$. **La media.** $0{,}5$ contro $1$: l'ordine si rovescia.
---
**La scelta.** Il massimo risponde a «c'è, da qualche parte?». La media, o la somma, a «quanto ce n'è?»: per il campo malato serve la media.
:::

::: esercizio Primo strato denso e primo strato convoluzionale [medio]
Le foto hanno lato $224$ e tre canali. Quanti pesi ha un solo neurone denso? Quanti $64$ filtri $7\times7$? Con un milione di foto, quanti esempi per peso si hanno nei due casi, se lo strato denso ha mille neuroni?
>>> soluzione
**Un neurone denso.** $224\cdot224\cdot3+1=150\,529$.
---
**I filtri.** $64\cdot(49\cdot3+1)=64\cdot148=9472$.
---
**Gli esempi.** Con mille neuroni i pesi sono $150$ milioni: meno di un centesimo di foto per peso. Con i filtri, più di cento foto per peso, ognuna usata in migliaia di posti.
:::

::: esercizio Passo maggiore di uno ed equivarianza [avanzato]
Una riga di toni è filtrata con passo $2$. Mostra con un esempio che, spostando l'ingresso di uno, l'uscita **non** è quella di prima spostata. Per quali spostamenti la regola resta vera?
>>> soluzione
**L'esempio.** Filtro $(1)$, cioè copia, con passo $2$: di $(0,5,0,0,0,0)$ restano i posti $0,2,4$, tutti nulli. Spostando di uno, $(0,0,5,0,0,0)$ dà $(0,5,0)$.
---
**Gli spostamenti buoni** sono i multipli del passo: con spostamento $2$ l'uscita si sposta di uno.
---
**La conseguenza.** Le reti che dimezzano le mappe molte volte sono invarianti solo in modo approssimato: spostare una foto di un quadretto può cambiare un po' le probabilità.
:::

## Hai capito? {#domande}

::: domanda Elemento comune a due uscite
In uno strato a filtri che cosa hanno in comune due uscite della stessa mappa?
( ) I toni che guardano. | Guardano finestre diverse, che al più si sovrappongono.
( ) Il valore. | I valori dipendono da ciò che sta sotto la finestra, che cambia.
(x) I pesi. | È lo stesso filtro, appoggiato in due posti.
:::

::: domanda Origine della tolleranza agli spostamenti
La rete del laboratorio riconosce le cifre spostate, che non ha mai visto. Da dove viene questa capacità?
( ) Dal numero più grande di pesi. | Ne ha di meno, $3346$ contro $3730$.
(x) Dalla sua struttura. | Gli stessi pesi in ogni posto e un massimo finale: la posizione esce dal conto.
( ) Dai molti esempi. | Ne ha visti trecento, gli stessi della rete densa, tutti al centro.
:::

::: domanda Trasformazioni ammissibili dei dati
Per riconoscere le cifre aggiungi alle immagini di addestramento le loro versioni riflesse allo specchio, con la stessa etichetta. È una buona idea?
( ) Sì: più dati aiutano sempre. | Aiutano se l'etichetta resta vera dopo la trasformazione.
( ) Sì, perché i filtri tollerano le riflessioni. | Tollerano gli spostamenti, le riflessioni no.
(x) No: un $2$ riflesso è quasi una $S$, e nessuno scrive così. | Ogni trasformazione dichiara che il significato resta: qui è falso.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Uno strato denso lega ciò che impara al posto in cui lo ha visto.
- Un filtro guarda vicino e usa gli stessi pesi ovunque: pochi pesi, e risposte che si spostano con l'oggetto.
- Riassumere una mappa con il massimo o con la media toglie la posizione.
- La struttura di una rete è un'ipotesi sul mondo: se è vera, risparmia dati.
:::

**Dati**: E. Alpaydin, C. Kaynak, *Optical Recognition of Handwritten Digits*, UCI Machine Learning Repository, licenza CC BY 4.0.

**Prima di questa lezione**: [Convoluzione discreta](unit:reti-convoluzionali-1); [Classificazione a più classi](unit:classificazione-4).

**Dopo questa lezione**: [Architetture convoluzionali](unit:reti-convoluzionali-3).

**Per approfondire**: Y. LeCun e altri, «Backpropagation Applied to Handwritten Zip Code Recognition», *Neural Computation*, 1989; T. Cohen, M. Welling, «Group Equivariant Convolutional Networks», 2016.
