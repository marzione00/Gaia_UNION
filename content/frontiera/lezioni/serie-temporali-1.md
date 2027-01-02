---
unit: serie-temporali-1
titolo: Scomposizione di una serie
sottotitolo: Separare ciò che cresce, ciò che torna e ciò che resta
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Consumo di gas e stagionalità
Nel terzo trimestre del $1967$ il Regno Unito consumò $112$ milioni di therm di gas, contro i $176$ del secondo: il $36\%$ in meno. Un titolo direbbe «crollo dei consumi». Eppure in quegli anni il consumo cresceva. Che cosa va tolto dal numero per sapere come andavano davvero le cose?
:::

D'estate si scalda meno, ogni anno. Il confronto fra due trimestri vicini mescola il calendario con la notizia. Finora i dati di questo corso si potevano mescolare come carte senza perdere niente; qui l'ordine è metà dell'informazione. Una sequenza di misure nel tempo si chiama **serie temporale**.

## L'idea in parole {#idea}

::: idea Tre storie sovrapposte
Una serie si può pensare come la somma di tre storie. Una lenta, la **tendenza**: dove si sta andando. Una che si ripete, la **stagione**: che cosa fa sempre l'inverno. Una imprevedibile, il **resto**: che cosa è successo questa volta. Separarle permette di rispondere a tre domande diverse, e di riconoscere la notizia vera, che di solito sta nel resto.
:::

Un musicista fa lo stesso con una canzone: riconosce il basso che si muove lento, il ritmo che torna a ogni battuta, e sopra la voce che improvvisa.

L'analogia ha due limiti.

- Nella canzone le parti sono state suonate davvero da tre persone. In una serie la separazione è una scelta di chi analizza, e un altro metodo la farebbe un po' diversa.
- Il ritmo di una canzone è costante. La stagione può cambiare con gli anni, per esempio quando il gas passa dai fornelli ai termosifoni.

## L'esperimento guidato {#esperimento}

::: previsione Ampiezza di una media mobile
Per far emergere la tendenza si sostituisce ogni valore con la media dei suoi vicini. I dati sono trimestrali. Quanti trimestri conviene mediare?
( ) Due, per restare vicini ai dati.
( ) Tre, perché un numero dispari ha un centro.
(x) Quattro.
( ) Il più possibile.
>>> esito
Quattro: ogni finestra contiene un inverno, una primavera, un'estate e un autunno, e la stagione si cancella da sola. Con tre trimestri ne manca sempre uno, e la media continua a ondeggiare. Con moltissimi sparirebbe anche la tendenza.
:::

::: laboratorio serie
{"vista":"scomposta","valori":[160.1,129.7,84.8,120.1,160.1,124.9,84.8,116.9,169.7,140.9,89.7,123.3,187.3,144.1,92.9,120.1,176.1,147.3,89.7,123.3,185.7,155.3,99.3,131.3,200.1,161.7,102.5,136.1,204.9,176.1,112.1,140.9],"periodo":4,"massimo":14,"unita":"milioni di therm"}
---
Sono trentadue trimestri, dal $1960$ al $1967$. Cambia il periodo da $4$ a $3$, poi a $5$, e guarda la tendenza e il resto. Con il periodo giusto, quale trimestre ha il resto più grande? Trovalo sulla serie originale: si vedeva?
:::

La stagione vale $+45$ d'inverno, $+11$ in primavera, $-43$ d'estate, $-13$ in autunno. Il resto, con deviazione $4{,}4$, è dieci volte più piccolo. Tolta la stagione, i due trimestri del titolo diventano $165$ e $156$: una flessione modesta, dopo un secondo trimestre insolitamente alto.

## Il formalismo {#formalismo}

Siano $y_1,\dots,y_n$ i valori in ordine e $s$ il **periodo**, il numero di osservazioni in un ciclo: $4$ per i trimestri, $12$ per i mesi, $7$ per i giorni della settimana.

::: definizione Modelli di scomposizione
**Additiva**: $y_t=T_t+S_t+R_t$. La tendenza $T_t$ è la **media mobile** centrata su un periodo. La stagione $S_t$ è la media degli scarti $y_t-T_t$ nello stesso posto del ciclo, corretta perché i suoi $s$ valori abbiano somma zero. Il resto è ciò che avanza.
:::

