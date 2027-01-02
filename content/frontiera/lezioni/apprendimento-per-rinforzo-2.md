---
unit: apprendimento-per-rinforzo-2
titolo: Funzione valore ed equazione di Bellman
sottotitolo: Stimare un posto da ciò che promettono i vicini
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Attribuzione del merito nel tempo
Una partita a scacchi dura quaranta mosse, e il premio arriva alla fine: uno se vinci, zero se perdi. Alla dodicesima mossa sposti un pedone. Quanto ha contribuito al risultato? Nessuno te lo dirà. Eppure un buon giocatore, guardando la scacchiera, sente se la posizione è buona. Da dove gli viene quel giudizio?
:::

Quel giudizio è un numero attaccato a ogni situazione: quanto ci si può aspettare **da qui in poi**. Se lo si possiede, ogni mossa si valuta subito, guardando dove porta. Questa lezione mostra come calcolarlo quando si conoscono le regole del gioco.

## L'idea in parole {#idea}

::: idea Il prezzo delle case lungo la strada
In fondo a una strada c'è una piazza bellissima. La casa sulla piazza vale molto. Quella accanto vale quasi altrettanto, perché con un passo ci si arriva. Quella dopo un po' meno, e così via. Nessun abitante conosce tutta la strada: ognuno guarda le case vicine, toglie la fatica di arrivarci, e così stabilisce il prezzo della propria. Dopo abbastanza chiacchiere fra vicini i prezzi smettono di cambiare, e la notizia della piazza è arrivata ovunque.
:::

L'analogia ha due limiti.

- Un prezzo vero dipende da molti gusti. Qui conta un solo numero, la somma dei premi attesi.
- Per strada si va dove si vuole. Nel mondo di un agente una mossa può finire altrove, e la casa accanto a un burrone vale meno anche se la piazza è vicina.

## L'esperimento guidato {#esperimento}

Un robot attraversa dodici caselle. L'uscita dà $+1$, la trappola $-1$, ogni passo costa qualcosa. Il pavimento è scivoloso: una volta su cinque il robot finisce di lato rispetto a dove voleva andare.

::: laboratorio agenti
{"vista":"valori"}
---
Fai avanzare un giro alla volta. Da dove partono i valori? Quando cambia per la prima volta quello della partenza? A valori fermi, leggi la strada che consigliano le frecce.
:::

::: previsione Costo del passo e strategia ottima
Adesso ogni passo costa $2$, e l'uscita continua a dare $+1$. Che cosa consiglia il conto nella casella accanto alla trappola?
( ) Fermarsi lì.
( ) Correre verso l'uscita.
(x) Buttarsi nella trappola.
( ) Tornare alla partenza.
>>> esito
Verso l'uscita servono almeno due passi, e le scivolate ne aggiungono altri: ci si aspetta $-3{,}84$. Con la trappola finisce tutto prima, e in media si perde $3{,}57$. L'agente ha ragione, dato ciò che gli è stato chiesto. Se il risultato non piace, è la domanda che va cambiata.
:::

::: laboratorio agenti
{"vista":"valori","giro":5}
---
Porta il costo a $2$, poi quasi a zero, e guarda la casella accanto alla trappola. Con un costo di $0{,}02$ la freccia punta contro il muro: perché conviene?
:::

Spingendo contro il muro si resta fermi, oppure si scivola in alto o in basso. Mai a destra, nella trappola. Quando il tempo costa pochissimo, la prudenza assoluta diventa la scelta migliore.

## Il formalismo {#formalismo}

**Il mondo dell'agente.** Uno stato $s$, le mosse $a$, la probabilità $P(s'\mid s,a)$ di finire in $s'$, e il premio $r$ che si raccoglie. Il futuro dipende dallo stato presente e basta: come ci si è arrivati è indifferente. È l'ipotesi di **Markov**, e dice che cosa deve contenere lo stato.

**La strategia** $\pi$ dice quale mossa fare in ogni stato. **Il valore** di uno stato è la somma attesa dei premi da lì in poi, con quelli lontani pesati meno:

$$V^\pi(s)=\mathbb E\big[r_1+\gamma r_2+\gamma^2r_3+\cdots\big],\qquad 0\le\gamma\le1.$$

