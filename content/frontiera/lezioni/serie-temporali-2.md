---
unit: serie-temporali-2
titolo: Autocorrelazione e modelli autoregressivi
sottotitolo: Quanto oggi somiglia a ieri, e perché cento dati possono valerne dieci
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Incertezza di una media con dati dipendenti
Per quattro mesi si registra ogni giorno di quanto la temperatura si scosta dalla media del periodo. Con centoventi dati l'errore standard della media dovrebbe essere piccolo, $\tfrac s{\sqrt{120}}$. Ma dopo un giorno caldo ne viene quasi sempre un altro caldo. Quei centoventi numeri contengono davvero centoventi informazioni?
:::

Quasi tutte le formule delle stazioni precedenti hanno chiesto dati indipendenti. Nelle serie l'indipendenza è l'eccezione. Serve una misura della memoria, e un modo per correggere i conti.

## L'idea in parole {#idea}

::: idea Un'eco che si spegne
Batti le mani in una grande sala: il suono torna un po' più debole, poi ancora più debole, finché sparisce. In una serie con memoria ogni sorpresa lascia un'eco: domani ne resta una parte, dopodomani una parte di quella parte. Se la parte è l'$80\%$, dopo dieci giorni ne resta l'$11\%$. Se è il $100\%$ l'eco non si spegne mai, e la serie porta con sé tutte le sorprese della sua storia.
:::

L'analogia ha due limiti.

- L'eco torna uguale a se stessa. In una serie le echi di molte sorprese si sommano, e nessuna si distingue dalle altre.
- In una sala il suono può soltanto calare. Una serie può avere memoria negativa: dopo un valore alto ne arriva uno basso, come in un magazzino che corregge troppo le scorte.

## L'esperimento guidato {#esperimento}

::: previsione Numero effettivo di osservazioni
Ogni giorno conserva l'$80\%$ dello scostamento del giorno prima, più una scossa nuova. Per stimare la media, i centoventi giorni valgono quanto
( ) $120$ dati indipendenti
( ) $96$, l'$80\%$
( ) $24$, il $20\%$ nuovo di ogni giorno
(x) circa $13$
>>> esito
Circa $13$: il fattore è $\tfrac{1-0{,}8}{1+0{,}8}=\tfrac19$. L'errore standard vero è tre volte quello scritto dalla formula solita, e un intervallo «al $95\%$» calcolato ignorando la memoria contiene la media vera soltanto $47$ volte su $100$.
:::

::: laboratorio serie
{"vista":"memoria","memoria":0.8,"n":120,"ritardi":20}
---
Il grafico in basso mostra quanto la serie somiglia a se stessa spostata di uno, due, tre passi. Porta la memoria a $0$, poi a $-0{,}7$, poi a $1$. Con quale valore la serie smette di tornare verso la linea? Con memoria zero, quante barre escono comunque dalla fascia?
:::

Fra $0{,}95$ e $1$ il disegno della serie cambia poco e il suo carattere cambia del tutto. Sotto $1$ esiste un livello a cui la serie ritorna, magari dopo molto tempo. A $1$ quel livello sparisce: ogni posizione raggiunta diventa il nuovo punto di partenza. Con poche decine di osservazioni i due casi si distinguono a fatica, ed è uno dei problemi più difficili di tutta la materia.

## Il formalismo {#formalismo}

::: definizione Autocorrelazione
A ritardo $h$ è la correlazione fra la serie e se stessa spostata di $h$ passi:

$$r_h=\frac{\sum_{t=h+1}^n(y_t-\bar y)(y_{t-h}-\bar y)}{\sum_{t=1}^n(y_t-\bar y)^2}.$$

Il grafico di $r_h$ si chiama **correlogramma**. Se i dati sono indipendenti le barre stanno quasi tutte entro $\pm\tfrac{1{,}96}{\sqrt n}$.
:::

Una serie è **stazionaria** se media, varianza e autocorrelazioni sono le stesse in ogni tratto. Tendenza e stagione si tolgono prima: altrimenti il correlogramma mostra loro.

