---
unit: impostazione-e-validazione-3
titolo: Validazione incrociata
sottotitolo: Ogni dato impara e ogni dato giudica, a turno
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Scelta di un modello con venti misure
Hai venti misure, costose, e vuoi scegliere il grado di una curva. Se ne metti cinque da parte, impari da quindici e giudichi con cinque: poco per entrambe le cose. C'è un modo di usare tutte e venti per imparare e tutte e venti per giudicare?
:::

C'è, purché nessuna misura faccia le due cose nello stesso momento. Si divide il gruppo in parti e si fanno tanti esami quante sono le parti: ogni volta una resta fuori e giudica le altre.

## L'idea in parole {#idea}

::: idea Il giro degli esaminatori
In una classe divisa in cinque squadre, a turno una scrive le domande e le altre quattro studiano. Dopo cinque turni ogni squadra ha studiato quattro volte ed esaminato una volta, e la media dei cinque voti usa il lavoro di tutti.
:::

Il voto riguarda la **ricetta**, cioè il metodo con le sue manopole, più che una singola curva: in cinque turni le curve sono cinque. Quando la manopola è scelta, si impara un'ultima volta da tutti i dati.

L'analogia ha due limiti.

- Le squadre studiano per conto proprio. Qui due turni qualunque condividono la maggior parte dei dati, e i voti si somigliano più di quanto farebbero esami separati.
- Una classe si divide a caso senza danni. Dati raccolti nel tempo, o presi più volte dalla stessa persona, vanno divisi con criterio.

## L'esperimento guidato {#esperimento}

::: previsione Numero di parti della suddivisione
Con venti misure puoi fare due parti da dieci oppure venti parti da una. Che cosa cambia nella stima dell'errore?
(x) Con due parti si impara da soli dieci dati, e l'errore stimato è di solito troppo alto.
( ) Con due parti la stima è più precisa, perché ogni esame ha dieci domande.
( ) Con venti parti l'errore stimato è zero.
( ) Nulla, perché in entrambi i casi ogni misura giudica una volta.
>>> esito
Ogni misura giudica sempre una volta sola. Cambia da quante si impara: dieci nel primo caso, diciannove nel secondo. Una regola imparata da dieci dati è peggiore di quella che useremo alla fine, imparata da venti.
:::

::: laboratorio validazione
{"vista":"pieghe","curva":"onda","n":20,"rumore":0.35,"seme":2,"k":5,"manopola":"grado","valore":3}
---
Cambia la parte lasciata fuori e guarda la curva spostarsi. Poi porta le parti da $5$ a $2$: che cosa succede ai gradi alti? Infine passa alla manopola del freno.
:::

Con cinque parti il voto migliore va al grado $4$, con $0{,}161\pm0{,}037$. Il grado $3$ ha $0{,}197$: entro l'incertezza sono pari, e il più semplice dei due basta. Su duemila dati nuovi il grado $3$ sbaglia $0{,}163$ e il $4$ sbaglia $0{,}187$. Questa volta la prudenza ha avuto ragione.

## Il formalismo {#formalismo}

