---
unit: compilatori-4
titolo: Assegnazione dei registri e traduzione al volo
sottotitolo: Pochi posti veloci per molti nomi, quando conviene tradurre mentre si esegue, e chi raccoglie ciò che nessuno usa più
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Assegnazione dei registri
Una funzione usa duecento nomi. Il processore ha sedici registri, e li legge in un batter d'occhio; tutto il resto sta in [memoria](unit:memoria-e-cache-1), decine o centinaia di volte più lontano. A chi si danno i sedici posti? Il compilatore risponde in pochi millesimi di secondo, per ogni funzione, e di solito riesce a sistemarli **tutti e duecento**. Come fa?
:::

## L'idea in parole {#idea}

::: idea Le camere di un albergo
Un albergo di sedici camere ospita in un anno duemila persone, perché nessuno resta tutto l'anno. Il portiere guarda le **date**: due ospiti possono avere la stessa camera se uno parte prima che l'altro arrivi. Conta quante persone ci sono **insieme** nella notte più affollata, e quante passano in tutto conta poco. I nomi di un programma sono ospiti di questo genere: molti nascono in una riga e servono fino a due righe dopo.
:::

L'analogia ha due limiti.

- In albergo il tempo va in una direzione. In un programma con i cicli il tempo **gira**: un nome scritto in fondo può servire in cima, e il conto della notte più affollata può essere troppo ottimista.
- Un ospite senza camera va altrove. Un nome senza registro va in memoria, e ogni volta che serve bisogna andarlo a prendere.

## L'esperimento guidato {#esperimento}

::: previsione Numero minimo di registri
Il tratto `c = a + b`, `d = c * a`, `e = d - b`, `f = e + c`, `g = f * d` usa sette nomi. In fondo serve soltanto `g`. Quanti registri bastano perché nessuno finisca in memoria?
( ) Sette, uno per nome.
( ) Cinque, quante sono le righe.
(x) Tre.
( ) Due, perché ogni riga legge due nomi.
>>> esito
Dopo la prima riga sono vivi `a`, `b`, `c`: ne servono almeno tre. E tre bastano, perché in nessun punto i vivi sono quattro. Quando `a` ha finito, `d` prende il suo posto.
:::

::: laboratorio compilatore
{"vista":"registri","scelte":[{"nome":"sette nomi","codice":["c = a + b","d = c * a","e = d - b","f = e + c","g = f * d"],"escono":["g"],"registri":3},{"nome":"una catena","codice":["a = x + 1","b = a + a","c = b + 1","d = c * c","y = d + 1"],"escono":["y"],"registri":1},{"nome":"una folla","codice":["p = a + b","q = a - b","r = c + d","s = p * q","t = r * s"],"escono":["t"],"registri":4}],"passo":0}
---
Prima di partire conta le barre che si sovrappongono: il numero più grande è quello dei registri necessari. Controlla con il cursore. Nel terzo esempio, chi conviene mandare in memoria se i registri sono quattro?
:::

## Il formalismo {#formalismo}

Dalla [lezione precedente](unit:compilatori-3) si sa quali nomi sono vivi in ogni punto. Due nomi **interferiscono** se in qualche punto sono vivi insieme: non possono dividere un registro. Si disegna un [grafo](unit:grafi-e-alberi-3) con un nodo per nome e un arco per ogni interferenza.

::: definizione Assegnazione come colorazione
Assegnare $k$ registri senza usare la memoria vuol dire colorare il grafo delle interferenze con $k$ colori, in modo che due nodi uniti da un arco abbiano colori diversi.
:::

