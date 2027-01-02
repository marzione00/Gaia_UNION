---
unit: p-np-e-np-completezza-3
titolo: Teorema di Cook e Levin
sottotitolo: Un disegno di triangoli che pensa come una formula, e il primo problema a cui si riducono tutti gli altri
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Soddisfacibilità con tre letterali
Si organizza una festa. Ogni invitato esprime tre desideri, del tipo «ci sia la musica», «niente fuochi», «si mangi all'aperto», ed è contento se **almeno uno** è rispettato. Con quattro invitati si trova un accordo a occhio. Con duecento invitati e sessanta decisioni da prendere, si può accontentare tutti? E che cosa c'entra questa festa con un gruppo di persone senza litigi, cioè con un disegno di punti e linee?
:::

Nella [lezione precedente](unit:p-np-e-np-completezza-2) una sola riduzione bastava, partendo da un problema già NP-completo. Qui vediamo la riduzione più famosa e poi il punto di partenza di tutta la catena.

## L'idea in parole {#idea}

::: idea Un testimone per invitato
Per dimostrare che tutti sono contenti basta indicare, per **ogni** invitato, **un** desiderio rispettato: un testimone a testa. I testimoni devono andare d'accordo fra loro, perché la musica o c'è o manca. Allora si disegna un triangolo per ogni invitato, con i tre desideri ai vertici, e si tira una linea fra ogni desiderio e il suo contrario. Scegliere un vertice per triangolo senza toccare due capi di una stessa linea **è** organizzare la festa.
:::

L'analogia ha due limiti.

- Una festa vera ammette mezze misure, come la musica a volume basso. Una variabile logica ha due valori.
- Chi organizza conosce gli invitati e può barattare. La riduzione traduce **ogni** formula, anche le più contorte, senza capirne il senso.

## L'esperimento guidato {#esperimento}

::: previsione Formula insoddisfacibile di quattro clausole
Le quattro richieste sono $x\lor y$, $x\lor\neg y$, $\neg x\lor y$, $\neg x\lor\neg y$. Nel disegno ci sono quattro gruppi da due nodi. Quanti nodi si riescono a scegliere senza due collegati?
( ) Due.
(x) Tre.
( ) Quattro.
( ) Dipende da dove si comincia.
>>> esito
Con $x$ e $y$ vere si accontentano le prime tre, e si scelgono tre nodi. Il quarto manca sempre: qualunque coppia di valori viola esattamente una delle quattro richieste. Il disegno lo mostra senza parlare di logica: nessun insieme di quattro nodi è senza archi.
:::

::: laboratorio certificati
{"vista":"riduzione","scelte":[{"nome":"tre clausole","clausole":[["x","y","z"],["!x","!y","z"],["!x","y","!z"]]},{"nome":"quattro clausole","clausole":[["x","y","!z"],["!x","!y","z"],["x","!y","!z"],["!x","y","z"]]},{"nome":"una festa impossibile","clausole":[["x","y"],["x","!y"],["!x","y"],["!x","!y"]]}],"scelti":[]}
---
Scegli un nodo per gruppo e leggi i valori che la scelta impone. Nel terzo caso, che cosa ti blocca ogni volta?
:::

## Il formalismo {#formalismo}

Dalla [logica](unit:logica-4) riprendiamo i **letterali**, le **clausole** e la forma normale congiuntiva. Una formula è un «e» di clausole, ogni clausola è un «oppure» di letterali, e il problema **SAT** chiede se esistono valori che la rendono vera.

::: definizione Problema 3-SAT
È il problema SAT limitato alle formule in cui ogni clausola ha al più **tre** letterali.
:::

::: legge Teorema di Cook e Levin
SAT è NP-completo, e lo è anche 3-SAT.
:::

::: legge Riduzione da 3-SAT a insieme indipendente
Alla formula $\varphi$ con $m$ clausole si associa il grafo $G_\varphi$ con un nodo per ogni letterale di ogni clausola, un arco fra i nodi di una stessa clausola e un arco fra ogni letterale e il suo contrario. Allora

$$\varphi\text{ si soddisfa}\iff G_\varphi\text{ ha un insieme indipendente di }m\text{ nodi}.$$
:::

