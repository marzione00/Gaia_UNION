---
unit: serie-temporali-3
titolo: Previsione e lisciamento esponenziale
sottotitolo: Metodi semplici, prove oneste sul passato e fasce che si allargano
volume: Cogitastra, galassia dei dati e dell'IA
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Previsione dei passeggeri aerei
Siamo alla fine del $1953$. Una compagnia aerea conosce il numero dei passeggeri internazionali di ogni mese degli ultimi cinque anni e deve decidere quanti voli programmare a gennaio. Un consulente propone un metodo molto elaborato, che riproduce i sessanta mesi passati quasi alla perfezione. Basta per fidarsi?
:::

Riprodurre il passato e prevedere il futuro sono due mestieri diversi. Un metodo che ha già visto le risposte le può imitare. Per giudicarlo bisogna metterlo nella situazione in cui lavorerà: dargli i dati fino a un certo mese, chiedere il successivo, e soltanto dopo guardare.

## L'idea in parole {#idea}

::: idea Battere il metodo più pigro
Il metodo più semplice dice: «domani come oggi». È la **previsione ingenua**, costa zero, e per molte serie è difficile da battere. Ogni altro metodo deve dimostrare di fare meglio di lei, sugli stessi dati e con le stesse regole. Se fallisce, il suo costo è sprecato.
:::

Un pescatore esperto guarda il cielo, il vento, le onde. Prima di pagarlo per i suoi consigli si controlla se indovina più spesso di chi dice sempre «domani lo stesso tempo di oggi».

L'analogia ha due limiti.

- Il pescatore può spiegare il suo ragionamento. Un metodo si giudica sugli errori, e una buona storia vale poco.
- Sul tempo di domani si scommette una volta al giorno. Su una serie si possono rifare decine di scommesse passate in un secondo, purché nessuna sbirci il futuro.

## L'esperimento guidato {#esperimento}

::: previsione Confronto fra metodi di previsione
I passeggeri crescono anno dopo anno e hanno un picco ogni estate. Si prevede un mese alla volta. Quale di questi metodi sbaglia di più?
( ) Ripetere l'ultimo mese.
( ) Ripetere lo stesso mese dell'anno prima.
(x) Usare la media di tutti i mesi passati.
( ) Aggiornare livello, crescita e stagione a ogni passo.
>>> esito
Gli errori medi sono $15{,}5$ per l'ultimo mese, $28{,}4$ per lo stesso mese dell'anno prima, $45{,}5$ per la media, circa $9$ per il metodo che segue livello, crescita e stagione. In una serie che cresce la media di tutto il passato descrive un mondo che non torna. Sorprende anche il secondo: conosce la stagione e ignora la crescita, e paga più di chi ignora la stagione.
:::

::: laboratorio serie
{"vista":"previsione","valori":[112,118,132,129,121,135,148,148,136,119,104,118,115,126,141,135,125,149,170,170,158,133,114,140,145,150,178,163,172,178,199,199,184,162,146,166,171,180,193,181,183,218,230,242,209,191,172,194,196,196,236,235,229,243,264,272,237,211,180,201],"periodo":12,"inizio":24,"metodo":"ultimo","alfa":0.5,"passi":12}
---
Migliaia di passeggeri al mese, dal $1949$ al $1953$. Prova tutti i metodi e confronta l'errore con quello di chi ripete l'ultimo valore. Per il metodo che liscia, quale prontezza dà l'errore minore, e che cosa significa?
:::

## Il formalismo {#formalismo}

Una previsione fatta al tempo $n$ per $h$ passi dopo si scrive $\hat y_{n+h}$. L'errore è $y_{n+h}-\hat y_{n+h}$, e si riassume con la media dei valori assoluti.

| Metodo | $\hat y_{n+1}$ | Adatto a |
|---|---|---|
| ingenuo | $y_n$ | serie che vagano |
| ingenuo stagionale | $y_{n+1-s}$ | stagione forte, livello fermo |
| media | $\bar y$ | rumore attorno a un livello |
| lisciamento | $\ell_n$ | livello che si sposta piano |
| autoregressione | $\mu+\varphi\,(y_n-\mu)$ | ritorno verso un livello |

