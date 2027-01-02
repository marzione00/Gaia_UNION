---
unit: reti-bayesiane-2
titolo: Cammini aperti e indipendenza
sottotitolo: Leggere le indipendenze sulla mappa
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Correlazione prodotta da una selezione
Fra gli attori famosi, quelli molto belli sembrano recitare peggio. Bellezza e talento si escludono? Nella popolazione, per quanto ne sappiamo, sono privi di legame. Eppure fra i famosi il legame c'è, ed è negativo. Da dove viene?
:::

Viene da come hai scelto chi guardare. Si diventa famosi con la bellezza **oppure** con il talento. Guardando soltanto i famosi, chi manca dell'una deve avere l'altro. Una mappa con le frecce permette di prevedere questi effetti senza calcolare un solo numero.

## L'idea in parole {#idea}

::: idea Tubi e rubinetti
Immagina che le frecce siano tubi e che l'informazione sia acqua. Lungo una **catena** o a partire da una **fonte comune** l'acqua passa fino a quando il punto di mezzo è ignoto. Conoscerlo chiude il rubinetto. Dove due frecce **si scontrano** la regola è rovesciata: l'acqua è ferma, e il rubinetto si apre quando conosci il punto dello scontro, o qualcosa che ne discende.
:::

L'analogia ha due limiti.

- I tubi dicono se l'acqua **può** passare. Quanta ne passa dipende dai numeri delle tabelle, e può essere quasi nulla.
- L'acqua scorre in un verso. L'informazione va in entrambi, qualunque sia il verso delle frecce.

## L'esperimento guidato {#esperimento}

::: previsione Dipendenza fra cause con un effetto comune
Nel giardino, sapere se l'irrigatore era acceso dice qualcosa sulla **strada**? Ci sono due cammini: uno passa per l'erba, dove due frecce si scontrano; l'altro sale alle nuvole e scende per la pioggia. Conosci il cielo, e vedi l'erba bagnata. Allora…
( ) nessuna informazione passa: il cielo chiude tutto.
(x) passa dall'erba, che ora è aperta.
( ) passa dalle nuvole.
( ) passa da entrambe.
>>> esito
Il cielo noto chiude il cammino delle nuvole. L'erba nota apre quello dello scontro. Con il solo cielo i due fatti sarebbero indipendenti: un indizio in più ha **creato** un legame.
:::

::: laboratorio indizi
{"vista":"cammini"}
---
Scegli due nodi e tocca quelli da conoscere. Cerca il gruppo più piccolo di nodi che separa irrigatore e strada.
:::

## Il formalismo {#formalismo}

I pezzi con cui si costruisce ogni cammino sono tre.

| pezzo | disegno | senza sapere $B$ | sapendo $B$ |
|---|---|---|---|
| catena | $A\to B\to C$ | aperto | chiuso |
| fonte comune | $A\leftarrow B\to C$ | aperto | chiuso |
| scontro | $A\to B\leftarrow C$ | chiuso | aperto |

