---
unit: raggruppamento-2
titolo: Algoritmo delle k medie e modelli a miscuglio
sottotitolo: Assegnare e spostare: l'algoritmo delle medie e quello delle campane
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Dipendenza reciproca di centri e assegnazioni
Se conoscessi i centri, assegnare i punti sarebbe facile: ognuno al più vicino. Se conoscessi i gruppi, trovare i centri sarebbe facile: basta fare le medie. Mancano entrambi, e le divisioni possibili sono troppe per provarle. Da che parte si comincia?
:::

Da una risposta sbagliata. Si scelgono dei centri qualunque, e si usa ognuna delle due cose facili per correggere l'altra, a turno, finché nulla cambia più.

## L'idea in parole {#idea}

::: idea Maestri e studenti
In un cortile ci sono cento studenti e tre maestri. Ogni studente va dal maestro più vicino. Ogni maestro, visto il suo gruppo, si sposta al centro. Ora qualche studente si trova più vicino a un altro maestro, e cambia. I maestri si spostano di nuovo. Dopo pochi giri tutti stanno fermi.
:::

L'analogia ha due limiti.

- Stare fermi vuol dire che nessuna mossa **singola** migliora le cose. Una disposizione del tutto diversa potrebbe essere molto migliore.
- Uno studente a metà strada deve scegliere. La seconda parte della lezione gli permette di appartenere un po' a entrambi.

## L'esperimento guidato {#esperimento}

::: previsione Dipendenza dal punto di partenza
Tre gruppi ben separati, settantotto punti. Si parte da tre punti estratti a sorte, per duecento volte. Quante volte si arriva alla divisione giusta?
( ) Sempre: i gruppi sono evidenti.
(x) Centottanta volte.
( ) Circa settanta volte.
( ) Quasi mai.
>>> esito
Nelle altre venti due centri si spartiscono un gruppo e il terzo ne copre due: l'inerzia si ferma fra $392$ e $438$, contro $112{,}6$. Tutto è fermo, e la risposta è sbagliata. Scegliendo i centri di partenza lontani fra loro, gli insuccessi scendono a due.
:::

::: laboratorio raggruppa
{"vista":"miscuglio","valori":[1,1,1,1,1,1,1,1.1,1.1,1.1,1.2,1.2,1.2,1.2,1.2,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.4,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.5,1.6,1.6,1.6,1.6,1.7,1.7,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.8,1.9,1.9,1.9,1.9,1.9,2,2,2,2,2,2,2.1,2.1,2.1,2.1,2.1,2.1,2.2,2.2,2.2,2.3,2.3,2.3,2.3,2.3,2.3,2.3,2.3,2.4,2.4,2.4,2.5,2.5,2.5],"largo":0.1,"inizio":[1.2,2.2],"unita":"cm","guarda":1.7}
---
Queste sono le larghezze di cento petali, senza il nome della specie. Fai avanzare i giri e guarda due campane separarsi da sole.
:::

## Il formalismo {#formalismo}

**L'algoritmo delle $k$ medie.** Si parte da $k$ centri. Poi si alternano due mosse:

1. **assegna**: ogni punto va al centro più vicino;
2. **sposta**: ogni centro va alla media dei suoi punti.

Ci si ferma quando nessun punto cambia gruppo.

::: legge Convergenza dell'algoritmo
Ogni mossa abbassa l'inerzia o la lascia uguale. L'algoritmo finisce dopo un numero finito di passi, in un punto dove nessuna delle due mosse migliora più. Quel punto può essere lontano dal migliore.
:::

Per questo si riparte molte volte e si tiene il risultato con l'inerzia più bassa. Aiuta anche seminare bene: il primo centro è un punto a caso, ogni altro si estrae con probabilità proporzionale al **quadrato della distanza** dal centro più vicino già scelto.

**Appartenere un po' a tutti.** Il modello a **miscuglio** immagina che ogni dato nasca così: si estrae un gruppo $k$ con probabilità $\pi_k$, poi un valore da una campana con media $\mu_k$ e deviazione $s_k$.

