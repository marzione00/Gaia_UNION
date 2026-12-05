---
id: m12
titolo: Il registro della discesa
sottotitolo: Lettura di dati presso una sonda atmosferica scesa con il paracadute, il cui registro conserva la pressione misurata durante la discesa, per convertire le unità, leggere l'incertezza delle cifre e scoprire che una pressione che cala sempre della stessa percentuale non si somma
tipo: dati
livello: applica
minuti: 30
luogo: sito:sonda
concetti: unità di misura e analisi dimensionale; approssimazione ed errore; percentuali e variazioni successive; funzione come dipendenza
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Unità di misura e controllo dei risultati» e «Percentuali e variazioni successive»; i valori della tabella sono ricostruiti con un modello a temperatura costante e sono illustrativi
c-mm: co2*0.044+(1-co2)*0.028
c-hs: 8.314*T/(mm*g)
c-p0: pPa/1000
c-hp: pPa/100
c-r2: exp(-2000/hs)
c-p2: p0*r2
c-p4: p0*r2^2
c-p6: p0*r2^3
c-p8: p0*r2^4
c-p10: p0*r2^5
c-dr: 100*(1-r2)
c-d10: 100*(1-r2^5)
c-sb: 5*dr
c-d4: 100*(1-r2^2)
c-e0: 100*0.005/p0
c-e10: 100*0.005/p10
---
## Una sonda nel ghiaccio {#sonda}

La Sonda Rili fu lanciata da {{colonia}} per studiare l'atmosfera. Dodici anni fa perse il contatto con la colonia e scese con il paracadute, misurando pressione e temperatura fino al suolo, dove registrò {{pBar|2}} bar e {{Tc|0}} °C. Il guscio è ancora qui, mezzo sepolto nella neve; la memoria di bordo è stata recuperata e i dati sono archiviati alla sala radio. Severina Locatelli, che per formazione è chimica, li usa per una lezione con Dario Pescarolo e due compagni sulla lettura dei dati.

## Le unità della pressione {#unita}

La pressione è una forza per unità di superficie, e nel Sistema internazionale si misura in pascal: $1\ \text{Pa}=1\ \text{N/m}^2$. Il pascal è un'unità piccola, e se ne usano multipli. L'ettopascal vale 100 Pa, il chilopascal 1000 Pa, il bar 100 000 Pa. Sulla Terra la pressione media al livello del mare è circa 1013 hPa, cioè circa 1 bar. Qui la sonda ha misurato al suolo
$${{pBar|3}}\ \text{bar}={{pPa|0}}\ \text{Pa}\approx{{hp|0}}\ \text{hPa}\approx{{p0|2}}\ \text{kPa}.$$
Le quattro scritture indicano la stessa grandezza. Per passare da una all'altra si moltiplica o si divide per una potenza di dieci, e il controllo più semplice consiste nel chiedersi se il numero deve diventare più grande o più piccolo: un'unità più piccola richiede un numero più grande.

## La tabella {#tabella}

Il registro conserva una misura ogni pochi secondi. Severina ne estrae una ogni due chilometri di quota, arrotondata a due decimali come nel registro.

| Quota (km) | Pressione (kPa) | Rapporto con la riga precedente |
|---|---|---|
| 0 | {{p0|2}} | |
| 2 | {{p2|2}} | {{r2|3}} |
| 4 | {{p4|2}} | {{r2|3}} |
| 6 | {{p6|2}} | {{r2|3}} |
| 8 | {{p8|2}} | {{r2|3}} |
| 10 | {{p10|2}} | {{r2|3}} |

Ogni pressione, divisa per quella della riga precedente, dà lo stesso numero entro le cifre arrotondate: salire di due chilometri moltiplica la pressione sempre per lo stesso fattore. La pressione dipende dalla quota, e a ogni quota corrisponde una sola pressione: questa dipendenza è una funzione, che la tabella descrive per punti.

## Una percentuale costante {#percentuale}

Salendo di due chilometri la pressione si moltiplica per {{r2|3}}, cioè diminuisce di circa il {{dr|1}}%. Un compagno di Dario propone un conto rapido: in dieci chilometri ci sono cinque tratti di due chilometri, e quindi la pressione cala del $5\cdot{{dr|1}}\%\approx{{sb|0}}\%$. Il risultato supera il cento per cento, cosa impossibile per una pressione che resta positiva, e quindi il conto è sbagliato.

