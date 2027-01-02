---
unit: stima-4
titolo: Stima bayesiana e limite di Cramér e Rao
sottotitolo: Contare ciò che si nasconde e usare ciò che già si sapeva
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Confronto fra punteggi con poche recensioni
Due negozi vendono lo stesso oggetto. Il primo ha $3$ recensioni, tutte positive: il $100\%$. Il secondo ne ha $100$, di cui $92$ positive. La stima di massima verosimiglianza mette in testa il primo. Dove compreresti?
:::

Quasi tutti scelgono il secondo, e il motivo è istruttivo: tre recensioni sono poche, e prima ancora di leggerle si sapeva che i negozi perfetti sono rari. La verosimiglianza parla soltanto dei dati. Questa lezione aggiunge due strumenti: un modo per far entrare nel conto ciò che si sapeva, e un limite sotto il quale nessuno stimatore centrato può scendere.

## L'idea in parole {#idea}

::: idea Opinioni di partenza come dati immaginari
Quello che si sapeva prima si può scrivere come un piccolo mucchio di dati già visti. «Di solito otto clienti su dieci sono contenti» diventa dieci recensioni immaginarie, otto positive e due negative. Poi si aggiungono quelle vere e si calcola la quota di tutte. Con tre recensioni vere pesano le immaginarie; con cento pesano le vere.
:::

È il modo in cui un allenatore giudica un nuovo giocatore. Alla prima partita con due gol pensa a una buona giornata, perché conosce centinaia di attaccanti e sa quanto segnano. Dopo un anno guarda i numeri di quel giocatore e lascia da parte gli altri.

L'analogia ha due limiti.

- L'allenatore può essere influenzato da simpatie. Nel calcolo l'opinione di partenza va scritta in chiaro, e chi la trova sbagliata può cambiarla e rifare il conto.
- I dati immaginari hanno un numero. Chi ne mette mille ha già deciso il risultato.

## L'esperimento guidato {#esperimento}

::: previsione Convergenza di due distribuzioni a priori
Prima dei dati, Anna ritiene ogni quota fra $0$ e $1$ ugualmente plausibile. Bruno è quasi certo che la quota sia vicina a $\tfrac12$: la sua opinione vale quaranta dati. Escono $7$ successi su $10$, poi $70$ su $100$. Come cambiano le loro stime?
( ) Bruno resta a $\tfrac12$: è già sicuro.
( ) Coincidono subito, perché i dati sono gli stessi.
(x) Con dieci dati restano lontane, con cento si avvicinano.
( ) Si allontanano sempre di più.
>>> esito
Con dieci dati Anna stima $0{,}67$ e Bruno $0{,}54$. Con cento $0{,}70$ e $0{,}64$. I dati veri si accumulano, quelli immaginari restano quanti erano: con abbastanza prove tutte le opinioni di partenza ragionevoli portano allo stesso posto. Un'opinione che dà probabilità zero a un valore resta l'eccezione: nessun dato la può spostare lì.
:::

::: laboratorio stime
{"vista":"aggiorna","scelte":[{"nome":"Tre recensioni, nessuna idea","prima":[1,1],"successi":3,"prove":3},{"nome":"Tre recensioni, otto su dieci di solito","prima":[8,2],"successi":3,"prove":3},{"nome":"Cento recensioni, otto su dieci di solito","prima":[8,2],"successi":92,"prove":100},{"nome":"Una moneta, quasi certo che sia onesta","prima":[20,20],"successi":7,"prove":10}],"massimo":100}
---
Confronta le prime tre situazioni: dove cade la curva finale, e quanto è larga? Poi, nell'ultima, aumenta le prove e trova quante ne servono perché la curva finale si stacchi da quella di partenza.
:::

Con l'opinione «otto su dieci» il primo negozio scende da $1$ a $0{,}85$ e il secondo passa da $0{,}92$ a $0{,}91$. La classifica si è rovesciata, d'accordo con il buon senso. La curva del primo è anche molto più larga: è il negozio di cui si sa meno.

## Il formalismo {#formalismo}

::: definizione Legge a priori e legge a posteriori
La legge **a priori** $\pi(\theta)$ descrive ciò che si riteneva di $\theta$ prima dei dati. La legge **a posteriori** è $\pi(\theta\mid x)\propto L(\theta)\,\pi(\theta)$: verosimiglianza per opinione di partenza, divisa per la costante che rende uguale a uno l'area.
:::

