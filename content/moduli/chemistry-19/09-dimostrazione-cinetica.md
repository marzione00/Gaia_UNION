---
id: m09
titolo: La costante dalle due velocità
sottotitolo: Derivare la legge dell'azione di massa dalla cinetica, e vedere dove la derivazione si ferma
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: velocità diretta e inversa; legge dell'azione di massa; costante di equilibrio; equilibrio dinamico; costante combinata
fonti: C. M. Guldberg, P. Waage, Über die chemische Affinität, Journal für praktische Chemie 19 (1879) 69-114; K. J. Laidler, Chemical Kinetics, 3ª edizione, Harper and Row, 1987, capitolo 1; P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitoli 6B e 17D; Libro della galassia, capitolo «Equilibrio chimico», sezione «La legge dell’azione di massa»
---

## Il caso elementare {#elementare}

Si consideri una reazione che avvenga in un solo stadio, con un urto fra una molecola di A e una di B:

$$\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C} + \mathrm{D} .$$

Per una reazione elementare la legge cinetica segue la stechiometria, quindi la velocità diretta vale $v_d = k_d[\mathrm{A}][\mathrm{B}]$ e quella inversa $v_i = k_i[\mathrm{C}][\mathrm{D}]$.

All'equilibrio le due velocità si eguagliano:

$$k_d[\mathrm{A}][\mathrm{B}] = k_i[\mathrm{C}][\mathrm{D}] .$$

Riordinando,

$$\frac{[\mathrm{C}][\mathrm{D}]}{[\mathrm{A}][\mathrm{B}]} = \frac{k_d}{k_i} = K .$$

La costante di equilibrio è il rapporto fra la costante cinetica diretta e quella inversa. La legge dell'azione di massa, in questo caso, discende dalla cinetica.

## Che cosa si guadagna dalla derivazione {#guadagno}

Il risultato dà tre informazioni che la sola termodinamica non fornisce.

La prima riguarda il catalizzatore. Se un catalizzatore moltiplica $k_d$ per un fattore, deve moltiplicare anche $k_i$ per lo stesso fattore, altrimenti il loro rapporto cambierebbe e con esso la costante di equilibrio, che invece dipende soltanto dalla termodinamica. La derivazione mostra quindi che l'effetto di un catalizzatore sui due versi è necessariamente uguale.

La seconda riguarda la temperatura. Entrambe le costanti cinetiche seguono l'equazione di Arrhenius, con barriere $E_d$ ed $E_i$. Il loro rapporto vale

$$K = \frac{A_d}{A_i}\exp\!\left(-\frac{E_d - E_i}{RT}\right) ,$$

e la differenza $E_d - E_i$ coincide con l'entalpia di reazione. Si ottiene così, dalla cinetica, la dipendenza della costante di equilibrio dalla temperatura, che il pianeta successivo ricaverà per altra via.

La terza riguarda i tempi. Il tempo di raggiungimento dell'equilibrio dipende dalla somma delle due costanti cinetiche, invece che dal loro rapporto. Un equilibrio molto spostato verso i prodotti può essere lento e uno poco spostato può essere rapido, secondo i valori assoluti.

## Il caso con gli esponenti {#esponenti}

La derivazione si estende alle reazioni elementari con coefficienti maggiori di uno. Per

$$2\,\mathrm{A} \rightleftharpoons \mathrm{B} ,$$

se la reazione è elementare in entrambi i versi, si ha $k_d[\mathrm{A}]^2 = k_i[\mathrm{B}]$, da cui

$$K = \frac{[\mathrm{B}]}{[\mathrm{A}]^2} = \frac{k_d}{k_i} ,$$

in accordo con la legge dell'azione di massa scritta con gli esponenti stechiometrici.

## Dove la derivazione si ferma {#ferma}

La maggior parte delle reazioni avviene in più stadi, e in quel caso la legge cinetica non segue la stechiometria complessiva. La derivazione va quindi rifatta stadio per stadio, e il risultato merita attenzione.

Si consideri un meccanismo in due stadi, con un intermedio I:

$$\mathrm{A} \rightleftharpoons \mathrm{I}, \qquad \mathrm{I} + \mathrm{B} \rightleftharpoons \mathrm{C} .$$

All'equilibrio complessivo, ciascuno stadio è separatamente all'equilibrio, e questo è il contenuto del **principio del bilancio dettagliato**. Le due condizioni danno

$$K_1 = \frac{[\mathrm{I}]}{[\mathrm{A}]} = \frac{k_1}{k_{-1}}, \qquad K_2 = \frac{[\mathrm{C}]}{[\mathrm{I}][\mathrm{B}]} = \frac{k_2}{k_{-2}} ,$$

