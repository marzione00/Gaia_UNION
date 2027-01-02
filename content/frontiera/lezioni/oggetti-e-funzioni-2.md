---
unit: oggetti-e-funzioni-2
titolo: Polimorfismo e principio di sostituzione
sottotitolo: Lo stesso messaggio, tante risposte: come un programma sceglie il metodo giusto mentre è in esecuzione
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Caso non previsto in una catena di scelte
Un programma di disegno conosce cinque figure. Dodici funzioni cominciano allo stesso modo: «se è un cerchio fai questo, se è un quadrato fai quest'altro…». Si aggiunge l'esagono, e bisogna ritoccare tutte e dodici. Undici sono a posto. Nella dodicesima, quella che calcola il costo della vernice, nessuno si è ricordato: per mesi gli esagoni escono dal conto con un'area di $0$. Si poteva chiedere l'area **alla figura**?
:::

## L'idea in parole {#idea}

::: idea Un cenno, quaranta strumenti
Il direttore d'orchestra abbassa la bacchetta e tutti suonano. Ignora come si tiene un archetto e dove si mettono le dita sul flauto: ha dato un segnale, e ciascuno ha risposto con il suo strumento. Se domani arriva un'arpa, il gesto resta lo stesso. In un programma il segnale è il nome di un metodo, `area()`, e ogni oggetto risponde con la versione della sua classe.
:::

L'analogia ha due limiti.

- Un musicista sa suonare il suo strumento. Un oggetto spesso **cerca**: se la sua classe manca del metodo, guarda in quella da cui discende, e così via verso l'alto.
- Chi si siede fra i violini e suona il tamburo ha risposto al gesto, e ha rovinato il concerto. Avere un metodo con il nome giusto è poco: deve mantenere ciò che gli altri si aspettano.

## L'esperimento guidato {#esperimento}

::: previsione Invio dinamico all'interno di una classe
La classe Figura ha due metodi: `area`, che restituisce $0$, e `descrivi`, che stampa «area» seguito da ciò che restituisce `self.area()`. Quadrato discende da Figura e scrive una sua `area`, con il lato al quadrato; `descrivi` la eredita. Un quadrato di lato $3$ riceve `descrivi()`. Che cosa stampa?
( ) «area 0», perché `descrivi` è scritto dentro Figura.
(x) «area 9», perché l'oggetto è un quadrato.
( ) Tutte e due, una dopo l'altra.
( ) Un errore: Quadrato è senza `descrivi`.
>>> esito
`descrivi` si trova in Figura, e la chiamata che contiene riparte **dal basso**, dalla classe dell'oggetto. Il codice scritto anni fa in Figura funziona così anche con le figure inventate dopo.
:::

::: laboratorio oggetti
{"vista":"risposta","scelte":[{"nome":"figure","classi":[{"nome":"Figura","padre":null,"metodi":{"descrivi":["area"],"area":[]}},{"nome":"Cerchio","padre":"Figura","metodi":{"area":[]}},{"nome":"Quadrato","padre":"Figura","metodi":{"area":[]}}],"oggetto":"Quadrato","metodo":"descrivi"},{"nome":"aggiungere con super","classi":[{"nome":"Conto","padre":null,"metodi":{"versa":["registra"],"registra":[]}},{"nome":"ContoCasa","padre":"Conto","metodi":{"registra":["super.registra"]}},{"nome":"ContoEstero","padre":"ContoCasa","metodi":{"versa":["cambia","super.versa"],"cambia":[]}}],"oggetto":"ContoEstero","metodo":"versa"},{"nome":"un metodo che manca","classi":[{"nome":"Strumento","padre":null,"metodi":{"suona":["nota"]}},{"nome":"Flauto","padre":"Strumento","metodi":{"nota":[]}},{"nome":"Tamburo","padre":"Strumento","metodi":{"colpo":[]}}],"oggetto":"Tamburo","metodo":"suona"}]}
---
Prevedi chi risponde prima di ogni passo. Poi spunta «Scelta fatta prima di eseguire» e ripeti con il quadrato: che area otterresti?
:::

## Il formalismo {#formalismo}

