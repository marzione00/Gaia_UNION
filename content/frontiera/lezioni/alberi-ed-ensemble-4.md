---
unit: alberi-ed-ensemble-4
titolo: Boosting del gradiente
sottotitolo: Alberi piccoli in fila, ognuno sugli sbagli rimasti
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Combinazione di modelli deboli
Un albero con una domanda sola sa fare pochissimo: divide i dati in due e risponde con due numeri. Una foresta di alberi così resta debole, perché la media di risposte rozze è rozza. Si può costruire un modello eccellente usando soltanto pezzi mediocri?
:::

Sì, se lavorano **in fila** invece che in parallelo. Ogni albero nuovo guarda soltanto gli errori lasciati da chi lo ha preceduto. Il metodo si chiama **boosting**, spinta.

## L'idea in parole {#idea}

::: idea Lo scultore
Uno scultore arriva alla forma finita per gradi. Toglie un blocco grosso, si allontana, guarda dove la statua è ancora lontana dal modello, e lì dà il colpo seguente. Ogni colpo è semplice. La somma di centinaia di colpi, ognuno dato dove serve, è un volto.
:::

I colpi vanno dati leggeri. Chi corregge tutto subito insegue anche le venature casuali della pietra.

L'analogia ha due limiti.

- Lo scultore vede il modello vero. L'algoritmo vede soltanto dati con il rumore, e a un certo punto comincia a scolpire quello.
- Il marmo tolto è perduto. Un albero, invece, può correggere in senso opposto quelli prima.

## L'esperimento guidato {#esperimento}

::: previsione Sovradattamento nel boosting
Si sommano alberelli con una domanda, ognuno corretto di tre decimi. L'errore sui punti visti scende sempre. Che cosa fa quello sui trecento punti nuovi?
( ) Scende sempre anche lui, come in una foresta.
( ) Resta fermo dopo il primo alberello.
(x) Scende fino a circa cinquanta alberelli, poi risale piano.
( ) Sale subito.
>>> esito
Il minimo è $0{,}098$ con $50$ alberelli; con $300$ si torna a $0{,}116$, mentre sui visti si è scesi a $0{,}012$. Qui il numero di alberi va scelto, con la validazione.
:::

::: laboratorio alberi
{"vista":"spinta"}
---
Aggiungi un alberello alla volta e guarda sotto gli errori rimasti. Poi cambia la quota: con una quota piccola quanti ne servono?
:::

## Il formalismo {#formalismo}

::: lettura Spinta con i minimi quadrati
{"w":428,"h":202,"items":[{"t":"line","p":[24,172,226,172],"c":"muted","w":1.4},{"t":"line","p":[45.0,96,224.4,96],"c":"muted","w":2.4,"dash":true},{"t":"line","p":[68,96,68,153],"c":"force2","w":3,"parte":"r"},{"t":"circle","p":[68,153,5.5],"c":"ax"},{"t":"line","p":[114,96,114,134],"c":"force2","w":3,"parte":"r"},{"t":"circle","p":[114,134,5.5],"c":"ax"},{"t":"line","p":[160,96,160,58],"c":"force2","w":3,"parte":"r"},{"t":"circle","p":[160,58,5.5],"c":"ax"},{"t":"line","p":[206,96,206,39],"c":"force2","w":3,"parte":"r"},{"t":"circle","p":[206,39,5.5],"c":"ax"},{"t":"poly","pts":[[45.0,119.8],[137.0,119.8],[137.0,72.2],[224.4,72.2]],"c":"accent","w":3,"parte":"n"},{"t":"text","p":[118,194],"s":"prima, e dopo mezzo passo","size":14,"c":"muted"},{"t":"text","p":[72,52],"s":"residui","size":15,"c":"force2","parte":"r"},{"t":"line","p":[248,98,414,98],"c":"muted","w":1.4},{"t":"circle","p":[278,155,5],"c":"force2","parte":"r"},{"t":"circle","p":[318,136,5],"c":"force2","parte":"r"},{"t":"circle","p":[358,60,5],"c":"force2","parte":"r"},{"t":"circle","p":[398,41,5],"c":"force2","parte":"r"},{"t":"poly","pts":[[258.0,145.5],[338.0,145.5],[338.0,50.5],[414.0,50.5]],"c":"force","w":3,"parte":"h"},{"t":"text","p":[334,194],"s":"l’alberello sui residui","size":14,"c":"force","parte":"h"},{"t":"text","p":[282.0,131.5],"s":"−2,5","size":15,"c":"force","parte":"h"},{"t":"text","p":[378.0,30.5],"s":"+2,5","size":15,"c":"force","parte":"h"}]}
---
Si parte da $F_0=\bar y$. A ogni passo $t$ si calcolano i residui, si adatta un albero piccolo $h_t$, si aggiorna:

