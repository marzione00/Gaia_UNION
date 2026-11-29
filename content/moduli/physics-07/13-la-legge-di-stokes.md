---
id: m13
titolo: La legge di Stokes e la goccia di Millikan
sottotitolo: Dalla resistenza dell'aria sui pendoli degli orologi alla misura della carica dell'elettrone, la storia di una formula che si ritrova nella nebbia della sorgente calda
tipo: scoperta
livello: approfondisci
minuti: 35
luogo: raro:sorgente
concetti: resistenza viscosa; velocità limite; resistenza quadratica; misura delle forze; condizione di equilibrio
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafo [«Resistenza del mezzo e velocità limite»](unit:physics-07#s-2-6-6); G. G. Stokes, On the Effect of the Internal Friction of Fluids on the Motion of Pendulums, Transactions of the Cambridge Philosophical Society 9 (1851); O. Reynolds, Philosophical Transactions of the Royal Society 174 (1883); R. A. Millikan, On the Elementary Electrical Charge and the Avogadro Constant, Physical Review 2 (1913); R. P. Feynman, Cargo Cult Science, discorso al California Institute of Technology (1974); J. C. Maxwell, On the Viscosity or Internal Friction of Air and Other Gases, Philosophical Transactions of the Royal Society 156 (1866)
c-rho: pPa*0.029/(8.314*T)
c-vs: 2*(5e-6)^2*1000*g/(9*2.05e-5)*1000
c-rr: sqrt(9*2.05e-5*0.003/(2*1000*g))*1e6
c-re: pPa*0.029/(8.314*T)*0.003*2*sqrt(9*2.05e-5*0.003/(2*1000*g))/2.05e-5
---
## La nebbia della sorgente {#nebbia}

La sorgente calda sotto le terrazze di travertino sgorga a quasi cento gradi, e sopra la vasca resta sospesa una nebbia di goccioline che il vento sposta lentamente. Tomás Ortega ci ha installato una piccola camera di vetro con una lampada e un microscopio orizzontale: le goccioline che entrano nella camera, illuminate di lato, appaiono come puntini luminosi che scendono adagio, a qualche millimetro al secondo. Misurando la velocità di caduta, Tomás ricava le dimensioni delle goccioline, e da queste il modo in cui la nebbia si forma e si dissolve. Il metodo usa una formula vecchia di più di un secolo e mezzo, e la sua storia attraversa la fisica dell'Ottocento e del Novecento.

## I pendoli di Stokes {#stokes}

Nel 1850 George Gabriel Stokes, professore a Cambridge, presentò alla Società filosofica di Cambridge una lunga memoria sull'effetto dell'attrito interno dei fluidi sul moto dei pendoli. Il problema era pratico. I pendoli degli orologi di precisione e quelli usati per misurare la gravità oscillavano nell'aria, e l'aria ne modificava il periodo e ne smorzava le oscillazioni. Per correggere le misure bisognava calcolare la forza che l'aria esercita su una sfera in moto lento.

Stokes risolse le equazioni del moto di un fluido viscoso intorno a una sfera, nell'ipotesi che il moto fosse abbastanza lento da trascurare l'inerzia del fluido rispetto alla sua viscosità. Il risultato, pubblicato nel 1851, è la formula che porta il suo nome:

$$ F = 6\pi\,\eta\, r\, v . $$

La forza è proporzionale alla viscosità del fluido, al raggio della sfera e alla sua velocità. Per una sfera che cade, la velocità limite si ottiene uguagliando la resistenza al peso, corretto per il galleggiamento:

$$ v_\ell = \frac{2\, r^2\,(\rho_s - \rho)\, g}{9\,\eta} . $$

La velocità limite cresce con il quadrato del raggio: una gocciolina dieci volte più grande cade cento volte più veloce.

## Il limite della formula {#reynolds}

L'ipotesi di Stokes, il moto lento, ha un significato preciso, chiarito trent'anni dopo da Osborne Reynolds. Nel 1883 Reynolds iniettò un filo d'inchiostro nell'acqua che scorreva in un tubo di vetro, e osservò che a basse velocità il filo restava diritto, mentre oltre una certa velocità si arricciava e si disperdeva. Il passaggio dipendeva da una combinazione della densità e della viscosità dell'acqua, della velocità e del diametro del tubo, il numero che oggi porta il suo nome. La formula di Stokes vale quando quel numero, calcolato per la sfera, è molto minore di uno. Per i pendoli degli orologi l'ipotesi reggeva a fatica; per le goccioline di una nebbia regge benissimo.

## La goccia di Millikan {#millikan}

La formula di Stokes divenne famosa grazie a un esperimento che nulla aveva a che fare con i pendoli. All'inizio del Novecento, all'Università di Chicago, Robert Millikan cercava di misurare la carica dell'elettrone. Insieme al suo studente Harvey Fletcher, dal 1909, nebulizzò goccioline d'olio fra due piastre metalliche orizzontali e le osservò con un microscopio, come Tomás osserva le goccioline della sorgente.

Il metodo si basava su due misure di velocità limite. A piastre scariche, una gocciolina cadeva alla sua velocità limite di Stokes, e dalla velocità si ricavava il raggio, quindi la massa. Poi Millikan applicava fra le piastre una tensione, e la forza elettrica sulla gocciolina, che portava qualche carica in eccesso, la faceva salire, ancora a velocità costante. Dal confronto fra le due velocità si ricavava la carica della gocciolina. Le cariche misurate risultavano sempre multipli interi di una stessa quantità: la carica elementare. Nel 1913 Millikan pubblicò un valore di circa $1{,}59 \times 10^{-19}$ coulomb, e nel 1923 ricevette il premio Nobel.

Per goccioline così piccole, di un micrometro circa, la formula di Stokes richiedeva una correzione, perché le dimensioni della gocciolina si avvicinano alla distanza media che una molecola d'aria percorre fra due urti, e l'aria smette di comportarsi come un fluido continuo. Millikan la introdusse e la misurò.

## Un valore troppo basso {#valore}

Il valore di Millikan era leggermente basso: il valore moderno della carica elementare è circa $1{,}602 \times 10^{-19}$ coulomb. L'errore veniva soprattutto dal valore della viscosità dell'aria che Millikan aveva usato nella formula di Stokes, un poco troppo piccolo. Nel 1974, in un discorso ai laureati del California Institute of Technology, Richard Feynman raccontò che cosa accadde dopo. Le misure successive della carica elementare salirono lentamente, una dopo l'altra, invece di saltare subito al valore giusto, come se ogni sperimentatore, trovando un valore molto più alto di quello di Millikan, cercasse un errore nel proprio lavoro, e smettesse di cercarlo quando il risultato si avvicinava a quello atteso. Feynman usava l'episodio per un consiglio ai futuri ricercatori: la regola principale è non ingannare sé stessi, e la persona più facile da ingannare è proprio chi fa la misura.

## Una previsione di Maxwell {#maxwell}

Perché la formula di Stokes funzioni sul pianeta come sulla Terra, la viscosità dell'aria deve essere quasi la stessa, nonostante la pressione cinquanta volte maggiore. La ragione fu trovata da James Clerk Maxwell. Nel 1860, nel suo primo lavoro sulla teoria cinetica dei gas, Maxwell ricavò che la viscosità di un gas dovrebbe essere indipendente dalla sua densità. In un gas più denso le molecole che trasportano quantità di moto da uno strato all'altro sono più numerose, ma ciascuna percorre fra due urti un tratto più breve, e i due effetti si compensano esattamente.

La previsione sembrava così strana che Maxwell stesso volle verificarla. Nel 1866, nella soffitta della sua casa di Londra, con l'aiuto della moglie Katherine, misurò lo smorzamento di dischi che oscillavano in un recipiente pieno d'aria a pressioni diverse, e trovò che lo smorzamento cambiava pochissimo con la pressione. La legge vale finché il gas resta lontano dalla condensazione; alle pressioni dell'atmosfera del pianeta la viscosità cresce di qualche per cento rispetto all'aria terrestre, una correzione piccola per le misure di Tomás.

## La nebbia, di nuovo {#ritorno}

Le goccioline della sorgente cadono nell'aria del pianeta come le goccioline di Millikan cadevano nell'aria di Chicago, e la formula di Stokes vale anche qui, perché la viscosità del gas è quasi la stessa. Una gocciolina d'acqua di cinque micrometri di raggio cade a circa {{vs|2}} mm/s. Rovesciando la formula, Tomás ricava il raggio dalla velocità: una gocciolina che scende a tre millimetri al secondo ha un raggio di circa {{rr|1}} micrometri. Il numero di Reynolds, circa {{re|3}}, conferma che il regime è viscoso, anche nell'aria densa del pianeta.

Dalla distribuzione dei raggi misurati in un'ora, Tomás ha visto che la nebbia, al mattino, è fatta di goccioline piccole che crescono man mano che l'aria si raffredda sopra la vasca, e che si dissolve quando le goccioline più grandi, cadendo più veloci, tornano nell'acqua. È lo stesso metodo che un secolo fa misurò la carica dell'elettrone, applicato a una domanda molto più modesta.

## Esercizi {#esercizi}

::: esercizio Il quadrato del raggio [base]
Una gocciolina di 10 micrometri di raggio cade nella camera di Tomás. A quale velocità, rispetto a quella di 5 micrometri?
>>> soluzione
La velocità di Stokes è proporzionale al quadrato del raggio: con un raggio doppio diventa quattro volte maggiore, circa $4 \times {{vs|2}}$ mm/s.
:::

::: esercizio Fin dove regge Stokes [avanzato]
Stima il raggio massimo di una gocciolina d'acqua per cui la formula di Stokes vale ancora nell'aria del pianeta, imponendo un numero di Reynolds pari a 0,5.
>>> soluzione
Con $v = 2 r^2 \rho_w g/(9\eta)$ e $Re = 2 r \rho v/\eta$, si ottiene $Re = 4 r^3 \rho\, \rho_w g/(9 \eta^2)$. Con i dati del pianeta, $Re = 0{,}5$ dà $r^3 \approx 0{,}5 \times 9 \times (2{,}05 \times 10^{-5})^2/(4 \times {{rho|1}} \times 1000 \times {{g|2}})$, cioè $r$ di circa 11 micrometri. Oltre quel raggio la formula sottostima la resistenza.
:::
