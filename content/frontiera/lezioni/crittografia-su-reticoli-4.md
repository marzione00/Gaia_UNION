---
unit: crittografia-su-reticoli-4
titolo: Reticoli a moduli e ML-KEM
sottotitolo: Una tabella di polinomi al posto di una tabella di numeri, e lo scambio di chiavi che ne è nato
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Chiave pubblica di quattro megabyte
Il [cifrario di Regev](unit:crittografia-su-reticoli-3), con misure sicure, ha una chiave pubblica di oltre quattro milioni di byte e spende centinaia di byte per ogni bit. Un telefono che apre una pagina fa decine di scambi di chiavi, e ciascuno dovrebbe stare in un pacchetto o due di rete, circa $1400$ byte l'uno. Serve una riduzione di mille volte, senza perdere la protezione delle [equazioni con errori](unit:crittografia-su-reticoli-2). Dove si può risparmiare?
:::

Quasi tutto il peso sta nella tabella casuale dei coefficienti. Se la si potesse ricavare da poche righe, tutto il resto seguirebbe. Il sistema che ci riesce si chiama **ML-KEM**. È uno standard degli Stati Uniti dall'agosto del $2024$, e alla fine del $2026$ i principali programmi per navigare in rete lo usavano già per impostazione predefinita.

## L'idea in parole {#idea}

::: idea Un canone per moto contrario
In un canone tutte le voci cantano la stessa melodia, e ciascuna entra una battuta dopo la precedente. Per scrivere la partitura di otto voci basta un rigo solo, con l'istruzione «ripetere spostando». Il compositore può aggiungere una regola: quando la melodia finisce e ricomincia da capo, le note tornano **capovolte**, ciò che saliva scende. L'orecchio sente una trama ricchissima. Sul foglio c'è una riga.
:::

La tabella di ML-KEM è scritta così: ogni colonna è la precedente spostata in giù di un posto, e il numero che esce dal fondo rientra dall'alto con il segno cambiato.

L'analogia ha due limiti.

- Nella musica la regolarità è fatta per essere colta. In un cifrario è un rischio: una trama riconoscibile potrebbe aiutare chi attacca.
- Una melodia è scelta con cura. Qui le note sono tirate a sorte, e soltanto lo spostamento segue una regola.

## L'esperimento guidato {#esperimento}

A sinistra una tabella di otto righe, generata da otto numeri; il cursore accende una colonna. A destra i byte che viaggiano davvero, per le tre taglie dello standard.

::: previsione Numeri da scegliere
In ML-KEM-768 la tabella ha $768$ righe e $768$ colonne, divise in nove blocchi da $256\times256$. Ogni blocco è generato da una sola colonna. Di quante volte si riducono i numeri da scegliere?
( ) $3$ volte.
( ) $9$ volte.
(x) $256$ volte.
( ) $768$ volte.
>>> esito
$256$: da $589\,824$ numeri a $2304$. Anche quei $2304$ restano a casa, e si ricavano da un seme di $32$ byte con una funzione nota a tutti. Nella chiave pubblica resta soltanto il vettore $\vect t=A\vect s+\vect e$, più il seme.
:::

::: laboratorio reticoli
{"vista":"moduli","scelte":[{"nome":"ML-KEM-768","taglia":1},{"nome":"ML-KEM-512","taglia":0},{"nome":"ML-KEM-1024","taglia":2}]}
---
Scorri le colonne: quanti numeri arancioni ci sono nella colonna $3$? Togli la struttura e leggi quanti byte servirebbero. Poi confronta le tre taglie: quale grandezza cresce in proporzione esatta al numero dei blocchi per lato?
:::

Nella colonna $j$ i rientri sono $j$. Senza struttura la tabella di ML-KEM-768 peserebbe $885$ mila byte, contro i $1184$ dell'intera chiave pubblica.

## Il formalismo {#formalismo}

Una colonna di $n$ numeri si può leggere come un polinomio: $a_0+a_1x+\dots+a_{n-1}x^{n-1}$. Spostarla in giù di un posto significa moltiplicare per $x$.

