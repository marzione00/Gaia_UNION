---
id: m17
titolo: La camera stagna che perde
sottotitolo: La relazione di Hamid Rostami sulla vecchia camera stagna della miniera abbandonata di {{pianeta}}, con le misure di pressione e temperatura di due ore, il calcolo delle moli d'aria entrate e la decisione sul suo riuso come deposito
tipo: relazione
livello: applica
minuti: 45
luogo: sito:miniera-abbandonata
concetti: equazione di stato dei gas ideali; legge di Charles e temperatura assoluta; pressioni parziali e frazioni molari; ordini di grandezza
fonti: American Society for Nondestructive Testing, Nondestructive Testing Handbook, 3ª edizione, volume 1, Leak Testing, 1998, capitoli sul metodo del decadimento e dell'aumento di pressione; ISO 20485:2017, Non-destructive testing. Leak testing. Tracer gas method; Libro della galassia, capitolo «Gas e stato aeriforme», sezioni «L'equazione di stato dei gas ideali» e «Le miscele di gas»
c-pco2: pBar*co2
---
## Scopo {#scopo}

Il consiglio di {{colonia}} vuole riusare la vecchia camera stagna all'ingresso della miniera abbandonata come deposito pressurizzato per attrezzi e campioni. La camera, chiusa da anni, ha un volume interno di 6,0 metri cubi. Il registro delle camere stagne la segnala come difettosa: nell'ultimo anno d'uso la pressione interna saliva lentamente anche a porte chiuse. Questa relazione misura la velocità della perdita e valuta se la camera possa essere usata così com'è.

## Apparato {#apparato}

Un manometro assoluto digitale con risoluzione di un decimo di millibar, collegato alla camera attraverso un passante della parete; un termometro a resistenza appeso al centro della camera, con risoluzione di un decimo di grado; una bombola d'aria della colonia per riempire la camera; un registratore che annota le due letture ogni trenta minuti.

## Procedura {#procedura}

La camera è stata svuotata dell'aria esterna e riempita con aria della colonia fino a 1,000 bar, a 19,0 gradi. Le porte sono state chiuse e le valvole sigillate. Fuori, l'aria del pianeta preme con circa {{pBar|1}} bar: ogni fessura lascia quindi entrare gas dall'esterno, e la pressione interna sale. Il numero di moli nella camera si ricava a ogni lettura con l'equazione di stato, $n = PV/RT$, usando la temperatura misurata in quel momento.

## Dati {#dati}

| Tempo (min) | Temperatura (°C) | Pressione (bar) | Moli nella camera |
|---|---|---|---|
| 0 | 19,0 | 1,0000 | 247,0 |
| 30 | 19,6 | 1,0126 | 249,6 |
| 60 | 20,1 | 1,0249 | 252,2 |
| 90 | 19,7 | 1,0340 | 254,8 |
| 120 | 19,2 | 1,0428 | 257,4 |

La temperatura è variata di circa un grado: una lampada da lavoro, accesa nella galleria durante la prima ora, ha scaldato un poco le pareti.

## Analisi {#analisi}

Il numero di moli cresce in modo regolare: in due ore sono entrate circa 10,4 moli di gas, cioè 5,2 moli all'ora, e ogni mezz'ora ne sono entrate circa 2,6. La perdita è quindi costante, come ci si aspetta da una fessura attraverso cui passa il gas spinto da una differenza di pressione di circa quindici bar, che in due ore è cambiata di pochissimo.

Le sole pressioni, lette senza la temperatura, darebbero un risultato diverso. Nella prima ora la pressione sale di 24,9 millibar, che a temperatura costante corrisponderebbero a 6,2 moli; fra il sessantesimo e il novantesimo minuto sale di soli 9,1 millibar, che corrisponderebbero a una perdita di 4,5 moli all'ora. La differenza nasce dalla temperatura: a volume costante la pressione di un gas cresce in proporzione alla temperatura assoluta, e un grado su 292 kelvin vale circa 3,4 millibar a un bar. Nella prima ora il riscaldamento ha aggiunto alla pressione circa quattro millibar estranei alla perdita; nella mezz'ora successiva il raffreddamento ne ha tolti circa uno e mezzo. Solo il calcolo delle moli separa i due effetti.

## Conseguenze per il riuso {#conseguenze}

A questa velocità la pressione interna sale di circa ventuno millibar all'ora, mezzo bar al giorno. Il gas che entra, però, è aria del pianeta, con il 2,9 per cento di anidride carbonica: ogni ora ne entrano circa 0,15 moli. In un volume di sei metri cubi a un bar, la frazione di anidride carbonica raggiungerebbe il limite di mezzo centesimo, circa 1,2 moli, in circa otto ore. Una persona che lavorasse nel deposito per un turno intero respirerebbe quindi un'aria vicina al limite di sicurezza, anche senza accorgersene. L'ossigeno, invece, cambia poco. L'aria esterna, fatta quasi tutta di azoto e anidride carbonica, ne porta pochissimo: le moli d'ossigeno della camera e la loro pressione parziale restano quasi le stesse, e diminuisce soltanto la loro frazione.

## Fonti di errore {#errori}

Il manometro ha una risoluzione di un decimo di millibar, molto più fine delle variazioni misurate. La temperatura è stata misurata in un solo punto, mentre le pareti possono essere più calde o più fredde dell'aria al centro: un errore di mezzo grado nella temperatura media sposterebbe il numero di moli di circa lo 0,2 per cento, circa mezza mole, che su due ore pesa per circa il cinque per cento della perdita calcolata. Per ridurre questa incertezza, la prova andrebbe ripetuta su un tempo più lungo, per esempio dodici ore, senza lampade accese nella galleria.

## Conclusioni {#conclusioni}

La camera perde circa cinque moli di gas all'ora, l'equivalente di un foro dell'ordine di un decimo di millimetro. Per il riuso come deposito senza persone all'interno la perdita è accettabile, purché una valvola di sfiato riporti la pressione a un bar ogni giorno. Per il lavoro al suo interno occorre prima trovare e chiudere la fessura: la squadra la cercherà riempiendo la camera di elio a pressione leggermente superiore a quella esterna e passando un rilevatore di elio lungo le guarnizioni delle porte.

## Domande {#esercizi}

::: esercizio La correzione di temperatura [medio]
Fra il novantesimo e il centoventesimo minuto la temperatura scende di mezzo grado. Di quanti millibar la pressione sarebbe scesa per il solo raffreddamento, a 1,034 bar e circa 293 kelvin?
>>> soluzione
$\Delta P = P\,\Delta T/T = 1{,}034 \times 0{,}5/293 \approx 0{,}0018$ bar, circa 1,8 millibar.
:::

::: esercizio Un giorno di deposito [medio]
Se nessuno sfiata la camera, quante moli di gas esterno entrano in 24 ore, e quale pressione raggiunge la camera a 19 gradi?
>>> soluzione
Entrano $5{,}2 \times 24 \approx 125$ moli; la camera contiene circa 372 moli, e $P = nRT/V \approx 372 \times 8{,}314 \times 292/6{,}0 \approx 1{,}5\cdot10^5$ pascal, circa 1,5 bar.
:::
