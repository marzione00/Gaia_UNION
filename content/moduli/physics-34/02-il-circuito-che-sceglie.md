---
id: m02
titolo: Il circuito che sceglie
sottotitolo: Capitolo di campo nell'osservatorio di Palo, dove una fila di antenne a dipolo stese sulla regolite ascolta il cielo a frequenze che sulla Terra la ionosfera respinge, per capire come una bobina e un condensatore oscillano scambiandosi l'energia, perché un circuito risonante amplifica una sola frequenza fra migliaia, che cosa misura il fattore di qualità e come una supereterodina porta un segnale debolissimo fino all'orecchio
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:osservatorio
concetti: oscillazioni LC; risonanza e fattore di qualità; corrente alternata e impedenza; ricevitori radio
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Oscillazioni LC», «Smorzamento e risonanza», «Corrente alternata e potenza» e «Ricevitori per la radioastronomia»
c-fmin: 1/(2*pi*sqrt(10e-6*500e-12))/1e6
c-fmax: 1/(2*pi*sqrt(10e-6*20e-12))/1e6
---
## Le antenne sulla piana {#antenne}

L'osservatorio di Palo fu costruito dalla prima spedizione per studiare la stella con la luce visibile, e abbandonato quando un impatto di meteorite ne sfondò la cupola. Tiziana Moretto lo sta rimettendo in funzione con uno scopo diverso. Sulla piana intorno alla cupola ha steso centinaia di antenne a dipolo, due fili di rame lunghi qualche metro ciascuno, appoggiati su paletti bassi e collegati a una cabina interrata. Matilde Rovelli la raggiunge in tuta, con in mano la radio che sta costruendo per la scuola della colonia. Tiziana le spiega perché ha scelto proprio {{pianeta}}. Sulla Terra la ionosfera, lo strato di gas ionizzato dell'alta atmosfera, riflette verso lo spazio le onde radio sotto qualche megahertz, e il cielo a quelle frequenze resta invisibile da terra. Qui mancano l'aria e la ionosfera. L'unico limite è il plasma del vento della stella, che respinge soltanto le onde sotto una quarantina di chilohertz. Dalla piana di Palo si sente il cielo da quella frequenza in su.

## La bobina e il condensatore {#lc}

Il cuore della radio di Matilde, come di ogni ricevitore, è un circuito formato da una bobina e da un condensatore. Tiziana le chiede di immaginare il condensatore carico, collegato di colpo alla bobina. Il condensatore comincia a scaricarsi attraverso la bobina, e la corrente cresce; l'energia passa dal campo elettrico del condensatore al campo magnetico della bobina. Quando il condensatore è scarico la corrente è massima, e per l'inerzia della bobina, che si oppone alle variazioni di corrente, continua a scorrere e ricarica il condensatore con polarità opposta. Poi il processo si ripete al contrario. L'energia oscilla fra i due campi come quella di una massa su una molla oscilla fra energia cinetica ed energia elastica. La carica sul condensatore soddisfa l'equazione

$$L\,\frac{d^2q}{dt^2} + \frac{q}{C} = 0,$$

la stessa di un oscillatore armonico, con l'induttanza $L$ al posto della massa e l'inverso della capacità al posto della costante elastica. La pulsazione e la frequenza valgono

$$\omega_0 = \frac{1}{\sqrt{LC}}, \qquad f_0 = \frac{1}{2\pi\sqrt{LC}}.$$

La bobina di Matilde ha un'induttanza di 10 microhenry, e il suo condensatore variabile va da 20 a 500 picofarad. Matilde calcola che la radio si sintonizza fra circa {{fmin|2}} e {{fmax|1}} megahertz. Quadruplicando la capacità la frequenza si dimezza.

## Il circuito che perde energia {#smorzamento}

Un circuito reale contiene sempre una resistenza, quella del filo della bobina e dei collegamenti, che a ogni ciclo trasforma in calore una parte dell'energia. Le oscillazioni si smorzano, con un'ampiezza che cala come $e^{-Rt/(2L)}$. Per misurare quanto è buono un circuito si usa il **fattore di qualità**,

$$Q = \frac{1}{R}\sqrt{\frac{L}{C}},$$

che vale $2\pi$ volte l'energia immagazzinata divisa per l'energia persa in un ciclo. Con 10 microhenry, 100 picofarad e 5 ohm di resistenza Matilde trova $Q$ di circa 63: il circuito compie decine di oscillazioni prima di perdere gran parte della sua energia.

