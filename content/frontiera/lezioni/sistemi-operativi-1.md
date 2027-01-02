---
unit: sistemi-operativi-1
titolo: Processi e cambio di contesto
sottotitolo: Come una macchina che fa una cosa alla volta dà l'impressione di farne cento, e chi decide a chi tocca
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Processi e unità di calcolo
Sul tuo telefono in questo momento ci sono centinaia di programmi avviati: la musica, i messaggi, l'orologio, le notifiche. Le unità che eseguono istruzioni sono otto. La musica va avanti senza scatti mentre scorri le fotografie. Chi lavora in ogni istante, chi aspetta, e chi lo decide?
:::

Lo decide un programma invisibile, il **sistema operativo**. Prende il processore, lo presta a uno, glielo toglie, lo presta a un altro, qualche centinaio di volte al secondo. La domanda interessante è con quale regola. Una regola sbagliata fa saltare la musica anche su una macchina velocissima.

## L'idea in parole {#idea}

::: idea Un solo sportello
A un ufficio con uno sportello arrivano una persona con una pratica da un'ora e tre con una firma da un minuto. Se si serve in ordine di arrivo, tre persone aspettano un'ora per un minuto. Se si servono prima le firme, chi ha la pratica lunga aspetta tre minuti, e gli altri quasi niente. Il lavoro totale è identico, l'attesa media crolla.
:::

C'è una terza possibilità: lavorare alla pratica lunga per cinque minuti, metterla da parte, servire qualcun altro, riprenderla. Nessuno resta a guardare per un'ora. È quello che fa un computer, con intervalli di pochi millesimi di secondo.

L'analogia ha due limiti.

- L'impiegato chiede quanto durerà la pratica. Un sistema operativo lo ignora, e può soltanto indovinarlo da come il programma si è comportato finora.
- Mettere da parte una pratica è immediato. Interrompere un programma costa: bisogna salvarne i registri, e il successivo trova la cache piena di dati altrui.

## L'esperimento guidato {#esperimento}

::: previsione Ordine dei lavori e attesa media
Tre lavori arrivano insieme e durano $10$, $2$ e $2$ secondi. Serviti in quest'ordine, le attese prima di cominciare sono $0$, $10$ e $12$: in media $7{,}3$. Qual è la media se si comincia dai più brevi?
( ) Ancora $7{,}3$: il lavoro totale è lo stesso.
( ) $4$
(x) $2$
( ) $0$
>>> esito
Le attese diventano $0$, $2$ e $4$. Il lavoro lungo aspetta quattro secondi in più di prima e finisce comunque a $14$. I due brevi ne guadagnano dieci e otto. Spostare un lavoro breve davanti a uno lungo fa sempre un favore più grande del danno.
:::

::: laboratorio sistema
{"vista":"turni","processi":[["A",0,8],["B",1,4],["C",2,2],["D",3,1]],"quanto":2,"cambio":0,"scelte":[{"nome":"chi arriva prima","politica":"arrivo"},{"nome":"il più breve","politica":"breve"},{"nome":"chi ha meno da fare","politica":"resto"},{"nome":"a turno","politica":"giro"}]}
---
Quattro processi arrivano uno dopo l'altro. Per ogni regola leggi l'attesa media e la prima risposta, cioè quanto passa prima che un processo cominci. Quale regola vince sull'una, e quale sull'altra? Nell'ultimo esempio allunga i turni fino a $8$: a quale regola torni?
:::

Nessuna regola vince ovunque. «Chi ha meno da fare» ha l'attesa media più piccola, $2{,}75$ contro $7$. Con i turni nessuno aspetta a lungo prima di cominciare, e il conto finale peggiora un po'. Con turni lunghissimi si torna a servire in ordine di arrivo.

## Il formalismo {#formalismo}

