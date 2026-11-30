---
id: m06
titolo: La lentezza degli elettroni
sottotitolo: Stima all'ingresso della miniera, alimentata da una linea d'alluminio lunga cinque chilometri, della velocità con cui gli elettroni avanzano nel cavo, del tempo che impiegherebbe un singolo elettrone ad arrivare dal borgo, della carica mobile che il cavo contiene e dell'energia che la linea perde per strada al freddo del pianeta
tipo: stima
livello: applica
minuti: 35
luogo: sito:miniera
concetti: velocità di deriva; corrente elettrica e densità di corrente; resistività e sua dipendenza dalla temperatura; potenza ed effetto Joule; legge di Ohm e resistenza
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Corrente e conservazione locale della carica» e «Resistenza e resistività»
c-tt: 5000/1.73e-5/(year*86400)
c-ra: 2.65*(1+0.0040*(Tc-20))
c-rl: ra*1e-8*1e4/1.2e-4
c-pl: 3600*ra*1e-8*1e4/1.2e-4/1000
c-pp: 100*3600*ra*1e-8*1e4/1.2e-4/180000
---
## La linea della miniera {#linea}

La miniera Moora sta a cinque chilometri dal borgo, oltre una fila di creste di dune. L'energia le arriva attraverso una linea interrata: due conduttori d'alluminio con una sezione di 120 mm² ciascuno, che corrono paralleli sotto la regolite, uno per l'andata e uno per il ritorno della corrente. Nelle ore di lavoro la linea porta 60 ampere a 3000 volt, 180 kilowatt per le pompe, i frantoi e i nastri trasportatori.

All'ingresso della miniera Pietro Sartori guarda il quadro d'arrivo della linea e chiede ad Aigerim Nurlanova quanto tempo impiegano gli elettroni partiti dal borgo ad arrivare fin lì. Aigerim gli propone di stimarlo da solo, con tre numeri.

## Quanti elettroni liberi {#densita}

Il primo numero è la densità degli elettroni di conduzione nell'alluminio. Un metro cubo d'alluminio pesa 2700 chilogrammi, e una mole pesa 27 grammi: in un metro cubo ci sono $10^5$ moli, cioè circa $6 \times 10^{28}$ atomi. Ogni atomo d'alluminio cede alla conduzione tre elettroni, e la densità degli elettroni liberi è quindi

$$n \approx 1{,}8 \times 10^{29}\ \text{m}^{-3},$$

più del doppio di quella del rame.

## La velocità di deriva {#deriva}

Il secondo numero è la sezione del conduttore, $A = 1{,}2 \times 10^{-4}$ m², il terzo la corrente, 60 A. Dalla relazione $I = nAev_d$:

$$v_d = \frac{I}{nAe} = \frac{60}{1{,}8 \times 10^{29} \cdot 1{,}2 \times 10^{-4} \cdot 1{,}602 \times 10^{-19}}\ \text{m/s} \approx 1{,}7 \times 10^{-5}\ \text{m/s}.$$

Diciassette millesimi di millimetro al secondo: in un'ora un elettrone avanza di circa sei centimetri.

## Il viaggio di un elettrone {#viaggio}

Per percorrere i cinque chilometri della linea, a quella velocità, un elettrone impiegherebbe

$$t = \frac{5000\ \text{m}}{1{,}7 \times 10^{-5}\ \text{m/s}} \approx 2{,}9 \times 10^8\ \text{s},$$

più di nove anni terrestri, circa {{tt|1}} anni del pianeta. La miniera, naturalmente, riceve energia dall'istante in cui la linea viene chiusa. L'energia viaggia nel campo elettromagnetico che circonda i conduttori, e gli elettroni che si muovono dentro il cavo della miniera sono quelli che stavano già lì. Un tubo pieno d'acqua dà la stessa sensazione: aprendo il rubinetto, l'acqua che esce è quella più vicina, spinta da una pressione che si è trasmessa lungo tutto il tubo.

La stima vale per una linea in corrente continua, come questa. Nelle linee in corrente alternata a 50 cicli al secondo gli elettroni oscillano avanti e indietro di una frazione di micrometro, e un elettrone partito dalla centrale resta sempre a un passo dal punto di partenza.

## La velocità del segnale {#segnale}

Se gli elettroni sono così lenti, Pietro vuole sapere quanto tempo passa fra l'istante in cui Aigerim chiude l'interruttore nel borgo e quello in cui i motori della miniera ricevono la tensione. A propagarsi è il campo elettrico, che viaggia lungo i conduttori guidato dalla loro presenza. In un cavo interrato, con l'isolante intorno ai conduttori, la velocità di propagazione è una frazione della velocità della luce, di solito fra la metà e i due terzi a seconda della costante dielettrica dell'isolante. Con due terzi della velocità della luce, cinque chilometri si percorrono in

$$t \approx \frac{5000}{2 \times 10^8}\ \text{s} = 25\ \mu\text{s},$$

venticinque milionesimi di secondo. Il rapporto fra il tempo del segnale e il tempo di un elettrone è di circa $10^{13}$: diecimila miliardi. Per la rete del borgo i venticinque microsecondi sono trascurabili, e la linea si può trattare come un circuito in cui la tensione cambia nello stesso istante dappertutto. Per un segnale che varia milioni di volte al secondo, come quello delle antenne, la stessa linea sarebbe invece lunga molte volte la lunghezza d'onda, e il modello del circuito semplice smetterebbe di valere.

