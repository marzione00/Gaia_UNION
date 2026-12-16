---
id: m03
titolo: La soglia d'errore e la catastrofe
sottotitolo: Dal numero di mutazioni per genoma al limite di lunghezza
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: soglia d'errore; catastrofe d'errore; tasso di mutazione; regolarità di Drake; mutazione vantaggiosa
fonti: M. Eigen, Naturwissenschaften 58, 465 (1971); J. J. Bull et al., PLoS Computational Biology 3, e225 (2007); Libro della galassia, capitolo «Mutazioni e soglia d'errore», sezioni La soglia d'errore e Il paradosso di Eigen
c-gr: g/9.81
---

La stessa stanza di analisi ospita la seconda tavola, quella che Siv Hovland chiama la tavola del limite, e questo modulo ne ricava le righe una per una.

## Il bilancio {#bilancio}

Si consideri una popolazione in cui una sequenza funzionale si moltiplica $\sigma$ volte più delle varianti difettose.

La frazione di copie prive di mutazioni, con tasso $\mu$ per nucleotide e lunghezza $L$, vale

$$Q = (1-\mu)^L \simeq \mathrm e^{-\mu L}$$

La sequenza funzionale si mantiene nella popolazione quando il prodotto fra vantaggio e frazione esatta supera uno.

$$\sigma Q > 1 \quad \Longrightarrow \quad \sigma\,\mathrm e^{-\mu L} > 1$$

Prendendo il logaritmo:

::: legge Soglia d'errore
$$\mu L < \ln\sigma \qquad \text{cioè} \qquad L < \frac{\ln\sigma}{\mu}$$
La lunghezza massima conservabile cresce come il logaritmo del vantaggio selettivo e come l'inverso del tasso di mutazione.
:::

## La frazione conservata {#frazione}

Finché la soglia non è raggiunta, la sequenza funzionale si stabilizza a una frazione data da

$$x = \frac{\sigma Q - 1}{\sigma - 1}$$

| σ | μL | Q | x |
|---|---|---|---|
| 10 | 1,0 | 0,368 | 0,298 |
| 10 | 2,0 | 0,135 | 0,039 |
| 10 | 2,30 | 0,100 | 0 |
| 100 | 2,0 | 0,135 | 0,127 |
| 100 | 4,61 | 0,010 | 0 |

Le righe con zero nell'ultima colonna segnano la soglia, dove $\mu L$ raggiunge il logaritmo di $\sigma$.

La seconda riga mostra il comportamento vicino alla soglia: la frazione funzionale crolla rapidamente prima di annullarsi, quindi una popolazione vicina al limite conserva pochissima informazione.

## Che cosa dicono i numeri {#numeri}

| Organismo | μL misurato | ln σ necessario | σ corrispondente |
|---|---|---|---|
| Escherichia coli | 0,0025 | oltre 0,0025 | 1,003 |
| lievito | 0,0027 | oltre 0,0027 | 1,003 |
| virus a RNA | 0,1-1 | oltre 0,1-1 | 1,1-2,7 |
| virus a RNA irraggiato | 2-3 | oltre 2-3 | 7-20 |

Le prime due righe mostrano che i microrganismi a DNA stanno molto lontano dalla soglia, perché un vantaggio selettivo dello zero tre per cento basterebbe a mantenerli.

La terza riga mostra che i virus a RNA vi stanno vicini, e la quarta indica come si supera il limite di proposito.

## La catastrofe d'errore come terapia {#catastrofe}

Aumentare il tasso di mutazione di un virus a RNA oltre la soglia ne distrugge la popolazione, e il principio è alla base di alcuni antivirali.

| Grandezza | Virus a RNA tipico | Con mutageno |
|---|---|---|
| tasso per nucleotide | 10⁻⁴ | 3×10⁻⁴ |
| lunghezza del genoma | 10⁴ | 10⁴ |
| μL | 1,0 | 3,0 |
| frazione funzionale con σ = 10 | 0,30 | 0 |
| esito della popolazione | stabile | estinzione |

L'ultima riga è l'effetto terapeutico cercato, e richiede che il mutageno agisca sulla polimerasi virale senza toccare quelle della cellula ospite.

Il margine è stretto. Triplicare il tasso basta a estinguere la popolazione, mentre un aumento insufficiente la lascia vitale e più variabile, quindi più capace di sviluppare resistenza.

## Il paradosso di Eigen {#paradosso}

