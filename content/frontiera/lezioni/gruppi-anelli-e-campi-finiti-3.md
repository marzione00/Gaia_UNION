---
unit: gruppi-anelli-e-campi-finiti-3
titolo: Costruzione di un campo finito
sottotitolo: Polinomi al posto dei numeri, un polinomio irriducibile al posto di un primo: così ogni byte si può dividere per un altro
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Aritmetica sui byte
Un byte ha $256$ valori. Per cifrare e per correggere errori si vorrebbe sommare, moltiplicare e **dividere** byte, ottenendo sempre un byte. Con i resti modulo $256$ la divisione fallisce: ogni numero pari è senza inverso. E $256$ è lontano dall'essere primo. Si può fare in un altro modo?
:::

Sì, cambiando il significato del prodotto. I byte si leggono come polinomi con coefficienti $0$ e $1$, si moltiplicano come polinomi, e si tiene il resto della divisione per un polinomio scelto bene. Nasce un campo con $256$ elementi, in cui ogni byte diverso da zero ha un inverso. Lo usano la cifratura che protegge le comunicazioni e i codici che permettono di leggere un disco graffiato. La costruzione si capisce già con quattro o con otto elementi.

## L'idea in parole {#idea}

::: idea Aggiungere un numero che manca
Fra i numeri reali $x^2=-1$ è senza soluzioni. Si inventa un simbolo $i$, si decide che $i^2=-1$, e nascono i numeri complessi. Con un campo di due soli elementi si fa lo stesso: $x^2=x+1$ è senza soluzioni in $\{0,1\}$, si aggiunge un simbolo che la soddisfa, e si calcola sostituendo $x^2$ con $x+1$ ogni volta che compare.
:::

Chi conta con le dita ha dieci simboli e la regola «dieci unità fanno una decina». Qui i simboli sono due, e la regola dice che cosa fare quando l'esponente diventa troppo grande: si riporta indietro, sommando ciò che il polinomio scelto prescrive.

L'analogia ha due limiti.

- Nella numerazione il riporto va verso sinistra. Qui la riduzione sposta termini verso destra, e i coefficienti si sommano modulo $2$, senza riporti.
- Il numero $i$ si può disegnare nel piano. Per il nuovo simbolo una figura manca, e resta la sua regola di calcolo, che è tutto ciò che serve.

## L'esperimento guidato {#esperimento}

::: previsione Ordini possibili di un campo finito
Per quali di questi numeri esiste un campo con quel numero di elementi: $4$, $6$, $8$, $9$, $10$?
( ) Per nessuno: devono essere primi.
(x) Per $4$, $8$ e $9$.
( ) Per tutti.
( ) Per $4$ e $8$ soltanto.
>>> esito
Esiste un campo con $q$ elementi se e solo se $q$ è una potenza di un numero primo: $4=2^2$, $8=2^3$, $9=3^2$. Con $6$ e con $10$ è impossibile, qualunque tabella si inventi. È uno dei risultati più netti dell'algebra.
:::

::: laboratorio gruppi
{"vista":"tabella","struttura":"F4*","scelto":1,"scelte":[{"nome":"campo di 4, prodotto senza lo zero","struttura":"F4*","scelto":1},{"nome":"campo di 4, somma","struttura":"F4+","scelto":2},{"nome":"campo di 8, somma","struttura":"F8+","scelto":5,"classi":true},{"nome":"campo di 8, prodotto senza lo zero","struttura":"F8*","scelto":1},{"nome":"resti per 8, prodotto","struttura":"Z8.","scelto":2}]}
---
Le parole di cifre sono i coefficienti: $101$ sta per $x^2+1$. Confronta la tabella del prodotto nel campo di $8$ con quella dei resti per $8$: in quale ogni riga contiene tutti gli elementi? Nella somma, che cosa si ottiene sommando un elemento a se stesso?
:::

La somma è l'operazione $\oplus$ cifra per cifra: ogni elemento è l'opposto di se stesso, e sottrarre è uguale a sommare. Il prodotto, senza lo zero, è un gruppo ciclico: ripetendo $x$ si percorrono tutti e sette gli elementi, $x,x^2,x+1,x^2+x,x^2+x+1,x^2+1,1$. Nei resti per $8$, invece, il $2$ moltiplicato per tutti i numeri dà quattro valori soltanto.

## Il formalismo {#formalismo}

