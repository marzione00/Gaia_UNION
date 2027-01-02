---
unit: oggetti-e-funzioni-1
titolo: Incapsulamento e invarianti
sottotitolo: Chiudere i dati dietro pochi metodi, perché ciò che è vero all'inizio resti vero per sempre
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Stato incoerente di un oggetto
Una mattina il programma di una biblioteca annuncia che di un romanzo sono disponibili $-1$ copie. Il numero sta in una variabile, e nel programma ci sono quarantatré punti che la modificano, scritti in sei anni da cinque persone. Uno di loro ha sbagliato, e per trovarlo bisogna leggerli tutti. Si poteva fare in modo che i sospettati fossero **tre**?
:::

Un numero come quello ha una regola: sta fra zero e il totale delle copie. La regola era nella testa di chi ha scritto la prima riga, e da nessun'altra parte. Un **oggetto** è un modo di scriverla nel programma e di affidarla a qualcuno.

## L'idea in parole {#idea}

::: idea Il vetro del distributore
Un distributore di bevande tiene insieme due conti, le monete nella cassetta e le lattine sugli scaffali. Da fuori si vedono soltanto i tasti. Ogni tasto fa un lavoro completo: incassa **e** consegna, oppure restituisce tutto. Se il vetro fosse aperto, qualcuno prenderebbe una lattina senza pagare, e la sera i conti sarebbero falsi. Il vetro serve a questo: fa in modo che i due conti cambino soltanto **insieme**, per mano di chi conosce la regola.
:::

L'analogia ha due limiti.

- Un vetro è solido. In alcuni linguaggi, come Java, i campi privati sono protetti davvero; in Python un nome che comincia con `_` è un cartello con scritto «vietato entrare», e chi vuole passa.
- Un distributore serve un cliente per volta. Un oggetto chiamato da due parti di programma nello stesso momento può essere sorpreso con il lavoro a metà: se ne parla in [Corse critiche](unit:concorrenza-1).

## L'esperimento guidato {#esperimento}

::: previsione Sequenza minima che viola un invariante
Un oggetto Intervallo ha due campi, `basso` e `alto`, e promette `basso <= alto`. Ha tre metodi: `sali` sposta tutti e due di uno, `allarga` alza `alto`, `stringi` lo abbassa se `basso < alto`. Si parte da $2$ e $5$, e i campi sono chiusi. Quante chiamate servono per avere `basso` più grande di `alto`?
( ) Quattro, una più della larghezza di partenza.
( ) Dipende dall'ordine delle chiamate.
(x) Nessun numero di chiamate basta.
( ) Almeno otto, perché i campi arrivano fino a otto.
>>> esito
Ogni metodo, partendo da uno stato in cui la promessa è vera, ne lascia uno in cui è ancora vera. Dopo una chiamata è vera, quindi dopo due, quindi dopo mille. Per saperlo si sono guardati tre metodi, uno alla volta, senza provare nessuna sequenza.
:::

::: laboratorio oggetti
{"vista":"promessa","scelte":[{"nome":"un intervallo","classe":"Intervallo","campi":{"basso":2,"alto":5},"promessa":"basso <= alto","metodi":{"sali":["basso = basso + 1","alto = alto + 1"],"allarga":["alto = alto + 1"],"stringi":["if basso < alto: alto = alto - 1"]}},{"nome":"un controllo dimenticato","classe":"Intervallo","campi":{"basso":2,"alto":5},"promessa":"basso <= alto","metodi":{"sali":["basso = basso + 1","alto = alto + 1"],"allarga":["alto = alto + 1"],"stringi":["alto = alto - 1"]}},{"nome":"copie e prestiti","classe":"Scaffale","campi":{"copie":3,"prestiti":1},"promessa":"0 <= prestiti <= copie","metodi":{"presta":["if prestiti < copie: prestiti = prestiti + 1"],"rientra":["if prestiti > 0: prestiti = prestiti - 1"],"compra":["copie = copie + 1"],"scarta":["if copie > 0: copie = copie - 1"]}}]}
---
Nel terzo esempio uno dei quattro metodi tradisce la promessa. Leggili e di' quale, poi chiedi al laboratorio la strada più breve. Infine apri i campi e tocca una casella scura: quali metodi adesso si comportano male?
:::

