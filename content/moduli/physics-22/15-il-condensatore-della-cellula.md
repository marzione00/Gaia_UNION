---
id: m15
titolo: Il condensatore della cellula
sottotitolo: Ponte fra il potenziale elettrico e la biologia, raccontato nelle serre abbandonate dove un botanico misurava i potenziali delle foglie, sulla membrana di ogni cellula come condensatore sottilissimo, sui pochi ioni che bastano a caricarla, sul campo enorme che la attraversa e sul defibrillatore che scarica un condensatore attraverso il cuore
tipo: ponte
livello: approfondisci
minuti: 40
luogo: sito:serre-abbandonate
concetti: capacità; condensatore piano; potenziale e differenza di potenziale; dielettrici e costante dielettrica; energia del condensatore; campo come gradiente del potenziale
fonti: Libro della galassia, capitolo «Potenziale ed energia elettrica», paragrafi «Potenziale, conduttori, capacità e dielettrici» ed «Energia immagazzinata in un condensatore»; per i valori dei potenziali di membrana e dell'energia dei defibrillatori, le rassegne di fisiologia e di cardiologia d'emergenza correnti
---
## Il banco del botanico {#botanico}

Le serre di Lopa furono abbandonate quando la colonia costruì serre più grandi vicino alla città. Fra i bancali vuoti è rimasto il laboratorio di un botanico della prima generazione, con un amplificatore per microelettrodi, una pipetta di vetro tirata fino a una punta di frazioni di micrometro e un quaderno di misure sulle foglie delle piante terrestri coltivate allora. Leena Virtanen, la medica della colonia, ci porta Elisa Lombardi per recuperare l'amplificatore, che le servirà in infermeria. Davanti al quaderno, le spiega che ogni cellula vivente porta un condensatore carico.

## La membrana come condensatore {#membrana}

Ogni cellula è racchiusa da una membrana fatta di un doppio strato di lipidi, molecole con una testa che ama l'acqua e due code oleose che la evitano. Le code si affacciano fra loro e formano un velo isolante spesso qualche nanometro, con una costante dielettrica di circa 2, come un olio. Dentro e fuori c'è acqua salata, un conduttore. La membrana è dunque un condensatore piano: due armature conduttrici, il citoplasma e il liquido esterno, separate da un dielettrico sottilissimo.

Con un dielettrico spesso circa due nanometri e mezzo e costante dielettrica 2,1, la formula del condensatore piano dà

$$\frac{C}{A} = \frac{\varepsilon_r\varepsilon_0}{d} \approx \frac{2{,}1 \cdot 8{,}85 \times 10^{-12}}{2{,}5 \times 10^{-9}}\ \text{F/m}^2 \approx 7 \times 10^{-3}\ \text{F/m}^2,$$

cioè circa 0,7 microfarad per centimetro quadrato. Le misure sulle cellule più diverse, dai neuroni di calamaro alle cellule muscolari, danno un valore molto vicino a un microfarad per centimetro quadrato. Per un condensatore così sottile è una capacità enorme: un centimetro quadrato di membrana vale quanto due lastre di un metro quadrato tenute nel vuoto a meno di nove micrometri l'una dall'altra.

## Il potenziale di riposo {#riposo}

Una cellula nervosa a riposo ha l'interno a un potenziale di circa 70 millivolt più basso dell'esterno. La differenza nasce dagli ioni: pompe molecolari spingono fuori gli ioni sodio e dentro gli ioni potassio, e la membrana lascia filtrare più facilmente il potassio, che tende a uscire e porta via carica positiva. Nelle cellule delle piante il meccanismo principale è una pompa di protoni, e il potenziale è più negativo, spesso fra $-120$ e $-200$ millivolt.

Settanta millivolt sembrano poca cosa, ma la membrana è sottilissima. Su uno spessore di circa cinque nanometri, contando anche le teste dei lipidi, il campo vale

$$E \approx \frac{0{,}07\ \text{V}}{5 \times 10^{-9}\ \text{m}} \approx 1{,}4 \times 10^7\ \text{V/m},$$

più di quattro volte il campo che fa scoccare le scintille nell'aria terrestre. Molte proteine della membrana, i canali ionici, hanno parti cariche che sentono questo campo e cambiano forma quando il potenziale cambia, aprendo o chiudendo un passaggio per gli ioni.

## Quanti ioni servono {#ioni}

Per caricare un condensatore a una tensione $V$ serve la carica $Q = CV$. Per un metro quadrato di membrana a 70 mV,

$$\frac{Q}{A} = 10^{-2}\ \text{F/m}^2 \cdot 0{,}07\ \text{V} = 7 \times 10^{-4}\ \text{C/m}^2,$$

cioè circa 4400 ioni monovalenti per ogni micrometro quadrato. Una cellula sferica di venti micrometri di diametro ha una superficie di circa 1300 micrometri quadrati, e le bastano poco più di cinque milioni di ioni in eccesso su un lato della membrana per portarsi a 70 mV. Sembrano molti, ma la stessa cellula contiene circa $3{,}5 \times 10^{11}$ ioni potassio. La carica che stabilisce il potenziale di riposo corrisponde dunque a meno di due centomillesimi degli ioni presenti: il citoplasma resta neutro in ogni punto, a parte uno strato sottilissimo a ridosso della membrana.

La stessa piccolezza spiega la rapidità dei segnali nervosi. Durante un potenziale d'azione il potenziale della membrana passa in meno di un millisecondo da $-70$ a circa $+30$ millivolt, e per farlo basta che una frazione minuscola degli ioni sodio esterni attraversi la membrana. La concentrazione degli ioni quasi non cambia, e la cellula può ripetere il segnale centinaia di volte prima che le pompe debbano recuperare.

