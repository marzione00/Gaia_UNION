---
id: m03
titolo: Fluidi in moto
sottotitolo: Capitolo di campo sull'acqua che scorre, lungo la condotta che porta l'acqua dall'avamposto sul fiume alla colonia, dalla portata e dall'equazione di continuità all'equazione di Bernoulli, dal contatore di Venturi alla velocità di un getto, fino alla viscosità e al numero di Reynolds che separano il moto ordinato da quello turbolento
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: portata ed equazione di continuità; equazione di Bernoulli; effetto Venturi; velocità di efflusso; viscosità; numero di Reynolds; moto laminare e turbolento; limiti del fluido ideale
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafi «Fluidi: pressione, galleggiamento e moto ideale» e «Fluidi in moto: applicazioni dell'equazione di Bernoulli»; D. Bernoulli, Hydrodynamica (Strasburgo, 1738); O. Reynolds, «An Experimental Investigation of the Circumstances which Determine whether the Motion of Water shall be Direct or Sinuous», Philosophical Transactions of the Royal Society 174 (1883)
c-q: pi*0.15^2*1.5*1000
c-v2: 1.5*(0.30/0.15)^2
c-dp: 0.5*1000*((1.5*(0.30/0.15)^2)^2-1.5^2)/1000
c-dh: 0.5*1000*((1.5*(0.30/0.15)^2)^2-1.5^2)/((13534-1000)*g)*100
c-vt: sqrt(2*g*25)
c-ve: sqrt(2*9.81*25)
c-xg: 2*sqrt(1.2*0.8)
c-re: round(1000*1.5*0.30/0.00091/1000)*1000
c-rc: 1000*0.1*0.002/0.00091
c-qr: 40*2*0.8
c-vg: 40*2*0.8/(12*3)
c-ph: 1000*g*60/1e5
---
## La condotta dell'avamposto {#condotta}

L'avamposto sul fiume è un gruppo di edifici bassi, a una giornata di barca risalendo la corrente da {{colonia}}, costruito dove il fiume esce da una gola rocciosa. Da qui parte la condotta che porta l'acqua potabile alla colonia: un tubo di trenta centimetri di diametro, interrato per buona parte del percorso, che scende con una pendenza lieve per molti chilometri fino alla cisterna sopra il porto. Lieke Vermeulen sale all'avamposto ogni mese per controllarla, e questa volta porta con sé Jonah Petrakis. Sulla condotta, a pochi passi dalla presa, c'è uno strumento che Jonah vuole capire: un tratto in cui il tubo si stringe a metà del suo diametro e poi si riallarga, con due prese di pressione, una sul tratto largo e una sulla strozzatura, collegate ai due rami di un tubo a U trasparente pieno in parte di mercurio. Il mercurio sta più in alto nel ramo collegato alla strozzatura.

Per capire quel dislivello servono due idee nuove rispetto ai fluidi in quiete: la conservazione della quantità di fluido che passa, e la conservazione dell'energia lungo il moto.

## La portata {#portata}

La grandezza più importante di un fluido che scorre in un tubo è la sua portata, il volume che attraversa una sezione in un secondo. Se il fluido attraversa una sezione di area $A$ con velocità $v$, perpendicolare alla sezione e uguale in tutti i punti, in un secondo avanza di un tratto $v$ e passa un volume $Av$:

$$Q = A\,v.$$

La condotta dell'avamposto, con un diametro di 30 centimetri, porta l'acqua a circa 1,5 metri al secondo, e la sua portata è di circa {{q|0}} litri al secondo, molta più acqua di quella che la colonia beve: il resto irriga le serre e i campi. Il fiume, più a valle, largo una quarantina di metri e profondo in media due, scorre a circa 0,8 m/s, con una portata di circa {{qr|0}} metri cubi al secondo.

## L'equazione di continuità {#continuita}

L'acqua è quasi incomprimibile: un metro cubo d'acqua resta un metro cubo anche sotto pressioni molto alte. In un tubo pieno, quindi, la quantità di acqua che entra in un tratto in un secondo deve essere uguale a quella che ne esce, altrimenti l'acqua si accumulerebbe o mancherebbe. La portata è la stessa in ogni sezione del tubo:

$$A_1 v_1 = A_2 v_2.$$

È l'[equazione di continuità](unit:physics-14#s-2-7). Dove il tubo si stringe, l'acqua accelera; dove si allarga, rallenta. Nella strozzatura del contatore, larga metà del tubo, l'area della sezione è un quarto, e l'acqua corre quattro volte più veloce, a circa {{v2|1}} m/s.

L'equazione di continuità si osserva ovunque. L'acqua di un fiume corre lenta nelle pianure larghe e veloce nelle gole; nella gola a monte dell'avamposto, larga dodici metri e profonda tre, la stessa portata del fiume passa a circa {{vg|1}} m/s. Il getto di un tubo da giardino accelera quando si stringe l'uscita con il pollice. Per l'aria, che è comprimibile, l'equazione va scritta per la massa, $\rho_1 A_1 v_1 = \rho_2 A_2 v_2$, ma finché le velocità restano molto minori di quella del suono la densità dell'aria cambia poco, e l'aria si comporta come un liquido.

## L'equazione di Bernoulli {#bernoulli}

Nella strozzatura l'acqua accelera, e per accelerare deve ricevere una forza. In un tubo orizzontale, l'unica forza disponibile è la differenza di pressione fra la parte larga, prima della strozzatura, e la strozzatura stessa: la pressione deve essere più alta dove l'acqua è lenta e più bassa dove è veloce. È quello che mostra il tubo a U del contatore.

Daniel Bernoulli, nella sua Hydrodynamica pubblicata nel 1738, mise questa idea in forma quantitativa con un ragionamento sull'energia. Si segue una porzione d'acqua lungo un tubo di flusso, mentre passa da una sezione a un'altra. Le forze di pressione delle porzioni vicine fanno su di essa un lavoro, positivo dove la spingono e negativo dove la frenano, e questo lavoro, per il teorema dell'energia cinetica, cambia la sua energia cinetica e potenziale. Se l'acqua è incomprimibile e priva di attriti interni, e se il moto è stazionario, il conto per unità di volume dà

$$p + \tfrac12 \rho v^2 + \rho g z = \text{costante lungo il tubo di flusso}.$$

È l'[equazione di Bernoulli](unit:physics-14#g-bernoulli). I tre termini sono tre forme di energia per unità di volume: la pressione, che si può pensare come energia di pressione; l'energia cinetica; l'energia potenziale gravitazionale. Lungo il moto le tre forme si scambiano, e la somma resta la stessa. Se il fluido è fermo, il termine cinetico si annulla e si ritrova la legge di Stevino: la pressione cresce dove la quota diminuisce.

## Il contatore di Venturi {#venturi}

Nel contatore della condotta l'acqua passa dal tratto largo, a 1,5 m/s, alla strozzatura, a circa {{v2|1}} m/s, alla stessa quota. Per l'equazione di Bernoulli la pressione nella strozzatura è più bassa di

$$\Delta p = \tfrac12 \rho\,(v_2^2 - v_1^2) \approx {{dp|1}}\ \text{kPa},$$

e il tubo a U, con l'acqua della condotta sopra il mercurio in entrambi i rami, mostra un dislivello di $\Delta p/[(\rho_\text{Hg} - \rho)g]$, circa {{dh|0}} centimetri. L'effetto prende il nome dal fisico Giovanni Battista Venturi, che lo studiò alla fine del Settecento, e il contatore funziona all'inverso: dal dislivello si ricava la differenza di pressione, dalla differenza di pressione la velocità, dalla velocità la portata. Lieke lo legge ogni mese, e una portata più bassa del solito le dice che a monte c'è una perdita o un'ostruzione.

L'effetto Venturi spiega molti fenomeni quotidiani: il nebulizzatore, in cui un getto d'aria veloce sopra un tubicino immerso in un liquido ne abbassa la pressione e aspira il liquido; il bruciatore a gas, che aspira l'aria necessaria alla fiamma; il carburatore dei vecchi motori, che aspira la benzina nella corrente d'aria.

## La velocità di un getto {#efflusso}

