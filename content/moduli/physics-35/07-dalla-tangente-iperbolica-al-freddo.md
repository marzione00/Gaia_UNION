---
id: m07
titolo: Dalla tangente iperbolica al freddo
sottotitolo: Dimostrazione fra le rovine dell'osservatorio, dove un vecchio rivelatore di raggi X veniva raffreddato smagnetizzando un sale, per ricavare dalla statistica di Boltzmann la magnetizzazione di un paramagnete a due livelli, ritrovare come caso limite la legge di Curie e capire perché togliere un campo magnetico può far scendere una temperatura fino a pochi centesimi di kelvin
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: paramagnetismo e legge di Curie; momento magnetico dell'elettrone
fonti: Libro della galassia, capitolo «Equazioni di Maxwell e magnetismo della materia», paragrafi «Il momento magnetico dell'elettrone» e «Paramagnetismo e legge di Curie»; per la storia, le proposte di Debye e di Giauque della metà degli anni Venti e gli esperimenti di Giauque e MacDougall del 1933
---
## Il rivelatore di Solmar {#rivelatore}

L'osservatorio di Solmar è una rovina su una collina a est di {{colonia}}: una cupola sfondata, un telescopio smontato e un laboratorio interrato rimasto quasi intatto. Fra gli strumenti abbandonati, Amparo Carrasco ha trovato un rivelatore di raggi X fatto di minuscoli termometri, capaci di misurare il riscaldamento prodotto da un singolo fotone. Per funzionare, quei termometri vanno tenuti a qualche centesimo di kelvin, e il rivelatore li raffreddava con un frigorifero senza parti in movimento, costruito attorno a un cristallo di sale paramagnetico e a un magnete superconduttore. Lo spettrometro Resolve del satellite giapponese e statunitense XRISM, lanciato nel 2023, lavora con lo stesso principio a circa 50 millikelvin.

Prima di provare a rimetterlo in funzione, Amparo vuole che Gioele Albertini capisca perché funziona. La dimostrazione parte da un modello semplice di paramagnete.

## Due orientamenti {#modello}

Il sale contiene ioni con un elettrone spaiato, e quindi con un momento magnetico vicino al **magnetone di Bohr**,

$$\mu_B=\frac{e\hbar}{2m_e}\approx9{,}274\times10^{-24}\ {\rm J/T}.$$

Come mostrò l'esperimento di Stern e Gerlach, la componente del momento lungo un campo $B$ può assumere soltanto due valori, $+\mu_B$ e $-\mu_B$. I due stati hanno energie $-\mu_BB$ e $+\mu_BB$. Si supponga che gli ioni siano indipendenti e in equilibrio con il reticolo del cristallo alla temperatura $T$. Per la statistica di Boltzmann, il numero di ioni in uno stato di energia $E$ è proporzionale a $e^{-E/kT}$. Con l'abbreviazione

$$x=\frac{\mu_BB}{kT},$$

le popolazioni dei due stati stanno fra loro come $e^{x}$ ed $e^{-x}$.

## La magnetizzazione {#tangente}

Sia $N$ il numero di ioni per unità di volume. Ogni ione allineato contribuisce $+\mu_B$ alla magnetizzazione, ogni ione opposto $-\mu_B$. La magnetizzazione media vale quindi

$$M=N\mu_B\,\frac{e^{x}-e^{-x}}{e^{x}+e^{-x}}=N\mu_B\tanh x.$$

Il prodotto $N\mu_B$ è la magnetizzazione di saturazione $M_s$, con tutti i momenti allineati, e la frazione allineata vale $M/M_s=\tanh x$. La tangente iperbolica parte da zero, cresce come il suo argomento per argomenti piccoli e tende a uno per argomenti grandi.

## Il limite di Curie {#curie}

A temperatura ordinaria, anche con campi intensi, $x$ è piccolissimo. Con $B=1$ T e $T=300$ K vale circa $0{,}0022$. Per $x\ll1$ si può sostituire la tangente iperbolica con il suo argomento:

$$M\approx N\mu_B\,x=\frac{N\mu_B^2}{k}\,\frac{B}{T}.$$

La magnetizzazione è proporzionale al campo e inversamente proporzionale alla temperatura: è la **legge di Curie**, che Pierre Curie aveva trovato sperimentalmente nel 1895. La dimostrazione aggiunge un elemento che Curie ignorava, perché la costante di proporzionalità contiene il quadrato del momento elementare e il numero di ioni, e si può calcolare. A 300 K e 1 T la frazione allineata è circa lo 0,22 per cento. A 1 K, con lo stesso campo, $x\approx0{,}67$ e la frazione sale a circa il 59 per cento: qui la legge di Curie, che prevederebbe un valore maggiore, è già inadeguata, e la magnetizzazione si avvia alla saturazione.

## Togliere il campo per raffreddare {#smagnetizzazione}

Gioele ha capito la magnetizzazione, ma non vede ancora il frigorifero. Amparo introduce l'ultimo ingrediente. Nel modello, le popolazioni dei due stati dipendono soltanto da $x$, cioè dal rapporto $B/T$. Anche il disordine del sistema, l'entropia degli ioni, dipende soltanto dalla frazione di ioni in ciascuno stato, e quindi soltanto da $B/T$. Se il sale viene isolato termicamente, così che nessun calore possa entrare o uscire, il disordine dei momenti rimane quello che era, e $B/T$ resta costante.

Il ciclo funziona così. Con il sale a contatto con un bagno freddo, a un paio di kelvin, si accende un campo intenso, di alcuni tesla: i momenti si allineano, e il calore liberato dall'allineamento passa al bagno. Poi si interrompe il contatto termico e si abbassa lentamente il campo. Poiché $B/T$ resta costante, la temperatura scende in proporzione al campo:

$$T_f=T_i\,\frac{B_f}{B_i}.$$

Partendo da 2 K in un campo di 4 T e scendendo a 0,1 T, la temperatura arriverebbe a 0,05 K. La temperatura, però, smette di seguire il campo quando questo diventa molto piccolo. Gli ioni si sentono anche fra loro, e queste interazioni agiscono come un piccolo campo interno, che fissa il limite del metodo. Per questo i sali usati nei rivelatori hanno ioni magnetici molto diluiti, lontani l'uno dall'altro.

Quando il campo è basso e il sale è freddo, il rivelatore lavora. Il calore che filtra lentamente dall'esterno disordina un po' alla volta i momenti, e dopo qualche ora o qualche giorno il sale va rimagnetizzato e il ciclo ricomincia.

## Perché tanto freddo {#perche}

Gioele chiede perché il rivelatore abbia bisogno di una temperatura così bassa. Amparo risponde con un conto. Un fotone X di 6 kiloelettronvolt trasporta circa $9{,}6\times10^{-16}$ joule. Se viene assorbito da un piccolo assorbitore collegato a un termometro, la temperatura dell'assorbitore sale di $\Delta T=E/C$, dove $C$ è la sua capacità termica. A temperatura ambiente anche un assorbitore minuscolo ha una capacità termica enorme rispetto a quell'energia, e il riscaldamento si perderebbe fra le fluttuazioni termiche. La capacità termica di un cristallo isolante, però, crolla al diminuire della temperatura, all'incirca come il cubo della temperatura assoluta. Gli assorbitori dei rivelatori, fatti di materiali scelti apposta e larghi meno di un millimetro, a 50 millikelvin hanno capacità termiche di circa un picojoule al kelvin, e il fotone li scalda di circa un millikelvin: un segnale netto, la cui ampiezza misura l'energia del fotone con una precisione di pochi elettronvolt. Il freddo serve dunque due volte, perché rende il segnale grande e il rumore termico piccolo.

## Una storia del Novecento {#storia}

L'idea fu proposta in modo indipendente da Peter Debye e da William Giauque a metà degli anni Venti, quando le temperature più basse raggiunte facendo evaporare l'elio liquido erano poco sotto un kelvin. Nel 1933, a Berkeley, Giauque e Duncan MacDougall smagnetizzarono un sale di gadolinio e raggiunsero per la prima volta temperature di pochi decimi di kelvin; quasi negli stessi mesi ci riuscì anche un gruppo di Leida. Giauque ricevette nel 1949 il premio Nobel per la chimica per i suoi studi sulle proprietà della materia a bassissime temperature. Novant'anni dopo, lo stesso principio raffredda i termometri dei telescopi per raggi X nello spazio, dove un frigorifero senza pompe e senza vibrazioni vale molto.

## La prima prova {#prova}

Qualche settimana dopo, Amparo e Gioele provano il frigorifero di Solmar. Un piccolo refrigeratore a elio, rimesso in funzione dai tecnici della colonia, porta il cristallo di sale a circa 3 kelvin. Amparo alza lentamente la corrente del magnete superconduttore fino a un campo di 2 tesla e aspetta mezz'ora, mentre il calore liberato dall'allineamento dei momenti passa al refrigeratore attraverso un interruttore termico. Poi apre l'interruttore, isolando il sale, e abbassa il campo nell'arco di un'ora. Il termometro scende fino a circa 100 millikelvin, il doppio dei circa 50 millikelvin che la formula prometteva tenendo conto del campo interno del sale. Gioele cerca la causa e la trova in un filo di rame che collega il sale a un sensore e porta dentro un po' di calore. Sostituito il filo con uno più sottile, la seconda prova arriva a 60 millikelvin.

## Domande di controllo {#controllo}

::: esercizio L'argomento piccolo [base]
Si calcoli $x=\mu_BB/kT$ per $B=1{,}0$ T e $T=300$ K, con $\mu_B=9{,}27\times10^{-24}$ J/T e $k=1{,}38\times10^{-23}$ J/K.
>>> soluzione
$x=9{,}27\times10^{-24}/(1{,}38\times10^{-23}\times300)\approx2{,}2\times10^{-3}$.
:::

::: esercizio Il sale a un kelvin [medio]
Con gli stessi dati e $T=1{,}0$ K, quanto vale la frazione allineata secondo il modello a due livelli, e quanto secondo la legge di Curie?
>>> soluzione
$x\approx0{,}67$ e $\tanh0{,}67\approx0{,}59$, cioè il 59%. La legge di Curie darebbe $x$ stesso, il 67%: a questa temperatura sovrastima la magnetizzazione.
:::

::: esercizio Il fotone che scalda [medio]
Un fotone di 6,0 keV viene assorbito da un assorbitore con capacità termica di $1{,}0\times10^{-12}$ J/K. Di quanto sale la temperatura?
>>> soluzione
$E=6{,}0\times10^3\times1{,}6\times10^{-19}\approx9{,}6\times10^{-16}$ J, e $\Delta T=E/C\approx9{,}6\times10^{-4}$ K, circa 1 mK.
:::

::: esercizio Il frigorifero magnetico [avanzato]
Un sale paramagnetico ideale è a 1,5 K in un campo di 3,0 T. Isolato, il campo viene ridotto fino a un campo efficace di 0,10 T. Quale temperatura raggiunge?
>>> soluzione
Con $B/T$ costante, $T_f=1{,}5\times0{,}10/3{,}0=0{,}050$ K, cioè 50 mK.
:::