## La risonanza {#risonanza}

Il compito della radio è rispondere ai segnali che l'antenna raccoglie, migliaia di stazioni e di sorgenti cosmiche a frequenze diverse, tutte insieme. Tiziana spiega che cosa succede quando una forza elettromotrice sinusoidale di frequenza $f$ spinge il circuito. La corrente oscilla alla frequenza imposta, con un'ampiezza grande quando $f$ è vicina alla frequenza propria $f_0$ e piccola quando ne è lontana. È la **risonanza**, la stessa di un'altalena spinta al ritmo giusto. La banda di frequenze in cui la risposta è grande ha una larghezza di circa $f_0/Q$. Con $f_0$ di circa 5 megahertz e $Q$ di 63, la banda è larga circa 80 chilohertz: il circuito sceglie i segnali di quella banda e attenua tutti gli altri. Un circuito con $Q$ più alto sceglie una banda più stretta, ed è più selettivo.

## Reattanza e impedenza {#impedenza}

Per descrivere la risonanza con i numeri, Tiziana introduce le grandezze della corrente alternata. Una bobina si oppone a una corrente alternata con una **reattanza** $X_L = \omega L$, che cresce con la frequenza; un condensatore con una reattanza $X_C = 1/(\omega C)$, che cala con la frequenza. In un circuito con resistenza, bobina e condensatore in serie, l'ampiezza della corrente vale la forza elettromotrice divisa per l'**impedenza**

$$Z = \sqrt{R^2 + (X_L - X_C)^2},$$

e la corrente è sfasata rispetto alla tensione. Alla frequenza propria le due reattanze sono uguali e si compensano: l'impedenza si riduce alla sola resistenza, e la corrente è massima e in fase con la tensione. Matilde calcola le reattanze a 5 megahertz: circa 314 ohm per la bobina, circa 318 ohm per il condensatore da 100 picofarad. Quasi uguali: il circuito è vicino alla risonanza. Poco più in alto, a 5,5 megahertz, la differenza è di una sessantina di ohm, e la corrente scende a meno di un decimo del massimo.

## La supereterodina {#supereterodina}

Nella cabina interrata Tiziana mostra a Matilde il ricevitore dell'osservatorio. Il segnale delle sorgenti cosmiche è un rumore debolissimo, più debole del rumore termico prodotto dagli stessi componenti del ricevitore. Per estrarlo, gli amplificatori d'ingresso sono raffreddati a temperature molto basse, e su {{pianeta}}, dove la notte la superficie scende sotto i cento gradi sotto zero, basta una buona schermatura termica. Poi il segnale viene mescolato con quello di un oscillatore locale, un circuito risonante di frequenza nota e stabile. Il mescolatore produce la differenza fra le due frequenze, che cade in una banda intermedia fissa, dove si filtra e si amplifica con circuiti costruiti una volta per tutte. È il principio della **supereterodina**: cambiando la frequenza dell'oscillatore locale si cambia la frequenza ricevuta, e il resto del ricevitore resta lo stesso. Nelle radio commerciali la frequenza intermedia vale spesso 455 chilohertz: per ricevere 5,03 megahertz l'oscillatore locale lavora a 5,485. Oggi la banda intermedia viene digitalizzata, e il calcolatore divide lo spettro in milioni di canali.

## Antenne corte per onde lunghe {#corte}

Matilde osserva che le antenne di Palo sono corte. Un dipolo risuona quando è lungo circa mezza lunghezza d'onda, e a 5 megahertz la lunghezza d'onda è di 60 metri: un dipolo risonante dovrebbe essere lungo una trentina di metri, e a 500 chilohertz trecento. Tiziana le spiega la scelta. A queste frequenze il cielo stesso è rumoroso: l'emissione della Galassia è così intensa che anche un'antenna corta, poco efficiente, ne raccoglie abbastanza da superare il rumore del ricevitore. Un'antenna più lunga raccoglierebbe più segnale e più rumore del cielo nella stessa proporzione, lasciando il rapporto fra i due come prima. Il limite della misura, a queste frequenze, è il cielo, e la parte difficile del lavoro è il ricevitore, che deve sopportare segnali forti senza saturarsi. Le antenne corte, inoltre, rispondono in modo simile su una banda molto larga, e centinaia di esse, collegate da un calcolatore che somma i segnali con i ritardi giusti, formano un unico grande strumento che può puntare in direzioni diverse senza muovere un filo. È lo stesso principio della rete europea LOFAR, che sulla Terra lavora sopra la decina di megahertz con decine di migliaia di antenne sparse in diversi paesi.

