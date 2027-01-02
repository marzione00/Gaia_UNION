---
unit: concorrenza-2
titolo: Mutua esclusione e stallo
sottotitolo: Una serratura mette in fila chi vuole passare; due serrature prese nell'ordine sbagliato fermano tutti
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stallo fra due fili
Il contatore delle visite è stato corretto: chi vuole cambiarlo prende una chiave e la rende alla fine. Da allora il numero è giusto. Un venerdì alle $17$ e $02$ il programma smette di rispondere. Nessun errore, processore allo zero per cento, memoria tranquilla. È ancora in piedi, e **sta aspettando**. Aspetta se stesso.
:::

## L'idea in parole {#idea}

::: idea Una chiave appesa al gancio
Il bagno del distributore di benzina ha una chiave sola, appesa a un gancio. Chi la trova entra, chi trova il gancio vuoto aspetta: dentro c'è al più una persona, qualunque cosa succeda fuori. Adesso immagina due stanze con due chiavi, e un lavoro che le vuole tutte e due. Ada prende la prima e va a cercare la seconda. Alan ha preso la seconda e viene a cercare la prima. Si guardano, ciascuno con una chiave in mano. Nessuno è cattivo, nessuno cede, nessuno entra.
:::

L'analogia ha due limiti.

- La chiave del bagno chiude una porta vera. Una serratura in un programma è un accordo: chi tocca il dato senza prenderla passa indisturbato, e la rende inutile per tutti.
- Due persone bloccate dopo un minuto si parlano. Due fili aspettano finché qualcuno spegne il programma.

## L'esperimento guidato {#esperimento}

::: previsione Serrature prese in ordine diverso
Il filo 1 prende A, poi B, e le lascia. Il filo 2 prende B, poi A, e le lascia. Se le loro azioni si alternano, il programma si blocca?
( ) Mai: ogni serratura prima o poi viene lasciata.
( ) Sempre, qualunque sia l'alternanza.
(x) Soltanto in alcune alternanze.
( ) Soltanto se i due fili partono nello stesso istante esatto.
>>> esito
Se uno dei due prende tutte e due le serrature prima che l'altro cominci, va tutto bene. Se ciascuno ne prende una, ognuno aspetta quella dell'altro, e la fine è irraggiungibile. Il guasto capita di rado, e quando capita è definitivo.
:::

::: laboratorio fili
{"vista":"stallo","scelte":[{"nome":"ordini opposti","fili":[["prendi A","prendi B","lascia B","lascia A"],["prendi B","prendi A","lascia A","lascia B"]]},{"nome":"stesso ordine","fili":[["prendi A","prendi B","lascia B","lascia A"],["prendi A","prendi B","lascia B","lascia A"]]},{"nome":"una per volta","fili":[["prendi A","lascia A","prendi B","lascia B"],["prendi B","lascia B","prendi A","lascia A"]]}]}
---
Porta il punto in alto a destra passando dalle caselle libere. Poi cerca l'angolo senza uscita, e guarda quali caselle ci portano di sicuro. Perché con lo stesso ordine quell'angolo sparisce?
:::

## Il formalismo {#formalismo}

Una **serratura** ha due azioni. `prendi L` va avanti se L è libera, altrimenti aspetta; `lascia L` la libera. Controllare e prendere sono un'azione sola, garantita dal processore. Ciò che sta fra le due si chiama **sezione critica**.

::: definizione Mutua esclusione e stallo
C'è **mutua esclusione** quando in ogni momento al più un filo si trova nella sezione critica. C'è uno **stallo** quando alcuni fili aspettano ciascuno qualcosa che è in mano a un altro di loro: nessuno potrà più muoversi.
:::

Con una serratura attorno a leggere, sommare e scrivere, le venti alternanze della [lezione precedente](unit:concorrenza-1) si riducono a due, e tutte e due danno il conto giusto. La stessa serratura deve proteggere **ogni** accesso a quel dato, letture comprese.

