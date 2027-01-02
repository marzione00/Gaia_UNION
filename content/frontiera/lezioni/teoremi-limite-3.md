---
unit: teoremi-limite-3
titolo: Numerosità del campione
sottotitolo: Intervalli, approssimazioni e garanzie da calcolare prima di cominciare
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Collaudi senza guasti
Un pezzo ha superato trecento collaudi su trecento. Il produttore scrive «probabilità di guasto: zero». Quale affermazione sarebbe corretta? E quanti collaudi servono per dichiarare un guasto su diecimila?
:::

I teoremi limite dicono che la media si avvicina al valore vero. Chi lavora con i dati deve sapere quanto è vicina adesso, con i dati che ha, oppure quanti raccoglierne per arrivare alla precisione voluta. Servono formule rapide per il caso ordinario, correzioni per i casi in cui la campana è imprecisa, e garanzie per quando un errore costa caro. La lezione mette in fila gli attrezzi e dice quando prendere ciascuno.

## L'idea in parole {#idea}

::: idea Una rete attorno al valore vero
La media del campione cade vicino al valore vero, entro due deviazioni standard nel $95\%$ dei casi. Rovesciando il punto di vista: costruendo attorno alla media osservata un intervallo largo due deviazioni per parte, nel $95\%$ dei casi l'intervallo contiene il valore vero. Il valore vero sta fermo; è la rete che cambia posto da un campione all'altro.
:::

Chi lancia un cerchio attorno a un piolo lo centra diciannove volte su venti. Dopo un singolo lancio, a occhi chiusi, può dire quanto è affidabile il proprio braccio.

L'analogia ha due limiti.

- Il lanciatore conosce il proprio braccio da mille lanci. Qui l'affidabilità viene da un teorema, e vale quanto le sue ipotesi.
- Il cerchio ha sempre la stessa grandezza. L'intervallo si calcola dai dati, e con pochi dati può essere troppo stretto senza avvertire.

## L'esperimento guidato {#esperimento}

::: previsione Regola del tre
Trecento collaudi, nessun guasto. Quale probabilità di guasto è ancora compatibile con questo risultato, se si accetta di sbagliare al massimo una volta su venti?
( ) Soltanto zero.
( ) Fino a $\tfrac1{300}$.
(x) Fino a circa $\tfrac1{100}$.
( ) Fino al $5\%$.
>>> esito
Con probabilità di guasto $p$, trecento successi di fila hanno probabilità $(1-p)^{300}$. Per $p=0{,}01$ vale $0{,}049$, circa una volta su venti. La regola pratica è «tre diviso il numero delle prove». Per dichiarare al massimo uno su diecimila servono trentamila collaudi senza guasti.
:::

::: laboratorio campioni
{"vista":"forma","sorgente":"raro","n":100}
---
Ogni media è la quota di eventi rari in cento prove, con probabilità vera $0{,}05$. La campana segue le colonne? Guarda la coda sinistra: dove si ferma quella vera, e dove arriva la campana? Porta poi $n$ a $20$ e a $200$.
:::

Con $n=20$ ci si aspetta un solo evento, e le colonne sono pochissime, addossate allo zero: la campana assegna probabilità a quote negative. Con $n=200$ gli eventi attesi sono dieci e la somiglianza è buona. La regola in uso chiede almeno una decina di successi e una decina di insuccessi attesi, $np\ge 10$ e $n(1-p)\ge 10$. Conta quindi il numero di eventi osservati più della grandezza del campione.

## Il formalismo {#formalismo}

::: definizione Intervallo di confidenza
Per $n$ grande, l'intervallo $\bar x\pm z\,\dfrac{s}{\sqrt n}$, con $s$ deviazione standard del campione, contiene $\mu$ in una quota di campioni vicina a $2\Phi(z)-1$. Con $z=1{,}96$ la quota è il $95\%$. Per una proporzione $s=\sqrt{\hat p(1-\hat p)}$.
:::

