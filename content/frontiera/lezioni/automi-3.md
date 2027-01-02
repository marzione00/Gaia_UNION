---
unit: automi-3
titolo: Espressioni regolari e limiti degli automi
sottotitolo: Automi minimi e linguaggi fuori portata
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Due condizioni sul numero di occorrenze
Consideriamo le parole formate da $a$ e $b$. Un primo cliente chiede un automa che accetti quelle in cui la coppia $ab$ compare tante volte quanto la coppia $ba$. Un secondo cliente chiede un automa che accetti quelle in cui la lettera $a$ compare tante volte quanto la lettera $b$. Quale dei due si può accontentare?
:::

Le due richieste sembrano richiedere lo stesso tipo di lavoro: contare due cose e confrontarle. Poiché i conteggi crescono senza limite e un automa ha una memoria fissata, si è tentati di rispondere «nessuno dei due».

Una delle due richieste è invece possibile, e bastano cinque stati. L'altra è impossibile, e si può dimostrare che nessun automa, comunque grande, la soddisfa. Questa lezione insegna il metodo per arrivare a entrambe le conclusioni: come si progetta un automa, come si descrive un linguaggio con una formula, come si riconosce che un problema esce dalla portata di queste macchine.

## L'idea in parole {#idea}

::: idea Due passati sono uguali se hanno lo stesso futuro
Per progettare un automa si chiede: di tutto ciò che ho letto, che cosa serve per rispondere, qualunque cosa arrivi dopo? Due inizi di parola si possono confondere se ogni continuazione dà a entrambi la stessa risposta. Vanno tenuti distinti se esiste anche una sola continuazione che li separa. Gli stati dell'automa sono i gruppi così ottenuti.
:::

Applichiamo l'idea alla prima richiesta. Una parola è una successione di blocchi: prima un blocco di $a$, poi uno di $b$, poi uno di $a$, e così via. Ogni volta che si passa da un blocco di $a$ a uno di $b$ compare un $ab$; ogni volta che si passa da $b$ ad $a$ compare un $ba$. I passaggi si alternano, quindi i due conteggi differiscono al massimo di uno. Sono uguali esattamente quando la parola comincia e finisce con la stessa lettera. Il conteggio era un'apparenza: basta ricordare la prima lettera e l'ultima.

Chi conclude il proprio turno a uno sportello lascia un biglietto al collega che lo sostituisce. Sul biglietto scrive soltanto ciò che servirà a trattare le pratiche ancora aperte. Due mattine molto diverse possono produrre lo stesso biglietto.

L'analogia ha due limiti.

- Il biglietto può contenere un testo lungo quanto si vuole. Lo stato di un automa va scelto in un elenco finito, stabilito prima di sapere quanto durerà la giornata.
- L'impiegato decide a buon senso che cosa scrivere. Per un automa il criterio è esatto, e permette di calcolare il numero minimo di stati.

## L'esperimento guidato {#esperimento}

Riconosciamo in binario i multipli di $4$. La regola dei resti, vista nella prima lezione, suggerisce quattro stati: $r'=(2r+b)\bmod 4$.

::: previsione Automa minimo per i multipli di quattro
L'automa del laboratorio ha uno stato per ogni resto della divisione per $4$, e accetta quando il resto è $0$. Qual è il numero minimo di stati con cui si può riconoscere lo stesso linguaggio?
( ) Quattro, perché i resti sono quattro.
(x) Tre.
( ) Due.
( ) Uno.
>>> esito
Ne bastano tre. I resti $1$ e $3$ si comportano nello stesso modo: leggendo $0$ portano entrambi al resto $2$, leggendo $1$ portano entrambi al resto $3$, e nessuno dei due è accettato. Nessuna continuazione li distingue. In effetti un numero binario è multiplo di $4$ quando finisce con due zeri, e per saperlo basta contare gli zeri finali: nessuno, uno, almeno due.
:::

