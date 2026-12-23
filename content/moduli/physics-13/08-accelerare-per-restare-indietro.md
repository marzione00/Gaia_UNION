---
id: m08
titolo: Accelerare per restare indietro
sottotitolo: Il registro di volo di una navetta schiantata racconta come un pilota, per raggiungere la stazione che gli stava davanti sulla stessa orbita, accese i motori in avanti e se la vide allontanare, e come in orbita si raggiunge chi sta davanti frenando
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: incontro in orbita; velocità orbitale circolare; periodo orbitale; energia di un'orbita circolare; terza legge di Keplero; orbite ellittiche, paraboliche e iperboliche
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafi «Energia delle orbite e velocità di fuga» e «Satelliti artificiali e missioni spaziali»; H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), capitolo sull'incontro in orbita; il registro del relitto è di fantasia
c-v1: sqrt(g*(R*1000)^2/((R+100)*1000))
c-t1: 2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))
---
## La navetta nella pianura {#navetta}

Nella pianura di lava a est di {{colonia}} giacciono i resti di una navetta, schiantata negli anni della fondazione durante un tentativo di raggiungere la stazione orbitale con il propellente agli sgoccioli. L'equipaggio si salvò con le capsule di emergenza, e il registro di volo, recuperato fra i rottami, è diventato la prima lettura obbligatoria per gli allievi piloti della base. Rui Carvalho, pilota della navetta che oggi fa la spola con la stazione, ci porta Dmitri Volkov e gli fa leggere le ultime pagine.

## Il ragionamento del registro {#ragionamento}

La navetta era sulla stessa orbita circolare della stazione, a 100 km di quota, ma una ventina di chilometri dietro. Il pilota scrisse che la soluzione era ovvia: accendere i motori in avanti per qualche secondo, aumentare la velocità e raggiungere la stazione, come si fa con un rover per raggiungere quello che ci precede sulla pista. Eseguì la manovra. Mezz'ora dopo la stazione era più lontana di prima, e la navetta si trovava più in alto. Il pilota ripeté l'accensione, più a lungo, con lo stesso risultato. Al terzo tentativo il propellente rimasto non bastava più a frenare per la discesa controllata.

## L'errore {#errore}

Sul rover, la velocità in avanti si somma alla velocità con cui si percorre la pista, e la pista non cambia. In orbita, ogni cambiamento di velocità cambia l'orbita. Accendendo i motori in avanti, il pilota aveva aumentato l'energia della navetta e l'aveva portata su un'ellisse con il pericentro nel punto dell'accensione e l'apocentro, più alto, dalla parte opposta del pianeta. Sull'ellisse, più grande del cerchio della stazione, il periodo è più lungo, per la terza legge di Kepler. Mezzo giro dopo, la navetta si trovava più in alto e più lenta della stazione, e al ritorno al punto di partenza arrivava più tardi: ogni giro la lasciava più indietro.

Il registro mostra i numeri. La stazione girava a circa {{v1|0}} m/s con un periodo di circa {{t1|0}} s. Un'accensione in avanti di 10 m/s portava la navetta su un'ellisse con l'apocentro circa 33 km più in alto e un periodo più lungo di circa venti secondi: in un giro la navetta perdeva rispetto alla stazione circa centocinquanta chilometri, invece di guadagnarne venti.

## La manovra giusta {#giusta}

Rui spiega a Dmitri la manovra corretta, che oggi esegue ogni settimana. Per raggiungere un veicolo che sta davanti sulla stessa orbita, bisogna frenare. Un'accensione all'indietro riduce l'energia della navetta e la porta su un'ellisse più piccola, con l'apocentro nel punto dell'accensione e il pericentro più in basso. Sull'ellisse più piccola il periodo è più breve, e la navetta, scendendo, va più veloce: a ogni giro guadagna terreno sulla stazione. Quando il ritardo è stato recuperato, una seconda accensione, in avanti, nello stesso punto dell'orbita, riporta la navetta sul cerchio della stazione, proprio accanto a lei.

