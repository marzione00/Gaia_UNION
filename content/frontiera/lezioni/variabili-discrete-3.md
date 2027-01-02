---
unit: variabili-discrete-3
titolo: Scelta del modello probabilistico
sottotitolo: Scomporre un conteggio in domande da sì o no
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Problema del collezionista
In ogni pacco di biscotti c'è una figurina, scelta a caso fra sei. Quanti pacchi bisogna comprare, in media, per completare la serie? Sei sono il minimo. Dodici? Venti?
:::

Affrontato di petto, il problema è scoraggiante: bisognerebbe scrivere la probabilità di finire dopo sei, sette, otto pacchi, e sommare una serie complicata. Esiste una strada breve, che non richiede la distribuzione. Si spezza il numero cercato in parti semplici, si calcola la media di ciascuna e si sommano. La linearità garantisce il risultato anche quando le parti si influenzano a vicenda. Accanto a questo trucco serve un secondo strumento: poche domande da porsi per capire quale legge descrive un conteggio.

## L'idea in parole {#idea}

::: idea Un interruttore per ogni possibilità
Per contare quante cose accadono si dà a ognuna un interruttore, che vale uno se la cosa accade e zero altrimenti. Il conteggio è la somma degli interruttori accesi. La media di un interruttore è semplicemente la probabilità che si accenda, e la media del conteggio è la somma di queste probabilità.
:::

È come chiedere a ogni inquilino di un palazzo se è in casa, senza domandarsi chi esce insieme a chi. Se ciascuno è in casa metà del tempo, in media è in casa metà del palazzo, anche quando le famiglie si spostano in blocco.

L'analogia ha due limiti.

- La media ignora i legami fra gli inquilini, la varianza li sente tutti. Se le famiglie si muovono in blocco il numero di presenti oscilla molto di più.
- La media sola lascia aperta la domanda sulla forma. Per le probabilità dei singoli valori serve conoscere la legge.

## L'esperimento guidato {#esperimento}

::: previsione Numero medio di punti fissi
Cento invitati lasciano il cappello all'ingresso. All'uscita i cappelli vengono restituiti completamente a caso. Quanti invitati, in media, ricevono il proprio?
( ) Quasi zero.
(x) Uno.
( ) Dieci.
( ) Cinquanta.
>>> esito
Un interruttore per invitato: si accende con probabilità $\tfrac1{100}$. La somma delle cento medie è $100\cdot\tfrac1{100}=1$. Con un milione di invitati la risposta sarebbe la stessa. Gli interruttori sono legati fra loro, perché se novantanove hanno il proprio cappello ce l'ha anche il centesimo, e la media se ne disinteressa.
:::

::: laboratorio leggi
{"legge":"geometrica","p":0.5,"intervallo":[1,2]}
---
Hai già tre figurine su sei: ogni pacco ne porta una nuova con probabilità $\tfrac12$. La legge geometrica dice quanti pacchi servono per la prossima. Leggi la media, poi abbassa $p$ come se l'album si riempisse, fino a $0{,}1667$ per l'ultima figurina.
:::

Con tre figurine mancanti la media è di due pacchi, e in tre casi su quattro due bastano. Per l'ultima figurina la media sale a sei. L'album si riempie in fretta all'inizio e con lentezza esasperante alla fine: le sei attese medie sono $1$, $1{,}2$, $1{,}5$, $2$, $3$ e $6$, e la loro somma, $14{,}7$, è la risposta al problema. L'ultima figurina, da sola, costa quanto le prime quattro messe insieme e un po' di più.

## Il formalismo {#formalismo}

::: definizione Indicatrice
L'**indicatrice** di un evento $A$ è la variabile $\mathbf 1_A$ che vale $1$ se $A$ accade e $0$ altrimenti. Vale $E(\mathbf 1_A)=P(A)$.
:::

::: legge Valore atteso di un conteggio
Se $N$ è il numero di eventi che accadono fra $A_1,\dots,A_n$, allora $E(N)=P(A_1)+\dots+P(A_n)$, qualunque sia la dipendenza fra gli eventi.
:::