::: esercizio Il segnale e l'elettrone [base]
Quanto tempo impiega il segnale a percorrere una linea di 30 km a due terzi della velocità della luce?
>>> soluzione
$t = 30\,000/2 \times 10^8 = 1{,}5 \times 10^{-4}$ s, cioè 150 µs.
:::

## Un mare di carica {#carica}

La lentezza degli elettroni ha come contropartita il loro numero. Un conduttore della linea ha un volume di $1{,}2 \times 10^{-4} \cdot 5000 = 0{,}6$ metri cubi, e contiene elettroni liberi per una carica complessiva di

$$Q = neAL \approx 1{,}8 \times 10^{29} \cdot 1{,}602 \times 10^{-19} \cdot 0{,}6\ \text{C} \approx 1{,}7 \times 10^{10}\ \text{C},$$

una carica enorme, perfettamente compensata da quella degli ioni positivi del reticolo. Per far passare 60 coulomb al secondo basta spostare di pochissimo questo mare di carica.

Anche il disordine è enorme. Gli elettroni di conduzione dell'alluminio si muovono, per ragioni quantistiche che il modello di Sommerfeld chiarisce, con velocità di circa due milioni di metri al secondo in direzioni casuali. La deriva è un'increspatura su quel moto: circa un centomiliardesimo della velocità tipica.

## Quanto perde la linea {#perdite}

Aigerim aggiunge un'ultima stima, quella che le interessa di più. Il percorso della corrente è lungo dieci chilometri, andata e ritorno. A 20 gradi l'alluminio ha una resistività di $2{,}65 \times 10^{-8}$ Ω·m, che con un coefficiente di temperatura di circa 0,0040 per grado scende a circa {{ra|2}} × 10⁻⁸ Ω·m alla temperatura media del pianeta, {{Tc|0}} gradi. La resistenza della linea, $R = \rho L/A$, vale circa {{rl|2}} Ω, e con 60 ampere la potenza dissipata vale $RI^2 \approx$ {{pl|1}} kW, il {{pp|1}}% dei 180 kW trasportati. Se la linea lavorasse a 300 volt invece che a 3000, per la stessa potenza servirebbero 600 ampere, e le perdite crescerebbero di cento volte, superando la potenza da trasportare: è il motivo per cui l'energia viaggia ad alta tensione.

## Il confronto con l'acqua {#acqua}

Pietro prova a tradurre i numeri in un'immagine familiare. Se nel tubo dell'acqua del borgo, che ha una sezione di qualche centimetro quadrato, l'acqua avanzasse alla velocità di deriva degli elettroni della linea, ci vorrebbe quasi mezza giornata per riempire un bicchiere. La linea della miniera trasporta invece 180 kilowatt, la potenza di novanta stufe da due kilowatt, con elettroni che si spostano di pochi centimetri all'ora. Il segreto sta nel numero dei portatori e nella grandezza della loro carica complessiva: un mare immenso che si sposta di pochissimo basta a trasportare un'energia enorme, perché l'energia viaggia nel campo che lo spinge.

## Riassunto {#riassunto}

Nell'alluminio ci sono circa $1{,}8 \times 10^{29}$ elettroni liberi per metro cubo. In una linea da 120 mm² che porta 60 A essi derivano a meno di due centesimi di millimetro al secondo, e impiegherebbero anni per percorrere cinque chilometri; l'energia arriva subito perché viaggia nel campo, e il cavo è già pieno di elettroni. La carica mobile contenuta nel cavo è di miliardi di coulomb, e la deriva è minuscola rispetto al moto disordinato degli elettroni. La linea della miniera perde per effetto Joule pochi percento della potenza, grazie all'alta tensione e alla bassa resistività dell'alluminio al freddo.

## Domande di controllo {#controllo}

::: esercizio Il rame al posto dell'alluminio [base]
Con un conduttore di rame della stessa sezione e la stessa corrente, la velocità di deriva sarebbe maggiore o minore, e di quanto?
>>> soluzione
Il rame ha $n \approx 8{,}5 \times 10^{28}$ m⁻³, circa la metà: la velocità di deriva sarebbe circa doppia, $3{,}7 \times 10^{-5}$ m/s.
:::

::: esercizio La sezione doppia [base]
Come cambiano la velocità di deriva e le perdite se la sezione dei conduttori raddoppia, a parità di corrente?
>>> soluzione
La velocità di deriva si dimezza, la resistenza si dimezza, e con la stessa corrente si dimezzano anche le perdite $RI^2$.
:::

::: esercizio L'oscillazione [medio]
In una linea alternata a 50 Hz la velocità di deriva oscilla con ampiezza $1{,}7 \times 10^{-5}$ m/s. Di quanto si sposta al massimo un elettrone, all'incirca?
>>> soluzione
In mezzo periodo, 0,01 s, con una velocità media dell'ordine di due terzi dell'ampiezza, l'elettrone si sposta di circa $10^{-7}$ m, un decimo di micrometro.
:::