Sia $p$ primo. I polinomi a coefficienti in $\mathbb Z_p$ si sommano, si moltiplicano e si dividono con il resto, come gli interi. Il ruolo dei numeri primi passa ai polinomi che resistono alla scomposizione.

::: definizione Polinomio irriducibile
Un polinomio di grado $k\ge1$ è **irriducibile** su $\mathbb Z_p$ se è impossibile scriverlo come prodotto di due polinomi di grado minore di $k$, con coefficienti in $\mathbb Z_p$.
:::

::: legge Campo con $p^k$ elementi
Sia $f$ irriducibile di grado $k$ su $\mathbb Z_p$. I polinomi di grado minore di $k$, con somma e prodotto calcolati modulo $f$, formano un campo con $p^k$ elementi, che si indica $\mathbb F_{p^k}$. Per ogni potenza di primo un campo così esiste, ed è uno solo a meno dei nomi. Il suo gruppo moltiplicativo è ciclico.
:::

Per i gradi $2$ e $3$ controllare l'irriducibilità è facile: basta che il polinomio sia privo di radici, perché una scomposizione avrebbe un fattore di primo grado. Su $\mathbb Z_2$ si provano $x=0$ e $x=1$. Dal quarto grado la prova è insufficiente: $x^4+x^2+1=(x^2+x+1)^2$ è senza radici, e si scompone.

::: lettura Un prodotto nel campo di otto elementi
{"w":420,"h":256,"items":[{"t":"text","p":[268,32],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[234,32],"s":"0","c":"force","size":19,"parte":"a"},{"t":"text","p":[200,32],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[302,32],"s":"x² + 1","c":"force","size":15,"a":"start","parte":"a"},{"t":"text","p":[268,56],"s":"0","c":"force2","size":19,"parte":"b"},{"t":"text","p":[234,56],"s":"1","c":"force2","size":19,"parte":"b"},{"t":"text","p":[200,56],"s":"1","c":"force2","size":19,"parte":"b"},{"t":"text","p":[302,56],"s":"x² + x","c":"force2","size":15,"a":"start","parte":"b"},{"t":"line","p":[114,64,286,64],"c":"muted","w":1.4},{"t":"text","p":[234,94],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[200,94],"s":"0","c":"force","size":19,"parte":"a"},{"t":"text","p":[166,94],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[302,94],"s":"copia · x","c":"force","size":15,"a":"start","parte":"a"},{"t":"text","p":[200,118],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[166,118],"s":"0","c":"force","size":19,"parte":"a"},{"t":"text","p":[132,118],"s":"1","c":"force","size":19,"parte":"a"},{"t":"text","p":[302,118],"s":"copia · x²","c":"force","size":15,"a":"start","parte":"a"},{"t":"line","p":[114,126,286,126],"c":"muted","w":1.4},{"t":"text","p":[268,156],"s":"0","c":"ax","size":19,"parte":"g"},{"t":"text","p":[234,156],"s":"1","c":"ax","size":19,"parte":"g"},{"t":"text","p":[200,156],"s":"1","c":"ax","size":19,"parte":"g"},{"t":"text","p":[166,156],"s":"1","c":"ax","size":19,"parte":"g"},{"t":"text","p":[132,156],"s":"1","c":"ax","size":19,"parte":"g"},{"t":"text","p":[302,156],"s":"somma","c":"ax","size":15,"a":"start","parte":"g"},{"t":"text","p":[234,180],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[200,180],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[166,180],"s":"0","c":"force4","size":19,"parte":"f"},{"t":"text","p":[132,180],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[302,180],"s":"riduci","c":"force4","size":15,"a":"start","parte":"f"},{"t":"text","p":[268,204],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[234,204],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[200,204],"s":"0","c":"force4","size":19,"parte":"f"},{"t":"text","p":[166,204],"s":"1","c":"force4","size":19,"parte":"f"},{"t":"text","p":[302,204],"s":"riduci","c":"force4","size":15,"a":"start","parte":"f"},{"t":"line","p":[114,212,286,212],"c":"muted","w":1.4},{"t":"text","p":[268,242],"s":"1","c":"force3","size":19,"parte":"r"},{"t":"text","p":[234,242],"s":"1","c":"force3","size":19,"parte":"r"},{"t":"text","p":[200,242],"s":"0","c":"force3","size":19,"parte":"r"},{"t":"text","p":[302,242],"s":"x + 1","c":"force3","size":15,"a":"start","parte":"r"}]}
---
$$\parte{a}{(x^2+1)}\cdot\parte{b}{(x^2+x)}=\parte{g}{x^4+x^3+x^2+x}\;\xrightarrow{\;\parte{f}{x^3=x+1}\;}\;\parte{r}{x+1}$$

