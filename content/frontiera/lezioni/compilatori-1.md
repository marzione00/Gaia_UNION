---
unit: compilatori-1
titolo: Fasi della compilazione
sottotitolo: Chi si accorge di quale errore, e quando
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Rappresentazione intermedia comune
Una ditta usa cinque linguaggi di programmazione e quattro tipi di macchina. Vuole poter eseguire ogni programma su ogni macchina: sembrano servire $5\cdot4=20$ traduttori, ciascuno costato anni. Arriva una macchina nuova, e ne servono altri cinque. Un ingegnere propone di scriverne nove in tutto, e uno solo per ogni novità. Come si fa?
:::

## L'idea in parole {#idea}

::: idea Interpreti intorno a un tavolo
A una riunione internazionale si parlano molte lingue. Se per ogni coppia servisse un interprete, la sala ne sarebbe piena. Si sceglie allora una lingua di mezzo: ogni interprete traduce dalla propria lingua a quella, oppure da quella alla propria. Un **compilatore** è organizzato allo stesso modo. La metà davanti capisce il linguaggio e scrive in una lingua di mezzo, semplice e senza ambiguità; la metà di dietro legge quella e conosce la macchina.
:::

L'analogia ha due limiti.

- Un interprete sceglie le parole secondo il tono, e una sfumatura persa si perdona. Un compilatore deve conservare il significato alla lettera, per ogni ingresso possibile.
- Un interprete, davanti a una frase storta, indovina. Un compilatore si ferma e dice dove. Per questo è utile sapere **chi** si è fermato, e che cosa stava guardando.

## L'esperimento guidato {#esperimento}

::: previsione Nome non dichiarato
La riga `costo = pezi * 3` doveva dire `pezzi`. Un compilatore la legge in fasi: divide i caratteri in pezzi, costruisce l'albero, controlla i nomi, traduce. Quale fase si ferma?
( ) La divisione in pezzi, perché la parola è sbagliata.
( ) La costruzione dell'albero.
(x) Il controllo dei nomi.
( ) Nessuna: l'errore si vede quando si esegue.
>>> esito
Per chi divide in pezzi, `pezi` è un nome ben formato come un altro. Per chi costruisce l'albero, «nome per numero» è un'espressione corretta. Soltanto chi tiene il registro dei nomi sa che questo è sconosciuto. In Python quel registro si consulta durante l'esecuzione, e l'errore resta nascosto finché la riga viene percorsa.
:::

::: laboratorio compilatore
{"vista":"fasi","noti":["pezzi","spese","s","a"],"scelte":[{"nome":"una riga corretta","codice":"costo = pezzi * 3 + spese"},{"nome":"un segno estraneo","codice":"costo = pezzi $ 3"},{"nome":"una parentesi aperta","codice":"costo = (pezzi + 2 * spese"},{"nome":"un nome scritto male","codice":"costo = pezi * 3"},{"nome":"due righe","codice":"v = s + a * 60; w = v - s"}],"passo":0}
---
Segui la prima riga in tutte le fasi. Negli altri esempi prevedi in quale fase si ferma. Poi scrivi tu una riga che arrivi in fondo e faccia comunque un conto sbagliato: chi potrebbe accorgersene?
:::

## Il formalismo {#formalismo}

Le prime due fasi hanno già una lezione ciascuna. L'**analisi lessicale** divide il testo in pezzi, e le bastano gli [automi](unit:automi-4). L'**analisi sintattica** costruisce l'albero, e le serve una [grammatica](unit:grammatiche-e-analizzatori-3). La terza guarda ciò che sfugge a ogni grammatica libera dal contesto, cioè se un nome esiste e se i pezzi si incastrano.

::: definizione Tabella dei nomi e ambito
La **tabella dei nomi** associa a ogni nome ciò che se ne sa: dove è stato dichiarato, il [tipo](unit:lambda-calcolo-tipi-e-correttezza-3), il posto in memoria. L'**ambito** di una dichiarazione è la parte di testo in cui vale. Gli ambiti stanno uno dentro l'altro, e le tabelle formano una pila: un nome si cerca nella più interna, poi via via in quelle che la contengono.
:::

