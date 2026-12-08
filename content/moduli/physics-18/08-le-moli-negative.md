---
id: m08
titolo: Le moli negative
sottotitolo: Errore commesso nel relitto di una navetta da carico, dove un conto del gas rimasto in una bombola restituisce un numero negativo di moli, sull'uso della temperatura in gradi Celsius nell'equazione dei gas, sulla differenza fra pressione relativa e assoluta e sulle unità di misura
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: equazione del gas ideale; scale termometriche; leggi dei gas; mole e numero di Avogadro
fonti: Libro della galassia, capitolo «Gas ideali», paragrafi «Temperatura e principio zero» e «Teoria cinetica dei gas»
c-nw: 2.0e6*0.05/(8.314*Tc)
c-n: (2.0e6+pPa)*0.05/(8.314*T)
c-m: (2.0e6+pPa)*0.05/(8.314*T)*0.032
c-ch: 293.15/283.15
c-ab: 200+pPa/1000
c-hpa: pPa/100
c-b2: (2.0e6+pPa)*293.15/T/1e6
c-b3: (2.0e6+pPa)*293.15/T/1e6-0.1
c-pa: (2.0e6+pPa)/1e6
---
## La bombola nel relitto {#relitto}

Il Naufragium Cari è ciò che resta di una navetta da carico che, anni fa, mancò la pista d'atterraggio di {{colonia}} e si adagiò su un fianco a qualche chilometro dalla costa. Nessuno si fece male, e il carico fu recuperato in gran parte; nella stiva restano alcune bombole che nessuno ha mai svuotato. Defne Kaya vuole sapere se valga la pena recuperarle, e manda Oluwaseun Adeyemi a leggere i manometri.

La prima bombola contiene ossigeno. Ha un volume di 50 litri, e il manometro segna 2,0 MPa. L'aria della stiva, aperta sul pianeta, è a {{Tc|0}} °C. Oluwaseun fa il conto sul posto, con la calcolatrice della tuta:

$$n = \frac{pV}{RT} = \frac{2{,}0 \times 10^6 \times 0{,}050}{8{,}314 \times ({{Tc|0}})} \approx {{nw|0}}\ \text{moli}.$$

Un numero negativo di moli. Oluwaseun lo guarda per qualche secondo, poi capisce.

## Il primo errore: i gradi Celsius {#celsius}

Nell'equazione del gas ideale la temperatura è la [temperatura assoluta](unit:physics-18#s-6-3), misurata in kelvin a partire dallo zero assoluto. La scala Celsius ha lo zero nel punto di fusione del ghiaccio, una scelta comoda per la vita quotidiana e priva di significato per un gas. Usarla nell'equazione produce risultati assurdi: a 0 °C il conto darebbe infinite moli, e sotto lo zero un numero negativo.

L'errore è facile da riconoscere quando il risultato è negativo o infinito. È più insidioso a temperature ordinarie, quando il numero ottenuto sembra ragionevole. A 20 °C, usando 20 invece di 293, si ottiene un numero di moli quasi quindici volte più grande del vero, e nessun segno immediato avverte che qualcosa non va.

Lo stesso errore colpisce le leggi dei gas scritte come proporzioni. Se un pallone passa da 10 °C a 20 °C a pressione costante, il suo volume cresce molto meno del doppio. Il rapporto giusto fra le temperature assolute è $293{,}15/283{,}15 \approx {{ch|3}}$, un aumento di appena il 3,5 per cento. Raddoppiare la temperatura Celsius, partendo da un valore piccolo, cambia pochissimo l'agitazione delle molecole.

La regola che ne segue è semplice. Ogni volta che una temperatura compare in una formula moltiplicata o divisa, la si scrive in kelvin. Le differenze di temperatura, invece, sono le stesse nelle due scale, perché un kelvin e un grado Celsius hanno la stessa ampiezza: un riscaldamento di 10 °C è un riscaldamento di 10 K.

## Il secondo errore: la pressione relativa {#relativa}

