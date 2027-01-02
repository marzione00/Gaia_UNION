---
unit: ricorsione-3
titolo: Progettazione ricorsiva degli algoritmi
sottotitolo: Quattro domande, divide et impera, risultati da ricordare
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Numero di modi per formare un importo
Si ha a disposizione un numero illimitato di monete da $1$, $2$, $5$, $10$, $20$ e $50$ centesimi. In quanti modi diversi si può formare un euro?
:::

Elencare i casi a mano è impraticabile: sono migliaia. Sei cicli annidati, uno per ogni taglio, funzionerebbero, e andrebbero riscritti ogni volta che cambia l'insieme delle monete. Il problema ha però una struttura ripetitiva: dopo aver messo sul tavolo una moneta resta da pagare un importo più piccolo, con le stesse regole.

Le lezioni precedenti hanno mostrato come leggere una funzione ricorsiva e come dimostrare che è corretta. Questa affronta il passo più difficile, cioè trovarla quando si parte da un foglio bianco. Il metodo consiste in quattro domande da porsi sempre nello stesso ordine.

## L'idea in parole {#idea}

::: idea Una decisione, poi lo stesso problema
Per progettare una funzione ricorsiva si isola una decisione sola, quella che riduce il problema a problemi più piccoli dello stesso tipo. Si suppone che la funzione sappia già risolvere i più piccoli e ci si chiede come usare le loro risposte. Tutto il resto, livello dopo livello, si ripete da sé.
:::

Con le monete la decisione può essere: uso oppure evito il taglio più grande? Se lo uso, resta un importo minore con gli stessi tagli. Se lo evito, resta lo stesso importo con un taglio in meno. I due casi si escludono e insieme li coprono tutti: il numero di modi è la somma dei due.

Chi dirige un lavoro complesso procede in modo simile. Divide il compito in parti, le affida ad altri con la stessa descrizione del compito originale e si occupa soltanto di mettere insieme i risultati.

L'analogia ha due limiti.

- I collaboratori lavorano nello stesso momento. In un programma ordinario le chiamate si eseguono una dopo l'altra, quindi il guadagno viene dalla riduzione del problema.
- Due collaboratori che ricevono lo stesso incarico se ne accorgono parlando. Due chiamate identiche ripetono il calcolo senza saperlo, a meno che il programma tenga nota dei risultati.

## L'esperimento guidato {#esperimento}

La ricerca binaria applica il metodo nel modo più economico: una decisione, un problema solo, grande la metà.

::: previsione Ricerca binaria su undici elementi
L'elenco contiene $11$ numeri ordinati, da $3$ a $59$, e si cerca $40$, che manca. Quanti numeri dell'elenco vengono guardati prima di poterlo dire?
( ) Tutti e undici, perché bisogna essere sicuri.
( ) Sei, cioè la metà.
(x) Quattro.
( ) Uno.
>>> esito
Si guarda $31$, al centro: $40$ è più grande e si scarta la metà sinistra. Si guarda $48$, poi $37$, poi $42$. A quel punto l'intervallo è vuoto. Ogni sguardo dimezza ciò che resta: da $11$ a $5$, a $2$, a $1$, a nulla.
:::

::: laboratorio ricorsione
{"algoritmo":"ricerca","valori":{"x":40},"scelte":["ricerca"]}
---
Verifica la sequenza, poi cerca $37$ e $3$. Osserva che la pila cresce poco: una chiamata per ogni dimezzamento.
:::

Con l'ordinamento le decisioni cambiano. Si divide l'elenco in due metà, si ordinano entrambe e si fondono: qui i problemi più piccoli sono due, e servono tutti e due.

::: laboratorio ricorsione
{"algoritmo":"fusione","valori":{"n":8},"scelte":["fusione","ricerca"]}
---
Segui la discesa fino ai singoli elementi e poi la risalita. L'albero ha quattro livelli, e nessun nodo compare due volte: i problemi più piccoli sono tutti diversi.
:::