La soglia pone un problema circolare per l'origine della vita.

| Requisito | Richiede |
|---|---|
| genoma lungo | tasso di mutazione basso |
| tasso basso | enzimi di correzione |
| enzimi di correzione | genoma lungo per codificarli |

Il cerchio si chiude, e la via d'uscita proposta da Eigen e Schuster è l'iperciclo: un insieme di molecole corte, ciascuna sotto la propria soglia, che si catalizzano a vicenda.

| Soluzione | Difficoltà residua |
|---|---|
| iperciclo | vulnerabile ai parassiti |
| compartimenti | richiede vescicole |
| ricombinazione fra molecole corte | richiede un meccanismo |

La prima riga è il problema noto: una molecola che riceve catalisi senza fornirla cresce più in fretta delle altre e distrugge il sistema.

Il capitolo sul mondo a RNA tratta la questione per esteso, e questo modulo la riprende perché la soglia è la stessa.

## Le mutazioni utili {#utili}

Il quadro sarebbe parziale senza l'altro lato: le mutazioni sono anche l'unica sorgente di variazione su cui la selezione agisce.

| Categoria | Frazione stimata nei batteri |
|---|---|
| letali | 1-3 % |
| dannose | 20-30 % |
| neutre o quasi | 60-70 % |
| vantaggiose | 0,01-1 % |

L'ultima riga è piccola e diversa da zero, e in una popolazione numerosa produce comunque molti eventi utili.

| Grandezza | Valore |
|---|---|
| popolazione in una coltura | 10⁹ cellule |
| mutazioni nuove per generazione | 0,003 per cellula |
| mutazioni nuove per generazione nella coltura | 3×10⁶ |
| vantaggiose fra esse, allo 0,1 % | 3×10³ |

L'ultima riga spiega perché la resistenza a un antibiotico compaia in fretta: tremila eventi utili per generazione lasciano poco al caso.

Ivana Prelec annota nel quaderno delle sostituzioni che la soglia e le mutazioni utili sono lo stesso fenomeno letto da due lati, e che il compito di una popolazione è restare abbastanza variabile da adattarsi e abbastanza fedele da non disfarsi.

## Dove stanno gli organismi {#dove}

La soglia si visualizza come una retta sul piano che ha il tasso di mutazione su un asse e la lunghezza del genoma sull'altro, in scala logaritmica.

| Organismo | Tasso per nucleotide | Lunghezza | Posizione rispetto alla soglia |
|---|---|---|---|
| virus a RNA | 10⁻⁴ | 10⁴ | al limite |
| retrovirus | 2×10⁻⁵ | 10⁴ | sotto di un fattore 5 |
| batteriofago con DNA | 7×10⁻⁸ | 4×10⁴ | sotto di tre ordini |
| batterio | 5×10⁻¹⁰ | 5×10⁶ | sotto di tre ordini |
| eucariote unicellulare | 2×10⁻¹⁰ | 10⁷ | sotto di tre ordini |
| mammifero | 10⁻¹⁰ per divisione | 3×10⁹ | sotto di due ordini |

La prima riga è l'unica in cui il prodotto fra tasso e lunghezza raggiunge l'unità, e la coincidenza ha una causa: i virus a RNA sono spinti verso il limite dalla selezione, perché un tasso alto accelera l'adattamento all'ospite.

| Vantaggio di un tasso alto | Svantaggio |
|---|---|
| adattamento rapido a un ospite nuovo | perdita di informazione |
| evasione rapida delle difese | accumulo di varianti difettose |
| esplorazione ampia dello spazio delle sequenze | rischio di estinzione |

Il compromesso spiega perché i virus a RNA abbiano genomi corti: con un tasso di $10^{-4}$ un genoma di centomila nucleotidi starebbe oltre la soglia per qualunque vantaggio ragionevole.

| Tasso | Lunghezza massima con σ = 10 | Esempi reali |
|---|---|---|
| 10⁻⁴ | 2,3×10⁴ | virus a RNA, 10⁴ |
| 10⁻⁶ | 2,3×10⁶ | nessuno |
| 10⁻⁸ | 2,3×10⁸ | insetti, 10⁸ |
| 10⁻¹⁰ | 2,3×10¹⁰ | mammiferi, 3×10⁹ |

La seconda riga segnala un intervallo di tassi che nessun organismo occupa, e il quaderno delle sostituzioni annota che la lacuna corrisponde al passaggio fra polimerasi senza correzione e polimerasi con correzione, cioè a una differenza discreta di meccanismo invece che a un continuo.

