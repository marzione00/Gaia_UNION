---
unit: ricorsione-1
titolo: Definizione ricorsiva di una funzione
sottotitolo: Delegare un problema più piccolo dello stesso tipo
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Conteggio dei file in cartelle annidate
Una cartella contiene file e altre cartelle, che a loro volta contengono file e cartelle, e così via. Quanti file ci sono in tutto?
:::

Con un ciclo si contano facilmente i file del primo livello. Per il secondo serve un ciclo dentro il ciclo, per il terzo un altro ancora. Il numero di livelli però cambia da cartella a cartella e si scopre solo guardandoci dentro: qualunque numero di cicli scritto in anticipo sarà sbagliato per qualche cartella.

La difficoltà nasce dalla forma del problema. Una cartella è fatta di pezzi che le somigliano, le sottocartelle, e un programma che segue questa forma deve poter applicare a ogni pezzo lo stesso procedimento che applica al tutto. La **ricorsione** è lo strumento che lo permette.

## L'idea in parole {#idea}

::: idea Fidarsi di chi risolve un caso più piccolo
Per contare i file di una cartella si contano quelli che si vedono subito, poi si chiede a ogni sottocartella quanti ne contiene e si sommano le risposte. La sottocartella usa lo stesso procedimento. La catena di domande si ferma alle cartelle senza sottocartelle, che possono rispondere da sole.
:::

Chi scrive la funzione deve compiere un gesto poco naturale: supporre che la funzione, ancora incompleta, funzioni già sui casi più piccoli. La fiducia è giustificata se sono vere due cose. Il caso più semplice riceve una risposta diretta. Ogni altro caso si riduce a casi strettamente più semplici.

Un'analogia: sei in fila a uno sportello e vuoi sapere che posto occupi, senza uscire dalla fila. Chiedi alla persona davanti a te che posto occupa lei; al suo numero aggiungerai uno. Lei fa la stessa domanda a chi la precede. La domanda risale la fila fino alla prima persona, che risponde «uno» senza chiedere a nessuno. Poi le risposte tornano indietro, e ciascuno aggiunge uno.

L'analogia ha due limiti.

- In una fila le persone esistono già tutte. Le chiamate di una funzione nascono una alla volta, e ognuna occupa memoria finché aspetta la sua risposta.
- Ogni persona fa una domanda sola. Una funzione può farne due o più, e allora la catena diventa un albero.

## L'esperimento guidato {#esperimento}

Il primo laboratorio esegue il fattoriale, il prodotto dei numeri da $1$ a $n$: $4!=4\cdot 3\cdot 2\cdot 1=24$. La funzione moltiplica $n$ per il fattoriale di $n-1$.

::: previsione Ordine delle moltiplicazioni nel fattoriale
Si chiama la funzione con $n=4$. Quando viene eseguita la prima moltiplicazione?
( ) Subito: $4\cdot 3$.
( ) Alla seconda chiamata.
(x) Dopo che è stata raggiunta la chiamata con $n=0$.
( ) Mai: il calcolatore somma e basta.
>>> esito
La chiamata con $n=4$ ha bisogno del fattoriale di $3$, e prima di averlo resta in attesa. Lo stesso accade a $3$, $2$ e $1$. Solo la chiamata con $n=0$ risponde subito, con $1$. Le moltiplicazioni avvengono al ritorno, dalla più interna: $1\cdot 1$, poi $2\cdot 1$, poi $3\cdot 2$, infine $4\cdot 6$.
:::

::: laboratorio ricorsione
{"algoritmo":"fattoriale","valori":{"n":4},"scelte":["fattoriale"]}
---
Avanza un passo alla volta. A sinistra la riga in esecuzione, a destra la **pila delle chiamate**, con in cima quella attiva. Guarda quando la pila cresce e quando si svuota.
:::

La discesa apre le chiamate, la risalita le chiude. Il punto di svolta è il caso con $n=0$. Ogni chiamata conserva il proprio valore di $n$: le cinque variabili hanno lo stesso nome e vivono separate, una per ogni chiamata aperta.

