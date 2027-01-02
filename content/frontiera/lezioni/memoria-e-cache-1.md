---
unit: memoria-e-cache-1
titolo: Principio di località
sottotitolo: Un processore passa buona parte del tempo ad aspettare la memoria, e tenere vicino ciò che servirà è metà del suo mestiere
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ordine di visita di una matrice
Una tabella ha $4096$ righe e $4096$ colonne di numeri. La si somma due volte. La prima percorrendo una riga dopo l'altra, la seconda una colonna dopo l'altra. Le addizioni sono le stesse, circa diciassette milioni, e il risultato è identico. Su una macchina di prova la prima richiede $0{,}6$ nanosecondi per numero e la seconda $9{,}5$. Che cosa fa il processore in quel tempo?
:::

Aspetta. Un'addizione dura un terzo di nanosecondo, e andare a prendere un dato nella memoria principale ne costa cento. Fra il calcolo e i dati c'è una distanza, e nasconderla è l'impresa più riuscita di chi progetta i computer. Il secondo programma, senza volerlo, l'ha messa allo scoperto.

## L'idea in parole {#idea}

::: idea La scrivania, lo scaffale, il magazzino
Chi studia tiene sulla scrivania i due libri che sta usando. Sullo scaffale accanto ce ne sono cento, a un passo. In magazzino, a mezz'ora di strada, ce n'è un milione. Quando serve un libro del magazzino conviene portarne via una **scatola intera**, perché i vicini di quel libro serviranno presto, e conviene lasciarla sullo scaffale, perché lo stesso libro servirà ancora.
:::

Le due abitudini hanno un nome. Ciò che è stato usato da poco sarà riusato presto: è la **località nel tempo**. Ciò che sta vicino a un dato appena usato servirà presto: è la **località nello spazio**. Quasi tutti i programmi le rispettano senza saperlo, perché fanno cicli e scorrono elenchi.

L'analogia ha due limiti.

- Un lettore sceglie che cosa tenere vicino. Nel processore lo decide un circuito, con una regola fissa, e il programma può soltanto comportarsi in modo da farlo lavorare bene.
- Il libro preso dal magazzino ne esce. Qui se ne porta una **copia**, e quando la copia viene modificata bisogna ricordarsi di aggiornare l'originale.

## L'esperimento guidato {#esperimento}

::: previsione Visita per righe e per colonne
Una tabella $16\times16$ è scritta in memoria riga dopo riga. La memoria vicina contiene otto blocchi, e ogni blocco quattro valori consecutivi. Leggendo **per colonne**, quante delle $256$ letture trovano il valore già vicino?
( ) $192$, tre su quattro.
( ) $128$, la metà.
(x) Nessuna.
( ) $240$
>>> esito
Scendendo lungo una colonna si toccano sedici blocchi diversi, uno per riga. Ce ne stanno otto: quando si torna alla prima riga, per la colonna seguente, il suo blocco è uscito da un pezzo. Si paga il viaggio ogni volta. Per righe ogni viaggio porta quattro valori, che si usano subito tutti: tre letture su quattro sono gratis.
:::

::: laboratorio cache
{"vista":"griglia","lato":16,"byte":4,"blocco":16,"blocchi":8,"scelte":[{"nome":"per righe","ordine":"righe"},{"nome":"per colonne","ordine":"colonne"},{"nome":"a quadretti","ordine":"quadretti"}]}
---
Premi «avanti» e guarda il disegno che si forma: verde se il valore era già vicino, rosso se si è dovuto aspettare. Che motivo si vede per righe? E per colonne? Poi raddoppia i blocchi nella cache, da $8$ a $16$: quale delle due strade cambia, e perché proprio a $16$?
:::

Per righe si vede una colonna rossa ogni quattro. Per colonne è tutto rosso, finché nella cache entrano sedici blocchi, uno per riga: allora l'intera colonna resta vicina e le tre successive arrivano in regalo. Fra «tutto male» e «tutto bene» passa una soglia sottile.

## Il formalismo {#formalismo}