I coronavirus occupano una posizione intermedia interessante, con genomi di trentamila nucleotidi e un enzima di correzione che nessun altro virus a RNA possiede, e la loro esistenza conferma che la lunghezza oltre i ventimila nucleotidi richiede una correzione.

## Il cliquet di Muller {#cliquet}

La soglia descrive una popolazione grande, dove ogni variante esiste in molte copie. In una popolazione piccola interviene un secondo meccanismo.

Se la classe di individui priva di mutazioni dannose si perde per caso, nessuna mutazione inversa la ricrea con probabilità apprezzabile, quindi il numero minimo di mutazioni per individuo cresce di uno e non torna indietro.

| Nome del meccanismo | Condizione | Esito |
|---|---|---|
| cliquet di Muller | popolazione piccola, assenza di ricombinazione | accumulo irreversibile |
| soglia d'errore | popolazione grande, tasso alto | perdita della sequenza funzionale |

Le due righe descrivono modi diversi di perdere informazione, e distinguerli richiede di guardare la dimensione della popolazione.

| Dimensione della popolazione | Classe senza mutazioni | Rischio dominante |
|---|---|---|
| 10⁹ | milioni di individui | soglia d'errore |
| 10⁶ | migliaia | entrambi |
| 10³ | pochi | cliquet |
| 10² | spesso nessuno | cliquet |

La ricombinazione ferma il cliquet, perché permette di ricostruire un individuo privo di mutazioni combinando parti di individui che ne hanno in punti diversi.

| Organismo o struttura | Ricombinazione | Esposto al cliquet |
|---|---|---|
| batteri con scambio genico | sì | poco |
| virus a RNA segmentati | sì | poco |
| mitocondri animali | assente | sì |
| cromosoma Y umano | quasi assente | sì |

Le ultime due righe sono i casi citati più spesso, e il quaderno delle sostituzioni annota che entrambi mostrano una perdita progressiva di geni compatibile con il meccanismo.

| Struttura | Geni originari stimati | Geni attuali |
|---|---|---|
| mitocondrio, dal genoma batterico ancestrale | oltre 1 500 | 13 nell'uomo |
| cromosoma Y, dall'autosoma ancestrale | circa 600 | 45 nell'uomo |

La riduzione è spiegata in parte dal trasferimento dei geni al nucleo e in parte dal cliquet, e distinguere i due contributi resta una questione aperta.

Il quaderno delle sostituzioni chiude la tavola del limite con una nota di prudenza: le due colonne sui geni originari e attuali sono stime ricavate da confronti fra specie, quindi dipendono dalla ricostruzione dell'antenato e cambiano con essa. La riduzione complessiva è comunque di due ordini di grandezza in entrambi i casi, e nessuna ricostruzione la mette in discussione.

Resta infine una distinzione terminologica che il quaderno richiede nelle relazioni. La soglia d'errore riguarda la perdita di una sequenza determinata in una popolazione all'equilibrio, mentre la catastrofe d'errore indica il crollo che segue il superamento della soglia. Usare il secondo termine per indicare un semplice aumento del tasso di mutazione, come talvolta accade nella divulgazione, svuota il concetto del suo contenuto quantitativo, che sta tutto nel confronto fra il prodotto del tasso per la lunghezza e il logaritmo del vantaggio selettivo.

## Domande {#esercizi}

::: esercizio La soglia [base]
Con tasso 0,6 per cento per nucleotide e vantaggio 10, quale lunghezza massima?
>>> soluzione
$L < \ln 10/(0{,}6\times10^{-2}) = 2{,}303/0{,}006 = 384$ nucleotidi.
:::

::: esercizio La frazione funzionale [medio]
Con σ = 10 e μL = 1, quale frazione della popolazione resta funzionale?
>>> soluzione
$Q = \mathrm e^{-1} = 0{,}368$, quindi $x = (10 \times 0{,}368 - 1)/9 = 0{,}30$, cioè il trenta per cento.
:::

::: esercizio Il margine terapeutico [avanzato]
Perché un mutageno che aumenta il tasso senza raggiungere la soglia è peggio che inutile?
>>> soluzione
Perché lascia la popolazione vitale e più variabile, quindi aumenta la probabilità che compaia una variante resistente al farmaco stesso. La terapia funziona soltanto se il tasso supera la soglia e la popolazione si estingue.
:::
