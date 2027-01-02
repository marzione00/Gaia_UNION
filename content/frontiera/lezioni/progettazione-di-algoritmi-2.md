---
unit: progettazione-di-algoritmi-2
titolo: Programmazione dinamica
sottotitolo: Una tabella in cui ogni casella si calcola una volta sola, e l'ultima è la risposta
volume: Logimachina, galassia dell'informatica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Distanza di modifica fra parole
Scrivi «gelatto» e il telefono propone «gelato». Per farlo misura **quanto** le due parole si somigliano: il minimo numero di lettere da aggiungere, togliere o cambiare per passare dall'una all'altra. Fra due parole di dieci lettere i modi di trasformare la prima nella seconda sono più di otto milioni, e fra due pagine un numero con migliaia di cifre. Il telefono risponde per ogni parola del vocabolario in un istante. Come fa a trovare il migliore senza provarli?
:::

I modi sono tantissimi, ma i **sottoproblemi** diversi sono pochi: «le prime tre lettere dell'una e le prime quattro dell'altra» torna in un'infinità di strade. Basta risolverlo una volta e ricordare il risultato.

## L'idea in parole {#idea}

::: idea Il viaggio e la tappa intermedia
Per andare da Milano a Palermo il più in fretta possibile passando per Roma, la parte da Milano a Roma deve essere **a sua volta** la più veloce. Se ne esistesse una migliore la useresti, e il viaggio intero migliorerebbe. Quindi, se qualcuno ha già calcolato i tempi migliori per ogni città fino a Roma, ti basta sommare l'ultimo tratto e scegliere.
:::

È il **principio di ottimalità**: una soluzione migliore è fatta di pezzi migliori. Quando vale, si comincia dai problemi più piccoli, si scrivono le risposte in una tabella, e ogni casella nuova si calcola guardando poche caselle già piene.

L'analogia ha due limiti.

- Le tappe di un viaggio sono luoghi sulla carta. Qui i sottoproblemi vanno **inventati**, ed è la parte difficile: «i primi $i$ oggetti con capienza $c$» è una scelta di chi progetta.
- Se il viaggio ha un solo serbatoio di benzina, la parte più veloce fino a Roma può lasciarti a secco. Il principio cade quando i pezzi si influenzano, e si ripara aggiungendo l'informazione che manca.

## L'esperimento guidato {#esperimento}

::: previsione Zaino con oggetti interi
Uno zaino porta $8$ kg. Oggetti: tenda $4$ kg, valore $10$; fornello $3$ kg, $7$; corda $5$ kg, $11$; libro $2$ kg, $3$. Quale scelta vale di più?
( ) Tenda e fornello.
(x) Corda e fornello.
( ) Tenda e libro.
( ) Tenda, fornello e libro.
>>> esito
Corda e fornello pesano $8$ kg e valgono $18$; tenda e fornello $17$. Il goloso per valore al chilo prende tenda ($2{,}5$) e fornello ($2{,}33$) e si ferma a $17$. I tre oggetti dell'ultima scelta pesano $9$ kg: troppo.
:::

::: laboratorio progetto
{"vista":"tabella","scelte":[{"nome":"due parole","problema":"parole","a":"gatto","b":"gelato"},{"nome":"lo zaino","problema":"zaino","oggetti":[["tenda",4,10],["fornello",3,7],["corda",5,11],["libro",2,3]],"capienza":8}]}
---
Avanza di una casella alla volta: quali caselle già piene servono a ciascuna? Alla fine segui il percorso acceso all'indietro: che cosa racconta?
:::

Ogni casella delle parole guarda tre vicine: a sinistra, sopra, in diagonale. Ogni casella dello zaino ne guarda due nella riga sopra. Il numero in fondo è la risposta, e il percorso a ritroso dice **quali** scelte la realizzano.

## Il formalismo {#formalismo}

::: metodo Schema della programmazione dinamica
1. **I sottoproblemi.** Una famiglia di domande con pochi parametri, che comprenda quella iniziale.
2. **La ricorrenza.** L'ultima decisione ha poche possibilità; ciascuna porta a un sottoproblema più piccolo.
3. **L'ordine.** Si riempie la tabella in modo che ogni casella trovi pronte quelle di cui ha bisogno.
4. **Il ritorno.** Dall'ultima casella si risale chiedendosi da dove è venuto ogni valore.
:::

Il **costo** è il numero delle caselle per il lavoro di ciascuna.