::: lettura Che cosa promette ogni pezzo
{"w":440,"h":190,"items":[{"t":"text","p":[66,47],"s":"catena","size":15,"c":"force","parte":"d"},{"t":"circle","p":[152,42,14],"c":"force","vuoto":true,"parte":"d"},{"t":"text","p":[152,48],"s":"A","size":16,"c":"ax","i":true,"parte":"d"},{"t":"circle","p":[218,42,14],"c":"accent","vuoto":true,"parte":"d"},{"t":"text","p":[218,48],"s":"B","size":16,"c":"ax","i":true,"parte":"d"},{"t":"circle","p":[284,42,14],"c":"force","vuoto":true,"parte":"d"},{"t":"text","p":[284,48],"s":"C","size":16,"c":"ax","i":true,"parte":"d"},{"t":"arrow","p":[169,42,201,42],"c":"force","w":2.4,"parte":"d"},{"t":"arrow","p":[235,42,267,42],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[318,47],"s":"B noto: chiuso","size":15,"c":"force","a":"start","parte":"d"},{"t":"text","p":[66,109],"s":"fonte comune","size":15,"c":"force","parte":"d"},{"t":"circle","p":[152,104,14],"c":"force","vuoto":true,"parte":"d"},{"t":"text","p":[152,110],"s":"A","size":16,"c":"ax","i":true,"parte":"d"},{"t":"circle","p":[218,104,14],"c":"accent","vuoto":true,"parte":"d"},{"t":"text","p":[218,110],"s":"B","size":16,"c":"ax","i":true,"parte":"d"},{"t":"circle","p":[284,104,14],"c":"force","vuoto":true,"parte":"d"},{"t":"text","p":[284,110],"s":"C","size":16,"c":"ax","i":true,"parte":"d"},{"t":"arrow","p":[201,104,169,104],"c":"force","w":2.4,"parte":"d"},{"t":"arrow","p":[235,104,267,104],"c":"force","w":2.4,"parte":"d"},{"t":"text","p":[318,109],"s":"B noto: chiuso","size":15,"c":"force","a":"start","parte":"d"},{"t":"text","p":[66,171],"s":"scontro","size":15,"c":"force2","parte":"s"},{"t":"circle","p":[152,166,14],"c":"force2","vuoto":true,"parte":"s"},{"t":"text","p":[152,172],"s":"A","size":16,"c":"ax","i":true,"parte":"s"},{"t":"circle","p":[218,166,14],"c":"accent","vuoto":true,"parte":"s"},{"t":"text","p":[218,172],"s":"B","size":16,"c":"ax","i":true,"parte":"s"},{"t":"circle","p":[284,166,14],"c":"force2","vuoto":true,"parte":"s"},{"t":"text","p":[284,172],"s":"C","size":16,"c":"ax","i":true,"parte":"s"},{"t":"arrow","p":[169,166,201,166],"c":"force2","w":2.4,"parte":"s"},{"t":"arrow","p":[267,166,235,166],"c":"force2","w":2.4,"parte":"s"},{"t":"text","p":[318,171],"s":"B noto: aperto","size":15,"c":"force2","a":"start","parte":"s"}]}
---
Il nodo di mezzo decide se fra $A$ e $C$ passa qualcosa.

$$\parte{d}{P(a,c\mid b)=P(a\mid b)\,P(c\mid b)}\qquad\parte{s}{P(a,c)=P(a)\,P(c)}$$

[d] catena e fonte comune : conoscere $B$ rende indipendenti $A$ e $C$
[s] scontro : $A$ e $C$ sono indipendenti finché $B$ resta ignoto; conoscerlo li lega
:::

::: definizione Cammino aperto
Sia $Z$ l'insieme dei nodi conosciuti. Un cammino fra $X$ e $Y$, seguito senza badare al verso delle frecce, è **aperto** se

- ogni catena e ogni fonte comune lungo il cammino ha il nodo di mezzo **fuori** da $Z$;
- ogni scontro ha il nodo di mezzo, o un suo discendente, **dentro** $Z$.
:::

::: legge Separazione e indipendenza
Se tutti i cammini fra $X$ e $Y$ sono chiusi da $Z$, allora $X$ e $Y$ sono indipendenti dato $Z$, qualunque siano i numeri delle tabelle.
:::

Il contrario vale quasi sempre: se un cammino è aperto, per quasi tutte le scelte dei numeri la dipendenza c'è. Due effetti possono annullarsi per una coincidenza esatta.

**La coperta di un nodo.** Conoscendo i genitori, i figli, e gli altri genitori dei figli, un nodo è indipendente da tutto il resto della rete. Chi vuole prevederlo può ignorare gli altri.

**Mappe indistinguibili.** $A\to B\to C$, $A\leftarrow B\leftarrow C$ e $A\leftarrow B\to C$ promettono la stessa cosa, $A$ e $C$ indipendenti dato $B$. Nessun dato osservato le distingue. Due mappe sono equivalenti se hanno gli stessi collegamenti e gli stessi scontri fra nodi non uniti fra loro. È lo scontro a lasciare un'impronta.