::: lettura La mappa di due fili
{"w":424,"h":246,"items":[{"t":"poly","pts":[[92,174],[129,174],[129,211],[92,211]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[92,134],[129,134],[129,171],[92,171]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[92,94],[129,94],[129,131],[92,131]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[92,54],[129,54],[129,91],[92,91]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[92,14],[129,14],[129,51],[92,51]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[132,174],[169,174],[169,211],[132,211]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[132,134],[169,134],[169,171],[132,171]],"close":true,"c":"force","w":3,"parte":"s"},{"t":"poly","pts":[[132,94],[169,94],[169,131],[132,131]],"close":true,"c":"force4","w":2.6,"parte":"v"},{"t":"line","p":[141,103,160,122],"c":"force4","w":2.2,"parte":"v"},{"t":"line","p":[160,103,141,122],"c":"force4","w":2.2,"parte":"v"},{"t":"poly","pts":[[132,54],[169,54],[169,91],[132,91]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[132,14],[169,14],[169,51],[132,51]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[172,174],[209,174],[209,211],[172,211]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[172,134],[209,134],[209,171],[172,171]],"close":true,"c":"force4","w":2.6,"parte":"v"},{"t":"line","p":[181,143,200,162],"c":"force4","w":2.2,"parte":"v"},{"t":"line","p":[200,143,181,162],"c":"force4","w":2.2,"parte":"v"},{"t":"poly","pts":[[172,94],[209,94],[209,131],[172,131]],"close":true,"c":"force4","w":2.6,"parte":"v"},{"t":"line","p":[181,103,200,122],"c":"force4","w":2.2,"parte":"v"},{"t":"line","p":[200,103,181,122],"c":"force4","w":2.2,"parte":"v"},{"t":"poly","pts":[[172,54],[209,54],[209,91],[172,91]],"close":true,"c":"force4","w":2.6,"parte":"v"},{"t":"line","p":[181,63,200,82],"c":"force4","w":2.2,"parte":"v"},{"t":"line","p":[200,63,181,82],"c":"force4","w":2.2,"parte":"v"},{"t":"poly","pts":[[172,14],[209,14],[209,51],[172,51]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[212,174],[249,174],[249,211],[212,211]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[212,134],[249,134],[249,171],[212,171]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[212,94],[249,94],[249,131],[212,131]],"close":true,"c":"force4","w":2.6,"parte":"v"},{"t":"line","p":[221,103,240,122],"c":"force4","w":2.2,"parte":"v"},{"t":"line","p":[240,103,221,122],"c":"force4","w":2.2,"parte":"v"},{"t":"poly","pts":[[212,54],[249,54],[249,91],[212,91]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[212,14],[249,14],[249,51],[212,51]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[252,174],[289,174],[289,211],[252,211]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[252,134],[289,134],[289,171],[252,171]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[252,94],[289,94],[289,131],[252,131]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[252,54],[289,54],[289,91],[252,91]],"close":true,"c":"muted","w":1.3},{"t":"poly","pts":[[252,14],[289,14],[289,51],[252,51]],"close":true,"c":"muted","w":1.3},{"t":"line","p":[110.5,192.5,150.5,192.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[150.5,192.5,190.5,192.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[190.5,192.5,230.5,192.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[230.5,192.5,270.5,192.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[270.5,192.5,270.5,152.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[270.5,152.5,270.5,112.5],"c":"force3","w":2.8,"parte":"b"},{"t":"line","p":[270.5,112.5,270.5,72.5],"c":"force3","w":2.8,"parte":"b"},{"t":"arrow","p":[270.5,72.5,270.5,32.5],"c":"force3","w":2.8,"parte":"b"},{"t":"arrow","p":[110.5,152.5,138.5,152.5],"c":"force","w":2.4,"parte":"s"},{"t":"text","p":[192,234],"s":"filo 1 →","c":"ax","size":16},{"t":"text","p":[84,118],"s":"filo 2 ↑","c":"ax","size":16,"a":"end"},{"t":"text","p":[312,44],"s":"vietata","c":"force4","size":16,"a":"start","parte":"v"},{"t":"text","p":[312,110],"s":"senza uscita","c":"force","size":16,"a":"start","parte":"s"},{"t":"text","p":[312,176],"s":"arriva","c":"force3","size":16,"a":"start","parte":"b"}]}
---
$$\parte{v}{\text{vietata}}\qquad\quad\parte{s}{\text{stallo}}\qquad\quad\parte{b}{\text{fine}}$$

[v] ✕ : una serratura avrebbe **due padroni**, e nessuna strada passa di qui
[s] ▢ : si può soltanto salire o andare a destra, e tutte e due le mosse sono **vietate**
[b] ⟶ : una strada che **aggira** la zona arriva in fondo
:::

::: legge Condizioni necessarie per lo stallo
Uno stallo richiede quattro cose insieme: risorse che si usano uno alla volta; qualcuno che ne tiene una **mentre** ne aspetta un'altra; nessun modo di strapparla; un **giro chiuso** di attese. Ne basta una in meno, e lo stallo è impossibile.

Il rimedio più usato toglie la quarta: si numerano le serrature, e tutti le prendono in **ordine crescente**.
:::

**Vedere ciò che è successo prima.** Per andare più svelti, compilatori e processori possono scambiare azioni di uno stesso filo, purché lui non se ne accorga. Un **altro** filo se ne può accorgere: vede il cartello «pronto» prima del dato che annuncia. Lasciare una serratura e poi prenderla da un'altra parte ristabilisce l'ordine: tutto ciò che il primo ha scritto prima di lasciarla è visibile al secondo dopo che l'ha presa.

::: approfondimento Semafori e cena dei filosofi
Edsger Dijkstra propose nel $1965$ i **semafori**, contatori su cui un programma può aspettare, e nello stesso anno diede all'esame un problema di calcolatori che si contendono poche unità a nastro. Raccontato come una cena è diventato celebre: cinque filosofi attorno a un tavolo, cinque forchette, due per mangiare. Se tutti prendono quella di sinistra, tutti aspettano quella di destra. Coffman, Elphick e Shoshani elencarono le quattro condizioni nel $1971$. Esiste anche la strada senza serrature: i processori offrono un'azione unica, «se qui c'è ancora il valore che ho letto, metti questo, altrimenti dimmelo». Chi fallisce rilegge e riprova. Nessuno aspetta chi si è fermato, e il ragionamento diventa più sottile.
:::

## Le dimostrazioni {#dimostrazione}

**Con l'ordine crescente il giro è impossibile.** Le serrature sono numerate, e ogni filo ne prende di nuove soltanto con un numero più grande di tutte quelle che ha in mano. Supponi uno stallo: $T_1$ aspetta una serratura tenuta da $T_2$, $T_2$ una tenuta da $T_3$, e così via fino a $T_k$, che ne aspetta una tenuta da $T_1$. Chiama $s_i$ il numero della serratura che $T_i$ aspetta. $T_2$ tiene $s_1$ e aspetta $s_2$, quindi $s_1<s_2$. Allo stesso modo $s_2<s_3<\dots<s_k$. Infine $T_1$ tiene $s_k$ e aspetta $s_1$, quindi $s_k<s_1$. Si ottiene $s_1<s_1$: contraddizione. $\square$

**Trovare uno stallo già avvenuto.** Disegna una freccia da ogni filo in attesa a quello che ha ciò che gli serve. Ogni filo aspetta al più una serratura, quindi ha al più una freccia in uscita: si parte da uno, si seguono le frecce, e o si arriva a qualcuno che lavora, o si ripassa da un filo già visto. Nel secondo caso il giro è lo stallo. È ciò che fa una base di dati quando annuncia che una transazione è stata annullata per permettere alle altre di finire. $\square$

## Esempi svolti {#esempi}

::: esempio Bonifico con due serrature
Trasferire denaro dal conto $x$ al conto $y$ cambia due saldi, e la [promessa](unit:oggetti-e-funzioni-1) è che la somma resti la stessa. Servono le serrature di tutti e due i conti.

**Il modo ingenuo.** Prendi quella di $x$, poi quella di $y$. Ada manda $10$ euro da $17$ a $42$ mentre Alan ne manda $20$ da $42$ a $17$. Ada ha la $17$ e vuole la $42$, Alan ha la $42$ e vuole la $17$. Stallo.

**Il modo ordinato.** Prendi prima il conto con il numero più piccolo, chiunque paghi. Adesso tutti e due cominciano dalla $17$: uno la ottiene, l'altro aspetta **a mani vuote**, e chi aspetta a mani vuote lascia passare gli altri.

**Il caso dimenticato.** Se $x=y$ si prende due volte la stessa serratura, e un filo può restare ad aspettare se stesso. Va controllato a parte.
:::

Il programma protegge il contatore con una serratura vera, poi mette a tavola i filosofi: ognuno a turno fa una mossa, prendere una forchetta o mangiare e lasciarle.

```python Una serratura e cinque filosofi
from threading import Lock, Thread

visite, L = 0, Lock()

def conta(volte):
    global visite
    for _ in range(volte):
        with L:
            visite += 1

fili = [Thread(target=conta, args=(100_000,)) for _ in range(2)]
for t in fili:
    t.start()
for t in fili:
    t.join()
print("visite:", visite)

def tavola(ordini):
    """ordini[i]: le due forchette del filosofo i, nell'ordine in cui le prende."""
    chi, mani, sazi = {}, [0] * len(ordini), []
    while len(sazi) < len(ordini):
        mossa = False
        for i, f in enumerate(ordini):
            if i in sazi:
                continue
            if mani[i] == 2:
                del chi[f[0]], chi[f[1]]
                sazi.append(i)
            elif f[mani[i]] not in chi:
                chi[f[mani[i]]] = i
                mani[i] += 1
            else:
                continue
            mossa = True
        if not mossa:
            return f"stallo, sazi {sazi}"
    return f"tutti sazi {sazi}"

sinistra = [(i, (i + 1) % 5) for i in range(5)]
print("prima la sinistra :", tavola(sinistra))
print("prima la minore    :", tavola([tuple(sorted(f)) for f in sinistra]))
>>> uscita
visite: 200000
prima la sinistra : stallo, sazi []
prima la minore    : tutti sazi [3, 2, 1, 0, 4]
```

Nel primo caso ogni filosofo ha la forchetta con il proprio numero e aspetta la successiva: un giro di cinque attese. Nel secondo l'ultimo filosofo, che siede fra la $4$ e la $0$, comincia dalla $0$ come il primo. La trova presa, aspetta a mani vuote, e la $4$ resta libera per il suo vicino.

## Gli errori tipici {#errori}

::: errore Letture prive di protezione
Chi legge senza serratura può vedere un bonifico a metà, con i soldi usciti da un conto e mai arrivati nell'altro. La somma letta in quel momento è falsa, anche se nessun dato è stato rovinato.
:::

::: errore Serratura tenuta durante un'attesa
Prendere la serratura, scaricare una pagina dalla rete e poi lasciarla mette in fila l'intero programma dietro a un server lento. Si scarica prima, e si prende la serratura per il solo tempo di aggiornare il dato.
:::

::: errore Serrature distinte per la stessa risorsa
Se ogni filo crea la propria serratura, ciascuno ha la sua chiave e il bagno resta aperto. Deve essere lo stesso oggetto per tutti, creato prima che i fili partano.
:::

## Esercizi {#esercizi}

::: esercizio Ciclo nel grafo delle attese [base]
P aspetta una serratura tenuta da Q, Q una tenuta da R, S una tenuta da P. R lavora. C'è uno stallo? E se R comincia ad aspettare una serratura tenuta da P?
>>> soluzione
**Adesso no.** Da S si va a P, poi a Q, poi a R, che lavora: quando finisce, la catena si scioglie dal fondo.
---
**Dopo sì.** P, Q, R formano un giro. S è fuori dal giro, e aspetta per sempre anche lui.
:::

::: esercizio Estensione della sezione critica [base]
Due sportelli vendono biglietti con le righe: 1) `n = posti`; 2) `if n > 0:`; 3) `posti = n - 1`; 4) `stampa_biglietto()`. Quali righe devono stare nella sezione critica? La stampa dura due secondi: conviene includerla?
>>> soluzione
**Le righe.** Dalla 1 alla 3: leggere, controllare e scrivere devono essere un gesto solo.
---
**La stampa.** Fuori. Dentro la serratura l'altro sportello aspetterebbe due secondi a biglietto. Basta ricordare in un nome privato se la vendita è riuscita, e stampare dopo.
:::

::: esercizio Stallo fra tre fili [medio]
Tre fili prendono le serrature in quest'ordine: il primo A, B; il secondo B, C; il terzo C, A. (a) Descrivi un'alternanza che porta allo stallo. (b) Presi a due a due, possono bloccarsi? (c) Correggi cambiando una sola coppia.
>>> soluzione
**(a)** Ognuno prende la sua prima serratura: A, B, C sono in tre mani, e ciascuno aspetta la successiva.
---
**(b)** No. Il primo e il secondo hanno in comune soltanto B, e per un giro fra due fili servono due serrature. Provando i fili a coppie il guasto sarebbe rimasto nascosto.
---
**(c)** Il terzo diventa A, C. Tutti seguono l'ordine alfabetico, e la dimostrazione garantisce.
:::

::: esercizio Limite imposto da una sezione critica [medio]
Una richiesta dura $10$ millisecondi, e per $2$ di questi il programma tiene l'unica serratura. Quante richieste al secondo si possono servire al massimo, con (a) un filo, (b) quattro fili, (c) otto fili, supponendo processori a sufficienza? Oltre quale numero di fili aggiungerne è inutile?
>>> soluzione
**Due limiti.** Con $k$ fili si possono completare al più $k\cdot100$ richieste al secondo. Alla serratura ne passa una ogni $2$ millisecondi, quindi al più $500$ al secondo.
---
**I casi.** (a) $100$. (b) $400$. (c) $\min(800,500)=500$.
---
**Il punto d'incontro.** $100k=500$ dà $k=5$. Dal sesto in poi qualcuno è sempre in coda. Dimezzare la sezione critica vale più di raddoppiare i fili.
:::

::: esercizio Filosofi con un posto libero [avanzato]
Attorno al tavolo ci sono $n$ forchette, e si lasciano sedere al più $n-1$ filosofi alla volta. Ognuno prende prima la sinistra e poi la destra, e tiene la sinistra mentre aspetta. Dimostra che almeno uno riesce sempre a mangiare. Quale delle quattro condizioni è caduta?
>>> soluzione
**Contare.** Supponi che nessuno mangi e che tutti i seduti siano bloccati. Chi è bloccato sulla sinistra la trova in mano al vicino di sinistra, che la tiene come propria destra: quel vicino ha due forchette e sta mangiando, contro l'ipotesi. Quindi ciascuno tiene la sinistra e aspetta la destra.
---
**Un posto è vuoto.** I seduti sono al più $n-1$: qualcuno ha alla sua destra una sedia libera. La sua forchetta destra è la sinistra di quella sedia, e nessuno la tiene. La prende e mangia: contraddizione. $\square$
---
**La condizione caduta.** La quarta: con una sedia vuota la catena delle attese ha un inizio e una fine, e il giro resta aperto.
:::

## Hai capito? {#domande}

::: domanda Sezione critica troppo breve
Due fili fanno `a = x`, poi prendono la serratura, scrivono `x = a + 1` e la lasciano. Il conto è giusto?
( ) Sì, le scritture avvengono una per volta. | Il guaio era già nato prima, nella lettura.
(x) No, tutti e due possono aver letto lo stesso valore. | La lettura e la scrittura devono stare nella stessa sezione.
( ) Dipende da chi prende la serratura per primo. | L'ordine delle scritture è indifferente: scrivono lo stesso numero.
:::

::: domanda Ordinamento globale delle serrature
Tutti i fili prendono le serrature in ordine crescente. Perché lo stallo è impossibile?
(x) Perché lungo un giro di attese i numeri dovrebbero crescere e tornare al punto di partenza. | È la contraddizione della prova.
( ) Perché le serrature vengono lasciate più in fretta. | La durata è la stessa.
( ) Perché nessun filo deve più aspettare. | Si aspetta ancora, e prima o poi si passa.
:::

::: domanda Diagnosi di un programma fermo
Un programma smette di rispondere, con il processore allo zero per cento. Che cosa suggerisce?
(x) Uno stallo, oppure l'attesa di qualcosa che tarda. | Aspettare costa zero al processore.
( ) Una corsa. | Una corsa dà risultati sbagliati, e il programma va avanti.
( ) Un ciclo infinito. | Il processore sarebbe al massimo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una serratura fa passare un filo per volta, purché tutti la usino, anche per leggere.
- Uno stallo è un giro di attese: ciascuno ha ciò che serve al successivo.
- Prendere le serrature sempre nello stesso ordine rende il giro impossibile.
- Una sezione critica breve vale più di molti fili.
:::

**Prima di questa lezione**: [Corse critiche](unit:concorrenza-1), [Transazioni](unit:basi-di-dati-4).

**Dopo questa lezione**: [Passaggio di messaggi](unit:concorrenza-3).

**Per approfondire**: E. W. Dijkstra, *Cooperating Sequential Processes*, 1965; E. G. Coffman, M. J. Elphick, A. Shoshani, *System Deadlocks*, 1971.
