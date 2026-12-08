---
id: m05
titolo: Gamma in bottiglia
sottotitolo: Esperimento di Clément e Desormes ripetuto nel laboratorio restaurato dell'osservatorio, con una damigiana, una pompetta e un manometro ad acqua, per misurare il rapporto dei calori specifici dell'aria dei moduli e di un campione d'aria del pianeta, sfruttando un'espansione adiabatica rapida seguita da un ritorno isocoro alla temperatura ambiente
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: trasformazioni adiabatiche; trasformazioni isobare e isocore; primo principio della termodinamica; trasformazioni isoterme
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafo «Trasformazioni elementari»; N. Clément e C. B. Desormes, «Détermination expérimentale du zéro absolu de la chaleur et du calorique spécifique des gaz», Journal de physique 89 (1819)
c-g1: 20.0/(20.0-5.6)
c-g2: 20.0/(20.0-5.4)
c-cv: (1-co2)*2.5*8.314+co2*28.5
c-gt: ((1-co2)*2.5*8.314+co2*28.5+8.314)/((1-co2)*2.5*8.314+co2*28.5)
c-co2p: 100*co2
c-cs: sqrt(((1-co2)*2.5*8.314+co2*28.5+8.314)/((1-co2)*2.5*8.314+co2*28.5)*8.314*T/(co2*0.044+(1-co2)*0.028))
c-cn: sqrt(8.314*T/(co2*0.044+(1-co2)*0.028))
---
## La damigiana {#damigiana}

L'Observatorium Tomar è una cupola su un colle di roccia rossa, abbandonata dalla prima spedizione e in parte restaurata dalla colonia. Una delle sue stanze, risigillata e pressurizzata, è diventata il laboratorio della scuola. Lì Fatou Ndiaye e Paloma Reyes preparano un esperimento che ha più di duecento anni: misurare il rapporto $\gamma = C_P/C_V$ dei calori specifici di un gas con una damigiana di vetro.

La damigiana ha un volume di venti litri ed è chiusa da un tappo con tre fori. Nel primo passa un tubo collegato a una pompetta a mano; nel secondo, un tubo collegato a un manometro ad acqua, un tubo a U che misura la differenza fra la pressione interna e quella del laboratorio; il terzo è chiuso da un rubinetto largo, che si apre e si chiude con un colpo di polso.

## Il procedimento {#procedimento}

Fatou pompa un poco d'aria nella damigiana, finché l'acqua del manometro segna una differenza di qualche decina di centimetri. Poi aspetta qualche minuto: la compressione ha scaldato l'aria, che cede calore al vetro e torna alla temperatura del laboratorio. La pressione cala un poco e si stabilizza. Fatou legge la differenza di livello $h_1$.

Poi apre il rubinetto e lo richiude subito, in meno di un secondo. L'aria della damigiana si espande verso l'esterno fino alla pressione del laboratorio, e il manometro scende a zero. L'espansione è così rapida che l'aria riceve dal vetro pochissimo calore: è quasi adiabatica, e l'aria si raffredda.

Chiuso il rubinetto, l'aria fredda riceve calore dal vetro e torna lentamente alla temperatura ambiente, a volume costante. La sua pressione risale, e il manometro si stabilizza su una nuova differenza $h_2$, più piccola di $h_1$.

## Da dove viene la formula {#formula}

Paloma spiega a Fatou come ricavare $\gamma$ dalle due letture. Seguiamo una porzione d'aria che resta nella damigiana dall'inizio alla fine. Nella prima fase, l'espansione adiabatica, la porzione passa dalla pressione $p_0 + \rho g h_1$ alla pressione del laboratorio $p_0$, e la sua temperatura scende. Nella seconda fase, a volume costante, torna alla temperatura iniziale, e la sua pressione sale a $p_0 + \rho g h_2$.

Lo stato iniziale e quello finale della porzione sono alla stessa temperatura: sono collegati da un'isoterma. Confrontando l'adiabatica e l'isoterma fra le stesse pressioni, e usando il fatto che le differenze di pressione sono piccole rispetto a $p_0$, si ottiene una relazione semplicissima:

$$\gamma \approx \frac{h_1}{h_1 - h_2}.$$

Il volume della damigiana e la temperatura sono superflui: bastano le due letture del manometro.

## Le misure {#misure}

Con l'aria del laboratorio, la stessa dei moduli, Fatou ripete la misura cinque volte, partendo ogni volta da $h_1 = 20{,}0$ cm. La media delle letture finali è $h_2 = 5{,}6$ cm, e il rapporto vale

$$\gamma \approx \frac{20{,}0}{20{,}0 - 5{,}6} \approx {{g1|2}}.$$

Il valore teorico per un gas di molecole biatomiche, come l'azoto e l'ossigeno, è $\gamma = \tfrac{7}{5} = 1{,}40$. La misura è a meno di un per cento dal valore atteso.

Poi Paloma svuota la damigiana con una pompa a vuoto e la riempie con un campione dell'aria esterna, compresso dalle sue macchine fino alla pressione del laboratorio. L'aria del pianeta contiene il {{co2p|0}} per cento d'anidride carbonica, una molecola lineare di tre atomi che, a queste temperature, assorbe energia anche in alcune vibrazioni. Il suo calore specifico molare è più alto di quello dell'azoto, e il $\gamma$ della miscela più basso. Con lo stesso procedimento Fatou trova $h_2 = 5{,}4$ cm e

$$\gamma \approx \frac{20{,}0}{20{,}0 - 5{,}4} \approx {{g2|2}}.$$