::: legge Dimensione del campione
Per avere un errore $\varepsilon$ al livello scelto servono circa $n=\left(\dfrac{z\,\sigma}{\varepsilon}\right)^2$ osservazioni.
:::

::: lettura Dal requisito al numero
{"w":412,"h":226,"items":[{"t":"line","p":[212,16,212,196],"c":"force3","w":2.4,"dash":true},{"t":"line","p":[154,26.0,242,26.0],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[198,26.0,3.4],"c":"force","parte":"s"},{"t":"line","p":[177,38.2,265,38.2],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[221,38.2,3.4],"c":"force","parte":"s"},{"t":"line","p":[190,50.4,278,50.4],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[234,50.4,3.4],"c":"force","parte":"s"},{"t":"line","p":[163,62.6,251,62.6],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[207,62.6,3.4],"c":"force","parte":"s"},{"t":"line","p":[137,74.8,225,74.8],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[181,74.8,3.4],"c":"force","parte":"s"},{"t":"line","p":[180,87.0,268,87.0],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[224,87.0,3.4],"c":"force","parte":"s"},{"t":"line","p":[171,99.2,259,99.2],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[215,99.2,3.4],"c":"force","parte":"s"},{"t":"line","p":[226,111.4,314,111.4],"c":"force4","w":2.4,"parte":"e"},{"t":"circle","p":[270,111.4,3.4],"c":"force4","parte":"s"},{"t":"line","p":[148,123.6,236,123.6],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[192,123.6,3.4],"c":"force","parte":"s"},{"t":"line","p":[185,135.8,273,135.8],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[229,135.8,3.4],"c":"force","parte":"s"},{"t":"line","p":[159,148.0,247,148.0],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[203,148.0,3.4],"c":"force","parte":"s"},{"t":"line","p":[194,160.2,282,160.2],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[238,160.2,3.4],"c":"force","parte":"s"},{"t":"line","p":[166,172.4,254,172.4],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[210,172.4,3.4],"c":"force","parte":"s"},{"t":"line","p":[144,184.6,232,184.6],"c":"force","w":2.4,"parte":"e"},{"t":"circle","p":[188,184.6,3.4],"c":"force","parte":"s"},{"t":"text","p":[212,214],"s":"valore vero","size":14.5,"c":"force3"},{"t":"text","p":[330,115],"s":"mancato","size":14.5,"c":"force4","a":"start","parte":"z"}]}
---
$$n=\left(\frac{\parte{z}{z}\;\parte{s}{\sigma}}{\parte{e}{\varepsilon}}\right)^{2}$$

[z] $z$ : quanto si vuole essere sicuri: $1{,}96$ per il $95\%$, $2{,}58$ per il $99\%$
[s] $\sigma$ : quanto varia una singola osservazione
[e] $\varepsilon$ : la semilarghezza della rete: la precisione richiesta
:::

Quando la campana è insufficiente si usano disuguaglianze valide per ogni $n$. Per osservazioni comprese fra $0$ e $1$ la più comoda è quella di Hoeffding: $P(|\bar X_n-\mu|\ge\varepsilon)\le 2e^{-2n\varepsilon^2}$.

| Metodo | $n$ per $\varepsilon=0{,}03$ al $95\%$ | Quando si usa |
|---|---|---|
| campana | $1068$ | casi ordinari, $n$ grande |
| Hoeffding | $2050$ | garanzia per dati fra $0$ e $1$ |
| Chebyshev | $5556$ | si conosce soltanto la varianza |

Per i conteggi c'è un ritocco utile. Una variabile che assume valori interi ha barre larghe uno, e la barra di $60$ va da $59{,}5$ a $60{,}5$. Usando questi bordi, la **correzione di continuità**, la campana migliora molto.

