---
unit: gruppi-anelli-e-campi-finiti-1
titolo: Gruppi di simmetria
sottotitolo: Girare un quadrato, capovolgere un materasso, scambiare tre oggetti: mosse diverse con la stessa grammatica
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Gruppo di Klein e gruppo ciclico
Un materasso rettangolare va cambiato di posizione ogni stagione, in modo da usarlo in tutti e quattro i modi possibili. Quattro gomme d'auto vanno fatte ruotare, in modo che ciascuna passi per tutti e quattro i posti. Esiste una regola unica da ripetere sempre uguale, senza segnarsi nulla?
:::

Per le gomme sì: ognuna passa al posto seguente, e in quattro turni il giro è completo. Per il materasso no. Le mosse che lo rimettono nel letto sono tre, più quella di lasciarlo dov'è, e ciascuna fatta due volte riporta alla posizione di partenza. Quattro posizioni in entrambi i casi, e due strutture diverse. La differenza sta nel modo in cui le mosse si **compongono**, e la matematica che la studia è la teoria dei gruppi.

## L'idea in parole {#idea}

::: idea Contano le mosse, e come si combinano
Una simmetria è una mossa che lascia l'oggetto uguale a prima. Facendone due di seguito si ottiene un'altra simmetria. Lasciare tutto fermo è una mossa anche quella. Ogni mossa si può disfare. Un insieme di mosse con queste proprietà è un **gruppo**. Le mosse possono riguardare un quadrato, un mazzo di carte o le ore di un orologio: ciò che conta è la tabella delle loro composizioni.
:::

Chi impara a comandare un robot scopre presto che «gira a destra, poi avanza» e «avanza, poi gira a destra» lo portano in posti diversi. Le mosse hanno una grammatica, e in quella grammatica l'ordine delle parole può cambiare la frase.

L'analogia ha due limiti.

- Un robot può muoversi in infiniti modi. Le simmetrie di un quadrato sono otto, e si possono elencare tutte.
- Per il robot conta anche la strada. Per una simmetria conta soltanto dove finisce ogni punto: un giro completo e lo stare fermi sono la stessa mossa.

## L'esperimento guidato {#esperimento}

::: previsione Non commutatività delle simmetrie del quadrato
Un quadrato si gira di un quarto e poi si ribalta attorno all'asse verticale. Si ottiene la stessa posizione ribaltando prima e girando dopo?
( ) Sì, le due mosse sono le stesse.
(x) No, le due posizioni sono diverse.
( ) Sì, ma soltanto per il quadrato.
( ) Dipende da quale vertice si guarda.
>>> esito
Con i vertici $A,B,C,D$ in senso orario, girare e poi ribaltare porta $A$ a sinistra; ribaltare e poi girare lo porta a destra. Per ottenere lo stesso risultato, dopo il ribaltamento bisogna girare **nel verso opposto**. È la regola che governa tutte le simmetrie dei poligoni.
:::

::: laboratorio gruppi
{"vista":"simmetrie","lati":4,"mosse":["r"],"scelte":[{"nome":"quadrato","lati":4,"mosse":["r"]},{"nome":"triangolo","lati":3,"mosse":["r"]},{"nome":"esagono","lati":6,"mosse":["r"]}]}
---
Premi le mosse una dopo l'altra. Quante volte bisogna girare per tornare all'inizio? Quante volte ribaltare? Prova «gira, ribalta» e «ribalta, gira» e confronta. Poi cerca due sequenze diverse e lunghe che lascino il quadrato nella stessa posizione.
:::

Qualunque sequenza, anche di dodici mosse, si riduce a una delle otto simmetrie del quadrato, o delle sei del triangolo. Si scrivono tutte con due lettere: $r$, girare di un vertice, e $s$, ribaltare. Girare quattro volte non cambia niente, $r^4=1$; ribaltare due volte nemmeno, $s^2=1$. Infine $r$ dopo $s$ vale quanto $s$ dopo il giro contrario.

## Il formalismo {#formalismo}

Le mosse si compongono scrivendo a sinistra quella fatta **dopo**, come per le funzioni: $s\,r$ significa «prima $r$, poi $s$».

