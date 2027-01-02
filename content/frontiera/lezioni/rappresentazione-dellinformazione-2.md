---
unit: rappresentazione-dellinformazione-2
titolo: Interi con segno e complemento a due
sottotitolo: Una somma che va bene per tutti, e il momento in cui il contatore salta
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Problema dell'anno 2038
Molti sistemi segnano l'ora contando i secondi passati dal primo gennaio 1970. Alcuni, più vecchi, tengono il conto in trentadue bit con il segno. Alle $03{:}14{:}07$ del 19 gennaio 2038, ora di Greenwich, il conto varrà $2\,147\,483\,647$. Un secondo dopo quegli orologi segneranno il 13 dicembre 1901. Perché proprio quella data, e perché un salto all'indietro?
:::

Nessuna casella si rompe e nessun circuito sbaglia. L'addizione fa esattamente ciò per cui è stata costruita. A cambiare è il significato della fila che ne esce, e per capirlo serve sapere come una macchina scrive i numeri negativi.

## L'idea in parole {#idea}

::: idea Girare la manovella all'indietro
Un contachilometri a tre cifre segna $000$. Si torna indietro di un chilometro e segna $999$. Ancora uno, $998$. Se tutti si mettono d'accordo, $999$ può voler dire «meno uno» e $998$ «meno due». Il bello è che le somme tornano: $999+3=1002$, la quarta cifra non ha posto, e resta $002$, proprio $-1+3$.
:::

Con le caselle dei bit succede lo stesso. Quattro bit spenti, meno uno, danno $1111$. Da lì in giù si trovano gli altri negativi. Metà delle file resta ai numeri da zero in su, l'altra metà passa ai negativi, e per distinguerle basta guardare la prima casella.

L'analogia ha due limiti.

- Sul contachilometri il confine fra positivi e negativi va scelto da noi. Con i bit la scelta è fatta in modo che lo dica la casella più a sinistra.
- Un'automobile gira a $1000$ chilometri senza conseguenze. Un programma che fa lo stesso giro prosegue con un numero sbagliato, e di solito nessuno viene avvertito.

## L'esperimento guidato {#esperimento}

::: previsione Somma che eccede l'intervallo
Una macchina somma $100$ e $50$ in otto bit e legge il risultato con il segno. Che cosa trova?
( ) $150$
(x) $-106$
( ) $22$, quello che resta togliendo $128$.
( ) Un messaggio di errore.
>>> esito
La fila che esce è $10010110$, che letta senza segno vale $150$. Con il segno la prima casella pesa $-128$, e $-128+16+4+2=-106$. Il risultato giusto, $150$, sta oltre $127$, il massimo che otto bit con il segno sanno dire. La differenza fra le due letture è $256$, un giro intero.
:::

::: laboratorio bit
{"vista":"somma","scelte":[{"nome":"100 + 50","a":"01100100","b":"00110010"},{"nome":"−37 + 50","a":"11011011","b":"00110010"},{"nome":"−100 − 50","a":"10011100","b":"11001110"}]}
---
Per ogni esempio decidi prima se il risultato sarà giusto letto senza segno, con il segno, in tutti e due i modi o in nessuno. Poi cambia le caselle. Trova una somma in cui esce un riporto a sinistra e il risultato con il segno è giusto, e una in cui il riporto manca e il risultato con il segno è sbagliato.
:::

Il riporto che esce e il risultato sbagliato sono due fatti distinti. Il primo dice che è finito il posto per la lettura **senza** segno. Il secondo, chiamato traboccamento, riguarda la lettura **con** il segno, e si riconosce guardando le tre prime caselle: due addendi dello stesso segno e una somma di segno opposto.

## Il formalismo {#formalismo}

::: definizione Complemento a due
Con $n$ bit, la fila $b_{n-1}\dots b_0$ letta **con il segno** vale $-b_{n-1}2^{n-1}+\sum_{i=0}^{n-2}b_i2^i$. I valori vanno da $-2^{n-1}$ a $2^{n-1}-1$. La stessa fila letta senza segno vale $2^n$ in più quando il primo bit è acceso, e lo stesso numero quando è spento.
:::