Il valore teorico per la miscela, calcolato dalle capacità molari dei due gas pesate con le loro frazioni, è di circa {{gt|2}}. La damigiana distingue i due gas.

## Le fonti d'errore {#errori}

Paloma chiede a Fatou di pensare a che cosa potrebbe falsare la misura.

La prima fonte è la durata dell'apertura. Se il rubinetto resta aperto troppo a lungo, l'aria fredda comincia a ricevere calore dal vetro prima della chiusura, e l'espansione smette di essere adiabatica: il riscaldamento dopo la chiusura è minore, $h_2$ risulta più piccolo, e $\gamma$ esce più piccolo del vero. Se resta aperto troppo poco, l'aria non arriva del tutto alla pressione del laboratorio. Fatou prova diverse durate e sceglie quella che dà letture più ripetibili.

La seconda fonte sono le oscillazioni. Quando il rubinetto si apre, l'aria che esce e il gas che si espande possono oscillare per un istante sopra e sotto la pressione esterna, come una molla che rimbalza. Un rubinetto largo, aperto di scatto, riduce il problema.

La terza fonte è la temperatura del laboratorio. Fra la prima e la seconda lettura passano alcuni minuti, e se la stanza si scalda o si raffredda le letture si spostano. Le pompe di calore di Hamid Rahimi tengono il laboratorio a temperatura costante entro un decimo di grado.

## Perché interessa $\gamma$ {#perche}

Il rapporto dei calori specifici decide il comportamento di un gas in tutte le trasformazioni rapide: quanto si scalda in una compressione, quanto si raffredda in un'espansione, quanto in fretta vi viaggia il suono. Fu proprio la velocità del suono a renderlo famoso: all'inizio dell'Ottocento Pierre Simon Laplace mostrò che la formula di Newton per la velocità del suono nell'aria dava un valore troppo basso perché trattava le compressioni dell'onda come isoterme, mentre sono adiabatiche, e che la correzione richiedeva proprio il fattore $\gamma$. L'esperimento di Clément e Desormes, pubblicato nel 1819, fu una delle prime misure dirette di quel fattore.

## Il suono dell'aria del pianeta {#suono}

Con il valore di $\gamma$ misurato, Fatou calcola la velocità del suono nell'aria esterna. Per un gas ideale vale $c = \sqrt{\gamma RT/M}$, dove $M$ è la massa molare. L'aria del pianeta, con il suo miscuglio d'azoto e d'anidride carbonica, ha una massa molare di circa 31 grammi per mole, e alla temperatura media del pianeta il suono vi corre a circa {{cs|0}} metri al secondo.

Se le compressioni dell'onda sonora fossero isoterme, come credeva Newton, la formula sarebbe la stessa senza il fattore $\gamma$, e darebbe circa {{cn|0}} metri al secondo, un valore troppo basso di quasi il quindici per cento. Le compressioni e le rarefazioni di un'onda sonora sono troppo rapide perché il calore abbia il tempo di passare da una zona all'altra: sono adiabatiche, e il gas compresso si scalda un poco, rendendo l'aria più rigida.

Fatou nota che, nell'aria sottile del pianeta, il suono è debolissimo, perché l'aria porta poca energia, ma viaggia quasi alla stessa velocità che sulla Terra. La velocità dipende dalla temperatura e dalla massa delle molecole; la pressione si semplifica.

## Riassunto {#riassunto}

L'esperimento di Clément e Desormes misura $\gamma = C_P/C_V$ con una damigiana, una pompetta e un manometro. Si comprime un poco d'aria e la si lascia tornare alla temperatura ambiente, leggendo $h_1$; si apre per un istante il rubinetto, producendo un'espansione adiabatica; dopo la chiusura l'aria torna alla temperatura ambiente a volume costante, e il manometro segna $h_2$. Per piccole differenze di pressione $\gamma \approx h_1/(h_1 - h_2)$. Per l'aria dei moduli la misura dà un valore vicino a 1,40, per l'aria del pianeta, ricca d'anidride carbonica, un valore più basso. Le fonti d'errore principali sono la durata dell'apertura, le oscillazioni e le variazioni della temperatura ambiente.

## Domande di controllo {#controllo}

::: esercizio L'elio [base]
Se la damigiana fosse riempita d'elio, con $\gamma = 5/3$, e si partisse da $h_1 = 20{,}0$ cm, quale lettura $h_2$ ci si aspetterebbe?
>>> soluzione
Da $\gamma = h_1/(h_1 - h_2)$ si ricava $h_2 = h_1(1 - 1/\gamma) = 20{,}0 \times 0{,}4 = 8{,}0$ cm.
:::

::: esercizio Il rubinetto lento [medio]
Fatou lascia il rubinetto aperto per tre secondi, e trova $h_2 = 5{,}0$ cm con l'aria dei moduli. Quale valore di $\gamma$ ottiene, e perché è sbagliato?
>>> soluzione
$\gamma \approx 20/15 \approx 1{,}33$. Durante l'apertura lunga l'aria ha cominciato a scaldarsi; dopo la chiusura il riscaldamento residuo è minore, $h_2$ esce più piccolo e il risultato è falsato.
:::

::: esercizio Perché si raffredda [medio]
Spiega con il primo principio perché l'aria della damigiana si raffredda durante l'apertura del rubinetto.
>>> soluzione
Durante l'espansione rapida l'aria compie lavoro sull'aria esterna senza ricevere calore, e quindi $\Delta U = -W < 0$. L'energia interna di un gas ideale dipende soltanto dalla temperatura, che quindi scende.
:::