::: lettura Distanza fra due parole
{"w":400,"h":226,"items":[{"t":"text","p":[149.0,28],"s":"j − 1","c":"muted","size":14},{"t":"text","p":[235.8,28],"s":"j","c":"muted","size":14},{"t":"text","p":[102,75.96000000000001],"s":"i − 1","c":"muted","size":14,"a":"end"},{"t":"text","p":[102,162.76],"s":"i","c":"muted","size":14,"a":"end"},{"t":"poly","pts":[[118,40],[180,40],[180,102],[118,102]],"close":true,"c":"force3","w":2.4,"parte":"c"},{"t":"text","p":[149.0,78],"s":"2","c":"force3","size":20,"parte":"c"},{"t":"poly","pts":[[206,40],[268,40],[268,102],[206,102]],"close":true,"c":"force4","w":2.4,"parte":"t"},{"t":"text","p":[237.0,78],"s":"3","c":"force4","size":20,"parte":"t"},{"t":"poly","pts":[[118,128],[180,128],[180,190],[118,190]],"close":true,"c":"force","w":2.4,"parte":"m"},{"t":"text","p":[149.0,166],"s":"2","c":"force","size":20,"parte":"m"},{"t":"poly","pts":[[206,128],[268,128],[268,190],[206,190]],"close":true,"c":"force2","w":3},{"t":"text","p":[237.0,166],"s":"2","c":"force2","size":22},{"t":"arrow","p":[183,105,203,125],"c":"force3","w":2.6,"parte":"c"},{"t":"arrow","p":[237.0,105,237.0,125],"c":"force4","w":2.4,"parte":"t"},{"t":"arrow","p":[183,159.0,203,159.0],"c":"force","w":2.4,"parte":"m"},{"t":"text","p":[280,76.0],"s":"togli: 3 + 1","c":"force4","size":14,"a":"start","parte":"t"},{"t":"text","p":[131.0,212],"s":"metti: 2 + 1","c":"force","size":14,"parte":"m"},{"t":"text","p":[280,153.0],"s":"lettere uguali:","c":"force3","size":14,"a":"start","parte":"c"},{"t":"text","p":[280,173.0],"s":"2 + 0","c":"force3","size":14,"a":"start","parte":"c"}]}
---
$$D(i,j)=\min\begin{cases}\parte{t}{D(i-1,j)+1}\\\parte{m}{D(i,j-1)+1}\\\parte{c}{D(i-1,j-1)+[x_i\ne y_j]}\end{cases}$$

[t] $D(i-1,j)+1$ : si toglie la lettera $x_i$ dalla prima parola
[m] $D(i,j-1)+1$ : si aggiunge la lettera $y_j$
[c] $[x_i\ne y_j]$ : si affiancano le due lettere: costo $0$ se sono uguali, $1$ se bisogna cambiarle
:::

$D(i,j)$ è la distanza fra le prime $i$ lettere di $x$ e le prime $j$ di $y$. Ai bordi, $D(i,0)=i$ e $D(0,j)=j$. Per parole di $m$ e $n$ lettere le caselle sono $(m+1)(n+1)$: con dieci lettere, $121$ al posto di otto milioni di strade.

::: definizione Problema dello zaino
Con oggetti di peso $p_i$ e valore $v_i$ e capienza $C$, sia $V(i,c)$ il miglior valore usando i primi $i$ oggetti e al più $c$ chili. L'oggetto $i$ si lascia o si prende:

$$V(i,c)=\max\bigl\{V(i-1,c),\;V(i-1,c-p_i)+v_i\bigr\},$$

con il secondo termine soltanto se $p_i\le c$, e $V(0,c)=0$.
:::

Le caselle sono $(n+1)(C+1)$. **Attenzione al parametro $C$**: è un numero, e scriverlo richiede soltanto $\log_{10}C$ cifre. Aggiungere una cifra alla capienza moltiplica il lavoro per dieci. Con pesi piccoli il metodo è ottimo; con pesi di venti cifre è inutilizzabile.

::: approfondimento Origine del nome programmazione dinamica
Negli anni Cinquanta Richard Bellman studiava decisioni in più passi per un centro di ricerca militare. Il responsabile della Difesa, ha raccontato, provava una paura e un odio patologici per la parola «ricerca», e a maggior ragione per la parola «matematica». Gli serviva un nome che nessuno potesse contestare. «Programmazione» voleva dire pianificazione, e suonava pratico. «Dinamica» aveva un senso fisico preciso, e aveva scoperto che è impossibile usarla in modo spregiativo. Così nacque un termine che da allora confonde gli studenti: con la scrittura di programmi c'entra poco. Vladimir Levenshtein definì la distanza fra parole nel $1965$, pensando agli errori di trasmissione, e la stessa tabella dal $1970$ confronta sequenze di proteine e di DNA.
:::

