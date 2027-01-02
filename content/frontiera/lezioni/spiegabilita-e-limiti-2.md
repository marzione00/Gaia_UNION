---
unit: spiegabilita-e-limiti-2
titolo: Valori di Shapley
sottotitolo: Quanto ha pesato ogni misura nella risposta per una persona
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ripartizione di un costo comune
Tre amiche tornano a casa con lo stesso taxi. Una abita vicino, una a metà strada, la terza lontano. Alla fine il tassametro segna $42$ euro. Quanto deve pagare ognuna, perché nessuna si senta imbrogliata?
:::

È la stessa domanda che si fa a un modello: la risposta per questa persona è diversa dalla media, tre misure vi hanno contribuito insieme, e vogliamo dire quanto tocca a ognuna. Le parti si aiutano o si ostacolano, e dividere diventa una scelta.

## L'idea in parole {#idea}

::: idea Salire una alla volta
Facciamo salire le amiche una alla volta, e facciamo pagare a ognuna l'**aumento** che provoca. Se chi abita lontano sale per prima paga tutto, e le altre viaggiano gratis. Se sale per ultima paga meno. L'ordine decide, e nessun ordine è più giusto degli altri. Allora li proviamo tutti, e facciamo la media.
:::

Per un modello le «amiche» sono le misure. Chi è ancora fuori dal taxi è una misura di cui non si sa il valore, e al suo posto si usa quello di una persona qualunque.

L'analogia ha due limiti.

- Il costo di una corsa può solo crescere. Una misura può spingere la risposta in basso, e allora il suo merito è negativo.
- Sul «posto vuoto» nel taxi siamo tutti d'accordo. Per una misura ignota bisogna scegliere con chi confrontare, e la scelta cambia i numeri.

## L'esperimento guidato {#esperimento}

Un modello stima la probabilità di salvarsi per ognuna delle $2201$ persone a bordo del Titanic, da classe, sesso ed età. In media risponde $32{,}3\%$. Per una donna adulta di terza classe risponde $44{,}9\%$.

::: previsione Contributo dipendente dall'ordine
Se la prima cosa che si viene a sapere è «terza classe», la stima scende di $9{,}3$ punti. E se si sa già che è una donna, di quanto scende sapendo la classe?
( ) Ancora di $9{,}3$: la classe è la stessa.
( ) Di meno, perché le donne si salvarono.
(x) Di $30$.
( ) Sale.
>>> esito
Il peso della classe dipende da ciò che si sa già. Per gli uomini la classe spostava poco, perché morirono quasi ovunque. Fra le donne separò chi si salvò quasi sempre, in prima, da chi si salvò meno di una volta su due, in terza.
:::

::: laboratorio lente
{"vista":"merito"}
---
Parti dalla media dei sei ordini, poi scegli un ordine alla volta. Quale misura cambia di più? Prova anche una donna di prima classe: quanto merita la classe, adesso?
:::

## Il formalismo {#formalismo}

**Il valore di un gruppo di misure.** Per un insieme $S$ di misure note, $v(S)$ è la risposta media del modello quando quelle misure sono fissate ai valori della persona e le altre vengono, tutte insieme, da persone prese a caso. Così $v(\varnothing)$ è la risposta media e $v(\text{tutte})$ quella per la persona.

