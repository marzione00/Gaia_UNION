---
unit: rappresentazione-dellinformazione-1
titolo: Numerazione binaria
sottotitolo: Quattro caselle accese o spente possono essere un numero, una parola, un colore: tutto dipende da come si leggono
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Interpretazione di una sequenza di bit
Da un vecchio disco si recuperano trentadue cifre, `01000111 01000001 01001001 01000001`. Nessuno ricorda che cosa fossero. Un programma dice che sono il numero $1\,195\,460\,929$. Un altro che sono un colore grigio. Un terzo legge la parola «GAIA». Chi ha ragione?
:::

Hanno ragione tutti e tre, e questo è il punto di partenza dell'informatica. Un computer conserva soltanto file di zeri e uno. Che cosa vogliano dire è un accordo fra chi scrive e chi legge, e l'accordo sta fuori dalle cifre. Per capirlo bisogna cominciare dalla lettura più semplice, quella dei numeri interi.

## L'idea in parole {#idea}

::: idea Un contachilometri con due cifre
Un **bit** è una casella che può stare in due modi, spenta o accesa, $0$ o $1$. Un contachilometri che conosce soltanto queste due cifre funziona come quello dell'automobile: quando una rotella finisce le cifre torna a zero e fa scattare quella alla sua sinistra. Con dieci cifre ogni rotella vale dieci volte la precedente. Con due cifre vale **il doppio**.
:::

Così la fila $1011$ dice: un otto, nessun quattro, un due, un uno. In tutto undici. La stessa fila potrebbe elencare quali finestre di una casa sono aperte, oppure quali giorni della settimana si lavora. La fila è una, e le letture sono tante quante le convenzioni.

L'analogia ha due limiti.

- Un contachilometri conta sempre qualcosa. Una fila di bit può descrivere una lettera, una nota, un'istruzione, senza che ci sia nulla da contare.
- Su un contachilometri le rotelle si aggiungono quando servono. In una macchina il numero di caselle è fissato in anticipo: otto, sedici, trentadue, sessantaquattro.

## L'esperimento guidato {#esperimento}

::: previsione Numero di bit per mille casi
Con $8$ interruttori si formano $256$ combinazioni diverse. Quanti ne servono per dare una combinazione diversa a ciascuno di $1000$ oggetti?
( ) $32$, il quadruplo.
( ) $1000$, uno per oggetto.
(x) $10$
( ) $500$, uno ogni due oggetti.
>>> esito
Ogni interruttore in più raddoppia le combinazioni: con $9$ sono $512$, con $10$ sono $1024$. Due interruttori in più bastano per quadruplicare gli oggetti distinguibili. È la crescita esponenziale vista dal lato comodo: con poche caselle in più si descrive un mondo molto più grande.
:::

::: laboratorio bit
{"vista":"interi","scelte":[{"nome":"otto caselle","bit":"10110110","segno":false},{"nome":"sedici caselle","bit":"0000011111101010","segno":false}]}
---
Tocca le caselle e leggi la somma dei pesi. Prima prova a formare $100$ senza usare i pulsanti: conviene partire dal peso più grande che ci sta. Poi parti da $01111111$ e premi «+ 1». Quante caselle cambiano? Infine sposta tutta la fila di un posto a sinistra: che cosa succede al numero?
:::

Da $01111111$ a $10000000$ cambiano tutte e otto: la somma di sette pesi, $64+32+\dots+1=127$, è sempre uno in meno del peso successivo. Spostare la fila di un posto a sinistra raddoppia il numero, come aggiungere uno zero lo decuplica quando si scrive in base dieci.

## Il formalismo {#formalismo}

::: definizione Scrittura in base due
La fila $b_{n-1}\dots b_1b_0$, con ogni $b_i$ uguale a $0$ o a $1$, rappresenta il numero $\sum_{i=0}^{n-1}b_i\,2^i$. Il bit $b_{n-1}$, il più a sinistra, è il **più significativo**; $b_0$ è il **meno significativo**. Otto bit formano un **byte**.
:::

