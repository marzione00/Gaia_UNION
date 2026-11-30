---
id: m14
titolo: Quando il circuito diventa un'antenna
sottotitolo: Limiti discussi nella miniera abbandonata di Arlo, fra un vecchio argano con il suo trasformatore e chilometri di cavi lasciati nelle gallerie, per vedere dove smettono di valere le leggi semplici dei circuiti con bobine e condensatori: quando i fili diventano lunghi come le onde, quando la corrente scorre soltanto in superficie, quando il ferro si satura, quando una bobina si comporta da condensatore e quando la resistenza sparisce del tutto
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: induttanza e circuiti RL; corrente alternata e impedenza; oscillazioni LC; mutua induttanza e trasformatori; energia del campo magnetico; sondaggi a induzione
fonti: Libro della galassia, capitolo «Induzione, circuiti oscillanti e radio», paragrafi «Induttanza e circuiti RL», «L'energia del campo magnetico», «Corrente alternata e potenza» e «Ricevitori per la radioastronomia»
c-dcu50: 66/sqrt(50)
---
## L'argano abbandonato {#argano}

La miniera di Arlo fu chiusa quando il filone di rame si esaurì, e nelle sue gallerie a sud-est di {{colonia}} restano un grande argano elettrico con il suo trasformatore e chilometri di cavi appesi alle pareti. Duccio Vannini vi porta Matilde Rovelli per recuperare il rame del trasformatore, e approfitta del luogo per un discorso che rimanda da tempo. Matilde ha usato per mesi le formule dei circuiti con resistenze, bobine e condensatori. Duccio vuole mostrarle dove quelle formule smettono di essere vere.

## Fili lunghi come le onde {#onde}

Le leggi dei circuiti trattano ogni componente come un punto: la corrente che entra in un filo esce nello stesso istante dall'altra parte, e la tensione è la stessa lungo un filo ideale. È un'approssimazione, valida finché il circuito è piccolo rispetto alla lunghezza d'onda delle oscillazioni. A 50 hertz la lunghezza d'onda è di seimila chilometri, e qualunque impianto della colonia è minuscolo in confronto. A 100 megahertz è di tre metri, e un filo di mezzo metro smette di essere un semplice collegamento, perché la corrente lungo di esso cambia da un punto all'altro, il filo irradia energia nello spazio, e diventa un'antenna. È per questo, ricorda Duccio, che alla riga dell'idrogeno a 1420 megahertz i radiotelescopi usano cavità risonanti e guide d'onda invece di bobine e condensatori: i componenti sarebbero troppo piccoli, e i fili troppo lunghi.

I cavi delle gallerie di Arlo mostrano il caso opposto. Un cavo lungo due chilometri, a 50 hertz, è ancora corto rispetto alla lunghezza d'onda. Ma durante le tempeste del vento della stella, quando il campo al suolo cambia, il cavo e la roccia formano una spira gigantesca, e il campo elettrico indotto spinge correnti lente proprio come nelle reti elettriche della Terra.

## La corrente in superficie {#pelle}

Il secondo limite riguarda i fili stessi. In corrente continua la corrente si distribuisce uniformemente su tutta la sezione del conduttore. In corrente alternata, il campo magnetico variabile dentro il filo induce correnti parassite che si oppongono alla corrente al centro e la rafforzano in superficie: la corrente si concentra in uno strato esterno di spessore $\delta = \sqrt{2/(\mu_0\sigma\omega)}$, la stessa profondità di penetrazione dei sondaggi del sottosuolo. Nel rame vale circa 66 millimetri diviso la radice della frequenza in hertz: circa {{dcu50|1}} millimetri a 50 hertz, 66 micrometri a un megahertz, due micrometri a un gigahertz. A frequenze alte la resistenza di un filo cresce, perché la corrente usa soltanto una pellicola sottile. Per questo le bobine dei ricevitori sono spesso avvolte con un filo fatto di molti trefoli sottili, isolati e intrecciati, e i conduttori delle microonde sono argentati: conta soltanto la superficie.

## Il ferro che non obbedisce {#ferro}

Il trasformatore dell'argano ha un nucleo di ferro. Matilde ha imparato che l'induttanza dipende soltanto dalla geometria della bobina, e Duccio le ricorda che vale per una bobina nell'aria. Con un nucleo di ferro l'induttanza è migliaia di volte maggiore, ma non è più costante. Il ferro si magnetizza in proporzione al campo soltanto finché il campo è debole; oltre circa un tesla e mezzo o due si satura, e un aumento di corrente non produce più quasi nessun aumento di flusso. Un trasformatore che viene acceso nel momento sbagliato della sinusoide può portare il nucleo in saturazione per qualche ciclo, e assorbire una corrente molte volte maggiore di quella normale. Il ferro, inoltre, a ogni ciclo dissipa energia per isteresi, perché magnetizzarlo in un verso e poi nell'altro richiede un lavoro che non viene restituito. Le formule lineari dei circuiti valgono soltanto se il ferro lavora lontano dalla saturazione.

