---
id: m11
titolo: Tre forme per una buca
sottotitolo: Dialogo accanto al relitto di una nave scientifica precipitata, sulla buca scavata dall'impatto e su tre modi diversi di scrivere lo stesso polinomio che ne descrive il profilo, per capire quale forma risponde a quale domanda e perché passare da una forma all'altra è il cuore dell'algebra
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:relitto
concetti: trinomio di secondo grado; prodotti notevoli; zeri e molteplicità; identità e verifica per sviluppo; frazioni algebriche e dominio
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafi «Scomporre: leggere la distributività al contrario» e «Frazioni algebriche e dominio»; il dialogo è di fantasia
---
## La scena {#scena}

Il Naufragium Dumar è ciò che resta di una nave scientifica precipitata tredici anni fa durante la discesa verso {{colonia}}, per un guasto ai motori di frenata. Con un'aria di {{pBar|2}} bar l'atmosfera frenò molto la caduta, e lo scafo arrivò al suolo spezzato in due ma riconoscibile; recuperarlo richiederebbe di riportarlo oltre la velocità di fuga del pianeta, {{vesc|1}} km/s. Accanto ai due tronconi l'impatto ha scavato una buca allungata. Ermanno Castelvetro ne ha misurato il profilo lungo l'asse con un'asta e un livello, e ha trovato che, prendendo l'origine a un estremo e misurando in metri, la quota del fondo rispetto al terreno circostante è descritta bene da
$$h(x)=x^2-6x+5$$
nel tratto in cui la buca esiste. Ludovica Braghieri e Lucilla Arcangeli lo raggiungono con il quaderno.

## Il dialogo {#dialogo}

**Lucilla.** Il polinomio è semplice. Ma da questa scrittura non capisco nemmeno dove comincia la buca.

**Ermanno.** La buca comincia e finisce dove la quota torna a zero, cioè dove $h(x)=0$. Riesci a scomporlo?

**Lucilla.** Cerco due numeri con somma $-6$ e prodotto 5: sono $-1$ e $-5$. Quindi $h(x)=(x-1)(x-5)$.

**Ludovica.** Prima di andare avanti, controlla.

**Lucilla.** Sviluppo: $x^2-5x-x+5=x^2-6x+5$. Torna.

**Ermanno.** Allora la buca va da $x=1$ a $x=5$: è lunga quattro metri. Nella forma sviluppata quei due numeri erano nascosti; in quella fattorizzata si leggono senza fare nulla.

**Lucilla.** E fra 1 e 5 la quota è negativa, perché un fattore è positivo e l'altro negativo. Prima di 1 e dopo 5 entrambi i fattori hanno lo stesso segno, e la quota sarebbe positiva.

**Ermanno.** Sarebbe positiva secondo la formula, ma lì la buca non c'è più e il terreno è piano. Il modello vale soltanto fra 1 e 5. Fuori da quell'intervallo la formula disegnerebbe due colline inesistenti.

**Ludovica.** È la stessa lezione del dominio delle frazioni algebriche: una formula porta con sé un insieme di valori in cui ha senso, e quell'insieme fa parte del modello.

**Lucilla.** Adesso la domanda che interessa davvero ai tecnici: quanto è profonda la buca nel punto più basso?

**Ermanno.** Prova a scrivere il polinomio in una terza forma. Il termine $x^2-6x$ ricorda un quadrato di binomio.

**Lucilla.** $(x-3)^2=x^2-6x+9$. Allora $x^2-6x=(x-3)^2-9$, e quindi
$$h(x)=(x-3)^2-9+5=(x-3)^2-4.$$

**Ludovica.** Questa è la forma completata. Che cosa vedi?

**Lucilla.** Il termine $(x-3)^2$ non è mai negativo. È zero soltanto per $x=3$, e lì $h$ vale $-4$. Altrove $h$ è più grande di $-4$. Quindi il punto più basso è a tre metri dall'estremo, e la buca è profonda quattro metri.

**Ermanno.** Esatto. Le mie misure davano 3,9 metri, e il modello 4. La terza forma ha risposto in una riga alla domanda che le altre due lasciavano aperta.

**Lucilla.** Allora qual è la forma giusta?

**Ludovica.** Dipende dalla domanda. La forma sviluppata, $x^2-6x+5$, mostra subito il valore in $x=0$, cioè 5, e il coefficiente di $x^2$, che dice se la curva si apre verso l'alto o verso il basso. La forma fattorizzata, $(x-1)(x-5)$, mostra gli zeri e il segno. La forma completata, $(x-3)^2-4$, mostra il minimo e la simmetria: la buca è simmetrica rispetto a $x=3$, perché $(x-3)^2$ vale lo stesso a uguale distanza da 3 da una parte e dall'altra.

**Lucilla.** E sono davvero lo stesso polinomio? Sembrano tre cose diverse.

**Ludovica.** Sono tre scritture dello stesso polinomio, e lo si verifica sviluppandole tutte e tre. Sono identiche per ogni valore di $x$. Anzi, sono polinomi di secondo grado, e quindi basterebbe verificare che coincidono in tre punti diversi.

**Lucilla.** Ogni polinomio di secondo grado ha queste tre forme?

**Ermanno.** La forma sviluppata e quella completata sì, sempre. La forma fattorizzata con numeri reali esiste soltanto quando il polinomio ha zeri reali. Se il polinomio fosse, per esempio, $(x-3)^2+1$, varrebbe sempre almeno 1 senza mai annullarsi, e mancherebbe qualsiasi fattorizzazione reale.