e moltiplicandole l'intermedio si semplifica:

$$K_1 K_2 = \frac{[\mathrm{C}]}{[\mathrm{A}][\mathrm{B}]} = K .$$

Si ritrova la legge dell'azione di massa per la reazione complessiva, e si ritrova anche la regola secondo cui le costanti di reazioni sommate si moltiplicano. Il risultato vale qualunque sia il meccanismo, purché ogni stadio sia reversibile.

## Il punto delicato {#delicato}

La derivazione cinetica è elegante e ha un limite di principio: presuppone di conoscere il meccanismo, e la legge dell'azione di massa vale anche quando il meccanismo è ignoto.

La giustificazione generale viene dalla termodinamica, attraverso l'energia di Gibbs, senza alcuna ipotesi sul cammino seguito. La derivazione cinetica mostra la compatibilità fra le due descrizioni, e la ragione profonda per cui la costante esiste sta nel fatto che l'energia di Gibbs è una funzione di stato.

Núria usa un'immagine per fissare il punto: la cinetica racconta come il sistema arriva al pareggio, la termodinamica dice dove il pareggio sta. Se le due descrizioni dessero risultati diversi, si potrebbe costruire una macchina che gira da sola, e il bilancio dettagliato è esattamente la condizione che lo impedisce.

## Una verifica sperimentale {#verifica}

La relazione fra costante di equilibrio e costanti cinetiche si può controllare, e il controllo è uno degli esercizi che Nadia fa svolgere con dati di letteratura.

Per la formazione dell'acido iodidrico da idrogeno e iodio, in fase gassosa, la costante cinetica diretta a 700 kelvin vale $6{,}42\times10^{-2}$ litri per mole e per secondo. La reazione inversa, la decomposizione dell'acido iodidrico, ha una costante cinetica di $1{,}17\times10^{-3}$ nelle stesse unità, misurata a parte partendo dal prodotto puro.

Il rapporto vale $55$, e la costante di equilibrio della stessa reazione, ricavata dalla composizione finale della miscela, vale $54$. L'accordo entro il due per cento fra due misure indipendenti è il genere di verifica che dà fiducia in una relazione teorica.

Quando la costante di equilibrio è enorme la verifica diventa impossibile, perché la reazione inversa non si osserva più. Con una costante cinetica inversa di $10^{-27}$, un litro di soluzione concentrata produrrebbe una molecola ogni mezz'ora circa, e nessuno strumento la rileverebbe. La reazione si scrive allora con la freccia semplice, e la doppia freccia resta vera in linea di principio.

## Domande {#esercizi}

::: esercizio Il rapporto delle costanti [base]
Una reazione elementare ha $k_d = 2{,}4\times10^{-3}$ e $k_i = 6{,}0\times10^{-4}$, nelle stesse unità. Quanto vale $K$?
>>> soluzione
$K = k_d/k_i = 2{,}4\times10^{-3}/6{,}0\times10^{-4} = 4{,}0$.
:::

::: esercizio Il catalizzatore nei due versi [medio]
Perché un catalizzatore deve accelerare la reazione inversa nella stessa misura di quella diretta?
>>> soluzione
Perché la costante di equilibrio è il rapporto fra le due costanti cinetiche ed è fissata dalla termodinamica. Se il catalizzatore cambiasse il rapporto, cambierebbe la costante di equilibrio, il che richiederebbe un'alterazione dell'energia di Gibbs di reazione.
:::

::: esercizio Il bilancio dettagliato [avanzato]
Un meccanismo ha tre stadi reversibili con costanti $K_1 = 20$, $K_2 = 0{,}05$ e $K_3 = 300$. Quanto vale la costante complessiva?
>>> soluzione
$K = K_1 K_2 K_3 = 20 \times 0{,}05 \times 300 = 300$. Gli intermedi si semplificano nel prodotto, qualunque sia il loro valore.
:::

::: esercizio Equilibrio spostato e lento [medio]
Si può avere una reazione con $K = 10^6$ che impiega anni a raggiungere l'equilibrio? E una con $K = 10^{-3}$ che lo raggiunge in un secondo?
>>> soluzione
Entrambe sono possibili. La costante dipende dal rapporto delle costanti cinetiche, il tempo dalla loro somma: un rapporto grande con entrambe piccolissime dà un equilibrio molto spostato e lentissimo, e il caso opposto dà un equilibrio poco spostato e rapido.
:::