::: definizione Lisciamento esponenziale
Si tiene un **livello** e lo si corregge a ogni dato di una quota $\alpha$ dell'errore commesso: $\ell_t=\ell_{t-1}+\alpha\,(y_t-\ell_{t-1})$. La previsione è l'ultimo livello. Con $\alpha$ vicino a $1$ si insegue l'ultimo dato, con $\alpha$ vicino a $0$ si fa quasi una media.
:::

Aggiungendo una pendenza e una stagione, aggiornate con la stessa regola, si ottiene il metodo di **Holt e Winters**, quello che vince nel laboratorio.

**La prova a origine mobile.** Per ogni $t$ da un certo punto in poi si prevede $y_{t+1}$ con i soli $y_1,\dots,y_t$, e si raccolgono gli errori. Mescolare i dati prima di dividerli, come si fa con osservazioni indipendenti, metterebbe il futuro nelle mani di chi prevede.

::: lettura Due modi di non sapere il futuro
{"w":430,"h":214,"items":[{"t":"line","p":[30,142,414,142],"c":"muted","w":1.6},{"t":"line","p":[150,14,150,206],"c":"muted","w":1.6,"dash":true},{"t":"poly","pts":[[50,130.5],[70,138.2],[90,123.8],[110,131.4],[130,117.0],[150,103.6]],"c":"text","w":2.6},{"t":"text","p":[144,204],"s":"oggi","size":14,"c":"muted","a":"end"},{"t":"poly","pts":[[150,103.6],[170,103.6],[190,103.6],[210,103.6],[230,103.6],[250,103.6],[270,103.6],[290,103.6],[310,103.6],[330,103.6],[350,103.6],[370,103.6],[390,103.6]],"c":"force2","w":2.6,"parte":"v"},{"t":"poly","pts":[[150,103.6],[170,122.4],[190,130.2],[210,136.2],[230,141.2],[250,145.7],[270,149.7],[290,153.4],[310,156.8],[330,160.0],[350,163.1],[370,166.0],[390,168.8]],"c":"force2","w":2,"dash":true,"parte":"v"},{"t":"poly","pts":[[150,103.6],[170,84.8],[190,77.0],[210,71.0],[230,66.0],[250,61.5],[270,57.5],[290,53.8],[310,50.4],[330,47.2],[350,44.1],[370,41.2],[390,38.4]],"c":"force2","w":2,"dash":true,"parte":"v"},{"t":"poly","pts":[[150,103.6],[170,111.3],[190,117.4],[210,122.3],[230,126.3],[250,129.4],[270,131.9],[290,133.9],[310,135.6],[330,136.8],[350,137.9],[370,138.7],[390,139.4]],"c":"force","w":2.6,"parte":"m"},{"t":"poly","pts":[[150,103.6],[170,130.1],[190,141.5],[210,149.3],[230,154.9],[250,159.0],[270,162.2],[290,164.6],[310,166.5],[330,167.9],[350,169.1],[370,169.9],[390,170.6]],"c":"force","w":2,"dash":true,"parte":"m"},{"t":"poly","pts":[[150,103.6],[170,92.5],[190,93.3],[210,95.4],[230,97.7],[250,99.8],[270,101.7],[290,103.3],[310,104.6],[330,105.8],[350,106.7],[370,107.5],[390,108.1]],"c":"force","w":2,"dash":true,"parte":"m"},{"t":"text","p":[408,22],"s":"una serie che vaga","size":15,"c":"force2","a":"end","parte":"v"},{"t":"text","p":[408,202],"s":"una serie con memoria","size":15,"c":"force","a":"end","parte":"m"}]}
---
$$\parte{m}{\pm1{,}96\,\sigma\sqrt{\tfrac{1-\varphi^{2h}}{1-\varphi^2}}}\qquad\parte{v}{\pm1{,}96\,\sigma\sqrt h}$$

