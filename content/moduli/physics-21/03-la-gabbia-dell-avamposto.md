---
id: m03
titolo: La gabbia dell'avamposto
sottotitolo: Capitolo di campo all'avamposto in fondo al fiordo, dove gli strumenti più delicati vivono dentro una gabbia di rete metallica, sul flusso del campo elettrico, sulla legge di Gauss, sui campi di una sfera, di un filo e di un piano carichi, sui conduttori in equilibrio e sulla schermatura, e sulla forma locale delle leggi del campo scritta con la divergenza e il rotore
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: flusso del campo elettrico; legge di Gauss; campo di distribuzioni simmetriche; conduttori in equilibrio e schermatura; divergenza e rotore; integrali di linea e teoremi integrali
fonti: Libro della galassia, capitolo «Cariche e campo elettrico», paragrafi «Carica elettrica, forza e campo», «Più variabili: derivate parziali, gradiente, divergenza e rotore» e «Integrali di linea, flussi e teoremi integrali»
c-es: 8.99e9*1e-6/0.1^2
c-el: 1e-6/(2*pi*8.854e-12*0.5)
c-ep: 1e-6/(2*8.854e-12)
c-ec: 1e-6/8.854e-12
---
## La gabbia {#gabbia}

L'Excubitorium Pamo sorge in fondo al fiordo, a mezza giornata di barca da {{colonia}}, dove la colonia studia le correnti marine e le aurore. I suoi strumenti più delicati, i rivelatori e i registratori, stanno dentro una specie di armadio fatto di rete metallica a maglie fitte, collegato a terra con un cavo di rame. Akosua Boateng vi porta Nicola Barbieri per un controllo, e gli spiega che la rete è una gabbia di Faraday: dentro, i campi elettrici dell'esterno non arrivano.

Nicola trova la cosa incredibile: una rete piena di buchi che ferma il campo? Per capirla bisogna introdurre il flusso e la legge che, più di ogni altra, descrive la geometria del campo elettrico.

## Il flusso {#flusso}

