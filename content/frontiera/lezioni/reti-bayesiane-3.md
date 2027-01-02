---
unit: reti-bayesiane-3
titolo: Calcolo esatto ed estrazioni casuali
sottotitolo: Sommare nell'ordine giusto, oppure estrarre a sorte
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Costo della tabella congiunta
Con quaranta variabili a due valori la tabella completa ha mille miliardi di righe. La rete le racconta con poche centinaia di numeri. Ma per rispondere a una domanda bisogna pur sommare: le due telefonate sono arrivate, quanto è probabile l'intruso? Si può evitare di passare per tutte le righe?
:::

Le strade sono due. La prima è esatta: raccogliere i fattori comuni, come in algebra, e sommare una variabile alla volta. La seconda è approssimata: simulare molte notti, e contare.

## L'idea in parole {#idea}

::: idea Contare le strade
Da casa a scuola ci sono dieci tratti in fila, e per ognuno due vie. Per contare i percorsi puoi elencarli tutti, e sono più di mille. Oppure scrivi a ogni incrocio in quanti modi ci si arriva, e raddoppi al seguente: dieci conti in tutto. Il risultato è lo stesso, perché $ab+ac=a(b+c)$. Mettere in evidenza trasforma un lavoro enorme in uno piccolo.
:::

La seconda strada è quella di chi, per sapere quanto è lunga la fila, si affaccia cento volte in momenti diversi.

L'analogia ha due limiti.

- L'ordine in cui si somma conta. Un ordine sbagliato costringe a scrivere tabelle enormi a metà strada.
- Affacciarsi a caso funziona male per gli eventi rari: si guarda mille volte e non si vede mai nulla.

## L'esperimento guidato {#esperimento}

::: previsione Campionamento per rifiuto
Simuli trentamila notti e tieni soltanto quelle in cui **entrambi** i vicini hanno telefonato. Quante ne restano?
( ) Circa quindicimila.
( ) Circa cinquemila.
(x) Circa settecento.
( ) Nessuna.
>>> esito
Ne restano $723$: le due telefonate insieme capitano nel $2{,}4\%$ delle notti. Le altre ventinovemila sono state simulate per nulla. Con più indizi andrebbe ancora peggio.
:::

::: laboratorio indizi
{"vista":"campiona"}
---
Confronta i tre modi di estrarre mentre i casi aumentano. Quale si avvicina prima alla risposta esatta, $46{,}57\%$?
:::

## Il formalismo {#formalismo}

**Eliminare una variabile.** La domanda chiede $\sum$ di un prodotto di tabelle. Ogni variabile da togliere compare in poche di esse, quindi le altre escono dalla somma.

::: lettura Un passo di eliminazione
{"w":424,"h":196,"items":[{"t":"line","p":[96,90,34,40],"c":"force","w":3},{"t":"line","p":[96,90,34,140],"c":"force","w":3},{"t":"line","p":[96,90,158,90],"c":"force","w":3},{"t":"circle","vuoto":true,"p":[34,40,15],"c":"force"},{"t":"text","p":[34,46],"s":"A","size":16,"c":"ax","i":true},{"t":"circle","vuoto":true,"p":[34,140,15],"c":"force"},{"t":"text","p":[34,146],"s":"B","size":16,"c":"ax","i":true},{"t":"circle","vuoto":true,"p":[96,90,15],"c":"force2"},{"t":"text","p":[96,96],"s":"x","size":16,"c":"ax","i":true},{"t":"circle","vuoto":true,"p":[158,90,15],"c":"force"},{"t":"text","p":[158,96],"s":"C","size":16,"c":"ax","i":true},{"t":"poly","pts":[[256,40],[256,140],[380,90]],"close":true,"w":3.4,"c":"accent","parte":"g"},{"t":"circle","vuoto":true,"p":[256,40,15],"c":"force"},{"t":"text","p":[256,46],"s":"A","size":16,"c":"ax","i":true},{"t":"circle","vuoto":true,"p":[256,140,15],"c":"force"},{"t":"text","p":[256,146],"s":"B","size":16,"c":"ax","i":true},{"t":"circle","vuoto":true,"p":[318,90,15],"c":"muted"},{"t":"text","p":[318,96],"s":"x","size":16,"c":"muted","i":true},{"t":"circle","vuoto":true,"p":[380,90,15],"c":"force"},{"t":"text","p":[380,96],"s":"C","size":16,"c":"ax","i":true},{"t":"arrow","p":[188,90,226,90],"c":"ax","w":2.6},{"t":"text","p":[96,184],"s":"x compare in tre tabelle","size":14.5,"c":"force2"},{"t":"text","p":[318,184],"s":"una tabella nuova: 8 righe","size":14.5,"c":"accent","parte":"g"}]}
---
Nel disegno $x$ compare in tre tabelle, con $A$, con $B$ e con $C$, tutte variabili a due valori. Sommando su $x$ resta una tabella sola.

