---
id: m17
titolo: Relazione sulla misura di un potenziale standard
sottotitolo: Come si determina un potenziale e come si riporta
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:spedizione
concetti: potenziale standard di riduzione; forza elettromotrice; equazione di Nernst; elettrodo standard a idrogeno; sovratensione
fonti: A. J. Bard, R. Parsons, J. Jordan, Standard Potentials in Aqueous Solution, Marcel Dekker, 1985; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2ª edizione, Wiley, 2001, capitoli 1 e 2; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitolo 22; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6C; Libro della galassia, capitolo «Ossidazione, riduzione ed elettrochimica», sezione «I potenziali standard di riduzione»
---

## Scopo {#scopo}

Si determina il potenziale standard della coppia formata dal minerale di manganese locale e dallo ione manganese bivalente, perché il minerale della miniera di {{colonia}} contiene una fase di ossido misto che le tabelle non riportano.

Il valore serve al reparto di Beatrix Keller per decidere se il manganese si possa separare per via elettrolitica insieme allo zinco o se richieda un circuito proprio.

La relazione è quella depositata nel quaderno degli elettrodi, e Tove Lindqvist la usa in classe come esempio di determinazione svolta su un sistema non tabulato.

## Metodo {#metodo}

Si costruisce una cella con l'elettrodo in studio e un elettrodo di riferimento ad argento e cloruro d'argento in cloruro di potassio saturo, di potenziale noto pari a più 0,197 volt rispetto all'elettrodo standard a idrogeno a 25 gradi.

L'elettrodo in studio è un disco del minerale compattato e sinterizzato, con un contatto di platino, montato in resina con un'area esposta di 0,50 centimetri quadrati.

Le misure si fanno a cinque concentrazioni di ione manganese bivalente, fra 0,0010 e 0,50 molari, in solfato di sodio 0,50 molari come elettrolita di supporto, a pH 2,0 e a 25,0 gradi, sotto flusso di azoto.

La tensione si legge con un voltmetro a impedenza superiore a 100 gigaohm, dopo trenta minuti di stabilizzazione.

## Dati {#dati}

| $[\mathrm{Mn^{2+}}]$ (M) | $\log[\mathrm{Mn^{2+}}]$ | Tensione misurata (V) | $E$ vs SHE (V) |
|---|---|---|---|
| 0,0010 | −3,00 | 1,018 | 1,215 |
| 0,0050 | −2,30 | 0,997 | 1,194 |
| 0,0200 | −1,70 | 0,980 | 1,177 |
| 0,100 | −1,00 | 0,959 | 1,156 |
| 0,500 | −0,30 | 0,938 | 1,135 |

La colonna rispetto all'elettrodo standard a idrogeno si ottiene sommando 0,197 volt alla tensione misurata, perché l'elettrodo in studio risultava positivo rispetto al riferimento.

Ogni valore è la media di tre misure su tre dischi diversi, con uno scarto tipo di 0,004 volt.

## Elaborazione {#elaborazione}

La semireazione attesa, per un ossido di manganese quadrivalente, è

$$\mathrm{MnO_2(s)} + 4\,\mathrm{H^+} + 2\,\mathrm{e^-} \rightleftharpoons \mathrm{Mn^{2+}} + 2\,\mathrm{H_2O} ,$$

con due elettroni scambiati, quindi l'equazione di Nernst prevede

$$E = E^\circ - \frac{0{,}0592}{2}\log\frac{[\mathrm{Mn^{2+}}]}{[\mathrm{H^+}]^4} .$$

A pH costante il termine degli ioni idrogeno è una costante, e la dipendenza dalla concentrazione di manganese ha pendenza meno 0,0296 volt per decade.

La regressione dei dati dà una pendenza di meno 0,0296 volt per decade, con un coefficiente di determinazione di 0,9999. L'accordo con il valore teorico è esatto entro la terza cifra, e conferma che la semireazione coinvolge due elettroni e che il sistema è all'equilibrio.

L'intercetta, estrapolata a $\log[\mathrm{Mn^{2+}}] = 0$, vale 1,126 volt. Correggendo per il termine del pH, che a pH 2,0 vale $(0{,}0592/2) \times 4 \times 2{,}0 = 0{,}237$ volt, si ottiene

