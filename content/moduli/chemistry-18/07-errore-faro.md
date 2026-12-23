---
id: m07
titolo: I gradi sbagliati nell'esponente
sottotitolo: Un errore annotato nel registro del faro di {{pianeta}}: una previsione sulla durata di una scorta fatta mettendo i gradi Celsius nell'equazione di Arrhenius, un risultato assurdo preso per buono e la regola che il registro porta ora in testa alla pagina
tipo: errore
livello: base
minuti: 35
luogo: sito:faro
concetti: equazione di Arrhenius; confronto fra due temperature; energia di attivazione; grafico di Arrhenius; ordini di grandezza
fonti: K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 4; IUPAC, Quantities, Units and Symbols in Physical Chemistry, 3ª edizione, RSC Publishing, 2007, sezione 2.12; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 17D; Libro della galassia, capitolo «Temperatura e attivazione», sezione «Errori frequenti»
---
## L'annotazione {#annotazione}

Il faro che segna l'imbocco della valle di {{pianeta}} tiene una scorta di reagente per il generatore chimico di riserva, e il custode deve dichiarare ogni semestre quanto ne resta attivo. Il registro riporta, con la data di tre mesi fa, questo calcolo:

«Scorta conservata a 2 gradi invece che a 12. Energia di attivazione 85 kJ/mol. Rapporto fra le velocità: $\exp[(85\,000/8{,}314)(1/12 - 1/2)] = \exp(-4260)$. Decadimento praticamente nullo. Scorta dichiarata integra.»

Ingvild Rasch porta la pagina in classe, e la prima reazione degli studenti è una risata: un esponente di meno quattromiladuecentosessanta è privo di significato fisico.

## Dove sta l'errore {#errore}

Nell'equazione di Arrhenius la temperatura è assoluta, in kelvin. Il custode ha messo i gradi Celsius, e il risultato è privo di senso per tre ragioni che la classe elenca.

La prima è numerica: $1/12 - 1/2$ vale $-0{,}417$, mentre con le temperature assolute $1/285 - 1/275$ vale $-1{,}28 \times 10^{-4}$, cioè tremila volte meno. L'esponente risulta enorme e il rapporto assurdo.

La seconda è concettuale: la scala Celsius ha uno zero convenzionale, fissato sul punto di fusione del ghiaccio, mentre nell'esponenziale di Boltzmann la temperatura misura l'energia media delle molecole, che si annulla soltanto allo zero assoluto. Un rapporto fra temperature, o un reciproco, ha senso soltanto su una scala che parte da lì.

La terza è un avvertimento pratico: con i gradi Celsius, una temperatura di zero gradi darebbe una divisione per zero, e una temperatura negativa cambierebbe il segno dell'esponente. Qualunque formula in cui la temperatura compare come reciproco o come fattore richiede i kelvin.

## Il conto corretto {#conto}

Rifacendo il calcolo con le temperature assolute, 275 e 285 kelvin:

$$\ln\frac{k_{275}}{k_{285}} = \frac{85\,000}{8{,}314}\left(\frac{1}{285} - \frac{1}{275}\right) = -1{,}30 ,$$

cioè un rapporto di 0,27. Conservare la scorta a 2 gradi invece che a 12 rallenta il decadimento di 3,7 volte: un guadagno reale e prezioso, molto lontano dall'annullamento dichiarato.

Con un tempo di dimezzamento di 40 giorni a 12 gradi, a 2 gradi diventa di 148 giorni. Su un semestre, la scorta conservata al freddo conserva il 43 per cento dell'attività invece del 4: la differenza fra una riserva utilizzabile e una da buttare.

## Perché nessuno se n'era accorto {#accorto}

La classe discute il punto che Ingvild considera più istruttivo. L'errore stava in piena vista, perché l'esponente di meno quattromiladuecentosessanta era scritto sul registro. Nessuno lo aveva letto come assurdo, perché il risultato finale, «decadimento praticamente nullo», era quello che il custode si aspettava.

È l'errore che si riconosce con un controllo di plausibilità, e Ingvild ne enuncia tre per le formule con esponenziali.