::: lettura Dalla media alla persona
{"w":424,"h":206,"items":[{"t":"rect","p":[24,120.4,52,55.599999999999994],"c":"muted","r":2,"parte":"b"},{"t":"rect","p":[105,46.3,52,74.10000000000001],"c":"force3","r":2,"parte":"s"},{"t":"rect","p":[186,46.3,52,51.60000000000001],"c":"force2","r":2,"parte":"s"},{"t":"rect","p":[267,97.9,52,3],"c":"force2","r":2,"parte":"s"},{"t":"rect","p":[348,98.8,52,77.2],"c":"accent","r":2,"parte":"r"},{"t":"line","p":[76,120.4,105,120.4],"c":"ax","w":1.4,"dash":true},{"t":"line","p":[157,46.3,186,46.3],"c":"ax","w":1.4,"dash":true},{"t":"line","p":[238,97.9,267,97.9],"c":"ax","w":1.4,"dash":true},{"t":"line","p":[319,98.8,348,98.8],"c":"ax","w":1.4,"dash":true},{"t":"text","p":[50,113.4],"s":"32,3","size":15.5,"c":"ax","parte":"b"},{"t":"text","p":[131,39.3],"s":"+43,1","size":15.5,"c":"force3","parte":"s"},{"t":"text","p":[212,39.3],"s":"−30,0","size":15.5,"c":"force2","parte":"s"},{"t":"text","p":[293,90.9],"s":"−0,5","size":15.5,"c":"force2","parte":"s"},{"t":"text","p":[374,91.8],"s":"44,9","size":15.5,"c":"accent","parte":"r"},{"t":"text","p":[50,196],"s":"media","size":14.5,"c":"ax"},{"t":"text","p":[131,196],"s":"donna","size":14.5,"c":"ax"},{"t":"text","p":[212,196],"s":"terza cl.","size":14.5,"c":"ax"},{"t":"text","p":[293,196],"s":"adulta","size":14.5,"c":"ax"},{"t":"text","p":[374,196],"s":"risposta","size":14.5,"c":"ax"}]}
---
Un ordine di arrivo: sesso, classe, età. Ogni gradino è il merito che tocca a una misura **in quell'ordine**.

$$\parte{b}{v(\varnothing)}+\parte{s}{\phi_1+\phi_2+\phi_3}=\parte{r}{f(x)}$$

[b] da dove si parte : la risposta media su tutte le persone di confronto
[s] i gradini : cambiano con l'ordine, e la loro somma è sempre la stessa
[r] dove si arriva : la risposta per questa persona
:::

Il **valore di Shapley** è la media dei gradini su tutti gli ordini. Raccogliendo gli ordini in cui prima di $j$ è già arrivato l'insieme $S$:

$$\phi_j=\sum_{S\not\ni j}\frac{|S|!\,(n-|S|-1)!}{n!}\,\big(v(S\cup\{j\})-v(S)\big).$$

::: legge Unicità dei valori di Shapley
C'è un solo modo di dividere $v(\text{tutte})-v(\varnothing)$ che rispetti insieme quattro richieste: la somma torna; chi contribuisce allo stesso modo riceve lo stesso; chi non aggiunge mai nulla riceve zero; sommando due giochi si sommano i meriti.
:::

**Quanto costa.** Gli insiemi sono $2^n$: con tre misure $8$, con trenta più di un miliardo. Si estraggono allora ordini a caso e si fa la media, con un errore che cala come $\tfrac1{\sqrt m}$. Per gli alberi esiste un calcolo esatto e veloce.

**Altre spiegazioni per un caso solo.**

- **Una retta lì vicino.** Si prova il modello su tanti casi simili a quello dato e si adatta una retta a quelle risposte: i suoi coefficienti sono la spiegazione.
- **La derivata.** Per una rete si calcola quanto cambierebbe la risposta muovendo appena ogni entrata, e su un'immagine se ne fa una mappa.

::: approfondimento Lloyd Shapley e i modelli predittivi
Il matematico Lloyd Shapley trovò la formula nel $1953$, studiando giochi in cui i partecipanti si alleano. Nel $2012$ ricevette il premio Nobel per l'economia, per un altro lavoro, quello sugli abbinamenti stabili. L'idea di usare il suo valore per spiegare i modelli si è diffusa dopo il $2017$. Nel frattempo era servita a dividere i costi di una pista fra aerei di grandezza diversa, e a misurare il potere di uno stato in un consiglio che vota.
:::

## Le dimostrazioni {#dimostrazione}

**La somma torna.** In un ordine fissato i gradini sono $v(S_1)-v(\varnothing)$, $v(S_2)-v(S_1)$, e così via: si cancellano a due a due e resta $v(\text{tutte})-v(\varnothing)$. È vero per ogni ordine, quindi anche per la media. $\square$