[a] $101$ : il primo fattore, copiato una volta per ogni $1$ del secondo
[b] $110$ : il secondo fattore: dice di quanti posti spostare le copie
[g] $11110$ : la somma delle copie, cifra per cifra senza riporti: ha grado $4$, troppo alto
[f] $1011$ : il polinomio $x^3+x+1$: si somma, spostato, finché il grado scende sotto $3$
[r] $011$ : il resto, cioè il prodotto nel campo
:::

| Operazione | Con polinomi | Con parole di bit |
|---|---|---|
| somma e differenza | coefficienti modulo $2$ | `a ^ b` |
| moltiplicare per $x$ | tutti i gradi salgono di uno, poi si riduce | `a << 1`, poi `^ f` se serve |
| prodotto | somma di copie spostate | un ciclo sui bit di `b` |
| inverso | algoritmo di Euclide fra polinomi | oppure $a^{q-2}$ |

L'ultima riga usa il teorema di Lagrange: il gruppo moltiplicativo ha $q-1$ elementi, quindi $a^{q-1}=1$ e $a\cdot a^{q-2}=1$.

Quando $x$ genera tutto il gruppo, il polinomio si dice **primitivo**, e il campo si può scrivere come elenco di potenze. Moltiplicare diventa sommare esponenti modulo $q-1$, e una tabella di logaritmi sostituisce il ciclo sui bit. Con $x^3+x+1$ accade; con $x^4+x^3+x^2+x+1$, che pure è irriducibile, no: $x$ torna a $1$ dopo $5$ passi soltanto, e un generatore va cercato altrove, per esempio $x+1$.

::: approfondimento Campi finiti nello standard AES
Lo standard AES, adottato nel 2001 dopo una gara pubblica vinta dai belgi Joan Daemen e Vincent Rijmen, protegge buona parte del traffico su Internet e dei dischi. Lavora su byte, e li tratta come elementi di $\mathbb F_{256}$, costruito con il polinomio $x^8+x^4+x^3+x+1$. Uno dei suoi passi sostituisce ogni byte con il suo inverso nel campo, poi lo rimescola con una trasformazione semplice. L'inversione è l'ingrediente che rende difficile la vita a chi attacca: rispetto alle somme cifra per cifra si comporta nel modo più irregolare possibile, e questo si può dimostrare. Un altro passo moltiplica gruppi di quattro byte per una matrice a coefficienti nel campo. La matrice è scelta in modo che cambiando un byte in entrata cambino tutti e quattro in uscita. Una teoria nata per capire le equazioni è finita dentro ogni telefono.
:::

## Le dimostrazioni {#dimostrazione}

**Ogni elemento diverso da zero ha un inverso.** Sia $a\neq0$ di grado minore di $k$. Un divisore comune di $a$ e $f$ ha grado minore di $k$, e $f$ è irriducibile: è una costante. L'algoritmo di Euclide, che vale per i polinomi perché il grado del resto cala a ogni divisione, dà $u,v$ con $ua+vf=1$. Modulo $f$ si legge $ua=1$. $\square$

**Il numero di elementi è una potenza di primo.** Sia $F$ un campo finito. Sommando $1$ a se stesso si torna a $0$ dopo $p$ passi, e $p$ è primo, perché da $p=ab$ seguirebbe un prodotto nullo di elementi diversi da zero. $F$ contiene allora $\mathbb Z_p$, ed è uno spazio vettoriale su di esso. Se la sua dimensione è $k$, ogni elemento si scrive in un modo solo con $k$ coordinate in $\mathbb Z_p$: gli elementi sono $p^k$. $\square$

## Esempi svolti {#esempi}

::: esempio Costruzione di $\mathbb F_4$
Costruire $\mathbb F_4$ e la tabella del prodotto.

**Il polinomio.** $x^2+x+1$ in $0$ e in $1$ vale $1$: senza radici, quindi irriducibile. È l'unico di secondo grado.

**Gli elementi.** $0,1,x,x+1$, con $x^2=x+1$.

**I prodotti.** $x\cdot x=x+1$; $x(x+1)=x^2+x=1$; $(x+1)^2=x^2+1=x$. I due elementi nuovi sono uno l'inverso dell'altro.
:::

::: esempio Inverso con l'algoritmo di Euclide
Trovare l'inverso di $x^2+x$ in $\mathbb F_8$, con $f=x^3+x+1$.

