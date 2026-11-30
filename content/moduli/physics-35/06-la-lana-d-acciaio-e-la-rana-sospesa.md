---
id: m06
titolo: La lana d'acciaio e la rana sospesa
sottotitolo: Stima alla miniera che lava l'argilla bianca, dove un separatore magnetico trattiene granelli di pochi micrometri su una matrice di lana d'acciaio, per valutare quanto possono le forze magnetiche su materiali deboli, che cosa serve per far galleggiare l'acqua in un campo e perché sul pianeta basterebbe un magnete meno intenso che sulla Terra
tipo: stima
livello: applica
minuti: 35
luogo: sito:miniera
concetti: diamagnetismo; paramagnetismo e legge di Curie; momento magnetico dell'elettrone
fonti: Libro della galassia, capitolo «Equazioni di Maxwell e magnetismo della materia», paragrafi «Il momento magnetico dell'elettrone», «Diamagnetismo» e «Paramagnetismo e legge di Curie»; per la levitazione, il lavoro di Berry e Geim del 1997 sulla rana sospesa nel magnete di Nimega
c-lev: 4*pi*1e-7*1000*g/9e-6
c-blev: 16*sqrt(g/9.81)
---
## Un'argilla troppo scura {#argilla}

La miniera di Seel estrae un'argilla bianca simile al caolino, che {{colonia}} usa per le ceramiche dei suoi forni, per i filtri dell'acqua e come carica per la carta delle scuole. L'argilla di Seel ha un difetto: contiene granelli minuscoli di minerali con ferro, larghi un paio di micrometri, che la colorano di grigio. Fiorenzo Gallarati, che dirige la miniera, li toglie con un separatore magnetico: un cilindro riempito di lana d'acciaio inossidabile, dentro un elettromagnete che produce un campo di circa 2 tesla. L'argilla, sospesa in acqua, attraversa lentamente il cilindro; i granelli con il ferro restano attaccati ai fili, e la poltiglia che esce è bianca. Di tanto in tanto il magnete si spegne e un getto d'acqua lava via i granelli trattenuti.

Rinaldo Sfondrini, l'ingegnere che cura i magneti della colonia, propone a Fiorenzo di fare insieme qualche conto, per capire perché la lana d'acciaio è indispensabile e perché il flusso deve essere così lento.

## Il campo da solo non basta {#gradiente}

Un materiale paramagnetico in un campo uniforme si magnetizza e resta fermo. La forza lo spinge verso le zone di campo più intenso, e in un campo uniforme ogni punto vale l'altro. La forza su un volume $V$ con suscettività $\chi$ è proporzionale al prodotto fra il campo e la sua rapidità di variazione nello spazio:

$$F\approx\frac{\chi V}{\mu_0}\,B\,\frac{dB}{dx}.$$

Senza la lana d'acciaio, il campo dentro il cilindro cambia di qualche tesla su qualche decina di centimetri, e $B\,dB/dx$ vale una decina di T²/m. I fili d'acciaio, sottilissimi e ferromagnetici, si magnetizzano e concentrano il campo attorno a sé: vicino a un filo di 25 micrometri di raggio il campo cambia di circa un tesla su una distanza simile al raggio stesso. Il gradiente sale a circa $4\times10^4$ tesla al metro, e con un campo di 2 tesla il prodotto arriva a circa $8\times10^4$ T²/m, quasi diecimila volte più che senza la lana.

Fiorenzo chiede perché non usare fili ancora più sottili, se il gradiente cresce al diminuire del raggio. Rinaldo spiega il compromesso. Il gradiente vicino a un filo vale circa il campo diviso per il raggio del filo, ma si estende soltanto per una distanza simile al raggio: un filo sottilissimo cattura bene i granelli che gli passano accanto e ignora quelli che passano a qualche decina di micrometri. La lana d'acciaio usata nei separatori ha fili di qualche decina di micrometri, confrontabili con gli spazi fra un filo e l'altro, così che quasi ogni granello passa abbastanza vicino a un filo da essere catturato.

## La forza su un granello {#granello}

Un granello di due micrometri di diametro ha un volume di circa $4{,}2\times10^{-18}$ metri cubi. I minerali con ferro dell'argilla di Seel hanno una suscettività di circa un millesimo. Con questi numeri la forza magnetica vicino a un filo vale circa $2{,}7\times10^{-10}$ newton.

È una forza minuscola, ma il granello è ancora più piccolo. Con una densità di 3000 chilogrammi al metro cubo pesa, sul pianeta, circa $9\times10^{-14}$ newton, e la forza magnetica è circa tremila volte il suo peso. Il vero avversario è l'acqua che scorre. Per un granello sferico di raggio $r$ in moto relativo con velocità $v$ in un liquido di viscosità $\eta$, l'attrito vale $6\pi\eta rv$, la legge di Stokes. Per l'acqua e un raggio di un micrometro, l'attrito uguaglia la forza magnetica a circa 1,4 centimetri al secondo. Un flusso più veloce strapperebbe i granelli ai fili; per questo Fiorenzo fa scorrere l'argilla a meno di un centimetro al secondo.

L'industria terrestre del caolino usa separatori di questo tipo da decenni, con matrici di lana d'acciaio e, negli impianti più grandi, con magneti superconduttori; il principio è lo stesso, e le condizioni sono quelle stimate qui.