## L'energia di una cellula {#energia}

La cellula di venti micrometri ha una capacità $C \approx 10^{-2}\ \text{F/m}^2 \cdot 1{,}3 \times 10^{-9}\ \text{m}^2 \approx 1{,}3 \times 10^{-11}$ F, e a 70 mV immagazzinerebbe un'energia

$$U = \tfrac12 CV^2 \approx 3 \times 10^{-14}\ \text{J}.$$

È un'energia minuscola, eppure il potenziale di membrana regola il trasporto di nutrienti, la contrazione dei muscoli e il funzionamento di ogni nervo. Le pompe che lo mantengono consumano una parte notevole dell'energia di un organismo, nel cervello umano una frazione rilevante del suo consumo totale.

## Il defibrillatore {#defibrillatore}

Nell'infermeria di {{colonia}} Leena tiene un defibrillatore. Quando il cuore entra in fibrillazione ventricolare, le sue cellule si contraggono in modo disordinato e il sangue smette di circolare. Il defibrillatore applica una scarica che porta contemporaneamente gran parte delle cellule del cuore allo stato eccitato; dopo la scarica le cellule ripartono insieme, e il pacemaker naturale del cuore può riprendere il controllo.

Il cuore dell'apparecchio è un condensatore. Un defibrillatore moderno lo carica a circa 2000 volt e rilascia, con una forma d'onda in due fasi, un'energia fra 120 e 200 joule, fino a 360 nei modelli che aumentano l'energia a ogni scarica. Con 200 J a 2000 V la capacità necessaria è

$$C = \frac{2U}{V^2} = \frac{400}{4 \times 10^6}\ \text{F} = 100\ \mu\text{F}.$$

Il corpo, fra le due piastre, ha una resistenza di qualche decina di ohm, e la corrente di picco è dell'ordine di venti ampere per una decina di millisecondi. Leena insiste su un punto: l'energia scritta sulla manopola è quella del condensatore, e la parte che raggiunge il cuore dipende dalla resistenza del torace, dal contatto delle piastre e dal percorso della corrente.

## Misurare una cellula {#misura}

L'amplificatore che Leena recupera dal banco del botanico serve proprio a misurare questi potenziali. La pipetta di vetro, piena di una soluzione salina, viene spinta attraverso la membrana di una cellula, e un secondo elettrodo resta nel liquido esterno: il voltmetro misura la differenza di potenziale fra l'interno e l'esterno. Il problema è che la cellula è un condensatore minuscolo, e un voltmetro comune, per misurare, lascia passare una piccola corrente che la scaricherebbe. Per questo l'amplificatore ha una resistenza d'ingresso di miliardi di ohm, che preleva una corrente di picoampere.

Anche la pipetta è un condensatore: la soluzione al suo interno e il liquido esterno sono separati dalla parete di vetro sottile della punta. Quella capacità, pochi picofarad, si somma a quella della cellula e rallenta la misura delle variazioni rapide del potenziale. Gli amplificatori per microelettrodi hanno un circuito che compensa la capacità della pipetta, e il quaderno del botanico riporta, accanto a ogni misura, la regolazione di quel circuito.

::: esercizio La corrente del voltmetro [medio]
Un voltmetro con resistenza d'ingresso di 10 MΩ misura una cellula da 13 pF. In quanto tempo la scaricherebbe?
>>> soluzione
Il tempo caratteristico è $RC = 10^7 \cdot 1{,}3 \times 10^{-11} \approx 1{,}3 \times 10^{-4}$ s, una frazione di millisecondo: la misura sarebbe falsata. Con $10^{9}$ Ω o più il tempo sale a decine di millisecondi e oltre, mentre le pompe della cellula ristabiliscono di continuo il potenziale.
:::

## Riassunto {#riassunto}

La membrana di ogni cellula è un condensatore piano con un dielettrico lipidico di pochi nanometri e una capacità di circa un microfarad per centimetro quadrato. Il potenziale di riposo, circa $-70$ mV nei neuroni e spesso fra $-120$ e $-200$ mV nelle piante, produce nella membrana un campo di oltre dieci milioni di volt al metro. Per caricare la membrana basta una frazione minuscola degli ioni della cellula, e il potenziale può cambiare rapidamente senza alterare le concentrazioni. Il defibrillatore scarica attraverso il torace un condensatore di circa cento microfarad caricato a duemila volt, con energie fra 120 e 200 joule.

## Domande di controllo {#controllo}

::: esercizio La cellula più piccola [base]
Quanti ioni monovalenti servono per caricare a 70 mV una cellula di 10 µm di diametro?
>>> soluzione
La superficie è un quarto di quella della cellula da 20 µm, circa 310 µm²; con 4400 ioni per µm² servono circa $1{,}4 \times 10^6$ ioni.
:::

::: esercizio Il campo nella membrana vegetale [base]
Quale campo attraversa una membrana di 5 nm con un potenziale di $-180$ mV?
>>> soluzione
$E = 0{,}18/5 \times 10^{-9} = 3{,}6 \times 10^7$ V/m.
:::

::: esercizio Il condensatore del defibrillatore [medio]
Un defibrillatore immagazzina 150 J in un condensatore da 120 µF. A quale tensione è carico, e quale carica porta?
>>> soluzione
$V = \sqrt{2U/C} = \sqrt{300/1{,}2 \times 10^{-4}} \approx 1600$ V; $Q = CV \approx 0{,}19$ C.
:::