**La divisione.** $x^3+x+1=(x+1)(x^2+x)+1$. Controllo: $(x+1)(x^2+x)=x^3+2x^2+x=x^3+x$.

**La lettura.** Modulo $f$ il primo membro è $0$, quindi $(x+1)(x^2+x)=1$, perché $-1=1$.

**Il risultato.** L'inverso è $x+1$: in bit, $110\cdot011=001$.
:::

::: esempio Costruzione di un campo di nove elementi
Su $\mathbb Z_3$, $x^2+1$ è irriducibile? Quanto fa $(x+1)(2x+1)$?

**Le radici.** $0^2+1=1$, $1+1=2$, $4+1=5\equiv2$: nessuna. È irriducibile, e in $\mathbb F_9$ vale $x^2=-1=2$.

**Il prodotto.** $2x^2+x+2x+1=2x^2+3x+1=2\cdot2+0+1=5\equiv2$.

**Un parallelo.** Sono i numeri complessi con parte reale e immaginaria in $\{0,1,2\}$.
:::

Il programma moltiplica in qualunque campo di caratteristica due, elenca le potenze di $x$, e riproduce un esempio dello standard AES.

```python Moltiplicare byte
def per(a, b, f):
    """Prodotto modulo il polinomio f, scritto in bit."""
    grado, r = f.bit_length() - 1, 0
    while b:
        if b & 1:
            r ^= a
        a, b = a << 1, b >> 1
        if a >> grado:
            a ^= f
    return r

def giro(a, f):
    x, elenco = a, [a]
    while x != 1:
        x = per(x, a, f)
        elenco.append(x)
    return elenco

F8, F16, AES = 0b1011, 0b11111, 0b100011011
print(*(f"{v:03b}" for v in giro(2, F8)))
print(f"{per(0b101, 0b110, F8):03b}", len(giro(2, F16)), len(giro(3, F16)))
print(hex(per(0x57, 0x83, AES)), len(giro(3, AES)))
print(all(any(per(a, b, AES) == 1 for b in range(256)) for a in range(1, 256)))
>>> uscita
010 100 011 110 111 101 001
011 5 15
0xc1 255
True
```

L'ultima riga conferma che ogni byte diverso da zero ha un inverso. Il generatore usato di solito per $\mathbb F_{256}$ è $3$, cioè $x+1$: percorre tutti e $255$ gli elementi.

## Gli errori tipici {#errori}

::: errore $\mathbb F_8$ identificato con $\mathbb Z_8$
Hanno lo stesso numero di elementi. In $\mathbb Z_8$ la somma $1+1$ vale $2$ e $2\cdot4=0$; in $\mathbb F_8$ $1+1=0$ e nessun prodotto di elementi diversi da zero si annulla.
:::

::: errore Somma con riporto
$011\oplus001=010$, e la somma di interi darebbe $100$. Nei campi di caratteristica due ogni cifra lavora da sola.
:::

::: errore Modulo riducibile
Modulo $x^2+1=(x+1)^2$ si ha $(x+1)^2=0$: è l'analogo di un modulo composto, e l'inverso di $x+1$ manca.
:::

## Esercizi {#esercizi}

::: esercizio Operazioni in $\mathbb F_8$ [base]
In $\mathbb F_8$ con $x^3=x+1$ calcola $110+011$, $010\cdot100$ e $111\cdot010$.
>>> soluzione
**La somma.** Cifra per cifra: $101$.
---
**Il primo prodotto.** $x\cdot x^2=x^3=x+1$: $011$.
---
**Il secondo.** $x(x^2+x+1)=x^3+x^2+x=x^2+1$: $101$.
:::

::: esercizio Test di irriducibilità [base]
Su $\mathbb Z_2$: $x^2+1$, $x^3+x^2+1$, $x^3+1$. Su $\mathbb Z_3$: $x^2+x+2$.
>>> soluzione
**$x^2+1$.** In $1$ vale $0$: si scompone, $(x+1)^2$.
---
**$x^3+x^2+1$.** Vale $1$ in $0$ e in $1$: irriducibile, di grado $3$.
---
**$x^3+1$.** In $1$ vale $0$: $(x+1)(x^2+x+1)$.
---
**Su $\mathbb Z_3$.** In $0,1,2$ vale $2,4\equiv1,8\equiv2$: irriducibile.
:::

