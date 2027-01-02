---
unit: ordinamento-e-ricerca-1
titolo: Ordinamenti elementari e inversioni
sottotitolo: Due metodi che tutti conoscono, e il numero che misura quanto un elenco è disordinato
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ordinamento di un elenco quasi ordinato
Un insegnante raccoglie cento compiti già in ordine alfabetico. Tre studenti consegnano in ritardo e i loro fogli finiscono in fondo. Rimettere a posto tre fogli è questione di un minuto. Un programma che ordina da capo farebbe quasi cinquemila confronti. Come si scrive un metodo che si accorge del lavoro già fatto?
:::

Ordinare è forse il compito più frequente dei calcolatori: ordini una volta, e poi cercare, togliere i doppioni, trovare il primo o il centesimo diventano facili. Cominciamo da due metodi che si usano con le carte in mano, e chiediamoci quanto lavoro fanno **davvero**.

## L'idea in parole {#idea}

::: idea Due modi di tenere le carte
Hai un mazzo sparso sul tavolo. Primo modo: cerchi la più piccola, la metti a sinistra; cerchi la più piccola fra le rimaste, la metti accanto. È l'ordinamento per **selezione**. Secondo modo: prendi una carta alla volta e la infili al suo posto fra quelle che hai già in mano, facendo scorrere le più grandi. È l'ordinamento per **inserimento**.
:::

Con le carte già in ordine la differenza salta agli occhi. Il primo modo continua a cercare la più piccola guardandole **tutte**, a ogni giro. Il secondo prende una carta, vede che va in fondo, e passa alla seguente.

L'analogia ha due limiti.

- L'occhio abbraccia molte carte insieme. Un programma confronta due elementi alla volta, e ogni confronto si conta.
- Infilare una carta sposta le altre con un gesto solo. In un array ognuna si muove di una casella, e anche questo si conta.

## L'esperimento guidato {#esperimento}

::: previsione Inserimento su dati già ordinati
Mille numeri sono **già** in ordine crescente. Quanti confronti fa l'ordinamento per selezione?
( ) Zero.
( ) $999$.
(x) $499\,500$.
( ) Un milione.
>>> esito
Per sapere che il primo è il più piccolo deve confrontarlo con tutti gli altri, $999$. Poi $998$, $997$, e così via: $\tfrac{1000\cdot999}2=499\,500$, qualunque sia l'ordine di partenza. L'inserimento ne farebbe $999$.
:::

::: laboratorio ordina
{"vista":"passi","scelte":[{"nome":"selezione, a caso","algoritmo":"selezione","dati":[5,2,4,6,1,3]},{"nome":"inserimento, a caso","algoritmo":"inserimento","dati":[5,2,4,6,1,3]},{"nome":"inserimento, quasi in ordine","algoritmo":"inserimento","dati":[1,2,4,3,5,6]},{"nome":"inserimento, al contrario","algoritmo":"inserimento","dati":[6,5,4,3,2,1]}]}
---
Confronta i due contatori nei quattro casi. Per l'inserimento, conta a mente le coppie in cui un numero più grande sta prima di uno più piccolo: che cosa noti?
:::

Il numero di coppie fuori posto è $9$ nel secondo caso, $1$ nel terzo, $15$ nel quarto. Il contatore degli spostamenti segna il doppio, perché ogni scambio fra vicini scrive due caselle. L'inserimento lavora **esattamente** in proporzione al disordine.

## Il formalismo {#formalismo}

::: definizione Inversione
In una fila $v_1,\dots,v_n$ una coppia di posti $j<k$ è un'**inversione** se $v_j>v_k$. Il numero di inversioni $I(v)$ misura il disordine: vale $0$ per una fila ordinata e $\tfrac{n(n-1)}2$ per una rovesciata con valori diversi.
:::