## Che cosa si sente da Palo {#cielo}

Tiziana mette in cuffia a Matilde il segnale di un'antenna sintonizzata a qualche megahertz. Si sente un fruscio continuo, che cresce lentamente mentre la regione centrale della Galassia sale sull'orizzonte: è l'emissione degli elettroni che spiraleggiano nei campi magnetici della Galassia, la stessa che Karl Jansky scoprì sulla Terra nel 1932. Ogni tanto il fruscio è interrotto da un fischio che scende di frequenza in pochi secondi: un lampo radio della stella, prodotto da elettroni lanciati verso l'esterno da un brillamento, che attraversano strati di plasma sempre meno densi ed emettono a frequenze sempre più basse. Sulla Terra la parte più bassa di quei fischi resta sopra la ionosfera; qui arriva fino alle antenne. Matilde chiede se la sua radio possa sentire lo stesso. Tiziana le risponde che sì, con un'antenna abbastanza lunga e un circuito abbastanza selettivo.

## I lampi che annunciano le tempeste {#tempeste}

Prima di rientrare, Tiziana mostra a Matilde un tracciato di qualche giorno prima: un lampo radio che scendeva di frequenza molto più lentamente degli altri, in decine di minuti invece che in secondi. Era prodotto da un'onda d'urto che una nube di plasma, lanciata dalla stella, spingeva davanti a sé attraverso la corona: man mano che l'onda avanzava, incontrava plasma meno denso ed emetteva a frequenze più basse. Dalla rapidità della discesa si ricava la velocità della nube, e la colonia riceve così un avviso con un giorno di anticipo, prima che la nube investa il pianeta senza magnetosfera.

## Riassunto {#riassunto}

Un circuito con una bobina e un condensatore oscilla scambiando energia fra campo elettrico e campo magnetico, con frequenza $f_0 = 1/(2\pi\sqrt{LC})$, come un oscillatore armonico. La resistenza smorza le oscillazioni; il fattore di qualità $Q = \sqrt{L/C}/R$ misura quante oscillazioni sopravvivono. Spinto da una forza elettromotrice sinusoidale, il circuito risponde molto vicino a $f_0$, in una banda larga circa $f_0/Q$. In corrente alternata la bobina ha reattanza $\omega L$, il condensatore $1/(\omega C)$, e l'impedenza vale $\sqrt{R^2 + (X_L - X_C)^2}$; alla risonanza le reattanze si compensano. La supereterodina porta il segnale a una frequenza intermedia fissa. Senza ionosfera, su {{pianeta}} il cielo radio si osserva fino a una quarantina di chilohertz.

## Domande di controllo {#controllo}

::: esercizio La frequenza della radio [base]
Quale frequenza di risonanza ha un circuito con 10 µH e 100 pF?
>>> soluzione
$f_0 = 1/(2\pi\sqrt{10^{-5}\times10^{-10}}) = 1/(2\pi\times3{,}16\times10^{-8}) \approx 5{,}03$ MHz.
:::

::: esercizio La banda del circuito [medio]
Con 10 µH, 100 pF e 5,0 Ω, quanto vale il fattore di qualità e quanto è larga la banda di risonanza?
>>> soluzione
$Q = \sqrt{10^{-5}/10^{-10}}/5{,}0 = 316/5{,}0 \approx 63$, e la banda vale $f_0/Q \approx 5{,}03/63 \approx 0{,}080$ MHz, cioè circa 80 kHz.
:::

::: esercizio Fuori risonanza [avanzato]
A 5,5 MHz, con gli stessi componenti, quanto valgono le due reattanze e l'impedenza? Di quanto si riduce la corrente rispetto alla risonanza, a parità di tensione?
>>> soluzione
$X_L = 2\pi\times5{,}5\times10^{6}\times10^{-5} \approx 346$ Ω, $X_C = 1/(2\pi\times5{,}5\times10^{6}\times10^{-10}) \approx 289$ Ω, e $Z = \sqrt{25 + 57^2} \approx 57$ Ω. Alla risonanza $Z = 5$ Ω: la corrente si riduce di circa undici volte.
:::
