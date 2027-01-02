---
unit: reti-convoluzionali-3
titolo: Architetture convoluzionali
sottotitolo: Vedere lontano mettendo in fila sguardi brevi
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Campo recettivo di un filtro
Un filtro di lato tre vede tre quadretti per tre. In una foto un volto ne occupa centinaia. Come può una rete fatta di sguardi così corti riconoscere un volto intero, senza usare filtri enormi?
:::

Il secondo strato guarda la mappa del primo. Ogni suo quadretto riassume già tre quadretti per tre, quindi una finestra di tre su quella mappa ne vede cinque dell'immagine. Il terzo strato ne vede sette. Lo sguardo si allarga strato dopo strato, e se ogni tanto si dimezza la mappa si allarga molto più in fretta.

## L'idea in parole {#idea}

::: idea Il rapporto della catena di comando
In un grande cantiere ogni capomastro controlla tre operai. Ogni ingegnere legge i rapporti di tre capimastri, ogni direttore quelli di tre ingegneri. Il direttore parla con tre persone soltanto, eppure le sue decisioni dipendono dal lavoro di ventisette. Nessuno ha guardato tutto, e insieme hanno visto tutto.
:::

Dimezzare la mappa vuol dire tenere un rapporto ogni due: chi sta sopra copre il doppio del cantiere con lo stesso sforzo.

L'analogia ha due limiti.

- I capimastri si dividono gli operai. Le finestre invece si **sovrappongono**: gli operai di mezzo compaiono in più rapporti, e per questo tre strati vedono sette quadretti, meno di ventisette.
- Un rapporto si scrive in parole. Una mappa porta un solo tipo di notizia, e per dire cose diverse servono molte mappe.

## L'esperimento guidato {#esperimento}

::: previsione Campo recettivo di quattro strati
Quattro strati di filtri $3\times3$, uno dopo l'altro, vedono una zona di $9\times9$ quadretti. Se fra uno strato e l'altro la mappa si dimezza, quanto diventa larga la zona vista dall'ultimo?
( ) $9$, come prima: i filtri sono gli stessi.
( ) Circa $18$, il doppio.
(x) Più di $30$.
( ) Meno di $9$, perché la mappa è più piccola.
>>> esito
Diventa $38$. Dopo ogni dimezzamento un passo sulla mappa vale il doppio dei quadretti di partenza: i quattro strati aggiungono $2$, poi $4$, poi $8$, poi $16$ quadretti. Con un'immagine di lato $32$ l'ultimo strato la vede tutta.
:::

::: laboratorio filtri
{"vista":"strati","scelte":[{"nome":"foto piccola, 32","lato":32,"strati":3,"k":3},{"nome":"foto grande, 224","lato":224,"strati":6,"k":3,"riduci":true}]}
---
Con l'immagine da $32$ cerca due modi diversi di vederla tutta. Poi confronta i pesi e le moltiplicazioni: quale costa meno?
:::

Con filtri di lato $7$ bastano sei strati senza dimezzare, e servono milioni di pesi. Con filtri di lato $3$ e la mappa dimezzata a ogni passo bastano quattro strati e meno di centomila.

## Il formalismo {#formalismo}

