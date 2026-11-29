---
id: m08
titolo: Il ritorno sbagliato
sottotitolo: Tre errori di vettori nel diario di un rover finito fuori pista, e le regole che la colonia ne ha ricavato
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: coordinate polari e angoli di rotta; somma e differenza di vettori; componenti cartesiane; modulo, direzione e verso; navigazione stimata
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafi «Riferimenti, assi e coordinate» e «Somma e differenza: comporre spostamenti, velocità e forze»; la vicenda del rover è di fantasia
c-ex: 20*sin(30*pi/180)
c-ey: 20*cos(30*pi/180)
c-sep: sqrt((ey-ex)^2+(ey-ex)^2)
c-mx: (sin(350*pi/180)+sin(10*pi/180))/2
c-my: (cos(350*pi/180)+cos(10*pi/180))/2
c-mr: sqrt(mx^2+my^2)
---
## Il relitto nella pianura {#relitto}

A metà strada fra la colonia e le colline orientali, un rover da esplorazione giace inclinato su un fianco, con le ruote affondate nella sabbia. È lì dal secondo anno della colonia. L'equipaggio, due tecnici, fu recuperato dopo una notte all'addiaccio, chiuso nella cabina pressurizzata; il rover no. Ogni nuovo autista delle carovane viene portato a vederlo, e Selin Aydın gli fa leggere le pagine del diario di bordo recuperate dalla memoria del computer. Tre errori, ciascuno banale, si erano sommati fino a portare il rover a undici chilometri dal punto in cui l'equipaggio credeva di trovarsi.

## Primo errore: due convenzioni per lo stesso angolo {#convenzioni}

La missione prevedeva di raggiungere un affioramento a 20 km dalla colonia, con una rotta di 30 gradi, verso nord-nord-est. Il navigatore la inserì nel pilota automatico come «30». Il software del pilota automatico, scritto da un'altra squadra, interpretava però gli angoli secondo la convenzione matematica: misurati dall'est, in senso antiorario. Per il software, 30 gradi indicava una direzione verso est-nord-est.

Le due direzioni sono simmetriche rispetto alla bisettrice fra nord ed est, e lo spostamento si scambia le componenti. Il navigatore si aspettava un punto di arrivo con componenti di circa {{ex|1}} km verso est e {{ey|1}} km verso nord; il rover andò invece verso un punto con {{ey|1}} km verso est e {{ex|1}} km verso nord. La distanza fra i due punti, calcolata con il teorema di Pitagora sulle differenze delle componenti, vale circa {{sep|1}} km. Un angolo di trenta gradi scritto senza la sua convenzione aveva prodotto un errore di posizione di oltre dieci chilometri.

L'errore restò invisibile per ore, perché il terreno era simile ovunque e il rover procedeva in linea retta, senza esitazioni. Lo rivelò soltanto il confronto con un punto noto: le colline che avrebbero dovuto apparire a sinistra apparivano di fronte.

## Secondo errore: la media di due angoli {#media}

Quando l'equipaggio si accorse di essere fuori rotta, decise di stimare la direzione della colonia con due bussole solari, strumenti che ricavano la direzione dalla posizione della stella. Una indicava una rotta di 350 gradi, l'altra di 10 gradi. Uno dei tecnici calcolò la media aritmetica, $(350 + 10)/2 = 180$, e il rover si diresse verso sud.

Le due bussole indicavano invece quasi la stessa direzione, il nord, con una differenza di soli venti gradi: una dieci gradi a ovest del nord, l'altra dieci gradi a est. La media aritmetica di due angoli funziona soltanto quando i due angoli stanno lontani dal punto in cui la scala riparte da zero. Vicino a 0 e 360 gradi, cioè al nord nella convenzione delle rotte, dà risultati assurdi. Il modo corretto di mediare due direzioni è mediare i loro versori: si sommano i vettori di modulo uno che puntano nelle due direzioni e si guarda la direzione della somma. Con le due rotte del diario, la media dei versori ha componenti di circa $({{mx|3}},\ {{my|3}})$: una direzione esattamente verso nord, come ci si aspetta. Il modulo della media, circa {{mr|3}}, poco meno di uno, dice anche che le due direzioni erano molto vicine; se fossero state opposte, il modulo sarebbe stato zero, e nessuna media avrebbe avuto senso.

