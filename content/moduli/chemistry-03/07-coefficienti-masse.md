---
id: m07
titolo: Due a uno, ma in che cosa
sottotitolo: Un cannello a idrogeno regolato leggendo i coefficienti dell'equazione come se fossero masse, e il conto che mostra di quanto si sbaglia
tipo: errore
livello: base
minuti: 25
luogo: sito:serre
concetti: rapporti molari nelle reazioni; massa molare; conversioni fra massa, moli e particelle; quantità di sostanza
fonti: P. Atkins, L. Jones, L. Laverman, Chemical Principles. The Quest for Insight, 7ª edizione, W. H. Freeman, 2016, capitolo «Fundamentals», sezioni sulla stechiometria; NFPA 2, Hydrogen Technologies Code, National Fire Protection Association, edizione 2023, per i limiti di infiammabilità dell'idrogeno; Libro della galassia, capitolo «Mole e quantità di sostanza», paragrafo «Errori frequenti»
c-nh: 2/2.016
c-no: 1/31.998
c-rm: nh/no
c-ex: rm/2
c-rs: 31.998/(2*2.016)
c-hb: nh-2*no
c-ph: hb/nh*100
---
## Il ragionamento {#ragionamento}

Nelle serre di {{colonia}} un tecnico deve saldare un tubo d'acciaio con un cannello alimentato a idrogeno e ossigeno, i due gas che l'impianto di elettrolisi produce ogni giorno. Il cannello ha due regolatori di flusso, tarati in grammi al minuto. Il tecnico ricorda l'equazione della combustione dell'idrogeno, scritta tante volte a scuola,

$$2\,\mathrm{H_2} + \mathrm{O_2} \rightarrow 2\,\mathrm{H_2O} ,$$

e ne trae una regola semplice: due parti di idrogeno per una di ossigeno. Regola i flussi su due grammi al minuto di idrogeno e un grammo al minuto di ossigeno, accende il cannello e si accorge che la fiamma è debole, pallida e scalda poco il metallo. Pensa a un difetto dell'ugello e chiama Bastien Leclerc.

## Perché sembra convincente {#plausibile}

Il ragionamento parte da un'equazione corretta e da un'osservazione vera: nella reazione, per ogni molecola di ossigeno, reagiscono due molecole di idrogeno. Il passo successivo, trasformare «due molecole per una» in «due grammi per uno», sembra innocuo perché nella vita quotidiana le ricette si danno in massa o in volume, e una ricetta che dice «due parti di farina e una di zucchero» si esegue con la bilancia. L'equazione chimica ha l'aspetto di una ricetta, e la si legge come tale.

C'è anche un aspetto del linguaggio. Si dice comunemente che l'acqua è fatta di «due parti di idrogeno e una di ossigeno», e la frase non specifica di che parti si tratti. Riferita agli atomi è giusta; riferita alla massa è sbagliata di un fattore sedici.

## Dove sbaglia {#errore}

I coefficienti di un'equazione chimica sono rapporti fra numeri di molecole, cioè fra quantità di sostanza. Per passare alle masse bisogna moltiplicare ciascun coefficiente per la massa molare della sostanza corrispondente. Due moli di idrogeno hanno una massa di $2 \times 2{,}016 = 4{,}032$ grammi; una mole di ossigeno ha una massa di 31,998 grammi. Il rapporto stechiometrico in massa fra ossigeno e idrogeno è quindi

$$\frac{m_{\mathrm{O_2}}}{m_{\mathrm{H_2}}} = \frac{31{,}998}{4{,}032} \approx {{rs|2}} :$$

circa otto grammi di ossigeno per ogni grammo di idrogeno, l'opposto di quanto pensava il tecnico.

Con i flussi regolati dal tecnico, ogni minuto entrano nel cannello {{nh|3}} moli di idrogeno e {{no|4}} moli di ossigeno. Il rapporto fra le moli è circa {{rm|1}} a 1, invece di 2 a 1: l'idrogeno è in eccesso di circa {{ex|0}} volte rispetto a quanto l'ossigeno può bruciarne. Quasi tutto l'idrogeno, circa il {{ph|0}}%, esce dal cannello senza bruciare. La poca combustione che avviene scalda una grande massa di gas inerte, e la fiamma resta fredda: ecco la fiamma pallida.

## Perché è pericoloso {#pericolo}