::: previsione Ricorsione doppia di Fibonacci
I numeri di Fibonacci si ottengono sommando i due precedenti: $0,1,1,2,3,5,\dots$ La funzione per il numero di posto $n$ chiama sé stessa due volte, con $n-1$ e con $n-2$, e risponde subito per $n=0$ e $n=1$. Quante chiamate in tutto servono per $n=4$?
( ) Cinque, una per ogni numero da $0$ a $4$.
( ) Otto.
(x) Nove.
( ) Sedici.
>>> esito
Sono nove, e i valori diversi sono soltanto cinque. Il numero di posto $2$ viene calcolato due volte, quello di posto $1$ tre volte. Lo spreco cresce rapidamente con $n$; la [terza lezione](unit:ricorsione-3) mostra come evitarlo.
:::

::: laboratorio ricorsione
{"algoritmo":"fibonacci","valori":{"n":4},"scelte":["fibonacci","fattoriale"]}
---
Arriva in fondo e conta i nodi dell'albero. Poi torna all'inizio e osserva l'ordine: il programma scende sempre lungo il ramo di sinistra prima di aprire quello di destra.
:::

## Il formalismo {#formalismo}

::: definizione Funzione ricorsiva
Una funzione è **ricorsiva** se nella sua definizione compare la funzione stessa, applicata ad altri argomenti. I casi in cui la risposta è diretta si chiamano **casi base**; quelli che richiamano la funzione formano il **passo ricorsivo**.
:::

::: lettura Il fattoriale, caso per caso
{"w":430,"h":236,"items":[{"t":"rect","vuoto":true,"p":[28,28,104,34],"c":"body","r":8},{"t":"text","p":[80,51],"s":"fatt(3)","size":16,"c":"ax"},{"t":"arrow","p":[52,64,66,78],"c":"force2","w":2.6,"parte":"r"},{"t":"rect","vuoto":true,"p":[72,80,104,34],"c":"body","r":8},{"t":"text","p":[124,103],"s":"fatt(2)","size":16,"c":"ax"},{"t":"arrow","p":[96,116,110,130],"c":"force2","w":2.6,"parte":"r"},{"t":"rect","vuoto":true,"p":[116,132,104,34],"c":"body","r":8},{"t":"text","p":[168,155],"s":"fatt(1)","size":16,"c":"ax"},{"t":"arrow","p":[140,168,154,182],"c":"force2","w":2.6,"parte":"r"},{"t":"rect","vuoto":true,"p":[160,184,104,34],"c":"force3","r":8,"parte":"b"},{"t":"text","p":[212,207],"s":"fatt(0)","size":16,"c":"force3","parte":"b"},{"t":"arrow","p":[194,90,150,54],"c":"force","w":2.6,"parte":"l"},{"t":"text","p":[204,70],"s":"3 · 2 = 6","size":15,"c":"force","a":"start","parte":"l"},{"t":"arrow","p":[238,142,194,106],"c":"force","w":2.6,"parte":"l"},{"t":"text","p":[248,122],"s":"2 · 1 = 2","size":15,"c":"force","a":"start","parte":"l"},{"t":"arrow","p":[282,194,238,158],"c":"force","w":2.6,"parte":"l"},{"t":"text","p":[292,174],"s":"1 · 1 = 1","size":15,"c":"force","a":"start","parte":"l"},{"t":"text","p":[292,207],"s":"→ 1","size":16,"c":"force3","a":"start","parte":"b"}]}
---
$$n!=\begin{cases}\parte{b}{1}&\text{se }n=0\\[4pt]\parte{l}{n}\cdot\parte{r}{(n-1)!}&\text{se }n>0\end{cases}$$

La figura mostra le chiamate per $n=3$: si scende a sinistra, si risale a destra.
[b] $1$ : il caso base; la risposta è immediata e da qui comincia la risalita
[r] $(n-1)!$ : lo stesso problema, più piccolo di uno; è la chiamata che scende
[l] $n\cdot$ : il lavoro di questa chiamata, svolto quando la risposta torna indietro
:::

La definizione si traduce in codice riga per riga.

```python Il fattoriale
def fattoriale(n):
    if n == 0:
        return 1
    return n * fattoriale(n - 1)

for n in range(6):
    print(n, fattoriale(n))
>>> uscita
0 1
1 1
2 2
3 6
4 24
5 120
```

Ogni chiamata riceve un proprio spazio di memoria, il **record di attivazione**, con gli argomenti, le variabili locali e il punto da cui riprendere. I record si impilano: l'ultimo aperto è il primo a chiudersi. L'altezza massima raggiunta dalla pila è la **profondità** della ricorsione. Per il fattoriale di $n$ è $n+1$.

