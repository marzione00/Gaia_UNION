---
id: m08
titolo: Il volano che scoppiò
sottotitolo: Il registro di bordo di un relitto racconta come un tecnico raddoppiò i giri di un volano per raddoppiarne l'energia, e come due errori di conto, uno sulle unità e uno sulla proporzionalità, finirono con il volano in pezzi
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: energia cinetica di rotazione; volani e accumulo di energia; momento d'inerzia; momenti d'inerzia notevoli; posizione e velocità angolare; relazione fra grandezze angolari e lineari
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafo «Energia di rotazione e rotolamento»; S. Timoshenko, J. N. Goodier, Theory of Elasticity (McGraw-Hill, 1970), sul disco rotante; il registro del relitto è di fantasia
---
## La cassa sfondata {#cassa}

Il relitto sulla spiaggia a ovest di {{colonia}} è lo scafo di una nave da carico che si arenò negli anni della fondazione. Henrik Aalto e Ravi Menon lo visitano per recuperare cuscinetti e cavi, e nella sala macchine trovano una cassa d'acciaio sfondata dall'interno: conteneva il volano del sistema di emergenza, un disco d'acciaio che, girando, accumulava energia da restituire ai motori in caso di guasto. Frammenti del disco sono conficcati nella parete opposta. Nel registro di bordo, in una pagina datata pochi giorni prima dell'incaglio, un tecnico ha annotato i conti con cui aveva deciso di modificarlo.

## Il conto del registro {#conto}

Il tecnico scrive che il volano è un disco pieno di 50 kg e 30 cm di raggio, con momento d'inerzia $\tfrac12 M R^2 = 2{,}25$ kg·m², e che gira a 6000 giri al minuto. Calcola l'energia così:

$$ K = \tfrac12 \times 2{,}25 \times 6000^2 = 4{,}05 \times 10^7\ \text{J} . $$

Poi annota che quaranta megajoule sono pochi per le nuove pompe, che ne chiedono il doppio, e conclude: per raddoppiare l'energia basta raddoppiare i giri. Il regolatore viene tarato a 12 000 giri al minuto. Tre giorni dopo il registro riporta lo scoppio del volano durante la prova.

## Il primo errore {#unita}

Ravi trova subito il primo errore: il tecnico ha messo nella formula i giri al minuto al posto della velocità angolare in radianti al secondo. Un giro vale $2\pi$ radianti e un minuto sessanta secondi, quindi 6000 giri al minuto corrispondono a $6000 \times 2\pi/60 \approx 628$ rad/s. L'energia vera era

$$ K = \tfrac12 \times 2{,}25 \times 628^2 \approx 4{,}4 \times 10^5\ \text{J} , $$

circa novanta volte meno di quanto scritto nel registro. Il fattore di errore è $(60/2\pi)^2$, circa 91. Il volano conteneva meno di mezzo megajoule, e le pompe non avrebbero mai potuto contare su quaranta. L'errore sulle unità, da solo, era innocuo per il volano; ha però spinto il tecnico a cercare un aumento enorme dell'energia.

## Il secondo errore {#proporzione}

Il secondo errore è più insidioso. L'energia di rotazione è proporzionale al quadrato della velocità angolare: raddoppiando i giri, l'energia quadruplica. A 12 000 giri al minuto il volano conteneva circa 1,8 MJ, quattro volte l'energia di partenza. Il tecnico voleva il doppio dell'energia e ha ottenuto il quadruplo, e con il quadruplo dell'energia è cresciuto nella stessa proporzione lo sforzo meccanico nel disco.

## Perché il disco cede {#sforzo}

Ogni pezzo del disco, per girare in cerchio, ha bisogno di una forza centripeta, che il resto del disco gli fornisce tirandolo verso l'asse. Il materiale è quindi teso, e la tensione cresce con il quadrato della velocità del bordo. Per un anello sottile la tensione interna vale circa $\rho v^2$, dove $\rho$ è la densità e $v$ la velocità del bordo; per un disco pieno la tensione massima, al centro, vale circa quattro decimi di quel valore, secondo la teoria dell'elasticità.

