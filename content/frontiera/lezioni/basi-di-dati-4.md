---
unit: basi-di-dati-4
titolo: Transazioni
sottotitolo: Mille operazioni che si incrociano devono valere quanto le stesse operazioni una dopo l'altra, anche se la corrente manca a metà
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Aggiornamento perduto
Sul conto ci sono $100$ euro. Nello stesso istante arriva un versamento di $50$ e parte un pagamento di $30$. Ogni operazione legge il saldo, fa il conto, scrive il nuovo saldo. Alla fine sul conto ci sono $70$ euro invece di $120$. Nessuna delle due operazioni ha sbagliato un calcolo. Dove sono finiti gli altri cinquanta?
:::

Tutte e due hanno letto $100$. Il versamento ha scritto $150$, e il pagamento ci ha scritto sopra $70$, calcolato su un saldo ormai vecchio. Ognuna, da sola, è perfetta. A rompersi è il loro **intreccio**, e una banca ne ha migliaia al secondo.

## L'idea in parole {#idea}

::: idea Una stanza con la chiave
Per firmare un registro si entra in una stanza, si chiude a chiave, si legge, si scrive, si esce. Se c'è qualcuno dentro si aspetta. Nessuno vede un registro a metà, e il risultato è lo stesso che se le persone fossero passate una alla volta, in **qualche** ordine. Quale fosse l'ordine è indifferente.
:::

Una **transazione** è un gruppo di operazioni che vale come una sola: tutto o niente, e come se fosse sola. Il sistema può mescolarne quante ne vuole per andare più in fretta, purché il risultato sia indistinguibile da un'esecuzione in fila.

L'analogia ha due limiti.

- Una stanza sola farebbe la fila per tutto il paese. Le chiavi si danno per singolo conto, e allora due persone possono aspettarsi a vicenda, ciascuna con la chiave che serve all'altra.
- Chi esce dalla stanza ha finito. Un computer può spegnersi con la penna in mano, e il registro deve saper tornare a uno stato sensato.

## L'esperimento guidato {#esperimento}

::: previsione Intrecci equivalenti a un'esecuzione in serie
La prima transazione sposta $50$ dal conto $x$ al conto $y$. La seconda aggiunge $10$ a $x$. Gli eventi sono: la prima legge e scrive $x$, la seconda legge $x$, la prima legge e scrive $y$, la seconda scrive $x$. Il risultato vale quanto un'esecuzione in fila?
( ) No, perché sono mescolate.
(x) Sì, come se la prima fosse passata tutta prima della seconda.
( ) Sì, come se la seconda fosse passata prima.
( ) Dipende dalle cifre sui conti.
>>> esito
Su $x$ la prima ha già finito quando la seconda comincia. Su $y$ lavora soltanto la prima. Nessuna azione della seconda dovrebbe venire **prima** di una della prima. Si possono spostare le azioni su $y$ più indietro senza che nessuno se ne accorga, e le due diventano una dopo l'altra.
:::

::: laboratorio tabelle
{"vista":"storia","scelte":[{"nome":"un aggiornamento perduto","storia":"r1(x) r2(x) w1(x) w2(x)","dati":{"x":100},"quote":{"1":{"x":50},"2":{"x":-30}}},{"nome":"un intreccio innocuo","storia":"r1(x) w1(x) r2(x) r1(y) w1(y) w2(x)","dati":{"x":100,"y":100},"quote":{"1":{"x":-50,"y":50},"2":{"x":10}}},{"nome":"due ordini opposti","storia":"r1(x) w1(x) r2(x) w2(x) r2(y) w2(y) r1(y) w1(y)","dati":{"x":100,"y":100},"quote":{"1":{"x":-50,"y":50},"2":{"x":10,"y":10}}}]}
---
`r1(x)` vuol dire «la transazione $1$ legge $x$», `w` è la scrittura. Segui i valori, poi guarda le linee: uniscono due azioni che non si possono scambiare di posto. Nel terzo esempio quale delle due transazioni dovrebbe venire prima secondo $x$? E secondo $y$?
:::

Nel terzo esempio $x$ dice «prima la $1$», $y$ dice «prima la $2$». Nessun ordine le accontenta entrambe. Qui il risultato finale torna per caso, perché erano somme; se la seconda avesse aggiunto un interesse del dieci per cento i conti sarebbero sbagliati.

## Il formalismo {#formalismo}

::: definizione Transazione
Una **transazione** è una successione di letture e scritture che termina con una **conferma**, `COMMIT`, oppure con un **annullamento**, `ROLLBACK`. Il sistema garantisce quattro proprietà.

