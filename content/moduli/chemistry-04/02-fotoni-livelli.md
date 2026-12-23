---
id: m02
titolo: Fotoni e livelli
sottotitolo: Dalla costante di Planck all'effetto fotoelettrico, dalla mole di fotoni al modello di Bohr, con i pannelli e le fotocellule del campo di {{pianeta}}
tipo: capitolo
livello: applica
minuti: 65
luogo: sito:campo
concetti: fotoni ed energia di Planck; effetto fotoelettrico; energia di una mole di fotoni; modello di Bohr; livelli energetici e transizioni; energia di ionizzazione
fonti: M. Planck, Ueber das Gesetz der Energieverteilung im Normalspectrum, Annalen der Physik 309 (1901) 553-563; A. Einstein, Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt, Annalen der Physik 322 (1905) 132-148; N. Bohr, On the constitution of atoms and molecules, Philosophical Magazine 26 (1913) 1-25; Libro della galassia, capitolo «Livelli atomici e spettri», sezioni «La luce come flusso di fotoni», «Il modello di Bohr», «Successi e limiti del modello di Bohr»
c-wien: 2.8978e6/teff
c-ev: 1239.84/wien
c-kj: 119627/wien
---
## Il campo dei pannelli {#campo}

A qualche chilometro da {{colonia}} un campo di pannelli solari alimenta le pompe di un pozzo e una piccola stazione meteorologica. Raffaele Gentile vi porta ogni anno la sua classe, con una cassetta di strumenti: una fotocellula a vuoto recuperata da un vecchio contatore, tre diodi luminosi di colori diversi, un voltmetro. La lezione comincia con una domanda che sembra banale. Perché un pannello solare produce elettricità alla luce della stella e nessuna alla luce di una stufa accesa, che pure scalda la mano molto di più?

La risposta richiede di abbandonare l'idea che la luce sia soltanto un'onda. Nel modulo precedente la luce si è comportata come un'onda in ogni esperimento: si diffrange in un reticolo, interferisce, ha una lunghezza d'onda misurabile. Quando però scambia energia con la materia, quando viene emessa o assorbita da un atomo o strappa un elettrone a un metallo, la luce si comporta come un flusso di pacchetti di energia. Il pannello del campo, la fotocellula della cassetta e le righe dell'idrogeno raccontano la stessa storia da tre lati diversi.

## Il problema del corpo nero {#planck}

La storia comincia con il corpo nero. Alla fine dell'Ottocento la fisica classica sapeva calcolare come un corpo caldo dovrebbe distribuire la sua emissione fra le lunghezze d'onda, e il risultato era assurdo: l'intensità sarebbe cresciuta senza limiti verso l'ultravioletto, e qualsiasi oggetto tiepido avrebbe dovuto irradiare una quantità infinita di energia. Le misure mostravano invece una curva con un massimo, quello della legge di Wien.

Nel 1900 Max Planck ottenne la curva giusta con un'ipotesi che lui stesso considerava un espediente matematico: la materia scambia energia con la radiazione soltanto in multipli interi di una quantità minima, proporzionale alla frequenza,

$$E = h\nu.$$

La costante $h$, oggi chiamata costante di Planck, vale $6{,}626\,070\,15\cdot10^{-34}\un{J\,s}$. Dal 2019 il suo valore è esatto per definizione, perché il Sistema internazionale lo usa per definire il chilogrammo. Il numero è piccolissimo, e per questo i pacchetti di energia passano inosservati nella vita quotidiana: una lampada da pochi watt emette miliardi di miliardi di pacchetti al secondo.

## L'effetto fotoelettrico {#fotoelettrico}

La fotocellula della cassetta contiene una superficie di potassio in un'ampolla vuota, di fronte a un elettrodo. Quando la luce colpisce il potassio, alcuni elettroni ne escono e raggiungono l'elettrodo: nel circuito passa una corrente. Gli esperimenti di fine Ottocento avevano stabilito tre fatti che la teoria ondulatoria non sapeva spiegare. Al di sotto di una frequenza di soglia, caratteristica del metallo, la luce non estrae alcun elettrone, per quanto sia intensa. Al di sopra della soglia gli elettroni escono subito, anche con una luce debolissima. L'energia cinetica massima degli elettroni cresce con la frequenza, mentre l'intensità della luce cambia soltanto il loro numero.

Nel 1905 Albert Einstein prese l'ipotesi di Planck alla lettera: la luce stessa è fatta di quanti di energia $h\nu$, che oggi si chiamano fotoni. Ogni fotone cede tutta la sua energia a un singolo elettrone. Una parte, il lavoro di estrazione $\varphi$, serve a liberare l'elettrone dal metallo; il resto diventa energia cinetica:

$$K_\mathrm{max} = h\nu - \varphi.$$