## Terzo errore: sommare le lunghezze {#lunghezze}

Dopo un'ora verso sud l'equipaggio si accorse del nuovo errore e tornò verso nord. Nel diario uno dei due annotò: «Abbiamo fatto 8 km verso sud e poi 6 km verso est cercando la pista. Siamo a 14 km dal punto della seconda sosta.» La somma delle lunghezze dà la distanza percorsa, una grandezza scalare; la distanza dal punto della sosta è il modulo dello spostamento, e richiede la somma vettoriale. Con due tappe perpendicolari il modulo vale $\sqrt{8^2 + 6^2} = 10$ km. Sulla base del numero sbagliato l'equipaggio stimò che la batteria non sarebbe bastata per tornare al punto di sosta, dove c'era un deposito di ricarica, e scelse di procedere verso le colline. Il rover si insabbiò due chilometri più avanti.

## Che cosa hanno in comune {#comune}

I tre errori nascono dallo stesso difetto: trattare un'informazione vettoriale come se fosse un numero. Il primo dimentica che un angolo ha senso soltanto con la sua convenzione; il secondo applica a una direzione la media che si usa per i numeri su una retta; il terzo somma moduli dove andavano sommati vettori. Nessuno dei tre richiedeva calcoli difficili, e tutti e tre si sarebbero evitati scrivendo le componenti.

## Le regole della colonia {#regole}

Dopo l'incidente il consiglio della colonia adottò quattro regole, ancora appese nella rimessa dei rover.

1. Ogni angolo si scrive con la sua convenzione: «rotta 30°, dal nord in senso orario» oppure «angolo 30°, dall'est in senso antiorario».
2. Ogni programma che riceve angoli dichiara nella sua documentazione la convenzione che usa, e la verifica con un caso di prova prima di ogni missione.
3. Le direzioni si mediano come versori, mai come numeri.
4. Gli spostamenti si sommano con le componenti, e il diario di bordo riporta per ogni tappa le componenti verso est e verso nord accanto alla lunghezza e alla rotta.

La terza regola ha anche un'applicazione meteorologica. La stazione della colonia calcola la direzione media del vento sommando i versori delle direzioni misurate, e un modulo successivo mostra che cosa succede se si mediano direttamente i gradi.

## Domande di controllo {#controllo}

::: esercizio Rotta o angolo [base]
Un navigatore inserisce «rotta 120°» in un software che usa la convenzione matematica. Verso quale direzione va il rover, espressa come rotta?
>>> soluzione
Il software interpreta 120° dall'est in senso antiorario. Con la formula $\beta = 90^\circ - \theta$ la rotta vale $90 - 120 = -30^\circ$, cioè 330°: il rover va verso nord-nord-ovest invece che verso est-sud-est.
:::

::: esercizio La media di tre rotte [medio]
Tre letture di una bussola danno 340°, 355° e 15°. Calcola la direzione media con i versori. Che cosa darebbe la media aritmetica?
>>> soluzione
Le componenti est dei versori sono $\sin 340^\circ \approx -0{,}342$, $\sin 355^\circ \approx -0{,}087$ e $\sin 15^\circ \approx 0{,}259$, con somma $-0{,}170$; le componenti nord sono $0{,}940$, $0{,}996$ e $0{,}966$, con somma $2{,}902$. La rotta media vale $360^\circ - \arctan(0{,}170/2{,}902) \approx 356{,}6^\circ$. La media aritmetica darebbe $236{,}7^\circ$, verso sud-ovest.
:::