I negativi sono uno in più dei positivi, perché lo zero prende posto fra le file che cominciano con $0$. Con otto bit si va da $-128$ a $127$, con trentadue da $-2\,147\,483\,648$ a $2\,147\,483\,647$.

::: lettura Sedici file in cerchio
{"w":420,"h":334,"items":[{"t":"poly","pts":[[322.0,172.0],[321.6,162.2],[320.3,152.6],[318.2,143.0],[315.2,133.7],[311.5,124.7],[307.0,116.0],[301.7,107.8],[295.8,100.0],[289.2,92.8],[282.0,86.2],[274.2,80.3],[266.0,75.0],[257.3,70.5],[248.3,66.8],[239.0,63.8],[229.4,61.7],[219.8,60.4],[210.0,60.0],[200.2,60.4],[190.6,61.7],[181.0,63.8],[171.7,66.8],[162.7,70.5],[154.0,75.0],[145.8,80.3],[138.0,86.2],[130.8,92.8],[124.2,100.0],[118.3,107.8],[113.0,116.0],[108.5,124.7],[104.8,133.7],[101.8,143.0],[99.7,152.6],[98.4,162.2],[98.0,172.0],[98.4,181.8],[99.7,191.4],[101.8,201.0],[104.8,210.3],[108.5,219.3],[113.0,228.0],[118.3,236.2],[124.2,244.0],[130.8,251.2],[138.0,257.8],[145.8,263.7],[154.0,269.0],[162.7,273.5],[171.7,277.2],[181.0,280.2],[190.6,282.3],[200.2,283.6],[210.0,284.0],[219.8,283.6],[229.4,282.3],[239.0,280.2],[248.3,277.2],[257.3,273.5],[266.0,269.0],[274.2,263.7],[282.0,257.8],[289.2,251.2],[295.8,244.0],[301.7,236.2],[307.0,228.0],[311.5,219.3],[315.2,210.3],[318.2,201.0],[320.3,191.4],[321.6,181.8],[322.0,172.0]],"close":true,"c":"muted","w":1.4},{"t":"circle","p":[210.0,60.0,4.5],"c":"force","parte":"p"},{"t":"text","p":[210.0,41.0],"s":"0","c":"force","size":17,"parte":"p"},{"t":"text","p":[210.0,92.0],"s":"0000","c":"muted","size":13},{"t":"circle","p":[252.9,68.5,4.5],"c":"force","parte":"p"},{"t":"text","p":[262.0,51.4],"s":"1","c":"force","size":17,"parte":"p"},{"t":"text","p":[242.5,98.5],"s":"0001","c":"muted","size":13},{"t":"circle","p":[289.2,92.8,4.5],"c":"force","parte":"p"},{"t":"text","p":[306.2,80.8],"s":"2","c":"force","size":17,"parte":"p"},{"t":"text","p":[270.1,116.9],"s":"0010","c":"muted","size":13},{"t":"circle","p":[313.5,129.1,4.5],"c":"force","parte":"p"},{"t":"text","p":[335.6,125.0],"s":"3","c":"force","size":17,"parte":"p"},{"t":"text","p":[288.5,144.5],"s":"0011","c":"muted","size":13},{"t":"circle","p":[322.0,172.0,4.5],"c":"force","parte":"p"},{"t":"text","p":[346.0,177.0],"s":"4","c":"force","size":17,"parte":"p"},{"t":"text","p":[295.0,177.0],"s":"0100","c":"muted","size":13},{"t":"circle","p":[313.5,214.9,4.5],"c":"force","parte":"p"},{"t":"text","p":[335.6,229.0],"s":"5","c":"force","size":17,"parte":"p"},{"t":"text","p":[288.5,209.5],"s":"0101","c":"muted","size":13},{"t":"circle","p":[289.2,251.2,4.5],"c":"force","parte":"p"},{"t":"text","p":[306.2,273.2],"s":"6","c":"force","size":17,"parte":"p"},{"t":"text","p":[270.1,237.1],"s":"0110","c":"muted","size":13},{"t":"circle","p":[252.9,275.5,4.5],"c":"force","parte":"p"},{"t":"text","p":[262.0,302.6],"s":"7","c":"force","size":17,"parte":"p"},{"t":"text","p":[242.5,255.5],"s":"0111","c":"muted","size":13},{"t":"circle","p":[210.0,284.0,4.5],"c":"force4","parte":"n"},{"t":"text","p":[210.0,313.0],"s":"−8","c":"force4","size":17,"parte":"n"},{"t":"text","p":[210.0,262.0],"s":"1000","c":"muted","size":13},{"t":"circle","p":[167.1,275.5,4.5],"c":"force4","parte":"n"},{"t":"text","p":[158.0,302.6],"s":"−7","c":"force4","size":17,"parte":"n"},{"t":"text","p":[177.5,255.5],"s":"1001","c":"muted","size":13},{"t":"circle","p":[130.8,251.2,4.5],"c":"force4","parte":"n"},{"t":"text","p":[113.8,273.2],"s":"−6","c":"force4","size":17,"parte":"n"},{"t":"text","p":[149.9,237.1],"s":"1010","c":"muted","size":13},{"t":"circle","p":[106.5,214.9,4.5],"c":"force4","parte":"n"},{"t":"text","p":[84.4,229.0],"s":"−5","c":"force4","size":17,"parte":"n"},{"t":"text","p":[131.5,209.5],"s":"1011","c":"muted","size":13},{"t":"circle","p":[98.0,172.0,4.5],"c":"force4","parte":"n"},{"t":"text","p":[74.0,177.0],"s":"−4","c":"force4","size":17,"parte":"n"},{"t":"text","p":[125.0,177.0],"s":"1100","c":"muted","size":13},{"t":"circle","p":[106.5,129.1,4.5],"c":"force4","parte":"n"},{"t":"text","p":[84.4,125.0],"s":"−3","c":"force4","size":17,"parte":"n"},{"t":"text","p":[131.5,144.5],"s":"1101","c":"muted","size":13},{"t":"circle","p":[130.8,92.8,4.5],"c":"force4","parte":"n"},{"t":"text","p":[113.8,80.8],"s":"−2","c":"force4","size":17,"parte":"n"},{"t":"text","p":[149.9,116.9],"s":"1110","c":"muted","size":13},{"t":"circle","p":[167.1,68.5,4.5],"c":"force4","parte":"n"},{"t":"text","p":[158.0,51.4],"s":"−1","c":"force4","size":17,"parte":"n"},{"t":"text","p":[177.5,98.5],"s":"1111","c":"muted","size":13},{"t":"text","p":[210,168],"s":"+1","c":"force2","size":18,"parte":"u"},{"t":"poly","pts":[[182.5,152.0],[184.1,149.9],[186.0,148.0],[187.9,146.1],[190.0,144.5],[192.2,143.0],[194.6,141.7],[197.0,140.6],[199.5,139.7],[202.1,138.9],[204.7,138.4],[207.3,138.1],[210.0,138.0],[212.7,138.1],[215.3,138.4],[217.9,138.9],[220.5,139.7],[223.0,140.6],[225.4,141.7],[227.8,143.0],[230.0,144.5],[232.1,146.1],[234.0,148.0],[235.9,149.9],[237.5,152.0]],"c":"force2","w":2.4,"parte":"u"},{"t":"arrow","p":[234.0,148.0,237.5,152.0],"c":"force2","w":2.4,"parte":"u"},{"t":"line","p":[232,270,232,294],"c":"force3","w":3,"parte":"s"},{"t":"text","p":[210,216],"s":"qui si salta","c":"force3","size":14,"parte":"s"}]}
---
$$\parte{p}{0,\dots,7}\qquad\parte{n}{-8,\dots,-1}\qquad\parte{u}{x\mapsto x+1}\qquad\parte{s}{7+1\to-8}$$

