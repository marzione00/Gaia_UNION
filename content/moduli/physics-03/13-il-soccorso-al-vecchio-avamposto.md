---
id: m13
titolo: Il soccorso al vecchio avamposto
sottotitolo: Cronaca di un pomeriggio d'eclissi, con una squadra bloccata, un rover di soccorso, un drone e tre incontri calcolati con il moto uniforme
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:abbandonato
concetti: incontro e sorpasso di due corpi; moto relativo sulla retta; moto rettilineo uniforme; legge oraria e traiettoria; diagrammi spazio-tempo e orari; unità di velocità e conversioni
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafo «Moto rettilineo uniforme»; la cronaca è di fantasia
c-tr: 33.5/19
c-xr: 16*tr
c-td: 53.5/63
c-xd: 60*(td-1/3)
---
## Dal bollettino della colonia {#bollettino}

Il bollettino di {{colonia}} pubblica ogni settimana la cronaca degli avvenimenti. Quella della settimana dell'eclissi occupa due pagine, e la sala operativa l'ha integrata con i calcoli fatti quel pomeriggio, perché i ragazzi della scuola possano rifarli. Le posizioni sono misurate lungo la pista che va dalla colonia al vecchio avamposto abbandonato, a 32 chilometri, con l'origine alla colonia.

## Ore 13.50 {#ore-1350}

Una squadra di tre geologi, partita la mattina per il vecchio avamposto, comunica via radio che il loro rover è fermo per un guasto all'impianto di riscaldamento delle batterie, congelate durante una sosta. Sono al riparo nei locali dell'avamposto, che conservano una piccola scorta di ossigeno. La scorta basta fino a sera. Fra un'ora comincerà l'eclissi della stella da parte di una delle lune del pianeta, e la luce calerà per quasi un'ora.

## Ore 14.10 {#ore-1410}

Dalla colonia parte un rover di soccorso, guidato da Tariq Haddad, che lascia il trenino della miniera a un collega. Sulla pista battuta il rover viaggia a 16 km/h, una velocità prudente per la scarsa luce prevista. Se nessun altro si muovesse, arriverebbe all'avamposto in due ore esatte, alle 16.10. La sala operativa prepara un diagramma spazio-tempo, con il tempo in orizzontale e la posizione lungo la pista in verticale, e disegna la retta del rover: parte da zero alle 14.10 e sale con pendenza 16 km all'ora.

## Ore 14.30 {#ore-1430}

Dall'hangar decolla un drone da carico con una bombola di ossigeno e batterie di ricambio per il riscaldamento delle tute. Il drone vola a 60 km/h in linea retta sopra la pista. Il diagramma della sala operativa riceve una seconda retta, molto più ripida, che parte da zero alle 14.30.

## Ore 14.40 {#ore-1440}

I geologi decidono di non aspettare. Con le tute riscaldate dalle batterie di riserva, si incamminano lungo la pista verso la colonia, a 3 km/h, per andare incontro ai soccorsi e guadagnare tempo. Nel diagramma compare una terza retta, che parte da 32 km alle 14.40 e scende lentamente, con pendenza di meno 3 km all'ora.

La sala operativa calcola dove e quando il drone raggiungerà i geologi. Misurando il tempo $\tau$ in ore a partire dalle 14.10, le leggi orarie sono

$$ x_\text{drone} = 60\left(\tau - \tfrac13\right), \qquad x_\text{geologi} = 32 - 3\left(\tau - \tfrac12\right) . $$

Il drone e i geologi si incontrano quando le due posizioni coincidono: $60\tau - 20 = 33{,}5 - 3\tau$, cioè $63\tau = 53{,}5$, da cui $\tau \approx {{td|3}}$ ore, circa alle 15.01. L'incontro avverrà a circa {{xd|1}} km dalla colonia, un chilometro abbondante dopo l'avamposto, sulla via del ritorno.

## Ore 14.55 {#ore-1455}

Comincia l'eclissi. Il disco scuro della luna morde quello della stella, e la luce si abbassa fino a un crepuscolo grigio. Tariq accende i fari e mantiene la velocità a 16 km/h anche nei tratti in cui avrebbe potuto accelerare. Il diagramma non cambia.

## Ore 15.01 {#ore-1501}