Prima di raccogliere i dati conviene quindi fare tre passi. Si stabilisce quale errore è accettabile per la decisione da prendere. Si stima $\sigma$, con una prova ridotta o con il caso peggiore. Si calcola $n$, e ci si chiede se è raggiungibile. Se è troppo grande, è meglio saperlo subito: si può accettare un errore maggiore, ridurre la variabilità delle misure, oppure rinunciare senza sprecare tempo.

::: approfondimento Interpretazione della confidenza
Un intervallo calcolato, per esempio fra $0{,}49$ e $0{,}55$, contiene il valore vero oppure no. Il $95\%$ descrive il procedimento: applicato a molti campioni, colpisce diciannove volte su venti. Dire «c'è il $95\%$ di probabilità che il valore stia qui» richiede un passo in più, assegnare una probabilità ai valori possibili prima di vedere i dati, come nella stazione sul teorema di Bayes. Con molti dati e nessuna opinione forte di partenza le due letture danno numeri quasi uguali. Con pochi dati possono separarsi molto, e conviene dichiarare quale si sta usando.
:::

## Le dimostrazioni {#dimostrazione}

**L'intervallo.** Per il teorema centrale $P\!\left(-z\le\tfrac{\bar X_n-\mu}{\sigma/\sqrt n}\le z\right)\approx 2\Phi(z)-1$. Le due disuguaglianze, risolte rispetto a $\mu$, dicono $\bar X_n-z\tfrac{\sigma}{\sqrt n}\le\mu\le\bar X_n+z\tfrac{\sigma}{\sqrt n}$. Sostituire $\sigma$ con $s$ introduce un errore che svanisce per $n$ grande. $\square$

**La regola del tre.** Zero eventi in $n$ prove: $(1-p)^n=0{,}05$ dà $n\ln(1-p)=-3{,}00$. Per $p$ piccolo $\ln(1-p)\approx -p$, quindi $p\approx\tfrac3n$. $\square$

**Il caso peggiore di una proporzione.** $p(1-p)=\tfrac14-\left(p-\tfrac12\right)^2\le\tfrac14$. Senza informazioni su $p$ si usa $\sigma=\tfrac12$, e per il $95\%$ si ottiene la formula rapida $n\approx\tfrac1{\varepsilon^2}$. $\square$

## Esempi svolti {#esempi}

::: esempio Correzione di continuità
Con una moneta equa, quanto è probabile ottenere almeno $60$ teste in $100$ lanci?

**La campana semplice.** Media $50$, deviazione $5$: $z=2$, e $1-\Phi(2)\approx 0{,}0228$.

**Con la correzione.** «Almeno $60$» comincia a $59{,}5$: $z=1{,}9$, e $1-\Phi(1{,}9)\approx 0{,}0287$.

**Il valore esatto.** $0{,}0284$, sommando la binomiale. Mezzo punto di attenzione ha ridotto l'errore di venti volte.
:::

::: esempio Confronto fra due proporzioni
La versione A di una pagina è vista da $10\,000$ persone e $300$ comprano; la B da altre $10\,000$ e $340$ comprano. La B è migliore?

**La differenza.** $0{,}034-0{,}030=0{,}004$.

**La sua deviazione.** Le varianze si sommano: $\sqrt{\tfrac{0{,}030\cdot 0{,}970}{10\,000}+\tfrac{0{,}034\cdot 0{,}966}{10\,000}}\approx 0{,}0025$.

**Il giudizio.** $\tfrac{0{,}004}{0{,}0025}\approx 1{,}6$ deviazioni: l'intervallo al $95\%$, da $-0{,}001$ a $0{,}009$, contiene lo zero. I dati sono insufficienti.

**Quanti servivano.** Per portare quella differenza a $1{,}96$ deviazioni, circa $15\,000$ visite per versione. Questo conto andava fatto prima.
:::

::: esempio Intervallo per un tempo medio
In $144$ intervalli il tempo medio di risposta è $20$ ms, con deviazione $6$ ms. Intervallo di confidenza al $95\%$ e al $99\%$?