[m] $|\varphi|<1$ : la previsione torna verso la media e la fascia smette di crescere
[v] $\varphi=1$ : la previsione resta ferma sull'ultimo valore e la fascia si allarga senza limite
:::

Una previsione senza fascia è metà di una risposta. La fascia calcolata suppone anche che il modello sia giusto e che il mondo resti com'è: quella vera è più larga.

::: approfondimento Competizioni di Makridakis
Nel $1982$ Spyros Makridakis pubblicò i risultati di una gara: ventiquattro metodi di previsione messi alla prova su $1001$ serie vere, di economia, industria e popolazione, senza far vedere i valori finali. I metodi più raffinati non batterono quelli semplici, e il lisciamento esponenziale si comportò benissimo. Unire le previsioni di più metodi dava spesso risultati migliori di ognuno. Alcuni statistici si offesero. La gara è stata ripetuta più volte con decine di migliaia di serie; i metodi complessi hanno cominciato a vincere soltanto quando hanno potuto imparare da moltissime serie insieme. La regola di fondo è rimasta: prima si batte il metodo pigro, poi se ne parla.
:::

## Le dimostrazioni {#dimostrazione}

**Che cosa pesa il lisciamento.** Sostituendo più volte, $\ell_n=\alpha y_n+\alpha(1-\alpha)y_{n-1}+\alpha(1-\alpha)^2y_{n-2}+\dots$: una media pesata del passato, con pesi che calano di un fattore costante e hanno somma uno. $\square$

**La previsione migliore.** Fra tutte le funzioni $g$ del passato, quella che rende minimo $E\big((y_{n+1}-g)^2\big)$ è la media di $y_{n+1}$ condizionata al passato: per ogni passato fissato, il numero che minimizza lo scarto quadratico medio è la media. Per l'autoregressione è $\varphi x_n$. $\square$

**La fascia.** $x_{n+h}=\varphi^hx_n+\sum_{k=0}^{h-1}\varphi^k\varepsilon_{n+h-k}$. L'errore di previsione è la somma, con varianza $\sigma^2(1+\varphi^2+\dots+\varphi^{2(h-1)})$. La serie geometrica dà $\sigma^2\tfrac{1-\varphi^{2h}}{1-\varphi^2}$, e con $\varphi=1$ dà $h\sigma^2$. $\square$

## Esempi svolti {#esempi}

::: esempio Lisciamento esponenziale di quattro valori
I valori sono $10,12,11,13$. Con $\alpha=0{,}5$ e livello iniziale $10$, trovare le previsioni a un passo, i loro errori e la previsione finale.

**I livelli.** Dopo $12$: $10+0{,}5\cdot 2=11$. Dopo $11$: $11$. Dopo $13$: $12$.

**Gli errori.** $12-10=2$; $11-11=0$; $13-11=2$: in media $1{,}33$.

**Il confronto.** Il metodo ingenuo sbaglia di $2,1,2$: $1{,}67$. Il prossimo valore previsto è $12$, contro $13$.
:::

::: esempio Orizzonte di previsione
Una serie ha $\varphi=0{,}8$, media zero, $\sigma=1$, e oggi vale $4$. Dare previsione e fascia al $95\%$ dopo uno, due e dieci passi.

**Un passo.** $3{,}2\pm 1{,}96$.

**Due passi.** $2{,}56\pm 1{,}96\sqrt{1{,}64}\approx 2{,}56\pm 2{,}51$.

**Dieci passi.** $0{,}43\pm 3{,}25$: quasi la stessa risposta che si darebbe ignorando il valore di oggi, $0\pm 3{,}27$.

**La lettura.** L'orizzonte utile è la durata della memoria. Oltre, resta la media con la sua varietà.
:::

Il programma esegue la prova a origine mobile sui passeggeri, con tre metodi scritti in una riga ciascuno. Il terzo prende lo stesso mese dell'anno prima e lo moltiplica per la crescita dell'ultimo anno.

