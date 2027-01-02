---
unit: ortogonalita-e-minimi-quadrati-4
titolo: Regressione, taratura, incertezza
sottotitolo: La retta di regressione al lavoro, e i modi in cui può ingannare
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Taratura di un sensore di temperatura
Un sensore economico segna $2$, $12$, $21$, $33$, $42$ gradi quando un termometro di riferimento ne indica $0$, $10$, $20$, $30$, $40$. Lo si vuole usare lo stesso. Se domani segnerà $27$, qual è la temperatura vera? Quanto ci si può fidare, e che cosa succederebbe se segnasse $90$?
:::

Trovare la retta migliore è un calcolo, e la lezione precedente lo ha risolto. Usarla bene è un'altra competenza. Occorre sapere quanto dei dati la retta spiega, riconoscere un punto che la trascina fuori strada, distinguere una previsione dentro l'intervallo misurato da una scommessa al di fuori. Il calcolo restituisce sempre una retta, anche quando i dati ne vorrebbero una curva o nessuna.

## L'idea in parole {#idea}

::: idea Ogni punto vota, e chi sta lontano vota di più
La retta dei minimi quadrati passa per il punto delle medie, come un'altalena sul suo perno. Ogni dato tira verso di sé, e la sua influenza sulla pendenza cresce con la distanza orizzontale dal perno. Un dato al centro sposta appena la retta, uno agli estremi può farla ruotare. Prima di credere a una pendenza conviene chiedersi chi l'ha decisa.
:::

Su un'altalena vera un bambino seduto in fondo solleva un adulto seduto vicino al centro. La leva conta quanto il peso.

L'analogia ha due limiti.

- L'altalena ruota attorno a un perno fisso. Qui il perno è il punto delle medie, e un dato anomalo sposta anche quello.
- Su un'altalena il peso è una proprietà del bambino. Nei minimi quadrati la spinta è proporzionale allo scarto: più un punto è lontano dalla retta, più tira, e per questo un errore grossolano conta tanto.

## L'esperimento guidato {#esperimento}

::: previsione Influenza di un dato anomalo
Quattro punti stanno esattamente sulla retta $y=x+1$: $(1,2)$, $(2,3)$, $(3,4)$, $(4,5)$. Il quinto, $(5,6)$, viene trascritto male e diventa $(5,2)$. Come cambia la pendenza della retta migliore?
( ) Resta quasi $1$, perché quattro punti su cinque sono giusti.
( ) Scende a circa $0{,}8$, un quinto in meno.
(x) Crolla a $0{,}2$.
( ) Diventa negativa.
>>> esito
Con i dati sbagliati $\sum y=16$ e $\sum xy=50$; dalle equazioni normali $m=\tfrac{5\cdot50-15\cdot16}{5\cdot55-15^2}=\tfrac{10}{50}=0{,}2$. Un solo punto, posto a un estremo, ha cancellato l'andamento degli altri quattro. L'errore di trascrizione è di $4$ unità, e al quadrato pesa come sedici errori di un'unità.
:::

::: laboratorio minimi
{"punti":[[1,2],[2,3],[3,4],[4,5],[5,2]],"retta":[1,1]}
---
Trova la retta migliore, poi trascina l'ultimo punto da $2$ a $6$ e cercala di nuovo. Ripeti spostando di altrettanto il terzo punto, quello centrale, e confronta i due effetti.
:::

Spostando il punto centrale la retta sale o scende tutta insieme, e la pendenza resta la stessa: $x=3$ è la media delle ascisse, il braccio della leva è nullo. Spostando l'ultimo la retta ruota. Il laboratorio mostra anche un tranello. Con il punto sbagliato gli scarti più grandi sono $-1{,}6$ nel dato errato e $1{,}6$ in quello giusto accanto: la retta si è avvicinata al colpevole, e un innocente appare sospetto. Guardare soltanto gli scarti può quindi trarre in inganno; conviene rifare il calcolo togliendo un punto alla volta e osservare quanto cambia il risultato.

## Il formalismo {#formalismo}

Indichiamo con $\bar x$ e $\bar y$ le medie dei dati, e misuriamo tutto a partire da esse.

::: legge Retta di regressione
La retta dei minimi quadrati è $y=\bar y+m(x-\bar x)$, con $m=\dfrac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2}$.
:::