Più classi possono offrire la stessa **interfaccia**, cioè gli stessi nomi di metodi con le stesse promesse. Chi le usa scrive `f.area()` e accetta qualunque oggetto la mantenga: si dice che il codice è **polimorfo**, capace di molte forme. Una classe può **discendere** da un'altra: ne eredita i metodi, ne aggiunge, e può **riscrivere** quelli che vuole diversi. Questo legame si chiama **ereditarietà**.

::: definizione Selezione del metodo
Quando un oggetto di classe $C$ riceve la chiamata $m$, risponde la prima classe che ha $m$ salendo da $C$:

$$\text{chi}(C,m)=\begin{cases}C&\text{se }C\text{ ha }m\\[2pt]\text{chi}(\text{padre di }C,\;m)&\text{altrimenti}\end{cases}$$

La scelta avviene **durante l'esecuzione**, perché dipende dall'oggetto e il testo del programma spesso non lo conosce.
:::

::: lettura Salire finché qualcuno risponde
{"w":386,"h":208,"items":[{"t":"circle","p":[56,172,20],"c":"force","w":2,"vuoto":true,"fill":"none","parte":"o"},{"t":"text","p":[56,178.3],"s":"q","c":"force","size":18,"parte":"o"},{"t":"poly","pts":[[140,150],[366,150],[366,196],[140,196]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[152,179],"s":"Quadrato","c":"ax","size":17,"a":"start"},{"t":"text","p":[354,179],"s":"senza area","c":"muted","size":16,"a":"end"},{"t":"poly","pts":[[140,84],[366,84],[366,130],[140,130]],"close":true,"c":"force3","w":2.8,"parte":"t"},{"t":"text","p":[152,113],"s":"Rettangolo","c":"force3","size":17,"a":"start","parte":"t"},{"t":"text","p":[354,113],"s":"area","c":"force3","size":16,"a":"end","parte":"t"},{"t":"poly","pts":[[140,18],[366,18],[366,64],[140,64]],"close":true,"c":"muted","w":1.8},{"t":"text","p":[152,47],"s":"Figura","c":"ax","size":17,"a":"start"},{"t":"text","p":[354,47],"s":"area","c":"muted","size":16,"a":"end"},{"t":"arrow","p":[80,172,134,172],"c":"force","w":2.6,"parte":"o"},{"t":"arrow","p":[253,148,253,134],"c":"force3","w":2.6,"parte":"t"},{"t":"arrow","p":[253,82,253,68],"c":"muted","w":1.6}]}
---
$$\text{chi}(\parte{o}{\text{Quadrato}},\;\text{area})=\parte{t}{\text{Rettangolo}}$$

[o] $q$ : la ricerca parte dalla classe dell'**oggetto**
[t] $\text{area}$ : **si ferma** alla prima classe che ha il metodo, e quelle sopra restano ignorate
:::

Dentro un metodo, `self.area()` riparte dal basso, mentre `super().area()` prosegue dalla classe sopra quella in cui è scritto: serve a chi vuole **aggiungere** qualcosa alla versione ereditata invece di sostituirla.

::: legge Principio di sostituzione
Una classe $S$ può sostituire $T$ quando ogni programma che si fida delle promesse di $T$ resta corretto con un oggetto di $S$. Per ogni metodo:

$$\text{chiede}_T\Rightarrow\text{chiede}_S\qquad\qquad\text{garantisce}_S\Rightarrow\text{garantisce}_T$$

$S$ chiede al più ciò che chiede $T$, e garantisce almeno ciò che garantisce $T$.
:::

**È, oppure ha.** Un quadrato **è** una figura: discendere ha senso. Un'automobile **ha** un motore: il motore sta in un campo, e l'automobile gli passa le richieste. Questo secondo modo si chiama **composizione**. È più libero, perché il motore si può cambiare anche a programma avviato, e per riusare un pezzo di codice è quasi sempre la scelta giusta.

::: approfondimento Costo di una chiamata virtuale
In C++ e in Java il compilatore prepara per ogni classe una **tabella** di indirizzi, uno per metodo, sempre nello stesso ordine: `area` sta, per esempio, al posto $1$ in tutte le figure. Ogni oggetto porta l'indirizzo della tabella della sua classe. Chiamare `f.area()` vuol dire leggere quell'indirizzo, leggere il posto $1$ e [saltare lì](unit:istruzioni-e-assembly-3): due letture in memoria e un salto. La ricerca verso l'alto è già stata fatta, una volta per tutte, durante la compilazione. In Python le classi si possono cambiare mentre il programma gira, e la ricerca passa da dizionari; l'interprete ricorda l'ultima risposta trovata in ogni punto del programma e la riusa se la classe è la stessa.
:::

## Le dimostrazioni {#dimostrazione}

**Perché le due implicazioni bastano.** Un programma usa un oggetto creduto di classe $T$. Prima di chiamare $m$ si è assicurato che valga $\text{chiede}_T$. L'oggetto è di classe $S$: da $\text{chiede}_T\Rightarrow\text{chiede}_S$ il metodo di $S$ ha ciò che gli serve, e quando finisce vale $\text{garantisce}_S$. Da $\text{garantisce}_S\Rightarrow\text{garantisce}_T$ il programma ritrova ciò che si aspettava, e prosegue come se niente fosse. Lo stesso ragionamento si ripete a ogni chiamata. $\square$

**Un quadrato che sta stretto.** Un Rettangolo ha `cambia_base(b)`, che garantisce: la base diventa $b$ **e l'altezza resta com'era**. Un programma scrive: base $5$, altezza $4$, area $20$, ed è dimostrato. Quadrato discende da Rettangolo, e per restare quadrato la sua `cambia_base` muove anche l'altezza. Dopo le stesse due righe la base vale $4$ e l'area $16$: la prova del programma era corretta, ed è caduta la seconda implicazione. In geometria ogni quadrato è un rettangolo; fra oggetti che **cambiano**, un quadrato mantiene meno promesse. Se i metodi che cambiano i lati mancano, il problema scompare. $\square$

## Esempi svolti {#esempi}

::: esempio Interfaccia comune per tre canali
Un negozio avvisa i clienti per posta elettronica, per messaggio o sul telefono, in quattro occasioni: ordine, spedizione, consegna, reso.

**Con le domande.** In ognuna delle quattro occasioni c'è un «se è posta, se è messaggio, se è telefono»: $4\cdot3=12$ rami. Un canale nuovo ne aggiunge quattro, sparsi in quattro punti.

**Con un'interfaccia.** Ogni canale ha un metodo `manda(testo)` che restituisce vero se l'invio è riuscito. Le quattro occasioni chiamano `canale.manda(testo)`: tre metodi e quattro chiamate. Un canale nuovo è una classe nuova, e le occasioni restano come sono.

**Comporre.** La classe Riprova contiene un canale qualunque e offre anche lei `manda`: chiama il canale fino a tre volte. Se un invio fallisce con probabilità $0{,}1$, e i tentativi sono indipendenti, tutti e tre falliscono con probabilità $0{,}1^3=0{,}001$. Riprova sta attorno alla posta, al messaggio, o a un altro Riprova, senza sapere che cosa contiene.
:::

Il programma cerca i metodi a mano, in sei righe, e confronta la sua scelta con quella di Python.

```python La ricerca, rifatta a mano
class Figura:
    def area(self):
        return 0

    def descrivi(self):
        return f"{type(self).__name__}: area {self.area()}"

class Rettangolo(Figura):
    def __init__(self, base, altezza):
        self.base, self.altezza = base, altezza

    def area(self):
        return self.base * self.altezza

class Quadrato(Rettangolo):
    def __init__(self, lato):
        super().__init__(lato, lato)

    def descrivi(self):
        return super().descrivi() + ", tutti i lati uguali"

def chi_risponde(classe, metodo):
    while classe is not None:
        if metodo in vars(classe):
            return classe
        classe = classe.__base__
    return None

for f in (Figura(), Rettangolo(5, 4), Quadrato(3)):
    print(f.descrivi())

for metodo in ("area", "descrivi", "ruota"):
    scelta = chi_risponde(Quadrato, metodo)
    nome = scelta.__name__ if scelta else "nessuno"
    uguale = scelta is None or vars(scelta)[metodo] is getattr(Quadrato, metodo)
    print(f"{metodo:9} {nome:11} {uguale}")
>>> uscita
Figura: area 0
Rettangolo: area 20
Quadrato: area 9, tutti i lati uguali
area      Rettangolo  True
descrivi  Quadrato    True
ruota     nessuno     True
```

Il quadrato eredita `area` dal rettangolo, e la sua `descrivi` allunga quella di Figura attraverso `super`: tre classi hanno collaborato a una riga. La funzione scritta a mano sceglie ogni volta la stessa classe che sceglie Python, e per `ruota` arriva in cima senza trovare nessuno.

## Gli errori tipici {#errori}

::: errore Controllo esplicito del tipo
Una catena di `if type(f) == Cerchio` ripetuta in più punti dice che manca un metodo. Il giorno in cui arriva un tipo nuovo, ogni catena va ritrovata a mano, e quella dimenticata tace. Con un metodo mancante, invece, il programma si ferma e dice il nome.
:::

::: errore Ereditarietà per riuso del codice
Una Pila che discende da `list` ha gratis `append` e `pop`, e con loro `insert`, che infila un elemento in mezzo: la [promessa della pila](unit:strutture-dati-1) è già rotta. Una Pila che **contiene** una lista offre soltanto i metodi che vuole.
:::

::: errore Invio statico presunto nella classe madre
Chi scrive `self.area()` in Figura chiama la versione dell'oggetto, che forse sarà scritta fra dieci anni da un altro. È il punto di forza del meccanismo e la sua fragilità: riscrivere un metodo può cambiare il comportamento di altri che lo chiamano.
:::

## Esercizi {#esercizi}

::: esercizio Risoluzione su tre generazioni [base]
A ha i metodi `f` e `g`; B discende da A e riscrive `g`; C discende da B e riscrive `f`. Il metodo `f` di A chiama `self.g()`. Chi risponde a: (a) `f` su un oggetto B; (b) `g` su un oggetto C; (c) la `g` chiamata da `f` su un oggetto B?
>>> soluzione
**(a)** B è senza `f`: si sale, risponde A.
---
**(b)** C è senza `g`: si sale a B, che ce l'ha. Risponde B.
---
**(c)** Si riparte dalla classe dell'oggetto, B: risponde B, anche se la chiamata è scritta in A.
:::

::: esercizio Ereditarietà e composizione [base]
Discendere o contenere? (a) Gatto e Animale; (b) Playlist e lista di brani; (c) Ascensore e Porta; (d) FileCompresso e File, se tutto ciò che si fa con un file si può fare con uno compresso.
>>> soluzione
**(a)** Un gatto è un animale: discendere.
---
**(b)** Una playlist **ha** dei brani. Se discendesse dalla lista, chiunque potrebbe ordinarla o svuotarla con i metodi della lista: contenere.
---
**(c)** Contenere: anzi, ne ha una per piano. **(d)** Discendere va bene, perché la condizione è proprio quella della sostituzione.
:::

::: esercizio Contratti compatibili con la sostituzione [medio]
Il metodo `radice(x)` di T chiede $x\ge0$ e garantisce $|r^2-x|\le0{,}01$. Quali classi possono stare al posto di T? $S_1$ chiede $x\ge0$ e garantisce $|r^2-x|\le0{,}001$. $S_2$ chiede $x\ge1$ e garantisce $|r^2-x|\le0{,}01$. $S_3$ accetta ogni $x$, garantisce $|r^2-x|\le0{,}01$ se $x\ge0$ e restituisce $0$ altrimenti.
>>> soluzione
**$S_1$ sì.** Chiede lo stesso e garantisce di più.
---
**$S_2$ no.** Un programma che si fida di T può chiamare con $x=0{,}5$, e $S_2$ si aspettava almeno $1$: $x\ge0$ non implica $x\ge1$.
---
**$S_3$ sì.** Chiede meno, e per ogni $x$ che T avrebbe accettato garantisce lo stesso. Il comportamento sui numeri negativi è in più, e chi conosce soltanto T non lo vede.
:::

::: esercizio Ereditarietà multipla e linearizzazione [medio]
In Python una classe può discendere da due. A è in cima; B e C discendono da A; D si dichiara `class D(B, C)`. Python cerca nell'ordine D, B, C, A. Se `m` è scritto in A e in C, chi risponde a un oggetto D? Che cosa succederebbe con l'ordine D, B, A, C, e perché sarebbe scomodo?
>>> soluzione
**Con l'ordine di Python.** D e B sono senza `m`; C ce l'ha: risponde C.
---
**Con l'altro ordine.** Risponderebbe A, prima di arrivare a C. C aveva riscritto `m` proprio per correggere A, e la correzione sparirebbe.
---
**La regola.** Una classe viene sempre dopo tutte quelle che discendono da lei: A aspetta sia B sia C. È un [ordine compatibile con le frecce](unit:insiemi-e-relazioni-4) del disegno.
:::

::: esercizio Classe base fragile [avanzato]
Un Insieme ha `aggiungi(x)` e `aggiungi_tutti(v)`; il secondo chiama `self.aggiungi` per ogni elemento. Una sottoclasse vuole contare quante aggiunte sono state chieste: riscrive `aggiungi` (conta uno e chiama `super`) e `aggiungi_tutti` (conta la lunghezza di `v` e chiama `super`). Si aggiungono tre elementi con `aggiungi_tutti`. Quanto vale il contatore? Perché chi scrive la sottoclasse non può accorgersene leggendo l'interfaccia? Proponi una soluzione che resti giusta comunque sia scritta la classe madre.
>>> soluzione
**Il conto.** `aggiungi_tutti` conta $3$, poi la versione madre chiama tre volte `self.aggiungi`, che è quella nuova e conta ancora $3$. Il contatore vale $6$.
---
**Perché è invisibile.** L'interfaccia dice che cosa ottiene `aggiungi_tutti`, e tace su **come**. Se la madre inserisse gli elementi senza passare da `aggiungi`, il contatore varrebbe $3$. La sottoclasse dipende da una scelta interna, che può cambiare con il prossimo aggiornamento.
---
**La soluzione.** Comporre: una classe InsiemeContato **contiene** un Insieme e offre gli stessi due metodi. Il suo `aggiungi_tutti` conta $3$ e passa la richiesta all'insieme interno, che chiama il **proprio** `aggiungi`. Il contatore vale $3$ in ogni caso.
:::

## Hai capito? {#domande}

::: domanda Punto di partenza della ricerca di un metodo
Un metodo scritto nella classe madre chiama `self.colore()`. Quale versione risponde?
( ) Quella della classe madre, perché la chiamata è scritta lì. | Succederebbe se la scelta fosse fatta prima di eseguire.
(x) La prima che si trova salendo dalla classe dell'oggetto. | Il posto in cui è scritta la chiamata è indifferente.
( ) Quella scritta per ultima nel file. | L'ordine nel file è indifferente.
:::

::: domanda Garanzia indebolita in una sottoclasse
Un metodo di T garantisce una lista ordinata. Il metodo di S, che discende da T, restituisce gli stessi elementi in disordine e ci mette metà del tempo. S può sostituire T?
(x) No: chi si fida dell'ordine si troverebbe con risultati sbagliati. | Garantisce meno di T.
( ) Sì, perché il nome e i parametri sono uguali. | È ciò che controlla il linguaggio, ed è poco.
( ) Sì, perché è più veloce. | Una risposta sbagliata in fretta resta sbagliata.
:::

::: domanda Estensione con un tipo nuovo
Dodici funzioni chiamano `f.area()` su figure qualunque. Si aggiunge la classe Esagono, con la sua `area`. Quante delle dodici vanno cambiate?
( ) Dodici. | Succede quando ogni funzione chiede il tipo.
(x) Nessuna. | Mandano il segnale, e risponde la classe nuova.
( ) Una, quella che costruisce le figure. | Qualcuno dovrà costruire l'esagono, e nel testo quella funzione è fuori dalle dodici.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una chiamata cerca il metodo salendo dalla classe dell'oggetto, mentre il programma è in esecuzione.
- Così il codice vecchio funziona con classi scritte dopo.
- Per sostituire una classe bisogna chiedere al più quanto lei e garantire almeno quanto lei.
- «È un» suggerisce di discendere, «ha un» di contenere; per riusare codice conviene contenere.
:::

**Prima di questa lezione**: [Incapsulamento e invarianti](unit:oggetti-e-funzioni-1).

**Dopo questa lezione**: [Chiusure e funzioni pure](unit:oggetti-e-funzioni-3).

**Per approfondire**: B. Liskov, J. Wing, *A Behavioral Notion of Subtyping*, 1994; J. Bloch, *Effective Java*, 2018.