::: definizione Autoregressione di primo ordine
$x_t=\varphi\,x_{t-1}+\varepsilon_t$, con scosse $\varepsilon_t$ indipendenti di varianza $\sigma^2$. Con $|\varphi|<1$ è stazionaria, con varianza $\tfrac{\sigma^2}{1-\varphi^2}$ e autocorrelazioni $\varphi^h$. Con $\varphi=1$ è una **passeggiata a caso**: la varianza dopo $t$ passi è $t\sigma^2$ e cresce senza limite.
:::

::: lettura Due echi
{"w":430,"h":276,"items":[{"t":"line","p":[40,84,410,84],"c":"muted","w":1.6},{"t":"line","p":[58,84,58,24.0],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[58,24.0,5],"c":"force","parte":"l"},{"t":"line","p":[98,84,98,36.0],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[98,36.0,5],"c":"force","parte":"l"},{"t":"line","p":[138,84,138,45.6],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[138,45.6,5],"c":"force","parte":"l"},{"t":"line","p":[178,84,178,53.3],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[178,53.3,5],"c":"force","parte":"l"},{"t":"line","p":[218,84,218,59.4],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[218,59.4,5],"c":"force","parte":"l"},{"t":"line","p":[258,84,258,64.3],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[258,64.3,5],"c":"force","parte":"l"},{"t":"line","p":[298,84,298,68.3],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[298,68.3,5],"c":"force","parte":"l"},{"t":"line","p":[338,84,338,71.4],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[338,71.4,5],"c":"force","parte":"l"},{"t":"line","p":[378,84,378,73.9],"c":"force","w":5,"parte":"l"},{"t":"circle","p":[378,73.9,5],"c":"force","parte":"l"},{"t":"text","p":[408,42],"s":"φ = 0,8","size":16,"c":"force","a":"end","parte":"l"},{"t":"line","p":[40,178,410,178],"c":"muted","w":1.6},{"t":"line","p":[58,178,58,118.0],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[58,118.0,5],"c":"force2","parte":"a"},{"t":"text","p":[58,246],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[98,178,98,220.0],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[98,220.0,5],"c":"force2","parte":"a"},{"t":"text","p":[98,246],"s":"1","size":13.5,"c":"muted"},{"t":"line","p":[138,178,138,148.6],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[138,148.6,5],"c":"force2","parte":"a"},{"t":"text","p":[138,246],"s":"2","size":13.5,"c":"muted"},{"t":"line","p":[178,178,178,198.6],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[178,198.6,5],"c":"force2","parte":"a"},{"t":"text","p":[178,246],"s":"3","size":13.5,"c":"muted"},{"t":"line","p":[218,178,218,163.6],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[218,163.6,5],"c":"force2","parte":"a"},{"t":"text","p":[218,246],"s":"4","size":13.5,"c":"muted"},{"t":"line","p":[258,178,258,188.1],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[258,188.1,5],"c":"force2","parte":"a"},{"t":"text","p":[258,246],"s":"5","size":13.5,"c":"muted"},{"t":"line","p":[298,178,298,170.9],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[298,170.9,5],"c":"force2","parte":"a"},{"t":"text","p":[298,246],"s":"6","size":13.5,"c":"muted"},{"t":"line","p":[338,178,338,182.9],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[338,182.9,5],"c":"force2","parte":"a"},{"t":"text","p":[338,246],"s":"7","size":13.5,"c":"muted"},{"t":"line","p":[378,178,378,174.5],"c":"force2","w":5,"parte":"a"},{"t":"circle","p":[378,174.5,5],"c":"force2","parte":"a"},{"t":"text","p":[378,246],"s":"8","size":13.5,"c":"muted"},{"t":"text","p":[408,136],"s":"φ = −0,7","size":16,"c":"force2","a":"end","parte":"a"},{"t":"text","p":[222,266],"s":"ritardo","size":14,"c":"muted"}]}
---
$$\parte{l}{r_h=0{,}8^h}\qquad\parte{a}{r_h=(-0{,}7)^h}$$

[l] $\varphi=0{,}8$ : la somiglianza cala di un quinto a ogni passo; valori alti seguono valori alti
[a] $\varphi=-0{,}7$ : i vicini stanno da parti opposte, quelli a due passi dalla stessa parte
:::

$\varphi$ si stima con la [retta](unit:regressione-1) di ogni valore sul precedente. Il numero di dati indipendenti equivalenti, per stimare una media, è circa

$$n_{\text{eff}}=n\,\frac{1-\varphi}{1+\varphi}.$$