La quarta fase scrive nella lingua di mezzo. Una forma comune è il codice **a tre indirizzi**: ogni riga fa una sola operazione, ha al più due ingressi e un'uscita, e i risultati di passaggio ricevono un nome. `v = s + a * 60` diventa

$$t_1=a\cdot60\qquad\qquad v=s+t_1$$

Le precedenze sono sparite: le ha consumate l'albero, e ora le dice l'ordine delle righe.

::: lettura La lingua di mezzo
{"w":458,"h":216,"items":[{"t":"line","p":[30,30,192,46],"c":"muted","w":1.3},{"t":"line","p":[30,30,192,102],"c":"muted","w":1.3},{"t":"line","p":[30,30,192,158],"c":"muted","w":1.3},{"t":"circle","p":[24,30,7],"c":"force2","parte":"m"},{"t":"line","p":[30,78,192,46],"c":"muted","w":1.3},{"t":"line","p":[30,78,192,102],"c":"muted","w":1.3},{"t":"line","p":[30,78,192,158],"c":"muted","w":1.3},{"t":"circle","p":[24,78,7],"c":"force2","parte":"m"},{"t":"line","p":[30,126,192,46],"c":"muted","w":1.3},{"t":"line","p":[30,126,192,102],"c":"muted","w":1.3},{"t":"line","p":[30,126,192,158],"c":"muted","w":1.3},{"t":"circle","p":[24,126,7],"c":"force2","parte":"m"},{"t":"line","p":[30,174,192,46],"c":"muted","w":1.3},{"t":"line","p":[30,174,192,102],"c":"muted","w":1.3},{"t":"line","p":[30,174,192,158],"c":"muted","w":1.3},{"t":"circle","p":[24,174,7],"c":"force2","parte":"m"},{"t":"circle","p":[200,46,7],"c":"force3","parte":"n"},{"t":"circle","p":[200,102,7],"c":"force3","parte":"n"},{"t":"circle","p":[200,158,7],"c":"force3","parte":"n"},{"t":"line","p":[272,30,344,102],"c":"force2","w":1.8,"parte":"m"},{"t":"circle","p":[266,30,7],"c":"force2","parte":"m"},{"t":"line","p":[272,78,344,102],"c":"force2","w":1.8,"parte":"m"},{"t":"circle","p":[266,78,7],"c":"force2","parte":"m"},{"t":"line","p":[272,126,344,102],"c":"force2","w":1.8,"parte":"m"},{"t":"circle","p":[266,126,7],"c":"force2","parte":"m"},{"t":"line","p":[272,174,344,102],"c":"force2","w":1.8,"parte":"m"},{"t":"circle","p":[266,174,7],"c":"force2","parte":"m"},{"t":"line","p":[376,102,434,46],"c":"force3","w":1.8,"parte":"n"},{"t":"circle","p":[442,46,7],"c":"force3","parte":"n"},{"t":"line","p":[376,102,434,102],"c":"force3","w":1.8,"parte":"n"},{"t":"circle","p":[442,102,7],"c":"force3","parte":"n"},{"t":"line","p":[376,102,434,158],"c":"force3","w":1.8,"parte":"n"},{"t":"circle","p":[442,158,7],"c":"force3","parte":"n"},{"t":"poly","pts":[[342,80],[378,80],[378,124],[342,124]],"close":true,"c":"force","w":2.6},{"t":"text","p":[16,206],"s":"linguaggi","c":"force2","size":15,"a":"start","parte":"m"},{"t":"text","p":[208,206],"s":"macchine","c":"force3","size":15,"a":"end","parte":"n"}]}
---
$$\parte{m}{M}\cdot\parte{n}{N}\qquad\longrightarrow\qquad\parte{m}{M}+\parte{n}{N}$$

[m] $M$ : i **linguaggi**, ciascuno con una metà davanti
[n] $N$ : le **macchine**, ciascuna con una metà di dietro
:::