::: lettura La notte più affollata
{"w":446,"h":182,"items":[{"t":"text","p":[80,48],"s":"r1","c":"force2","size":17,"a":"end"},{"t":"line","p":[92,62,432,62],"c":"muted","w":1},{"t":"text","p":[80,92],"s":"r2","c":"force","size":17,"a":"end"},{"t":"line","p":[92,106,432,106],"c":"muted","w":1},{"t":"text","p":[80,136],"s":"r3","c":"force3","size":17,"a":"end"},{"t":"line","p":[92,150,432,150],"c":"muted","w":1},{"t":"poly","pts":[[92,26],[235,26],[235,58],[92,58]],"close":true,"c":"force2","w":2.4},{"t":"text","p":[163.5,47.95],"s":"a","c":"force2","size":17},{"t":"poly","pts":[[134,70],[310,70],[310,102],[134,102]],"close":true,"c":"force","w":2.4},{"t":"text","p":[222.0,91.95],"s":"b","c":"force","size":17},{"t":"poly","pts":[[176,114],[277,114],[277,146],[176,146]],"close":true,"c":"force3","w":2.4},{"t":"text","p":[226.5,135.95],"s":"c","c":"force3","size":17},{"t":"poly","pts":[[243,26],[394,26],[394,58],[243,58]],"close":true,"c":"force2","w":2.4},{"t":"text","p":[318.5,47.95],"s":"d","c":"force2","size":17},{"t":"poly","pts":[[285,114],[428,114],[428,146],[285,146]],"close":true,"c":"force3","w":2.4},{"t":"text","p":[356.5,135.95],"s":"e","c":"force3","size":17},{"t":"poly","pts":[[319,70],[411,70],[411,102],[319,102]],"close":true,"c":"force","w":2.4},{"t":"text","p":[365.0,91.95],"s":"f","c":"force","size":17},{"t":"line","p":[197.0,12,197.0,158],"c":"force4","w":2.4,"dash":"6 5","parte":"m"},{"t":"text","p":[203.0,172],"s":"qui ne servono tre","c":"force4","size":15,"a":"start","parte":"m"}]}
---
$$\parte{m}{\max_t|V_t|}\;\le\;k$$

[m] $|V_t|$ : quanti nomi sono **vivi insieme** nel punto $t$. In un tratto senza salti questo massimo è anche sufficiente
:::

Se i colori sono troppo pochi, qualcuno va in memoria: si sceglie chi ha molti vicini e viene usato di rado, e i registri tornano a bastare per gli altri.

**Interprete, compilatore, tutti e due.** Un **interprete** legge un'istruzione, capisce qual è, la esegue, e ricomincia da capo a ogni giro di ogni ciclo. Un compilatore capisce una volta sola e scrive istruzioni di macchina, e tradurre costa. Un traduttore **al volo** (in inglese *just in time*) comincia interpretando, conta quante volte passa da ogni punto, e traduce soltanto i punti caldi.

::: legge Soglia di convenienza della traduzione
Se interpretare costa $i$ a esecuzione, il codice tradotto $m<i$, e la traduzione $C$ una volta sola, tradurre conviene quando il numero di esecuzioni supera

$$n^*=\frac{C}{i-m}.$$
:::

**Chi raccoglie.** Un oggetto creato durante l'esecuzione occupa memoria finché qualcuno lo può raggiungere. In molti linguaggi un **raccoglitore** percorre ogni tanto il grafo degli oggetti a partire dai nomi vivi: ciò che ha visitato resta, il resto è libero. È una [visita](unit:grafi-e-alberi-3), e costa in proporzione a ciò che è vivo.

::: approfondimento Compilatore autocompilante
Il compilatore di C è scritto in C. Il primo dovette nascere altrove: si scrive a mano un traduttore minimo, con quello si traduce un compilatore un po' più ricco, e da lì in poi ognuno traduce il successivo. Ken Thompson, nel discorso per il premio Turing uscito nel $1984$, ne trasse un avvertimento. Un compilatore modificato può riconoscere quando sta traducendo il programma che controlla le parole d'ordine, e aggiungervi una porta segreta. Può anche riconoscere quando sta traducendo **se stesso**, e aggiungere la modifica alla copia nuova. Il testo del compilatore, a quel punto, può tornare pulito: la porta è soltanto nel programma tradotto, e si tramanda. Oggi si cercano rimedi confrontando compilatori nati da strade diverse, e costruzioni che chiunque possa rifare ottenendo gli stessi byte.
:::

## Le dimostrazioni {#dimostrazione}

