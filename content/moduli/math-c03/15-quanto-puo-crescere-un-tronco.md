---
id: m15
titolo: Quanto può crescere un tronco
sottotitolo: Davanti ai tronchi della Foresta pietrificata di Dabe un geologo e una studentessa usano esponenti frazionari per capire quanto alto poteva essere un albero di quel diametro, perché la gravità del pianeta conta poco, e come la biologia misura il consumo di energia degli animali con una radice quarta
tipo: ponte
livello: applica
minuti: 35
luogo: raro:fossili
concetti: potenze con esponente razionale; leggi di scala; radice quadrata e radice n-esima; approssimazione e cifre significative
fonti: Matematica di base, dispensa del corso, capitolo «Radicali», paragrafo «Potenze con esponente razionale»; Alfred George Greenhill, Proceedings of the Cambridge Philosophical Society, 1881; Thomas McMahon, Size and shape in biology, Science 179, 1973; Max Kleiber, Body size and metabolism, Hilgardia 6, 1932
c-fr: cbrt(9.81/g)
c-cp: cbrt(1e10/(800*g))
c-hk: 0.79*cbrt(1e10/(800*g))*pow(0.4,2/3)
---
## I tronchi di pietra {#tronchi}

La Foresta pietrificata di Dabe conserva otto tronchi, il più lungo di 15 metri, spezzati in sezioni dalle fratture della pietra. Il legno, sepolto in fretta dal fango, è stato attraversato da acqua ricca di silice, che ha sostituito la materia organica cellula per cellula: la forma degli anelli è rimasta, il materiale è diventato quarzo. Il rosso e il giallo vengono dagli ossidi di ferro, il viola e il nero da quelli di manganese. Quegli alberi erano forse antenati di Stylonoella campestris, che cresce ancora sul pianeta.

Corrado Bentivoglio, il geologo di {{colonia}}, misura il diametro alla base del tronco più lungo: circa 40 centimetri. Nora Buscaglia chiede quanto potesse essere alto l'albero da vivo. Il tronco fossile è incompleto, e la chioma è andata perduta; ma la meccanica pone un limite all'altezza di un fusto di quel diametro, e il limite si scrive con un esponente frazionario.

## Il limite di instabilità {#greenhill}

Una colonna sottile e verticale, caricata dal proprio peso, resta dritta finché è abbastanza bassa. Oltre una certa altezza basta una minima spinta laterale perché si pieghi senza più raddrizzarsi. È l'instabilità per carico di punta. Nel 1881 il matematico inglese Alfred George Greenhill calcolò l'altezza critica di un palo cilindrico pieno, incastrato alla base, che regge soltanto il proprio peso. Con $d$ il diametro, $E$ il modulo di elasticità del materiale, $\rho$ la densità e $g$ la gravità, il risultato si scrive
$$h_{\max}\approx0{,}79\left(\frac{E}{\rho g}\right)^{1/3}d^{2/3}.$$
La formula contiene due esponenti frazionari. Il primo, un terzo, dice che il materiale e la gravità contano attraverso una radice cubica; il secondo, due terzi, dice che l'altezza possibile cresce meno che proporzionalmente al diametro. Un fusto otto volte più grosso può essere soltanto $8^{2/3}=4$ volte più alto.

Letta al contrario, la legge dice quanto deve ingrossarsi un albero per crescere in altezza: $d$ è proporzionale a $h^{3/2}$. Per raddoppiare l'altezza il diametro deve aumentare di $2^{3/2}=2\sqrt2\approx2{,}83$ volte. Per questo gli alberi molto alti hanno tronchi così massicci.

## Il calcolo per il tronco di Dabe {#calcolo}

Corrado usa valori tipici del legno verde, che contiene molta acqua: modulo di elasticità $E\approx10^{10}$ Pa, densità $\rho\approx800\ \text{kg/m}^3$. Con la gravità del pianeta, $g\approx{{g|2}}\ \text{m/s}^2$, il rapporto $E/(\rho g)$ vale circa $1{,}4\cdot10^6$ m, e la sua radice cubica circa {{cp|0}} $\text{m}^{1/3}$. Per $d=0{,}4$ m, $d^{2/3}\approx0{,}543\ \text{m}^{2/3}$, e quindi
$$h_{\max}\approx0{,}79\cdot{{cp|0}}\cdot0{,}543\approx{{hk|0}}\ \text{m}.$$
Le unità tornano: $\text{m}^{1/3}\cdot\text{m}^{2/3}=\text{m}$, un controllo che con gli esponenti frazionari conviene fare sempre.

Il risultato indica il limite oltre il quale un fusto di quel diametro si sarebbe piegato da solo, e l'albero vero era certamente più basso. Gli alberi veri restano al di sotto con un margine di sicurezza, perché devono resistere anche al vento e al peso della chioma. Nel 1973 il biologo statunitense Thomas McMahon confrontò la formula con le misure degli alberi più grandi degli Stati Uniti, raccolte in un registro degli alberi monumentali, e trovò che l'altezza cresceva con il diametro alla potenza due terzi, la stessa della formula, restando sotto il limite di un ampio margine. Il tronco di Dabe apparteneva dunque a un albero alto almeno 15 metri, la lunghezza del fossile, e certamente meno di {{hk|0}}.