La memoria di un computer è fatta di piani. Più un piano è vicino al processore, più è veloce, piccolo e caro.

::: lettura I piani della memoria
{"w":420,"h":256,"items":[{"t":"text","p":[10,20],"s":"quanto ci sta","c":"muted","size":14,"a":"start"},{"t":"text","p":[410,20],"s":"quanto si aspetta","c":"muted","size":14,"a":"end"},{"t":"poly","pts":[[10,34],[94,34],[94,64],[10,64]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[18,54],"s":"registri","c":"force","size":15,"a":"start","parte":"r"},{"t":"text","p":[102,54],"s":"128 B","c":"muted","size":13,"a":"start"},{"t":"text","p":[410,54],"s":"0,3 ns","c":"ax","size":14,"a":"end","parte":"r"},{"t":"poly","pts":[[10,70],[140,70],[140,100],[10,100]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[18,90],"s":"L1","c":"force2","size":15,"a":"start","parte":"c"},{"t":"text","p":[148,90],"s":"48 KiB","c":"muted","size":13,"a":"start"},{"t":"text","p":[410,90],"s":"1 ns","c":"ax","size":14,"a":"end","parte":"c"},{"t":"poly","pts":[[10,106],[186,106],[186,136],[10,136]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[18,126],"s":"L2","c":"force2","size":15,"a":"start","parte":"c"},{"t":"text","p":[194,126],"s":"2 MiB","c":"muted","size":13,"a":"start"},{"t":"text","p":[410,126],"s":"5 ns","c":"ax","size":14,"a":"end","parte":"c"},{"t":"poly","pts":[[10,142],[232,142],[232,172],[10,172]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[18,162],"s":"L3","c":"force2","size":15,"a":"start","parte":"c"},{"t":"text","p":[222,162],"s":"decine di MiB","c":"muted","size":13,"a":"end"},{"t":"text","p":[410,162],"s":"20 ns","c":"ax","size":14,"a":"end","parte":"c"},{"t":"poly","pts":[[10,178],[284,178],[284,208],[10,208]],"close":true,"c":"force3","w":2,"parte":"m"},{"t":"text","p":[18,198],"s":"memoria","c":"force3","size":15,"a":"start","parte":"m"},{"t":"text","p":[274,198],"s":"decine di GiB","c":"muted","size":13,"a":"end"},{"t":"text","p":[410,198],"s":"100 ns","c":"ax","size":14,"a":"end","parte":"m"},{"t":"poly","pts":[[10,214],[340,214],[340,244],[10,244]],"close":true,"c":"force4","w":2,"parte":"d"},{"t":"text","p":[18,234],"s":"disco","c":"force4","size":15,"a":"start","parte":"d"},{"t":"text","p":[330,234],"s":"migliaia di GiB","c":"muted","size":13,"a":"end"},{"t":"text","p":[410,234],"s":"0,1 ms","c":"ax","size":14,"a":"end","parte":"d"}]}
---
$$\parte{r}{0{,}3}\;<\;\parte{c}{1,\,5,\,20}\;<\;\parte{m}{100}\;\ll\;\parte{d}{100\,000}\quad\text{ns}$$

[r] $0{,}3$ : i registri: sedici numeri, disponibili subito
[c] $1,5,20$ : tre piani di **cache**, chiamati L1, L2, L3, gestiti dal processore
[m] $100$ : la memoria principale: in quel tempo si farebbero trecento addizioni
[d] $100\,000$ : un disco a stato solido; uno meccanico impiega cento volte di più
:::

I numeri sono ordini di grandezza, e cambiano da una macchina all'altra. I rapporti sono stabili da decenni.

::: definizione Cache, blocco, a segno, mancato
Una **cache** è una memoria piccola e veloce che contiene copie di alcune parti di una più grande. I dati si spostano a **blocchi** di grandezza fissa, di solito $64$ byte. Una lettura va **a segno** se il blocco cercato è nella cache; altrimenti è un **mancato**, e il blocco intero viene portato dal piano di sotto, facendo uscire un altro blocco se manca posto.
:::

::: legge Tempo medio di accesso
Se un piano risponde in un tempo $t$ e una frazione $m$ delle letture manca, il tempo medio è $T=t+m\cdot T_{\text{sotto}}$, dove $T_{\text{sotto}}$ è il tempo medio del piano di sotto.
:::

La formula si applica dal fondo verso l'alto. Il suo messaggio è che pochi mancati pesano molto: con $t=1$ ns e memoria a $100$ ns, passare dal $5\%$ all'$1\%$ di mancati porta il tempo medio da $6$ a $2$ ns. Tre volte più veloce, cambiando quattro letture su cento.

::: approfondimento Divario fra processore e memoria
Verso il 1980 un processore e la sua memoria andavano allo stesso passo, e le cache erano una rarità. Nei vent'anni seguenti i processori diventarono più veloci di circa la metà ogni anno, le memorie di meno di un decimo. Due crescite esponenziali con basi diverse si allontanano esponenzialmente: nel 1995 William Wulf e Sally McKee pubblicarono poche pagine con un titolo che annunciava l'urto contro il muro della memoria. Da allora una parte crescente dei transistor è dedicata alle cache: nei processori di oggi occupano spesso più superficie dei circuiti che calcolano. Il motivo della lentezza è fisico. Una cella è un condensatore minuscolo: cede poca carica e va letta con pazienza, e un segnale che attraversa la scheda impiega già qualche nanosecondo.
:::

## Le dimostrazioni {#dimostrazione}

**La formula del tempo medio.** Su $N$ letture, tutte pagano $t$ per guardare nel primo piano. Quelle mancate, $mN$, pagano in più il tempo medio del piano di sotto. In tutto $Nt+mN\,T_{\text{sotto}}$; dividendo per $N$ si ha la legge. $\square$

**Leggere per righe.** Una tabella di $n$ valori scritti di seguito occupa $n/B$ blocchi, se un blocco ne contiene $B$. Leggendola in ordine ogni blocco si carica una volta e i suoi $B$ valori si usano prima di passare oltre: i mancati sono $n/B$, qualunque sia la grandezza della cache, purché contenga un blocco. $\square$

**Leggere per colonne.** Con $R$ righe, fra due letture dello stesso blocco si toccano altri $R-1$ blocchi. Se la cache ne contiene meno di $R$ e fa uscire quello usato meno di recente, al ritorno il blocco è già uscito: ogni lettura manca, $n$ in tutto. Il rapporto con il caso precedente è $B$. $\square$

## Esempi svolti {#esempi}

::: esempio Tempo medio di accesso a tre livelli
L1 risponde in $4$ colpi di orologio e manca il $5\%$ delle letture. L2 risponde in $12$ e manca il $20\%$ di quelle che riceve. L3 risponde in $40$ e ne manca la metà. La memoria costa $200$ colpi. Qual è il tempo medio?

**Dal basso.** Per chi arriva a L3: $40+0{,}5\cdot200=140$. Per chi arriva a L2: $12+0{,}2\cdot140=40$.

**In cima.** $4+0{,}05\cdot40=6$ colpi. La memoria sta a duecento, e in media sembra vicina quasi quanto L1.

**Chi arriva in fondo.** $0{,}05\cdot0{,}2\cdot0{,}5=0{,}005$: cinque letture su mille raggiungono la memoria.
:::

::: esempio Numero di mancati di due visite
Nella tabella del problema i numeri sono da $4$ byte e i blocchi da $64$. Quante letture mancano nei due ordini?

**Per righe.** Un blocco contiene $16$ numeri: un mancato ogni $16$, circa un milione. Inoltre il processore si accorge che si sta andando in fila e chiede i blocchi seguenti in anticipo.

**Per colonne.** Una colonna tocca $4096$ blocchi, $256$ KiB: troppi per L1, che ne tiene meno di mille. Mancano tutte e diciassette i milioni di letture, servite in parte da L2. Il rapporto misurato, sedici, coincide qui con i numeri per blocco; in generale dipende anche dagli altri piani.
:::

Il programma simula una cache che fa uscire il blocco usato meno di recente, e conta i mancati per tre ordini di lettura e più grandezze.

```python Contare i mancati
from collections import OrderedDict

def mancati(posti, blocchi, per_blocco=4):
    cache, m = OrderedDict(), 0
    for p in posti:
        b = p // per_blocco
        if b in cache:
            cache.move_to_end(b)
        else:
            m += 1
            cache[b] = True
            if len(cache) > blocchi:
                cache.popitem(last=False)
    return m

L = 16
righe = [i * L + j for i in range(L) for j in range(L)]
colonne = [i * L + j for j in range(L) for i in range(L)]
quadretti = [i * L + j for r in range(0, L, 4) for c in range(0, L, 4)
             for i in range(r, r + 4) for j in range(c, c + 4)]
for blocchi in (4, 8, 15, 16):
    print(blocchi, [mancati(o, blocchi) for o in (righe, colonne, quadretti)])

tempo = 200
for t, m in ((40, 0.5), (12, 0.2), (4, 0.05)):
    tempo = t + m * tempo
print("tempo medio:", tempo)
>>> uscita
4 [64, 256, 64]
8 [64, 256, 64]
15 [64, 256, 64]
16 [64, 64, 64]
tempo medio: 6.0
```

Con quindici blocchi la strada per colonne manca sempre, con sedici fa bene quanto le altre: la soglia della dimostrazione. L'ordine a quadretti va bene già con quattro blocchi, e la terza lezione spiega a che cosa serve.

## Gli errori tipici {#errori}

::: errore Costo uniforme degli accessi
Contare le operazioni basta a confrontare algoritmi molto diversi fra loro. Fra due programmi che fanno le stesse operazioni il tempo può variare di dieci volte, e a decidere è l'ordine in cui toccano i dati.
:::

::: errore Dimensione della cache come rimedio generale
Una cache più grande è anche più lenta, e più lontana. Per questo i piani sono molti. E un programma che salta a caso su un miliardo di dati manca quasi sempre, con qualunque cache.
:::

::: errore Frequenza di successo al posto dei mancati
$97\%$ e $99\%$ sembrano quasi uguali. In mancati sono $3\%$ e $1\%$: tre volte tanto, e sono i mancati a costare. Conviene sempre ragionare sulla parte piccola.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo del tempo medio di accesso [base]
Una cache risponde in $2$ ns e la memoria in $80$ ns. Quanto vale il tempo medio con il $4\%$ di mancati? Quale percentuale di mancati lo porterebbe a $3$ ns?
>>> soluzione
**Il tempo.** $2+0{,}04\cdot80=5{,}2$ ns.
---
**La percentuale.** $2+80m=3$ dà $m=\tfrac1{80}=1{,}25\%$.
:::

::: esercizio Numero di blocchi letti [base]
Un vettore di $1000$ interi da $8$ byte comincia all'inizio di un blocco da $64$ byte. Quanti mancati ci sono leggendolo tutto, partendo da una cache vuota? E leggendo un elemento ogni otto? E uno ogni sedici?
>>> soluzione
**Tutto.** $8000/64=125$ blocchi, $125$ mancati su $1000$ letture.
---
**Uno ogni otto.** $125$ letture, ciascuna in un blocco nuovo: $125$ mancati. Un ottavo del lavoro, lo stesso viaggio.
---
**Uno ogni sedici.** Le letture sono $63$, e i mancati altrettanti.
:::

::: esercizio Località temporale e spaziale [medio]
Il ciclo `for (i = 0; i < n; i++) s = s + v[i] * v[i];` tocca `s`, `i`, `v[i]` e le proprie istruzioni. Per ciascuno di' quale località sfrutta.
>>> soluzione
**`s` e `i`.** Nel tempo: gli stessi due valori a ogni giro. Un compilatore li tiene nei registri.
---
**`v[i]`.** Nello spazio, perché gli elementi si visitano in fila; nel tempo per la seconda lettura dello stesso elemento.
---
**Le istruzioni.** Tutte e due: sono in fila, e si rileggono a ogni giro. Anche per loro c'è una cache L1, separata da quella dei dati.
:::

::: esercizio Convenienza di una cache più grande [medio]
Oggi L1 risponde in $4$ colpi e manca il $5\%$; dopo L1 il tempo medio è $40$. Raddoppiandola i mancati scendono al $4\%$ e il tempo sale a $5$ colpi. Conviene? E se il piano di sotto costasse $140$ colpi?
>>> soluzione
**Oggi.** $4+0{,}05\cdot40=6$. Raddoppiata: $5+0{,}04\cdot40=6{,}6$. Peggiora.
---
**Con $140$.** $4+7=11$ contro $5+5{,}6=10{,}6$: conviene. Più il viaggio è lungo, più vale la pena di evitarlo.
:::

::: esercizio Caso sfavorevole della politica LRU [avanzato]
Una cache contiene $k$ blocchi e fa uscire quello usato meno di recente. Un programma visita in cerchio $k+1$ blocchi, molte volte. Dimostra che ogni visita manca. Quanti mancati farebbe chi conoscesse il futuro e scegliesse sempre l'uscita migliore?
>>> soluzione
**Sempre mancato.** Quando si arriva a un blocco, dall'ultima sua visita se ne sono toccati altri $k$, tutti diversi. Sono i $k$ più recenti, riempiono la cache, e quello cercato ne è fuori. $\square$
---
**Conoscendo il futuro.** Conviene mandare via quello che servirà più tardi, cioè il **penultimo** arrivato in ordine di visita, quello appena prima dell'attuale. Dopo un mancato, i $k-1$ blocchi seguenti sono tutti presenti: si manca una volta ogni $k$ visite.
---
**La morale.** La regola «meno usato di recente» scommette che il passato somigli al futuro. Su un giro appena più grande della cache la scommessa è sempre persa.
:::

## Hai capito? {#domande}

::: domanda Motivazione dei trasferimenti a blocchi
Perché la memoria consegna $64$ byte anche quando ne è stato chiesto uno?
( ) Per semplicità: un byte solo è troppo piccolo per essere trasportato. | Si potrebbe, e il viaggio costerebbe quasi uguale.
(x) Perché è probabile che servano presto anche i suoi vicini. | È la località nello spazio, trasformata in circuito.
( ) Per controllare che il byte sia giusto. | I controlli sugli errori esistono, e sono un'altra faccenda.
:::

::: domanda Località temporale insufficiente
Un programma rilegge lo stesso valore dopo un miliardo di altre letture, sparse in tutta la memoria. Lo trova in cache?
(x) Quasi certamente no. | Il suo blocco è uscito da molto tempo.
( ) Sì, perché è già stato letto una volta. | Una cache conserva ciò che è recente, e nel frattempo si è riempita di altro.
( ) Dipende dal valore. | Il contenuto è irrilevante: conta l'indirizzo.
:::

::: domanda Priorità nella riduzione del tempo medio
Un programma ha $98$ letture su $100$ a segno, a $1$ ns, e due mancate, a $100$ ns. Che cosa conviene migliorare?
( ) È indifferente. | I due pesi sono diversi: $98$ ns contro $200$ ogni cento letture.
(x) I mancati. | Due letture costano il doppio di tutte le altre insieme.
( ) Le letture a segno, che sono quasi tutte. | Dimezzarne il tempo farebbe guadagnare un sesto del totale; togliere i mancati, due terzi.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Dai registri alla memoria il tempo cresce di centinaia di volte: per questo ci sono i piani.
- Località nel tempo: si riusa. Località nello spazio: si usano i vicini.
- $T=t+m\,T_{\text{sotto}}$: contano i mancati, anche quando sono pochi.
- Lo stesso calcolo in un altro ordine può costare dieci volte di meno.
:::

**Prima di questa lezione**: [Memoria, confronti, cicli](unit:istruzioni-e-assembly-2).

**Dopo questa lezione**: [Blocchi, insiemi, etichette](unit:memoria-e-cache-2).

**Per approfondire**: R. Bryant e D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, capitolo 6; W. Wulf e S. McKee, *Hitting the Memory Wall*, 1995.