::: definizione Processo
Un **processo** è un programma in esecuzione: il suo codice, la sua memoria, i valori dei registri, i file aperti. In ogni istante è in uno di tre stati: **in esecuzione**, **pronto**, se gli manca soltanto il processore, oppure **in attesa** di qualcos'altro, come un tasto o un dato dal disco.
:::

Il sistema si riprende il processore in tre occasioni: il processo finisce o chiede qualcosa, un dispositivo ha una notizia, oppure scatta un **orologio** regolato apposta. La terza è essenziale. Senza, un programma con un ciclo infinito terrebbe la macchina per sempre.

Togliere il processore a uno per darlo a un altro si chiama **cambio di contesto**: si salvano i registri del primo, si caricano quelli del secondo, si passa alla sua memoria.

Per confrontare le regole servono misure. Se un processo arriva a $a$, comincia a $s$, finisce a $f$ e lavora per un tempo $d$:

| Misura | Formula | A chi interessa |
|---|---|---|
| tempo in tutto | $f-a$ | chi aspetta un risultato |
| attesa | $f-a-d$ | il tempo passato fra i pronti |
| risposta | $s-a$ | chi sta davanti a uno schermo |

::: lettura Quattro processi, tre regole
{"w":420,"h":246,"items":[{"t":"text","p":[24,24],"s":"chi arriva prima","c":"ax","size":15,"a":"start","parte":"a"},{"t":"poly","pts":[[25,32],[223,32],[223,60],[25,60]],"close":true,"c":"force","w":2,"parte":"a"},{"t":"text","p":[124.0,52],"s":"A","c":"force","size":16,"parte":"a"},{"t":"poly","pts":[[225,32],[323,32],[323,60],[225,60]],"close":true,"c":"force2","w":2,"parte":"a"},{"t":"text","p":[274.0,52],"s":"B","c":"force2","size":16,"parte":"a"},{"t":"poly","pts":[[325,32],[373,32],[373,60],[325,60]],"close":true,"c":"force3","w":2,"parte":"a"},{"t":"text","p":[349.0,52],"s":"C","c":"force3","size":16,"parte":"a"},{"t":"poly","pts":[[375,32],[398,32],[398,60],[375,60]],"close":true,"c":"force4","w":2,"parte":"a"},{"t":"text","p":[386.5,52],"s":"D","c":"force4","size":16,"parte":"a"},{"t":"text","p":[24,90],"s":"chi ha meno da fare","c":"ax","size":15,"a":"start","parte":"r"},{"t":"poly","pts":[[25,98],[48,98],[48,126],[25,126]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[36.5,118],"s":"A","c":"force","size":16,"parte":"r"},{"t":"poly","pts":[[50,98],[73,98],[73,126],[50,126]],"close":true,"c":"force2","w":2,"parte":"r"},{"t":"text","p":[61.5,118],"s":"B","c":"force2","size":16,"parte":"r"},{"t":"poly","pts":[[75,98],[123,98],[123,126],[75,126]],"close":true,"c":"force3","w":2,"parte":"r"},{"t":"text","p":[99.0,118],"s":"C","c":"force3","size":16,"parte":"r"},{"t":"poly","pts":[[125,98],[148,98],[148,126],[125,126]],"close":true,"c":"force4","w":2,"parte":"r"},{"t":"text","p":[136.5,118],"s":"D","c":"force4","size":16,"parte":"r"},{"t":"poly","pts":[[150,98],[223,98],[223,126],[150,126]],"close":true,"c":"force2","w":2,"parte":"r"},{"t":"text","p":[186.5,118],"s":"B","c":"force2","size":16,"parte":"r"},{"t":"poly","pts":[[225,98],[398,98],[398,126],[225,126]],"close":true,"c":"force","w":2,"parte":"r"},{"t":"text","p":[311.5,118],"s":"A","c":"force","size":16,"parte":"r"},{"t":"text","p":[24,156],"s":"a turno","c":"ax","size":15,"a":"start","parte":"g"},{"t":"poly","pts":[[25,164],[73,164],[73,192],[25,192]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[49.0,184],"s":"A","c":"force","size":16,"parte":"g"},{"t":"poly","pts":[[75,164],[123,164],[123,192],[75,192]],"close":true,"c":"force2","w":2,"parte":"g"},{"t":"text","p":[99.0,184],"s":"B","c":"force2","size":16,"parte":"g"},{"t":"poly","pts":[[125,164],[173,164],[173,192],[125,192]],"close":true,"c":"force3","w":2,"parte":"g"},{"t":"text","p":[149.0,184],"s":"C","c":"force3","size":16,"parte":"g"},{"t":"poly","pts":[[175,164],[223,164],[223,192],[175,192]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[199.0,184],"s":"A","c":"force","size":16,"parte":"g"},{"t":"poly","pts":[[225,164],[248,164],[248,192],[225,192]],"close":true,"c":"force4","w":2,"parte":"g"},{"t":"text","p":[236.5,184],"s":"D","c":"force4","size":16,"parte":"g"},{"t":"poly","pts":[[250,164],[298,164],[298,192],[250,192]],"close":true,"c":"force2","w":2,"parte":"g"},{"t":"text","p":[274.0,184],"s":"B","c":"force2","size":16,"parte":"g"},{"t":"poly","pts":[[300,164],[398,164],[398,192],[300,192]],"close":true,"c":"force","w":2,"parte":"g"},{"t":"text","p":[349.0,184],"s":"A","c":"force","size":16,"parte":"g"},{"t":"text","p":[24,214],"s":"0","c":"muted","size":13},{"t":"text","p":[99,214],"s":"3","c":"muted","size":13},{"t":"text","p":[174,214],"s":"6","c":"muted","size":13},{"t":"text","p":[249,214],"s":"9","c":"muted","size":13},{"t":"text","p":[324,214],"s":"12","c":"muted","size":13},{"t":"text","p":[399,214],"s":"15","c":"muted","size":13},{"t":"text","p":[210,236],"s":"arrivi: A a 0, B a 1, C a 2, D a 3","c":"muted","size":14}]}
---
$$\text{attesa media:}\quad\parte{a}{7}\qquad\parte{r}{2{,}75}\qquad\parte{g}{5}$$

[a] $7$ : in ordine di arrivo: $D$, che ha bisogno di un secondo, ne aspetta undici
[r] $2{,}75$ : chi ha meno da fare passa subito: $C$ e $D$ escono quasi senza aspettare, e $A$ finisce per ultimo
[g] $5$ : a turni di due secondi: tutti cominciano presto, e la fine arriva più tardi
:::

::: legge Tempo di risposta e costo del cambio
Con $n$ processi pronti, turni di durata $q$ e un cambio che costa $c$:

- ciascuno riceve il processore entro $(n-1)(q+c)$;
- la parte di tempo perduta nei cambi è $\dfrac c{q+c}$.
:::

Un turno breve rende pronta la macchina e ne spreca una parte, un turno lungo fa il contrario. Con $c$ di qualche microsecondo e $q$ di qualche millisecondo la perdita è sotto l'uno per mille.

I sistemi veri mescolano le idee. Un processo che si ferma spesso ad aspettare un tasto o un file sta quasi sicuramente parlando con una persona, e viene favorito. Uno che consuma sempre tutto il turno sta calcolando, e riceve turni più rari e più lunghi. È un modo di indovinare il futuro dal passato, come fa la cache.

::: approfondimento Inversione di priorità su Mars Pathfinder
Nel luglio 1997 la sonda Mars Pathfinder cominciò a riavviarsi da sola, pochi giorni dopo l'atterraggio. A bordo un processo importantissimo e uno di poca importanza usavano a turno la stessa area di dati, chiusa da un lucchetto. A volte il secondo prendeva il lucchetto, e prima di restituirlo veniva scavalcato da processi di importanza media, lunghi. Il più importante aspettava il lucchetto, il lucchetto aspettava l'ultimo, l'ultimo aspettava i medi: l'ordine delle priorità si era **capovolto**. Un guardiano vedeva il processo importante fermo da troppo tempo e riavviava tutto. Il rimedio era già previsto dal sistema, e bastò accenderlo da Terra: chi tiene un lucchetto eredita la priorità del più importante fra quelli che lo aspettano.
:::

## Le dimostrazioni {#dimostrazione}

**Prima i più brevi è il meglio, se arrivano insieme.** Siano $d_1,\dots,d_n$ le durate nell'ordine scelto. Il $k$-esimo aspetta $d_1+\dots+d_{k-1}$. Supponiamo che due vicini stiano nell'ordine sbagliato, $d_k>d_{k+1}$, e scambiamoli. Chi sta prima o dopo aspetta quanto prima. Il lungo aspetta $d_{k+1}$ in più, il breve $d_k$ in meno: la somma cala di $d_k-d_{k+1}>0$. Un ordine con una coppia sbagliata si può quindi migliorare, e l'unico che resiste è quello crescente. $\square$

**I turni.** Nel caso peggiore un processo si mette in fila appena dopo gli altri $n-1$. Ciascuno usa al più $q$, seguito da un cambio, e poi tocca a lui: $(n-1)(q+c)$. In ogni giro completo, su $q+c$ di tempo, $c$ è perduto. $\square$

## Esempi svolti {#esempi}

::: esempio Linea del tempo di quattro politiche
Arrivano $A$ a $0$ con $5$ secondi di lavoro, $B$ a $1$ con $3$, $C$ a $2$ con $1$. Trova l'attesa media servendo in ordine di arrivo e servendo chi ha meno da fare.

**In ordine di arrivo.** $A$ da $0$ a $5$, $B$ da $5$ a $8$, $C$ da $8$ a $9$. Attese $0$, $4$, $6$: media $3{,}3$.

**Chi ha meno da fare.** A $1$ arriva $B$ con $3$, e ad $A$ ne restano $4$: passa $B$. A $2$ arriva $C$ con $1$, e a $B$ ne restano $2$: passa $C$ fino a $3$, poi $B$ fino a $5$, poi $A$ fino a $9$.

**Le attese.** $A$: $9-0-5=4$. $B$: $5-1-3=1$. $C$: $3-2-1=0$. Media $1{,}7$, la metà.
:::

::: esempio Scelta della durata di un turno
Cinquanta processi sono pronti e un cambio costa $5$ microsecondi. Si vuole che ciascuno riceva il processore entro un decimo di secondo, e che si perda meno dell'$1\%$. Quali turni vanno bene?

**La prontezza.** $49(q+c)\le0{,}1$ s dà $q+c\le2{,}04$ ms, quindi $q\le2{,}03$ ms.

**Lo spreco.** $\tfrac c{q+c}\le0{,}01$ dà $q\ge99c=0{,}495$ ms.

**La scelta.** Qualunque valore fra mezzo millisecondo e due. Con cinquecento processi pronti le due richieste sarebbero incompatibili.
:::

Il programma simula tre regole un secondo alla volta, poi controlla su esempi a caso che «prima i più brevi» sia davvero imbattibile quando tutti arrivano insieme.

```python Tre regole e una verifica
import random
from itertools import permutations

def simula(processi, regola, q=2):
    resta = {n: d for n, a, d in processi}
    fine, fila, linea = {}, [], ""
    attuale, usato = None, 0
    t = 0
    while len(fine) < len(processi):
        fila += [n for n, a, d in processi if a == t]
        if attuale and regola == "resto":
            fila.insert(0, attuale)
            attuale = None
        elif attuale and regola == "turni" and usato == q:
            fila.append(attuale)
            attuale = None
        if attuale is None:
            attuale = min(fila, key=resta.get) if regola == "resto" else fila[0]
            fila.remove(attuale)
            usato = 0
        linea += attuale
        resta[attuale] -= 1
        usato += 1
        t += 1
        if resta[attuale] == 0:
            fine[attuale] = t
            attuale = None
    return linea, sum(fine[n] - a - d for n, a, d in processi) / len(processi)

quattro = [("A", 0, 8), ("B", 1, 4), ("C", 2, 2), ("D", 3, 1)]
for regola in ("arrivo", "resto", "turni"):
    print(regola, *simula(quattro, regola))

def attesa(durate):
    return sum(sum(durate[:k]) for k in range(len(durate)))

random.seed(1)
prove = [[random.randint(1, 20) for _ in range(6)] for _ in range(100)]
print(all(attesa(sorted(p)) == min(map(attesa, permutations(p))) for p in prove))
>>> uscita
arrivo AAAAAAAABBBBCCD 7.0
resto ABCCDBBBAAAAAAA 2.75
turni AABBCCAADBBAAAA 5.0
True
```

Le tre linee del tempo sono quelle della figura, con un secondo per lettera. L'ultima riga confronta l'ordine crescente con tutti i $720$ ordini possibili, per cento gruppi di sei lavori.

## Gli errori tipici {#errori}

::: errore Simultaneità apparente dei programmi
Con otto unità al più otto processi avanzano nello stesso istante. Gli altri aspettano. La maggior parte aspetta un evento e lascia libero il processore: è per questo che ne bastano così pochi.
:::

::: errore Attesa indefinita dei lavori lunghi
Se arrivano di continuo lavori brevi, uno lungo può aspettare per sempre. Il fenomeno si chiama **digiuno**. I sistemi lo evitano facendo crescere la priorità di chi aspetta da molto.
:::

::: errore Turni brevi e velocità complessiva
Turni brevi rendono la macchina più pronta, e il lavoro totale aumenta, perché aumentano i cambi. Un calcolo lungo finisce prima se viene interrotto di rado.
:::

## Esercizi {#esercizi}

::: esercizio Attesa media con due ordinamenti [base]
Quattro lavori arrivano insieme e durano $6$, $3$, $8$, $1$. Calcola l'attesa media nell'ordine dato e nell'ordine migliore.
>>> soluzione
**Nell'ordine dato.** $0,6,9,17$: media $8$.
---
**Nell'ordine migliore.** $1,3,6,8$: attese $0,1,4,10$, media $3{,}75$.
:::

::: esercizio Costo relativo di un cambio di contesto [base]
Un cambio di contesto costa $4$ microsecondi. Che parte del tempo si perde con turni da $1$ ms? E con turni da $20$ microsecondi?
>>> soluzione
**Un millisecondo.** $\tfrac4{1004}\approx0{,}4\%$.
---
**Venti microsecondi.** $\tfrac4{24}\approx17\%$: un sesto della macchina.
:::

::: esercizio Simulazione della politica a turni [medio]
Con turni da $2$, disegna la linea del tempo di $A$, $B$, $C$ dell'esempio: arrivi $0,1,2$, durate $5,3,1$. Se un processo arriva nello stesso istante in cui un altro finisce il turno, entra in fila per primo il nuovo arrivato. Quali sono attesa e risposta medie?
>>> soluzione
**La linea.** $A$ da $0$ a $2$. In fila ci sono $B$ e $C$, poi $A$. $B$ da $2$ a $4$, $C$ da $4$ a $5$, $A$ da $5$ a $7$, $B$ da $7$ a $8$, $A$ da $8$ a $9$.
---
**Le attese.** $A$: $9-5=4$; $B$: $8-1-3=4$; $C$: $5-2-1=2$. Media $3{,}3$.
---
**Le risposte.** $0$, $1$, $2$: media $1$. In ordine di arrivo la risposta media era $3{,}3$.
:::

::: esercizio Grado di multiprogrammazione [medio]
Un processo passa l'$80\%$ del tempo ad aspettare il disco. Quale parte del processore resta inutilizzata se in memoria c'è lui solo? E con quattro processi uguali e indipendenti, se il disco li serve tutti senza fila? Quanti ne servono per tenere occupato il processore almeno per il $90\%$?
>>> soluzione
**Uno.** L'$80\%$ resta inutilizzato.
---
**Quattro.** Il processore è fermo se aspettano tutti insieme: $0{,}8^4\approx0{,}41$. È occupato al $59\%$.
---
**Quanti.** $0{,}8^n\le0{,}1$ dà $n\ge\ln10/\ln1{,}25\approx10{,}3$: undici. Per questo si tengono in memoria molti programmi insieme.
:::

::: esercizio Regola di Smith [avanzato]
A ogni lavoro si dà un'importanza $w_i>0$, e si vuole rendere minima la somma $\sum w_if_i$, dove $f_i$ è l'istante in cui finisce. I lavori arrivano insieme e hanno durate $d_i$. Trova l'ordine migliore e dimostralo con uno scambio.
>>> soluzione
**Lo scambio.** Due vicini $i$, poi $j$, che cominciano a $T$, contribuiscono con $w_i(T+d_i)+w_j(T+d_i+d_j)$. Nell'ordine opposto con $w_j(T+d_j)+w_i(T+d_j+d_i)$.
---
**La differenza.** Prima meno dopo: $w_jd_i-w_id_j$. L'ordine $i,j$ è il migliore quando $w_jd_i\le w_id_j$, cioè $\tfrac{d_i}{w_i}\le\tfrac{d_j}{w_j}$.
---
**La regola.** Si ordina per $d/w$ crescente: durata divisa per importanza. Con pesi uguali si ritrova «prima i più brevi». Ogni ordine che la viola ha due vicini da scambiare, quindi si può migliorare. $\square$
:::

## Hai capito? {#domande}

::: domanda Interruzione periodica e prelazione
Un programma entra in un ciclo infinito. Perché il computer continua a rispondere?
( ) Perché il compilatore elimina i cicli infiniti. | Riconoscerli tutti è impossibile, e comunque girano.
(x) Perché un orologio interrompe il programma e ridà il controllo al sistema. | Il programma riavrà il suo turno più tardi.
( ) Perché il programma cede il posto quando se ne accorge. | Un programma in quello stato non cede nulla.
:::

::: domanda Politica per programmi interattivi
Si vuole che ogni programma reagisca in fretta ai tocchi, anche mentre un calcolo lungo è in corso. Quale misura va tenuta piccola?
( ) Il tempo in tutto del calcolo. | Allungarlo un po' è il prezzo accettabile.
(x) Il tempo di risposta. | È quanto passa fra il tocco e la prima reazione.
( ) Il numero di cambi di contesto. | Ridurli allungherebbe proprio l'attesa davanti allo schermo.
:::

::: domanda Stati di un processo
Un processo ha chiesto un file dal disco, che arriverà fra un millisecondo. In che stato si trova?
( ) Pronto: gli manca soltanto il processore. | Gli manca un dato.
(x) In attesa: anche con il processore libero sarebbe fermo. | Tornerà pronto quando arriva il dato.
( ) In esecuzione: sta leggendo il file. | A leggere è il disco, da solo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un processo è in esecuzione, pronto oppure in attesa; il sistema riprende il processore con un orologio.
- Servire prima i lavori più brevi dà l'attesa media minima.
- I turni limitano la risposta a $(n-1)(q+c)$ e costano una parte $\tfrac c{q+c}$.
- La regola giusta dipende da quale misura interessa.
:::

**Prima di questa lezione**: [Pila e convenzioni di chiamata](unit:istruzioni-e-assembly-3), [Principio di località](unit:memoria-e-cache-1).

**Dopo questa lezione**: [Memoria virtuale](unit:sistemi-operativi-2).

**Per approfondire**: R. Arpaci-Dusseau e A. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, i capitoli sulla pianificazione.
