---
id: m12
titolo: I venti dei camini
sottotitolo: Dodici ore di registrazioni di un anemometro, tre medie diverse e un indice che dice quanto il vento è costante
tipo: dati
livello: applica
minuti: 35
luogo: raro:camini
concetti: componenti cartesiane; somma e differenza di vettori; coordinate polari e angoli di rotta; versori e prodotto per uno scalare; incertezza delle misure vettoriali; modulo, direzione e verso
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafi «Somma e differenza: comporre spostamenti, velocità e forze» e «Misure vettoriali, risoluzione e incertezza»; Organizzazione meteorologica mondiale, Guide to Instruments and Methods of Observation, capitolo sul vento; i dati sono di fantasia
---
## Un anemometro fra le torri di roccia {#camini}

A nord-ovest della colonia il vento ha scolpito nella roccia tenera un gruppo di camini, colonne alte fino a venti metri con un cappello di roccia più dura in cima. I geologi della colonia vogliono sapere da quale direzione soffi davvero il vento in quel punto, perché la forma dei camini ne conserva una memoria di migliaia di anni. Per una giornata la squadra installa un anemometro a ultrasuoni su un palo di tre metri, al centro del gruppo, e registra ogni ora la velocità e la direzione del vento.

## La convenzione dei meteorologi {#convenzione}

La prima cosa da chiarire è la convenzione. In meteorologia la direzione del vento indica il punto cardinale da cui il vento proviene, contato come una rotta: un vento di 270 gradi soffia da ovest verso est. Il vettore velocità dell'aria punta quindi nel verso opposto alla direzione dichiarata. È la terza convenzione sugli angoli che si incontra su questo pianeta, dopo la rotta dei navigatori e l'angolo dei matematici, e confonderla con le altre inverte il verso del vento.

Con l'asse $x$ verso est e l'asse $y$ verso nord, un vento di velocità $s$ che proviene dalla direzione $\delta$ ha componenti

$$ u = -s\sin\delta, \qquad v = -s\cos\delta . $$

I segni meno traducono la convenzione: un vento da ovest, con $\delta = 270^\circ$, ha $\sin\delta = -1$ e quindi $u = +s$, cioè soffia verso est.

## Le registrazioni {#dati}

| Ora | Velocità (m/s) | Direzione di provenienza | $u$ (m/s) | $v$ (m/s) |
|---|---|---|---|---|
| 1 | 7,2 | 250° | 6,77 | 2,46 |
| 2 | 8,1 | 245° | 7,34 | 3,42 |
| 3 | 6,5 | 260° | 6,40 | 1,13 |
| 4 | 9,0 | 255° | 8,69 | 2,33 |
| 5 | 7,8 | 240° | 6,75 | 3,90 |
| 6 | 5,2 | 270° | 5,20 | 0,00 |
| 7 | 3,1 | 300° | 2,68 | −1,55 |
| 8 | 2,4 | 330° | 1,20 | −2,08 |
| 9 | 4,0 | 10° | −0,69 | −3,94 |
| 10 | 6,6 | 250° | 6,20 | 2,26 |
| 11 | 8,4 | 248° | 7,79 | 3,15 |
| 12 | 7,5 | 252° | 7,13 | 2,32 |
| Somma | 75,8 | | 65,47 | 13,40 |

Per gran parte della giornata il vento soffia da ovest-sud-ovest, fra 240 e 260 gradi, con velocità di sette o otto metri al secondo. Fra la sesta e la nona ora gira verso nord e si indebolisce, per un passaggio di aria più fresca dalle colline, poi torna alla direzione di prima.

## Tre medie diverse {#medie}

La squadra calcola tre medie, e ottiene tre risposte.

La prima è la media scalare della velocità: la somma delle velocità divisa per dodici, circa 6,32 m/s. Dice quanto vento è passato in media sull'anemometro, qualunque fosse la sua direzione. È la grandezza che interessa a chi vuole installare una turbina eolica, perché le pale si orientano da sole verso il vento.

La seconda è la media vettoriale: la media delle componenti, $\bar u \approx 65{,}47/12 \approx 5{,}46$ m/s e $\bar v \approx 13{,}40/12 \approx 1{,}12$ m/s. Il vettore medio ha un modulo di circa 5,57 m/s e punta verso una rotta di circa 78 gradi; il vento medio proviene quindi da circa 258 gradi. Il modulo della media vettoriale è minore della media dei moduli, perché nelle ore in cui il vento gira le componenti si compensano in parte. È la grandezza che interessa ai geologi: dice dove la sabbia viene trasportata, in media, nel corso della giornata.