::: lettura La pendenza è una media di pendenze
{"w":440,"h":252,"items":[{"t":"axes","o":[44,222],"x":[330,"x"],"y":[204,"y"],"sx":58,"sy":30,"xt":[[1,"1"],[3,"3"],[5,"5"]],"yt":[[2,"2"],[4,"4"],[6,"6"]]},{"t":"line","p":[55.6,186.0,351.4,33.0],"c":"muted","w":2,"dash":true},{"t":"line","p":[55.6,142.8,363.0,111.0],"c":"accent","w":3},{"t":"line","p":[218,126.0,102,162],"c":"force","w":1.8,"parte":"s"},{"t":"line","p":[218,126.0,160,132],"c":"force","w":1.8,"parte":"s"},{"t":"line","p":[218,126.0,276,72],"c":"force","w":1.8,"parte":"s"},{"t":"line","p":[218,126.0,334,162],"c":"force","w":1.8,"parte":"s"},{"t":"circle","p":[102,162,9],"c":"force2","parte":"w"},{"t":"circle","p":[160,132,5.5],"c":"force2","parte":"w"},{"t":"circle","p":[218,102,3.5],"c":"force2","parte":"w"},{"t":"circle","p":[276,72,5.5],"c":"force2","parte":"w"},{"t":"circle","p":[334,162,9],"c":"force3","parte":"w"},{"t":"circle","p":[218,126.0,5.5],"c":"accent"},{"t":"text","p":[342,190],"s":"dato sbagliato","size":14,"c":"force3","parte":"w"},{"t":"text","p":[385.4,43.0],"s":"y = x + 1","size":14,"i":true,"c":"muted"},{"t":"text","p":[395.0,113.0],"s":"m = 0,2","size":15,"i":true,"c":"accent"},{"t":"text","p":[222,150.0],"s":"medie","size":13.5,"c":"accent"}]}
---
$$m=\frac{\sum\parte{w}{(x_i-\bar x)^2}\;\parte{s}{m_i}}{\sum\parte{w}{(x_i-\bar x)^2}},\qquad \parte{s}{m_i}=\frac{y_i-\bar y}{x_i-\bar x}$$

[s] $m_i$ : la pendenza del segmento che unisce il punto $i$ al punto delle medie
[w] $(x_i-\bar x)^2$ : il peso del voto: quattro volte più grande a distanza doppia
:::

Quanto è buona la retta? Si confronta la dispersione totale dei dati con quella che resta dopo averla tolta.

::: definizione Coefficiente di determinazione
Siano $S_{\text{tot}}=\sum(y_i-\bar y)^2$ e $S_{\text{res}}=\sum r_i^2$. Il **coefficiente di determinazione** è $R^2=1-\dfrac{S_{\text{res}}}{S_{\text{tot}}}$. Per la retta di regressione è compreso fra $0$ e $1$, ed è il quadrato della correlazione fra $x$ e $y$.
:::

$R^2$ vicino a $1$ dice che la retta riproduce bene i valori osservati. Tace su tre cose: se la relazione sia davvero una retta, se $x$ sia la causa di $y$, se la previsione valga lontano dai dati.

::: legge Varianza della pendenza
Se i valori $y_i$ hanno errori indipendenti con la stessa varianza $\sigma^2$, la varianza della pendenza è $\dfrac{\sigma^2}{\sum(x_i-\bar x)^2}$.
:::

Il risultato è un consiglio per chi progetta le misure: allargare l'intervallo delle $x$ vale più che ripetere tante letture vicine. Raddoppiare la larghezza dimezza l'incertezza, e per ottenere lo stesso effetto ripetendo servirebbe il quadruplo dei dati.

| Che cosa si vede negli scarti | Sospetto | Che cosa fare |
|---|---|---|
| segni mescolati, ampiezza simile | nessuno | usare la retta |
| prima positivi, poi negativi, poi positivi | la relazione è curva | aggiungere una colonna, per esempio $x^2$ |
| ampiezza che cresce con $x$ | la precisione cambia | pesare le misure |
| uno molto più grande degli altri | errore, oppure un caso raro e interessante | controllare la fonte prima di toglierlo |

::: approfondimento Sovradattamento
Aggiungendo colonne ad $A$ lo spazio colonna si allarga e l'errore sui dati diminuisce sempre. Con tante incognite quanti sono i punti si azzera: un polinomio di grado $6$ attraversa sette punti qualsiasi. Il vantaggio è illusorio, perché quella curva ha imparato anche gli errori di misura, e fra un punto e l'altro oscilla. Il rimedio è semplice: si nasconde un dato, si costruisce il modello con gli altri, si confronta la previsione con il valore nascosto. Ripetendo per ogni dato si ottiene un giudizio onesto, e di solito vince un modello con poche colonne. Il programma di questa lezione esegue la prova.
:::

