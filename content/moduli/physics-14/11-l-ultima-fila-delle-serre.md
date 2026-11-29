---
id: m11
titolo: L'ultima fila delle serre
sottotitolo: Dialogo nelle serre della colonia fra l'ingegnera idraulica e lo studente, che non capisce perché gli ugelli in fondo alla linea spruzzino meno di quelli all'inizio, e scopre con lei la portata, la perdita di pressione lungo un tubo, la quarta potenza del raggio e il moto lento dei gocciolatori
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:serre
concetti: portata ed equazione di continuità; viscosità; numero di Reynolds; moto laminare e turbolento; equazione di Bernoulli; limiti del fluido ideale
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafi «Fluidi: pressione, galleggiamento e moto ideale» e «Fluidi in moto: applicazioni dell'equazione di Bernoulli»; il dialogo è di fantasia
c-vt: 20*0.05/1000/(pi*0.0125^2)
c-re: round(1000*20*0.05/1000/(pi*0.0125^2)*0.025/0.00091/1000)*1000
c-rg: 1000*0.02*0.001/0.00091
---
## La scena {#scena}

Le serre di {{colonia}} sono lunghe gallerie di membrana traslucida, cresciute su archi di biomassa, dove l'aria, filtrata e arricchita di ossigeno, permette di lavorare senza respiratore. Lungo ogni galleria corre un tubo di plastica da due centimetri e mezzo, con venti ugelli che nebulizzano l'acqua sulle piantine. Jonah Petrakis, che lavora alle serre il pomeriggio, ha notato che le piantine in fondo alla galleria crescono peggio delle altre, e porta il problema a Lieke Vermeulen.

## Il dialogo {#dialogo}

**Jonah.** Gli ugelli in fondo spruzzano meno di quelli all'inizio. Ho misurato: il primo riempie un bicchiere in quattro secondi, l'ultimo in sette. Sono intasati?

**Lieke.** Li hai smontati?

**Jonah.** Sì, sono puliti. Ho anche scambiato il primo con l'ultimo, e il difetto resta in fondo.

**Lieke.** Allora il problema sta nel tubo. Che cosa fa spruzzare un ugello?

**Jonah.** La pressione dell'acqua nel tubo, subito prima dell'ugello. Per Bernoulli, l'acqua esce tanto più veloce quanto più la pressione dentro supera quella fuori.

**Lieke.** E la pressione è la stessa lungo tutto il tubo?

**Jonah.** In un fluido fermo, a parità di quota, sì. Ma il tubo è orizzontale, e l'acqua dentro scorre.

**Lieke.** Ecco il punto. L'equazione di Bernoulli vale per un fluido senza attrito. L'acqua vera è viscosa: strofina contro le pareti del tubo e uno strato contro l'altro, e per farla scorrere bisogna spingerla. Ogni metro di tubo consuma un poco di pressione. In fondo alla galleria arriva meno pressione che all'inizio, e gli ugelli spruzzano meno.

**Jonah.** Quanto meno?

**Lieke.** Dipende dalla velocità dell'acqua nel tubo. All'inizio della linea, il tubo porta l'acqua di tutti e venti gli ugelli, cinque centilitri al secondo ciascuno: un litro al secondo. Con una sezione di circa cinque centimetri quadrati, l'acqua corre a circa {{vt|1}} metri al secondo.

**Jonah.** Non sembra molto.

**Lieke.** Basta. Il numero di Reynolds vale circa {{re|0}}: il moto è turbolento, e in un tubo turbolento l'attrito cresce quasi con il quadrato della velocità. Dopo ogni ugello, però, il tubo porta un ventesimo di acqua in meno, e la velocità cala. Le perdite si concentrano nella prima parte della linea, dove l'acqua è più veloce. In fondo l'acqua va piano, ma ci arriva con la pressione già consumata.

**Jonah.** Allora aumento la pressione della pompa.

**Lieke.** Funziona, ma gli ugelli all'inizio spruzzerebbero ancora di più, e sprecheresti acqua ed energia. E hai già visto il problema: con la pompa al massimo, la differenza fra il primo e l'ultimo resta. Proviamo un'altra strada. Che cosa succede se usi un tubo più largo?