::: lettura La zona vista
{"w":428,"h":188,"items":[{"t":"circle","p":[40,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[70,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[100,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[130,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[160,30,8],"c":"accent","parte":"v"},{"t":"circle","p":[190,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[220,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[250,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[280,30,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[40,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[70,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[100,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[130,76,8],"c":"force3","parte":"v"},{"t":"circle","p":[160,76,8],"c":"force3","parte":"v"},{"t":"circle","p":[190,76,8],"c":"force3","parte":"v"},{"t":"circle","p":[220,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[250,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[280,76,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"line","p":[160,39,130,67],"c":"muted","w":1.2},{"t":"line","p":[160,39,160,67],"c":"muted","w":1.2},{"t":"line","p":[160,39,190,67],"c":"muted","w":1.2},{"t":"circle","p":[40,122,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[70,122,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[100,122,8],"c":"force2","parte":"v"},{"t":"circle","p":[130,122,8],"c":"force2","parte":"v"},{"t":"circle","p":[160,122,8],"c":"force2","parte":"v"},{"t":"circle","p":[190,122,8],"c":"force2","parte":"v"},{"t":"circle","p":[220,122,8],"c":"force2","parte":"v"},{"t":"circle","p":[250,122,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[280,122,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"line","p":[130,85,100,113],"c":"muted","w":1.2},{"t":"line","p":[130,85,130,113],"c":"muted","w":1.2},{"t":"line","p":[130,85,160,113],"c":"muted","w":1.2},{"t":"line","p":[160,85,130,113],"c":"muted","w":1.2},{"t":"line","p":[160,85,160,113],"c":"muted","w":1.2},{"t":"line","p":[160,85,190,113],"c":"muted","w":1.2},{"t":"line","p":[190,85,160,113],"c":"muted","w":1.2},{"t":"line","p":[190,85,190,113],"c":"muted","w":1.2},{"t":"line","p":[190,85,220,113],"c":"muted","w":1.2},{"t":"circle","p":[40,168,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"circle","p":[70,168,8],"c":"force","parte":"v"},{"t":"circle","p":[100,168,8],"c":"force","parte":"v"},{"t":"circle","p":[130,168,8],"c":"force","parte":"v"},{"t":"circle","p":[160,168,8],"c":"force","parte":"v"},{"t":"circle","p":[190,168,8],"c":"force","parte":"v"},{"t":"circle","p":[220,168,8],"c":"force","parte":"v"},{"t":"circle","p":[250,168,8],"c":"force","parte":"v"},{"t":"circle","p":[280,168,8],"c":"muted","vuoto":true,"parte":"v"},{"t":"line","p":[100,131,70,159],"c":"muted","w":1.2},{"t":"line","p":[100,131,100,159],"c":"muted","w":1.2},{"t":"line","p":[100,131,130,159],"c":"muted","w":1.2},{"t":"line","p":[130,131,100,159],"c":"muted","w":1.2},{"t":"line","p":[130,131,130,159],"c":"muted","w":1.2},{"t":"line","p":[130,131,160,159],"c":"muted","w":1.2},{"t":"line","p":[160,131,130,159],"c":"muted","w":1.2},{"t":"line","p":[160,131,160,159],"c":"muted","w":1.2},{"t":"line","p":[160,131,190,159],"c":"muted","w":1.2},{"t":"line","p":[190,131,160,159],"c":"muted","w":1.2},{"t":"line","p":[190,131,190,159],"c":"muted","w":1.2},{"t":"line","p":[190,131,220,159],"c":"muted","w":1.2},{"t":"line","p":[220,131,190,159],"c":"muted","w":1.2},{"t":"line","p":[220,131,220,159],"c":"muted","w":1.2},{"t":"line","p":[220,131,250,159],"c":"muted","w":1.2},{"t":"text","p":[306,35],"s":"terzo strato","size":14.5,"c":"accent","a":"start","parte":"v"},{"t":"text","p":[306,81],"s":"secondo: vede 3","size":14.5,"c":"force3","a":"start","parte":"v"},{"t":"text","p":[306,127],"s":"primo: vede 5","size":14.5,"c":"force2","a":"start","parte":"v"},{"t":"text","p":[306,173],"s":"immagine: vede 7","size":14.5,"c":"force","a":"start","parte":"v"}]}
---
La **zona vista** da un'uscita è l'insieme dei quadretti dell'immagine da cui dipende. Se lo strato $i$ ha finestra $k_i$ e passo $s_i$, la sua larghezza è

$$\parte{v}{R_L}=1+\sum_{i=1}^L(k_i-1)\prod_{j<i}s_j$$

[v] zona vista : cresce di $k_i-1$ per ogni strato, moltiplicato per i passi già fatti; nel disegno tutti i passi valgono $1$
:::

**Ridurre la mappa.** Il modo classico divide la mappa in riquadri $2\times2$ e tiene di ognuno il **massimo** oppure la **media**. Il lato si dimezza, i pesi da imparare sono zero. In alternativa si usa un filtro con passo $2$, che impara da solo come riassumere.

**Il costo.** Uno strato con $c$ canali in entrata, $m$ filtri di lato $k$ e una mappa $h\times l$ ha

$$(k^2c+1)\,m\ \text{pesi},\qquad k^2\,c\,m\,h\,l\ \text{moltiplicazioni}.$$

I pesi dipendono dal prodotto dei canali, le moltiplicazioni anche dalla superficie della mappa. Per questo si raddoppiano i filtri quando si dimezza il lato: la superficie si divide per quattro, il prodotto dei canali si moltiplica per quattro, e il lavoro per strato resta circa uguale.

**Filtri piccoli in fila.** Tre strati $3\times3$ vedono $7\times7$, come un solo strato $7\times7$. Con $c$ canali in entrata e in uscita costano $27c^2$ pesi contro $49c^2$, e fra uno e l'altro ci sono due attivazioni in più.

**Filtri di lato uno.** Un filtro $1\times1$ guarda un quadretto solo e tutti i suoi canali: li mescola in combinazioni nuove. Serve a ridurre o ad aumentare il numero delle mappe spendendo poco.

::: legge Struttura di una rete convoluzionale classica
La rete con cui nel $1998$ si leggevano gli assegni, su immagini $32\times32$ a un canale:

| strato | uscita | pesi | vede |
|---|---|---|---|
| $6$ filtri $5\times5$ | $28\times28\times6$ | $156$ | $5$ |
| dimezza | $14\times14\times6$ | $0$ | $6$ |
| $16$ filtri $5\times5$ | $10\times10\times16$ | $2416$ | $14$ |
| dimezza | $5\times5\times16$ | $0$ | $16$ |
| denso, $120$ | $120$ | $48\,120$ | tutto |
| denso, $84$ | $84$ | $10\,164$ | tutto |
| denso, $10$ | $10$ | $850$ | tutto |
:::

In tutto $61\,706$ pesi, e quasi tutti stanno negli strati densi. La versione originale collegava alcuni filtri soltanto a una parte delle mappe, e ne aveva un po' meno. Le reti più recenti sostituiscono gli strati densi con una media su ogni mappa.

::: approfondimento Da AlexNet a ResNet
Nel $2012$ una rete di otto strati, di Alex Krizhevsky, Ilya Sutskever e Geoffrey Hinton, vinse la gara ImageNet con un errore del $15{,}3\%$ sulle prime cinque risposte, contro il $26{,}2\%$ della seconda classificata. Aveva imparato su due schede grafiche da gioco. Nel $2014$ Karen Simonyan e Andrew Zisserman mostrarono che conviene usare solo filtri $3\times3$, in reti di $16$ o $19$ strati. L'anno dopo, con le scorciatoie, si arrivò a $152$.
:::

## Le dimostrazioni {#dimostrazione}

**La zona vista.** Sia $S_i=\prod_{j\le i}s_j$ la distanza, in quadretti dell'immagine, fra due uscite vicine dello strato $i$. Un'uscita dello strato $i$ legge $k_i$ uscite vicine dello strato $i-1$. La prima e l'ultima distano $(k_i-1)S_{i-1}$ quadretti, e ognuna vede una zona larga $R_{i-1}$. L'unione è larga $R_i=R_{i-1}+(k_i-1)S_{i-1}$. Con $R_0=1$ si ottiene la somma. $\square$

**Crescita lenta e crescita veloce.** Con $L$ strati uguali e passo $1$ si ha $R_L=1+L(k-1)$: crescita lineare. Se ogni strato è seguito da un dimezzamento, il termine dello strato $i$ si moltiplica per $2^{i-1}$, e la somma cresce come $2^L$. $\square$

**Vedere e contare.** Il quadretto centrale della zona vista raggiunge l'uscita per molte strade, quello all'angolo per una sola. Con filtri di lato $3$ e pesi simili, il numero delle strade a distanza $d$ dal centro segue i coefficienti dello sviluppo di $(1+x+x^2)^L$: una campana larga circa $\sqrt L$, mentre la zona cresce come $L$. In pratica un'uscita dipende soprattutto dal centro di ciò che vede. $\square$

## Esempi svolti {#esempi}

::: esempio Campo recettivo con e senza dimezzamenti
Calcola la zona vista da quattro strati $3\times3$ di fila, e da quattro strati $3\times3$ con un dimezzamento $2\times2$ dopo ciascuno dei primi tre.

**Di fila.** $1+4\cdot2=9$.

**Con i dimezzamenti.** Filtro $+2$, riquadro $+1$; poi $+4$, $+2$; poi $+8$, $+4$; infine $+16$. In tutto $1+3+6+12+16=38$.

**La lettura.** Anche il riquadro del massimo allarga lo sguardo: legge due quadretti vicini della mappa.
:::

::: esempio Operazioni e numero di canali
Uno strato lavora su mappe $56\times56$ con $64$ canali in entrata e $64$ filtri $3\times3$. Il seguente su mappe $28\times28$ con $128$ e $128$. Confronta pesi e moltiplicazioni.

**I pesi**, senza soglie: $9\cdot64\cdot64=36\,864$ e $9\cdot128\cdot128=147\,456$.

**Le moltiplicazioni.** $36\,864\cdot3136$ e $147\,456\cdot784$: lo stesso numero, circa $116$ milioni.

**La lettura.** La memoria per i pesi si concentra negli ultimi strati, quella per le mappe nei primi.
:::

::: esempio Blocco a collo di bottiglia
Uno strato riceve $256$ mappe e deve produrne $256$ con filtri $3\times3$. Confronta la strada diretta con: ridurre a $64$ con filtri $1\times1$, lavorare con $64$ filtri $3\times3$, tornare a $256$ con filtri $1\times1$.

**Diretta.** $9\cdot256\cdot256=589\,824$ pesi.

**Con l'imbuto.** $256\cdot64+9\cdot64\cdot64+64\cdot256=16\,384+36\,864+16\,384=69\,632$.

**La lettura.** Otto volte e mezzo in meno, per la stessa zona vista. Le reti da $152$ strati sono fatte così.
:::

```python Il registro di una rete
def registro(lato, canali, strati):
    vede, salto, totale = 1, 1, 0
    for nome, k, m, p, s in strati:
        if nome == "filtri":
            pesi, canali = (k * k * canali + 1) * m, m
        else:
            pesi = 0
        lato = (lato + 2 * p - k) // s + 1
        vede += (k - 1) * salto
        salto *= s
        totale += pesi
        print(f"{nome:8} {lato:3} x {lato:3} x {canali:3} {pesi:7} {vede:4}")
    print(totale)

registro(64, 3, [
    ("filtri", 3, 32, 1, 1), ("filtri", 3, 32, 1, 1), ("dimezza", 2, 0, 0, 2),
    ("filtri", 3, 64, 1, 1), ("filtri", 3, 64, 1, 1), ("dimezza", 2, 0, 0, 2),
    ("filtri", 3, 128, 1, 1), ("dimezza", 2, 0, 0, 2),
])
>>> uscita
filtri    64 x  64 x  32     896    3
filtri    64 x  64 x  32    9248    5
dimezza   32 x  32 x  32       0    6
filtri    32 x  32 x  64   18496   10
filtri    32 x  32 x  64   36928   14
dimezza   16 x  16 x  64       0   16
filtri    16 x  16 x 128   73856   24
dimezza    8 x   8 x 128       0   28
139424
```

Per ogni strato: misure della mappa, pesi, larghezza della zona vista. Otto strati portano una foto di $64$ quadretti a mappe di $8$, e ogni quadretto finale ne vede $28$.

## Gli errori tipici {#errori}

::: errore Riduzione prematura della risoluzione
Un oggetto di otto quadretti dopo tre dimezzamenti è un punto solo. Se la rete deve trovare cose piccole, le prime mappe vanno tenute grandi, oppure le si richiama in seguito accanto a quelle ridotte.
:::

::: errore Campo recettivo ampio ma insufficiente
Che un'uscita possa dipendere da tutta l'immagine è necessario per riconoscere un oggetto grande. Che ne dipenda davvero lo decidono i pesi, e di solito il centro conta molto più dei margini.
:::

::: errore Memoria delle mappe trascurata
Durante l'addestramento si conservano tutte le mappe, per il ritorno. Con foto grandi le prime mappe occupano più memoria di tutti i pesi insieme.
:::

## Esercizi {#esercizi}

::: esercizio Campo recettivo di cinque strati [base]
Quanto vedono cinque strati $3\times3$ con passo $1$? E due strati $5\times5$? Quanti strati $3\times3$ servono per vedere $21$ quadretti?
>>> soluzione
**Cinque di lato tre.** $1+5\cdot2=11$. **Due di lato cinque.** $1+2\cdot4=9$.
---
**Per vedere $21$.** $1+2L=21$, quindi $L=10$.
:::

::: esercizio Riduzione a riquadri $2\times2$ [base]
Riduci a riquadri $2\times2$, con il massimo e con la media, la mappa con righe $(1,3,0,0)$, $(5,7,0,4)$, $(2,2,1,1)$, $(2,2,1,9)$.
>>> soluzione
**Il massimo.** $(7,4)$ e $(2,9)$.
---
**La media.** $(4,1)$ e $(2,3)$. Il $9$ isolato resta intero nel primo caso, e nel secondo si diluisce.
:::

::: esercizio Filtri piccoli in sequenza e filtro grande [medio]
Con $16$ canali in entrata e in uscita confronta pesi, soglie comprese, e moltiplicazioni per quadretto di tre strati $3\times3$ e di uno $7\times7$.
>>> soluzione
**I pesi.** Tre strati: $3\cdot16\cdot(9\cdot16+1)=6960$. Uno: $16\cdot(49\cdot16+1)=12\,560$.
---
**Le moltiplicazioni per quadretto.** $3\cdot9\cdot256=6912$ contro $49\cdot256=12\,544$: circa il $45\%$ in meno.
:::

::: esercizio Progetto di una rete per oggetti di dimensione nota [medio]
Devi riconoscere segnali stradali che nelle foto sono larghi fra $16$ e $60$ quadretti. Usi blocchi formati da uno strato $3\times3$ e un dimezzamento. Quanti blocchi servono perché un'uscita veda un segnale intero? Quanto è largo allora sull'ultima mappa il segnale più piccolo?
>>> soluzione
**La zona vista.** Ogni blocco aggiunge $3\cdot2^{i-1}$: dopo $B$ blocchi $R=1+3(2^B-1)$, cioè $4$, $10$, $22$, $46$, $94$. Ne servono cinque.
---
**Il segnale piccolo.** Su una mappa ridotta di $2^5=32$ volte il segnale largo $16$ occupa mezzo quadretto: rischia di sparire.
---
**Il rimedio.** Decidere su due mappe: quella dopo tre blocchi per i segnali piccoli, l'ultima per i grandi.
:::

::: esercizio Filtri dilatati [avanzato]
Un filtro **dilatato** di fattore $d$ legge tre quadretti distanti $d$ fra loro. Quanto vede uno strato? Quanto vedono $L$ strati con $d=1,2,4,\dots,2^{L-1}$ e passo $1$? Quale vantaggio ha rispetto al dimezzare?
>>> soluzione
**Uno strato.** Fra il primo e l'ultimo quadretto ci sono $2d$ passi: vede $2d+1$.
---
**$L$ strati.** Ognuno aggiunge $2d$: $1+2(1+2+\dots+2^{L-1})=2^{L+1}-1$. Con cinque strati, $63$.
---
**Il vantaggio.** Lo sguardo cresce come nel dimezzare, e la mappa conserva tutti i suoi quadretti: utile quando si deve dare una risposta per ogni punto, o per ogni istante di un suono.
:::

## Hai capito? {#domande}

::: domanda Campo recettivo insufficiente
Una rete ha tre strati $3\times3$ con passo $1$ e poi decide quadretto per quadretto. Riconosce bene i mattoni di un muro e mai le case. Perché?
( ) Ha pochi filtri per strato. | Più filtri darebbero più tipi di notizie, sempre sulla stessa zona piccola.
(x) Ogni uscita vede solo sette quadretti per sette. | Un mattone ci sta, una casa no.
( ) Mancano gli strati densi, senza i quali un oggetto intero resta invisibile. | Basta allargare la zona vista, con più strati o con dimezzamenti.
:::

::: domanda Distribuzione dei pesi fra gli strati
Nella rete classica della tabella quale scelta ridurrebbe di più il numero dei pesi?
(x) Una media su ogni mappa prima del primo strato denso. | I suoi ingressi passano da $400$ a $16$, e i $48\,120$ pesi diventano $2040$.
( ) Immagini di partenza più grandi. | Aumenterebbero gli ingressi del primo strato denso, e i suoi pesi.
( ) Filtri $3\times3$ al posto dei $5\times5$. | I filtri hanno in tutto $2572$ pesi su più di sessantamila.
:::

::: domanda Funzione del filtro $1\times1$
A che cosa serve un filtro $1\times1$?
( ) A nulla: moltiplicare ogni quadretto per un numero lascia la mappa com'era. | Accadrebbe con un canale solo; con molti canali li combina.
( ) Ad allargare la zona vista. | La sua finestra è di un quadretto: la zona resta uguale.
(x) A mescolare i canali di ogni quadretto e a cambiarne il numero. | È un piccolo strato denso applicato in ogni posto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Ogni strato guarda la mappa del precedente, e la zona vista cresce di $k-1$ per il prodotto dei passi già fatti.
- Dimezzare la mappa fa crescere lo sguardo in modo esponenziale e riduce i conti.
- Molti filtri piccoli in fila costano meno di uno grande, e piegano di più.
- Le mappe si restringono e si moltiplicano: meno «dove», più «che cosa».
:::

**Prima di questa lezione**: [Condivisione dei pesi](unit:reti-convoluzionali-2).

**Dopo questa lezione**: [Interpretazione delle mappe e trasferimento](unit:reti-convoluzionali-4).

**Per approfondire**: Y. LeCun, L. Bottou, Y. Bengio, P. Haffner, «Gradient-based learning applied to document recognition», *Proceedings of the IEEE*, 1998; K. Simonyan, A. Zisserman, «Very Deep Convolutional Networks for Large-Scale Image Recognition», 2014; W. Luo e altri, «Understanding the Effective Receptive Field», 2016.
