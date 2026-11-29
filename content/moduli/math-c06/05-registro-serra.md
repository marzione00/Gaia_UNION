---
id: m05
titolo: Il registro della serra abbandonata
sottotitolo: Riconoscere una crescita esponenziale nei dati, e il momento in cui smette di esserlo
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre-abbandonate, sito:serre
concetti: crescita additiva e crescita moltiplicativa; fattore di crescita e tasso percentuale; tempo di raddoppio; grafici semilogaritmici; limiti della crescita esponenziale e modello logistico; logaritmo naturale
fonti: Matematica di base, dispensa del corso; P.-F. Verhulst, Notice sur la loi que la population suit dans son accroissement, Correspondance mathématique et physique 10 (1838); il registro della serra è di fantasia
c-K: 2400
c-N0: 30
c-r: 0.35
c-f2: exp(2*r)
c-t2: ln(2)/r
c-N2: K/(1+(K-N0)/N0*exp(-r*2))
c-N4: K/(1+(K-N0)/N0*exp(-r*4))
c-N6: K/(1+(K-N0)/N0*exp(-r*6))
c-N8: K/(1+(K-N0)/N0*exp(-r*8))
c-N10: K/(1+(K-N0)/N0*exp(-r*10))
c-N12: K/(1+(K-N0)/N0*exp(-r*12))
c-N14: K/(1+(K-N0)/N0*exp(-r*14))
c-N16: K/(1+(K-N0)/N0*exp(-r*16))
c-N18: K/(1+(K-N0)/N0*exp(-r*18))
c-N20: K/(1+(K-N0)/N0*exp(-r*20))
c-E20: N0*exp(r*20)
c-q24: N4/N2
c-q1012: N12/N10
c-q1820: N20/N18
c-rr: ln(N8/N0)/8
c-rr6: ln(f2*1.06)/2
c-td6: ln(2)/rr6
c-rr4: ln(f2/1.06)/2
c-td4: ln(2)/rr4
---
## Che cosa resta della serra {#serra}

La serra abbandonata della zona è una cupola con i pannelli opachi di polvere, ai margini del territorio coltivato della colonia. Dentro restano le vasche vuote, incrostate di sali, e un registro di lavoro su un terminale ancora alimentato da un piccolo pannello solare. Il registro riporta, per l'ultima coltura avviata prima dell'abbandono, la massa di alghe misurata ogni due giorni. L'agronoma Lina Ostrova ha estratto i dati per i suoi studenti con una domanda: che cosa è successo, e che cosa avrebbe potuto prevederlo?

| Giorno | Massa di alghe |
|---|---|
| 0 | {{N0}} g |
| 2 | {{N2|0}} g |
| 4 | {{N4|0}} g |
| 6 | {{N6|0}} g |
| 8 | {{N8|0}} g |
| 10 | {{N10|0}} g |
| 12 | {{N12|0}} g |
| 14 | {{N14|0}} g |
| 16 | {{N16|0}} g |
| 18 | {{N18|0}} g |
| 20 | {{N20|0}} g |

Il registro si interrompe al giorno 20, con una nota del tecnico: «Nutrienti esauriti, impossibile reintegrarli: la serra viene chiusa e le colture trasferite».

## Prima lettura: i rapporti {#rapporti}

Il primo passo per riconoscere una crescita esponenziale è calcolare i rapporti fra misure successive fatte a intervalli uguali. Se i rapporti sono costanti, la crescita è esponenziale; se lo sono le differenze, è lineare. Fra il giorno 2 e il giorno 4 il rapporto è circa {{q24|2}}; fra il giorno 10 e il giorno 12 è sceso a {{q1012|2}}; fra il giorno 18 e il giorno 20 vale appena {{q1820|2}}. I rapporti diminuiscono con regolarità. La coltura è partita con una crescita quasi esponenziale, con un fattore vicino a 2 ogni due giorni, e poi ha rallentato fino quasi a fermarsi.

