---
unit: automi-4
titolo: Automi per la ricerca nei testi
sottotitolo: Cercare, dividere in pezzi, convalidare, controllare un protocollo
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ricerca di una sequenza in un genoma
Il genoma umano è una parola di circa tre miliardi di lettere, scelte fra $A$, $C$, $G$, $T$. Si vuole trovare ogni punto in cui compare una certa sequenza di dieci lettere. È possibile farlo leggendo ogni lettera **una volta sola**, senza mai tornare indietro?
:::

Il metodo più immediato prova ogni posizione di partenza e confronta le dieci lettere. Quando il confronto fallisce alla settima, si torna indietro di sei e si ricomincia dalla posizione successiva. Funziona, ma rilegge le stesse lettere molte volte, e diventa scomodo se il testo arriva da una rete o da uno strumento che produce dati in continuazione.

Tornare indietro serve a recuperare un'informazione che si è già avuta sotto gli occhi. Se quell'informazione entra nello stato di un automa, la seconda lettura diventa superflua. La stessa osservazione regge i programmi che leggono il codice sorgente, i controlli sui moduli che compiliamo, i dispositivi che reagiscono a una sequenza di eventi.

## L'idea in parole {#idea}

::: idea Ricordare quanto ne abbiamo già
Mentre si cerca una sequenza in un testo, lo stato dice **quanto è lungo il pezzo iniziale della sequenza che coincide con le ultime lettere lette**. Con una lettera giusta il pezzo si allunga. Con una sbagliata si accorcia quanto basta, conservando ciò che resta valido.
:::

Il punto delicato è l'accorciamento. Supponiamo di cercare $abab$ e di aver appena letto $abab$: trovata. Se arriva una $a$, le ultime tre lettere sono $aba$, che è di nuovo un pezzo iniziale della sequenza. Lo stato giusto è tre. Ripartire da zero farebbe perdere la ricorrenza successiva.

Una serratura elettronica senza tasto di conferma lavora così. Il codice è $1213$. Chi digita $1,2,1,2,1,3$ ha inserito il codice nelle ultime quattro cifre, e la porta deve aprirsi, anche se il quarto tasto era sbagliato rispetto al primo tentativo.

L'analogia ha due limiti.

- Una serratura vera di solito si azzera dopo una pausa. L'automa ignora il tempo: conta soltanto l'ordine dei simboli.
- La serratura si ferma quando la porta si apre. L'automa di ricerca prosegue, perché vuole trovare tutte le ricorrenze.

## L'esperimento guidato {#esperimento}

L'automa del laboratorio cerca $aba$. I suoi stati $q_0$, $q_1$, $q_2$, $q_3$ indicano quante lettere della sequenza coincidono con le ultime lette. A ogni passaggio per $q_3$ una ricorrenza è stata trovata.

::: previsione Occorrenze sovrapposte
Il testo è $ababa$. Quante volte l'automa si troverà in $q_3$ durante la lettura?
( ) Mai.
( ) Una volta.
(x) Due volte.
( ) Tre volte.
>>> esito
Due volte: dopo la terza lettera e dopo la quinta. Le due ricorrenze condividono la $a$ centrale. Da $q_3$, leggendo $b$, si passa in $q_2$, perché le ultime due lettere sono $ab$ e l'inizio della sequenza è già pronto.
:::

::: laboratorio automi
{"automa":{"alfabeto":"ab","finali":["q3"],"delta":{"q0":{"a":"q1","b":"q0"},"q1":{"a":"q1","b":"q2"},"q2":{"a":"q3","b":"q0"},"q3":{"a":"q1","b":"q2"}}},"parola":"ababa"}
---
Segui lo stato lettera per lettera. Prova poi $aabaaba$ e trova le due ricorrenze. Osserva la freccia da $q_1$ con $a$: perché resta in $q_1$?
:::