$$\sum_x\ \prod_jf_j=\Big(\prod_{j:\,x\notin f_j}f_j\Big)\cdot\parte{g}{\sum_x\ \prod_{j:\,x\in f_j}f_j}$$

[g] tabella nuova : dipende dalle altre variabili che comparivano insieme a $x$; se sono $m$, a due valori, ha $2^m$ righe
:::

Si ripete finché resta la variabile chiesta. Gli indizi si fissano prima di cominciare. Alla fine si divide per la somma, che è la probabilità degli indizi.

**Il costo** lo decide la tabella più grande incontrata. In una rete ad albero, eliminando dalle foglie, le tabelle restano piccole e il lavoro cresce come il numero dei nodi. In una rete molto intrecciata nessun ordine evita tabelle enormi: il problema in generale è NP-difficile.

::: definizione Metodi di campionamento
**Scartare.** Si simulano casi interi, dai genitori ai figli, e si tengono quelli in accordo con gli indizi.

**Pesare.** Gli indizi si fissano invece di estrarli, e ogni caso conta per il prodotto delle probabilità che gli indizi avrebbero avuto.

**Cambiare un nodo alla volta.** Si parte da un caso in accordo con gli indizi. Si riestrae ogni nodo ignoto dati tutti gli altri, girando molte volte. È il metodo di **Gibbs**.
:::

| trentamila estrazioni | stima | casi che contano davvero |
|---|---|---|
| scartare | $49{,}2\%$ | $723$ |
| pesare | $45{,}4\%$ | circa $1258$ |
| un nodo alla volta | $47{,}1\%$ | estrazioni legate fra loro |
| **esatta** | $46{,}57\%$ | |

**Quanti casi valgono.** Con pesi $w_1,\dots,w_n$ il numero efficace è $\tfrac{(\sum w_i)^2}{\sum w_i^2}$. Se pochi casi hanno quasi tutto il peso, una simulazione lunga vale come una corta.

**Quando usare che cosa.** Esatta, finché le tabelle intermedie stanno in memoria. Altrimenti un nodo alla volta, partendo da più punti diversi e controllando che arrivino alla stessa risposta.

::: approfondimento Origine del metodo Monte Carlo
Alla fine degli anni quaranta, a Los Alamos, Stanislaw Ulam pensò di stimare la probabilità di vincere un solitario giocandone molti, e con John von Neumann ne fece un metodo per i neutroni. Lo chiamarono Monte Carlo. Nel $1953$ Nicholas Metropolis, Arianna e Marshall Rosenbluth, Augusta ed Edward Teller mostrarono come esplorare gli stati di un fluido cambiandone una particella alla volta. Trent'anni dopo Stuart e Donald Geman lo portarono alle immagini, con il nome del fisico Gibbs. Negli anni novanta gli statistici se ne accorsero, e modelli considerati impossibili diventarono esercizi.
:::

## Le dimostrazioni {#dimostrazione}

**Eliminare è lecito.** È la proprietà distributiva: un fattore che non contiene $x$ è costante nella somma su $x$, e si porta fuori. Il prodotto dei fattori rimasti con la tabella nuova ha la stessa somma di prima, con una variabile in meno. $\square$