```python La prova a origine mobile
y = [112, 118, 132, 129, 121, 135, 148, 148, 136, 119, 104, 118,
     115, 126, 141, 135, 125, 149, 170, 170, 158, 133, 114, 140,
     145, 150, 178, 163, 172, 178, 199, 199, 184, 162, 146, 166,
     171, 180, 193, 181, 183, 218, 230, 242, 209, 191, 172, 194,
     196, 196, 236, 235, 229, 243, 264, 272, 237, 211, 180, 201]

metodi = {
    "ultimo mese": lambda p: p[-1],
    "un anno prima": lambda p: p[-12],
    "con la crescita": lambda p: p[-12] * sum(p[-12:]) / sum(p[-24:-12]),
}
for nome, f in metodi.items():
    errori = [abs(y[t] - f(y[:t])) for t in range(24, 60)]
    print(f"{nome:16} {sum(errori) / 36:5.1f}   {f(y):6.1f}")
>>> uscita
ultimo mese       15.5    201.0
un anno prima     28.4    196.0
con la crescita   10.5    223.9
```

La prima colonna è l'errore medio, la seconda la previsione per gennaio $1954$. Il valore vero fu $204$. Due idee ovvie, la stagione e la crescita, messe insieme in una riga riducono di un terzo l'errore medio del metodo ingenuo. Eppure proprio in quel gennaio l'ingenuo andò più vicino di tutti: una prova sola dice poco, trentasei cominciano a parlare.

## Gli errori tipici {#errori}

::: errore Metodo valutato sui dati di adattamento
Un polinomio di grado abbastanza alto passa per tutti i sessanta mesi e prevede per gennaio un numero assurdo. L'errore che conta è quello su dati che il metodo ignorava.
:::

::: errore Previsione priva di intervallo
«A gennaio $224$ mila passeggeri.» Per decidere quanti aerei preparare serve sapere se il vero valore può essere $200$. Si danno sempre i due estremi.
:::

::: errore Previsione oltre la memoria della serie
Oltre poche volte la durata della memoria, ogni metodo onesto risponde con la media e la varietà abituale. Una previsione dettagliata a lungo termine descrive il modello, e poco il futuro.
:::

## Esercizi {#esercizi}

::: esercizio Livello e previsione [base]
Valori $20,24,22,30$, livello iniziale $20$. Trova la previsione finale con $\alpha=0{,}25$ e con $\alpha=1$. Quale metodo è il secondo?
>>> soluzione
**Con $0{,}25$.** $20+1=21$; $21+0{,}25=21{,}25$; $21{,}25+2{,}19\approx 23{,}44$.
---
**Con $1$.** $30$: il metodo ingenuo.
:::

::: esercizio Errore assoluto medio di due metodi [base]
Per la serie $5,7,6,9,8$ calcola l'errore assoluto medio, dal secondo valore in poi, del metodo ingenuo e di quello che usa la media dei valori precedenti.
>>> soluzione
**Ingenuo.** $2,1,3,1$: media $1{,}75$.
---
**Media.** Previsioni $5;\ 6;\ 6;\ 6{,}75$. Errori $2;\ 0;\ 3;\ 1{,}25$: media $1{,}56$.
---
**La lettura.** La media vince di poco. Con quattro prove la differenza vale quanto il lancio di una moneta.
:::

::: esercizio Età media dei dati nel lisciamento [medio]
Nel lisciamento il dato di $k$ passi fa pesa $\alpha(1-\alpha)^k$. Mostra che i pesi hanno somma uno e che l'età media dei dati è $\tfrac{1-\alpha}\alpha$. Quale $\alpha$ ha la stessa età media di una media mobile degli ultimi $N$ valori?
>>> soluzione
**La somma.** $\alpha\sum(1-\alpha)^k=\alpha\cdot\tfrac1\alpha=1$.
---
**L'età.** È la media di una legge geometrica che parte da zero, con probabilità $\alpha$: $\tfrac{1-\alpha}\alpha$.
---
**Il confronto.** La media mobile ha età $\tfrac{N-1}2$. Uguagliando, $\alpha=\tfrac2{N+1}$: con $N=9$, $\alpha=0{,}2$.
:::

