---
unit: costo-degli-algoritmi-4
titolo: Misura sperimentale delle prestazioni
sottotitolo: Dal cronometro all'esponente: esperimenti che raddoppiano, quadrati nascosti, e il punto in cui conviene fermarsi
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
---
## Il problema {#problema}

::: problema Caricamento lento di un videogioco
Un gioco famoso, giocato da milioni di persone, impiegava sei minuti a caricarsi. Per anni si pensò a calcoli complicati o alla rete. Nel $2021$ un appassionato, senza avere il codice sorgente, guardò **dove** il programma passava il tempo. Scoprì due cicli innocenti che leggevano un elenco di sessantatremila oggetti facendo quasi due miliardi di confronti. Li sistemò, e l'attesa scese a meno di due minuti. Come si trova un errore del genere?
:::

Con la teoria sai che cosa aspettarti; con la misura scopri che cosa succede. Quando le due cose sono in disaccordo, c'è qualcosa da imparare.

## L'idea in parole {#idea}

::: idea Il medico e il termometro
Un medico non opera al primo dolore. Fa domande, misura, restringe: dove, quando, da quanto. Poi cura **un** punto, e torna a misurare per vedere se è servito. Chi rende veloce un programma fa lo stesso. L'intuizione su dove si perda il tempo è quasi sempre sbagliata, anche per chi il programma lo ha scritto.
:::

La misura più istruttiva costa poco: far girare il programma su dati grandi $n$, $2n$, $4n$, e guardare **il rapporto** fra i tempi. Il rapporto rivela l'esponente, e l'esponente dice se il problema è nell'algoritmo o nella macchina.

L'analogia ha due limiti.

- Un paziente è unico. Un programma si può far girare cento volte in condizioni uguali, e le misure ripetute sono il primo strumento contro il rumore.
- Il termometro disturba poco il malato. Misurare un programma lo rallenta, e su pezzi brevissimi si misura soprattutto il cronometro.

## L'esperimento guidato {#esperimento}

::: previsione Esponente stimato dai tempi
Un programma impiega $0{,}5$ secondi per $n=10\,000$, $1{,}4$ per $20\,000$, $4{,}0$ per $40\,000$. Quale crescita descrive meglio le misure?
( ) $n$
(x) $n^{1{,}5}$
( ) $n^2$
( ) $2^n$
>>> esito
I rapporti sono $2{,}8$ e $2{,}86$. L'esponente è $\log_22{,}8\approx1{,}5$: ogni raddoppio moltiplica il tempo per $2^{1{,}5}\approx2{,}83$. Con $80\,000$ ci si aspetta circa $11{,}3$ secondi, e provarlo è il modo giusto di controllare l'ipotesi.
:::

::: laboratorio programma
{"visite":true,"scelte":[{"nome":"doppioni, a coppie","codice":["v = [3, 1, 4, 1, 5, 9, 2, 6]","doppi = 0","for i in range(len(v)):","    for j in range(i):","        if v[i] == v[j]:","            doppi = doppi + 1","print(doppi)"]},{"nome":"doppioni, con un dizionario","codice":["v = [3, 1, 4, 1, 5, 9, 2, 6]","doppi = 0","visti = {}","for x in v:","    if x in visti:","        doppi = doppi + 1","    visti[x] = True","print(doppi)"]},{"nome":"un quadrato nascosto","codice":["coda = [1, 2, 3, 4, 5, 6, 7, 8]","spostati = 0","while len(coda) > 0:","    x = coda.pop(0)","    spostati = spostati + len(coda)","print(spostati)"]}]}
---
I numeri accanto alle righe dicono quante volte ciascuna è stata eseguita. Qual è la riga più calda di ogni programma? Aggiungi mentalmente altri otto numeri: quali conteggi raddoppiano, quali quadruplicano?
:::

Nel terzo programma ogni riga gira otto volte o poco più, e il conteggio sembra innocente. Il lavoro è **dentro** `pop(0)`, che sposta tutti gli altri: $7+6+\dots+0=28$. Contare le righe è utile, sapere quanto costa ognuna lo è di più.

## Il formalismo {#formalismo}