## Le dimostrazioni {#dimostrazione}

**La ricorrenza della distanza è giusta.** Una trasformazione di $x$ in $y$ si disegna affiancando le due parole con dei vuoti: ogni colonna è una lettera sopra un'altra, o una lettera e un vuoto, e il costo è il numero di colonne diverse. Guarda l'**ultima** colonna. I casi sono tre: $x_i$ sopra un vuoto, un vuoto sopra $y_j$, $x_i$ sopra $y_j$.

Tolta l'ultima colonna resta un affiancamento di due parole più corte, e deve essere **ottimo**: se ce ne fosse uno migliore, rimettendo l'ultima colonna si migliorerebbe il tutto. Quindi il costo minimo con quella ultima colonna è il valore della casella corrispondente più il suo costo, e $D(i,j)$ è il minore dei tre. $\square$

**Lo zaino.** Una scelta ottima fra i primi $i$ oggetti con capienza $c$ esclude l'oggetto $i$, e allora è ottima per $(i-1,c)$; oppure lo contiene, e allora il resto è ottimo per $(i-1,c-p_i)$, per lo stesso motivo. $\square$

## Esempi svolti {#esempi}

::: esempio Tabella delle distanze fra due parole
Riempi la tabella per $x=$ «gatto» e $y=$ «gelato» e trova le modifiche.

**La tabella.** Righe g, a, t, t, o; colonne g, e, l, a, t, o.

|  | · | g | e | l | a | t | o |
|---|---|---|---|---|---|---|---|
| · | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| g | $1$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
| a | $2$ | $1$ | $1$ | $2$ | $2$ | $3$ | $4$ |
| t | $3$ | $2$ | $2$ | $2$ | $3$ | $2$ | $3$ |
| t | $4$ | $3$ | $3$ | $3$ | $3$ | $3$ | $3$ |
| o | $5$ | $4$ | $4$ | $4$ | $4$ | $4$ | $3$ |

**Una casella.** Riga a, colonna a: sopra $3$, a sinistra $2$, in diagonale $2$. Le lettere sono uguali, quindi $\min(4,3,2)=2$.

**La risposta.** In basso a destra c'è $3$. Risalendo: si aggiungono «e» e «l», si toglie una «t».
:::

::: esempio Tabella dello zaino
Oggetti: tenda $(4,10)$, fornello $(3,7)$, corda $(5,11)$, con capienza $8$. Riempi le righe e risali.

| capienza | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
|---|---|---|---|---|---|---|
| tenda | $0$ | $10$ | $10$ | $10$ | $10$ | $10$ |
| e fornello | $7$ | $10$ | $10$ | $10$ | $17$ | $17$ |
| e corda | $7$ | $10$ | $11$ | $11$ | $17$ | $18$ |

**L'ultima casella.** Senza corda $17$. Con la corda restano $3$ kg, e la riga sopra dice $7$: $7+11=18$.

**Il ritorno.** $18\ne17$: la corda è presa. Si va a capienza $3$ nella riga del fornello: $7\ne0$, preso. A capienza $0$ si è finito.
:::

Il programma misura le distanze, propone correzioni da un piccolo vocabolario, mostra l'affiancamento e risolve lo zaino.

