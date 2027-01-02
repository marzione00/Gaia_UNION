---
unit: concorrenza-3
titolo: Passaggio di messaggi
sottotitolo: Invece di dividere un dato, consegnarlo: code con un numero di posti, e un filo solo che aspetta molte cose insieme
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Accumulo di lavoro in una coda
Un programma riceve fotografie e ne prepara le miniature. Un filo le legge dalla rete, un altro le rimpicciolisce, e fra i due c'è una lista in cui il primo appoggia e il secondo prende. Di notte arrivano migliaia di foto, più in fretta di quanto si riesca a lavorarle. La lista si allunga, la memoria sale, e alle quattro il sistema operativo chiude il programma. Eppure la lista è protetta, senza corse e senza stalli. Che cosa manca?
:::

## L'idea in parole {#idea}

::: idea Il passavivande
Fra la cucina e la sala c'è un ripiano su cui stanno sei piatti. Il cuoco appoggia, il cameriere prende, e nessuno dei due entra nella stanza dell'altro. Se il ripiano è pieno il cuoco si ferma: la sala gli sta dicendo di rallentare **senza dire una parola**. Se è vuoto si ferma il cameriere. Il numero di posti sul ripiano decide quanta fretta dell'uno può essere assorbita dalla calma dell'altro.
:::

L'analogia ha due limiti.

- Un ripiano ha per forza una misura. Una lista in memoria sembra infinita, e proprio questo l'aveva resa pericolosa: il rallentamento va chiesto esplicitamente.
- Un piatto consegnato è altrove. Se il messaggio è un oggetto che chi lo spedisce continua a modificare, i due stanno ancora dividendo un dato, e tornano le [corse](unit:concorrenza-1). Dopo la consegna, il mittente deve lasciarlo andare.

## L'esperimento guidato {#esperimento}

::: previsione Capacità della coda e tempo totale
Chi produce impiega $1$ secondo a pezzo, chi consuma $2$. I pezzi sono otto. Con un posto in coda si finisce al secondo $17$. E con otto posti?
( ) Al secondo $9$, circa la metà.
( ) Al secondo $13$.
(x) Ancora al secondo $17$.
( ) Più tardi, perché la coda va gestita.
>>> esito
Il passo lo dà il più lento: otto pezzi da $2$ secondi, più il primo secondo di attesa. La coda permette a chi produce di finire prima, e chi consuma ha lo stesso lavoro davanti. Una coda assorbe le **raffiche**; se la differenza è di tutti i giorni, la riempie e basta.
:::

::: laboratorio fili
{"vista":"coda","scelte":[{"nome":"raffiche","produce":[1,1,1,1,6,1,1,1,1,4],"consuma":[2,2,2,2,2,2,2,2,2,2],"posti":0},{"nome":"produrre è più veloce","produce":[1,1,1,1,1,1,1,1],"consuma":[2,2,2,2,2,2,2,2],"posti":1},{"nome":"due pezzi difficili","produce":[1,1,1,6],"consuma":[3,3,1,1],"posti":0}]}
---
Nel primo esempio aumenta i posti uno alla volta. Da quale numero in poi il tempo smette di scendere? Le linee sottili sono attese: chi le fa, e quando?
:::

## Il formalismo {#formalismo}

Una **coda limitata** con $k$ posti ha due azioni. `metti` aspetta se la coda è piena, `prendi` aspetta se è vuota. Dentro c'è una serratura, e chi usa la coda può ignorarla: la [promessa](unit:oggetti-e-funzioni-1) è che ogni pezzo messo esca una volta sola, nell'ordine in cui è entrato.

::: definizione Passaggio di messaggi
Più fili si **scambiano messaggi** quando ciascuno tiene per sé i propri dati e comunica soltanto attraverso code. Un dato appartiene a un filo per volta: chi lo mette in coda vi rinuncia, chi lo prende ne diventa il padrone.
:::

Due fili separati da una coda sono un **produttore** e un **consumatore**. Il rallentamento che una coda piena impone a chi produce si chiama **contropressione**. È la parte che mancava al programma delle fotografie: con cento posti, il filo che legge si sarebbe fermato, e la rete avrebbe aspettato con lui.

