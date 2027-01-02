---
unit: test-versioni-e-progettazione-2
titolo: Test basati su proprietà
sottotitolo: Dire che cosa deve valere sempre, lasciare che il caso cerchi un controesempio, e rimpicciolirlo finché il difetto si vede
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Generazione automatica di casi di prova
Una funzione che ordina ha venti prove scritte a mano, tutte superate. Un cliente scrive che sbaglia e allega il file che la mette in crisi: quattromila numeri. Il risultato è quasi ordinato, e «quasi» è tutto ciò che si riesce a vedere. Due domande: perché le venti prove non l'hanno trovato, e **quale parte** di quei quattromila numeri dà fastidio?
:::

## L'idea in parole {#idea}

::: idea La scimmia e l'orologiaio
Chi ha costruito un orologio lo prova con garbo, come l'ha pensato. Una scimmia preme tutto a caso, e in un minuto trova la combinazione che lo blocca. La scimmia però fa mille gesti, e l'orologiaio vuole sapere **quale** conta: ripete la sequenza togliendone un pezzo alla volta, e tiene ogni taglio dopo il quale l'orologio si blocca ancora. Alla fine restano due tasti. Le prove automatiche fanno tutti e due i mestieri: la scimmia che cerca e l'orologiaio che taglia.
:::

L'analogia ha due limiti.

- Un orologio bloccato si vede. Un risultato sbagliato va riconosciuto, e per mille ingressi a caso nessuno ha scritto l'esito atteso: serve una **proprietà** che valga per tutti.
- Una scimmia vera si stanca. Il caso di un calcolatore si ripete identico partendo dallo stesso numero, il **seme**, e un errore trovato di notte si ritrova la mattina.

## L'esperimento guidato {#esperimento}

::: previsione Probabilità di scoprire un difetto
Una funzione ordina una lista scambiando vicini, e ha un difetto: non confronta mai l'elemento al primo posto. Si tirano a sorte liste lunghe da $0$ a $9$ numeri. Quante ne servono, di solito, per trovare il difetto?
(x) Una o due.
( ) Un centinaio.
( ) Migliaia.
( ) È impossibile saperlo: dipende dalla fortuna.
>>> esito
Il difetto si mostra ogni volta che il più piccolo parte in un posto diverso dal primo, e con sei numeri a caso succede cinque volte su sei. Un errore che nessuno aveva immaginato si trova subito se i casi sono **vari**. Le venti prove a mano somigliavano troppo a chi le aveva scritte.
:::

::: laboratorio cantiere
{"vista":"riduci","scelte":[{"nome":"un ordinamento","codice":["def ordina(v):","    v = list(v)","    for i in range(1, len(v)):","        k = i","        while k > 1 and v[k - 1] > v[k]:","            v[k - 1], v[k] = v[k], v[k - 1]","            k = k - 1","    return v"],"proprieta":"esito == sorted(v)","seme":1},{"nome":"il più grande","codice":["def massimo(v):","    m = 0","    for x in v:","        if x > m:","            m = x","    return m"],"proprieta":"len(v) == 0 or esito == max(v)","seme":6},{"nome":"togliere i doppi","codice":["def senza_doppi(v):","    via = []","    for k in range(len(v)):","        if k == 0 or v[k] != v[k - 1]:","            via.append(v[k])","    return via"],"proprieta":"[x for x in esito if esito.count(x) > 1] == []","seme":8}],"passo":0}
---
Segui la riduzione fino in fondo e leggi il caso più piccolo: basta a indovinare la riga sbagliata? Con «Tira altri casi» si parte da un altro caso: il caso più piccolo è sempre lo stesso?
:::

## Il formalismo {#formalismo}

::: definizione Proprietà
Una **proprietà** è una frase che deve essere vera per ogni ingresso ammesso, e che un programma sa controllare. Una prova per proprietà tira a sorte molti ingressi e cerca un **controesempio**.
:::

Trovare la frase è il lavoro creativo, e quattro forme tornano spesso:

- **andata e ritorno**: comprimere e poi espandere restituisce il testo di partenza;
- **ciò che resta uguale**: ordinare lascia gli stessi elementi, in un altro ordine;
- **due strade**: il metodo veloce dà il risultato di quello lento e sicuro;
- **un ingresso cambiato in modo noto**: raddoppiando tutti i prezzi il totale raddoppia.

::: legge Probabilità di rilevare un errore
Se una frazione $p$ degli ingressi rivela l'errore, la probabilità di trovarlo in $n$ casi indipendenti è $1-(1-p)^n$. Se $n$ casi sono andati tutti bene, con fiducia del $95$ per cento