**I pesi della formula.** Gli ordini in cui gli elementi di $S$ arrivano per primi, poi $j$, poi gli altri, sono $|S|!\,(n-|S|-1)!$ su $n!$. La somma dei pesi su tutti gli $S$ vale $1$: per ogni grandezza $k$ gli insiemi sono $\binom{n-1}k$, e $\binom{n-1}k\tfrac{k!\,(n-k-1)!}{n!}=\tfrac1n$, per $n$ grandezze possibili. $\square$

**Perché è l'unica.** Consideriamo il gioco che vale $1$ se sono presenti tutti i membri di un gruppo $T$, e $0$ altrimenti. Chi sta fuori da $T$ non aggiunge mai nulla e riceve zero; chi sta dentro contribuisce come gli altri, quindi $\tfrac1{|T|}$. Ogni gioco è una combinazione di questi, e la quarta regola obbliga a combinare anche i meriti. $\square$

**Un modello lineare.** Se $f(x)=b_0+\sum_jb_jx_j$, sapere $x_j$ cambia la risposta media di $b_j(x_j-\bar x_j)$, qualunque cosa si sappia già. Tutti i gradini di $j$ sono uguali, e $\phi_j=b_j(x_j-\bar x_j)$. $\square$

## Esempi svolti {#esempi}

::: esempio Valori di Shapley di un percorso comune
Da sole le tre amiche pagherebbero $6$, $12$ e $42$ euro, e le case stanno sulla stessa strada. Come si divide il conto di $42$?

**A pezzi di strada.** Il primo tratto, da $6$, serve a tutte e tre: $2$ a testa. Il secondo, altri $6$, serve a due: $3$ a testa. L'ultimo, da $30$, a una sola.

**Il conto.** $2$, $5$ e $35$, che fanno $42$.

**La lettura.** La media sui sei ordini dà gli stessi numeri. Ognuna paga in parti uguali ciò che usa.
:::

::: esempio Contributo della classe per un passeggero
Per la donna di terza classe: $v(\varnothing)=32{,}3$; solo classe $23{,}0$; solo sesso $75{,}4$; classe e sesso $45{,}4$; solo età $31{,}4$; classe ed età $22{,}6$; sesso ed età $74{,}9$; tutto $44{,}9$. Quanto merita la classe?

**I gradini della classe.** $-9{,}3$ se entra per prima; $-30{,}0$ dopo il sesso; $-8{,}8$ dopo l'età; $-30{,}0$ per ultima.

**I pesi** sono $\tfrac13,\tfrac16,\tfrac16,\tfrac13$: $\phi=\tfrac{-9{,}3\cdot2-30{,}0-8{,}8-30{,}0\cdot2}6\approx-19{,}6$.

**La lettura.** Al sesso toccano $+32{,}8$ punti e all'età $-0{,}6$: la somma, $12{,}6$, porta da $32{,}3$ a $44{,}9$.
:::

::: esempio Contributi in presenza di interazione
Un allarme suona solo se c'è fumo **e** calore. Il modello vale $1$ con entrambi, $0$ altrimenti, e di solito mancano tutti e due. Oggi ci sono entrambi: come si divide il merito?

**I valori.** $v(\varnothing)=0$, fumo $0$, calore $0$, insieme $1$.

**Il merito.** $\phi=\tfrac{0+1}2=\tfrac12$ a ciascuno.

**La lettura.** Chi legge «mezzo e mezzo» può credere a due effetti che si sommano. I due numeri nascondono l'**e**: per vederla serve guardare i valori dei gruppi.
:::

