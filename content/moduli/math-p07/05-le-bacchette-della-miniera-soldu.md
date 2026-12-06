---
id: m05
titolo: Le bacchette della miniera Soldu
sottotitolo: Laboratorio con bacchette lanciate su un coperchio circolare e con aghi lasciati cadere su una griglia, per decidere quale procedimento di Bertrand descrive un lancio reale e per stimare pi greco; le frequenze osservate confrontate con le funzioni di distribuzione, l'incertezza stimata con Chebyshev e con la curva normale, poi una simulazione al calcolatore
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:miniera
concetti: paradosso di Bertrand; funzione di distribuzione e densità; disuguaglianza di Chebyshev; metodo Monte Carlo
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Estremi, distanze e punti medi definiscono esperimenti diversi», «La legge della distanza rende visibile la differenza» e «Calcolare un'area mediante punti casuali», e il problema AV-P07.03 come spunto per l'ultima domanda; le bacchette, gli aghi e le misure sono di fantasia
---
## Un coperchio rotondo nel magazzino {#vaglio}

Nella miniera Soldu tre persone estraggono silicati per il vetro e per i semiconduttori della colonia {{colonia}}, e un rover porta il carico alla base, distante un chilometro e mezzo. Vitaliano Scognamiglio, che dirige la miniera, ha messo a disposizione della classe il magazzino, dove giace il coperchio di un vaglio rotto: un disco di lamiera del diametro di un metro, con il bordo ancora diritto. Speranza Cavalcanti vuole usarlo per una domanda rimasta aperta nelle serre: quando qualcuno getta una bacchetta su un disco senza mirare, quale dei tre procedimenti di Bertrand descrive le corde che ottiene?

## Il materiale e il metodo {#metodo}

La classe usa dieci bacchette di alluminio lunghe un metro e mezzo, più del diametro del disco, così ogni bacchetta che tocca il disco ne attraversa l'intera larghezza. Zelinda Rocchetti e due compagni lanciano le bacchette da due metri di distanza, voltando le spalle al disco, e registrano soltanto i lanci in cui la bacchetta lo attraversa. Per ogni lancio misurano con un metro rigido la distanza fra il centro del disco e la bacchetta, presa perpendicolarmente a questa, e la dividono per il raggio, mezzo metro, ottenendo un numero $t$ fra 0 e 1. Una corda supera il lato del triangolo equilatero inscritto quando $t<1/2$.

Prima di lanciare, la classe scrive le previsioni dei tre modelli per quattro classi di distanza di uguale ampiezza, usando le funzioni di distribuzione ricavate nelle serre: $\frac2\pi\arcsin t$ per gli estremi uniformi, $t$ per la distanza uniforme, $t^2$ per il punto medio uniforme. Le probabilità delle quattro classi sono 0,161, 0,172, 0,207 e 0,460 nel primo modello; 0,25 per ciascuna nel secondo; 0,0625, 0,1875, 0,3125 e 0,4375 nel terzo.

## Le misure {#misure}

Dopo un'ora di lanci la classe ha registrato 120 corde. Le distanze ricadono nelle quattro classi in questo modo:

| distanza $t$ | osservate | estremi uniformi | distanza uniforme | punto medio uniforme |
|---|---|---|---|---|
| da 0 a 0,25 | 32 | 19,3 | 30 | 7,5 |
| da 0,25 a 0,5 | 26 | 20,7 | 30 | 22,5 |
| da 0,5 a 0,75 | 31 | 24,8 | 30 | 37,5 |
| da 0,75 a 1 | 31 | 55,2 | 30 | 52,5 |

Le colonne dei modelli riportano i conteggi attesi su 120 corde. Le osservazioni seguono da vicino il secondo modello. Il primo e il terzo prevedono molte corde vicino al bordo, oltre 50 nell'ultima classe, mentre i lanci ne hanno prodotte 31; il terzo prevede inoltre appena 7 o 8 corde nella classe più vicina al centro, contro le 32 osservate. Le corde più lunghe del lato sono $32+26=58$, una frazione di $0{,}483$.

## Il peso dell'incertezza {#incertezza}

Zelinda chiede se 120 lanci bastino a escludere gli altri modelli. La frazione di corde lunghe in $N$ lanci indipendenti ha deviazione standard $\sqrt{p(1-p)/N}$. Se fosse vero il primo modello, con $p=1/3$, la deviazione standard sarebbe circa $0{,}043$, e l'osservazione $0{,}483$ disterebbe dalla previsione circa $3{,}5$ deviazioni standard. Con il terzo modello, $p=1/4$, la distanza sarebbe di quasi 6 deviazioni standard. Con il secondo, $p=1/2$, la differenza è di $0{,}017$, meno di mezza deviazione standard.

