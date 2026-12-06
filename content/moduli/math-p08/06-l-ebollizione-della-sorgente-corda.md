---
id: m06
titolo: L'ebollizione della sorgente Corda
sottotitolo: Stima della temperatura a cui bolle l'acqua di una sorgente calda e della sua sensibilità agli errori dei dati; la relazione di Clausius e Clapeyron, il condizionamento assoluto e relativo rispetto alla pressione e al calore di vaporizzazione, il problema rovesciato che amplifica gli errori, e il raffreddamento verso il bordo come una contrazione
tipo: stima
livello: applica
minuti: 40
luogo: raro:sorgente
concetti: condizionamento; residuo ed errore in avanti; contrazioni e stime dell'errore; orbite e punti fissi
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Orbite, punti fissi e costruzione a ragnatela» e «Condizionamento: quanto cambia la soluzione se cambia il dato»; le misure alla sorgente e il modello del raffreddamento sono di fantasia
---
## Una conca d'acqua calda {#sorgente}

La sorgente Corda è una pozza d'acqua calda larga 30 metri, al centro di una conca di depositi minerali, a qualche chilometro dalla colonia {{colonia}}. Al centro l'acqua arriva vicina all'ebollizione, e si raffredda andando verso il bordo, dove l'aria ha in media 19 gradi. Anelli di colore diversi segnano tappeti di microrganismi, ciascuno adatto a un intervallo di temperatura, e il centro resta azzurro: sulla Terra nessun organismo fotosintetico vive sopra i 73 gradi circa. Ludovina Cannavò, tecnica della stazione meteorologica, porta la classe di Benvenuta Lazzarotto con un barometro e un termometro di precisione. La domanda del giorno è a quale temperatura bolle l'acqua della sorgente, e con quale incertezza la si può prevedere.

## La temperatura di ebollizione {#ebollizione}

L'acqua bolle quando la pressione del suo vapore uguaglia quella dell'aria. Sulla Terra, a livello del mare, questo accade a 100 gradi; con un'aria meno densa accade prima. Benvenuta usa la relazione di Clausius e Clapeyron, che con un calore di vaporizzazione costante si scrive
$$\frac1T=\frac1{T_0}-\frac RL\ln\frac p{p_0},$$
dove $T$ è la temperatura assoluta di ebollizione alla pressione $p$, $T_0=373{,}15$ kelvin è quella alla pressione $p_0=1{,}013$ bar, $R=8{,}314$ joule per mole e per kelvin è la costante dei gas e $L\approx40{,}7$ chilojoule per mole è il calore di vaporizzazione dell'acqua vicino a 100 gradi.

Il barometro di Ludovina segna 0,736 bar. Il logaritmo del rapporto delle pressioni vale circa $-0{,}320$, il termine $R/L$ circa $2{,}04\cdot10^{-4}$ per kelvin, e la formula dà $T\approx364{,}3$ kelvin, cioè circa 91,1 gradi. Il termometro, immerso nel punto in cui l'acqua bolle, segna 91,0 gradi. Soravi, studente che viene dal {{villaggio}}, chiede se la differenza di un decimo di grado sia un errore della formula o delle misure. Benvenuta propone di stimare quanto ciascun dato possa spostare il risultato.

## Il peso della pressione {#pressione}

Derivando la relazione rispetto alla pressione si ottiene la sensibilità
$$\frac{dT}{dp}=\frac{RT^2}{Lp}\approx37\ \text{kelvin per bar}.$$
Il barometro ha un'incertezza di 0,01 bar, che sposta la temperatura prevista di circa 0,37 gradi. Questa sola incertezza basta a spiegare il decimo di grado di differenza.

Benvenuta propone anche la lettura relativa. Il rapporto fra la variazione relativa della temperatura assoluta e la variazione relativa della pressione vale
$$\frac{dT/T}{dp/p}=\frac{RT}L\approx0{,}074.$$
Un errore dell'1 per cento sulla pressione produce un errore di meno di un decimo per cento sulla temperatura assoluta. In senso relativo il problema è molto ben condizionato: la temperatura di ebollizione cambia poco anche quando la pressione cambia parecchio. Soravi osserva che lo stesso numero, letto in gradi, sembra meno piccolo, perché 0,07 per cento di 364 kelvin vale circa un quarto di grado. Benvenuta conferma: per giudicare il condizionamento bisogna dire in quali unità e rispetto a quale scala si misurano gli errori.

## Il peso del calore di vaporizzazione {#calore}

Il calore di vaporizzazione dell'acqua dipende un poco dalla temperatura: vale circa 40,7 chilojoule per mole a 100 gradi e cresce leggermente scendendo verso 90. Usare il valore di 100 gradi è un'approssimazione del modello. Benvenuta stima l'effetto di un errore dell'1 per cento su $L$, cioè circa 0,4 chilojoule per mole. Derivando la relazione rispetto a $L$ si ottiene una variazione della temperatura di ebollizione di circa 0,09 gradi.