- **Atomicità**: tutte le sue modifiche, o nessuna.
- **Coerenza**: se le regole dichiarate valevano prima, valgono dopo.
- **Isolamento**: il risultato è come se le transazioni fossero passate una alla volta.
- **Durata**: dopo la conferma le modifiche sopravvivono a ogni guasto.
:::

Due azioni sono in **conflitto** se appartengono a transazioni diverse, riguardano lo stesso dato e almeno una è una scrittura. Scambiarle può cambiare il risultato. Due letture, o due azioni su dati diversi, si scambiano liberamente.

::: lettura Un aggiornamento perduto
{"w":420,"h":212,"items":[{"t":"text","p":[14,49],"s":"T₁","c":"force","size":17,"a":"start","parte":"a"},{"t":"text","p":[14,109],"s":"T₂","c":"force2","size":17,"a":"start","parte":"b"},{"t":"text","p":[14,169],"s":"x","c":"ax","size":17,"a":"start","parte":"x"},{"t":"line","p":[40,44,410,44],"c":"muted","w":1.2},{"t":"line","p":[40,104,410,104],"c":"muted","w":1.2},{"t":"circle","p":[84,44,6],"c":"force","parte":"a"},{"t":"text","p":[84,30],"s":"legge 100","c":"force","size":14,"parte":"a"},{"t":"line","p":[84,50,84,146],"c":"force","w":1.2,"dash":true,"parte":"a"},{"t":"circle","p":[176,104,6],"c":"force2","parte":"b"},{"t":"text","p":[176,90],"s":"legge 100","c":"force2","size":14,"parte":"b"},{"t":"line","p":[176,110,176,146],"c":"force2","w":1.2,"dash":true,"parte":"b"},{"t":"circle","p":[268,44,6],"c":"force","parte":"a"},{"t":"text","p":[268,30],"s":"scrive 150","c":"force","size":14,"parte":"a"},{"t":"line","p":[268,50,268,146],"c":"force","w":1.2,"dash":true,"parte":"a"},{"t":"circle","p":[360,104,6],"c":"force2","parte":"b"},{"t":"text","p":[360,90],"s":"scrive 70","c":"force2","size":14,"parte":"b"},{"t":"line","p":[360,110,360,146],"c":"force2","w":1.2,"dash":true,"parte":"b"},{"t":"text","p":[84,169],"s":"100","c":"ax","size":18,"parte":"x"},{"t":"text","p":[176,169],"s":"100","c":"ax","size":18,"parte":"x"},{"t":"text","p":[268,169],"s":"150","c":"ax","size":18,"parte":"x"},{"t":"text","p":[360,169],"s":"70","c":"force4","size":18,"parte":"x"},{"t":"text","p":[210,200],"s":"il più cinquanta è scomparso","c":"force4","size":14,"parte":"x"}]}
---
$$\parte{a}{r_1(x)}\;\;\parte{b}{r_2(x)}\;\;\parte{a}{w_1(x)}\;\;\parte{b}{w_2(x)}\qquad\Rightarrow\qquad\parte{x}{T_1\to T_2\to T_1}$$

[a] $T_1$ : il versamento: legge $100$, scrive $150$
[b] $T_2$ : il pagamento: ha letto $100$ prima della scrittura di $T_1$, e scrive $70$
[x] $T_1\to T_2\to T_1$ : $r_2$ viene prima di $w_1$, quindi $T_2$ prima di $T_1$; $r_1$ prima di $w_2$, quindi $T_1$ prima di $T_2$: un giro chiuso
:::

::: legge Serializzabilità per conflitti
Si disegni un nodo per transazione e una freccia $T_i\to T_j$ quando un'azione di $T_i$ precede un'azione di $T_j$ con cui è in conflitto. L'intreccio equivale a un'esecuzione in fila, scambiando azioni senza conflitto, **se e solo se** il grafo è privo di cicli. L'ordine in fila è un ordinamento del grafo. Un intreccio con questa proprietà si dice **serializzabile per conflitti**.
:::

**Come si ottiene.** Un metodo classico usa i lucchetti. Per leggere un dato si chiede un lucchetto condiviso, per scriverlo uno esclusivo. La regola in **due fasi** dice: dopo aver restituito un lucchetto non se ne chiedono altri. Basta questo a escludere i cicli. Può capitare però che due transazioni si aspettino a vicenda: il sistema se ne accorge e ne annulla una, che riprova. Un altro metodo, molto diffuso, conserva più **versioni** di ogni riga: chi legge vede una fotografia scattata all'inizio, e chi scrive può proseguire.

