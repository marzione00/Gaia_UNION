---
unit: reti-bayesiane-1
titolo: Struttura di una rete bayesiana
sottotitolo: Poche frecce e poche tabelle per ragionare su molte cose incerte
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Cause alternative di un effetto
Esci e trovi l'erba bagnata. Ha piovuto, o si è acceso l'irrigatore? Poi noti che anche la strada è bagnata, e la pioggia diventa quasi certa. E dell'irrigatore, che cosa pensi ora? Nessuno te ne ha parlato, eppure la tua opinione su di lui è cambiata.
:::

Cinque fatti incerti, ognuno sì o no, hanno $32$ combinazioni. Scrivere la probabilità di ognuna è possibile. Con quaranta fatti sarebbero mille miliardi. Serve un modo di raccontare il mondo con pochi numeri, e di calcolare come un indizio si propaga.

## L'idea in parole {#idea}

::: idea Chi ascolta chi
In un paese le voci girano così: il fornaio ascolta il postino, la farmacista ascolta il fornaio e il medico, e nessuno di loro ascolta altri. Per prevedere che cosa dirà la farmacista basta sapere che cosa dicono fornaio e medico: tutto il resto passa di lì. Se disegni una freccia da chi parla a chi ascolta, hai la mappa. Accanto a ogni persona scrivi soltanto come reagisce a chi ascolta.
:::

L'analogia ha due limiti.

- Le voci viaggiano nel verso delle frecce. Le **informazioni** viaggiano in entrambi: dall'erba bagnata si risale alla pioggia.
- Una freccia dice da chi dipende una tabella. Che indichi anche una causa è un'affermazione in più, da difendere.

## L'esperimento guidato {#esperimento}

::: previsione Spiegazione per esclusione
L'erba è bagnata: la probabilità che abbia piovuto è salita dal $34\%$ al $58\%$. Ora qualcuno ti dice che l'irrigatore era acceso. La probabilità della pioggia…
( ) resta al $58\%$: irrigatore e pioggia non si toccano.
( ) sale ancora.
(x) scende, molto sotto il $58\%$.
( ) diventa zero.
>>> esito
Scende al $20\%$. L'irrigatore basta a spiegare l'erba, e la pioggia perde il suo indizio. Si dice che una causa **spiega via** l'altra. Nessuna freccia le unisce: le unisce l'effetto comune che hai osservato.
:::

::: laboratorio indizi
{"vista":"rete"}
---
Tocca un fatto per dichiararlo vero, poi falso, poi ignoto. Guarda quali altri si muovono, e di quanto.
:::

## Il formalismo {#formalismo}

::: lettura Rete bayesiana
{"w":440,"h":178,"items":[{"t":"arrow","p":[130,42,62,69],"c":"muted","w":2.4,"parte":"c"},{"t":"arrow","p":[130,42,200,69],"c":"muted","w":2.4,"parte":"c"},{"t":"arrow","p":[62,102,110,133],"c":"accent","w":2.4,"parte":"t"},{"t":"arrow","p":[200,102,110,133],"c":"accent","w":2.4,"parte":"t"},{"t":"arrow","p":[200,102,238,133],"c":"muted","w":2.4,"parte":"c"},{"t":"rect","vuoto":true,"p":[87.0,11,86,30],"c":"force","r":8,"parte":"c"},{"t":"text","p":[130,31],"s":"nuvole","size":14.5,"c":"force","parte":"c"},{"t":"rect","vuoto":true,"p":[19.0,71,86,30],"c":"force","r":8,"parte":"t"},{"t":"text","p":[62,91],"s":"irrigatore","size":14.5,"c":"force","parte":"t"},{"t":"rect","vuoto":true,"p":[157.0,71,86,30],"c":"force","r":8,"parte":"t"},{"t":"text","p":[200,91],"s":"pioggia","size":14.5,"c":"force","parte":"t"},{"t":"rect","vuoto":true,"p":[67.0,135,86,30],"c":"accent","r":8,"parte":"t"},{"t":"text","p":[110,155],"s":"erba","size":14.5,"c":"accent","parte":"t"},{"t":"rect","vuoto":true,"p":[195.0,135,86,30],"c":"force","r":8,"parte":"c"},{"t":"text","p":[238,155],"s":"strada","size":14.5,"c":"force","parte":"c"},{"t":"text","p":[318,48],"s":"I  P","size":14.5,"c":"muted","parte":"t"},{"t":"text","p":[384,48],"s":"erba bagnata","size":13.5,"c":"muted","parte":"t"},{"t":"text","p":[318,74],"s":"0  0","size":14.5,"c":"ax","parte":"t"},{"t":"text","p":[384,74],"s":"0,02","size":15.5,"c":"accent","parte":"t"},{"t":"text","p":[318,100],"s":"0  1","size":14.5,"c":"ax","parte":"t"},{"t":"text","p":[384,100],"s":"0,90","size":15.5,"c":"accent","parte":"t"},{"t":"text","p":[318,126],"s":"1  0","size":14.5,"c":"ax","parte":"t"},{"t":"text","p":[384,126],"s":"0,85","size":15.5,"c":"accent","parte":"t"},{"t":"text","p":[318,152],"s":"1  1","size":14.5,"c":"ax","parte":"t"},{"t":"text","p":[384,152],"s":"0,98","size":15.5,"c":"accent","parte":"t"},{"t":"line","p":[296,56,432,56],"c":"muted","w":1.2,"parte":"t"}]}
---
Un grafo di frecce senza cicli, con una variabile per nodo, e per ogni nodo la probabilità dei suoi valori **dati i genitori**. Insieme definiscono

