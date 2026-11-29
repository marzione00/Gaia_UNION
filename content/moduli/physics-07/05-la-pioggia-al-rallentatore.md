---
id: m05
titolo: La pioggia al rallentatore
sottotitolo: Un esempio svolto passo per passo, dalla massa di una goccia alla sua velocità limite, con il controllo del regime e le conseguenze per l'irrigazione delle serre
tipo: esempio
livello: applica
minuti: 30
luogo: sito:serre
concetti: resistenza quadratica; resistenza viscosa; velocità limite; forze di contatto e forze di campo
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafo [«Resistenza del mezzo e velocità limite»](unit:physics-07#s-2-6-6); R. Gunn, G. D. Kinzer, The Terminal Velocity of Fall for Water Droplets in Stagnant Air, Journal of Meteorology 6 (1949); H. R. Pruppacher, J. D. Klett, Microphysics of Clouds and Precipitation (Kluwer, 1997), capitolo 10
c-rho: pPa*0.029/(8.314*T)
c-md: 1000*pi/6*0.002^3*1e6
c-ad: pi*0.001^2*1e6
c-v2: sqrt(8*1000*g*0.001/(3*pPa*0.029/(8.314*T)*0.5))
c-re2: pPa*0.029/(8.314*T)*sqrt(8*1000*g*0.001/(3*pPa*0.029/(8.314*T)*0.5))*0.002/2.05e-5
c-v2b: sqrt(8*1000*g*0.001/(3*pPa*0.029/(8.314*T)*0.5)*(1-pPa*0.029/(8.314*T)/1000))
c-v05: sqrt(8*1000*g*0.00025/(3*pPa*0.029/(8.314*T)*0.5))
c-v5: sqrt(8*1000*g*0.0025/(3*pPa*0.029/(8.314*T)*0.5))
c-ve2: sqrt(8*1000*9.80665*0.001/(3*1.2*0.5))
c-tau: sqrt(8*1000*g*0.001/(3*pPa*0.029/(8.314*T)*0.5))/g
c-dr: 2/sqrt(8*1000*g*0.001/(3*pPa*0.029/(8.314*T)*0.5))
c-cq: sqrt(8*2500*g*5e-6/(3*pPa*0.029/(8.314*T)*0.5))
c-cqr: pPa*0.029/(8.314*T)*sqrt(8*2500*g*5e-6/(3*pPa*0.029/(8.314*T)*0.5))*1e-5/2.05e-5
c-cs: 2*(5e-6)^2*2500*g/(9*2.05e-5)*1000
c-csr: pPa*0.029/(8.314*T)*2*(5e-6)^2*2500*g/(9*2.05e-5)*1e-5/2.05e-5
---
## Il problema {#problema}

Nelle serre di {{colonia}} le piante si irrigano con nebulizzatori che spruzzano gocce dall'alto, e il tetto delle serre, nella stagione delle piogge, riceve acquazzoni violenti. Tomás Ortega, chiamato dai coltivatori, deve rispondere a due domande: a quale velocità arriva al suolo una goccia di pioggia, e quanto lontano il vento dei ventilatori sposta le gocce dei nebulizzatori. Il modulo segue il suo calcolo passo per passo, per una goccia di due millimetri di diametro.

## Primo passo: i dati {#dati}

Servono la densità dell'acqua, 1000 kg/m³, la densità dell'aria, circa {{rho|1}} kg/m³, l'accelerazione di gravità, {{g|2}} m/s², e la viscosità dell'aria, circa $2{,}05 \times 10^{-5}$ Pa·s. Il coefficiente di resistenza di una sfera, per i regimi in cui la resistenza è quadratica, vale circa 0,5. Le gocce vere, cadendo, si schiacciano un poco, e il coefficiente cresce; l'esempio usa il valore della sfera e ne discute l'effetto alla fine.

## Secondo passo: massa e sezione {#massa}

La goccia ha un raggio di un millimetro. Il suo volume è $\tfrac43\pi r^3$, e la sua massa

$$ m = \rho_\text{acqua}\,\tfrac{4}{3}\pi r^3 \approx {{md|2}} \times 10^{-6}\ \mathrm{kg} , $$

circa quattro milligrammi. La sezione perpendicolare al moto è un cerchio di raggio $r$, con un'area di circa {{ad|2}} millimetri quadrati.

## Terzo passo: un'ipotesi sul regime {#ipotesi}

Prima di scegliere la formula della resistenza bisogna decidere il regime, e la decisione si può verificare soltanto dopo il calcolo. Tomás ipotizza un regime quadratico, perché la goccia è grande rispetto a una gocciolina di nube e l'aria è densa. Se l'ipotesi è giusta, il numero di Reynolds calcolato con la velocità trovata dovrà risultare di qualche migliaio.

## Quarto passo: la velocità limite {#limite}

Alla velocità limite la resistenza eguaglia il peso:

$$ m g = \tfrac12\,\rho_\text{aria}\,C A\, v_\ell^2 . $$

Sostituendo la massa e la sezione di una sfera, il raggio si semplifica in parte, e resta una formula compatta:

$$ v_\ell = \sqrt{\frac{8\,\rho_\text{acqua}\, g\, r}{3\,\rho_\text{aria}\, C}} \approx {{v2|2}}\ \mathrm{m/s} . $$

La goccia arriva al suolo a circa un metro al secondo, la velocità di un passo tranquillo.

## Quinto passo: il controllo del regime {#controllo-regime}

Il numero di Reynolds, con la velocità trovata, il diametro della goccia e le proprietà dell'aria, vale

$$ Re = \frac{\rho_\text{aria}\, v_\ell\, d}{\eta} \approx {{re2|0}} . $$

È un valore di qualche migliaio, nel regime in cui la resistenza è quadratica e il coefficiente di una sfera vale circa 0,4 o 0,5. L'ipotesi del terzo passo regge, e il calcolo è coerente.

## Sesto passo: una correzione {#correzione}

L'aria del pianeta è abbastanza densa da produrre una spinta di galleggiamento apprezzabile: la goccia sposta un volume d'aria che pesa circa il 4 per cento del suo peso. La spinta riduce la forza netta verso il basso nella stessa proporzione, e la velocità limite, che dipende dalla radice della forza netta, si riduce di circa il 2 per cento, a circa {{v2b|2}} m/s. Sulla Terra la stessa correzione sarebbe di pochi decimillesimi, e nessuno la considera.

## Settimo passo: il confronto {#confronto}

La stessa formula, con la densità dell'aria terrestre, dà per la stessa goccia circa {{ve2|1}} m/s, un valore molto vicino a quello misurato da Ross Gunn e Gilbert Kinzer nel 1949, circa 6,5 m/s per le gocce di due millimetri. La concordanza è una verifica del modello: con un coefficiente di resistenza ragionevole, la formula quadratica descrive bene le gocce di questa dimensione.

Per gocce di dimensioni diverse, la velocità limite cresce con la radice del raggio. Una goccia di mezzo millimetro cade, su {{pianeta}}, a circa {{v05|2}} m/s; una di cinque millimetri a circa {{v5|2}} m/s. Le gocce molto grandi, però, si appiattiscono, si gonfiano come un paracadute e si spezzano, e sulla Terra quasi nessuna goccia supera i sei millimetri. Il modello sferico perde precisione proprio per le gocce più grandi.

## Ottavo passo: le risposte {#risposte}

La prima domanda dei coltivatori ha una risposta rassicurante. Le gocce di pioggia arrivano sul tetto delle serre a uno o due metri al secondo, cinque o sei volte più piano che sulla Terra, e il loro urto, con la stessa massa e una velocità molto minore, è debole. Le lastre del tetto possono essere più sottili di quelle di una serra terrestre esposta alla grandine.

La seconda domanda richiede un altro passaggio. Una goccia raggiunge la velocità limite in un tempo dell'ordine di $v_\ell/g$, circa {{tau|2}} s: un decimo di secondo. Nello stesso tempo, la goccia adegua anche la sua velocità orizzontale a quella dell'aria che la circonda, perché la resistenza la trascina finché non si muove insieme al vento. Per quasi tutta la caduta, quindi, la goccia viaggia orizzontalmente con il vento dei ventilatori e verticalmente alla sua velocità limite. Da un nebulizzatore alto due metri, la caduta dura circa {{dr|1}} s, e con un vento di un metro al secondo la goccia arriva a terra quasi due metri più in là. Tomás consiglia di abbassare i nebulizzatori o di spegnere i ventilatori durante l'irrigazione.

## Un passo in più: la cenere {#cenere}

Una settimana dopo, i coltivatori fanno a Tomás una terza domanda. Il lago di lava a ovest del porto, nelle sue fasi più attive, lancia in aria nuvole di cenere fine, e i granelli si depositano sulle serre per giorni. Quanto rimangono sospesi? Il metodo è lo stesso, con un'avvertenza: per i granelli di cenere i due regimi della resistenza si incontrano, e il terzo passo, l'ipotesi sul regime, diventa decisivo.

Un granello di cenere vulcanica ha una densità di circa 2500 kg/m³. Per un granello di cinque micrometri di raggio, l'ipotesi quadratica darebbe una velocità limite di circa {{cq|2}} m/s, e un numero di Reynolds di circa {{cqr|1}}: un valore troppo piccolo per il regime quadratico, che smentisce l'ipotesi. Con la legge di Stokes, adatta ai numeri di Reynolds piccoli, la velocità limite risulta di circa {{cs|1}} millimetri al secondo, con un numero di Reynolds di circa {{csr|3}}, questa volta coerente con l'ipotesi. Il controllo del quinto passo, in questo caso, cambia la risposta.

Un granello che cade a pochi millimetri al secondo impiega ore a scendere di qualche decina di metri, e il vento lo trasporta per chilometri. Per i granelli di cenere, l'aria densa del pianeta conta poco, perché la legge di Stokes ignora la densità del gas: sulla Terra la stessa cenere resterebbe sospesa per un tempo simile. Tomás consiglia di coprire le prese d'aria delle serre per tutto il tempo in cui il lago resta attivo, e un giorno ancora dopo.

## Esercizi {#esercizi}

::: esercizio La goccia schiacciata [medio]
Se la goccia di due millimetri, schiacciandosi, ha un coefficiente di resistenza di 0,6 invece di 0,5, di quanto cambia la sua velocità limite?
>>> soluzione
La velocità limite è proporzionale a $1/\sqrt{C}$. Con $C = 0{,}6$ diventa $\sqrt{0{,}5/0{,}6} \approx 0{,}913$ volte quella calcolata, circa 0,95 m/s.
:::

::: esercizio Il nebulizzatore più basso [base]
Un nebulizzatore è montato a 80 cm dal suolo, e il vento dei ventilatori vale 1,5 m/s. Di quanto si spostano le gocce di due millimetri prima di toccare terra?
>>> soluzione
La caduta dura circa $0{,}8/{{v2|2}}$ s, poco meno di 0,8 s, e lo spostamento orizzontale è circa $1{,}5 \times 0{,}77 \approx 1{,}2$ m.
:::