[p] $0,\dots,7$ : primo bit spento: le due letture coincidono
[n] $-8,\dots,-1$ : primo bit acceso: il valore è quello senza segno meno $16$
[u] $x\mapsto x+1$ : sommare uno è un passo in senso orario, uguale in ogni punto
[s] $7+1\to-8$ : il confine fra i due mondi: chi lo attraversa trabocca
:::

::: legge Opposto in complemento a due
L'opposto di $x$ si ottiene ribaltando tutte le caselle e aggiungendo uno: $-x=\bar x+1$, dove $\bar x$ è la fila con zeri e uno scambiati.
:::

::: legge Addizione modulo $2^n$
Sommando due file di $n$ bit e buttando il riporto che esce, il risultato è giusto a meno di multipli di $2^n$, sia senza segno sia con il segno. La lettura con il segno è sbagliata esattamente quando i due addendi hanno lo stesso primo bit e la somma ha l'altro: è il **traboccamento**.
:::

Ecco il motivo del successo di questa scrittura. Un solo circuito addiziona numeri con e senza segno, e sottrarre $b$ significa sommare $\bar b+1$. Il processore esegue l'operazione una volta e accende due segnalatori, uno per il riporto e uno per il traboccamento. Tocca al programma sapere quale guardare.

Per passare a una fila più lunga si copia il primo bit nelle caselle nuove. $1011$ con il segno vale $-5$, e $11111011$ anche. Riempire con zeri darebbe $11$: va bene per chi legge senza segno, e per gli altri è un errore. Lo stesso vale per lo spostamento a destra, che dimezza: con il segno, a sinistra entra una copia del primo bit.

