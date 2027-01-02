---
unit: analisi-delle-componenti-principali-2
titolo: Componenti principali e autovettori
sottotitolo: Sessantaquattro quadretti, venti numeri: ricostruire con poche dosi
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Compressione di una cifra manoscritta
Una cifra scritta a mano è una griglia di otto per otto quadretti, quindi un punto in uno spazio con sessantaquattro dimensioni. Quasi tutto quello spazio è vuoto: una griglia di toni a caso non somiglia a nessuna cifra. Quanti numeri servono davvero per descriverne una?
:::

Se le cifre stessero vicino a un piano, ne basterebbero due. Stanno vicino a qualcosa di più ricco, e molto più povero di sessantaquattro. Le componenti principali trovano gli assi di quel qualcosa, in ordine di importanza.

## L'idea in parole {#idea}

::: idea Dipingere con poche tinte
Un pittore mescola migliaia di colori partendo da pochi tubetti. Per descrivere un colore basta dire le dosi: tre di rosso, una di bianco. Per le cifre i tubetti sono **figure**: una figura media, uguale per tutti, e poi delle correzioni, ognuna con zone da scurire e zone da schiarire. Una cifra diventa la ricetta delle sue dosi.
:::

Le componenti sono i tubetti migliori: con le prime $k$ si ricostruisce ogni cifra meglio che con qualunque altra scelta di $k$ figure.

L'analogia ha due limiti.

- Le dosi possono essere negative: si toglie colore, oltre che aggiungerne.
- I tubetti del pittore hanno un nome. Una componente è una macchia senza significato proprio: esiste perché conviene al conto.

## L'esperimento guidato {#esperimento}

::: previsione Classificazione con poche componenti
Il metodo del vicino più simile, usando tutti i $64$ quadretti, riconosce $193$ cifre su $200$. Se si danno al metodo soltanto le prime dieci dosi di ogni cifra, quante ne riconosce?
( ) Circa $30$, perché resta un sesto dei numeri.
( ) Circa $100$.
(x) $193$.
( ) Nessuna.
>>> esito
Con due dosi ne riconosce $111$, con cinque $173$, con dieci $193$, con venti $195$. Oltre un certo punto i numeri in più portano soprattutto le irregolarità della mano.
:::

::: laboratorio componenti
{"vista":"cifre"}
---
Parti da zero dosi e aggiungine una alla volta. A quante riconosci la cifra a occhio? Quale componente fa la differenza?
:::

## Il formalismo {#formalismo}

Si mettono i dati in una tabella $X$, una riga per esempio e una colonna per misura, già centrata.