$$\parte{c}{P(x_1,\dots,x_n)}=\prod_{i=1}^n\parte{t}{P(x_i\mid\text{genitori di }x_i)}$$

Nel disegno la rete del giardino, con la tabella dell'erba accesa accanto ai suoi due genitori, irrigatore e pioggia.
[c] tabella completa : la probabilità di ogni combinazione, da cui si ricava qualunque risposta
[t] tabella locale : poche righe, una per ogni combinazione dei soli genitori
:::

Per il giardino: nuvole $N$, irrigatore $I$, pioggia $P$, erba bagnata $E$, strada bagnata $S$.

$$P(N,I,P,E,S)=P(N)\,P(I\mid N)\,P(P\mid N)\,P(E\mid I,P)\,P(S\mid P).$$

| nodo | genitori | probabilità di sì |
|---|---|---|
| $N$, nuvole | nessuno | $0{,}40$ |
| $I$, irrigatore | $N$ | sereno $0{,}45$; nuvole $0{,}10$ |
| $P$, pioggia | $N$ | sereno $0{,}10$; nuvole $0{,}70$ |
| $E$, erba | $I$, $P$ | nessuno $0{,}02$; sola pioggia $0{,}90$; solo irrigatore $0{,}85$; entrambi $0{,}98$ |
| $S$, strada | $P$ | asciutto $0{,}05$; pioggia $0{,}92$ |

**Quanto si risparmia.** Sono $11$ numeri al posto di $31$. Con $n$ variabili a due valori e al massimo $k$ genitori bastano $n\,2^k$ numeri invece di $2^n-1$: con quaranta variabili e tre genitori, $320$ invece di un milione di milioni.

::: legge Proprietà di Markov locale
Dati i suoi genitori, ogni variabile è indipendente da tutte quelle che non discendono da lei. È la **proprietà di Markov locale**.
:::

Sono le frecce **assenti** a contenere l'informazione. Fra nuvole e strada manca la freccia, perché sapendo se ha piovuto il cielo tace sulla strada.

**Rispondere a una domanda.** $P(P\mid E)=\tfrac{P(P,E)}{P(E)}$, e sopra e sotto si somma la tabella completa sulle variabili che la domanda non nomina.

| sapendo che | pioggia | irrigatore |
|---|---|---|
| nulla | $34\%$ | $31\%$ |
| l'erba è bagnata | $58\%$ | $51\%$ |
| erba e strada sono bagnate | $96\%$ | $20\%$ |
| l'erba è bagnata e l'irrigatore era acceso | $20\%$ | certo |