**In un tratto senza salti la notte più affollata basta.** Ogni nome è scritto una volta sola, quindi è vivo in un **intervallo**: dalla riga che lo scrive all'ultima che lo legge. Sia $w$ il massimo numero di intervalli che si sovrappongono. Si percorrono le righe dall'alto, e a ogni nome che nasce si dà un registro libero in quel momento. Quando nasce $x$, i registri occupati sono quelli dei nomi vivi lì insieme a lui, al più $w-1$: con $w$ registri uno libero c'è sempre. Chi muore restituisce il suo. E meno di $w$ è impossibile, perché in quel punto servono $w$ registri diversi. $\square$

**Con i salti il problema diventa difficile.** Un programma con cicli e scelte può avere come grafo delle interferenze un grafo **qualunque**, e decidere se un grafo si colora con tre colori è [NP-completo](unit:p-np-e-np-completezza-3). I compilatori usano una regola veloce: un nodo con meno di $k$ vicini si può mettere da parte, perché quando tornerà un colore libero ci sarà di sicuro. Si ripete, e se restano soltanto nodi con almeno $k$ vicini se ne mette da parte uno sperando. $\square$

**Il raccoglitore non sbaglia mai per difetto.** Se il programma può ancora usare un oggetto, lo raggiunge partendo da un nome vivo e seguendo dei riferimenti: la visita segue le stesse strade e lo segna. Può invece tenere un oggetto raggiungibile che nessuno userà: sapere se sarà usato è una domanda [senza algoritmo](unit:indecidibilita-e-riduzioni-3). $\square$

## Esempi svolti {#esempi}

::: esempio Convenienza della traduzione al volo
Interpretare una riga costa $50$ nanosecondi, eseguirla tradotta $2$, tradurla $24$ microsecondi, cioè $24\,000$ nanosecondi.

**Il punto di pareggio.** $n^*=24\,000/(50-2)=500$ esecuzioni.

**Un programma tipico.** Ha $1000$ righe eseguite una volta e un ciclo di $10$ righe eseguito $100\,000$ volte. Interpretando tutto: $(1000+10^6)\cdot50\approx50$ millisecondi. Traducendo tutto: $1010\cdot24\,000$ di traduzione più $2\cdot1\,001\,000$, circa $26$ millisecondi. Traducendo soltanto il ciclo dopo i primi $500$ giri: $50\,000$ per le mille righe, $10\cdot500\cdot50=250\,000$ per i giri interpretati, $240\,000$ di traduzione, $10\cdot99\,500\cdot2=1\,990\,000$ per il resto. In tutto circa $2{,}5$ millisecondi, dieci volte meno che traducendo tutto.

**Il segreto** è che quasi tutto il tempo passa in poche righe: si paga la traduzione dove rende.
:::

Il programma assegna i registri percorrendo gli intervalli dall'alto, e confronta quanti ne servono con la notte più affollata su mille tratti tirati a sorte.

```python Il portiere dei registri
import random

tratto = [("c", "a", "b"), ("d", "c", "a"), ("e", "d", "b"), ("f", "e", "c"), ("g", "f", "d")]

def intervalli(righe, servono):
    nasce, muore = {}, {}
    for t, (d, *letti) in enumerate(righe, start=1):
        for x in letti:
            nasce.setdefault(x, 0)
            muore[x] = t
        nasce[d] = t
    for x in servono:
        muore[x] = len(righe) + 1
    return {x: (nasce[x], muore.get(x, nasce[x] + 1)) for x in nasce}

def assegna(vite):
    posto, liberi, attivi, k = {}, [], [], 0
    for x, (da, a) in sorted(vite.items(), key=lambda v: v[1]):
        for y in [y for y in attivi if vite[y][1] <= da]:
            attivi.remove(y)
            liberi.append(posto[y])
        if not liberi:
            liberi.append(k)
            k += 1
        posto[x] = liberi.pop()
        attivi.append(x)
    return posto, k

def folla(vite):
    return max(sum(da <= t < a for da, a in vite.values()) for t in range(60))

vite = intervalli(tratto, ["g"])
print(vite)
print(assegna(vite), folla(vite))

random.seed(3)
uguali = 0
for _ in range(1000):
    v = {i: (s := random.randrange(50), s + random.randrange(1, 9)) for i in range(40)}
    uguali += assegna(v)[1] == folla(v)
print("registri uguali alla folla:", uguali, "su 1000")
>>> uscita
{'a': (0, 2), 'b': (0, 3), 'c': (1, 4), 'd': (2, 5), 'e': (3, 4), 'f': (4, 5), 'g': (5, 6)}
({'a': 0, 'b': 1, 'c': 2, 'd': 0, 'e': 1, 'f': 1, 'g': 1}, 3) 3
registri uguali alla folla: 1000 su 1000
```

