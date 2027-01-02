---
unit: basi-di-dati-2
titolo: Dipendenze funzionali e forme normali
sottotitolo: Ogni fatto scritto una volta sola: come si scopre una ripetizione, e come si divide una tabella senza perdere nulla
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ridondanza e anomalie di aggiornamento
La segreteria di una scuola tiene gli esami in un foglio unico: matricola, nome, corso, aula, voto. L'aula di fisica cambia, e qualcuno corregge la riga che ha davanti. Le altre duecento restano com'erano. Per un corso appena istituito, ancora senza esami, il posto manca. Si cancella l'unico esame di un corso, e con lui scompare l'aula. I dati erano tutti giusti. Che cosa era sbagliato?
:::

Era sbagliata la **forma**. L'aula di fisica è un fatto solo, scritto duecento volte, e per giunta attaccato agli esami. Una buona progettazione scrive ogni fatto in un posto, e fa in modo che tutti lo consultino lì.

## L'idea in parole {#idea}

::: idea Una rubrica al posto dei bigliettini
Scrivi il numero di un'amica su ogni biglietto che la riguarda: quello della festa, quello del dentista, quello del viaggio. Quando cambia numero devi ritrovarli tutti. Se tieni una rubrica, e sui biglietti scrivi soltanto il nome, basta correggere una riga. Il nome fa da rimando.
:::

Per dividere bene serve sapere **che cosa dipende da che cosa**. Il nome dipende dalla matricola. L'aula dipende dal corso. Il voto dipende da entrambi. Tre dipendenze, tre rubriche.

L'analogia ha due limiti.

- Due amiche possono avere lo stesso nome. Un rimando deve individuare una riga sola, e per questo si usano codici come la matricola.
- Una rubrica si consulta a mano. Le tabelle divise vanno riunite a ogni domanda, e riunire costa: a volte si sceglie di ripetere un dato apposta, sapendo di doverlo tenere aggiornato.

## L'esperimento guidato {#esperimento}

::: previsione Chiusura e chiavi
Si sa che la matricola determina il nome, il corso determina l'aula, e matricola e corso insieme determinano il voto. Quale gruppo di colonne basta a individuare una riga intera?
( ) La matricola.
( ) Matricola e nome.
(x) Matricola e corso.
( ) Servono tutte e cinque.
>>> esito
Dalla matricola si ricava il nome, dal corso l'aula, dai due insieme il voto. Tutto è determinato, e togliendone una delle due qualcosa manca: è una **chiave**. Aggiungere il nome alla matricola non aiuta, perché il nome si ricavava già.
:::

::: laboratorio tabelle
{"vista":"dipendenze","scelte":[{"nome":"gli esami","colonne":["matricola","nome","corso","aula","voto"],"dipendenze":["matricola -> nome","corso -> aula","matricola, corso -> voto"],"partenza":["matricola"]},{"nome":"una catena","colonne":["A","B","C","D","E"],"dipendenze":["A -> B","B -> C","CD -> E"],"partenza":["A"]},{"nome":"tre chiavi","colonne":["A","B","C","D"],"dipendenze":["AB -> C","C -> D","D -> A"],"partenza":["C"]}]}
---
Tocca le colonne e guarda le frecce accendersi. Trova tutte le chiavi del secondo e del terzo esempio. Quali frecce partono da colonne che da sole non sono una chiave? Sono i punti in cui la tabella ripete qualcosa.
:::

Nella catena la sola chiave è $AD$: $A$ dà $B$, che dà $C$, che con $D$ dà $E$. Nel terzo esempio le chiavi sono tre, $AB$, $BC$ e $BD$, e $B$ sta in tutte perché nessuna freccia lo raggiunge: ciò che non si può ricavare va scelto.

## Il formalismo {#formalismo}

::: definizione Dipendenza funzionale
In una tabella il gruppo di colonne $X$ **determina** $Y$, e si scrive $X\to Y$, se due righe con gli stessi valori in $X$ hanno per forza gli stessi valori in $Y$. È una regola sul mondo descritto, valida per tutte le righe presenti e future.
:::