Il drone atterra accanto ai geologi, esattamente dove previsto. I tre cambiano le batterie delle tute e attaccano la bombola di ossigeno. Riprendono a camminare verso la colonia.

## Ore 15.56 {#ore-1556}

Il rover di soccorso incontra i geologi. La sala operativa aveva previsto l'incontro con le leggi orarie del rover e dei geologi:

$$ 16\,\tau = 33{,}5 - 3\,\tau \qquad\Rightarrow\qquad \tau = \frac{33{,}5}{19} \approx {{tr|3}}\ \mathrm{ore} , $$

cioè circa un'ora e 46 minuti dopo le 14.10, alle 15.56, a circa {{xr|1}} km dalla colonia. Il calcolo è più veloce con il moto relativo: alle 14.40, quando i geologi partono, il rover è a 8 km dalla colonia e i geologi a 32, a 24 km di distanza. Si avvicinano a $16 + 3 = 19$ km/h, e coprono 24 km in circa un'ora e 16 minuti. La camminata dei geologi ha anticipato l'incontro di quattordici minuti rispetto all'arrivo del rover all'avamposto.

## Ore 17.40 {#ore-1740}

Il rover rientra alla colonia con i tre geologi a bordo. Il viaggio di ritorno, a 16 km/h per 28 km, è durato un'ora e 45 minuti. Il loro rover guasto resta all'avamposto, in attesa di una squadra di recupero.

## Commento della sala operativa {#commento}

Il bollettino chiude con un commento. Il diagramma spazio-tempo ha permesso di prevedere entrambi gli incontri con un errore di un minuto, perché tutti i moti erano davvero uniformi: il rover a velocità costante, il drone in volo livellato, i geologi a passo regolare. La previsione si sarebbe guastata se qualcuno avesse cambiato velocità senza comunicarlo; per questo, durante le operazioni di soccorso, ogni cambiamento di velocità va annunciato via radio, e la sala aggiorna la retta corrispondente. Il diagramma è servito anche dopo, per verificare a posteriori che nessuna decisione presa quel pomeriggio avesse ridotto il margine di ossigeno sotto il limite di sicurezza.

## Leggere il diagramma a posteriori {#diagramma}

Il diagramma spazio-tempo della sala operativa, appeso nella sala del consiglio dopo l'operazione, contiene tre linee e due incroci. La linea del rover sale con pendenza costante dalle 14.10 fino all'incontro con i geologi, poi scende verso la colonia. La linea del drone sale molto più ripida, si ferma in un tratto orizzontale dopo l'atterraggio accanto ai geologi e, più tardi, torna verso l'hangar. La linea dei geologi scende lentamente dall'avamposto e si interrompe all'incontro con il rover, dove si fonde con quella del rover che rientra.

Il diagramma permette anche di rispondere a domande che nessuno si era posto quel pomeriggio. Se i geologi fossero partiti verso la colonia mezz'ora prima, alle 14.10, l'incontro con il rover sarebbe avvenuto circa cinque minuti prima. Se fossero rimasti fermi, il rover sarebbe arrivato all'avamposto alle 16.10, e il drone li avrebbe raggiunti soltanto un minuto più tardi del previsto. La decisione di camminare ha fatto guadagnare poco tempo al drone e un quarto d'ora al rover. Il comandante della sala osserva che questo piccolo vantaggio è costato un rischio: tre persone in cammino nella penombra dell'eclissi, su una pista dove un passo falso sul ghiaccio vivo poteva fare un ferito.

## Domande di controllo {#controllo}

::: esercizio Se i geologi fossero rimasti fermi [base]
Se i geologi fossero rimasti all'avamposto, a che ora li avrebbe raggiunti il drone partito alle 14.30 a 60 km/h?
>>> soluzione
Il drone avrebbe percorso 32 km in $32/60 \approx 0{,}533$ h, cioè 32 minuti: sarebbe arrivato alle 15.02, appena un minuto più tardi.
:::

::: esercizio Un rover più veloce [medio]
Se il rover di soccorso fosse partito alle 14.10 a 20 km/h, quando e dove avrebbe incontrato i geologi in cammino?
>>> soluzione
Con $20\tau = 33{,}5 - 3\tau$ si ottiene $\tau = 33{,}5/23 \approx 1{,}457$ h, cioè circa alle 15.37, a circa 29,1 km dalla colonia.
:::