::: definizione Gruppo
Un **gruppo** è un insieme $G$ con un'operazione $\cdot$ che a due elementi ne associa un terzo di $G$, tale che: $(a\cdot b)\cdot c=a\cdot(b\cdot c)$ per ogni $a,b,c$ (**associativa**); esiste un elemento **neutro** $1$ con $1\cdot a=a\cdot1=a$; ogni $a$ ha un **inverso** $a^{-1}$ con $a\cdot a^{-1}=a^{-1}\cdot a=1$.
:::

Nella definizione manca di proposito la richiesta $ab=ba$. Quando vale per ogni coppia il gruppo si dice **commutativo**, o abeliano. Le ore dell'orologio con la somma formano un gruppo commutativo; le simmetrie del quadrato, come si è visto, no.

::: legge Gruppo delle simmetrie di un poligono regolare
Il poligono regolare di $n$ lati ha $2n$ simmetrie: $1,r,\dots,r^{n-1}$ e $s,sr,\dots,sr^{n-1}$. Le regole di calcolo sono $r^n=1$, $s^2=1$ e $rs=sr^{-1}$. Il gruppo si chiama **diedrale** e si indica con $D_n$.
:::

::: lettura Due strade per la stessa posizione
{"w":420,"h":250,"items":[{"t":"poly","pts":[[56,94],[86,124],[56,154],[26,124]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[56,86],"s":"A","c":"force","size":17},{"t":"text","p":[99,130],"s":"B","c":"force2","size":17},{"t":"text","p":[56,174],"s":"C","c":"force3","size":17},{"t":"text","p":[13,130],"s":"D","c":"force4","size":17},{"t":"poly","pts":[[210,22],[240,52],[210,82],[180,52]],"close":true,"c":"ax","w":2.4,"parte":"a"},{"t":"text","p":[210,14],"s":"A","c":"force","size":17,"parte":"a"},{"t":"text","p":[253,58],"s":"D","c":"force4","size":17,"parte":"a"},{"t":"text","p":[210,102],"s":"C","c":"force3","size":17,"parte":"a"},{"t":"text","p":[167,58],"s":"B","c":"force2","size":17,"parte":"a"},{"t":"poly","pts":[[210,166],[240,196],[210,226],[180,196]],"close":true,"c":"ax","w":2.4,"parte":"b"},{"t":"text","p":[210,158],"s":"B","c":"force2","size":17,"parte":"b"},{"t":"text","p":[253,202],"s":"C","c":"force3","size":17,"parte":"b"},{"t":"text","p":[210,246],"s":"D","c":"force4","size":17,"parte":"b"},{"t":"text","p":[167,202],"s":"A","c":"force","size":17,"parte":"b"},{"t":"poly","pts":[[364,94],[394,124],[364,154],[334,124]],"close":true,"c":"ax","w":2.4},{"t":"text","p":[364,86],"s":"B","c":"force2","size":17},{"t":"text","p":[407,130],"s":"A","c":"force","size":17},{"t":"text","p":[364,174],"s":"D","c":"force4","size":17},{"t":"text","p":[321,130],"s":"C","c":"force3","size":17},{"t":"arrow","p":[96,100,162,66],"c":"force","w":3,"parte":"a"},{"t":"arrow","p":[258,66,324,100],"c":"force","w":3,"parte":"a"},{"t":"arrow","p":[96,148,162,182],"c":"force2","w":3,"parte":"b"},{"t":"arrow","p":[258,182,324,148],"c":"force2","w":3,"parte":"b"},{"t":"text","p":[118,68],"s":"s  ribalta","c":"force","size":15,"parte":"a"},{"t":"text","p":[304,68],"s":"r  gira","c":"force","size":15,"parte":"a"},{"t":"text","p":[112,190],"s":"r⁻¹  gira","c":"force2","size":15,"parte":"b"},{"t":"text","p":[310,190],"s":"s  ribalta","c":"force2","size":15,"parte":"b"}]}
---
$$\parte{a}{r\,s}=\parte{b}{s\,r^{-1}}$$

[a] $r\,s$ : la strada in alto: prima si ribalta, poi si gira in senso orario
[b] $s\,r^{-1}$ : la strada in basso: prima si gira in senso antiorario, poi si ribalta. L'arrivo è lo stesso
:::

Un gruppo finito si può scrivere tutto in una **tabella**: in riga $a$ e colonna $b$ sta $a\cdot b$. In ogni riga e in ogni colonna ciascun elemento compare esattamente una volta, come in un sudoku. Il motivo è che l'equazione $a\cdot x=b$ ha sempre una soluzione, $x=a^{-1}b$, e una sola.

| Oggetto | Mosse | Quante | Commutano? |
|---|---|---|---|
| orologio di $n$ ore | avanti di $k$ ore | $n$ | sì |
| rettangolo, materasso | mezzo giro, due ribaltamenti | $4$ | sì |
| quadrato | $r^k$ e $sr^k$ | $8$ | no |
| $n$ oggetti in fila | tutti gli scambi di posto, $S_n$ | $n!$ | no, da $n=3$ |

L'ultima riga è la più generale. Una mossa che riordina $n$ oggetti si chiama **permutazione**, e si scrive a cicli: $(1\,2\,3)$ manda $1$ in $2$, $2$ in $3$, $3$ in $1$. Numerando i vertici, ogni simmetria di un poligono diventa una permutazione. Per il triangolo le permutazioni dei tre vertici sono $3!=6$ e le simmetrie sono $6$: $D_3$ e $S_3$ sono lo stesso gruppo con due nomi.

::: approfondimento Évariste Galois e l'origine dei gruppi
La parola «gruppo», in questo senso, è di Évariste Galois, morto a vent'anni per un duello nel 1832. La sua domanda riguardava le equazioni. Per il secondo grado c'è una formula con la radice quadrata; nel Cinquecento se ne trovarono per il terzo e per il quarto; per il quinto nessuna, malgrado secoli di tentativi. Niels Abel aveva dimostrato che una formula generale è impossibile. Galois spiegò perché. Associò a ogni equazione il gruppo delle permutazioni delle sue soluzioni che rispettano tutte le relazioni fra esse, e mostrò che la formula con radici esiste quando quel gruppo si può smontare in pezzi commutativi. Quello delle cinque soluzioni di un'equazione generica resiste. Una domanda di algebra ha trovato risposta studiando simmetrie, e da allora il metodo è passato alla geometria, alla fisica delle particelle, alla cristallografia, dove i gruppi classificano i modi in cui gli atomi possono ripetersi nello spazio: $230$ in tutto.
:::

## Le dimostrazioni {#dimostrazione}

**Le simmetrie di un poligono sono $2n$.** Una simmetria è decisa da dove manda il vertice $A$, $n$ possibilità, e da quale dei due vicini di quella posizione diventa il posto di $B$, $2$ possibilità: poi tutto è obbligato. Al più $2n$. Le $2n$ mosse $r^k$ e $sr^k$ sono tutte diverse, perché le prime conservano il verso in cui si leggono i vertici e le seconde lo invertono. $\square$

**Neutro e inverso sono unici.** Se $e$ ed $e'$ sono neutri, $e=e\cdot e'=e'$. Se $b$ e $c$ sono inversi di $a$, $b=b(ac)=(ba)c=c$. L'associatività è servita nel passaggio centrale. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo simbolico nel gruppo diedrale
Nel quadrato, semplificare $r\,s\,r^2\,s\,r$.

**Si spostano le $s$ a sinistra.** $r^2s=sr^{-2}$, quindi $s\,r^2\,s=s\,s\,r^{-2}=r^{-2}$.

**Si raccoglie.** $r\cdot r^{-2}\cdot r=r^0=1$.

**Che cosa vuol dire.** Sei mosse che, fatte di seguito, lasciano il quadrato com'era. Il laboratorio lo conferma: gira, ribalta, gira, gira, ribalta, gira.
:::

::: esempio Tabella del gruppo di Klein
Le mosse sono $1$, $a$ (mezzo giro sul posto), $b$ (ribaltare per il lungo), $c$ (ribaltare per il corto).

**I quadrati.** $a^2=b^2=c^2=1$: ripetere una mossa qualsiasi porta soltanto avanti e indietro.

**I prodotti.** $ab=c$, $bc=a$, $ca=b$: due mosse diverse danno la terza.

**Il rimedio.** Nessuna mossa sola basta. Alternando $a$ e $b$ si visitano tutte: $1,a,c,b,1$. In autunno e primavera una mossa, in inverno ed estate l'altra.
:::

::: esempio Gruppo simmetrico su tre oggetti
Tre bicchieri in fila. La mossa $x$ scambia i primi due, la mossa $y$ gli ultimi due. Quali ordini si raggiungono?

**Si provano le composizioni.** $1,x,y,xy,yx,xyx$: sei, e $xyx=yxy$.

**Tutti.** $3!=6$: due scambi fra vicini bastano a generare ogni ordine.

**Dove serve.** Ordinare un elenco scambiando soltanto vicini è possibile per questo motivo, con qualunque numero di elementi.
:::

Il programma rappresenta le mosse come permutazioni e genera il gruppo partendo da poche.

```python Generare un gruppo
def dopo(p, q):
    """Prima q, poi p."""
    return tuple(p[x] for x in q)

def gruppo(*mosse):
    uno = tuple(range(len(mosse[0])))
    G, nuovi = {uno}, [uno]
    while nuovi:
        nuovi = [dopo(m, g) for g in nuovi for m in mosse if dopo(m, g) not in G]
        G |= set(nuovi)
    return G

r, s = (1, 2, 3, 0), (0, 3, 2, 1)
a, b = (2, 3, 0, 1), (1, 0, 3, 2)
print("quadrato", len(gruppo(r, s)), "gomme", len(gruppo(r)), "materasso", len(gruppo(a, b)))
print("rs, sr:", dopo(r, s), dopo(s, r))
print("r s r r s r:", dopo(r, dopo(s, dopo(r, dopo(r, dopo(s, r))))))
print("tre bicchieri", len(gruppo((1, 0, 2), (0, 2, 1))))
>>> uscita
quadrato 8 gomme 4 materasso 4
rs, sr: (1, 0, 3, 2) (3, 2, 1, 0)
r s r r s r: (0, 1, 2, 3)
tre bicchieri 6
```

Una permutazione è l'elenco dei posti d'arrivo: `r` manda il vertice $0$ nel posto $1$, e così via.

## Gli errori tipici {#errori}

::: errore Composizione letta da sinistra a destra
In $s\,r$ la prima mossa fatta è $r$. Alcuni libri usano la convenzione opposta: prima di confrontare due tabelle si controlla quale è in uso.
:::

::: errore Commutatività presupposta
$(ab)^2=a\,b\,a\,b$, e diventa $a^2b^2$ soltanto se $a$ e $b$ commutano. Allo stesso modo $(ab)^{-1}=b^{-1}a^{-1}$: chi si è messo calze e scarpe si toglie prima le scarpe.
:::

::: errore Posizioni confuse con operazioni
Gomme e materasso hanno quattro posizioni ciascuno. La struttura sta nella tabella: nella prima c'è una mossa che le visita tutte, nella seconda manca.
:::

## Esercizi {#esercizi}

::: esercizio Calcoli nel gruppo diedrale $D_3$ [base]
Nel gruppo $D_3$ calcola $r^2\cdot r^2$, $s\cdot sr$, $r\cdot s\cdot r$, e l'inverso di $sr$.
>>> soluzione
**I primi due.** $r^4=r$. $s\cdot s\cdot r=r$.
---
**Il terzo.** $rs=sr^{-1}$, quindi $rsr=s$.
---
**L'inverso.** $sr\cdot sr=s\,(rs)\,r=s\,s\,r^{-1}r=1$: $sr$ è inverso di se stesso. È un ribaltamento, attorno a un altro asse.
:::

::: esercizio Verifica degli assiomi di gruppo [base]
Di' se sono gruppi: gli interi con la somma; gli interi con il prodotto; i numeri pari con la somma; i numeri dispari con la somma; $\{1,-1\}$ con il prodotto.
>>> soluzione
**Sì.** Interi con la somma, neutro $0$, inverso $-a$. Pari con la somma. $\{1,-1\}$.
---
**No.** Interi con il prodotto: a $2$ manca l'inverso. Dispari con la somma: $1+1=2$ è fuori, e manca lo zero.
:::

::: esercizio Simmetrie delle lettere [medio]
Trova il gruppo delle simmetrie, giri e ribaltamenti, delle lettere maiuscole A, H, S, F, X, disegnate in modo regolare. Quali hanno la stessa struttura del materasso?
>>> soluzione
**F.** Soltanto la mossa nulla.
---
**A e S.** Due mosse: A ha il ribaltamento attorno all'asse verticale, S il mezzo giro.
---
**H.** Quattro: mezzo giro e due ribaltamenti. È il gruppo del materasso, detto di Klein.
---
**X.** Con i bracci perpendicolari e uguali ha tutte e otto le simmetrie del quadrato; con i bracci più stretti, quattro come H.
:::

::: esercizio Ordine di una permutazione [medio]
Una macchina riordina $6$ carte sempre allo stesso modo: la carta al posto $1$ va al $2$, quella al $2$ va all'$1$, la $3$ va al $4$, la $4$ al $5$, la $5$ al $3$, la $6$ resta. Dopo quante applicazioni il mazzo torna com'era?
>>> soluzione
**I cicli.** $(1\,2)(3\,4\,5)$, più un punto fermo.
---
**Il ritorno.** Il primo torna ogni $2$, il secondo ogni $3$: insieme ogni $6$, il minimo comune multiplo.
---
**Un'osservazione.** Con $8$ carte il massimo è $15$, dai cicli lunghi $3$ e $5$.
:::

::: esercizio Gruppi con elementi di ordine due [avanzato]
Dimostra che se in un gruppo $a^2=1$ per ogni elemento, il gruppo è commutativo. Poi mostra che un gruppo finito di questo tipo ha un numero di elementi che è una potenza di $2$.
>>> soluzione
**La prima parte.** $1=(ab)^2=abab$. Si moltiplica a sinistra per $a$ e a destra per $b$: $ab=a(abab)b=(a^2)\,ba\,(b^2)=ba$. $\square$
---
**Si cresce per raddoppi.** Sia $H$ un gruppo contenuto in $G$, e $x$ fuori da $H$. L'insieme $H\cup xH$ è ancora un gruppo, perché gli elementi commutano e $x^2=1$.
---
**Il conto.** $H$ e $xH$ sono disgiunti e ugualmente numerosi: il numero raddoppia. Partendo da $\{1\}$ si arriva a $G$ per raddoppi. $\square$
:::

## Hai capito? {#domande}

::: domanda Proprietà mancante di una struttura
Le frazioni positive minori o uguali a $1$, con il prodotto, soddisfano quasi tutte le richieste di un gruppo. Quale fallisce?
( ) Il risultato resta nell'insieme. | Il prodotto di due numeri fra $0$ e $1$ è ancora fra $0$ e $1$.
( ) L'elemento neutro. | È $1$, che appartiene all'insieme.
(x) L'inverso. | L'inverso di $\tfrac12$ è $2$, fuori dall'insieme.
:::

::: domanda Righe della tabella di un gruppo
In un gruppo con quattro elementi ogni riga della tabella contiene ciascun elemento una volta. Perché?
(x) L'equazione $ax=b$ ha una soluzione e una sola. | $x=a^{-1}b$.
( ) Perché il gruppo è commutativo. | Vale anche nei gruppi in cui l'ordine conta.
( ) È una coincidenza dei gruppi piccoli. | Vale per ogni gruppo.
:::

::: domanda Inverso di una composizione
Si applica prima $a$, poi $b$, poi $c$. Quale sequenza riporta all'inizio?
( ) Prima $a^{-1}$, poi $b^{-1}$, poi $c^{-1}$. | Funziona soltanto se le mosse commutano.
(x) Prima $c^{-1}$, poi $b^{-1}$, poi $a^{-1}$. | Si disfa per prima l'ultima mossa fatta.
( ) Ripetere $a$, $b$, $c$. | Andrebbe bene se la sequenza intera fosse inversa di se stessa.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un gruppo: comporre, stare fermi, disfare, senza badare alle parentesi.
- L'ordine può contare: nel quadrato $rs=sr^{-1}$.
- Stesso numero di elementi, strutture diverse: gomme e materasso.
- Per disfare una sequenza si parte dall'ultima mossa: $(ab)^{-1}=b^{-1}a^{-1}$.
:::

**Prima di questa lezione**: [Aritmetica delle classi di resto](unit:aritmetica-modulare-1).

**Dopo questa lezione**: [Gruppi, anelli, campi](unit:gruppi-anelli-e-campi-finiti-2).

**Per approfondire**: M. Livio, *L'equazione impossibile*; N. Carter, *Visual Group Theory*.