## La dimostrazione {#dimostrazione}

::: legge Correttezza della funzione fattoriale
Per ogni intero $n\ge 0$ la chiamata `fattoriale(n)` termina, restituisce $n!$ e apre in tutto $n+1$ chiamate.
:::

**Dimostrazione.** Si procede per induzione su $n$.

*Base.* Per $n=0$ la condizione della seconda riga è vera e la funzione restituisce $1$, che è $0!$. La chiamata aperta è una sola, e $0+1=1$.

*Passo.* Supponiamo l'enunciato vero per un certo $n\ge 0$ e consideriamo `fattoriale(n + 1)`. Poiché $n+1>0$, la funzione esegue l'ultima riga e chiama `fattoriale(n)`. Per ipotesi quella chiamata termina, restituisce $n!$ e apre $n+1$ chiamate. La funzione moltiplica il risultato per $n+1$ e restituisce $(n+1)\cdot n!=(n+1)!$. Le chiamate aperte sono $n+1$ più quella iniziale, cioè $n+2$. $\square$

La dimostrazione ricalca la funzione: il caso base del programma è la base dell'induzione, il passo ricorsivo è il passo induttivo. La [prossima lezione](unit:ricorsione-2) sviluppa questa corrispondenza.

## Esempi svolti {#esempi}

::: esempio Funzione di conteggio su un albero di cartelle
Scrivere una funzione che conti i file di una cartella con sottocartelle.

**La rappresentazione.** Descriviamo una cartella con un dizionario: a ogni nome corrisponde la dimensione, se è un file, oppure un altro dizionario, se è una cartella.

**I casi.** Per ogni elemento ci sono due possibilità. Se è un file si aggiunge $1$. Se è una cartella si aggiunge il numero di file che contiene, ottenuto con la funzione stessa.

**Il caso base.** È nascosto nel ciclo: una cartella senza sottocartelle esegue soltanto il ramo dei file, e una cartella vuota restituisce $0$ senza entrare nel ciclo.

**Perché termina.** Ogni chiamata riguarda una cartella contenuta in quella precedente, e le cartelle hanno un numero finito di livelli.

```python Contare i file a ogni livello
def conta_file(cartella):
    totale = 0
    for elemento in cartella.values():
        if isinstance(elemento, dict):
            totale += conta_file(elemento)
        else:
            totale += 1
    return totale

corso = {
    "appunti.txt": 12,
    "esercizi": {"a.py": 3, "b.py": 5, "vecchi": {"c.py": 4}},
    "foto": {},
}
print(conta_file(corso))
>>> uscita
4
```

I quattro file sono `appunti.txt`, `a.py`, `b.py` e `c.py`. La funzione ha attraversato tre livelli, e nel codice compare un ciclo solo.
:::

::: esempio Somma ricorsiva delle cifre
Scrivere una funzione che sommi le cifre di un numero intero positivo, per esempio $4725\to 18$.

**Il problema più piccolo.** Togliendo l'ultima cifra resta un numero più corto: $472$. La somma cercata è quella di $472$ più l'ultima cifra, $5$.

**Le operazioni.** L'ultima cifra è il resto della divisione per $10$; il numero accorciato è il quoziente intero.

**Il caso base.** Un numero di una cifra è già la propria somma.

```python La somma delle cifre
def somma_cifre(n):
    if n < 10:
        return n
    return somma_cifre(n // 10) + n % 10

print(somma_cifre(4725))
>>> uscita
18
```

**La traccia.** `4725` chiama `472`, che chiama `47`, che chiama `4`. La risposta $4$ risale: $4+7=11$, poi $11+2=13$, poi $13+5=18$.
:::

## Gli errori tipici {#errori}

::: errore Caso base omesso
Se nessun caso risponde direttamente, la catena di chiamate continua finché la memoria riservata alla pila si esaurisce. Python interrompe il programma con l'errore `RecursionError`.

```python Senza caso base
def conto(n):
    return conto(n - 1)

try:
    conto(3)
except RecursionError:
    print("pila esaurita")
>>> uscita
pila esaurita
```
:::