## La bobina che diventa condensatore {#parassita}

C'è un limite più sottile. Le spire di una bobina sono vicine fra loro, separate da un isolante sottile, e ogni coppia di spire vicine forma un piccolo condensatore. Insieme, queste capacità parassite si mettono in parallelo alla bobina. A bassa frequenza non contano. A una certa frequenza, detta di autorisonanza, l'induttanza della bobina e la sua capacità parassita risuonano fra loro, e sopra quella frequenza la bobina si comporta come un condensatore. Una bobina da 100 microhenry come quella della radio di Matilde, con qualche picofarad di capacità parassita, si autorisuona intorno a una decina di megahertz. Il produttore di un componente indica sempre questa frequenza, e un progettista attento non usa mai una bobina oltre quel limite.

## La resistenza che sparisce {#superconduttori}

Infine, il limite all'estremo opposto: i materiali superconduttori, che sotto una temperatura critica perdono del tutto la resistenza. Una corrente in una bobina superconduttrice chiusa su sé stessa circola per anni senza sorgente, e la costante di tempo $L/R$ diventa praticamente infinita. È il principio dei magneti dei tomografi a risonanza e dei grandi acceleratori. L'energia immagazzinata però è enorme, e se una parte della bobina perde la superconduttività, quella parte acquista di colpo una resistenza e l'energia si scarica lì. Nel settembre del 2008, pochi giorni dopo l'avvio del Large Hadron Collider, una giunzione elettrica difettosa fra due magneti cedette: l'arco elettrico che ne seguì perforò il contenitore dell'elio liquido, e la riparazione richiese più di un anno. Da allora ogni giunzione è sorvegliata e protetta da sistemi che scaricano l'energia dei magneti in grandi resistenze esterne in una frazione di secondo.

## I limiti del sondaggio {#sondaggio}

Prima di risalire, Duccio aggiunge un limite che riguarda Yuki Hasegawa e i suoi magnetometri. I sondaggi a induzione si interpretano con modelli in cui il sottosuolo è fatto di strati orizzontali uniformi, o di gusci sferici. Il sottosuolo vero ha vene, faglie e lenti di minerale, e le correnti indotte seguono le strade più conduttive, come in questa miniera dove i cavi abbandonati conducono molto più della roccia. Un conduttore allungato vicino alla stazione di misura può imitare uno strato profondo. Per questo Yuki usa più stazioni e confronta la direzione delle correnti indotte: se il sottosuolo fosse davvero fatto di strati uniformi, la risposta non dipenderebbe dalla direzione delle oscillazioni.

## Riassunto {#riassunto}

Le leggi dei circuiti a componenti concentrati valgono finché il circuito è piccolo rispetto alla lunghezza d'onda; oltre, i fili irradiano e servono cavità e guide d'onda. In corrente alternata la corrente si concentra in uno strato superficiale di spessore $\sqrt{2/(\mu_0\sigma\omega)}$, e la resistenza cresce con la frequenza. Il ferro moltiplica l'induttanza ma si satura e dissipa per isteresi, rendendo il circuito non lineare. Le capacità fra le spire fanno risuonare una bobina con sé stessa, e sopra quella frequenza la bobina si comporta da condensatore. Nei superconduttori la resistenza sparisce e l'energia immagazzinata va protetta. I sondaggi a induzione presuppongono un sottosuolo regolare, che la realtà spesso smentisce.

## Domande di controllo {#controllo}

::: esercizio La lunghezza d'onda [base]
Quale lunghezza d'onda corrisponde a 50 Hz, a 100 MHz e a 1420 MHz?
>>> soluzione
$\lambda = c/f$: $3{,}0\times10^{8}/50 = 6{,}0\times10^{6}$ m, cioè 6000 km; $3{,}0$ m; circa 21 cm.
:::

::: esercizio Lo strato di corrente [medio]
Calcola la profondità di penetrazione nel rame, con $\sigma = 5{,}8\times10^{7}$ S/m, a 50 Hz e a 1,0 MHz.
>>> soluzione
A 50 Hz: $\delta = \sqrt{2/(4\pi\times10^{-7}\times5{,}8\times10^{7}\times314)} \approx 9{,}3$ mm. A 1,0 MHz la frequenza è ventimila volte maggiore e $\delta$ diventa $\sqrt{20\,000} \approx 141$ volte più piccola, circa 66 µm.
:::

::: esercizio L'autorisonanza [avanzato]
Una bobina da 100 µH ha una capacità parassita di 3,0 pF. A quale frequenza si autorisuona? Fino a quale frequenza la useresti nella radio di Matilde?
>>> soluzione
$f = 1/(2\pi\sqrt{10^{-4}\times3{,}0\times10^{-12}}) = 1/(2\pi\times1{,}73\times10^{-8}) \approx 9{,}2$ MHz. Conviene restare ben sotto, a qualche megahertz, dove la capacità parassita è piccola rispetto a quella del condensatore di sintonia.
:::