::: definizione Anello dei polinomi modulo x alla n più uno
Sia $R_q$ l'insieme dei polinomi di grado minore di $n$ con coefficienti modulo $q$, in cui si somma e si moltiplica con la regola

$$x^n=-1.$$

In ML-KEM $n=256$ e $q=3329$.
:::

È una costruzione già vista per i [campi finiti](unit:gruppi-anelli-e-campi-finiti-3): là il polinomio da azzerare era irriducibile e si otteneva un campo, qui basta un [anello](unit:gruppi-anelli-e-campi-finiti-2).

::: lettura Matrice di un polinomio
{"w":420,"h":224,"items":[{"t":"rect","p":[26,40,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[39.5,58.5],"s":"4","size":13,"c":"muted"},{"t":"rect","p":[56,40,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[69.5,58.5],"s":"8","size":13,"c":"muted"},{"t":"rect","p":[86,40,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[99.5,58.5],"s":"1","size":13,"c":"muted"},{"t":"rect","p":[116,40,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[129.5,58.5],"s":"5","size":13,"c":"muted"},{"t":"rect","p":[146,40,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[159.5,58.5],"s":"2","size":13,"c":"muted"},{"t":"rect","p":[26,70,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[39.5,88.5],"s":"7","size":13,"c":"muted"},{"t":"rect","p":[56,70,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[69.5,88.5],"s":"1","size":13,"c":"muted"},{"t":"rect","p":[86,70,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[99.5,88.5],"s":"9","size":13,"c":"muted"},{"t":"rect","p":[116,70,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[129.5,88.5],"s":"3","size":13,"c":"muted"},{"t":"rect","p":[146,70,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[159.5,88.5],"s":"6","size":13,"c":"muted"},{"t":"rect","p":[26,100,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[39.5,118.5],"s":"2","size":13,"c":"muted"},{"t":"rect","p":[56,100,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[69.5,118.5],"s":"5","size":13,"c":"muted"},{"t":"rect","p":[86,100,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[99.5,118.5],"s":"8","size":13,"c":"muted"},{"t":"rect","p":[116,100,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[129.5,118.5],"s":"1","size":13,"c":"muted"},{"t":"rect","p":[146,100,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[159.5,118.5],"s":"4","size":13,"c":"muted"},{"t":"rect","p":[26,130,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[39.5,148.5],"s":"7","size":13,"c":"muted"},{"t":"rect","p":[56,130,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[69.5,148.5],"s":"3","size":13,"c":"muted"},{"t":"rect","p":[86,130,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[99.5,148.5],"s":"9","size":13,"c":"muted"},{"t":"rect","p":[116,130,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[129.5,148.5],"s":"5","size":13,"c":"muted"},{"t":"rect","p":[146,130,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[159.5,148.5],"s":"1","size":13,"c":"muted"},{"t":"rect","p":[26,160,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[39.5,178.5],"s":"6","size":13,"c":"muted"},{"t":"rect","p":[56,160,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[69.5,178.5],"s":"0","size":13,"c":"muted"},{"t":"rect","p":[86,160,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[99.5,178.5],"s":"4","size":13,"c":"muted"},{"t":"rect","p":[116,160,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[129.5,178.5],"s":"3","size":13,"c":"muted"},{"t":"rect","p":[146,160,27,27],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[159.5,178.5],"s":"7","size":13,"c":"muted"},{"t":"text","p":[100,26],"s":"matrice qualunque","size":14.5,"c":"ax"},{"t":"rect","p":[236,40,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[249.5,58.5],"s":"a₀","size":12,"c":"force","parte":"p"},{"t":"rect","p":[266,40,27,27],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[279.5,58.5],"s":"−a₄","size":12,"c":"accent","parte":"r"},{"t":"rect","p":[296,40,27,27],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[309.5,58.5],"s":"−a₃","size":12,"c":"accent","parte":"r"},{"t":"rect","p":[326,40,27,27],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[339.5,58.5],"s":"−a₂","size":12,"c":"accent","parte":"r"},{"t":"rect","p":[356,40,27,27],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[369.5,58.5],"s":"−a₁","size":12,"c":"accent","parte":"r"},{"t":"rect","p":[236,70,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[249.5,88.5],"s":"a₁","size":12,"c":"force","parte":"p"},{"t":"rect","p":[266,70,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[279.5,88.5],"s":"a₀","size":12,"c":"force","parte":"p"},{"t":"rect","p":[296,70,27,27],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[309.5,88.5],"s":"−a₄","size":12,"c":"accent","parte":"r"},{"t":"rect","p":[326,70,27,27],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[339.5,88.5],"s":"−a₃","size":12,"c":"accent","parte":"r"},{"t":"rect","p":[356,70,27,27],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[369.5,88.5],"s":"−a₂","size":12,"c":"accent","parte":"r"},{"t":"rect","p":[236,100,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[249.5,118.5],"s":"a₂","size":12,"c":"force","parte":"p"},{"t":"rect","p":[266,100,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[279.5,118.5],"s":"a₁","size":12,"c":"force","parte":"p"},{"t":"rect","p":[296,100,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[309.5,118.5],"s":"a₀","size":12,"c":"force","parte":"p"},{"t":"rect","p":[326,100,27,27],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[339.5,118.5],"s":"−a₄","size":12,"c":"accent","parte":"r"},{"t":"rect","p":[356,100,27,27],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[369.5,118.5],"s":"−a₃","size":12,"c":"accent","parte":"r"},{"t":"rect","p":[236,130,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[249.5,148.5],"s":"a₃","size":12,"c":"force","parte":"p"},{"t":"rect","p":[266,130,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[279.5,148.5],"s":"a₂","size":12,"c":"force","parte":"p"},{"t":"rect","p":[296,130,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[309.5,148.5],"s":"a₁","size":12,"c":"force","parte":"p"},{"t":"rect","p":[326,130,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[339.5,148.5],"s":"a₀","size":12,"c":"force","parte":"p"},{"t":"rect","p":[356,130,27,27],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[369.5,148.5],"s":"−a₄","size":12,"c":"accent","parte":"r"},{"t":"rect","p":[236,160,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[249.5,178.5],"s":"a₄","size":12,"c":"force","parte":"p"},{"t":"rect","p":[266,160,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[279.5,178.5],"s":"a₃","size":12,"c":"force","parte":"p"},{"t":"rect","p":[296,160,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[309.5,178.5],"s":"a₂","size":12,"c":"force","parte":"p"},{"t":"rect","p":[326,160,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[339.5,178.5],"s":"a₁","size":12,"c":"force","parte":"p"},{"t":"rect","p":[356,160,27,27],"c":"force","r":6,"vuoto":true,"parte":"p"},{"t":"text","p":[369.5,178.5],"s":"a₀","size":12,"c":"force","parte":"p"},{"t":"text","p":[310,26],"s":"matrice di un polinomio","size":14.5,"c":"ax"},{"t":"text","p":[100,212],"s":"25 numeri","size":15,"c":"muted"},{"t":"text","p":[310,212],"s":"5 numeri","size":15,"c":"force","parte":"p"}]}
---
$$a\cdot x^j=\parte{p}{\sum_{i<n-j}a_ix^{i+j}}-\parte{r}{\sum_{i\ge n-j}a_ix^{i+j-n}}$$

[p] sotto la diagonale : i coefficienti scivolati in giù di $j$ posti
[r] sopra la diagonale : quelli usciti dal fondo, rientrati con il segno cambiato perché $x^n=-1$
:::

::: definizione Apprendimento con errori su moduli
La tabella $A$ ha $k\times k$ elementi, e ciascuno è un polinomio di $R_q$ scelto a sorte. Il segreto $\vect s$ e gli errori $\vect e$ sono vettori di $k$ polinomi con coefficienti piccoli. Si pubblicano $A$ e

$$\vect t=A\vect s+\vect e.$$

Il problema è trovare $\vect s$, o distinguere $\vect t$ da un vettore casuale.
:::

Un polinomio fa il lavoro di $256$ equazioni e di $256$ incognite, e porta $256$ bit di messaggio invece di uno.

::: metodo Scambio di chiavi con ML-KEM
1. **Bruno** genera un seme, ne ricava $A$, sceglie $\vect s$ ed $\vect e$ piccoli, e pubblica il seme e $\vect t=A\vect s+\vect e$.
2. **Ada** tira a sorte un messaggio $m$ di $256$ bit. Da $m$ e dalla chiave pubblica ricava, con una funzione fissa, i vettori piccoli $\vect r,\vect e_1,e_2$ e la chiave comune $K$.
3. Spedisce $\vect u=A^{\mathsf T}\vect r+\vect e_1$ e $v=\vect t\cdot\vect r+e_2+\lceil q/2\rfloor\,m$, arrotondati a pochi bit per coefficiente.
4. **Bruno** calcola $v-\vect s\cdot\vect u$, legge $m$ coefficiente per coefficiente, **ripete** i passi di Ada e controlla che il risultato sia uguale a ciò che ha ricevuto. Se lo è ottiene $K$, altrimenti una chiave casuale che non corrisponde a nulla.
:::

È il cifrario di Regev con due modifiche. Al posto di sommare un gruppo di equazioni, Ada le combina con coefficienti piccoli $\vect r$ e aggiunge errori suoi. E la ripetizione finale chiude la porta ai [messaggi fabbricati](unit:crittografia-su-reticoli-3). Un meccanismo che consegna una chiave casuale, invece di un messaggio scelto, si chiama **incapsulamento**: da qui la sigla KEM.

::: legge Misure di ML-KEM
Lo standard FIPS 203 fissa tre taglie, diverse per il numero $k$ di polinomi per lato. In byte:

| | $k$ | Chiave pubblica | Messaggio cifrato | Chiave segreta | Decifratura sbagliata |
|---|---|---|---|---|---|
| ML-KEM-512 | $2$ | $800$ | $768$ | $1632$ | $2^{-138{,}8}$ |
| ML-KEM-768 | $3$ | $1184$ | $1088$ | $2400$ | $2^{-164{,}8}$ |
| ML-KEM-1024 | $4$ | $1568$ | $1568$ | $3168$ | $2^{-174{,}8}$ |

La chiave comune è sempre di $32$ byte.
:::

**La velocità.** Il numero $3329=13\cdot256+1$ è primo, e modulo $3329$ esistono radici $256$-esime dell'unità. Una [trasformata di Fourier](unit:trasformata-di-fourier-quantistica-1) fatta con quelle, al posto dei numeri complessi, trasforma il prodotto di due polinomi in prodotti quasi indipendenti: poche migliaia di operazioni invece di $65\,536$. Un intero scambio dura qualche decina di microsecondi, meno di quello con le curve ellittiche.

::: approfondimento Struttura algebrica e sicurezza
Un reticolo con una regola interna offre a chi attacca un appiglio in più. Per vent'anni nessuno ha saputo usarlo contro parametri come questi, e gli attacchi migliori trattano ML-KEM come un reticolo qualunque. Il $30$ novembre $2026$ Anthropic ha pubblicato un algoritmo quantistico che su alcune famiglie di reticoli strutturati diventa efficiente quando cresce il **grado** $n$ dei polinomi. In ML-KEM il grado è fermo a $256$, e per salire di sicurezza si aumenta $k$: la via aperta riguarda la direzione che lo standard non percorre. Un gruppo di ventuno crittografi, chiamato a valutarlo, ha concluso che contro ML-KEM-512 servirebbero più di $2^{1000}$ operazioni quantistiche, molto peggio degli attacchi noti. La loro raccomandazione: proseguire la migrazione, scegliere la taglia più alta sostenibile, costruire sistemi in cui l'algoritmo si possa **sostituire**. Chi legge più tardi controlli se la valutazione è cambiata.
:::

## Le dimostrazioni {#dimostrazione}

**La decifratura torna.** Sostituendo le definizioni,

$$v-\vect s\cdot\vect u=(A\vect s+\vect e)\cdot\vect r+e_2+\lceil q/2\rfloor m-\vect s\cdot(A^{\mathsf T}\vect r)-\vect s\cdot\vect e_1.$$

I termini $(A\vect s)\cdot\vect r$ e $\vect s\cdot(A^{\mathsf T}\vect r)$ sono uguali, perché entrambi sommano i prodotti $s_jA_{ij}r_i$. Resta

$$\lceil q/2\rfloor m+\bigl(\vect e\cdot\vect r+e_2-\vect s\cdot\vect e_1\bigr),$$

e la parentesi è un polinomio con coefficienti piccoli: somme di $2\cdot256k$ prodotti di numeri fra $-3$ e $3$, con segni che si compensano. $\square$

**Le misure.** Un coefficiente modulo $3329$ occupa $12$ bit, un polinomio $256\cdot12/8=384$ byte. La chiave pubblica contiene $k$ polinomi e un seme: $384k+32$. Nel messaggio i coefficienti di $\vect u$ sono arrotondati a $d_u$ bit e quelli di $v$ a $d_v$: $32(d_uk+d_v)$ byte, con $d_u=10$, $d_v=4$ per le prime due taglie e $11$, $5$ per la terza. $\square$

## Esempi svolti {#esempi}

::: esempio Prodotto con rientro
Modulo $17$ e con $x^4=-1$, calcola $(1+2x+3x^2+4x^3)(1+x)$.

**Il prodotto per $x$.** $x+2x^2+3x^3+4x^4=-4+x+2x^2+3x^3$.

**La somma.** $-3+3x+5x^2+7x^3$, cioè $14+3x+5x^2+7x^3$.
:::

::: esempio Scambio in miniatura
Con $q=97$, $n=4$, $k=1$: $a=35+80x+12x^2+61x^3$, $s=1-x^2+x^3$, $e=x-x^3$. Ada usa $r=x+x^2-x^3$, $e_1=1-x^3$, $e_2=-x+x^2$ e il messaggio $1011$. Segui lo scambio.

**Bruno.** $t=as+e=64+33x+13x^2+15x^3$.

**Ada.** $u=ar+e_1=8+83x+79x^2+56x^3$ e $v=tr+e_2+48m=53+61x+64x^2+30x^3$.

**La lettura.** $v-su=49+x+49x^2+49x^3$: vicino a $48$, a $0$, a $48$, a $48$. Il messaggio è $1011$.
:::

::: esempio Byte trasmessi in uno scambio
Quanti byte viaggiano in tutto con ML-KEM-768? Confronta con uno scambio su curva ellittica, che ne richiede $32$ per parte.

**Il conto.** $1184+1088=2272$, contro $64$: trentacinque volte tanto.

**La lettura.** Due chilobyte sono una piccola immagine. Il peso si sente dove i pacchetti sono minuscoli, come nei sensori e nelle carte.
:::

```python Lo scambio con le misure vere
import numpy as np

q, n, k, eta = 3329, 256, 3, 2
rng = np.random.default_rng(203)

def per(a, b):
    """Prodotto di polinomi con la regola x^256 = -1."""
    c = np.append(np.convolve(a, b), 0)
    return (c[:n] - c[n:]) % q

def piccolo():
    return rng.integers(0, 2, (n, eta)).sum(1) - rng.integers(0, 2, (n, eta)).sum(1)

scalare = lambda x, y: sum(per(a, b) for a, b in zip(x, y)) % q
arrotonda = lambda x, d: np.rint(q / 2**d * (np.rint(2**d / q * x) % 2**d)).astype(int)

A = [[rng.integers(0, q, n) for _ in range(k)] for _ in range(k)]
s = [piccolo() for _ in range(k)]
t = [(scalare(riga, s) + piccolo()) % q for riga in A]

m = rng.integers(0, 2, n)                                        # 256 bit tirati a sorte da Ada
r = [piccolo() for _ in range(k)]
u = [(scalare(colonna, r) + piccolo()) % q for colonna in zip(*A)]
v = (scalare(t, r) + piccolo() + (q + 1) // 2 * m) % q

for nome, U, V in (
    ("spedito intero", u, v),
    ("arrotondato a 10 e 4 bit", [arrotonda(x, 10) for x in u], arrotonda(v, 4)),
):
    w = (V - scalare(s, U)) % q
    letto = (abs(w - q / 2) < q / 4).astype(int)
    tremito = (w - (q + 1) // 2 * m + q // 2) % q - q // 2
    print(f"{nome:28} bit sbagliati {(letto != m).sum()},  tremito tipico {tremito.std():5.1f},  massimo {abs(tremito).max():3},  confine {q // 4}")
print("byte: chiave pubblica", 384 * k + 32, " messaggio", 32 * (10 * k + 4), " senza struttura", (n * k) ** 2 * 12 // 8)
>>> uscita
spedito intero               bit sbagliati 0,  tremito tipico  39.7,  massimo 137,  confine 832
arrotondato a 10 e 4 bit     bit sbagliati 0,  tremito tipico  76.9,  massimo 214,  confine 832
byte: chiave pubblica 1184  messaggio 1088  senza struttura 884736
```

Arrotondare i numeri spediti aggiunge tremito e risparmia un terzo dei byte. Il confine resta a più di dieci volte il valore tipico.

## Gli errori tipici {#errori}

::: errore Sigla scambiata per la sicurezza
Il numero $768$ conta le incognite, $256\cdot3$, ed è estraneo ai bit di sicurezza. Quella taglia è pensata per resistere quanto un cifrario con chiave da $192$ bit.
:::

::: errore Chiave privata riusata senza controllo
Chi riscrive ML-KEM e salta la ripetizione finale ottiene un programma più veloce, che supera tutte le prove di funzionamento. Un intruso gli manda messaggi appena alterati, osserva quali vengono accettati, e ricostruisce il segreto.
:::

::: errore Macchina quantistica per la difesa
ML-KEM gira su un telefono, o su una carta. «Post-quantum» descrive l'avversario da cui ci si difende. La [distribuzione quantistica di chiavi](unit:distribuzione-di-chiavi-bb84-1) è un'altra tecnica, con altre apparecchiature.
:::

## Esercizi {#esercizi}

::: esercizio Prodotto per x al quadrato [base]
Modulo $17$ e con $x^4=-1$, calcola $(2+x^2+5x^3)\cdot x^2$. Scrivi la matrice del polinomio $2+x^2+5x^3$.
>>> soluzione
**Il prodotto.** $2x^2+x^4+5x^5=-1-5x+2x^2$, cioè $16+12x+2x^2$.
---
**La matrice.** Le colonne sono i prodotti per $1$, $x$, $x^2$, $x^3$:

$$\begin{pmatrix}2&-5&-1&0\\0&2&-5&-1\\1&0&2&-5\\5&1&0&2\end{pmatrix}.$$
:::

::: esercizio Byte delle altre due taglie [base]
Ricava i byte della chiave pubblica e del messaggio cifrato di ML-KEM-512 e ML-KEM-1024.
>>> soluzione
**La prima.** $384\cdot2+32=800$ e $32(10\cdot2+4)=768$.
---
**La terza.** $384\cdot4+32=1568$ e $32(11\cdot4+5)=1568$.
:::

::: esercizio Ragione del segno meno [medio]
Con la regola $x^n=1$ i rientri avverrebbero senza cambio di segno. Mostra che allora, sostituendo $x=1$, l'equazione $t=as+e$ diventa un'equazione fra numeri, con incognita piccola. Perché è un difetto?
>>> soluzione
**La sostituzione.** Con $x^n=1$ il valore in $x=1$ è compatibile con somme e prodotti: $t(1)=a(1)s(1)+e(1)$ modulo $q$.
---
**La fuga.** $s(1)$ ed $e(1)$ sono somme dei coefficienti, numeri piccoli. Si provano pochi valori di $s(1)$ e si guarda quale lascia $e(1)$ piccolo: una notizia sul segreto è uscita, e per distinguere $t$ da un polinomio casuale basta.
---
**Il rimedio.** Con $x^n=-1$ il valore in $1$ non rispetta la regola, perché $1\ne-1$. Per $n$ potenza di due $x^n+1$ è irriducibile fra i polinomi a coefficienti interi, e scorciatoie di questo tipo mancano.
:::

::: esercizio Operazioni risparmiate [medio]
Moltiplicare due polinomi di $n$ coefficienti a mano richiede $n^2$ prodotti, con la trasformata circa $\tfrac32n\log_2n+2n$. Confronta per $n=256$. Quanti prodotti di polinomi servono per $\vect t=A\vect s+\vect e$ con $k=3$?
>>> soluzione
**Il confronto.** $65\,536$ contro $\tfrac32\cdot256\cdot8+512=3584$: diciotto volte meno.
---
**La tabella.** $k^2=9$ prodotti. In più, trasformando $\vect s$ una volta sola e scegliendo $A$ già trasformata, il costo scende ancora: lo standard fa proprio così.
:::

::: esercizio Attacco fermato dalla ripetizione [avanzato]
Nella [lezione precedente](unit:crittografia-su-reticoli-3) un intruso ricavava $\vect s$ mandando coppie fabbricate e ascoltando i bit letti. Mostra che in ML-KEM ogni coppia fabbricata gli restituisce una chiave inutile. Perché la sorte di Ada deve dipendere da $m$?
>>> soluzione
**Il controllo.** Bruno legge un messaggio $m'$, ne ricava $\vect r',\vect e_1',e_2'$ con la stessa funzione pubblica e ricostruisce la coppia. Se l'intruso ha alterato $\vect u$ o $v$, la ricostruzione è diversa, e Bruno lo sa.
---
**La risposta.** Restituisce una chiave ottenuta da un suo numero segreto e dal messaggio ricevuto: per l'intruso è una sequenza casuale, identica d'aspetto a una giusta. Nessun rifiuto esplicito, nessun bit che trapeli.
---
**La dipendenza.** Se Ada scegliesse $\vect r$ liberamente, Bruno non potrebbe ripetere i suoi passi. Facendo dipendere tutto da $m$, una coppia valida può essere costruita soltanto da chi conosceva già $m$: e a costui la risposta non insegna nulla. $\square$
:::

## Hai capito? {#domande}

::: domanda Origine del risparmio
Da dove viene la riduzione della chiave pubblica di ML-KEM rispetto al cifrario di Regev?
( ) Da un modulo $q$ più piccolo. | È lo stesso ordine di grandezza.
(x) Ogni blocco della tabella è generato da una colonna, e la tabella intera da un seme di $32$ byte. | La struttura sostituisce la trasmissione.
( ) Da una compressione dei dati, come per le immagini. | Numeri casuali non si comprimono.
:::

::: domanda Crescita della sicurezza
Come passa lo standard da una taglia alla successiva?
(x) Aumenta $k$, il numero dei polinomi per lato, e lascia $n=256$. | Gli stessi programmi servono tutte le taglie.
( ) Raddoppia il grado $n$ dei polinomi. | Il grado è fisso.
( ) Aumenta gli errori e lascia tutto il resto. | Cambiano poco, e soltanto nella prima taglia.
:::

::: domanda Significato di incapsulamento
Che cosa consegna ML-KEM ad Ada e Bruno?
( ) Il messaggio che Ada vuole spedire. | Il messaggio viaggia dopo, con un cifrario a chiave segreta.
( ) Una firma che prova l'identità di Ada. | Le firme sono compito di altri standard.
(x) Una chiave comune casuale di $32$ byte. | Con quella si cifra tutto il resto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una tabella generata da polinomi con la regola $x^n=-1$ si descrive con una colonna per blocco.
- ML-KEM è il cifrario di Regev con polinomi, coefficienti arrotondati e un controllo finale.
- Le chiavi pubbliche vanno da $800$ a $1568$ byte, e la chiave comune è di $32$.
- La trasformata di Fourier modulo $3329$ lo rende veloce quanto gli scambi di oggi.
- La struttura è un rischio noto e sorvegliato: conviene costruire sistemi in cui l'algoritmo si possa cambiare.
:::

**Prima di questa lezione**: [Cifrario di Regev](unit:crittografia-su-reticoli-3); [Gruppi, anelli, campi](unit:gruppi-anelli-e-campi-finiti-2).

**Dopo questa lezione**: [Minaccia quantistica e tempi di migrazione](unit:standard-e-migrazione-post-quantum-1).

**Per approfondire**: NIST, *Module-Lattice-Based Key-Encapsulation Mechanism Standard*, FIPS 203, 2024; J. Bos e altri, «CRYSTALS-Kyber: a CCA-secure module-lattice-based KEM», *IEEE European Symposium on Security and Privacy*, 2018; V. Lyubashevsky, «Basic lattice cryptography», 2024.