**Da dove vengono le frecce e i numeri.** Le frecce si chiedono di solito a chi conosce il campo, partendo dalle cause e scendendo agli effetti. I numeri si stimano dai dati contando: fra i giorni con le nuvole, in quanti è piovuto. Se una combinazione non si è mai vista si aggiunge un caso immaginario per ogni risposta, così nessuna casella resta a zero. Esistono anche metodi che cercano le frecce nei dati, e trovano al più una famiglia di mappe equivalenti.

::: approfondimento Sewall Wright e Judea Pearl
Nel $1920$ il genetista Sewall Wright disegnò frecce fra le cause delle macchie nel pelo dei porcellini d'India, e calcolò quanto passava lungo ciascuna. Gli statistici diffidarono delle frecce per mezzo secolo. Negli anni ottanta Judea Pearl cercava un modo di far ragionare i computer con fatti incerti: i programmi di allora usavano regole con «fattori di certezza» sommati a mano, che contavano due volte lo stesso indizio. Le sue reti, chiamate bayesiane nel $1985$, risolvevano il problema con la sola probabilità. Uno dei primi usi fu la diagnosi delle malattie dei linfonodi, al livello degli specialisti.
:::

## Le dimostrazioni {#dimostrazione}

**Dalla promessa al prodotto.** Si ordinano le variabili in modo che i genitori vengano prima. Vale sempre $P(x_1,\dots,x_n)=\prod_iP(x_i\mid x_1,\dots,x_{i-1})$. Fra le variabili precedenti ci sono i genitori di $x_i$, e nessuna discende da lei. Per la promessa, dati i genitori, le altre si possono togliere. $\square$

**Dal prodotto si ha davvero una probabilità.** I fattori sono positivi. Sommando sull'ultima variabile, che non è genitore di nessuno, il suo fattore somma a $1$ e sparisce; si ripete con la penultima, fino alla prima. Il totale è $1$. $\square$

## Esempi svolti {#esempi}

::: esempio Probabilità congiunta di una configurazione
Quanto è probabile: nuvole, irrigatore spento, pioggia, erba bagnata, strada bagnata?

**Il prodotto.** $0{,}40\cdot0{,}90\cdot0{,}70\cdot0{,}90\cdot0{,}92\approx 0{,}209$.

**La lettura.** Una riga su $32$ prende un quinto della probabilità. Ogni fattore viene da una tabella diversa, e si può discutere da solo.
:::

::: esempio Allarme con due cause
Un allarme suona con probabilità $0{,}95$ se c'è un intruso, $0{,}20$ se c'è un temporale, $0{,}97$ con entrambi, $0{,}002$ senza. Intrusi: $2\%$ delle notti. Temporali: $10\%$. L'allarme suona. Quanto è probabile l'intruso? E se senti tuonare?

**Le quattro notti con l'allarme.** Entrambi: $0{,}02\cdot0{,}1\cdot0{,}97=0{,}00194$. Solo intruso: $0{,}01710$. Solo temporale: $0{,}01960$. Nessuno: $0{,}00176$. Totale $0{,}0404$.

**L'intruso.** $\tfrac{0{,}01904}{0{,}0404}\approx 47\%$.

**Con il tuono.** $\tfrac{0{,}00194}{0{,}00194+0{,}0196}\approx 9\%$. Il temporale ha spiegato l'allarme.
:::

::: esempio Orientazione delle frecce e numero di parametri
La stessa storia dell'allarme, con le due telefonate dei vicini, si può disegnare partendo dagli effetti: prima le telefonate, poi l'allarme, poi intruso e temporale. Quanti numeri servono?

**Dalle cause.** Intruso $1$, temporale $1$, allarme $4$, due telefonate $2+2$: dieci.

**Dagli effetti.** Prima telefonata $1$, seconda $2$, allarme $4$, intruso dato l'allarme $2$, temporale dati allarme e intruso $4$: tredici.

**La lettura.** Le due mappe danno le stesse risposte. Seguendo le cause le frecce sono meno, e i numeri più facili da stimare.
:::