::: lettura Contare gli incroci
{"w":456,"h":206,"items":[{"t":"text","p":[20,58],"s":"com'è","c":"muted","size":14,"a":"start"},{"t":"text","p":[20,178],"s":"in ordine","c":"muted","size":14,"a":"start"},{"t":"line","p":[143.2,65.0,252.8,159.0],"c":"force2","w":2.2,"parte":"p"},{"t":"circle","p":[128,52,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[128,57.95],"s":"3","c":"force2","size":17,"parte":"p"},{"t":"circle","p":[268,172,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[268,177.95],"s":"3","c":"force2","size":17,"parte":"p"},{"t":"line","p":[187.9,69.3,138.1,154.7],"c":"muted","w":2.2},{"t":"circle","p":[198,52,18],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[198,57.95],"s":"1","c":"ax","size":17},{"t":"circle","p":[128,172,18],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[128,177.95],"s":"1","c":"ax","size":17},{"t":"line","p":[278.1,69.3,327.9,154.7],"c":"muted","w":2.2},{"t":"circle","p":[268,52,18],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[268,57.95],"s":"4","c":"ax","size":17},{"t":"circle","p":[338,172,18],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[338,177.95],"s":"4","c":"ax","size":17},{"t":"line","p":[322.8,65.0,213.2,159.0],"c":"force2","w":2.2,"parte":"p"},{"t":"circle","p":[338,52,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[338,57.95],"s":"2","c":"force2","size":17,"parte":"p"},{"t":"circle","p":[198,172,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[198,177.95],"s":"2","c":"force2","size":17,"parte":"p"},{"t":"circle","p":[174.7,92.0,7],"c":"force","w":2.4,"vuoto":true,"fill":"none","parte":"i"},{"t":"circle","p":[233.0,142.0,7],"c":"force","w":2.4,"vuoto":true,"fill":"none","parte":"x"},{"t":"circle","p":[291.3,92.0,7],"c":"force","w":2.4,"vuoto":true,"fill":"none","parte":"i"},{"t":"text","p":[368,118],"s":"3 incroci","c":"force","size":15,"a":"start","parte":"i"}]}
---
$$\parte{i}{I(v)}=\#\{\,\parte{p}{j<k}\ :\ \parte{x}{v_j>v_k}\,\}$$

[p] $j<k$ : due elementi della fila, nell'ordine in cui si leggono
[x] $v_j>v_k$ : sono fuori posto fra loro: i loro fili si incrociano
[i] $I(v)$ : il numero di incroci fra la fila com'è e la fila ordinata
:::

| Metodo | Confronti | Spostamenti | Su dati ordinati |
|---|---|---|---|
| selezione | $\tfrac{n(n-1)}2$, sempre | al più $n-1$ scambi | nessun vantaggio |
| inserimento | fra $I$ e $I+n-1$ | $I$ caselle | $n-1$ confronti |

::: legge Costo dell'ordinamento per inserimento
L'ordinamento per inserimento sposta gli elementi di $I(v)$ caselle in tutto, e fa fra $I(v)$ e $I(v)+n-1$ confronti. Qualunque metodo che scambi soltanto elementi **vicini** ha bisogno di almeno $I(v)$ scambi.
:::

Per una fila a caso le inversioni sono in media $\tfrac{n(n-1)}4$. Con un milione di elementi fa $250$ miliardi: troppo. Per scendere bisogna spostare gli elementi **lontano** in un colpo solo, ed è ciò che fanno i metodi delle lezioni seguenti.

I due metodi hanno comunque un mestiere. La selezione scrive poco, e conviene quando scrivere è caro. L'inserimento è imbattibile sotto la ventina di elementi e su dati quasi in ordine.

::: approfondimento Timsort
Nel $2002$ Tim Peters scrisse un ordinamento per Python partendo da un'osservazione: i dati veri contengono tratti già in ordine. Il suo programma cerca questi tratti, allunga i più corti **per inserimento**, e poi li fonde a coppie. Funzionò così bene che passò a Java e ai telefoni Android. Nel $2015$ un gruppo guidato da Stijn de Gouw provò a dimostrare la versione di Java corretta, con l'aiuto di un programma per dimostrazioni. La dimostrazione si fermava sempre nello stesso punto: l'invariante che il codice dichiarava su certe lunghezze era falso, in casi rarissimi. Costruirono un elenco che faceva fallire il metodo più usato del mondo, e proposero la correzione. Tredici anni di prove avevano visto miliardi di ordinamenti riusciti. L'errore lo ha trovato chi cercava di scrivere **perché** funziona.
:::

## Le dimostrazioni {#dimostrazione}

**L'inserimento sposta $I(v)$ caselle.** Quando si inserisce $v_k$, prima di lui ci sono gli stessi elementi di partenza, messi in ordine. Scorrono di una casella proprio quelli maggiori di $v_k$, cioè i $j<k$ con $v_j>v_k$: le inversioni che finiscono in $k$. Sommando su $k$ si ottiene $I(v)$. Ogni elemento che scorre è costato un confronto, e al più un altro confronto, fallito, ferma la discesa. $\square$

**Uno scambio fra vicini cambia $I$ di uno.** Scambiando $v_k$ e $v_{k+1}$, ogni altra coppia conserva il proprio ordine reciproco. L'unica a cambiare è quella dei due vicini: $I$ aumenta o cala di $1$. Per arrivare da $I(v)$ a $0$ servono almeno $I(v)$ scambi. $\square$

**La media.** Accoppia ogni fila con la sua rovesciata. Ogni coppia di elementi è un'inversione in una delle due e in ordine nell'altra: insieme hanno $\tfrac{n(n-1)}2$ inversioni. In media ne ha $\tfrac{n(n-1)}4$ ciascuna. $\square$

## Esempi svolti {#esempi}

::: esempio Confronti e movimenti di due metodi
Ordina $5,2,4,6,1,3$ con entrambi. Conta confronti e movimenti.

**Selezione.** Il minimo $1$ si scambia con $5$: $1,2,4,6,5,3$. Poi $2$ resta. $3$ si scambia con $4$: $1,2,3,6,5,4$. $4$ con $6$: $1,2,3,4,5,6$. Tre scambi, e $5+4+3+2+1=15$ confronti.

**Inserimento.** $2$ scavalca uno; $4$ scavalca uno; $6$ nessuno; $1$ quattro; $3$ tre. Nove caselle.

**I confronti.** Uno per scavalcato, più uno che ferma, tranne per $2$ e $1$, arrivati in testa: $1+2+1+4+4=12$.
:::

::: esempio Distanza fra due classifiche
Anna ordina cinque film $A,B,C,D,E$. Bruno li ordina $B,A,D,E,C$. Come si misura il loro disaccordo?

**I numeri.** Al posto dei film di Bruno si scrivono i posti che hanno per Anna: $2,1,4,5,3$.

**Le inversioni.** $(2,1)$, $(4,3)$, $(5,3)$: tre coppie su dieci in cui i due preferiscono in modo opposto.

**La misura.** $1-2\cdot\tfrac3{10}=0{,}4$: vale $1$ se concordano su tutto, $-1$ se sono opposti. Gli statistici la chiamano $\tau$ di Kendall.
:::

Il programma conta i confronti dei due metodi su mille numeri in tre condizioni, e conta le inversioni in due modi: per inserimento e **fondendo** metà ordinate, che è molto più veloce.

```python Lavoro e disordine
import random

def selezione(v):
    v, c = v[:], 0
    for i in range(len(v) - 1):
        m = i
        for j in range(i + 1, len(v)):
            c += 1
            if v[j] < v[m]:
                m = j
        v[i], v[m] = v[m], v[i]
    return c

def inserimento(v):
    v, c, s = v[:], 0, 0
    for i in range(1, len(v)):
        x, j = v[i], i
        while j > 0:
            c += 1
            if v[j - 1] <= x:
                break
            v[j] = v[j - 1]
            j, s = j - 1, s + 1
        v[j] = x
    return c, s

def inversioni(v):
    """Ordina per fusione e conta: chi passa dalla destra scavalca chi resta a sinistra."""
    if len(v) < 2:
        return v, 0
    m = len(v) // 2
    (a, x), (b, y) = inversioni(v[:m]), inversioni(v[m:])
    fila, i, j, n = [], 0, 0, x + y
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            fila.append(a[i])
            i += 1
        else:
            fila.append(b[j])
            j, n = j + 1, n + len(a) - i
    return fila + a[i:] + b[j:], n

random.seed(2002)
n = 1000
caso = random.sample(range(n), n)
quasi = list(range(3, n)) + [2, 0, 1]
print("                 selezione  inserimento  caselle  inversioni")
for nome, v in (("a caso", caso), ("tre in fondo", quasi), ("in ordine", list(range(n)))):
    c, s = inserimento(v)
    print(f"{nome:17}{selezione(v):9}{c:12}{s:10}{inversioni(v)[1]:11}")
>>> uscita
                 selezione  inserimento  caselle  inversioni
a caso              499500      245606    244608     244608
tre in fondo        499500        3990      2993       2993
in ordine           499500         999         0          0
```

La colonna delle caselle e quella delle inversioni sono uguali, come dimostrato. Con tre elementi fuori posto l'inserimento fa un centesimo del lavoro.

## Gli errori tipici {#errori}

::: errore Caso peggiore esteso a ogni ingresso
«L'inserimento è quadratico» descrive il caso medio e il peggiore. Su dati quasi in ordine è lineare, e nelle librerie vere ordina i tratti corti dentro i metodi veloci.
:::

::: errore Costo limitato ai confronti
Se ogni elemento è un oggetto pesante, spostarlo costa più che confrontarlo. La selezione fa al più $n-1$ scambi, e su certi dati è la scelta giusta. Prima di contare si decide che cosa costa.
:::

::: errore Ordinamento completo per il solo minimo
Per il minimo basta una passata, $n-1$ confronti. Si ordina quando l'ordine servirà più volte, o quando si vuole tutto l'elenco.
:::

## Esercizi {#esercizi}

::: esercizio Traccia di un ordinamento per inserimento [base]
Ordina $3,1,4,2$ per inserimento, scrivendo la fila dopo ogni carta. Quante caselle in tutto? Elenca le inversioni e controlla.
>>> soluzione
**Le file.** $1,3,4,2$ (una casella); $1,3,4,2$ (nessuna); $1,2,3,4$ (due).
---
**Le inversioni.** $(3,1)$, $(3,2)$, $(4,2)$: tre, come le caselle.
:::

::: esercizio Costo dell'aggiunta di pochi elementi [base]
Un elenco di $100$ nomi è ordinato, e in fondo se ne aggiungono $3$. Quanti confronti fa al più l'inserimento? E la selezione, sui $103$?
>>> soluzione
**Inserimento.** I primi $100$ costano $99$ confronti. I tre nuovi scavalcano al più $100$, $101$, $102$ nomi: $99+303=402$.
---
**Selezione.** $\tfrac{103\cdot102}2=5253$, in ogni caso.
:::

::: esercizio Elementi vicini alla posizione finale [medio]
In una fila ogni elemento dista al più $1$ posto da quello che avrà alla fine. Quante inversioni ci sono al massimo? Quanto lavora l'inserimento? Che forma hanno queste file?
>>> soluzione
**La forma.** Il più piccolo sta al posto $1$ o al $2$. Se è al $2$, al posto $1$ c'è qualcuno che deve andare al $2$: sono due vicini scambiati. Tolti quelli, si ripete sul resto.
---
**Le inversioni.** Una per coppia scambiata, e le coppie sono separate: al più $\lfloor\tfrac n2\rfloor$.
---
**Il lavoro.** Al più $\tfrac n2+n-1$ confronti: lineare. È il caso dei dati che arrivano da una rete con piccoli ritardi.
:::

::: esercizio Inserimento con ricerca binaria [medio]
Per trovare il posto di $v_k$ nella parte già ordinata si può usare la ricerca per metà. Quanti confronti servono in tutto con $n=1000$, al più? Che cosa resta quadratico?
>>> soluzione
**I confronti.** Inserire fra $k-1$ elementi ne richiede al più $\lceil\log_2k\rceil$. La somma da $2$ a $1000$ è minore di $1000\cdot10=10\,000$; il conto esatto dà $8977$.
---
**Che cosa resta.** Le caselle spostate, sempre $I(v)$: in media $249\,750$.
---
**Quando conviene.** Se confrontare è caro e spostare quasi gratis, per esempio lunghi testi di cui si spostano soltanto gli indirizzi.
:::

::: esercizio Scambi minimi e cicli di una permutazione [avanzato]
Ora si possono scambiare due elementi **qualunque**. Disegna una freccia da ogni posto al posto in cui deve andare il suo elemento: si formano dei cicli. Dimostra che servono almeno $n-c$ scambi, dove $c$ è il numero di cicli, contando anche quelli di un solo posto, e che bastano. Quanti per $3,1,2,5,4$?
>>> soluzione
**Uno scambio.** Scambiando due elementi dello stesso ciclo, il ciclo si spezza in due. Scambiandone due di cicli diversi, i cicli si fondono. $c$ cambia quindi di $1$.
---
**Quanti servono.** Una fila ordinata ha $n$ cicli, uno per posto. Partendo da $c$ e salendo al più di uno per volta ne servono almeno $n-c$. $\square$
---
**Bastano.** Ogni scambio della selezione manda un elemento al suo posto, creando un ciclo di un posto solo: $c$ sale di uno a ogni scambio vero. Per $3,1,2,5,4$ i cicli sono $1\to3\to2\to1$ e $4\to5\to4$: $c=2$, tre scambi.
:::

## Hai capito? {#domande}

::: domanda Scelta del metodo per dati quasi ordinati
Un file con un milione di righe è già ordinato, tranne due righe vicine scambiate. Quale metodo finisce in circa un milione di confronti?
( ) La selezione. | Ne fa cinquecento miliardi, in ogni caso.
( ) Nessuno dei due. | L'inserimento sfrutta l'ordine già presente.
(x) L'inserimento. | $I=1$: i confronti sono al più $n$.
:::

::: domanda Massimo numero di inversioni
Quante inversioni ha la fila $5,4,3,2,1$?
( ) $5$. | Uno per elemento sarebbe troppo poco.
( ) $4$. | Sono le coppie di vicini soltanto.
(x) $10$. | Tutte le coppie: $\tfrac{5\cdot4}2$.
:::

::: domanda Limite degli scambi fra elementi adiacenti
Perché un metodo che scambia soltanto elementi vicini è lento su dati a caso?
(x) Perché ogni scambio toglie al più un'inversione. | E in media ce ne sono $\tfrac{n(n-1)}4$.
( ) Perché usa troppa memoria. | Lavora sul posto, senza altra memoria.
( ) Perché confronta gli stessi elementi più volte. | Anche evitandolo il limite resterebbe.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La selezione fa sempre $\tfrac{n(n-1)}2$ confronti e pochi scambi.
- L'inserimento lavora quanto le inversioni: pochissimo su dati quasi in ordine.
- Le inversioni misurano il disordine, e il disaccordo fra due classifiche.
- Per andare più veloci bisogna spostare lontano.
:::

**Prima di questa lezione**: [Specifica e correttezza di un programma](unit:fondamenti-di-programmazione-2), [Disposizioni, combinazioni, coefficienti](unit:combinatoria-2).

**Dopo questa lezione**: [Limite inferiore dei confronti](unit:ordinamento-e-ricerca-2). L'ordinamento per fusione è in [Progettazione ricorsiva degli algoritmi](unit:ricorsione-3).

**Per approfondire**: D. E. Knuth, *The Art of Computer Programming*, volume 3, le prime sezioni sull'ordinamento; S. de Gouw e altri, *OpenJDK's java.utils.Collection.sort() Is Broken*, 2015.
