---
unit: test-versioni-e-progettazione-4
titolo: Coesione, accoppiamento, dipendenze
sottotitolo: Dividere un progetto perché un cambiamento resti piccolo, e misurare quanto lontano arriva
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Propagazione di una modifica
Un'azienda decide di scrivere le date con l'anno davanti. Si cambia una riga, nel modulo che le scrive sullo schermo. Il giorno dopo le fatture escono senza scadenza, le etichette dei pacchi sono in disordine e un rapporto mensile somma i giorni agli anni. I tre pezzi rotti non sapevano di dipendere da quella riga, e nessuno sapeva di loro. Si poteva **prevedere** dove sarebbe arrivato il cambiamento?
:::

## L'idea in parole {#idea}

::: idea I muri portanti
Chi ristruttura una casa vuole sapere quali muri reggono qualcosa. Una parete divisoria si abbatte in un pomeriggio; un muro portante si tocca dopo aver calcolato che cosa ci poggia sopra, fino al tetto. Un buon progettista concentra i pesi su pochi muri solidi, e lascia libero di cambiare tutto il resto. Un programma ha i suoi muri portanti: i moduli da cui dipendono molti altri. Il disegno di chi poggia su chi esiste sempre; di solito nessuno l'ha guardato.
:::

L'analogia ha due limiti.

- In una casa la gravità impedisce che il pavimento poggi sul tetto. In un programma due parti possono reggersi **a vicenda**, e nessuno se ne accorge finché si prova a smontarne una.
- Un muro si vede. Una dipendenza può essere nascosta: un formato di file, un nome di colonna, un ordine che qualcuno dà per scontato. Le date erano una dipendenza di questo genere.

## L'esperimento guidato {#esperimento}

::: previsione Dipendenza che crea un ciclo
Un negozio ha cinque moduli. `schermo` usa `ordini` e `clienti`; `ordini` usa `prezzi` e `clienti`; `clienti` e `prezzi` usano `archivio`; e `archivio`, per un dettaglio, usa `ordini`. Si cambia `prezzi`. Quanti moduli, lui compreso, possono risentirne?
( ) Due: `prezzi` e `ordini`, che lo usa.
( ) Tre: anche `schermo`, che usa `ordini`.
( ) Quattro.
(x) Cinque, tutti.
>>> esito
Da `prezzi` si risale a `ordini`, da lì a `schermo` e anche ad `archivio`, e da `archivio` a `clienti`. L'ultima freccia, quella del dettaglio, ha legato quattro moduli in un giro. Tolta lei, il cambiamento di `prezzi` si ferma a tre.
:::

::: laboratorio cantiere
{"vista":"dipendenze","scelte":[{"nome":"un giro nascosto","moduli":{"schermo":[50,4],"ordini":[14,38],"clienti":[86,38],"prezzi":[14,80],"archivio":[86,80]},"usa":{"schermo":["ordini","clienti"],"ordini":["prezzi","clienti"],"clienti":["archivio"],"prezzi":["archivio"],"archivio":["ordini"]}},{"nome":"un modulo che fa tutto","moduli":{"utili":[50,46],"date":[8,10],"posta":[92,10],"stampa":[8,82],"rete":[92,82]},"usa":{"utili":["date","rete"],"date":["utili"],"posta":["utili"],"stampa":["utili"],"rete":["utili"]}},{"nome":"a piani","moduli":{"pagine":[22,6],"rapporti":[78,6],"vendite":[22,44],"clienti":[78,44],"archivio":[50,84]},"usa":{"pagine":["vendite","clienti"],"rapporti":["vendite"],"vendite":["archivio"],"clienti":["archivio"],"archivio":[]}}]}
---
Nel primo esempio sciogli il giro togliendo una freccia sola: ce n'è più di una che va bene, quale costa meno al negozio? Guarda ogni volta quanto si propaga un cambiamento.
:::

## Il formalismo {#formalismo}

Un **modulo** è una parte con un'[interfaccia](unit:oggetti-e-funzioni-1): ciò che promette agli altri. Tutto il resto è affar suo, e può cambiare senza avvisare. Un modulo **dipende** da un altro se deve conoscerne la promessa per funzionare.

