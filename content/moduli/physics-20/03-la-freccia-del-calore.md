---
id: m03
titolo: La freccia del calore
sottotitolo: Capitolo di campo alla stazione meteorologica, sul secondo principio della termodinamica, sull'entropia di Clausius e su quella statistica di Boltzmann, sull'entropia di mescolamento dell'aria, sulla produzione di entropia che misura quanto un'energia perde di qualità, sulle energie libere di Helmholtz e di Gibbs e sul bilancio di entropia di un pianeta che riceve luce calda e restituisce infrarosso
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:stazione
concetti: secondo principio; entropia di Clausius; entropia statistica di Boltzmann; entropia di mescolamento; produzione di entropia e qualità dell'energia; energia libera di Helmholtz; entalpia ed energia libera di Gibbs
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafi «Secondo principio ed entropia statistica» e «Potenziali termodinamici ed energie libere»; R. Clausius, «Über verschiedene für die Anwendung bequeme Formen der Hauptgleichungen der mechanischen Wärmetheorie», Annalen der Physik 125 (1865)
c-dsi: 8.314*ln(2)
c-co2p: 100*co2
c-dst: 1000*(1/295-1/340)
c-mix: -8.314*(co2*ln(co2)+(1-co2)*ln(1-co2))
c-ex1: 1000*(1-T/993)
c-ex2: 1000*(1-T/340)
c-pa: flux*1361*(1-albedo)/4
c-te: (flux*1361*(1-albedo)/(4*5.67e-8))^0.25
c-sin: 4/3*flux*1361*(1-albedo)/4/3560
c-sout: 4/3*flux*1361*(1-albedo)/4/((flux*1361*(1-albedo)/(4*5.67e-8))^0.25)
---
## Una domanda alla stazione {#stazione}

La Stazione meteorologica Tomar sorge su una dorsale di roccia rossa, a qualche chilometro da {{colonia}}, dove i venti del pomeriggio sollevano veli di sabbia dalle dune. Paloma Reyes, la chimica della colonia, vi sale con Fatou Ndiaye per leggere gli strumenti che misurano la radiazione della stella e quella che il suolo rimanda verso il cielo. Fatou ha una domanda rimasta in sospeso dalla visita alla centrale: perché il calore va sempre dal caldo al freddo, e mai al contrario, se il primo principio permetterebbe entrambe le cose?

Paloma risponde che il primo principio dice soltanto che l'energia si conserva. Per capire il verso dei processi serve un secondo principio, e una nuova grandezza: l'entropia.

## Il secondo principio {#principio}