::: approfondimento Jim Gray e le transazioni
Negli anni Settanta Jim Gray, all'IBM, si chiese che cosa volesse dire **esattamente** che una base di dati funziona anche quando tutto intorno va storto. Con i suoi colleghi definì la transazione, la regola delle due fasi, i livelli di isolamento, e dimostrò con programmi veri che il prezzo era sopportabile. Chi preleva da uno sportello automatico si affida a quelle idee. Ricevette il premio Turing nel 1998. Il dibattito è continuato: quando i dati stanno in città diverse, garantire l'isolamento costa almeno un'andata e ritorno, e per anni molti sistemi hanno preferito rinunciarvi in cambio di velocità. Alcuni sono tornati indietro, dopo aver scoperto quanto è difficile scrivere un programma corretto senza.
:::

## Le dimostrazioni {#dimostrazione}

**Senza cicli si può mettere in fila.** Se il grafo è privo di cicli c'è una transazione $T$ senza frecce in arrivo: nessuna azione altrui in conflitto con le sue la precede. Le azioni di $T$ si possono allora spostare una per una fino all'inizio, scavalcando soltanto azioni che non sono in conflitto con loro. Restano le altre transazioni, con un grafo ancora senza cicli, e si ripete. $\square$

**Con un ciclo è impossibile.** Scambiare azioni senza conflitto lascia intatte tutte le frecce. In un'esecuzione in fila le frecce vanno dalle transazioni precedenti alle successive, quindi un ciclo manca. Un intreccio con un ciclo non può diventare un'esecuzione in fila. $\square$

**Le due fasi bastano.** Sia $T_i\to T_j$ una freccia, su un dato $x$. $T_j$ ha ottenuto il lucchetto su $x$ dopo che $T_i$ lo ha restituito. Si chiami $\ell_i$ l'istante in cui $T_i$ ottiene il suo ultimo lucchetto: per la regola viene prima di ogni restituzione, quindi $\ell_i<\ell_j$. Lungo un ciclo si avrebbe $\ell_1<\ell_2<\dots<\ell_1$, impossibile. $\square$

## Esempi svolti {#esempi}

::: esempio Bonifico atomico
Si spostano $80$ euro da Ada, che ne ha $100$, a Bruno. Poi si tenta di spostarne altri $80$. Il conto non può andare sotto zero.

**La prima volta.** Le due modifiche stanno in una transazione, che si conferma.

**La seconda.** Bruno riceve gli $80$, poi il prelievo viola la regola sul saldo. Annullando, sparisce **anche** l'accredito già fatto. Senza transazione Bruno se lo sarebbe tenuto.
:::

```sql Confermare e annullare
CREATE TABLE conti (chi TEXT PRIMARY KEY, saldo INTEGER CHECK (saldo >= 0));
INSERT INTO conti VALUES ('Ada', 100), ('Bruno', 100);

BEGIN;
UPDATE conti SET saldo = saldo + 80 WHERE chi = 'Bruno';
UPDATE conti SET saldo = saldo - 80 WHERE chi = 'Ada';
COMMIT;
SELECT * FROM conti;

BEGIN;
UPDATE conti SET saldo = saldo + 80 WHERE chi = 'Bruno';
UPDATE conti SET saldo = saldo - 80 WHERE chi = 'Ada';
SELECT * FROM conti;
ROLLBACK;
SELECT * FROM conti;
>>> uscita
chi | saldo
Ada | 20
Bruno | 180
Error: CHECK constraint failed: saldo >= 0
chi | saldo
Ada | 20
Bruno | 260
chi | saldo
Ada | 20
Bruno | 180
```

La seconda risposta, letta dentro la transazione, mostra lo stato a metà: Bruno ha già i soldi e Ada pure. Nessun altro lo vedrebbe. Dopo l'annullamento i saldi sono quelli di prima.

::: esempio Grafo delle precedenze
$r_1(x)\;r_2(y)\;w_2(x)\;r_3(x)\;w_1(z)\;w_3(y)$. L'intreccio è lecito? In quale ordine?

**I conflitti su $x$.** $r_1$ prima di $w_2$: $1\to2$. $w_2$ prima di $r_3$: $2\to3$. $r_1$ e $r_3$ sono due letture.

**Su $y$.** $r_2$ prima di $w_3$: $2\to3$. **Su $z$** c'è una azione sola.

**La sentenza.** Nessun ciclo: equivale a $1$, $2$, $3$ in fila.
:::

Il programma giudica gli intrecci con il grafo, poi conta quanti dei possibili mescolamenti di due transazioni sono leciti.