La fiamma debole è il danno minore. L'idrogeno incombusto si disperde nella serra, dove l'aria interna contiene ossigeno per le piante e per le persone. L'idrogeno forma miscele infiammabili con l'aria in un intervallo molto ampio di concentrazioni, all'incirca dal 4 al 75% in volume, e una miscela di questo tipo può essere accesa da una scintilla debolissima. Un cannello che scarica nell'ambiente quasi due grammi di idrogeno al minuto, cioè quasi una mole, riempie di gas infiammabile un locale chiuso in tempi che dipendono dal volume e dalla ventilazione. Le norme sull'uso dell'idrogeno impongono per questo sensori di concentrazione e ventilazione nei locali dove lo si usa.

Bastien chiude i rubinetti, ventila il locale e rifà il conto con il tecnico.

## La correzione {#correzione}

Il modo sicuro di regolare un cannello è partire dalle moli. Si sceglie la quantità di idrogeno da bruciare, si calcola la quantità di ossigeno necessaria con il rapporto molare dell'equazione, e si convertono entrambe in massa con le masse molari. Per bruciare un grammo di idrogeno al minuto, cioè circa 0,496 moli, servono 0,248 moli di ossigeno, cioè circa 7,94 grammi. Nella pratica i cannelli lavorano con un leggero eccesso di uno dei due gas, a seconda del lavoro da fare, ma l'eccesso è di qualche per cento, lontanissimo dal fattore quindici della prima regolazione.

Bastien suggerisce anche un controllo da fare a mente prima di regolare qualunque miscela: la somma delle masse dei reagenti deve essere uguale alla massa del prodotto, e il prodotto di un grammo di idrogeno con otto grammi di ossigeno sono nove grammi d'acqua. Se le masse non tornano con un rapporto ragionevole, i coefficienti sono stati letti nel modo sbagliato.

## Se i regolatori fossero stati volumetrici {#volumi}

Il conto riserva una sorpresa. Molti cannelli hanno regolatori tarati in litri al minuto invece che in grammi. Per i gas, a parità di temperatura e pressione, il volume è proporzionale al numero di molecole, come stabilisce la legge di Avogadro: due litri di idrogeno contengono il doppio di molecole di un litro di ossigeno, nelle stesse condizioni. Con regolatori volumetrici, quindi, la regola del tecnico, due parti di idrogeno per una di ossigeno, sarebbe stata giusta. Lo è anche storicamente: all'inizio dell'Ottocento Joseph Louis Gay-Lussac osservò che i gas reagiscono in rapporti di volume semplici, e fu proprio questa osservazione a suggerire ad Amedeo Avogadro che volumi uguali di gas diversi contengono lo stesso numero di particelle.

L'errore del tecnico, dunque, stava nell'aver applicato a dei flussi in massa una regola che vale per le moli e, nel caso dei gas, per i volumi; il numero due era giusto. È un buon esempio del fatto che una regola corretta in un contesto diventa pericolosa quando se ne dimentica il fondamento.

## Un errore che ritorna {#ritorno}

Lo stesso errore compare in forme diverse in tutta la colonia. Chi prepara una soluzione nutritiva leggendo una formula come se gli indici fossero masse, chi calcola il propellente della navetta usando i coefficienti come chilogrammi, chi stima la quantità di ossigeno nell'acqua pensando che sia un terzo della massa perché gli atomi di ossigeno sono un terzo degli atomi. In ogni caso la cura è la stessa: le formule e le equazioni contano particelle; per pesare servono le masse molari.

## Domande di controllo {#controllo}

::: esercizio L'ossigeno nell'acqua [base]
Gli atomi di ossigeno sono un terzo degli atomi di una molecola d'acqua. Quale frazione della massa dell'acqua è ossigeno?
>>> soluzione
La frazione in massa è $15{,}999/18{,}015 \approx 0{,}888$, cioè circa l'89%. Il terzo riguarda il numero di atomi; la massa dipende anche dalla massa di ciascun atomo, e un atomo di ossigeno pesa circa sedici volte uno di idrogeno.
:::

::: esercizio Il metano [medio]
Nella combustione del metano, $\mathrm{CH_4} + 2\,\mathrm{O_2} \rightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O}$, quanti grammi di ossigeno servono per un grammo di metano?
>>> soluzione
Un grammo di metano è $1/16{,}04 \approx 0{,}0623$ moli; servono il doppio di moli di ossigeno, 0,1247, cioè circa 3,99 grammi. Il coefficiente 2 diventa un rapporto in massa di circa 4, perché la molecola di ossigeno pesa il doppio di quella di metano.
:::
