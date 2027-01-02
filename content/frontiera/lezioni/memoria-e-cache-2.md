---
unit: memoria-e-cache-2
titolo: Blocchi, insiemi, etichette
sottotitolo: Come una cache trova un dato in un miliardesimo di secondo senza cercarlo, e perché a volte lo butta via troppo presto
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Individuazione di un blocco nella cache
Una cache contiene $768$ blocchi presi qua e là da una memoria di miliardi di byte. Il processore chiede l'indirizzo $68$. Il blocco che lo contiene c'è, oppure no? E se c'è, in quale dei $768$ posti? La risposta deve arrivare in un nanosecondo, per ogni lettura, quattro miliardi di volte al secondo.
:::

Guardare tutti i posti uno dopo l'altro richiederebbe centinaia di confronti. Serve un'idea che renda superflua la ricerca: decidere **prima** dove ogni blocco può stare.

## L'idea in parole {#idea}

::: idea Un guardaroba con i numeri
Un teatro ha un guardaroba con cento ganci. Se ogni cappotto si appende al gancio dato dalle ultime due cifre del biglietto, chi cerca il cappotto $4\,568$ va dritto al gancio $68$. Al gancio c'è un cartellino con le cifre rimanenti, $45$: se coincide il cappotto è quello, altrimenti è di un altro.
:::

Il sistema è fulmineo e ha un punto debole. I biglietti $4\,568$ e $1\,268$ vogliono lo stesso gancio, e il secondo arrivato fa togliere il primo, anche se intorno ci sono novanta ganci vuoti. Il rimedio è mettere più ganci per numero: due, quattro, dodici. Si guarda ancora un posto solo, e lì si confrontano pochi cartellini insieme.

L'analogia ha due limiti.

- Un cappotto tolto dal gancio va consegnato a qualcuno. Un blocco che esce dalla cache si può spesso dimenticare, perché l'originale è ancora in memoria.
- I biglietti del teatro sono numeri a caso. Gli indirizzi di un programma sono regolari, e una regolarità sfortunata li manda tutti allo stesso gancio.

## L'esperimento guidato {#esperimento}

::: previsione Conflitto fra due indirizzi
Una cache ha quattro posti da $16$ byte, numerati da $0$ a $3$; il blocco numero $k$ va nel posto $k\bmod4$. Un programma legge in alternanza gli indirizzi $0$, $64$, $0$, $64$, $0$, $64$. Quante letture vanno a segno?
( ) $4$, tutte tranne le prime due.
( ) $3$
(x) Nessuna.
( ) $5$
>>> esito
L'indirizzo $0$ è nel blocco $0$, il $64$ nel blocco $4$, e $4\bmod4=0$: lo stesso posto. Ogni lettura scaccia l'altro blocco, mentre tre posti restano vuoti. Con due insiemi da due posti ciascuno i due blocchi convivono e le letture a segno diventano quattro.
:::

::: laboratorio cache
{"vista":"accessi","blocco":16,"bit":8,"politica":"lru","scelte":[{"nome":"un po' di tutto","indirizzi":[0,4,8,12,16,64,0,68,4,128],"insiemi":4,"vie":1},{"nome":"due che si scacciano","indirizzi":[0,64,0,64,0,64],"insiemi":4,"vie":1},{"nome":"un giro troppo lungo","indirizzi":[0,16,32,48,64,0,16,32,48,64],"insiemi":4,"vie":1}]}
---
Per ogni indirizzo trova prima l'insieme guardando i due bit centrali, poi di' se andrà a segno. Cambia «Posti per blocco»: la grandezza della cache è sempre la stessa, cambia quanta libertà ha ogni blocco. Nel terzo esempio la libertà completa va meglio o peggio?
:::

Nei primi due esempi la libertà aiuta. Nel terzo accade il contrario: con i posti obbligati tre letture su dieci vanno a segno, con la libertà completa nessuna. È il giro appena più grande della cache, già incontrato nell'ultimo esercizio della lezione precedente.

## Il formalismo {#formalismo}