::: laboratorio automi
{"automa":{"alfabeto":"01","finali":["r0"],"delta":{"r0":{"0":"r0","1":"r1"},"r1":{"0":"r2","1":"r3"},"r2":{"0":"r0","1":"r1"},"r3":{"0":"r2","1":"r3"}}},"parola":"1100"}
---
Confronta le righe di $r_1$ e $r_3$ nella tabella dentro «Modifica l'automa». Premi poi «Riduci al minimo» e verifica che le parole accettate restino le stesse.
:::

## Il formalismo {#formalismo}

Un automa si disegna. Per scriverlo in una riga si usa un linguaggio di formule, che i programmatori adoperano ogni giorno.

::: definizione Espressioni regolari
Sull'alfabeto $\Sigma$ sono **espressioni regolari**: ogni simbolo di $\Sigma$, la parola vuota $\varepsilon$, il linguaggio vuoto $\varnothing$; inoltre, se $r$ e $s$ sono espressioni regolari, lo sono anche
- $r\mid s$, l'**unione**: le parole descritte da $r$ oppure da $s$;
- $rs$, la **concatenazione**: una parola di $r$ seguita da una di $s$;
- $r^*$, la **stella**: zero o più parole di $r$ una dopo l'altra.
:::

La definizione è ricorsiva, come quella delle espressioni aritmetiche. Anche qui esiste un ordine di precedenza: la stella agisce per prima, poi la concatenazione, infine l'unione.

::: lettura Le parole che finiscono con 01
{"w":440,"h":160,"items":[{"t":"poly","pts":[[83.0,77.0],[78.9,69.7],[77.1,63.4],[77.2,58.0],[78.8,53.7],[81.6,50.3],[85.4,47.9],[89.9,46.4],[94.7,45.9],[99.6,46.4],[104.2,47.9],[108.2,50.3],[111.3,53.7],[113.3,58.0],[113.8,63.4],[112.5,69.7]],"c":"force","w":2.4,"parte":"q"},{"t":"arrow","p":[113.8,63.4,109.0,77.0],"c":"force","w":2.4,"head":10,"parte":"q"},{"t":"text","p":[96.0,35.0],"s":"0, 1","size":17,"c":"force","parte":"q"},{"t":"poly","pts":[[126.0,104.0],[131.0,104.0],[136.0,104.0],[140.9,104.0],[145.9,104.0],[150.8,104.0],[155.7,104.0],[160.6,104.0],[165.5,104.0],[170.4,104.0],[175.2,104.0],[180.1,104.0],[184.9,104.0],[189.7,104.0],[194.5,104.0],[199.2,104.0]],"c":"accent","w":2.4,"parte":"a"},{"t":"arrow","p":[194.5,104.0,204.0,104.0],"c":"accent","w":2.4,"head":10,"parte":"a"},{"t":"text","p":[165.5,94.0],"s":"0","size":17,"c":"accent","parte":"a"},{"t":"poly","pts":[[266.0,104.0],[271.0,104.0],[276.0,104.0],[280.9,104.0],[285.9,104.0],[290.8,104.0],[295.7,104.0],[300.6,104.0],[305.5,104.0],[310.4,104.0],[315.2,104.0],[320.1,104.0],[324.9,104.0],[329.7,104.0],[334.5,104.0],[339.2,104.0]],"c":"force2","w":2.4,"parte":"r"},{"t":"arrow","p":[334.5,104.0,344.0,104.0],"c":"force2","w":2.4,"head":10,"parte":"r"},{"t":"text","p":[305.5,94.0],"s":"1","size":17,"c":"force2","parte":"r"},{"t":"arrow","p":[32,104,64,104],"c":"muted","w":2,"head":10},{"t":"circle","vuoto":true,"p":[96,104,30],"c":"body"},{"t":"text","p":[96,109],"s":"A","size":17,"c":"ax"},{"t":"circle","vuoto":true,"p":[236,104,30],"c":"body"},{"t":"text","p":[236,109],"s":"B","size":17,"c":"ax"},{"t":"circle","vuoto":true,"p":[376,104,30],"c":"body"},{"t":"circle","vuoto":true,"p":[376,104,25],"c":"body"},{"t":"text","p":[376,109],"s":"C","size":17,"c":"ax"}]}
---
$$\parte{q}{(0\mid 1)^*}\;\parte{a}{0}\;\parte{r}{1}$$