## Il formalismo {#formalismo}

Un **oggetto** tiene insieme uno **stato**, cioè i valori dei suoi campi, e i **metodi**, le funzioni che possono leggerlo e cambiarlo. Una **classe** è il progetto da cui si costruiscono oggetti dello stesso tipo. L'**interfaccia** è l'elenco dei metodi con ciò che promettono: è tutto quello che serve sapere per usarlo.

::: definizione Invariante di un oggetto
Una proprietà $I(s)$ dello stato $s$ è un **invariante** se è vera appena l'oggetto è costruito e ogni volta che un metodo ha finito. **Incapsulare** vuol dire fare in modo che soltanto i metodi scrivano nei campi.
:::

::: lettura Tre obblighi e un vetro
{"w":486,"h":190,"items":[{"t":"line","p":[372,36,372,16],"c":"force2","w":3},{"t":"line","p":[372,16,128,16],"c":"force2","w":3},{"t":"line","p":[128,16,128,174],"c":"force2","w":3},{"t":"line","p":[128,174,372,174],"c":"force2","w":3},{"t":"line","p":[372,174,372,158],"c":"force2","w":3},{"t":"line","p":[372,68,372,126],"c":"force2","w":3},{"t":"poly","pts":[[192,66],[308,66],[308,124],[192,124]],"close":true,"c":"force","w":2.0,"parte":"c"},{"t":"text","p":[250.0,100.6],"s":"","c":"force","size":16,"parte":"c"},{"t":"text","p":[250,90],"s":"copie 3","c":"force","size":16,"parte":"c"},{"t":"text","p":[250,112],"s":"prestiti 1","c":"force","size":16,"parte":"c"},{"t":"arrow","p":[18,95,122,95],"c":"force3","w":3,"parte":"a"},{"t":"text","p":[66,84],"s":"costruisci","c":"force3","size":15,"parte":"a"},{"t":"poly","pts":[[328,36],[416,36],[416,68],[328,68]],"close":true,"c":"force2","w":2.0,"parte":"b"},{"t":"text","p":[372.0,57.25],"s":"presta","c":"force2","size":15,"parte":"b"},{"t":"arrow","p":[476,52,422,52],"c":"force2","w":2.6,"parte":"b"},{"t":"arrow","p":[324,52,312,82],"c":"force2","w":2.4,"parte":"b"},{"t":"poly","pts":[[328,126],[416,126],[416,158],[328,158]],"close":true,"c":"force2","w":2.0,"parte":"b"},{"t":"text","p":[372.0,147.25],"s":"rientra","c":"force2","size":15,"parte":"b"},{"t":"arrow","p":[476,142,422,142],"c":"force2","w":2.6,"parte":"b"},{"t":"arrow","p":[324,142,312,108],"c":"force2","w":2.4,"parte":"b"}]}
---
$$\parte{a}{I(s_0)}\qquad\quad\parte{b}{I(s)\;\Rightarrow\;I(m(s))}\qquad\quad\parte{c}{s}$$

[a] $s_0$ : lo stato appena **costruito** rispetta la promessa
[b] $m$ : ogni **metodo** la ritrova vera e la lascia vera
[c] $s$ : i **campi**, dietro il vetro, cambiano soltanto per mano dei metodi
:::

::: legge Conservazione dell'invariante
Se la promessa vale alla costruzione, se ogni metodo la conserva e se nessun altro scrive nei campi, allora vale dopo qualunque sequenza di chiamate, lunga quanto si vuole.
:::

Durante un metodo la promessa può essere falsa per un istante: `sali` alza `basso`, poi `alto`, e con un intervallo di larghezza zero fra le due righe `basso` supera `alto`. Conta soltanto il momento in cui il metodo restituisce la mano.

**Lo stesso oggetto, oppure uno uguale.** Un nome porta a un oggetto, e due nomi possono portare allo **stesso**: ciò che si cambia attraverso l'uno si vede attraverso l'altro. In Python `a is b` chiede se l'oggetto è lo stesso, `a == b` se i due valgono uguale. Due banconote da dieci euro sono uguali e sono due; il tuo conto e «il conto numero $17$» possono essere uno solo.