Con $s$ dispari la media mobile è quella dei vicini. Con $s$ pari una finestra di $s$ valori ha il centro fra due istanti: se ne prendono $s+1$ e si dà peso metà ai due estremi, che cadono nella stessa stagione. Per i trimestri

$$T_t=\tfrac14\left(\tfrac12y_{t-2}+y_{t-1}+y_t+y_{t+1}+\tfrac12y_{t+2}\right).$$

::: lettura Il gas, trimestre per trimestre
{"w":430,"h":176,"items":[{"t":"line","p":[40,146,410,146],"c":"muted","w":1.6},{"t":"poly","pts":[[40.0,58.3],[55.6,84.5],[71.2,123.1],[86.8,92.7],[102.4,58.3],[118.0,88.6],[133.6,123.1],[149.2,95.5],[164.8,50.1],[180.4,74.8],[196.0,118.9],[211.6,90.0],[227.2,34.9],[242.8,72.1],[258.4,116.1],[274.0,92.7],[289.6,44.6],[305.2,69.3],[320.8,118.9],[336.4,90.0],[352.0,36.3],[367.6,62.4],[383.2,110.6],[398.8,83.1]],"c":"force","w":2.4,"parte":"s"},{"t":"poly","pts":[[71.2,89.6],[86.8,90.2],[102.4,90.7],[118.0,91.0],[133.6,90.3],[149.2,87.6],[164.8,85.3],[180.4,84.1],[196.0,81.5],[211.6,79.3],[227.2,78.6],[242.8,78.6],[258.4,80.2],[274.0,81.0],[289.6,81.0],[305.2,81.0],[320.8,79.6],[336.4,77.8],[352.0,75.9],[367.6,74.0]],"c":"force2","w":3.4,"parte":"t"},{"t":"circle","p":[40.0,58.3,3.6],"c":"force","parte":"s"},{"t":"circle","p":[55.6,84.5,3.6],"c":"force","parte":"s"},{"t":"circle","p":[71.2,123.1,3.6],"c":"force","parte":"s"},{"t":"circle","p":[86.8,92.7,3.6],"c":"force","parte":"s"},{"t":"circle","p":[102.4,58.3,3.6],"c":"force","parte":"s"},{"t":"circle","p":[118.0,88.6,3.6],"c":"force","parte":"s"},{"t":"circle","p":[133.6,123.1,3.6],"c":"force","parte":"s"},{"t":"circle","p":[149.2,95.5,3.6],"c":"force","parte":"s"},{"t":"circle","p":[164.8,50.1,3.6],"c":"force","parte":"s"},{"t":"circle","p":[180.4,74.8,3.6],"c":"force","parte":"s"},{"t":"circle","p":[196.0,118.9,3.6],"c":"force","parte":"s"},{"t":"circle","p":[211.6,90.0,3.6],"c":"force","parte":"s"},{"t":"circle","p":[227.2,34.9,3.6],"c":"force","parte":"s"},{"t":"circle","p":[242.8,72.1,3.6],"c":"force","parte":"s"},{"t":"circle","p":[258.4,116.1,3.6],"c":"force","parte":"s"},{"t":"circle","p":[274.0,92.7,3.6],"c":"force","parte":"s"},{"t":"circle","p":[289.6,44.6,3.6],"c":"force","parte":"s"},{"t":"circle","p":[305.2,69.3,3.6],"c":"force","parte":"s"},{"t":"circle","p":[320.8,118.9,3.6],"c":"force","parte":"s"},{"t":"circle","p":[336.4,90.0,3.6],"c":"force","parte":"s"},{"t":"circle","p":[352.0,36.3,3.6],"c":"force","parte":"s"},{"t":"circle","p":[367.6,62.4,3.6],"c":"force","parte":"s"},{"t":"circle","p":[383.2,110.6,3.6],"c":"force","parte":"s"},{"t":"circle","p":[398.8,83.1,3.6],"c":"force","parte":"s"},{"t":"line","p":[102.4,87.7,102.4,63.3],"c":"force3","w":2.4,"dash":true,"parte":"c"},{"t":"line","p":[164.8,82.3,164.8,55.1],"c":"force3","w":2.4,"dash":true,"parte":"c"},{"t":"line","p":[227.2,75.6,227.2,39.9],"c":"force3","w":2.4,"dash":true,"parte":"c"},{"t":"line","p":[289.6,78.0,289.6,49.6],"c":"force3","w":2.4,"dash":true,"parte":"c"},{"t":"line","p":[352.0,72.9,352.0,41.3],"c":"force3","w":2.4,"dash":true,"parte":"c"},{"t":"text","p":[40.0,165],"s":"1960","size":13,"c":"muted"},{"t":"text","p":[102.4,165],"s":"1961","size":13,"c":"muted"},{"t":"text","p":[164.8,165],"s":"1962","size":13,"c":"muted"},{"t":"text","p":[227.2,165],"s":"1963","size":13,"c":"muted"},{"t":"text","p":[289.6,165],"s":"1964","size":13,"c":"muted"},{"t":"text","p":[352.0,165],"s":"1965","size":13,"c":"muted"}]}
---
$$\parte{s}{y_t}=\parte{t}{T_t}+\parte{c}{S_t}+R_t$$