::: legge Errori rilevati da ciascuna fase
| fase | guarda | si accorge di |
|---|---|---|
| lessicale | caratteri | segni estranei, testi lasciati aperti |
| sintattica | pezzi | parentesi, parole fuori posto |
| dei nomi e dei tipi | albero | nomi ignoti, forme che non si incastrano |
| esecuzione | valori | divisioni per zero, posti fuori da una lista |
:::

In fondo resta il caso più comune: un programma che supera tutte le fasi e calcola **un'altra cosa**. Per quello servono le [prove](unit:test-versioni-e-progettazione-1), o una dimostrazione.

::: approfondimento Compilatore FORTRAN
Nei primi anni Cinquanta quasi tutti i programmatori scrivevano istruzioni di macchina, e pochi credevano che un programma potesse scriverne di buone. Grace Hopper costruì nel $1952$ un sistema, A-0, che metteva insieme pezzi già pronti a partire da un elenco simbolico, e per anni dovette ripetere che funzionava. Nel $1957$ il gruppo di John Backus all'IBM consegnò il primo compilatore FORTRAN, costato circa diciotto anni di lavoro di una persona: il codice che produceva reggeva il confronto con quello degli esperti, e il dibattito finì. La lingua di mezzo ha avuto il suo successo più grande con LLVM, nato come progetto universitario intorno al $2000$ da Chris Lattner e Vikram Adve: compilatori per C, Swift, Rust e molti altri linguaggi condividono oggi le stesse metà di dietro.
:::

## Le dimostrazioni {#dimostrazione}

**Quando conviene la lingua di mezzo.** I traduttori diretti sono $MN$, le metà sono $M+N$. La differenza è

$$MN-(M+N)=(M-1)(N-1)-1.$$

Se $M=1$ oppure $N=1$ vale $-1$: con un solo linguaggio la lingua di mezzo è un pezzo in più. Se $M=N=2$ si va in pari. Appena uno dei due arriva a $3$, con l'altro almeno $2$, si guadagna, e il guadagno cresce come il prodotto. $\square$

**La pila delle tabelle trova la dichiarazione giusta.** Mentre si legge il testo, si mette in cima una tabella vuota quando si entra in un blocco, e si toglie quando se ne esce. Mostriamo che in ogni punto la pila contiene, dal basso verso l'alto, le tabelle dei blocchi che contengono quel punto, dal più esterno al più interno. È vero all'inizio, con la sola tabella del programma. Entrare in un blocco ne aggiunge uno, il più interno, in cima. Uscirne toglie proprio lui, perché i blocchi si chiudono nell'ordine inverso a quello in cui si aprono. Cercare un nome dall'alto trova quindi la dichiarazione **più vicina** fra quelle che valgono lì. $\square$

## Esempi svolti {#esempi}

::: esempio Ambito delle variabili
Un programma dichiara `x = 1`, poi una funzione `f` in cui si dichiara `x = 2`, e dentro `f` una funzione `g` che dichiara `y = 5` e stampa `x + y`. Dopo la definizione di `f`, il programma stampa `x`.

**Dentro `g`** la pila ha tre tabelle: in cima $\{y\}$, sotto $\{x,g\}$ di `f`, in fondo $\{x,f\}$ del programma. `y` si trova subito. `x` manca in cima e si trova nella seconda: vale $2$, e `g` stampa $7$.

**Dopo `f`** le due tabelle interne sono state tolte. Resta quella del programma, e `x` vale $1$. Le due `x` hanno in comune soltanto la lettera.
:::

Python mette a disposizione le proprie prime due fasi nel modulo `ast`. Su quell'albero il programma costruisce la terza: percorre gli ambiti con una pila di insiemi e segnala i nomi ignoti prima di eseguire.