A 6000 giri al minuto il bordo del volano viaggiava a circa 188 m/s, e la tensione massima nel disco era di circa 115 milioni di pascal, sopportabile per un acciaio da costruzione, che comincia a deformarsi in modo permanente intorno ai 250 milioni di pascal. A 12 000 giri al minuto il bordo viaggiava a 377 m/s, e la tensione massima saliva a circa 460 milioni di pascal, ben oltre il limite. Il disco si è deformato, si è incrinato e si è spaccato in frammenti partiti lungo la tangente alla loro traiettoria circolare, con un'energia totale di quasi due megajoule.

## La correzione {#correzione}

Per raddoppiare l'energia senza cambiare il disco, bastava aumentare la velocità angolare del fattore $\sqrt2$, a circa 8500 giri al minuto, con una tensione doppia di quella iniziale, circa 230 milioni di pascal, al limite del materiale. La scelta prudente era un secondo volano identico, oppure un volano più grande, perché il momento d'inerzia cresce con il quadrato del raggio. Per un volano destinato a girare molto in fretta, poi, conta il materiale: l'energia che un volano può contenere per ogni chilogrammo dipende dal rapporto fra la resistenza del materiale e la sua densità, e il modulo sul progetto di un volano mostra quanto le fibre di carbonio superino l'acciaio.

## Come si protegge un volano {#protezione}

Henrik mostra a Ravi che cosa mancava alla cassa del relitto. Un volano progettato con cura ha più difese. La prima è un limitatore di giri indipendente dal regolatore, che stacca il motore se la velocità supera di poco quella di progetto: nel relitto era stato tarato insieme al regolatore, con lo stesso errore. La seconda è il contenitore, un cilindro d'acciaio spesso, dimensionato per assorbire l'energia dei frammenti nel caso peggiore, cioè l'energia totale del volano alla velocità massima ammessa. La terza è l'ispezione: un disco che gira per anni accumula cicli di carico, e piccole cricche, cresciute a ogni avvio e a ogni arresto, possono farlo cedere a velocità più basse di quella calcolata per il materiale integro.

Infine, conta la posizione. I volani di grande energia si installano sotto il livello del pavimento, in modo che eventuali frammenti, partiti lungo la tangente, finiscano nel terreno e lontano dalle persone. La sala macchine del relitto, con il volano montato a fianco della parete, violava tutte queste regole.

## Errori della stessa famiglia {#famiglia}

Henrik raccoglie, per la classe di Ravi, altri errori che si incontrano nei conti sulla rotazione. Usare il diametro al posto del raggio nel momento d'inerzia, e sbagliare di un fattore quattro. Usare $MR^2$ per un disco pieno, e raddoppiare il momento d'inerzia. Dimenticare che l'energia cresce con il quadrato della velocità angolare, e sottovalutare di molto il rischio di un aumento di giri. Tutti si scoprono con lo stesso controllo: un ordine di grandezza stimato a mente prima di fidarsi del risultato.

## Domande di controllo {#controllo}

::: esercizio La conversione [base]
Converti 3000 giri al minuto in radianti al secondo.
>>> soluzione
$3000 \times 2\pi/60 \approx 314$ rad/s.
:::

::: esercizio Il diametro [base]
Uno studente calcola il momento d'inerzia di un disco di 50 kg usando il diametro di 0,60 m al posto del raggio. Di quanto sbaglia?
>>> soluzione
Ottiene $\tfrac12 \times 50 \times 0{,}36 = 9$ kg·m² al posto di 2,25 kg·m², quattro volte il valore corretto.
:::

::: esercizio Il triplo dei giri [medio]
Se il tecnico avesse triplicato i giri, di quanto sarebbero cresciute l'energia e la tensione massima nel disco?
>>> soluzione
Entrambe di nove volte: l'energia a circa 4 MJ, la tensione massima a circa 1000 milioni di pascal, quattro volte il limite dell'acciaio da costruzione.
:::