I sette nomi stanno in tre registri, e su mille casi il portiere ne ha usati ogni volta esattamente quanti ne chiede la notte più affollata. È ciò che dice la dimostrazione, e qui si è visto con i numeri.

## Gli errori tipici {#errori}

::: errore Riuso di una variabile per scopi diversi
Riusare la stessa variabile per tre scopi diversi non aiuta il compilatore, e confonde chi legge. Conta quanti nomi sono vivi insieme, e il compilatore separa da solo le vite diverse di uno stesso nome.
:::

::: errore Misura limitata alla fase iniziale
Le prime esecuzioni sono interpretate, quelle in mezzo pagano la traduzione, le ultime vanno veloci. Una misura che fa la media di tutte racconta qualcosa che non accade mai.
:::

::: errore Perdite di memoria con un raccoglitore
Un dizionario che ricorda ogni richiesta ricevuta è raggiungibile, e quindi resta, con tutto ciò che contiene. Il raccoglitore libera ciò che nessuno può raggiungere; dimenticare è compito di chi scrive il programma.
:::

## Esercizi {#esercizi}

::: esercizio Massimo di intervalli sovrapposti [base]
Cinque nomi vivono negli intervalli $a:[0,4)$, $b:[1,3)$, $c:[2,6)$, $d:[4,7)$, $e:[5,8)$. Quanti registri servono? Assegnali.
>>> soluzione
**La folla.** Fra $2$ e $3$ ci sono $a,b,c$; fra $5$ e $6$ ci sono $c,d,e$. Il massimo è $3$.
---
**L'assegnazione.** $a\to r_1$, $b\to r_2$, $c\to r_3$. A $4$ sono liberi $r_1$ e $r_2$: $d\to r_1$, ed $e\to r_2$.
:::

::: esercizio Soglia fra interpretazione e traduzione [base]
Interpretare costa $30$, eseguire il codice tradotto $5$, tradurre $1000$. (a) Trova il pareggio. (b) Una funzione viene chiamata $25$ volte: che cosa conviene? (c) E $400$ volte? Quanto si risparmia?
>>> soluzione
**(a)** $1000/(30-5)=40$ esecuzioni. **(b)** Interpretare: $750$ contro $1000+125$.
---
**(c)** Tradurre: $1000+2000=3000$ contro $12\,000$. Si risparmiano $9000$, tre quarti.
:::

::: esercizio Interferenze a ciclo e numero di registri [medio]
Il grafo delle interferenze è un ciclo di quattro nodi, $a\,b\,c\,d$, e ci sono $k=2$ registri. (a) La regola «metti da parte chi ha meno di $k$ vicini» si può applicare? (b) Se si mette da parte $a$ sperando, che cosa succede agli altri? (c) Al ritorno $a$ trova un colore? E se il ciclo avesse cinque nodi?
>>> soluzione
**(a)** No: tutti hanno due vicini, e $2$ non è minore di $2$.
---
**(b)** Tolto $a$, resta la catena $b\,c\,d$: gli estremi hanno un vicino e si mettono da parte senza problemi, poi l'ultimo.
---
**(c)** $b$ e $d$ hanno lo stesso colore, diverso da $c$: per $a$ ne resta uno, e la speranza era giusta. Con cinque nodi il ciclo è dispari, due colori sono insufficienti, e qualcuno va in memoria.
:::

::: esercizio Oggetti raggiungibili [medio]
Dai nomi vivi si raggiunge l'oggetto A. A porta a B e C, C porta ad A, D porta a B, E porta a F e F porta a E. (a) Che cosa libera il raccoglitore? (b) Un metodo diverso conta, per ogni oggetto, quanti riferimenti gli arrivano, e lo libera quando sono zero. Quali oggetti libera? (c) Che cosa gli sfugge, e perché?
>>> soluzione
**(a)** Si visitano A, B, C. Si liberano D, E, F.
---
**(b)** D è senza riferimenti in arrivo: si libera, e il conto di B scende da due a uno.
---
**(c)** E e F si tengono a vicenda: ciascuno ha un riferimento in arrivo, dall'altro. Il conto guarda soltanto i vicini, e per accorgersi di un giro staccato bisogna partire dai nomi vivi. Python usa tutti e due i metodi.
:::