## Il peso della gravità {#gravita}

Nora chiede se su un pianeta con gravità diversa gli alberi potrebbero essere molto più alti. La formula risponde con la radice cubica: $h_{\max}$ è proporzionale a $g^{-1/3}$. Questo pianeta ha una gravità di circa il 7% inferiore a quella terrestre, e un fusto dello stesso diametro può essere più alto soltanto di un fattore $\sqrt[3]{9{,}81/{{g|2}}}\approx{{fr|3}}$, cioè del 2 o 3%. Per raddoppiare l'altezza possibile servirebbe una gravità otto volte minore. La radice cubica smorza molto le differenze, e lo stesso vale per il materiale: un legno due volte più rigido permette alberi più alti soltanto del 26%, perché $\sqrt[3]2\approx1{,}26$.

## Un ponte verso la biologia animale {#kleiber}

Gli esponenti frazionari compaiono in tutta la biologia della grandezza. Nel 1932 lo zootecnico svizzero Max Kleiber, lavorando in California, confrontò il consumo di energia a riposo di animali di masse molto diverse e trovò che cresceva circa come la massa alla potenza tre quarti:
$$P\propto M^{3/4}=\left(\sqrt[4]{M}\right)^3.$$
Un animale sedici volte più pesante consuma circa $16^{3/4}=(\sqrt[4]{16})^3=2^3=8$ volte più energia, cioè la metà, per chilogrammo di peso. Il rapporto fra consumo e massa decresce come $M^{-1/4}$: un topo consuma, per ogni grammo del suo corpo, molto più di un elefante. La legge di Kleiber è una regolarità empirica, discussa ancora oggi nei suoi dettagli, e gli esponenti misurati variano un poco da un gruppo di animali all'altro.

Corrado sottolinea una differenza fra le due leggi. L'esponente due terzi degli alberi si ricava da un modello meccanico, con ipotesi dichiarate; l'esponente tre quarti di Kleiber è nato da un grafico di misure, e le spiegazioni sono venute dopo. In entrambi i casi l'esponente frazionario condensa in un numero il modo in cui la forma di un organismo cambia con la sua grandezza.

## I limiti della legge {#limiti}

La formula di Greenhill descrive un cilindro uniforme, e un tronco vero si assottiglia verso l'alto, porta rami e foglie e ondeggia nel vento. Greenhill stesso calcolò l'altezza critica anche per colonne affusolate, ottenendo coefficienti diversi e lo stesso esponente due terzi. La meccanica, poi, è soltanto uno dei limiti. Sulla Terra gli alberi più alti, alcune sequoie della California, superano di poco i 115 metri, e uno studio pubblicato su Nature nel 2004 da George Koch e colleghi indicò il limite nel trasporto dell'acqua dalle radici alle foglie più alte, stimando un'altezza massima intorno ai 120-130 metri. Una legge di scala risponde alla domanda per cui è stata costruita, e la risposta completa richiede di confrontare tutti i limiti in gioco.

## Che cosa resta {#bilancio}

Scrivere una legge come potenza con esponente frazionario permette di rispondere subito alle domande di scala: quanto cambia l'altezza se il diametro raddoppia, quanto conta la gravità, quanto consuma un animale più grande. Il calcolo con le radici cubiche e quarte richiede le stesse regole delle potenze intere, valide per basi positive, e un controllo delle unità che segue le stesse regole. La pietra dei tronchi di Dabe conserva gli anelli; la formula di Greenhill aggiunge un'idea della loro altezza.

## Domande di controllo {#controllo}

::: esercizio Un tronco più grosso [medio]
Un fusto ha diametro 27 volte maggiore di un altro, dello stesso legno. Di quanto può essere più alto, secondo la legge di Greenhill?
>>> soluzione
L'altezza critica è proporzionale a $d^{2/3}$, quindi il fattore è $27^{2/3}=(\sqrt[3]{27})^2=3^2=9$. Chi risponde 27 tratta l'altezza come proporzionale al diametro.
:::

::: esercizio La gravità e gli alberi [medio]
Su un pianeta con gravità 27 volte minore di quella terrestre, quanto più alto potrebbe essere un albero dello stesso diametro e dello stesso legno?
>>> soluzione
L'altezza critica è proporzionale a $g^{-1/3}$; con $g$ ridotta di 27 volte il fattore è $\sqrt[3]{27}=3$. Una differenza enorme nella gravità produce una differenza modesta nell'altezza possibile.
:::

::: esercizio Il consumo per chilogrammo [medio]
Secondo la legge di Kleiber, un animale ha massa 81 volte quella di un altro. Quante volte consuma di più, e quanto consuma per chilogrammo rispetto all'altro?
>>> soluzione
Il consumo cresce come $M^{3/4}$: $81^{3/4}=(\sqrt[4]{81})^3=3^3=27$ volte. Per chilogrammo il rapporto vale $27/81=1/3$, cioè l'animale più grande consuma un terzo per ogni chilogrammo del suo corpo.
:::