::: lettura Un calcolo scritto come formula
{"w":440,"h":206,"items":[{"t":"text","p":[34,37],"s":"t = 0","c":"muted","size":14},{"t":"poly","pts":[[74,14],[110,14],[110,50],[74,50]],"close":true,"c":"force","w":1.8,"parte":"i"},{"t":"text","p":[92.0,37.25],"s":"A1","c":"force","size":15,"parte":"i"},{"t":"poly","pts":[[110,14],[146,14],[146,50],[110,50]],"close":true,"c":"force","w":1.8,"parte":"i"},{"t":"text","p":[128.0,37.25],"s":"0","c":"force","size":15,"parte":"i"},{"t":"poly","pts":[[146,14],[182,14],[182,50],[146,50]],"close":true,"c":"force","w":1.8,"parte":"i"},{"t":"text","p":[164.0,37.25],"s":"1","c":"force","size":15,"parte":"i"},{"t":"poly","pts":[[182,14],[218,14],[218,50],[182,50]],"close":true,"c":"force","w":1.8,"parte":"i"},{"t":"text","p":[200.0,37.25],"s":"_","c":"force","size":15,"parte":"i"},{"t":"text","p":[34,73],"s":"t = 1","c":"muted","size":14},{"t":"poly","pts":[[74,50],[110,50],[110,86],[74,86]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[92.0,73.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[110,50],[146,50],[146,86],[110,86]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[128.0,73.25],"s":"A0","c":"ax","size":15},{"t":"poly","pts":[[146,50],[182,50],[182,86],[146,86]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[164.0,73.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[182,50],[218,50],[218,86],[182,86]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[200.0,73.25],"s":"_","c":"ax","size":15},{"t":"text","p":[34,109],"s":"t = 2","c":"muted","size":14},{"t":"poly","pts":[[74,86],[110,86],[110,122],[74,122]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[92.0,109.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[110,86],[146,86],[146,122],[110,122]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[128.0,109.25],"s":"0","c":"ax","size":15},{"t":"poly","pts":[[146,86],[182,86],[182,122],[146,122]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[164.0,109.25],"s":"A1","c":"ax","size":15},{"t":"poly","pts":[[182,86],[218,86],[218,122],[182,122]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[200.0,109.25],"s":"_","c":"ax","size":15},{"t":"text","p":[34,145],"s":"t = 3","c":"muted","size":14},{"t":"poly","pts":[[74,122],[110,122],[110,158],[74,158]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[92.0,145.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[110,122],[146,122],[146,158],[110,158]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[128.0,145.25],"s":"0","c":"ax","size":15},{"t":"poly","pts":[[146,122],[182,122],[182,158],[146,158]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[164.0,145.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[182,122],[218,122],[218,158],[182,158]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[200.0,145.25],"s":"A_","c":"ax","size":15},{"t":"text","p":[34,181],"s":"t = 4","c":"muted","size":14},{"t":"poly","pts":[[74,158],[110,158],[110,194],[74,194]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[92.0,181.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[110,158],[146,158],[146,194],[110,194]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[128.0,181.25],"s":"0","c":"ax","size":15},{"t":"poly","pts":[[146,158],[182,158],[182,194],[146,194]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[164.0,181.25],"s":"1","c":"ax","size":15},{"t":"poly","pts":[[182,158],[218,158],[218,194],[182,194]],"close":true,"c":"ax","w":1.8},{"t":"text","p":[200.0,181.25],"s":"sì","c":"ax","size":15},{"t":"poly","pts":[[74,50],[182,50],[182,122],[74,122]],"close":true,"c":"force2","w":3.4,"parte":"f"},{"t":"poly","pts":[[182,158],[218,158],[218,194],[182,194]],"close":true,"c":"force3","w":3.4,"parte":"s"},{"t":"text","p":[236,38],"s":"l'ingresso e il certificato","c":"force","size":14,"a":"start","parte":"i"},{"t":"text","p":[236,82],"s":"una finestra 2 × 3:","c":"force2","size":14,"a":"start","parte":"f"},{"t":"text","p":[236,102],"s":"un passo permesso","c":"force2","size":14,"a":"start","parte":"f"},{"t":"text","p":[236,182],"s":"lo stato che accetta","c":"force3","size":14,"a":"start","parte":"s"}]}
---
$$\varphi=\parte{i}{\varphi_{\text{inizio}}}\land\parte{f}{\varphi_{\text{finestre}}}\land\parte{s}{\varphi_{\text{sì}}}\land\varphi_{\text{caselle}}$$

[i] $\varphi_{\text{inizio}}$ : la prima riga contiene l'ingresso e un certificato libero
[f] $\varphi_{\text{finestre}}$ : ogni finestra di due righe e tre colonne è permessa dalle regole della macchina
[s] $\varphi_{\text{sì}}$ : da qualche parte compare lo stato che accetta
:::

È l'idea del teorema: la storia di un calcolo è una **tabella**, e le regole di una [macchina di Turing](unit:macchine-di-turing-1) sono locali. Per sapere se la tabella è onesta basta guardarla a pezzetti, e ogni pezzetto è una piccola formula.

::: approfondimento Scoperta indipendente di Cook e Levin
Stephen Cook presentò il teorema a un convegno nel maggio $1971$, a Shaker Heights, in Ohio. Leonid Levin ci arrivò a Mosca in quegli stessi anni e pubblicò due pagine nel $1973$, con sei problemi al posto di uno; in Occidente se ne seppe con molto ritardo. L'anno dopo l'articolo di Cook, Karp mostrò quanto fosse contagioso. Oggi il teorema si usa ogni giorno **nel verso opposto** a quello per cui era nato: invece di dire «questo problema è difficile come SAT», si traduce il proprio problema in SAT e lo si affida a un programma specializzato. È l'argomento della [prossima lezione](unit:p-np-e-np-completezza-4).
:::

## Le dimostrazioni {#dimostrazione}

**Dalla formula al grafo.** Supponi che certi valori rendano vera $\varphi$. In ogni clausola c'è almeno un letterale vero: se ne sceglie uno. Sono $m$ nodi, uno per gruppo, quindi senza archi interni ai gruppi. Due letterali contrari non sono mai veri insieme, quindi mancano anche gli archi fra gruppi.

**Dal grafo alla formula.** Supponi che ci siano $m$ nodi indipendenti. Ogni gruppo ne contiene al più uno, perché i suoi nodi sono tutti collegati, e i gruppi sono $m$: ne contiene **esattamente** uno. Rendi veri quei letterali. È possibile, perché fra loro mancano due contrari. Le variabili rimaste libere prendono un valore qualunque. Ogni clausola ha un letterale vero. $\square$

**SAT è NP-completo, l'idea.** Sia $V$ il verificatore di un problema di NP, che impiega al più $p(n)$ passi. In $p(n)$ passi la testina visita al più $p(n)$ caselle per parte: la storia sta in una tabella con circa $2\,p(n)^2$ caselle. Per ogni casella e ogni simbolo possibile (il contenuto, oppure lo stato con il contenuto) c'è una variabile: «al tempo $t$ la casella $c$ contiene $s$». Si scrivono quattro gruppi di clausole.

- **Caselle**: ognuna contiene un simbolo, e uno solo.
- **Inizio**: la prima riga ha l'ingresso $x$; le caselle del certificato restano libere.
- **Finestre**: ogni blocco di $2\times3$ caselle è fra quelli compatibili con la tabella di $V$. I blocchi possibili sono un numero fisso, che dipende da $V$ e resta lo stesso per ogni $x$.
- **Sì**: in una delle caselle compare lo stato che accetta.

La formula si scrive in tempo polinomiale. Se si soddisfa, le caselle libere contengono un certificato accettato, e il resto della tabella è il calcolo che lo accetta. Se un certificato esiste, il calcolo di $V$ fornisce i valori. Quindi il problema di partenza si riduce a SAT. $\square$

**Da SAT a 3-SAT.** Una clausola lunga $a_1\lor a_2\lor\dots\lor a_k$ si spezza con variabili nuove:

$$\begin{gathered}(a_1\lor a_2\lor u_1)\land(\neg u_1\lor a_3\lor u_2)\\{}\land(\neg u_2\lor a_4\lor u_3)\land\dots\\{}\land(\neg u_{k-3}\lor a_{k-1}\lor a_k).\end{gathered}$$

Se un $a_i$ è vero, si rendono vere le $u$ prima di lui e false quelle dopo. Se tutti gli $a_i$ sono falsi, la prima clausola impone $u_1$, la seconda $u_2$, e così via fino all'ultima, che resta falsa. $\square$

## Esempi svolti {#esempi}

::: esempio Riduzione di una formula assegnata
$\varphi=(x\lor y\lor z)\land(\neg x\lor\neg y\lor z)$.

**I nodi.** Sei: $x_1,y_1,z_1$ e $\bar x_2,\bar y_2,z_2$.

**Gli archi.** Tre per triangolo, più $x_1\bar x_2$ e $y_1\bar y_2$: otto. Fra $z_1$ e $z_2$ manca l'arco, perché lo stesso letterale può testimoniare due volte.

**Una scelta.** $\{z_1,z_2\}$ dà $z$ vera, e $x$, $y$ libere. $\{x_1,\bar y_2\}$ dà $x$ vera, $y$ falsa.
:::

Il programma prende formule a caso, le trasforma in grafi e chiede al metodo della lezione precedente il più grande insieme indipendente. Accanto prova tutti i valori delle variabili.

```python Una formula risolta da un grafo
import random
from itertools import combinations, product

def grafo(formula):
    nodi = [(k, s) for k, clausola in enumerate(formula) for s in clausola]
    A = [set() for _ in nodi]
    for a, b in combinations(range(len(nodi)), 2):
        if nodi[a][0] == nodi[b][0] or nodi[a][1] == -nodi[b][1]:
            A[a].add(b)
            A[b].add(a)
    return A

def indipendente(A):
    def cerca(liberi):
        scelto = max(liberi, key=lambda v: len(A[v] & liberi), default=None)
        if scelto is None or not A[scelto] & liberi:
            return len(liberi)
        resto = liberi - {scelto}
        return max(cerca(resto), 1 + cerca(resto - A[scelto]))
    return cerca(set(range(len(A))))

def si_soddisfa(formula, n):
    return any(all(any(v[abs(s) - 1] == (s > 0) for s in c) for c in formula)
               for v in product((False, True), repeat=n))

random.seed(1971)
n = 3
for m in (4, 8, 12, 16):
    accordi = vere = 0
    for _ in range(25):
        formula = [tuple(random.choice((v, -v)) for v in random.sample(range(1, n + 1), 3)) for _ in range(m)]
        dal_grafo = indipendente(grafo(formula)) == m
        accordi += dal_grafo == si_soddisfa(formula, n)
        vere += dal_grafo
    print(f"{m:2} clausole, {3 * m:2} nodi: {vere:2} formule vere su 25, {accordi} accordi")
>>> uscita
 4 clausole, 12 nodi: 25 formule vere su 25, 25 accordi
 8 clausole, 24 nodi: 25 formule vere su 25, 25 accordi
12 clausole, 36 nodi: 23 formule vere su 25, 25 accordi
16 clausole, 48 nodi: 16 formule vere su 25, 25 accordi
```

I due metodi vanno d'accordo ogni volta. Con poche clausole le formule si soddisfano sempre, e aggiungendone accade sempre meno spesso. Con molte variabili il passaggio diventa brusco, e lo misureremo nella prossima lezione.

## Gli errori tipici {#errori}

::: errore Archi fra letterali uguali
Due nodi con la stessa etichetta $z$ in gruppi diversi vanno lasciati **senza** arco: possono testimoniare insieme. Gli archi fra gruppi uniscono soltanto un letterale al suo contrario.
:::

::: errore Differenza fra 2-SAT e 3-SAT
Con due letterali per clausola il problema sta in P. $a\lor b$ vuol dire «se $a$ è falso allora $b$», cioè due frecce, e la formula si soddisfa quando nessuna variabile raggiunge il suo contrario e torna indietro: una visita del grafo. Il terzo letterale cambia tutto.
:::

::: errore Suddivisione di una clausola senza variabili ausiliarie
$(a\lor b\lor c\lor d)$ è diversa da $(a\lor b)\land(c\lor d)$: con $a$ vera e il resto falso la prima è vera e la seconda è falsa. Serve la variabile $u$ che porta la promessa da un pezzo all'altro.
:::

## Esercizi {#esercizi}

::: esercizio Dimensione del grafo di una formula [base]
Per $(x\lor y\lor\neg z)\land(\neg x\lor y\lor z)\land(x\lor\neg y\lor z)$ quanti nodi e quanti archi ha il grafo? Trova tre nodi indipendenti.
>>> soluzione
**I nodi.** $3\cdot3=9$.
---
**Gli archi.** Nei triangoli $9$. Fra gruppi: $x$ compare due volte positiva e una negata, quindi $2$; lo stesso per $y$ e per $z$. In tutto $9+6=15$.
---
**Tre nodi.** $x$ nella prima, $y$ nella seconda, $x$ nella terza: con $x$ e $y$ vere le clausole sono soddisfatte.
:::

::: esercizio Clausole con cinque letterali [base]
Riscrivi $(a\lor b\lor c\lor d\lor e)$ come clausole da tre letterali. Verifica il caso in cui soltanto $d$ è vera.
>>> soluzione
**Le clausole.** $(a\lor b\lor u)\land(\neg u\lor c\lor v)\land(\neg v\lor d\lor e)$.
---
**Soltanto $d$ vera.** $u$ vera soddisfa la prima, $v$ vera la seconda, $d$ la terza.
:::

::: esercizio Colorazione espressa come formula [medio]
Riduci «questo grafo si colora con tre colori?» a SAT. Quante variabili e quante clausole servono per $n$ nodi e $m$ archi?
>>> soluzione
**Le variabili.** $c_{v,k}$: il nodo $v$ ha il colore $k$. Sono $3n$.
---
**Un colore per nodo.** $(c_{v,1}\lor c_{v,2}\lor c_{v,3})$: $n$ clausole. Se un nodo ne ha due, se ne tiene uno qualunque.
---
**Vicini diversi.** Per ogni arco $vw$ e colore $k$: $(\neg c_{v,k}\lor\neg c_{w,k})$. Sono $3m$, in tutto $n+3m$ clausole.
:::

::: esercizio Programmazione intera [medio]
**Programmazione intera**: esistono numeri interi che soddisfano un sistema di disequazioni lineari? Riduci 3-SAT a questo problema.
>>> soluzione
**Le incognite.** Per ogni variabile un intero con $0\le x\le1$: $1$ vuol dire vera.
---
**Le clausole.** $\neg x$ diventa $1-x$, e ogni clausola chiede somma almeno $1$. Per esempio $x\lor\neg y\lor z$ diventa $x+(1-y)+z\ge1$.
---
**La doppia freccia.** La somma è almeno $1$ quando almeno un addendo vale $1$, cioè quando un letterale è vero. Con numeri reali al posto degli interi il sistema si risolve in fretta: è l'obbligo di essere interi a renderlo difficile.
:::

::: esercizio Dispositivo per la disgiunzione [avanzato]
Un grafo ha un triangolo di base con i colori V (vero), F (falso), N. Il pezzo «oppure» per $a$, $b$ ha tre nodi nuovi $p,q,r$ collegati fra loro, con gli archi $ap$ e $bq$. I nodi $a$, $b$ sono V o F. Dimostra che $r$ può essere colorato V quando almeno uno fra $a$ e $b$ è V, ed è costretto a F quando sono tutti e due F.
>>> soluzione
**Entrambi F.** $p$ e $q$ sono diversi da F, e diversi fra loro: occupano V e N. A $r$ resta F.
---
**Almeno uno V.** Se $a$ è V, si colora $p$ con F e $q$ con N, permesso qualunque sia $b$. A $r$ resta V.
---
**A che serve.** Mettendo in fila due pezzi si ottiene l'«oppure» di tre letterali. Collegando l'uscita a F e a N la si obbliga a essere V. Così 3-SAT si riduce alla colorazione con tre colori, che è NP-completa. $\square$
:::

## Hai capito? {#domande}

::: domanda Funzione dei triangoli nella riduzione
A che cosa serve l'arco fra due letterali della stessa clausola?
( ) A impedire che siano veri entrambi. | Possono esserlo; il grafo ne sceglie uno come testimone.
( ) A ricordare l'ordine dei letterali. | L'ordine è indifferente.
(x) A fare in modo che ogni clausola dia al più un nodo. | Così $m$ nodi obbligano a coprire tutte le clausole.
:::

::: domanda Certificato nella tabella di Cook e Levin
Nella dimostrazione di Cook e Levin, dove si nasconde la ricerca del certificato?
( ) Nel numero di passi $p(n)$. | È una misura fissata prima.
( ) Nelle finestre $2\times3$. | Quelle controllano che ogni passo segua le regole.
(x) Nelle caselle della prima riga lasciate libere. | Soddisfare la formula vuol dire riempirle bene.
:::

::: domanda Riduzione verso SAT
Un collega riduce il suo problema di orari a SAT in tempo polinomiale. Che cosa ha dimostrato?
(x) Che gli orari si possono affidare a un programma per SAT. | È l'uso pratico più comune.
( ) Che SAT è facile. | Dagli orari su SAT non si impara nulla.
( ) Che il problema degli orari è NP-arduo. | La freccia va nel verso sbagliato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- 3-SAT chiede se si possono accontentare tutte le clausole, ognuna con uno dei suoi tre letterali.
- Un gruppo di nodi per clausola e un arco fra ogni letterale e il suo contrario trasformano la formula in un grafo.
- Ogni calcolo polinomiale si scrive come una tabella, e la tabella come una formula: per questo SAT è il primo problema NP-completo.
- Con due letterali per clausola il problema è facile, con tre è difficile quanto tutto NP.
:::

**Prima di questa lezione**: [Riduzioni polinomiali](unit:p-np-e-np-completezza-2), [Circuiti, vincoli e soddisfacibilità](unit:logica-4), [Definizione di macchina di Turing](unit:macchine-di-turing-1).

**Dopo questa lezione**: [Strategie per problemi intrattabili](unit:p-np-e-np-completezza-4).

**Per approfondire**: S. A. Cook, *The Complexity of Theorem-Proving Procedures*, 1971; L. A. Levin, *Universal Search Problems*, 1973.
