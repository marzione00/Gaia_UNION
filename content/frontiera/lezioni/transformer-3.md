---
unit: transformer-3
titolo: Architettura a blocchi
sottotitolo: Più teste, uno strato denso, due scorciatoie, e poi da capo
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Previsione per ripetizione di un motivo
$7\;2\;5\;9\;1\;7\;2$ … Che numero viene? Quasi tutti rispondono $5$. Eppure nessuno ti ha dato una regola: hai notato che $7\,2$ era già passato, e hai ripreso ciò che veniva dopo. Una sola testa di attenzione può fare lo stesso ragionamento?
:::

Il ragionamento ha due passi: **trovare** il $2$ di prima, e **leggere** chi lo seguiva. Il secondo passo ha bisogno del risultato del primo. È il motivo per cui l'attenzione si ripete, uno strato sopra l'altro.

## L'idea in parole {#idea}

::: idea Il fascicolo che passa di tavolo in tavolo
Ogni parola del testo ha un fascicolo. A ogni tavolo due impiegati lo aprono. Il primo consulta i fascicoli **degli altri** e aggiunge un appunto: «prima di te c'è un aggettivo». Il secondo legge soltanto **questo** fascicolo, appunti nuovi compresi, e ne trae una conclusione: «allora sei un nome». Nessuno cancella: tutti aggiungono. Dopo dodici tavoli il fascicolo di una parola di due lettere racconta mezza pagina di contesto.
:::

Il primo impiegato è l'attenzione, il secondo è uno strato denso, il fascicolo che nessuno cancella è la scorciatoia.

L'analogia ha due limiti.

- Il fascicolo ha una grandezza fissa, qualche centinaio o migliaio di numeri. Gli appunti si sovrappongono, e la rete impara a scriverli in modo che si possano ancora distinguere.
- Gli impiegati hanno mansioni scritte. In una rete addestrata scoprire che cosa fa una testa è un lavoro di ricerca, e spesso una testa ne fa più d'una.

## L'esperimento guidato {#esperimento}

::: previsione Generalizzazione a motivi nuovi
La rete del laboratorio ha due strati di sola attenzione e $9600$ pesi. È stata addestrata su sequenze casuali di dieci simboli, in cui un pezzo si ripete. Le si mostra un motivo nuovo di sette simboli, tutti diversi, che poi ricomincia. Alla seconda passata, quante volte indovina il simbolo seguente?
( ) Una volta su dieci: il motivo è casuale.
( ) Circa la metà delle volte.
(x) Sempre.
( ) Soltanto dalla terza passata.
>>> esito
Su duecento motivi per ogni lunghezza da cinque a dieci, alla seconda passata indovina **ogni** simbolo. Durante la prima passata scommette quasi sempre che il motivo stia per ricominciare, e ha ragione solo all'ultimo simbolo.
:::

::: laboratorio attenzione
{"vista":"motivo","lungo":7,"posto":10,"strato":1}
---
Con il primo strato guarda la diagonale: ogni posto osserva quello prima. Passa al secondo: dove cade il quadretto acceso, rispetto alla volta precedente dello stesso simbolo?
:::

Nel secondo strato un posto che contiene $2$ guarda il posto **subito dopo** il $2$ precedente. Nessuno lo ha programmato: è la soluzione che l'addestramento ha trovato.

## Il formalismo {#formalismo}

**Più teste.** Una testa sola fa un tipo di domanda. Se ne mettono $h$ in parallelo, ognuna con chiavi e valori lunghi $\tfrac dh$; i risultati si affiancano e una matrice $W_O$ li rimescola:

$$\text{Teste}(X)=\big[Y^{(1)}\;\cdots\;Y^{(h)}\big]\,W_O.$$

Il lavoro complessivo è quello di una testa grande, le domande sono $h$.