```python Giudicare gli intrecci
from itertools import combinations, permutations

def leggi(storia):
    return [(a[0], int(a[1]), a[3]) for a in storia.split()]

def ordine(azioni):
    frecce = {(a[1], b[1]) for a, b in combinations(azioni, 2)
              if a[1] != b[1] and a[2] == b[2] and "w" in a[0] + b[0]}
    tutte = sorted({a[1] for a in azioni})
    for p in permutations(tutte):
        if all(p.index(i) < p.index(j) for i, j in frecce):
            return p
    return None

for h in ("r1(x) r2(x) w1(x) w2(x)", "r1(x) w1(x) r2(x) r1(y) w1(y) w2(x)",
          "r1(x) r2(y) w2(x) r3(x) w1(z) w3(y)"):
    print(h, "->", ordine(leggi(h)))

T1 = leggi("r1(x) w1(x) r1(y) w1(y)")
T2 = leggi("r2(x) w2(x) r2(y) w2(y)")
totale, leciti = 0, 0
for posti in combinations(range(8), 4):
    a, b = iter(T1), iter(T2)
    storia = [next(a) if i in posti else next(b) for i in range(8)]
    totale += 1
    leciti += ordine(storia) is not None
print("mescolamenti:", totale, "leciti:", leciti)
>>> uscita
r1(x) r2(x) w1(x) w2(x) -> None
r1(x) w1(x) r2(x) r1(y) w1(y) w2(x) -> (1, 2)
r1(x) r2(y) w2(x) r3(x) w1(z) w3(y) -> (1, 2, 3)
mescolamenti: 70 leciti: 12
```

Dei settanta modi di mescolare due transazioni che toccano gli stessi due conti, soltanto dodici sono leciti. Affidarsi al caso, quando il traffico cresce, significa sbagliare più di quattro volte su cinque.

## Gli errori tipici {#errori}

::: errore Lettura e scrittura fuori da una transazione
Il programma legge il saldo, lo mostra a una persona, e un minuto dopo scrive il valore corretto. In mezzo può essere passato di tutto. Si scrive `SET saldo = saldo - 30`, che legge e scrive insieme, oppure si controlla al momento di scrivere che il valore letto sia ancora quello.
:::

::: errore Transazione aperta durante un'attesa
Una transazione che attende una risposta dalla rete o da un utente tiene fermi i lucchetti, e dietro di lei si forma la coda. Si prepara tutto prima, si apre, si scrive, si chiude.
:::

::: errore Isolamento completo presupposto
Per andare più in fretta molti sistemi usano, se nessuno dice altro, un livello più permissivo: per esempio garantiscono soltanto che si leggano dati confermati. Un aggiornamento può ancora perdersi. Il livello si sceglie, e va scelto sapendo che cosa si rischia.
:::

## Esercizi {#esercizi}

::: esercizio Conflitti in un intreccio [base]
In $r_1(x)\;w_2(x)\;r_1(y)\;w_2(y)$ elenca i conflitti e di' se l'intreccio è lecito. E in $r_1(x)\;w_2(x)\;w_2(y)\;r_1(y)$?
>>> soluzione
**Il primo.** Su $x$: $1\to2$. Su $y$: $1\to2$. Nessun ciclo: vale come $1$ poi $2$.
---
**Il secondo.** Su $x$: $1\to2$. Su $y$: $2\to1$. Un ciclo: la transazione $1$ ha visto metà del mondo prima e metà dopo.
:::

::: esercizio Riconoscimento della proprietà violata [base]
Per ciascun guaio di' quale delle quattro proprietà è violata: dopo un blackout un ordine confermato è scomparso; un totale è stato calcolato mentre un bonifico era a metà; una prenotazione ha occupato il posto senza registrare il pagamento; un voto fuori scala è entrato.
>>> soluzione
**Le prime due.** L'ordine scomparso viola la durata, il totale a metà l'isolamento.
---
**Le altre.** La prenotazione monca viola l'atomicità, il voto fuori scala la coerenza.
:::

::: esercizio Stallo fra due transazioni [medio]
La prima transazione sposta denaro da $x$ a $y$, la seconda da $y$ a $x$, entrambe con lucchetti in due fasi. Descrivi un intreccio in cui si bloccano. Proponi una regola che lo renda impossibile, e spiega perché funziona.
>>> soluzione
**Il blocco.** La prima prende $x$, la seconda prende $y$. La prima chiede $y$ e aspetta; la seconda chiede $x$ e aspetta. Per sempre, se nessuno interviene.
---
**La regola.** Si numerano i conti, e i lucchetti si chiedono sempre in ordine crescente.
---
**Perché.** In un giro di attese ciascuno aspetta un lucchetto con un numero più grande di quelli che ha. Lungo il giro i numeri crescerebbero sempre e tornerebbero al punto di partenza, impossibile.
:::