Gli esponenti delle grandezze chimiche stanno quasi sempre fra meno cinquanta e più cinquanta: $e^{-50}$ è già $2 \times 10^{-22}$, e nessun fenomeno chimico richiede di più.

Un rapporto fra costanti di velocità, per differenze di temperatura di qualche decina di gradi, sta fra uno e qualche centinaio.

Un risultato che conferma esattamente ciò che si sperava va controllato due volte invece che una.

## La correzione nel registro {#correzione}

La pagina del registro ha ora, in testa, tre righe stampate: la temperatura nell'equazione di Arrhenius è in kelvin; il rapporto fra due costanti si calcola con la differenza dei reciproci delle temperature assolute; un esponente oltre cinquanta in valore assoluto indica un errore.

Sotto, il custode successivo ha aggiunto la tabella dei fattori di rallentamento per le temperature di conservazione disponibili al faro, calcolata una volta per tutte e verificata da Olof Lindén.

## Il conto rifatto per tutte le temperature {#tabella}

Il custode successivo, invece di rifare il calcolo ogni semestre, ha chiesto a Olof Lindén una tabella pronta, e questa è la tabella che oggi è incollata dentro l'armadio delle scorte.

| Temperatura di conservazione | Fattore di rallentamento rispetto a 12 °C | Dimezzamento (giorni) |
|---|---|---|
| 12 °C, cabina | 1,0 | 40 |
| 2 °C, ripostiglio | 3,7 | 148 |
| −10 °C, vano esterno coibentato | 20 | 800 |
| −30 °C, esterno in ombra | 490 | 20 000 |

La tabella rende visibile una cosa che il conto da solo nasconde: fra il ripostiglio e il vano esterno c'è un fattore più di cinque, e fra il vano esterno e l'ombra all'aperto un fattore quasi venticinque. Su un pianeta freddo la scelta del ripiano conta più della scelta del contenitore.

Il custode ha aggiunto una nota pratica. I vani esterni hanno uno svantaggio: ogni prelievo richiede di uscire o di aprire un portello, e il reagente passa da meno trenta a dodici gradi e ritorno. Per le scorte che si usano spesso conviene il ripostiglio; per quelle di riserva, l'esterno.

## Un secondo errore, più sottile {#sottile}

Ingvild aggiunge un caso che il registro riporta tre pagine più avanti, perché è lo stesso errore in una forma meno evidente.

Un custode aveva calcolato correttamente, in kelvin, il fattore di rallentamento fra la cabina e il vano esterno, e aveva poi applicato quel fattore a una scorta diversa, con un'altra energia di attivazione. Il fattore di rallentamento, infatti, dipende dalla sostanza, e usarne uno ricavato per un'altra è come usare una massa molare sbagliata.

La differenza è grande. Fra 285 e 243 kelvin, un'energia di attivazione di 50 kilojoule per mole dà un fattore 38; una di 90, un fattore 710. Dichiarare integra una scorta usando il fattore della vicina può sbagliare di quasi venti volte.

La regola che il registro ha aggiunto è semplice: ogni sostanza ha la sua riga in tabella, con la sua energia di attivazione e la sua data di misura. Le tabelle pronte fanno risparmiare tempo e invitano a usarle fuori posto, ed è per questo che ciascuna porta in testa il nome della sostanza a cui si riferisce.

## Domande {#esercizi}

::: esercizio Il rapporto giusto [base]
Con $E_a = 85$ kilojoule per mole, di quante volte rallenta una reazione passando da 20 a 5 gradi?
>>> soluzione
$\ln(k_2/k_1) = (85\,000/8{,}314)(1/293 - 1/278) = -1{,}88$, quindi il rapporto è 0,15: rallenta di 6,5 volte.
:::

::: esercizio Il controllo di plausibilità [base]
Un calcolo dà un rapporto fra costanti di $10^{30}$ per una differenza di dieci gradi. Che cosa si sospetta?
>>> soluzione
Un errore di unità, quasi certamente gradi Celsius al posto dei kelvin: dieci gradi, con energie di attivazione ragionevoli, danno fattori fra uno e cinque.
:::