## Le dimostrazioni {#dimostrazione}

**La formula della pendenza.** Usando $u_i=x_i-\bar x$ al posto di $x_i$, le colonne $(1,\dots,1)$ e $(u_1,\dots,u_n)$ sono ortogonali, perché $\sum u_i=0$. Ogni incognita si trova quindi con la sua proiezione: l'intercetta è $\bar y$ e la pendenza $m=\tfrac{\sum u_iy_i}{\sum u_i^2}$. Poiché $\sum u_i\bar y=0$, al numeratore si può scrivere $\sum u_i(y_i-\bar y)$. $\square$

**La divisione della dispersione.** Il vettore di componenti $y_i-\bar y$ si divide in $mu_i$, la parte lungo $\vect{u}$, e $r_i$, lo scarto, ortogonale a $\vect{u}$. Per Pitagora $S_{\text{tot}}=m^2\sum u_i^2+S_{\text{res}}$. Quindi $0\le S_{\text{res}}\le S_{\text{tot}}$ e $0\le R^2\le 1$. Inoltre $R^2=\tfrac{m^2\sum u_i^2}{S_{\text{tot}}}=\tfrac{(\sum u_i(y_i-\bar y))^2}{\sum u_i^2\;S_{\text{tot}}}$, il quadrato del coseno fra i due vettori degli scostamenti. $\square$

**L'incertezza della pendenza.** $m=\sum c_iy_i$ con $c_i=\tfrac{u_i}{\sum u_j^2}$. La varianza di una somma di termini indipendenti è la somma delle varianze, e un fattore costante esce al quadrato: $\sigma^2\sum c_i^2=\sigma^2\tfrac{\sum u_i^2}{(\sum u_j^2)^2}=\tfrac{\sigma^2}{\sum u_i^2}$. $\square$

## Esempi svolti {#esempi}

::: esempio Retta di taratura
Trovare la retta che lega la lettura $y$ alla temperatura vera $x$ e correggere la lettura $27$.

**Le medie.** $\bar x=20$, $\bar y=22$. Gli scostamenti sono $u=(-20,-10,0,10,20)$ e $(-20,-10,-1,11,20)$.

**La pendenza.** $m=\tfrac{400+100+0+110+400}{1000}=1{,}01$, e la retta è $y=22+1{,}01(x-20)=1{,}8+1{,}01x$.

**La correzione.** Si inverte la relazione: $x=\tfrac{27-1{,}8}{1{,}01}\approx 24{,}95$ gradi.

**La fiducia.** Gli scarti sono $0{,}2$; $0{,}1$; $-1$; $0{,}9$; $-0{,}2$: ci si può aspettare un errore attorno a un grado. Per una lettura di $90$ la formula darebbe $87{,}3$, fuori dall'intervallo provato. Il sensore potrebbe comportarsi in tutt'altro modo, e l'unica risposta seria è misurare.
:::

::: esempio Calcolo di $R^2$
Calcolare $R^2$ per i punti $(1,1)$, $(2,3)$, $(3,2)$, $(4,5)$ e la retta $y=1{,}1x$.

**La dispersione totale.** $\bar y=2{,}75$ e $S_{\text{tot}}=3{,}0625+0{,}0625+0{,}5625+5{,}0625=8{,}75$.

**Quella che resta.** $S_{\text{res}}=0{,}01+0{,}64+1{,}69+0{,}36=2{,}7$.

**Il rapporto.** $R^2=1-\tfrac{2{,}7}{8{,}75}\approx 0{,}69$. La retta rende conto di circa sette decimi della dispersione. Con quattro punti è un'indicazione debole: due soli dati darebbero sempre $R^2=1$, qualunque sia il fenomeno.
:::

::: esempio Stima robusta della pendenza
Per i cinque punti dell'esperimento, con il dato sbagliato $(5,2)$, calcolare le pendenze di tutte le coppie e prenderne la mediana.

**Le coppie.** Fra i quattro punti giusti le sei pendenze valgono tutte $1$. Con il quinto si hanno $0$, $-\tfrac13$, $-1$, $-3$.

**La mediana.** In ordine: $-3,-1,-\tfrac13,0,1,1,1,1,1,1$. I due valori centrali sono $1$ e $1$: la mediana è $1$.

**Il confronto.** I minimi quadrati davano $0{,}2$. Questo metodo ignora l'errore, e in cambio è meno preciso quando i dati sono tutti buoni. La scelta dipende da quanto ci si fida della raccolta.
:::