::: esercizio Registro a scrittura anticipata [medio]
Una base di dati scrive su un giornale ogni modifica **prima** di toccare le tabelle, e alla conferma scrive «confermata» e forza il giornale sul disco. Alla riaccensione che cosa si fa con le transazioni confermate, e con quelle a metà? Perché basta forzare il giornale, senza aspettare le tabelle?
>>> soluzione
**Confermate.** Si rifanno tutte le loro modifiche: alcune potevano essere ancora in memoria.
---
**A metà.** Si annullano, usando i valori vecchi conservati nel giornale.
---
**Perché basta.** Il giornale contiene tutto ciò che serve a ricostruire le tabelle. E si scrive **in fila**, molto più in fretta di tante pagine sparse. Una scrittura forzata può servire a cento transazioni insieme.
:::

::: esercizio Anomalia di scrittura asimmetrica [avanzato]
Un ospedale vuole sempre almeno un medico di guardia. Ada e Bruno lo sono, e chiedono insieme di smontare. Ogni transazione guarda una **fotografia** iniziale, vede due medici, conclude che si può, e toglie il proprio nome. Scrivono righe diverse, quindi il sistema a versioni accetta entrambe. Disegna il grafo dei conflitti, spiega perché il risultato è sbagliato, e proponi un rimedio.
>>> soluzione
**Le azioni.** Siano $a$ e $b$ le due righe. $T_1$ legge $a$ e $b$, scrive $a$. $T_2$ legge $a$ e $b$, scrive $b$. Le letture vedono i valori iniziali.
---
**Il grafo.** $T_1$ ha letto $b$ prima che $T_2$ lo scrivesse: $T_1\to T_2$. $T_2$ ha letto $a$ prima che $T_1$ lo scrivesse: $T_2\to T_1$. Un ciclo. In fila, la seconda avrebbe visto un medico solo e avrebbe rinunciato.
---
**Il rimedio.** Chiedere l'isolamento completo, che riconosce il giro e annulla una delle due. Oppure costringere le due transazioni a scrivere una riga **comune**, per esempio un contatore dei medici di guardia: la seconda scrittura entra in conflitto e viene respinta. $\square$
:::

## Hai capito? {#domande}

::: domanda Garanzia dell'isolamento
Due transazioni partono insieme, con isolamento completo. Quale risultato è garantito?
(x) Quello di uno dei due ordini in fila, senza sapere quale. | Se l'ordine conta, deve deciderlo il programma.
( ) La media dei due risultati possibili. | Uno dei due accade per intero.
( ) Quello della prima seguita dalla seconda. | Potrebbe essere anche l'ordine opposto.
:::

::: domanda Commutatività di due letture
Perché due letture dello stesso dato si possono scambiare?
(x) Perché nessuna delle due lo cambia, e ciascuna trova lo stesso valore. | Il conflitto richiede almeno una scrittura.
( ) Perché avvengono in transazioni diverse. | Anche due scritture possono stare in transazioni diverse.
( ) Perché le letture sono più veloci. | Conta l'effetto, qualunque sia la durata.
:::

::: domanda Annullamento di una transazione
Una transazione ha modificato tre righe e alla quarta incontra un errore. Che cosa vede chi legge dopo `ROLLBACK`?
(x) Le righe com'erano prima che cominciasse. | Tutto o niente.
( ) Le righe modificate, segnate come provvisorie. | Le modifiche annullate spariscono.
( ) Le prime tre modifiche. | L'atomicità non ammette risultati a metà.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una transazione è tutto o niente, isolata dalle altre, e dopo la conferma resiste ai guasti.
- Conflitto: stesso dato, transazioni diverse, almeno una scrittura.
- Un intreccio è lecito se il grafo dei conflitti è privo di cicli.
- Lucchetti in due fasi o versioni per l'isolamento, un giornale per la durata.
:::

**Prima di questa lezione**: [Indici e piani di esecuzione](unit:basi-di-dati-3), [Creazione dei processi e scrittura sicura dei file](unit:sistemi-operativi-4).

**Dopo questa lezione**: [Gradi, cammini, alberi](unit:grafi-e-alberi-2) per i grafi senza cicli, [Basi di dati, ordini, paradossi](unit:insiemi-e-relazioni-4) per metterli in ordine.

**Per approfondire**: J. Gray e A. Reuter, *Transaction Processing: Concepts and Techniques*; M. Kleppmann, *Designing Data-Intensive Applications*, il capitolo sulle transazioni.