Dalle dipendenze note se ne ricavano altre. Se $A\to B$ e $B\to C$ allora $A\to C$. Il modo più comodo di trovarle tutte è la **chiusura**: si parte da $X$ e si aggiunge ciò che le frecce permettono, finché nulla cambia. Il risultato si scrive $X^+$.

::: definizione Chiave, forma normale
Un gruppo $X$ è una **superchiave** se $X^+$ contiene tutte le colonne, ed è una **chiave** se nessuna sua parte lo è già. Una tabella è in **forma normale di Boyce e Codd** se ogni dipendenza $X\to Y$ con $Y\not\subseteq X$ parte da una superchiave.
:::

In parole: ogni colonna dice qualcosa della chiave, di tutta la chiave, e di nient'altro. Quando una freccia parte da altrove, il fatto che descrive si ripete in ogni riga con lo stesso punto di partenza.

::: legge Scomposizione in forma normale
Se $X\to Y$ viola la forma normale, si divide la tabella $R$ in due: una con le colonne $X\cup Y$, l'altra con tutte tranne quelle di $Y$ che stanno fuori da $X$. Si ripete su ciascuna, finché nessuna freccia viola la regola.
:::

::: lettura Una tabella, tre rubriche
{"w":420,"h":268,"items":[{"t":"poly","pts":[[38,34],[122,34],[122,62],[38,62]],"close":true,"c":"muted","w":2,"parte":"t"},{"t":"text","p":[80.0,53],"s":"matricola","c":"muted","size":14,"parte":"t"},{"t":"line","p":[46,57,114,57],"c":"muted","w":1.6,"parte":"t"},{"t":"poly","pts":[[122,34],[184,34],[184,62],[122,62]],"close":true,"c":"muted","w":2,"parte":"t"},{"t":"text","p":[153.0,53],"s":"nome","c":"muted","size":14,"parte":"t"},{"t":"poly","pts":[[184,34],[250,34],[250,62],[184,62]],"close":true,"c":"muted","w":2,"parte":"t"},{"t":"text","p":[217.0,53],"s":"corso","c":"muted","size":14,"parte":"t"},{"t":"line","p":[192,57,242,57],"c":"muted","w":1.6,"parte":"t"},{"t":"poly","pts":[[250,34],[316,34],[316,62],[250,62]],"close":true,"c":"muted","w":2,"parte":"t"},{"t":"text","p":[283.0,53],"s":"aula","c":"muted","size":14,"parte":"t"},{"t":"poly","pts":[[316,34],[382,34],[382,62],[316,62]],"close":true,"c":"muted","w":2,"parte":"t"},{"t":"text","p":[349.0,53],"s":"voto","c":"muted","size":14,"parte":"t"},{"t":"text","p":[210,22],"s":"una tabella, dati ripetuti","c":"muted","size":14,"parte":"t"},{"t":"poly","pts":[[20,134],[104,134],[104,162],[20,162]],"close":true,"c":"force","w":2,"parte":"s"},{"t":"text","p":[62.0,153],"s":"matricola","c":"force","size":14,"parte":"s"},{"t":"line","p":[28,157,96,157],"c":"force","w":1.6,"parte":"s"},{"t":"poly","pts":[[104,134],[166,134],[166,162],[104,162]],"close":true,"c":"force","w":2,"parte":"s"},{"t":"text","p":[135.0,153],"s":"nome","c":"force","size":14,"parte":"s"},{"t":"poly","pts":[[262,134],[328,134],[328,162],[262,162]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[295.0,153],"s":"corso","c":"force2","size":14,"parte":"c"},{"t":"line","p":[270,157,320,157],"c":"force2","w":1.6,"parte":"c"},{"t":"poly","pts":[[328,134],[394,134],[394,162],[328,162]],"close":true,"c":"force2","w":2,"parte":"c"},{"t":"text","p":[361.0,153],"s":"aula","c":"force2","size":14,"parte":"c"},{"t":"poly","pts":[[104,204],[188,204],[188,232],[104,232]],"close":true,"c":"force3","w":2,"parte":"e"},{"t":"text","p":[146.0,223],"s":"matricola","c":"force3","size":14,"parte":"e"},{"t":"line","p":[112,227,180,227],"c":"force3","w":1.6,"parte":"e"},{"t":"poly","pts":[[188,204],[254,204],[254,232],[188,232]],"close":true,"c":"force3","w":2,"parte":"e"},{"t":"text","p":[221.0,223],"s":"corso","c":"force3","size":14,"parte":"e"},{"t":"line","p":[196,227,246,227],"c":"force3","w":1.6,"parte":"e"},{"t":"poly","pts":[[254,204],[316,204],[316,232],[254,232]],"close":true,"c":"force3","w":2,"parte":"e"},{"t":"text","p":[285.0,223],"s":"voto","c":"force3","size":14,"parte":"e"},{"t":"arrow","p":[130,66,94,130],"c":"force","w":2,"parte":"s"},{"t":"arrow","p":[282,66,320,130],"c":"force2","w":2,"parte":"c"},{"t":"arrow","p":[206,66,210,200],"c":"force3","w":2,"parte":"e"},{"t":"line","p":[146,204,84,164],"c":"force","w":1.4,"dash":true,"parte":"k"},{"t":"line","p":[221,204,286,164],"c":"force2","w":1.4,"dash":true,"parte":"k"},{"t":"text","p":[210,256],"s":"le colonne sottolineate sono chiavi","c":"muted","size":14}]}
---
$$\parte{s}{\text{matricola}\to\text{nome}}\qquad\parte{c}{\text{corso}\to\text{aula}}\qquad\parte{e}{\text{matricola, corso}\to\text{voto}}$$

[t] in alto : la tabella unica: la chiave è la coppia, e due frecce partono da una sola metà
[s] matricola : gli studenti: una riga ciascuno, il nome scritto una volta
[c] corso : i corsi: un'aula ciascuno, anche per un corso ancora senza esami
[e] voto : gli esami: ciò che riguarda la coppia
[k] rimandi : le chiavi esterne: un esame può citare soltanto studenti e corsi esistenti
:::

Le tabelle nascono di solito prima, da un disegno delle **cose** e dei loro **legami**. Studenti e corsi sono cose, e ognuna diventa una tabella. Un legame «uno a molti», come un reparto con i suoi dipendenti, diventa una colonna dalla parte dei molti. Un legame «molti a molti», come studenti e corsi, diventa una tabella propria con le due chiavi, ed è lì che si scrivono le informazioni del legame.

::: approfondimento Forma di Boyce-Codd e dipendenze perdute
Una tabella dice quale insegnante di quale corso segue ciascuno studente. Ogni insegnante tiene un corso solo, quindi «insegnante $\to$ corso». E uno studente ha un insegnante per corso, quindi «studente, corso $\to$ insegnante». La prima freccia viola la forma normale. Dividendo in (insegnante, corso) e (studente, insegnante) le ripetizioni spariscono, e però la **seconda** regola sfugge al controllo di una tabella sola, e nulla impedisce di assegnare a uno studente due insegnanti di fisica. Esiste una forma un po' più permissiva, la **terza**, che tollera frecce dirette verso colonne di qualche chiave: si può sempre raggiungere conservando ogni regola dentro una tabella. La scelta fra le due è fra zero ripetizioni e zero controlli incrociati.
:::

## Le dimostrazioni {#dimostrazione}

**La chiusura trova tutto.** Ogni passo dell'algoritmo aggiunge colonne determinate da quelle già presenti, quindi $X\to X^+$ vale. Resta da vedere che non ne sfugge nessuna. Sia $Z$ una colonna fuori da $X^+$. Si costruisca una tabella di due righe, uguali sulle colonne di $X^+$ e diverse su tutte le altre. Rispetta ogni dipendenza data $U\to V$: se $U\subseteq X^+$ allora anche $V$ vi sta, perché l'algoritmo l'avrebbe aggiunto; altrimenti le due righe differiscono già in $U$. Eppure le righe coincidono in $X$ e differiscono in $Z$. Dunque $X\to Z$ non segue dalle regole date. $\square$

**Dividere senza perdere.** Sia $R$ una tabella con colonne $X,Y,W$ e valga $X\to Y$. Allora riunendo $\pi_{XY}(R)$ e $\pi_{XW}(R)$ si ottiene esattamente $R$. Ogni riga di $R$ si ritrova, unendo le sue due parti. Viceversa, una riga $(x,y,w)$ della riunione nasce da $(x,y,w')$ e $(x,y',w)$ in $R$. Hanno lo stesso $x$, quindi $y=y'$, e $(x,y,w)$ è una riga di $R$. $\square$

Senza la dipendenza la riunione può **inventare** righe. Con studente, sport, lingua, dividendo in (studente, sport) e (studente, lingua), chi pratica due sport e studia due lingue ritorna con quattro righe. Se le righe erano due, due sono false.

## Esempi svolti {#esempi}

::: esempio Normalizzazione di una biblioteca
Una biblioteca annota: codice del libro, titolo, editore, città dell'editore, lettore, data del prestito. Valgono codice $\to$ titolo, editore; editore $\to$ città; codice, data $\to$ lettore. Trova la chiave e dividi.

**La chiave.** Codice e data: danno titolo ed editore, poi la città, poi il lettore. Nessuna freccia arriva a codice o data, quindi ogni chiave li contiene: è l'unica.

**I difetti.** Le prime due frecce partono da parti che non sono chiavi.

**La divisione.** Editori (editore, città). Libri (codice, titolo, editore). Prestiti (codice, data, lettore). Tre fatti diversi, tre tabelle.
:::

::: esempio Vincoli dichiarati nelle tabelle
Le chiavi dichiarate diventano controlli automatici. Le tre tabelle degli esami, con una riga giusta e tre sbagliate.
:::

```sql Tabelle che rifiutano gli errori
CREATE TABLE studenti (matricola INTEGER PRIMARY KEY, nome TEXT NOT NULL);
CREATE TABLE corsi (corso TEXT PRIMARY KEY, aula TEXT);
CREATE TABLE esami (
  matricola INTEGER REFERENCES studenti(matricola),
  corso TEXT REFERENCES corsi(corso),
  voto INTEGER CHECK (voto BETWEEN 18 AND 30),
  PRIMARY KEY (matricola, corso)
);
INSERT INTO studenti VALUES (101, 'Ada'), (102, 'Bruno');
INSERT INTO corsi VALUES ('fisica', 'A1'), ('logica', 'B2');
INSERT INTO esami VALUES (101, 'fisica', 28);
INSERT INTO esami VALUES (101, 'fisica', 30);
INSERT INTO esami VALUES (103, 'fisica', 25);
INSERT INTO esami VALUES (102, 'logica', 31);

UPDATE corsi SET aula = 'C3' WHERE corso = 'fisica';
SELECT nome, corso, aula, voto FROM esami JOIN studenti USING (matricola) JOIN corsi USING (corso);
>>> uscita
Error: UNIQUE constraint failed: esami.matricola, esami.corso
Error: FOREIGN KEY constraint failed
Error: CHECK constraint failed: voto BETWEEN 18 AND 30
nome | corso | aula | voto
Ada | fisica | C3 | 28
```

I tre rifiuti dicono, nell'ordine: quell'esame c'è già, quello studente manca, quel voto è fuori scala. Il cambio di aula è una riga sola, e la domanda finale riunisce le tabelle come se il foglio unico esistesse ancora.

Il programma seguente fa il lavoro del progettista: chiusura, chiavi, e divisione automatica.

```python Chiavi e divisione automatica
from itertools import combinations

def chiusura(X, regole):
    X = set(X)
    while any(U <= X and not V <= X for U, V in regole):
        for U, V in regole:
            if U <= X:
                X |= V
    return X

def chiavi(R, regole):
    trovate = []
    for k in range(1, len(R) + 1):
        for X in map(set, combinations(sorted(R), k)):
            if chiusura(X, regole) >= R and not any(K <= X for K in trovate):
                trovate.append(X)
    return trovate

def dividi(R, regole):
    for k in range(1, len(R)):
        for X in map(set, combinations(sorted(R), k)):
            C = chiusura(X, regole) & R
            if X < C < R:
                return dividi(C, regole) + dividi(R - (C - X), regole)
    return [R]

def leggi(testo):
    return [tuple(map(set, r.split(">"))) for r in testo.split()]

for R, testo in (("ABCDE", "A>B B>C CD>E"), ("ABCD", "AB>C C>D D>A"), ("SCI", "SC>I I>C")):
    regole = leggi(testo)
    print(R, ["".join(sorted(K)) for K in chiavi(set(R), regole)],
          ["".join(sorted(T)) for T in dividi(set(R), regole)])
>>> uscita
ABCDE ['AD'] ['BC', 'AB', 'ADE']
ABCD ['AB', 'BC', 'BD'] ['AD', 'CD', 'BC']
SCI ['CS', 'IS'] ['CI', 'IS']
```

L'ultima riga è il caso dell'approfondimento, con $S$ studente, $C$ corso, $I$ insegnante: due chiavi, e una divisione in cui la regola $SC\to I$ resta a cavallo di due tabelle.

## Gli errori tipici {#errori}

::: errore Dipendenze dedotte dai dati presenti
In un elenco di dieci persone nessun cognome si ripete, e si conclude che il cognome determina la persona. All'undicesima il programma si rompe. Le dipendenze si chiedono a chi conosce la materia; i dati possono soltanto smentirle.
:::

::: errore Elenco in una sola casella
Una colonna `corsi` con dentro «fisica, logica» impedisce di cercare, contare e collegare. Un legame con molti elementi vuole una tabella propria, con una riga per ciascuno.
:::

::: errore Chiave soggetta a modifiche
Un indirizzo di posta o un numero di telefono sembrano unici. Quando cambiano bisogna correggere tutti i rimandi. Un codice privo di significato resta valido per sempre.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo di chiusure e chiavi [base]
Con $A\to B$, $\;BC\to D$, $\;D\to E$, trova $A^+$, $\;AC^+$ e tutte le chiavi di $ABCDE$.
>>> soluzione
**Le chiusure.** $A^+=AB$. $\;AC^+=ACBDE$, tutto.
---
**Le chiavi.** Nessuna freccia arriva ad $A$ o a $C$: ogni chiave li contiene, e insieme bastano. L'unica è $AC$.
:::

::: esercizio Dipendenza che causa una ripetizione [base]
Una tabella ha CAP, città, via, numero, abitante. Con le regole CAP $\to$ città, e via, numero, CAP $\to$ abitante, quale fatto si ripete? Come si divide?
>>> soluzione
**La ripetizione.** La città è riscritta per ogni casa con lo stesso CAP: la freccia CAP $\to$ città parte da una parte della chiave.
---
**La divisione.** (CAP, città) e (CAP, via, numero, abitante).
:::

::: esercizio Progetto delle tabelle di un cinema [medio]
Un cinema ha sale con un numero di posti, film con titolo e durata, proiezioni di un film in una sala a una certa ora, e biglietti per una proiezione, ciascuno con un posto. Quali tabelle, chiavi e rimandi servono? Come si vieta di vendere due volte lo stesso posto?
>>> soluzione
**Le tabelle.** Sale (**sala**, posti). Film (**film**, titolo, durata). Proiezioni (**proiezione**, film, sala, ora). Biglietti (**proiezione, posto**, prezzo).
---
**I rimandi.** Proiezioni verso film e sale, biglietti verso proiezioni.
---
**Il divieto.** La chiave dei biglietti è la coppia proiezione e posto: una seconda vendita viene respinta. Allo stesso modo, sala e ora insieme vanno dichiarate uniche fra le proiezioni.
:::

::: esercizio Scomposizione con perdita [medio]
La tabella (studente, sport, lingua) contiene (Ada, vela, inglese) e (Ada, nuoto, greco). La si divide in (studente, sport) e (studente, lingua). Che cosa si ottiene riunendole? In quale situazione reale la divisione sarebbe invece corretta?
>>> soluzione
**Riunendo.** Quattro righe: vela e nuoto, ciascuno con inglese e greco. Due sono inventate, e quali fossero vere è perso.
---
**Quando è corretta.** Se sport e lingue sono fatti **indipendenti**, e la riga unica voleva dire soltanto «Ada pratica questo e studia quello». Allora la tabella di partenza avrebbe dovuto contenere tutte e quattro le combinazioni, e la divisione toglie la ripetizione. Se invece la riga voleva dire «Ada fa vela con un allenatore inglese», i due valori vanno tenuti insieme.
:::

::: esercizio Forma normale delle tabelle binarie [avanzato]
Dimostra che ogni tabella con due sole colonne è in forma normale di Boyce e Codd, qualunque siano le dipendenze. Deduci che il metodo di divisione termina sempre. Perché allora non dividere tutto in tabelle di due colonne?
>>> soluzione
**Due colonne.** Siano $A$ e $B$. Una dipendenza non banale è $A\to B$ oppure $B\to A$. Se vale $A\to B$, allora $A^+=AB$ e $A$ è una superchiave; lo stesso per l'altra. Un punto di partenza vuoto vorrebbe dire una colonna costante, caso che si tratta a parte. Nessuna freccia viola la regola.
---
**La fine.** Ogni divisione produce due tabelle con meno colonne di quella di partenza. Arrivati a due colonne ci si ferma di sicuro. $\square$
---
**Perché no.** Dividere dove manca una dipendenza inventa righe quando si riunisce. E anche dove è lecito, ogni domanda costerebbe molte riunioni. Si divide quanto serve a togliere le ripetizioni, e poi ci si ferma.
:::

## Hai capito? {#domande}

::: domanda Significato di una dipendenza funzionale
In una tabella vale corso $\to$ aula. Che cosa si può dire?
( ) Il corso è una chiave della tabella. | Lo è soltanto se determina tutte le colonne.
(x) Due righe con lo stesso corso hanno la stessa aula. | È la definizione, letta sulle righe.
( ) Ogni aula ospita un corso solo. | Sarebbe la freccia opposta.
:::

::: domanda Indizi di una tabella da dividere
Quale segnale indica che una tabella andrebbe divisa?
(x) Per correggere un fatto bisogna modificare molte righe. | Quel fatto dipende da qualcosa che nella tabella si ripete.
( ) Ha molte colonne. | Cento colonne che dipendono tutte dalla chiave vanno bene insieme.
( ) Ha milioni di righe. | La quantità riguarda gli indici e i dischi.
:::

::: domanda Relazione molti a molti
Un attore recita in molti film, un film ha molti attori. Dove si scrive il nome del personaggio?
( ) Nella tabella degli attori. | Un attore ha un personaggio diverso per ogni film.
(x) In una tabella con attore e film come rimandi. | Il personaggio dipende dalla coppia.
( ) Nella tabella dei film. | Un film ha tanti personaggi quanti attori.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $X\to Y$: stesso $X$, stesso $Y$; è una regola sul mondo, e i dati possono solo smentirla.
- La chiusura $X^+$ trova le chiavi.
- Forma normale: ogni freccia parte da una chiave, e ogni fatto è scritto una volta.
- Si divide seguendo una dipendenza: così riunendo si riottiene la tabella esatta.
:::

**Prima di questa lezione**: [Interrogazioni in SQL](unit:basi-di-dati-1), [Relazioni, funzioni, classi](unit:insiemi-e-relazioni-2).

**Dopo questa lezione**: [Indici e piani di esecuzione](unit:basi-di-dati-3).

**Per approfondire**: P. Atzeni e altri, *Basi di dati*, i capitoli sulla progettazione e sulla normalizzazione.