::: lettura Guardare un passo avanti
{"w":424,"h":188,"items":[{"t":"rect","p":[177.0,11.0,62,62],"c":"muted","r":6,"vuoto":true,"w":1.6},{"t":"text","p":[208,48],"s":"0,92","size":17,"c":"ax"},{"t":"rect","p":[295.0,115.0,62,62],"c":"muted","r":6,"vuoto":true,"w":1.6},{"t":"text","p":[326,152],"s":"−1","size":17,"c":"ax"},{"t":"rect","p":[59.0,115.0,62,62],"c":"muted","r":6,"vuoto":true,"w":1.6},{"t":"text","p":[90,152],"s":"muro","size":15,"c":"ax"},{"t":"rect","p":[177.0,115.0,62,62],"c":"accent","r":6,"vuoto":true,"w":3,"parte":"v"},{"t":"text","p":[208,152],"s":"V","size":21,"c":"accent","parte":"v"},{"t":"arrow","p":[208,113,208,75],"c":"force2","w":4.4,"parte":"p"},{"t":"arrow","p":[241,146,293,146],"c":"force2","w":2,"parte":"p"},{"t":"arrow","p":[175,146,123,146],"c":"force2","w":2,"parte":"p"},{"t":"text","p":[220,100],"s":"80%","size":15.5,"c":"force2","a":"start","parte":"p"},{"t":"text","p":[266,137],"s":"10%","size":14.5,"c":"force2","parte":"p"},{"t":"text","p":[150,137],"s":"10%","size":14.5,"c":"force2","parte":"p"},{"t":"text","p":[270,34],"s":"mossa voluta: su","size":15,"c":"force2","a":"start","parte":"p"},{"t":"text","p":[270,54],"s":"una volta su cinque","size":15,"c":"force2","a":"start","parte":"p"},{"t":"text","p":[270,73],"s":"si scivola di lato","size":15,"c":"force2","a":"start","parte":"p"}]}
---
Il valore di una casella si ricava da quelli delle caselle dove si può finire.