Le diminuzioni percentuali successive si applicano ciascuna al valore già ridotto, e quindi a moltiplicarsi sono i fattori. Dopo cinque tratti il fattore complessivo è
$$({{r2|3}})^5\approx{{p10|2}}/{{p0|2}},$$
e la pressione è diminuita di circa il {{d10|0}}%. Ogni tratto toglie la stessa percentuale di una quantità sempre più piccola, e quindi la stessa percentuale corrisponde a un numero di chilopascal sempre minore. È la differenza fra una variazione additiva, che toglie la stessa quantità a ogni passo, e una variazione moltiplicativa, che toglie la stessa frazione. Il modello che descrive questa atmosfera è esponenziale, e il capitolo sugli esponenziali spiega che il fattore dipende dall'altezza di scala, qui circa {{hs|0}} metri.

## Una retta su carta speciale {#semilog}

Dario chiede se esista un modo per vedere a colpo d'occhio che la pressione cala sempre della stessa percentuale. Severina gli mostra un foglio con la scala verticale costruita in modo che le distanze corrispondano ai rapporti: fra 1 e 2 kPa c'è la stessa distanza che fra 2 e 4, o fra 5 e 10. Su un foglio così, chiamato semilogaritmico, una grandezza che si moltiplica sempre per lo stesso fattore a ogni passo uguale si dispone lungo una retta. I sei punti della tabella, riportati sul foglio, stanno infatti allineati, e la pendenza della retta dipende dal fattore {{r2|3}}.

Il controllo grafico ha due pregi. Mostra subito una misura anomala, che cade fuori dalla retta e può segnalare un guasto del sensore o un errore di trascrizione. E permette di leggere una pressione a una quota intermedia, per esempio a cinque chilometri, interpolando fra due punti. Severina avverte però che il foglio speciale presuppone un modello: se la temperatura cambiasse molto con la quota, i punti si disporrebbero lungo una curva, e la retta sarebbe un'approssimazione. Il capitolo sugli esponenziali e sui logaritmi riprende questo strumento in modo completo.

## Quante cifre credere {#cifre}

Il registro riporta due decimali in chilopascal. Severina chiede quanta fiducia meritino. Un valore arrotondato al centesimo ha un errore assoluto di al più mezzo centesimo, 0,005 kPa, perché tutti i valori fra 2,065 e 2,075 si arrotondano a 2,07. L'errore relativo, cioè il rapporto fra errore assoluto e valore, dipende dal valore: al suolo, con circa {{p0|1}} kPa, mezzo centesimo vale circa lo {{e0|2}}%; a dieci chilometri, con circa {{p10|1}} kPa, circa lo {{e10|2}}%. Lo stesso arrotondamento rende più incerte le misure piccole.

Il sensore aggiunge il proprio errore. Il manuale della sonda dichiara un'accuratezza di 0,02 kPa, quattro volte maggiore dell'errore di arrotondamento: la seconda cifra decimale, nel registro, è già in parte rumore. Per un calcolo affidabile conviene scrivere le pressioni con tre cifre significative, e trattare la terza come incerta.

## La verifica con la stazione {#verifica}

L'ultima misura della sonda, al suolo, coincide con la pressione registrata dalla Stazione meteorologica Solten, {{pBar|2}} bar. Due strumenti diversi, tarati in modo indipendente, danno lo stesso valore entro le cifre riportate: è il controllo più convincente che un dato possa ricevere. Severina conclude la lezione chiedendo a ciascuno di scrivere il dato al suolo nelle quattro unità, con il numero di cifre giustificato dall'accuratezza del sensore.

## Domande di controllo {#controllo}

::: esercizio Cambiare unità [base]
Converti 0,25 bar in pascal, ettopascal e chilopascal.
>>> soluzione
$0{,}25\cdot100\,000=25\,000$ Pa, cioè 250 hPa e 25 kPa. Chi divide per 100 000 invece di moltiplicare ottiene un numero minuscolo, mentre passando a un'unità più piccola il numero deve crescere.
:::

::: esercizio Due tratti [medio]
Se la pressione cala del {{dr|1}}% ogni due chilometri, di quale percentuale cala in quattro chilometri?
>>> soluzione
Il fattore su quattro chilometri è $({{r2|3}})^2\approx{{p4|2}}/{{p0|2}}$, cioè una diminuzione di circa il {{d4|1}}%, meno del doppio di {{dr|1}}%. Raddoppiare la percentuale sovrastima il calo, perché il secondo tratto parte da una pressione già ridotta.
:::

::: esercizio Errore relativo [medio]
Un valore registrato è 2,07 kPa, arrotondato al centesimo. Qual è l'errore relativo massimo dovuto all'arrotondamento?
>>> soluzione
L'errore assoluto massimo è 0,005 kPa, e il relativo è $0{,}005/2{,}07\approx0{,}0024$, cioè circa lo 0,24%. Al suolo, con un valore cinque volte più grande, lo stesso arrotondamento produrrebbe un errore relativo circa cinque volte minore.
:::
