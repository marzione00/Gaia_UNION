---
id: m01
titolo: Che cosa misura un termometro
sottotitolo: Capitolo di campo sulla temperatura, dalla camera stagna della colonia dove un termometro passa dall'aria dei moduli a quella gelida del pianeta al principio zero che rende possibile ogni misura, dalle scale Celsius, Kelvin e Fahrenheit allo zero assoluto suggerito dai gas, fino alla dilatazione delle condotte che si allungano e si accorciano fra il giorno e la notte
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: temperatura e principio zero; scale termometriche; dilatazione termica; equazione del gas ideale; leggi dei gas
fonti: Libro della galassia, capitolo «Gas ideali», paragrafi «Sistema, ambiente e stato», «Temperatura e principio zero» e «Dilatazione termica e risposta degli strumenti»
c-tk: T
c-tf: 1.8*(T-273.15)+32
c-dl: 12e-6*120*50*100
c-da: 23e-6*120*50*100
---
## Un termometro nella camera stagna {#camera}

Ogni modulo di {{colonia}} comunica con l'esterno attraverso una camera stagna, un piccolo locale con due porte che non si aprono mai insieme. Quando un colono esce, la camera viene svuotata della sua aria, che torna nei serbatoi del modulo; quando rientra, viene riempita di nuovo. Oluwaseun Adeyemi, alla sua prima settimana di lavoro con Defne Kaya, ha appeso alla parete della camera tre termometri diversi: un termometro a liquido, in un tubicino di vetro, un termometro elettronico con una sonda di platino e un piccolo termometro a gas fatto con una bottiglia e un manometro. Vuole vedere come rispondono quando la camera passa dall'aria dei moduli, a una ventina di gradi, a quella del pianeta, a {{Tc|0}} gradi.

La prima cosa che nota è il tempo. Quando la camera si svuota e la porta esterna si apre, l'aria gelida entra lentamente, perché è sottilissima; i tre termometri cominciano a scendere, ma ciascuno con il suo ritmo. La sonda di platino, piccola e sottile, scende in pochi secondi; il termometro a liquido in qualche decina di secondi; la bottiglia del termometro a gas, grande e spessa, in diversi minuti. Ma alla fine, dopo un quarto d'ora, i tre termometri segnano tutti la stessa temperatura.

## Che cosa misura un termometro {#principio}

Un termometro misura la propria temperatura. È un'osservazione banale, ma contiene l'idea fondamentale. Quando due corpi a temperature diverse sono messi in contatto, il più caldo cede energia al più freddo finché i due raggiungono la stessa temperatura e lo scambio netto si arresta: sono in equilibrio termico. Un termometro, messo a contatto con un corpo, raggiunge l'equilibrio con esso, e la sua lettura indica allora anche la temperatura del corpo.

Perché il metodo funzioni serve una proprietà della natura che i fisici dell'Ottocento usavano senza enunciarla, e che fu formulata esplicitamente soltanto negli anni Trenta del Novecento, dopo i primi tre principi della termodinamica; per questo si chiama [principio zero](unit:physics-18#s-6-3). Se due corpi sono ciascuno in equilibrio termico con un terzo corpo, allora sono in equilibrio termico fra loro. Il terzo corpo è il termometro. Grazie al principio zero si possono confrontare due oggetti lontani, mai venuti a contatto: se il termometro segna lo stesso valore per entrambi, messi in contatto non si scambierebbero energia.

La temperatura è dunque la grandezza che decide l'equilibrio termico e la direzione spontanea dello scambio di energia: dal corpo a temperatura più alta a quello a temperatura più bassa. Il calore, invece, è l'energia che passa da un corpo all'altro per effetto della differenza di temperatura. Un corpo possiede energia interna, e il calore è l'energia in transito fra due corpi.

## Perché i termometri scendono con ritmi diversi {#tempi}

Oluwaseun capisce il primo fenomeno osservato. Ogni termometro deve scambiare energia con l'aria finché la sua temperatura uguaglia quella dell'aria, e il tempo necessario dipende da quanta energia deve cedere e da quanto in fretta riesce a cederla. La sonda di platino ha una massa minuscola e una superficie grande rispetto alla massa; la bottiglia di vetro ha una massa grande e una superficie piccola rispetto al volume. La bottiglia impiega di più.