[s] $y_t$ : i consumi trimestrali, con un picco ogni inverno
[t] $T_t$ : la media mobile su quattro trimestri; ai bordi mancano due valori per parte
[c] $S_t$ : lo scarto dell'inverno, quasi uguale ogni anno: circa $45$
:::

Il valore **destagionalizzato** è $y_t-S_t$. È quello che gli istituti di statistica pubblicano per l'occupazione e la produzione, perché due mesi vicini diventino confrontabili.

**Quando l'onda cresce.** Se d'inverno si consuma sempre il $30\%$ in più, l'ampiezza della stagione cresce con il livello. Si usa la forma **moltiplicativa** $y_t=T_t\cdot S_t\cdot R_t$, che con i logaritmi torna una somma.

| Disegno della serie | Che cosa suggerisce |
|---|---|
| onde di ampiezza costante | scomposizione additiva |
| onde che crescono con il livello | logaritmi, poi additiva |
| un gradino improvviso | è cambiato qualcosa: metodo, legge, definizione |
| resto che ondeggia a lungo sopra e poi sotto zero | c'è [memoria](unit:serie-temporali-2) fra osservazioni vicine |

::: approfondimento Curva di Keeling
Nel marzo del $1958$ Charles David Keeling cominciò a misurare l'anidride carbonica nell'aria sul vulcano Mauna Loa, alle Hawaii. Il primo anno trovò un'onda: il valore scende da maggio a settembre, quando le foreste dell'emisfero nord crescono, e risale d'inverno. Il secondo anno l'onda era uguale e un po' più in alto. Da allora la stagione è rimasta di circa $6$ parti per milione, mentre la tendenza è passata da $315$ a oltre $420$. Una serie breve avrebbe mostrato soltanto il respiro delle foreste. Ne servì una lunga, tenuta in vita per decenni contro i tagli di bilancio, per vedere l'altra storia.
:::

## Le dimostrazioni {#dimostrazione}

**La media mobile cancella la stagione.** Sia $S_t$ periodica con periodo $s$ e somma zero su un ciclo. Una finestra di $s$ valori consecutivi contiene ogni posto del ciclo una volta sola, e la somma è zero. Con la finestra di $s+1$ valori e pesi metà agli estremi, i due estremi sono lo stesso posto del ciclo e insieme contano uno: ancora zero. $\square$

**E conserva le rette.** Se $T_t=a+bt$, la media pesata con pesi simmetrici attorno a $t$ è $a+bt$: i termini $bk$ e $-bk$ si annullano. Una curva invece viene un po' schiacciata: per $T_t=t^2$ resta in più $\sum_kw_kk^2$, che per i trimestri vale $\tfrac14(2+1+1+2)=1{,}5$. $\square$

**Riduce il rumore.** Con resti indipendenti di varianza $\sigma^2$ la media mobile ha varianza $\sigma^2\sum w_k^2$: per i trimestri $\tfrac{1}{16}\left(\tfrac14+1+1+1+\tfrac14\right)\sigma^2\approx 0{,}22\,\sigma^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Scomposizione di una serie trimestrale
Scomporre la serie trimestrale $10,14,8,12,14,18,12,16$.

**La tendenza.** Al terzo trimestre: $\tfrac14(5+14+8+12+7)=11{,}5$. Poi $12{,}5;\ 13{,}5;\ 14{,}5$: cresce di uno a trimestre.

**Gli scarti.** $8-11{,}5=-3{,}5$; $12-12{,}5=-0{,}5$; $14-13{,}5=0{,}5$; $18-14{,}5=3{,}5$. Hanno già somma zero: sono la stagione.