::: lettura Validazione incrociata
{"w":416,"h":222,"items":[{"t":"rect","p":[24,30,47,24],"c":"accent","parte":"e"},{"t":"rect","p":[76,30,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[128,30,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[180,30,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[232,30,47,24],"c":"force","parte":"f","vuoto":true},{"t":"arrow","p":[288,42,316,42],"c":"muted","w":1.8},{"t":"text","p":[334,48],"s":"E","sub":"1","size":17,"c":"accent","i":true,"parte":"e"},{"t":"rect","p":[24,62,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[76,62,47,24],"c":"accent","parte":"e"},{"t":"rect","p":[128,62,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[180,62,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[232,62,47,24],"c":"force","parte":"f","vuoto":true},{"t":"arrow","p":[288,74,316,74],"c":"muted","w":1.8},{"t":"text","p":[334,80],"s":"E","sub":"2","size":17,"c":"accent","i":true,"parte":"e"},{"t":"rect","p":[24,94,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[76,94,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[128,94,47,24],"c":"accent","parte":"e"},{"t":"rect","p":[180,94,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[232,94,47,24],"c":"force","parte":"f","vuoto":true},{"t":"arrow","p":[288,106,316,106],"c":"muted","w":1.8},{"t":"text","p":[334,112],"s":"E","sub":"3","size":17,"c":"accent","i":true,"parte":"e"},{"t":"rect","p":[24,126,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[76,126,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[128,126,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[180,126,47,24],"c":"accent","parte":"e"},{"t":"rect","p":[232,126,47,24],"c":"force","parte":"f","vuoto":true},{"t":"arrow","p":[288,138,316,138],"c":"muted","w":1.8},{"t":"text","p":[334,144],"s":"E","sub":"4","size":17,"c":"accent","i":true,"parte":"e"},{"t":"rect","p":[24,158,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[76,158,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[128,158,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[180,158,47,24],"c":"force","parte":"f","vuoto":true},{"t":"rect","p":[232,158,47,24],"c":"accent","parte":"e"},{"t":"arrow","p":[288,170,316,170],"c":"muted","w":1.8},{"t":"text","p":[334,176],"s":"E","sub":"5","size":17,"c":"accent","i":true,"parte":"e"},{"t":"line","p":[356,32,356,182],"c":"force3","w":3,"parte":"m"},{"t":"text","p":[384,104],"s":"media","size":15.5,"c":"force3","parte":"m"},{"t":"text","p":[384,124],"s":"CV","size":16,"c":"force3","parte":"m"},{"t":"text","p":[154,18],"s":"le cinque parti dei dati","size":14,"c":"muted"},{"t":"text","p":[154,212],"s":"piena: la parte che giudica","size":14.5,"c":"accent","parte":"e"}]}
---
Si dividono gli indici in $k$ parti $I_1,\dots,I_k$ di grandezza quasi uguale. Sia $\hat f^{(-j)}$ la regola imparata senza la parte $j$. Il voto della ricetta è

$$\mathrm{CV}=\parte{m}{\frac1k\sum_{j=1}^k}\ \parte{e}{\frac1{|I_j|}\sum_{i\in I_j}}\,L\big(y_i,\parte{f}{\hat f^{(-j)}}(x_i)\big)$$

[f] regola del giro : imparata dalle parti vuote della riga, senza guardare quella piena
[e] voto del giro, $E_j$ : l'errore medio sulla parte lasciata fuori, che giudica una volta sola
[m] media dei giri : alla fine ogni osservazione ha giudicato, e nessuna ha giudicato una regola che la conosceva
:::

La sua incertezza si stima con $\tfrac{s_E}{\sqrt k}$, dove $s_E$ è la deviazione dei $k$ voti.

Quell'incertezza è un'indicazione, un poco ottimista: i voti usano dati in comune, e il conto li tratta come indipendenti.

| Parti | Si impara da | Pregio | Prezzo |
|---|---|---|---|
| $2$ | metà dei dati | due soli adattamenti | voto pessimista |
| $5$ o $10$ | l'$80\%$ o il $90\%$ | buon compromesso, il più usato | da cinque a dieci adattamenti |
| $n$ | tutti meno uno | nessuna sorte nella divisione | $n$ adattamenti, salvo scorciatoie |

::: legge Formula di validazione per modelli lineari
Con i minimi quadrati, l'errore che si farebbe sull'osservazione $i$ imparando da tutte le altre è $\tfrac{e_i}{1-h_i}$, dove $e_i$ è il residuo solito e $h_i$ la sua leva. Un adattamento solo basta per tutti gli $n$ esami.
:::

**La regola della sobrietà.** Fra i voti quasi pari si sceglie la ricetta più semplice il cui voto sta entro un'incertezza dal migliore. È un'abitudine sana più che un teorema: il minimo esatto dipende dalla sorte della divisione.

**Un giro dentro l'altro.** Il voto della ricetta vincente è generoso, perché è stato usato per sceglierla. Se manca una busta chiusa, si fa un giro esterno: ogni volta si lascia fuori una parte, sulle altre si rifà tutta la scelta con un giro interno, e si giudica sulla parte lasciata fuori.

**Dividere con criterio.**

- Categorie rare: ogni parte deve contenerne la stessa quota.
- Più misure della stessa persona, o dello stesso apparecchio: stanno tutte nella stessa parte.
- Dati nel tempo: si impara dal passato e si giudica su ciò che viene dopo.

::: approfondimento Origine della validazione incrociata
L'idea di lasciare fuori una parte dei dati è vecchia, e fino agli anni settanta restò poco praticata: ogni giro era un adattamento da fare a mano o su un calcolatore condiviso. Nel $1974$ Mervyn Stone e nel $1975$ Seymour Geisser, ognuno per conto suo, ne fecero un metodo generale per scegliere e giudicare previsioni. Le scorciatoie come quella della leva nacquero in quegli anni, per ottenere $n$ esami al prezzo di uno.
:::

## Le dimostrazioni {#dimostrazione}

**La scorciatoia.** Sia $b_{(i)}$ la stima senza l'osservazione $i$, e sostituiamo $y_i$ con $y_i^*=x_i^{\mathsf T}b_{(i)}$, cioè proprio con il valore previsto dalle altre. La stima su questi dati corretti è ancora $b_{(i)}$: le altre osservazioni hanno già lì il loro minimo, e la $i$ aggiunge un errore pari a zero.

I valori adattati sono lineari nelle $y$, con coefficienti $h_{ij}$. Cambiando la sola $y_i$ il valore adattato in $i$ cambia di $h_i(y_i-y_i^*)$, quindi $\hat y_i-y_i^*=h_i(y_i-y_i^*)$. Sottraendo da $y_i-y_i^*$ si trova $e_i=(1-h_i)(y_i-y_i^*)$. $\square$

**Che cosa stima il voto.** Ogni $E_j$ è un esame onesto per una regola imparata da $n-|I_j|$ dati: la sua media è il rischio medio della ricetta con quel numero di dati. Lo stesso vale per la media dei $k$ voti. La somiglianza fra i voti cambia la varianza, mai la media. $\square$

## Esempi svolti {#esempi}

::: esempio Validazione lasciando fuori un dato
Per i punti $(0,1)$, $(1,2)$, $(2,2)$, $(3,4)$ la retta è $0{,}9+0{,}9x$, con residui $0{,}1$, $0{,}2$, $-0{,}7$, $0{,}4$ e leve $0{,}7$, $0{,}3$, $0{,}3$, $0{,}7$. Quanto vale l'errore lasciando fuori un punto alla volta?

**Gli errori.** $\tfrac{0{,}1}{0{,}3}\approx 0{,}33$; $\tfrac{0{,}2}{0{,}7}\approx 0{,}29$; $\tfrac{-0{,}7}{0{,}7}=-1$; $\tfrac{0{,}4}{0{,}3}\approx 1{,}33$.

**La media dei quadrati.** Circa $0{,}74$, contro $0{,}175$ sui dati visti.

**La lettura.** Con quattro punti e due coefficienti la retta insegue i dati da vicino. Il punto all'estremo pesa di più, e lasciarlo fuori costa caro.
:::

::: esempio Regola di un errore standard
Con dieci parti cinque ricette, dalla più semplice alla più libera, ricevono $0{,}31$, $0{,}24$, $0{,}21$, $0{,}20$, $0{,}23$. L'incertezza della migliore è $0{,}02$. Quale si sceglie?

**La soglia.** $0{,}20+0{,}02=0{,}22$.

**La scelta.** La più semplice sotto la soglia è la terza, con $0{,}21$.

**La lettura.** Il vantaggio della quarta è metà dell'incertezza: rifacendo la divisione potrebbe sparire.
:::

::: esempio Numero di adattamenti richiesti
Vuoi scegliere fra nove valori di una manopola con cinque parti, e giudicare onestamente il risultato con un giro esterno di cinque parti. Quante volte la macchina deve imparare?

**Il giro interno.** $9\cdot5=45$ volte, più una per rifare la regola scelta: $46$.

**Il giro esterno.** $5\cdot46=230$.

**La lettura.** Per una retta è un istante. Per una macchina che impara in un giorno sono sette mesi e mezzo: lì si torna alle tre pile.
:::

```python La scorciatoia alla prova
from statistics import fmean

x = [1, 2, 3, 4, 5, 6, 7, 8, 9, 14]
y = [2.1, 2.9, 4.2, 4.8, 6.1, 6.9, 8.2, 8.8, 10.1, 13.0]

def retta(x, y):
    mx, my = fmean(x), fmean(y)
    b = sum((u - mx) * (v - my) for u, v in zip(x, y)) / sum((u - mx) ** 2 for u in x)
    return my - b * mx, b

a, b = retta(x, y)
mx, S = fmean(x), sum((u - fmean(x)) ** 2 for u in x)
visto = lungo = corto = 0
for i in range(len(x)):
    e = y[i] - a - b * x[i]
    h = 1 / len(x) + (x[i] - mx) ** 2 / S
    c, d = retta(x[:i] + x[i + 1:], y[:i] + y[i + 1:])
    visto += e ** 2 / len(x)
    lungo += (y[i] - c - d * x[i]) ** 2 / len(x)
    corto += (e / (1 - h)) ** 2 / len(x)
print("sui dati visti", f"{visto:.4f}")
print("dieci rette", f"{lungo:.4f}")
print("una retta sola", f"{corto:.4f}")
>>> uscita
sui dati visti 0.1803
dieci rette 0.5602
una retta sola 0.5602
```

Le due strade danno lo stesso numero. La seconda adatta una retta sola.

## Gli errori tipici {#errori}

::: errore Errore di validazione usato come errore finale
Il voto della ricetta scelta è il più piccolo di molti, e una parte del merito è della sorte. Va dichiarato come voto di scelta, e l'esame si fa altrove.
:::

::: errore Suddivisione casuale di misure dipendenti
Se dieci battiti dello stesso cuore finiscono in parti diverse, la macchina impara a riconoscere quel cuore. Il voto promette una precisione che con una persona nuova sparisce.
:::

::: errore Regola di una sola suddivisione conservata
Finiti i turni, qualcuno conserva la regola con il voto migliore. Quel voto è alto anche perché la parte da giudicare era facile. Si impara di nuovo da tutti i dati, con la manopola scelta.
:::

## Esercizi {#esercizi}

::: esercizio Ruolo dei dati nelle suddivisioni [base]
Con $60$ dati e $6$ parti, da quanti dati si impara a ogni turno? Quante volte ogni dato giudica, e quante volte aiuta a imparare?
>>> soluzione
**A ogni turno** si impara da $50$ dati e si giudica con $10$.
---
**Ogni dato** giudica una volta e aiuta a imparare cinque volte.
:::

::: esercizio Media ed errore standard di validazione [base]
Cinque parti danno i voti $0{,}20$, $0{,}26$, $0{,}18$, $0{,}30$, $0{,}21$. Calcola il voto della ricetta e la sua incertezza.
>>> soluzione
**La media.** $\tfrac{1{,}15}5=0{,}23$.
---
**L'incertezza.** Gli scarti al quadrato sommano a $0{,}0096$: $s_E=\sqrt{\tfrac{0{,}0096}4}\approx 0{,}049$, e $\tfrac{0{,}049}{\sqrt5}\approx 0{,}022$.
:::

::: esercizio Formula abbreviata per la media [medio]
La regola è la media dei dati. Trova l'errore su $y_i$ quando lo si lascia fuori, in funzione dello scarto $y_i-\bar y$. Verifica con $1$, $2$, $6$.
>>> soluzione
**La formula.** Per il modello con la sola costante ogni leva vale $\tfrac1n$, quindi l'errore è $\tfrac{n}{n-1}(y_i-\bar y)$.
---
**La verifica.** $\bar y=3$ e $n=3$. Senza il $6$ la media è $1{,}5$ e l'errore $4{,}5=\tfrac32\cdot3$.
:::

::: esercizio Validazione del vicino più prossimo [medio]
Nella regola del vicino più vicino ogni dato è il vicino di se stesso. Di' quanto vale l'errore sui dati visti e come si ottengono gli $n$ esami senza imparare $n$ volte.
>>> soluzione
**Sui dati visti.** Zero, se non ci sono due casi identici con risposte diverse.
---
**Gli esami.** Per ogni dato si cerca il vicino escludendo il dato stesso: è la stessa ricerca, con un confronto in meno.
:::

::: esercizio Dato con leva unitaria [avanzato]
Che cosa succede alla scorciatoia se $h_i=1$? Trova un esempio con una retta e spiega che cosa significa per l'esame di quel punto.
>>> soluzione
**La formula.** Anche $e_i=0$, e il rapporto $\tfrac00$ è privo di significato.
---
**Un esempio.** Quattro punti con $x=1$ e uno con $x=5$: il quinto decide da solo la pendenza, e la retta gli passa sopra.
---
**Il significato.** Senza quel punto le $x$ sono tutte uguali e la pendenza resta indeterminata. L'esame è impossibile, perché nessun altro dato parla di ciò che accade lontano da $1$.
:::

## Hai capito? {#domande}

::: domanda Oggetto della validazione incrociata
Il voto ottenuto con dieci parti riguarda
( ) la regola imparata da tutti i dati. | Le regole giudicate sono dieci, imparate dal $90\%$ dei dati, e quella finale viene dopo.
(x) la ricetta: metodo e manopola, con circa quel numero di dati. | È ciò che si vuole sapere prima di imparare un'ultima volta.
( ) la migliore delle dieci regole. | Il voto è una media, e nessuna delle dieci viene premiata.
:::

::: domanda Validazione di una serie temporale
Hai tre anni di consumi giornalieri e vuoi prevedere il giorno dopo. Come dividi?
( ) Si tengono da parte tutti i lunedì. | I giorni vicini restano fra i dati visti, e il lunedì può avere consumi particolari.
( ) In dieci parti a caso, così ognuna contiene tutte le stagioni. | Si imparerebbe dal futuro: il giorno prima e quello dopo stanno quasi sempre fra i dati visti.
(x) Si impara fino a una data e si giudica sui giorni seguenti, spostando la data in avanti. | È la stessa situazione in cui la regola verrà usata.
:::

::: domanda Instabilità della scelta
Rifacendo la divisione in cinque parti, la ricetta migliore passa dal grado $4$ al grado $3$. Che cosa se ne conclude?
( ) C'è un errore nei calcoli. | La divisione è a sorte, e un poco di variazione è normale.
(x) I due voti sono vicini rispetto alla loro incertezza, e si può scegliere il più semplice. | Ripetere la divisione più volte e fare la media rende il confronto più stabile.
( ) I dati sono da buttare. | Sono pochi per distinguere quei due gradi, e bastano per escludere il grado $1$ e il grado $8$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- A turno ogni parte resta fuori e giudica: tutti i dati imparano, tutti giudicano, mai nello stesso momento.
- Il voto riguarda la ricetta. Dopo la scelta si impara ancora, da tutti i dati.
- Fra voti quasi pari vince la ricetta più semplice.
- Persone, luoghi e tempo decidono come dividere.
:::

**Prima di questa lezione**: [Distorsione, varianza, rumore](unit:impostazione-e-validazione-2); [Diagnostica del modello](unit:regressione-4).

**Dopo questa lezione**: [Fuga di informazione e cambi di distribuzione](unit:impostazione-e-validazione-4).

**Per approfondire**: G. James, D. Witten, T. Hastie, R. Tibshirani, *An Introduction to Statistical Learning*, capitolo 5; M. Stone, «Cross-Validatory Choice and Assessment of Statistical Predictions», *Journal of the Royal Statistical Society B*, 1974.
