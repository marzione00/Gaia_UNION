---
id: m03
titolo: Sommare e scomporre le onde
sottotitolo: Capitolo di campo nella bottega dell'avamposto dove la liutaia della colonia accorda gli strumenti, sulla sovrapposizione e l'interferenza, la riflessione agli estremi di una corda, le onde stazionarie e i modi normali, i battimenti, la scomposizione di un suono nelle sue armoniche e il campionamento, fino alle onde nelle acque libere fra i lastroni di banchisa, dove la velocità dipende dalla lunghezza d'onda
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: sovrapposizione e interferenza; riflessione; onde stazionarie e modi normali; colonne d'aria e armoniche; analisi di Fourier e campionamento; dispersione, velocità di fase e di gruppo
fonti: Libro della galassia, capitolo «Onde e sovrapposizione», paragrafi «Sovrapposizione, riflessione e onde stazionarie», «Onde reali: spettro, dispersione e impedenza» e «Onde, frequenze, analisi di Fourier e campionamento»; J. Fourier, Théorie analytique de la chaleur (Parigi, 1822)
c-vc: 2*0.65*196
c-tc: 0.0012*(2*0.65*196)^2
c-pi: 343/(4*0.5)
c-po: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/(4*0.5)
c-cp: sqrt(g*10/(2*pi))
c-ce: sqrt(9.81*10/(2*pi))
c-cg: sqrt(g*10/(2*pi))/2
---
## La bottega {#bottega}

L'avamposto sulla costa, a una giornata di rover da {{colonia}}, ospita la bottega di Mira Sandoval, tecnica delle serre e liutaia. Dentro il blocco pressurizzato, fra pezzi di legno coltivato nelle serre e bobine di corde, Mira costruisce violini, chitarre e flauti per la scuola della colonia. Davi Brandão la va a trovare con un portatile e un microfono, per registrare il suono degli strumenti e scomporlo. Mira gli propone di cominciare da una sola corda.

## Sommare due onde {#sovrapposizione}