**Scegliere che cosa tenere fermo.** Per confrontare come in un esperimento si tiene ferma la fonte comune. Tenere fermo il punto di uno scontro fa il danno opposto: crea un legame che non c'era.

::: approfondimento Paradosso di Berkson
Nel $1946$ il medico e statistico Joseph Berkson osservò che, fra i **ricoverati**, due malattie senza legame appaiono legate. Si entra in ospedale per l'una o per l'altra, quindi chi è dentro senza la prima ha più probabilità di avere la seconda. Ogni studio fatto soltanto su chi è passato da un filtro corre lo stesso rischio: gli assunti di un'azienda, gli articoli pubblicati, chi risponde a un sondaggio. Il criterio per leggere le indipendenze sulla mappa arrivò quarant'anni dopo, con Judea Pearl, Dan Geiger e Thomas Verma.
:::

## Le dimostrazioni {#dimostrazione}

**La catena.** $P(a,b,c)=P(a)P(b\mid a)P(c\mid b)$. Dividendo per $P(b)$: $P(a,c\mid b)=\tfrac{P(a)P(b\mid a)}{P(b)}P(c\mid b)=P(a\mid b)P(c\mid b)$. $\square$

**La fonte comune.** $P(a,b,c)=P(b)P(a\mid b)P(c\mid b)$, e dividendo per $P(b)$ si ha subito il prodotto. $\square$

**Lo scontro.** $P(a,b,c)=P(a)P(c)P(b\mid a,c)$. Sommando su $b$ l'ultimo fattore dà $1$: $P(a,c)=P(a)P(c)$, indipendenti. Dato $b$ invece $P(a,c\mid b)=\tfrac{P(a)P(c)P(b\mid a,c)}{P(b)}$, che si scompone in un prodotto soltanto se lo fa $P(b\mid a,c)$. $\square$

La legge generale si ottiene componendo questi tre casi lungo i cammini; la dimostrazione completa è nel libro di Pearl citato in fondo.

## Esempi svolti {#esempi}

::: esempio Cammini fra irrigatore e strada
Nella rete $N\to I$, $N\to P$, $I\to E\leftarrow P$, $P\to S$, quali nodi separano $I$ da $S$?

**I cammini.** $I\,E\,P\,S$, con uno scontro in $E$; $I\,N\,P\,S$, con una fonte in $N$ e una catena in $P$.

**Le scelte.** Il primo è già chiuso, purché $E$ resti ignoto. Il secondo si chiude con $N$ oppure con $P$. Quindi bastano $\{N\}$ o $\{P\}$.

**Se si vede l'erba** il primo si apre, e serve $P$: lui sta su entrambi i cammini.
:::

::: esempio Dipendenza condizionata alla fama
Bellezza e talento sono indipendenti, ciascuno presente nel $10\%$ delle persone. Si diventa famosi se si ha almeno uno dei due. Quanti famosi belli hanno talento? E fra i famosi non belli?

**I famosi.** $0{,}1+0{,}1-0{,}01=19\%$. Fra loro il talento è al $\tfrac{0{,}10}{0{,}19}\approx 53\%$.

**I belli:** $10\%$. **Gli altri:** $100\%$.

**La lettura.** La fama è il punto dello scontro. Chi guarda soltanto i famosi ha già aperto il rubinetto.
:::

::: esempio Coperta di Markov
Vuoi prevedere se ha piovuto e puoi interrogare tutti gli altri nodi del giardino. Quali servono davvero?

**La coperta di $P$.** Genitore $N$, figli $E$ e $S$, altro genitore di $E$: $I$. Qui sono tutti.

**La coperta di $S$.** Soltanto $P$: per la strada gli altri tre sono superflui.

**La lettura.** La stessa mappa risponde per ogni nodo, senza rifare un'analisi dei dati.
:::