```python Un controllore di nomi
import ast
import builtins

def assegnati(corpo):
    nomi = set()
    for riga in corpo:
        if isinstance(riga, ast.FunctionDef):
            nomi.add(riga.name)
        else:
            nomi |= {n.id for n in ast.walk(riga) if isinstance(n, ast.Name) and isinstance(n.ctx, ast.Store)}
    return nomi

def controlla(corpo, pila):
    for riga in corpo:
        if isinstance(riga, ast.FunctionDef):
            suoi = {a.arg for a in riga.args.args} | assegnati(riga.body)
            yield from controlla(riga.body, [*pila, suoi])
            continue
        for n in ast.walk(riga):
            if isinstance(n, ast.Name) and not any(n.id in tabella for tabella in reversed(pila)):
                yield n.lineno, n.id

testo = """
iva = 22
def prezzo(base, quanti):
    sconto = 5 if quanti > 10 else 0
    def lordo():
        return base * quanti * (100 + iva) / 100
    return lordo() - scotno
print(prezzo(10, 3), sconto)
"""
albero = ast.parse(testo)
pila = [set(dir(builtins)), assegnati(albero.body)]
for riga, nome in controlla(albero.body, pila):
    print(f"riga {riga}: nome ignoto, {nome}")
try:
    ast.parse("x = (3 + 4")
except SyntaxError as guasto:
    print("sintassi:", guasto.msg)
>>> uscita
riga 7: nome ignoto, scotno
riga 8: nome ignoto, sconto
sintassi: '(' was never closed
```

Il primo errore è una svista di battitura. Il secondo è più sottile: `sconto` esiste, e vale soltanto dentro la funzione. Nessuno dei due è stato trovato eseguendo. La parentesi mancante, invece, ha fermato la fase precedente, che all'albero non è nemmeno arrivata.

## Gli errori tipici {#errori}

::: errore Posizione segnalata di un errore
Il compilatore dice dove si è **accorto** del guasto. Una parentesi dimenticata alla riga $10$ si scopre quando la riga $11$ comincia con qualcosa di impossibile. Se la riga indicata sembra perfetta, il colpevole di solito sta sopra.
:::

::: errore Ordine di lettura degli errori
Dopo il primo errore il compilatore cerca di riprendersi e va avanti a tentoni. Venti messaggi sono spesso uno solo, il primo, seguito dalle sue conseguenze. Si corregge quello e si riprova.
:::

::: errore Linguaggio compilato e linguaggio interpretato
È una proprietà dei programmi che lo eseguono. Python traduce il testo in istruzioni per una macchina a pila e poi le interpreta; esistono interpreti per C e compilatori per Python.
:::

## Esercizi {#esercizi}

::: esercizio Fase che rileva un errore [base]
Per ciascuna riga di Python di' quale fase se ne accorge, supponendo che `a` valga $3$: (a) `x = a + * 2`; (b) `x = a ? 2`; (c) `x = a / (a - 3)`; (d) `x = (a + 2) / 2`, scritta al posto di `a + 2 / 2`.
>>> soluzione
**(a)** La sintattica: i pezzi sono tutti buoni, la loro fila no. **(b)** La lessicale: `?` non è un segno di Python.
---
**(c)** L'esecuzione: divisione per zero, che dipende dal valore. **(d)** Nessuna. Il programma è corretto e calcola un'altra formula.
:::

::: esercizio Numero di componenti con una lingua intermedia [base]
Una comunità mantiene compilatori per $7$ linguaggi e $6$ macchine. (a) Quanti pezzi con e senza lingua di mezzo? (b) Quanto costa aggiungere un linguaggio nei due casi? (c) Un miglioramento che accorcia il codice si scrive nella lingua di mezzo: quante coppie ne beneficiano?
>>> soluzione
**(a)** $42$ senza, $13$ con. **(b)** Sei traduttori, oppure una metà davanti.
---
**(c)** Tutte e $42$, scrivendolo una volta. È il vantaggio più grande, più ancora del numero di pezzi.
:::

::: esercizio Tabella dei simboli a blocchi [medio]
Un blocco dichiara `a` e `b`; dentro, un secondo blocco dichiara `b` e `c`; dentro il secondo, un terzo dichiara `a`. In ogni blocco si legge `a + b`. Di' per ciascuno a quale dichiarazione portano i due nomi. In quale blocco leggere `c` è un errore?
>>> soluzione
**Primo.** `a` e `b` del primo. **Secondo.** `a` del primo, `b` del secondo.
---
**Terzo.** `a` del terzo, `b` del secondo: la ricerca si ferma alla prima tabella che lo contiene.
---
**`c`** è ignoto nel primo blocco, che non contiene il secondo fra i suoi antenati. Nel terzo si trova risalendo.
:::