Quando si può mettere il pezzo $i$? Quando è pronto e quando il pezzo $i-k$ è uscito, liberando un posto. E quando si può prendere? Quando è entrato e quando chi consuma ha finito il precedente:

$$\text{entra}_i=\max(\text{pronto}_i,\ \text{esce}_{i-k})\qquad\text{esce}_i=\max(\text{entra}_i,\ \text{fine}_{i-1})$$

**Un filo, molte attese.** Spesso un programma passa quasi tutto il tempo ad aspettare: la rete, il disco, una persona. Aspettare non richiede un filo a testa. Un **ciclo di eventi** è un filo solo con un elenco di lavori sospesi: ne riprende uno, lo porta avanti finché deve aspettare di nuovo, lo rimette nell'elenco, passa al prossimo pronto.

::: lettura Aspettare insieme, lavorare in fila
{"w":462,"h":220,"items":[{"t":"text","p":[16,178],"s":"il filo","c":"force","size":16,"a":"start","parte":"f"},{"t":"line","p":[104,190,452,190],"c":"muted","w":1.4},{"t":"text","p":[84,36],"s":"A","c":"force2","size":18,"parte":"w"},{"t":"line","p":[108,30,222.4,30],"c":"force2","w":3,"dash":"6 5","parte":"w"},{"t":"poly","pts":[[108,160],[124,160],[124,188],[108,188]],"close":true,"c":"force2","w":2.4,"parte":"f"},{"t":"poly","pts":[[222.4,160],[252.4,160],[252.4,188],[222.4,188]],"close":true,"c":"force2","w":2.4,"parte":"f"},{"t":"arrow","p":[237.4,36,237.4,156],"c":"force2","w":1.8,"parte":"f"},{"t":"text","p":[84,76],"s":"B","c":"force3","size":18,"parte":"w"},{"t":"line","p":[126.2,70,378.40000000000003,70],"c":"force3","w":3,"dash":"6 5","parte":"w"},{"t":"poly","pts":[[126.2,160],[142.2,160],[142.2,188],[126.2,188]],"close":true,"c":"force3","w":2.4,"parte":"f"},{"t":"poly","pts":[[378.40000000000003,160],[408.40000000000003,160],[408.40000000000003,188],[378.40000000000003,188]],"close":true,"c":"force3","w":2.4,"parte":"f"},{"t":"arrow","p":[393.40000000000003,76,393.40000000000003,156],"c":"force3","w":1.8,"parte":"f"},{"t":"text","p":[84,116],"s":"C","c":"force4","size":18,"parte":"w"},{"t":"line","p":[144.4,110,284.79999999999995,110],"c":"force4","w":3,"dash":"6 5","parte":"w"},{"t":"poly","pts":[[144.4,160],[160.4,160],[160.4,188],[144.4,188]],"close":true,"c":"force4","w":2.4,"parte":"f"},{"t":"poly","pts":[[284.79999999999995,160],[314.79999999999995,160],[314.79999999999995,188],[284.79999999999995,188]],"close":true,"c":"force4","w":2.4,"parte":"f"},{"t":"arrow","p":[299.79999999999995,116,299.79999999999995,156],"c":"force4","w":1.8,"parte":"f"},{"t":"text","p":[446,212],"s":"tempo","c":"muted","size":14,"a":"end"}]}
---
$$\parte{w}{\max(\text{attese})}\;\;\le\;\;\text{durata}\;\;\le\;\;\parte{w}{\max(\text{attese})}+\parte{f}{\sum\text{lavoro}}$$

[w] ⋯ : le **attese** si sovrappongono tutte, senza occupare il filo
[f] ▢ : il **lavoro** vero passa dal filo uno per volta
:::

Nei linguaggi con `async` e `await`, una funzione dichiara i punti in cui può essere sospesa. Fra un `await` e l'altro nessuno può inserirsi: le alternanze possibili sono poche e si vedono nel testo.