| Correlogramma | Serie | Che cosa fare |
|---|---|---|
| tutto entro la fascia | rumore | niente da prevedere oltre la media |
| scende come una potenza | memoria breve | autoregressione |
| scende lentissimo, quasi in linea retta | vaga, o ha una tendenza | passare alle differenze |
| picchi ogni $12$ | stagione rimasta | toglierla |

::: approfondimento Yule e le macchie solari
Le macchie solari aumentano e diminuiscono ogni undici anni circa, senza mai ripetersi esattamente. Fino al $1927$ si cercavano onde perfette nascoste nel rumore. George Udny Yule propose un'altra immagine. Pensate a un pendolo in una stanza, disse, e a dei ragazzi che gli tirano piselli da ogni parte: continua a oscillare con il proprio ritmo, e ogni colpo ne cambia per sempre l'ampiezza e il momento. Il disturbo fa parte del moto, invece di essere sovrapposto. Per descriverlo scrisse ogni valore in funzione dei due precedenti più una scossa. Erano nate le autoregressioni.
:::

## Le dimostrazioni {#dimostrazione}

**La varianza e le autocorrelazioni.** A regime $\operatorname{Var}(x_t)=\varphi^2\operatorname{Var}(x_{t-1})+\sigma^2$ con le due varianze uguali: $\operatorname{Var}(x)=\tfrac{\sigma^2}{1-\varphi^2}$. Applicando la regola $h$ volte, $x_t=\varphi^hx_{t-h}+(\text{scosse successive a }t-h)$. Le scosse successive sono indipendenti da $x_{t-h}$, quindi $\operatorname{Cov}(x_t,x_{t-h})=\varphi^h\operatorname{Var}(x)$. $\square$

**Quanto vale la media.** Con $\operatorname{Var}(x)=v$ e autocorrelazioni $\rho_h$,

$$\operatorname{Var}(\bar x)=\frac1{n^2}\sum_{s,t}\operatorname{Cov}(x_s,x_t)=\frac vn\left(1+2\sum_{h=1}^{n-1}\Big(1-\frac hn\Big)\rho_h\right).$$

Per $n$ grande e $\rho_h=\varphi^h$ la parentesi tende a $1+\tfrac{2\varphi}{1-\varphi}=\tfrac{1+\varphi}{1-\varphi}$. $\square$

**La passeggiata si allontana.** Con $\varphi=1$ e $x_0=0$, $x_t=\varepsilon_1+\dots+\varepsilon_t$: varianza $t\sigma^2$, scostamento tipico $\sigma\sqrt t$. Una varianza diversa in ogni istante: la serie non è stazionaria. $\square$

## Esempi svolti {#esempi}

::: esempio Calcolo di un correlogramma
Per la serie $1,3,5,3,1,3,5,3$ calcolare $r_1$, $r_2$ e $r_4$.

**Gli scarti.** La media è $3$: $-2,0,2,0,-2,0,2,0$. Somma dei quadrati $16$.

**Ritardo uno.** Ogni prodotto contiene uno zero: $r_1=0$.

**Ritardo due.** Tre prodotti uguali a $-4$ e gli altri nulli: $r_2=-0{,}75$.

**Ritardo quattro.** $4+0+4+0=8$: $r_4=0{,}5$. Con un ciclo perfetto ci si aspetterebbe $1$; mancano quattro prodotti su otto, perché la somma perde i termini oltre il bordo.
:::

::: esempio Errore standard corretto per la memoria
I centoventi scostamenti hanno media $0{,}4$ gradi, deviazione $1{,}7$ e $\varphi=0{,}8$. Il periodo è stato più caldo del solito?

**Ingenuo.** Errore $\tfrac{1{,}7}{\sqrt{120}}\approx 0{,}155$: $0{,}4$ dista $2{,}6$ errori, e il risultato sembra netto.

**Corretto.** $n_{\text{eff}}\approx 13{,}3$, errore $\tfrac{1{,}7}{\sqrt{13{,}3}}\approx 0{,}47$: meno di un errore standard.

**La lettura.** Un paio di settimane calde bastano a spostare la media di così poco.
:::

::: esempio Incertezza del coefficiente autoregressivo
In cento scostamenti $\sum x_tx_{t-1}=36$ e $\sum x_{t-1}^2=48$. Stimare $\varphi$ con il suo errore, circa $\sqrt{\tfrac{1-\varphi^2}n}$, e il tempo in cui un'eco si dimezza.