Per una quota conviene la legge **beta**, $\pi(\theta)\propto\theta^{a-1}(1-\theta)^{b-1}$, con media $\tfrac a{a+b}$. Dopo $k$ successi in $n$ prove

$$\text{Beta}(a,b)\ \longrightarrow\ \text{Beta}(a+k,\ b+n-k).$$

Aggiornare un'opinione è un'addizione. La nuova media è una via di mezzo fra la vecchia e la quota osservata:

$$\frac{a+k}{a+b+n}=\frac{w}{w+n}\cdot\frac aw+\frac n{w+n}\cdot\frac kn,\qquad w=a+b.$$

::: lettura I piccoli si fidano della media
{"w":424,"h":190,"items":[{"t":"line","p":[30,160,414,160],"c":"muted","w":1.6},{"t":"line","p":[30,156,30,164],"c":"muted","w":1.4},{"t":"text","p":[30,180],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[110,156,110,164],"c":"muted","w":1.4},{"t":"text","p":[110,180],"s":"5","size":13.5,"c":"muted"},{"t":"line","p":[190,156,190,164],"c":"muted","w":1.4},{"t":"text","p":[190,180],"s":"10","size":13.5,"c":"muted"},{"t":"line","p":[270,156,270,164],"c":"muted","w":1.4},{"t":"text","p":[270,180],"s":"15","size":13.5,"c":"muted"},{"t":"line","p":[350,156,350,164],"c":"muted","w":1.4},{"t":"text","p":[350,180],"s":"20","size":13.5,"c":"muted"},{"t":"line","p":[190,22,190,160],"c":"force3","w":2.2,"dash":true,"parte":"m"},{"t":"text","p":[198,20],"s":"media di tutti","size":15,"c":"force3","a":"start","parte":"m"},{"t":"circle","p":[382,56,6.5],"c":"force","parte":"p"},{"t":"arrow","p":[374,56,254,56],"c":"force","w":2.8,"parte":"p"},{"t":"text","p":[386,42],"s":"500 abitanti","size":14.5,"c":"force","a":"end","parte":"p"},{"t":"circle","p":[62,90,6.5],"c":"force","parte":"p"},{"t":"arrow","p":[70,90,146.8,90],"c":"force","w":2.8,"parte":"p"},{"t":"text","p":[54,114],"s":"500 abitanti","size":14.5,"c":"force","a":"start","parte":"p"},{"t":"circle","p":[254,124,6.5],"c":"force2","parte":"g"},{"t":"circle","vuoto":true,"p":[241.6,124,6.5],"c":"force2","parte":"g"},{"t":"text","p":[268,129],"s":"10 000 abitanti","size":14.5,"c":"force2","a":"start","parte":"g"}]}
---
$$\frac{\parte{m}{10\cdot 1000}+\parte{p}{22\cdot 500}}{1000+500}=14\qquad\frac{\parte{m}{10\cdot 1000}+\parte{g}{14\cdot 10\,000}}{1000+10\,000}\approx 13{,}6$$

[m] $w=1000$ : l'opinione di partenza, dieci casi ogni mille, vale mille abitanti immaginari
[p] $n=500$ : nei comuni piccoli il tasso osservato oscilla molto, e la stima si sposta di due terzi verso la media
[g] $n=10\,000$ : nel comune grande i dati parlano da soli
:::

Questo spostamento si chiama **contrazione**. Ogni stima diventa un po' distorta, e nell'insieme l'errore diminuisce. Le mappe dei tassi di malattia, le classifiche dei prodotti e molti metodi dell'apprendimento automatico la usano ogni giorno.

::: legge Limite di Cramér e Rao
Per ogni stimatore centrato $\hat\theta$, sotto condizioni di regolarità, $\operatorname{Var}(\hat\theta)\ge\dfrac1{I(\theta)}$, dove $I$ è l'informazione di Fisher di tutti i dati.
:::

Il teorema chiude una ricerca. Per una quota $\tfrac1I=\tfrac{p(1-p)}n$, che è la varianza di $\tfrac kn$: nessuna ricetta centrata, per quanto ingegnosa, può fare meglio della semplice frequenza. Chi vuole scendere sotto deve accettare una distorsione, cioè un'informazione che viene da fuori.