::: approfondimento Processi sequenziali comunicanti
Nel $1978$ Tony Hoare propose una matematica in cui i programmi hanno in comune soltanto lo scambio di messaggi, e un incontro fra chi manda e chi riceve è l'unico modo di mettersi d'accordo. Il linguaggio Go ne ha preso i **canali**. Pochi anni prima, nel $1973$, Carl Hewitt e i suoi colleghi avevano descritto gli **attori**, ognuno con la sua casella di posta. Alla Ericsson, negli anni Ottanta, Joe Armstrong e il suo gruppo costruirono su un'idea simile il linguaggio Erlang per le centrali telefoniche: milioni di processi leggeri che non condividono niente, e quando uno si guasta un altro lo fa ripartire. Le centrali che restano in servizio per anni nascono da programmi scritti sapendo che ogni parte, prima o poi, si guasta.
:::

## Le dimostrazioni {#dimostrazione}

**Più posti fanno finire prima, o alla stessa ora.** Confronta una coda con $k$ posti e una con $k+1$, a parità di durate. Si mostra per induzione su $i$ che con più posti ogni istante, `pronto`, `entra`, `esce`, `fine`, arriva prima o insieme. Il pezzo $i$ comincia a essere prodotto quando il precedente è entrato, quindi `pronto` è in anticipo o pari. `entra` è il massimo fra `pronto` e l'uscita del pezzo $i-k-1$ invece che $i-k$: un pezzo precedente, uscito prima. `esce` e `fine` sono massimi e somme di istanti già in anticipo. Il massimo di numeri più piccoli è più piccolo, o uguale. $\square$

**Sotto un certo tempo è impossibile scendere.** Chi produce deve comunque fare tutti i pezzi, e chi consuma lavorarli tutti dopo il primo: la durata è almeno la più grande fra $\sum p_i+c_n$ e $p_1+\sum c_i$. Nel secondo esempio del laboratorio la seconda vale $1+16=17$, e si raggiunge già con un posto. $\square$

## Esempi svolti {#esempi}

::: esempio Produttore e consumatore con un solo posto
Le durate di produzione sono $1,1,1,6$, quelle di consumo $3,3,1,1$. La coda ha un posto.

| pezzo | pronto | entra | esce | finito |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 4 |
| 2 | 2 | 2 | 4 | 7 |
| 3 | 3 | 4 | 7 | 8 |
| 4 | 10 | 10 | 10 | 11 |

**Il punto da guardare.** Il terzo pezzo è pronto al secondo $3$ e trova il posto occupato dal secondo: entra soltanto al $4$. Chi produce ha perso un secondo, e il pezzo lungo è partito in ritardo.

**Con due posti** il terzo entra al $3$, il quarto è pronto al $9$, e si finisce al $10$. Il limite è $\sum p_i+c_4=9+1=10$: aggiungerne altri è inutile.
:::

Il programma è un ciclo di eventi in quindici righe. Ogni lavoro è un generatore: `yield s` vuol dire «svegliami fra $s$ secondi». L'orologio è simulato, così il risultato è sempre lo stesso.

```python Un ciclo di eventi
import heapq

def esegui(*lavori):
    ora, sveglie = 0, [(0, k, lavoro) for k, lavoro in enumerate(lavori)]
    while sveglie:
        quando, k, lavoro = heapq.heappop(sveglie)
        ora = max(ora, quando)
        try:
            cosa, durata = lavoro.send(None)
        except StopIteration:
            continue
        print(f"{ora:4}  {k}: {cosa}")
        if cosa == "calcola":
            ora += durata
            heapq.heappush(sveglie, (ora, k, lavoro))
        else:
            heapq.heappush(sveglie, (ora + durata, k, lavoro))
    return ora

def pagina(rete, conti):
    yield "chiede", rete
    yield "calcola", conti

print("finito a", esegui(pagina(20, 1), pagina(50, 1), pagina(30, 1)))
print("in fila:", 20 + 1 + 50 + 1 + 30 + 1)
>>> uscita
   0  0: chiede
   0  1: chiede
   0  2: chiede
  20  0: calcola
  30  2: calcola
  50  1: calcola
finito a 51
in fila: 103
```