A ogni parte della formula corrisponde una parte del disegno.
[q] $(0\mid 1)^*$ : una parola qualunque, anche vuota; nel disegno è il cappio
[a] $0$ : il penultimo simbolo
[r] $1$ : l'ultimo simbolo, che porta nello stato finale
:::

I programmi usano una notazione con alcune abbreviazioni.

| Scrittura | Significato | Equivale a |
|---|---|---|
| `r+` | una o più volte | $rr^*$ |
| `r?` | zero o una volta | l'unione di $r$ e $\varepsilon$ |
| `[0-9]` | una cifra qualunque | l'unione delle dieci cifre |
| `.` | un simbolo qualunque | l'unione di tutti i simboli |

::: legge Teorema di Kleene
Un linguaggio è riconosciuto da un automa finito se e solo se è descritto da un'espressione regolare. Questi linguaggi si chiamano **regolari**.
:::

Un verso si vede facilmente: per ogni operazione si sa costruire l'automa. L'unione si ottiene con uno stato iniziale nuovo e due frecce $\varepsilon$; la concatenazione collegando gli stati finali del primo automa allo stato iniziale del secondo; la stella riportando gli stati finali all'inizio. Il verso opposto si ottiene eliminando gli stati uno alla volta e scrivendo sulle frecce espressioni sempre più ricche.

::: metodo Minimizzazione di un automa deterministico
1. Si eliminano gli stati irraggiungibili.
2. Si dividono gli altri in due gruppi: finali e non finali.
3. Si guarda ogni gruppo: se due stati, leggendo lo stesso simbolo, finiscono in gruppi diversi, si separano.
4. Si ripete finché nessun gruppo si divide più. Ogni gruppo diventa uno stato.
:::

## La dimostrazione {#dimostrazione}

La seconda richiesta del problema riguarda le parole con tante $a$ quante $b$. Cominciamo da un caso più semplice: le $a$ stanno tutte all'inizio.

::: legge Esempio di linguaggio irregolare
Il linguaggio $L=\{a^nb^n : n\ge 0\}$, cioè $\varepsilon$, $ab$, $aabb$, $aaabbb$ e così via, è irregolare.
:::

**Dimostrazione.** Supponiamo che esista un automa deterministico con $k$ stati che riconosce $L$. Consideriamo le $k+1$ parole

$$\varepsilon,\;a,\;aa,\;\dots,\;a^k.$$

Le parole sono più degli stati, quindi almeno due di esse, $a^i$ e $a^j$ con $i\neq j$, portano nello stesso stato. Aggiungiamo a entrambe $b^i$. Partendo dallo stesso stato e leggendo gli stessi simboli, l'automa termina nello stesso stato, e dà alle due parole la stessa risposta. Ma $a^ib^i$ appartiene a $L$ e $a^jb^i$ ne è fuori. La contraddizione mostra che un automa di questo tipo è impossibile, qualunque sia $k$. $\square$

L'argomento usa il **principio dei cassetti**: se si ripongono $k+1$ oggetti in $k$ cassetti, un cassetto ne contiene almeno due. La macchina ha perso il conto delle $a$, e nulla di ciò che legge dopo può restituirglielo.

::: approfondimento Lemma di iterazione
La stessa idea si può formulare come proprietà di tutti i linguaggi regolari. Se $L$ è riconosciuto da un automa con $p$ stati, ogni parola $w\in L$ lunga almeno $p$ passa due volte per lo stesso stato entro i primi $p$ simboli. Il tratto compreso fra i due passaggi è un ciclo, e si può percorrere quante volte si vuole. Quindi $w=xyz$, con $y$ diversa dalla parola vuota e $xy$ lunga al massimo $p$, e tutte le parole $xy^mz$ con $m\ge 0$ appartengono a $L$.