```python Aprire e chiudere cammini
genitori = {"N": "", "I": "N", "P": "N", "E": "IP", "S": "P"}
figli = {n: [m for m in genitori if n in genitori[m]] for n in genitori}

def discendenti(n):
    return {n}.union(*(discendenti(m) for m in figli[n]))

def cammini(a, b, via=()):
    via = via + (a,)
    if a == b:
        yield via
        return
    for v in figli[a] + list(genitori[a]):
        if v not in via:
            yield from cammini(v, b, via)

def aperto(via, noti):
    for a, m, c in zip(via, via[1:], via[2:]):
        if a in genitori[m] and c in genitori[m]:
            if not discendenti(m) & noti:
                return False
        elif m in noti:
            return False
    return True

for a, b, noti in (("I", "S", ""), ("I", "S", "N"), ("I", "S", "NE"), ("I", "S", "P"), ("I", "P", "N"), ("N", "E", "IP")):
    aperti = ["".join(c) for c in cammini(a, b) if aperto(c, set(noti))]
    print(a, b, f"| {noti:3}", aperti or "indipendenti")
>>> uscita
I S |     ['INPS']
I S | N   indipendenti
I S | NE  ['IEPS']
I S | P   indipendenti
I P | N   indipendenti
N E | IP  indipendenti
```

Nessuna probabilità compare nel programma. Le indipendenze stanno tutte nel disegno, e valgono per ogni scelta dei numeri nelle tabelle.

## Gli errori tipici {#errori}

::: errore Separazione attribuita a ogni condizionamento
Un nodo in più può chiudere un cammino e aprirne un altro. Aggiungere colonne a un modello «per sicurezza» può creare il legame che si voleva evitare.
:::

::: errore Discendenti di un nodo di scontro
Per aprire uno scontro basta un indizio indiretto: una telefonata della vicina che ha sentito l'allarme lega l'intruso al temporale, anche se l'allarme non l'hai sentito tu.
:::

::: errore Condizionamento sull'esito
Per studiare se una dieta fa bene al cuore, confrontare soltanto i sopravvissuti a dieci anni tiene fermo un effetto della dieta e di molte altre cause.
:::

## Esercizi {#esercizi}

::: esercizio Riconoscimento dei tre schemi elementari [base]
Per ogni terna di' che pezzo è, e se conoscere il nodo di mezzo apre o chiude: fumo, catrame nei polmoni, tumore; caldo, gelati venduti e annegamenti (il caldo nel mezzo); gemello identico A, gene, gemello B; benzina finita, auto ferma, batteria scarica.
>>> soluzione
**Le prime tre.** Catena, chiude. Fonte comune, chiude. Fonte comune, chiude.
---
**L'ultima.** Scontro, apre: se l'auto è ferma e c'è benzina, la batteria diventa sospetta.
:::

::: esercizio Indipendenze lette da una rete [base]
$A\to B\to D$, $A\to C\to D$, $D\to E$. $B$ e $C$ sono indipendenti senza sapere nulla? Dato $A$? Dati $A$ e $E$?
>>> soluzione
**Nulla.** No: il cammino per $A$ è aperto.
---
**Dato $A$.** Sì: chiuso quello, e in $D$ c'è uno scontro.
---
**Dati $A$ ed $E$.** No: $E$ discende da $D$ e apre lo scontro.
:::

::: esercizio Correlazione negativa dopo una selezione [medio]
Matematica e lettere sono indipendenti, ciascuna con punteggio $0$ o $1$ in parti uguali. Un'università ammette chi ha somma almeno $1$. Trova, fra gli ammessi, la probabilità di essere bravi in lettere per chi è bravo in matematica e per chi non lo è. Quanto vale la correlazione?
>>> soluzione
**Gli ammessi.** $(1,0)$, $(0,1)$, $(1,1)$, un terzo ciascuno.
---
**Le probabilità.** Bravi in matematica: $\tfrac12$. Gli altri: $1$.
---
**La correlazione.** Media $\tfrac23$ per ciascuna, prodotto medio $\tfrac13$: covarianza $\tfrac13-\tfrac49=-\tfrac19$, varianze $\tfrac29$, correlazione $-\tfrac12$.
:::

