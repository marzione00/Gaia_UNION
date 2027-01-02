---
unit: progettazione-di-algoritmi-1
titolo: Algoritmi golosi
sottotitolo: Quando prendere subito l'occasione migliore porta all'ottimo, e come dimostrarlo
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Selezione di attività compatibili
Una sala prove riceve venti richieste per sabato, ciascuna con un'ora di inizio e una di fine. Molte si sovrappongono. Il gestore vuole accontentare **più gruppi possibile**. Provare tutte le combinazioni significa esaminarne oltre un milione, e con quaranta richieste mille miliardi. Esiste una regola semplice, da applicare guardando una richiesta alla volta, che dia sempre il massimo?
:::

Di regole ne vengono in mente parecchie: chi comincia prima, chi dura meno, chi dà meno fastidio agli altri. Sembrano tutte ragionevoli. Una sola funziona, e il bello è capire perché.

## L'idea in parole {#idea}

::: idea Il cambiavalute senza ripensamenti
Per dare $67$ centesimi di resto prendi la moneta più grande che ci sta, $50$; poi $10$, $5$, $2$. Quattro monete, senza mai tornare indietro su una scelta. È un algoritmo **goloso**: a ogni passo prende ciò che in quel momento sembra meglio, e va avanti. È semplicissimo e veloce. Con le monete dell'euro dà sempre il numero minimo. Con altre monete, a volte, sbaglia.
:::

La domanda di ogni metodo goloso è questa: la scelta migliore **adesso** lascia aperta la strada a una soluzione migliore di tutte? A volte sì, e si dimostra. Altrimenti si trova un controesempio, spesso minuscolo.

L'analogia ha due limiti.

- Il cambiavalute conosce già tutte le monete. In altri problemi l'ordine in cui guardare le possibilità è proprio ciò che va inventato.
- Nella vita ci si accontenta di una buona scelta. Qui si chiede l'**ottimo**, e «quasi sempre» è una risposta diversa.

## L'esperimento guidato {#esperimento}

::: previsione Scelta golosa delle monete
In un paese esistono monete da $1$, $10$ e $25$. Per dare $30$ di resto, il metodo goloso quante monete usa? E quante ne bastano?
( ) $3$, e sono il minimo.
(x) $6$, e ne bastano $3$.
( ) $6$, e sono il minimo.
( ) $4$, e ne bastano $3$.
>>> esito
Il goloso prende $25$, poi cinque monete da $1$. Tre monete da $10$ fanno meglio. La prima scelta, irreprensibile a guardarla da sola, ha rovinato il resto.
:::

::: laboratorio progetto
{"vista":"intervalli","impegni":[["A",0,9],["B",1,4],["C",3,5],["D",4,8],["E",8,11],["F",9,12]],"scelte":[{"nome":"chi finisce prima","regola":"fine"},{"nome":"chi comincia prima","regola":"inizio"},{"nome":"chi dura meno","regola":"durata"}]}
---
Quanti impegni si salvano con ciascuna regola? Quale impegno, scelto per primo, ha rovinato tutto nelle due regole che perdono?
:::

«Chi finisce prima» ne salva tre: $B$, $D$, $E$. Chi comincia prima, $A$, occupa quasi tutta la giornata. Il più breve, $C$, sta a cavallo fra due buoni impegni e li elimina entrambi. Chi **finisce** prima lascia libero tutto il tempo possibile: è l'unica cosa che conta per gli altri.

## Il formalismo {#formalismo}

::: definizione Algoritmo goloso
Un problema di ottimo chiede, fra gli insiemi di oggetti **ammissibili**, quello con valore massimo o costo minimo. Un algoritmo **goloso** ordina gli oggetti secondo un criterio, li esamina una volta sola, e tiene ciascuno se l'insieme resta ammissibile. Una scelta fatta è definitiva.
:::

Due impegni sono compatibili se uno finisce prima che l'altro cominci, o proprio in quel momento. L'algoritmo ordina per fine e tiene l'impegno se comincia dopo la fine dell'ultimo tenuto: $n\log_2n$ per ordinare, poi una passata.