Scrivere trentadue cifre a mano è faticoso, e contarle lo è di più. Per questo i bit si raccolgono a quattro a quattro e ogni gruppo prende una cifra sola, da $0$ a $9$ e poi $A,B,C,D,E,F$ per i valori da $10$ a $15$. È la **base sedici**, o esadecimale, e un numero scritto così si annuncia con `0x` davanti. Un byte occupa sempre due cifre.

::: lettura Una fila, tre scritture
{"w":420,"h":172,"items":[{"t":"text","p":[56.0,34],"s":"128","c":"force","size":16,"parte":"p"},{"t":"text","p":[100.0,34],"s":"64","c":"force","size":16,"parte":"p"},{"t":"text","p":[144.0,34],"s":"32","c":"force","size":16,"parte":"p"},{"t":"text","p":[188.0,34],"s":"16","c":"force","size":16,"parte":"p"},{"t":"text","p":[232.0,34],"s":"8","c":"force","size":16,"parte":"p"},{"t":"text","p":[276.0,34],"s":"4","c":"force","size":16,"parte":"p"},{"t":"text","p":[320.0,34],"s":"2","c":"force","size":16,"parte":"p"},{"t":"text","p":[364.0,34],"s":"1","c":"force","size":16,"parte":"p"},{"t":"poly","pts":[[34,48],[78,48],[78,92],[34,92]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[56.0,77.0],"s":"1","c":"force2","size":20,"parte":"b"},{"t":"poly","pts":[[78,48],[122,48],[122,92],[78,92]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[100.0,77.0],"s":"0","c":"muted","size":20,"parte":"b"},{"t":"poly","pts":[[122,48],[166,48],[166,92],[122,92]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[144.0,77.0],"s":"1","c":"force2","size":20,"parte":"b"},{"t":"poly","pts":[[166,48],[210,48],[210,92],[166,92]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[188.0,77.0],"s":"1","c":"force2","size":20,"parte":"b"},{"t":"poly","pts":[[210,48],[254,48],[254,92],[210,92]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[232.0,77.0],"s":"0","c":"muted","size":20,"parte":"b"},{"t":"poly","pts":[[254,48],[298,48],[298,92],[254,92]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[276.0,77.0],"s":"1","c":"force2","size":20,"parte":"b"},{"t":"poly","pts":[[298,48],[342,48],[342,92],[298,92]],"close":true,"c":"force2","w":1.8,"parte":"b"},{"t":"text","p":[320.0,77.0],"s":"1","c":"force2","size":20,"parte":"b"},{"t":"poly","pts":[[342,48],[386,48],[386,92],[342,92]],"close":true,"c":"muted","w":1.8,"parte":"b"},{"t":"text","p":[364.0,77.0],"s":"0","c":"muted","size":20,"parte":"b"},{"t":"poly","pts":[[37,100],[37,106],[207,106],[207,100]],"c":"force3","w":1.8,"parte":"h"},{"t":"text","p":[122.0,124],"s":"B  (11)","c":"force3","size":16,"parte":"h"},{"t":"poly","pts":[[213,100],[213,106],[383,106],[383,100]],"c":"force3","w":1.8,"parte":"h"},{"t":"text","p":[298.0,124],"s":"6  (6)","c":"force3","size":16,"parte":"h"},{"t":"text","p":[210,158],"s":"128 + 32 + 16 + 4 + 2 = 182","c":"force2","size":17,"parte":"v"}]}
---
$$\parte{b}{10110110_2}=\parte{v}{182}=\parte{h}{\text{B6}_{16}}\qquad\parte{p}{2^7,\dots,2^0}$$

[p] $2^7,\dots,2^0$ : i pesi, ciascuno doppio di quello alla sua destra
[b] $10110110_2$ : le caselle accese scelgono quali pesi sommare
[v] $182$ : la somma dei pesi scelti
[h] $\text{B6}_{16}$ : quattro bit per cifra: il primo gruppo vale $11$, il secondo $6$, e $11\cdot16+6=182$
:::

::: legge Valori rappresentabili con $n$ bit
Con $n$ bit si formano $2^n$ file diverse. Letti come numeri interi, danno tutti i valori da $0$ a $2^n-1$, ciascuno una volta sola. Per distinguere $N$ oggetti servono almeno $\lceil\log_2N\rceil$ bit.
:::

Per passare dalla base dieci alla base due si divide per due più volte e si tengono i resti: l'ultimo resto trovato è la cifra più a sinistra. Nel verso opposto si parte da sinistra, e a ogni cifra si raddoppia ciò che si ha e si aggiunge la cifra nuova. Con $1011$: $1$, poi $2$, poi $5$, poi $11$.

| Nome | Quanti byte | Potenza vicina |
|---|---|---|
| chilobyte, kB | $10^3$ | $1\,\text{KiB}=2^{10}=1024$ |
| megabyte, MB | $10^6$ | $1\,\text{MiB}=2^{20}\approx1{,}05\cdot10^6$ |
| gigabyte, GB | $10^9$ | $1\,\text{GiB}=2^{30}\approx1{,}07\cdot10^9$ |
| terabyte, TB | $10^{12}$ | $1\,\text{TiB}=2^{40}\approx1{,}10\cdot10^{12}$ |

::: approfondimento Codice di Gray
Passando da $7$ a $8$ cambiano quattro bit, $0111$ e $1000$. Se un sensore legge le caselle un istante troppo presto può trovarne alcune già cambiate e altre no, e credere di essere a $15$ o a $0$. Frank Gray, ai laboratori Bell, brevettò un altro ordine in cui due file vicine differiscono in **una sola** casella: $000$, $001$, $011$, $010$, $110$, $111$, $101$, $100$. Si ottiene da $n$ con un'operazione sola, l'«o» esclusivo fra $n$ e $n$ spostato di un posto a destra. I dischi che misurano l'angolo di un albero motore portano questo codice inciso a settori, e una lettura presa sul confine sbaglia al più di un passo.
:::

## Le dimostrazioni {#dimostrazione}

**La somma dei pesi.** Sia $S=1+2+4+\dots+2^{n-1}$. Raddoppiando, $2S=2+4+\dots+2^n$. Sottraendo membro a membro restano due termini soli: $S=2^n-1$. Dunque la fila tutta accesa vale $2^n-1$, ed è il numero più grande. $\square$

**Due file diverse danno numeri diversi.** Si guardi la prima casella, da sinistra, in cui differiscono, di peso $2^k$. La fila che lì ha $1$ guadagna $2^k$. L'altra, da quel punto in poi, può guadagnare al più $2^{k-1}+\dots+1=2^k-1$. Il distacco resta almeno $1$. $\square$

**Ogni numero ha la sua fila.** Le file sono $2^n$, danno numeri tutti diversi, e i numeri da $0$ a $2^n-1$ sono anch'essi $2^n$. Quindi nessuno resta scoperto. $\square$

**Perché le divisioni funzionano.** Il numero $x=\sum b_i2^i$ è $b_0+2(b_1+2b_2+\dots)$. Il resto della divisione per due è $b_0$, e il quoziente è il numero scritto con le cifre rimanenti. Ripetendo si ottengono le cifre da destra a sinistra, e ci si ferma perché il quoziente cala a ogni passo. $\square$

## Esempi svolti {#esempi}

::: esempio Conversione in base due e sedici
Scrivi $2026$ in base due e in base sedici.

**I pesi che ci stanno.** $2026=1024+1002$, poi $1002=512+490$, $490=256+234$, $234=128+106$, $106=64+42$, $42=32+8+2$.

**La fila.** I pesi da $1024$ a $1$ sono undici: $11111101010$.

**In base sedici.** Si raccoglie a quattro partendo da destra: $0111\;1110\;1010$, cioè `0x7EA`. La prova: $7\cdot256+14\cdot16+10=1792+224+10=2026$.
:::

::: esempio Prefissi decimali e prefissi binari
Un disco è venduto per $1$ TB. Collegato al computer, mostra $931$ GB. Dove sono finiti gli altri?

**Due unità con lo stesso nome.** Il produttore conta $10^{12}$ byte. Alcuni sistemi operativi dividono per $2^{30}$ e scrivono «GB», dove andrebbe scritto GiB.

**Il conto.** $10^{12}/2^{30}\approx931{,}3$. I byte ci sono tutti: è cambiato il metro. Lo scarto cresce con la grandezza, dal $2{,}4\%$ fra kB e KiB al $10\%$ fra TB e TiB.
:::

Il programma prende i quattro byte del problema e li legge in quattro modi, poi conta quanti bit cambiano in media quando un contatore avanza.

```python Quattro letture degli stessi byte
import struct

dati = bytes([0b01000111, 0b01000001, 0b01001001, 0b01000001])
print("esadecimale:", dati.hex(" "))
print("intero:", int.from_bytes(dati, "big"))
print("testo:", dati.decode("ascii"))
print("colore:", list(dati[:3]))
print("virgola mobile:", struct.unpack(">f", dati)[0])

for n in (3, 8, 16):
    cambi = sum((k ^ (k - 1)).bit_count() for k in range(1, 2**n))
    print(n, cambi, round(cambi / (2**n - 1), 4))
>>> uscita
esadecimale: 47 41 49 41
intero: 1195460929
testo: GAIA
colore: [71, 65, 73]
virgola mobile: 49481.25390625
3 11 1.5714
8 502 1.9686
16 131054 1.9998
```

Le ultime righe riservano una sorpresa. Un contatore a sedici bit fa scattare a volte sedici caselle insieme, eppure in media ne cambiano meno di due per passo: la prima cambia sempre, la seconda una volta su due, la terza una su quattro, e $1+\tfrac12+\tfrac14+\dots$ resta sotto il due.

## Gli errori tipici {#errori}

::: errore Significato attribuito ai soli bit
La fila $01000001$ è $65$, è la lettera «A», è un grigio scuro. Guardandola da sola la domanda «che cosa significa?» è priva di risposta. Il tipo di una variabile, l'estensione di un file, i primi byte di un'immagine servono a trasmettere la convenzione insieme ai dati.
:::

::: errore Numero confuso con la sua scrittura
$10$ in base due vale due, in base dieci vale dieci, in base sedici vale sedici. Il numero è uno solo e le scritture sono molte: $182$, $10110110_2$ e $\text{B6}_{16}$ sono la stessa quantità di sassi. Un numero in base due è pari o dispari, primo o composto, esattamente come prima.
:::

::: errore Scambio fra bit e byte
Le linee di trasmissione si misurano in bit al secondo, i file in byte. Una connessione da $100$ Mbit/s porta al massimo $12{,}5$ MB al secondo, otto volte meno di quanto suggerisce il numero. La lettera piccola «b» indica i bit, la grande «B» i byte.
:::

## Esercizi {#esercizi}

::: esercizio Conversioni fra tre basi [base]
Scrivi $01011001$ in base dieci e in base sedici. Poi scrivi $200$ in base due e in base sedici.
>>> soluzione
**La prima fila.** $64+16+8+1=89$. In gruppi, $0101$ e $1001$: `0x59`.
---
**Il secondo numero.** $200=128+64+8$, quindi $11001000$, `0xC8`.
:::

::: esercizio Numero minimo di bit [base]
Quanti bit servono per distinguere le $21$ lettere dell'alfabeto italiano? E i $366$ giorni di un anno bisestile? E gli $8$ miliardi di abitanti della Terra?
>>> soluzione
**Le lettere.** $2^4=16<21\le32=2^5$: cinque bit.
---
**I giorni.** $2^8=256<366\le512=2^9$: nove bit.
---
**Gli abitanti.** $2^{32}\approx4{,}29$ miliardi è poco, $2^{33}\approx8{,}59$ miliardi basta: trentatré bit.
:::

::: esercizio Permessi dei file in notazione ottale [medio]
Nei sistemi Unix ogni file porta nove bit: leggere, scrivere, eseguire, per il proprietario, per il gruppo e per tutti gli altri. I tre gruppi di tre bit si scrivono con una cifra ciascuno, da $0$ a $7$. Che cosa concede il permesso $754$? Quale numero lascia leggere tutti e scrivere soltanto il proprietario?
>>> soluzione
**Le cifre.** $7=111$, $5=101$, $4=100$.
---
**La lettura.** Il proprietario può fare tutto, il gruppo legge ed esegue, gli altri leggono.
---
**Il secondo.** Proprietario $110=6$, gruppo $100=4$, altri $100=4$: $644$.
:::

::: esercizio Pesate con pesi in base due [medio]
Una bilancia a due piatti ha cinque pesi, tutti da mettere sullo stesso piatto. Quali conviene scegliere per pesare ogni numero intero di chili da $1$ fino al massimo possibile? Perché quattro pesi non basterebbero per arrivare a $31$?
>>> soluzione
**La scelta.** $1,2,4,8,16$: ogni peso si mette o si lascia, come un bit acceso o spento. Si arriva a $31$, e ogni valore ha la sua fila.
---
**Con quattro.** I modi di scegliere sono $2^4=16$, compreso quello vuoto: al più $15$ valori diversi da zero, qualunque siano i pesi.
:::

::: esercizio Costo ammortizzato di un contatore [avanzato]
Un contatore di $n$ bit parte da zero e avanza fino a $2^n-1$. Dimostra che i cambi di casella sono in tutto $2^{n+1}-n-2$, e deduci che la media per passo è minore di $2$.
>>> soluzione
**Una casella alla volta.** La casella $i$ cambia quando si raggiunge un multiplo di $2^i$. Fra $1$ e $2^n-1$ i multipli di $2^i$ sono $2^{n-i}-1$.
---
**La somma.** $\sum_{i=0}^{n-1}(2^{n-i}-1)=(2+4+\dots+2^n)-n=2^{n+1}-2-n$. Con $n=3$ fa $11$, come nel programma.
---
**La media.** I passi sono $2^n-1$, e $2(2^n-1)=2^{n+1}-2$. Il totale è minore di questo per $n\ge1$, quindi la media sta sotto $2$. $\square$
:::

## Hai capito? {#domande}

::: domanda Effetto di un bit aggiuntivo
A una fila di bit si aggiunge un bit. Che cosa succede alla quantità di valori che può assumere?
(x) Raddoppia. | Ogni fila di prima si presenta in due versioni, con il bit nuovo spento o acceso.
( ) Aumenta di uno. | È il numero di caselle ad aumentare di uno.
( ) Aumenta di due. | Sarebbe vero soltanto partendo da un bit, dove $2$ diventa $4$.
:::

::: domanda Allineamento letto dall'ultima cifra
Un indirizzo di memoria finisce con la cifra esadecimale $0$. Che cosa si sa del numero?
( ) È pari, e nient'altro. | Essere pari richiede soltanto che l'ultimo dei quattro bit sia zero.
( ) È multiplo di $10$. | Il dieci è la base dell'altra scrittura.
(x) È multiplo di $16$. | Gli ultimi quattro bit sono spenti, e tutti gli altri pesi sono multipli di $16$.
:::

::: domanda Convenzioni di lettura diverse
Due programmi leggono gli stessi byte e mostrano risultati diversi, entrambi senza segnalare errori. Che cosa si può concludere?
( ) Uno dei due ha rovinato il disco. | Leggere lascia i byte come sono.
( ) I byte contengono due informazioni sovrapposte. | Contengono una fila sola, a cui si danno due significati.
(x) Usano due convenzioni diverse. | I byte sono gli stessi: è cambiato il modo di leggerli.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In base due ogni posto pesa il doppio di quello alla sua destra: $\sum b_i2^i$.
- $n$ bit distinguono $2^n$ cose, e i numeri vanno da $0$ a $2^n-1$.
- Quattro bit fanno una cifra esadecimale, otto bit un byte.
- Il significato di una fila di bit sta nella convenzione con cui la si legge.
:::

**Prima di questa lezione**: potenze di due, logaritmi, e il modo di sommarle con [Principio di induzione](unit:induzione-e-ricorrenze-1).

**Dopo questa lezione**: [Interi con segno e complemento a due](unit:rappresentazione-dellinformazione-2). Quanto si può accorciare un messaggio lo spiega [Sorpresa ed entropia](unit:entropia-e-informazione-1).

**Per approfondire**: R. Bryant e D. O'Hallaron, *Computer Systems: A Programmer's Perspective*, capitolo 2.