**Jonah.** La stessa portata con una sezione maggiore: l'acqua va più piano, e l'attrito cala.

**Lieke.** Cala molto. Con un tubo di diametro doppio la velocità diventa un quarto, e la perdita di pressione per metro, in regime turbolento, scende a circa un trentesimo. Se il moto fosse laminare, la regola sarebbe ancora più netta: a parità di pressione, la portata crescerebbe con la quarta potenza del raggio, sedici volte per un raggio doppio. È la legge di Hagen e Poiseuille.

**Jonah.** Un tubo doppio costa il doppio?

**Lieke.** Costa un poco di più di plastica. Ma la pompa lavora meno, e la colonia risparmia ogni giorno. C'è una terza strada, che di solito si usa con le altre due: alimentare la linea da entrambe le estremità, o con un anello. L'acqua arriva da due parti, ogni tratto porta metà portata, e le perdite si dividono.

**Jonah.** E i gocciolatori delle serre nuove? Quelli non hanno questo problema.

**Lieke.** Hanno lo stesso problema, ma lo risolvono in un altro modo. Un gocciolatore è un labirinto di canali sottilissimi, larghi un millimetro, in cui l'acqua scorre lentissima. Lì il numero di Reynolds vale qualche decina, e il moto è laminare. La perdita di pressione nel labirinto è molto più grande di quella in tutto il tubo che lo alimenta; così, anche se la pressione nel tubo cala un poco lungo la linea, ogni gocciolatore ne riceve quasi la stessa frazione, e tutti gocciolano quasi allo stesso ritmo. I gocciolatori migliori hanno anche una membrana che si deforma con la pressione e compensa le differenze residue.

**Jonah.** Quindi la soluzione è mettere una resistenza grande all'uscita.

**Lieke.** È la regola d'oro di tutte le reti di distribuzione: se la resistenza dell'uscita è molto più grande di quella del cammino, il cammino conta poco. Vale per i gocciolatori, per le docce di un edificio e, se vai a trovare Nadia all'ambulatorio, anche per i vasi sanguigni: le arteriole, piccole e strette, portano via la maggior parte della pressione del cuore, e i tessuti lontani ricevono il sangue quasi quanto quelli vicini.

**Jonah.** Domani cambio il tubo.

**Lieke.** Prima misura la pressione all'inizio e alla fine, con un manometro. Poi cambia il tubo, e misura di nuovo. Un ingegnere che non misura prima e dopo non saprà mai se ha risolto il problema.

## Che cosa resta del dialogo {#resta}

Nel quaderno di Jonah la conversazione diventa una lista. L'equazione di Bernoulli descrive un fluido ideale; in un tubo reale la viscosità consuma pressione lungo il percorso, e la perdita cresce con la velocità del fluido, in modo lineare nel moto laminare e quasi quadratico nel moto turbolento. Per una stessa portata, un tubo più largo riduce la velocità e le perdite in modo drastico. Una linea alimentata da due lati divide le perdite. E una rete distribuisce bene il fluido quando la resistenza delle uscite è grande rispetto a quella dei tubi, come accade nei gocciolatori e nel sistema circolatorio.

## Domande di controllo {#controllo}

::: esercizio La velocità nel tubo [base]
Un tubo da 2,5 cm di diametro porta un litro al secondo. Quanto vale la velocità media dell'acqua?
>>> soluzione
La sezione è $\pi \times 0{,}0125^2 \approx 4{,}9 \times 10^{-4}$ m², e la velocità vale $0{,}001/4{,}9 \times 10^{-4} \approx {{vt|1}}$ m/s.
:::

::: esercizio Il gocciolatore [medio]
In un canale di un millimetro l'acqua scorre a 2 cm/s. Calcola il numero di Reynolds e stabilisci il regime del moto.
>>> soluzione
$\text{Re} = 1000 \times 0{,}02 \times 0{,}001/0{,}00091 \approx {{rg|0}}$: il moto è laminare.
:::