**La deviazione della media.** $\tfrac6{12}=0{,}5$ ms.

**Gli intervalli.** $20\pm 0{,}98$ e $20\pm 1{,}29$.

**Il dubbio.** Intervalli vicini nel tempo si somigliano. Se il rallentamento delle dieci riguarda anche quello delle dieci e un minuto, le osservazioni efficaci sono meno di $144$ e la rete vera è più larga.
:::

Il programma calcola quante volte la rete al $95\%$ prende davvero una proporzione, sommando la binomiale.

```python La copertura vera di un intervallo
from math import comb, sqrt

def copertura(n, p):
    totale = 0.0
    for k in range(n + 1):
        q = k / n
        raggio = 1.96 * sqrt(q * (1 - q) / n)
        if q - raggio <= p <= q + raggio:
            totale += comb(n, k) * p ** k * (1 - p) ** (n - k)
    return totale

for n, p in [(100, 0.5), (100, 0.1), (100, 0.02), (1000, 0.02)]:
    print(f"n = {n:4}  p = {p:4}  copertura {copertura(n, p):.3f}")
>>> uscita
n =  100  p =  0.5  copertura 0.943
n =  100  p =  0.1  copertura 0.932
n =  100  p = 0.02  copertura 0.866
n = 1000  p = 0.02  copertura 0.950
```

Con $p=0{,}02$ e cento prove la rete dichiara $95$ e prende $87$: gli eventi attesi sono due, troppo pochi. Con mille prove torna onesta.

## Gli errori tipici {#errori}

::: errore Intervallo confuso con dispersione dei dati
$20\pm 0{,}98$ ms riguarda la media. I singoli tempi, con deviazione $6$, vanno da circa $8$ a $32$ ms.
:::

::: errore Interruzione anticipata di una prova
Guardare i dati ogni giorno e chiudere la prova appena la differenza supera due deviazioni porta a scoperte false molto più spesso del $5\%$. Il numero di osservazioni si fissa prima, oppure si usano metodi pensati per i controlli ripetuti.
:::

::: errore Approssimazione normale con pochi eventi
Se gli eventi osservati sono pochi si usano la binomiale o Poisson direttamente. Il calcolatore somma cento termini in un istante.
:::

## Esercizi {#esercizi}

::: esercizio Limite superiore per un rischio [base]
Un drone ha completato $1500$ voli senza incidenti. Quale probabilità di incidente per volo si può escludere, con fiducia del $95\%$?
>>> soluzione
**La regola.** $\tfrac3{1500}=0{,}002$.
---
**La lettura.** Si escludono probabilità superiori a due su mille. Un uso quotidiano richiede molto di più.
:::

::: esercizio Numerosità per una media [base]
La deviazione di un processo è $0{,}08$ mm. Quanti pezzi misurare per stimare il diametro medio entro $0{,}01$ mm al $95\%$? E al $99\%$?
>>> soluzione
**Al 95%.** $\left(\tfrac{1{,}96\cdot 0{,}08}{0{,}01}\right)^2=15{,}68^2\approx 246$.
---
**Al 99%.** $\left(2{,}58\cdot 8\right)^2\approx 426$.
:::

::: esercizio Binomiale approssimata con e senza correzione [medio]
Con la campana, con e senza correzione, calcola la probabilità di ottenere fra $45$ e $55$ teste, estremi compresi, in $100$ lanci. Il valore esatto è $0{,}7287$.
>>> soluzione
**Senza.** $z=\pm1$: $0{,}683$.
---
**Con.** Da $44{,}5$ a $55{,}5$, $z=\pm 1{,}1$: $0{,}7287$.
---
**La ragione.** Le due mezze barre agli estremi valgono quasi cinque centesimi.
:::