::: approfondimento Metrica di Fisher-Rao
Le quote $0{,}50$ e $0{,}60$ differiscono di $0{,}10$, come $0{,}01$ e $0{,}11$. Distinguere le prime due richiede però molti più lanci. L'informazione di Fisher suggerisce una distanza che tiene conto di questo: si percorre il tratto fra i due valori contando ogni passo in unità dell'errore locale. Per una quota la distanza è $2\,|\arcsin\sqrt{p_1}-\arcsin\sqrt{p_2}|$, cioè $0{,}20$ nel primo caso e $0{,}48$ nel secondo. Nell'articolo del $1945$ in cui dimostrò il limite, lo statistico indiano C. R. Rao propose anche questa idea: le leggi di probabilità formano una superficie curva, e l'informazione è il suo metro. Oggi quel campo si chiama geometria dell'informazione.
:::

## Le dimostrazioni {#dimostrazione}

**L'aggiornamento.** $L(\theta)\,\pi(\theta)\propto\theta^k(1-\theta)^{n-k}\cdot\theta^{a-1}(1-\theta)^{b-1}=\theta^{a+k-1}(1-\theta)^{b+n-k-1}$: la forma è quella di una beta con i nuovi parametri, e l'area uno fissa la costante. $\square$

**Il limite di Cramér e Rao.** Sia $U=\ell'(\theta)$ il punteggio, con $E(U)=0$ e $\operatorname{Var}(U)=I$. Poiché $\hat\theta$ è centrato, $\int\hat\theta(x)\,f(x;\theta)\,dx=\theta$. Derivando rispetto a $\theta$ e usando $f'=fU$ si ha $E(\hat\theta\,U)=1$, cioè $\operatorname{Cov}(\hat\theta,U)=1$. La correlazione fra due variabili è al massimo uno in valore assoluto, quindi

$$1=\operatorname{Cov}(\hat\theta,U)^2\le\operatorname{Var}(\hat\theta)\cdot I(\theta).\qquad\square$$

L'uguaglianza vale quando $\hat\theta-\theta$ è proporzionale al punteggio, come per la media di dati normali e per la frequenza di una quota. I numeri di serie della prima lezione sfuggono al teorema: lì l'intervallo dei valori possibili dipende da $N$, la derivata sotto l'integrale è vietata, e l'errore scende come $\tfrac1n$.

## Esempi svolti {#esempi}

::: esempio Metodo di cattura e ricattura
Si catturano $100$ pesci, si marcano e si liberano. Una settimana dopo se ne catturano $60$, e $12$ portano il segno. Quanti pesci ha il lago, e con quale errore?

**L'idea.** La quota di marcati nella seconda rete, $\tfrac{12}{60}$, imita quella del lago, $\tfrac{100}N$. Quindi $\hat N=\tfrac{100\cdot 60}{12}=500$.

**L'errore.** Decidono i $12$ pesci ripresi. L'errore relativo è circa $\sqrt{\tfrac{1}{12}\cdot\tfrac{48}{60}}\approx 0{,}26$, cioè $130$ pesci.

**Le condizioni.** Nessuno entra o esce dal lago, i segni restano, i marcati si rimescolano e si fanno prendere quanto gli altri.
:::

::: esempio Stima con zero eventi osservati
Un drone nuovo ha volato $20$ volte senza incidenti. La frequenza osservata è zero. Quale probabilità di incidente si può mettere in un preventivo?

**Con un'opinione piatta.** $\text{Beta}(1,1)$ diventa $\text{Beta}(1,21)$, con media $\tfrac1{22}\approx 0{,}045$. È la regola di successione di Laplace: un successo e un insuccesso immaginari.

**Con l'esperienza.** Se cento modelli simili hanno avuto in media un incidente ogni duecento voli, $\text{Beta}(1,199)$ diventa $\text{Beta}(1,219)$, media $0{,}0045$. Venti voli hanno aggiunto poco a ciò che si sapeva, e il risultato dipende dall'opinione scelta: va dichiarata.
:::

Il programma crea quattrocento comuni da cinquecento abitanti con tassi veri diversi, e confronta due stime: il tasso osservato e quello contratto verso la media.

