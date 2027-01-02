---
unit: grammatiche-e-analizzatori-4
titolo: Automi a pila e lemma di iterazione
sottotitolo: La macchina che riconosce le grammatiche, un algoritmo che le legge tutte, e tre cose da contare che sono troppe
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Frase a doppia lettura
Leggi la frase del titolo. Chi fa che cosa? Una donna anziana sta leggendo una regola. Oppure: una legge antica disciplina qualcosa, già nominato prima. Le parole sono le stesse, e nessuna grammatica dell'italiano può scegliere al posto nostro. Un programma che traduce o risponde a domande deve trovare **tutte** le letture, e in fretta, anche quando la grammatica è ambigua e l'analizzatore della [lezione scorsa](unit:grammatiche-e-analizzatori-3) si arrende. Esiste un metodo che funziona per qualunque grammatica? E ci sono strutture che nessuna grammatica di questo tipo descrive?
:::

## L'idea in parole {#idea}

::: idea Piatti da impilare
Un cameriere conta gli ospiti così: per ognuno che entra posa un piatto sulla pila, per ognuno che esce ne toglie uno. Se alla fine la pila è vuota, sono usciti tutti. Con una pila sola può confrontare **due** quantità, entrate e uscite. Ora gli chiedono di controllare anche che i cappotti ritirati siano tanti quanti gli ospiti. Dopo il primo confronto la pila è vuota: il numero da confrontare è andato perso insieme ai piatti.
:::

Una **macchina con la pila** è un automa finito con in più una pila senza limite, di cui vede soltanto la cima.

L'analogia ha due limiti.

- Sui piatti non si scrive. Sulla pila della macchina si posano simboli diversi, e così si controllano parentesi di molti tipi.
- Il cameriere decide sempre che cosa fare. Una macchina con la pila può essere **non deterministica**, e questa libertà le serve davvero, perché per i palindromi deve indovinare dov'è la metà.

## L'esperimento guidato {#esperimento}

::: previsione Linguaggio $a^nb^nc^n$
Per $a^nb^n$ basta la regola $S\to aSb\mid\varepsilon$. Per $a^nb^nc^n$, tante $a$ quante $b$ quante $c$, che cosa ti aspetti?
( ) Una regola simile, un po' più lunga.
( ) Due regole, una per le $a$ e le $b$ e una per le $b$ e le $c$.
(x) Nessuna grammatica libera dal contesto ci riesce.
( ) Una grammatica ci riesce, purché ambigua.
>>> esito
Una regola fa nascere insieme due simboli a destra e a sinistra di una variabile, e accoppia **due** quantità. La terza resterebbe scollegata. È lo stesso guaio del cameriere, e nella dimostrazione diventa una certezza.
:::

::: laboratorio grammatiche
{"vista":"triangolo","scelte":[{"nome":"parentesi in pari","regole":["S -> A B | A C | S S","C -> S B","A -> (","B -> )"],"parola":"(())()"},{"nome":"una frase con due letture","regole":["F -> SN SV","SN -> Ar No | Ar AN","AN -> Ag No","SV -> Ve SN | Pr Ve","Ar -> la","Pr -> la","Ag -> vecchia","No -> vecchia | legge | regola","Ve -> legge | regola"],"parola":"la vecchia legge la regola"},{"nome":"tante a quante b","regole":["S -> A T | A B","T -> S B","A -> a","B -> b"],"parola":"aabb"}]}
---
Ogni casella riguarda un tratto della parola, e dice quali simboli lo ricavano. Tocca la casella in cima e poi quelle che si accendono: stai scendendo nell'albero. Accorcia o cambia la parola e guarda quando la cima si svuota.
:::

Un tratto lungo si compone di due tratti più corti già risolti. È la [programmazione dinamica](unit:progettazione-di-algoritmi-2) applicata alle grammatiche.

## Il formalismo {#formalismo}

::: definizione Automa a pila
Un automa con stati $Q$ e una pila di simboli. Una mossa dipende dallo stato, dal simbolo letto (o da nessuno, $\varepsilon$) e dalla cima della pila; cambia stato e sostituisce la cima con una fila di simboli, anche vuota. Accetta se una sequenza di mosse finisce la parola in uno stato finale.
:::