::: metodo Esperimento del raddoppio
1. Si prepara un generatore di dati di dimensione $n$, del tipo che il programma incontrerà davvero.
2. Si misura per $n,2n,4n,\dots$, più volte ciascuno, e si tiene il **minimo**: il rumore può soltanto allungare.
3. Si calcola $\log_2\tfrac{T(2n)}{T(n)}$ e si guarda dove si assesta.
4. Si fa una previsione per la dimensione seguente, e la si mette alla prova.
:::

::: lettura Una retta fra i logaritmi
{"w":400,"h":224,"items":[{"t":"line","p":[58,196,348,196],"c":"muted","w":1.6},{"t":"line","p":[58,196,58,24.0],"c":"muted","w":1.6},{"t":"line","p":[116,196,116,201],"c":"muted","w":1.6},{"t":"text","p":[116,216],"s":"1 mila","c":"muted","size":13},{"t":"line","p":[174,196,174,201],"c":"muted","w":1.6},{"t":"text","p":[174,216],"s":"2 mila","c":"muted","size":13},{"t":"line","p":[232,196,232,201],"c":"muted","w":1.6},{"t":"text","p":[232,216],"s":"4 mila","c":"muted","size":13},{"t":"line","p":[290,196,290,201],"c":"muted","w":1.6},{"t":"text","p":[290,216],"s":"8 mila","c":"muted","size":13},{"t":"line","p":[58,176.0,53,176.0],"c":"muted","w":1.6},{"t":"line","p":[58,141.0,53,141.0],"c":"muted","w":1.6},{"t":"line","p":[58,106.0,53,106.0],"c":"muted","w":1.6},{"t":"line","p":[58,71.0,53,71.0],"c":"muted","w":1.6},{"t":"line","p":[58,36.0,53,36.0],"c":"muted","w":1.6},{"t":"poly","pts":[[87.0,192.7],[319.0,30.3]],"c":"force2","w":2.6,"parte":"y"},{"t":"circle","p":[116,173.0,5],"c":"ax","parte":"y"},{"t":"circle","p":[174,130.0,5],"c":"ax","parte":"y"},{"t":"circle","p":[232,92.0,5],"c":"ax","parte":"y"},{"t":"circle","p":[290,50.0,5],"c":"ax","parte":"y"},{"t":"line","p":[174,131.8,232,131.8],"c":"force","w":2.4,"parte":"p"},{"t":"line","p":[232,131.8,232,91.20000000000002],"c":"force","w":2.4,"parte":"p"},{"t":"text","p":[203.0,149.8],"s":"1","c":"force","size":15,"parte":"p"},{"t":"text","p":[241,117.80000000000001],"s":"p = 2","c":"force","size":15,"a":"start","parte":"p"},{"t":"text","p":[66,22],"s":"log T","c":"muted","size":14,"a":"start"},{"t":"text","p":[352,201],"s":"log n","c":"muted","size":14,"a":"start"}]}
---
$$T(n)\approx c\,n^{p}\quad\Longrightarrow\quad\parte{y}{\log T}=\parte{p}{p}\,\log n+\parte{c}{\log c}$$

[y] $\log T$ : il tempo misurato, su un asse in cui ogni tacca vale il doppio
[p] $p$ : la pendenza: quanto sale il tempo per ogni raddoppio di $n$
[c] $\log c$ : l'altezza della retta: dipende dalla macchina e dal linguaggio
:::

Con molte misure si cerca la retta che le segue meglio, cioè si fa una **regressione** sui logaritmi. Due cautele. Un $n\log n$ appare come un esponente di poco superiore a $1$, che cala piano: $1{,}14$ intorno a mille, $1{,}07$ intorno al milione. E un salto improvviso di solito viene dalla macchina: i dati sono usciti dalla cache, o dalla memoria.

::: laboratorio crescita
{"vista":"curve","curve":["lineare","nlogn","quadrato"],"n":4096,"logaritmi":true}
---
Con gli assi logaritmici la curva di $n\log n$ sembra una retta. In che cosa differisce da quella di $n$? Fino a quale $n$ si arriva, con ciascuna, entro i passi indicati?
:::

::: legge Legge di Amdahl
Se una parte del programma occupa la frazione $q$ del tempo e la si rende $s$ volte più veloce, il programma intero accelera di