::: lettura Le due mosse, sfumate
{"w":428,"h":220,"items":[{"t":"line","p":[18,150,412,150],"c":"muted","w":1.6},{"t":"poly","pts":[[22.8,147.1],[26.9,146.3],[31.1,145.3],[35.2,144.0],[39.4,142.4],[43.5,140.5],[47.6,138.3],[51.8,135.7],[55.9,132.7],[60.1,129.3],[64.2,125.4],[68.3,121.1],[72.5,116.3],[76.6,111.1],[80.8,105.5],[84.9,99.6],[89.0,93.5],[93.2,87.2],[97.3,81.0],[101.5,74.7],[105.6,68.8],[109.7,63.1],[113.9,58.0],[118.0,53.5],[122.2,49.8],[126.3,46.9],[130.4,44.9],[134.6,43.9],[138.7,43.9],[142.9,44.9],[147.0,46.9],[151.1,49.8],[155.3,53.6],[159.4,58.1],[163.6,63.2],[167.7,68.8],[171.8,74.8],[176.0,81.0],[180.1,87.3],[184.3,93.6],[188.4,99.7],[192.5,105.6],[196.7,111.1],[200.8,116.3],[205.0,121.1],[209.1,125.4],[213.2,129.3],[217.4,132.8],[221.5,135.8],[225.7,138.4],[229.8,140.6],[233.9,142.4],[238.1,144.0],[242.2,145.3],[246.4,146.3],[250.5,147.1],[254.6,147.8],[258.8,148.3],[262.9,148.8],[267.1,149.1],[271.2,149.3]],"c":"force","w":3.2,"parte":"m"},{"t":"poly","pts":[[109.2,149.3],[114.2,149.1],[119.3,148.8],[124.3,148.5],[129.4,148.1],[134.4,147.6],[139.4,147.0],[144.5,146.2],[149.5,145.4],[154.6,144.3],[159.6,143.1],[164.6,141.7],[169.7,140.1],[174.7,138.3],[179.8,136.2],[184.8,133.9],[189.8,131.3],[194.9,128.5],[199.9,125.5],[205.0,122.2],[210.0,118.7],[215.0,115.0],[220.1,111.1],[225.1,107.2],[230.2,103.2],[235.2,99.3],[240.2,95.4],[245.3,91.6],[250.3,88.1],[255.4,84.8],[260.4,81.8],[265.4,79.2],[270.5,77.1],[275.5,75.5],[280.6,74.4],[285.6,73.8],[290.6,73.8],[295.7,74.4],[300.7,75.5],[305.8,77.2],[310.8,79.3],[315.8,81.9],[320.9,84.9],[325.9,88.2],[331.0,91.7],[336.0,95.5],[341.0,99.4],[346.1,103.4],[351.1,107.3],[356.2,111.3],[361.2,115.1],[366.2,118.8],[371.3,122.3],[376.3,125.5],[381.4,128.6],[386.4,131.4],[391.4,134.0],[396.5,136.3],[401.5,138.4],[406.6,140.2],[411.6,141.8]],"c":"force2","w":3.2,"parte":"m"},{"t":"line","p":[136.6,150,136.6,43.7],"c":"force","w":1.8,"dash":true,"parte":"m"},{"t":"line","p":[288.0,150,288.0,73.8],"c":"force2","w":1.8,"dash":true,"parte":"m"},{"t":"text","p":[136.6,168],"s":"1,33","size":15,"c":"force","parte":"m"},{"t":"text","p":[288.0,168],"s":"2,03","size":15,"c":"force2","parte":"m"},{"t":"line","p":[217.2,150,217.2,132.6],"c":"force","w":5,"parte":"q"},{"t":"line","p":[223.2,150,223.2,113.3],"c":"force2","w":5,"parte":"q"},{"t":"text","p":[219.2,168],"s":"1,7","size":15,"c":"ax","parte":"q"},{"t":"rect","p":[90,188,80.4,22],"c":"force","r":1,"parte":"q"},{"t":"rect","p":[170.4,188,169.6,22],"c":"force2","r":1,"parte":"q"},{"t":"text","p":[82,205],"s":"32%","size":15.5,"c":"force","a":"end","parte":"q"},{"t":"text","p":[348,205],"s":"68%","size":15.5,"c":"force2","a":"start","parte":"q"}]}
---
Le due campane trovate nelle larghezze dei petali. Un petalo di $1{,}7$ cm appartiene per il $32\%$ alla prima e per il $68\%$ alla seconda.

$$\parte{q}{q_{ik}}=\frac{\pi_k\,N(x_i;\mu_k,s_k)}{\sum_j\pi_j\,N(x_i;\mu_j,s_j)},\qquad \parte{m}{\mu_k=\frac{\sum_iq_{ik}x_i}{\sum_iq_{ik}}}$$

[q] appartenenza : la probabilità che il dato $i$ venga dalla campana $k$, con il teorema di Bayes
[m] media pesata : ogni dato conta quanto appartiene; lo stesso per $s_k^2$, e $\pi_k$ è la media delle $q_{ik}$
:::