Per il potassio $\varphi$ vale circa 2,29 elettronvolt, e la soglia cade a circa 541 nanometri. Con il diodo rosso della cassetta, a 630 nanometri, il voltmetro resta fermo. Con il diodo verde, a 520 nanometri, compare una corrente debole. Con il diodo viola, a 405 nanometri, gli elettroni escono con un'energia cinetica massima di circa 0,77 elettronvolt. Robert Millikan, che diffidava dell'ipotesi di Einstein, la verificò con grande precisione fra il 1914 e il 1916 e ne ricavò un valore di $h$ in ottimo accordo con quello di Planck.

Il pannello del campo funziona in modo simile, con una differenza: gli elettroni restano nel silicio e vengono spinti nel circuito. Anche il silicio ha una soglia, di circa 1,12 elettronvolt, che corrisponde a circa 1100 nanometri. I fotoni della stella, in gran parte visibili, la superano; quelli della stufa, quasi tutti a lunghezze d'onda infrarosse molto maggiori, restano sotto. Ecco perché il calore della stufa non produce corrente.

::: figura libro-fotoelettrico
{"w":640,"h":285,"items":[{"t":"axes","o":[70,250],"x":[560,"frequenza (10¹⁴ Hz)"],"y":[220,"energia cinetica massima (eV)"],"sx":26,"sy":50,"xt":[[5,"5"],[10,"10"],[15,"15"]],"yt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"]]},{"t":"plot","o":[70,250],"sx":26,"sy":50,"pts":[[5.561,0],[15.5,4.11]],"c":"force"},{"t":"text","p":[479.0,48.5],"s":"φ = 2,30 eV","c":"force","size":12,"a":"start"},{"t":"text","p":[210.6,242],"s":"ν₀ = 5,6","c":"force","size":11,"a":"end"},{"t":"plot","o":[70,250],"sx":26,"sy":50,"pts":[[10.881,0],[15.5,1.91]],"c":"force2"},{"t":"text","p":[479.0,158.5],"s":"φ = 4,50 eV","c":"force2","size":12,"a":"start"},{"t":"text","p":[348.9,242],"s":"ν₀ = 10,9","c":"force2","size":11,"a":"end"}]}
---
Energia cinetica massima degli elettroni emessi in funzione della frequenza della luce, per due metalli con lavori di estrazione diversi. Le rette sono parallele, perché la loro pendenza è la costante di Planck; la soglia $\nu_0$, in unità di $10^{14}\un{Hz}$, dipende dal metallo.
:::

## L'elettronvolt e la mole di fotoni {#mole-fotoni}

L'energia di un fotone si calcola da $E = h\nu = hc/\lambda$. Al massimo dello spettro della stella di {{pianeta}}, intorno a {{wien|0}} nanometri, un fotone porta circa {{ev|2}} elettronvolt, cioè circa $3{,}9\cdot10^{-19}$ joule. L'elettronvolt è l'energia che un elettrone acquista attraversando una differenza di potenziale di un volt, $1{,}602\,176\,634\cdot10^{-19}$ joule, ed è l'unità naturale per i fotoni e per i livelli degli atomi.

Il chimico preferisce ragionare per moli. Moltiplicando l'energia di un fotone per la costante di Avogadro si ottiene l'energia di una mole di fotoni: per la luce di {{wien|0}} nanometri circa {{kj|0}} kilojoule per mole. Una relazione comoda lega le due unità: un elettronvolt per particella corrisponde a 96,485 kilojoule per mole. Il confronto con le energie dei legami chimici, che vanno da circa 150 a circa 500 kilojoule per mole, spiega molte cose. I fotoni visibili hanno energie dello stesso ordine dei legami più deboli; quelli ultravioletti, intorno ai 300 nanometri, portano circa 400 kilojoule per mole e possono rompere un legame fra due atomi di carbonio; quelli infrarossi, a dieci micrometri, ne portano appena dodici e si limitano a far vibrare le molecole. Per questo l'ultravioletto scolora i tessuti e invecchia le plastiche del campo, mentre l'infrarosso le scalda soltanto.

## Il modello di Bohr {#bohr}

Restavano da spiegare le righe dell'idrogeno. Nel 1913 Niels Bohr applicò l'idea dei quanti all'atomo nucleare che Ernest Rutherford aveva appena proposto, con un protone al centro e un elettrone attorno. Il modello si regge su tre postulati. L'elettrone percorre orbite circolari, ma soltanto quelle in cui il momento angolare è un multiplo intero di $\hbar = h/2\pi$. Su queste orbite permesse l'elettrone non irraggia, contro quanto prevede l'elettromagnetismo classico. L'atomo emette o assorbe luce soltanto quando l'elettrone salta da un'orbita permessa a un'altra, e il fotone porta esattamente la differenza di energia fra le due.