## Perché il paramagnetismo è debole {#debole}

Rinaldo spiega a Fiorenzo da dove viene quel millesimo. Gli ioni di ferro dei granelli hanno elettroni spaiati, e ciascun elettrone ha un momento magnetico vicino al **magnetone di Bohr**, $\mu_B\approx9{,}27\times10^{-24}$ J/T. In un campo di 2 tesla, la differenza di energia fra un momento allineato e uno opposto è di circa $2\times10^{-4}$ elettronvolt; l'energia termica a temperatura ambiente vale circa 0,025 elettronvolt. Nel modello a due orientamenti, la frazione netta di momenti allineati vale $\tanh(\mu_BB/kT)$, e per argomenti piccoli si riduce all'argomento stesso: circa 0,46 per cento. Il campo vince appena l'agitazione termica, ed è la ragione per cui il paramagnetismo, a temperatura ordinaria, è debole e segue la legge di Curie.

## L'ossigeno delle tute {#ossigeno}

Lo stesso conto spiega uno strumento che Fiorenzo usa ogni giorno. Prima di uscire dalla miniera, i minatori controllano l'ossigeno delle tute con un analizzatore che sfrutta il paramagnetismo. La molecola d'ossigeno ha due elettroni spaiati ed è paramagnetica, mentre l'azoto, l'anidride carbonica e il vapore acqueo sono debolmente diamagnetici. Dentro l'analizzatore, un piccolo manubrio di vetro pieno d'azoto è sospeso a un filo in un campo non uniforme; quando nel gas attorno c'è ossigeno, il gas viene attirato verso le zone di campo intenso e spinge via il manubrio, che ruota di un angolo proporzionale alla quantità d'ossigeno. La suscettività dell'ossigeno gassoso, a temperatura ambiente e alla pressione dell'aria terrestre, è di circa due milionesimi, positiva, e cresce in proporzione alla pressione e all'inverso della temperatura assoluta, come vuole la legge di Curie. L'ossigeno liquido, molto più denso, è attirato tanto da restare sospeso fra i poli di una calamita intensa.

## Far galleggiare l'acqua {#levitazione}

Fiorenzo ricorda una fotografia famosa, una piccola rana sospesa a mezz'aria dentro un magnete. Nel 1997, nel laboratorio dei campi intensi di Nimega, Andre Geim e i suoi colleghi fecero levitare una rana viva in un magnete di circa 16 tesla; con Michael Berry ne pubblicarono la teoria nello stesso anno, e nel 2000 ricevettero per quella ricerca un premio Ig Nobel. Geim avrebbe vinto dieci anni dopo il premio Nobel per il grafene.

La rana è fatta soprattutto d'acqua, e l'acqua è diamagnetica. La forza diamagnetica su un volume d'acqua può bilanciare il peso quando

$$\frac{|\chi|}{\mu_0}\,B\,\frac{dB}{dz}=\rho g.$$

Con $|\chi|=9\times10^{-6}$ e una densità di 1000 chilogrammi al metro cubo, sulla Terra serve un prodotto di circa 1400 T²/m. Sul pianeta di {{colonia}}, con una gravità di {{g|2}} metri al secondo quadrato, ne basta circa {{lev|0}} T²/m.

Il prodotto $B\,dB/dz$, in un magnete di forma data, cresce come il quadrato del campo massimo. Se sulla Terra servono 16 tesla, sul pianeta, a parità di forma del magnete, ne basterebbero circa {{blev|1}} tesla. Fiorenzo osserva che nessun magnete della colonia ci arriva neanche lontanamente: il separatore di Seel lavora a 2 tesla, e con quel campo l'acqua resta ben salda a terra.

## Domande di controllo {#controllo}

::: esercizio La condizione sul pianeta [base]
Si calcoli il prodotto $B\,dB/dz$ necessario per far levitare l'acqua sul pianeta, con $|\chi|=9\times10^{-6}$, $\rho=1000$ kg/m³ e $\mu_0=4\pi\times10^{-7}$ T·m/A.
>>> soluzione
$B\,dB/dz=\mu_0\rho g/|\chi|=4\pi\times10^{-7}\times1000\times{{g|2}}/9\times10^{-6}\approx{{lev|0}}$ T²/m.
:::

::: esercizio Il flusso massimo [medio]
Un granello di 1,0 μm di raggio subisce una forza magnetica di $2{,}7\times10^{-10}$ N. A quale velocità dell'acqua, di viscosità $1{,}0\times10^{-3}$ Pa·s, l'attrito di Stokes la uguaglia?
>>> soluzione
$v=F/(6\pi\eta r)=2{,}7\times10^{-10}/(6\pi\times10^{-3}\times10^{-6})\approx1{,}4\times10^{-2}$ m/s, circa 1,4 cm/s.
:::

::: esercizio I momenti allineati [avanzato]
Si stimi la frazione netta di momenti elettronici allineati in un campo di 2,0 T a 293 K, con $\mu_B=9{,}27\times10^{-24}$ J/T e $k=1{,}38\times10^{-23}$ J/K.
>>> soluzione
$\mu_BB/kT=9{,}27\times10^{-24}\times2{,}0/(1{,}38\times10^{-23}\times293)\approx4{,}6\times10^{-3}$; la tangente iperbolica di un numero così piccolo è quasi uguale al numero, e la frazione è circa 0,46%.
:::