La classe confronta i contributi. L'incertezza del barometro pesa circa 0,4 gradi, quella del calore di vaporizzazione circa 0,1, l'incertezza del termometro circa 0,05. Per migliorare la previsione conviene un barometro migliore; affinare il valore di $L$ serve solo dopo.

## Il problema rovesciato {#inverso}

Ludovina propone di usare la sorgente come barometro: misurando la temperatura di ebollizione si potrebbe ricavare la pressione dell'aria. Risolvendo la relazione per $p$ si ottiene
$$p=p_0\exp\!\Big(-\frac LR\Big(\frac1T-\frac1{T_0}\Big)\Big).$$
Il condizionamento relativo del problema rovesciato è l'inverso di quello diretto, $L/(RT)\approx13{,}4$: un errore relativo sulla temperatura viene moltiplicato per più di tredici. Un errore di un decimo di grado sul termometro produce un errore di circa 0,0027 bar sulla pressione, quasi un terzo dell'incertezza del barometro di Ludovina.

Benvenuta riassume: lo stesso legame fra due grandezze è ben condizionato in un verso e amplifica gli errori nell'altro. Quando una grandezza varia poco al variare di un'altra, prevedere la prima dalla seconda è facile, ricostruire la seconda dalla prima è difficile. Il termometro della sorgente funziona da barometro soltanto se è molto preciso.

## Dal centro al bordo {#raffreddamento}

Soravi chiede quanto impieghi l'acqua a raffreddarsi sotto i 73 gradi, il limite oltre il quale sulla Terra non crescono organismi fotosintetici. Benvenuta propone un modello a passi di un minuto: una porzione d'acqua che scorre dal centro verso il bordo perde ogni minuto un decimo del suo eccesso di temperatura rispetto all'aria,
$$T_{n+1}=19+0{,}9\,(T_n-19).$$
È una contrazione con fattore 0,9 e punto fisso 19 gradi. Partendo da 91 gradi l'eccesso vale 72 gradi e diventa $72\cdot0{,}9^n$ dopo $n$ minuti. Per scendere a 73 gradi l'eccesso deve ridursi a 54, cioè a tre quarti: $0{,}9^n=0{,}75$ dà $n\approx2{,}7$ minuti. Se l'acqua scorre di qualche metro al minuto, il primo anello colorato dovrebbe comparire a qualche metro dal centro, come si osserva.

Benvenuta avverte che il fattore 0,9 è una stima grossolana: dipende dal vento, dalla profondità dell'acqua e dalla velocità con cui scorre. Con un fattore di 0,85 il tempo scende a circa 1,8 minuti, con 0,95 sale a circa 5,6. In questo caso la sensibilità del risultato al parametro è forte, e l'incertezza del modello supera di molto quella delle misure.

## Che cosa resta {#bilancio}

La stima mostra come si valuta l'affidabilità di un numero calcolato. Si individua il modello, si derivano le sensibilità rispetto a ciascun dato, si confrontano i contributi all'incertezza e si decide quale misura migliorare. Lo stesso legame può essere ben condizionato in un verso e mal condizionato nell'altro, e un modello semplice con un parametro incerto può pesare più di tutti gli strumenti.

## Domande di controllo {#controllo}

::: esercizio Un barometro più preciso [base]
Se il barometro ha un'incertezza di 0,002 bar, di quanto può spostarsi la temperatura di ebollizione prevista?
>>> soluzione
Con una sensibilità di circa 37 kelvin per bar, $37\cdot0{,}002\approx0{,}07$ gradi.
:::

::: esercizio Il raffreddamento fino a 50 gradi [base]
Con il modello $T_{n+1}=19+0{,}9(T_n-19)$, dopo quanti minuti l'acqua partita da 91 gradi scende sotto i 50?
>>> soluzione
L'eccesso deve passare da 72 a 31 gradi: $0{,}9^n<31/72\approx0{,}43$. Poiché $0{,}9^8\approx0{,}43$, servono circa 8 minuti.
:::

::: esercizio Un termometro come barometro [medio]
Con un condizionamento relativo di 13,4, quale precisione deve avere il termometro perché la pressione ricavata abbia un errore di al massimo 0,001 bar?
>>> soluzione
L'errore relativo ammesso sulla pressione è $0{,}001/0{,}736\approx1{,}36\cdot10^{-3}$. Sulla temperatura assoluta serve un errore relativo di $1{,}36\cdot10^{-3}/13{,}4\approx1{,}0\cdot10^{-4}$, cioè circa $0{,}037$ kelvin.
:::