::: approfondimento Incidente dell'Ariane 5
Il 4 giugno 1996 il primo Ariane 5 deviò e fu distrutto circa quaranta secondi dopo l'accensione. Il rapporto della commissione d'inchiesta racconta la catena. Il programma del sistema di navigazione veniva dall'Ariane 4. Una grandezza legata alla velocità orizzontale, calcolata in virgola mobile a sessantaquattro bit, veniva convertita in un intero con il segno a sedici bit. Sull'Ariane 4 quel valore era sempre rimasto sotto $32\,767$. Il nuovo razzo prendeva velocità più in fretta, il valore traboccò, e il calcolatore si fermò, insieme alla sua riserva che eseguiva lo stesso programma. La conversione era stata lasciata senza controllo di proposito, perché si riteneva impossibile che servisse.
:::

## Le dimostrazioni {#dimostrazione}

**Ribaltare e aggiungere uno.** Una fila e la sua ribaltata, sommate, danno tutte le caselle accese, che con il segno vale $-1$: infatti $-2^{n-1}+(2^{n-1}-1)=-1$. Dunque $x+\bar x=-1$, cioè $\bar x+1=-x$. L'unico caso da guardare a parte è $x=-2^{n-1}$, il cui opposto è fuori dall'intervallo: la regola restituisce $x$ stesso. $\square$

**Una somma sola.** Le due letture di una fila differiscono di $0$ o di $2^n$, quindi sono congrue modulo $2^n$. Il circuito calcola la somma senza segno e butta un eventuale $2^n$: il risultato è congruo alla somma vera, comunque si leggano gli addendi. In un intervallo di $2^n$ interi consecutivi ogni classe ha un solo rappresentante. Se la somma vera sta nell'intervallo, la fila ottenuta la rappresenta. $\square$

**Quando si trabocca.** Con segni diversi la somma vera sta fra i due addendi, o su uno di essi, e quindi nell'intervallo. Con due positivi la somma vera è al più $2^n-2$. Se supera $2^{n-1}-1$ si legge come se stessa meno $2^n$, un numero negativo. Con due negativi il discorso è speculare: la somma troppo piccola guadagna $2^n$ e torna positiva o nulla. In entrambi i casi il primo bit tradisce l'errore. $\square$

## Esempi svolti {#esempi}

::: esempio Numero negativo in complemento a due
Scrivi $-37$ in otto bit, poi calcola $-37+50$.

**Il positivo.** $37=32+4+1$: $00100101$.

**Ribaltare e aggiungere uno.** $11011010$, poi $11011011$. La prova: $-128+64+16+8+2+1=-37$.

**La somma.** $11011011+00110010=1\,00001101$. Il riporto si butta e resta $00001101=13$. I segni erano diversi, quindi il traboccamento era escluso in partenza.
:::

::: esempio Traboccamento nella ricerca binaria
Una ricerca su un elenco ordinato calcola a ogni passo la posizione centrale fra $a$ e $b$ con $(a+b)/2$. Con interi a trentadue bit che cosa succede se $a=1\,500\,000\,000$ e $b=1\,600\,000\,000$?

**La somma trabocca.** $3\,100\,000\,000$ supera $2^{31}-1$ e diventa $3\,100\,000\,000-2^{32}=-1\,194\,967\,296$. La metà è $-597\,483\,648$, una posizione che non esiste.

