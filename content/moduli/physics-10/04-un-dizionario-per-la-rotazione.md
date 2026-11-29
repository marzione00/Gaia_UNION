---
id: m04
titolo: Un dizionario per la rotazione
sottotitolo: Le grandezze del moto in linea retta tradotte, una per una, nelle grandezze della rotazione, sulla lanterna di un faro abbandonato che girava galleggiando sul mercurio, con i punti in cui la traduzione smette di funzionare
tipo: analogia
livello: base
minuti: 35
luogo: sito:faro
concetti: posizione e velocità angolare; accelerazione angolare; momento d'inerzia; momento di una forza e accelerazione angolare; momento angolare; energia cinetica di rotazione
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafo «Cinematica angolare e corpi rigidi»; Encyclopaedia Britannica, voce «Lighthouse», sezione sull'apparato ottico; United States Lighthouse Society, T. Tag, «Lens Rotation», sulle ottiche rotanti e sui galleggianti a mercurio
c-om: 2*pi/20
c-ir: 3000*0.8^2
c-tw: 20*g*0.05
c-ts: (2*pi/20)/(20*g*0.05/(3000*0.8^2))
c-ke: 0.5*3000*0.8^2*(2*pi/20)^2
c-lm: 3000*0.8^2*2*pi/20
---
## La lanterna sul mercurio {#lanterna}

Sulla punta rocciosa a est di {{colonia}} c'è un faro abbandonato. Fu costruito dai primi coloni su un modello antico, con una grande ottica di vetro sfaccettato che ruotava attorno alla lampada e lanciava sul mare un fascio di luce a intervalli regolari. L'ottica, con il suo carrello, pesa circa tre tonnellate, e per farla girare con poca fatica i costruttori la fecero galleggiare in una vasca anulare piena di mercurio, che la sostiene quasi senza attrito. Sulla Terra l'idea era stata proposta da Augustin Fresnel nel 1825 e messa in pratica nel 1890 da Léon Bourdelles, ingegnere capo del servizio dei fari francese; da allora molte ottiche di diverse tonnellate girarono su un bagno di mercurio, spinte da un meccanismo a orologeria mosso da un peso che scendeva lentamente in un tubo.

Amani Njoroge, che allena i ragazzi della colonia nella corsa e nel pattinaggio, accompagna Ravi Menon al faro. Ravi vuole capire se l'ottica girerebbe ancora. Amani conosce bene la meccanica del moto in linea retta, quella delle sue piste: posizione, velocità, accelerazione, massa, forza. Ravi le propone un esercizio: tradurre ogni parola di quella meccanica in una parola della rotazione, e vedere se le leggi si traducono anch'esse.

## Le parole {#parole}

La posizione di un corridore sulla pista si dà con una distanza da un punto di partenza. La posizione dell'ottica si dà con un angolo da una direzione di riferimento, misurato in radianti. La velocità del corridore è la rapidità con cui cambia la sua posizione; la velocità angolare dell'ottica è la rapidità con cui cambia il suo angolo. Quando il faro funzionava, l'ottica compiva un giro ogni venti secondi, cioè circa {{om|3}} radianti al secondo. L'accelerazione diventa accelerazione angolare, la rapidità con cui cambia la velocità angolare.

Le formule del moto uniformemente accelerato si traducono senza cambiare forma. Se l'ottica parte da ferma con un'accelerazione angolare costante, la sua velocità angolare cresce come $\omega = \alpha t$ e l'angolo percorso come $\theta = \tfrac12 \alpha t^2$, esattamente come la velocità e la distanza di un velocista che scatta dai blocchi.

## Le leggi {#leggi}

La traduzione prosegue con le grandezze che descrivono le cause del moto. La massa, che misura quanto un corpo resiste a cambiare la sua velocità, diventa il momento d'inerzia, che misura quanto resiste a cambiare la sua velocità angolare. L'ottica del faro, con le sue tre tonnellate distribuite a circa ottanta centimetri dall'asse in media, ha un momento d'inerzia di circa {{ir|0}} kg·m². La forza diventa il momento della forza, e la seconda legge di Newton, $F = ma$, diventa $\tau = I\alpha$.

Il peso dell'orologeria, venti chilogrammi appesi a una fune avvolta su un tamburo di cinque centimetri di raggio, esercita sull'ingranaggio un momento di circa {{tw|1}} N·m. Se tutto quel momento arrivasse all'ottica senza riduzioni e senza attrito, la porterebbe da ferma alla sua velocità di regime in circa {{ts|0}} secondi. Nei fari veri un regolatore limitava la velocità, e il peso serviva soprattutto a vincere l'attrito residuo per ore, fino alla ricarica successiva.

## L'energia e il momento angolare {#energia}