::: esercizio Reti equivalenti [medio]
Quali di queste mappe su tre nodi promettono le stesse indipendenze: $A\to B\to C$; $A\leftarrow B\to C$; $A\to B\leftarrow C$; $A\leftarrow B\leftarrow C$? Che cosa bisognerebbe osservare per riconoscere quella diversa?
>>> soluzione
**Le tre uguali.** Prima, seconda e quarta: $A$ e $C$ indipendenti dato $B$, legate senza.
---
**La diversa.** Lo scontro: $A$ e $C$ indipendenti da sole, legate dato $B$. Bastano dati osservati, abbastanza numerosi.
:::

::: esercizio Sufficienza della coperta di Markov [avanzato]
Mostra, usando il prodotto delle tabelle, che la probabilità di un nodo $X$ dati **tutti** gli altri dipende soltanto da genitori, figli e altri genitori dei figli. Perché questo è prezioso per estrarre a sorte un nodo alla volta?
>>> soluzione
**Il prodotto.** $P(x\mid\text{resto})$ è proporzionale al prodotto di tutte le tabelle, visto come funzione di $x$. Le tabelle in cui $x$ non compare sono costanti e si cancellano.
---
**Chi resta.** La tabella di $X$, che contiene i suoi genitori, e quelle dei figli, che contengono i figli e i loro altri genitori.
---
**Il pregio.** Per riestrarre un nodo si guardano poche tabelle, anche in una rete con migliaia di nodi.
:::

## Hai capito? {#domande}

::: domanda Controllo per un effetto comune
Studi l'effetto dell'istruzione sul reddito. Hai anche il quartiere in cui la persona abita **oggi**, scelto in base al reddito e alla cultura. Lo tieni fermo nel confronto?
( ) È indifferente. | Confrontare persone dello stesso quartiere cambia, e di molto, la risposta.
(x) No: è un effetto di entrambi, e tenerlo fermo crea un legame artificiale. | È un punto di scontro.
( ) Sì: più cose si tengono ferme, meglio è. | Dipende da dove stanno sulla mappa.
:::

::: domanda Blocco di un cammino
Conosci il cielo. Scoprire che l'irrigatore era spento cambia la tua opinione sulla pioggia?
( ) Sì, la rende meno probabile. | Nessun cammino aperto porta quell'informazione.
(x) No, se non hai guardato l'erba. | La fonte comune è nota e lo scontro è chiuso.
( ) Sì, la rende più probabile. | Succede senza conoscere il cielo: irrigatore spento fa pensare alle nuvole.
:::

::: domanda Cammino aperto e dipendenza numerica
Sulla mappa un cammino fra due nodi è aperto. Che cosa si può concludere?
( ) Che uno è causa dell'altro. | Il cammino può passare da una fonte comune.
( ) Che il legame è forte. | La mappa dice se può esserci, e quanto lo dicono le tabelle.
(x) Che un legame è possibile, e di solito c'è. | La garanzia piena vale nell'altro verso: tutti chiusi, quindi indipendenti.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Ogni cammino è fatto di catene, fonti comuni e scontri.
- Conoscere il nodo di mezzo chiude i primi due e apre il terzo.
- Se tutti i cammini sono chiusi c'è indipendenza, qualunque siano i numeri.
- Scegliere chi guardare può creare legami: ogni filtro è uno scontro osservato.
:::

**Prima di questa lezione**: [Struttura di una rete bayesiana](unit:reti-bayesiane-1); [Correlazione, causalità, confondimento](unit:variabili-congiunte-4).

**Dopo questa lezione**: [Calcolo esatto ed estrazioni casuali](unit:reti-bayesiane-3).

**Per approfondire**: J. Pearl, *Probabilistic Reasoning in Intelligent Systems*, 1988; J. Pearl, M. Glymour, N. P. Jewell, *Causal Inference in Statistics: A Primer*, 2016.
