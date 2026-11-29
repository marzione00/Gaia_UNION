---
id: m06
titolo: Il righello che cade
sottotitolo: Un laboratorio rapido sul tempo di reazione, con una scala da ricostruire per la gravità del pianeta
tipo: laboratorio
livello: base
minuti: 30
luogo: minore:cippo
concetti: media, deviazione standard e incertezza della media; errori casuali ed errori sistematici; risoluzione, sensibilità e taratura; conversione di unità
fonti: Libro della galassia, capitoli «Misure, unità e incertezza» e «Moto uniformemente accelerato»; Science Buddies, Reaction time ruler test, procedura didattica del righello che cade
c-d15: 0.5*g*0.15^2*100
c-d20: 0.5*g*0.20^2*100
c-d25: 0.5*g*0.25^2*100
c-e20: 0.5*9.81*0.20^2*100
c-fe: sqrt(g/9.81)
c-err: (1-fe)*100
c-sum: 17.5+15.2+19.8+16.1+18.4+14.9+17.0+21.3+16.6+15.8
c-md: sum/10
c-tm: sqrt(2*md/100/g)
c-tme: sqrt(2*md/100/9.81)
---
## La domanda {#domanda}

Il tempo di reazione è l'intervallo fra uno stimolo e la risposta: per un colono che guida il rover, il tempo fra la comparsa di un ostacolo e il piede sul freno. Il laboratorio rapido ha una domanda precisa: si può misurare il proprio tempo di reazione con un righello, senza cronometri, e con quale incertezza? Lo si fa accanto al cippo di pietre a secco vicino alla base, dove i ragazzi della colonia si ritrovano durante le pause, dentro una tenda pressurizzata.

## Il principio {#principio}

Un compagno tiene un righello verticale per l'estremità superiore. Chi viene misurato tiene il pollice e l'indice aperti all'altezza dello zero, senza toccare il righello. Il compagno lascia cadere il righello senza preavviso; chi viene misurato lo afferra appena lo vede muoversi. La distanza percorsa dal righello prima della presa dipende dal tempo di reazione: in caduta libera, partendo da fermo,

$$d = \tfrac{1}{2}\,g\,t^2 \qquad \Rightarrow \qquad t = \sqrt{\frac{2d}{g}} .$$

Il righello trasforma un tempo in una lunghezza, che si legge facilmente. Su {{pianeta}}, con $g = {{g|2}}$ m/s², un tempo di reazione di 0,15 secondi corrisponde a una caduta di circa {{d15|1}} centimetri, uno di 0,20 secondi a circa {{d20|1}} centimetri, uno di 0,25 secondi a circa {{d25|1}} centimetri.

## Materiale e procedura {#procedura}

Servono un righello rigido da 30 centimetri, un pennarello e un foglio per i risultati.

1. Disegnare sul righello una scala dei tempi, calcolando con la formula le distanze corrispondenti a 0,10, 0,15, 0,20, 0,25 e 0,30 secondi con la gravità del pianeta.
2. Chi viene misurato appoggia l'avambraccio al bordo di un tavolo, con la mano che sporge, per evitare di muovere il braccio verso il basso.
3. Il compagno allinea lo zero del righello fra le dita aperte e lo lascia cadere dopo un intervallo casuale, da uno a cinque secondi, per evitare che la presa sia anticipata.
4. Si legge la distanza al bordo superiore del pollice e si ripete dieci volte con la stessa mano, poi dieci con l'altra.

## Risultati di una prova {#risultati}

Bruna, una ragazza della colonia, ha ottenuto con la mano destra queste distanze, in centimetri: 17,5; 15,2; 19,8; 16,1; 18,4; 14,9; 17,0; 21,3; 16,6; 15,8. La media è circa {{md|1}} centimetri, che con la gravità del pianeta corrisponde a un tempo di reazione di circa {{tm|3}} secondi. Il valore è tipico: i tempi di reazione visivi di una persona attenta stanno di solito fra due e tre decimi di secondo.

La dispersione delle distanze, di circa due centimetri, è molto più grande della risoluzione del righello, il millimetro. Il limite della misura è quindi la variabilità della persona, più che la risoluzione, che cambia da una prova all'altra con l'attenzione, la stanchezza, l'attesa. Per stimare il tempo di reazione tipico di Bruna serve una media di molte prove, e il secondo capitolo di questo pianeta spiega come calcolarne l'incertezza.

## Un errore sistematico portato dalla Terra {#terra}