L'algoritmo si chiama **EM**, da *expectation* e *maximisation*. A ogni giro la verosimiglianza dei dati sale o resta uguale. Anche lui può fermarsi in un massimo locale.

**Un caso limite.** Se tutte le campane hanno la stessa larghezza $s$, e $s$ tende a zero, ogni appartenenza diventa $0$ o $1$: ritornano le $k$ medie.

| | $k$ medie | Miscuglio di campane |
|---|---|---|
| ogni punto appartiene | a un gruppo solo | a tutti, con una quota |
| gruppi | della stessa larghezza | larghi e stretti, grandi e piccoli |
| misura di riuscita | inerzia | verosimiglianza |

::: approfondimento Weldon, Pearson e i granchi di Napoli
Nel $1892$ lo zoologo Walter Weldon misurò mille granchi del golfo di Napoli. Una delle proporzioni aveva un istogramma storto, e Weldon si chiese se fossero due razze mescolate. Karl Pearson rispose nel $1894$ separando due campane: gli servì risolvere a mano un'equazione di nono grado. L'algoritmo delle medie fu scritto da Stuart Lloyd ai laboratori Bell nel $1957$, per ridurre a pochi livelli un segnale telefonico, e pubblicato soltanto venticinque anni dopo. Quello delle campane ebbe nome e dimostrazione nel $1977$, da Arthur Dempster, Nan Laird e Donald Rubin.
:::

## Le dimostrazioni {#dimostrazione}

**Le medie scendono.** Con i centri fissi, mandare ogni punto dal più vicino rende minimo ogni addendo dell'inerzia. Con i gruppi fissi, la media rende minima la somma di ogni gruppo. Nessuna mossa può alzarla. Le divisioni dei punti sono in numero finito e, con una regola fissa per i pareggi, quella appena lasciata resta alle spalle per sempre. Il processo quindi finisce. $\square$

**La verosimiglianza sale.** Per ogni dato e ogni scelta di quote $q_k\ge0$ con somma $1$, la concavità del logaritmo dà

$$\ln\sum_k\pi_kN_k=\ln\sum_kq_k\frac{\pi_kN_k}{q_k}\ \ge\ \sum_kq_k\ln\frac{\pi_kN_k}{q_k},$$

con uguaglianza quando $\tfrac{\pi_kN_k}{q_k}$ è lo stesso per tutti i $k$, cioè per le appartenenze di Bayes. La prima mossa porta il lato destro a toccare il sinistro. La seconda alza il lato destro cambiando $\pi,\mu,s$: il sinistro, che gli sta sopra, sale almeno altrettanto. $\square$

## Esempi svolti {#esempi}

::: esempio Esecuzione dell'algoritmo di Lloyd
Dati $1,2,3,10,11$, centri di partenza $1$ e $2$. Segui l'algoritmo e l'inerzia.

**Primo giro.** Gruppi $\{1\}$ e $\{2,3,10,11\}$, inerzia $0+0+1+64+81=146$. Centri $1$ e $6{,}5$: inerzia $65$.

**Secondo giro.** Il $2$ e il $3$ passano al primo: inerzia $37{,}5$. Centri $2$ e $10{,}5$: inerzia $2{,}5$.

**La lettura.** $146$, $65$, $37{,}5$, $2{,}5$: scende a ogni mossa, e al terzo giro nessuno si muove.
:::

::: esempio Minimo locale
Dati $0,1,10,11,20,21$ e tre centri in $0$, $1$, $15{,}5$. L'algoritmo si muove?

**I gruppi.** $\{0\}$, $\{1\}$, $\{10,11,20,21\}$, con media $15{,}5$. Tutto è già a posto: inerzia $2(5{,}5^2+4{,}5^2)=101$.

**La divisione migliore** ha inerzia $3\cdot0{,}5=1{,}5$.

**La lettura.** Per arrivarci un centro dovrebbe attraversare il vuoto, e ogni passo piccolo peggiorerebbe le cose.
:::

::: esempio Miscela di due normali sui petali
Dalle larghezze di cento petali mescolati il miscuglio trova due campane: quota $50{,}2\%$, media $1{,}327$, larga $0{,}196$; quota $49{,}8\%$, media $2{,}028$, larga $0{,}271$. Che cosa dicono le etichette, tenute nascoste?

**La verità.** Cinquanta *versicolor* con media $1{,}326$ e deviazione $0{,}196$; cinquanta *virginica* con $2{,}026$ e $0{,}272$.