**La stima.** $\hat\varphi=\tfrac{36}{48}=0{,}75$, con errore $\sqrt{\tfrac{0{,}4375}{100}}\approx 0{,}066$: fra $0{,}62$ e $0{,}88$.

**Il dimezzamento.** $\tfrac{\ln0{,}5}{\ln\varphi}$ va da $1{,}5$ a $5{,}4$ passi, con valore centrale $2{,}4$.

**La lettura.** Un intervallo che sembra stretto su $\varphi$ diventa largo sulla durata della memoria. Conviene trasportare gli estremi e dichiarare l'intervallo della quantità che interessa davvero.
:::

Il programma crea tremila serie di centoventi giorni con media vera zero, e controlla quante volte i due intervalli la contengono.

```python L'intervallo che si fida troppo
import random
from math import sqrt
from statistics import mean, stdev

random.seed(21)
n, fi, prove = 120, 0.8, 3000
ingenuo = corretto = 0
for _ in range(prove):
    x = [random.gauss(0, 1 / sqrt(1 - fi ** 2))]
    while len(x) < n:
        x.append(fi * x[-1] + random.gauss(0, 1))
    m, s = mean(x), stdev(x)
    f = sum((a - m) * (b - m) for a, b in zip(x, x[1:])) / sum((a - m) ** 2 for a in x)
    valgono = n * (1 - f) / (1 + f)
    ingenuo += abs(m) <= 1.98 * s / sqrt(n)
    corretto += abs(m) <= 1.98 * s / sqrt(valgono)
print("ingenuo", f"{ingenuo / prove:.2f}")
print("corretto", f"{corretto / prove:.2f}")
>>> uscita
ingenuo 0.48
corretto 0.90
```

La correzione riporta la riuscita vicino a quella promessa. Resta un po' sotto, perché con tredici dati equivalenti anche la memoria stimata è incerta.

## Gli errori tipici {#errori}

::: errore Numerosità apparente di misure fitte
Misurando la temperatura ogni secondo si hanno $86\,400$ dati al giorno e pochissime informazioni in più che misurandola ogni ora. Conta quanto tempo è passato, rispetto alla durata della memoria.
:::

::: errore Regressione con residui autocorrelati
Se i residui hanno memoria positiva, gli errori standard della regressione sono troppo piccoli. Il controllo è rapido: si calcola $r_1$ dei residui.
:::

::: errore Ritardi significativi per caso
Con venti ritardi e puro rumore, una barra supera la fascia in media. È il problema dei [molti test](unit:test-di-ipotesi-4): si guarda la forma d'insieme.
:::

## Esercizi {#esercizi}

::: esercizio Osservazioni indipendenti equivalenti [base]
Una serie di $400$ valori ha $\varphi=0{,}6$. Quanti dati indipendenti vale per stimare la media? E con $\varphi=-0{,}6$? Come si spiega il secondo risultato?
>>> soluzione
**Memoria positiva.** $400\cdot\tfrac{0{,}4}{1{,}6}=100$.
---
**Memoria negativa.** $400\cdot\tfrac{1{,}6}{0{,}4}=1600$: più dei dati raccolti.
---
**Il motivo.** Ogni valore alto è seguito da uno basso che lo compensa, e la media si stabilizza più in fretta.
:::

::: esercizio Previsioni a uno e due passi [base]
Lo scostamento della temperatura ha $\varphi=0{,}7$. Oggi è $+6$ gradi. Quale scostamento ci si aspetta domani, fra tre giorni e fra dieci?
>>> soluzione
**I valori.** $4{,}2$; $6\cdot 0{,}343\approx 2{,}1$; $6\cdot 0{,}028\approx 0{,}17$.
---
**La lettura.** Fra dieci giorni la temperatura di oggi ha smesso di essere un'informazione.
:::

::: esercizio Tempo di dimezzamento di una scossa [medio]
Dopo quanti passi l'eco di una scossa si dimezza? Trova la formula e calcolala per $\varphi=0{,}5;\ 0{,}8;\ 0{,}95;\ 0{,}99$.
>>> soluzione
**La formula.** $\varphi^h=\tfrac12$ dà $h=\tfrac{\ln\frac12}{\ln\varphi}$.
---
**I valori.** $1$; $3{,}1$; $13{,}5$; $69$.
---
**La lettura.** Fra $0{,}95$ e $0{,}99$ i numeri sembrano vicini, e la memoria è cinque volte più lunga.
:::