::: lettura Una mossa della macchina
{"w":446,"h":136,"items":[{"t":"text","p":[20,24],"s":"parola","c":"muted","size":14,"a":"start"},{"t":"poly","pts":[[20,34],[52,34],[52,66],[20,66]],"close":true,"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[36.0,55.95],"s":"a","c":"force2","size":17,"parte":"l"},{"t":"poly","pts":[[52,34],[84,34],[84,66],[52,66]],"close":true,"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[68.0,55.95],"s":"a","c":"force2","size":17,"parte":"l"},{"t":"poly","pts":[[84,34],[116,34],[116,66],[84,66]],"close":true,"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[100.0,55.95],"s":"b","c":"force2","size":17,"parte":"l"},{"t":"poly","pts":[[116,34],[148,34],[148,66],[116,66]],"close":true,"c":"force2","w":1.8,"parte":"l"},{"t":"text","p":[132.0,55.95],"s":"b","c":"force2","size":17,"parte":"l"},{"t":"arrow","p":[100,96,100,72],"c":"force2","w":2.4,"parte":"l"},{"t":"circle","p":[212,70,22],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[212,76.3],"s":"q","c":"ax","size":18},{"t":"circle","p":[300,70,22],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[300,76.3],"s":"r","c":"ax","size":18},{"t":"arrow","p":[236,70,274,70],"c":"force3","w":2.6,"parte":"r"},{"t":"text","p":[256,30],"s":"legge b,","c":"force3","size":14,"parte":"r"},{"t":"text","p":[256,47],"s":"toglie A","c":"force3","size":14,"parte":"r"},{"t":"text","p":[400,24],"s":"pila","c":"muted","size":14},{"t":"poly","pts":[[374,34],[426,34],[426,62],[374,62]],"close":true,"c":"force","w":2.6,"parte":"c"},{"t":"text","p":[400,54],"s":"A","c":"force","size":17,"parte":"c"},{"t":"poly","pts":[[374,64],[426,64],[426,92],[374,92]],"close":true,"c":"muted","w":1.5},{"t":"text","p":[400,84],"s":"A","c":"muted","size":16},{"t":"poly","pts":[[374,94],[426,94],[426,122],[374,122]],"close":true,"c":"muted","w":1.5},{"t":"text","p":[400,114],"s":"$","c":"muted","size":16}]}
---
$$(\,q,\;\parte{l}{b},\;\parte{c}{A}\,)\;\to\;\parte{r}{(\,r,\;\varepsilon\,)}$$

[l] $b$ : il simbolo della parola sotto la testina
[c] $A$ : la cima della pila, l'unica parte visibile
[r] $(r,\varepsilon)$ : nuovo stato, e niente al posto di $A$: la pila si accorcia
:::

::: legge Equivalenza fra grammatiche e automi a pila
Un linguaggio ha una grammatica libera dal contesto se e solo se una macchina con la pila, anche non deterministica, lo riconosce.
:::

Un verso lo conosci già: la macchina mette sulla pila i simboli attesi e li sviluppa, come faceva l'analizzatore, **indovinando** la regola invece di leggerla in una tabella.

**Riconoscere con qualunque grammatica.** Ogni grammatica si può riscrivere in **forma di Chomsky**, dove le regole sono soltanto $A\to BC$ e $A\to a$. Allora vale:

::: metodo Algoritmo di Cocke, Younger e Kasami
1. Per ogni simbolo della parola, le variabili $A$ con una regola $A\to a$.
2. Per ogni tratto più lungo, dai corti ai lunghi, e per ogni modo di tagliarlo in due: se $B$ ricava il pezzo sinistro, $C$ il destro, e c'è $A\to BC$, allora $A$ ricava il tratto.
3. La parola appartiene al linguaggio se $S$ sta nella casella in cima.
:::

I tratti sono circa $\tfrac{n^2}2$ e ognuno si taglia in al più $n-1$ modi: tempo $O(n^3)$, con qualunque grammatica fissata. Tenendo conto di **quanti** modi, il triangolo conta anche gli alberi.

| Livello | Regole ammesse | Macchina | Esempio |
|---|---|---|---|
| regolari | $A\to aB$, $A\to\varepsilon$ | automa finito | finisce con $01$ |
| liberi dal contesto | $A\to\alpha$ | una pila | $a^nb^n$ |
| dipendenti dal contesto | $\alpha\to\beta$, $\lvert\beta\rvert\ge\lvert\alpha\rvert$ | nastro lungo quanto la parola | $a^nb^nc^n$ |
| senza limiti | $\alpha\to\beta$ | [macchina di Turing](unit:macchine-di-turing-1) | qualunque calcolo |

::: approfondimento Interpretazioni divergenti di una richiesta
Una richiesta a un sito passa spesso da due programmi: un guardiano che la controlla e un servitore che la esegue. Se i due hanno grammatiche anche di poco diverse, uno stesso testo può voler dire «innocuo» per il primo e «cancella tutto» per il secondo. Molti attacchi degli ultimi vent'anni nascono da questo scarto: messaggi che un programma taglia in un punto e il vicino in un altro, dati scritti in modo che vengano letti come comandi. La difesa è la stessa di queste lezioni: una grammatica **sola**, scritta e senza ambiguità, e un analizzatore che rifiuta tutto ciò che ne esce, prima che qualcuno lo interpreti.
:::

## Le dimostrazioni {#dimostrazione}

::: legge Lemma di iterazione per linguaggi liberi dal contesto
Se $L$ è libero dal contesto esiste un numero $p$ tale che ogni $w\in L$ lunga almeno $p$ si divide in $w=uvxyz$ con: $vy\ne\varepsilon$, $\lvert vxy\rvert\le p$, e $uv^kxy^kz\in L$ per ogni $k\ge0$.
:::

**Dimostrazione.** Prendiamo la forma di Chomsky, con $m$ variabili, e $p=2^m$. L'albero di una parola lunga almeno $2^m$ ha un cammino con più di $m$ variabili, perché ogni nodo ne ha al più due sotto. Nelle ultime $m+1$ variabili del cammino più lungo una si ripete: $A$ in alto e $A$ in basso. Dalla $A$ in basso nasce $x$, da quella in alto $vxy$: quindi $A\Rightarrow^*vAy$ e $A\Rightarrow^*x$. Il primo pezzo di albero si può ripetere $k$ volte, o saltare. La $A$ in alto usa una regola con due variabili, e nessuna delle due sparisce: $vy\ne\varepsilon$. È abbastanza in basso perché $vxy$ sia lunga al più $2^m$. $\square$

**La conseguenza.** Se $\{a^nb^nc^n\}$ fosse libero dal contesto, prendiamo $w=a^pb^pc^p$. Il tratto $vxy$, lungo al più $p$, tocca al massimo **due** tipi di lettere: non arriva dalle $a$ alle $c$. Ripetendo $v$ e $y$ crescono al più due quantità e la terza resta ferma. La parola ottenuta è fuori dal linguaggio, contro il lemma. $\square$

## Esempi svolti {#esempi}

::: esempio Automa a pila per $a^nb^n$
**Gli stati.** $q$, mentre si leggono le $a$; $r$, mentre si leggono le $b$; $f$, finale. In fondo alla pila un segno $\$$.

**Le mosse.** In $q$ con $a$: posa $A$. In $q$ con $b$ e $A$ in cima: toglila, vai in $r$. In $r$ con $b$ e $A$ in cima: toglila. In $q$ o in $r$ con $\$$ in cima, senza leggere: vai in $f$.

**La prova.** Su $aab$ dopo la $b$ in cima resta una $A$: nessuna mossa porta in $f$, e la parola è rifiutata. Su $abb$ in $f$ si arriva prima della seconda $b$, che resta da leggere: rifiutata.
:::

Il programma riempie il triangolo contando gli alberi, sulla frase del problema.

```python Quante letture ha una frase
from collections import Counter

regole = [
    ("Frase", "Soggetto", "Azione"),
    ("Soggetto", "Articolo", "Nome"),
    ("Soggetto", "Articolo", "Gruppo"),
    ("Gruppo", "Aggettivo", "Nome"),
    ("Azione", "Verbo", "Soggetto"),
    ("Azione", "Pronome", "Verbo"),
]
vocabolario = {
    "la": ["Articolo", "Pronome"],
    "vecchia": ["Aggettivo", "Nome"],
    "legge": ["Nome", "Verbo"],
    "regola": ["Nome", "Verbo"],
}

def letture(frase):
    P = frase.split()
    n = len(P)
    T = {(i, i + 1): Counter(vocabolario[p]) for i, p in enumerate(P)}
    passi = 0
    for lungo in range(2, n + 1):
        for i in range(n - lungo + 1):
            j = i + lungo
            T[i, j] = Counter()
            for k in range(i + 1, j):
                for A, B, C in regole:
                    T[i, j][A] += T[i, k][B] * T[k, j][C]
                    passi += 1
    return T[0, n]["Frase"], passi

for frase in ["la vecchia legge la regola", "la regola legge la vecchia", "la la vecchia"]:
    print(f"{frase:28}", *letture(frase))
>>> uscita
la vecchia legge la regola   2 120
la regola legge la vecchia   1 120
la la vecchia                0 24
```

La frase ha due letture, trovate con lo stesso lavoro che serve per una sola. Una grammatica vera ha migliaia di regole, e una frase di venti parole può avere milioni di alberi: per scegliere fra loro si assegna a ogni regola una probabilità.

## Gli errori tipici {#errori}

::: errore Lemma usato come condizione sufficiente
Il lemma dice che cosa succede **se** il linguaggio è libero dal contesto. Alcuni linguaggi lo rispettano e sono ugualmente fuori: per dimostrare che un linguaggio è dentro si scrive una grammatica.
:::

::: errore Suddivisione scelta da chi dimostra
Per arrivare alla contraddizione bisogna escludere **ogni** divisione $uvxyz$ permessa. Trattarne una comoda lascia aperte le altre.
:::

::: errore Potenza di due pile sottovalutata
Con una pila in più la macchina riconosce $a^nb^nc^n$, e molto altro: due pile, usate come le due metà di un nastro, fanno tutto ciò che fa una macchina di Turing.
:::

## Esercizi {#esercizi}

::: esercizio Evoluzione della pila [base]
Con la macchina dell'esempio scrivi la pila dopo ogni simbolo di $aabb$, con la cima a sinistra.
>>> soluzione
**In salita.** $\$$, poi $A\$$, poi $AA\$$.
---
**In discesa.** Dopo la prima $b$: $A\$$, stato $r$. Dopo la seconda: $\$$. Senza leggere si va in $f$: accettata.
:::

::: esercizio Algoritmo CYK [base]
Con $S\to AT\mid AB$, $T\to SB$, $A\to a$, $B\to b$, riempi il triangolo di $aabb$.
>>> soluzione
**Tratti lunghi uno.** $A$, $A$, $B$, $B$.
---
**Lunghi due.** $aa$: niente. $ab$: $S$. $bb$: niente.
---
**Lunghi tre e quattro.** $aab$: servirebbe $A$ con $T$ su $ab$, che manca: niente. $abb$: $S$ su $ab$ e $B$: $T$. In cima $a$ e $abb$: $A$ e $T$ danno $S$. Accettata.
:::

::: esercizio Forma normale di Chomsky [medio]
Riscrivi $S\to aSa\mid bSb\mid c$ usando soltanto regole $A\to BC$ e $A\to a$.
>>> soluzione
**I terminali da soli.** $A\to a$, $B\to b$, e $S\to c$ va già bene.
---
**Tre simboli in due.** $S\to ASA$ diventa $S\to AX$, $X\to SA$; allo stesso modo $S\to BY$, $Y\to SB$.
---
**Il controllo.** $aca$: $S\Rightarrow AX\Rightarrow aX\Rightarrow aSA\Rightarrow acA\Rightarrow aca$.
:::

::: esercizio Costo dell'algoritmo CYK [medio]
Quante coppie (tratto, taglio) guarda l'algoritmo su una parola di $n$ simboli? Calcolale per $n=5$ e confrontale con i passi del programma.
>>> soluzione
**La somma.** I tratti lunghi $l$ sono $n-l+1$, con $l-1$ tagli: $\sum_{l=2}^{n}(n-l+1)(l-1)$.
---
**La formula.** È il numero di modi di scegliere inizio, taglio e fine fra $n+1$ posti: $\binom{n+1}3=\tfrac{(n+1)n(n-1)}6$.
---
**Per $n=5$.** $\binom63=20$, e con sei regole $120$ passi: il numero stampato dal programma.
:::

::: esercizio Linguaggio delle parole ripetute [avanzato]
Dimostra che $L=\{ww: w\in\{a,b\}^*\}$ è fuori dai linguaggi liberi dal contesto. Suggerimento: guarda $a^pb^pa^pb^p$.
>>> soluzione
**La parola.** Se $L$ fosse libero dal contesto, $a^pb^pa^pb^p=uvxyz$ con $\lvert vxy\rvert\le p$. Prendiamo $k=0$: resta $uxz$, più corta di almeno $1$ e al più $p$ lettere.
---
**Tratto dentro la prima metà.** Toccati soltanto i primi due blocchi, resta $a^ib^ja^pb^p$ con $i+j<2p$ e $i+j\ge p$. Se fosse $w'w'$, la seconda metà, lunga meno di $2p$ e più di $p$, finirebbe con $b^p$ e comincerebbe dentro il terzo blocco: $w'=a^{s}b^p$ con $s<p$. La prima metà dovrebbe contenere le $a$ mancanti del terzo blocco in fondo, cioè finire per $a$. Contraddizione.
---
**Tratto nella seconda metà.** È lo stesso ragionamento, letto al contrario.
---
**Tratto a cavallo del centro.** Si accorciano soltanto il secondo e il terzo blocco: $a^pb^ia^jb^p$ con $i<p$ oppure $j<p$. Se fosse $w'w'$, $w'$ comincerebbe con $p$ volte $a$ e finirebbe con $p$ volte $b$, quindi sarebbe lunga almeno $2p$, e la parola almeno $4p$. È più corta: contraddizione. $\square$
:::

## Hai capito? {#domande}

::: domanda Capacità aggiunta dalla pila
Un automa finito con una pila può riconoscere $a^nb^n$. Che cosa gli permette la pila?
( ) Usare infiniti stati. | Gli stati restano in numero finito: cresce soltanto la pila.
( ) Tornare a leggere la parola dall'inizio. | La parola si legge una volta sola.
(x) Ricordare un numero grande a piacere e consumarlo una volta. | Una $A$ per ogni $a$, tolta da ogni $b$.
:::

::: domanda Generalità e velocità dell'analisi
L'algoritmo del triangolo funziona con ogni grammatica. Perché un compilatore usa di solito un analizzatore LL(1) o simili?
( ) Perché il triangolo sbaglia con le grammatiche ambigue. | Le tratta benissimo, e conta gli alberi.
( ) Perché il triangolo usa la forma di Chomsky, impossibile per i linguaggi di programmazione. | Ogni grammatica si può riscrivere così.
(x) Perché $n^3$ è troppo per file di centomila simboli, e con LL(1) basta un tempo proporzionale a $n$. | $10^{15}$ passi contro $10^5$.
:::

::: domanda Interpretazione del lemma di iterazione
Nel lemma di iterazione i due pezzi $v$ e $y$ si ripetono insieme. Da dove viene la coppia?
(x) Da una variabile che, lungo un ramo dell'albero, ricompare sotto sé stessa. | $A\Rightarrow^*vAy$ si può ripetere quante volte si vuole.
( ) Da due stati uguali dell'automa. | È l'argomento per i linguaggi regolari, dove si ripete un pezzo solo.
( ) Dalle due metà della parola. | $v$ e $y$ possono stare dovunque, vicine fra loro.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Le grammatiche libere dal contesto equivalgono agli automi con una pila.
- Il triangolo riconosce con qualunque grammatica in tempo $n^3$, e conta le letture.
- Una pila accoppia due quantità: $a^nb^nc^n$ e le copie esatte restano fuori.
- Oltre le grammatiche libere dal contesto c'è una scala che finisce nelle macchine di Turing.
:::

**Prima di questa lezione**: [Analizzatori per grammatiche LL(1)](unit:grammatiche-e-analizzatori-3), [Programmazione dinamica](unit:progettazione-di-algoritmi-2).

**Dopo questa lezione**: [Definizione di macchina di Turing](unit:macchine-di-turing-1).

**Per approfondire**: J. E. Hopcroft, R. Motwani, J. D. Ullman, *Introduction to Automata Theory, Languages, and Computation*, capitoli 6 e 7.