::: lettura Componenti e punteggi
{"w":424,"h":212,"items":[{"t":"rect","p":[45.4,12.4,4.2,4.2],"c":"force3","r":1},{"t":"rect","p":[55.8,9.8,9.5,9.5],"c":"force3","r":1},{"t":"rect","p":[67.9,8.9,11.2,11.2],"c":"force3","r":1},{"t":"rect","p":[81.5,9.6,9.9,9.9],"c":"force3","r":1},{"t":"rect","p":[43.5,23.6,7.9,7.9],"c":"force3","r":1},{"t":"rect","p":[54.7,21.7,11.6,11.6],"c":"force3","r":1},{"t":"rect","p":[69.2,23.2,8.5,8.5],"c":"force3","r":1},{"t":"rect","p":[80.5,21.5,12.0,12.0],"c":"force3","r":1},{"t":"rect","p":[96.5,24.5,6.0,6.0],"c":"force3","r":1},{"t":"rect","p":[69.8,36.9,7.3,7.3],"c":"force3","r":1},{"t":"rect","p":[80.7,34.7,11.6,11.6],"c":"force3","r":1},{"t":"rect","p":[67.7,47.7,11.6,11.6],"c":"force3","r":1},{"t":"rect","p":[82.0,49.0,9.0,9.0],"c":"force3","r":1},{"t":"rect","p":[67.5,60.5,12.0,12.0],"c":"force3","r":1},{"t":"rect","p":[80.7,60.7,11.6,11.6],"c":"force3","r":1},{"t":"rect","p":[95.0,62.0,9.0,9.0],"c":"force3","r":1},{"t":"rect","p":[82.8,75.8,7.3,7.3],"c":"force3","r":1},{"t":"rect","p":[93.7,73.7,11.6,11.6],"c":"force3","r":1},{"t":"rect","p":[108.2,75.2,8.5,8.5],"c":"force3","r":1},{"t":"rect","p":[45.4,90.4,4.2,4.2],"c":"force3","r":1},{"t":"rect","p":[56.2,88.2,8.5,8.5],"c":"force3","r":1},{"t":"rect","p":[70.5,89.5,6.0,6.0],"c":"force3","r":1},{"t":"rect","p":[82.8,88.8,7.3,7.3],"c":"force3","r":1},{"t":"rect","p":[93.7,86.7,11.6,11.6],"c":"force3","r":1},{"t":"rect","p":[108.5,88.5,7.9,7.9],"c":"force3","r":1},{"t":"rect","p":[45.4,103.4,4.2,4.2],"c":"force3","r":1},{"t":"rect","p":[55.1,100.1,10.8,10.8],"c":"force3","r":1},{"t":"rect","p":[67.5,99.5,12.0,12.0],"c":"force3","r":1},{"t":"rect","p":[80.7,99.7,11.6,11.6],"c":"force3","r":1},{"t":"rect","p":[95.0,101.0,9.0,9.0],"c":"force3","r":1},{"t":"text","p":[80,130],"s":"originale","size":15,"c":"force3"},{"t":"rect","p":[190.0,10.0,9.0,9.0],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[202.1,9.1,10.8,10.8],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[215.8,9.8,9.5,9.5],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[230.9,11.9,5.2,5.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[178.2,24.1,6.7,6.7],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[189.3,22.3,10.4,10.4],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[202.8,22.8,9.5,9.5],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[215.3,22.3,10.4,10.4],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[229.6,23.6,7.9,7.9],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[178.5,37.5,6.0,6.0],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[190.8,36.9,7.3,7.3],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[203.6,36.5,7.9,7.9],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[215.1,35.1,10.8,10.8],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[230.2,37.1,6.7,6.7],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[191.9,50.9,5.2,5.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[202.6,48.5,9.9,9.9],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[214.7,47.7,11.6,11.6],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[230.9,50.9,5.2,5.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[203.2,62.2,8.5,8.5],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[215.6,61.5,9.9,9.9],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[229.8,62.9,7.3,7.3],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[192.4,77.4,4.2,4.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[203.8,75.8,7.3,7.3],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[217.2,76.2,6.7,6.7],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[229.6,75.5,7.9,7.9],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[243.2,76.2,6.7,6.7],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[190.0,88.0,9.0,9.0],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[202.8,87.8,9.5,9.5],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[216.2,88.2,8.5,8.5],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[228.1,87.1,10.8,10.8],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[242.0,88.0,9.0,9.0],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[190.0,101.0,9.0,9.0],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[202.1,100.1,10.8,10.8],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[214.9,99.9,11.2,11.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[228.1,100.1,10.8,10.8],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[242.8,101.8,7.3,7.3],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[257.4,103.4,4.2,4.2],"c":"force","r":1,"parte":"r"},{"t":"text","p":[214,130],"s":"5 dosi","size":15,"c":"force","parte":"r"},{"t":"rect","p":[323.3,9.3,10.4,10.4],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[335.7,8.7,11.6,11.6],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[349.3,9.3,10.4,10.4],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[365.4,12.4,4.2,4.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[312.1,24.1,6.7,6.7],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[323.1,22.1,10.8,10.8],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[337.0,23.0,9.0,9.0],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[348.7,21.7,11.6,11.6],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[364.1,24.1,6.7,6.7],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[325.9,37.9,5.2,5.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[337.2,36.2,8.5,8.5],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[349.1,35.1,10.8,10.8],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[336.1,48.1,10.8,10.8],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[349.3,48.3,10.4,10.4],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[326.4,64.4,4.2,4.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[335.7,60.7,11.6,11.6],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[348.7,60.7,11.6,11.6],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[362.8,61.8,9.5,9.5],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[338.9,76.9,5.2,5.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[352.4,77.4,4.2,4.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[361.9,73.9,11.2,11.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[377.1,76.2,6.7,6.7],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[324.9,88.8,7.3,7.3],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[339.4,90.4,4.2,4.2],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[350.9,88.8,7.3,7.3],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[361.5,86.5,12.0,12.0],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[376.9,88.8,7.3,7.3],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[323.1,100.1,10.8,10.8],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[335.7,99.7,11.6,11.6],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[348.5,99.5,12.0,12.0],"c":"force","r":1,"parte":"r"},{"t":"rect","p":[363.0,101.0,9.0,9.0],"c":"force","r":1,"parte":"r"},{"t":"text","p":[348,130],"s":"20 dosi","size":15,"c":"force","parte":"r"},{"t":"line","p":[96,178,340,178],"c":"muted","w":1.4},{"t":"rect","p":[102,178,16,27.7],"c":"force2","r":1,"parte":"t"},{"t":"rect","p":[126,165.4,16,12.6],"c":"force2","r":1,"parte":"t"},{"t":"rect","p":[150,178,16,19.6],"c":"force2","r":1,"parte":"t"},{"t":"rect","p":[174,178,16,13.6],"c":"force2","r":1,"parte":"t"},{"t":"rect","p":[198,178,16,5.3],"c":"force2","r":1,"parte":"t"},{"t":"rect","p":[222,178,16,2.7],"c":"force2","r":1,"parte":"t"},{"t":"rect","p":[246,164.1,16,13.9],"c":"force2","r":1,"parte":"t"},{"t":"rect","p":[270,162.2,16,15.8],"c":"force2","r":1,"parte":"t"},{"t":"rect","p":[294,178,16,14.3],"c":"force2","r":1,"parte":"t"},{"t":"rect","p":[318,168.0,16,10.0],"c":"force2","r":1,"parte":"t"},{"t":"text","p":[88,183],"s":"le dosi","size":15,"c":"force2","a":"end","parte":"t"}]}
---
Una cifra mai vista prima, rifatta con cinque e con venti dosi. Le barre sono le prime dieci, sopra e sotto lo zero.

$$S=\frac{X^{\mathsf T}X}{n-1}=\sum_k\lambda_ku_ku_k^{\mathsf T},\qquad \parte{t}{t_{ik}=x_i\cdot u_k},\qquad \parte{r}{\hat x_i=\bar x+\sum_{k\le q}t_{ik}\,u_k}$$

[t] punteggio, o dose : quanto della componente $k$ c'è nell'esempio $i$
[r] ricostruzione : la media più le prime $q$ dosi, ognuna per la sua figura
:::

I punteggi di due componenti diverse sono **scorrelati**: ogni dose dice qualcosa che le altre non sanno, almeno in linea retta.

::: legge Ottimalità delle componenti principali
Fra tutti i modi di scrivere gli esempi con $q$ figure e $q$ dosi, i primi $q$ autovettori danno l'errore quadratico medio più piccolo. Quell'errore è $\sum_{k>q}\lambda_k$, la varianza lasciata fuori.
:::

| dosi | varianza tenuta | errore per quadretto, cifre viste | cifre nuove |
|---|---|---|---|
| $0$ | nulla | $18{,}9$ | $18{,}8$ |
| $2$ | $28{,}5\%$ | $13{,}5$ | $13{,}1$ |
| $5$ | $54{,}5\%$ | $8{,}6$ | $8{,}6$ |
| $10$ | $74{,}1\%$ | $4{,}9$ | $5{,}0$ |
| $20$ | $90{,}2\%$ | $1{,}9$ | $2{,}1$ |
| $40$ | $99{,}0\%$ | $0{,}2$ | $0{,}3$ |

Le figure trovate su trecento cifre ricostruiscono quasi altrettanto bene duecento cifre mai viste. Sono figure delle cifre in generale.

**Come si calcolano.** La decomposizione ai valori singolari $X=U\Sigma V^{\mathsf T}$, che ha una [Fattorizzazione e approssimazione di rango ridotto](unit:decomposizione-ai-valori-singolari-2), dà ogni cosa in un colpo: le colonne di $V$ sono gli assi, $U\Sigma$ i punteggi, $\lambda_k=\tfrac{\sigma_k^2}{n-1}$. È anche il modo più preciso, perché evita di elevare al quadrato i dati. Se servono poche componenti di una tabella enorme si usa il **metodo delle potenze**: si parte da un vettore qualunque e lo si moltiplica per $S$ molte volte, riportandolo a lunghezza uno.

**Quante al massimo.** Le componenti con varianza sono al più $\min(p,\,n-1)$. Per le cifre sette autovalori sono nulli: ci sono quadretti sempre bianchi.

::: approfondimento Autofacce
Nel $1987$ Lawrence Sirovich e Michael Kirby mostrarono che una quarantina di numeri basta per ricostruire bene la fotografia di un volto; quattro anni dopo Matthew Turk e Alex Pentland usarono quelle dosi per riconoscere le persone. Le figure di base sembravano fantasmi, e furono chiamate *autovolti*. Il metodo mostrò presto un difetto istruttivo: le prime componenti descrivevano la **luce**, da destra o da sinistra, più che l'identità. La varianza maggiore era quella che interessava di meno.
:::

## Le dimostrazioni {#dimostrazione}

**L'errore è la varianza lasciata fuori.** Gli assi sono una base ortonormale: $x_i-\bar x=\sum_kt_{ik}u_k$. Togliendo le prime $q$ dosi resta $\sum_{k>q}t_{ik}u_k$, di lunghezza al quadrato $\sum_{k>q}t_{ik}^2$. Sommando sugli esempi e dividendo per $n-1$ si ha $\sum_{k>q}\lambda_k$. $\square$

**Nessun altro sottospazio fa meglio.** Dato un sottospazio di dimensione $q$, la ricostruzione migliore è la proiezione, e la varianza che tiene è $\sum_k\lambda_kw_k$, dove $w_k$ è il quadrato della proiezione di $u_k$. Vale $0\le w_k\le1$ e $\sum_kw_k=q$: il massimo è $\lambda_1+\dots+\lambda_q$. $\square$

**Le potenze trovano il primo asse.** Se $v=\sum_kc_ku_k$ con $c_1\ne0$, allora $S^mv=\sum_kc_k\lambda_k^mu_k=\lambda_1^m\Big(c_1u_1+\sum_{k>1}c_k\big(\tfrac{\lambda_k}{\lambda_1}\big)^mu_k\Big)$. Se $\lambda_2<\lambda_1$ la somma tra parentesi tende a $c_1u_1$, tanto più in fretta quanto più piccolo è $\tfrac{\lambda_2}{\lambda_1}$. $\square$

## Esempi svolti {#esempi}

::: esempio Ortogonalità e varianza conservata
Una nuvola in tre dimensioni ha autovalori $5$, $2$, $0{,}2$. Quanta varianza tiene il piano migliore, e quanto si sbaglia in media ricostruendo?

**La quota.** $\tfrac7{7{,}2}\approx 97{,}2\%$.

**L'errore.** In media il quadrato della distanza dal piano è $0{,}2$: una distanza tipica di $\sqrt{0{,}2}\approx 0{,}45$, contro $\sqrt{7{,}2}\approx 2{,}7$ dal centro.

**La lettura.** La nuvola è quasi un foglio. Il terzo asse è il suo spessore.
:::

::: esempio Risparmio di memoria
Diecimila cifre da $64$ numeri. Quanti numeri si scrivono con venti componenti? Quanto pesano le figure?

**Prima.** $640\,000$.

**Dopo.** $200\,000$ dosi, più $20\cdot64$ numeri per le figure e $64$ per la media: $201\,344$, meno di un terzo.

**La lettura.** Con cento cifre il risparmio ci sarebbe ancora, e più piccolo: $3344$ numeri invece di $6400$. Le figure si pagano una volta sola.
:::

::: esempio Rilevazione di anomalie
Come può aiutare una ricostruzione a scoprire che un'immagine **non** è una cifra?

**L'idea.** Le figure sono fatte per le cifre. Una cifra vera torna quasi uguale, con errore intorno a $2$ per quadretto usando venti dosi.

**L'intruso.** Una lettera, o una macchia, ha pezzi estranei alle venti figure, e il suo errore è molto più alto.

**La lettura.** È il controllo che mancava alla softmax, costretta a scegliere sempre una delle dieci classi.
:::

```python Il metodo delle potenze
from math import sqrt
from random import Random

caso = Random(6)
X = []
for _ in range(300):
    a, b = caso.gauss(0, 3), caso.gauss(0, 1.2)
    X.append([a + b, a - b, 0.5 * a, 2 * b])
X = [[v + caso.gauss(0, 0.3) for v in r] for r in X]
p, n = 4, len(X)
m = [sum(r[j] for r in X) / n for j in range(p)]
S = [[sum((r[j] - m[j]) * (r[k] - m[k]) for r in X) / (n - 1) for k in range(p)] for j in range(p)]
totale = sum(S[j][j] for j in range(p))

tenuta = 0
for q in range(1, 5):
    v = [1.0] * p
    for giro in range(1, 501):
        w = [sum(S[j][k] * v[k] for k in range(p)) for j in range(p)]
        l = sqrt(sum(c * c for c in w))
        w = [c / l for c in w]
        fermo = sum(abs(a - b) for a, b in zip(v, w)) < 1e-10
        v = w
        if fermo:
            break
    tenuta += l
    print(q, f"{l:7.3f} {tenuta / totale:.4f}", [round(c, 2) for c in v], giro)
    # si toglie l'asse trovato, e si ricomincia
    S = [[S[j][k] - l * v[j] * v[k] for k in range(p)] for j in range(p)]
>>> uscita
1  22.657 0.7382 [0.7, 0.62, 0.34, 0.09] 22
2   7.868 0.9945 [0.34, -0.48, -0.03, 0.81] 7
3   0.095 0.9976 [-0.2, 0.56, -0.71, 0.38] 104
4   0.074 1.0000 [-0.6, 0.28, 0.62, 0.43] 2
```

Le quattro misure nascono da due numeri nascosti più un poco di rumore. Gli autovalori lo rivelano: due grandi, due vicini a $0{,}09$, la varianza del rumore. L'ultima colonna conta i giri. Il terzo asse ne chiede più di cento, perché il suo autovalore e il quarto sono quasi uguali, e il metodo fatica a scegliere fra due direzioni che valgono lo stesso.

## Gli errori tipici {#errori}

::: errore Componenti calcolate anche sui dati di prova
Gli assi si imparano. Se si calcolano su tutti i dati, la prova ha già visto le risposte in parte. Si calcolano sui dati per imparare, e si applicano agli altri.
:::

::: errore Assenza di correlazione e indipendenza
Punti su una circonferenza hanno componenti scorrelate, e ognuna determina l'altra a meno del segno. Le componenti principali vedono soltanto legami in linea retta.
:::

::: errore Compressione confusa con significato
Dieci dosi ricostruiscono bene la cifra. La terza dose, da sola, può non corrispondere a nulla che si sappia nominare.
:::

## Esercizi {#esercizi}

::: esercizio Quote di varianza dagli autovalori [base]
Gli autovalori sono $6$, $3$, $0{,}6$, $0{,}3$, $0{,}1$. Trova la quota di varianza di ciascuno, quella tenuta con due componenti e l'errore quadratico medio della ricostruzione.
>>> soluzione
**Le quote.** La somma è $10$: $60\%$, $30\%$, $6\%$, $3\%$, $1\%$.
---
**Con due.** $90\%$, errore $0{,}6+0{,}3+0{,}1=1$.
:::

::: esercizio Proiezione e ricostruzione [base]
Media $(2,1,0)$, assi $u_1=\tfrac13(2,2,1)$ e $u_2=\tfrac13(-2,1,2)$. Trova le dosi di $(5,4,3)$ e la ricostruzione con due assi. Quanto si sbaglia?
>>> soluzione
**Le dosi.** Il punto centrato è $(3,3,3)$: $t_1=\tfrac{6+6+3}3=5$, $t_2=\tfrac{-6+3+6}3=1$.
---
**Il ritorno.** $5u_1+u_2=\tfrac13(8,11,7)$, quindi $(2+\tfrac83,1+\tfrac{11}3,\tfrac73)\approx(4{,}67;\,4{,}67;\,2{,}33)$.
---
**L'errore.** $27-25-1=1$, il quadrato della terza dose.
:::

::: esercizio Numero massimo di componenti [medio]
Dieci pazienti con ventimila geni ciascuno. Quante componenti possono avere varianza? Come si trovano senza costruire una tabella di quattrocento milioni di numeri?
>>> soluzione
**Quante.** Dieci punti centrati stanno in uno spazio di dimensione $9$.
---
**Come.** Si usa $XX^{\mathsf T}$, che è $10\times10$. Se $XX^{\mathsf T}a=\mu a$, allora $X^{\mathsf T}X(X^{\mathsf T}a)=\mu(X^{\mathsf T}a)$: gli assi sono i vettori $X^{\mathsf T}a$, riportati a lunghezza uno. È il trucco dei kernel.
:::

::: esercizio Convergenza del metodo delle potenze [medio]
Nel metodo delle potenze gli autovalori sono $10$ e $9$. Quanti giri servono perché la parte sbagliata si riduca di mille volte? E con $10$ e $2$?
>>> soluzione
**Vicini.** $0{,}9^m<10^{-3}$: $m\ge\tfrac{6{,}908}{0{,}1054}\approx 65{,}6$, sessantasei giri.
---
**Lontani.** $0{,}2^m<10^{-3}$: $m\ge4{,}3$, cinque giri.
:::

::: esercizio Segnale e rumore negli autovalori [avanzato]
I dati sono $x=As+e$: un segnale $s$ di dimensione $q$ con covarianza identità, e rumore $e$ di varianza $\tau^2$ uguale in ogni misura, indipendente dal segnale. Trova gli autovalori della covarianza di $x$. Quando le prime $q$ componenti ritrovano lo spazio del segnale? Che cosa cambia se una misura è molto più rumorosa delle altre?
>>> soluzione
**La covarianza.** $AA^{\mathsf T}+\tau^2I$: gli autovettori sono quelli di $AA^{\mathsf T}$, gli autovalori $\mu_k+\tau^2$ per i primi $q$ e $\tau^2$ per gli altri.
---
**Quando.** Se $A$ ha rango $q$, tutti i $\mu_k$ sono positivi, e le prime $q$ componenti generano esattamente lo spazio delle colonne di $A$.
---
**Rumori diversi.** La covarianza diventa $AA^{\mathsf T}+D$ con $D$ diagonale: la misura rumorosa ha tanta varianza propria, e un asse si gira verso di lei. Il metodo adatto è l'analisi fattoriale, che stima $D$ a parte.
:::

## Hai capito? {#domande}

::: domanda Stabilità delle componenti già calcolate
Passando da dieci a undici dosi, che cosa succede alle prime dieci?
(x) Restano uguali. | Gli assi sono perpendicolari: ogni dose si calcola senza le altre.
( ) Diminuiscono, per fare posto alla nuova. | L'undicesima aggiunge una correzione, e lascia il resto com'era.
( ) Si ricalcolano tutte. | Accadrebbe con figure che si sovrappongono, come in una regressione con colonne correlate.
:::

::: domanda Ricostruzione di un dato estraneo
Riduci a $8\times8$ la foto di un gatto e la ricostruisci con le venti figure delle cifre. Che cosa ottieni?
( ) Un messaggio d'errore. | Le dosi si calcolano per qualunque griglia di sessantaquattro numeri.
( ) Il gatto, un po' sfocato. | Le figure sono state scelte per le cifre, e lo spazio dei gatti è un altro.
(x) Una specie di cifra confusa, con un errore alto. | È la proiezione del gatto sullo spazio delle cifre.
:::

::: domanda Ridondanza delle misure
Venti dosi tengono il $90\%$ della varianza delle cifre. Che cosa rivela sui sessantaquattro quadretti?
(x) Che sono molto legati fra loro: quadretti vicini si scuriscono insieme. | Le covarianze permettono di raccontarne molti con pochi numeri.
( ) Che le cifre sono soltanto dieci. | Dieci classi, scritte in modi sempre diversi: le dosi raccontano anche quello.
( ) Che quarantaquattro sono sempre bianchi. | Quelli sempre bianchi sono sette.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Ogni esempio è la media più una somma di figure, ognuna con la sua dose.
- Gli autovettori della covarianza sono le figure migliori; l'errore è la somma degli autovalori scartati.
- Le dosi sono scorrelate e si aggiungono senza cambiare le altre.
- Dieci numeri riconoscono le cifre bene quanto sessantaquattro.
:::

**Dati**: E. Alpaydin, C. Kaynak, *Optical Recognition of Handwritten Digits*, UCI Machine Learning Repository, licenza CC BY 4.0.

**Prima di questa lezione**: [Direzione di massima varianza](unit:analisi-delle-componenti-principali-1); [Assi principali, inerzia, criterio di Sylvester](unit:teorema-spettrale-e-forme-quadratiche-3).

**Dopo questa lezione**: [Scelta del numero di componenti](unit:analisi-delle-componenti-principali-3).

**Per approfondire**: M. Turk, A. Pentland, «Eigenfaces for Recognition», *Journal of Cognitive Neuroscience*, 1991; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, capitolo 14.