Quando due onde attraversano lo stesso tratto di un mezzo, lo spostamento del mezzo è la somma degli spostamenti che le due onde produrrebbero da sole. È il [principio di sovrapposizione](unit:physics-17#s-5-10), valido per onde di ampiezza piccola, per le quali il mezzo risponde in modo lineare. Due impulsi che corrono su una corda in versi opposti si attraversano, si sommano per un istante e proseguono intatti, come se l'altro non ci fosse.

Due onde della stessa frequenza che si sovrappongono producono interferenza. Dove arrivano in fase, cresta su cresta, le ampiezze si sommano: interferenza costruttiva. Dove arrivano in opposizione, cresta su valle, si sottraggono: interferenza distruttiva. Mira mostra a Davi due altoparlanti, nella bottega, alimentati dallo stesso tono di 500 hertz: camminando lentamente davanti a essi, Davi attraversa zone in cui il suono è forte e zone in cui quasi sparisce. Il suono si annulla dove le distanze dai due altoparlanti differiscono di mezza lunghezza d'onda, o di un numero dispari di mezze lunghezze d'onda. Le cuffie antirumore dei piloti della colonia usano lo stesso principio: un microfono capta il rumore dei motori, e un altoparlante emette un'onda opposta che lo cancella vicino all'orecchio.

## Riflessione agli estremi {#riflessione}

Un impulso che arriva all'estremità di una corda si riflette e torna indietro. Se l'estremità è fissata, come una corda legata a un muro, l'impulso torna capovolto: la corda non può muoversi nel punto fisso, e la riflessione deve produrre lì uno spostamento opposto a quello dell'impulso in arrivo. Se l'estremità è libera, come una corda legata a un anello che scorre su un'asta senza attrito, l'impulso torna diritto. Davi lo aveva visto nel cortile della colonia, dove la gobba della fune tornava capovolta dalla carrucola fissa.

La riflessione avviene in generale a ogni confine fra mezzi diversi: fra una corda sottile e una spessa, fra l'aria e il casco di una tuta, fra la roccia e il ghiaccio. Parte dell'onda si riflette, parte passa; quanto si riflette dipende dalla differenza fra le impedenze dei due mezzi.

## Onde stazionarie e modi normali {#stazionarie}

Una corda di chitarra è fissata ai due estremi. Pizzicata, produce onde che corrono verso gli estremi, si riflettono, tornano indietro e si sovrappongono alle onde in arrivo. Per certe frequenze la sovrapposizione produce un disegno che resta fermo: punti che non si muovono mai, i nodi, e punti che oscillano con l'ampiezza massima, i ventri. È un'[onda stazionaria](unit:physics-17#s-5-10). Poiché gli estremi fissi sono nodi, la lunghezza $L$ della corda deve contenere un numero intero di mezze lunghezze d'onda, $L = n\lambda/2$, e le frequenze possibili sono

$$f_n = n\,\frac{v}{2L}, \qquad n = 1, 2, 3, \dots$$

Sono i modi normali della corda: la fondamentale, con $n = 1$, e le armoniche, multipli interi della fondamentale. La corda di sol di una chitarra di Mira, lunga 65 centimetri, è accordata a 196 hertz; le onde vi corrono quindi a $v = 2Lf$, circa {{vc|0}} m/s, e per una corda con una massa di 1,2 grammi per metro la tensione necessaria vale $T = \mu v^2$, circa {{tc|0}} newton. Le armoniche vibrano a 392, 588, 784 hertz, e così via.

Pizzicata in un punto, una corda vibra contemporaneamente in molti modi, con ampiezze diverse. Il suono che ne esce contiene la fondamentale e le armoniche, e le loro proporzioni, che dipendono da dove e come la corda è pizzicata e dalla forma dello strumento, determinano il timbro: la ragione per cui un violino e un flauto che suonano la stessa nota si distinguono.

## Le colonne d'aria {#colonne}

Anche l'aria in un tubo ha i suoi modi normali. In un flauto, aperto alle due estremità, le estremità sono ventri di spostamento, e le frequenze sono di nuovo multipli interi di $c/(2L)$. In un tubo chiuso a un'estremità, come una canna d'organo tappata o una bottiglia in cui si soffia, l'estremità chiusa è un nodo e quella aperta un ventre: la lunghezza contiene un numero dispari di quarti di lunghezza d'onda, e le frequenze sono $f_n = n\,c/(4L)$ con $n$ dispari. Mancano le armoniche pari, e il suono è più cupo.

Mira fa notare a Davi un fatto che i musicisti della colonia scoprono presto. Un tubo chiuso lungo mezzo metro suona, nell'aria dei blocchi, a circa {{pi|0}} hertz. Portato fuori, nell'aria del pianeta, suonerebbe a circa {{po|0}} hertz, perché la frequenza di una colonna d'aria è proporzionale alla velocità del suono: gli strumenti a fiato si accordano al chiuso, e cambiano nota all'aperto. Le corde, invece, mantengono la loro nota, perché dipendono dalla tensione e dalla massa della corda.

## Battimenti {#battimenti}

Mira accorda due corde all'unisono suonandole insieme. Quando le loro frequenze differiscono di poco, per esempio 440 e 443 hertz, il suono complessivo cresce e cala periodicamente, tre volte al secondo: sono i battimenti. Le due onde si trovano alternativamente in fase e in opposizione, e l'ampiezza della somma oscilla con una frequenza uguale alla differenza delle due frequenze. Quando i battimenti rallentano fino a sparire, le due corde sono accordate.

## Scomporre un suono {#fourier}

Davi registra la corda di sol e la fa analizzare al portatile, che mostra lo spettro del suono: una serie di picchi a 196, 392, 588 hertz e oltre, di altezza decrescente. Il calcolatore ha fatto all'inverso ciò che fa la corda: ha scritto il segnale registrato come somma di sinusoidi di frequenze diverse. L'idea risale a Joseph Fourier, che all'inizio dell'Ottocento, studiando la propagazione del calore, mostrò che una funzione periodica molto generale si può scrivere come somma di seni e coseni con frequenze multiple della fondamentale. L'[analisi di Fourier](unit:physics-17#s-0-37) è oggi lo strumento con cui si studiano i suoni, i terremoti, i segnali radio e le immagini.

Per analizzare il suono, il portatile ne misura il valore a intervalli regolari, decine di migliaia di volte al secondo, invece di registrarlo in modo continuo. È il campionamento, e ha una regola fondamentale. Per rappresentare correttamente una frequenza, bisogna campionarla almeno due volte per ciclo; se la frequenza di campionamento è minore del doppio della frequenza più alta presente, le frequenze troppo alte compaiono nello spettro travestite da frequenze più basse, un errore chiamato aliasing. Un registratore che campiona 8000 volte al secondo rappresenta bene i suoni fino a 4000 hertz; un tono di 5000 hertz comparirebbe nello spettro come un tono di 3000. Per questo i registratori filtrano le frequenze troppo alte prima di campionare.

## Le onde fra i lastroni {#dispersione}

Tornando alla colonia, il rover di Davi costeggia un canale d'acqua libera fra i lastroni della banchisa, aperto dal vento, dove si propagano onde. Sulla superficie di un'acqua profonda, la velocità delle onde dipende dalla loro lunghezza: le onde lunghe sono più veloci di quelle corte. Per onde di gravità in acqua profonda la velocità vale $c = \sqrt{g\lambda/(2\pi)}$, e un'onda lunga dieci metri corre, sul pianeta, a circa {{cp|2}} m/s, più veloce che sulla Terra, dove correrebbe a circa {{ce|2}} m/s, perché la gravità più forte la richiama più energicamente verso il basso.

Quando la velocità dipende dalla lunghezza d'onda, il mezzo si dice dispersivo, e compare una distinzione nuova. Un gruppo di onde, un treno limitato come quello sollevato da un sasso gettato nel canale, avanza con una velocità diversa da quella delle singole creste: la velocità di gruppo. Per le onde in acqua profonda la velocità di gruppo è la metà della velocità di fase. Davi osserva il fenomeno senza saperlo: nel treno di onde le creste nascono in coda, avanzano attraverso il gruppo e scompaiono in testa. L'energia viaggia con il gruppo, e a un lastrone lontano arriva alla velocità di gruppo, circa {{cg|2}} m/s.

## Riassunto {#riassunto}

Per onde di piccola ampiezza vale il principio di sovrapposizione: lo spostamento è la somma degli spostamenti delle singole onde, che si attraversano senza alterarsi e producono interferenza costruttiva o distruttiva. Un'onda si riflette agli estremi di una corda, capovolta se l'estremo è fisso, e a ogni confine fra mezzi di impedenza diversa. In una corda fissata agli estremi e in una colonna d'aria si formano onde stazionarie con frequenze multiple di una fondamentale, che determinano la nota e il timbro. Due frequenze vicine producono battimenti. Ogni segnale periodico si scompone in armoniche con l'analisi di Fourier, e per campionarlo bisogna superare il doppio della frequenza più alta. Nei mezzi dispersivi la velocità dipende dalla lunghezza d'onda, e l'energia viaggia con la velocità di gruppo.

## Domande di controllo {#controllo}

::: esercizio La terza armonica [base]
Quale frequenza ha la terza armonica della corda di sol a 196 Hz, e quanti nodi ha, estremi compresi?
>>> soluzione
$3 \times 196 = 588$ Hz, con quattro nodi: i due estremi e due punti interni, a un terzo e a due terzi della corda.
:::

::: esercizio Il flauto fuori dal blocco [medio]
Un flauto suona il la a 440 Hz dentro un blocco, dove il suono viaggia a 343 m/s. Che nota suonerebbe all'aperto, a parità di lunghezza?
>>> soluzione
La frequenza è proporzionale alla velocità del suono: $440 \times 260/343 \approx 334$ Hz, più di quattro semitoni sotto il la.
:::

::: esercizio L'aliasing [avanzato]
Un registratore campiona 10 000 volte al secondo. Un tono di 7000 Hz, che arriva senza filtro, a quale frequenza compare nello spettro?
>>> soluzione
Il limite è di 5000 Hz. Un tono di 7000 Hz compare ripiegato rispetto a quel limite, a $10\,000 - 7000 = 3000$ Hz.
:::