$$\parte{r}{r_i=y_i-F_{t-1}(x_i)},\qquad F_t=F_{t-1}+\parte{n}{\nu}\,\parte{h}{h_t}$$

Nel disegno i dati valgono $1$, $2$, $6$, $7$ e la quota è $\tfrac12$: la previsione passa da $4$ a $2{,}75$ sui primi due e a $5{,}25$ sugli altri.
[r] residuo : ciò che per ora sfugge al modello
[h] albero piccolo : da una a quattro domande in fila, adattato sui residui
[n] quota : fra $0$ e $1$, quanta parte della correzione si accetta
:::

**Tre manopole.** Il numero di alberi $T$, la quota $\nu$, la grandezza degli alberi. Quota piccola e molti alberi danno di solito il risultato migliore, al prezzo del tempo. La grandezza decide quante misure possono agire insieme: con una domanda sola il modello è una somma di funzioni di una misura alla volta.

| quota | alberelli migliori | errore sui nuovi | errore a $300$ alberelli |
|---|---|---|---|
| $1$ | $12$ | $0{,}114$ | $0{,}148$ |
| $0{,}3$ | $50$ | $0{,}098$ | $0{,}116$ |
| $0{,}1$ | $133$ | $0{,}101$ | $0{,}104$ |
| $0{,}05$ | $285$ | $0{,}102$ | $0{,}102$ |

Il rumore dei dati è $0{,}25^2=0{,}0625$: nessun modello scenderebbe sotto quel pavimento.

::: legge Discesa del gradiente nello spazio delle funzioni
Per una perdita $L(y,F)$ si adatta ogni albero a $-\tfrac{\partial L}{\partial F}$, calcolata su ogni dato. Con i minimi quadrati è il residuo. Con la sorpresa della logistica è $y-p$.
:::

È la discesa del gradiente già vista per i coefficienti, con una differenza: qui a cambiare è la previsione, e l'albero trasporta la correzione anche ai punti mai visti.

**Pesare gli errori.** La prima versione, AdaBoost, dà a ogni dato un peso. Un classificatore debole con errore pesato $\varepsilon<\tfrac12$ riceve un voto $\alpha=\tfrac12\ln\tfrac{1-\varepsilon}\varepsilon$. Poi i dati sbagliati aumentano di peso per $e^{\alpha}$, quelli giusti calano per $e^{-\alpha}$. Il classificatore seguente si concentra su ciò che è ancora sbagliato.

| | Foresta | Spinta |
|---|---|---|
| gli alberi | grandi, indipendenti | piccoli, in fila |
| riduce soprattutto | la varianza | la distorsione |
| troppi alberi | nessun danno | si impara il rumore |
| si calcola | in parallelo | un passo dopo l'altro |

::: approfondimento Dalla teoria di Kearns e Valiant ad AdaBoost
Alla fine degli anni ottanta Michael Kearns e Leslie Valiant chiesero se un metodo appena migliore di una moneta si potesse trasformare in uno quanto si vuole preciso. Robert Schapire rispose di sì nel $1990$, con una costruzione che nessuno avrebbe usato in pratica. Con Yoav Freund, qualche anno dopo, ne trasse AdaBoost, che si scrive in dieci righe. Nel $2001$ Paul Viola e Michael Jones lo usarono per trovare i volti in un'immagine in tempo reale: è il riquadro che per anni è comparso sugli schermi delle fotocamere. Lo stesso anno Jerome Friedman lo rilesse come una discesa del gradiente.
:::