**Un petalo di $1{,}7$ cm.** Appartiene alla prima per il $32\%$. Assegnando ogni fiore alla campana prevalente si sbagliano sei specie su cento.

**La lettura.** Sei errori, quanti ne faceva la regola che conosceva i nomi. Con le lunghezze, più sovrapposte, lo stesso metodo ne sbaglia da dieci a venti secondo la partenza.
:::

```python Due campane da un mucchio
from math import exp, log, pi, sqrt

quanti = {1.0: 7, 1.1: 3, 1.2: 5, 1.3: 13, 1.4: 8, 1.5: 12, 1.6: 4, 1.7: 2,
          1.8: 12, 1.9: 5, 2.0: 6, 2.1: 6, 2.2: 3, 2.3: 8, 2.4: 3, 2.5: 3}
C = [(0.5, 1.2, 0.3), (0.5, 2.2, 0.3)]

def altezze(x):
    return [p * exp(-((x - m) / s) ** 2 / 2) / (s * sqrt(2 * pi)) for p, m, s in C]

for giro in range(201):
    if giro in (0, 1, 5, 20, 50, 200):
        v = sum(n * log(sum(altezze(x))) for x, n in quanti.items())
        print(f"{giro:3} {v:8.3f}", *(f"({p:.3f} {m:.3f} {s:.3f})" for p, m, s in C))
    q = {x: [h / sum(altezze(x)) for h in altezze(x)] for x in quanti}
    nuove = []
    for k in (0, 1):
        n = sum(c * q[x][k] for x, c in quanti.items())
        m = sum(c * q[x][k] * x for x, c in quanti.items()) / n
        w = sum(c * q[x][k] * (x - m) ** 2 for x, c in quanti.items()) / n
        nuove.append((n / 100, m, sqrt(w)))
    C = nuove
>>> uscita
  0  -66.361 (0.500 1.200 0.300) (0.500 2.200 0.300)
  1  -48.196 (0.541 1.356 0.221) (0.459 2.054 0.262)
  5  -48.048 (0.531 1.345 0.209) (0.469 2.051 0.258)
 20  -47.970 (0.509 1.331 0.199) (0.491 2.034 0.267)
 50  -47.966 (0.502 1.327 0.196) (0.498 2.028 0.270)
200  -47.966 (0.502 1.327 0.196) (0.498 2.028 0.271)
```

La verosimiglianza sale a ogni giro, in fretta all'inizio e poi pianissimo. È il carattere di EM: vicino alla meta fa passi minuscoli, e conviene avere un po' di pazienza prima di dichiararlo arrivato.

## Gli errori tipici {#errori}

::: errore Singola inizializzazione
Un risultato fermo sembra definitivo. Senza altre partenze manca ogni indizio che ne esista uno migliore. Molti programmi ne fanno dieci da soli: va verificato.
:::

::: errore Degenerazione di una componente
Se una campana finisce su un solo dato, stringendosi rende la verosimiglianza grande quanto si vuole. Si impone una larghezza minima, o si scarta quella partenza.
:::

::: errore Appartenenza letta come certezza
$q=0{,}99$ vuol dire: se i gruppi sono questi due, il dato viene quasi certamente dal primo. Che i gruppi siano proprio due resta un'ipotesi del modello.
:::

## Esercizi {#esercizi}

::: esercizio Due iterazioni su cinque dati [base]
Dati $2,4,6,20,24$, centri di partenza $2$ e $4$. Segui l'algoritmo fino alla fine.
>>> soluzione
**Primo giro.** $\{2\}$ e $\{4,6,20,24\}$: centri $2$ e $13{,}5$.
---
**Secondo giro.** Il $4$ e il $6$ sono più vicini al primo: centri $4$ e $22$. **Terzo giro.** Nessun cambio; inerzia $8+8=16$.
:::

::: esercizio Probabilità di appartenenza [base]
Due campane di larghezza $1$ e uguale peso, con medie $0$ e $4$. Trova l'appartenenza alla prima di $x=1$, $x=2$, $x=3$.
>>> soluzione
**In uno.** Il rapporto fra le altezze è $e^{-\frac12}/e^{-\frac92}=e^4\approx 54{,}6$: appartenenza $\tfrac{54{,}6}{55{,}6}\approx 0{,}982$.
---
**Gli altri.** In $2$, a metà, $0{,}5$. In $3$, per simmetria, $0{,}018$.
:::