```python La contrazione alla prova
import random
from math import sqrt

random.seed(5)
n, comuni = 500, 400
grezzo = contratto = 0.0
migliora = 0
for _ in range(comuni):
    vero = random.betavariate(10, 990)
    casi = sum(random.random() < vero for _ in range(n))
    a = casi / n - vero
    b = (10 + casi) / (1000 + n) - vero
    grezzo += a * a
    contratto += b * b
    migliora += abs(b) < abs(a)
print("errore del tasso osservato", f"{1000 * sqrt(grezzo / comuni):.1f}")
print("errore del tasso contratto", f"{1000 * sqrt(contratto / comuni):.1f}")
print("comuni in cui migliora", migliora)
>>> uscita
errore del tasso osservato 4.5
errore del tasso contratto 2.5
comuni in cui migliora 251
```

Gli errori sono in casi ogni mille abitanti. La contrazione quasi dimezza l'errore complessivo e in una minoranza dei comuni peggiora la stima: sono quelli con un tasso davvero insolito, che viene scambiato in parte per un caso.

## Gli errori tipici {#errori}

::: errore Classifica di campioni di numerosità diversa
In testa e in coda finiscono i gruppi più piccoli, per il solo effetto del caso. Prima di ordinare si contraggono le stime, oppure si mostra per ognuna la fascia dei valori credibili.
:::

::: errore Distribuzione a priori non dichiarata
Un risultato bayesiano vale quanto la legge a priori che contiene. Si scrive quale è, da dove viene, e quanto cambia il risultato con una scelta diversa.
:::

::: errore Catture con probabilità disuguali
Se alcuni animali cadono in trappola più volentieri di altri, nella seconda cattura i marcati abbondano e la popolazione risulta troppo piccola. L'indipendenza fra le due catture va pensata prima di gettare la rete.
:::

## Esercizi {#esercizi}

::: esercizio Aggiornamento di una legge beta [base]
L'opinione di partenza è $\text{Beta}(3,7)$. Seguono $14$ successi su $20$. Trova la legge finale e la sua media, e confrontala con le due quote di partenza.
>>> soluzione
**La legge.** $\text{Beta}(17,13)$.
---
**La media.** $\tfrac{17}{30}\approx 0{,}57$, fra $0{,}3$ e $0{,}7$, più vicina alla seconda perché venti prove pesano il doppio di dieci dati immaginari.
:::

::: esercizio Stima degli errori sfuggiti a due correttori [base]
Due correttori leggono lo stesso libro senza parlarsi. Il primo trova $40$ errori, il secondo $30$, e $24$ sono in comune. Quanti errori ha il libro? Quanti restano da trovare?
>>> soluzione
**Il totale.** Il secondo ha ritrovato $24$ dei $40$ errori «marcati» dal primo: vede circa il $60\%$ degli errori. $\hat N=\tfrac{40\cdot 30}{24}=50$.
---
**I mancanti.** Ne sono stati visti $40+30-24=46$. Restano circa $4$ errori.
:::

::: esercizio Indipendenza dall'ordine dei dati [medio]
Parti da $\text{Beta}(a,b)$. Prima arrivano $k_1$ successi su $n_1$, poi $k_2$ su $n_2$. Mostra che il risultato è uguale a quello ottenuto con tutti i dati insieme o in ordine inverso. Quale proprietà della verosimiglianza lo garantisce in generale?
>>> soluzione
**Il conto.** Dopo il primo gruppo $\text{Beta}(a+k_1,b+n_1-k_1)$, dopo il secondo $\text{Beta}(a+k_1+k_2,\ b+n_1+n_2-k_1-k_2)$. L'espressione è simmetrica nei due gruppi.
---
**La proprietà.** Per dati indipendenti la verosimiglianza totale è il prodotto delle due, e il prodotto è commutativo: $L_1L_2\,\pi=L_2L_1\,\pi$. L'opinione finale di oggi è quella di partenza di domani.
:::