Tre pagine chieste nello stesso istante, con attese di $20$, $50$ e $30$, sono pronte a $51$ invece che a $103$. Tutto è accaduto in un filo solo, senza serrature: il guadagno viene dall'aver sovrapposto le attese. Se una pagina richiedesse mille unità di calcolo, tutte le altre resterebbero ferme fino alla fine.

## Gli errori tipici {#errori}

::: errore Coda priva di limite
Funziona benissimo in ogni prova e crolla la notte in cui il lavoro arriva più in fretta. Il limite va scelto, e va deciso che cosa fare quando è raggiunto: far aspettare, rifiutare con un messaggio, buttare il più vecchio.
:::

::: errore Calcolo lungo nel ciclo di eventi
Il filo è uno. Se una funzione calcola per tre secondi, per tre secondi nessun pulsante risponde e nessun messaggio parte. I calcoli lunghi si affidano ad altri processori, e al ciclo torna il risultato.
:::

::: errore Modifica di un dato già spedito
`coda.put(v)` seguito da `v.append(x)` consegna una lista e poi la cambia sotto gli occhi di chi la legge. Si spedisce una copia, oppure un valore immutabile.
:::

## Esercizi {#esercizi}

::: esercizio Attese di rete sovrapposte [base]
Tre file richiedono di aspettare la rete per $2$, $5$ e $3$ secondi. Quanto ci vuole (a) scaricandoli uno dopo l'altro; (b) chiedendoli insieme? (c) E se dopo ciascuno serve un secondo di calcolo, su un filo solo?
>>> soluzione
**(a)** $2+5+3=10$ secondi. **(b)** Il più lungo: $5$.
---
**(c)** Il primo è pronto a $2$ e si calcola fino a $3$; in quel momento arriva l'altro, da $3$ a $4$; l'ultimo arriva a $5$ e finisce a $6$. In fila sarebbero $13$.
:::

::: esercizio Blocco del produttore e del consumatore [base]
Una coda ha $3$ posti. Per ciascuna situazione di' chi aspetta: (a) la coda è vuota e chi consuma ha finito; (b) è piena e chi produce ha un pezzo pronto; (c) contiene $2$ pezzi, e tutti e due hanno appena finito il loro lavoro.
>>> soluzione
**(a)** Aspetta chi consuma. **(b)** Aspetta chi produce: è la contropressione.
---
**(c)** Nessuno. C'è un posto libero e c'è qualcosa da prendere.
:::

::: esercizio Tabella dei tempi di una coda [medio]
Produzione $1,1,4$, consumo $2,2,2$, un posto. Compila `pronto`, `entra`, `esce`, `finito` per i tre pezzi. Aggiungere posti farebbe finire prima? E togliere la coda, con consegna a mano?
>>> soluzione
**Il primo.** $1,1,1,3$. **Il secondo.** Pronto a $2$, entra a $2$ perché il primo è uscito a $1$, esce a $3$, finito a $5$.
---
**Il terzo.** Comincia a $2$, pronto a $6$, entra ed esce a $6$, finito a $8$.
---
**I posti.** Il limite è $\sum p_i+c_3=6+2=8$: già raggiunto. Senza coda, il secondo pezzo si consegna a $3$, il terzo parte da $3$ ed è pronto a $7$: si finisce a $9$.
:::

::: esercizio Legge di Little [medio]
In un sistema stabile il numero medio di richieste presenti è $L=\lambda W$: arrivi al secondo per tempo medio di permanenza. (a) Un server riceve $200$ richieste al secondo, e ciascuna resta $0{,}15$ secondi. Quante ne ha in casa in media? (b) Una coda contiene in media $30$ pezzi, e ne escono $12$ al secondo. Quanto aspetta un pezzo? (c) Perché la coda delle fotografie esce dalle ipotesi?
>>> soluzione
**(a)** $L=200\cdot0{,}15=30$ richieste: se ogni richiesta occupasse un filo, ne servirebbero una trentina.
---
**(b)** In un sistema stabile ne entrano tante quante ne escono: $W=30/12=2{,}5$ secondi.
---
**(c)** Gli arrivi superano le uscite: il numero cresce senza fermarsi, e una media di lungo periodo non esiste.
:::