::: esercizio Numerosità per il confronto di due cure [medio]
Si vuole scoprire se un farmaco alza la guarigione dal $50\%$ al $60\%$. Con due gruppi di $n$ persone, quale $n$ rende la differenza pari a $2{,}8$ deviazioni standard, valore usato in genere per avere l'$80\%$ di probabilità di accorgersene?
>>> soluzione
**La varianza della differenza.** $\tfrac{0{,}25+0{,}24}n=\tfrac{0{,}49}n$.
---
**La condizione.** $0{,}1=2{,}8\cdot\tfrac{0{,}7}{\sqrt n}$, quindi $\sqrt n=19{,}6$.
---
**Il numero.** $n\approx 385$ per gruppo. Per una differenza di cinque punti ne servirebbero circa quattro volte tanti.
:::

::: esercizio Confidenza simultanea [avanzato]
Si stimano mille proporzioni sugli stessi $n$ dati, e si vuole che tutte abbiano errore minore di $0{,}05$ con probabilità almeno $95\%$. Con Hoeffding quanto deve valere $n$? E per una sola proporzione?
>>> soluzione
**Una sola.** $2e^{-2n\cdot 0{,}0025}\le 0{,}05$: $n\ge\tfrac{\ln 40}{0{,}005}\approx 738$.
---
**Mille.** La probabilità che almeno una sbagli è al massimo la somma: $2000\,e^{-0{,}005n}\le 0{,}05$, $n\ge\tfrac{\ln 40\,000}{0{,}005}\approx 2120$.
---
**La lettura.** Mille domande costano meno del triplo di una, perché il numero di domande entra in un logaritmo. Su questo fatto poggia la teoria dell'apprendimento automatico.
:::

## Hai capito? {#domande}

::: domanda Ampiezza e livello di confidenza
Con gli stessi dati si passa dal $95\%$ al $99\%$. L'intervallo:
(x) Si allarga. | $z$ passa da $1{,}96$ a $2{,}58$: la sicurezza si paga in precisione.
( ) Si restringe. | Una rete più stretta mancherebbe più spesso il bersaglio.
( ) Resta uguale. | Resta uguale il centro.
:::

::: domanda Lettura corretta di un intervallo
Un intervallo al $95\%$ è $[0{,}49;\,0{,}55]$. Quale lettura è corretta?
( ) Il $95\%$ dei dati sta fra $0{,}49$ e $0{,}55$. | L'intervallo riguarda la media; i dati sono molto più dispersi.
( ) Il prossimo campione darà una media in quell'intervallo nel $95\%$ dei casi. | Anche il prossimo campione oscilla, attorno al valore vero e lontano da questo centro.
(x) Il procedimento usato contiene il valore vero in circa $95$ campioni su $100$. | La percentuale descrive l'affidabilità del metodo.
:::

::: domanda Scelta della legge per eventi rari
Su $50\,000$ persone si osservano $4$ casi di una malattia. Perché la formula con la campana è inaffidabile?
( ) Il campione è troppo piccolo. | Il campione è enorme; sono pochi gli eventi.
(x) Gli eventi sono troppo pochi. | Con quattro casi la distribuzione è asimmetrica: conviene Poisson.
( ) La malattia è ignota. | Il conto usa soltanto i numeri.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Media più o meno $1{,}96$ volte $\tfrac s{\sqrt n}$: la rete al $95\%$.
- Il numero di dati si calcola prima: $n=(z\sigma/\varepsilon)^2$.
- Zero eventi in $n$ prove: il massimo credibile è circa $\tfrac3n$.
- Con meno di una decina di eventi attesi si lascia la campana e si usa la legge esatta.
:::

**Prima di questa lezione**: [Legge dei grandi numeri e limite centrale](unit:teoremi-limite-2).

**Dopo questa lezione**: [Metodo Monte Carlo e distorsione dei campioni](unit:teoremi-limite-4).

**Per approfondire**: L. Wasserman, *All of Statistics*, i capitoli 4, 5 e 6; D. Freedman, R. Pisani e R. Purves, *Statistica*, i capitoli sugli intervalli di confidenza.
