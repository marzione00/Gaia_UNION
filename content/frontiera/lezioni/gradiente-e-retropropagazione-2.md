---
unit: gradiente-e-retropropagazione-2
titolo: Algoritmo di retropropagazione
sottotitolo: Una passata avanti, una indietro, e ogni peso conosce la sua parte di colpa
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Derivate rispetto a un milione di pesi
Una rete ha un milione di pesi e risponde male. Per sapere come cambiare un peso si può spostarlo di pochissimo, rifare tutto il conto e guardare se l'errore scende. Con un milione di pesi sono un milione di conti completi, per **un solo** passo di discesa. Si può fare di meglio?
:::

Sì, e di molto. Con una passata in avanti e una all'indietro si ottengono tutte le derivate insieme, a un prezzo paragonabile a quello di due o tre conti. Il metodo si chiama **retropropagazione**, ed è la regola della catena applicata con ordine.

## L'idea in parole {#idea}

::: idea Il piatto troppo salato
Un piatto torna in cucina: troppo salato. Il capocuoco chiede alla salsa quanto ha inciso, la salsa lo chiede al brodo, il brodo al sale. A ogni passaggio la colpa si **moltiplica** per quanto quel passaggio amplifica: se un grammo in più nel brodo ne mette mezzo nel piatto, metà del rimprovero arriva al brodo. Chi ha contribuito per due strade riceve due rimproveri, che si **sommano**.
:::

L'analogia ha due limiti.

- La colpa qui ha un segno. Una derivata negativa dice che aumentare quel peso farebbe **scendere** l'errore.
- La derivata vale per spostamenti piccoli. Raddoppiare un peso può avere un effetto diverso da quello previsto.

## L'esperimento guidato {#esperimento}

::: previsione Confronto fra le derivate di due pesi
Un neurone logistico riceve $x_1=2$ e $x_2=1$, con pesi $w_1=1$, $w_2=-1$ e soglia $0$. La risposta giusta era $0$, e l'errore è il quadrato dello scarto. Quale derivata è più grande in valore assoluto?
(x) Quella rispetto a $w_1$.
( ) Quella rispetto a $w_2$.
( ) Quella rispetto alla soglia.
( ) Sono uguali, perché la somma le tratta allo stesso modo.
>>> esito
Fino alla somma le tre strade portano lo stesso valore, $0{,}287$. L'ultimo tratto moltiplica per l'ingresso: $2$ per $w_1$, $1$ per $w_2$, e la soglia riceve il valore così com'è. Si ottiene $0{,}575$, $0{,}287$ e $0{,}287$.
:::

::: laboratorio neuroni
{"vista":"grafo","scelte":[{"nome":"un neurone","conto":"neurone"},{"nome":"un peso usato due volte","conto":"doppio"},{"nome":"due strati in fila","conto":"strati"}]}
---
Vai avanti un passo alla volta: prima si riempiono i valori, poi le derivate tornano. Nel secondo conto cerca il momento in cui due contributi si sommano.
:::

Il conto si disegna come un **grafo**: un nodo per ogni operazione, una freccia per ogni ingresso. Ogni nodo sa fare due cose: calcolare la sua uscita, e dire quanto l'uscita cambia se cambia ciascun ingresso.

## Il formalismo {#formalismo}