$$E^\circ = 1{,}126 + 0{,}237 = 1{,}363 \ \text{V} .$$

## Confronto {#confronto}

Il valore tabulato per il biossido di manganese puro, in forma di pirolusite, vale più 1,224 volt.

Il valore misurato, 1,363 volt, è maggiore di 0,139 volt, e lo scarto richiede una spiegazione perché supera più di trenta volte l'incertezza sperimentale.

La relazione considera tre ipotesi.

La prima è la composizione. Il minerale locale è un ossido misto, con il dieci per cento di ferro e il quattro di alluminio in sostituzione, e un ossido misto ha un'attività diversa da quella dell'ossido puro. Un'attività minore di uno sposta il potenziale verso valori meno positivi, cioè nel verso opposto a quello osservato.

La seconda è la forma cristallina. Il biossido di manganese esiste in almeno sei forme, con potenziali che differiscono fino a 0,2 volt: la pirolusite tabulata è la forma beta, e il minerale locale, secondo la diffrattometria, è prevalentemente nella forma gamma.

La terza è la non idealità dell'elettrolita, che a forza ionica 1,5 molari è notevole, e che la relazione stima in 0,02 volt.

La seconda ipotesi è la più plausibile, e la verifica proposta consiste nel ripetere la misura su un campione sintetico della forma gamma, pura, che il laboratorio può preparare in due settimane.

## La conclusione operativa {#operativa}

Qualunque sia la causa dello scarto, il valore misurato è quello che il reparto deve usare, perché descrive il minerale che l'impianto tratta.

Un potenziale di più 1,363 volt colloca la coppia sopra l'ossigeno, che sta a più 1,23: il biossido di manganese del minerale locale è un ossidante più forte dell'ossigeno, e sulla carta potrebbe sciogliersi in acido ossidando l'acqua e liberando ossigeno.

In pratica quella reazione è così lenta che l'ossido resta tale, e la conseguenza per l'impianto è che il manganese non si può lisciviare in acido senza un riducente. La lisciviazione richiede l'aggiunta di solfato ferroso, che riduce il manganese a bivalente, e la procedura è stata modificata di conseguenza.

Beatrix annota nel quaderno che il potenziale da solo avrebbe ingannato: chi si fosse fermato alla termodinamica avrebbe progettato una lisciviazione senza riducente, e avrebbe scoperto il problema dopo il primo lotto.

## Domande {#esercizi}

::: esercizio La pendenza come verifica [medio]
Perché la pendenza di meno 0,0296 volt per decade conferma il meccanismo?
>>> soluzione
Perché corrisponde a $0{,}0592/n$ con $n = 2$, cioè al numero di elettroni della semireazione ipotizzata. Una pendenza diversa indicherebbe un numero di elettroni diverso o un sistema fuori equilibrio.
:::

::: esercizio La correzione del pH [avanzato]
Perché l'intercetta va corretta per il termine del pH, e di quanto a pH 2,0?
>>> soluzione
Perché la semireazione coinvolge quattro ioni idrogeno, che compaiono nel quoziente. La correzione vale $(0{,}0592/2) \times 4 \times \mathrm{pH} = 0{,}237$ volt a pH 2,0.
:::

::: esercizio Le tre ipotesi [avanzato]
Quali tre cause la relazione considera per uno scarto di 0,139 volt dal valore tabulato, e quale verifica le distingue?
>>> soluzione
La composizione dell'ossido misto, che agisce nel verso opposto, la forma cristallina e la non idealità dell'elettrolita. La verifica proposta è la misura su un campione sintetico puro della forma cristallina osservata, che isola il contributo della forma.
:::

::: esercizio La conseguenza operativa [medio]
Che cosa implica un potenziale di più 1,363 volt per la lisciviazione del minerale?
>>> soluzione
Che l'ossido è un ossidante più forte dell'ossigeno: la termodinamica gli permetterebbe di sciogliersi ossidando l'acqua, e la lentezza della reazione lo impedisce. La lisciviazione richiede un riducente, per esempio solfato ferroso, che porti il manganese allo stato bivalente solubile.
:::
