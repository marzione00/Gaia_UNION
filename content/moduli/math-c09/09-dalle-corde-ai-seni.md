---
id: m09
titolo: Dalle corde ai seni
sottotitolo: Nel campo della prima spedizione, la storia della trigonometria: la misura di Eratostene, le tavole delle corde di Ipparco e di Tolomeo, le mezze corde degli astronomi indiani, la parola sinus nata da un equivoco di traduzione, il trattato di Regiomontano e la circonferenza di raggio uno di Euler
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: radianti e lunghezza dell'arco; circonferenza goniometrica; seno e coseno; valori notevoli; triangolo rettangolo
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Angoli orientati e radianti», «La circonferenza goniometrica» e «Dai triangoli ai valori notevoli»; Claudio Tolomeo, Almagesto, libro I; Johannes Müller detto Regiomontano, De triangulis omnimodis, scritto nel 1464 e stampato a Norimberga nel 1533; Leonhard Euler, Introductio in analysin infinitorum, Losanna 1748
c-dth: 300/R*180/3.14159265
---
## Il campo della spedizione {#campo}

La prima spedizione arrivò ventisette anni fa per preparare la fondazione di {{colonia}}. Otto persone vissero per alcuni mesi in questo campo, di cui restano gli scafi dei moduli, piegati e coperti di polvere, e misurarono il suolo, l'acqua e la radiazione per scegliere il sito della colonia. Per orientarsi usavano angoli: l'altezza della stella a mezzogiorno, le direzioni dei rilievi, le distanze ricavate con la triangolazione. Ottavia Lanzoni porta qui la classe per raccontare da dove vengono gli strumenti che la spedizione usava.

## Eratostene e l'ombra {#eratostene}

Intorno al 240 prima della nostra era, Eratostene di Cirene, bibliotecario ad Alessandria, misurò la circonferenza della Terra con un angolo. Sapeva che a Siene, a sud, nel giorno del solstizio d'estate il Sole a mezzogiorno illuminava il fondo dei pozzi, cioè stava allo zenit; ad Alessandria, nello stesso istante, un'asta verticale proiettava un'ombra, e i raggi formavano con la verticale un angolo di circa un cinquantesimo di angolo giro, $7{,}2°$. Poiché i raggi del Sole arrivano paralleli, quell'angolo era anche l'angolo al centro della Terra fra le due città, e la distanza fra Siene e Alessandria era quindi un cinquantesimo della circonferenza.

Ottavia mostra che il ragionamento è la definizione di radiante: l'arco fra due punti è il raggio per l'angolo al centro. Se sul pianeta due stazioni distanti 300 chilometri sullo stesso meridiano misurassero a mezzogiorno le ombre di due aste, troverebbero una differenza di circa {{dth|2}} gradi, e il raggio risulterebbe $300/(\text{angolo in radianti})\approx{{R|0}}$ chilometri. Nicolò Fabbriani nota che un errore di un centesimo di grado sull'angolo, su una differenza di poco più di due gradi, cambia il raggio di quasi mezzo punto percentuale.

## Le corde {#corde}

Gli astronomi greci non usavano il seno. Usavano la corda: dato un angolo al centro di una circonferenza, la lunghezza del segmento che unisce gli estremi dell'arco. Ipparco di Nicea, nel secondo secolo prima della nostra era, compilò una delle prime tavole delle corde, che gli permetteva di calcolare le posizioni del Sole e della Luna. Nel secondo secolo della nostra era Claudio Tolomeo, ad Alessandria, inserì nel primo libro dell'Almagesto una tavola delle corde per gli angoli da mezzo grado a 180 gradi, di mezzo grado in mezzo grado, con una circonferenza di raggio 60 e i valori scritti nel sistema sessagesimale.

Il legame con il seno è semplice: la corda di un angolo $\theta$ in una circonferenza di raggio $r$ è $2r\sin(\theta/2)$. Una tavola delle corde è, in sostanza, una tavola dei seni degli angoli dimezzati. Per costruirla Tolomeo usava teoremi di geometria equivalenti alle formule di addizione e di bisezione.

## Le mezze corde e una parola sbagliata {#sinus}

Gli astronomi indiani fecero il passo decisivo. Nell'Aryabhatiya, scritto nel 499, Aryabhata usa la mezza corda, il segmento che va da un estremo dell'arco al diametro, perpendicolare a esso: è proprio il seno, moltiplicato per il raggio. La parola sanscrita per la mezza corda, jya, passò all'arabo come jiba, una parola senza altro significato, scritta con le sole consonanti. Nel dodicesimo secolo i traduttori latini lessero quelle consonanti come jaib, che significa piega o insenatura, e tradussero con il latino sinus, che ha lo stesso significato. Da un equivoco nacque il nome del seno.