La terza è la media aritmetica delle direzioni, che uno dei ragazzi calcola per prima: la somma dei dodici angoli divisa per dodici dà 242,5 gradi. Il valore sembra ragionevole, ed è sbagliato. La nona lettura, 10 gradi, rappresenta un vento quasi da nord, vicino alle letture di 330 e di 300; nella media aritmetica pesa invece come un angolo lontanissimo da tutti gli altri, e trascina il risultato verso valori più piccoli. Se il vento della nona ora fosse arrivato da 350 gradi invece che da 10, una direzione distante appena venti gradi, la media aritmetica sarebbe salita di oltre 28 gradi. Una media che cambia così per una differenza così piccola nei dati è inaffidabile.

## Pesare o non pesare la velocità {#pesi}

La media vettoriale usa le velocità come pesi: le ore di vento forte contano di più di quelle di vento debole. Se interessa soltanto la direzione prevalente, indipendentemente dalla forza, si può mediare i versori, cioè vettori di modulo uno nella direzione di ogni lettura. Con i dati della giornata la media dei versori indica una provenienza di circa 268 gradi, una decina di gradi più a ovest della media pesata: le ore di vento debole da nord-ovest e da nord, che nella media pesata contavano poco, adesso pesano quanto le altre.

Nessuna delle due medie è quella giusta in assoluto. La scelta dipende dalla domanda. Per il trasporto di sabbia, che cresce molto con la velocità del vento, i geologi userebbero addirittura pesi più forti della velocità stessa; per sapere da dove arriva l'aria la maggior parte del tempo, la media dei versori è più adatta.

## Quanto è costante il vento {#costanza}

Il rapporto fra il modulo della media vettoriale e la media scalare della velocità si chiama costanza del vento, o persistenza. Vale uno se il vento soffia sempre nella stessa direzione, e si avvicina a zero se cambia direzione in modo casuale. Per la giornata ai camini vale circa $5{,}57/6{,}32 \approx 0{,}88$: un vento molto costante, come quello che modella le dune a mezzaluna della pianura. Anche il modulo della media dei versori, circa 0,81, misura la stessa proprietà senza il peso delle velocità.

La persistenza è un esempio di come un rapporto fra due medie, una vettoriale e una scalare, riassuma in un solo numero un'informazione che nessuna delle due contiene da sola.

## Che cosa dicono i camini {#interpretazione}

I camini di roccia sono più erosi sul lato ovest-sud-ovest e hanno la parte riparata, sul lato est-nord-est, ancora coperta di sabbia. La loro forma concorda quindi con la media vettoriale della giornata. Per affermare che quella sia la direzione di migliaia di anni una giornata sola è però poca cosa, e la squadra propone di lasciare l'anemometro installato per un anno intero di {{pianeta}}, cioè circa {{year|0}} giorni terrestri, e di ripetere i calcoli stagione per stagione.

## Domande di controllo {#controllo}

::: esercizio Una lettura in componenti [base]
L'anemometro registra un vento di 6,0 m/s proveniente da 300°. Calcola le componenti $u$ e $v$ della velocità dell'aria. Verso quale direzione si muove l'aria?
>>> soluzione
$u = -6{,}0\sin 300^\circ \approx 5{,}20$ m/s e $v = -6{,}0\cos 300^\circ = -3{,}00$ m/s. L'aria si muove verso est-sud-est, verso una rotta di 120°, opposta alla direzione di provenienza.
:::

::: esercizio Venti opposti [medio]
In due ore consecutive il vento soffia a 10 m/s, prima da est e poi da ovest. Calcola la media scalare della velocità, il modulo della media vettoriale e la persistenza. Che cosa direbbe un geologo sul trasporto netto di sabbia?
>>> soluzione
La media scalare vale 10 m/s; le due velocità sono opposte, la media vettoriale è nulla e la persistenza vale 0. Il vento ha spostato sabbia in entrambi i versi, con un trasporto netto circa nullo, anche se in ogni ora ne ha spostata molta.
:::
