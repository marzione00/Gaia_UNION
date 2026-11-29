---
id: m04
titolo: Misurare il giorno con un'ombra
sottotitolo: Progetto di una misura della durata del giorno al centomillesimo, dal bilancio delle incertezze alla scelta del metodo
tipo: progetto
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: tempo e frequenza; errori casuali ed errori sistematici; propagazione delle incertezze; incertezza relativa; risoluzione, sensibilità e taratura
fonti: JCGM 100:2008, Guide to the expression of uncertainty in measurement (GUM); Libro della galassia, capitolo «Misure, unità e incertezza»; U.S. Naval Observatory e HM Nautical Almanac Office, Explanatory supplement to the Astronomical Almanac, capitoli sul tempo solare e sul tempo siderale
c-psid: 1/(1/dayH+1/(year*24))
c-dd: (dayH-psid)*60
c-ang: 2*Rstar*696000/(a*1.496e8)*57.2958
c-sw: ang/360*dayH*3600
c-ut1: 30
c-n1: 1
c-n20: 20
c-up1: sqrt(2)*ut1/n1
c-up20: sqrt(2)*ut1/n20
c-rel20: up20/(dayH*3600)
c-ut2: 2
c-up2: sqrt(2)*ut2/n20
c-rel2: up2/(dayH*3600)
---
## La domanda {#domanda}

Il calendario di {{colonia}} si basa su una durata del giorno di {{dayH|2}} ore, ricavata dalle prime osservazioni del pianeta. Per sincronizzare i turni di lavoro bastava. Ora l'osservatorio vuole confrontare la rotazione del pianeta con quella prevista dai modelli della sua struttura interna, e serve una precisione molto maggiore: la durata del giorno con un'incertezza relativa di un centomillesimo, cioè di circa un secondo. Il gruppo dell'osservatorio prepara il progetto della misura. Il modulo ne segue le fasi: definire che cosa si misura, scegliere il metodo, costruire il bilancio delle incertezze, decidere quante osservazioni servono.

## Prima fase: quale giorno {#quale}

La parola «giorno» indica due grandezze diverse. Il giorno solare è l'intervallo fra due passaggi successivi della stella al meridiano, cioè fra due mezzogiorni; è il giorno dei turni di lavoro e delle ombre. Il giorno siderale è il tempo impiegato dal pianeta per compiere un giro completo rispetto alle stelle lontane, ed è la grandezza che interessa ai modelli della rotazione.

I due giorni differiscono perché, mentre il pianeta ruota, si sposta anche lungo l'orbita. Dopo un giro completo rispetto alle stelle, il pianeta deve ruotare ancora un poco perché la sua stella torni al meridiano. Per un pianeta che ruota nello stesso verso in cui orbita, le frequenze si sottraggono:

$$\frac{1}{P_\text{sid}} = \frac{1}{P_\text{sol}} + \frac{1}{P_\text{anno}} .$$

Con un giorno solare di {{dayH|2}} ore e un anno di {{year|1}} giorni terrestri, il giorno siderale dura circa {{psid|3}} ore, circa {{dd|0}} minuti meno del giorno solare. Il progetto deve quindi decidere quale dei due misurare; la scelta cade sul giorno siderale, che si ottiene osservando una stella lontana invece della stella del pianeta.

## Seconda fase: il metodo {#metodo}

Il gruppo confronta due metodi. Il primo è il più antico: uno gnomone, un'asta verticale piantata nel suolo, la cui ombra segna il mezzogiorno quando è più corta. Il secondo è un piccolo telescopio fisso, puntato verso sud, che registra l'istante in cui una stella lontana attraversa il filo centrale del suo campo.

Lo gnomone ha un difetto di principio. La stella del pianeta, una nana rossa vicina, ha un diametro apparente di circa {{ang|2}} gradi, più grande di quello del Sole visto dalla Terra. L'ombra dell'asta ha quindi un bordo sfumato, la penombra, e il suo passaggio su un segno del terreno dura circa {{sw|0}} secondi. Anche con un buon metodo di lettura, l'istante del mezzogiorno resta incerto di qualche decina di secondi; il gruppo stima 30 secondi. Una stella lontana, invece, appare come un punto, e il suo passaggio sul filo del telescopio si cronometra con un'incertezza di un paio di secondi a occhio e molto meno con un sensore elettronico.

## Terza fase: il bilancio delle incertezze {#bilancio}

La durata del giorno è la differenza fra due istanti di passaggio. Se ciascun istante ha un'incertezza $u_t$ e le due misure sono indipendenti, la differenza ha un'incertezza $\sqrt{2}\,u_t$, perché le incertezze si combinano in quadratura. Con lo gnomone e un solo giorno l'incertezza della durata è di circa {{up1|0}} secondi: un'incertezza relativa di circa cinque decimillesimi, cinquanta volte peggiore dell'obiettivo.