**Il rimedio.** $a+(b-a)/2$ passa soltanto per numeri compresi fra zero e $b$. Dà $1\,550\,000\,000$. L'errore è rimasto per anni in librerie molto usate, perché elenchi così lunghi erano rari.
:::

Il programma imita una macchina a $n$ bit, confronta riporto e traboccamento, e porta il contatore dei secondi oltre il limite.

```python Riporto, traboccamento, orologi
from datetime import datetime, timedelta

def con_segno(x, n):
    x %= 2**n
    return x - 2**n if x >= 2 ** (n - 1) else x

def somma(a, b, n=8):
    piena = a % 2**n + b % 2**n
    r = con_segno(piena, n)
    riporto = piena >= 2**n
    trabocca = r != con_segno(a, n) + con_segno(b, n)
    return format(r % 2**n, "08b"), r, riporto, trabocca

for a, b in ((100, 50), (-37, 50), (-100, -50), (-1, 1)):
    print(a, b, *somma(a, b))

inizio = datetime(1970, 1, 1)
for secondi in (2**31 - 1, con_segno(2**31, 32)):
    print(secondi, inizio + timedelta(seconds=secondi))
>>> uscita
100 50 10010110 -106 False True
-37 50 00001101 13 True False
-100 -50 01101010 106 True True
-1 1 00000000 0 True False
2147483647 2038-01-19 03:14:07
-2147483648 1901-12-13 20:45:52
```

La seconda e la quarta riga hanno il riporto e un risultato giusto. La prima è sbagliata senza riporto, la terza è sbagliata con il riporto: le due spie sono indipendenti. In fondo c'è la risposta al problema: $-2^{31}$ secondi dal 1970 portano al 1901. Il rimedio è contare in sessantaquattro bit, e i sistemi più diffusi lo fanno già.

## Gli errori tipici {#errori}

::: errore Bit di segno letto come simbolo meno
$10000101$ sembra «meno cinque», e vale $-128+5=-123$. Una scrittura con segno e valore separati è possibile, e i numeri in virgola mobile la usano. Per gli interi avrebbe due zeri e chiederebbe un circuito diverso per ogni combinazione di segni.
:::

::: errore Estensione con zeri
Il byte $11111110$ con il segno vale $-2$. Portato a sedici bit con otto zeri davanti diventa $254$. Quando si passa da un tipo corto a uno lungo bisogna dire se il numero ha il segno. I linguaggi lo fanno guardando il tipo della variabile, e l'assembly ha due istruzioni diverse.
:::

::: errore Segnalazione attesa del traboccamento
In molti linguaggi il traboccamento passa in silenzio. In C e in C++ quello con il segno è addirittura fuori dalle regole del linguaggio: il compilatore può supporre che non accada mai e togliere il controllo scritto dal programmatore. Il controllo va fatto **prima** della somma, per esempio chiedendo se $a>2^{31}-1-b$.
:::

## Esercizi {#esercizi}

::: esercizio Lettura con segno e senza segno [base]
Quanto vale $11110000$ senza segno e con il segno? Come si scrive $-1$ in otto, sedici e trentadue bit, in esadecimale?
>>> soluzione
**Le due letture.** $128+64+32+16=240$, e con il segno $240-256=-16$.
---
**Meno uno.** Tutte le caselle accese: `0xFF`, `0xFFFF`, `0xFFFFFFFF`.
:::

::: esercizio Intervallo e scrittura di un negativo [base]
Scrivi $-100$ in otto bit. Quale intervallo coprono dodici bit con il segno, come quelli di molti convertitori che misurano una tensione?
>>> soluzione
**Meno cento.** $100=01100100$, ribaltato $10011011$, più uno $10011100$. Prova: $-128+16+8+4=-100$.
---
**Dodici bit.** Da $-2^{11}=-2048$ a $2^{11}-1=2047$.
:::

::: esercizio Riporto e traboccamento [medio]
In otto bit calcola $01111111+00000001$, $\;11111111+00000001$, $\;10000000+10000000$. Per ciascuna di' se esce un riporto e se c'è traboccamento.
>>> soluzione
**La prima.** $10000000$: nessun riporto, traboccamento, perché $127+1$ si legge $-128$.
---
**La seconda.** $00000000$ con riporto, senza traboccamento: $-1+1=0$.
---
**La terza.** $00000000$ con riporto e traboccamento: $-128-128=-256$ si legge $0$.
:::