## Le dimostrazioni {#dimostrazione}

**Il residuo è un gradiente.** Con $L=\tfrac12(y-F)^2$ si ha $-\tfrac{\partial L}{\partial F}=y-F$. Con $p=\sigma(F)$ e la sorpresa, dalla lezione sulla logistica, $-\tfrac{\partial L}{\partial F}=y-p$. $\square$

**L'errore sui dati visti scende a ogni passo.** Un albero risponde in ogni foglia con la media dei residui, quindi il vettore $h$ delle sue risposte è la proiezione di $r$ sulle funzioni costanti nelle foglie, e $r\cdot h=\lVert h\rVert^2$. Allora

$$\lVert r-\nu h\rVert^2=\lVert r\rVert^2-\nu(2-\nu)\lVert h\rVert^2,$$

minore di $\lVert r\rVert^2$ per $0<\nu<2$, finché $h\ne0$. $\square$

**AdaBoost dimezza i torti.** Dopo l'aggiornamento il peso totale dei dati sbagliati è $\varepsilon e^{\alpha}=\sqrt{\varepsilon(1-\varepsilon)}$, quello dei giusti $(1-\varepsilon)e^{-\alpha}=\sqrt{\varepsilon(1-\varepsilon)}$. Sono uguali: per il passo seguente il classificatore appena usato vale una moneta. $\square$

## Esempi svolti {#esempi}

::: esempio Due passi di boosting
Dati: $x=1,2,3,4$ e $y=1,2,6,7$. Si usa un alberello con una domanda. Che cosa resta dopo un passo con $\nu=1$? E con $\nu=0{,}5$?

**L'inizio.** $F_0=4$, residui $-3,-2,2,3$. Il taglio migliore è a $2{,}5$, con risposte $-2{,}5$ e $2{,}5$.

**Con $\nu=1$.** Residui $-0{,}5,\,0{,}5,\,-0{,}5,\,0{,}5$: la somma dei quadrati passa da $26$ a $1$.

**Con $\nu=0{,}5$.** Residui $-1{,}75,\,-0{,}75,\,0{,}75,\,1{,}75$: somma $7{,}25$, cioè $26-0{,}75\cdot25$.

**La lettura.** La formula della dimostrazione torna, con $\lVert h\rVert^2=25$.
:::

::: esempio Aggiornamento dei pesi in AdaBoost
Dieci dati di peso $0{,}1$. Un classificatore ne sbaglia tre. Quanto vale il suo voto, e quali sono i pesi nuovi?

**Il voto.** $\varepsilon=0{,}3$, $\alpha=\tfrac12\ln\tfrac{0{,}7}{0{,}3}\approx 0{,}424$.

**I pesi.** I tre sbagliati: $0{,}1\cdot1{,}528$; i sette giusti: $0{,}1\cdot0{,}655$. La somma è $0{,}917$. Dividendo si ha $\tfrac16$ e $\tfrac1{14}$.

**La lettura.** Tre dati su dieci ora valgono metà del totale.
:::

::: esempio Scelta fra foresta e boosting
Hai $500$ casi, molte misure inutili, poco tempo per provare impostazioni. Un collega ne ha $200\,000$ e una settimana di calcolo. Che cosa conviene a ciascuno?

**A te** una foresta: va bene quasi senza regolazioni e dà la prova gratuita dei casi fuori dal sacco.

**A lui** la spinta, con quota piccola e un insieme di scelta per fermarsi: sui dati in tabella è spesso il metodo più preciso.

**La lettura.** Un pronostico così va verificato sui propri dati, con la validazione incrociata.
:::