::: esercizio Intervallo per una passeggiata casuale [medio]
Il prezzo di una merce si comporta come una passeggiata a caso con scosse giornaliere di deviazione $1\%$. Quanto è larga la fascia al $95\%$ dopo $4$, $25$ e $250$ giorni? Quale previsione si dà?
>>> soluzione
**Le fasce.** $\pm1{,}96\%\sqrt h$: $\pm3{,}9\%$, $\pm9{,}8\%$, $\pm31\%$.
---
**La previsione.** Il prezzo di oggi, sempre. Di utile c'è soltanto la larghezza della fascia.
:::

::: esercizio Combinazione di previsioni [avanzato]
Due metodi hanno errori con media zero, uguale varianza $v$ e correlazione $r$. Trova la varianza dell'errore della media delle due previsioni. Quando unire conviene? Che cosa accade con $r=0{,}5$?
>>> soluzione
**La varianza.** $\tfrac14(v+v+2rv)=\tfrac{1+r}2\,v$.
---
**La convenienza.** È minore di $v$ per ogni $r<1$: unire conviene sempre che i due metodi sbaglino in modo almeno un po' diverso.
---
**Con $0{,}5$.** $0{,}75\,v$: l'errore tipico scende del $13\%$, senza alcun dato nuovo. Con varianze diverse si usano pesi diversi, come per gli studi.
:::

## Hai capito? {#domande}

::: domanda Errore di adattamento ed errore di previsione
Un metodo riproduce i dati passati con errore medio $2$. Alla prova a origine mobile ha errore $19$, e il metodo ingenuo $15{,}5$. Che cosa si conclude?
(x) Ha imparato il rumore del passato, e per prevedere conviene il metodo ingenuo. | L'errore basso sui dati visti è il segno che li ha imitati.
( ) È eccellente, e la prova è stata sfortunata. | Su decine di previsioni la fortuna si media.
( ) I due metodi si equivalgono. | L'errore è superiore di oltre il $20\%$.
:::

::: domanda Parametro di lisciamento vicino a uno
Su una serie il lisciamento con errore minore ha $\alpha=0{,}98$. Che cosa dice della serie?
( ) Che ha una stagione forte. | Il lisciamento semplice la ignora, qualunque sia $\alpha$.
( ) Che è rumore attorno a un livello fisso. | In quel caso vincerebbe un $\alpha$ molto piccolo.
(x) Che vaga: quasi tutta l'informazione utile sta nell'ultimo valore. | Il metodo si riduce a quello ingenuo.
:::

::: domanda Ampiezza limite della fascia
Per una serie stazionaria la fascia di previsione smette di allargarsi. Perché?
(x) Perché le scosse vecchie si dimenticano mentre ne arrivano di nuove. | La fascia raggiunge la varietà abituale della serie.
( ) Perché dopo un po' la previsione diventa precisa. | È il contrario: la previsione ha smesso di sapere qualcosa di speciale.
( ) Perché le scosse future sono più piccole. | Hanno sempre la stessa varianza.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Un metodo si giudica prevedendo valori che ignorava, uno alla volta, nell'ordine del tempo.
- Il primo avversario è «domani come oggi».
- Il lisciamento aggiorna un livello con una quota dell'ultimo errore; pendenza e stagione si aggiornano allo stesso modo.
- La fascia di una serie con memoria si ferma, quella di una passeggiata cresce come $\sqrt h$.
:::

**Prima di questa lezione**: [Autocorrelazione e modelli autoregressivi](unit:serie-temporali-2).

**Dopo questa lezione**: [Correlazioni spurie](unit:serie-temporali-4).

**Per approfondire**: S. Makridakis e altri, «The Accuracy of Extrapolation (Time Series) Methods: Results of a Forecasting Competition», *Journal of Forecasting*, 1982; R. J. Hyndman e G. Athanasopoulos, *Forecasting: Principles and Practice*, i capitoli 5 e 8.