::: lettura Il blocco
{"w":424,"h":176,"items":[{"t":"arrow","p":[14,112,46,112],"c":"force2","w":2.4,"parte":"i"},{"t":"rect","p":[68,88,102,48],"c":"force","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[119,117],"s":"attenzione","size":15,"c":"force","parte":"a"},{"t":"arrow","p":[46,112,66,112],"c":"force2","w":2.4,"parte":"i"},{"t":"arrow","p":[172,112,188,112],"c":"force","w":2.4,"parte":"a"},{"t":"circle","p":[200,112,11],"c":"accent","vuoto":true,"w":2.2},{"t":"text","p":[200,118],"s":"+","size":18,"c":"accent"},{"t":"poly","pts":[[54,112],[54,60],[200,60],[200,94]],"c":"force2","w":2.4,"parte":"i"},{"t":"arrow","p":[200,80,200,100],"c":"force2","w":2.4,"parte":"i"},{"t":"rect","p":[234,88,102,48],"c":"force3","r":6,"vuoto":true,"parte":"d"},{"t":"text","p":[285,117],"s":"strato denso","size":15,"c":"force3","parte":"d"},{"t":"arrow","p":[212,112,232,112],"c":"force2","w":2.4,"parte":"i"},{"t":"arrow","p":[338,112,354,112],"c":"force3","w":2.4,"parte":"d"},{"t":"circle","p":[366,112,11],"c":"accent","vuoto":true,"w":2.2},{"t":"text","p":[366,118],"s":"+","size":18,"c":"accent"},{"t":"poly","pts":[[220,112],[220,60],[366,60],[366,94]],"c":"force2","w":2.4,"parte":"i"},{"t":"arrow","p":[366,80,366,100],"c":"force2","w":2.4,"parte":"i"},{"t":"arrow","p":[378,112,412,112],"c":"force2","w":2.4,"parte":"i"},{"t":"text","p":[210,40],"s":"le scorciatoie portano avanti la riga di ogni posto","size":14.5,"c":"force2","parte":"i"},{"t":"text","p":[119,162],"s":"fra posti diversi","size":14.5,"c":"force","parte":"a"},{"t":"text","p":[285,162],"s":"dentro ogni posto","size":14.5,"c":"force3","parte":"d"}]}
---
$N$ è la normalizzazione di strato, $F$ uno strato denso che lavora su un posto alla volta.

$$H=\parte{i}{X}+\parte{a}{\text{Teste}\big(N(X)\big)},\qquad X'=\parte{i}{H}+\parte{d}{F\big(N(H)\big)}$$

[i] scorciatoia : la riga di ogni posto passa intatta, e ogni parte aggiunge una correzione
[a] attenzione : l'unico momento in cui i posti si scambiano notizie
[d] strato denso : lavora su un posto alla volta, e di solito allarga la riga a $4d$ prima di richiuderla
:::

Lo strato denso ha due tabelle con un'attivazione in mezzo, le stesse in ogni posto:

$$F(x)=W_2\,\varphi(W_1x+b_1)+b_2.$$

**La rete intera.** Pezzi e posti danno la prima tabella $n\times d$. Poi $L$ blocchi uguali per forma e diversi per pesi. Alla fine una matrice trasforma ogni riga in $V$ punteggi, uno per pezzo del vocabolario, e la softmax ne fa le quote del pezzo seguente.

**I pesi di un blocco**, soglie comprese:

| parte | pesi | con $d=768$ |
|---|---|---|
| teste e $W_O$ | $4d(d+1)$ | $2\,362\,368$ |
| strato denso | $8d^2+5d$ | $4\,722\,432$ |
| normalizzazioni | $4d$ | $3072$ |

Il numero delle teste non cambia il conto. Due terzi dei pesi stanno negli strati densi: lì una rete grande conserva gran parte di ciò che ha imparato sul mondo.

::: legge Limite di un singolo strato
In uno strato solo di attenzione, l'ascolto che il posto $i$ dà al posto $j$ dipende dal pezzo e dal posto di $i$ e di $j$. Quale pezzo stia **prima** di $j$ non può influire. Per riprendere un motivo servono almeno due strati.
:::

**Come fanno due strati.** Il primo scrive nel fascicolo di ogni posto: «prima di me c'era il simbolo $s$». Il secondo, dal posto che contiene $s$, chiede: «chi ha scritto che prima di lui c'era $s$?». Risponde il posto giusto, e consegna il proprio simbolo.

**Due usi dello stesso blocco.** Con la maschera la rete prevede il pezzo seguente e può scrivere. Senza maschera ogni posto vede tutta la frase: va bene per capire, classificare, cercare. Per tradurre si uniscono le due: una legge, l'altra scrive e consulta la prima con un'attenzione in cui domande e chiavi vengono da testi diversi.

::: approfondimento Apprendimento dal contesto
Il meccanismo a due strati è stato riconosciuto nel $2022$ da Catherine Olsson e colleghi in molte reti addestrate su testi veri. Compare all'improvviso, in un breve tratto dell'addestramento, e nello stesso momento la rete diventa capace di sfruttare gli esempi scritti nella richiesta: le si danno tre parole con la traduzione, e traduce la quarta, senza che un solo peso cambi. La teoria dice che due strati bastano per riprendere un motivo. Quanto di ciò che fanno le reti grandi si spieghi così è una domanda ancora aperta.
:::

## Le dimostrazioni {#dimostrazione}

**Il limite di uno strato.** All'ingresso la riga del posto $j$ è $E_{t_j}+P_j$: dipende solo dal suo pezzo e dal suo posto. Il confronto $q_i\cdot k_j$ è funzione delle righe $i$ e $j$. Prendiamo due testi che finiscono con lo stesso pezzo $s$ e differiscono soltanto nell'ordine di due pezzi precedenti: $\dots s\,a\dots$ e $\dots$ altrove $a\dots$. Le quote date ai due posti che contengono $a$ dipendono da $a$, da $s$ e dai posti, e ignorano se accanto ad $a$ ci sia $s$. $\square$

**La costruzione con due strati.** Usiamo righe divise in due metà: la prima contiene il simbolo, la seconda è vuota. Primo strato: domanda «posto $i-1$», chiave «posto $j$», valore «il mio simbolo», scritto nella seconda metà. Ora la riga $j$ contiene $(t_j,t_{j-1})$. Secondo strato: domanda la prima metà della propria riga, chiave la **seconda** metà delle altre, valore la prima metà. Il posto $i$ trova i $j$ con $t_{j-1}=t_i$ e riceve $t_j$, cioè il simbolo che era venuto dopo. Con domande abbastanza forti le quote si concentrano quanto si vuole. $\square$

**Le teste si dividono il lavoro.** Ogni testa ha tre matrici $d\times\tfrac dh$, con $\tfrac dh$ soglie ciascuna: in tutto $h\cdot3\cdot\big(\tfrac{d^2}h+\tfrac dh\big)=3d^2+3d$. Con $W_O$, che ha $d^2+d$ pesi, si arriva a $4d(d+1)$, senza $h$. $\square$

## Esempi svolti {#esempi}

::: esempio Parametri di GPT-2
Il GPT-2 più piccolo ha $12$ blocchi con $d=768$, un vocabolario di $50\,257$ pezzi e testi fino a $1024$. Quanti pesi ha? L'uscita riusa la tabella dei pezzi.

**I blocchi.** $12\cdot7\,087\,872=85\,054\,464$.

**Le tabelle.** $38\,597\,376$ per i pezzi e $786\,432$ per i posti.

**In tutto**, con un'ultima normalizzazione da $1536$: $124\,439\,808$.

**La lettura.** È il numero dichiarato dagli autori, $124$ milioni. Un modello si pesa con carta e penna.
:::

::: esempio Meccanismo di induzione in due strati
Segui i due strati sulla sequenza A B C A. Che cosa contiene il fascicolo di ogni posto dopo il primo strato? Che cosa trova l'ultimo posto nel secondo?

**Dopo il primo**: A con niente prima; B dopo A; C dopo B; A dopo C.

**Nel secondo** l'ultimo posto contiene A e chiede «chi viene dopo A?». Risponde il secondo posto, e consegna B.

**La lettura.** Se A fosse comparso due volte con seguiti diversi, le risposte sarebbero due, e l'uscita una via di mezzo: è ciò che si chiede a un modello che scrive.
:::

::: esempio Dimensione delle teste
Una rete ha $d=512$ e $8$ teste. Quanto è lunga ogni chiave? Con un testo di $100$ pezzi, quanti confronti fa uno strato?

**La lunghezza.** $\tfrac{512}8=64$.

**I confronti.** $8\cdot100^2=80\,000$, ognuno con $64$ prodotti: gli stessi $5{,}12$ milioni di prodotti di una testa sola lunga $512$.

**La lettura.** Con la stessa spesa, una testa può seguire i verbi, una i pronomi, una il posto precedente.
:::

```python Due strati scritti a mano
from math import exp

simboli = "ABCDE^"
def uno(k, n):
    return [float(i == k) for i in range(n)]

def testa(Q, K, V, forza=12):
    esce = []
    for i, q in enumerate(Q):
        z = [forza * sum(a * b for a, b in zip(q, K[j])) for j in range(i + 1)]
        e = [exp(v - max(z)) for v in z]
        esce.append([sum(p * V[j][c] for j, p in enumerate(e)) / sum(e) for c in range(len(V[0]))])
    return esce

def continua(testo):
    testo = "^" + testo  # un segno di inizio
    n = len(testo)
    pezzi = [uno(simboli.index(s), 6) for s in testo]
    posti = [uno(i, n) for i in range(n)]
    prima = [[0.0] * n] + posti[:-1]
    appunti = testa(prima, posti, pezzi)
    return testa(pezzi, appunti, pezzi)[-1]

for testo in ("ABCDA", "ABCDAB", "EDCBAEDC", "ABACA"):
    p = continua(testo)
    print(testo, " ".join(f"{s}:{v:.2f}" for s, v in zip(simboli, p)))
>>> uscita
ABCDA A:0.00 B:1.00 C:0.00 D:0.00 E:0.00 ^:0.00
ABCDAB A:0.00 B:0.00 C:1.00 D:0.00 E:0.00 ^:0.00
EDCBAEDC A:0.00 B:1.00 C:0.00 D:0.00 E:0.00 ^:0.00
ABACA A:0.00 B:0.50 C:0.50 D:0.00 E:0.00 ^:0.00
```

Il segno ^ apre ogni testo, così anche il primo simbolo ha qualcuno prima di sé. Il primo strato scrive gli appunti, il secondo li consulta. Nell'ultimo testo A è stato seguito una volta da B e una volta da C, e la risposta si divide a metà.

## Gli errori tipici {#errori}

::: errore Numero di teste e numero di pesi
A parità di $d$ il numero dei pesi è lo stesso con una testa o con sedici. Cambia quanto è lunga ogni chiave, e teste troppo corte distinguono male.
:::

::: errore Strati densi trascurati
L'attenzione ha dato il nome alla famiglia, e fa soltanto medie di valori. Le trasformazioni dentro ogni posto, e la maggior parte dei pesi, stanno negli strati densi.
:::

::: errore Funzione di una testa dedotta dalle immagini
«Questa è la testa dei pronomi» è un'ipotesi. La si prova spegnendo la testa, e cercando i casi in cui fa altro. Molte teste si possono spegnere una alla volta senza danni visibili.
:::

## Esercizi {#esercizi}

::: esercizio Parametri di un blocco [base]
Un blocco ha $d=512$ e uno strato di mezzo largo $2048$. Quanti pesi ha ogni parte, soglie comprese? E in tutto?
>>> soluzione
**Le teste.** $4\cdot512\cdot513=1\,050\,624$.
---
**Lo strato denso.** $2\cdot512\cdot2048+2048+512=2\,099\,712$. **Le normalizzazioni.** $4\cdot512=2048$.
---
**In tutto** $3\,152\,384$.
:::

::: esercizio Previsione con il meccanismo di induzione [base]
Con la costruzione a due strati, che cosa prevede la rete dopo K M K P K? E dopo K M P?
>>> soluzione
**Dopo K M K P K.** K è stato seguito da M e da P: metà e metà.
---
**Dopo K M P.** P compare per la prima volta: nessuna chiave corrisponde, e le quote si distribuiscono su tutti. Una rete addestrata ha imparato una scommessa di riserva.
:::

::: esercizio Quota di pesi del vocabolario [medio]
Un modello ha $V=32\,000$, $d=4096$ e $32$ blocchi con uno strato di mezzo largo $4d$. Stima i pesi dei blocchi con $12d^2$ ciascuno e quelli della tabella dei pezzi. Che quota ha la tabella? Per quale numero di blocchi peserebbe la metà del totale?
>>> soluzione
**I blocchi.** $12\cdot4096^2\approx 2{,}01\cdot10^8$ ciascuno; $32$ blocchi: $6{,}44\cdot10^9$.
---
**La tabella.** $32\,000\cdot4096\approx 1{,}31\cdot10^8$: il $2\%$ del totale.
---
**La metà.** Servirebbe $L\cdot12d^2=Vd$, cioè $L=\tfrac{V}{12d}\approx 0{,}65$: con questa larghezza nemmeno un blocco. Nel piccolo GPT-2 il rapporto è $\tfrac{50\,257}{12\cdot768}\approx 5{,}5$ blocchi.
:::

::: esercizio Memoria delle chiavi e dei valori [medio]
Un modello con maschera scrive un pezzo alla volta dopo una richiesta di $n$ pezzi. Perché le chiavi e i valori dei pezzi già scritti si possono conservare? Quanti confronti fa una testa per scrivere $m$ pezzi con e senza questa memoria? Calcola con $n=1000$ e $m=500$.
>>> soluzione
**Si possono conservare** perché con la maschera la riga di un posto dipende solo da ciò che viene prima, e resta uguale quando il testo si allunga.
---
**Con la memoria** ogni pezzo nuovo si confronta con tutti i precedenti: circa $nm+\tfrac{m^2}2=500\,000+125\,000=625\,000$, più i $\tfrac{n^2}2$ della richiesta.
---
**Senza** si rifà ogni volta mezza tabella: $\sum\tfrac{(n+i)^2}2\approx \tfrac{1500^3-1000^3}6\approx 3{,}96\cdot10^8$. Seicento volte di più.
:::

::: esercizio Collasso di rango con sola attenzione [avanzato]
Togli da una rete tutti gli strati densi e le normalizzazioni, e tieni fisse le quote di ascolto. Mostra che l'uscita è una funzione lineare dell'ingresso, e scrivi quella di due strati come somma di strade. Quale termine corrisponde al meccanismo del motivo?
>>> soluzione
**Uno strato.** $X'=X+\alpha XW_VW_O$: con $\alpha$ fissa è lineare in $X$.
---
**Due strati**, con $M_k=W_V^{(k)}W_O^{(k)}$: $X''=X+\alpha_1XM_1+\alpha_2XM_2+\alpha_2\alpha_1XM_1M_2$. Quattro strade: diretta, solo il primo, solo il secondo, entrambi in fila.
---
**Il motivo.** Il simbolo consegnato viaggia per la strada «solo il secondo», $\alpha_2XM_2$. Il primo strato entra altrove: ha scritto gli appunti da cui dipendono le **chiavi**, cioè la tabella $\alpha_2$. Le quote sono la parte non lineare della rete, ed è lì che i due strati si parlano.
:::

## Hai capito? {#domande}

::: domanda Scambio di informazione fra posizioni
In un blocco, quale parte porta informazioni da una parola all'altra?
( ) Lo strato denso. | Lavora su una riga alla volta, con gli stessi pesi per tutte.
( ) La normalizzazione. | Media e deviazione si calcolano dentro la riga di un solo posto.
(x) L'attenzione. | È l'unica che combina righe di posti diversi.
:::

::: domanda Necessità di due strati
Perché per continuare un motivo appena visto servono due strati?
(x) Perché il secondo cerca un appunto scritto dal primo. | L'appunto dice quale simbolo stava prima di ogni posto.
( ) Perché uno strato solo ha troppo pochi pesi. | Con qualunque numero di pesi un solo strato ignora chi sta accanto a chi.
( ) Perché il motivo compare due volte. | Il numero delle comparse è indifferente al numero degli strati.
:::

::: domanda Effetto delle connessioni residuali
Che cosa succederebbe a un transformer di dodici blocchi senza scorciatoie?
( ) Nulla: l'attenzione guarda già ovunque. | Guarda ovunque dentro il suo strato, e il gradiente deve attraversarli tutti.
( ) Diventerebbe una rete a filtri. | I filtri nascono dal guardare vicino con pesi fissi, le scorciatoie non c'entrano.
(x) Ogni strato riscriverebbe tutto, e il gradiente arriverebbe a fatica ai primi. | Si perderebbero sia gli appunti accumulati sia la strada diretta per il ritorno.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un blocco ha due parti: l'attenzione fra posti diversi e uno strato denso dentro ogni posto, tutte e due con la loro scorciatoia.
- Più teste pongono più domande con gli stessi pesi.
- Uno strato usa gli appunti dei precedenti: con due si riprende un motivo appena visto.
- Un modello intero si pesa con poche moltiplicazioni: circa $12d^2$ per blocco, più la tabella dei pezzi.
:::

**Prima di questa lezione**: [Meccanismo di attenzione](unit:transformer-2); [Reti profonde e stabilità del gradiente](unit:gradiente-e-retropropagazione-4).

**Dopo questa lezione**: [Modelli linguistici generativi](unit:transformer-4).

**Per approfondire**: A. Vaswani e altri, «Attention Is All You Need», 2017; A. Radford e altri, «Language Models are Unsupervised Multitask Learners», 2019; C. Olsson e altri, «In-context Learning and Induction Heads», 2022.