$$\frac1{(1-q)+\tfrac qs}\;<\;\frac1{1-q}.$$

È la **legge di Amdahl**, enunciata da Gene Amdahl nel $1967$.
:::

Con $q=0{,}1$ nemmeno una velocità infinita guadagna più dell'$11\%$. Con $q=0{,}7$ si può arrivare a $3{,}3$ volte. Prima si misura $q$, poi si decide se vale la pena. Uno strumento che misura il tempo di ogni funzione si chiama **profilatore**, e quasi ogni linguaggio ne ha uno.

::: approfondimento Correzione del caricamento di GTA Online
L'appassionato del problema iniziale si fa chiamare T0ST. Notò che durante l'attesa un solo nucleo del processore era occupato e che la rete taceva. Con un profilatore interruppe il programma centinaia di volte, e quasi sempre lo trovò nello stesso punto. Il primo ciclo leggeva dieci megabyte di testo un numero alla volta, e ogni lettura cominciava misurando la lunghezza di **tutto il testo rimasto**. Il secondo metteva ogni oggetto in un elenco dopo aver controllato, uno per uno, che mancasse, mentre gli oggetti erano tutti diversi. Due quadrati, scritti probabilmente quando gli oggetti erano poche decine. Pubblicò analisi e rimedio; il produttore confermò, corresse il gioco e gli pagò diecimila dollari. Il codice era rimasto così per sette anni.
:::

## Esempi svolti {#esempi}

::: esempio Costo dei confronti ripetuti
Nel gioco gli oggetti erano $63\,000$, e ogni nuovo arrivo si confrontava con tutti i precedenti. Quanti confronti? Quanto si guadagna con una tabella hash? E se il controllo fosse inutile?

**A coppie.** $\tfrac{63\,000\cdot62\,999}2\approx1{,}98\cdot10^9$.

**Con la tabella.** Circa $63\,000$ controlli, qualche confronto ciascuno: trentamila volte meno.

**Senza controllo.** Gli oggetti sono diversi per costruzione: la correzione più veloce è togliere il lavoro. Prima di accelerare qualcosa ci si chiede se serve.
:::

::: esempio Scelta della parte da ottimizzare
Un programma dura $100$ secondi: $70$ a leggere il file, $25$ a calcolare, $5$ a disegnare. Hai una settimana. Conviene rendere il calcolo dieci volte più veloce o la lettura due volte?

**Il calcolo.** $70+2{,}5+5=77{,}5$ secondi: $1{,}29$ volte.

**La lettura.** $35+25+5=65$ secondi: $1{,}54$ volte.

**La lezione.** Un miglioramento modesto nel punto giusto batte uno splendido nel punto sbagliato. Dopo, si misura di nuovo: le frazioni sono cambiate.
:::

Il programma ripete l'esperimento del raddoppio contando operazioni al posto dei secondi, così il risultato è uguale su ogni macchina. Tre modi di togliere i doppioni, e l'esponente trovato con la retta migliore.

```python Trovare l'esponente
import random
from math import exp, log

def a_coppie(v):
    unici, c = [], 0
    for x in v:
        for y in unici:
            c += 1
            if x == y:
                break
        else:
            unici.append(x)
    return c

def ordinando(v):
    c = 0

    def ordina(v):
        nonlocal c
        if len(v) < 2:
            return v
        a, b, w = ordina(v[: len(v) // 2]), ordina(v[len(v) // 2 :]), []
        while a and b:
            c += 1
            w.append(a.pop() if a[-1] >= b[-1] else b.pop())
        return a + b + w[::-1]

    ordina(v)
    return c + len(v) - 1

def con_tabella(v):
    m, c = 2 * len(v), 0
    posti = [None] * m
    for x in v:
        k = hash(x) % m
        while posti[k] is not None and posti[k] != x:
            k, c = (k + 1) % m, c + 1
        posti[k], c = x, c + 1
    return c

def retta(misure):
    P = [(log(n), log(t)) for n, t in misure]
    mx, my = (sum(p[i] for p in P) / len(P) for i in (0, 1))
    p = sum((x - mx) * (y - my) for x, y in P) / sum((x - mx) ** 2 for x, _ in P)
    return p, exp(my - p * mx)

random.seed(2021)
for f in (a_coppie, ordinando, con_tabella):
    misure = [(n, f([random.randrange(10**9) for _ in range(n)])) for n in (250, 500, 1000, 2000)]
    p, c = retta(misure)
    print(f"{f.__name__:12}", *(f"{t:8}" for _, t in misure), f"  n^{p:.2f}  ->  {c * 63_000**p:.1e}")
>>> uscita
a_coppie        31125   124750   499500  1999000   n^2.00  ->  2.0e+09
ordinando        1944     4352     9747    21392   n^1.15  ->  1.2e+06
con_tabella       409      760     1531     2970   n^0.96  ->  8.1e+04
```