L'equazione di Bernoulli risponde anche a una domanda che Jonah si pone davanti alla cisterna sopra il porto: con quale velocità esce l'acqua da un foro aperto sul fondo? Sulla superficie della cisterna, larga, l'acqua scende lentamente, e la sua velocità è quasi nulla; all'uscita dal foro, profondo $h$ sotto la superficie, la pressione è quella dell'aria, uguale a quella sulla superficie. I termini di pressione si semplificano, e resta

$$\tfrac12 \rho v^2 = \rho g h \quad\Rightarrow\quad v = \sqrt{2gh}.$$

È la legge che Evangelista Torricelli aveva trovato sperimentalmente un secolo prima di Bernoulli: l'acqua esce con la stessa velocità che avrebbe un sasso caduto dalla superficie fino al foro. Da un foro 25 metri sotto la superficie della cisterna l'acqua uscirebbe sul pianeta a circa {{vt|1}} m/s, contro i {{ve|1}} m/s che avrebbe sulla Terra con la stessa altezza.

Il getto che esce da un foro laterale percorre una parabola, come un proiettile lanciato orizzontalmente. Se il foro è a una profondità $h$ sotto la superficie e a un'altezza $y$ sopra il suolo, il getto tocca terra a una distanza $2\sqrt{hy}$, indipendente dalla gravità: la gravità che accelera l'acqua nella cisterna è la stessa che la fa cadere fuori. Per un foro 1,2 metri sotto la superficie e 0,8 metri sopra il suolo, la distanza è di circa {{xg|2}} metri, su questo pianeta come sulla Terra.

## L'attrito dei fluidi {#viscosita}

L'equazione di Bernoulli ignora un fatto che chiunque abbia versato miele conosce: i fluidi oppongono resistenza allo scorrimento. Uno strato di fluido che scorre sopra un altro lo trascina e ne viene frenato, e la forza di attrito fra gli strati è tanto più grande quanto più rapidamente la velocità cambia da uno strato all'altro. La proprietà che misura questa resistenza si chiama viscosità. L'acqua a temperatura ambiente ha una viscosità di circa un millesimo di pascal per secondo; il miele, migliaia di volte di più; l'aria, circa cinquanta volte di meno.

In un tubo, la viscosità ha due conseguenze. La prima: l'acqua a contatto con la parete è ferma, e la velocità cresce verso il centro, dove è massima; la velocità $v$ della formula della portata è una velocità media. La seconda: per mantenere il flusso serve una differenza di pressione fra l'inizio e la fine del tubo, che compensa l'attrito. Nella condotta dell'avamposto, lunga molti chilometri, la pressione all'arrivo è più bassa di quella prevista dall'equazione di Bernoulli, e la differenza è energia trasformata in calore. Per un tubo stretto e un flusso lento, la portata è proporzionale alla differenza di pressione e alla quarta potenza del raggio: un tubo largo il doppio, a parità di pressione, porta sedici volte più fluido. È la legge di Hagen e Poiseuille, studiata nella prima metà dell'Ottocento da un ingegnere tedesco e da un medico francese che si interessava al flusso del sangue.

## Ordine e turbolenza {#reynolds}

Nel 1883 l'ingegnere britannico Osborne Reynolds fece scorrere acqua in un tubo di vetro e vi iniettò un filo sottile di inchiostro. A basse velocità il filo restava diritto, come una linea tracciata nel tubo: il moto era laminare, ordinato in strati che scivolano l'uno sull'altro. Oltre una certa velocità il filo si spezzava di colpo in vortici e si mescolava a tutta l'acqua: il moto era diventato turbolento.

Reynolds mostrò che il passaggio dipende da un numero puro, che alla velocità $v$ associa il diametro $D$ del tubo, la densità $\rho$ e la viscosità $\eta$ del fluido:

$$\text{Re} = \frac{\rho v D}{\eta}.$$