```python Tutti gli ordini, o qualcuno a caso
from itertools import permutations
from random import Random

def gradini(v, ordine):
    S, merito = frozenset(), {}
    for j in ordine:
        merito[j] = v(S | {j}) - v(S)
        S |= {j}
    return merito

def media(v, n, elenco):
    tutti = [gradini(v, o) for o in elenco]
    return [round(sum(m[j] for m in tutti) / len(tutti), 2) for j in range(n)]

corse = [6, 12, 42]
print(media(lambda S: max((corse[j] for j in S), default=0), 3, permutations(range(3))))

nave = {(): 32.3, (0,): 23.0, (1,): 75.4, (0, 1): 45.4, (2,): 31.4, (0, 2): 22.6, (1, 2): 74.9, (0, 1, 2): 44.9}
print(media(lambda S: nave[tuple(sorted(S))], 3, permutations(range(3))))

lunghe = [5 * k for k in range(1, 13)]
r = Random(3)
for m in (10, 100, 10000):
    sorte = [r.sample(range(12), 12) for _ in range(m)]
    f = media(lambda S: max((lunghe[j] for j in S), default=0), 12, sorte)
    print(m, f[0], f[5], f[11])
>>> uscita
[2.0, 5.0, 35.0]
[-19.57, 32.78, -0.62]
10 0.0 0.0 20.0
100 0.65 4.4 15.3
10000 0.4 3.4 15.45
```

Le prime due righe sono esatte. Le ultime stimano la quota della prima, della sesta e della dodicesima di dodici amiche. Tutti gli ordini sarebbero $479$ milioni; i valori giusti sono $0{,}42$, $3{,}27$ e $15{,}52$.

## Gli errori tipici {#errori}

::: errore Contributo interpretato come causa
Un merito di $+32{,}8$ al sesso dice come il modello è passato dalla media alla risposta. Perché le donne si salvarono lo dice la storia: l'ordine di far salire prima donne e bambini, e chi lo fece rispettare.
:::

::: errore Popolazione di riferimento trascurata
I meriti misurano la distanza da una media. Se la media è fatta su tutti i passeggeri il sesso conta molto; se è fatta sulle sole donne il suo merito è zero. Un grafico di meriti senza il gruppo di confronto è incompleto.
:::

::: errore Contributo nullo e discriminazione indiretta
Un modello che ignora l'origine di una persona e usa il quartiere darà merito zero all'origine. Se nel quartiere abita quasi solo un gruppo, la decisione dipende dall'origine lo stesso.
:::

## Esercizi {#esercizi}

::: esercizio Valori di Shapley per due soci [base]
Da soli due artigiani guadagnano $10$ e $20$ al giorno, insieme $50$. Come si divide il guadagno secondo Shapley? Perché dividere in proporzione a ciò che guadagnano da soli dà un risultato diverso?
>>> soluzione
**I gradini.** Per il primo $10$ se arriva prima, $50-20=30$ se arriva dopo: media $20$. Per il secondo $20$ e $40$: media $30$.
---
**In proporzione** sarebbero $16{,}7$ e $33{,}3$. Shapley divide a metà i $20$ in più che nascono solo dallo stare insieme.
:::

::: esercizio Valori di Shapley di un modello lineare [base]
$f(x)=2+3x_1-x_2$, con medie $\bar x_1=1$ e $\bar x_2=4$. Per il caso $(3;2)$ trova la risposta media, i due meriti e la risposta. La somma torna?
>>> soluzione
**La media.** $2+3-4=1$. **I meriti.** $3(3-1)=6$ e $-1(2-4)=2$.
---
**La risposta.** $2+9-2=9=1+6+2$.
:::

::: esercizio Ripartizione fra quattro persone [medio]
Quattro persone, da sole, pagherebbero $4$, $8$, $14$ e $20$. Quanto paga ognuna? Verifica la somma. Che cosa succede se una quinta persona abita accanto alla prima?
>>> soluzione
**A tratti.** $\tfrac44=1$; poi $1+\tfrac43\approx 2{,}33$; poi $2{,}33+\tfrac62=5{,}33$; infine $5{,}33+6=11{,}33$. La somma è $20$.
---
**La quinta** divide il primo tratto in cinque: paga $0{,}8$ come la prima, e tutte le altre pagano $0{,}2$ in meno.
:::