```python Il voto onesto a un modello
from fractions import Fraction as F

def adatta(xs, ys, g):
    n = g + 1                                # equazioni normali per un polinomio di grado g
    M = [[F(sum(x ** (i + j) for x in xs)) for j in range(n)]
         + [sum(y * x ** i for x, y in zip(xs, ys))] for i in range(n)]
    for k in range(n):
        p = next(i for i in range(k, n) if M[i][k])
        M[k], M[p] = M[p], M[k]
        M[k] = [v / M[k][k] for v in M[k]]
        for i in range(n):
            if i != k:
                M[i] = [a - M[i][k] * b for a, b in zip(M[i], M[k])]
    return [r[-1] for r in M]

def valore(c, x):
    return sum(a * x ** i for i, a in enumerate(c))

xs = [0, 1, 2, 3, 4, 5, 6]
ys = [F(v, 10) for v in (10, 34, 47, 73, 88, 109, 131)]
print("grado  sui dati  sul nascosto")
for g in (0, 1, 2, 3, 4, 5):
    c = adatta(xs, ys, g)
    dati = sum((y - valore(c, x)) ** 2 for x, y in zip(xs, ys)) / 7
    nascosto = 0
    for i in range(7):                       # si nasconde un punto alla volta
        d = adatta(xs[:i] + xs[i + 1:], ys[:i] + ys[i + 1:], g)
        nascosto += (ys[i] - valore(d, xs[i])) ** 2 / 7
    print(g, f"{float(dati):11.4f} {float(nascosto):12.4f}")
>>> uscita
grado  sui dati  sul nascosto
0     15.7135      21.3878
1      0.0545       0.0951
2      0.0534       0.1702
3      0.0474       0.2339
4      0.0472       2.3827
5      0.0357      68.2210
```

## Gli errori tipici {#errori}

::: errore Correlazione scambiata per causalità
Le vendite di gelati e gli annegamenti crescono insieme, perché d'estate aumentano entrambi. La retta descrive l'andamento comune e tace sul motivo. Per stabilire una causa serve un esperimento in cui si cambi una sola cosa.
:::

::: errore Inversione della retta di regressione
La retta migliore per prevedere $y$ da $x$ rende minimi gli scarti verticali. Quella per prevedere $x$ da $y$ rende minimi gli scarti orizzontali, ed è una retta diversa, tranne quando $R^2=1$. Il prodotto delle due pendenze vale $R^2$.
:::

::: errore Estrapolazione oltre i dati
Un bambino cresce di circa $6$ centimetri all'anno fra i quattro e i dieci anni. La stessa retta gli assegnerebbe quasi quattro metri a cinquant'anni. I dati garantiscono la forma soltanto dove sono stati raccolti.
:::

## Esercizi {#esercizi}

::: esercizio Previsioni da una retta di regressione [base]
Una retta di regressione è $y=4+1{,}5x$, trovata con $x$ fra $0$ e $20$. Prevedi $y$ per $x=8$ e calcola lo scarto se il valore osservato è $15{,}2$.
>>> soluzione
**La previsione.** $4+12=16$.
---
**Lo scarto.** $15{,}2-16=-0{,}8$: il dato sta sotto la retta. Il punto $x=8$ è dentro l'intervallo, quindi la previsione è legittima.
:::

::: esercizio Retta dalle medie e dalle somme centrate [base]
Per i punti $(2,1)$, $(4,4)$, $(6,4)$, $(8,7)$ trova la retta con la formula delle medie.
>>> soluzione
**Le medie.** $\bar x=5$, $\bar y=4$. Scostamenti: $(-3,-1,1,3)$ e $(-3,0,0,3)$.
---
**La pendenza.** $m=\tfrac{9+0+0+9}{9+1+1+9}=\tfrac{18}{20}=0{,}9$.
---
**La retta.** $y=4+0{,}9(x-5)=0{,}9x-0{,}5$.
:::

::: esercizio Coefficiente di determinazione in due modi [medio]
Calcola $R^2$ per l'esercizio precedente in due modi.
>>> soluzione
**Con gli scarti.** Valori previsti: $1{,}3$; $3{,}1$; $4{,}9$; $6{,}7$. Scarti: $-0{,}3$; $0{,}9$; $-0{,}9$; $0{,}3$. $S_{\text{res}}=1{,}8$, $S_{\text{tot}}=18$, quindi $R^2=0{,}9$.
---
**Con il coseno.** $\tfrac{18^2}{20\cdot 18}=0{,}9$.
:::