Il [numero di Reynolds](unit:physics-14#s-2-7) confronta gli effetti dell'inerzia, che tendono a rompere il moto in vortici, con quelli della viscosità, che li smorzano. In un tubo, il moto resta di solito laminare sotto un valore di circa duemila, e diventa turbolento sopra qualche migliaio. Nella condotta dell'avamposto, con un diametro di 30 centimetri e una velocità di 1,5 m/s, il numero di Reynolds vale circa {{re|0}}, e il moto è pienamente turbolento. Nel tubicino di due millimetri di un sistema a goccia delle serre, con l'acqua a 10 centimetri al secondo, vale circa {{rc|0}}, e il moto è laminare.

La turbolenza cambia le regole. In un tubo turbolento l'attrito cresce quasi con il quadrato della velocità, e raddoppiare la portata costa quasi quattro volte di più in pressione. I vortici mescolano il fluido, e per questo un cucchiaino che gira nel tè lo raffredda in fretta, e il fumo di una ciminiera, prima diritto, si sfrangia poco sopra il comignolo.

## I limiti del fluido ideale {#limiti}

L'equazione di Bernoulli vale per un fluido ideale: incomprimibile, privo di viscosità, in moto stazionario, lungo un tubo di flusso. Ognuna di queste ipotesi può cadere. La viscosità introduce perdite, che nelle condotte lunghe diventano la parte principale del conto. La turbolenza rende il moto instabile, e le velocità e le pressioni oscillano attorno a una media. Le pompe e le turbine aggiungono o tolgono energia, e vanno messe esplicitamente nel bilancio. Per i gas a velocità prossime a quella del suono la densità cambia, e l'equazione va riscritta.

C'è infine un equivoco ricorrente: l'idea che dove un fluido è più veloce la pressione sia sempre più bassa. L'equazione di Bernoulli lo dice soltanto lungo uno stesso tubo di flusso, per un fluido ideale. Due getti diversi, prodotti da due pompe diverse, possono avere velocità e pressioni qualunque; e il getto che esce libero da un tubo nell'aria ha la pressione dell'aria che lo circonda, qualunque sia la sua velocità.

## Riassunto {#riassunto}

La portata di un fluido è il volume che attraversa una sezione in un secondo, $Q = Av$. Per un fluido incomprimibile la portata è la stessa in ogni sezione di un tubo, e il fluido accelera dove il tubo si stringe. Lungo un tubo di flusso di un fluido ideale in moto stazionario, la somma della pressione, dell'energia cinetica per unità di volume e dell'energia potenziale per unità di volume resta costante: è l'equazione di Bernoulli. Ne seguono l'effetto Venturi, la pressione più bassa nelle strozzature, e la legge di Torricelli per la velocità di efflusso, $v = \sqrt{2gh}$. I fluidi reali sono viscosi, e la viscosità produce perdite di pressione; il numero di Reynolds dice se il moto è laminare o turbolento.

## Domande di controllo {#controllo}

::: esercizio La gola del fiume [base]
Un fiume largo 30 metri e profondo 2 scorre a 1 m/s. In una gola larga 10 metri e profonda 3, quanto vale la sua velocità?
>>> soluzione
La portata è $30 \times 2 \times 1 = 60$ m³/s, e nella gola la sezione è di 30 m²: la velocità vale 2 m/s.
:::

::: esercizio Il getto dalla cisterna [medio]
Da quale profondità sotto la superficie di una cisterna deve uscire l'acqua, sul pianeta, per avere una velocità di 10 m/s?
>>> soluzione
$h = v^2/(2g) = 100/(2 \times {{g|2}}) \approx 5{,}7$ m.
:::

::: esercizio La pressione nella strozzatura [medio]
Nella strozzatura di un contatore di Venturi la pressione relativa diventa negativa. Che cosa significa, e che cosa si vede nel tubo verticale?
>>> soluzione
La pressione assoluta nella strozzatura è più bassa di quella dell'aria esterna. Il tubo verticale, aperto in cima, aspira aria invece di sostenere una colonna d'acqua; se è immerso in un recipiente, ne aspira il liquido, come in un nebulizzatore.
:::

::: esercizio Il tubo raddoppiato [avanzato]
Una condotta in regime laminare viene sostituita con una di diametro doppio, a parità di lunghezza e di differenza di pressione. Di quanto cresce la portata? E se il regime fosse turbolento, crescerebbe di più o di meno?
>>> soluzione
In regime laminare la portata cresce con la quarta potenza del raggio, di 16 volte. In regime turbolento l'attrito cresce più rapidamente con la velocità, e la portata cresce meno, di circa sei volte e mezzo per un tubo liscio.
:::