::: approfondimento Simula e la nascita degli oggetti
Negli anni Sessanta, a Oslo, Ole-Johan Dahl e Kristen Nygaard scrivevano programmi che simulavano porti e fabbriche. Ogni nave aveva i suoi dati e il suo comportamento, e conveniva tenerli nello stesso posto. Il linguaggio che ne nacque, Simula $67$, aveva già classi, oggetti e discendenza. Nel $1972$ David Parnas, su una rivista per ingegneri del software, diede la ragione più profonda: un programma si divide in parti **secondo le decisioni che potrebbero cambiare**, e ogni parte nasconde la sua. Nello stesso decennio, in California, il gruppo di Alan Kay costruì con Smalltalk un ambiente fatto di soli oggetti, finestre comprese. C++, Java, Python e JavaScript discendono in modi diversi da questi antenati.
:::

## Le dimostrazioni {#dimostrazione}

**Conservazione dell'invariante.** Si procede per induzione sul numero $n$ di chiamate. Con $n=0$ lo stato è $s_0$, e $I(s_0)$ vale per il primo obbligo. Supponi che dopo $n$ chiamate lo stato $s_n$ rispetti la promessa. Fra una chiamata e l'altra nessuno scrive nei campi, quindi la chiamata $n+1$ trova ancora $s_n$; il metodo $m$ produce $s_{n+1}=m(s_n)$, e per il secondo obbligo $I(s_{n+1})$ è vera. $\square$

**Dove serve il vetro.** Nella prova c'è una frase breve, «fra una chiamata e l'altra nessuno scrive nei campi». Se una riga qualunque del programma può farlo, l'induzione si spezza lì. Con il vetro, per controllare un oggetto di $k$ metodi bastano $k+1$ verifiche. Senza, bisogna guardare tutte le righe del programma che toccano quei campi, e tornare a guardarle ogni volta che se ne aggiunge una. $\square$

**Un vetro che perde.** Un metodo restituisce la lista interna, la stessa e senza copiarla. Chi la riceve ha un secondo nome per l'interno dell'oggetto, e una sua `append` cambia lo stato fra una chiamata e l'altra. Nessun metodo è sbagliato, eppure la frase breve è diventata falsa. $\square$

## Esempi svolti {#esempi}

::: esempio Coda circolare come oggetto
Una fila d'attesa è tenuta in un vettore di $N=5$ posti, disposti ad anello. I campi sono `inizio`, il posto del primo, e `quanti`. La promessa è $0\le\text{quanti}\le N$ e $0\le\text{inizio}<N$.

**Entrare.** Se `quanti` è minore di $5$, il nuovo va al posto $(\text{inizio}+\text{quanti})\bmod 5$ e `quanti` cresce di uno. Con `inizio` $=3$ e `quanti` $=4$ i posti occupati sono $3,4,0,1$, e il nuovo va in $(3+4)\bmod 5=2$.

**Uscire.** Se `quanti` è maggiore di zero, esce chi sta in `inizio`, che diventa $(\text{inizio}+1)\bmod 5$; `quanti` cala di uno.

**Il controllo.** Entrare porta `quanti` al più a $5$, uscire al meno a $0$, e il resto della divisione per $5$ sta sempre fra $0$ e $4$. Tre righe di verifica valgono per tutte le file possibili. Chi usa la fila ignora l'anello: domani si potrà sostituirlo con una lista, e nessuno se ne accorgerà.
:::

Lo scaffale della biblioteca, scritto come classe. Il metodo `vale` controlla la promessa, e il programma prova prima la strada giusta, poi quella che passa da un vetro che perde.

```python Uno scaffale che mantiene la promessa
class Scaffale:
    """Promessa: i lettori sono diversi fra loro e mai più delle copie."""

    def __init__(self, copie):
        self._copie = copie
        self._lettori = []

    def vale(self):
        lettori = self._lettori
        return len(set(lettori)) == len(lettori) <= self._copie

    def presta(self, chi):
        if chi in self._lettori or len(self._lettori) == self._copie:
            return False
        self._lettori.append(chi)
        return True

    def rientra(self, chi):
        if chi in self._lettori:
            self._lettori.remove(chi)

    def disponibili(self):
        return self._copie - len(self._lettori)

    def interno(self):
        return self._lettori

    def elenco(self):
        return tuple(self._lettori)

s = Scaffale(2)
for chi in ["Ada", "Alan", "Grace", "Ada"]:
    print(f"{chi:6}", s.presta(chi), s.disponibili(), s.vale())
try:
    s.elenco().append("Grace")
except AttributeError:
    print("una tupla resta com'è:", s.vale())
s.interno().append("Grace")
print("dal vetro che perde:", s.disponibili(), s.vale())
>>> uscita
Ada    True 1 True
Alan   True 0 True
Grace  False 0 True
Ada    False 0 True
una tupla resta com'è: True
dal vetro che perde: -1 False
```