```python Cento colpi di scalpello
from math import pi, sin
from random import Random

caso = Random(5)
def misure(n):
    x = sorted(caso.random() for _ in range(n))
    return x, [sin(2 * pi * v) + caso.gauss(0, 0.25) for v in x]

def alberello(x, r):
    migliore = None
    for k in range(1, len(x)):
        a, b = sum(r[:k]) / k, sum(r[k:]) / (len(x) - k)
        g = k * a * a + (len(x) - k) * b * b
        if migliore is None or g > migliore[0]:
            migliore = (g, (x[k - 1] + x[k]) / 2, a, b)
    return migliore[1:]

x, y = misure(40)
xn, yn = misure(1000)
F, G, quota = [0.0] * 40, [0.0] * 1000, 0.2
for t in range(1, 1001):
    s, a, b = alberello(x, [v - f for v, f in zip(y, F)])
    F = [f + quota * (a if v <= s else b) for v, f in zip(x, F)]
    G = [f + quota * (a if v <= s else b) for v, f in zip(xn, G)]
    if t in (1, 10, 30, 100, 300, 1000):
        visti = sum((v - f)**2 for v, f in zip(y, F)) / 40
        nuovi = sum((v - f)**2 for v, f in zip(yn, G)) / 1000
        print(f"{t:5} {visti:.3f} {nuovi:.3f}")
>>> uscita
    1 0.396 0.406
   10 0.146 0.149
   30 0.077 0.105
  100 0.037 0.090
  300 0.023 0.093
 1000 0.010 0.101
```

La prima colonna di errori scende sempre, come dice la dimostrazione. La seconda ha un minimo.

## Gli errori tipici {#errori}

::: errore Alberi aggiunti senza controllo
In una foresta è innocuo. Nella spinta ogni albero in più lavora sui residui rimasti, che alla fine sono soltanto rumore. Ci si ferma quando l'errore sui dati di scelta smette di calare.
:::

::: errore Tasso di apprendimento elevato
Con $\nu=1$ bastano pochi passi, e il risultato è di solito peggiore: ogni alberello decide da solo una parte troppo grande del modello.
:::

::: errore Etichette errate
Un dato con la classe scritta male resta sbagliato a ogni passo, e il suo peso cresce. Dopo molti passi il modello si dedica soprattutto a lui. Conviene guardare i dati più pesanti: spesso sono errori di trascrizione.
:::

## Esercizi {#esercizi}

::: esercizio Passo di boosting con tasso $0{,}5$ [base]
Con $x=1,2,3,4$ e $y=2,4,9,13$, fai un passo con $\nu=0{,}5$ e un alberello. Quali sono le nuove previsioni?
>>> soluzione
**I residui.** $F_0=7$: $-5,-3,2,6$.
---
**Il taglio.** A $2{,}5$, risposte $-4$ e $4$, somma dei quadrati rimasti $10$; a $1{,}5$ sarebbe $40{,}7$, a $3{,}5$ sarebbe $26$.
---
**Le previsioni.** $7\mp0{,}5\cdot4$: $5,5,9,9$.
:::

::: esercizio Passi per ridurre un residuo [base]
Un dato è solo nella sua foglia a ogni passo e ha residuo $8$. Dopo quanti passi il residuo scende sotto $1$, con $\nu=0{,}1$? E con $\nu=0{,}3$?
>>> soluzione
**La regola.** A ogni passo il residuo si moltiplica per $1-\nu$.
---
**I passi.** $8\cdot0{,}9^k<1$ per $k\ge20$; $8\cdot0{,}7^k<1$ per $k\ge6$.
:::

::: esercizio Tasso ottimale per un singolo passo [medio]
Dalla formula $\lVert r\rVert^2-\nu(2-\nu)\lVert h\rVert^2$ trova la quota che fa scendere di più l'errore in un passo. Che cosa accade con $\nu=2$, e con $\nu=2{,}5$? Perché allora si usa $0{,}1$?
>>> soluzione
**Il massimo** di $\nu(2-\nu)$ è a $\nu=1$: si toglie tutto $\lVert h\rVert^2$.
---
**Oltre.** Con $\nu=2$ l'errore resta uguale, con $2{,}5$ cresce di $1{,}25\lVert h\rVert^2$.
---
**Il motivo.** La formula parla dei dati visti. Passi piccoli fanno partecipare molti alberi diversi, e la loro somma è più liscia sui dati nuovi.
:::