Le differenze raccontano lo stesso fatto da un altro punto di vista. All'inizio crescono: la coltura aggiunge ogni due giorni più massa della volta precedente. Fra il giorno 12 e il giorno 14 l'aumento raggiunge il massimo, circa quattrocento grammi; poi gli aumenti diminuiscono. Il punto in cui la crescita assoluta è più rapida si trova a metà strada fra la massa iniziale e quella finale: è una proprietà del modello che la sezione successiva presenta.

## Seconda lettura: il grafico semilogaritmico {#semilog}

Rappresentando il logaritmo naturale della massa in funzione del tempo, una crescita esponenziale diventa una retta. Per i primi otto giorni i punti stanno con buona approssimazione su una retta, e la sua pendenza misura il tasso di crescita continuo. Dai dati del giorno 0 e del giorno 8,

$$k \approx \frac{\ln(N_8/N_0)}{8} = \frac{\ln({{N8|0}}/{{N0}})}{8} \approx {{rr|3}} \text{ al giorno}.$$

Il valore corrisponde a un raddoppio ogni $\ln 2/k$ giorni, circa due giorni. Dopo il giorno 8 i punti si piegano verso il basso rispetto alla retta: la coltura cresce sempre meno di quanto farebbe un'esponenziale. Il grafico semilogaritmico rende visibile il momento in cui il modello esponenziale smette di valere, cosa difficile da vedere su un grafico normale.

## Il modello che spiega i dati {#logistica}

Una coltura di alghe non può crescere in modo esponenziale per sempre. Con il tasso iniziale, al giorno 20 la massa sarebbe stata $N_0 e^{20k} \approx {{E20|0}}$ grammi, più di trenta chilogrammi in una vasca da pochi chilogrammi. A frenare la crescita sono le risorse: i nutrienti disciolti nell'acqua, la luce che arriva in profondità, l'anidride carbonica. Più alghe ci sono, meno risorse restano a ciascuna, e il tasso di crescita diminuisce.

Il modello più semplice che descrive questo freno fu proposto nel 1838 dal matematico belga Pierre-François Verhulst per le popolazioni umane, ed è chiamato modello logistico. Il tasso di crescita, invece di essere costante, diminuisce in proporzione alla quantità già raggiunta, fino ad annullarsi a un valore massimo $K$, la capacità portante dell'ambiente. La soluzione è

$$N(t) = \frac{K}{1 + \dfrac{K - N_0}{N_0}\,e^{-rt}} .$$

Per tempi brevi, quando $N$ è molto minore di $K$, la formula si comporta come l'esponenziale $N_0 e^{rt}$. Per tempi lunghi tende a $K$. A metà strada, quando $N = K/2$, la crescita assoluta è massima. I dati del registro sono descritti molto bene da una curva logistica con tasso iniziale $r = {{r|2}}$ al giorno e capacità portante $K = {{K}}$ grammi: è la massa di alghe che i nutrienti disponibili nella vasca potevano sostenere.

## Due misure non bastano {#rumore}

Lina chiede alla classe di immaginare un tecnico che, il secondo giorno, avesse voluto prevedere tutto con due sole pesate. Ogni pesata del registro ha un errore: la bilancia della serra legge al decimo di grammo, ma l'acqua che resta fra le alghe quando si estraggono dalla vasca cambia la massa di qualche per cento. Si supponga un errore del 3% per pesata.

Nel caso peggiore la prima pesata è letta per difetto e la seconda per eccesso, e il rapporto fra le due risulta più grande del vero di circa il 6%. Il ritmo continuo stimato diventa $\ln({{f2|2}} \cdot 1{,}06)/2 \approx {{rr6|3}}$ al giorno invece di {{r|2}}, e il tempo di raddoppio scende da {{t2|2}} a {{td6|2}} giorni. Con l'errore nella direzione opposta il tempo di raddoppio sale a {{td4|2}} giorni. Una differenza di qualche ora può sembrare piccola, ma si ripete a ogni raddoppio: una previsione a dieci raddoppi di distanza sbaglierebbe di più di un giorno e mezzo.

