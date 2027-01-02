---
unit: macchine-di-turing-2
titolo: Decidibilità e riconoscibilità
sottotitolo: Una macchina che risponde sempre e una che a volte tace, due nastri al posto di uno, tante strade insieme
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Assenza di risposta e risposta negativa
Cerchi un amico in una città infinita, una via dopo l'altra. Se c'è, prima o poi lo trovi e torni a dirlo. Se manca, continui a cercare, e a casa ti aspettano. Dopo un anno senza notizie, che cosa sanno? Niente: forse manca, forse abita nella prossima via. Una [macchina di Turing](unit:macchine-di-turing-1) può trovarsi in questa situazione. Come si distinguono i problemi che si possono **risolvere** da quelli in cui si può soltanto sperare?
:::

C'è poi un dubbio sulla definizione. Un nastro solo, un simbolo alla volta: se dessimo alla macchina più nastri, o la possibilità di provare più strade insieme, risolverebbe problemi nuovi?

## L'idea in parole {#idea}

::: idea Il giudice e la sentinella
Un **giudice** deve pronunciarsi: colpevole o innocente, entro un tempo che magari è lungo, ma che finisce. Una **sentinella** deve gridare se vede arrivare qualcuno; se tace, può darsi che non arrivi nessuno o che arrivi fra un minuto. Il giudice dà due risposte, la sentinella una sola. Con **due** sentinelle, una che grida quando la cosa è vera e una quando è falsa, si ottiene un giudice: prima o poi una delle due griderà.
:::

L'analogia ha due limiti.

- Le due sentinelle devono stare sveglie **insieme**. Se aspetti la prima fino in fondo prima di ascoltare la seconda, puoi aspettare per sempre: si ascoltano a turno, un passo ciascuna.
- Una sentinella si può sostituire con una migliore. Per certi problemi si dimostra che **nessuna** macchina può fare da giudice.

## L'esperimento guidato {#esperimento}

::: previsione Macchina che non si ferma su alcuni ingressi
La macchina del laboratorio va a destra finché trova una $a$, e lì si ferma e accetta. Che cosa fa con la parola `bbb`?
( ) La rifiuta dopo tre passi.
( ) Si ferma alla prima casella vuota.
(x) Va a destra per sempre.
( ) Torna indietro a ricontrollare.
>>> esito
Per la casella vuota la tabella dice «vai avanti». Dopo le tre $b$ ce ne sono infinite. Chi guarda da fuori vede soltanto una macchina che lavora, e aspetta. Basta cambiare **una** riga per avere un giudice.
:::

::: laboratorio turing
{"regole":["cerca a : a = sì","cerca b : b > cerca","cerca _ : _ > cerca"],"parola":"bbab"}
---
Prova `bbab`, poi `bbb`. Correggi la macchina nel riquadro del testo: scrivi `no` al posto giusto nella terza riga e premi «Costruisci». Ora risponde a ogni parola?
:::

Qui il rimedio era facile, perché la parola ha una fine riconoscibile. Il problema serio nasce quando la ricerca riguarda qualcosa che può stare **dovunque** in un insieme infinito.

## Il formalismo {#formalismo}

::: definizione Decidibile e riconoscibile
Un linguaggio $L$ è **riconoscibile** se una macchina accetta esattamente le sue parole; sulle altre può rifiutare o lavorare per sempre. È **decidibile** se una macchina che si ferma **sempre** accetta le sue parole e rifiuta le altre.
:::

Ogni problema con risposta sì o no è un linguaggio: l'insieme delle domande, scritte come parole, a cui si risponde sì.

::: legge Riconoscibilità del complemento
$L$ è decidibile se e solo se $L$ e il suo complemento $\overline L$ sono entrambi riconoscibili.
:::