Il lemma serve a dimostrare che un linguaggio **è fuori** dai regolari: si trova una parola per cui ogni divisione possibile porta a una contraddizione.
:::

## Esempi svolti {#esempi}

::: esempio Uguaglianza fra occorrenze di $ab$ e $ba$
Costruire l'automa per le parole in cui $ab$ e $ba$ compaiono lo stesso numero di volte.

**Che cosa ricordare.** La prima lettera e l'ultima. Prima di leggere mancano entrambe.

**Gli stati.** $I$, iniziale; poi quattro stati, indicati con la prima e l'ultima lettera: $aa$, $ab$, $ba$, $bb$. Sono finali $I$, $aa$ e $bb$.

| Stato | legge $a$ | legge $b$ |
|---|---|---|
| $I$ | $aa$ | $bb$ |
| $aa$ | $aa$ | $ab$ |
| $ab$ | $aa$ | $ab$ |
| $bb$ | $ba$ | $bb$ |
| $ba$ | $ba$ | $bb$ |

**La verifica.** Su $abbab$ gli stati sono $I,aa,ab,ab,aa,ab$: rifiutata. La parola contiene due volte $ab$ e una volta $ba$.

**L'espressione.** $\varepsilon\mid a\mid b\mid a(a\mid b)^*a\mid b(a\mid b)^*b$.
:::

::: esempio Minimizzazione di un automa
Applicare il metodo all'automa dei multipli di $4$.

**I primi due gruppi.** Finali $\{r_0\}$; non finali $\{r_1,r_2,r_3\}$.

**Il controllo.** Leggendo $0$: $r_1\to r_2$, $r_2\to r_0$, $r_3\to r_2$. Lo stato $r_2$ finisce nel gruppo dei finali, gli altri due no. Si separa: $\{r_0\}$, $\{r_2\}$, $\{r_1,r_3\}$.

**Il secondo controllo.** Leggendo $0$, $r_1$ e $r_3$ vanno entrambi in $r_2$; leggendo $1$ vanno entrambi in $r_3$. Restano insieme.

**Il risultato.** Tre stati. Ogni coppia è separata da una continuazione: $r_0$ e $r_2$ dalla parola vuota, $r_2$ e $r_1$ dalla parola $0$, $r_0$ e $r_1$ ancora dalla parola vuota.
:::

::: esempio Parole prive di due uno consecutivi
Quante parole binarie di lunghezza $n$ sono prive di due $1$ consecutivi?

**L'espressione.** Ogni $1$ deve essere seguito da $0$, tranne eventualmente l'ultimo: $(0\mid 10)^*(1\mid\varepsilon)$.

**Il controllo.** Confrontiamo l'espressione con la definizione, su tutte le parole fino a lunghezza $12$, e contiamo.

```python Espressione e definizione a confronto
import re
from itertools import product

espressione = re.compile(r"(0|10)*1?")

def parole(n):
    return ("".join(t) for t in product("01", repeat=n))

uguali = all(
    (espressione.fullmatch(w) is not None) == ("11" not in w)
    for n in range(13) for w in parole(n)
)
print(uguali)
print([sum("11" not in w for w in parole(n)) for n in range(9)])
>>> uscita
True
[1, 2, 3, 5, 8, 13, 21, 34, 55]
```

**La sorpresa.** Compaiono i numeri di Fibonacci. Una parola accettabile di lunghezza $n$ finisce con $0$, preceduto da una parola accettabile di lunghezza $n-1$, oppure con $01$, preceduto da una di lunghezza $n-2$. Per $n\ge 2$ il numero è quindi la somma dei due precedenti.
:::

## Gli errori tipici {#errori}

::: errore Precedenza dell'operatore stella
$ab^*$ descrive $a$, $ab$, $abb$, $abbb$: la stella riguarda soltanto $b$. Per ripetere la coppia occorrono le parentesi: $(ab)^*$ descrive $\varepsilon$, $ab$, $abab$.
:::