::: definizione Dipendenze e propagazione
Le dipendenze formano un grafo con una freccia da chi usa a chi è usato. Un cambiamento in $m$ può farsi sentire in tutti i moduli da cui $m$ si **raggiunge**. La **propagazione** è la quota di coppie (chi cambia, chi ne risente) sul totale $n^2$, contando ogni modulo anche con se stesso.
:::

Due parole guidano la divisione. Una parte ha **coesione** se le cose che contiene cambiano per gli stessi motivi; due parti hanno poco **accoppiamento** se ciascuna sa dell'altra il minimo indispensabile. Mettere insieme ciò che cambia insieme alza la prima e abbassa il secondo.

::: lettura Piani, oppure un giro
{"w":440,"h":224,"items":[{"t":"arrow","p":[91.3,50.7,66.7,83.3],"c":"force3","w":2.4,"parte":"p"},{"t":"arrow","p":[116.7,50.7,141.3,83.3],"c":"force3","w":2.4,"parte":"p"},{"t":"arrow","p":[66.7,116.7,91.3,149.3],"c":"force3","w":2.4,"parte":"p"},{"t":"arrow","p":[141.3,116.7,116.7,149.3],"c":"force3","w":2.4,"parte":"p"},{"t":"circle","p":[104,34,18],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[104,39.95],"s":"S","c":"force3","size":17,"parte":"p"},{"t":"circle","p":[54,100,18],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[54,105.95],"s":"O","c":"force3","size":17,"parte":"p"},{"t":"circle","p":[154,100,18],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[154,105.95],"s":"C","c":"force3","size":17,"parte":"p"},{"t":"circle","p":[104,166,18],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"p"},{"t":"text","p":[104,171.95],"s":"A","c":"force3","size":17,"parte":"p"},{"t":"arrow","p":[323.3,50.7,298.7,83.3],"c":"force4","w":2.4,"parte":"g"},{"t":"arrow","p":[348.7,50.7,373.3,83.3],"c":"force4","w":2.4,"parte":"g"},{"t":"arrow","p":[298.7,116.7,323.3,149.3],"c":"force4","w":2.4,"parte":"g"},{"t":"arrow","p":[373.3,116.7,348.7,149.3],"c":"force4","w":2.4,"parte":"g"},{"t":"arrow","p":[336,145,336,57],"c":"force4","w":3.4,"parte":"g"},{"t":"circle","p":[336,34,18],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"g"},{"t":"text","p":[336,39.95],"s":"S","c":"force4","size":17,"parte":"g"},{"t":"circle","p":[286,100,18],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"g"},{"t":"text","p":[286,105.95],"s":"O","c":"force4","size":17,"parte":"g"},{"t":"circle","p":[386,100,18],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"g"},{"t":"text","p":[386,105.95],"s":"C","c":"force4","size":17,"parte":"g"},{"t":"circle","p":[336,166,18],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"g"},{"t":"text","p":[336,171.95],"s":"A","c":"force4","size":17,"parte":"g"},{"t":"text","p":[104,212],"s":"tre piani","c":"force3","size":16,"parte":"p"},{"t":"text","p":[336,212],"s":"un giro","c":"force4","size":16,"parte":"g"}]}
---
$$\parte{p}{\text{piano}(m)=1+\max_{m\to k}\text{piano}(k)}\qquad\qquad\parte{g}{m\to\dots\to m}$$

[p] $1+\max$ : senza giri ogni modulo sta **un piano sopra** quelli che usa, e si prova dopo di loro
[g] $m\to\dots\to m$ : in un **giro** nessuno viene prima, e si capiscono, si provano e si cambiano tutti insieme
:::

::: legge Inversione di una dipendenza
Se $A$ usa $B$ e la freccia chiude un giro, si può scrivere un'interfaccia $I$ dalla parte di $A$, con ciò di cui $A$ ha bisogno: ora $A$ usa $I$, e $B$ la realizza, quindi **anche $B$ dipende da $I$**. La freccia fra $A$ e $B$ è sparita, e chi costruisce il programma consegna $B$ ad $A$.
:::

**Numeri che promettono.** Una libreria pubblica le sue versioni con tre numeri, per esempio $2.4.1$. Il terzo cresce per una correzione, il secondo per una novità che lascia valide le promesse di prima, il primo quando una promessa cambia. Chi dipende da $2.4.1$ accetta $2.4.7$ e $2.9.0$, e davanti a $3.0.0$ si ferma a leggere.