Le prime quattro righe mostrano due prestiti riusciti e due rifiutati, con la promessa sempre vera. Poi `elenco` consegna una tupla, cioè una copia che resta com'è, e lo scaffale è salvo. `interno` consegna la lista stessa: basta una riga scritta altrove, e le copie disponibili diventano $-1$. È il guasto della biblioteca, e adesso si sa da dove può entrare.

## Gli errori tipici {#errori}

::: errore Metodi di lettura e scrittura per ogni campo
Se `scrivi_basso` e `scrivi_alto` accettano qualunque numero, il vetro è aperto e in più c'è un cartello. I metodi utili hanno il nome di un'azione completa, `sali`, `presta`, `trasferisci`, e portano da uno stato buono a un altro stato buono.
:::

::: errore Identità confusa con uguaglianza
`b = a` aggiunge un nome, e l'oggetto resta uno. Chi scrive `b = a` per avere una copia di sicurezza scopre che la copia cambia insieme all'originale. Una copia si chiede esplicitamente, per esempio con `list(a)`.
:::

::: errore Invariante controllato in parte dei metodi
Un metodo aggiunto per ultimo, come `scarta` nel laboratorio, è spesso quello che la rompe: chi lo scrive pensa alle copie e dimentica i prestiti. L'invariante va scritto in cima alla classe, dove chiunque aggiunga un metodo lo legge.
:::

## Esercizi {#esercizi}

::: esercizio Invariante di un orologio [base]
Un Orologio promette `0 <= ore <= 23` e `0 <= minuti <= 59`. Il metodo `avanti` è: `minuti = minuti + 1`, poi `if minuti == 60:` con `minuti = 0` e `ore = ore + 1`. Mantiene la promessa? Se no, correggilo.
>>> soluzione
**Il caso che la rompe.** Da $23$ ore e $59$ minuti si arriva a $24$ ore e $0$ minuti: la promessa è falsa. Da ogni altro stato va bene.
---
**La correzione.** `ore = (ore + 1) % 24`: il resto della divisione per $24$ sta sempre fra $0$ e $23$.
:::

::: esercizio Numero di oggetti creati [base]
Si esegue `a = [1, 2]`, poi `b = a`, poi `c = [1, 2]`, poi `b.append(3)`. Quanti oggetti lista esistono? Quanto valgono `a`, `c`, `a is b`, `a == b`, `a == c`?
>>> soluzione
**Due liste.** Ogni coppia di parentesi quadre ne costruisce una; `b = a` ne riusa una.
---
**I valori.** `a` è `[1, 2, 3]` e `c` è `[1, 2]`. `a is b` e `a == b` sono vere, `a == c` è falsa: prima di `append` era vera.
:::

::: esercizio Invariante di un triangolo [medio]
Un Triangolo ha i lati $a\ge b\ge c>0$ e promette $a<b+c$. Il metodo `allunga(d)` aggiunge $d>0$ al lato $a$. Per quali $d$ mantiene la promessa? Il metodo `scala(k)`, che moltiplica i tre lati per $k>0$, ha bisogno di un controllo?
>>> soluzione
**Allungare.** Dopo il metodo serve $a+d<b+c$, cioè $d<b+c-a$. Il numero a destra è positivo proprio perché la promessa valeva prima.
---
**Scalare.** Da $a<b+c$, moltiplicando per $k>0$, segue $ka<kb+kc$, e anche l'ordine dei lati resta: basta controllare $k>0$.
---
**La lezione.** Il controllo di un metodo si ricava dalla promessa scritta **dopo** il metodo, risalendo.
:::