L'energia cinetica $\tfrac12 m v^2$ diventa $\tfrac12 I \omega^2$: l'ottica in moto possedeva circa {{ke|0}} J, l'energia di un corridore di sessanta chilogrammi che trotta a poco meno di due metri al secondo. Il lavoro di una forza lungo uno spostamento, $F\,s$, diventa il lavoro di un momento lungo un angolo, $\tau\,\theta$, e la potenza $F v$ diventa $\tau \omega$. La quantità di moto $m v$ diventa il momento angolare $I \omega$, circa {{lm|0}} kg·m²/s per l'ottica in moto, e la conservazione della quantità di moto in assenza di forze esterne diventa la conservazione del momento angolare in assenza di momenti esterni.

| moto in linea retta | rotazione attorno a un asse fisso |
|---|---|
| posizione $x$ | angolo $\theta$ |
| velocità $v$ | velocità angolare $\omega$ |
| accelerazione $a$ | accelerazione angolare $\alpha$ |
| massa $m$ | momento d'inerzia $I$ |
| forza $F$ | momento della forza $\tau$ |
| $F = m a$ | $\tau = I \alpha$ |
| quantità di moto $m v$ | momento angolare $I\omega$ |
| energia cinetica $\tfrac12 m v^2$ | energia cinetica $\tfrac12 I \omega^2$ |
| lavoro $F s$, potenza $F v$ | lavoro $\tau \theta$, potenza $\tau \omega$ |

Amani osserva che, con questo dizionario, metà del lavoro sulla rotazione è già fatto: ogni problema di rotazione attorno a un asse fisso ha un gemello sulla pista, e la soluzione si traduce parola per parola.

## Un urto tradotto {#urto}

Amani mette alla prova il dizionario con un problema delle sue piste: due carrelli che si agganciano. Un carrello in moto urta un carrello fermo e i due proseguono insieme; la quantità di moto si conserva, l'energia cinetica in parte si perde. Ravi trova il gemello nel faro. Il meccanismo a orologeria era collegato all'ottica attraverso una frizione, che lo agganciava quando bisognava rimettere in moto la lanterna. Se un ingranaggio che gira con momento d'inerzia $I_1$ e velocità angolare $\omega_1$ si aggancia a un'ottica ferma con momento d'inerzia $I_2$, durante l'aggancio agiscono soltanto momenti interni ai due corpi, e il momento angolare si conserva:

$$ \omega_f = \frac{I_1 \omega_1}{I_1 + I_2} . $$

L'energia cinetica, come nell'urto dei carrelli, diminuisce: la frazione conservata vale $I_1/(I_1 + I_2)$, e il resto si trasforma in calore nei dischi della frizione. È lo stesso fenomeno che si sente in un'automobile quando si rilascia la frizione troppo in fretta, e la ragione per cui le frizioni si consumano.

## Dove il dizionario si ferma {#limiti}

Ravi le mostra tre punti in cui la traduzione zoppica. Il primo riguarda la massa. Un corpo ha una sola massa, mentre ha un momento d'inerzia diverso per ogni asse: l'ottica del faro, se la si facesse ruotare attorno a un asse orizzontale, avrebbe un altro momento d'inerzia. Il secondo riguarda la variabilità. La massa di un corridore resta la stessa durante la corsa; il momento d'inerzia di una pattinatrice cambia quando apre o chiude le braccia, e con esso cambia la velocità angolare, a momento angolare costante. Nessun corridore accelera stringendo le braccia.

Il terzo punto riguarda lo spazio. Due spostamenti sulla pista si sommano in qualsiasi ordine. Due rotazioni finite attorno ad assi diversi danno risultati diversi a seconda dell'ordine: un libro ruotato di novanta gradi attorno a un asse orizzontale e poi attorno a quello verticale finisce in una posizione diversa da quella che raggiunge con le stesse rotazioni nell'ordine inverso. Per questo il dizionario funziona bene per un asse fisso, come quello del faro, e richiede strumenti più ricchi per i corpi che ruotano liberamente nello spazio.

## Domande di controllo {#controllo}

::: esercizio Tradurre un problema [base]
Un carrello di 50 kg, spinto da una forza costante di 10 N, parte da fermo. Scrivi il problema gemello per un disco con momento d'inerzia di 50 kg·m² spinto da un momento di 10 N·m, e calcola la velocità angolare dopo 5 s.
>>> soluzione
Il carrello: $a = 0{,}2$ m/s², $v = 1$ m/s dopo 5 s. Il disco: $\alpha = 0{,}2$ rad/s², $\omega = 1$ rad/s dopo 5 s.
:::

::: esercizio La potenza del motore [base]
Un motore fa girare un'ottica a 0,30 rad/s vincendo un momento d'attrito di 4 N·m. Quale potenza deve fornire?
>>> soluzione
$P = \tau\omega = 4 \times 0{,}30 = 1{,}2$ W.
:::

::: esercizio Il libro ruotato [medio]
Prendi un libro: ruotalo di novanta gradi attorno a un asse orizzontale e poi attorno a quello verticale, e ripeti nell'ordine inverso. Che cosa ne concludi sul dizionario?
>>> soluzione
Le due posizioni finali sono diverse. Le rotazioni finite attorno ad assi diversi dipendono dall'ordine, a differenza degli spostamenti, e il dizionario va usato con cautela fuori dal caso dell'asse fisso.
:::