::: esercizio Stallo con passaggio di messaggi [avanzato]
A manda a B attraverso una coda di un posto, e B manda ad A attraverso un'altra di un posto. Ciascuno prima mette due messaggi, poi ne prende due. (a) Che cosa succede? (b) Quanti posti servono al minimo perché funzioni sempre? (c) Più fili sono in fila, e ognuno manda soltanto a quelli dopo di lui. Chi vuole prendere accetta da qualunque coda abbia qualcosa, e aspetta soltanto messaggi che qualcuno manderà. Dimostra che lo stallo è impossibile.
>>> soluzione
**(a)** Ciascuno mette il primo messaggio, poi trova la coda piena e aspetta che l'altro prenda. L'altro sta facendo lo stesso. Stallo, senza una sola serratura in vista.
---
**(b)** Due posti per coda: ognuno completa i suoi invii e passa a prendere. Basta anche darne due a una sola delle code: chi la usa finisce di mandare e comincia a svuotare l'altra.
---
**(c)** Supponi che tutti quelli che hanno ancora da fare siano bloccati. Se qualcuno lo è su un invio, prendi l'ultimo della fila fra questi: aspetta posto in una coda piena verso un filo $F$ più avanti. $F$ ha qualcosa da prendere, quindi una presa andrebbe avanti; ed essere bloccato su un invio va contro la scelta. Se tutti sono bloccati su una presa, il primo della fila aspetta un messaggio da uno ancora prima di lui, che ha da fare e quindi sarebbe bloccato anche lui: contro la scelta. In ogni caso qualcuno si muove. $\square$
:::

## Hai capito? {#domande}

::: domanda Funzione di una coda limitata
Chi produce è in media due volte più veloce di chi consuma. Raddoppiare i posti in coda risolve?
( ) Sì, purché ci sia una serratura. | La serratura protegge la coda, e il ritmo resta quello.
(x) No, rimanda il momento in cui si riempie. | Serve un consumo più veloce, o una produzione più lenta.
( ) Sì, perché c'è più spazio. | Lo spazio si riempie, e si torna al punto di prima.
:::

::: domanda Attesa concorrente con un solo filo
Un server con un solo filo tiene aperte diecimila connessioni. Com'è possibile?
( ) Ogni connessione ha un suo filo nascosto. | Sarebbero diecimila fili, e l'ipotesi dice uno.
(x) Quasi tutte stanno aspettando, e aspettare non occupa il filo. | Il filo lavora per chi è pronto.
( ) Il processore esegue diecimila istruzioni per volta. | Ne esegue una manciata.
:::

::: domanda Proprietà dei dati dopo la consegna
Un filo mette una lista in coda. Che cosa può farne dopo?
(x) Niente: appartiene a chi la prenderà. | È la regola che tiene lontane le corse.
( ) Modificarla, purché prenda una serratura. | Se servisse una serratura, tanto valeva dividere il dato fin dall'inizio.
( ) Leggerla e modificarla, perché è sua. | Le modifiche si vedrebbero dall'altra parte, in un momento qualunque.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Con i messaggi un dato appartiene a un filo per volta, e le corse spariscono.
- Una coda limitata rallenta chi corre troppo: assorbe le raffiche, e il ritmo lo dà il più lento.
- Un ciclo di eventi sovrappone le attese in un filo solo, e un calcolo lungo ferma tutti.
- Anche le code possono formare un giro di attese.
:::

**Prima di questa lezione**: [Mutua esclusione e stallo](unit:concorrenza-2), [Chiusure e funzioni pure](unit:oggetti-e-funzioni-3).

**Dopo questa lezione**: [Parallelismo e limiti di accelerazione](unit:concorrenza-4).

**Per approfondire**: C. A. R. Hoare, *Communicating Sequential Processes*, 1978; J. Armstrong, *Programming Erlang*, 2013.