**Unire spesso.** Più a lungo due strade restano separate, più conflitti si preparano. Nell'**integrazione continua** ognuno unisce il proprio lavoro ogni giorno, una macchina costruisce tutto e ripete le [prove](unit:test-versioni-e-progettazione-1), e una versione che le rompe si ferma sulla porta.

::: approfondimento Caso left-pad
Nel marzo del $2016$ un programmatore, in lite con l'archivio pubblico delle librerie JavaScript, ritirò tutto ciò che vi aveva pubblicato. Fra le altre c'era una libreria di undici righe che aggiungeva spazi a sinistra di un testo. La usavano altre librerie, usate da altre ancora, e in poche ore migliaia di progetti nel mondo, alcuni famosissimi, smisero di potersi costruire. Quasi nessuno sapeva di dipendere da quelle undici righe. L'archivio le rimise al loro posto e cambiò le regole sul ritiro. Molto prima, nel $1968$, Melvin Conway aveva osservato un'altra forza che disegna le dipendenze: un'organizzazione produce sistemi che ricalcano il modo in cui le persone si parlano. Quattro gruppi al lavoro su un compilatore faranno un compilatore a quattro fasi.
:::

## Le dimostrazioni {#dimostrazione}

**Ci sono i piani se e solo se mancano i giri.** Se ogni modulo ha un piano più alto di quelli che usa, lungo una strada di frecce il piano scende sempre: tornare al punto di partenza è impossibile. Viceversa, supponi che i giri manchino. Partendo da un modulo e seguendo le frecce si incontrano sempre moduli nuovi, e i moduli sono finiti: prima o poi si arriva a uno che ne usa zero. Quello va al piano $0$. Lo si toglie, e il grafo rimasto è ancora senza giri: si ripete. La formula di sopra assegna a ciascuno la lunghezza della strada più lunga che scende da lui. $\square$

**Un giro grande costa quanto un pezzo solo.** Se $k$ moduli formano un giro, ciascuno raggiunge tutti gli altri: contribuiscono con $k^2$ coppie, il massimo possibile. Dal punto di vista dei cambiamenti sono **un** modulo grande, diviso in $k$ file. Dividerlo a piani, con una catena di $k$ moduli, porta le coppie a $1+2+\dots+k=k(k+1)/2$, circa la metà. $\square$

## Esempi svolti {#esempi}

::: esempio Eliminazione di un ciclo di dipendenze
Nel laboratorio `archivio` usa `ordini` perché, quando scrive un ordine, chiama una sua funzione per trasformarlo in testo.

**Prima.** Quattro moduli in un giro. Le coppie in cui un cambiamento si sente sono $21$ su $25$: l'$84$ per cento. Per provare `prezzi` bisogna costruire quasi tutto.

**La correzione.** `archivio` riceve già un testo, e chi lo chiama glielo prepara. La freccia da `archivio` a `ordini` sparisce, e nessun'altra compare.

**Dopo.** Quattro piani: `archivio`, poi `clienti` e `prezzi`, poi `ordini`, poi `schermo`. Le coppie sono $14$ su $25$, il $56$ per cento. `archivio` è il muro portante, usato da tutti e senza nessuno sotto: deve cambiare di rado, e merita le prove migliori.
:::

Il programma legge le dipendenze, dice in quale ordine provare i moduli e quanto si propaga un cambiamento, prima e dopo la correzione.

```python Chi risente di che cosa
from graphlib import CycleError, TopologicalSorter

negozio = {
    "schermo": {"ordini", "clienti"},
    "ordini": {"prezzi", "clienti"},
    "clienti": {"archivio"},
    "prezzi": {"archivio"},
    "archivio": {"ordini"},
}

def raggiunge(usa, m):
    visti, fila = {m}, [m]
    while fila:
        for k in usa[fila.pop()] - visti:
            visti.add(k)
            fila.append(k)
    return visti

def rapporto(usa):
    coppie = sum(len(raggiunge(usa, m)) for m in usa)
    print(f"propagazione {coppie}/{len(usa) ** 2} = {coppie / len(usa) ** 2:.0%}")
    ordine = TopologicalSorter({m: sorted(k) for m, k in usa.items()})
    try:
        ordine.prepare()
    except CycleError:
        giro = {m for m in usa if any(m in raggiunge(usa, k) for k in usa[m])}
        print("in un giro:", *sorted(giro))
        return
    while ordine.is_active():
        piano = sorted(ordine.get_ready())
        print("si provano:", *piano)
        ordine.done(*piano)

rapporto(negozio)
rapporto(negozio | {"archivio": set()})
>>> uscita
propagazione 21/25 = 84%
in un giro: archivio clienti ordini prezzi
propagazione 14/25 = 56%
si provano: archivio
si provano: clienti prezzi
si provano: ordini
si provano: schermo
```