```python Correttore e zaino
def tabella(x, y):
    D = [[i + j if 0 in (i, j) else 0 for j in range(len(y) + 1)] for i in range(len(x) + 1)]
    for i in range(1, len(x) + 1):
        for j in range(1, len(y) + 1):
            D[i][j] = min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (x[i - 1] != y[j - 1]))
    return D

def affianca(x, y):
    D, i, j, sopra, sotto = tabella(x, y), len(x), len(y), "", ""
    while i or j:
        if i and j and D[i][j] == D[i - 1][j - 1] + (x[i - 1] != y[j - 1]):
            i, j, a, b = i - 1, j - 1, x[i - 1], y[j - 1]
        elif i and D[i][j] == D[i - 1][j] + 1:
            i, a, b = i - 1, x[i - 1], "-"
        else:
            j, a, b = j - 1, "-", y[j - 1]
        sopra, sotto = a + sopra, b + sotto
    return sopra, sotto

distanza = lambda x, y: tabella(x, y)[-1][-1]
vocabolario = "gelato gatto gelo gatta regalo tela stella".split()
for p in "gelatto regallo stela".split():
    print(p, "->", min(vocabolario, key=lambda v: distanza(p, v)))
print("\n".join(affianca("gatto", "gelato")))

def zaino(oggetti, C):
    V = [[0] * (C + 1)]
    for _, p, v in oggetti:
        V.append([max(V[-1][c], V[-1][c - p] + v if p <= c else 0) for c in range(C + 1)])
    presi, c = [], C
    for i in range(len(oggetti), 0, -1):
        if V[i][c] != V[i - 1][c]:
            presi.append(oggetti[i - 1][0])
            c -= oggetti[i - 1][1]
    return V[-1][C], presi

roba = [("tenda", 4, 10), ("fornello", 3, 7), ("corda", 5, 11), ("libro", 2, 3)]
print(zaino(roba, 8), zaino(roba, 11))
>>> uscita
gelatto -> gelato
regallo -> regalo
stela -> tela
g-atto
gelato
(18, ['corda', 'fornello']) (24, ['libro', 'corda', 'tenda'])
```

Le parole giuste arrivano per prime, e lo zaino elenca anche che cosa portare. In entrambi i casi il ritorno ha usato la tabella già pronta, senza altri conti.

## Gli errori tipici {#errori}

::: errore Stato incompleto di un sottoproblema
«Il miglior valore con i primi $i$ oggetti», senza dire quanto spazio resta, impedisce di scrivere la ricorrenza. Se una casella non sa ciò che serve per decidere, si aggiunge un parametro.
:::

::: errore Tabella intera al posto di due righe
Se serve soltanto il valore finale, due righe bastano: quella corrente e la precedente. Con parole di un milione di lettere è la differenza fra qualche megabyte e mille miliardi di caselle. Per ricostruire le scelte la tabella intera serve, oppure un metodo più furbo.
:::

::: errore Tabella senza sottoproblemi ripetuti
Nell'ordinamento per fusione nessun pezzo si ripete: conservare i risultati occupa memoria e fa risparmiare zero. Il guadagno viene dalle **ripetizioni**.
:::

## Esercizi {#esercizi}

::: esercizio Aggiornamento di una casella [base]
Una casella ha sopra $4$, a sinistra $3$, in diagonale $3$. Quanto vale se le lettere sono uguali? E se sono diverse? Quali modifiche racconta, nei due casi?
>>> soluzione
**Uguali.** $\min(5,4,3)=3$: si passa in diagonale, gratis.
---
**Diverse.** $\min(5,4,4)=4$: a pari merito, cambiare la lettera oppure aggiungerne una. Le trasformazioni ottime possono essere più d'una.
:::

::: esercizio Somma massima senza elementi adiacenti [base]
In una fila di vasi con valori $5,1,2,9,4$ se ne scelgono alcuni, mai due vicini, per il valore massimo. Scrivi la ricorrenza per $M(i)$, il meglio con i primi $i$, e calcola.
>>> soluzione
**La ricorrenza.** L'ultimo si lascia o si prende: $M(i)=\max\{M(i-1),\,M(i-2)+x_i\}$, con $M(0)=0$, $M(1)=x_1$.
---
**I valori.** $5$; $\max(5,1)=5$; $\max(5,7)=7$; $\max(7,14)=14$; $\max(14,11)=14$. Si prendono $5$ e $9$.
:::

::: esercizio Sottosequenza crescente più lunga [medio]
Nella fila $3,1,4,1,5,9,2,6$ si cancellano dei numeri perché i rimasti crescano strettamente. Quanti ne possono restare al massimo? Definisci $L(i)$, la salita più lunga che **finisce** in $x_i$, scrivi la ricorrenza e calcola. Quanto costa?
>>> soluzione
**La ricorrenza.** $L(i)=1+\max\{L(j):j<i,\ x_j<x_i\}$, con massimo $0$ se nessun $j$ va bene.
---
**I valori.** $1,1,2,1,3,4,2,4$. Il massimo è $4$: per esempio $3,4,5,9$ oppure $1,4,5,6$.
---
**Il costo.** $n$ caselle, ognuna guarda le precedenti: $\Theta(n^2)$. La parola «finisce» nella definizione è ciò che rende possibile la ricorrenza.
:::