Il secondo laboratorio convalida un numero decimale. Il simbolo $9$ rappresenta qualunque cifra. Le frecce mancanti indicano errori: la lettura si interrompe e la parola è rifiutata.

::: laboratorio automi
{"automa":{"alfabeto":"9.-","finali":["n","d"],"delta":{"i":{"-":"s","9":"n"},"s":{"9":"n"},"n":{"9":"n",".":"p"},"p":{"9":"d"},"d":{"9":"d"}}},"parola":"-99.9"}
---
Gli stati sono: inizio ($i$), segno ($s$), numero intero ($n$), punto ($p$), decimali ($d$). Prova $99$, poi $9.$ e $-$, e spiega quali stati sono finali.
:::

## Il formalismo {#formalismo}

Sia $p=p_1p_2\cdots p_m$ la sequenza cercata. Un pezzo iniziale di $p$ si chiama **prefisso**, un pezzo finale di un testo si chiama **suffisso**. Per un testo $t$ indichiamo con $\sigma(t)$ la lunghezza del più lungo prefisso di $p$ che è anche suffisso di $t$.

::: lettura La transizione dell'automa di ricerca
{"w":440,"h":170,"items":[{"t":"text","p":[82,42],"s":"testo","size":14,"c":"muted","a":"end"},{"t":"rect","vuoto":true,"p":[98,20,36,32],"r":6,"c":"body"},{"t":"text","p":[116.0,42],"s":"b","size":18,"c":"ax"},{"t":"rect","vuoto":true,"p":[138,20,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[156.0,42],"s":"a","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[178,20,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[196.0,42],"s":"b","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[218,20,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[236.0,42],"s":"a","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[258,20,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[276.0,42],"s":"b","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[298,20,36,32],"r":6,"c":"accent","parte":"n"},{"t":"text","p":[316.0,42],"s":"a","size":18,"c":"accent","parte":"n"},{"t":"text","p":[82,92],"s":"prima","size":14,"c":"muted","a":"end"},{"t":"rect","vuoto":true,"p":[138,70,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[156.0,92],"s":"a","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[178,70,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[196.0,92],"s":"b","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[218,70,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[236.0,92],"s":"a","size":18,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[258,70,36,32],"r":6,"c":"force","parte":"v"},{"t":"text","p":[276.0,92],"s":"b","size":18,"c":"force","parte":"v"},{"t":"text","p":[82,142],"s":"dopo","size":14,"c":"muted","a":"end"},{"t":"rect","vuoto":true,"p":[218,120,36,32],"r":6,"c":"force2","parte":"b"},{"t":"text","p":[236.0,142],"s":"a","size":18,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[258,120,36,32],"r":6,"c":"force2","parte":"b"},{"t":"text","p":[276.0,142],"s":"b","size":18,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[298,120,36,32],"r":6,"c":"force2","parte":"b"},{"t":"text","p":[316.0,142],"s":"a","size":18,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[338,120,36,32],"r":6,"c":"body"},{"t":"text","p":[356.0,142],"s":"b","size":18,"c":"ax"}]}
---
$$\parte{b}{\delta(k,c)}=\sigma(\parte{v}{p_1\cdots p_k}\;\parte{n}{c})$$

Nella figura si cerca $abab$. Lo stato era $4$, arriva una $a$, il nuovo stato è $3$.
[v] $p_1\cdots p_k$ : le lettere della sequenza già riconosciute
[n] $c$ : la nuova lettera del testo
[b] $\delta(k,c)$ : quante lettere della sequenza coincidono ora con la fine del testo
:::

L'automa ha $m+1$ stati, da $0$ a $m$, e lo stato $m$ segnala una ricorrenza. La tabella si calcola una volta, prima di cominciare. Poi ogni lettera del testo costa una sola consultazione.

Il secondo uso importante è l'**analisi lessicale**, il primo passo di ogni compilatore. Il testo `x1=3.14+27` va diviso in pezzi: un nome, un simbolo, un numero, un simbolo, un numero. Ogni categoria è descritta da un'espressione regolare.

| Categoria | Espressione | Esempi |
|---|---|---|
| nome | `[a-z][a-z0-9]*` | `x`, `x1`, `totale` |
| numero | `[0-9]+(\.[0-9]+)?` | `27`, `3.14` |
| simbolo | `[=+*()-]` | `=`, `+` |

::: metodo Regola della corrispondenza più lunga
1. Dalla posizione corrente si legge finché l'automa può proseguire.
2. Si ricorda l'ultima posizione in cui lo stato era finale.
3. Il pezzo termina lì, anche se la lettura era andata oltre.
4. Si riparte dalla posizione successiva, dallo stato iniziale.
:::

Grazie a questa regola `27` è un numero solo, e `x1` è un nome solo.

## La dimostrazione {#dimostrazione}

::: legge Correttezza dell’automa di ricerca
Dopo aver letto un testo $t$, l'automa si trova nello stato $\sigma(t)$. In particolare è nello stato $m$ se e solo se $t$ termina con la sequenza cercata.
:::

**Dimostrazione.** Per induzione sulla lunghezza del testo. Per il testo vuoto lo stato è $0$ e $\sigma(\varepsilon)=0$.

Supponiamo che dopo $t$ lo stato sia $k=\sigma(t)$ e che arrivi la lettera $c$. L'automa passa in $\sigma(p_1\cdots p_kc)$. Dobbiamo mostrare che questo numero è uguale a $\sigma(tc)$.

*Un verso.* Le lettere $p_1\cdots p_k$ sono un suffisso di $t$, quindi $p_1\cdots p_kc$ è un suffisso di $tc$. Ogni prefisso di $p$ che chiude la prima parola chiude anche la seconda: $\sigma(p_1\cdots p_kc)\le\sigma(tc)$.

*L'altro verso.* Sia $j=\sigma(tc)$. Se $j=0$ la disuguaglianza è immediata. Se $j\ge 1$, togliendo l'ultima lettera si vede che $p_1\cdots p_{j-1}$ è un suffisso di $t$, quindi $j-1\le k$. Il prefisso $p_1\cdots p_j$ ha allora al massimo $k+1$ lettere, e sta tutto dentro le ultime $k+1$ lettere di $tc$, che sono $p_1\cdots p_kc$. Dunque $\sigma(tc)\le\sigma(p_1\cdots p_kc)$. $\square$

La dimostrazione chiarisce perché tornare indietro sia superfluo. Tutto ciò che il testo passato può dare alla ricerca futura è contenuto nel numero $k$.

## Esempi svolti {#esempi}

::: esempio Automa di ricerca per $abab$
Costruire l'automa di ricerca per $abab$ sull'alfabeto $\{a,b\}$.

**Le lettere giuste.** $0\to 1$ con $a$; $1\to 2$ con $b$; $2\to 3$ con $a$; $3\to 4$ con $b$.

**Le lettere sbagliate.**
- Da $0$ con $b$: nessun prefisso, si resta in $0$.
- Da $1$ con $a$: le ultime lettere sono $aa$, e resta buona la seconda: $1$.
- Da $2$ con $b$: $abb$, nessun prefisso: $0$.
- Da $3$ con $a$: $abaa$, resta buona l'ultima lettera: $1$.

**Dopo una ricorrenza.** Da $4$ con $a$: $ababa$ termina con $aba$: $3$. Da $4$ con $b$: $ababb$, nessun prefisso: $0$.

**La lettura.** Su $abababab$ gli stati sono $0,1,2,3,4,3,4,3,4$: tre ricorrenze.
:::

::: esempio Costruzione dell'automa in Python
La definizione di $\sigma$ si traduce alla lettera.

```python Costruire l'automa e cercare
def tabella(p, alfabeto):
    righe = []
    for k in range(len(p) + 1):
        riga = {}
        for c in alfabeto:
            letto = p[:k] + c
            riga[c] = max(m for m in range(len(p) + 1) if letto.endswith(p[:m]))
        righe.append(riga)
    return righe

def cerca(p, testo):
    righe, stato, trovate = tabella(p, set(testo)), 0, []
    for i, c in enumerate(testo):
        stato = righe[stato][c]
        if stato == len(p):
            trovate.append(i - len(p) + 1)
    return trovate

print(cerca("abab", "abababab"))
print(cerca("GATTACA", "CAGATTAGATTACAGATTACAT"))
>>> uscita
[0, 2, 4]
[7, 14]
```

**Un dettaglio.** Nel secondo testo la prima $GATTA$ è seguita da $G$: la ricerca fallisce al sesto carattere, e l'automa riparte dallo stato $1$, perché quella $G$ può essere l'inizio della sequenza.
:::

::: esempio Analizzatore lessicale in C++
Un analizzatore lessicale in C++, con l'automa scritto come funzione e la regola del pezzo più lungo.

```cpp Un analizzatore lessicale
#include <cctype>
#include <iostream>
#include <string>
using namespace std;

enum Stato { INIZIO, NOME, INTERO, PUNTO, DECIMALE, FERMO };

Stato passo(Stato s, unsigned char c) {
    bool cifra = isdigit(c), lettera = isalpha(c);
    switch (s) {
        case INIZIO: return lettera ? NOME : cifra ? INTERO : FERMO;
        case NOME: return lettera || cifra ? NOME : FERMO;
        case INTERO: return cifra ? INTERO : c == '.' ? PUNTO : FERMO;
        case PUNTO:
        case DECIMALE: return cifra ? DECIMALE : FERMO;
        default: return FERMO;
    }
}

int main() {
    string testo = "x1=3.14+27";
    for (size_t i = 0; i < testo.size();) {
        Stato s = INIZIO, buono = INIZIO;
        size_t j = i, fine = i + 1;
        while (j < testo.size() && (s = passo(s, testo[j])) != FERMO) {
            ++j;
            if (s != PUNTO) { buono = s; fine = j; }
        }
        cout << (buono == NOME ? "nome" : buono == INIZIO ? "simbolo" : "numero")
             << " " << testo.substr(i, fine - i) << endl;
        i = fine;
    }
}
>>> uscita
nome x1
simbolo =
numero 3.14
simbolo +
numero 27
```

**Lo stato PUNTO.** È un passaggio intermedio: `3.` da solo resta incompleto, quindi lo stato è escluso da quelli finali. Se dopo il punto mancano le cifre, il pezzo termina prima del punto.
:::

## Gli errori tipici {#errori}

::: errore Parentesi bilanciate con espressioni regolari
Controllare che le parentesi si chiudano nell'ordine giusto, a qualunque profondità, esce dalla portata degli automi finiti: è il linguaggio $a^nb^n$ in un'altra veste. Lo stesso vale per le pagine web, in cui gli elementi stanno uno dentro l'altro. Per le strutture annidate serve una pila, come quella delle chiamate ricorsive.
:::

::: errore Significato del punto in un'espressione
Nelle espressioni dei programmi il punto indica un carattere qualunque. L'espressione `3.14` accetta anche `3514`. Per indicare il punto vero si scrive `3\.14`.
:::

::: errore Espressioni con tempo esponenziale
Molti linguaggi, fra cui Python, Java e JavaScript, provano le strade una alla volta anziché tutte insieme. Con `(a+)+b` e un testo di trenta $a$ senza $b$, i modi di dividere le $a$ in gruppi sono $2^{29}$, oltre mezzo miliardo, e il programma li prova prima di arrendersi. Un testo preparato apposta può bloccare un servizio. L'espressione `a+b` descrive le stesse parole, e l'automa corrispondente legge ogni lettera una volta sola.
:::

## Esercizi {#esercizi}

::: esercizio Riconoscimento di numeri decimali [base]
Con l'automa dei numeri decimali del secondo laboratorio stabilisci quali parole sono accettate: `-9.9`, `9.`, `.9`, `--9`. Indica dove si ferma la lettura.
>>> soluzione
**`-9.9`.** Inizio, segno, intero, punto, decimali: accettata.
---
**`9.`** Inizio, intero, punto. Il punto è uno stato di passaggio, escluso da quelli finali. La parola è rifiutata.
---
**`.9`** Dall'inizio manca la freccia per il punto: la lettura si ferma al primo simbolo, parola rifiutata.
---
**`--9`.** Dallo stato del segno manca una freccia per un secondo segno: rifiutata al secondo simbolo.
:::

::: esercizio Automa di ricerca per $aab$ [base]
Scrivi la tabella dell'automa di ricerca per $aab$ e la sequenza degli stati sul testo $aaab$.
>>> soluzione
**Da $0$.** Con $a$ si va in $1$, con $b$ in $0$.
---
**Da $1$.** Con $a$ si va in $2$, con $b$ in $0$.
---
**Da $2$.** Con $b$ si va in $3$. Con $a$ le ultime lettere sono $aaa$: le ultime due formano ancora $aa$, e si resta in $2$.
---
**Da $3$.** Con $a$ si va in $1$, con $b$ in $0$.
---
**La lettura.** $0,1,2,2,3$: la sequenza è trovata alla fine. Chi ripartisse da zero alla terza $a$ la perderebbe.
:::

::: esercizio Automa di un semaforo a chiamata [medio]
Un semaforo resta verde per le auto finché un pedone preme il pulsante. Allora diventa giallo, dopo un intervallo rosso, dopo un altro intervallo di nuovo verde. Gli eventi sono $t$, fine di un intervallo, e $p$, pulsante. Scrivi la tabella. Che cosa succede a chi preme durante il rosso? Come si rimedia?
>>> soluzione
**La tabella.** Verde: con $t$ resta verde, con $p$ diventa giallo. Giallo: con $t$ diventa rosso, con $p$ resta giallo. Rosso: con $t$ diventa verde, con $p$ resta rosso.
---
**Una prova.** Dal verde, con $ttppt$: verde, verde, giallo, giallo, rosso.
---
**Il difetto.** Chi preme durante il rosso lascia lo stato com'è: la richiesta è dimenticata, e tornato il verde bisogna premere di nuovo.
---
**Il rimedio.** Si aggiungono due stati che ricordano la prenotazione. «Rosso prenotato» si raggiunge dal rosso con $p$; con $t$ passa in «verde prenotato», che al successivo $t$ diventa giallo. In tutto cinque stati. Ricordare di più costa stati.
:::

::: esercizio Espressione regolare per gli orari [medio]
Scrivi un'espressione regolare per gli orari da `00:00` a `23:59`. Verifica il risultato contando le parole che descrive.
>>> soluzione
**Le ore.** Da $00$ a $19$: la prima cifra è $0$ o $1$, la seconda qualunque. Da $20$ a $23$: la prima è $2$, la seconda fra $0$ e $3$.
---
**L'espressione.** `([01][0-9]|2[0-3]):[0-5][0-9]`
---
**Il conteggio.** Le ore sono $2\cdot 10+4=24$, i minuti $6\cdot 10=60$. Le parole sono $24\cdot 60=1440$, quanti i minuti di un giorno.
---
**Un errore frequente.** `[0-2][0-9]` per le ore accetta anche $24$ e $29$: le parole sarebbero $1800$.
:::

::: esercizio Occorrenze attese in un testo casuale [avanzato]
In un testo di $3\cdot 10^9$ lettere scelte a caso fra quattro, ugualmente probabili e indipendenti, quante volte ci si aspetta di trovare una sequenza di dieci lettere? Quanto deve essere lunga una sequenza perché il numero atteso sia minore di uno?
>>> soluzione
**Una posizione.** La probabilità che dieci lettere coincidano tutte è $(1/4)^{10}=1/1\,048\,576$.
---
**Il numero atteso.** Le posizioni di partenza sono circa $3\cdot 10^9$. Il valore atteso è $3\cdot 10^9/1\,048\,576\approx 2861$.
---
**La condizione.** Serve $4^m>3\cdot 10^9$. Poiché $4^{15}\approx 1{,}07\cdot 10^9$ e $4^{16}\approx 4{,}29\cdot 10^9$, la lunghezza minima è $16$.
---
**La cautela.** Un genoma vero contiene lunghe ripetizioni e lettere con frequenze diverse. Il modello casuale dà un ordine di grandezza e aiuta a capire perché le sequenze usate per individuare un punto preciso hanno di solito una ventina di lettere.
:::

## Hai capito? {#domande}

::: domanda Occorrenze sovrapposte di $aaa$
L'automa che cerca $aaa$ legge $aaaaa$. Quante volte segnala una ricorrenza?
( ) Una volta. | Dopo la prima ricorrenza le ultime tre lettere sono ancora $aaa$ a ogni passo.
(x) Tre volte. | Dopo la terza, la quarta e la quinta lettera. Dallo stato finale, con $a$, si resta nello stato finale.
( ) Cinque volte. | Le prime due lettere sono insufficienti a completare la sequenza.
:::

::: domanda Controlli adatti a un automa finito
Quale controllo può svolgere un automa finito?
( ) Verificare che le parentesi di una formula siano bilanciate, a qualunque profondità. | La profondità è illimitata, e va ricordata per intero.
(x) Verificare che una targa sia formata da due lettere, tre cifre e due lettere. | La forma è fissa e breve: bastano otto stati e un pozzo.
( ) Verificare che la stessa parola sia scritta due volte di seguito. | Bisogna ricordare tutta la prima parola, che può essere lunga quanto si vuole.
:::

::: domanda Uso della corrispondenza più lunga
L'analizzatore dell'esempio legge `12.5.3`. Come lo divide?
( ) `12`, `.`, `5`, `.`, `3` | La regola sceglie il pezzo più lungo: dopo `12` la lettura può proseguire con il punto e una cifra.
(x) `12.5`, `.`, `3` | Un numero contiene al massimo un punto. Al secondo la lettura si ferma, e il pezzo riconosciuto è `12.5`.
( ) `12.5.3` | Dai decimali manca una freccia per il punto, quindi il numero termina prima.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un automa trova tutte le ricorrenze di una sequenza leggendo ogni lettera del testo una volta sola.
- Lo stato è la lunghezza del più lungo prefisso della sequenza che chiude il testo letto; una lettera sbagliata lo accorcia quanto basta.
- I compilatori dividono il testo in pezzi con automi e con la regola del pezzo più lungo.
- Convalidare date, targhe e numeri è un lavoro da automa. Le strutture annidate richiedono una pila.
- Lo stesso linguaggio si può descrivere con espressioni di costo molto diverso: conviene evitare ripetizioni dentro ripetizioni.
:::

**Prima di questa lezione**: [Espressioni regolari e limiti degli automi](unit:automi-3).

**Altrove nell'ammasso**: gli alberi delle espressioni, che cominciano dove finisce l'analisi lessicale, sono in [Strutture e linguaggi ricorsivi](unit:ricorsione-4).

**Per provare il codice**: [Ars Programmandi](https://marzione00.github.io/Ars_Programmandi/lab.html?linguaggio=python).

**Per approfondire**: D. Knuth, J. Morris e V. Pratt, *Fast Pattern Matching in Strings* (1977); A. Aho, M. Lam, R. Sethi e J. Ullman, *Compilatori: principi, tecniche e strumenti*, il capitolo sull'analisi lessicale.
