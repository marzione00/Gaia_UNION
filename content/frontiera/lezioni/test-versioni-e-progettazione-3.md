---
unit: test-versioni-e-progettazione-3
titolo: La storia di un progetto
sottotitolo: Fotografie legate una all'altra, due strade che si riuniscono, e un nome che cambia se cambia un solo carattere
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema relazione_finale_v3_ULTIMA_davvero
Due persone scrivono la stessa relazione. Il lunedì partono dallo stesso file. Il giovedì una ha corretto il secondo paragrafo, l'altra il quinto, e ciascuna ha la **sua** versione finale. Confrontandole riga per riga si vedono due differenze, e per ognuna la stessa domanda: chi delle due ha cambiato, e chi è rimasto indietro? Con i soli due file finali è impossibile rispondere. Che cosa manca?
:::

## L'idea in parole {#idea}

::: idea L'album con le date sul retro
Un album di famiglia tiene una fotografia per ogni momento importante, e sul retro di ciascuna c'è scritto **quale veniva prima**. Due cugini partono dalla stessa foto e continuano due album separati. Quando si ritrovano, girano le pagine all'indietro finché arrivano alla foto che hanno in comune: da lì si vede che cosa è successo a ciascuno. La foto comune è ciò che mancava alle due versioni della relazione.
:::

L'analogia ha due limiti.

- Una foto occupa sempre lo stesso spazio. Due versioni di un progetto sono quasi uguali, e ciò che hanno in comune si conserva una volta sola, come negli [alberi immutabili](unit:oggetti-e-funzioni-4).
- Il retro di una foto si può riscrivere di nascosto. Qui il nome di ogni versione dipende da tutto ciò che contiene, passato compreso: ritoccare una pagina vecchia cambia il nome di tutte le seguenti.

## L'esperimento guidato {#esperimento}

::: previsione Tre file, una riga
Nella versione comune la riga dice `forno 220`. In quella di Ada dice `forno 220`, in quella di Alan `forno 240`. Un programma deve unire le due. Che cosa scrive?
( ) `forno 220`, che compare due volte su tre.
(x) `forno 240`, perché Alan l'ha cambiata e Ada l'ha lasciata com'era.
( ) Chiede a qualcuno di scegliere.
( ) `forno 230`, la media.
>>> esito
Restare uguali all'antenato vuol dire **non aver detto niente**. Alan ha fatto un cambiamento, e nessuno lo contraddice. Se anche Ada avesse cambiato la riga, in un altro modo, il programma si sarebbe fermato a chiedere.
:::

::: laboratorio cantiere
{"vista":"unione","scelte":[{"nome":"una ricetta","base":["farina 300","acqua 200","sale 5","lievito 3","forno 220"],"a":["farina 300","acqua 210","sale 5","lievito 3","forno 220"],"b":["farina 300","acqua 200","sale 5","lievito 3","forno 240","riposo 30"]},{"nome":"la stessa riga","base":["farina 300","acqua 200","lievito 3","sale 5"],"a":["farina 300","acqua 210","lievito 3","sale 5"],"b":["farina 300","acqua 190","lievito 3","sale 6"]},{"nome":"senza conflitti, e rotto","base":["def area(r):","    return 3.14 * r * r","","print(area(2))","print(\"ok\")"],"a":["def area_cerchio(r):","    return 3.14 * r * r","","print(area_cerchio(2))","print(\"ok\")"],"b":["def area(r):","    return 3.14 * r * r","","print(area(2))","print(\"ok\")","print(area(5))"]}]}
---
I tre riquadri si possono riscrivere. Nel secondo esempio scegli quale riga tenere. Il terzo si unisce senza una domanda: leggi il risultato e di' che cosa succede eseguendolo.
:::

## Il formalismo {#formalismo}

::: definizione Versioni e storia
Una **versione** contiene lo stato completo del progetto, i nomi delle versioni da cui nasce, dette **genitori**, l'autore e una frase che dice perché. La **storia** è il [grafo](unit:grafi-e-alberi-1) delle versioni con una freccia da ciascuna ai genitori. Un **ramo** è un nome mobile che indica l'ultima versione di una strada.
:::