::: definizione Insiemi, vie, etichetta
Una cache ha $S$ **insiemi**, ciascuno con $E$ posti, detti **vie**, e blocchi da $B$ byte; $S$ e $B$ sono potenze di due. L'indirizzo $x$ sta nel blocco numero $\lfloor x/B\rfloor$, che può stare soltanto nell'insieme $\lfloor x/B\rfloor\bmod S$. Accanto a ogni blocco si conserva la sua **etichetta**, $\lfloor x/(BS)\rfloor$, che lo distingue dagli altri dello stesso insieme.
:::

Le divisioni per potenze di due sono gratis: basta tagliare la fila di bit. L'indirizzo si divide in tre pezzi, e ogni pezzo fa un lavoro.

::: lettura L'indirizzo in tre pezzi
{"w":420,"h":226,"items":[{"t":"text","p":[54,32],"s":"68 =","c":"ax","size":18},{"t":"poly","pts":[[92,14],[122,14],[122,42],[92,42]],"close":true,"c":"force","w":1.8,"parte":"e"},{"t":"text","p":[107.0,33.95],"s":"0","c":"force","size":17,"parte":"e"},{"t":"poly","pts":[[122,14],[152,14],[152,42],[122,42]],"close":true,"c":"force","w":1.8,"parte":"e"},{"t":"text","p":[137.0,33.95],"s":"1","c":"force","size":17,"parte":"e"},{"t":"poly","pts":[[152,14],[182,14],[182,42],[152,42]],"close":true,"c":"force2","w":1.8,"parte":"i"},{"t":"text","p":[167.0,33.95],"s":"0","c":"force2","size":17,"parte":"i"},{"t":"poly","pts":[[182,14],[212,14],[212,42],[182,42]],"close":true,"c":"force2","w":1.8,"parte":"i"},{"t":"text","p":[197.0,33.95],"s":"0","c":"force2","size":17,"parte":"i"},{"t":"poly","pts":[[212,14],[242,14],[242,42],[212,42]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[227.0,33.95],"s":"0","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[242,14],[272,14],[272,42],[242,42]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[257.0,33.95],"s":"1","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[272,14],[302,14],[302,42],[272,42]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[287.0,33.95],"s":"0","c":"force3","size":17,"parte":"s"},{"t":"poly","pts":[[302,14],[332,14],[332,42],[302,42]],"close":true,"c":"force3","w":1.8,"parte":"s"},{"t":"text","p":[317.0,33.95],"s":"0","c":"force3","size":17,"parte":"s"},{"t":"text","p":[122,62],"s":"etichetta","c":"force","size":14,"parte":"e"},{"t":"text","p":[182,62],"s":"insieme","c":"force2","size":14,"parte":"i"},{"t":"text","p":[272,62],"s":"posto nel blocco","c":"force3","size":14,"parte":"s"},{"t":"text","p":[26,112],"s":"0","c":"force2","size":16,"parte":"i"},{"t":"poly","pts":[[44,92],[104,92],[104,120],[44,120]],"close":true,"c":"force2","w":2,"parte":"i"},{"t":"poly","pts":[[104,92],[360,92],[360,120],[104,120]],"close":true,"c":"force2","w":2,"parte":"i"},{"t":"text","p":[26,144],"s":"1","c":"muted","size":16},{"t":"poly","pts":[[44,124],[104,124],[104,152],[44,152]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[104,124],[360,124],[360,152],[104,152]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[26,176],"s":"2","c":"muted","size":16},{"t":"poly","pts":[[44,156],[104,156],[104,184],[44,184]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[104,156],[360,156],[360,184],[104,184]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[26,208],"s":"3","c":"muted","size":16},{"t":"poly","pts":[[44,188],[104,188],[104,216],[44,216]],"close":true,"c":"muted","w":1.2},{"t":"poly","pts":[[104,188],[360,188],[360,216],[104,216]],"close":true,"c":"muted","w":1.2},{"t":"text","p":[74,112],"s":"01","c":"force","size":17,"parte":"e"},{"t":"line","p":[120,92,120,120],"c":"muted","w":0.8},{"t":"line","p":[136,92,136,120],"c":"muted","w":0.8},{"t":"line","p":[152,92,152,120],"c":"muted","w":0.8},{"t":"line","p":[168,92,168,120],"c":"muted","w":0.8},{"t":"line","p":[184,92,184,120],"c":"muted","w":0.8},{"t":"line","p":[200,92,200,120],"c":"muted","w":0.8},{"t":"line","p":[216,92,216,120],"c":"muted","w":0.8},{"t":"line","p":[232,92,232,120],"c":"muted","w":0.8},{"t":"line","p":[248,92,248,120],"c":"muted","w":0.8},{"t":"line","p":[264,92,264,120],"c":"muted","w":0.8},{"t":"line","p":[280,92,280,120],"c":"muted","w":0.8},{"t":"line","p":[296,92,296,120],"c":"muted","w":0.8},{"t":"line","p":[312,92,312,120],"c":"muted","w":0.8},{"t":"line","p":[328,92,328,120],"c":"muted","w":0.8},{"t":"line","p":[344,92,344,120],"c":"muted","w":0.8},{"t":"rect","p":[169,94,14,24],"c":"force3","parte":"s"},{"t":"text","p":[386,112],"s":"64…79","c":"muted","size":13},{"t":"text","p":[74,144],"s":"00","c":"muted","size":16},{"t":"text","p":[386,144],"s":"16…31","c":"muted","size":13}]}
---
$$68=\parte{e}{01}\,\parte{i}{00}\,\parte{s}{0100}_2\qquad B=16=2^4,\quad S=4=2^2$$

[s] $0100$ : gli ultimi $\log_2B$ bit: il posto dentro il blocco, il quarto partendo da zero
[i] $00$ : i $\log_2S$ bit seguenti: l'insieme in cui guardare
[e] $01$ : i bit rimasti: l'etichetta, da confrontare con quella conservata; coincide, quindi la lettura va a segno
:::

La grandezza della cache è $S\cdot E\cdot B$. Una L1 da $48$ KiB con blocchi da $64$ byte e $12$ vie ha $48\cdot1024/(64\cdot12)=64$ insiemi: sei bit per il posto nel blocco, sei per l'insieme, tutti gli altri per l'etichetta. Dodici confronti fatti insieme danno la risposta.

Se $E=1$ ogni blocco ha un posto obbligato, e la cache si dice **a posto unico**. Se $S=1$ ogni blocco può andare ovunque, e si dice **libera**: si confrontano tutte le etichette, e per questo si usa soltanto quando è piccola.

Quando un insieme è pieno qualcuno deve uscire. La regola più comune manda via il blocco usato **meno di recente**, in inglese *least recently used*, LRU.

::: legge Classificazione dei mancati
- **Prima visita.** Il blocco entra per la prima volta: nessuna cache lo può evitare.
- **Poco spazio.** Il blocco mancherebbe anche in una cache libera della stessa grandezza.
- **Posto conteso.** In una cache libera ci sarebbe ancora: lo ha scacciato un compagno dello stesso insieme.
:::

Distinguerle serve a scegliere il rimedio: blocchi più grandi o letture in anticipo per la prima, dati più raccolti o cache più grandi per la seconda, più vie o indirizzi disposti meglio per la terza.

**Scrivere.** Quando si modifica un dato in cache, l'originale diventa vecchio. Quasi tutte le cache rimandano: segnano il blocco come **modificato** e lo riportano in memoria soltanto quando esce. Mille scritture sullo stesso blocco costano così un viaggio solo.

::: approfondimento Coerenza fra le cache
Un processore di oggi contiene più unità di calcolo, ciascuna con la propria L1. Se due di loro tengono una copia dello stesso blocco e una scrive, l'altra ha in mano un valore vecchio. Un protocollo lo impedisce. Prima di scrivere, un'unità annuncia il blocco alle altre, che buttano la loro copia; alla lettura seguente dovranno richiederlo. La correttezza è garantita, e il prezzo è nascosto. Se due programmi paralleli modificano due variabili **diverse** che per caso abitano nello stesso blocco di $64$ byte, il blocco rimbalza da un'unità all'altra a ogni scrittura, e aggiungere unità di calcolo rallenta tutto. Il rimedio è bizzarro e semplice: lasciare del posto vuoto fra le due variabili.
:::

## Le dimostrazioni {#dimostrazione}

**L'etichetta basta.** Siano $x$ e $y$ due indirizzi con la stessa etichetta e lo stesso insieme. Il numero di blocco si scrive $q=S\cdot\text{etichetta}+\text{insieme}$, in un modo solo, perché l'insieme è il resto della divisione per $S$. Quindi $x$ e $y$ sono nello stesso blocco. Confrontare le etichette dentro un insieme equivale a confrontare i numeri di blocco interi. $\square$

**Con LRU una cache libera più grande non fa mai peggio.** Dopo ogni lettura una cache libera da $k$ blocchi contiene i $k$ blocchi diversi usati più di recente. Quella da $k+1$ contiene quegli stessi e uno in più. Dunque ogni lettura a segno nella prima lo è anche nella seconda. $\square$

Sembra ovvio, e per altre regole è falso: con «esce il più vecchio» una memoria più grande può mancare di più, come si vedrà in [Regole di sostituzione delle pagine](unit:sistemi-operativi-3).

**Quando i conflitti sono impossibili.** Se un programma usa al più $E$ blocchi per insieme, dopo la prima visita nessuno di loro esce più, perché l'insieme li contiene tutti. In particolare $S\cdot E$ blocchi **consecutivi** in memoria riempiono la cache con precisione, $E$ per insieme. $\square$

## Esempi svolti {#esempi}

::: esempio Dieci letture in una cache diretta
Cache con quattro insiemi, una via, blocchi da $16$ byte. Si leggono $0,4,8,12,16,64,0,68,4,128$. Che cosa succede?

**I blocchi.** I numeri sono $0,0,0,0,1,4,0,4,0,8$, e gli insiemi $0,0,0,0,1,0,0,0,0,0$.

**I primi.** $0$ manca, poi $4,8,12$ vanno a segno. $16$ manca, alla prima visita.

**La contesa.** $64$ manca alla prima visita e scaccia il blocco $0$. Poi $0$, $68$ e $4$ mancano per il posto conteso. $128$ è una prima visita.

**Il bilancio.** Tre a segno, sette mancate: quattro prime visite e tre contese. Con due insiemi da due vie le contese spariscono, e le letture a segno sono sei.
:::

::: esempio Passo in memoria e conflitti
La tabella della lezione precedente ha righe da $4096$ numeri di $4$ byte. Scendendo per colonne in una L1 con $64$ insiemi, $12$ vie e blocchi da $64$ byte, quanti insiemi si usano?

**Il passo.** Fra una riga e la seguente ci sono $16\,384$ byte, cioè $256$ blocchi. $256$ è multiplo di $64$: tutti i blocchi della colonna cadono nello **stesso** insieme.

**La conseguenza.** Dei $768$ posti della cache se ne usano $12$. Anche una colonna di sole tredici righe mancherebbe sempre.

**Il rimedio.** Allungare ogni riga di qualche elemento inutilizzato. Con $4112$ numeri per riga il passo è di $257$ blocchi, e i $64$ insiemi si usano a turno.
:::

Il programma segue una cache a insiemi e distingue le tre ragioni con una cache libera affiancata.

```python Le ragioni dei mancati
def segui(indirizzi, S, E, B):
    insiemi = [[] for _ in range(S)]
    libera, visti = [], set()
    conto = {"a segno": 0, "prima visita": 0, "poco spazio": 0, "posto conteso": 0}
    for x in indirizzi:
        b = x // B
        qui = insiemi[b % S]
        if b in qui:
            esito = "a segno"
        elif b not in visti:
            esito = "prima visita"
        else:
            esito = "posto conteso" if b in libera else "poco spazio"
        conto[esito] += 1
        visti.add(b)
        for posti, quanti in ((qui, E), (libera, S * E)):
            if b in posti:
                posti.remove(b)
            posti.append(b)
            if len(posti) > quanti:
                posti.pop(0)
    return list(conto.values())

dieci = [0, 4, 8, 12, 16, 64, 0, 68, 4, 128]
print(segui(dieci, 4, 1, 16), segui(dieci, 2, 2, 16))
giro = [0, 16, 32, 48, 64] * 2
print(segui(giro, 4, 1, 16), segui(giro, 1, 4, 16))
for largo in (4096, 4112):
    colonne = [4 * (i * largo + j) for j in range(16) for i in range(512)]
    print(largo, segui(colonne, 64, 12, 64))
>>> uscita
[3, 4, 0, 3] [6, 4, 0, 0]
[3, 5, 2, 0] [0, 5, 5, 0]
4096 [0, 512, 0, 7680]
4112 [7680, 512, 0, 0]
```

I quattro numeri sono, in ordine: a segno, prima visita, poco spazio, posto conteso. Nelle ultime due righe la tabella ha $512$ righe, e i suoi blocchi starebbero comodi nella cache. Con $4096$ colonne ogni lettura manca, quasi sempre per contesa. Con sedici colonne in più mancano soltanto le prime visite.

## Gli errori tipici {#errori}

::: errore Insieme scelto con i bit più significativi
Se l'insieme fosse dato dai bit più a sinistra, un vettore intero cadrebbe in un insieme solo, perché indirizzi vicini hanno gli stessi primi bit. Con i bit centrali i blocchi vicini si distribuiscono su insiemi diversi.
:::

::: errore Rimedio unico per ogni tipo di mancato
Raddoppiare la cache lascia intatte le prime visite, e raddoppiare le vie è inutile quando manca lo spazio. Prima di cambiare qualcosa si contano le tre specie, con un simulatore o con i contatori del processore.
:::

::: errore Dimensioni a potenza di due
Tabelle larghe $1024$ o $4096$ elementi sembrano naturali, e sono proprio quelle che mandano ogni colonna allo stesso insieme. Se le colonne contano, una larghezza un po' diversa può cambiare i tempi di dieci volte.
:::

## Esercizi {#esercizi}

::: esercizio Scomposizione di un indirizzo [base]
Con indirizzi di $8$ bit, blocchi da $16$ byte e quattro insiemi, trova etichetta, insieme e posto per $108$ e per $44$. Possono stare in cache insieme, con una via?
>>> soluzione
**Il primo.** $108=01\,10\,1100$: etichetta $1$, insieme $2$, posto $12$.
---
**Il secondo.** $44=00\,10\,1100$: etichetta $0$, insieme $2$, posto $12$.
---
**Insieme.** Stesso insieme, etichette diverse: con una via sola si scacciano.
:::

::: esercizio Parametri di una cache [base]
Una cache da $32$ KiB ha blocchi da $64$ byte e $8$ vie. Quanti blocchi contiene? Quanti insiemi ha? Con indirizzi di $48$ bit, quanti bit ha l'etichetta?
>>> soluzione
**I blocchi.** $32\,768/64=512$.
---
**Gli insiemi.** $512/8=64$.
---
**L'etichetta.** $48-6-6=36$ bit.
:::

::: esercizio Associatività e numero di mancati [medio]
Si leggono $12,44,13,108,40,15$, con blocchi da $16$ byte e quattro posti in tutto. Segui gli accessi con quattro insiemi da una via, poi con due insiemi da due vie e regola LRU. Quale dei due manca di meno?
>>> soluzione
**I blocchi.** $0,2,0,6,2,0$.
---
**Quattro insiemi.** Insiemi $0,2,0,2,2,0$. Mancano $0$, $2$, $6$ e poi $2$, scacciato da $6$. A segno i due ritorni di $0$: quattro mancati.
---
**Due insiemi.** Sono tutti pari, quindi nell'insieme $0$. Entrano $0$ e $2$; $0$ va a segno; $6$ fa uscire $2$; $2$ fa uscire $0$; $0$ manca. Cinque mancati. Più libertà aiuta di solito, e qui no.
:::

::: esercizio Conflitti fra tre vettori [medio]
Il ciclo `c[i] = a[i] + b[i]` lavora su tre vettori di numeri da $8$ byte, ciascuno all'inizio di un blocco e a distanza di esattamente $32$ KiB dal precedente. La cache ha $32$ KiB, blocchi da $64$ byte, e due vie. Quanti mancati ci sono per ogni otto elementi? E con quattro vie?
>>> soluzione
**L'insieme.** $32$ KiB è un multiplo di $S\cdot B=16$ KiB: `a[i]`, `b[i]`, `c[i]` cadono nello stesso insieme.
---
**Due vie.** Tre blocchi in due posti, visitati in cerchio: manca sempre. $3\cdot8=24$ mancati ogni otto elementi.
---
**Quattro vie.** I tre blocchi convivono: tre mancati ogni otto elementi, uno per vettore.
:::

::: esercizio Stima dei parametri dai tempi di accesso [avanzato]
Un programma legge molte volte in cerchio $n$ indirizzi distanti $d$ byte e misura il tempo medio. Con quale esperimento si scopre la grandezza di un blocco? E il numero di vie, sapendo che la cache ha $S\cdot B\le4096$? Spiega perché funzionano.
>>> soluzione
**Il blocco.** Si legge una zona molto più grande della cache, con passo $d=8,16,32,\dots$ Finché $d<B$ più letture cadono nello stesso blocco e la frazione di mancati è $d/B$: il tempo cresce con $d$. Quando $d\ge B$ ogni lettura manca e il tempo si ferma: il ginocchio è a $d=B$.
---
**Le vie.** Con $d=4096$, multiplo di $S\cdot B$, tutti gli indirizzi cadono nello stesso insieme. Con $n\le E$ dopo il primo giro vanno sempre a segno. Con $n=E+1$ e regola LRU mancano sempre: il tempo fa un salto fra $n=E$ e $n=E+1$. $\square$
---
**In pratica.** Si legge seguendo indirizzi conservati in memoria, perché altrimenti il processore anticipa le letture regolari e la misura inganna.
:::

## Hai capito? {#domande}

::: domanda Funzione dell'etichetta
In un insieme il posto è occupato. Che cosa dice l'etichetta?
(x) Quale dei tanti blocchi che possono stare lì è presente. | Insieme al numero dell'insieme individua il blocco.
( ) Se il blocco è stato modificato. | Lo dice un altro bit, conservato accanto.
( ) Quale byte del blocco serve. | Lo dicono gli ultimi bit dell'indirizzo.
:::

::: domanda Associatività e prime visite
In un programma quasi tutti i mancati sono prime visite. Si passa a una cache quattro volte più grande. Che cosa cambia?
( ) I mancati diventano un quarto. | Succede quando la ragione è lo spazio.
(x) Quasi niente. | Un blocco mai visto manca in qualunque cache.
( ) I mancati aumentano, perché ci sono più insiemi. | Gli insiemi in più lasciano le prime visite come sono.
:::

::: domanda Insieme di un blocco
Una cache ha $128$ insiemi. In quale va il blocco numero $1000$?
( ) $7$ | È il quoziente, cioè l'etichetta.
( ) $1000$ | Gli insiemi sono numerati da $0$ a $127$.
(x) $104$ | $1000=7\cdot128+104$; il $7$ è l'etichetta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'indirizzo si taglia in etichetta, insieme, posto nel blocco; la grandezza è $S\cdot E\cdot B$.
- Si guarda un insieme solo e si confrontano le sue etichette.
- Prima visita, poco spazio, posto conteso: tre ragioni e tre rimedi.
- Un passo multiplo di $S\cdot B$ usa un insieme solo.
:::

**Prima di questa lezione**: [Principio di località](unit:memoria-e-cache-1), [Numerazione binaria](unit:rappresentazione-dellinformazione-1).

**Dopo questa lezione**: [Ottimizzazione degli accessi alla memoria](unit:memoria-e-cache-3).

**Per approfondire**: J. Hennessy e D. Patterson, *Computer Architecture: A Quantitative Approach*, capitolo 2.