Lo stesso ordine dice alla macchina che integra come lavorare: prima `archivio`, poi due moduli insieme, su due processori, e così via. È il [cammino critico](unit:concorrenza-4) di un progetto, letto dal suo grafo.

## Gli errori tipici {#errori}

::: errore Modulo privo di coesione
Raccoglie tutto ciò che era rimasto senza un posto, come date, rete, colori. Lo usano tutti, e lui a sua volta usa mezzo progetto. Ogni cambiamento passa da lì. Le sue parti vanno restituite a chi ha motivo di cambiarle.
:::

::: errore Suddivisione senza analisi delle dipendenze
Cento file che si usano a vicenda sono peggio di uno solo: la stessa quantità di cose da sapere, più il viaggio fra un file e l'altro. Una divisione è buona se si può lavorare a una parte dimenticando l'interno delle altre.
:::

::: errore Modifica incompatibile e numero di versione
Chi dipende da te aggiorna da solo da $2.4.1$ a $2.4.2$, di notte, fidandosi. Se in quella versione una funzione restituisce un risultato diverso, il guasto compare da un'altra parte e nessuno pensa a te. Una promessa cambiata vuole il primo numero.
:::

## Esercizi {#esercizi}

::: esercizio Scelta del numero di versione [base]
Una libreria è alla versione $1.6.3$. Quale sarà la prossima se: (a) si corregge un errore di arrotondamento; (b) si aggiunge una funzione; (c) si rinomina una funzione; (d) si riscrive tutto l'interno e le promesse restano?
>>> soluzione
**(a)** $1.6.4$. **(b)** $1.7.0$: gli ultimi numeri ripartono da zero.
---
**(c)** $2.0.0$: chi la chiama con il nome vecchio si rompe. **(d)** $1.6.4$, per quanto sia stato il lavoro: contano le promesse.
:::

::: esercizio Livelli e propagazione [base]
A usa B e C; B usa D; C usa D; D non usa nessuno. (a) Trova i piani. (b) Quante coppie si propagano, su $16$? (c) Che cosa cambia se D comincia a usare A?
>>> soluzione
**(a)** D al piano $0$, B e C all'$1$, A al $2$.
---
**(b)** Ciascuno raggiunge se stesso e chi usa: A ne raggiunge $4$, B e C $2$ ciascuno, D $1$. In tutto $9$, il $56$ per cento.
---
**(c)** Tutti e quattro sono in un giro: i piani spariscono e le coppie diventano $16$ su $16$.
:::

::: esercizio Applicazione dell'inversione delle dipendenze [medio]
Il modulo `ordini` chiama `posta.manda(...)` quando un ordine è pronto, e `posta` legge da `ordini` l'elenco delle righe da scrivere nel messaggio. (a) Perché c'è un giro? (b) Scioglilo in due modi. (c) Quale dei due permette di provare `ordini` senza spedire messaggi?
>>> soluzione
**(a)** `ordini` usa `posta` e `posta` usa `ordini`: nessuno dei due funziona da solo.
---
**(b)** Primo modo: `ordini` prepara il testo e lo passa, `posta` smette di sapere che cos'è un ordine. Secondo: `ordini` riceve una funzione `avvisa(testo)`, e chi monta il programma gli consegna quella di `posta`. Ora anche la prima freccia sparisce.
---
**(c)** Il secondo: nella prova si consegna una funzione che aggiunge il testo a una lista, e si guarda la lista. È la [strategia](unit:oggetti-e-funzioni-4) ricevuta come funzione.
:::