Immaginiamo una piccola superficie piana di area $A$ in un campo uniforme $\vec{E}$. Il [flusso](unit:physics-21#s-7-2) del campo attraverso la superficie è il prodotto dell'area per la componente del campo perpendicolare a essa:

$$\Phi = E\,A\cos\theta,$$

dove $\theta$ è l'angolo fra il campo e la perpendicolare alla superficie. Il flusso conta, in un certo senso, quante linee di campo attraversano la superficie: è massimo quando il campo la attraversa di traverso, nullo quando le scorre parallelo. Per una superficie curva, o un campo non uniforme, si divide la superficie in pezzetti e si sommano i flussi, cioè si calcola un integrale di superficie.

Per una superficie chiusa, che racchiude un volume, si conta il flusso uscente come positivo e quello entrante come negativo. Il flusso netto attraverso una superficie chiusa misura quante linee nascono, o finiscono, dentro di essa.

## La legge di Gauss {#gauss}

Nel 1835 il matematico Carl Friedrich Gauss scrisse una legge che lega il flusso attraverso una superficie chiusa alla carica che essa contiene. Il flusso del campo elettrico attraverso qualunque superficie chiusa è uguale alla carica totale racchiusa, divisa per $\varepsilon_0$:

$$\oint \vec{E}\cdot d\vec{A} = \frac{Q_\text{int}}{\varepsilon_0}.$$

Le cariche esterne alla superficie danno un flusso netto nullo: le loro linee entrano da una parte ed escono dall'altra. La legge non dipende dalla forma della superficie, e il modulo dimostrativo la ricava dalla legge di Coulomb. Contiene la stessa fisica, ma la esprime in una forma che rende facile calcolare il campo quando c'è una simmetria.

## Tre campi simmetrici {#simmetrie}

Per una sfera con carica $Q$ distribuita in modo uniforme, sulla superficie o in tutto il volume, la simmetria dice che il campo fuori è radiale e ha lo stesso modulo in tutti i punti alla stessa distanza dal centro. Scegliendo come superficie una sfera di raggio $r$, la legge di Gauss dà $E \cdot 4\pi r^2 = Q/\varepsilon_0$, cioè

$$E = \frac{Q}{4\pi\varepsilon_0 r^2}:$$

fuori dalla sfera il campo è lo stesso di una carica puntiforme al centro. Sulla superficie di una sfera di dieci centimetri con un microcoulomb, il campo vale circa {{es|0}} V/m.

Per un filo lunghissimo con una carica $\lambda$ per metro, la superficie adatta è un cilindro coassiale, e il campo risulta $E = \lambda/(2\pi\varepsilon_0 r)$: cala come l'inverso della distanza. A mezzo metro da un filo con un microcoulomb per metro, vale circa {{el|0}} V/m.

Per un piano infinito con una carica $\sigma$ per metro quadrato, la superficie adatta è una scatoletta che lo attraversa, e il campo risulta $E = \sigma/(2\varepsilon_0)$ da entrambe le parti, indipendente dalla distanza. Con un microcoulomb per metro quadrato vale circa {{ep|0}} V/m. Due piani paralleli con cariche opposte producono fra loro un campo doppio, $\sigma/\varepsilon_0$, e quasi nullo fuori.

## I conduttori in equilibrio {#conduttori}

In un conduttore gli elettroni liberi si muovono sotto l'azione di qualunque campo. Se dentro il conduttore ci fosse un campo, gli elettroni si sposterebbero, e il conduttore non sarebbe in equilibrio. In equilibrio, quindi, il campo dentro il materiale di un conduttore è nullo.

Dalla legge di Gauss seguono tre conseguenze. Una superficie chiusa tracciata dentro il materiale ha flusso nullo e racchiude carica nulla: la carica netta di un conduttore sta tutta sulla sua superficie. Il campo appena fuori dalla superficie è perpendicolare a essa, altrimenti la sua componente parallela muoverebbe le cariche sulla superficie. E il suo modulo è $\sigma/\varepsilon_0$, dove $\sigma$ è la densità di carica locale: un conduttore con una carica di un microcoulomb per metro quadrato ha appena fuori un campo di circa {{ec|0}} V/m.

## La schermatura {#schermatura}

Ora la gabbia si spiega. Se un conduttore cavo è immerso in un campo esterno, le sue cariche si ridistribuiscono sulla superficie esterna in modo da annullare il campo dentro il materiale. Se nella cavità non ci sono cariche, la legge di Gauss e l'assenza di campo nel metallo implicano che anche nella cavità il campo sia nullo. Gli strumenti dentro un involucro metallico sono protetti dai campi elettrici esterni.

Una rete funziona quasi come una lastra, purché le maglie siano piccole rispetto alle distanze in gioco: le cariche si ridistribuiscono sui fili, e il campo che filtra attraverso i buchi si spegne entro una distanza paragonabile alla dimensione delle maglie. La gabbia dell'avamposto ha maglie di pochi millimetri, e protegge gli strumenti dai campi delle aurore e dalle scariche statiche dei coloni. Il principio è lo stesso per cui un'automobile o un aereo proteggono chi sta dentro da un fulmine, come mostra un altro modulo.

## Le punte {#punte}

Akosua mostra a Nicola un dettaglio dell'antenna sul tetto dell'avamposto: una sottile asta metallica che termina con una punta affilata, collegata a terra. Su un conduttore in equilibrio la carica si distribuisce in modo disuguale, e si addensa dove la superficie è più curva, sulle punte e sugli spigoli. Una punta sottile concentra la carica in uno spazio minuscolo. Lì la densità di carica è più alta, e con essa il campo appena fuori dalla superficie, che vale $\sigma/\varepsilon_0$.

Si capisce il perché con due sfere conduttrici di raggi diversi, collegate da un filo sottile. Le due sfere devono trovarsi nello stesso stato elettrico, e il conto, che il modulo sul potenziale svolgerà per intero, mostra che le loro cariche sono proporzionali ai raggi. La densità di carica, cioè la carica divisa per la superficie, è allora inversamente proporzionale al raggio: la sfera piccola ha un campo più intenso.

Vicino a una punta il campo può diventare così forte da strappare elettroni alle molecole dell'aria e renderla conduttrice: la punta perde carica lentamente, con un debole bagliore e un lieve crepitio. È il fuoco di Sant'Elmo dei marinai, ed è il principio del parafulmine di Franklin: una punta collegata a terra concentra il campo intorno a sé e, se il fulmine arriva, gli offre una strada sicura verso il suolo.

## La legge in forma locale {#locale}

La legge di Gauss riguarda superfici e volumi finiti. Per scriverla punto per punto, il libro della galassia introduce un operatore matematico, la divergenza, che misura quanto un campo «esce» da un punto. In coordinate cartesiane è la somma di tre derivate parziali:

$$\nabla\cdot\vec{E} = \frac{\partial E_x}{\partial x} + \frac{\partial E_y}{\partial y} + \frac{\partial E_z}{\partial z}.$$

Il teorema della divergenza dice che l'integrale della divergenza su un volume è uguale al flusso uscente dalla sua superficie. Applicandolo alla legge di Gauss per un volume piccolissimo si ottiene la sua forma locale:

$$\nabla\cdot\vec{E} = \frac{\rho}{\varepsilon_0},$$

dove $\rho$ è la densità di carica: le linee di campo nascono soltanto dove c'è carica. Un secondo operatore, il rotore, misura quanto un campo «gira» intorno a un punto; per il campo elettrostatico è nullo ovunque, e questo significa che l'integrale di linea del campo lungo un percorso chiuso è nullo. È la proprietà che permette di definire il potenziale elettrico, l'argomento dei moduli successivi.

## Riassunto {#riassunto}

Il flusso del campo elettrico attraverso una superficie misura quante linee la attraversano; per una superficie chiusa, la legge di Gauss lo eguaglia alla carica racchiusa divisa per $\varepsilon_0$. Con la simmetria, la legge dà subito i campi di una sfera carica, uguale fuori a quello di una carica puntiforme, di un filo, che cala come $1/r$, e di un piano, uniforme. In un conduttore in equilibrio il campo interno è nullo, la carica sta sulla superficie e il campo esterno è perpendicolare, di modulo $\sigma/\varepsilon_0$; una cavità vuota in un conduttore è schermata dai campi esterni, e una rete a maglie fitte fa lo stesso. In forma locale la legge di Gauss si scrive con la divergenza, $\nabla\cdot\vec{E} = \rho/\varepsilon_0$, e il campo elettrostatico ha rotore nullo.

## Domande di controllo {#controllo}

::: esercizio Il flusso della carica [base]
Una superficie chiusa racchiude una carica di 2 nC. Quanto vale il flusso del campo attraverso di essa? Cambia se la superficie si allarga?
>>> soluzione
$\Phi = Q/\varepsilon_0 = 2 \times 10^{-9}/8{,}854 \times 10^{-12} \approx 226$ V·m. Resta lo stesso per qualunque superficie che racchiuda la stessa carica.
:::

::: esercizio La sfera cava [medio]
Una sfera metallica cava, di raggio 20 cm, porta una carica di 5 nC. Quanto vale il campo nel suo centro? E a 40 cm dal centro?
>>> soluzione
Nel centro, dentro la cavità vuota, il campo è nullo. A 40 cm vale $kQ/r^2 = 8{,}99 \times 10^9 \times 5 \times 10^{-9}/0{,}16 \approx 281$ V/m.
:::

::: esercizio Il filo e la distanza [medio]
A 10 cm da un filo carico lunghissimo il campo vale 3000 V/m. Quanto vale a 30 cm?
>>> soluzione
Il campo di un filo cala come $1/r$: $3000/3 = 1000$ V/m.
:::

::: esercizio La divergenza nulla [avanzato]
In una regione vuota il campo elettrico è $\vec{E} = (a\,x,\ -a\,y,\ 0)$, con $a$ costante. C'è carica in quella regione?
>>> soluzione
$\nabla\cdot\vec{E} = a - a + 0 = 0$: la densità di carica è nulla, e il campo è compatibile con una regione vuota.
:::