$$p<\frac3n.$$
:::

Il controesempio trovato dal caso è di solito grande e confuso. La **riduzione** lo rimpicciolisce: si toglie un pezzo, o si avvicina un numero a zero; se il caso fallisce ancora, si riparte da quello, altrimenti si rimette tutto a posto.

::: lettura Da sette numeri a due
{"w":444,"h":210,"items":[{"t":"poly","pts":[[12,10],[53,10],[53,40],[12,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[32.5,30.25],"s":"−18","c":"force4","size":15},{"t":"poly","pts":[[56,10],[97,10],[97,40],[56,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[76.5,30.25],"s":"−5","c":"force4","size":15},{"t":"poly","pts":[[100,10],[141,10],[141,40],[100,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[120.5,30.25],"s":"11","c":"force4","size":15},{"t":"poly","pts":[[144,10],[185,10],[185,40],[144,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[164.5,30.25],"s":"2","c":"force4","size":15},{"t":"poly","pts":[[188,10],[229,10],[229,40],[188,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[208.5,30.25],"s":"−20","c":"force4","size":15},{"t":"poly","pts":[[232,10],[273,10],[273,40],[232,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[252.5,30.25],"s":"6","c":"force4","size":15},{"t":"poly","pts":[[276,10],[317,10],[317,40],[276,40]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[296.5,30.25],"s":"−10","c":"force4","size":15},{"t":"text","p":[330,31],"s":"fallisce","c":"force4","size":15,"a":"start"},{"t":"poly","pts":[[12,50],[53,50],[53,80],[12,80]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[32.5,70.25],"s":"−18","c":"force4","size":15,"parte":"t"},{"t":"poly","pts":[[56,50],[97,50],[97,80],[56,80]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[76.5,70.25],"s":"−5","c":"force4","size":15,"parte":"t"},{"t":"poly","pts":[[100,50],[141,50],[141,80],[100,80]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[120.5,70.25],"s":"11","c":"force4","size":15,"parte":"t"},{"t":"poly","pts":[[144,50],[185,50],[185,80],[144,80]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[164.5,70.25],"s":"2","c":"force4","size":15,"parte":"t"},{"t":"text","p":[330,71],"s":"fallisce","c":"force4","size":15,"a":"start","parte":"t"},{"t":"poly","pts":[[12,90],[53,90],[53,120],[12,120]],"close":true,"c":"force3","w":1.8,"parte":"p"},{"t":"text","p":[32.5,110.25],"s":"−18","c":"force3","size":15,"parte":"p"},{"t":"poly","pts":[[56,90],[97,90],[97,120],[56,120]],"close":true,"c":"force3","w":1.8,"parte":"p"},{"t":"text","p":[76.5,110.25],"s":"−5","c":"force3","size":15,"parte":"p"},{"t":"text","p":[330,111],"s":"va bene","c":"force3","size":15,"a":"start","parte":"p"},{"t":"poly","pts":[[12,130],[53,130],[53,160],[12,160]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[32.5,150.25],"s":"11","c":"force4","size":15,"parte":"t"},{"t":"poly","pts":[[56,130],[97,130],[97,160],[56,160]],"close":true,"c":"force4","w":1.8,"parte":"t"},{"t":"text","p":[76.5,150.25],"s":"2","c":"force4","size":15,"parte":"t"},{"t":"text","p":[330,151],"s":"fallisce","c":"force4","size":15,"a":"start","parte":"t"},{"t":"poly","pts":[[12,170],[53,170],[53,200],[12,200]],"close":true,"c":"force4","w":2.6,"parte":"m"},{"t":"text","p":[32.5,190.25],"s":"1","c":"force4","size":15,"parte":"m"},{"t":"poly","pts":[[56,170],[97,170],[97,200],[56,200]],"close":true,"c":"force4","w":2.6,"parte":"m"},{"t":"text","p":[76.5,190.25],"s":"0","c":"force4","size":15,"parte":"m"},{"t":"text","p":[330,191],"s":"il più piccolo","c":"force4","size":15,"a":"start","parte":"m"}]}
---
$$\parte{t}{\text{fallisce: si tiene}}\qquad\parte{p}{\text{va bene: si torna indietro}}\qquad\parte{m}{[1,0]}$$

[t] $v\to v'$ : un taglio dopo il quale il caso **fallisce ancora** è un passo avanti
[p] ✓ : un taglio che lo **guarisce** aveva tolto qualcosa di necessario
[m] $[1,0]$ : nessun taglio singolo è più possibile, e il difetto è **a nudo**
:::

**Quando è cominciato.** La stessa idea di dimezzare funziona nel tempo. Se la versione di marzo andava bene e quella di oggi no, si prova quella di mezzo, poi la metà della metà. Con $1000$ versioni bastano $10$ prove per sapere quale ha introdotto l'errore: una [ricerca per dimezzamenti](unit:fondamenti-di-programmazione-3) nella storia del progetto.

::: approfondimento Barton Miller e il collaudo con dati casuali
In una notte di temporale del $1988$ Barton Miller lavorava da casa, collegato all'università del Wisconsin attraverso il telefono. I disturbi sulla linea infilavano caratteri a caso nei suoi comandi, e lui rimase sorpreso: i programmi di sistema **cadevano**, invece di rifiutare con un messaggio. Ne fece un esercizio per gli studenti, che provarono decine di comandi di Unix con ingressi casuali e ne mandarono in crisi più di uno su quattro. Il metodo si chiama **fuzzing**, e oggi macchine intere lo usano giorno e notte sui programmi da cui dipende la sicurezza, guidate dalla copertura: un ingresso che accende righe nuove viene tenuto e variato. Le proprietà con la riduzione automatica nacquero nel $2000$ con QuickCheck, di Koen Claessen e John Hughes, per il linguaggio Haskell.
:::

## Le dimostrazioni {#dimostrazione}

**La regola del tre.** Se la frazione degli ingressi cattivi fosse $p$, la probabilità di vedere $n$ successi di fila sarebbe $(1-p)^n$. Chiediamo per quali $p$ questo è meno del $5$ per cento. Poiché $1-p\le e^{-p}$, si ha $(1-p)^n\le e^{-pn}$, e $e^{-pn}\le0{,}05$ appena $pn\ge\ln20\approx2{,}996$. Un $p$ di almeno $3/n$ renderebbe quei successi un caso raro: con fiducia del $95$ per cento, $p<3/n$. $\square$

**La riduzione finisce, e finisce bene.** A ogni passo accettato la lista si accorcia, oppure resta lunga uguale e diminuisce la somma dei valori assoluti, contando un numero negativo un po' più del suo opposto. Una quantità intera e positiva scende soltanto un numero finito di volte, quindi ci si ferma. Ci si ferma soltanto quando un giro completo di tentativi è andato a vuoto, cioè quando togliere un elemento qualunque, o avvicinare a zero un numero qualunque, guarisce il caso. $\square$

**Il più piccolo per un passo solo.** Questo è un minimo **locale**. Nel terzo esempio si arriva a $[-3,0,-3]$: cambiare un solo $-3$ rompe la coppia di doppi e guarisce il caso, e per arrivare a $[1,0,1]$ bisognerebbe cambiarli insieme. Il caso trovato è comunque breve, ed è quello che serve. $\square$

## Esempi svolti {#esempi}

::: esempio Bisezione della storia di un progetto
Un sito è diventato lento. Un anno fa era veloce, e da allora ci sono state $1000$ versioni. Provarne una richiede sei minuti.

**Una alla volta.** In media si guarda metà delle versioni: $500\cdot6$ minuti, cinquanta ore.

**Per dimezzamenti.** Restano $1000$ candidate, poi $500$, $250$, $125$, $63$, $32$, $16$, $8$, $4$, $2$, $1$: dieci prove, un'ora.

**Che cosa si è supposto.** Che da un certo punto in poi l'errore ci sia sempre. Se compare e scompare, la risposta di mezzo può ingannare. E ogni versione deve almeno partire: è una buona ragione per tenere sempre in salute il progetto, e per fare versioni piccole, perché alla fine si leggerà quella trovata, tutta.
:::

Il programma mette alla prova una coppia di funzioni che comprimono e ricostruiscono un testo, con la proprietà di andata e ritorno, e poi riduce il controesempio.

```python Cercare, poi tagliare
import random
import re
from itertools import groupby

def comprimi(testo):
    return "".join(f"{len(list(g))}{c}" for c, g in groupby(testo))

def espandi(stretto):
    return "".join(c * int(n) for n, c in re.findall(r"(\d+)(\D)", stretto))

def torna(testo):
    return espandi(comprimi(testo)) == testo

def cerca(vale, lettere, quanti=1000):
    for n in range(1, quanti + 1):
        testo = "".join(random.choices(lettere, k=random.randrange(12)))
        if not vale(testo):
            return n, testo
    return quanti, None

def riduci(vale, testo):
    tagli = [testo[:k] + testo[k + 1 :] for k in range(len(testo))]
    tagli += [testo[:k] + "a" + testo[k + 1 :] for k, c in enumerate(testo) if c != "a"]
    for corto in tagli:
        if not vale(corto):
            return riduci(vale, corto)
    return testo

random.seed(4)
print("lettere e spazi:", cerca(torna, "abc "))
n, trovato = cerca(torna, "abc 0123456789")
print("anche cifre:", n, repr(trovato), "->", repr(riduci(torna, trovato)))
print(comprimi("0"), "->", repr(espandi(comprimi("0"))))
print("a capo:", torna("\n"))
>>> uscita
lettere e spazi: (1000, None)
anche cifre: 1 '3c18a51a' -> '1'
10 -> ''
a capo: True
```

Con le sole lettere mille casi passano: il generatore era troppo gentile. Appena può produrre cifre, il primo controesempio arriva subito, e ridotto dice tutto: la cifra del testo si confonde con quella del conteggio. Nessuno dei due programmi era sbagliato da solo; era sbagliato l'accordo fra loro.

## Gli errori tipici {#errori}

::: errore Proprietà troppo debole
«Il risultato ha la stessa lunghezza» è vero anche per una funzione che ordina restituendo tutti zeri. Prima di fidarsi conviene inventare due o tre programmi sbagliati e controllare che la proprietà li bocci, come con i [mutanti](unit:test-versioni-e-progettazione-1).
:::

::: errore Precondizione raramente soddisfatta
Due numeri a caso fra un miliardo sono quasi sempre diversi: un errore sui doppi resterebbe nascosto per sempre. Il generatore deve produrre spesso i casi scomodi, cioè liste vuote, elementi uguali, zero, negativi.
:::

::: errore Seme casuale non registrato
Una prova a caso che fallisce una notte e il mattino dopo passa lascia soltanto un sospetto. Il seme va stampato, e il caso ridotto diventa una prova fissa, che da quel giorno si ripete sempre.
:::

## Esercizi {#esercizi}

::: esercizio Proprietà di tre funzioni [base]
Scrivi due proprietà, senza conoscere l'esito atteso caso per caso, per: (a) una funzione che rovescia una lista; (b) una che calcola la radice quadrata; (c) una che traduce un numero in lettere e un'altra che fa il contrario.
>>> soluzione
**(a)** Rovesciare due volte restituisce la lista; il primo elemento diventa l'ultimo.
---
**(b)** Il quadrato del risultato è vicino all'ingresso; se $x<y$ allora $\sqrt x\le\sqrt y$.
---
**(c)** Andata e ritorno: numero, lettere, numero. E due numeri diversi hanno scritture diverse.
:::

::: esercizio Numero di casi casuali necessari [base]
Un errore si mostra nell'uno per cento degli ingressi. (a) Qual è la probabilità di trovarlo con $100$ casi? (b) Quanti ne servono per arrivare al $95$ per cento? (c) Hai provato $3000$ casi senza errori: che cosa puoi dire?
>>> soluzione
**(a)** $1-0{,}99^{100}\approx1-0{,}366=0{,}634$.
---
**(b)** Con la regola del tre $n\approx3/0{,}01=300$; il conto esatto dà $\ln0{,}05/\ln0{,}99\approx299$.
---
**(c)** Con fiducia del $95$ per cento, meno di un ingresso su mille rivela un errore. Vale per ingressi **estratti in quel modo**: se il generatore ignora un caso, il conto lo ignora con lui.
:::

::: esercizio Proprietà che caratterizzano l'ordinamento [medio]
Tre proprietà di un ordinamento: P, ogni elemento è al più il successivo; Q, la lunghezza resta la stessa; R, gli elementi sono gli stessi, con le stesse ripetizioni. Quali superano: (a) chi restituisce la lista vuota; (b) chi restituisce $0,1,2,\dots,n-1$; (c) chi restituisce l'ingresso com'è; (d) chi ordina e toglie i doppi? Quale coppia di proprietà basta?
>>> soluzione
**(a)** Soltanto P, senza coppie da confrontare. **(b)** P e Q.
---
**(c)** Q e R. **(d)** P; Q e R falliscono appena c'è un doppio.
---
**Bastano P e R.** Una lista crescente con gli stessi elementi e le stesse ripetizioni è una sola: quella ordinata. Q segue da R.
:::

::: esercizio Numero di passi della bisezione [medio]
Fra una versione buona e una guasta ce ne sono $1023$ intermedie. (a) Quante prove servono al più? (b) Una prova su dieci dà un responso sbagliato. Con quale probabilità dieci prove di fila sono tutte giuste? (c) Se ogni prova si ripete tre volte e vince la maggioranza, quanto diventa?
>>> soluzione
**(a)** Le candidate a essere la prima guasta sono $1024=2^{10}$: dieci prove.
---
**(b)** $0{,}9^{10}\approx0{,}35$: quasi due volte su tre la ricerca finisce sulla versione sbagliata.
---
**(c)** La maggioranza di tre sbaglia con probabilità $3\cdot0{,}1^2\cdot0{,}9+0{,}1^3=0{,}028$. Dieci giuste di fila: $0{,}972^{10}\approx0{,}75$. È il trucco delle [prove ripetute](unit:spazio-casualita-e-bqp-2).
:::

::: esercizio Costo della riduzione di un caso [avanzato]
Una lista di $n=2^m$ elementi fallisce per colpa di **uno** solo. (a) Togliendo un elemento per volta, quanti tentativi servono al più in un giro? (b) Provando prima metà, poi quarti e così via, quanti tentativi portano a un elemento solo? (c) Se i colpevoli sono due, agli estremi opposti, che cosa succede al primo dimezzamento, e come si va avanti?
>>> soluzione
**(a)** $n$: ciascuno viene tolto una volta, e uno solo va rimesso.
---
**(b)** Si prova a togliere la prima metà. Se fallisce ancora, resta la seconda; altrimenti si toglie la seconda. Al più due tentativi per dimezzare: $2m=2\log_2n$. Con $n=4096$ sono $24$ invece di $4096$.
---
**(c)** Togliere una metà qualunque guarisce il caso: nessuno dei due tagli si tiene. Si passa a pezzi di un quarto: i due centrali sono innocui e se ne vanno, e resta metà lista. Poi pezzi più piccoli ancora. Con pochi colpevoli il costo resta proporzionale a $\log n$; nel caso peggiore, in cui tutti servono, si arriva a togliere un elemento per volta. $\square$
:::

## Hai capito? {#domande}

::: domanda Verifica senza esito atteso
Con ingressi tirati a sorte, come si sa se il risultato è giusto?
(x) Si controlla una proprietà che deve valere per tutti. | Per esempio l'andata e ritorno.
( ) Lo si calcola a mano per ciascuno. | Mille casi per notte sono troppi.
( ) Si guarda soltanto se il programma cade. | È la proprietà più debole, ed è già utile: il fuzzing comincia da lì.
:::

::: domanda Minimalità locale di un caso ridotto
La riduzione si è fermata su $[1,0]$. Che cosa è garantito?
( ) Che è l'unico caso che fallisce. | Ne esistono infiniti altri, anche $[2,1]$.
( ) Che l'errore sta nel numero $1$. | L'errore è nel programma: il caso lo mette in luce.
(x) Che ogni semplificazione di un passo lo farebbe riuscire. | Tutto ciò che è rimasto serve a far fallire.
:::

::: domanda Limite superiore alla frequenza dei difetti
Mille casi a sorte senza errori. Quale conclusione è corretta?
( ) Le prove a caso sono inutili per questo programma. | Hanno escluso ogni errore frequente.
( ) Il programma è corretto. | Il silenzio limita la frequenza degli errori, e li lascia possibili.
(x) Probabilmente meno di tre ingressi su mille, estratti così, rivelano un errore. | È la regola del tre.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una proprietà vale per ogni ingresso, e lascia al caso il compito di cercare un controesempio.
- Il controesempio si riduce togliendo pezzi finché ogni pezzo rimasto è necessario.
- Dopo $n$ casi senza errori, la frazione di ingressi cattivi è probabilmente sotto $3/n$.
- Dimezzando la storia si trova in dieci prove la versione colpevole fra mille.
:::

**Prima di questa lezione**: [Progettazione dei test e copertura](unit:test-versioni-e-progettazione-1), [Eventi, regole, indipendenza](unit:probabilita-e-teorema-di-bayes-2).

**Dopo questa lezione**: [Controllo di versione](unit:test-versioni-e-progettazione-3).

**Per approfondire**: K. Claessen, J. Hughes, *QuickCheck*, 2000; A. Zeller, *Why Programs Fail*, 2009.