$$\parte{v}{V(s)}=\max_a\sum_{s'}\parte{p}{P(s'\mid s,a)}\,\big(r+\gamma V(s')\big)$$

[v] valore : lo stesso per chiunque arrivi lì, qualunque strada abbia fatto
[p] dove si finisce : si fa la media fra gli esiti possibili di ogni mossa, e poi si prende la mossa migliore
:::

È l'**equazione di Bellman**. Un problema lungo quanto una vita si riduce a uno di un passo solo, purché si conosca il valore di ciò che viene dopo.

::: legge Valore ottimo e strategia ottima
Il valore migliore possibile $V^*$ è l'unica soluzione dell'equazione con $\gamma<1$. Chi lo conosce gioca in modo ottimo senza pianificare: in ogni stato sceglie la mossa che rende massima la media di $r+\gamma V^*(s')$.
:::

**Come si trova.** Si parte da valori qualunque, per esempio zero, e si applica l'equazione a tutte le caselle, ancora e ancora. Ogni giro porta la notizia un passo più lontano, e l'errore cala almeno del fattore $\gamma$.

**Il peso del futuro.** Con $\gamma=0{,}9$ un premio fra dieci passi vale il $39\%$ di uno immediato, con $\gamma=0{,}99$ il $90\%$. Il numero $\tfrac1{1-\gamma}$ è l'orizzonte: dieci passi nel primo caso, cento nel secondo.

::: approfondimento Bellman e la programmazione dinamica
Richard Bellman formulò l'equazione negli anni cinquanta, studiando decisioni a più stadi. È la stessa idea dei sottoproblemi ricordati: il valore di uno stato si calcola una volta e si riusa in tutte le strade che passano di lì. Senza scivolate e con $\gamma=1$ l'equazione diventa quella del cammino più breve in un grafo. Il caso aggiunge una media, e la scelta un massimo.
:::

**Quando gli stati sono troppi.** Dodici caselle si elencano. Le posizioni degli scacchi sono più di $10^{40}$: si usa una rete che riceve lo stato e stima il valore, e l'equazione di Bellman fornisce il bersaglio su cui addestrarla.

## Le dimostrazioni {#dimostrazione}

**L'equazione.** Si separa il primo premio: $V^\pi(s)=\mathbb E[r_1]+\gamma\,\mathbb E\big[r_2+\gamma r_3+\cdots\big]$. Per l'ipotesi di Markov, dato $s'$, la seconda media è $V^\pi(s')$. Una strategia ottima deve comportarsi in modo ottimo anche da $s'$ in poi, altrimenti cambiandola da lì si migliorerebbe: resta da scegliere la prima mossa, e si prende il massimo. $\square$

**L'errore si restringe.** Sia $T$ l'operazione di un giro. Per due tabelle di valori $U$ e $V$, e per ogni mossa, le medie di $r+\gamma U$ e $r+\gamma V$ differiscono al massimo di $\gamma\max_s|U(s)-V(s)|$. Il massimo di due elenchi vicini cambia al massimo quanto cambiano gli elenchi, quindi

$$\max_s|TU-TV|\le\gamma\max_s|U-V|.$$

Con $\gamma<1$ due tabelle qualunque si avvicinano a ogni giro. Ne segue che la soluzione è unica, e che dopo $k$ giri l'errore iniziale si è ridotto almeno di $\gamma^k$. $\square$

**Con $\gamma=1$** l'argomento cade, e serve che ogni strada prima o poi finisca. Nel labirinto lo garantiscono il costo dei passi e le scivolate. Con costo zero un agente potrebbe spingere contro un muro per sempre senza rimetterci nulla.

## Esempi svolti {#esempi}

::: esempio Valore di uno stato con transizioni casuali
La casella accanto alla trappola: sopra vale $0{,}92$, a destra c'è la trappola, a sinistra un muro che fa restare sul posto. Il passo costa $0{,}04$ e $\gamma=1$. Quanto vale, se la mossa migliore è «su»?

**L'equazione.** $V=-0{,}04+0{,}8\cdot0{,}92+0{,}1\cdot(-1)+0{,}1\,V$.

**La soluzione.** $0{,}9V=0{,}596$, quindi $V\approx 0{,}66$.

**La lettura.** Due caselle dall'uscita, e vale meno della casella in alto a sinistra, che ne dista tre: il rischio di scivolare pesa più di un passo.
:::

::: esempio Fattore di sconto e scelta fra due premi
A sinistra, a un passo, c'è un premio di $4$. A destra, a otto passi, uno di $10$. Il premio raccolto al passo $k$ pesa $\gamma^{k-1}$. Dove si va con $\gamma=0{,}9$? E con $\gamma=0{,}8$?

**Con $0{,}9$.** $10\cdot0{,}9^7\approx 4{,}78>4$: a destra.

**Con $0{,}8$.** $10\cdot0{,}8^7\approx 2{,}10<4$: a sinistra.

**La lettura.** $\gamma$ è una scelta di chi progetta: descrive quanta pazienza ha l'agente, e cambia ciò che è «ottimo».
:::

::: esempio Velocità di convergenza dell'iterazione
Con $\gamma=0{,}9$ i valori iniziali sono sbagliati al massimo di $1$. Dopo quanti giri l'errore è sicuramente sotto $0{,}01$? E con $\gamma=0{,}99$?

**Il conto.** $0{,}9^k<0{,}01$ dà $k>\tfrac{\ln0{,}01}{\ln0{,}9}\approx 43{,}7$, quindi $44$.

**Con $0{,}99$** ne servono $459$.

**La lettura.** È una garanzia per il caso peggiore: nel labirinto, con $0{,}9$, bastano dieci giri. Guardare più lontano costa comunque più conti.
:::

```python Il labirinto, giro dopo giro
mappa = ["...+", ".#.-", "P..."]
mosse = {"^": (-1, 0), ">": (0, 1), "v": (1, 0), "<": (0, -1)}

def risolvi(costo, scivola=0.2):
    V = {(r, c): {"+": 1, "-": -1}.get(mappa[r][c], 0)
         for r in range(3) for c in range(4) if mappa[r][c] != "#"}
    libere = [p for p in V if mappa[p[0]][p[1]] in ".P"]

    def promette(p, m):
        def verso(d):
            q = (p[0] + d[0], p[1] + d[1])
            return V.get(q, V[p])
        a, b = mosse[m]
        return (-costo + (1 - scivola) * verso((a, b))
                + scivola / 2 * (verso((b, a)) + verso((-b, -a))))

    for giri in range(1000):
        nuovi = {p: max(promette(p, m) for m in mosse) for p in libere}
        scarto = max(abs(nuovi[p] - V[p]) for p in libere)
        V.update(nuovi)
        if scarto < 5e-4:
            break
    frecce = {p: max(mosse, key=lambda m: promette(p, m)) for p in libere}
    righe = ["".join(frecce.get((r, c), mappa[r][c]) for c in range(4)) for r in range(3)]
    return giri, round(V[2, 0], 3), righe

for costo in (0.02, 0.04, 0.5, 2):
    print(costo, *risolvi(costo))
>>> uscita
0.02 40 0.846 ['>>>+', '^#<-', '^<<v']
0.04 19 0.705 ['>>>+', '^#^-', '^<<<']
0.5 11 -2.235 ['>>>+', '^#^-', '^>^^']
2 15 -10.815 ['>>>+', '^#>-', '>>>^']
```

Una riga per ogni costo: giri, valore della partenza, frecce della mappa. Quattro caratteri diversi escono dalla stessa equazione, dal prudente al disperato.

## Gli errori tipici {#errori}

::: errore Premio confuso con valore
Il premio è ciò che si riceve adesso, il valore ciò che ci si aspetta da qui in poi. Una mossa con premio nullo può portare in uno stato di grande valore: sacrificare un pezzo agli scacchi, studiare.
:::

::: errore Stato incompleto
Un agente che vede solo la posizione di una palla, e ignora la velocità, sta usando uno stato incompleto. L'ipotesi di Markov è falsa, e lo stesso «stato» richiede mosse diverse. Si rimedia aggiungendo la velocità, o le ultime immagini.
:::

::: errore Massimo anteposto alla media
La mossa si sceglie prima di sapere se si scivolerà. Chi calcola $\sum P\max$ invece di $\max\sum P$ suppone di conoscere il caso in anticipo, e ottiene valori troppo alti.
:::

## Esercizi {#esercizi}

::: esercizio Valori su un percorso rettilineo [base]
Cinque caselle in fila, senza scivolate. Entrando nella quinta si riceve $10$ e si finisce; ogni altro passo dà $0$. Con $\gamma=0{,}9$ quanto valgono le prime quattro? Quanti giri servono, partendo da zero?
>>> soluzione
**I valori.** Dalla quarta $10$; dalla terza $9$; dalla seconda $8{,}1$; dalla prima $7{,}29$.
---
**I giri.** Quattro: ogni giro porta la notizia indietro di una casella.
:::

::: esercizio Passo di iterazione del valore [base]
Uno stato ha due mosse. La prima dà premio $2$ e porta in $A$ con certezza. La seconda dà $0$ e porta in $A$ con probabilità $0{,}25$, in $B$ con $0{,}75$. Se $V(A)=4$, $V(B)=8$ e $\gamma=0{,}5$, quanto vale lo stato e quale mossa conviene? E con $\gamma=0{,}9$?
>>> soluzione
**Con $0{,}5$.** Prima: $2+0{,}5\cdot4=4$. Seconda: $0{,}5\,(1+6)=3{,}5$. Vale $4$, si sceglie la prima.
---
**Con $0{,}9$.** $2+3{,}6=5{,}6$ contro $0{,}9\cdot7=6{,}3$: la seconda.
:::

::: esercizio Sconto come probabilità di sopravvivenza [medio]
Un lavoro frutta $1$ al mese, e ogni mese c'è una probabilità $p=0{,}02$ di perderlo per sempre. Con $\gamma=0{,}99$, quanto vale lo stato «ho il lavoro»? Quanto varrebbe senza rischio? A quale sconto equivale il rischio?
>>> soluzione
**L'equazione.** $V=1+\gamma(1-p)V$, quindi $V=\tfrac1{1-0{,}99\cdot0{,}98}=\tfrac1{0{,}0298}\approx 33{,}6$.
---
**Senza rischio.** $\tfrac1{0{,}01}=100$: due punti di rischio tolgono due terzi del valore.
---
**Lo sconto equivalente** è $0{,}99\cdot0{,}98=0{,}9702$: lo sconto si può leggere come probabilità di essere ancora in gioco.
:::

::: esercizio Costante aggiunta ai premi [medio]
Ogni premio viene aumentato di una costante $c$. In un mondo che non finisce mai, con $\gamma<1$, come cambiano i valori? Cambia la strategia ottima? E nel labirinto, dove si può finire?
>>> soluzione
**Senza fine.** Ogni valore cresce di $c(1+\gamma+\gamma^2+\cdots)=\tfrac c{1-\gamma}$. La quantità è uguale per tutti gli stati e le mosse, quindi la strategia resta la stessa.
---
**Nel labirinto** le strade hanno lunghezze diverse, e una più lunga riceve $c$ più volte. Con $c$ grande e positivo conviene girare in tondo, con $c$ molto negativo conviene uscire in fretta, anche dalla trappola.
:::

::: esercizio Premio ausiliario da una funzione potenziale [avanzato]
Per aiutare l'agente aggiungi a ogni passo da $s$ a $s'$ il premio $\gamma\Phi(s')-\Phi(s)$, dove $\Phi$ è una funzione a tua scelta, nulla negli stati finali. Mostra che la strategia ottima resta la stessa. Che cosa succede invece se dai un premio fisso ogni volta che si passa da una certa casella?
>>> soluzione
**La somma si accorcia.** Lungo una strada $s_0,s_1,\dots,s_n$ i premi aggiunti valgono $\sum_k\gamma^k\big(\gamma\Phi(s_{k+1})-\Phi(s_k)\big)$: i termini si cancellano a due a due e resta $\gamma^n\Phi(s_n)-\Phi(s_0)=-\Phi(s_0)$.
---
**La conclusione.** Ogni strada che parte da $s_0$ cambia della stessa quantità: l'ordine fra le strategie resta quello di prima. Un buon $\Phi$, per esempio la distanza dall'uscita cambiata di segno, fa imparare prima.
---
**Il premio fisso** si può raccogliere più volte: conviene passare e ripassare di lì, e l'uscita può restare dimenticata.
:::

## Hai capito? {#domande}

::: domanda Indipendenza del valore dal passato
Due robot arrivano nella stessa casella, uno dopo $3$ passi e uno dopo $30$. Il valore della casella…
( ) dipende da quale strategia hanno usato per arrivarci. | Dipende dalla strategia che useranno dopo.
( ) è più basso per il secondo, che ha speso di più. | La spesa passata è uguale per ogni scelta futura, e nel valore non compare.
(x) è lo stesso per entrambi. | Conta ciò che si può raccogliere da lì in poi.
:::

::: domanda Propagazione dei valori al primo passo
Partendo da valori nulli, senza scivolate, dopo un giro quali caselle «sanno» dell'uscita?
( ) Tutte. | La notizia viaggia di un passo per giro.
( ) Soltanto la partenza. | La partenza è di solito l'ultima a saperlo.
(x) Quelle da cui l'uscita si raggiunge con una mossa. | Le altre guardano vicine che valgono ancora zero.
:::

::: domanda Strategia indesiderata e disegno dei premi
Un agente addestrato bene si butta nella trappola appena può. Da dove conviene cominciare a cercare l'errore?
(x) Dai premi: forse, sommando i costi, quella è davvero la scelta migliore. | L'agente fa ciò che i numeri chiedono.
( ) Dal numero dei giri di calcolo. | Con pochi giri i valori sono incompleti, e un comportamento così netto fa pensare ad altro.
( ) Dal caso. | Il caso muove l'agente di lato, e «appena può» è una scelta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il valore di uno stato è la somma attesa dei premi da lì in poi.
- L'equazione di Bellman lo ricava dai vicini: premio di adesso più valore di dove si finisce.
- Ripetendo il conto i valori si fermano, e la strategia migliore si legge guardando un passo avanti.
- L'agente ottimizza ciò che gli si chiede: costi, premi e pazienza ne decidono il carattere.
:::

**Prima di questa lezione**: [Esplorazione e sfruttamento](unit:apprendimento-per-rinforzo-1); [Programmazione dinamica](unit:progettazione-di-algoritmi-2).

**Dopo questa lezione**: [Q-learning e SARSA](unit:apprendimento-per-rinforzo-3).

**Per approfondire**: R. Bellman, *Dynamic Programming*, 1957; R. Sutton, A. Barto, *Reinforcement Learning: An Introduction*, capitoli 3 e 4; S. Russell, P. Norvig, *Artificial Intelligence: A Modern Approach*, capitolo sulle decisioni in sequenza.