Nell'aria del pianeta, così sottile, lo scambio è ancora più lento che sulla Terra, perché le molecole che urtano il termometro sono poche. Defne gli fa notare un effetto collegato, molto importante per chi lavora fuori: un termometro esposto alla luce della stella si scalda per irraggiamento più di quanto l'aria sottile riesca a raffreddarlo, e segna una temperatura più alta di quella dell'aria. Per misurare la temperatura dell'aria del pianeta bisogna tenere il termometro all'ombra e ventilarlo.

Il termometro, inoltre, disturba ciò che misura. Una sonda calda immersa in poca acqua fredda la riscalda un poco prima di raggiungere l'equilibrio, e la temperatura letta è quella del sistema formato da acqua e sonda. Per un bicchiere d'acqua l'effetto è trascurabile; per una goccia, no.

## Le scale {#scale}

Per dare un numero alla temperatura serve una scala. Le prime scale si costruivano scegliendo due fenomeni che avvengono sempre alla stessa temperatura, i punti fissi, e dividendo l'intervallo fra essi in parti uguali. Nel 1742 l'astronomo svedese Anders Celsius propose una scala con cento gradi fra la fusione del ghiaccio e l'ebollizione dell'acqua alla pressione atmosferica; nella sua versione originale l'acqua bolliva a zero e il ghiaccio fondeva a cento, e la scala fu rovesciata poco dopo la sua morte. Una ventina d'anni prima, il fabbricante di strumenti Daniel Fahrenheit aveva costruito termometri a mercurio affidabili, con una scala in cui il ghiaccio fonde a 32 gradi e l'acqua bolle a 212; è ancora usata negli Stati Uniti. La temperatura media del pianeta, {{Tc|0}} gradi Celsius, vale circa {{tf|0}} gradi Fahrenheit.

La scala usata dalla fisica è un'altra, la scala assoluta o di Kelvin, dal nome del fisico britannico William Thomson, lord Kelvin, che la propose nel 1848. Ha gradi della stessa ampiezza di quelli Celsius, ma lo zero coincide con lo zero assoluto, la temperatura più bassa possibile, circa 273 gradi sotto lo zero Celsius:

$$T\,(\text{K}) = t\,(°\text{C}) + 273{,}15.$$

La temperatura media del pianeta vale quindi circa {{tk|1}} kelvin. Nella scala di Kelvin il simbolo di grado si omette: si dice «225 kelvin», e si scrive 225 K.

## Lo zero suggerito dai gas {#zero}

Lo zero assoluto non è una scelta arbitraria come lo zero Celsius. Lo suggerisce il comportamento dei gas. Oluwaseun lo vede con il suo termometro a gas: la bottiglia è chiusa, piena d'aria, e il manometro misura la pressione dell'aria nella bottiglia. Scaldando la bottiglia la pressione cresce, raffreddandola cala, e in modo regolare: a volume costante, la pressione di un gas cresce in proporzione alla temperatura. Se si riportano in un grafico le pressioni misurate in funzione della temperatura Celsius, i punti stanno su una retta, e prolungando la retta fino a pressione nulla si arriva sempre allo stesso punto, circa −273 °C, qualunque sia il gas e qualunque sia la quantità di gas nella bottiglia.

Il fisico francese Guillaume Amontons, all'inizio del Settecento, aveva già intuito che a una temperatura molto bassa la pressione di un gas si sarebbe annullata. La scala di Kelvin rende la proporzionalità diretta: a volume costante, la pressione di un gas rarefatto è proporzionale alla temperatura assoluta. Per questo nelle leggi dei gas la temperatura va sempre scritta in kelvin, e una delle verifiche più semplici di un conto con i gas è controllare che nessuna temperatura sia stata lasciata in gradi Celsius.

## Il termometro come strumento {#strumenti}

Ogni termometro sfrutta una proprietà che cambia con la temperatura. Il termometro a liquido usa la dilatazione del liquido nel bulbo, che sale in un tubicino sottile. Il termometro a resistenza usa la resistenza elettrica di un filo di platino, che cresce con la temperatura in modo molto regolare. Il termometro a gas usa la pressione di un gas a volume costante, ed è il più vicino alla scala assoluta: per questo fu per un secolo lo strumento di riferimento dei laboratori. Le termocoppie usano la tensione che si forma fra due metalli diversi saldati insieme; i termometri a infrarossi misurano la radiazione emessa da una superficie.

Strumenti diversi, tarati negli stessi punti fissi, possono discostarsi un poco fra un punto fisso e l'altro, perché le proprietà che sfruttano non variano tutte nello stesso modo. Oluwaseun lo vede nella camera stagna: a {{Tc|0}} gradi, il termometro a liquido e la sonda di platino differiscono di qualche decimo di grado. La convenzione internazionale fissa oggi la scala con una serie di punti fissi e di strumenti di riferimento, scelti in modo che la temperatura misurata approssimi il più possibile la temperatura termodinamica.