Corretto il primo errore, Oluwaseun nota un'altra cosa. Il manometro della bombola è un manometro relativo, come quelli delle gomme dei rover: misura la differenza fra la pressione del gas e quella dell'ambiente intorno. Nell'equazione dei gas serve invece la pressione assoluta, misurata a partire dal vuoto.

Per la bombola dell'ossigeno la correzione è piccola: alla lettura di 2,0 MPa si aggiunge la pressione dell'aria del pianeta, {{hpa|0}} ettopascal, meno del due per mille. Con la temperatura giusta e la pressione assoluta, la bombola contiene circa {{n|1}} moli d'ossigeno, circa {{m|2}} chilogrammi: abbastanza per giustificare il recupero.

La correzione diventa importante per pressioni basse. Un manometro relativo che nei moduli segna 200 kPa indica una pressione assoluta di circa 300 kPa, perché l'aria dei moduli è a 100 kPa; lo stesso manometro, fuori, con la stessa lettura indica circa {{ab|0}} kPa. Chi porta uno strumento relativo da un ambiente all'altro deve sapere rispetto a che cosa misura.

## Il terzo errore: le unità {#unita}

Il terzo errore, il più comune nei compiti degli studenti, riguarda le unità. Con la costante $R = 8{,}314$ J/(mol·K), la pressione va in pascal e il volume in metri cubi. Un volume di 50 litri è $0{,}050$ m³; una pressione di 2,0 MPa è $2{,}0 \times 10^6$ Pa. Chi inserisce 50 al posto di 0,050 ottiene un numero di moli mille volte più grande; chi inserisce 2,0 al posto di $2{,}0 \times 10^6$, un numero un milione di volte più piccolo.

Un controllo rapido aiuta a scoprire questi errori. Una mole di gas, a 0 °C e 100 kPa, occupa circa 22,7 litri; a temperatura ambiente, circa 24. Un litro di gas a pressione ordinaria contiene quindi qualche centesimo di mole, e una bombola da 50 litri a venti volte la pressione atmosferica ne contiene qualche decina. Un risultato molto lontano da queste stime va ricontrollato.

## Riassunto {#riassunto}

Nell'equazione del gas ideale e nelle leggi dei gas scritte come proporzioni la temperatura va espressa in kelvin, a partire dallo zero assoluto; usare i gradi Celsius produce risultati negativi, infiniti o semplicemente sbagliati. Le differenze di temperatura sono invece uguali nelle due scale. La pressione dev'essere assoluta: un manometro relativo misura la differenza con l'ambiente, e alla sua lettura va aggiunta la pressione esterna. Con $R = 8{,}314$ J/(mol·K) la pressione va in pascal e il volume in metri cubi. Un confronto con il volume molare, circa 22,7 litri a 0 °C e 100 kPa, permette di riconoscere i risultati assurdi.

## Domande di controllo {#controllo}

::: esercizio Il pallone scaldato [base]
Uno studente scrive che un pallone gonfiato a 15 °C, portato a 30 °C a pressione costante, raddoppia il suo volume. Correggi l'errore.
>>> soluzione
Il volume è proporzionale alla temperatura assoluta: $V_2/V_1 = 303{,}15/288{,}15 \approx 1{,}05$. Il volume cresce del 5 per cento circa.
:::

::: esercizio La bombola nei moduli [base]
La stessa bombola, portata nei moduli a 20 °C, che lettura mostrerebbe sul manometro relativo?
>>> soluzione
La pressione assoluta cresce con la temperatura assoluta: ${{pa|4}} \times 293/{{T|0}} \approx {{b2|2}}$ MPa. Il manometro relativo, nei moduli, sottrae 0,1 MPa e segna circa {{b3|2}} MPa.
:::

::: esercizio Il controllo del volume molare [medio]
Un compagno calcola che 3 litri d'aria dei moduli, a 100 kPa e 20 °C, contengono 120 moli. Dimostra con il volume molare che il risultato è sbagliato e trova l'errore più probabile.
>>> soluzione
A 20 °C una mole occupa circa 24 litri, e 3 litri contengono circa 0,12 moli. Il risultato del compagno è mille volte più grande: ha inserito il volume in litri invece che in metri cubi.
:::
