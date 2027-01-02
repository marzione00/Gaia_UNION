---
unit: spazi-complessi-e-prodotto-tensoriale-3
titolo: Fattorizzazione e decomposizione di Schmidt
sottotitolo: Dalla lista alla tabella e ritorno, e come riconoscere un prodotto
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Applicazione di una matrice senza costruirla
Venti sistemi a due stati, uniti, si descrivono con $2^{20}$ numeri, circa un milione. Un calcolatore li tiene in memoria senza fatica. La matrice di una trasformazione avrebbe però un milione di righe e un milione di colonne: mille miliardi di elementi. Come si applica la trasformazione senza scriverla mai?
:::

Quasi sempre la trasformazione tocca uno o due sistemi alla volta, e la sua matrice enorme è piena di zeri disposti con regolarità. Basta sapere quali numeri della lista parlano fra loro. Per scoprirlo conviene piegare la lista in una tabella: agire sul primo sistema diventa agire sulle righe, agire sul secondo diventa agire sulle colonne. La stessa piega permette di rispondere all'altra domanda pratica, se una lista sia il prodotto di due più corte.

## L'idea in parole {#idea}

::: idea Piegare la lista
La lista di un sistema composto è una tabella letta riga per riga. Ripiegandola si vede la struttura: ogni riga appartiene a uno stato del primo sistema, ogni colonna a uno stato del secondo. Una tabella con tutte le righe proporzionali fra loro è un prodotto. Una tabella che non lo è ha bisogno di più prodotti sommati, e la decomposizione ai valori singolari trova i meno possibili.
:::

Un quaderno a quadretti contiene le stesse cifre di una lunga striscia di carta. Sul quaderno però gli allineamenti si vedono, e una somma in colonna si fa in un attimo.

L'analogia ha due limiti.

- Il quaderno ha due direzioni. Con tre o più sistemi la tabella diventa un parallelepipedo, e poi un oggetto senza figura: la regola degli indici resta la stessa.
- Sulla striscia si può tagliare dove si vuole. Qui la piega va fatta esattamente alla lunghezza del secondo sistema, altrimenti righe e colonne perdono significato.

## L'esperimento guidato {#esperimento}

::: previsione Creazione di uno stato legato
Da $(1,0,0,0)$ si applica $H$ al primo sistema e poi una porta che scambia gli stati del secondo quando il primo è nel suo secondo stato. La lista finale è $\tfrac1{\sqrt2}(1,0,0,1)$. È un prodotto?
( ) Sì, perché si è partiti da un prodotto.
( ) Sì, di $\tfrac1{\sqrt2}(1,1)$ con se stesso.
(x) No.
( ) Dipende dalla fase.
>>> esito
Piegata, la lista è $\tfrac1{\sqrt2}\begin{pmatrix}1&0\\0&1\end{pmatrix}$, con determinante $\tfrac12$: le due righe non sono proporzionali. Il prodotto di $\tfrac1{\sqrt2}(1,1)$ con se stesso sarebbe $\tfrac12(1,1,1,1)$. La seconda porta collega i due sistemi, e un prodotto in ingresso può uscirne intrecciato.
:::

::: laboratorio circuiti
{"qubit":2,"porte":"H 1; CNOT 1 0","esempi":false,"strumenti":["ampiezze"]}
---
Avanza una porta alla volta e piega mentalmente le quattro barre in una tabella due per due. Dopo quale porta le righe smettono di essere proporzionali? Aggiungi poi una porta su un filo solo e controlla se la risposta cambia.
:::

Dopo $H$ la tabella è $\tfrac1{\sqrt2}\begin{pmatrix}1&0\\1&0\end{pmatrix}$, un prodotto; dopo la seconda porta non lo è più. Nessuna porta su un filo solo può rimediare: agisce sulle righe o sulle colonne con una matrice invertibile, e il rango della tabella resta $2$. Per sciogliere il legame serve un'altra porta che tocchi entrambi i fili. È una proprietà dell'algebra, e in fisica prende il nome di **entanglement**.

## Il formalismo {#formalismo}

Contiamo gli stati da zero. Se il primo sistema ha $m$ stati e il secondo $n$, la casella $(i,j)$ della tabella occupa nella lista il posto $k=i\cdot n+j$. Al contrario, $i$ e $j$ sono il quoziente e il resto della divisione di $k$ per $n$.