## La dilatazione {#dilatazione}

Quasi tutti i corpi si allungano quando la loro temperatura cresce. Per un'asta di lunghezza $L$, per variazioni di temperatura non troppo grandi, l'allungamento è proporzionale alla lunghezza e alla variazione di temperatura:

$$\Delta L = \alpha\,L\,\Delta T,$$

dove $\alpha$ è il coefficiente di dilatazione lineare, una proprietà del materiale: circa dodici milionesimi per kelvin per l'acciaio, ventitré per l'alluminio, meno di uno per il vetro di quarzo. Il volume cresce in modo analogo, con un coefficiente di dilatazione volumica che per un solido vale circa tre volte quello lineare.

Sul pianeta la dilatazione è un problema quotidiano. L'aria sottile trattiene poco calore, e fra il giorno e la notte la temperatura del suolo cambia di decine di gradi. Una condotta d'acciaio lunga 120 metri, che collega due moduli, con una variazione di 50 kelvin fra il giorno e la notte si allunga e si accorcia di circa {{dl|1}} centimetri; una di alluminio, di circa {{da|1}}. Per questo le condotte all'aperto hanno giunti a soffietto, che assorbono la dilatazione senza spezzarsi. Le rotaie terrestri e i ponti hanno, per la stessa ragione, giunti di dilatazione.

L'acqua fa eccezione. Fra zero e quattro gradi Celsius, scaldandosi, si contrae invece di dilatarsi, e a quattro gradi ha la densità massima. Ghiacciando, poi, si espande di quasi un decimo. È la ragione per cui il ghiaccio galleggia, per cui i laghi gelano dalla superficie e per cui una tubatura piena d'acqua che gela può spaccarsi.

## Riassunto {#riassunto}

Un termometro misura la propria temperatura, e la indica come temperatura di un corpo quando ha raggiunto l'equilibrio termico con esso. Il principio zero afferma che due corpi in equilibrio con un terzo sono in equilibrio fra loro, e rende possibile confrontare temperature. La temperatura decide la direzione dello scambio spontaneo di energia; il calore è l'energia scambiata per una differenza di temperatura. Le scale Celsius e Fahrenheit usano punti fissi arbitrari; la scala di Kelvin parte dallo zero assoluto, suggerito dal comportamento dei gas, e va usata in tutte le leggi dei gas. I corpi si dilatano con la temperatura in proporzione alla loro lunghezza e alla variazione di temperatura, con l'eccezione dell'acqua vicino a quattro gradi.

## Domande di controllo {#controllo}

::: esercizio Tre termometri e un bicchiere [base]
Un termometro a liquido e una sonda di platino, immersi nello stesso bicchiere d'acqua da molto tempo, segnano entrambi 18 °C. Che cosa si può dire, per il principio zero, dell'acqua e dei due strumenti?
>>> soluzione
Ciascun termometro è in equilibrio termico con l'acqua; per il principio zero i due termometri sono in equilibrio fra loro, e la temperatura comune, 18 °C, è anche quella dell'acqua.
:::

::: esercizio Da Celsius a Kelvin [base]
Esprimi in kelvin la temperatura di fusione del ghiaccio, quella di un modulo a 21 °C e quella media del pianeta.
>>> soluzione
273,15 K, 294,15 K e circa {{tk|1}} K.
:::

::: esercizio La condotta d'alluminio [medio]
Una condotta d'alluminio lunga 40 m passa dalla temperatura della notte, −75 °C, a quella del mezzogiorno, −20 °C. Di quanto si allunga, con $\alpha = 23 \times 10^{-6}$ K⁻¹?
>>> soluzione
$\Delta L = 23 \times 10^{-6} \times 40 \times 55 \approx 0{,}051$ m, circa 5 cm.
:::

::: esercizio Il termometro al sole [medio]
Perché un termometro esposto alla luce della stella, all'aperto sul pianeta, segna una temperatura più alta di quella dell'aria, più di quanto accadrebbe sulla Terra?
>>> soluzione
Il termometro assorbe la radiazione della stella e raggiunge l'equilibrio fra l'energia ricevuta per irraggiamento e quella ceduta all'aria. L'aria sottile, con poche molecole, gli toglie energia molto lentamente, e l'equilibrio si stabilisce a una temperatura più alta di quella dell'aria.
:::