::: esercizio Dipendenza dal riferimento [medio]
Un modello dà $f=20+50s-20c$, con $s=1$ per una donna e $c=1$ per la terza classe. Fra tutti i passeggeri $\bar s=0{,}2$ e $\bar c=0{,}5$; fra le sole donne $\bar s=1$ e $\bar c=0{,}4$. Trova base e meriti per una donna di terza classe nei due confronti.
>>> soluzione
**Con tutti.** Base $20+10-10=20$; sesso $50\cdot0{,}8=40$; classe $-20\cdot0{,}5=-10$. Totale $50$.
---
**Con le donne.** Base $20+50-8=62$; sesso $0$; classe $-20\cdot0{,}6=-12$. Totale $50$.
---
**La lettura.** La risposta è la stessa, e la storia raccontata è un'altra: «si è salvata perché donna» oppure «rischiò più delle altre perché in terza classe».
:::

::: esercizio Stima con ordini casuali [avanzato]
Con $n=20$ misure quanti insiemi ci sono? Se i gradini di una misura hanno deviazione $10$ punti fra gli ordini, quanti ordini a caso servono per un errore tipico di $0{,}5$ punti? Quante risposte del modello costano, se ogni $v(S)$ richiede $100$ persone di confronto? Come si riduce il numero per le misure che contano poco?
>>> soluzione
**Gli insiemi.** $2^{20}=1\,048\,576$.
---
**Gli ordini.** $\tfrac{10}{\sqrt m}=0{,}5$ dà $m=400$. Ogni ordine valuta $20$ insiemi nuovi: $400\cdot20\cdot100=800\,000$ risposte per una sola persona.
---
**Le misure deboli** hanno gradini piccoli e poco variabili, quindi un errore piccolo già con pochi ordini: si può smettere prima, e spendere di più su quelle forti.
:::

## Hai capito? {#domande}

::: domanda Somma dei contributi
I meriti di tutte le misure per una persona, sommati, danno…
(x) la differenza fra la sua risposta e la risposta media. | Si parte dalla media e si arriva alla persona.
( ) la risposta del modello per quella persona. | Manca il punto di partenza.
( ) uno. | Sono punti della risposta, e possono essere negativi.
:::

::: domanda Interpretazione di un contributo negativo
L'età ha merito $-0{,}6$ per la donna di terza classe. Vuol dire che…
( ) l'età conta poco per tutti. | Per una bambina della stessa classe il merito è $+16{,}7$.
( ) se fosse più giovane si salverebbe di certo. | Il merito parla di questa persona rispetto alla media, e di un effetto minuscolo.
(x) sapere che è adulta abbassa di pochissimo la stima, in media sugli ordini. | Quasi tutti a bordo erano adulti: la notizia sposta poco.
:::

::: domanda Ragione della media sugli ordini
Perché non scegliere un ordine solo, per esempio dalla misura più importante alla meno importante?
( ) Perché la somma sarebbe sbagliata. | La somma torna in ogni ordine.
( ) Perché costa di più. | Costerebbe molto meno.
(x) Perché due misure con lo stesso ruolo riceverebbero meriti diversi solo per il turno. | La media tratta allo stesso modo chi contribuisce allo stesso modo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Spiegare un caso vuol dire dividere fra le misure la distanza dalla media.
- In un ordine fissato ogni misura riceve il gradino che provoca; Shapley fa la media di tutti gli ordini.
- È l'unica divisione che rispetta insieme quattro richieste ragionevoli.
- I numeri dipendono dal gruppo di confronto, nascondono gli effetti combinati e parlano del modello.
:::

**Prima di questa lezione**: [Importanza delle variabili e spiegazioni](unit:spiegabilita-e-limiti-1).

**Dopo questa lezione**: [Esempi avversari](unit:spiegabilita-e-limiti-3).

**Per approfondire**: L. Shapley, «A Value for n-Person Games», 1953; S. Lundberg, S.-I. Lee, «A Unified Approach to Interpreting Model Predictions», 2017; M. Ribeiro, S. Singh, C. Guestrin, «Why Should I Trust You?», 2016.
