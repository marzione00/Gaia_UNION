---
id: m04
titolo: Il sale blu che diventa bianco
sottotitolo: Quante molecole d'acqua trattiene il solfato di rame: una misura per riscaldamento, i dati di tre gruppi e gli errori che spostano il risultato
tipo: laboratorio
livello: applica
minuti: 40
luogo: minore:affioramento, sito:avamposto
concetti: idrati e acqua di cristallizzazione; massa molare; conversioni fra massa, moli e particelle; composizione percentuale; cifre significative nei calcoli molari
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Brooks/Cole, 2014, capitolo sull'analisi gravimetrica; W. M. Haynes (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016, voce «copper(II) sulfate pentahydrate»; Libro della galassia, capitolo «Mole e quantità di sostanza», paragrafo «Idrati e analisi per riscaldamento»
c-ma: 159.61
c-mw: 18.015
c-mp: ma+5*mw
c-pw: 5*mw/mp*100
c-m0: 2.500
c-m1: m0*ma/mp
c-x1: (m0-m1)/mw/(m1/ma)
c-mb: 1.652
c-xb: (m0-mb)/mw/(mb/ma)
c-mc: 1.561
c-xc: (m0-mc)/mw/(mc/ma)
c-u: sqrt(2)*0.001
c-ux: u/(m0-m1)*x1
---
## La domanda {#domanda}

Nel magazzino del laboratorio di {{colonia}} c'è un barattolo di cristalli azzurri, etichettato «solfato di rame». Elio Sartori lo usa per una prova con la sua classe nell'avamposto vicino all'affioramento, dove la colonia ha attrezzato un piccolo laboratorio didattico. Il solfato di rame cristallino è blu perché ogni unità di formula trattiene alcune molecole d'acqua legate allo ione rame; scaldandolo, perde l'acqua e diventa una polvere bianca. La domanda della prova è quante molecole d'acqua ci sono per ogni unità di solfato di rame, cioè quale sia il valore di $x$ nella formula $\mathrm{CuSO_4\cdot}x\,\mathrm{H_2O}$.

## Il materiale e il metodo {#metodo}

Ogni gruppo dispone di un crogiolo di porcellana, di una piastra riscaldante, di un essiccatore e di una bilancia con risoluzione di un milligrammo. La procedura è quella dell'analisi gravimetrica, che misura le masse prima e dopo una trasformazione.

1. Si scalda il crogiolo vuoto, lo si lascia raffreddare nell'essiccatore e lo si pesa; si ripete finché due pesate consecutive differiscono di meno di due milligrammi.
2. Si pesano nel crogiolo circa 2,5 grammi di cristalli.
3. Si scalda con cautela, mescolando, finché tutta la polvere è diventata bianca, poi si lascia raffreddare nell'essiccatore e si pesa.
4. Si scalda di nuovo per dieci minuti, si raffredda e si pesa, e si ripete finché la massa resta costante.

L'essiccatore è un recipiente chiuso con una sostanza che assorbe l'umidità. Serve perché il solfato anidro, raffreddandosi all'aria della cupola, riassorbirebbe acqua dall'umidità ambientale e la sua massa crescerebbe durante la pesata.

## La teoria del calcolo {#teoria}

La massa persa è la massa dell'acqua; la massa rimasta è quella del solfato anidro, con massa molare {{ma|2}} grammi per mole. Il rapporto fra le moli d'acqua e le moli di solfato dà $x$:

$$x = \frac{n_{\mathrm{H_2O}}}{n_{\mathrm{CuSO_4}}} = \frac{(m_0 - m_1)/M_{\mathrm{H_2O}}}{m_1/M_{\mathrm{CuSO_4}}} .$$

La formula conosciuta del sale è il pentaidrato, $\mathrm{CuSO_4\cdot 5H_2O}$, con massa molare {{mp|2}} grammi per mole, di cui il {{pw|2}}% è acqua. Partendo da {{m0|3}} grammi di cristalli, la massa attesa dopo il riscaldamento completo è quindi di {{m1|3}} grammi.

## I dati dei tre gruppi {#dati}

| Gruppo | Massa iniziale (g) | Massa finale (g) | $x$ calcolato |
|---|---:|---:|---:|
| A | 2,500 | {{m1|3}} | {{x1|2}} |
| B | 2,500 | {{mb|3}} | {{xb|2}} |
| C | 2,500 | {{mc|3}} | {{xc|2}} |

Il gruppo A ha ottenuto un risultato che coincide con la formula del pentaidrato. I gruppi B e C si sono allontanati, in direzioni opposte, di più di quanto possa spiegare l'incertezza delle pesate.

## L'incertezza attesa {#incertezza}