::: lettura Lo scambio
{"w":400,"h":266,"items":[{"t":"text","p":[16,30],"s":"un ottimo","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[66,42],[158,42],[158,72],[66,72]],"close":true,"c":"force2","w":2.2,"parte":"o"},{"t":"text","p":[112.0,63],"s":"o₁","c":"force2","size":16,"parte":"o"},{"t":"poly","pts":[[176,42],[256,42],[256,72],[176,72]],"close":true,"c":"force3","w":2.2,"parte":"r"},{"t":"text","p":[216.0,63],"s":"o₂","c":"force3","size":16,"parte":"r"},{"t":"poly","pts":[[276,42],[372,42],[372,72],[276,72]],"close":true,"c":"force3","w":2.2,"parte":"r"},{"t":"text","p":[324.0,63],"s":"o₃","c":"force3","size":16,"parte":"r"},{"t":"text","p":[16,104],"s":"il goloso","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[44,116],[118,116],[118,146],[44,146]],"close":true,"c":"force","w":2.2,"parte":"g"},{"t":"text","p":[81.0,137],"s":"g₁","c":"force","size":16,"parte":"g"},{"t":"line","p":[118,148,118,164],"c":"force","w":1.6,"dash":true,"parte":"g"},{"t":"line","p":[158,74,158,190],"c":"force2","w":1.6,"dash":true,"parte":"o"},{"t":"text","p":[16,180],"s":"dopo lo scambio","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[44,192],[118,192],[118,222],[44,222]],"close":true,"c":"force","w":2.2,"parte":"g"},{"t":"text","p":[81.0,213],"s":"g₁","c":"force","size":16,"parte":"g"},{"t":"poly","pts":[[176,192],[256,192],[256,222],[176,222]],"close":true,"c":"force3","w":2.2,"parte":"r"},{"t":"text","p":[216.0,213],"s":"o₂","c":"force3","size":16,"parte":"r"},{"t":"poly","pts":[[276,192],[372,192],[372,222],[276,222]],"close":true,"c":"force3","w":2.2,"parte":"r"},{"t":"text","p":[324.0,213],"s":"o₃","c":"force3","size":16,"parte":"r"},{"t":"arrow","p":[24,240,384,240],"c":"muted","w":1.8},{"t":"text","p":[384,258],"s":"tempo","c":"muted","size":13,"a":"end"}]}
---
$$\parte{o}{\{o_1,o_2,\dots,o_k\}}\;\longrightarrow\;\{\parte{g}{g_1},\parte{r}{o_2,\dots,o_k}\}$$

[o] $o_1$ : il primo impegno di una soluzione ottima qualunque
[g] $g_1$ : quello scelto dal goloso: finisce prima di tutti, quindi non dopo $o_1$
[r] $o_2,\dots$ : cominciano dopo la fine di $o_1$, quindi anche dopo quella di $g_1$: lo scambio è permesso, e il numero resta $k$
:::

::: legge Ottimalità della regola golosa
Scegliendo ogni volta, fra gli impegni compatibili con quelli già presi, quello che finisce prima, si ottiene il massimo numero di impegni.
:::

La tecnica dello **scambio** è il modo standard di dimostrare un goloso. Si prende una soluzione ottima, la si modifica perché contenga la prima scelta golosa, si controlla che resti ammissibile e buona uguale. Il resto è lo stesso problema, più piccolo.

**Per smentire un goloso** basta un caso. Conviene cercarlo piccolo, con due o tre oggetti in cui la scelta attraente ne blocca due decenti.

::: approfondimento Matroidi
Nel $1935$ Hassler Whitney notò che le colonne indipendenti di una matrice e gli insiemi di lati senza cicli di un grafo obbediscono alle stesse regole, in particolare a una: se un insieme indipendente è più piccolo di un altro, si può sempre allungarlo prendendo qualcosa dall'altro. Chiamò **matroide** qualunque famiglia con questa proprietà. Molti anni dopo Richard Rado e Jack Edmonds scoprirono che è proprio la proprietà che rende giusto il metodo goloso: su un matroide, prendere ogni volta l'oggetto di maggior peso che resta ammissibile dà l'ottimo **per qualunque scelta dei pesi**, e se la proprietà manca esistono pesi che lo ingannano. È la ragione comune dietro l'albero di costo minimo di un grafo e la base più pesante di uno spazio. Gli impegni in una sala restano fuori da questa teoria, e si salvano con uno scambio fatto su misura.
:::

## Le dimostrazioni {#dimostrazione}

**La prima scelta.** Sia $g_1$ l'impegno che finisce prima di tutti, e $O=\{o_1,\dots,o_k\}$ una soluzione ottima in ordine di tempo. La fine di $g_1$ è minore o uguale a quella di $o_1$. Ogni $o_j$ con $j\ge2$ comincia dopo la fine di $o_1$, quindi dopo quella di $g_1$. L'insieme $\{g_1,o_2,\dots,o_k\}$ è ammissibile e ha $k$ elementi: è ottimo anche lui.

**Il resto.** Tolti $g_1$ e tutti quelli che gli si sovrappongono, resta un problema uguale con meno impegni, e $o_2,\dots,o_k$ ne è una soluzione. Per induzione il goloso ne trova una con almeno $k-1$ elementi. In tutto almeno $k$. $\square$

## Esempi svolti {#esempi}

::: esempio Numero minimo di sale
Ora tutte le richieste vanno accettate, e si vuole il minor numero di sale. Impegni: $1$–$4$, $2$–$5$, $3$–$7$, $4$–$6$, $6$–$9$.

**Il pavimento.** Alle $3{,}5$ ne sono in corso tre: servono almeno $3$ sale.

**Il goloso.** In ordine di **inizio**, ogni impegno va in una sala libera, se c'è. $1$–$4$ in I, $2$–$5$ in II, $3$–$7$ in III, $4$–$6$ in I, $6$–$9$ in I. Tre sale.

**Perché è ottimo.** Si apre la sala $s$ soltanto quando le altre $s-1$ sono occupate, cioè quando $s$ impegni sono in corso insieme. Qui la dimostrazione è un **limite dal basso** raggiunto.
:::

::: esempio Lavori con scadenza
Un artigiano ha lavori lunghi $3,2,1$ giorni con scadenze ai giorni $6,3,4$. Uno alla volta. Vuole che il ritardo più grande sia il minore possibile.

**La regola.** Prima chi scade prima: $2$ giorni (scade a $3$), $1$ (a $4$), $3$ (a $6$). Fini: $2,3,6$. Nessun ritardo.

**Un'altra regola.** Prima i lavori lunghi: fini $3,5,6$ per scadenze $6,3,4$. Il secondo ritarda di $2$, il terzo di $2$.

**Lo scambio.** Se due lavori vicini sono in ordine inverso di scadenza, scambiarli non peggiora il ritardo massimo. Quello con scadenza lontana prende il posto di fine dell'altro, e aveva più margine.
:::

Il programma mette alla prova le tre regole su migliaia di giornate a caso, confrontandole con l'ottimo vero. Poi cerca quali sistemi di monete ingannano il cambiavalute.

```python Tre regole e tre borse di monete
import random
from itertools import combinations

def goloso(impegni, chiave):
    scelti = []
    for a, b in sorted(impegni, key=chiave):
        if all(b <= c or d <= a for c, d in scelti):
            scelti.append((a, b))
    return len(scelti)

def ottimo(impegni):
    for k in range(len(impegni), 0, -1):
        for g in combinations(sorted(impegni), k):
            if all(x[1] <= y[0] for x, y in zip(g, g[1:])):
                return k

regole = {"fine": lambda t: t[1], "inizio": lambda t: t[0], "durata": lambda t: t[1] - t[0]}
random.seed(1935)
giuste = dict.fromkeys(regole, 0)
for _ in range(2000):
    giornata = [(a, a + random.randint(1, 8)) for a in random.choices(range(20), k=8)]
    meglio = ottimo(giornata)
    for nome, r in regole.items():
        giuste[nome] += goloso(giornata, r) == meglio
print(giuste)

for monete in ((1, 2, 5, 10, 20, 50), (1, 10, 25), (1, 7, 10)):
    minimo, errori = [0], []
    for r in range(1, 201):
        minimo.append(1 + min(minimo[r - m] for m in monete if m <= r))
        quante, resto = 0, r
        for m in reversed(monete):
            quante, resto = quante + resto // m, resto % m
        if quante > minimo[r]:
            errori.append(r)
    print(monete, len(errori), errori[:4])
>>> uscita
{'fine': 2000, 'inizio': 1327, 'durata': 1909}
(1, 2, 5, 10, 20, 50) 0 []
(1, 10, 25) 70 [30, 31, 32, 33]
(1, 7, 10) 57 [14, 15, 16, 24]
```

La regola della durata indovina quasi sempre, e «quasi sempre» è proprio il pericolo: su dieci prove a caso sembrerebbe giusta.

## Gli errori tipici {#errori}

::: errore Correttezza dedotta da esempi
Un goloso sbagliato di solito va bene nei casi facili. Serve una dimostrazione, oppure la caccia sistematica al controesempio confrontandolo con la forza bruta su casi piccoli.
:::

::: errore Regola invariata per un problema pesato
Se ogni impegno porta un guadagno diverso e si vuole il massimo incasso, «chi finisce prima» smette di funzionare: può preferire due prove da dieci euro a un concerto da mille. Servono i metodi della prossima lezione.
:::

::: errore Parità non specificate
A volte l'ordine fra uguali è indifferente, a volte decide. Nella dimostrazione si controlla: qui due impegni con la stessa fine sono intercambiabili.
:::

## Esercizi {#esercizi}

::: esercizio Massimo numero di impegni in una giornata [base]
Impegni: $A$ $9$–$11$, $B$ $10$–$12$, $C$ $11$–$13$, $D$ $12$–$15$, $E$ $13$–$14$, $F$ $14$–$16$. Applica la regola della fine.
>>> soluzione
**L'ordine.** $A$ (11), $B$ (12), $C$ (13), $E$ (14), $D$ (15), $F$ (16).
---
**Le scelte.** $A$; $B$ si sovrappone; $C$; $E$; $D$ si sovrappone; $F$. Quattro impegni, dalle $9$ alle $16$ senza buchi.
:::

::: esercizio Sistema di monete non canonico [base]
Con monete da $1$, $7$, $10$ quante ne usa il goloso per $14$? Qual è il minimo? Trova un altro importo sotto $30$ in cui sbaglia.
>>> soluzione
**Il goloso.** $10+1+1+1+1$: cinque.
---
**Il minimo.** $7+7$: due. Un altro caso è $15=7+7+1$, tre invece di sei; anche $16$, $24$, $25$, $26$.
:::

::: esercizio Ordine di servizio e attesa totale [medio]
Quattro clienti richiedono $8,3,10,1$ minuti a un solo sportello. In che ordine conviene servirli perché l'attesa totale, dall'arrivo alla fine del proprio servizio, sia minima? Quanto vale? E nell'ordine dato? Dimostra la regola con uno scambio.
>>> soluzione
**La regola.** Prima i più brevi: $1,3,8,10$. Fini $1,4,12,22$: totale $39$.
---
**L'ordine dato.** Fini $8,11,21,22$: totale $62$.
---
**Lo scambio.** Se due clienti vicini hanno tempi $x>y$ in quest'ordine, scambiandoli il primo finisce $y$ minuti più tardi e il secondo $x$ minuti prima, e gli altri restano com'erano. Il totale cala di $x-y>0$. Un ordine diverso dal crescente ha sempre una coppia così. $\square$
:::

::: esercizio Zaino frazionario [medio]
Uno zaino porta $10$ kg. Ci sono sacchi di sabbia: oro $4$ kg per $400$, argento $6$ kg per $300$, rame $5$ kg per $200$ euro. Si può prendere anche una **parte** di un sacco. Qual è la scelta migliore? E con oggetti interi da $6$ kg per $300$ e due da $5$ kg per $200$?
>>> soluzione
**Al chilo.** Oro $100$, argento $50$, rame $40$. Si prende tutto l'oro, poi l'argento finché ci sta: $4+6=10$ kg, $700$ euro.
---
**Perché è ottimo.** Sostituire un grammo di materiale con uno che vale meno al grammo abbassa sempre il totale.
---
**Con oggetti interi.** Il goloso al chilo prende quello da $6$ kg, $300$ euro, e poi è fermo. I due da $5$ kg ne danno $400$. Quando si può soltanto prendere o lasciare, serve altro.
:::

::: esercizio Ottimalità del sistema dell'euro [avanzato]
Dimostra che con monete da $1$, $2$, $5$, $10$ il metodo goloso usa sempre il minimo numero di monete. Suggerimento: quante monete da $1$, $2$, $5$ può contenere un pagamento **ottimo**?
>>> soluzione
**I limiti.** In un pagamento ottimo c'è al più una moneta da $1$, perché due si cambiano con un $2$. Al più due da $2$: tre fanno $6=5+1$, una in meno. Due da $2$ e una da $1$ insieme fanno $5$: vietate. Al più una da $5$.
---
**Che cosa resta sotto.** Le monete più piccole di $2$ valgono al più $1$; quelle più piccole di $5$ al più $4$; quelle più piccole di $10$ al più $5+4=9$.
---
**La conclusione.** In un ottimo la parte senza i $10$ vale meno di $10$, quindi il numero dei $10$ è $\lfloor\tfrac n{10}\rfloor$, come per il goloso. Sul resto il ragionamento si ripete con i $5$, i $2$, gli $1$: l'ottimo è uno solo, e coincide con il goloso. $\square$
:::

## Hai capito? {#domande}

::: domanda Definizione di algoritmo goloso
Quale descrizione corrisponde a un metodo goloso?
(x) Fa la scelta migliore del momento e la mantiene. | Senza ripensamenti: per questo è veloce.
( ) Divide il problema in due metà uguali. | È divide et impera.
( ) Prova tutte le possibilità e tiene la migliore. | È la forza bruta.
:::

::: domanda Significato dell'argomento dello scambio
Che cosa mostra l'argomento dello scambio?
(x) Che esiste una soluzione ottima con dentro la prima scelta golosa. | Poi si ripete sul problema rimasto.
( ) Che il goloso trova tutte le soluzioni ottime. | Ne trova una, e altre possono esistere.
( ) Che ogni soluzione è ottima. | Le due regole che perdono dicono il contrario.
:::

::: domanda Regola golosa da verificare
Qualcuno propone: «scegli l'impegno che si sovrappone a meno altri». Come lo valuti?
( ) È sbagliata, perché è lenta da calcolare. | La velocità è un'altra questione.
( ) È giusta, perché è la più prudente. | La prudenza è un'intuizione, e qui inganna.
(x) Cerco un caso piccolo in cui perde, o una dimostrazione. | Il controesempio esiste, con undici impegni.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un algoritmo goloso sceglie il meglio del momento e va avanti senza tornare indietro.
- Per il massimo numero di impegni si sceglie chi finisce prima.
- Lo si dimostra con uno scambio, o raggiungendo un limite dal basso.
- Un controesempio piccolo basta a smentirlo.
:::

**Prima di questa lezione**: [Ordinamenti elementari e inversioni](unit:ordinamento-e-ricerca-1), [Specifica e correttezza di un programma](unit:fondamenti-di-programmazione-2).

**Dopo questa lezione**: [Programmazione dinamica](unit:progettazione-di-algoritmi-2). Altri golosi: l'albero di costo minimo in [Visite, alberi di copertura, colorazioni](unit:grafi-e-alberi-3) e il codice di Huffman in [Codifica senza perdite](unit:entropia-e-informazione-3).

**Per approfondire**: J. Kleinberg e É. Tardos, *Algorithm Design*, il capitolo sugli algoritmi golosi; J. Edmonds, *Matroids and the Greedy Algorithm*, 1971.