**Il resto.** Zero ovunque: la serie era una retta più un ciclo.
:::

::: esempio Dati destagionalizzati
Riscrivere la notizia del terzo trimestre $1967$ con i dati destagionalizzati, e confrontarla con lo stesso trimestre dell'anno prima, $102{,}5$.

**Destagionalizzati.** $176{,}1-10{,}9=165{,}2$ e $112{,}1+43{,}4=155{,}5$: $-6\%$.

**Su un anno.** $\tfrac{112{,}1}{102{,}5}\approx 1{,}094$: $+9\%$.

**La notizia.** «Consumi in crescita del $9\%$ su base annua, in lieve calo rispetto a una primavera eccezionale.»
:::

Il programma scompone la serie del gas e cerca il trimestre più insolito.

```python Tendenza, stagione, resto
y = [160.1, 129.7, 84.8, 120.1, 160.1, 124.9, 84.8, 116.9,
     169.7, 140.9, 89.7, 123.3, 187.3, 144.1, 92.9, 120.1,
     176.1, 147.3, 89.7, 123.3, 185.7, 155.3, 99.3, 131.3,
     200.1, 161.7, 102.5, 136.1, 204.9, 176.1, 112.1, 140.9]
T = {t: (y[t - 2] / 2 + y[t - 1] + y[t] + y[t + 1] + y[t + 2] / 2) / 4
     for t in range(2, len(y) - 2)}
grezza = []
for q in range(4):
    v = [y[t] - T[t] for t in T if t % 4 == q]
    grezza.append(sum(v) / len(v))
S = [g - sum(grezza) / 4 for g in grezza]
print("stagione", [round(s, 1) for s in S])
R = {t: y[t] - T[t] - S[t % 4] for t in T}
t = max(R, key=lambda t: abs(R[t]))
print("resto massimo", 1960 + t // 4, "trimestre", t % 4 + 1, round(R[t], 1))
print("tendenza", round(T[2], 1), "->", round(T[29], 1))
>>> uscita
stagione [45.1, 10.9, -43.4, -12.6]
resto massimo 1960 trimestre 4 9.6
tendenza 123.7 -> 157.9
```

Il resto più grande cade nei primi trimestri, quando la stagione era meno ampia di quella media: un segno che negli anni l'onda si stava allargando.

## Gli errori tipici {#errori}

::: errore Mesi consecutivi confrontati senza correzione
Vendite di gelati in calo a ottobre, disoccupazione in aumento a gennaio: succede ogni anno. Si confronta con lo stesso mese dell'anno prima, o si usano dati destagionalizzati.
:::

::: errore Tendenza agli estremi della serie
La media mobile centrata si ferma prima dei bordi. I metodi che la prolungano fino a oggi devono indovinare i dati mancanti, e la rivedono quando arrivano. La svolta annunciata sull'ultimo punto è spesso un effetto di questo.
:::

::: errore Cicli prodotti dal lisciamento
La media mobile di puro rumore produce onde lente e regolari. Prima di dare loro un nome si controlla se compaiono anche con un altro metodo.
:::

## Esercizi {#esercizi}

::: esercizio Correzione stagionale di due mesi [base]
Un negozio vende $240$ a dicembre e $150$ a gennaio. La stagione vale $+80$ a dicembre e $-20$ a gennaio. Le vendite, al netto del calendario, sono salite o scese?
>>> soluzione
**I valori.** $240-80=160$ e $150+20=170$.
---
**La risposta.** Salite, di circa il $6\%$, mentre i numeri grezzi segnano un calo del $37\%$.
:::

::: esercizio Media mobile di periodo sette [base]
Le visite giornaliere a un sito hanno un ciclo settimanale. Quanti giorni deve contenere la media mobile? Serve il trucco dei pesi metà? Quanti valori della tendenza mancano con $30$ giorni di dati?
>>> soluzione
**La finestra.** Sette giorni, numero dispari: niente pesi metà.
---
**I bordi.** Mancano tre valori all'inizio e tre alla fine: ne restano $24$.
:::