## Il formalismo {#formalismo}

::: metodo Schema di progettazione
1. **Qual è il problema, detto con precisione?** Si scrive che cosa riceve la funzione e che cosa restituisce, in una frase valida per ogni dimensione.
2. **Quali casi si risolvono subito?** Sono i casi base. Conviene partire dal più piccolo in assoluto: elenco vuoto, numero zero, importo zero.
3. **Quale decisione riduce il problema?** Si cercano problemi dello stesso tipo e strettamente più piccoli, che insieme coprano tutte le possibilità senza ripetizioni.
4. **Come si combinano le risposte?** Si suppone che le chiamate più piccole diano il risultato giusto e si scrive come ottenere quello cercato.
:::

Quando la riduzione divide i dati in parti di dimensione $n/b$, il metodo si chiama **divide et impera**. Il costo segue una ricorrenza che ha sempre la stessa forma.

::: lettura Il costo, livello per livello
{"w":470,"h":222,"items":[{"t":"rect","vuoto":true,"p":[26.0,22,316.0,32],"r":7,"c":"force","parte":"f"},{"t":"text","p":[184.0,43],"s":"8","size":15,"c":"ax"},{"t":"text","p":[366,43],"s":"1 × 8 = 8","size":15,"c":"force","a":"start","parte":"f"},{"t":"rect","vuoto":true,"p":[26.0,74,156.0,32],"r":7,"c":"force2","parte":"b"},{"t":"text","p":[104.0,95],"s":"4","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[186.0,74,156.0,32],"r":7,"c":"force2","parte":"b"},{"t":"text","p":[264.0,95],"s":"4","size":15,"c":"ax"},{"t":"text","p":[366,95],"s":"2 × 4 = 8","size":15,"c":"muted","a":"start"},{"t":"rect","vuoto":true,"p":[26.0,126,76.0,32],"r":7,"c":"body"},{"t":"text","p":[64.0,147],"s":"2","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[106.0,126,76.0,32],"r":7,"c":"body"},{"t":"text","p":[144.0,147],"s":"2","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[186.0,126,76.0,32],"r":7,"c":"body"},{"t":"text","p":[224.0,147],"s":"2","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[266.0,126,76.0,32],"r":7,"c":"body"},{"t":"text","p":[304.0,147],"s":"2","size":15,"c":"ax"},{"t":"text","p":[366,147],"s":"4 × 2 = 8","size":15,"c":"muted","a":"start"},{"t":"rect","vuoto":true,"p":[26.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[44.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[66.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[84.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[106.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[124.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[146.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[164.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[186.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[204.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[226.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[244.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[266.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[284.0,199],"s":"1","size":15,"c":"ax"},{"t":"rect","vuoto":true,"p":[306.0,178,36.0,32],"r":7,"c":"body"},{"t":"text","p":[324.0,199],"s":"1","size":15,"c":"ax"},{"t":"text","p":[366,199],"s":"8 × 1 = 8","size":15,"c":"muted","a":"start"},{"t":"line","p":[184,54,104,74],"c":"accent","w":2.6,"parte":"a"},{"t":"line","p":[184,54,264,74],"c":"accent","w":2.6,"parte":"a"}]}
---
$$T(n)=\parte{a}{2}\,\parte{b}{T(n/2)}+\parte{f}{n}$$

La figura riguarda la fusione di $8$ elementi: ogni livello costa in tutto $8$.
[a] $2$ : quanti problemi più piccoli si aprono a ogni passo
[b] $T(n/2)$ : il costo di ciascuno, su metà dei dati
[f] $n$ : il lavoro per combinare le risposte; fondere due elenchi ordinati richiede un passaggio su tutti gli elementi
:::

Il costo totale si legge dall'albero. I livelli sono circa $\log_2 n$, perché a ogni livello la dimensione si dimezza. Ogni livello lavora su tutti gli $n$ elementi, divisi in blocchi sempre più piccoli. Il prodotto è $n\log_2 n$. Per un milione di elementi si tratta di circa venti milioni di operazioni; un metodo che confronta ogni elemento con tutti gli altri ne richiede centinaia di miliardi.

Quando i problemi più piccoli si ripetono, l'albero contiene molte copie dello stesso calcolo. La funzione di Fibonacci ne è l'esempio più noto. Il rimedio è la **memorizzazione**: si conserva ogni risultato la prima volta che viene calcolato e lo si riusa.

```python Lo stesso calcolo con e senza memoria
def fib(n):
    global chiamate
    chiamate += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

def fib_memo(n, noti):
    global chiamate
    chiamate += 1
    if n < 2:
        return n
    if n not in noti:
        noti[n] = fib_memo(n - 1, noti) + fib_memo(n - 2, noti)
    return noti[n]

chiamate = 0
print(fib(20), "con", chiamate, "chiamate")
chiamate = 0
print(fib_memo(20, {}), "con", chiamate, "chiamate")
>>> uscita
6765 con 21891 chiamate
6765 con 39 chiamate
```

Per $n=40$ le chiamate senza memoria sono più di $331$ milioni, con la memoria $79$. La definizione matematica è la stessa: è cambiato soltanto il numero di volte in cui viene interrogata.

## La dimostrazione {#dimostrazione}

::: legge Costo dell'ordinamento per fusione
Se $n$ è una potenza di $2$, la ricorrenza $T(n)=2T(n/2)+n$ con $T(1)=0$ ha soluzione $T(n)=n\log_2 n$.
:::

**Dimostrazione.** Poniamo $n=2^k$ e procediamo per induzione su $k$.

*Base.* Per $k=0$ si ha $n=1$, e $1\cdot\log_2 1=0=T(1)$.

*Passo.* Supponiamo $T(2^k)=2^k\cdot k$. Allora

$$T(2^{k+1})=2\,T(2^k)+2^{k+1}=2\cdot 2^k k+2^{k+1}=2^{k+1}(k+1),$$

che è la formula con $k+1$ al posto di $k$. $\square$

Anche la correttezza si dimostra per induzione, questa volta forte, sulla lunghezza dell'elenco. Un elenco con al più un elemento è già ordinato. Per un elenco più lungo le due metà sono più corte, quindi per ipotesi le chiamate restituiscono due elenchi ordinati con gli stessi elementi. La fusione confronta i primi elementi rimasti e toglie il più piccolo. Quell'elemento è il minore fra tutti quelli ancora da sistemare, perché ciascuno dei due elenchi è ordinato. L'elenco finale nasce quindi in ordine e contiene tutti gli elementi.

## Esempi svolti {#esempi}

::: esempio Conteggio delle combinazioni di monete
Applicare le quattro domande al problema iniziale.

**Il problema.** `modi(importo, tagli)` restituisce il numero di modi di formare `importo` usando soltanto le monete dell'elenco `tagli`, ciascuna quante volte si vuole. L'ordine in cui si posano è irrilevante.

**I casi base.** Un importo uguale a zero si forma in un modo solo, senza monete. Se l'importo è negativo, oppure se i tagli sono finiti e l'importo è positivo, i modi sono zero.

**La decisione.** Si usa almeno una moneta del primo taglio, oppure nessuna.

**La combinazione.** I due casi si escludono, quindi i modi si sommano.

```python Contare i modi di pagare
def modi(importo, tagli):
    if importo == 0:
        return 1
    if importo < 0 or not tagli:
        return 0
    return modi(importo - tagli[0], tagli) + modi(importo, tagli[1:])

print(modi(10, [5, 2, 1]))
print(modi(100, [50, 20, 10, 5, 2, 1]))
>>> uscita
10
4562
```

**Perché termina.** A ogni chiamata diminuisce l'importo oppure il numero dei tagli, e nessuno dei due può scendere per sempre.

**Il controllo su un caso piccolo.** Per $10$ centesimi con tagli da $5$, $2$ e $1$: con due monete da $5$ c'è un modo; con una resta $5$, che si forma con zero, una o due monete da $2$, tre modi; senza monete da $5$ si usano da zero a cinque monete da $2$, sei modi. In tutto $1+3+6=10$.
:::

::: esempio Ordinamento per fusione in C++
Scrivere l'ordinamento in C++, seguendo le quattro domande.

**Il problema.** `ordina(v)` restituisce un elenco con gli stessi elementi di `v`, dal più piccolo al più grande.

**Il caso base.** Un elenco con zero o un elemento è già in ordine.

**La decisione.** Si divide a metà. Entrambe le metà sono strettamente più corte appena gli elementi sono almeno due.

**La combinazione.** Si confrontano i primi elementi dei due elenchi ordinati e si prende il minore, finché uno dei due si svuota; poi si aggiunge ciò che resta dell'altro.

```cpp Ordinamento per fusione
#include <iostream>
#include <vector>
using namespace std;

vector<int> fondi(const vector<int>& s, const vector<int>& d) {
    vector<int> r;
    size_t i = 0, j = 0;
    while (i < s.size() && j < d.size())
        r.push_back(s[i] <= d[j] ? s[i++] : d[j++]);
    while (i < s.size()) r.push_back(s[i++]);
    while (j < d.size()) r.push_back(d[j++]);
    return r;
}

vector<int> ordina(const vector<int>& v) {
    if (v.size() <= 1)
        return v;
    auto meta = v.begin() + v.size() / 2;
    return fondi(ordina({v.begin(), meta}), ordina({meta, v.end()}));
}

int main() {
    for (int x : ordina({38, 27, 43, 3, 9, 82, 10, 5}))
        cout << x << " ";
    cout << endl;
}
>>> uscita
3 5 9 10 27 38 43 82
```

Il segno `<=` nel confronto ha una conseguenza utile: a parità di valore passa prima l'elemento di sinistra, e gli elementi uguali conservano l'ordine di partenza. Un ordinamento con questa proprietà si dice **stabile**.
:::

## Gli errori tipici {#errori}

::: errore Conteggio ripetuto delle stesse combinazioni
Una prima idea per le monete è: scelgo una moneta qualunque, poi formo il resto. Il codice è breve e il risultato è sbagliato, perché conta $2+1$ e $1+2$ come modi diversi. Le possibilità considerate dalla decisione devono essere disgiunte. Procedere un taglio alla volta, senza mai tornare a un taglio già abbandonato, elimina le ripetizioni.
:::

::: errore Copia dei dati a ogni chiamata
In Python `v[1:]` costruisce un elenco nuovo e costa quanto la sua lunghezza. Una funzione che percorre un elenco di $n$ elementi passando ogni volta `v[1:]` esegue circa $n^2/2$ copie. Per dati grandi conviene passare gli indici degli estremi, come fa la ricerca binaria del laboratorio.
:::

::: errore Memorizzazione senza sottoproblemi ripetuti
La memorizzazione aiuta soltanto se gli stessi argomenti tornano più volte. Nell'ordinamento per fusione i sottoproblemi sono tutti diversi, e tenerne nota occupa spazio senza risparmiare tempo. Prima di aggiungere una memoria conviene disegnare l'albero per un caso piccolo e cercare i nodi uguali.
:::

## Esercizi {#esercizi}

::: esercizio Traccia di una ricerca binaria [base]
Nell'elenco $1,3,5,8,13,21,34,55$, con posizioni da $0$ a $7$, si cerca $21$. Quali posizioni vengono guardate, se il centro è la parte intera della media degli estremi?
>>> soluzione
**Primo passo.** Gli estremi sono $0$ e $7$, il centro è $3$. Il numero in posizione $3$ è $8$, minore di $21$: si continua a destra.
---
**Secondo passo.** Gli estremi sono $4$ e $7$, il centro è $5$. Il numero in posizione $5$ è $21$: trovato.
---
**Il conto.** Sono bastati due confronti. Il massimo, con otto elementi, è $\log_2 8+1=4$.
:::

::: esercizio Confronti in una fusione [base]
Fondi gli elenchi ordinati $2,5,9$ e $1,6,7,8$. Quanti confronti servono?
>>> soluzione
**La sequenza.** $2$ con $1$: passa $1$. $2$ con $6$: passa $2$. $5$ con $6$: passa $5$. $9$ con $6$, $7$ e $8$: passano $6$, $7$, $8$.
---
**La coda.** Il secondo elenco è vuoto e $9$ si aggiunge senza confronti. Il risultato è $1,2,5,6,7,8,9$.
---
**Il conto.** I confronti sono $6$. In generale sono al massimo la somma delle lunghezze meno uno, qui proprio $3+4-1=6$, perché ogni confronto sistema un elemento e l'ultimo si sistema da solo.
:::

::: esercizio Percorsi monotoni in una griglia [medio]
Da un angolo di una griglia si raggiunge l'angolo opposto muovendosi di un passo a destra o in basso, con $r$ passi in basso e $c$ a destra. Scrivi una definizione ricorsiva del numero di percorsi $p(r,c)$, calcola $p(3,3)$ e confronta il numero di chiamate con e senza memoria.
>>> soluzione
**La decisione.** L'ultimo passo arriva dall'alto oppure da sinistra: $p(r,c)=p(r-1,c)+p(r,c-1)$.
---
**I casi base.** Lungo un bordo il percorso è uno solo: $p(0,c)=p(r,0)=1$.
---
**Il calcolo.** $p(1,1)=2$, $p(1,2)=3$, $p(2,2)=6$, $p(1,3)=4$, $p(2,3)=p(1,3)+p(2,2)=10$, $p(3,3)=2\cdot 10=20$.
---
**Le chiamate.** Senza memoria l'albero ha una foglia per ogni percorso, quindi $20$ foglie. Un albero in cui ogni nodo interno ha due rami e le foglie sono $20$ ha $19$ nodi interni: in tutto $39$ chiamate. Con la memoria i calcoli diversi sono al massimo quanti gli incroci, $4\cdot 4=16$.
:::

::: esercizio Massimo per divisione a metà [medio]
Per trovare il massimo di un elenco si può dividere in due, trovare il massimo di ciascuna metà e confrontarli. Quanti confronti servono con $n$ elementi? Il metodo è migliore di un ciclo?
>>> soluzione
**La ricorrenza.** Un confronto per combinare, più quelli delle due metà: $T(n)=2T(n/2)+1$, con $T(1)=0$.
---
**La soluzione.** Per $n=2,4,8$ si ottiene $1,3,7$. Proviamo $T(n)=n-1$: $2(n/2-1)+1=n-1$. La formula è confermata.
---
**Il confronto.** Un ciclo usa esattamente $n-1$ confronti. Il guadagno è nullo, e la ricorsione aggiunge il costo delle chiamate.
---
**La ragione.** Per conoscere il massimo ogni elemento diverso dal massimo deve perdere almeno un confronto, quindi $n-1$ confronti sono inevitabili. Dividere a metà conviene quando la divisione permette di scartare qualcosa o di combinare in modo più economico.
:::

::: esercizio Algoritmo di Karatsuba [avanzato]
Due numeri di $n$ cifre si scrivono $x=a\cdot 10^{n/2}+b$ e $y=c\cdot 10^{n/2}+d$. Il prodotto richiede $ac$, $ad+bc$ e $bd$, cioè quattro prodotti più piccoli. Karatsuba osservò che $ad+bc=(a+b)(c+d)-ac-bd$. Verifica l'identità, applicala a $12\cdot 34$ e confronta i costi.
>>> soluzione
**L'identità.** $(a+b)(c+d)=ac+ad+bc+bd$. Sottraendo $ac$ e $bd$ resta $ad+bc$.
---
**L'esempio.** $a=1$, $b=2$, $c=3$, $d=4$: $ac=3$, $bd=8$, $(a+b)(c+d)=3\cdot 7=21$, quindi $ad+bc=21-3-8=10$. Il prodotto è $3\cdot 100+10\cdot 10+8=408$.
---
**Le ricorrenze.** Con quattro prodotti $T(n)=4T(n/2)+c\,n$; con tre $T(n)=3T(n/2)+c\,n$. A ogni livello i problemi si moltiplicano per $4$ oppure per $3$, e i livelli sono $\log_2 n$.
---
**Il confronto.** All'ultimo livello ci sono $4^{\log_2 n}=n^2$ problemi nel primo caso e $3^{\log_2 n}=n^{\log_2 3}\approx n^{1{,}585}$ nel secondo. Risparmiare un prodotto su quattro, ripetuto a ogni livello, cambia l'esponente. Per numeri di migliaia di cifre la differenza è decisiva.
:::

## Hai capito? {#domande}

::: domanda Condizioni per la memorizzazione
In quale situazione conservare i risultati delle chiamate fa risparmiare molto tempo?
( ) Nell'ordinamento per fusione, perché le chiamate sono tante. | Le chiamate sono tante e tutte su elenchi diversi: nessun risultato verrebbe riusato.
(x) Nel conteggio dei percorsi in una griglia, perché molti percorsi passano dallo stesso incrocio. | Il numero di percorsi da un incrocio serve più volte, e calcolarlo una volta sola riduce le chiamate da migliaia a poche decine.
( ) Nella ricerca binaria, perché l'elenco è ordinato. | La ricerca apre una sola catena di chiamate, ciascuna su un intervallo diverso.
:::

::: domanda Scelta della decisione ricorsiva
Per contare i modi di formare un importo qualcuno propone: «scelgo la prima moneta fra tutti i tagli, poi conto i modi per il resto». Che cosa produce?
( ) Il risultato corretto, con più chiamate. | Il risultato cambia: i casi considerati si sovrappongono.
(x) Il numero di sequenze ordinate di monete, più grande di quello cercato. | $2+1$ e $1+2$ vengono contati separatamente. La funzione risponde a una domanda diversa, quella in cui l'ordine conta.
( ) Una ricorsione senza fine. | L'importo diminuisce a ogni passo, quindi le chiamate terminano.
:::

::: domanda Costo per livelli di una ricorsione
Una funzione divide i dati in due metà, le risolve entrambe e poi combina i risultati con un lavoro costante, indipendente da $n$. Come cresce il costo?
( ) Come $n\log n$, come nell'ordinamento per fusione. | Nella fusione il lavoro di combinazione è proporzionale a $n$. Qui è costante.
( ) Come $\log n$, perché i dati si dimezzano. | Si dimezzano, e le metà da risolvere sono due: i problemi raddoppiano a ogni livello.
(x) Come $n$. | I problemi sono $1+2+4+\dots+n\approx 2n$, ciascuno con un costo costante. È il caso del massimo diviso a metà.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una funzione ricorsiva si progetta con quattro domande: il problema detto con precisione, i casi base, la decisione che riduce, la combinazione delle risposte.
- Le possibilità considerate dalla decisione devono essere disgiunte e coprire tutto.
- Nel divide et impera il costo si legge dall'albero: numero di livelli per lavoro di ogni livello.
- Se gli stessi sottoproblemi si ripetono, conservare i risultati può trasformare un costo esponenziale in uno piccolo.
- La ricorsione conviene quando riduce davvero il lavoro; altrimenti un ciclo è più semplice.
:::

**Prima di questa lezione**: [Ricorsione e induzione](unit:ricorsione-2).

**Dopo questa lezione**: [Strutture e linguaggi ricorsivi](unit:ricorsione-4), con espressioni, labirinti e figure che si ripetono.

**Per provare il codice**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/lab.html?linguaggio=python).

**Per approfondire**: J. Kleinberg e É. Tardos, *Algorithm Design*, i capitoli su divide et impera e programmazione dinamica.