::: esercizio Diagnosi di una passeggiata casuale [medio]
Di una serie $x_t$ il correlogramma scende lentissimo. Quello delle differenze $x_t-x_{t-1}$ è tutto entro la fascia. Che modello suggeriscono? Quale previsione dà per domani? E se le differenze avessero media $0{,}2$?
>>> soluzione
**Il modello.** Una passeggiata a caso: le variazioni sono rumore.
---
**La previsione.** Il valore di oggi.
---
**Con media $0{,}2$.** Una passeggiata con deriva: oggi più $0{,}2$, e più $0{,}2h$ fra $h$ giorni.
:::

::: esercizio Modello a media mobile di ordine uno [avanzato]
Sia $x_t=\varepsilon_t+\theta\,\varepsilon_{t-1}$. Calcola varianza e autocorrelazioni. Qual è il massimo di $r_1$? Come si distingue nel correlogramma da un'autoregressione?
>>> soluzione
**La varianza.** $(1+\theta^2)\sigma^2$.
---
**Le autocorrelazioni.** $x_t$ e $x_{t-1}$ condividono soltanto $\varepsilon_{t-1}$: covarianza $\theta\sigma^2$, quindi $\rho_1=\tfrac\theta{1+\theta^2}$. Da due passi in poi zero.
---
**Il massimo.** $\tfrac12$, per $\theta=1$.
---
**La differenza.** Qui il correlogramma si interrompe di colpo dopo un ritardo; nell'autoregressione si spegne a poco a poco.
:::

## Hai capito? {#domande}

::: domanda Frequenza di campionamento e informazione
Si passa da una misura al giorno a una all'ora, per lo stesso mese. Che cosa succede all'incertezza sulla media del mese?
( ) Aumenta. | Informazione in più, anche poca, può soltanto aiutare.
( ) Si divide per $\sqrt{24}$. | Varrebbe per dati indipendenti.
(x) Diminuisce poco: le misure vicine ripetono quasi la stessa informazione. | La memoria fra un'ora e l'altra è fortissima.
:::

::: domanda Riconoscimento della stazionarietà
Quale di queste serie è stazionaria?
(x) L'errore giornaliero di un orologio che viene rimesso a punto ogni sera. | Oscilla sempre allo stesso modo attorno allo stesso valore.
( ) La posizione di un ubriaco lungo una strada. | È una passeggiata: la varianza cresce con il tempo.
( ) La popolazione di un Paese. | Ha una tendenza.
:::

::: domanda Autocorrelazione stagionale
Il correlogramma di una serie mensile ha un picco di $0{,}7$ a ritardo $12$ e valori vicini a zero a ritardo $6$. Che cosa indica?
( ) Una memoria che dura dodici mesi. | Durerebbe anche a sei, e il valore a sei è quasi nullo.
( ) Un errore di calcolo: le autocorrelazioni devono diminuire. | Diminuiscono nell'autoregressione; con una stagione tornano a salire.
(x) Un ciclo annuale ancora presente nei dati. | Ogni mese somiglia allo stesso mese dell'anno prima.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- L'autocorrelazione misura quanto una serie somiglia a se stessa a distanza di $h$ passi.
- Nell'autoregressione l'eco di una scossa si riduce di un fattore $\varphi$ a ogni passo; con $\varphi=1$ resta per sempre.
- Con memoria positiva $n$ dati ne valgono $n\,\tfrac{1-\varphi}{1+\varphi}$, e gli intervalli soliti sono troppo stretti.
- Prima di guardare la memoria si tolgono tendenza e stagione.
:::

**Prima di questa lezione**: [Scomposizione di una serie](unit:serie-temporali-1).

**Dopo questa lezione**: [Previsione e lisciamento esponenziale](unit:serie-temporali-3).

**Per approfondire**: G. U. Yule, «On a Method of Investigating Periodicities in Disturbed Series», *Philosophical Transactions of the Royal Society A*, 1927; C. Chatfield, *The Analysis of Time Series*, i capitoli da 2 a 4.