::: esercizio Codice a tre indirizzi [medio]
Traduci in codice a tre indirizzi `y = (a + b) * (a - b) / 2`. Quanti nomi di passaggio servono? Riconosci poi l'espressione da cui viene: `t1 = c * c`, `t2 = a - t1`, `t3 = t2 / b`, `z = t3 + a`.
>>> soluzione
**La traduzione.** `t1 = a + b`, `t2 = a - b`, `t3 = t1 * t2`, `y = t3 / 2`. Le operazioni sono quattro e i nomi di passaggio tre: l'ultima scrive direttamente in `y`.
---
**All'indietro.** Si sostituisce dal fondo: `z = (a - c * c) / b + a`.
:::

::: esercizio Conversioni di tipo implicite [avanzato]
In un linguaggio `i` e `j` sono interi, e un'operazione fra un intero e un numero con la virgola converte prima l'intero. (a) Quante conversioni servono in `i + 2.5 * j`? (b) E in `i * 2.5 + j * 2.5`? E in `(i + j) * 2.5`? (c) Un compilatore può sostituire la prima forma con la seconda?
>>> soluzione
**(a)** Il prodotto converte `j`, la somma converte `i`: due. L'albero si percorre dal basso, e ogni nodo ha il tipo più ricco fra i suoi figli.
---
**(b)** Nella prima due conversioni, due prodotti, una somma. Nella seconda la somma è fra interi, poi una conversione e un prodotto.
---
**(c)** In generale no. La somma fra interi può uscire dai [bit disponibili](unit:rappresentazione-dellinformazione-2), e i prodotti con la virgola [arrotondano](unit:rappresentazione-dellinformazione-3) in punti diversi. Le due forme sono uguali per i numeri veri, e possono dare risultati diversi per quelli della macchina.
:::

## Hai capito? {#domande}

::: domanda Limiti dell'analisi sintattica
Perché l'analisi sintattica accetta `costo = pezi * 3`?
(x) Perché per lei contano le specie dei pezzi: nome, segno, numero. | Quale nome sia, lo guarda la fase seguente.
( ) Perché il nome è sbagliato in modo leggero. | La gravità è indifferente.
( ) Perché corregge da sola le parole simili. | Alcuni compilatori suggeriscono un nome vicino, più tardi e senza correggere.
:::

::: domanda Aggiunta di una macchina di arrivo
Con una lingua di mezzo e $5$ linguaggi, arriva una macchina nuova. Che cosa si scrive?
(x) Una metà di dietro. | I cinque linguaggi arrivano già alla lingua di mezzo.
( ) Una nuova lingua di mezzo. | Il suo pregio è restare la stessa.
( ) Cinque compilatori. | Servirebbero senza la lingua di mezzo.
:::

::: domanda Compilazione e correttezza
Un programma supera tutte le fasi. Che cosa si sa?
( ) Che dà il risultato voluto. | Il compilatore ignora che cosa si voleva.
( ) Che non si fermerà mai per un errore. | Restano i guasti che dipendono dai valori.
(x) Che è scritto secondo le regole e i nomi hanno un significato. | È una garanzia sulla forma.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un compilatore lavora per fasi: caratteri, pezzi, albero, nomi e tipi, lingua di mezzo, macchina.
- Ogni fase scopre gli errori visibili dal suo punto di vista.
- I nomi si cercano in una pila di tabelle, dalla più interna alla più esterna.
- Una lingua di mezzo trasforma $M\cdot N$ traduttori in $M+N$ metà.
:::

**Prima di questa lezione**: [Analizzatori per grammatiche LL(1)](unit:grammatiche-e-analizzatori-3), [Sistemi di tipi](unit:lambda-calcolo-tipi-e-correttezza-3).

**Dopo questa lezione**: [Generazione del codice](unit:compilatori-2).

**Per approfondire**: A. V. Aho, M. S. Lam, R. Sethi, J. D. Ullman, *Compilers: Principles, Techniques, and Tools*, 2007; C. Lattner, V. Adve, *LLVM*, 2004.