::: esercizio Limite di Cramér-Rao per la legge di Poisson [medio]
Per $n$ conteggi di Poisson con media $\lambda$ calcola l'informazione di Fisher e verifica che la media campionaria raggiunge il limite di Cramér e Rao.
>>> soluzione
**La curva.** $\ell(\lambda)=-n\lambda+\sum_ix_i\ln\lambda+c$, con $c$ indipendente da $\lambda$.
---
**L'informazione.** $\ell''=-\tfrac{\sum x_i}{\lambda^2}$, con media $-\tfrac{n\lambda}{\lambda^2}$: $I=\tfrac n\lambda$.
---
**Il confronto.** $\operatorname{Var}(\bar X)=\tfrac\lambda n=\tfrac1I$. Uguaglianza: fra gli stimatori centrati la media è insuperabile.
:::

::: esercizio Contrazione ottimale [avanzato]
Un dato $x$ ha media $\theta$ e varianza $\sigma^2$. Il parametro $\theta$ è a sua volta estratto da una legge con media $m$ e varianza $\tau^2$. Fra le stime $cx+(1-c)m$ trova il $c$ che rende minimo $E\big((cx+(1-c)m-\theta)^2\big)$. Quanto vale l'errore ottenuto rispetto a quello di $x$?
>>> soluzione
**La scomposizione.** $cx+(1-c)m-\theta=c(x-\theta)-(1-c)(\theta-m)$. I due pezzi hanno covarianza zero.
---
**L'errore.** $c^2\sigma^2+(1-c)^2\tau^2$.
---
**Il minimo.** $c=\tfrac{\tau^2}{\sigma^2+\tau^2}$: ci si fida del dato quanto più i casi sono davvero diversi fra loro.
---
**Il guadagno.** L'errore quadratico diventa $\tfrac{\sigma^2\tau^2}{\sigma^2+\tau^2}=c\,\sigma^2$, sempre minore di $\sigma^2$.
:::

## Hai capito? {#domande}

::: domanda Tassi grezzi e popolazione
Nella mappa dei tassi grezzi di una malattia rara i valori più alti sono quasi tutti in comuni di montagna con poche centinaia di abitanti. Anche i valori più bassi. Che cosa sospetti?
( ) Che i medici di montagna sbaglino le diagnosi. | Possibile, e superfluo: basta il caso.
( ) Che la quota faccia ammalare. | Spiegherebbe i valori alti e lascerebbe un mistero quelli bassi.
(x) Che i comuni piccoli oscillino di più per caso. | Con poche centinaia di abitanti uno o due casi in più cambiano tutto il tasso.
:::

::: domanda Stimatori distorti e limite di Cramér-Rao
Un collega ha trovato uno stimatore con errore quadratico minore di $\tfrac1{I(\theta)}$. È possibile?
( ) No: il teorema lo vieta. | Il teorema riguarda gli stimatori centrati.
( ) Sì, con abbastanza dati. | Con più dati si abbassano insieme l'errore e il limite.
(x) Sì, se lo stimatore è distorto. | La contrazione lo fa, quando la media verso cui spinge è vicina al vero.
:::

::: domanda Perdita dei contrassegni
Nel lago un terzo dei segni si è staccato prima della seconda cattura. La stima di $N$ risulta
( ) troppo piccola. | Accadrebbe se i marcati si facessero prendere più degli altri.
(x) troppo grande. | Si ritrovano meno marcati, e $\tfrac{100\cdot 60}m$ cresce quando $m$ diminuisce.
( ) uguale, perché la perdita è casuale. | È casuale e sempre nella stessa direzione: toglie marcati, e mai ne aggiunge.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Una legge a priori si legge come un gruppo di dati già visti; l'aggiornamento è una somma.
- Con pochi dati conviene contrarre verso la media generale: si paga una distorsione e si guadagna in errore.
- Nessuno stimatore centrato scende sotto $\tfrac1I$.
- Per contare una popolazione nascosta si confrontano due catture indipendenti.
:::

**Prima di questa lezione**: [Stima di massima verosimiglianza](unit:stima-3); [Alberi, tabelle, rapporti di verosimiglianza](unit:probabilita-e-teorema-di-bayes-3).

**Dopo questa lezione**: [Significato di un intervallo di confidenza](unit:intervalli-di-confidenza-1).

**Per approfondire**: B. Efron e C. Morris, «Stein's Paradox in Statistics», *Scientific American*, 1977; C. R. Rao, «Information and the Accuracy Attainable in the Estimation of Statistical Parameters», *Bulletin of the Calcutta Mathematical Society*, 1945.