::: esercizio Zaino con una sola riga [medio]
Lo zaino si può risolvere con una riga $V[0..C]$, aggiornata per ogni oggetto. Perché la capienza va percorsa **dall'alto in basso**? Prova con un solo oggetto da $3$ kg, valore $7$, capienza $6$, nei due versi. Che cosa risolve il verso «sbagliato»?
>>> soluzione
**Dall'alto.** $V[6]=\max(0,V[3]+7)=7$, con $V[3]$ ancora $0$. Poi $V[5]=V[4]=V[3]=7$. L'oggetto è usato una volta.
---
**Dal basso.** $V[3]=7$, e quando si arriva a $6$ la casella $3$ contiene già l'oggetto: $V[6]=14$. È stato messo due volte.
---
**Che cosa risolve.** Lo zaino con **copie illimitate** di ogni oggetto, lo stesso problema delle monete. La direzione decide se la casella letta appartiene alla riga vecchia o alla nuova.
:::

::: esercizio Selezione di attività pesate [avanzato]
Ora ogni impegno ha un guadagno, e si vuole il massimo totale. In ordine di fine: $1$–$4$ vale $5$; $3$–$5$, $1$; $0$–$6$, $8$; $4$–$7$, $4$; $3$–$8$, $6$; $5$–$9$, $3$; $6$–$10$, $2$; $8$–$11$, $4$. Trova la ricorrenza e la soluzione. Quanto costa per $n$ impegni?
>>> soluzione
**La ricorrenza.** Sia $q(k)$ l'ultimo impegno che finisce entro l'inizio del $k$-esimo. $G(k)=\max\{G(k-1),\,v_k+G(q(k))\}$.
---
**I valori.** $q=0,0,0,1,0,2,3,5$. $G=5,5,8,9,9,9,10,13$.
---
**Il ritorno.** $13=4+G(5)$, $G(5)=G(4)=4+G(1)$: gli impegni $1$–$4$, $4$–$7$, $8$–$11$. L'impegno da $8$, il più ricco, resta fuori.
---
**Il costo.** Ordinare, e per ogni $k$ trovare $q(k)$ dimezzando: $\Theta(n\log n)$. Un parametro in meno dello zaino, perché la sala ha una sola «capienza»: l'ora in cui si libera.
:::

## Hai capito? {#domande}

::: domanda Condizione per la programmazione dinamica
Che cosa rende utile una tabella di sottoproblemi?
( ) Il problema ha una sola soluzione. | Può averne molte, e se ne trova una ottima.
(x) Gli stessi sottoproblemi compaiono molte volte. | Si calcolano una volta, e poi si leggono.
( ) I sottoproblemi sono tutti diversi. | Allora ricordarli è inutile.
:::

::: domanda Costo pseudopolinomiale
Nello zaino la capienza passa da $1000$ a $10\,000$. Che cosa succede al lavoro della tabella?
( ) Aumenta di una cifra, quindi di poco. | Una cifra in più nel dato vale dieci volte le colonne.
( ) Resta uguale: gli oggetti sono gli stessi. | Le colonne sono tante quante i chili.
(x) Si moltiplica per dieci. | Le caselle sono $(n+1)(C+1)$.
:::

::: domanda Principio di ottimalità
Che cosa dice il principio di ottimalità?
(x) Che ogni pezzo di una soluzione ottima è ottimo per il suo sottoproblema. | Altrimenti lo si sostituirebbe, migliorando il tutto.
( ) Che la scelta migliore del momento è sempre giusta. | È la speranza dei golosi, e a volte è vana.
( ) Che due soluzioni ottime coincidono. | Possono essere diverse, con lo stesso valore.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Si sceglie una famiglia di sottoproblemi e si guarda l'ultima decisione.
- Ogni casella si calcola una volta, da poche caselle già pronte.
- Il costo è il numero delle caselle per il lavoro di ciascuna.
- Risalendo la tabella si ricostruiscono le scelte.
:::

**Prima di questa lezione**: [Algoritmi golosi](unit:progettazione-di-algoritmi-1), [Progettazione ricorsiva degli algoritmi](unit:ricorsione-3).

**Dopo questa lezione**: [Cammini, ordini, flussi](unit:progettazione-di-algoritmi-3).

**Per approfondire**: R. Bellman, *Dynamic Programming*, 1957; J. Kleinberg e É. Tardos, *Algorithm Design*, il capitolo sulla programmazione dinamica.
