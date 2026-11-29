---
id: m10
titolo: Il dinamometro e la cella di carico
sottotitolo: Come si misura una forza, dalla molla di Hooke agli estensimetri incollati sull'acciaio, con gli strumenti ritrovati in una cassa dell'officina
tipo: strumento
livello: applica
minuti: 30
luogo: minore:attrezzatura
concetti: forza elastica e legge di Hooke; peso e massa; forza come vettore e risultante; massa inerziale
fonti: Libro della galassia, capitolo «Forze e leggi di Newton», paragrafo [«Le forze di tutti i giorni»](unit:physics-06#forze-comuni); R. Hooke, Lectures de Potentia Restitutiva, or of Spring (1678); storia dell'azienda Salter di Bilston e West Bromwich; E. E. Simmons e A. C. Ruge, brevetti sull'estensimetro a filo incollato (1938-1940); K. Hoffmann, An Introduction to Stress Analysis and Transducer Design using Strain Gauges, HBM
c-kd: 50/0.10
c-f2: 2*g
c-x2: 2*g/500*100
c-let: gRel
c-dr: 350*2*5e-4
c-vb: 10*2*5e-4/4*1000
---
## La cassa degli strumenti {#cassa}

In fondo al magazzino dell'officina di {{colonia}}, durante un inventario, Yusuf Demir ha aperto una cassa di attrezzatura arrivata con i primi coloni e mai usata. Dentro c'erano due strumenti per misurare forze, molto diversi fra loro: un dinamometro a molla, un cilindro d'ottone con un gancio e una scala graduata, e una cella di carico, un blocchetto d'acciaio con quattro fili elettrici che escono da un lato. Il primo si legge a occhio, il secondo ha bisogno di un circuito. Entrambi misurano la stessa grandezza, e il confronto fra i due racconta tre secoli di storia della misura.

## La molla e la legge di Hooke {#hooke}

Il dinamometro a molla si basa su una legge pubblicata da Robert Hooke nel 1678, nelle sue lezioni sulle molle: l'allungamento di una molla è proporzionale alla forza che la tende. In simboli, $F = k\,x$, dove $x$ è l'allungamento e $k$ la costante elastica della molla, misurata in newton al metro. Hooke aveva già annunciato il risultato due anni prima, nascosto in un anagramma latino, secondo un uso dell'epoca per rivendicare una priorità senza svelare il contenuto.

La proporzionalità rende semplice la costruzione dello strumento: la scala graduata ha tacche equidistanti, e basta tararla in due punti, lo zero e il fondo scala. Il dinamometro della cassa ha un fondo scala di 50 N e una corsa di 10 cm, quindi la sua molla ha una costante di circa {{kd|0}} N/m. Appendendo al gancio una massa di 2 kg, la molla si allunga fino a equilibrare il peso della massa, circa {{f2|1}} N su {{pianeta}}, e l'allungamento vale circa {{x2|2}} cm.

La legge di Hooke vale entro un intervallo. Oltre un certo allungamento la molla si deforma in modo permanente e smette di tornare alla lunghezza iniziale, e per questo ogni dinamometro ha un fondo scala che non va superato. Anche entro l'intervallo, una molla usata a lungo perde un po' di rigidità, e la taratura va ripetuta.

## La bilancia a molla e il pianeta sbagliato {#pianeta}

Le prime bilance a molla costruite in Gran Bretagna uscirono dalla bottega di Richard Salter, fabbricante di molle a Bilston, verso la fine degli anni Sessanta del Settecento. Salter le chiamava stadere tascabili, e l'azienda di famiglia, trasferita poi a West Bromwich, ne produsse per oltre due secoli.

Una bilancia a molla misura una forza, il peso, e mostra una massa: la scala è tarata dividendo il peso per l'accelerazione di gravità del luogo di taratura. Se la bilancia viene tarata sulla Terra e usata su {{pianeta}}, dove l'accelerazione di gravità vale circa {{gRel|3}} volte quella terrestre, una massa di 1 kg allunga la molla come una massa terrestre di circa {{let|3}} kg, e la bilancia indica quel valore. L'errore è di qualche per cento, abbastanza per contare in un laboratorio. Una bilancia a bracci uguali, che confronta due masse nello stesso campo di gravità, darebbe invece la lettura corretta su qualunque pianeta. Il dinamometro della cassa è graduato in newton, e misura correttamente le forze ovunque; le sue indicazioni in chilogrammi, stampate su una seconda scala, valgono soltanto sulla Terra.

## L'estensimetro {#estensimetro}

La cella di carico funziona con un principio diverso. Nel 1856 William Thomson, il futuro Lord Kelvin, osservò che la resistenza elettrica di un filo metallico cambia quando il filo viene stirato. Ottant'anni dopo, Edward Simmons al California Institute of Technology, nel 1936, e Arthur Ruge al Massachusetts Institute of Technology, nel 1938, ebbero l'idea di incollare un filo sottilissimo sulla superficie di un pezzo d'acciaio: quando l'acciaio si deforma sotto un carico, il filo si deforma con esso, e la sua resistenza cambia. Nacque così l'estensimetro a filo incollato, che dalla fine degli anni Cinquanta è stato quasi del tutto sostituito da una griglia di lamina metallica incisa.

La relazione fra deformazione e resistenza è lineare: $\Delta R / R = K\,\varepsilon$, dove $\varepsilon$ è la deformazione relativa dell'acciaio e $K$, il fattore di taratura dell'estensimetro, vale circa 2 per le leghe metalliche più comuni. Le deformazioni in gioco sono minuscole. Con un estensimetro da 350 ohm e una deformazione di cinque parti su diecimila, la variazione di resistenza è di circa {{dr|2}} ohm, un decimo di punto percentuale.

Per misurare una variazione così piccola si usa un ponte di Wheatstone, un circuito di quattro resistenze alimentato da una tensione costante. A riposo il ponte è bilanciato e la sua uscita è nulla. Quando una delle resistenze cambia, compare una piccola tensione proporzionale alla variazione. Con un'alimentazione di 10 volt e un solo estensimetro attivo, la deformazione dell'esempio produce circa {{vb|1}} millivolt. Nella cella di carico della cassa gli estensimetri sono quattro, incollati in punti dove l'acciaio si allunga e si accorcia, e l'uscita è quattro volte maggiore.

## Il confronto {#confronto}

Il dinamometro a molla è robusto, si legge senza alimentazione e costa poco, ma la sua precisione è limitata alla lettura della scala, tipicamente un centesimo del fondo scala. La molla, inoltre, si allunga di parecchi centimetri, e per misurare una forza lo strumento deve spostarsi.

La cella di carico si deforma di una frazione di millimetro, e misura la forza quasi senza muoversi: per questo è adatta a pesare carichi molto grandi, dai camion alle gru, e a registrare forze che cambiano in fretta, migliaia di volte al secondo. Le pedane di forza dei laboratori di biomeccanica, che Hanna Kowalczyk usa per studiare il passo dei pazienti, sono piattaforme montate su celle di carico: registrano la forza che il piede esercita sul terreno, istante per istante, e, per il terzo principio, la forza che il terreno esercita sul piede.

## Esercizi {#esercizi}

::: esercizio La taratura del dinamometro [base]
Il dinamometro della cassa ha una costante di {{kd|0}} N/m. Di quanto si allunga la molla con un carico di 30 N? Quale massa, appesa su {{pianeta}}, produce quell'allungamento?
>>> soluzione
$x = 30/500 = 0{,}06$ m, cioè 6 cm. La massa è $30/{{g|2}} \approx 3{,}28$ kg.
:::

::: esercizio Il segnale minimo [medio]
L'elettronica collegata a un ponte con un solo estensimetro attivo, alimentato a 10 V, distingue variazioni di 1 microvolt. Qual è la deformazione minima misurabile, con un fattore di taratura 2?
>>> soluzione
L'uscita vale $V K \varepsilon / 4$. Da $10 \times 2 \times \varepsilon / 4 = 10^{-6}$ si ottiene $\varepsilon = 2 \times 10^{-7}$, due parti su dieci milioni.
:::

::: esercizio Due dinamometri in serie [medio]
Due dinamometri identici vengono agganciati uno sotto l'altro, e al secondo si appende una massa di 2 kg. Che cosa indicano i due strumenti, trascurando le loro masse? E se li si appende uno accanto all'altro, reggendo la massa insieme?
>>> soluzione
In serie, la tensione è la stessa lungo la catena, e ciascuno indica il peso intero, circa {{f2|1}} N. In parallelo, i due si dividono il carico, e ciascuno indica circa la metà.
:::