::: esercizio Probabilità di un ramo principale corretto [medio]
Ogni unione, da sola, ha il $2$ per cento di probabilità di rompere qualcosa. (a) Se si uniscono $50$ lavori senza provare, con quale probabilità alla fine tutto funziona? (b) Se le prove fermano il $90$ per cento delle unioni guaste, quanto diventa? (c) Perché, trovato il guasto dopo $50$ unioni, conviene averle fatte piccole?
>>> soluzione
**(a)** $0{,}98^{50}\approx0{,}364$: quasi due volte su tre il progetto è rotto.
---
**(b)** Ne passa guasto lo $0{,}2$ per cento: $0{,}998^{50}\approx0{,}905$.
---
**(c)** Per dimezzamenti bastano sei prove per sapere quale unione è colpevole. Se è di venti righe si legge in un minuto; se è di duemila, il lavoro comincia adesso.
:::

::: esercizio Complessità della scelta delle versioni [avanzato]
Ogni versione di una libreria richiede certe versioni di altre, e di ogni libreria se ne può installare **una sola**. Dimostra che decidere se esiste una scelta che accontenti tutti è almeno difficile quanto soddisfare una formula fatta di [clausole con tre letterali](unit:p-np-e-np-completezza-3).
>>> soluzione
**Le variabili.** Per ogni variabile $x$ una libreria $L_x$ con due versioni, $1$ per vero e $2$ per falso. Installarne una sola vuol dire dare a $x$ un solo valore.
---
**Le clausole.** Per ogni clausola $c$ una libreria $K_c$ con tre versioni, una per letterale. La versione del letterale $x$ richiede $L_x$ alla versione $1$, quella di $\lnot x$ alla $2$. Il progetto richiede una versione qualunque di ogni $K_c$.
---
**L'equivalenza.** Una scelta valida installa per ogni clausola la versione di un letterale vero: la formula è soddisfatta. Viceversa, da valori che la soddisfano si sceglie per ogni clausola un letterale vero. La costruzione è veloce, quindi il problema è NP-arduo; ed è in NP, perché una scelta si controlla in fretta. I programmi che installano librerie risolvono ogni giorno un problema difficile, e di solito se la cavano. $\square$
:::

## Hai capito? {#domande}

::: domanda Modifica interna a interfaccia invariata
Un modulo cambia il modo in cui conserva i dati, e la sua interfaccia resta identica. Chi deve preoccuparsi?
(x) Soltanto lui, se gli altri si affidano all'interfaccia. | È il motivo per cui l'interfaccia esiste.
( ) I moduli che lui usa. | Le frecce vanno nell'altro verso: loro lo ignorano.
( ) Tutti quelli che lo usano. | Conoscono la promessa, e quella è rimasta.
:::

::: domanda Inconvenienti di un ciclo di dipendenze
Perché un giro di dipendenze è un problema, se il programma funziona?
(x) Perché nessuna delle parti si può capire, provare o cambiare da sola. | Sono un pezzo unico, diviso in più file.
( ) Perché il programma diventa lento. | La velocità è quasi la stessa.
( ) Perché i linguaggi lo vietano. | Alcuni sì, molti lo permettono.
:::

::: domanda Informazione di un cambio di versione maggiore
La libreria che usi passa da $2.9.4$ a $3.0.0$. Che cosa ti dice?
( ) Che è diventata più veloce. | Se le promesse restano, basterebbe il terzo numero.
( ) Che ci sono molte novità. | Le novità, da sole, fanno crescere il secondo numero.
(x) Che almeno una promessa è cambiata: leggi quali, prima di aggiornare. | Il primo numero serve a questo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un progetto è un grafo di dipendenze, e un cambiamento risale le frecce.
- Senza giri ci sono i piani: ogni parte si prova dopo quelle su cui poggia.
- Un'interfaccia permette di rovesciare una freccia e di sciogliere un giro.
- Tre numeri dicono che cosa è successo alle promesse, e unire spesso tiene piccoli i cambiamenti.
:::

**Prima di questa lezione**: [Controllo di versione](unit:test-versioni-e-progettazione-3), [Incapsulamento e invarianti](unit:oggetti-e-funzioni-1).

**Per approfondire**: J. Ousterhout, *A Philosophy of Software Design*, 2018; F. P. Brooks, *The Mythical Man-Month*, 1975.