::: esercizio Effetto di un cambio di unità [medio]
Una retta $y=q+mx$ lega l'altezza $x$ in centimetri alla massa $y$ in chilogrammi. Come cambiano $q$, $m$ e $R^2$ se le altezze si misurano in metri?
>>> soluzione
**La sostituzione.** Se $z$ è l'altezza in metri, $x=100z$ e $y=q+100m\,z$.
---
**I coefficienti.** $q$ resta uguale, la pendenza si moltiplica per $100$.
---
**La qualità.** Lo spazio colonna è lo stesso, quindi anche la proiezione, gli scarti e $R^2$. Una pendenza grande dipende dalle unità, e da sola dice poco sulla forza del legame.
:::

::: esercizio Progetto di un esperimento [avanzato]
Si possono fare sei misure con $x$ fra $0$ e $10$. Confronta l'incertezza sulla pendenza se si scelgono $0,2,4,6,8,10$ oppure tre misure in $0$ e tre in $10$. Qual è il prezzo della seconda scelta?
>>> soluzione
**Equidistanti.** $\bar x=5$ e $\sum(x_i-\bar x)^2=25+9+1+1+9+25=70$.
---
**Agli estremi.** $6\cdot 25=150$.
---
**Il confronto.** Le varianze stanno come $\tfrac1{70}$ e $\tfrac1{150}$, le incertezze come $\sqrt{\tfrac{150}{70}}\approx 1{,}46$: la prima scelta è quasi una volta e mezza più incerta.
---
**Il prezzo.** Con misure soltanto agli estremi una curvatura nel mezzo resterebbe invisibile. La seconda scelta è migliore per chi è già sicuro che la relazione sia una retta.
:::

## Hai capito? {#domande}

::: domanda Effetto di un'anomalia al centro
Un dato anomalo ha ascissa uguale alla media $\bar x$. Che effetto ha sulla pendenza?
(x) Nessuno. | Il suo peso nella formula è $(x_i-\bar x)^2=0$. Sposta la retta in verticale.
( ) Massimo, perché sta nel punto più importante. | L'influenza cresce con la distanza dal centro, che qui è nulla.
( ) Dipende da quanto è anomalo. | Moltiplicando per un peso nullo, qualunque anomalia sparisce dalla pendenza.
:::

::: domanda Interpretazione di $R^2=1$
Un polinomio di grado $9$ costruito su dieci punti ha $R^2=1$. Che cosa se ne deduce?
( ) Che descrive perfettamente il fenomeno. | Qualunque gruppo di dieci punti con ascisse diverse darebbe lo stesso risultato, anche numeri scelti a caso.
(x) Niente sul fenomeno. | Dieci incognite attraversano sempre dieci punti. Il giudizio richiede dati che il modello ignorava.
( ) Che i dati sono privi di errori. | Gli errori sono stati assorbiti dalla curva insieme al resto.
:::

::: domanda Struttura sistematica negli scarti
Gli scarti di una retta sono $+3,0,-1,-2,-2,-1,0,+3$, nell'ordine delle $x$. Che cosa suggeriscono?
( ) Che la retta è buona, perché la somma è zero. | La somma è zero per ogni retta di regressione con intercetta.
( ) Che il primo dato va eliminato. | È fra i più grandi, e fa parte di un andamento regolare comune a tutti.
(x) Che serve un termine curvo. | I segni cambiano in modo ordinato: ai lati i dati stanno sopra, al centro sotto. Aggiungere $x^2$ catturerebbe l'andamento.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La retta passa per il punto delle medie, e la pendenza è decisa soprattutto dai dati lontani da esso.
- $R^2$ misura quanta dispersione la retta spiega, e tace su cause e forma della relazione.
- Gli scarti si guardano in ordine: un andamento regolare chiede un altro modello.
- Un dato anomalo si controlla, si discute, e soltanto dopo si decide.
- Un modello si giudica su dati che non ha visto.
:::

**Prima di questa lezione**: [Procedimento di Gram-Schmidt e minimi quadrati](unit:ortogonalita-e-minimi-quadrati-3).

**Dopo questa lezione**: [Forme quadratiche in due variabili](unit:teorema-spettrale-e-forme-quadratiche-1).

**Per approfondire**: F. J. Anscombe, «Graphs in Statistical Analysis», *The American Statistician*, 1973, quattro gruppi di dati con la stessa retta e forme diversissime; G. James e altri, *An Introduction to Statistical Learning*, il capitolo sulla regressione.