::: esercizio Logaritmi in un campo finito [medio]
In $\mathbb F_8$ scrivi le potenze di $x$ da $x^0$ a $x^6$, e usale per calcolare $110\cdot111$ e l'inverso di $111$.
>>> soluzione
**Le potenze.** $001,010,100,011,110,111,101$.
---
**Il prodotto.** $110=x^4$, $111=x^5$: $x^9=x^2$, perché $x^7=1$. Risultato $100$.
---
**L'inverso.** $x^{-5}=x^2=100$. Controllo: $x^5\cdot x^2=x^7=1$.
:::

::: esercizio Automorfismo di Frobenius [medio]
Dimostra che in $\mathbb F_{2^k}$ vale $(a+b)^2=a^2+b^2$, e che ogni elemento ha una e una sola radice quadrata. Trova quella di $011$ in $\mathbb F_8$.
>>> soluzione
**Il quadrato.** Il termine misto è $2ab=ab+ab=0$. $\square$
---
**Una sola.** Se $a^2=b^2$, allora $(a+b)^2=0$, quindi $a+b=0$ e $a=b$. L'elevamento al quadrato è iniettivo su un insieme finito, perciò biunivoco. $\square$
---
**Il caso.** $011=x^3=x^{10}=(x^5)^2$: la radice è $111$.
:::

::: esercizio Numero di polinomi irriducibili [avanzato]
Conta i polinomi irriducibili di grado $2$ su $\mathbb Z_p$ con coefficiente direttivo $1$. Verifica la formula per $p=2$ e $p=3$.
>>> soluzione
**Tutti.** $x^2+bx+c$: $p^2$ polinomi.
---
**Quelli che si scompongono.** Sono i prodotti $(x-r)(x-s)$, dove l'ordine è irrilevante e la ripetizione permessa: $\binom{p+1}2=\tfrac{p(p+1)}2$.
---
**La differenza.** $p^2-\tfrac{p(p+1)}2=\tfrac{p(p-1)}2$. $\square$
---
**La verifica.** Per $p=2$ ce n'è uno, $x^2+x+1$. Per $p=3$ tre: $x^2+1$, $x^2+x+2$, $x^2+2x+2$. Il numero è sempre maggiore di zero, quindi $\mathbb F_{p^2}$ esiste per ogni primo.
:::

## Hai capito? {#domande}

::: domanda Esistenza di un campo con $12$ elementi
Esiste un campo con $12$ elementi?
( ) Sì, $\mathbb Z_{12}$. | In $\mathbb Z_{12}$ $3\cdot4=0$: è soltanto un anello.
( ) Sì, scegliendo bene un polinomio. | I polinomi di grado minore di $k$ su $\mathbb Z_p$ sono $p^k$, e $12$ è di un'altra forma.
(x) No, $12$ manca di essere una potenza di un primo. | Un campo finito è uno spazio vettoriale su $\mathbb Z_p$.
:::

::: domanda Caratteristica due
In $\mathbb F_{256}$ quanto vale $a+a$, per un byte $a$ qualsiasi?
(x) $0$ | I coefficienti si sommano modulo $2$.
( ) $2a$, che è un altro byte | In questo campo $2=0$.
( ) Dipende da $a$ | La somma cifra per cifra di due parole uguali è sempre zero.
:::

::: domanda Necessità dell'irriducibilità
Perché il polinomio $f$ deve essere irriducibile?
( ) Per avere il numero giusto di elementi. | Il numero dipende dal grado soltanto.
(x) Per dare un inverso a ogni elemento diverso da zero. | Se $f=gh$, nel quoziente $g\cdot h=0$.
( ) Per rendere commutativo il prodotto. | Lo è per qualunque $f$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un campo con $q$ elementi esiste se e solo se $q=p^k$, con $p$ primo.
- Si costruisce con i polinomi di grado minore di $k$, ridotti modulo un irriducibile.
- In $\mathbb F_{2^k}$ sommare è $\oplus$, e moltiplicare per $x$ è spostare i bit e ridurre.
- Il gruppo moltiplicativo è ciclico: un generatore trasforma prodotti in somme di esponenti.
:::

**Prima di questa lezione**: [Gruppi, anelli, campi](unit:gruppi-anelli-e-campi-finiti-2).

**Dopo questa lezione**: [Codici di Reed-Solomon e scambio di chiavi](unit:gruppi-anelli-e-campi-finiti-4).

**Per approfondire**: R. Lidl e H. Niederreiter, *Introduction to Finite Fields and their Applications*; J. Daemen e V. Rijmen, *The Design of Rijndael*.