::: errore Linguaggio infinito creduto non regolare
Quasi tutti gli automi interessanti accettano infinite parole. Un linguaggio esce dai regolari quando richiede di distinguere infinite situazioni passate, mentre il numero delle parole conta poco. Al contrario, ogni linguaggio finito è regolare: basta elencare le sue parole con l'unione.
:::

::: errore Lemma di iterazione usato come condizione sufficiente
Il lemma dice che i linguaggi regolari hanno una certa proprietà. Esistono linguaggi irregolari che la possiedono ugualmente. Averla verificata lascia quindi la questione aperta. Per dimostrare che un linguaggio è regolare si costruisce un automa o un'espressione.
:::

## Esercizi {#esercizi}

::: esercizio Scrittura e lettura di espressioni regolari [base]
Scrivi un'espressione regolare per le parole su $\{a,b\}$ che cominciano con $a$ e finiscono con $b$. Elenca poi le parole di lunghezza $3$ descritte da $(ab\mid b)^*$.
>>> soluzione
**L'espressione.** $a(a\mid b)^*b$. La parola più breve è $ab$.
---
**I pezzi.** Per arrivare a lunghezza $3$ si combinano pezzi lunghi $2$ e $1$: $ab$ poi $b$; $b$ poi $ab$; $b$, $b$, $b$.
---
**L'elenco.** $abb$, $bab$, $bbb$. Sono le parole in cui ogni $a$ è seguita da $b$.
:::

::: esercizio Automa da un'espressione regolare [base]
Costruisci un automa deterministico per il linguaggio $(0\mid 10)^*$, cioè le parole in cui ogni $1$ è seguito immediatamente da $0$.
>>> soluzione
**Che cosa ricordare.** Se c'è un $1$ in attesa del suo $0$, e se una regola è già stata violata.
---
**Gli stati.** $A$, iniziale e finale: nessun $1$ in sospeso. $B$: l'ultimo simbolo è $1$. $P$, pozzo: sono comparsi due $1$ di fila.
---
**Le transizioni.** $A$: con $0$ in $A$, con $1$ in $B$. $B$: con $0$ in $A$, con $1$ in $P$. $P$: con entrambi in $P$.
---
**Il confronto.** Rendendo finale anche $B$ si ottiene il linguaggio dell'esempio svolto, in cui l'ultimo $1$ può restare senza seguito.
:::

::: esercizio Automa di una congiunzione e sua riduzione [medio]
Costruisci un automa per le parole su $\{a,b\}$ che contengono un numero pari di $a$ e finiscono con $b$. Parti dal prodotto di due automi, poi riduci. Quanti stati restano?
>>> soluzione
**Il prodotto.** Gli stati sono coppie: parità delle $a$ (pari o dispari) e ultimo simbolo uguale a $b$ (sì o no). In tutto quattro, con (pari, sì) finale e (pari, no) iniziale.
---
**Le transizioni.** Leggendo $a$ la parità cambia e la seconda voce diventa no. Leggendo $b$ la parità resta e la seconda voce diventa sì.
---
**La riduzione.** I due stati con parità dispari sono entrambi non finali. Con $a$ vanno entrambi in (pari, no); con $b$ vanno entrambi in (dispari, sì), che appartiene al loro stesso gruppo. Si fondono.
---
**Il risultato.** Tre stati: dispari; pari senza $b$ finale; pari con $b$ finale. Finché il numero di $a$ è dispari, l'ultima lettera è ininfluente.
:::

::: esercizio Non regolarità dei palindromi [medio]
Dimostra che il linguaggio dei palindromi su $\{a,b\}$, cioè delle parole uguali lette nei due versi, è fuori dai regolari.
>>> soluzione
**Le parole di prova.** Supponiamo che un automa con $k$ stati riconosca i palindromi. Consideriamo $b$, $ab$, $aab$, fino a $a^kb$: sono $k+1$ parole.
---
**I cassetti.** Due di esse, $a^ib$ e $a^jb$ con $i\neq j$, portano nello stesso stato.
---
**La continuazione.** Aggiungiamo $a^i$. La parola $a^iba^i$ è un palindromo, mentre $a^jba^i$ non lo è. L'automa risponde allo stesso modo a entrambe: contraddizione.
---
**La ragione.** Per controllare un palindromo bisogna ricordare tutta la prima metà, che può essere lunga quanto si vuole.
:::