Dalla condizione sul momento angolare e dall'equilibrio fra attrazione elettrica e moto circolare si ricavano raggi ed energie delle orbite:

$$r_n = n^2 a_0,\qquad E_n = -\frac{13{,}6\un{eV}}{n^2},\qquad n = 1, 2, 3, \dots$$

dove $a_0 \simeq 52{,}9$ picometri è il raggio di Bohr. Le energie sono negative perché lo zero corrisponde all'elettrone libero e fermo lontano dal nucleo: un elettrone legato ha meno energia, e per liberarlo bisogna fornirne. Lo stato con $n = 1$ è lo stato fondamentale, gli altri sono stati eccitati.

## Le righe come salti {#salti}

Con i livelli di Bohr la formula di Rydberg diventa una conseguenza. Quando l'elettrone scende dal livello $n_2$ al livello $n_1$, il fotone emesso ha energia

$$\frac{hc}{\lambda} = E_{n_2} - E_{n_1} = 13{,}6\un{eV}\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right).$$

Per il salto da $n = 3$ a $n = 2$ la differenza vale circa 1,89 elettronvolt, e la lunghezza d'onda circa 656 nanometri: la riga rossa di Balmer. Le serie di Lyman, di Balmer e di Paschen corrispondono ai salti che terminano rispettivamente sul primo, sul secondo e sul terzo livello. La costante di Rydberg, che Balmer e Rydberg avevano ricavato dalle misure, si poteva ora calcolare dalla massa e dalla carica dell'elettrone, dalla costante di Planck e dalla velocità della luce, e il valore calcolato coincideva con quello misurato.

Il modello spiega anche la regola di Kirchhoff. Un atomo può assorbire un fotone soltanto se la sua energia porta l'elettrone esattamente da un livello a un altro: gli stessi salti che in emissione danno le righe brillanti danno in assorbimento le righe scure. In un gas di idrogeno freddo quasi tutti gli atomi stanno nello stato fondamentale, e lo spettro di assorbimento mostra soltanto la serie di Lyman, che parte da quel livello. Le righe di Balmer nello spettro della stella richiedono atomi già eccitati al secondo livello, cioè un gas di migliaia di gradi: la loro intensità è un termometro per l'atmosfera della stella.

::: figura libro-livelli
{"w":680,"h":405,"items":[{"t":"line","p":[60,40,560,40],"c":"muted","dash":true,"w":1.2},{"t":"text","p":[566,44],"s":"∞ (0 eV)","c":"muted","size":12,"a":"start"},{"t":"line","p":[60,366.4,560,366.4],"c":"ax","w":2},{"t":"text","p":[566,370.4],"s":"n = 1  (-13,6 eV)","c":"ax","size":12,"a":"start"},{"t":"line","p":[60,121.6,560,121.6],"c":"ax","w":2},{"t":"text","p":[566,125.6],"s":"n = 2  (-3,4 eV)","c":"ax","size":12,"a":"start"},{"t":"line","p":[60,76.3,560,76.3],"c":"ax","w":2},{"t":"text","p":[566,80.3],"s":"n = 3  (-1,51 eV)","c":"ax","size":12,"a":"start"},{"t":"line","p":[60,60.4,560,60.4],"c":"ax","w":2},{"t":"text","p":[566,64.4],"s":"n = 4  (-0,85 eV)","c":"ax","size":12,"a":"start"},{"t":"line","p":[60,53.1,560,53.1],"c":"ax","w":1.6},{"t":"line","p":[60,49.1,560,49.1],"c":"ax","w":1.6},{"t":"arrow","p":[90,121.6,90,364.4],"c":"accent","w":2,"head":8},{"t":"arrow","p":[108,76.3,108,364.4],"c":"accent","w":2,"head":8},{"t":"arrow","p":[126,60.4,126,364.4],"c":"accent","w":2,"head":8},{"t":"arrow","p":[144,53.1,144,364.4],"c":"accent","w":2,"head":8},{"t":"arrow","p":[260,76.3,260,119.6],"c":"force","w":2,"head":8},{"t":"arrow","p":[278,60.4,278,119.6],"c":"force","w":2,"head":8},{"t":"arrow","p":[296,53.1,296,119.6],"c":"force","w":2,"head":8},{"t":"arrow","p":[314,49.1,314,119.6],"c":"force","w":2,"head":8},{"t":"arrow","p":[420,60.4,420,74.3],"c":"force4","w":2,"head":8},{"t":"arrow","p":[438,53.1,438,74.3],"c":"force4","w":2,"head":8},{"t":"arrow","p":[456,49.1,456,74.3],"c":"force4","w":2,"head":8},{"t":"text","p":[117,388.35200000000003],"s":"Lyman (UV)","c":"accent","size":12},{"t":"text","p":[287,143.6],"s":"Balmer (visibile)","c":"force","size":12},{"t":"text","p":[438,98.264],"s":"Paschen (IR)","c":"force4","size":12}]}
---
I livelli energetici dell'atomo di idrogeno e le transizioni delle prime tre serie spettrali. Le transizioni verso $n=1$ hanno energie grandi e cadono nell'ultravioletto; quelle verso $n=2$ cadono nel visibile; quelle verso $n=3$ nell'infrarosso. I livelli si infittiscono verso lo zero, che corrisponde all'elettrone libero.
:::