**Lucilla.** Ma una buca che non si annulla mai non è una buca.

**Ermanno.** Appunto. Sarebbe una collina.

**Ludovica.** C'è anche un'altra cosa da notare. Gli zeri 1 e 5 sono semplici: la quota cambia segno attraversandoli. Se il fondo della buca fosse proprio al livello del terreno, avresti uno zero doppio, come in $(x-3)^2$, e la curva toccherebbe lo zero senza attraversarlo.

**Lucilla.** Quindi la molteplicità dice se il profilo attraversa il terreno o lo sfiora.

**Ermanno.** E per un ingegnere che deve riempire la buca con il materiale della miniera la differenza conta: nel primo caso c'è un volume da riempire, nel secondo soltanto una conca appena accennata.

**Lucilla.** Un'ultima cosa. Se volessi sapere a che distanza dall'estremo la buca è profonda due metri?

**Ludovica.** Allora usa la forma completata: $(x-3)^2-4=-2$, cioè $(x-3)^2=2$. Ottieni $x=3\pm\sqrt2$, circa 1,59 e 4,41 metri. Con la forma sviluppata avresti dovuto risolvere un'equazione di secondo grado completa; con quella completata è bastata una radice.

**Lucilla.** Allora la lezione è che una sola forma non basta mai.

**Ermanno.** La lezione è che si sceglie la forma dopo aver letto la domanda. Un buon algebrista cambia forma come un tecnico cambia attrezzo.

## Quanto materiale serve {#materiale}

Dopo il dialogo Ermanno deve stimare quanta terra serve per riempire la buca. Gli serve l'area della sezione lungo l'asse, cioè l'area compresa fra il profilo e il livello del terreno, da $x=1$ a $x=5$. Senza gli strumenti dell'analisi, Ermanno usa un risultato antico: Archimede dimostrò, nel trattato sulla quadratura della parabola, che l'area di un segmento di parabola vale i quattro terzi del triangolo inscritto con la stessa base e il vertice nel punto più lontano dalla base. Equivalentemente, vale i due terzi del rettangolo che lo contiene.

Qui il rettangolo ha base 4 metri, la distanza fra gli zeri letta nella forma fattorizzata, e altezza 4 metri, la profondità massima letta nella forma completata. L'area della sezione è quindi circa $\tfrac23\cdot4\cdot4\approx10{,}7$ metri quadrati. Moltiplicata per la larghezza media della buca, che Ermanno ha misurato in circa 3 metri, dà un volume di circa 32 metri cubi. Lucilla nota che il calcolo ha usato due forme diverse dello stesso polinomio per due numeri diversi, e un teorema di duemiladuecento anni fa per combinarli.

## Che cosa resta {#bilancio}

Il dialogo mette a confronto tre scritture dello stesso polinomio di secondo grado. La forma sviluppata mostra i coefficienti e il valore in zero; la forma fattorizzata mostra gli zeri, la loro molteplicità e il segno; la forma completata mostra il minimo e l'asse di simmetria. Le tre forme sono identiche, come si verifica sviluppandole, e il passaggio dall'una all'altra usa la scomposizione del trinomio e il prodotto notevole del quadrato. Il modello vale soltanto nel tratto in cui la buca esiste, e il suo dominio fa parte della descrizione. Ermanno trasmette alla colonia il volume da riempire, calcolato con il profilo e con la larghezza della buca.

## Domande di controllo {#controllo}

::: esercizio Le tre forme [avanzato]
Scrivi $x^2-8x+12$ in forma fattorizzata e in forma completata. Che cosa si legge in ciascuna?
>>> soluzione
Due numeri con somma $-8$ e prodotto 12 sono $-2$ e $-6$: $(x-2)(x-6)$, che mostra gli zeri 2 e 6, entrambi semplici. Inoltre $x^2-8x=(x-4)^2-16$, quindi $x^2-8x+12=(x-4)^2-4$, che mostra il minimo $-4$ in $x=4$ e la simmetria rispetto a $x=4$, che è proprio a metà fra gli zeri 2 e 6.
:::

::: esercizio Una collina [avanzato]
Il polinomio $x^2-6x+11$ ha zeri reali? Usa la forma completata per rispondere.
>>> soluzione
$x^2-6x+11=(x-3)^2+2$. Il quadrato non è mai negativo, quindi il polinomio vale almeno 2 e resta sempre lontano dallo zero; mancano zeri reali, e manca una fattorizzazione con numeri reali. Nessuna coppia di numeri reali ha somma $-6$ e prodotto 11, ed è la stessa conclusione vista da un'altra parte.
:::

::: esercizio Il punto a metà [avanzato]
Nel modello $h(x)=x^2-6x+5$, perché il punto più basso della buca cade esattamente a metà fra i due zeri? Usa la forma fattorizzata e quella completata.
>>> soluzione
La forma completata $(x-3)^2-4$ mostra che il polinomio assume lo stesso valore in $3+t$ e in $3-t$, per ogni $t$: il profilo è simmetrico rispetto a $x=3$. Gli zeri 1 e 5, letti nella forma fattorizzata, devono quindi stare a uguale distanza da 3, e infatti $3-1=5-3=2$. Il minimo, che sta sull'asse di simmetria, cade a metà fra gli zeri.
:::