Ogni pesata è incerta di circa un milligrammo. La massa dell'acqua è la differenza fra due pesate, con un'incertezza di circa {{u|4}} grammi, piccola rispetto agli 0,9 grammi persi. Propagando questa incertezza nel calcolo, $x$ risulta incerto di circa {{ux|3}}: meno di un centesimo. Gli scarti dei gruppi B e C, di diversi decimi, sono quindi errori di procedura, troppo grandi per essere fluttuazioni casuali.

## Che cosa è successo {#errori}

Il gruppo B ha ottenuto un valore di $x$ troppo basso, {{xb|2}}. La sua massa finale è troppo alta: il campione ha perso meno acqua di quanta ne contenesse. Le cause più probabili sono un riscaldamento interrotto troppo presto, prima della massa costante, oppure un raffreddamento fuori dall'essiccatore, durante il quale il solfato ha riassorbito un po' d'acqua. Il registro del gruppo conferma la prima ipotesi: una sola pesata dopo il riscaldamento, senza ripetizioni. La disidratazione del solfato di rame avviene in più tappe, e le ultime molecole d'acqua, legate più fortemente, si staccano soltanto oltre i duecento gradi.

Il gruppo C ha ottenuto un valore troppo alto, {{xc|2}}. La sua massa finale è troppo bassa: il campione ha perso più massa dell'acqua che conteneva. Il registro annota che verso la fine della prova la polvere bianca era diventata grigio scura in alcuni punti. Scaldato troppo, oltre i seicento gradi circa, il solfato di rame anidro comincia a decomporsi, perdendo triossido di zolfo e lasciando ossido di rame, nero. La massa persa non è più soltanto acqua, e il calcolo, che la attribuisce tutta all'acqua, sovrastima $x$.

## Perché l'acqua dà il colore {#colore}

Il cambiamento di colore è più di un indicatore comodo. Nel cristallo del pentaidrato ogni ione rame è circondato da quattro molecole d'acqua, disposte ai vertici di un quadrato, e da due atomi di ossigeno dei gruppi solfato, sopra e sotto. Le molecole d'acqua legate al rame modificano le energie degli elettroni più esterni dello ione, che assorbono la luce rossa e arancione: il cristallo appare del colore complementare, il blu. La quinta molecola d'acqua sta invece fra gli ioni solfato, lontana dal rame, tenuta da legami a idrogeno. Quando l'acqua se ne va, lo ione rame resta circondato soltanto dagli ossigeni dei solfati, l'assorbimento si sposta fuori dal visibile e la polvere appare bianca. Una goccia d'acqua sulla polvere bianca la fa tornare blu all'istante, con un leggero riscaldamento: la reazione inversa libera l'energia che il riscaldamento aveva fornito.

## Una variante del pianeta {#vuoto}

Elio propone alla classe una variante che si può fare soltanto su un pianeta senz'aria. Un campione di cristalli blu viene posto, alla temperatura del laboratorio, nella camera di compensazione di una delle uscite, dove si fa il vuoto prima di aprire il portello esterno. Nel vuoto i cristalli perdono lentamente una parte della loro acqua anche senza essere scaldati, e dopo alcuni giorni il blu si è schiarito: l'acqua di cristallizzazione ha una sua pressione di vapore, e se attorno al cristallo la pressione è più bassa, l'acqua sfugge. Pesando il campione prima e dopo, si osserva che la perdita si ferma a un valore intermedio, perché le ultime molecole d'acqua, più legate, restano nel cristallo. È una dimostrazione che l'acqua di un idrato è una parte della struttura, legata con forze diverse da molecola a molecola, e che chiamarla umidità sarebbe fuorviante.

## Domande di controllo {#controllo}

::: esercizio Un sale diverso [medio]
Un idrato del solfato di magnesio, $\mathrm{MgSO_4\cdot}x\,\mathrm{H_2O}$, perde il 51,2% della sua massa nel riscaldamento. Calcola $x$, con massa molare del sale anidro 120,37 grammi per mole.
>>> soluzione
In cento grammi ci sono 51,2 grammi d'acqua, cioè 2,842 moli, e 48,8 grammi di sale anidro, cioè 0,4054 moli. Il rapporto vale circa 7,01: il sale è l'eptaidrato, $\mathrm{MgSO_4\cdot 7H_2O}$.
:::

::: esercizio Il segno dell'errore [base]
Se un gruppo dimentica di usare l'essiccatore e pesa il crogiolo ancora tiepido all'aria della cupola, il valore di $x$ risulta più alto o più basso di quello vero?
>>> soluzione
Più basso. Il sale anidro riassorbe acqua dall'aria durante il raffreddamento e la pesata: la massa finale risulta troppo alta, la massa d'acqua persa troppo bassa, e il rapporto fra moli d'acqua e moli di sale diminuisce.
:::