La manovra si chiama di fase, e il suo costo è piccolo: due accensioni uguali e opposte. Il prezzo è il tempo: per recuperare venti chilometri basta una frenata di poco più di un metro al secondo e un giro di attesa, circa un'ora e mezza, seguito dall'accensione opposta. Il pilota del relitto aveva fretta, e ragionava come su una pista.

## Perché l'intuizione inganna {#intuizione}

Dmitri osserva che l'errore viene da una delle verità del modulo sull'energia delle orbite: per salire bisogna dare energia, e salendo si va più piano. Un veicolo che accelera sale, e un veicolo che sale rallenta: l'accelerazione, in orbita, produce alla fine un veicolo più lento. Rui aggiunge una seconda trappola: un'accensione diretta verso il pianeta, invece di far scendere la navetta e tenerla più in basso, la porta su un'ellisse con quasi lo stesso semiasse, e quindi con quasi lo stesso periodo, che dopo un giro la riporta al punto di partenza. Ogni manovra in orbita va pensata in termini di orbite, più che di direzioni.

## Errori della stessa famiglia {#famiglia}

Rui ricorda a Dmitri altri errori della stessa radice, raccolti nei corsi per piloti. Lanciare un oggetto in avanti dalla stazione, aspettandosi di vederlo allontanarsi in linea retta, e vederlo invece salire, rallentare e tornare indietro da sopra. Pensare che un veicolo più in basso, e quindi più veloce, debba accelerare per restare dove si trova. Credere che basti puntare il naso verso la stazione e accendere i motori. In tutti i casi, il pilota ha trattato l'orbita come una strada piatta, e ha dimenticato che ogni metro al secondo cambia la forma del cammino.

## Un errore della storia {#gemini}

L'errore del registro ha un precedente illustre. Il 3 giugno 1965 la capsula statunitense Gemini 4, con a bordo James McDivitt ed Edward White, doveva restare vicino allo stadio superiore del razzo che l'aveva portata in orbita, a poche centinaia di metri di distanza. McDivitt puntò la capsula verso lo stadio e accese i propulsori per avvicinarsi, come si farebbe con un'auto o con una nave. Lo stadio, invece di avvicinarsi, sembrava allontanarsi e scendere sotto la capsula. Dopo alcuni tentativi, con una parte importante del propellente di manovra già consumata, si decise di rinunciare.

L'episodio mostrò che l'incontro in orbita andava pianificato con la meccanica celeste e insegnato ai piloti in modo nuovo, con procedure basate sulle orbite relative. Nel dicembre dello stesso anno le capsule Gemini 6A e Gemini 7 si avvicinarono a meno di un metro l'una dall'altra, nel primo incontro in orbita fra due veicoli con equipaggio. Rui racconta l'episodio a ogni nuovo pilota della base: anche gli esperti, al primo tentativo, hanno guidato come sulla strada.

## Domande di controllo {#controllo}

::: esercizio Davanti o dietro [base]
Una navetta è sulla stessa orbita circolare della stazione, ma 50 km davanti. Deve accelerare o frenare per farsi raggiungere, cioè per arretrare?
>>> soluzione
Deve accelerare: sale su un'ellisse più grande, con un periodo più lungo, e a ogni giro arretra rispetto alla stazione. Quando il distacco è annullato, frena nello stesso punto per tornare sul cerchio.
:::

::: esercizio Il periodo più lungo [medio]
Perché un'ellisse con il pericentro alla quota della stazione e l'apocentro più in alto ha un periodo più lungo dell'orbita circolare della stazione?
>>> soluzione
Perché il suo semiasse maggiore è più grande del raggio del cerchio, e per la terza legge di Kepler il periodo cresce con il semiasse elevato a tre mezzi.
:::

::: esercizio L'oggetto lanciato [medio]
Un astronauta lancia in avanti, lungo la direzione del moto, una chiave inglese a 1 m/s dalla stazione. Dove si troverà la chiave dopo un giro?
>>> soluzione
Dietro la stazione: la chiave entra in un'ellisse un poco più grande, con un periodo un poco più lungo, e torna al punto di partenza in ritardo rispetto alla stazione, dopo essere passata sopra di essa.
:::