**Pesare dà la risposta giusta.** Un caso con ignoti $z$ e indizi $e$ esce con probabilità $q(z)=\prod_{\text{ignoti}}P(\cdot\mid\cdot)$ e riceve peso $w(z)=\prod_{\text{indizi}}P(\cdot\mid\cdot)$. Il prodotto $q(z)w(z)$ è la probabilità congiunta $P(z,e)$. Quindi la media dei pesi tende a $P(e)$, quella dei pesi nei casi con $x$ vero a $P(x,e)$, e il rapporto a $P(x\mid e)$. $\square$

**Cambiare un nodo lascia ferma la distribuzione giusta.** Se il caso segue $P(z\mid e)$ e si riestrae $z_i$ da $P(z_i\mid z_{-i},e)$, la coppia (nuovo $z_i$, $z_{-i}$) ha probabilità $P(z_{-i}\mid e)P(z_i\mid z_{-i},e)=P(z\mid e)$. Se inoltre ogni caso è raggiungibile da ogni altro, le frequenze tendono a quella distribuzione da qualunque partenza. $\square$

## Esempi svolti {#esempi}

::: esempio Eliminazione di variabili
Intruso $L$ ($2\%$), temporale $T$ ($10\%$), allarme $A$ con probabilità $0{,}002$; $0{,}20$; $0{,}95$; $0{,}97$ senza nulla, con il solo temporale, con il solo intruso, con entrambi. La vicina chiama con $0{,}85$ se suona e $0{,}03$ se tace; il custode con $0{,}70$ e $0{,}01$. Hanno chiamato entrambi. Quanto vale $P(L)$?

**Gli indizi.** Le due telefonate diventano una tabella su $A$: $0{,}595$ se suona, $0{,}0003$ se tace.

**Via il temporale.** $P(A\mid\bar L)=0{,}9\cdot0{,}002+0{,}1\cdot0{,}2=0{,}0218$; $P(A\mid L)=0{,}9\cdot0{,}95+0{,}1\cdot0{,}97=0{,}952$.

**Via l'allarme.** Senza intruso $0{,}0218\cdot0{,}595+0{,}9782\cdot0{,}0003\approx 0{,}01326$; con intruso $0{,}56645$.

**La risposta.** $\tfrac{0{,}02\cdot0{,}56645}{0{,}02\cdot0{,}56645+0{,}98\cdot0{,}01326}=\tfrac{0{,}011329}{0{,}024328}\approx 46{,}6\%$.
:::

::: esempio Ordine di eliminazione sfavorevole
Una stella: un centro $C$ e venti nodi figli, tutti a due valori. Si vuole la probabilità di una foglia. Quanto costa togliere prima il centro? E prima le altre foglie?

**Prima il centro.** Compare in tutte le tabelle: quella nuova lega le venti foglie, con $2^{20}\approx 10^6$ righe.

**Prima le foglie.** Ognuna compare in una tabella sola, e la sua somma dà $1$. Diciannove passi da nulla, poi il centro.

**La lettura.** Stessa risposta, un milione di righe contro due. Trovare l'ordine migliore in generale è difficile; regole semplici, come togliere chi ha meno vicini, vanno quasi sempre bene.
:::

::: esempio Numero effettivo di campioni
Cinque casi hanno pesi $1$, $1$, $1$, $1$, $1$. Altri cinque hanno pesi $0{,}96$, $0{,}01$, $0{,}01$, $0{,}01$, $0{,}01$. Quanti casi efficaci ci sono?

**I primi.** $\tfrac{25}5=5$.

**I secondi.** $\tfrac{1}{0{,}9216+0{,}0004}\approx 1{,}08$.

**La lettura.** Il secondo gruppo è un caso solo con quattro comparse. Va stampato sempre, accanto alla stima.
:::