Nel magazzino della colonia c'è una scatola di righelli già tarati, prodotti sulla Terra per le scuole, con la scala dei tempi stampata. Usarli su {{pianeta}} sarebbe un errore sistematico. La scala terrestre è calcolata con $g = 9{,}81$ m/s²: sulla Terra, in 0,20 secondi, un righello cade di circa {{e20|1}} centimetri. Sul pianeta, con la gravità minore, il righello cade più lentamente, e a parità di distanza il tempo vero è più lungo. Il rapporto fra il tempo letto sulla scala terrestre e il tempo vero è la radice del rapporto fra le gravità, circa {{fe|3}}: la scala terrestre sottostima tutti i tempi di reazione di circa il {{err|0}}%.

L'errore è lo stesso per tutte le prove e per tutte le persone, quindi resta invisibile nel confronto fra i risultati, e tutti sembrerebbero un po' più rapidi di quanto sono. Si scopre soltanto sapendo come è stata costruita la scala. È un esempio di taratura sbagliata, cioè di uno strumento il cui legame fra la lettura e la grandezza misurata vale in condizioni diverse da quelle d'uso. Con la distanza media di Bruna, la scala terrestre darebbe circa {{tme|3}} secondi invece di {{tm|3}}.

## Dove si spende il tempo {#fisiologia}

I due decimi di secondo misurati dal righello sembrano pochi, ma per il sistema nervoso sono tanti. La luce impiega un tempo trascurabile a percorrere la distanza fra il righello e l'occhio. I segnali nervosi viaggiano più lentamente: nelle fibre motorie del braccio, rivestite di mielina, corrono a qualche decina di metri al secondo, di solito fra cinquanta e settanta. Il percorso dall'occhio al cervello e dal cervello alle dita è lungo circa un metro e mezzo, e il segnale lo percorre in due o tre centesimi di secondo.

La parte più lunga del tempo di reazione si spende quindi nell'elaborazione: la retina trasforma la luce in impulsi, il cervello riconosce che il righello si muove, decide di chiudere le dita e prepara il comando ai muscoli; anche i muscoli impiegano qualche centesimo di secondo a contrarsi. Per questo il tempo di reazione cambia con l'attenzione e con la stanchezza molto più di quanto cambierebbe con la lunghezza del braccio. Per uno stimolo sonoro, che il cervello elabora più rapidamente, il tempo di reazione di solito è più breve, intorno a 0,15 secondi.

La misura con il righello offre così un esempio di grandezza composta. Il risultato è la somma di più intervalli, di natura diversa, che il metodo misura tutti insieme senza separarli. Per separarli servirebbero strumenti diversi: elettrodi sui muscoli per sapere quando arriva il comando, una telecamera veloce per vedere quando si muovono le dita.

## I limiti del metodo {#limiti}

Il righello misura un tempo di reazione particolare: stimolo visivo, risposta con le dita, attenzione concentrata. Il tempo per frenare un rover è più lungo, perché il piede deve spostarsi e lo stimolo arriva mentre si guarda altrove. Inoltre il metodo funziona soltanto se il righello cade davvero liberamente: un compagno che lo spinge verso il basso, o dita che lo sfiorano prima della presa, introducono errori difficili da stimare. Infine la distanza massima del righello, 30 centimetri, corrisponde su {{pianeta}} a un tempo di circa 0,27 secondi: una persona più lenta lascerebbe cadere il righello senza prenderlo, e la misura andrebbe fatta con un righello più lungo.

## Domande di controllo {#controllo}

::: esercizio La scala del pianeta [base]
Calcola a quale distanza dallo zero va segnato il tempo di 0,30 s su un righello usato su {{pianeta}}. Il righello da 30 cm è abbastanza lungo?
>>> soluzione
$d = \frac{1}{2} \times {{g|2}} \times 0{,}30^2 \approx 0{,}37$ m, cioè circa 37 cm: il righello da 30 cm è troppo corto, e serve un righello da 40 o 50 cm.
:::

::: esercizio Il righello terrestre [medio]
Un colono usa un righello con la scala terrestre e legge 0,22 s. Qual è il suo tempo di reazione vero su {{pianeta}}?
>>> soluzione
A parità di distanza il tempo vero è il tempo letto diviso per $\sqrt{g/9{,}81} \approx {{fe|3}}$, cioè circa $0{,}22/{{fe|3}} \approx 0{,}24$ s.
:::