Il rimedio è usare tutti i punti. Sul grafico semilogaritmico le misure dei primi otto giorni dovrebbero stare su una retta; gli errori le spostano un po' sopra e un po' sotto, in modo casuale. La retta che passa più vicino a tutti i punti, tracciata a occhio con un righello trasparente oppure calcolata con il metodo dei minimi quadrati, ha una pendenza molto più affidabile di quella ricavata da due punti soltanto, perché gli errori delle singole pesate tendono a compensarsi. La pendenza fra il primo e l'ottavo giorno, {{rr|3}} al giorno, è già più vicina al valore del modello.

Lina aggiunge un'osservazione che vale per ogni insieme di dati. Gli scarti dalla retta contengono un'informazione: se sono distribuiti a caso, sopra e sotto, sono errori di misura; se dopo un certo giorno stanno tutti dalla stessa parte, il modello ha smesso di funzionare. È esattamente ciò che accade nel registro dopo il giorno 8.

## Che cosa avrebbe potuto prevederlo {#previsione}

La lettura dei dati suggerisce che l'abbandono della serra non fu un incidente improvviso. Già al giorno 10 o 12 i rapporti fra misure successive erano scesi in modo netto sotto il valore iniziale, e il grafico semilogaritmico si piegava. Un tecnico che avesse calcolato i rapporti avrebbe visto che la coltura si avvicinava al limite delle risorse con quasi una settimana di anticipo, abbastanza per diluire la coltura, aggiungere nutrienti o trasferirne una parte. La nota finale del registro dice che reintegrare i nutrienti era impossibile; probabilmente il magazzino della serra era vuoto.

Lina conclude la lezione con un'osservazione di metodo. Un modello esponenziale, adattato ai dati dei primi giorni, avrebbe previsto masse enormi; il modello logistico, adattato a tutti i dati, prevede la stabilizzazione. Nessuno dei due è «vero» in assoluto: sono descrizioni di un fenomeno, valide entro certi limiti. La capacità di accorgersi, dai dati, che un modello smette di funzionare è una delle competenze più importanti di chi lavora con i numeri.

## Domande di controllo {#controllo}

::: esercizio Rapporti e differenze [base]
Perché per riconoscere una crescita esponenziale si guardano i rapporti fra misure successive invece delle differenze?
>>> soluzione
Perché in una crescita esponenziale a intervalli uguali corrispondono rapporti uguali, mentre le differenze crescono. Le differenze costanti caratterizzano invece la crescita lineare.
:::

::: esercizio Il punto di massima crescita [medio]
Nel modello logistico la crescita assoluta è massima quando la massa è metà della capacità portante. Fra quali giorni del registro avviene, e i dati lo confermano?
>>> soluzione
Metà della capacità portante sono {{K}}/2 = 1200 g, raggiunti fra il giorno 12 ({{N12|0}} g) e il giorno 14 ({{N14|0}} g). I dati lo confermano: gli aumenti più grandi, di circa quattrocento grammi ogni due giorni, si osservano fra il giorno 10 e il giorno 14.
:::

::: esercizio Scarti casuali o sistematici [medio]
Su un grafico semilogaritmico, i punti dei giorni 0, 2, 4, 6 stanno alternativamente sopra e sotto la retta tracciata; quelli dei giorni 10, 12, 14 stanno tutti sotto, sempre più lontani. Che cosa si può concludere sui due gruppi di punti?
>>> soluzione
Nel primo gruppo gli scarti cambiano segno e restano piccoli: sono compatibili con errori di misura attorno a una crescita esponenziale. Nel secondo gruppo gli scarti hanno tutti lo stesso segno e crescono: la crescita rallenta in modo sistematico, e il modello esponenziale va sostituito, per esempio con quello logistico.
:::