::: esercizio Valore assoluto del minimo intero [medio]
Una funzione restituisce $x$ se $x\ge0$ e $-x$ altrimenti, in trentadue bit con il segno. Per quale ingresso il risultato è negativo? Perché ce n'è uno solo?
>>> soluzione
**L'ingresso.** $x=-2^{31}$. Ribaltando $1000\dots0$ si ottiene $0111\dots1$, e aggiungendo uno si torna a $1000\dots0$.
---
**Perché è solo.** Il risultato è negativo se l'opposto è fuori dall'intervallo. Per $-2^{31}<x<0$ l'opposto è al più $2^{31}-1$, che ci sta. Manca posto soltanto per $2^{31}$. $\square$
:::

::: esercizio Confronto con segno tramite sottrazione [avanzato]
Per sapere se $a<b$ con il segno, un processore calcola $a-b$ e guarda due spie: $S$, il primo bit del risultato, e $O$, il traboccamento. Dimostra che $a<b$ esattamente quando $S\neq O$.
>>> soluzione
**Senza traboccamento.** $O=0$ e il risultato letto è la differenza vera. È negativa esattamente quando $S=1$, e allora $S\neq O$ equivale a $a<b$.
---
**Con traboccamento.** $O=1$ e il risultato ha il segno opposto a quello vero. Se $a<b$ la differenza vera è negativa, si legge positiva o nulla, e $S=0\neq O$. Se $a>b$ si legge negativa, e $S=1=O$.
---
**Il caso uguale.** $a=b$ dà zero: $S=0$, $O=0$, uguali, e infatti $a<b$ è falso. $\square$
:::

## Hai capito? {#domande}

::: domanda Unicità del circuito di somma
Perché il processore ha una sola istruzione di somma per interi con e senza segno?
( ) Perché prima controlla se i numeri sono negativi. | Il circuito vede soltanto bit, e li tratta tutti allo stesso modo.
(x) Perché le due letture differiscono di un multiplo di $2^n$, che la somma butta via. | I bit del risultato sono gli stessi in entrambi i casi.
( ) Perché i numeri senza segno si convertono prima in numeri con il segno. | Una conversione lascerebbe comunque i bit come sono.
:::

::: domanda Somma di addendi di segno opposto
Sommando due interi con il segno, uno positivo e uno negativo, si vede uscire un riporto a sinistra. Il risultato è giusto?
( ) Dipende da quale dei due è più grande. | Il confronto decide il segno del risultato, e la correttezza è assicurata in ogni caso.
(x) Sì, sempre. | Con segni diversi la somma vera sta fra i due addendi, quindi nell'intervallo.
( ) No, il riporto segnala che mancava spazio. | Lo segnala per la lettura senza segno.
:::

::: domanda Estensione del segno
Un byte con il segno vale $-3$. Con quali otto caselle va allungato, a sinistra, perché in sedici bit valga ancora $-3$?
( ) Otto caselle spente. | Diventerebbe $253$.
(x) Otto caselle accese. | Si copia il primo bit, che qui è $1$.
( ) Una accesa e sette spente. | Darebbe $-2^{15}+253$, un numero molto negativo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In complemento a due il primo bit pesa $-2^{n-1}$, e l'intervallo va da $-2^{n-1}$ a $2^{n-1}-1$.
- $-x$ si ottiene ribaltando e aggiungendo uno.
- La somma è una sola; riporto e traboccamento avvertono due lettori diversi.
- Si trabocca quando due addendi dello stesso segno danno il segno opposto.
:::

**Prima di questa lezione**: [Numerazione binaria](unit:rappresentazione-dellinformazione-1), [Aritmetica delle classi di resto](unit:aritmetica-modulare-1).

**Dopo questa lezione**: [Numeri in virgola mobile](unit:rappresentazione-dellinformazione-3); il circuito che somma è in [Tavole di verità e sintesi dei circuiti](unit:logica-digitale-2).

**Per approfondire**: R. Bryant e D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, capitolo 2; il rapporto della commissione d'inchiesta sul volo Ariane 501, 1996.