Il [secondo principio della termodinamica](unit:physics-20#s-6-9) ha più forme equivalenti. Nella forma di Rudolf Clausius dice che il calore non passa spontaneamente da un corpo più freddo a uno più caldo; per farlo passare serve un lavoro, come nei frigoriferi. Nella forma di Kelvin dice che nessuna macchina ciclica può trasformare in lavoro tutto il calore ricevuto da una sola sorgente. Le due forme si dimostrano equivalenti: una macchina che violasse l'una, combinata con un motore o un frigorifero ordinario, violerebbe anche l'altra.

Entrambe le forme parlano di processi che accadono in un verso e non nell'altro. Il bicchiere caldo si raffredda nella stanza, e mai si scalda da solo; il gas si espande nel vuoto, e mai si raccoglie da solo in un angolo. Clausius cercò una grandezza che misurasse questa direzione, e nel 1865 le diede il nome di entropia, da una parola greca che significa trasformazione.

## L'entropia di Clausius {#clausius}

Clausius definì la variazione di entropia di un sistema che riceve, in una trasformazione reversibile, una piccola quantità di calore $\delta Q$ alla temperatura assoluta $T$:

$$dS = \frac{\delta Q_\text{rev}}{T}.$$

L'entropia è una funzione di stato, come l'energia interna. Per calcolare la sua variazione fra due stati si può immaginare qualunque trasformazione reversibile che li colleghi, anche se il processo reale è irreversibile. Per un gas ideale che raddoppia il suo volume a temperatura costante, una mole riceve un calore $RT\ln 2$ e la sua entropia cresce di

$$\Delta S = R\ln 2 \approx {{dsi|2}}\ \text{J/K}.$$

Con questa grandezza il secondo principio diventa un enunciato molto compatto: in un sistema isolato l'entropia non diminuisce mai. Resta costante nei processi reversibili, ideali, e cresce in tutti quelli reali.

## Il calore che scende {#scende}

Si capisce allora perché il calore va dal caldo al freddo. Se un calore $Q$ passa da un corpo a temperatura $T_1$ a uno a temperatura $T_2$, il primo perde un'entropia $Q/T_1$ e il secondo ne guadagna $Q/T_2$. La variazione totale è

$$\Delta S = Q\left(\frac{1}{T_2} - \frac{1}{T_1}\right),$$

positiva soltanto se $T_2 < T_1$. Il passaggio inverso farebbe diminuire l'entropia totale, ed è vietato.

Fatou fa il conto per i radiatori della centrale: un kilojoule che passa dai radiatori a 340 K all'aria dei moduli a 295 K, se ci arrivasse per conduzione, produrrebbe circa {{dst|2}} J/K d'entropia. È la produzione di entropia di un processo irreversibile: l'energia si conserva, e intanto qualcosa si è perso.

## Che cosa si perde {#qualita}

Ciò che si perde è la qualità dell'energia, cioè la sua capacità di produrre lavoro. Un kilojoule di calore disponibile a 993 K, come quello della testa dei motori della centrale, potrebbe dare al massimo, con un motore di Carnot che cedesse il calore all'ambiente a {{T|0}} K, circa {{ex1|0}} J di lavoro. Lo stesso kilojoule a 340 K ne darebbe appena {{ex2|0}}. L'energia è la stessa, la sua utilità è molto diversa.

Ogni processo irreversibile, un attrito, un passaggio di calore attraverso una differenza di temperatura, un mescolamento, produce entropia e degrada l'energia verso forme meno utili. Il lavoro perduto in un processo è proporzionale all'entropia prodotta, con un fattore uguale alla temperatura dell'ambiente: è il teorema che gli ingegneri chiamano di Gouy e Stodola.

## L'entropia di Boltzmann {#boltzmann}

Negli anni Settanta dell'Ottocento Ludwig Boltzmann diede all'entropia un significato microscopico. Un macrostato, descritto da poche grandezze come pressione e temperatura, corrisponde a un numero enorme $\Omega$ di microstati, le configurazioni possibili di tutte le molecole. L'entropia è il logaritmo di quel numero:

$$S = k_B \ln \Omega.$$

La formula è incisa sulla tomba di Boltzmann a Vienna. Collega la termodinamica al conteggio dei microstati che i moduli sul calore hanno fatto con i sassolini nelle buche. Un sistema isolato evolve verso i macrostati con più microstati, perché sono enormemente più probabili, e la sua entropia cresce.

La definizione statistica riproduce quella di Clausius. Se il volume di un gas di $N$ molecole raddoppia, ogni molecola ha il doppio delle posizioni disponibili, e il numero di microstati si moltiplica per $2^N$. L'entropia cresce di $k_B\ln 2^N = Nk_B\ln 2$, che per una mole è proprio $R\ln 2$.

## L'entropia di mescolamento {#mescolamento}

L'aria del pianeta è una miscela, il {{co2p|1}} per cento d'anidride carbonica e il resto d'azoto. Se i due gas fossero separati, ciascuno alla stessa pressione e temperatura, e poi venissero mescolati, ogni gas si espanderebbe nell'intero volume, e l'entropia crescerebbe. Per una mole di miscela con frazioni molari $x_i$, l'aumento vale

$$\Delta S_\text{mix} = -R\sum_i x_i \ln x_i \approx {{mix|2}}\ \text{J/K}.$$

Il mescolamento è irreversibile, e separare i gas richiede un lavoro almeno pari a $T\,\Delta S_\text{mix}$. È il lavoro minimo che le macchine di Paloma devono spendere per estrarre l'anidride carbonica pura dall'aria esterna, prima di trasformarla in ossigeno e in metano.

## Le energie libere {#libere}

Per i processi che avvengono a contatto con un ambiente a temperatura costante, l'entropia dell'ambiente cambia insieme a quella del sistema, e conviene usare grandezze che tengono conto di entrambe. L'energia libera di Helmholtz,

$$F = U - TS,$$

misura il lavoro massimo che un sistema può compiere a temperatura costante: la parte dell'energia interna «libera» di diventare lavoro. Un processo spontaneo a temperatura e volume costanti fa sempre diminuire $F$.

Per i processi a temperatura e pressione costanti, come le reazioni chimiche in un recipiente aperto, si usano l'entalpia $H = U + pV$, il calore scambiato a pressione costante, e l'energia libera di Gibbs,

$$G = H - TS.$$

Una reazione avviene spontaneamente se fa diminuire $G$, e la diminuzione è il lavoro massimo, diverso dall'espansione, che se ne può ricavare, per esempio sotto forma di lavoro elettrico in una batteria. Quando Paloma separa l'acqua in idrogeno e ossigeno con la corrente elettrica, deve fornire almeno l'aumento di energia libera di Gibbs della reazione, circa 237 kJ per mole d'acqua a temperatura ambiente, anche se l'entalpia della reazione è più grande, circa 286 kJ: la differenza può essere fornita come calore dall'ambiente.

## L'entropia di un pianeta {#pianeta}

Paloma chiude con il bilancio dell'intero pianeta. Il pianeta assorbe in media circa {{pa|0}} watt per metro quadrato di luce, che arriva dalla superficie della stella a circa 3560 K, e li restituisce allo spazio come infrarosso, irraggiato a una temperatura efficace di circa {{te|0}} K. L'energia che entra è uguale a quella che esce; l'entropia no. Per la radiazione, l'entropia trasportata è circa $\tfrac{4}{3}$ dell'energia divisa per la temperatura della sorgente: ogni metro quadrato riceve circa {{sin|2}} W/K d'entropia e ne restituisce circa {{sout|2}}.

Il pianeta esporta molta più entropia di quanta ne riceva. È questa differenza che permette, sulla sua superficie, ai venti di soffiare, alle dune di muoversi, ai cristalli di crescere e alle piante di vivere: tutti processi che producono entropia, e che il pianeta smaltisce irraggiando nello spazio. Sulla Terra accade lo stesso, con il Sole al posto della nana rossa.

## Riassunto {#riassunto}

Il secondo principio stabilisce il verso dei processi: il calore non passa spontaneamente dal freddo al caldo, e nessuna macchina ciclica trasforma in lavoro tutto il calore di una sola sorgente. Clausius definì l'entropia, $dS = \delta Q_\text{rev}/T$, una funzione di stato che in un sistema isolato non diminuisce mai. Boltzmann la interpretò come il logaritmo del numero di microstati, $S = k_B\ln\Omega$. Il passaggio di calore attraverso una differenza di temperatura, l'attrito e il mescolamento producono entropia e degradano l'energia; il lavoro perduto è proporzionale all'entropia prodotta. A temperatura costante il lavoro massimo è dato dalla diminuzione dell'energia libera di Helmholtz, e a temperatura e pressione costanti da quella di Gibbs, $G = H - TS$. Un pianeta riceve luce a bassa entropia e restituisce infrarosso ad alta entropia, e la differenza alimenta tutti i processi della sua superficie.

## Domande di controllo {#controllo}

::: esercizio L'entropia di un cubetto [base]
Un cubetto di ghiaccio da 30 g fonde a 0 °C. Di quanto cresce la sua entropia?
>>> soluzione
$\Delta S = Q/T = 0{,}030 \times 334\,000/273 \approx 37$ J/K.
:::

::: esercizio Il verso del calore [medio]
Un calore di 500 J passa da un corpo a 400 K a uno a 300 K. Calcola la variazione di entropia totale e verifica che è positiva.
>>> soluzione
$\Delta S = 500\,(1/300 - 1/400) \approx 0{,}42$ J/K, positiva.
:::

::: esercizio Il lavoro perduto [medio]
Nel passaggio dell'esercizio precedente, se l'ambiente è a 300 K, quanto lavoro si è perso rispetto a un motore di Carnot che avesse lavorato fra i due corpi?
>>> soluzione
Il lavoro perduto è $T_0\,\Delta S = 300 \times 0{,}42 \approx 125$ J, cioè $500\,(1 - 300/400)$, il lavoro che il motore di Carnot avrebbe prodotto.
:::

::: esercizio Il ghiaccio e Boltzmann [avanzato]
Perché, secondo l'interpretazione di Boltzmann, l'entropia dell'acqua liquida è maggiore di quella del ghiaccio alla stessa temperatura?
>>> soluzione
Nel ghiaccio le molecole occupano posizioni ordinate in un reticolo; nel liquido possono spostarsi e ruotare in molti più modi. Il macrostato liquido corrisponde a un numero molto maggiore di microstati, e il suo logaritmo è più grande.
:::