```python Sommare la tabella completa
from itertools import product

rete = [  # nodo, genitori, probabilità di sì
    ("N", "", {(): 0.4}),
    ("I", "N", {(0,): 0.45, (1,): 0.1}),
    ("P", "N", {(0,): 0.1, (1,): 0.7}),
    ("E", "IP", {(0, 0): 0.02, (0, 1): 0.9, (1, 0): 0.85, (1, 1): 0.98}),
    ("S", "P", {(0,): 0.05, (1,): 0.92}),
]

def congiunta(v):
    t = 1
    for nodo, genitori, tabella in rete:
        p = tabella[tuple(v[g] for g in genitori)]
        t *= p if v[nodo] else 1 - p
    return t

def chiedi(nodo, **indizi):
    si, tutto = 0, 0
    for c in product((0, 1), repeat=5):
        v = dict(zip("NIPES", c))
        if all(v[k] == x for k, x in indizi.items()):
            t = congiunta(v)
            tutto += t
            si += t * v[nodo]
    return si / tutto

for indizi in ({}, {"E": 1}, {"E": 1, "S": 1}, {"E": 1, "S": 0}, {"E": 1, "I": 1}):
    print(f"{str(indizi):18}", *(f"{n} {chiedi(n, **indizi):.3f}" for n in "NIP"))
>>> uscita
{}                 N 0.400 I 0.310 P 0.340
{'E': 1}           N 0.498 I 0.506 P 0.580
{'E': 1, 'S': 1}   N 0.790 I 0.204 P 0.962
{'E': 1, 'S': 0}   N 0.135 I 0.882 P 0.104
{'E': 1, 'I': 1}   N 0.139 I 1.000 P 0.199
```

Ogni domanda si risponde sommando le righe della tabella completa. Funziona con cinque nodi. Con quaranta servono i metodi della terza lezione.

## Gli errori tipici {#errori}

::: errore Indizi dipendenti moltiplicati
Erba e strada bagnate sono due indizi della stessa pioggia. Trattarli come estranei darebbe $0{,}54\cdot0{,}35\approx 0{,}19$ invece di $0{,}30$: insieme capitano molto più spesso.
:::

::: errore Frecce lette come cause
Una rete ricavata dai dati descrive dipendenze. Girando una freccia le risposte possono restare identiche. Per dire che cosa accadrebbe **intervenendo** serve sapere che le frecce sono cause.
:::

::: errore Probabilità nulla in una tabella
Un $0$ dice «impossibile», e nessun indizio potrà mai farlo risalire. Se l'evento è soltanto molto raro si scrive un numero piccolo.
:::

## Esercizi {#esercizi}

::: esercizio Numero di parametri di una rete [base]
Una rete ha otto variabili a due valori: due senza genitori, quattro con un genitore, due con tre genitori. Quanti numeri servono? E per una tabella unica?
>>> soluzione
**La rete.** $2\cdot1+4\cdot2+2\cdot8=26$.
---
**La tabella unica.** $2^8-1=255$.
:::

::: esercizio Inferenza dalle tabelle [base]
Dalle tabelle del giardino calcola $P(I)$, $P(P)$ e $P(N\mid P)$.
>>> soluzione
**Le prime due.** $0{,}6\cdot0{,}45+0{,}4\cdot0{,}1=0{,}31$; $0{,}6\cdot0{,}1+0{,}4\cdot0{,}7=0{,}34$.
---
**La terza.** $\tfrac{0{,}28}{0{,}34}\approx 0{,}82$.
:::

::: esercizio Inferenza dall'effetto alla causa [medio]
La strada è bagnata. Calcola $P(P\mid S)$ e poi $P(N\mid S)$, usando il fatto che la strada dipende soltanto dalla pioggia.
>>> soluzione
**La pioggia.** $P(S)=0{,}34\cdot0{,}92+0{,}66\cdot0{,}05=0{,}3458$, quindi $\tfrac{0{,}3128}{0{,}3458}\approx 0{,}905$.
---
**Il cielo.** Dato se ha piovuto, la strada diventa superflua: $0{,}905\cdot0{,}824+0{,}095\cdot P(N\mid\bar P)$, con $P(N\mid\bar P)=\tfrac{0{,}12}{0{,}66}\approx 0{,}182$. In tutto $0{,}762$.
:::