::: esercizio Intervalli circolari e registri [avanzato]
Un ciclo ha tre punti, $1,2,3$, e dopo il $3$ si torna all'$1$. Il nome $a$ è vivo nel passaggio da $1$ a $2$ e in quello da $2$ a $3$; $b$ da $2$ a $3$ e da $3$ a $1$; $c$ da $3$ a $1$ e da $1$ a $2$. (a) Quanti sono vivi in ogni passaggio? (b) Quanti registri servono, se ogni nome deve restare sempre nello stesso? (c) Perché la dimostrazione degli intervalli qui cade? (d) Con una copia in più, `mov`, bastano due registri?
>>> soluzione
**(a)** Da $1$ a $2$: $a,c$. Da $2$ a $3$: $a,b$. Da $3$ a $1$: $b,c$. Sempre due.
---
**(b)** Ogni coppia si incontra in qualche passaggio: il grafo è un triangolo, e servono tre colori. La notte più affollata diceva due.
---
**(c)** Lì si partiva dall'alto, dove niente era vivo. Su un cerchio manca un punto da cui cominciare: chi si assegna per primo può trovarsi vicino a chi si assegna per ultimo.
---
**(d)** Sì. Con due registri: $a\to r_1$, $c\to r_2$ nel primo passaggio; poi $c$ finisce e $b\to r_2$; poi $a$ finisce e $c\to r_1$. Tornando al punto $1$, $c$ è in $r_1$ e dovrebbe stare in $r_2$: $b$ è appena finito, e una copia da $r_1$ a $r_2$ rimette le cose a posto. $\square$
:::

## Hai capito? {#domande}

::: domanda Condivisione di un registro
Quando due nomi possono stare nello stesso registro?
( ) Quando compaiono in righe diverse. | Un nome può servire anche in righe in cui non compare.
(x) Quando in nessun punto servono tutti e due. | Uno parte prima che l'altro arrivi.
( ) Quando hanno sempre lo stesso valore. | Basta molto meno, e in quel caso uno dei due è superfluo.
:::

::: domanda Ritardo della traduzione
Un traduttore al volo aspetta che una funzione sia stata eseguita molte volte. Perché non la traduce subito?
( ) Perché il processore deve scaldarsi. | È una metafora, e riguarda i conteggi.
(x) Perché tradurre costa, e molte funzioni girano una volta sola. | Sotto il pareggio si perderebbe tempo.
( ) Perché all'inizio la funzione potrebbe essere sbagliata. | La correttezza resta fuori dalla scelta.
:::

::: domanda Raggiungibilità e utilizzo futuro
Un oggetto è raggiungibile da un nome vivo, e il programma non lo userà mai più. Che cosa fa il raccoglitore?
(x) Lo tiene. | Guarda se si può raggiungere, che è una domanda con risposta.
( ) Ferma il programma con un avviso. | Tenere troppo è lecito, e costa soltanto spazio.
( ) Lo libera, perché è inutile. | Per saperlo dovrebbe prevedere il futuro del programma.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Due nomi vivi insieme vogliono registri diversi: assegnare è colorare un grafo.
- In un tratto senza salti bastano tanti registri quanti sono i nomi vivi nel punto più affollato.
- Tradurre conviene oltre $C/(i-m)$ esecuzioni: per questo si traducono i punti caldi.
- Il raccoglitore tiene ciò che si può raggiungere dai nomi vivi e libera il resto.
:::

**Prima di questa lezione**: [Ottimizzazione del codice](unit:compilatori-3), [Visite, alberi di copertura, colorazioni](unit:grafi-e-alberi-3).

**Dopo questa lezione**: [Progettazione dei test e copertura](unit:test-versioni-e-progettazione-1).

**Per approfondire**: G. J. Chaitin e altri, *Register Allocation via Coloring*, 1981; K. Thompson, *Reflections on Trusting Trust*, 1984.