Speranza vuole anche una stima che valga senza la curva normale. La disuguaglianza di Chebyshev dà, nel primo modello,
$$P\big(|F-\tfrac13|\ge0{,}15\big)\le\frac{(1/3)(2/3)}{120\cdot0{,}15^2}\approx0{,}082.$$
La garanzia è debole: un risultato come quello osservato capiterebbe al massimo nell'8 per cento dei casi. L'approssimazione normale, giustificata con 120 lanci, porta la probabilità sotto un millesimo. La classe conclude che i lanci reali si comportano come il secondo procedimento, quello a distanza uniforme. Speranza ricorda il motivo geometrico: una bacchetta gettata da lontano con direzione qualunque ha uno spostamento laterale distribuito in modo quasi uniforme rispetto al disco, e la distanza dal centro eredita quella uniformità.

Vitaliano osserva che i lanciatori potrebbero aver mirato senza volerlo. Per controllare, la classe ripete trenta lanci con un lanciatore diverso: 14 corde lunghe, una frazione di $0{,}47$, compatibile con la prima serie.

## Una simulazione al calcolatore {#simulazione}

Al ritorno Zelinda scrive un programma che genera diecimila corde per ciascun procedimento, con due numeri casuali uniformi per corda. Le frazioni di corde lunghe risultano $0{,}3347$, $0{,}4982$ e $0{,}2511$. Con diecimila corde le deviazioni standard previste sono circa $0{,}005$, e tutti gli scarti dai valori teorici, fra un millesimo e due millesimi, sono inferiori a una deviazione standard. Il programma riproduce i tre modelli, e il lancio reale ne sceglie uno. Speranza sottolinea la differenza fra le due attività: la simulazione controlla le conseguenze di un modello già scelto, l'esperimento con le bacchette decide quale modello corrisponde a un fenomeno.

## L'ago sulla griglia {#buffon}

Il pavimento del magazzino è coperto da grate con fessure parallele distanti 10 centimetri. Speranza propone un secondo esperimento, noto come ago di Buffon: si lascia cadere a caso un ago lungo $\ell=5$ centimetri, minore della distanza $d=10$ fra le fessure, e si conta quante volte attraversa una fessura. La probabilità di attraversamento è $2\ell/(\pi d)$, che qui vale $1/\pi\approx0{,}318$. In 500 cadute l'ago attraversa una fessura 162 volte, e la stima è $\pi\approx500/162\approx3{,}09$.

La deviazione standard della frequenza è $\sqrt{0{,}318\cdot0{,}682/500}\approx0{,}021$, cioè circa il 6,5 per cento della probabilità stimata, e lo stesso errore relativo passa alla stima di $\pi$: il risultato vale $3{,}09\pm0{,}2$ circa. Per guadagnare una cifra decimale servirebbero cento volte più cadute. Zelinda nota che l'esperimento funziona perché si conosce la probabilità in funzione di $\pi$; il metodo Monte Carlo rovescia il ragionamento e usa la frequenza per stimare la quantità ignota.

## Che cosa resta {#bilancio}

Il laboratorio scioglie il paradosso di Bertrand nel modo in cui lo si scioglie in fisica: descrivendo con precisione il procedimento con cui le corde vengono prodotte e confrontandone le conseguenze con le misure. Le funzioni di distribuzione trasformano ogni modello in una previsione controllabile, la deviazione standard e la disuguaglianza di Chebyshev dicono quanto i dati possono discostarsi per caso, e la simulazione verifica che i calcoli siano coerenti con le ipotesi.

## Domande di controllo {#controllo}

::: esercizio Il conteggio atteso [base]
Nel terzo modello, quante corde su 120 ci si attende con $t$ fra 0,5 e 0,75?
>>> soluzione
La probabilità è $0{,}75^2-0{,}5^2=0{,}5625-0{,}25=0{,}3125$, quindi $120\cdot0{,}3125=37{,}5$.
:::

::: esercizio Un ago più lungo [base]
Con un ago lungo 8 centimetri e fessure distanti 10, qual è la probabilità di attraversamento? Quanti attraversamenti ci si attende in 500 cadute?
>>> soluzione
$2\cdot8/(10\pi)=1{,}6/\pi\approx0{,}509$, e in 500 cadute circa 255 attraversamenti.
:::

::: esercizio Quanti lanci per distinguere [medio]
Quanti lanci servono perché, nel secondo modello, Chebyshev garantisca una probabilità al massimo 0,01 di una frazione di corde lunghe che si discosti da $1/2$ di almeno $1/12$, cioè di arrivare a metà strada verso il primo modello?
>>> soluzione
Serve $\frac{1/4}{N(1/12)^2}\le0{,}01$, cioè $N\ge\frac{0{,}25\cdot144}{0{,}01}=3600$.
:::