::: lettura Due nastri dentro uno
{"w":430,"h":238,"items":[{"t":"text","p":[20,24],"s":"due nastri","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[120,34],[152,34],[152,66],[120,66]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[136.0,55.95],"s":"0","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[152,34],[184,34],[184,66],[152,66]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[168.0,55.95],"s":"1","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[184,34],[216,34],[216,66],[184,66]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[200.0,55.95],"s":"1","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[216,34],[248,34],[248,66],[216,66]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[232.0,55.95],"s":"0","c":"force2","size":17,"parte":"t"},{"t":"arrow","p":[168.0,86,168.0,68],"c":"force","w":2.4,"parte":"t"},{"t":"poly","pts":[[120,92],[152,92],[152,124],[120,124]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[136.0,113.95],"s":"b","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[152,92],[184,92],[184,124],[152,124]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[168.0,113.95],"s":"a","c":"force2","size":17,"parte":"t"},{"t":"poly","pts":[[184,92],[216,92],[216,124],[184,124]],"close":true,"c":"force2","w":1.8,"parte":"t"},{"t":"text","p":[200.0,113.95],"s":"b","c":"force2","size":17,"parte":"t"},{"t":"arrow","p":[200.0,144,200.0,126],"c":"force","w":2.4,"parte":"t"},{"t":"text","p":[20,172],"s":"uno solo","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[120,158],[152,158],[152,190],[120,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[136.0,179.95],"s":"0","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[152,158],[184,158],[184,190],[152,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[168.0,179.95],"s":"1","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[184,158],[216,158],[216,190],[184,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[200.0,179.95],"s":"1","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[216,158],[248,158],[248,190],[216,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[232.0,179.95],"s":"0","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[248,158],[280,158],[280,190],[248,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[264.0,179.95],"s":"#","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[280,158],[312,158],[312,190],[280,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[296.0,179.95],"s":"b","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[312,158],[344,158],[344,190],[312,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[328.0,179.95],"s":"a","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[344,158],[376,158],[376,190],[344,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[360.0,179.95],"s":"b","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[376,158],[408,158],[408,190],[376,190]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[392.0,179.95],"s":"#","c":"force3","size":17,"parte":"s"},{"t":"circle","p":[168.0,163,3],"c":"force","parte":"s"},{"t":"circle","p":[360.0,163,3],"c":"force","parte":"s"},{"t":"arrow","p":[124,206,404,206],"c":"force3","w":2.2,"parte":"s"},{"t":"text","p":[264,226],"s":"una passata per ogni passo","c":"force3","size":14,"parte":"s"}]}
---
$$\parte{t}{t}\ \text{passi con due nastri}\;\longrightarrow\;\parte{s}{O(t)}\cdot\parte{t}{t}=O(t^2)\ \text{con uno}$$

[t] $t$ : i passi della macchina a due nastri: dopo $t$ passi ha usato al più $t$ caselle in più per nastro
[s] $O(t)$ : per imitarne uno, la macchina a un nastro percorre tutta la parte scritta cercando le due testine segnate
:::

::: legge Simulazione di più nastri
Ogni macchina con $k$ nastri ne ha una con un nastro solo che accetta le stesse parole. Se la prima fa $t$ passi, la seconda ne fa al più dell'ordine di $t^2$.
:::

Una macchina **non deterministica** ha, per ogni coppia (stato, simbolo), un elenco di mosse possibili, e accetta se **almeno una** successione di scelte arriva al sì. Le sue computazioni formano un albero.

::: legge Simulazione del non determinismo
Ogni macchina non deterministica ne ha una deterministica che accetta le stesse parole. Se la prima accetta entro $t$ passi, con al più $b$ scelte per passo, alla seconda ne bastano circa $b^t$ volte tanti.
:::

Le due leggi dicono la stessa cosa sul **possibile** e cose molto diverse sul **tempo**: $t^2$ è un prezzo sopportabile, $b^t$ no. Se quel prezzo sia davvero inevitabile è la domanda più famosa dell'informatica, e la incontreremo con [P e NP](unit:p-np-e-np-completezza-1).

| Variante | Problemi risolti | Prezzo per imitarla |
|---|---|---|
| più nastri | gli stessi | $t\to t^2$ |
| nastro infinito da una parte sola | gli stessi | un fattore fisso |
| memoria ad accesso diretto, come nei calcolatori | gli stessi | una potenza di $t$ |
| non deterministica | gli stessi | $t\to b^t$, per quanto si sa |

::: approfondimento Macchina di Wang
Nel $1957$ Hao Wang, logico a Oxford, riscrisse la macchina di Turing come un programma con istruzioni del tipo «se il simbolo è segnato, salta alla riga $7$». Nel $1965$ Juris Hartmanis e Richard Stearns, in un articolo di una ventina di pagine, proposero di classificare i problemi secondo i passi che una macchina di Turing impiega. Fu l'inizio della teoria della complessità, e della scala di classi che troverai più avanti. Scelsero le macchine a più nastri perché su quelle i conti venivano puliti. La legge del quadrato, dimostrata nello stesso articolo, assicura che la scelta cambia poco.
:::

## Le dimostrazioni {#dimostrazione}

**Riconoscibilità del complemento.** Se $L$ è decidibile, la macchina che lo decide riconosce $L$; scambiando sì e no riconosce $\overline L$. Viceversa siano $M_1$ e $M_2$ le due macchine che riconoscono $L$ e $\overline L$. Data una parola $w$, si esegue un passo di $M_1$, uno di $M_2$, uno di $M_1$, e così via, tenendo le due configurazioni su due nastri. $w$ sta in $L$ o in $\overline L$, quindi una delle due accetta dopo un numero finito di passi. Se è $M_1$ si risponde sì, se è $M_2$ no. La nuova macchina si ferma sempre. $\square$

**Due nastri dentro uno.** Sul nastro unico si scrivono i due contenuti uno dopo l'altro, separati da un segno $\#$. La casella sotto ciascuna testina porta una versione segnata del simbolo, per esempio $\dot a$. Per imitare un passo la macchina percorre tutta la parte scritta e raccoglie nello **stato** i due simboli segnati: sono in numero finito, quindi ci stanno. Poi ripassa, riscrive i due simboli e sposta i segni. Se una testina ha bisogno di una casella oltre il suo $\#$, tutto ciò che sta a destra si sposta di uno. Dopo $t$ passi ogni nastro contiene al più $n+t$ simboli: un passo imitato costa $O(n+t)$, e tutti insieme $O(t\,(n+t))$, che per $t\ge n$ è $O(t^2)$. $\square$

**Simulazione del non determinismo.** L'albero delle scelte si visita **per livelli**: tutte le successioni di una scelta, poi di due, poi di tre. Scendere in profondità sarebbe un errore, perché un ramo può essere infinito e nascondere per sempre un sì che sta accanto. I rami lunghi al più $t$ sono al più $1+b+\dots+b^t$, e rifarli da capo costa ogni volta al più $t$ passi. $\square$

## Esempi svolti {#esempi}

::: esempio Palindromi con uno e con due nastri
**Un nastro.** La macchina del laboratorio cancella il primo simbolo, corre in fondo, confronta l'ultimo, torna. Su una parola di $n$ simboli i viaggi sono circa $\tfrac n2$, lunghi $n$, poi $n-1$, e così via: in tutto circa $\tfrac{n^2}2$ passi.

**Due nastri.** Si copia la parola sul secondo nastro ($n$ passi), si riporta la prima testina all'inizio ($n$ passi), poi si legge un nastro in avanti e l'altro indietro ($n$ passi): circa $3n$.

**Il confronto.** Con $n=1000$, mezzo milione di passi contro tremila. Il divario quadratico si vede davvero, ed è il massimo possibile. I palindromi restano decidibili in entrambi i modi.
:::

Il programma mette al lavoro due sentinelle a turno su una domanda semplice da dire, se un numero è **primo**: una cerca un divisore, l'altra una prova che i divisori mancano.

```python Due ricerche alternate
def cerca_divisore(n):
    d = 2
    while True:
        yield d < n and n % d == 0
        d += 1

def cerca_generatore(n):
    # n è primo se le potenze di un g passano per tutti i resti da 1 a n-1
    g = 2
    while True:
        x, visti = 1, set()
        while x not in visti and x:
            visti.add(x)
            x = x * g % n
        yield len(visti) == n - 1
        g += 1

def giudice(n):
    turni = 0
    for composto, primo in zip(cerca_divisore(n), cerca_generatore(n)):
        turni += 1
        if composto or primo:
            return "composto" if composto else "primo", turni

for n in (9, 13, 91, 97, 221, 409, 899):
    print(n, *giudice(n))
>>> uscita
9 composto 2
13 primo 1
91 composto 6
97 primo 4
221 composto 12
409 primo 20
899 composto 28
```

Da sola la prima ricerca girerebbe per sempre sui primi, e la seconda sui composti. Alternate, una delle due arriva sempre.

## Gli errori tipici {#errori}

::: errore Silenzio interpretato come rifiuto
Il riconoscimento dà certezza soltanto sul sì. Fissare un tempo massimo e dichiarare «no» alla scadenza produce errori, piccoli o grandi, su parole che ne volevano di più.
:::

::: errore Esecuzione in sequenza di due riconoscitori
«Prima $M_1$ fino in fondo, poi $M_2$» si blocca se $M_1$ non si ferma. L'alternanza è il cuore della dimostrazione.
:::

::: errore Non determinismo confuso con probabilità
Una macchina non deterministica accetta se **esiste** una strada buona, anche una su un miliardo. Una macchina che tira a sorte sceglie una strada e può sbagliare: è un altro modello, e lo vedremo con le [classi probabilistiche](unit:spazio-casualita-e-bqp-2).
:::

## Esercizi {#esercizi}

::: esercizio Chiusura rispetto a unione e intersezione [base]
$L_1$ e $L_2$ sono decidibili. Lo sono anche $L_1\cup L_2$ e $L_1\cap L_2$? E se sono soltanto riconoscibili, che cosa resta vero?
>>> soluzione
**Decidibili.** Si eseguono le due macchine una dopo l'altra, tanto si fermano, e si combinano le risposte: sì per entrambi.
---
**Riconoscibili, intersezione.** Una dopo l'altra: se una non si ferma la parola sta fuori, e va bene non rispondere.
---
**Riconoscibili, unione.** Vanno alternate: basta che una accetti, e l'altra potrebbe girare per sempre. Entrambi i linguaggi restano riconoscibili.
:::

::: esercizio Costo della simulazione con un nastro [base]
Una macchina a due nastri risolve un problema in $100\,n$ passi. Che ordine di grandezza garantisce la legge per un nastro solo? E una non deterministica che accetta in $n$ passi con due scelte per passo, quante strade ha?
>>> soluzione
**Un nastro.** $O(t^2)=O(n^2)$, con una costante più grande.
---
**Le strade.** $2^n$: per $n=60$ sono più di $10^{18}$.
:::

::: esercizio Enumerazione delle parole di un linguaggio [medio]
Una macchina **enumera** $L$ se, lavorando senza ingresso, stampa prima o poi ogni parola di $L$ e nessun'altra. Dimostra che da una macchina che enumera $L$ se ne ricava una che lo riconosce.
>>> soluzione
**La costruzione.** Data $w$, si fa partire l'enumerazione e si confronta ogni parola stampata con $w$. Se è uguale, si accetta.
---
**Perché funziona.** Se $w\in L$ prima o poi compare. Se $w\notin L$ non compare mai, e la macchina continua, o si ferma senza accettare se l'elenco finisce.
:::

::: esercizio Enumerazione ordinata e decidibilità [medio]
Se la macchina stampa le parole di $L$ in ordine di lunghezza, e $L$ è infinito, dimostra che $L$ è decidibile. Dove si usa l'ordine?
>>> soluzione
**La decisione.** Data $w$, si aspetta che compaia $w$, e allora sì, oppure una parola **più lunga** di $w$, e allora no.
---
**Si ferma sempre.** $L$ è infinito, quindi contiene parole lunghe quanto si vuole: una delle due cose accade.
---
**L'ordine.** Dopo una parola più lunga di $w$ non possono uscirne altre della lunghezza di $w$. Senza ordine l'assenza di $w$ non sarebbe mai certa.
:::

::: esercizio Enumeratore da un riconoscitore [avanzato]
Sia $M$ una macchina che riconosce $L$. Costruisci una macchina che enumera $L$, facendo attenzione alle parole su cui $M$ non si ferma.
>>> soluzione
**Il tentativo ingenuo.** Eseguire $M$ sulla prima parola fino in fondo, poi sulla seconda, si blocca alla prima parola su cui $M$ gira per sempre.
---
**A turni sempre più lunghi.** Si mettono tutte le parole in fila: $w_1,w_2,w_3,\dots$. Al giro $k$ si eseguono $k$ passi di $M$ su ciascuna delle prime $k$ parole, e si stampano quelle accettate.
---
**Perché basta.** Ogni giro è finito. Se $M$ accetta $w_i$ in $t$ passi, al giro $\max(i,t)$ la parola esce. Le parole fuori da $L$ non escono mai. Alcune sono stampate più volte, e si evita tenendo un elenco. $\square$
:::

## Hai capito? {#domande}

::: domanda Conclusioni da un'attesa
Una macchina riconosce $L$. La fai partire su $w$ e dopo un'ora lavora ancora. Che cosa sai?
( ) Che la macchina è entrata in un giro senza fine. | Può essere soltanto un lavoro lungo.
( ) Che $w$ sta fuori da $L$. | Potrebbe accettare fra un minuto.
(x) Nulla su $w$. | Il riconoscimento dà notizie soltanto quando arriva il sì.
:::

::: domanda Vantaggio di due nastri
Che cosa si guadagna passando da uno a due nastri?
( ) Nulla, nemmeno in velocità. | Per i palindromi si passa da circa $n^2$ a circa $n$.
( ) La capacità di risolvere problemi nuovi. | Un nastro solo li imita entrambi.
(x) Tempo, fino a un fattore quadratico. | I problemi risolti restano gli stessi.
:::

::: domanda Visita in ampiezza dell'albero di computazione
Per imitare una macchina non deterministica si visita l'albero delle scelte per livelli. Perché scendere in profondità sarebbe sbagliato?
( ) Perché servirebbero infiniti stati. | Gli stati bastano in entrambi i modi.
(x) Perché un ramo infinito può impedire di arrivare a uno che accetta. | Per livelli ogni ramo finito viene raggiunto.
( ) Perché è più lento. | Il numero di rami è simile: il guaio è un altro.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Decidere vuol dire fermarsi sempre con un sì o un no; riconoscere vuol dire fermarsi almeno sui sì.
- Un linguaggio è decidibile quando lui e il suo complemento sono riconoscibili: si alternano le due ricerche.
- Più nastri, o più strade insieme, danno gli stessi problemi risolti; cambia il tempo.
- Imitare il non determinismo costa, per quanto si sa, un tempo esponenziale.
:::

**Prima di questa lezione**: [Definizione di macchina di Turing](unit:macchine-di-turing-1), [Definizione formale e non determinismo](unit:automi-2).

**Dopo questa lezione**: [Macchina universale e tesi di Church-Turing](unit:macchine-di-turing-3).

**Per approfondire**: M. Sipser, *Introduction to the Theory of Computation*, capitolo 3; J. Hartmanis, R. E. Stearns, *On the Computational Complexity of Algorithms*, 1965.