::: esercizio Non regolarità dell'uguaglianza fra conteggi [avanzato]
Dimostra che le parole con tante $a$ quante $b$, in qualunque ordine, formano un linguaggio irregolare. Usa il risultato su $a^nb^n$ e il prodotto di automi.
>>> soluzione
**L'ipotesi.** Supponiamo che un automa $M$ riconosca le parole con tante $a$ quante $b$.
---
**Un secondo automa.** L'espressione $a^*b^*$ descrive le parole in cui tutte le $a$ precedono le $b$. È regolare, quindi esiste un automa $M'$ che la riconosce.
---
**Il prodotto.** Facendo lavorare insieme $M$ e $M'$ e chiedendo che entrambi accettino, si ottiene un automa finito per le parole che soddisfano le due condizioni.
---
**La contraddizione.** Quelle parole sono esattamente $a^nb^n$, che nessun automa finito riconosce. Quindi $M$ è impossibile.
---
**Il rimedio.** Con un contatore, che è una memoria illimitata per quanto semplice, il problema si risolve subito. La stazione sulle macchine di Turing studia le macchine dotate di memoria illimitata.
:::

## Hai capito? {#domande}

::: domanda Parole descritte da un'espressione
Quale di queste parole è descritta da $a(b\mid c)^*$?
( ) $bca$ | Ogni parola descritta comincia con $a$, che compare una volta sola, all'inizio.
( ) $aab$ | Dopo la prima lettera sono ammesse soltanto $b$ e $c$.
(x) $acbbc$ | Dopo $a$ si susseguono $c$, $b$, $b$, $c$: quattro scelte fra $b$ e $c$.
:::

::: domanda Riconoscimento di un linguaggio non regolare
Quale di questi linguaggi nessun automa finito riconosce?
( ) Le parole con almeno mille $a$. | Servono $1001$ stati, uno per ogni conteggio fino a mille. Sono molti, e in numero finito.
( ) Le parole la cui lunghezza è multipla di $7$. | Bastano sette stati, uno per ogni resto.
(x) Le parole con più $a$ che $b$. | Bisogna ricordare la differenza fra i due conteggi, che può assumere infiniti valori.
:::

::: domanda Equivalenza fra stati
Due stati non finali di un automa deterministico hanno, per ogni simbolo, le stesse transizioni. Che cosa si può concludere?
(x) Si possono fondere: ogni continuazione produce la stessa risposta da entrambi. | Dopo il primo simbolo si trovano nello stesso stato, e prima di leggere altro sono entrambi rifiutati.
( ) Uno dei due è irraggiungibile. | Possono essere entrambi raggiungibili, come i resti $1$ e $3$ nell'automa dei multipli di $4$.
( ) L'automa contiene un errore. | L'automa è corretto. Ha semplicemente più stati del necessario.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per progettare un automa si chiede che cosa del passato può influire sulla risposta futura. Due passati con lo stesso futuro formano un solo stato.
- Le espressioni regolari descrivono gli stessi linguaggi degli automi finiti: unione, concatenazione e stella.
- Un automa deterministico si riduce al minimo separando gli stati che qualche parola distingue.
- Se un linguaggio obbliga a distinguere infiniti passati, nessun automa finito lo riconosce: $a^nb^n$ è l'esempio tipico.
- Il principio dei cassetti trasforma questa osservazione in una dimostrazione.
:::

**Prima di questa lezione**: [Definizione formale e non determinismo](unit:automi-2).

**Dopo questa lezione**: [Automi per la ricerca nei testi](unit:automi-4).

**Per provare il codice**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/lab.html?linguaggio=python).

**Per approfondire**: M. Sipser, *Introduction to the Theory of Computation*, sezioni 1.3 e 1.4; S. Kleene, *Representation of Events in Nerve Nets and Finite Automata* (1956), che nacque dallo studio di un modello dei neuroni.