::: legge Azione sulla tabella dei coefficienti
Sia $C$ la tabella $m\times n$ della lista $\vect{c}$. La tabella di $(A\otimes B)\vect{c}$ è $A\,C\,B^{\mathsf T}$.
:::

::: lettura Righe da una parte, colonne dall'altra
{"w":430,"h":226,"items":[{"t":"rect","vuoto":true,"p":[30,30,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[48.0,53],"s":"c₀₀","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[70,30,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[88.0,53],"s":"c₀₁","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[110,30,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[128.0,53],"s":"c₁₀","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[150,30,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[168.0,53],"s":"c₁₁","size":15,"i":true,"c":"ax"},{"t":"arrow","p":[110,76,110,108],"c":"muted","w":2.4},{"t":"text","p":[136,96],"s":"piega","size":14,"c":"muted","a":"start"},{"t":"rect","vuoto":true,"p":[74,120,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[92.0,143],"s":"c₀₀","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[114,120,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[132.0,143],"s":"c₀₁","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[74,158,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[92.0,181],"s":"c₁₀","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[114,158,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[132.0,181],"s":"c₁₁","size":15,"i":true,"c":"ax"},{"t":"arrow","p":[40,124,40,190],"c":"force","w":3,"parte":"a"},{"t":"text","p":[22,162],"s":"A","size":19,"i":true,"c":"force","parte":"a"},{"t":"arrow","p":[76,210,150,210],"c":"force2","w":3,"parte":"b"},{"t":"text","p":[168,216],"s":"B","size":19,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[232,52],"s":"la lista, con due indici","size":14,"c":"muted","a":"start"},{"t":"text","p":[232,142],"s":"A combina le righe","size":15,"c":"force","a":"start","parte":"a"},{"t":"text","p":[232,178],"s":"B combina le colonne","size":15,"c":"force2","a":"start","parte":"b"}]}
---
$$(\parte{a}{A}\otimes\parte{b}{B})\,\parte{c}{\vect{c}}\quad\longleftrightarrow\quad \parte{a}{A}\;\parte{c}{C}\;\parte{b}{B}^{\mathsf T}$$

[c] $\vect{c},\,C$ : gli stessi numeri: in fila oppure piegati in tabella
[a] $A$ : agisce sul primo sistema, quindi combina le righe
[b] $B$ : agisce sul secondo, quindi combina le colonne
:::

Con $B=I$ basta calcolare $AC$: si applica $A$ a ogni colonna separatamente. La matrice grande scompare dal calcolo.

| Per $n$ sistemi a due stati | Con la matrice intera | Con la piega |
|---|---|---|
| numeri da conservare | $4^n$ | $2^n$ |
| moltiplicazioni per una porta su un sistema | $4^n$ | $2\cdot2^n$ |
| con $n=20$ | mille miliardi | due milioni |

**Riconoscere un prodotto.** Si seguono quattro passi.

1. Si piega la lista alla lunghezza del secondo sistema.
2. Si guarda se tutte le righe sono multiple di una stessa riga.
3. Se lo sono, quella riga è $\vect{b}$ e i multipli formano $\vect{a}$: la lista è $\vect{a}\otimes\vect{b}$.
4. Se non lo sono, si scompone la tabella ai valori singolari.

::: legge Decomposizione di Schmidt
Ogni vettore $\vect{c}$ di un sistema composto si scrive $\vect{c}=\sum_{k=1}^{r}\sigma_k\,\vect{u}_k\otimes\vect{w}_k$, con $\sigma_1\ge\dots\ge\sigma_r>0$, i $\vect{u}_k$ ortonormali fra loro e i $\vect{w}_k$ ortonormali fra loro. Il numero $r$ è il rango della tabella, e $\vect{c}$ è un prodotto esattamente quando $r=1$. Se $\lVert\vect{c}\rVert=1$, allora $\sum\sigma_k^2=1$.
:::

::: approfondimento Entropia di intreccio
Il rango dice se due sistemi sono legati, i valori $\sigma_k$ dicono quanto. Con $\sigma_1^2=0{,}999$ e $\sigma_2^2=0{,}001$ lo stato è quasi un prodotto; con $\sigma_1^2=\sigma_2^2=\tfrac12$ il legame è il più forte possibile fra due sistemi a due stati. I numeri $\sigma_k^2$ hanno somma $1$ e si comportano come probabilità, quindi si può misurarne la dispersione con l'entropia, la stessa che si usa per l'informazione. I programmi che simulano la materia sfruttano questo fatto: tagliano una lunga catena di particelle in due, tengono soltanto i $\sigma_k$ più grandi, e descrivono con pochi numeri stati che altrimenti ne chiederebbero più di quanti atomi ci siano sulla Terra.
:::

## Le dimostrazioni {#dimostrazione}

**La regola della tabella.** L'elemento $(i,j)$ di $(A\otimes B)\vect{c}$ è $\sum_{k,l}a_{ik}b_{jl}c_{kl}$, perché l'elemento di $A\otimes B$ che collega la casella $(k,l)$ alla casella $(i,j)$ è $a_{ik}b_{jl}$. Riordinando, $\sum_{k,l}a_{ik}\,c_{kl}\,(B^{\mathsf T})_{lj}=(ACB^{\mathsf T})_{ij}$. $\square$

**La decomposizione di Schmidt.** Scriviamo la decomposizione ai valori singolari della tabella, nella versione complessa: $C=\sum_k\sigma_k\vect{u}_k\vect{v}_k^\dagger$. L'elemento $(i,j)$ è $\sum_k\sigma_k(\vect{u}_k)_i\overline{(\vect{v}_k)_j}$. Ponendo $\vect{w}_k=\overline{\vect{v}_k}$, questo è l'elemento $(i,j)$ di $\sum_k\sigma_k\,\vect{u}_k\otimes\vect{w}_k$, e coniugare tutte le componenti conserva l'ortonormalità. La somma dei quadrati dei moduli di $C$ è $\sum\sigma_k^2=\lVert\vect{c}\rVert^2$. $\square$

**Le azioni locali conservano i $\sigma_k$.** Se $A$ e $B$ sono unitarie, $ACB^{\mathsf T}=\sum_k\sigma_k(A\vect{u}_k)(B\vect{w}_k)^{\mathsf T}$, con vettori ancora ortonormali: gli stessi valori singolari. Il legame fra due sistemi resta quindi immutato, qualunque cosa si faccia a ciascuno separatamente. $\square$

## Esempi svolti {#esempi}

::: esempio Fattorizzazione di una lista di quattro numeri
La lista $(0{,}36;\;0{,}48;\;0{,}48;\;0{,}64)$ è un prodotto di due liste da due?

**La piega.** $\begin{pmatrix}0{,}36&0{,}48\\0{,}48&0{,}64\end{pmatrix}$. La seconda riga è $\tfrac43$ della prima.

**I fattori.** $\vect{b}$ proporzionale a $(3,4)$, $\vect{a}$ proporzionale a $\left(1,\tfrac43\right)$, cioè anche a $(3,4)$. Con lunghezza uno: $(0{,}6;\;0{,}8)\otimes(0{,}6;\;0{,}8)$.
:::

::: esempio Dipendenza dalla scelta delle dimensioni
$\vect{c}=(1,2,2,4,3,6)$ descrive due sistemi. È un prodotto se il primo ha $3$ stati e il secondo $2$? E se il primo ne ha $2$ e il secondo $3$?

**Tre per due.** $\begin{pmatrix}1&2\\2&4\\3&6\end{pmatrix}$: righe proporzionali. $\vect{c}=(1,2,3)\otimes(1,2)$.

**Due per tre.** $\begin{pmatrix}1&2&2\\4&3&6\end{pmatrix}$: righe con rapporti $4,\tfrac32,3$. Nessun prodotto.

**La lettura.** Essere un prodotto riguarda la lista **insieme** alla divisione in sistemi. La stessa fila di numeri può descrivere due parti indipendenti o due parti legate, secondo dove si traccia il confine.
:::

::: esempio Decomposizione di Schmidt di uno stato massimamente legato
Trovare la decomposizione di Schmidt di $\vect{c}=\tfrac12(1,1,1,-1)$.

**La tabella.** $C=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, con righe ortogonali e $C^{\mathsf T}C=\tfrac12I$.

**I valori.** $\sigma_1=\sigma_2=\tfrac1{\sqrt2}$: il massimo legame, come per $\tfrac1{\sqrt2}(1,0,0,1)$.

**La scrittura.** Prendendo $\vect{u}_1=(1,0)$ e $\vect{u}_2=(0,1)$: $\vect{c}=\tfrac1{\sqrt2}(1,0)\otimes\tfrac{(1,1)}{\sqrt2}+\tfrac1{\sqrt2}(0,1)\otimes\tfrac{(1,-1)}{\sqrt2}$. I due stati diversi di cui si è parlato differiscono per una porta $H$ sul secondo sistema, un'azione locale: per questo i valori coincidono.
:::

```python Una porta su un sistema, senza la matrice grande
from math import sqrt

H = [[1 / sqrt(2), 1 / sqrt(2)], [1 / sqrt(2), -1 / sqrt(2)]]
I = [[1, 0], [0, 1]]
conta = 0

def kron(A, B):
    return [[a * b for a in ra for b in rb] for ra in A for rb in B]

def intera(A, k, n, c):
    global conta
    M = [[1]]
    for q in range(n):
        M = kron(M, A if q == k else I)
    conta += len(M) ** 2
    return [sum(a * x for a, x in zip(r, c)) for r in M]

def piegata(A, k, n, c):
    global conta
    passo = 2 ** (n - 1 - k)               # distanza fra i due numeri che si parlano
    c = list(c)
    for i in range(2 ** n):
        if (i // passo) % 2 == 0:
            x, y = c[i], c[i + passo]
            c[i], c[i + passo] = A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y
            conta += 4
    return c

for n in (2, 5, 8):
    c = [1.0] + [0.0] * (2 ** n - 1)
    d, costi = list(c), []
    for metodo in (intera, piegata):
        v, conta = list(c), 0
        for k in range(n):                            # H su ogni sistema
            v = metodo(H, k, n, v)
        costi.append((conta, [round(x, 9) for x in v]))
    print(n, costi[0][1] == costi[1][1], costi[0][0], costi[1][0], costi[1][1][-1])
>>> uscita
2 True 32 16 0.5
5 True 5120 320 0.176776695
8 True 524288 4096 0.0625
```

## Gli errori tipici {#errori}

::: errore Lunghezza errata delle righe
La lunghezza di ogni riga è il numero di stati del **secondo** sistema. Con sistemi uguali l'errore passa inosservato; con sistemi diversi rovina tutto, come nell'esempio dei sei numeri.
:::

::: errore Coniugazione al posto della trasposizione
Nella regola $ACB^{\mathsf T}$ compare la trasposta semplice. Con numeri complessi, usare $B^\dagger$ significa applicare al secondo sistema la matrice $\bar B$.
:::

::: errore Indipendenza dedotta dagli zeri
$\tfrac1{\sqrt2}(1,0,0,1)$ ha due zeri ed è legatissimo; $(0,0,5,-5)$ ne ha due ed è un prodotto. Conta la disposizione nella tabella.
:::

## Esercizi {#esercizi}

::: esercizio Corrispondenza fra indici e posizione [base]
Il primo sistema ha $4$ stati, il secondo $5$. Dove si trova nella lista la casella $(2,3)$? Quale casella occupa il posto $17$? Si conta da zero.
>>> soluzione
**Il posto.** $2\cdot5+3=13$.
---
**La casella.** $17=3\cdot5+2$: riga $3$, colonna $2$.
:::

::: esercizio Applicazione di $X\otimes H$ a una tabella [base]
Calcola $(X\otimes H)\vect{c}$ per $\vect{c}=(1,1,2,0)$, usando la tabella.
>>> soluzione
**La tabella.** $C=\begin{pmatrix}1&1\\2&0\end{pmatrix}$.
---
**Le righe.** $X$ le scambia: $\begin{pmatrix}2&0\\1&1\end{pmatrix}$.
---
**Le colonne.** $H$ su ogni riga: $\tfrac1{\sqrt2}\begin{pmatrix}2&2\\2&0\end{pmatrix}$, cioè $\sqrt2\,(1,1,1,0)$.
:::

::: esercizio Riconoscimento di liste prodotto [medio]
Quali di queste liste sono prodotti di due sistemi a due stati: $(1,i,i,-1)$; $(1,i,-i,1)$; $(1,i,i,1)$?
>>> soluzione
**La prima.** $1\cdot(-1)=-1$ e $i\cdot i=-1$: sì. La seconda riga è $i$ volte la prima, quindi $(1,i)\otimes(1,i)$.
---
**La seconda.** $1\cdot1=1$ e $i\cdot(-i)=1$: sì. La seconda riga è $-i$ volte la prima: $(1,-i)\otimes(1,i)$.
---
**La terza.** $1$ e $i\cdot i=-1$: no.
:::

::: esercizio Valori di Schmidt diversi [medio]
Trova i valori di Schmidt di $\vect{c}=\tfrac1{\sqrt{50}}(3,0,4,5)$. Il legame è forte o debole?
>>> soluzione
**La tabella.** $\tfrac1{\sqrt{50}}\begin{pmatrix}3&0\\4&5\end{pmatrix}$, la matrice già decomposta nella stazione precedente.
---
**I valori.** $\tfrac{3\sqrt5}{\sqrt{50}}=\tfrac3{\sqrt{10}}$ e $\tfrac{\sqrt5}{\sqrt{50}}=\tfrac1{\sqrt{10}}$. I quadrati sono $0{,}9$ e $0{,}1$, con somma $1$.
---
**Il giudizio.** Il legame esiste ed è lontano dal massimo, che chiederebbe $0{,}5$ e $0{,}5$. Lo stato somiglia al prodotto del primo strato, che ne spiega nove decimi.
:::

::: esercizio Porta di scambio e trasposizione [avanzato]
La porta di scambio $S$ manda $\vect{a}\otimes\vect{b}$ in $\vect{b}\otimes\vect{a}$. Che cosa fa alla tabella? Trova i suoi autovalori su due sistemi a due stati, con le dimensioni degli autospazi.
>>> soluzione
**La tabella.** $a_ib_j$ va nel posto $(j,i)$: $C$ diventa $C^{\mathsf T}$, e per linearità vale per ogni tabella.
---
**Gli autovalori.** Applicata due volte dà l'identità, quindi $\lambda=\pm1$.
---
**Gli autospazi.** $C^{\mathsf T}=C$: matrici simmetriche, dimensione $3$. $C^{\mathsf T}=-C$: multipli di $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, dimensione $1$.
---
**Il senso.** Lo stato antisimmetrico $\tfrac1{\sqrt2}(0,1,-1,0)$ è unico, ed è legato al massimo. In fisica descrive due elettroni con spin opposti nello stesso orbitale.
:::

## Hai capito? {#domande}

::: domanda Invarianza dei valori di Schmidt
Due sistemi sono in uno stato con due valori di Schmidt diversi da zero. Si applica una porta unitaria soltanto al primo. Lo stato può diventare un prodotto?
( ) Sì, scegliendo la porta adatta. | Qualunque unitaria sul primo combina le righe conservando il rango.
(x) No. | I valori di Schmidt restano gli stessi sotto ogni azione locale unitaria.
( ) Sì, ma soltanto con la porta $H$. | $H$ è una unitaria come le altre.
:::

::: domanda Costo di una porta locale
Si applica una porta su un sistema a due stati, dentro un insieme di trenta. Quante coppie di numeri vengono modificate?
( ) Una sola. | Il sistema toccato è uno, e la sua azione si ripete per ogni stato degli altri.
( ) Trenta. | I numeri della lista sono $2^{30}$, molti di più.
(x) $2^{29}$ | Ogni coppia unisce due caselle che differiscono soltanto per lo stato di quel sistema.
:::

::: domanda Proporzionalità delle righe e fattorizzazione
Nella tabella di uno stato la seconda riga è $i$ volte la prima, che è diversa da zero. Che cosa si conclude?
(x) È un prodotto, con primo fattore proporzionale a $(1,i)$. | $c_{2j}=i\,c_{1j}$: la prima riga è $\vect{b}$ e i multipli danno $\vect{a}$.
( ) È intrecciato, perché compare un numero complesso. | I numeri complessi sono ammessi come multipli.
( ) È un prodotto, con secondo fattore proporzionale a $(1,i)$. | I multipli delle righe appartengono al primo sistema.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La casella $(i,j)$ sta al posto $i\cdot n+j$: la lista è una tabella letta per righe.
- $(A\otimes B)\vect{c}$ corrisponde ad $ACB^{\mathsf T}$, e la matrice grande si evita.
- È un prodotto quando la tabella ha rango $1$.
- La decomposizione di Schmidt è quella ai valori singolari della tabella, e misura il legame.
- Azioni separate sui due sistemi lasciano invariato il legame.
:::

**Prima di questa lezione**: [Prodotto hermitiano e matrici unitarie](unit:spazi-complessi-e-prodotto-tensoriale-2) e [Fattorizzazione e approssimazione di rango ridotto](unit:decomposizione-ai-valori-singolari-2).

**Dopo questa lezione**: [Registri di qubit e porta di Hadamard](unit:spazi-complessi-e-prodotto-tensoriale-4).

**Per approfondire**: M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, la sezione sulla decomposizione di Schmidt; G. Golub e C. Van Loan, *Matrix Computations*, sul prodotto di Kronecker.