::: esercizio Differenza stagionale [medio]
Sia $y_t=a+bt+S_t+R_t$ con $S$ di periodo $s$. Calcola $y_t-y_{t-s}$. Che cosa è sparito, che cosa resta, e che cosa succede alla varianza del rumore?
>>> soluzione
**Il calcolo.** $bs+(S_t-S_{t-s})+(R_t-R_{t-s})=bs+R_t-R_{t-s}$.
---
**Che cosa resta.** La crescita di un ciclo intero. Livello e stagione sono spariti senza stimarli.
---
**Il rumore.** Con resti indipendenti la varianza raddoppia: è il prezzo del metodo, e spiega perché le variazioni annue saltellano.
:::

::: esercizio Modello additivo e modello moltiplicativo [medio]
Nel $1949$ i passeggeri dei voli internazionali vanno da $104$ a $148$ migliaia al mese, nel $1960$ da $390$ a $622$. Quale scomposizione conviene? Verifica con differenza e rapporto fra massimo e minimo.
>>> soluzione
**Le differenze.** $44$ e $232$: cinque volte tanto.
---
**I rapporti.** $1{,}42$ e $1{,}59$: molto più stabili.
---
**La scelta.** Moltiplicativa, cioè additiva sui logaritmi. Il rapporto cresce anch'esso un poco: d'estate si viaggiava sempre di più.
:::

::: esercizio Autocorrelazione indotta da una media mobile [avanzato]
Gli $e_t$ sono rumore indipendente con varianza $\sigma^2$, e $m_t=\tfrac{e_{t-1}+e_t+e_{t+1}}3$. Calcola la covarianza fra $m_t$ e $m_{t+1}$, $m_{t+2}$, $m_{t+3}$ e le correlazioni. Che cosa vede chi guarda il grafico di $m$?
>>> soluzione
**I termini comuni.** $m_t$ ed $m_{t+1}$ ne condividono due, $m_{t+2}$ uno, $m_{t+3}$ nessuno. Covarianze $\tfrac{2\sigma^2}9$, $\tfrac{\sigma^2}9$, $0$; varianza $\tfrac{3\sigma^2}9$.
---
**Le correlazioni.** $\tfrac23$, $\tfrac13$, $0$.
---
**Il grafico.** Tratti che salgono e scendono con dolcezza, come un ciclo economico. Lo notarono Slutsky e Yule negli anni venti: lisciare crea somiglianza fra vicini, e l'occhio la chiama onda.
:::

## Hai capito? {#domande}

::: domanda Massimo stagionale e novità
Un aeroporto annuncia il record di passeggeri ad agosto. La tendenza cresce da anni e agosto è sempre il mese più alto. In quale parte della scomposizione si cerca la notizia?
( ) Nella stagione. | Agosto è il massimo ogni anno.
( ) Nella tendenza. | Se cresce da anni, il record di ogni agosto era atteso.
(x) Nel resto. | È la parte che calendario e crescita abituale lasciano senza spiegazione.
:::

::: domanda Finestra diversa dal periodo
Con dati mensili e ciclo annuale si usa una media mobile di dieci mesi. Che cosa si vede nella tendenza?
( ) La stessa di dodici mesi, un po' più ruvida. | Mancherebbero sempre due mesi, ogni volta diversi.
(x) Un'onda annuale residua. | La stagione si cancella soltanto se la finestra contiene cicli interi.
( ) Una retta. | Lo sarebbe se la serie non avesse curve.
:::

::: domanda Importanza dell'ordine temporale
Che cosa resta uguale se i trentadue trimestri vengono rimescolati a caso?
( ) La stagione. | Ogni posto del ciclo riceverebbe trimestri qualsiasi.
( ) La tendenza. | Diventerebbe una linea quasi piatta con ondulazioni casuali.
(x) Media, deviazione e istogramma. | Ignorano l'ordine, e per questo da soli raccontano poco di una serie.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- In una serie l'ordine è informazione: tendenza, stagione, resto.
- La media mobile su un periodo intero cancella la stagione e conserva le rette.
- Per confrontare mesi vicini si toglie la stagione; oppure si confronta con un anno prima.
- Onde che crescono con il livello chiedono i logaritmi.
:::

**Prima di questa lezione**: [Diagnostica del modello](unit:regressione-4); [Il modello lineare](unit:regressione-2).

**Dopo questa lezione**: [Autocorrelazione e modelli autoregressivi](unit:serie-temporali-2).

**Per approfondire**: R. J. Hyndman e G. Athanasopoulos, *Forecasting: Principles and Practice*, il capitolo 3; J. Durbin e S. J. Koopman, *Time Series Analysis by State Space Methods*, da cui vengono i dati sul gas.