Gli astronomi del mondo islamico svilupparono la materia. Al-Battani, intorno al 900, usava sistematicamente i seni e le ombre, cioè le tangenti, nei calcoli astronomici; nel tredicesimo secolo Nasir al-Din al-Tusi scrisse un trattato che faceva della trigonometria una disciplina autonoma, distinta dall'astronomia.

## Regiomontano ed Euler {#euler}

In Europa la trigonometria piana e sferica fu raccolta in un trattato organico da Johannes Müller, detto Regiomontano, che scrisse il De triangulis omnimodis nel 1464; il libro fu stampato soltanto nel 1533. Vi si trova, fra l'altro, il teorema dei seni per i triangoli piani. Nei decenni successivi furono calcolate tavole sempre più precise, con molte cifre decimali, per l'astronomia e per la navigazione.

Fino al Settecento seno e coseno erano lunghezze di segmenti in una circonferenza di raggio scelto a piacere, spesso molto grande per evitare i decimali. Euler, nel 1748, nell'Introductio in analysin infinitorum, prese la circonferenza di raggio 1 e trattò seno e coseno come funzioni dell'arco, cioè dell'angolo in radianti. È la circonferenza goniometrica dei moduli di questo pianeta, e la ragione per cui le formule della trigonometria usano i radianti.

## Dalle tavole ai calcolatori {#calcolatori}

Per secoli i valori del seno si leggevano sulle tavole, calcolate a mano con le formule di addizione e di bisezione. All'inizio del Seicento i logaritmi di Napier e di Briggs permisero di trasformare i prodotti in somme, e le tavole dei logaritmi dei seni e delle tangenti divennero lo strumento quotidiano di astronomi e navigatori, fino al Novecento inoltrato.

Un'altra strada nacque in India. Nel Trecento Madhava di Sangamagrama trovò che il seno di un angolo in radianti si può calcolare con una somma di infiniti termini sempre più piccoli, $\sin x=x-\tfrac{x^3}6+\tfrac{x^5}{120}-\dots$, la serie che in Europa fu ritrovata nel Seicento. Per un angolo piccolo il primo termine basta, ed è l'approssimazione degli angoli piccoli. Le calcolatrici tascabili usano spesso un altro metodo, chiamato CORDIC, proposto nel 1959 da Jack Volder: ruota un vettore con una sequenza di piccole rotazioni di ampiezza nota, e legge seno e coseno sulle sue coordinate, come sulla circonferenza goniometrica.

## Che cosa resta {#bilancio}

Eratostene misurò la Terra con un angolo e una distanza, applicando l'idea che l'arco sia il raggio per l'angolo. Ipparco e Tolomeo usavano le corde, equivalenti ai seni degli angoli dimezzati; gli astronomi indiani passarono alle mezze corde, cioè ai seni, e il nome latino sinus nacque da una traduzione sbagliata. Gli astronomi islamici e poi Regiomontano fecero della trigonometria una disciplina autonoma, ed Euler la fondò sulla circonferenza di raggio uno. Dalle tavole calcolate a mano si passò ai logaritmi, alle serie infinite e alle rotazioni dei calcolatori. Prima di lasciare il campo, Nicolò trova sullo scafo di un modulo una tabella di seni scritta a pennarello dalla spedizione, e la fotografa per l'archivio della colonia.

## Domande di controllo {#controllo}

::: esercizio Il conto di Eratostene [base]
Se la distanza fra Siene e Alessandria era di 5000 stadi e l'angolo di $7{,}2°$, quale circonferenza ottenne Eratostene?
>>> soluzione
$7{,}2°$ è un cinquantesimo di $360°$, quindi la circonferenza è $50\cdot5000=250\,000$ stadi.
:::

::: esercizio Una corda come seno [base]
Calcola la corda di un angolo di $60°$ in una circonferenza di raggio 60, come nella tavola di Tolomeo.
>>> soluzione
$2\cdot60\cdot\sin30°=60$: la corda di $60°$ è uguale al raggio, perché il triangolo formato dal centro e dagli estremi della corda è equilatero.
:::

::: esercizio La mezza corda [base]
In una circonferenza di raggio 1, il seno di $30°$ è la mezza corda di quale arco? Quanto misura?
>>> soluzione
È la metà della corda dell'arco di $60°$, il doppio dell'angolo. La corda di $60°$ in una circonferenza di raggio 1 misura 1, quindi la mezza corda, cioè $\sin30°$, vale $\tfrac12$.
:::

::: esercizio La serie di Madhava [base]
Calcola $\sin0{,}5$ con i primi due termini della serie, $x-x^3/6$, e confronta con il valore della calcolatrice, circa $0{,}4794$.
>>> soluzione
$0{,}5-0{,}125/6\approx0{,}5-0{,}0208=0{,}4792$, che differisce dal valore vero di meno di tre decimillesimi.
:::