::: errore Caso base irraggiungibile
Il caso base può esistere e restare irraggiungibile. La funzione `fattoriale` chiamata con $-1$ passa a $-2$, $-3$ e così via, allontanandosi da $0$. Con $2{,}5$ passa a $1{,}5$, $0{,}5$, $-0{,}5$ e salta lo zero. Conviene controllare l'argomento prima di cominciare, oppure scrivere la condizione in modo che nessun valore possa sfuggire.
:::

::: errore Valore restituito non utilizzato
Una chiamata ricorsiva restituisce un valore, e quel valore va usato. Scrivere `somma_cifre(n // 10)` su una riga isolata, senza `return` e senza assegnamento, esegue il calcolo e ne butta via il risultato. L'errore è insidioso perché il programma termina regolarmente e restituisce `None`.
:::

## Esercizi {#esercizi}

::: esercizio Traccia di una funzione ricorsiva [base]
Che cosa restituisce `f(3)`, e quante chiamate vengono aperte?

```python Una funzione da seguire
def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)

print(f(10))
>>> uscita
55
```
>>> soluzione
**La discesa.** `f(3)` aspetta `f(2)`, che aspetta `f(1)`, che aspetta `f(0)`.
---
**La risalita.** `f(0)` restituisce $0$. Quindi `f(1)` $=1+0=1$, `f(2)` $=2+1=3$, `f(3)` $=3+3=6$.
---
**Le chiamate.** Sono quattro: gli argomenti $3$, $2$, $1$, $0$. La funzione somma i numeri da $1$ a $n$: per $n=10$ dà infatti $55$.
:::

::: esercizio Dominio di terminazione [base]
Una funzione `g` restituisce $1$ se $n=1$, altrimenti $n\cdot g(n-2)$. Per quali interi $n$ termina? Che cosa calcola quando termina?
>>> soluzione
**I dispari positivi.** Partendo da $7$ si passa per $5$, $3$ e $1$: il caso base viene raggiunto. Accade per ogni $n$ dispari positivo.
---
**I pari.** Partendo da $6$ si passa per $4$, $2$, $0$, $-2$: il valore $1$ viene saltato, e le chiamate continuano senza fine. Lo stesso accade ai numeri negativi.
---
**Che cosa calcola.** Il prodotto dei dispari fino a $n$: $g(7)=7\cdot 5\cdot 3\cdot 1=105$. Per comprendere i pari basta aggiungere un secondo caso base, per esempio $g(0)=1$.
:::

::: esercizio Ordine fra stampa e chiamata [medio]
Due funzioni differiscono soltanto per la posizione di `print`. Che cosa stampano con $n=3$?

```python Due posizioni per la stessa riga
def prima(n):
    if n > 0:
        print(n, end=" ")
        prima(n - 1)

def dopo(n):
    if n > 0:
        dopo(n - 1)
        print(n, end=" ")

prima(5)
print()
dopo(5)
>>> uscita
5 4 3 2 1 
1 2 3 4 5
```
>>> soluzione
**La prima funzione.** Stampa durante la discesa: ogni chiamata scrive il suo numero e poi delega. Con $n=3$ esce `3 2 1`.
---
**La seconda funzione.** Stampa durante la risalita: ogni chiamata delega e scrive soltanto quando la risposta è tornata. Con $n=3$ esce `1 2 3`.
---
**La regola.** Ciò che precede la chiamata ricorsiva avviene in ordine di apertura, ciò che la segue in ordine di chiusura. È la stessa ragione per cui le moltiplicazioni del fattoriale cominciano dal numero più piccolo.
:::

::: esercizio Inversione ricorsiva di una stringa [medio]
Scrivi una funzione ricorsiva che rovesci una stringa, e segui l'esecuzione con `"roma"`.
>>> soluzione
**Il problema più piccolo.** Se si sa rovesciare la stringa senza il primo carattere, basta aggiungere quel carattere in fondo.
---
**Il caso base.** La stringa vuota è uguale alla propria rovesciata.
---
**Il codice.**

```python Rovesciare una stringa
def rovescia(s):
    if s == "":
        return ""
    return rovescia(s[1:]) + s[0]

print(rovescia("roma"))
>>> uscita
amor
```
---
**La traccia.** Le chiamate ricevono `roma`, `oma`, `ma`, `a` e la stringa vuota. Al ritorno si formano `a`, `am`, `amo`, `amor`.
:::