::: esercizio Dipendenza indotta da un effetto comune [medio]
Lanci due monete oneste. Un campanello suona se sono uguali. Disegna la rete, con le sue tabelle. Che cosa sai della prima moneta se senti il campanello? E se poi vedi la seconda?
>>> soluzione
**La rete.** Due nodi senza genitori, con $\tfrac12$, e il campanello con entrambi come genitori: suona con probabilità $1$ se uguali, $0$ altrimenti.
---
**Il campanello** da solo lascia la prima com'era: ancora $\tfrac12$.
---
**Con la seconda** la prima è determinata. Due cause indipendenti diventano legate quando si conosce il loro effetto.
:::

::: esercizio Condizioni per la spiegazione per esclusione [avanzato]
Due cause indipendenti $A$ e $B$, con probabilità $a$ e $b$, e un effetto certo se almeno una è presente, impossibile altrimenti. Mostra che, osservato l'effetto, sapere $B$ riporta $A$ alla sua probabilità iniziale. Che cosa accade invece se l'effetto richiede entrambe?
>>> soluzione
**Osservato l'effetto.** $P(A\mid E)=\tfrac{a}{a+b-ab}>a$.
---
**Sapendo anche $B$.** Con $B$ presente l'effetto è certo, quindi osservarlo è inutile: $P(A\mid E,B)=P(A\mid B)=a$. L'indizio è stato speso tutto.
---
**Se servono entrambe.** L'effetto implica $A$: la probabilità è $1$ prima e dopo. Spiegare via dipende da come le cause si combinano: con cause che si aiutano, trovarne una può perfino rafforzare l'altra.
:::

## Hai capito? {#domande}

::: domanda Significato di una freccia assente
Nella mappa del giardino manca una freccia da «irrigatore» a «strada bagnata». Che cosa afferma chi l'ha disegnata?
( ) Che irrigatore e strada sono indipendenti. | Sono legati attraverso le nuvole: chi annaffia lo fa quando è sereno.
( ) Che nessuno ha ancora misurato il legame. | Un'assenza nella mappa è un'affermazione, e si può smentire con i dati.
(x) Che, sapendo se ha piovuto, l'irrigatore non dice nulla di nuovo sulla strada. | È la promessa: dati i genitori, il resto che non discende diventa superfluo.
:::

::: domanda Indipendenza condizionata di due sintomi
Febbre e tosse sono entrambe effetti dell'influenza, e nient'altro le lega. Sai già che il paziente ha l'influenza. Scopri che ha la febbre. La tosse diventa più probabile?
( ) Sì, i sintomi vanno insieme. | Vanno insieme finché la malattia è ignota.
( ) Sì, ma di poco. | In questa mappa di nulla.
(x) No: la febbre parlava della tosse soltanto attraverso l'influenza. | Conoscendo la causa comune, il legame si interrompe.
:::

::: domanda Origine del risparmio di parametri
Perché una rete può descrivere quaranta variabili con poche centinaia di numeri?
( ) Perché le combinazioni improbabili si buttano via. | Tutte le combinazioni hanno la loro probabilità, calcolata dal prodotto.
(x) Perché ognuna dipende direttamente da poche altre. | Se ognuna dipendesse da tutte, la tabella dell'ultima avrebbe $2^{39}$ righe.
( ) Perché i numeri sono arrotondati. | L'arrotondamento non cambia quanti ne servono.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una rete bayesiana è un grafo di frecce con una piccola tabella per nodo.
- Il prodotto delle tabelle dà la probabilità di ogni combinazione, e da lì ogni risposta.
- Le frecce assenti promettono indipendenze; sono loro a far risparmiare numeri.
- Osservato un effetto, una causa trovata toglie forza alle altre.
:::

**Prima di questa lezione**: [Alberi, tabelle, rapporti di verosimiglianza](unit:probabilita-e-teorema-di-bayes-3); [Gradi, cammini, alberi](unit:grafi-e-alberi-2).

**Dopo questa lezione**: [Cammini aperti e indipendenza](unit:reti-bayesiane-2).

**Per approfondire**: J. Pearl, *Probabilistic Reasoning in Intelligent Systems*, 1988; D. Koller, N. Friedman, *Probabilistic Graphical Models*, 2009.