::: esercizio Gradiente di altre funzioni di perdita [medio]
Trova ciò che ogni albero deve imparare con $L=|y-F|$, e con la sorpresa della logistica per $(y=1,p=0{,}9)$ e $(y=0,p=0{,}9)$. Quale perdita resiste meglio a un dato assurdo?
>>> soluzione
**Il valore assoluto.** $-\tfrac{\partial L}{\partial F}=\operatorname{sgn}(y-F)$: soltanto $+1$ o $-1$.
---
**La logistica.** $1-0{,}9=0{,}1$ e $0-0{,}9=-0{,}9$.
---
**L'assurdo.** Con i quadrati un dato lontanissimo dà un residuo enorme. Con il valore assoluto pesa quanto gli altri.
:::

::: esercizio Convergenza di AdaBoost [avanzato]
Ogni classificatore debole ha errore pesato $\varepsilon_t$. Si dimostra che l'errore finale sui dati visti è al massimo $\prod_t2\sqrt{\varepsilon_t(1-\varepsilon_t)}$. Con $\varepsilon_t=0{,}3$ sempre e cento dati, dopo quanti passi l'errore è certamente zero? Spiega da dove viene il prodotto.
>>> soluzione
**I passi.** $2\sqrt{0{,}21}\approx 0{,}9165$. L'errore è un multiplo di $\tfrac1{100}$: basta scendere sotto $0{,}01$, cioè $T>\tfrac{\ln100}{0{,}0872}\approx 52{,}8$. Cinquantatré passi.
---
**Il prodotto.** Con classi $\pm1$, il peso del dato $i$ prima delle divisioni è $\tfrac1ne^{-y_iF(x_i)}$, con $F=\sum_t\alpha_th_t$. Il totale è il prodotto delle somme $Z_t=2\sqrt{\varepsilon_t(1-\varepsilon_t)}$ usate per normalizzare.
---
**Il limite.** Un dato sbagliato ha $y_iF\le0$, quindi $e^{-y_iF}\ge1$: la quota di errori è al massimo quel totale.
:::

## Hai capito? {#domande}

::: domanda Parallelismo di foreste e boosting
Hai cento processori. Quale metodo si presta di più a usarli tutti, un albero ciascuno?
( ) È uguale, il numero di alberi è lo stesso. | Conta l'ordine in cui servono, che nella spinta è obbligato.
(x) La foresta. | I suoi alberi non hanno bisogno l'uno dell'altro.
( ) La spinta. | L'albero $t$ ha bisogno dei residui lasciati dall'albero $t-1$.
:::

::: domanda Limiti degli alberi con una suddivisione
Una spinta usa soltanto alberi con una domanda. Che cosa non può mai imparare?
( ) Una curva liscia. | Con molti gradini piccoli ci si avvicina quanto si vuole.
( ) Una relazione decrescente. | Ogni gradino può salire o scendere.
(x) Una scacchiera, dove conta la combinazione di due misure. | La somma di funzioni di una misura alla volta la vede piatta.
:::

::: domanda Residui privi di struttura
Dopo ottanta alberi i residui sui dati visti sembrano puro rumore, e l'errore sui dati di scelta è fermo da trenta passi. Che cosa fai?
( ) Continui fino a residui nulli. | Resterebbe da imparare il rumore, che nei dati nuovi sarà diverso.
( ) Passi ad alberi più grandi, per finire prima. | Imparerebbero il rumore più in fretta.
(x) Ti fermi, e tieni il numero di alberi con l'errore di scelta più basso. | È l'arresto anticipato: il numero di passi fa da freno.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- La spinta somma alberi piccoli in fila, ognuno adattato agli errori rimasti.
- È una discesa del gradiente in cui, al posto dei coefficienti, cambia la previsione.
- Quota piccola, molti alberi, e un insieme di scelta per decidere quando fermarsi.
- La foresta riduce la varianza, la spinta la distorsione: e la spinta può imparare il rumore.
:::

**Prima di questa lezione**: [Foreste casuali](unit:alberi-ed-ensemble-3); [Minimi e punti critici](unit:ottimizzazione-libera-e-vincolata-1).

**Dopo questa lezione**: [Classificatori a massimo margine](unit:metodi-kernel-1).

**Per approfondire**: J. H. Friedman, «Greedy Function Approximation: A Gradient Boosting Machine», *Annals of Statistics*, 2001; R. E. Schapire, Y. Freund, *Boosting: Foundations and Algorithms*, 2012.