Il rimedio è misurare un intervallo lungo. Se si cronometrano due passaggi separati da $N$ giorni, la differenza dei due istanti ha ancora un'incertezza di $\sqrt{2}\,u_t$, ma va divisa per $N$ per ottenere la durata di un giorno:

$$u(P) = \frac{\sqrt{2}\,u_t}{N} .$$

Con lo gnomone e venti giorni l'incertezza scende a circa {{up20|1}} secondi, un'incertezza relativa di circa ${{rel20}}$. Con il telescopio, con $u_t = 2$ secondi e lo stesso intervallo, scende a circa {{up2|2}} secondi, un'incertezza relativa di circa ${{rel2}}$, molto meglio dell'obiettivo.

Il bilancio ha anche voci sistematiche. L'orologio che segna gli istanti deve essere confrontato con l'orologio atomico della colonia: un orologio che anticipa del millesimo darebbe un giorno più lungo del millesimo, e nessuna ripetizione lo scoprirebbe. Il telescopio deve restare fermo per tutti i venti giorni, perché un suo spostamento cambierebbe l'istante del passaggio. Infine, durante l'intervallo, nessun errore di conteggio dei giorni: un giorno perso o contato due volte sposterebbe il risultato di un ventesimo.

## Quarta fase: verifiche e scelta finale {#verifiche}

Un buon progetto prevede anche come si verificherà il risultato. Il gruppo decide di osservare tre stelle diverse invece di una: le tre misure devono dare lo stesso giorno siderale entro le incertezze, e una differenza indicherebbe un errore nel puntamento o nell'identificazione delle stelle. Decide inoltre di ricavare, dagli stessi dati, anche il giorno solare con lo gnomone: la relazione fra le due durate, scritta nella prima fase, diventa un controllo indipendente della durata dell'anno.

Rimane un effetto che la formula semplice trascura. Se l'orbita è un po' ellittica o l'asse è inclinato, il giorno solare cambia leggermente nel corso dell'anno, e lo gnomone mostra un mezzogiorno che anticipa e ritarda rispetto a un orologio uniforme. Sulla Terra questa differenza, detta equazione del tempo, arriva a circa un quarto d'ora. L'asse di {{pianeta}} è inclinato di pochi gradi e l'orbita è quasi circolare, quindi l'effetto è piccolo, ma per un giorno solare misurato al secondo andrebbe calcolato. Il giorno siderale, misurato con le stelle lontane, resta immune da questo effetto.

Il progetto approvato prevede quindi il telescopio fisso, tre stelle, venti giorni di osservazioni e un confronto quotidiano dell'orologio con il riferimento atomico. L'incertezza prevista è di circa un decimo di secondo, dieci volte meglio dell'obiettivo: un margine che il gruppo considera prudente, perché i bilanci delle incertezze fatti prima della misura tendono a dimenticare qualcosa.

## Domande di controllo {#controllo}

::: esercizio Quanti giorni con lo gnomone [medio]
Con lo gnomone, $u_t = 30$ s, quanti giorni di intervallo servirebbero per raggiungere un'incertezza di un secondo sulla durata del giorno?
>>> soluzione
Si richiede $\sqrt{2} \times 30/N \leq 1$, cioè $N \geq 42{,}4$: servono almeno 43 giorni, circa un terzo dell'anno del pianeta.
:::

::: esercizio Il giorno siderale [base]
Spiega perché il giorno siderale di un pianeta che ruota nello stesso verso dell'orbita è più breve del giorno solare.
>>> soluzione
Durante un giro completo rispetto alle stelle il pianeta avanza lungo l'orbita, e la direzione della sua stella cambia. Per riportare la stella al meridiano il pianeta deve ruotare ancora un poco, quindi il giorno solare dura più di un giro rispetto alle stelle.
:::

::: esercizio L'orologio che anticipa [avanzato]
L'orologio usato per cronometrare i passaggi va più veloce di 5 parti per milione. Quale errore produce sulla durata del giorno? Perché non compare nel termine $\sqrt{2}\,u_t/N$?
>>> soluzione
Ogni intervallo misurato risulta più lungo di 5 parti per milione, cioè di circa 0,45 s su un giorno di {{dayH|2}} ore. È un errore sistematico: agisce allo stesso modo su tutte le misure e la divisione per $N$ lo lascia invariato in termini relativi. Si scopre e si corregge soltanto confrontando l'orologio con il riferimento atomico.
:::