::: esercizio Salite di una scala a passi di uno o due [avanzato]
Una scala ha $n$ gradini e a ogni passo se ne possono salire uno o due. In quanti modi si arriva in cima? Trova una definizione ricorsiva e calcola il risultato per $n=5$.
>>> soluzione
**L'ultimo passo.** Per arrivare al gradino $n$ si parte dal gradino $n-1$, con un passo da uno, oppure dal gradino $n-2$, con un passo da due. I due casi si escludono e coprono tutte le possibilità.
---
**La definizione.** Detto $s(n)$ il numero di modi, $s(n)=s(n-1)+s(n-2)$ per $n\ge 2$.
---
**I casi base.** $s(1)=1$. Per $n=0$ si è già in cima, e c'è un solo modo di restare dove si è: $s(0)=1$.
---
**Il calcolo.** $s(2)=2$, $s(3)=3$, $s(4)=5$, $s(5)=8$. È la successione di Fibonacci spostata di un posto. Il ragionamento sull'ultimo passo è il modo più comune per trovare una definizione ricorsiva in un problema di conteggio.
:::

## Hai capito? {#domande}

::: domanda Conseguenze dell'eliminazione del caso base
Che cosa accade se da una funzione ricorsiva corretta si elimina il caso base?
( ) Il risultato diventa sbagliato di uno. | Il risultato manca del tutto: senza una chiamata che risponde da sola nessuna risposta può tornare indietro.
(x) Le chiamate si aprono finché la pila si esaurisce. | Il caso base è l'unico punto in cui la discesa si ferma. Senza di esso ogni chiamata ne apre un'altra.
( ) La funzione diventa più lenta e dà lo stesso risultato. | Il tempo è l'aspetto secondario: la funzione smette di terminare.
:::

::: domanda Profondità massima della pila
Durante il calcolo del fattoriale di $5$, quante chiamate sono aperte nel momento in cui viene raggiunto il caso base?
( ) Una, perché le precedenti sono già concluse. | Le precedenti aspettano la risposta di quella successiva: restano tutte aperte.
( ) Cinque. | Mancherebbe la chiamata del caso base. Gli argomenti vanno da $5$ a $0$, e sono sei.
(x) Sei. | Sono aperte le chiamate con argomento $5$, $4$, $3$, $2$, $1$ e $0$. La profondità è $n+1$.
:::

::: domanda Ambiente locale di ogni chiamata
Durante l'esecuzione di `fattoriale(4)` esistono più chiamate con una variabile di nome `n`. Come fanno a restare distinte?
(x) Ogni chiamata ha il proprio record di attivazione, con la sua `n`. | Il nome è lo stesso, lo spazio di memoria è diverso. Quando una chiamata si chiude, quella sotto ritrova il proprio valore intatto.
( ) Il valore di `n` viene sovrascritto e poi ricalcolato al ritorno. | Se fosse così, dopo il ritorno di `fattoriale(0)` tutte le chiamate avrebbero $n=0$ e il prodotto sarebbe zero.
( ) Python cambia il nome alle variabili. | Il nome resta `n`. A distinguerle è la posizione nella pila.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una funzione ricorsiva risolve un problema delegando a sé stessa casi più piccoli dello stesso tipo.
- Servono un caso base che risponda direttamente e un passo che si avvicini sempre al caso base.
- Le chiamate aperte formano una pila; ognuna conserva le proprie variabili.
- Ciò che sta prima della chiamata ricorsiva avviene in discesa, ciò che sta dopo in risalita.
- La ricorsione è la scelta naturale quando i dati hanno una struttura che si ripete dentro sé stessa.
:::

**Prima di questa lezione** servono funzioni, condizioni e cicli, che appartengono alla stazione *Fondamenti di programmazione*.

**Dopo questa lezione**: [Ricorsione e induzione](unit:ricorsione-2), dove si impara a dimostrare che una funzione ricorsiva è corretta e a contare i suoi passi.

**Per provare il codice**: i programmi di questa lezione si possono modificare ed eseguire in [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/lab.html?linguaggio=python).

**Per approfondire**: T. Cormen, C. Leiserson, R. Rivest e C. Stein, *Introduction to Algorithms*; H. Abelson e G. J. Sussman, *Structure and Interpretation of Computer Programs*, primo capitolo.