::: esercizio Stati di una coda circolare [medio]
Nella fila ad anello con $N$ posti, quante coppie (`inizio`, `quanti`) rispettano la promessa? Quante rappresentano la fila vuota? Perché chi confronta due file non può limitarsi a confrontare i campi?
>>> soluzione
**Tutte.** `inizio` ha $N$ valori e `quanti` ne ha $N+1$, da $0$ a $N$: sono $N(N+1)$ coppie. Con $N=5$ sono $30$.
---
**Le vuote.** Quelle con `quanti` $=0$, qualunque sia `inizio`: $N$.
---
**Il confronto.** Due file vuote con `inizio` diverso hanno campi diversi e sono la stessa fila per chi le usa. L'uguaglianza va decisa sul **significato**: le persone in attesa, nell'ordine.
:::

::: esercizio Funzione di astrazione [avanzato]
Un Insieme di numeri è tenuto in una lista. Nella versione A la lista è crescente e senza ripetizioni; nella versione B non c'è alcuna promessa. (a) Quante liste di lunghezza $3$ rappresentano $\{1,2\}$ in ciascuna versione? (b) Dimostra che nella versione A due insiemi sono uguali se e solo se le liste sono uguali. (c) Quale delle due rende veloce aggiungere e quale cercare?
>>> soluzione
**(a)** Nella A nessuna: l'unica lista è $[1,2]$, lunga $2$. Nella B tutte quelle fatte di $1$ e $2$ in cui compaiono tutti e due: $2^3-2=6$.
---
**(b)** Se le liste sono uguali gli insiemi lo sono. Viceversa, il primo elemento di una lista crescente è il minimo dell'insieme, il secondo è il minimo di ciò che resta, e così via: l'insieme determina la lista un posto alla volta.
---
**(c)** Nella B si aggiunge in fondo, un passo, e si cerca guardando tutto. Nella A si cerca per dimezzamenti, circa $\log_2 n$ confronti, e per aggiungere bisogna spostare chi viene dopo. La promessa costa a chi scrive e ripaga chi legge. $\square$
:::

## Hai capito? {#domande}

::: domanda Scopo dell'incapsulamento
Perché conviene chiudere i campi di un oggetto?
( ) Per rendere il programma più veloce. | Un metodo in più costa semmai qualcosa.
( ) Per tenere segreti i dati agli altri programmatori. | Il codice è leggibile da tutti: si regola chi scrive, più che chi guarda.
(x) Perché la promessa si possa controllare guardando soltanto i metodi. | È l'ipotesi che regge tutta la prova.
:::

::: domanda Violazione temporanea di un invariante
Dentro `sali`, dopo la prima riga, `basso` è più grande di `alto`. L'oggetto è guasto?
( ) Sì, un invariante deve valere dopo ogni riga. | Così sarebbe impossibile cambiare due campi legati fra loro.
( ) Dipende dal linguaggio. | L'idea è la stessa in tutti.
(x) No, la promessa deve valere quando il metodo finisce. | Purché nessuno guardi l'oggetto nel frattempo.
:::

::: domanda Esposizione della rappresentazione interna
Un metodo restituisce la lista interna dell'oggetto. Qual è il rischio?
(x) Chi la riceve può cambiare lo stato senza passare dai metodi. | Ha in mano un secondo nome per la stessa lista.
( ) La lista occupa il doppio della memoria. | Al contrario: è una sola, ed è questo il guaio.
( ) Nessuno, se il nome comincia con `_`. | Il nome del campo resta fuori dal discorso: la lista è già uscita.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un oggetto tiene insieme i dati e le poche funzioni che possono cambiarli.
- La promessa si controlla alla costruzione e una volta per metodo, e vale per ogni sequenza di chiamate.
- Il vetro è un'ipotesi della prova: se qualcuno scrive nei campi da fuori, la prova cade.
- Due nomi possono portare allo stesso oggetto: chi consegna l'interno consegna anche il diritto di cambiarlo.
:::

**Prima di questa lezione**: [Specifica e correttezza di un programma](unit:fondamenti-di-programmazione-2), [Condizione più debole e verifica formale](unit:lambda-calcolo-tipi-e-correttezza-4).

**Dopo questa lezione**: [Polimorfismo e principio di sostituzione](unit:oggetti-e-funzioni-2).

**Per approfondire**: D. L. Parnas, *On the Criteria To Be Used in Decomposing Systems into Modules*, 1972; B. Liskov, J. Guttag, *Program Development in Java*, 2000.