```python Tre modi di contare le notti
from random import Random

caso = Random(12)
A = {(0, 0): 0.002, (0, 1): 0.2, (1, 0): 0.95, (1, 1): 0.97}
V, C = {0: 0.03, 1: 0.85}, {0: 0.01, 1: 0.7}
si = lambda p: int(caso.random() < p)
n = 100000

# scartare
tenuti, buoni = 0, 0
for _ in range(n):
    l, t = si(0.02), si(0.1)
    a = si(A[l, t])
    if si(V[a]) and si(C[a]):
        tenuti += 1
        buoni += l
print("scartare", f"{buoni / tenuti:.3f}", tenuti)

# pesare
s = s2 = b = 0
for _ in range(n):
    l, t = si(0.02), si(0.1)
    a = si(A[l, t])
    w = V[a] * C[a]
    s, s2, b = s + w, s2 + w * w, b + w * l
print("pesare  ", f"{b / s:.3f}", round(s * s / s2))

# un nodo alla volta
l = t = a = 0
b = 0
for _ in range(n):
    p = [q * (A[k, t] if a else 1 - A[k, t]) for k, q in ((0, 0.98), (1, 0.02))]
    l = si(p[1] / sum(p))
    p = [q * (A[l, k] if a else 1 - A[l, k]) for k, q in ((0, 0.9), (1, 0.1))]
    t = si(p[1] / sum(p))
    p = [(1 - A[l, t]) * V[0] * C[0], A[l, t] * V[1] * C[1]]
    a = si(p[1] / sum(p))
    b += l
print("uno alla volta", f"{b / n:.3f}")
>>> uscita
scartare 0.479 2413
pesare   0.471 4111
uno alla volta 0.463
```

Tutti e tre girano attorno a $0{,}466$. Il metodo che scarta usa due notti e mezzo su cento.

## Gli errori tipici {#errori}

::: errore Campioni iniziali di una catena
Cambiando un nodo alla volta i primi casi risentono della partenza. Se due cause si escludono quasi, il metodo può restare per migliaia di giri su una sola. Si parte da più punti e si confrontano.
:::

::: errore Campioni correlati contati come indipendenti
Diecimila casi in cui ognuno somiglia al precedente ne valgono forse trecento. L'errore standard calcolato con diecimila è troppo piccolo.
:::

::: errore Normalizzazione omessa
Dopo l'eliminazione i due numeri ottenuti sono $P(x,e)$ e $P(\bar x,e)$. La risposta è il primo diviso la loro somma.
:::

## Esercizi {#esercizi}

::: esercizio Inferenza su una catena di tre nodi [base]
$A\to B\to C$, con $P(A)=0{,}3$; $P(B\mid A)=0{,}8$, $P(B\mid\bar A)=0{,}1$; $P(C\mid B)=0{,}9$, $P(C\mid\bar B)=0{,}2$. Trova $P(C)$ eliminando $A$ e poi $B$.
>>> soluzione
**Via $A$.** $P(B)=0{,}24+0{,}07=0{,}31$.
---
**Via $B$.** $0{,}31\cdot0{,}9+0{,}69\cdot0{,}2=0{,}417$.
:::

::: esercizio Simulazioni necessarie per un evento raro [base]
Gli indizi hanno probabilità $0{,}5\%$. Quante simulazioni servono in media, scartando, per avere $400$ casi utili? Con $400$ casi, quanto è grande l'errore standard di una stima vicina a $0{,}5$?
>>> soluzione
**Le simulazioni.** $\tfrac{400}{0{,}005}=80\,000$.
---
**L'errore.** $\sqrt{\tfrac{0{,}25}{400}}=2{,}5$ punti percentuali.
:::

::: esercizio Fattori prodotti da due ordini [medio]
$A\to C$, $B\to C$, $C\to D$, $C\to E$, tutte a due valori. Si chiede $P(E)$. Qual è la tabella nuova più grande eliminando nell'ordine $C,A,B,D$? E nell'ordine $A,B,D,C$?
>>> soluzione
**Prima $C$.** Compare con $A,B,D,E$: tabella nuova di $16$ righe.
---
**Prima $A$.** Compare con $B$ e $C$: $4$ righe. Poi $B$: tabella su $C$, $2$ righe. $D$: somma a $1$ per ogni $C$. Infine $C$: tabella su $E$.
:::