::: esercizio Passo di aggiornamento delle medie [medio]
Dati $0$, $2$, $4$ con appartenenze alla prima campana $1$, $\tfrac12$, $0$. Trova pesi, medie e varianze nuove delle due campane.
>>> soluzione
**La prima.** Somma delle quote $1{,}5$: peso $\tfrac12$, media $\tfrac{0+1}{1{,}5}\approx 0{,}667$, varianza $\tfrac{0{,}444+0{,}889}{1{,}5}\approx 0{,}889$.
---
**La seconda**, per simmetria: peso $\tfrac12$, media $3{,}333$, varianza $0{,}889$.
:::

::: esercizio Inizializzazione $k$-means++ [medio]
Punti $0$, $1$, $10$, $11$. Il primo centro è $0$. Con la semina proporzionale al quadrato della distanza, qual è la probabilità che il secondo sia $10$ o $11$? E scegliendo a caso fra gli altri tre?
>>> soluzione
**I quadrati.** $1$, $100$, $121$: probabilità $\tfrac{221}{222}\approx 99{,}5\%$.
---
**A caso.** $\tfrac23$. Con molti gruppi la differenza cresce, perché servono molte scelte fortunate di fila.
:::

::: esercizio Algoritmo delle $k$ medie come limite della miscela [avanzato]
Due campane hanno pesi $\pi_1,\pi_2$ e la stessa larghezza $s$. Scrivi l'appartenenza di $x$ alla prima come funzione logistica, e mostra che per $s\to0$ diventa $1$ se $x$ è più vicino a $\mu_1$. Che ruolo hanno i pesi, al limite?
>>> soluzione
**La logistica.** $q=\sigma(z)$ con $z=\ln\tfrac{\pi_1}{\pi_2}+\tfrac{(x-\mu_2)^2-(x-\mu_1)^2}{2s^2}$.
---
**Il limite.** Se $x$ è più vicino a $\mu_1$ il secondo termine è positivo e cresce senza fine: $z\to\infty$, $q\to1$. Altrimenti $q\to0$.
---
**I pesi** restano nel termine finito, che al limite scompare. È il motivo per cui le $k$ medie tendono a fare gruppi di larghezza simile, comunque siano popolati.
:::

## Hai capito? {#domande}

::: domanda Aumento dell'inerzia e correttezza
Il tuo programma stampa l'inerzia dopo ogni mossa: $120$, $95$, $97$, $90$. Che cosa ne pensi?
( ) Va bene: alla fine è scesa. | Ogni singola mossa ha una garanzia, e una l'ha violata.
( ) Il metodo sta uscendo da un minimo locale. | Dai minimi locali le due mosse non escono mai.
(x) C'è un errore nel programma. | Nessuna delle due mosse può alzare l'inerzia. È un controllo gratuito.
:::

::: domanda Soluzioni diverse con inerzia simile
Due partenze danno inerzie $100$ e $103$ con gruppi molto diversi. Che cosa concludi?
( ) Che il metodo ha un difetto di programmazione. | Fermarsi in minimi diversi fa parte della sua natura.
( ) Che quella con $100$ è la verità. | È la migliore per l'inerzia, per un soffio.
(x) Che i dati non fissano bene i gruppi. | Due risposte quasi equivalenti e diverse sono un avvertimento sulla struttura.
:::

::: domanda Gruppi di ampiezza diversa
Un gruppo grande e largo sta accanto a uno piccolo e stretto. Quale metodo li distingue meglio?
( ) Nessuno: serve sapere i nomi. | I petali mostrano il contrario.
(x) Il miscuglio di campane. | Ogni campana ha la sua larghezza e il suo peso.
( ) Le $k$ medie. | Il confine cade a metà strada fra i centri, e taglia il gruppo largo.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Assegnare e spostare, a turno: ogni mossa abbassa l'inerzia.
- Ci si ferma in un minimo locale; servono molte partenze, meglio se lontane fra loro.
- Con le campane ogni dato appartiene un po' a tutti, e la verosimiglianza sale a ogni giro.
- Le $k$ medie sono il limite di campane uguali e strettissime.
:::

**Prima di questa lezione**: [Variabilità interna ed esterna ai gruppi](unit:raggruppamento-1); [Alberi, tabelle, rapporti di verosimiglianza](unit:probabilita-e-teorema-di-bayes-3).

**Dopo questa lezione**: [Metodi gerarchici e metodi di densità](unit:raggruppamento-3).

**Per approfondire**: S. P. Lloyd, «Least Squares Quantization in PCM», *IEEE Transactions on Information Theory*, 1982; T. Hastie, R. Tibshirani, J. Friedman, *The Elements of Statistical Learning*, capitoli 8 e 14.