L'ultima colonna è la previsione per i sessantatremila oggetti del gioco: due miliardi, un milione, meno di centomila. Quattro misure piccole bastavano a vederlo arrivare.

## Gli errori tipici {#errori}

::: errore Misura singola
Il primo giro carica file, riempie la cache, sveglia il processore. Si ripete, si scarta il primo, si guarda quanto oscillano gli altri. Una differenza più piccola dell'oscillazione è rumore.
:::

::: errore Ottimizzazione di una parte irrilevante
Una riga elegante diventa illeggibile per guadagnare un millesimo del totale. Prima si scrive chiaro e giusto; si misura; si complica soltanto dove i numeri lo chiedono.
:::

::: errore Dati di prova non rappresentativi
Dati a caso, corti, senza ripetizioni nascondono i casi in cui si sta male: file ordinati, valori tutti uguali, testi lunghissimi. Si misura anche il caso peggiore plausibile.
:::

## Esercizi {#esercizi}

::: esercizio Esponenti di tre serie di misure [base]
Per $n=1,2,4,8$ mila si misurano: $A$: $10,41,159,642$ ms; $B$: $6,12,25,49$; $C$: $3,24,190,1540$. Trova gli esponenti e prevedi i tempi per $16$ mila.
>>> soluzione
**A.** Rapporti $4{,}1$, $3{,}9$, $4{,}0$: $p=2$, circa $2570$ ms.
---
**B.** Rapporti intorno a $2$: $p=1$, circa $98$ ms.
---
**C.** Rapporti $8$, $7{,}9$, $8{,}1$: $p=3$, circa $12$ secondi.
:::

::: esercizio Applicazione della legge di Amdahl [base]
Una funzione occupa il $40\%$ del tempo. La rendi $4$ volte più veloce: di quanto accelera il programma? Quale guadagno è impossibile superare?
>>> soluzione
**Il guadagno.** $\tfrac1{0{,}6+0{,}1}\approx1{,}43$.
---
**Il tetto.** $\tfrac1{0{,}6}\approx1{,}67$, anche con una funzione istantanea.
:::

::: esercizio Concatenazione ripetuta di stringhe [medio]
Un programma costruisce un testo aggiungendo una lettera alla volta con `testo = testo + c`, e ogni somma copia tutto. Quante lettere si copiano per un testo di $n$? E raccogliendo le lettere in una lista e unendole alla fine? Per $n=10^6$?
>>> soluzione
**Una alla volta.** $1+2+\dots+n=\tfrac{n(n+1)}2$: $5\cdot10^{11}$ copie.
---
**Con la lista.** Le aggiunte costano un numero fisso ammortizzato, e l'unione finale copia $n$ lettere: qualche milione in tutto.
---
**Osservazione.** Certi linguaggi si accorgono del caso e lo rimediano da soli, qualche volta. Contarci è un rischio: si scrive la versione sana.
:::

::: esercizio Esponente apparente di $n\log n$ [medio]
Per $T(n)=c\,n\log_2n$ calcola $\log_2\tfrac{T(2n)}{T(n)}$ con $n=2^{10}$ e $n=2^{20}$. Puoi distinguere $n\log n$ da $n^{1{,}07}$ guardando misure fra $2^{10}$ e $2^{20}$?
>>> soluzione
**Il conto.** $\tfrac{T(2n)}{T(n)}=2\,\tfrac{\log_2n+1}{\log_2n}$. Con $\log_2n=10$: $1+\log_21{,}1\approx1{,}138$. Con $20$: $1+\log_21{,}05\approx1{,}070$.
---
**Il confronto.** Fra i due estremi $n\log n$ cresce di $2^{10}\cdot2=2048$ volte. $n^{1{,}07}$ cresce di $2^{10{,}7}\approx1663$. Lo scarto è del $23\%$ su un fattore duemila.
---
**La risposta.** Con misure precise all'uno per cento sì, guardando se l'esponente **cala**. Con tempi rumorosi quasi mai: a decidere è l'analisi del codice.
:::