::: lettura La regola della catena in fila
{"w":428,"h":188,"items":[{"t":"circle","p":[46,84,22],"c":"ax","vuoto":true,"w":2.2},{"t":"text","p":[46,91],"s":"w","size":20,"c":"ax","i":true},{"t":"circle","p":[158,84,22],"c":"ax","vuoto":true,"w":2.2},{"t":"text","p":[158,91],"s":"z","size":20,"c":"ax","i":true},{"t":"circle","p":[270,84,22],"c":"ax","vuoto":true,"w":2.2},{"t":"text","p":[270,91],"s":"a","size":20,"c":"ax","i":true},{"t":"circle","p":[382,84,22],"c":"ax","vuoto":true,"w":2.2},{"t":"text","p":[382,91],"s":"L","size":20,"c":"ax","i":true},{"t":"arrow","p":[70,76,134,76],"c":"force","w":2.4,"parte":"v"},{"t":"text","p":[102.0,62],"s":"· x","size":15.5,"c":"force","parte":"v"},{"t":"arrow","p":[134,94,70,94],"c":"force2","w":2.6,"parte":"l"},{"t":"arrow","p":[182,76,246,76],"c":"force","w":2.4,"parte":"v"},{"t":"text","p":[214.0,62],"s":"φ","size":15.5,"c":"force","parte":"v"},{"t":"arrow","p":[246,94,182,94],"c":"force2","w":2.6,"parte":"l"},{"t":"arrow","p":[294,76,358,76],"c":"force","w":2.4,"parte":"v"},{"t":"text","p":[326.0,62],"s":"perdita","size":15.5,"c":"force","parte":"v"},{"t":"arrow","p":[358,94,294,94],"c":"force2","w":2.6,"parte":"l"},{"t":"text","p":[102.0,122],"s":"∂z","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"line","p":[89.0,127,115.0,127],"c":"force2","w":1.6,"parte":"l"},{"t":"text","p":[102.0,143],"s":"∂w","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"text","p":[214.0,122],"s":"∂a","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"line","p":[201.0,127,227.0,127],"c":"force2","w":1.6,"parte":"l"},{"t":"text","p":[214.0,143],"s":"∂z","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"text","p":[326.0,122],"s":"∂L","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"line","p":[313.0,127,339.0,127],"c":"force2","w":1.6,"parte":"l"},{"t":"text","p":[326.0,143],"s":"∂a","size":15.5,"c":"force2","i":true,"parte":"l"},{"t":"text","p":[214,24],"s":"i valori vanno avanti","size":15,"c":"force","parte":"v"},{"t":"text","p":[214,176],"s":"le derivate tornano, moltiplicandosi","size":15,"c":"force2","parte":"l"}]}
---
Un peso $w$ entra in una somma $z$, la somma passa per l'attivazione $a$, l'uscita decide la perdita $L$.

$$\parte{g}{\frac{\partial L}{\partial w}}=\parte{l}{\frac{\partial L}{\partial a}\cdot\frac{\partial a}{\partial z}\cdot\frac{\partial z}{\partial w}}$$

[v] andata : si calcolano e si conservano $z$, $a$ e $L$, perché al ritorno servono
[l] derivate locali : ogni passaggio dice quanto amplifica; per una rampa vale $1$ oppure $0$
[g] gradiente : il prodotto lungo la strada: di quanto cambia $L$ se $w$ cresce di poco
:::

**In una rete.** Per ogni strato si definisce l'**errore** $\delta^{(k)}=\tfrac{\partial L}{\partial z^{(k)}}$, un numero per neurone. L'ultimo si calcola dalla perdita. Gli altri si ricavano uno dall'altro, andando indietro:

$$\delta^{(k)}=\varphi'\big(z^{(k)}\big)\odot\big(W^{(k+1)}\big)^{\mathsf T}\delta^{(k+1)},$$

$$\frac{\partial L}{\partial W^{(k)}}=\delta^{(k)}\big(a^{(k-1)}\big)^{\mathsf T},\qquad \frac{\partial L}{\partial b^{(k)}}=\delta^{(k)}.$$

Il segno $\odot$ è il prodotto elemento per elemento. Si legge così: l'errore attraversa gli stessi pesi dell'andata, in senso opposto, e ogni neurone lo moltiplica per la sua pendenza. La derivata di un peso è l'errore di chi lo usa per il valore che gli è passato sotto.

**L'ultimo strato.** Con la logistica e la sorpresa come perdita, oppure con la softmax, si ha $\delta^{(L)}=p-y$, probabilità dichiarata meno risposta vera: le pendenze dell'attivazione si semplificano.

::: legge Costo della retropropagazione
Per un conto fatto di somme, prodotti e funzioni di una variabile, calcolare **tutte** le derivate dell'unico risultato costa al massimo un piccolo multiplo del conto stesso, qualunque sia il numero degli ingressi.
:::

::: lettura Un peso, due usi
{"w":400,"h":194,"items":[{"t":"rect","vuoto":true,"p":[30.0,71,52,30],"c":"accent","r":8,"parte":"s"},{"t":"text","p":[56,91],"s":"w","size":14.5,"c":"accent","parte":"s"},{"t":"rect","vuoto":true,"p":[136.0,21,108,30],"c":"force","r":8},{"t":"text","p":[190,41],"s":"primo uso","size":14.5,"c":"force"},{"t":"rect","vuoto":true,"p":[136.0,121,108,30],"c":"force","r":8},{"t":"text","p":[190,141],"s":"secondo uso","size":14.5,"c":"force"},{"t":"rect","vuoto":true,"p":[330.0,71,52,30],"c":"ax","r":8},{"t":"text","p":[356,91],"s":"L","size":14.5,"c":"ax"},{"t":"arrow","p":[330,78,246,44],"c":"force2","w":2.6},{"t":"arrow","p":[330,94,246,128],"c":"force2","w":2.6},{"t":"arrow","p":[135,46,83,74],"c":"force2","w":2.6,"parte":"s"},{"t":"arrow","p":[135,126,83,98],"c":"force2","w":2.6,"parte":"s"},{"t":"text","p":[104,48],"s":"0,8","size":15.5,"c":"force2","parte":"s"},{"t":"text","p":[100,134],"s":"−0,3","size":15.5,"c":"force2","parte":"s"},{"t":"text","p":[56,182],"s":"0,8 − 0,3 = 0,5","size":15.5,"c":"accent","a":"start","parte":"s"}]}
---
Lo stesso peso entra in due punti del conto. Da ogni uso torna una derivata.

$$\parte{s}{\frac{\partial L}{\partial w}=0{,}8+(-0{,}3)=0{,}5}$$

[s] somma : la derivata totale è la somma dei contributi, ognuno con il suo segno
:::

È ciò che succede con i filtri che scorrono su un'immagine e con le reti che leggono una parola dopo l'altra: gli stessi pesi compaiono in molti punti del conto.

**Si può andare anche nell'altro verso.** Spingendo in avanti la derivata rispetto a **un** ingresso si ottiene la sua influenza su tutte le uscite. Conviene quando gli ingressi sono pochi e le uscite molte. Per una rete vale il contrario: milioni di ingressi, i pesi, e una perdita sola.

::: approfondimento Storia della retropropagazione
L'accumulo all'indietro compare nella tesi di Seppo Linnainmaa, a Helsinki nel $1970$, come metodo per seguire gli errori di arrotondamento. Paul Werbos ne propose l'uso per modelli simili alle reti nella sua tesi del $1974$. Il lavoro che lo rese popolare è del $1986$, di David Rumelhart, Geoffrey Hinton e Ronald Williams: mostrava che i neuroni nascosti, addestrati così, inventano da soli rappresentazioni utili. Oggi nessuno scrive queste derivate a mano: programmi come PyTorch e JAX registrano il conto mentre avviene e lo ripercorrono al contrario.
:::

## Le dimostrazioni {#dimostrazione}

**La ricorsione.** Il neurone $j$ dello strato $k$ influisce sulla perdita soltanto attraverso le somme dello strato seguente, $z_i^{(k+1)}=\sum_jw_{ij}\varphi(z_j^{(k)})+b_i$. Per la regola della catena in più variabili

$$\delta_j^{(k)}=\sum_i\frac{\partial L}{\partial z_i^{(k+1)}}\frac{\partial z_i^{(k+1)}}{\partial z_j^{(k)}}=\sum_i\delta_i^{(k+1)}w_{ij}\,\varphi'\big(z_j^{(k)}\big),$$

che è la formula, scritta per componenti. Il peso $w_{ji}$ dello strato $k$ compare in una somma sola, $z_j^{(k)}$, con derivata $a_i^{(k-1)}$. $\square$

**La somma sulle strade.** Svolgendo la ricorsione, la derivata di $L$ rispetto a un nodo è la somma, su tutte le strade che portano da quel nodo a $L$, del prodotto delle derivate locali lungo la strada. Fra due strati larghi $n$ le strade si moltiplicano per $n$: con $L$ strati sono circa $n^{L-1}$.

La ricorsione le tratta tutte insieme, perché raccoglie in un nodo la somma già fatta delle strade che partono da lui. È la stessa economia della programmazione dinamica. $\square$

**Il costo.** All'indietro ogni freccia del grafo chiede un prodotto e una somma. All'andata ogni freccia portava un ingresso a un'operazione. I due conteggi differiscono per un fattore fisso, più il costo delle derivate locali, che per le funzioni usuali si ricavano dai valori già calcolati: $\sigma'=\sigma(1-\sigma)$, $\tanh'=1-\tanh^2$. $\square$

**L'ultimo strato.** Per la logistica con perdita $L=-y\ln p-(1-y)\ln(1-p)$ e $p=\sigma(z)$:

$$\frac{dL}{dz}=\Big(-\frac yp+\frac{1-y}{1-p}\Big)p(1-p)=-y(1-p)+(1-y)p=p-y.\qquad\square$$

## Esempi svolti {#esempi}

::: esempio Retropropagazione in un neurone logistico
Con i numeri dell'esperimento, $L=(\sigma(w_1x_1+w_2x_2+b)-y)^2$: calcola le derivate rispetto ai pesi.

**Avanti.** $z=2-1+0=1$, $a=\sigma(1)=0{,}7311$, $L=0{,}7311^2\approx 0{,}534$.

**Indietro.** $\tfrac{\partial L}{\partial a}=2(a-y)=1{,}4621$. $\tfrac{\partial a}{\partial z}=0{,}7311\cdot0{,}2689=0{,}1966$. Il loro prodotto è $\delta=0{,}2875$.

**I pesi.** $\delta x_1=0{,}5749$, $\delta x_2=0{,}2875$, $\delta=0{,}2875$ per la soglia.

**La lettura.** Tutte positive: per avvicinare la risposta a $0$ i tre numeri devono scendere, $w_1$ più degli altri.
:::

::: esempio Retropropagazione in due strati
$L=(v\tanh(wx)-y)^2$ con $x=1$, $w=1{,}5$, $v=2$, $y=1$. Trova le derivate rispetto a $v$ e a $w$.

**Avanti.** $a=\tanh1{,}5=0{,}9051$, risposta $1{,}8103$, scarto $0{,}8103$.

**Indietro.** $\tfrac{\partial L}{\partial v}=2\cdot0{,}8103\cdot0{,}9051\approx 1{,}467$. Verso $w$: $1{,}6206\cdot v\cdot(1-a^2)\cdot x=1{,}6206\cdot2\cdot0{,}1807\approx 0{,}586$.

**La lettura.** Il fattore $1-a^2$ è piccolo, perché la $\tanh$ è già quasi piatta: il primo strato riceve un segnale ridotto. Con molti strati questi fattori si accumulano.
:::

::: esempio Peso condiviso fra due rami
$L=(\tanh(wx_1)+wx_2)^2$ con $w=0{,}5$, $x_1=2$, $x_2=-1$. Quanto vale $\tfrac{dL}{dw}$?

**Avanti.** $\tanh1=0{,}7616$, somma $0{,}2616$, quindi $\tfrac{\partial L}{\partial s}=0{,}5232$.

**Le due strade.** Per la prima $0{,}5232\cdot0{,}4200\cdot2\approx 0{,}439$. Per la seconda $0{,}5232\cdot(-1)=-0{,}523$.

**La lettura.** $0{,}439-0{,}523\approx -0{,}084$: i due usi tirano in versi opposti, e la derivata è la loro somma.
:::

```python Un motore di derivate in venti righe
from math import tanh

class Numero:
    def __init__(self, valore, da=()):
        self.v, self.da, self.g = valore, da, 0.0

    def __add__(self, o):
        return Numero(self.v + o.v, ((self, 1.0), (o, 1.0)))

    def __mul__(self, o):
        return Numero(self.v * o.v, ((self, o.v), (o, self.v)))

    def tanh(self):
        t = tanh(self.v)
        return Numero(t, ((self, 1 - t * t),))

    def indietro(self):
        ordine, visti = [], set()
        def visita(n):
            if id(n) not in visti:
                visti.add(id(n))
                for m, _ in n.da:
                    visita(m)
                ordine.append(n)
        visita(self)
        self.g = 1.0
        for n in reversed(ordine):
            for m, d in n.da:
                m.g += n.g * d

def perdita(w):
    s = (w * Numero(2)).tanh() + w * Numero(-1)
    return s * s

w = Numero(0.5)
perdita(w).indietro()
print(f"{w.g:.6f}")
for h in (1e-1, 1e-3, 1e-5):
    d = (perdita(Numero(0.5 + h)).v - perdita(Numero(0.5 - h)).v) / (2 * h)
    print(f"{h:g} {d:.6f}")
>>> uscita
-0.083737
0.1 -0.075605
0.001 -0.083736
1e-05 -0.083737
```

La prima riga è il risultato del motore, le altre le differenze finite con spostamenti sempre più piccoli. Un confronto così, su pochi pesi, è il modo più sicuro di controllare una retropropagazione scritta da sé.

## Gli errori tipici {#errori}

::: errore Somma dei contributi omessa
Se un valore entra in due operazioni, la sua derivata è la somma dei due contributi. Un programma che scrive il secondo sopra il primo funziona su tutte le reti senza valori condivisi, e sbaglia in silenzio sulle altre.
:::

::: errore Calcolo del gradiente e aggiornamento dei pesi
La retropropagazione calcola il gradiente, e basta. Che cosa farne lo decide il metodo di discesa: quanto lungo il passo, con quale memoria, su quanti esempi.
:::

::: errore Inizializzazione con pesi uguali
Se i neuroni di uno strato hanno gli stessi pesi, ricevono lo stesso errore e cambiano nello stesso modo: restano copie per sempre. Si comincia con pesi scelti a caso, piccoli e diversi.
:::

## Esercizi {#esercizi}

::: esercizio Derivate di un neurone a rampa [base]
Un neurone calcola $a=\max(0,wx+b)$ con $w=3$, $x=2$, $b=-1$. Dal seguito della rete arriva $\tfrac{\partial L}{\partial a}=-0{,}5$. Trova le derivate rispetto a $w$, $b$ e $x$. Che cosa cambia se $b=-7$?
>>> soluzione
**Avanti.** $z=5>0$: la rampa ha pendenza $1$ e $\delta=-0{,}5$.
---
**Indietro.** Rispetto a $w$: $-0{,}5\cdot2=-1$; a $b$: $-0{,}5$; a $x$: $-0{,}5\cdot3=-1{,}5$.
---
**Con $b=-7$** si ha $z=-1$: la pendenza è zero e tutte le derivate si annullano. Per questo esempio il neurone smette di imparare.
:::

::: esercizio Dimensioni delle matrici nel ritorno [base]
Uno strato passa da $50$ a $30$ neuroni. Che misure hanno $W$, $\delta$, $a^{(k-1)}$ e il gradiente rispetto a $W$? Controlla che la formula le rispetti.
>>> soluzione
**Le misure.** $W$: $30\times50$. $\delta$: $30$ righe. $a^{(k-1)}$: $50$ righe.
---
**Il gradiente** $\delta\,(a^{(k-1)})^{\mathsf T}$ è $30\times1$ per $1\times50$, cioè $30\times50$: come $W$. All'indietro $W^{\mathsf T}\delta$ dà $50$ numeri, uno per neurone dello strato prima.
:::

::: esercizio Costo rispetto alle differenze finite [medio]
Una rete densa ha strati di $100$, $100$, $100$ e $1$ neuroni. Conta le moltiplicazioni di una passata in avanti. Quante ne servono per tutte le derivate con le differenze finite, spostando un peso alla volta? E con la retropropagazione, contando per ogni peso un prodotto per l'errore che torna e uno per la derivata?
>>> soluzione
**Avanti.** Una per peso: $100\cdot100+100\cdot100+100=20\,100$.
---
**Differenze finite.** Una passata per ogni peso, più quella di partenza: circa $20\,100^2\approx 4\cdot10^8$.
---
**All'indietro.** Due per peso, più l'andata: $3\cdot20\,100\approx 6\cdot10^4$. Il rapporto è circa $6700$, e cresce con la rete.
:::

::: esercizio Derivate rispetto agli ingressi [medio]
La retropropagazione dà gratis anche $\tfrac{\partial L}{\partial x}$. Scrivi la formula, e proponi due usi di questo gradiente che lasciano i pesi come sono.
>>> soluzione
**La formula.** $\tfrac{\partial L}{\partial x}=\big(W^{(1)}\big)^{\mathsf T}\delta^{(1)}$.
---
**Capire.** Dice quali quadretti di un'immagine, cambiando di poco, cambierebbero di più la risposta.
---
**Ingannare.** Spostando l'ingresso nel verso del gradiente la perdita cresce: è il modo più semplice di costruire un esempio che la rete sbaglia.
:::

::: esercizio Memoria richiesta dal ritorno [avanzato]
Al ritorno servono i valori dell'andata, uno strato dopo l'altro. Con $n$ strati di fila si possono conservare solo alcuni strati e ricalcolare gli altri. Mostra che conservandone uno ogni $\sqrt n$ la memoria scende a circa $2\sqrt n$ strati, e che il lavoro in avanti al massimo raddoppia.
>>> soluzione
**La memoria fissa.** I valori conservati sono $\tfrac{n}{\sqrt n}=\sqrt n$ strati.
---
**Al ritorno** si lavora un tratto alla volta: si riparte dall'ultimo strato conservato e si ricalcolano i $\sqrt n$ strati del tratto, che si tengono finché servono. In tutto $\sqrt n+\sqrt n=2\sqrt n$.
---
**Il lavoro.** Ogni strato si calcola una volta all'andata e al massimo una volta al ritorno: al più il doppio. Con $100$ strati la memoria passa da $100$ a $20$.
:::

## Hai capito? {#domande}

::: domanda Somma di due contributi
Un valore entra in due neuroni. Dal primo torna una derivata $0{,}6$, dal secondo $-0{,}6$. Che cosa si può dire?
( ) Il conto è sbagliato, perché una derivata ha un segno solo. | La derivata totale ha un segno, i contributi delle strade possono averne due diversi.
(x) Uno spostamento piccolo di quel valore lascia la perdita quasi uguale. | I due contributi si sommano e danno zero.
( ) Conta il primo che arriva. | L'ordine è indifferente: si sommano tutti.
:::

::: domanda Vantaggio dell'accumulo all'indietro
Una rete ha dieci milioni di pesi e una perdita sola. Perché le derivate si calcolano partendo dalla fine?
( ) Perché in avanti la regola della catena non vale. | Vale in entrambi i versi; in avanti servirebbe una passata per peso.
( ) Perché i pesi degli ultimi strati contano di più. | Il verso dipende da quante sono le uscite e gli ingressi, i pesi si trattano tutti allo stesso modo.
(x) Perché una sola passata le dà tutte. | Con una uscita sola si raccoglie in ogni nodo la somma delle strade che vanno a finire lì.
:::

::: domanda Significato di un gradiente nullo
Per un certo esempio la derivata rispetto a tutti i pesi di un neurone a rampa è zero. Qual è la spiegazione più semplice?
(x) Per quell'esempio la sua somma è negativa. | La rampa è piatta sotto lo zero, e la sua pendenza nulla cancella tutto ciò che torna.
( ) Il neurone ha già i pesi migliori. | Può essere, e un solo esempio dice troppo poco per saperlo.
( ) La rete ha finito di imparare. | Gli altri neuroni possono avere derivate diverse da zero.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Ogni conto è un grafo di operazioni semplici, ognuna con la sua derivata locale.
- Lungo una strada le derivate si moltiplicano; fra strade diverse si sommano.
- Una passata avanti e una indietro danno tutte le derivate di una perdita, qualunque sia il numero dei pesi.
- Il controllo più semplice è spostare qualche peso di poco e confrontare.
:::

**Prima di questa lezione**: [Neurone artificiale e approssimazione universale](unit:gradiente-e-retropropagazione-1); [Regole di derivazione e teorema del valor medio](unit:derivate-e-studio-di-funzione-2).

**Dopo questa lezione**: [Algoritmi di addestramento](unit:gradiente-e-retropropagazione-3).

**Per approfondire**: D. E. Rumelhart, G. E. Hinton, R. J. Williams, «Learning representations by back-propagating errors», *Nature*, 1986; A. Griewank, A. Walther, *Evaluating Derivatives*; I. Goodfellow, Y. Bengio, A. Courville, *Deep Learning*, capitolo 6.