::: lettura Le attese dell'album
{"w":430,"h":248,"items":[{"t":"rect","vuoto":true,"p":[46,169,40,27],"c":"force","r":3,"parte":"a"},{"t":"text","p":[66,161],"s":"1","size":15,"c":"force","parte":"a"},{"t":"text","p":[66,215],"s":"1ª","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[106,163.6,40,32.4],"c":"accent","r":3,"parte":"t"},{"t":"text","p":[126,155.6],"s":"1,2","size":15,"c":"accent","parte":"t"},{"t":"text","p":[126,215],"s":"2ª","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[166,155.5,40,40.5],"c":"accent","r":3,"parte":"t"},{"t":"text","p":[186,147.5],"s":"1,5","size":15,"c":"accent","parte":"t"},{"t":"text","p":[186,215],"s":"3ª","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[226,142,40,54],"c":"accent","r":3,"parte":"t"},{"t":"text","p":[246,134],"s":"2","size":15,"c":"accent","parte":"t"},{"t":"text","p":[246,215],"s":"4ª","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[286,115,40,81],"c":"accent","r":3,"parte":"t"},{"t":"text","p":[306,107],"s":"3","size":15,"c":"accent","parte":"t"},{"t":"text","p":[306,215],"s":"5ª","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[346,34,40,162],"c":"force3","r":3,"parte":"z"},{"t":"text","p":[366,26],"s":"6","size":15,"c":"force3","parte":"z"},{"t":"text","p":[366,215],"s":"6ª","size":14,"c":"muted"},{"t":"line","p":[30,196,410,196],"c":"ax","w":1.6},{"t":"text","p":[36,237],"s":"pacchi in media per ogni figurina nuova","size":14,"c":"muted","a":"start"}]}
---
$$E(T)=\parte{a}{\frac66}+\frac65+\frac64+\frac63+\frac62+\parte{z}{\frac61}=\parte{t}{14{,}7}$$

[a] $\tfrac66$ : la prima figurina è sempre nuova: un pacco
[z] $\tfrac61$ : per l'ultima serve proprio quella: probabilità $\tfrac16$, attesa sei
[t] $14{,}7$ : la somma delle sei attese geometriche
:::

Per scegliere la legge bastano quattro domande, nell'ordine.

1. Il numero di prove è fissato prima, e si contano i successi? Prove indipendenti con la stessa $p$: binomiale.
2. Si contano i successi estraendo senza rimettere, da un insieme piccolo? Ipergeometrica.
3. Si prosegue fino al primo successo? Geometrica.
4. Si contano eventi rari e indipendenti in un tempo o in uno spazio? Poisson.

::: definizione Legge ipergeometrica
Da $N$ oggetti, dei quali $K$ speciali, se ne estraggono $n$ senza rimetterli. Il numero $X$ di oggetti speciali estratti ha $P(X=k)=\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$ e media $n\,\tfrac KN$.
:::

La media è la stessa della binomiale con $p=\tfrac KN$: lo dicono le indicatrici, che ignorano la dipendenza. La varianza è più piccola del fattore $\tfrac{N-n}{N-1}$, perché ogni estrazione toglie una possibilità alle successive. Con $n=N$ si estrae tutto, e l'incertezza sparisce.

::: approfondimento Conteggio degli elementi assenti
Le indicatrici risolvono anche problemi in cui l'oggetto da contare è un'assenza. Quante figurine diverse si hanno dopo $m$ pacchi? Ogni figurina manca con probabilità $\left(\tfrac56\right)^m$, quindi in media se ne hanno $6\left(1-\left(\tfrac56\right)^m\right)$: con dodici pacchi circa $5{,}3$. Lo stesso conto dice quante specie di uccelli si sono viste dopo un certo numero di avvistamenti, quante parole diverse contiene un testo, quanti posti di una tabella restano vuoti. Gli ecologi lo usano al contrario: dal numero di specie viste una volta sola stimano quante ne restano da scoprire.
:::

## Le dimostrazioni {#dimostrazione}

**La media di un conteggio.** $N=\mathbf 1_{A_1}+\dots+\mathbf 1_{A_n}$. Per la linearità $E(N)=\sum_iE(\mathbf 1_{A_i})$, ed $E(\mathbf 1_{A_i})=1\cdot P(A_i)+0\cdot(1-P(A_i))=P(A_i)$. $\square$

**L'album di $n$ figurine.** Quando ne mancano $j$, un pacco ne porta una nuova con probabilità $\tfrac jn$, e l'attesa è geometrica con media $\tfrac nj$. Il totale ha media $\sum_{j=1}^n\tfrac nj=n\left(1+\tfrac12+\dots+\tfrac1n\right)$. $\square$

**La varianza dei cappelli.** Con $I_i$ indicatrice dell'invitato $i$, $E(N^2)=\sum_iE(I_i)+\sum_{i\ne j}E(I_iI_j)$. I due invitati $i$ e $j$ hanno entrambi il proprio cappello con probabilità $\tfrac1{n(n-1)}$, e le coppie ordinate sono $n(n-1)$. Quindi $E(N^2)=1+1=2$ e $\operatorname{Var}(N)=2-1^2=1$. Media e varianza sono uguali, come in una legge di Poisson di media uno, alla quale infatti $N$ si avvicina al crescere di $n$. $\square$

## Esempi svolti {#esempi}

::: esempio Numero medio di alternanze
Una moneta equa viene lanciata dieci volte. In media, quante volte il risultato cambia rispetto al lancio precedente?

**Gli interruttori.** Uno per ogni coppia di lanci vicini: sono nove.

**La probabilità.** Due lanci vicini sono diversi con probabilità $\tfrac12$.

**La media.** $\tfrac92=4{,}5$. Chi inventa una sequenza «a caso» ne mette di solito sei o sette, e si fa scoprire.
:::

::: esempio Probabilità di un ambo
Su ogni ruota del lotto si estraggono $5$ numeri fra $90$. Chi gioca due numeri vince se escono entrambi, e riceve $250$ volte la puntata. Quanto è probabile, e quanto rende in media un euro?

**La legge.** Ipergeometrica: $\binom52$ coppie vincenti su $\binom{90}{2}$. $\tfrac{10}{4005}=\tfrac1{400{,}5}$.

**Il ritorno.** $\tfrac{250}{400{,}5}\approx 0{,}62$ euro per ogni euro giocato.

**Il confronto.** La roulette rende $0{,}97$. Un premio grande e raro nasconde meglio una perdita.
:::

::: esempio Legge ipergeometrica per un controllo
In un lotto di $50$ pezzi $4$ sono difettosi. Se ne controllano $5$. Quanto è probabile non trovarne nessuno?

**Esatta.** $\dfrac{\binom{46}{5}}{\binom{50}{5}}=\dfrac{46\cdot45\cdot44\cdot43\cdot42}{50\cdot49\cdot48\cdot47\cdot46}\approx 0{,}647$.

**Con la binomiale.** $0{,}92^5\approx 0{,}659$: vicina, perché cinque su cinquanta sono pochi.

**La lettura.** In due casi su tre il lotto passa il controllo con quattro difettosi dentro. Un campione piccolo vede poco.
:::

Il programma compra pacchi per ventimila album e confronta la media con la formula.

```python L'album, simulato e calcolato
import random

def pacchi(n):
    viste, conto = set(), 0
    while len(viste) < n:
        viste.add(int(random.random() * n))
        conto += 1
    return conto

random.seed(6)
prove = [pacchi(6) for _ in range(20000)]
media = sum(prove) / len(prove)
formula = sum(6 / j for j in range(1, 7))
print(f"{media:.1f} {formula:.1f}")
print("oltre 20 pacchi:", round(sum(t > 20 for t in prove) / 20000, 2))
print("album da 100:", round(sum(100 / j for j in range(1, 101))))
>>> uscita
14.7 14.7
oltre 20 pacchi: 0.15
album da 100: 519
```

Un album da cento figurine richiede in media più di cinquecento pacchi. Gli scambi fra amici esistono per questo.

## Gli errori tipici {#errori}

::: errore Distribuzione completa calcolata senza necessità
Se la domanda chiede soltanto un numero medio, le indicatrici evitano quasi tutto il lavoro. La distribuzione completa serve per domande del tipo «quanto è probabile superare venti?».
:::

::: errore Covarianze omesse nella varianza
$\operatorname{Var}(N)=\sum\operatorname{Var}(I_i)$ vale con eventi indipendenti. Negli altri casi si aggiungono i termini con le coppie, come nel conto dei cappelli.
:::

::: errore Grandezza fissata e grandezza casuale
«Dieci lanci, quante teste?» e «quanti lanci per dieci teste?» sembrano simili. Nella prima è fissato il numero di prove, nella seconda quello dei successi, e le leggi sono diverse.
:::

## Esercizi {#esercizi}

::: esercizio Riconoscimento di quattro leggi [base]
Indica la legge. (a) Telefonate in un'ora a un piccolo ufficio. (b) Assi in cinque carte da un mazzo di $52$. (c) Rigori segnati su otto, ognuno con probabilità $0{,}75$. (d) Concorsi tentati prima di vincerne uno.
>>> soluzione
**(a)** Poisson: molte persone, ciascuna con una piccola probabilità di chiamare.
---
**(b)** Ipergeometrica, con $N=52$, $K=4$, $n=5$.
---
**(c)** Binomiale con $n=8$, se i tiri sono indipendenti. **(d)** Geometrica, se la probabilità resta la stessa.
:::

::: esercizio Coppie con lo stesso compleanno [base]
In una classe di $30$ persone, quante coppie festeggiano in media lo stesso giorno?
>>> soluzione
**Gli interruttori.** Uno per coppia: $\binom{30}{2}=435$, ciascuno acceso con probabilità $\tfrac1{365}$.
---
**La media.** $\tfrac{435}{365}\approx 1{,}19$.
:::

::: esercizio Numero medio di inversioni [medio]
Dieci libri numerati vengono messi in fila a caso. Un'inversione è una coppia in cui il numero maggiore sta prima del minore. Quante ce ne sono in media?
>>> soluzione
**Le coppie.** $\binom{10}{2}=45$, e ognuna è invertita con probabilità $\tfrac12$.
---
**La media.** $22{,}5$.
---
**L'uso.** È il numero medio di scambi fra vicini che un ordinamento per inserzione compie: in generale $\tfrac{n(n-1)}4$.
:::

::: esercizio Costo di metà collezione [medio]
Un album ha $100$ figurine. Quanti pacchi servono in media per averne $50$ diverse? E per le altre $50$? Usa $1+\tfrac12+\dots+\tfrac1{100}\approx 5{,}187$ e $1+\tfrac12+\dots+\tfrac1{50}\approx 4{,}499$.
>>> soluzione
**La prima metà.** Le mancanti vanno da $100$ a $51$: $100\,(5{,}187-4{,}499)\approx 69$ pacchi.
---
**La seconda.** $100\cdot 4{,}499\approx 450$.
---
**Il confronto.** Più di sei volte tanto per lo stesso numero di figurine.
:::

::: esercizio Aggiornamenti del massimo in una lista [avanzato]
Un programma scorre una lista di $n$ numeri diversi in ordine casuale e tiene il massimo trovato finora. Quante volte lo aggiorna, in media, contando la prima? Calcola il valore per $n=1000$, sapendo che $1+\tfrac12+\dots+\tfrac1{1000}\approx 7{,}485$.
>>> soluzione
**L'interruttore.** Al posto $k$ c'è un aggiornamento se il numero è il più grande fra i primi $k$.
---
**La probabilità.** Il più grande dei primi $k$ è in ciascuno dei $k$ posti con la stessa probabilità: $\tfrac1k$.
---
**La media.** $1+\tfrac12+\dots+\tfrac1n$. Per mille numeri circa $7{,}5$ aggiornamenti.
---
**La lettura.** La stessa somma dell'album. Anche i record sportivi diventano sempre più rari per questa ragione, a parità di atleti.
:::

## Hai capito? {#domande}

::: domanda Linearità senza indipendenza
La formula $E(N)=\sum P(A_i)$ richiede che gli eventi siano indipendenti?
( ) Sì, altrimenti si conta due volte. | Il rischio di contare due volte riguarda la probabilità dell'unione; qui si vuole proprio il numero di eventi.
(x) No, vale sempre. | Viene dalla linearità, che è priva di ipotesi.
( ) Soltanto se sono disgiunti. | Se fossero disgiunti $N$ varrebbe al massimo uno.
:::

::: domanda Estrazioni senza reinserimento
Da un'urna con $10$ palline, $5$ bianche, se ne estraggono $5$. Rispetto all'estrazione con reimmissione, il numero di bianche ha:
( ) La stessa media e varianza maggiore. | Ogni bianca estratta rende meno probabile la successiva, e questo frena gli estremi.
( ) Media minore. | Ogni estrazione, presa da sola, dà una bianca con probabilità $\tfrac12$.
(x) La stessa media e varianza minore. | Il fattore è $\tfrac{N-n}{N-1}=\tfrac59$.
:::

::: domanda Attesa dell'ultima figurina
Manca una sola figurina su sei. Si sono già comprati dieci pacchi inutili. Quanti ne servono ancora in media?
(x) Sei. | L'attesa geometrica è priva di memoria.
( ) Meno di sei, perché ormai deve uscire. | I pacchi ignorano quelli già aperti.
( ) Sedici. | Sedici è la media del totale, compresi i dieci già comprati.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per un numero medio: un'indicatrice per possibilità, poi si sommano le probabilità.
- La dipendenza cambia la varianza e lascia intatta la media.
- Per scegliere la legge ci si chiede che cosa è fissato e che cosa si conta.
- Completare una raccolta di $n$ oggetti richiede $n\left(1+\tfrac12+\dots+\tfrac1n\right)$ prove in media.
:::

**Prima di questa lezione**: [Varianza e principali leggi discrete](unit:variabili-discrete-2).

**Dopo questa lezione**: [Occupazioni, tentativi, collisioni](unit:variabili-discrete-4).

**Per approfondire**: M. Mitzenmacher ed E. Upfal, *Probability and Computing*, il capitolo 2; R. L. Graham, D. E. Knuth e O. Patashnik, *Matematica discreta*, il capitolo sulla probabilità.