::: esercizio Nodi irrilevanti per una domanda [medio]
Mostra che un nodo senza figli, che non è né chiesto né osservato, si può cancellare dalla rete prima di cominciare. Che cosa succede se si ripete il ragionamento? Nella rete dell'allarme, per $P(L\mid V)$, quale nodo si toglie?
>>> soluzione
**Il motivo.** Il nodo compare soltanto nella sua tabella, e sommando sui suoi valori quella tabella dà $1$.
---
**Ripetendo.** Dopo averlo tolto altri nodi restano senza figli, e cadono anche loro: servono soltanto i nodi chiesti, gli osservati e i loro antenati.
---
**L'allarme.** Si toglie il custode $C$.
:::

::: esercizio Difficoltà dell'inferenza esatta [avanzato]
Una formula logica è un «e» di clausole, ognuna un «o» di tre variabili o loro negazioni. Costruisci una rete in cui un nodo $S$ vale «sì» esattamente quando la formula è soddisfatta, con le variabili estratte da monete oneste. Che cosa rivela $P(S)$? Che cosa ne segue sulla difficoltà del calcolo?
>>> soluzione
**La rete.** Una moneta per variabile; un nodo per clausola, con tre genitori e tabella di zeri e uni; poi una catena di «e» con due genitori ciascuno, fino a $S$. I nodi sono pochi e le tabelle piccole.
---
**Il significato.** $P(S)=\tfrac{\#\text{soluzioni}}{2^n}$: è positiva se e solo se la formula ha una soluzione.
---
**La conseguenza.** Un metodo veloce per ogni rete risolverebbe in fretta 3-SAT, che è NP-completo. Contare le soluzioni è anche più difficile. Le reti utili sono quelle poco intrecciate.
:::

## Hai capito? {#domande}

::: domanda Correttezza dell'eliminazione
Perché l'eliminazione dà lo stesso risultato della tabella completa, con meno lavoro?
( ) Perché estrae a sorte. | Quella è l'altra strada, e dà una stima.
( ) Perché trascura le combinazioni improbabili. | Le conta tutte, ciascuna una volta.
(x) Perché esegue le stesse somme raccogliendo i fattori comuni. | $ab+ac=a(b+c)$: due prodotti diventano uno.
:::

::: domanda Campionamento con molti indizi
Hai trenta indizi, e insieme hanno probabilità di uno su un miliardo. Quale modo di estrarre è impraticabile?
(x) Scartare. | In media servono un miliardo di simulazioni per tenerne una.
( ) Cambiare un nodo alla volta. | Parte già in accordo con gli indizi e ci resta.
( ) Pesare. | È possibile, benché i pesi possano diventare molto disuguali.
:::

::: domanda Mancata convergenza di due catene
Due esecuzioni del metodo di Gibbs, da partenze diverse, danno $0{,}15$ e $0{,}82$ dopo diecimila giri. Che cosa fai?
( ) La media: $0{,}485$. | Se ognuna è rimasta in una zona, la media dipende da dove sono partite.
(x) Rimandi la risposta, perché ogni catena ha esplorato soltanto una parte dei casi. | Servono più giri, mosse che cambino più nodi insieme, oppure un metodo esatto.
( ) Tieni la seconda, più vicina a uno. | Nessun motivo la rende migliore.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Si elimina una variabile alla volta, raccogliendo i fattori che la contengono.
- Il costo dipende dalla tabella più grande, e quindi dall'ordine e dagli intrecci della rete.
- Quando è troppo si estrae: scartando, pesando, o cambiando un nodo alla volta.
- Accanto a ogni stima va detto quanti casi contano davvero.
:::

**Prima di questa lezione**: [Cammini aperti e indipendenza](unit:reti-bayesiane-2); [Teorema di Cook e Levin](unit:p-np-e-np-completezza-3).

**Dopo questa lezione**: [Modelli di Markov nascosti e interventi causali](unit:reti-bayesiane-4).

**Per approfondire**: D. Koller, N. Friedman, *Probabilistic Graphical Models*, 2009, capitoli 9 e 12; D. J. C. MacKay, *Information Theory, Inference, and Learning Algorithms*, 2003, disponibile in rete.