## L'energia di ionizzazione {#ionizzazione}

Portare l'elettrone dallo stato fondamentale fino all'infinito richiede 13,6 elettronvolt: è l'energia di ionizzazione dell'idrogeno. Per una mole di atomi corrisponde a circa 1312 kilojoule, esattamente il valore misurato con metodi indipendenti. Il modello vale anche per gli ioni che hanno un solo elettrone attorno a un nucleo di carica $Ze$, come lo ione elio $\mathrm{He^+}$ o lo ione litio $\mathrm{Li^{2+}}$: le energie diventano $E_n = -13{,}6\un{eV}\cdot Z^2/n^2$, e l'energia di ionizzazione dello ione elio vale circa 54,4 elettronvolt, quattro volte quella dell'idrogeno. Una carica doppia del nucleo lega l'elettrone in un'orbita due volte più stretta e con un'energia quattro volte maggiore.

## Contare le righe {#contare}

Un atomo eccitato fino al livello $n$ può tornare allo stato fondamentale in molti modi: con un solo salto, oppure passando per livelli intermedi. Ogni coppia di livelli dà una riga diversa, e le coppie che si possono formare con $n$ livelli sono $n(n-1)/2$. Un gas di idrogeno eccitato fino al quinto livello emette quindi dieci righe diverse, distribuite fra ultravioletto, visibile e infrarosso. Il principio di combinazione di Ritz trova qui la sua spiegazione: due salti consecutivi, da 3 a 2 e da 2 a 1, portano in tutto la stessa energia del salto diretto da 3 a 1, e i numeri d'onda delle due righe si sommano in quello della terza.

## Successi e limiti {#limiti}

Il modello di Bohr ebbe successi impressionanti. Calcolava la costante di Rydberg, prevedeva l'energia di ionizzazione dell'idrogeno, attribuiva allo ione elio una serie di righe osservate nelle stelle. Nello stesso 1913 Henry Moseley misurò le frequenze dei raggi X emessi dagli elementi e trovò che crescono con il quadrato di un numero intero, il numero atomico: l'ordine della tavola periodica diventava l'ordine delle cariche dei nuclei.

I limiti erano altrettanto chiari. Il modello fallisce già per l'elio neutro, con due elettroni. Non prevede l'intensità delle righe, la loro suddivisione in componenti vicine né il loro sdoppiamento in un campo magnetico. Soprattutto, mescola leggi classiche e postulati quantistici in modo incoerente: l'elettrone segue la meccanica di Newton finché si tratta di girare, e viola l'elettromagnetismo quando si tratta di irraggiare. Le orbite stesse, come mostrerà il modulo seguente, sono un'immagine che la meccanica quantistica ha dovuto abbandonare. Restano invece i livelli di energia e i salti fra di essi, che sono la chiave di tutta la spettroscopia.

## Esercizi {#esercizi}

::: esercizio Il diodo viola [base]
Calcola l'energia di un fotone di 405 nanometri in elettronvolt e l'energia di una mole di questi fotoni in kilojoule.
>>> soluzione
$E = 1239{,}84/405 \approx 3{,}06$ elettronvolt; per mole $3{,}06 \times 96{,}485 \approx 295$ kilojoule.
:::

::: esercizio La soglia del cesio [medio]
Il cesio ha un lavoro di estrazione di circa 2,14 elettronvolt. Calcola la lunghezza d'onda di soglia. La fotocellula si accenderebbe con il diodo verde da 520 nanometri? Con quale energia cinetica massima uscirebbero gli elettroni?
>>> soluzione
$\lambda_0 = 1239{,}84/2{,}14 \approx 579$ nanometri. Il diodo verde la supera: i fotoni hanno 2,38 elettronvolt, e l'energia cinetica massima vale circa 0,24 elettronvolt.
:::

::: esercizio Una riga dello ione elio [avanzato]
Calcola l'energia e la lunghezza d'onda del fotone emesso dallo ione elio quando l'elettrone scende dal quarto al terzo livello. È visibile?
>>> soluzione
$\Delta E = 54{,}4\,(1/9 - 1/16) \approx 2{,}64$ elettronvolt, cioè circa 469 nanometri: una riga azzurra, osservata nelle stelle più calde a 468,6 nanometri.
:::