::: esercizio Minimo di misure ripetute [avanzato]
Ogni misura è il tempo vero $\tau$ più un ritardo casuale, positivo, che con probabilità $\tfrac15$ è minore di $0{,}01\,\tau$. Quante ripetizioni servono perché il **minimo** sia entro l'$1\%$ da $\tau$ con probabilità almeno $0{,}99$? Perché la media sarebbe una cattiva scelta, se i ritardi sono a volte enormi?
>>> soluzione
**La probabilità.** Il minimo manca il bersaglio soltanto se tutte le $r$ misure lo mancano: $(\tfrac45)^r$.
---
**Quante.** $(\tfrac45)^r\le0{,}01$ dà $r\ge\tfrac{\ln100}{\ln1{,}25}\approx20{,}6$: ventuno.
---
**La media.** Converge a $\tau$ più il ritardo medio, che è un errore fisso: ripetere di più lo lascia com'è. E un solo ritardo enorme sposta la media di molte misure. Il minimo migliora a ogni prova e ignora gli incidenti. Se invece interessa l'attesa di chi usa il programma, i ritardi ne fanno parte, e si guardano mediana e casi lenti.
:::

## Hai capito? {#domande}

::: domanda Primo passo di un'ottimizzazione
Un programma è troppo lento. Qual è il primo passo?
( ) Comprare una macchina più veloce. | Con un costo quadratico il sollievo dura poco.
( ) Riscrivere in un altro linguaggio la parte più complicata. | Potrebbe occupare un centesimo del tempo.
(x) Misurare quanto tempo prende ogni parte, e come cresce. | Si cura il punto giusto, e si sa quanto si può guadagnare.
:::

::: domanda Crescita dedotta dal raddoppio
Raddoppiando i dati il tempo passa da $3$ a $12$ secondi, poi a $47$. Il codice ha un ciclo solo, con dentro una riga. Che cosa sospetti?
( ) Che un ciclo solo costi sempre $n^2$. | Costa quanto la somma dei costi dei suoi giri.
(x) Che quella riga nasconda un ciclo proporzionale a $n$. | Una ricerca in una lista, una copia, un `pop(0)`.
( ) Che la macchina sia guasta. | Un rapporto stabile di quattro è troppo regolare per un guasto.
:::

::: domanda Guadagno massimo ottenibile
Una parte che occupa il $20\%$ del tempo diventa istantanea. Il programma accelera al più di
( ) quanto si vuole. | Resta sempre l'altro $80\%$.
( ) $5$ volte. | Sarebbe il caso opposto, con l'$80\%$ eliminato.
(x) $1{,}25$ volte. | $\tfrac1{1-0{,}2}$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Si misura per $n,2n,4n$ e si guarda il rapporto: rivela l'esponente.
- Una riga può nascondere un ciclo; il profilatore dice quale.
- Il guadagno è limitato dalla parte che resta com'è: $\tfrac1{1-q}$.
- Prima un programma giusto e chiaro, poi le misure, poi le modifiche.
:::

**Prima di questa lezione**: [Ricorrenze e teorema principale](unit:costo-degli-algoritmi-3), [Regressione, taratura, incertezza](unit:ortogonalita-e-minimi-quadrati-4).

**Dopo questa lezione**: [Algoritmi golosi](unit:progettazione-di-algoritmi-1). L'effetto della memoria è misurato in [Memoria e limiti di prestazione](unit:memoria-e-cache-4).

**Per approfondire**: T0ST, *How I cut GTA Online loading times by 70%*, 2021; R. Sedgewick e K. Wayne, *Algorithms*, la sezione sull'analisi degli algoritmi.