Le frecce vanno verso il passato, e una versione può indicare soltanto versioni già esistenti: il grafo è senza giri. Con un genitore la storia prosegue, con due si riunisce.

::: lettura Riunire due strade
{"w":430,"h":176,"items":[{"t":"arrow","p":[99.0,92.0,61.0,92.0],"c":"muted","w":2.2},{"t":"arrow","p":[186.1,51.1,137.9,80.9],"c":"force2","w":2.2,"parte":"a"},{"t":"arrow","p":[267.0,40.0,225.0,40.0],"c":"force2","w":2.2,"parte":"a"},{"t":"arrow","p":[226.6,136.0,139.4,100.0],"c":"force4","w":2.2,"parte":"b"},{"t":"arrow","p":[365.5,82.0,306.5,50.0],"c":"force3","w":2.2,"parte":"u"},{"t":"arrow","p":[364.3,99.4,265.7,136.6],"c":"force3","w":2.2,"parte":"u"},{"t":"circle","p":[40,92,18],"c":"ax","w":2,"vuoto":true,"fill":"none"},{"t":"text","p":[40,97.95],"s":"A","c":"ax","size":17},{"t":"circle","p":[120,92,18],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"o"},{"t":"text","p":[120,97.95],"s":"B","c":"force","size":17,"parte":"o"},{"t":"circle","p":[204,40,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[204,45.95],"s":"C","c":"force2","size":17,"parte":"a"},{"t":"circle","p":[288,40,18],"c":"force2","w":2,"vuoto":true,"fill":"none","parte":"a"},{"t":"text","p":[288,45.95],"s":"D","c":"force2","size":17,"parte":"a"},{"t":"circle","p":[246,144,18],"c":"force4","w":2,"vuoto":true,"fill":"none","parte":"b"},{"t":"text","p":[246,149.95],"s":"E","c":"force4","size":17,"parte":"b"},{"t":"circle","p":[384,92,18],"c":"force3","w":2,"vuoto":true,"fill":"none","parte":"u"},{"t":"text","p":[384,97.95],"s":"U","c":"force3","size":17,"parte":"u"},{"t":"text","p":[120,132],"s":"base","c":"force","size":15,"parte":"o"},{"t":"text","p":[384,132],"s":"unione","c":"force3","size":15,"parte":"u"}]}
---
$$\parte{u}{U}=\text{unione}\big(\parte{o}{B};\;\parte{a}{D},\,\parte{b}{E}\big)$$

[o] $B$ : l'**antenato comune** più recente, da cui sono partiti tutti e due
[a] $D$ : la prima strada, vista come cambiamento **da $B$ a $D$**
[b] $E$ : la seconda, da $B$ a $E$
[u] $U$ : la versione **unita**, con due genitori
:::

::: legge Unione a tre
Per ogni tratto di testo, con $o$ nell'antenato, $a$ e $b$ nelle due versioni:

- se $a=o$ si prende $b$; se $b=o$ si prende $a$;
- se $a=b$ si prende quello;
- altrimenti c'è un **conflitto**, e decide una persona.
:::

Per sapere quali tratti si corrispondono si cerca la più lunga fila di righe comuni, nell'ordine: è il problema delle [due parole da allineare](unit:progettazione-di-algoritmi-2).

**Un nome fatto di contenuto.** Il nome di una versione è un'[impronta](unit:strutture-dati-2) di tutto ciò che contiene: file, autore, frase, **e i nomi dei genitori**. Quello dei genitori dipende dai nonni, e così via. Un nome di quaranta caratteri riassume tutta la storia fino a quel punto.

::: approfondimento Due settimane di aprile
Nell'aprile del $2005$ gli sviluppatori del nucleo di Linux persero il permesso di usare gratis il programma con cui tenevano la storia. Linus Torvalds ne scrisse uno in pochi giorni, e in un paio di mesi quel programma, Git, governava una nuova versione di Linux. L'idea dei nomi fatti di impronte veniva da più lontano: Ralph Merkle l'aveva descritta nel $1979$ per firmare molti messaggi con una firma sola. Nel $2017$ un gruppo di Amsterdam e di Google costruì due documenti diversi con la stessa impronta SHA-$1$, quella usata da Git, spendendo un calcolo enorme. Per errore, una coincidenza resta incredibilmente improbabile; per malizia era diventata possibile, e il passaggio a un'impronta più lunga è in corso.
:::

## Le dimostrazioni {#dimostrazione}

**Stesso nome, stessa storia.** Supponi che due copie del progetto abbiano una versione con lo stesso nome $h$, e che nessuno abbia trovato due contenuti diversi con la stessa impronta. Allora le due versioni hanno lo stesso contenuto, compresi i nomi dei genitori. Ma allora anche i genitori hanno gli stessi nomi, quindi lo stesso contenuto, e si prosegue all'indietro. La storia è finita e senza giri, quindi si arriva alla prima versione: le due storie coincidono per intero. Per sapere se un amico ha esattamente il tuo passato basta confrontare quaranta caratteri. $\square$

**L'ordine è indifferente.** La regola dell'unione è scritta in modo simmetrico in $a$ e $b$: scambiarli scambia le prime due righe e lascia le altre. Unire Ada ad Alan o Alan ad Ada dà lo stesso testo e gli stessi conflitti. $\square$

**Che cosa non promette.** Un'unione senza conflitti dice che i cambiamenti stanno in **posti** diversi. Nel terzo esempio del laboratorio uno ha cambiato il nome di una funzione e l'altro ha aggiunto una riga che la chiama con il nome vecchio: il testo si unisce, il programma si rompe. Per questo dopo ogni unione si ripetono le prove. $\square$

## Esempi svolti {#esempi}

::: esempio Trovare l'antenato
La storia è: $B$ nasce da $A$; $C$ da $B$; $D$ da $C$; $E$ da $B$; $F$ da $E$. Si vogliono unire $D$ e $F$.

**Gli antenati.** Di $D$: $D,C,B,A$. Di $F$: $F,E,B,A$. In comune: $B$ e $A$.

**Il più recente.** $A$ è antenato di $B$, quindi $B$ contiene tutto ciò che $A$ sapeva: si prende $B$. Con $A$ come base, tutto ciò che è cambiato fra $A$ e $B$ sembrerebbe cambiato due volte allo stesso modo, e una correzione fatta in $C$ su quei tratti diventerebbe un conflitto finto.

**Dopo l'unione** $U$ ha genitori $D$ e $F$. Se poi si continua da $F$ con $G$ e si vuole unire di nuovo, l'antenato comune di $U$ e $G$ è $F$: ciò che è già stato unito è fuori dal conto.
:::

Il programma tiene una storia in un dizionario, con nomi fatti di impronte, trova l'antenato comune e mostra che cosa succede a chi ritocca il passato.

```python Una storia in quaranta righe
from hashlib import sha1

archivio = {}

def salva(testo, perche, *genitori):
    contenuto = (testo, perche, genitori)
    nome = sha1(repr(contenuto).encode()).hexdigest()
    archivio[nome] = contenuto
    return nome

def antenati(nome):
    visti, fila = set(), [nome]
    while fila:
        v = fila.pop()
        if v not in visti:
            visti.add(v)
            fila += archivio[v][2]
    return visti

def basi(a, b):
    comuni = antenati(a) & antenati(b)
    return [v for v in comuni if not any(v != w and v in antenati(w) for w in comuni)]

def integra(nome):
    return all(sha1(repr(archivio[v]).encode()).hexdigest() == v for v in antenati(nome))

a = salva("farina 300", "inizio")
b = salva("farina 300, acqua 200", "aggiunge l'acqua", a)
c = salva("farina 300, acqua 210", "più morbido", b)
e = salva("farina 320, acqua 200", "più grande", b)
u = salva("farina 320, acqua 210", "unione", c, e)
print([archivio[v][1] for v in basi(c, e)], len(antenati(u)))
print("intatta:", integra(u))
archivio[a] = ("farina 900", "inizio", ())
print("dopo un ritocco:", integra(u))
a2 = salva("farina 900", "inizio")
b2 = salva(archivio[b][0], archivio[b][1], a2)
print("stesso testo, stesso nome?", b2 == b)
>>> uscita
["aggiunge l'acqua"] 5
intatta: True
dopo un ritocco: False
stesso testo, stesso nome? False
```

Ritoccare la prima versione lascia il suo vecchio nome a un contenuto che non corrisponde più, e il controllo se ne accorge. Chi volesse farlo per bene dovrebbe rifare i nomi di tutte le versioni seguenti, e ogni altra copia del progetto mostrerebbe la differenza.

## Gli errori tipici {#errori}

::: errore Versioni enormi, con la frase «modifiche varie»
Una versione è un'unità che si legge, si [prova](unit:test-versioni-e-progettazione-2) e si annulla da sola. Se contiene tre lavori diversi, annullarne uno porta via gli altri. La frase dice il **perché**: che cosa è cambiato si vede già.
:::

::: errore Cancellare una parola d'ordine nella versione successiva
Il passato resta, ed è il suo mestiere: la parola d'ordine si legge in tutte le versioni di prima, e in ogni copia. Va considerata pubblica e cambiata subito.
:::

::: errore Risolvere un conflitto scegliendo sempre la propria versione
Un conflitto dice che due persone hanno pensato alla stessa riga. Spesso la risposta giusta è una terza riga, che tiene conto di tutte e due le ragioni, e si trova parlandosi.
:::

## Esercizi {#esercizi}

::: esercizio Applicare la regola [base]
Per cinque righe sono dati antenato, prima e seconda versione. Di' il risultato: (a) $x,x,y$; (b) $x,y,x$; (c) $x,y,y$; (d) $x,y,z$; (e) $x$, tolta, $x$.
>>> soluzione
**(a)** $y$. **(b)** $y$. **(c)** $y$: hanno fatto lo stesso cambiamento.
---
**(d)** Conflitto. **(e)** Tolta: anche togliere è un cambiamento, e la seconda versione ha lasciato la riga com'era.
:::

::: esercizio Antenati in un grafo [base]
$B$ e $C$ nascono da $A$; $D$ da $B$ e $C$ insieme; $E$ da $C$; $F$ da $D$. Trova l'antenato comune più recente di (a) $B$ ed $E$; (b) $F$ ed $E$; (c) $D$ e $B$. Che cosa vuol dire l'ultimo caso?
>>> soluzione
**(a)** $A$. **(b)** Antenati di $F$: $F,D,B,C,A$; di $E$: $E,C,A$. In comune $C$ e $A$, il più recente è $C$.
---
**(c)** $B$ stesso: $D$ contiene già tutto ciò che c'è in $B$. Unire vuol dire spostare il nome del ramo da $B$ a $D$, senza creare niente.
:::

::: esercizio Allineare due testi [medio]
L'antenato è `a b c d e`; la prima versione `a c d x e`, la seconda `a b c y e`. (a) Quali righe restano in tutti e tre? (b) Che cosa ha cambiato ciascuno? (c) Qual è l'unione?
>>> soluzione
**(a)** `a`, `c`, `e`. Fra questi appigli ci sono i tratti da confrontare.
---
**(b)** La prima ha tolto `b` e aggiunto `x` dopo `d`. La seconda ha sostituito `d` con `y`.
---
**(c)** Fra `a` e `c`: antenato `b`, prima niente, seconda `b`: si toglie. Fra `c` ed `e`: antenato `d`, prima `d x`, seconda `y`: tutti e due hanno cambiato in modo diverso, conflitto. Il risultato è `a c`, conflitto, `e`.
:::

::: esercizio Quanto spazio occupa il passato [medio]
Un progetto ha $1000$ file da $10$ kilobyte, e ogni versione ne cambia uno. Si fanno $1000$ versioni. Quanto spazio serve (a) copiando tutto ogni volta; (b) conservando ogni contenuto una volta sola e, per ogni versione, un elenco di $1000$ impronte da $20$ byte? (c) Come si riduce anche l'elenco, se i file stanno in $32$ cartelle?
>>> soluzione
**(a)** $1000\cdot1000\cdot10$ kB $=10$ gigabyte.
---
**(b)** I contenuti diversi sono $1000$ iniziali più $999$: circa $20$ megabyte. Gli elenchi: $1000\cdot20\,000$ byte, altri $20$ megabyte. In tutto $40$, duecentocinquanta volte meno.
---
**(c)** Ogni cartella è un elenco con la sua impronta. Una versione rifà soltanto la cartella toccata, circa $31$ impronte, e l'elenco delle $32$ cartelle: una sessantina invece di mille. È l'albero immutabile, con rami larghi.
:::

::: esercizio Due impronte uguali per caso [avanzato]
Un'impronta ha $160$ bit. (a) Con $n$ contenuti diversi, dimostra che la probabilità che due coincidano per caso è al più $n^2/2^{161}$. (b) Quanto vale per un milione di contenuti? E per $10^{18}$? (c) Molti programmi mostrano soltanto i primi $7$ caratteri esadecimali. Con quanti contenuti una coincidenza fra nomi abbreviati diventa probabile?
>>> soluzione
**(a)** Due contenuti dati coincidono con probabilità $2^{-160}$. Le coppie sono $\binom n2\le n^2/2$, e la probabilità che ne capiti almeno una è al più la somma: $\dfrac{n^2}2\cdot2^{-160}=\dfrac{n^2}{2^{161}}$. $\square$
---
**(b)** $2^{161}\approx2{,}9\cdot10^{48}$. Con $n=10^6$ si ha $10^{12}/2{,}9\cdot10^{48}\approx3{,}4\cdot10^{-37}$. Con $10^{18}$ circa $3\cdot10^{-13}$: ancora trascurabile.
---
**(c)** Sette caratteri sono $28$ bit, $2^{28}\approx2{,}7\cdot10^8$ nomi. Le coincidenze cominciano intorno alla radice, $2^{14}=16\,384$ contenuti: per i progetti grandi i nomi abbreviati si allungano. È il [paradosso dei compleanni](unit:variabili-discrete-4).
:::

## Hai capito? {#domande}

::: domanda Perché serve l'antenato
Due versioni differiscono in una riga. Perché guardare anche l'antenato comune?
( ) Perché l'antenato ha sempre ragione. | Al contrario: chi gli somiglia ha lasciato la riga com'era.
(x) Per sapere chi delle due ha cambiato la riga. | È l'informazione che i due file finali hanno perso.
( ) Per fare la media delle tre versioni. | L'unione sceglie, senza mescolare.
:::

::: domanda Un'unione senza conflitti
Il programma unisce due versioni senza fare domande. Che cosa è garantito?
( ) Che il programma unito funziona. | Due cambiamenti lontani possono contraddirsi nel significato.
(x) Che nessun tratto è stato cambiato in due modi diversi. | È una garanzia sui posti: il senso va provato.
( ) Che le due persone hanno lavorato su file diversi. | Bastano tratti diversi dello stesso file.
:::

::: domanda Ritoccare il passato
Qualcuno cambia una virgola nella prima di cento versioni. Quanti nomi cambiano?
( ) Uno. | Sarebbe così se il nome dipendesse soltanto dal proprio contenuto.
(x) Cento. | Ogni nome contiene quello del genitore, quindi tutto ciò che viene prima.
( ) Nessuno, una virgola è troppo poco. | L'impronta cambia del tutto anche per un bit.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La storia è un grafo di versioni, ciascuna con lo stato completo e i nomi dei genitori.
- Per unire due strade si parte dall'antenato comune: vince chi ha cambiato, e due cambiamenti diversi chiedono una scelta.
- Un'unione senza conflitti riguarda i posti, e il significato va riprovato.
- Il nome di una versione è un'impronta di tutto il suo passato.
:::

**Prima di questa lezione**: [Prove che si scrivono da sole](unit:test-versioni-e-progettazione-2), [Ricordare i sottoproblemi](unit:progettazione-di-algoritmi-2).

**Dopo questa lezione**: [Parti che si possono cambiare](unit:test-versioni-e-progettazione-4).

**Per approfondire**: S. Chacon, B. Straub, *Pro Git*, 2014; S. Khanna, K. Kunal, B. C. Pierce, *A Formal Investigation of Diff3*, 2007.
