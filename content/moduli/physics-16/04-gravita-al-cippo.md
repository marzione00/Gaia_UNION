---
id: m04
titolo: Misurare la gravità al cippo
sottotitolo: Un filo, un sasso, un cronometro e la scheda del pianeta da verificare
tipo: esperimento
livello: base
minuti: 40
luogo: minore:cippo
concetti: misura di g con un pendolo; incertezza di una misura di tempo; pendolo semplice; approssimazione dei piccoli angoli
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», sezioni 5.5 e «Casi di studio e attività sperimentali»; Bureau international des poids et mesures, Guida all'espressione dell'incertezza di misura (JCGM 100:2008)
c-Lc: 0.85
c-Pc: 2*pi*sqrt(Lc/g)
c-n20: 20*Pc
c-r1: n20-0.12
c-r2: n20+0.09
c-r3: n20+0.18
c-mean: (r1+r2+r3)/3
c-half: (r3-r1)/2
c-Tm: mean/20
c-gm: 4*pi^2*Lc/Tm^2
c-dLc: 0.005
c-relg: dLc/Lc+2*half/mean
c-dg: relg*gm
c-adiff: abs(gm-g)
c-La: 0.4
c-Lb: 0.8
c-Lcc: 1.2
c-Ta: 2*pi*sqrt(La/g)
c-Tb: 2*pi*sqrt(Lb/g)
c-Tcc: 2*pi*sqrt(Lcc/g)
c-Ta2: Ta^2
c-Tb2: Tb^2
c-Tc2: Tcc^2
c-slope: 4*pi^2/g
c-gs: 4*pi^2/slope
c-tilt10: 10*pi/180
---
## Il cippo della prima spedizione {#cippo}

Il cippo è un cumulo di pietre a secco con una targa di metallo. La targa ricorda che in quel punto la prima spedizione misurò la gravità del pianeta con un pendolo lungo un metro, prima ancora di montare gli strumenti elettronici. Il gesto aveva un valore pratico: la gravità decide il carico che le strutture devono sopportare, la potenza dei motori della navetta, perfino la dose di esercizio fisico che l'equipaggio doveva fare per non perdere massa muscolare. Aveva anche un valore simbolico: con un filo e un sasso si può misurare una proprietà dell'intero pianeta.

Questo modulo propone di ripetere la misura con l'attrezzatura dello zaino dell'esploratore. Lo scopo è doppio. Il primo è verificare il valore di $g$ scritto nella scheda fisica di {{pianeta}}, {{g|2}} m/s². Il secondo è imparare a dire quanto è affidabile il risultato, cioè a stimarne l'incertezza: una misura senza incertezza dice poco, perché impedisce di decidere se il valore trovato concorda o meno con quello atteso.

## Che cosa serve e come si monta {#montaggio}

Servono un filo sottile e poco elastico, lungo poco più di un metro; un sasso compatto, di qualche centinaio di grammi; un metro a nastro; un cronometro, anche quello del visore; un supporto stabile da cui appendere il filo. Al cippo il supporto c'è già: la targa è fissata a un'asta metallica che sporge dalle pietre, e la prima spedizione la usò proprio per questo.

Il filo si lega all'asta in modo che il punto di sospensione sia netto: un nodo che scivola o un filo che si avvolge sull'asta cambia la lunghezza durante le oscillazioni. La lunghezza $L$ del pendolo è la distanza fra il punto di sospensione e il centro del sasso, perché nel modello del pendolo semplice la massa è concentrata in un punto, e per un sasso compatto quel punto è il suo baricentro. Si misura con il metro fino al bordo superiore del sasso e si aggiunge metà della sua altezza. Un'incertezza di mezzo centimetro sulla posizione del baricentro è realistica.

Prima di cominciare conviene controllare il vento. Le raffiche spingono il sasso e il filo, aggiungendo forze che il modello trascura; se c'è vento, si fa la misura sottovento rispetto alle pietre del cippo, oppure si aspetta una pausa.

## La procedura {#procedura}

1. Si misura la lunghezza $L$ e si annota con la sua incertezza.
2. Si sposta il sasso di un angolo piccolo, inferiore a dieci gradi: con un filo di 85 cm significa allontanarlo dalla verticale di non più di quindici centimetri.
3. Si lascia andare il sasso senza spingerlo e si aspetta un'oscillazione, in modo che il moto si assesti in un piano.
4. Si avvia il cronometro mentre il sasso passa per il punto più basso e si contano venti oscillazioni complete, ciascuna dal passaggio per il punto più basso nello stesso verso fino al successivo.
5. Si ripete la misura almeno tre volte, rimettendo ogni volta il sasso in oscillazione.

La scelta di venti oscillazioni ha una ragione precisa. Avviare e fermare un cronometro a mano comporta un errore di qualche decimo di secondo. Se si cronometrasse una sola oscillazione, di circa due secondi, quell'errore varrebbe il dieci per cento del periodo. Su venti oscillazioni, una quarantina di secondi, vale meno dell'uno per cento.

## I dati di una misura {#dati}

Una studentessa della scuola della colonia ha eseguito la procedura con un filo lungo $L = ({{Lc|2}} \pm {{dLc|3}})\un{m}$. Ha ottenuto tre tempi per venti oscillazioni:

| Prova | Tempo di 20 oscillazioni |
|---|---|
| 1 | {{r1|2}} s |
| 2 | {{r2|2}} s |
| 3 | {{r3|2}} s |

La media dei tre tempi è {{mean|2}} s. I tre valori si scostano dalla media di qualche decimo di secondo, in un verso o nell'altro: è l'effetto dei riflessi di chi usa il cronometro, che a volte anticipa e a volte ritarda. Una stima semplice e onesta dell'incertezza è la semidispersione, cioè metà della differenza fra il valore massimo e il minimo: {{half|2}} s.

Il periodo è il tempo medio diviso per venti, $T = {{Tm|4}}\un{s}$. La gravità si ricava dalla formula del pendolo:

$$g = \frac{4\pi^2 L}{T^2} = {{gm|3}}\un{m/s^2}.$$

## Quanto ci si può fidare {#incertezza}

L'incertezza su $g$ nasce da due fonti: la lunghezza e il tempo. Nella formula la lunghezza compare alla prima potenza e il tempo al quadrato, e per incertezze piccole le incertezze relative si sommano con lo stesso esponente:

$$\frac{\Delta g}{g} = \frac{\Delta L}{L} + 2\,\frac{\Delta t}{t} = \frac{{{dLc|3}}}{{{Lc|2}}} + 2\cdot\frac{{{half|2}}}{{{mean|2}}} = {{relg|4}}.$$

L'incertezza assoluta è quindi $\Delta g = {{dg|2}}\un{m/s^2}$, e il risultato si scrive

$$g = ({{gm|2}} \pm {{dg|2}})\un{m/s^2}.$$

Il valore della scheda, {{g|2}} m/s², cade dentro questo intervallo: la misura concorda con la scheda entro la sua incertezza. La differenza fra i due valori, {{adiff|3}} m/s² in valore assoluto, è più piccola dell'incertezza, e quindi la misura non permette di dire che la scheda sia sbagliata, né che sia giusta oltre la precisione raggiunta. È questa la forma corretta di un confronto fra misura e valore atteso.

::: metodo Somma delle incertezze relative
Se una grandezza si calcola come prodotto o quoziente di grandezze misurate, ciascuna elevata a una potenza, l'incertezza relativa del risultato è, in prima approssimazione, la somma delle incertezze relative dei fattori, ciascuna moltiplicata per il valore assoluto del suo esponente. Per $g = 4\pi^2 L T^{-2}$ l'esponente di $L$ è 1 e quello di $T$ è $-2$.
:::

## Le fonti di errore {#errori}

Non tutti gli errori si riducono ripetendo la misura. Gli errori casuali, come quelli dei riflessi, cambiano segno da una prova all'altra e la media li attenua. Gli errori sistematici spostano tutte le prove nello stesso verso e la media li conserva intatti. Ecco i principali di questo esperimento.

- **Ampiezza troppo grande.** Oltre una decina di gradi il periodo cresce con l'ampiezza: a dieci gradi il periodo vero è più lungo di quello dei piccoli angoli di circa due parti su mille. Un periodo misurato troppo lungo fa sottostimare $g$.
- **Lunghezza misurata male.** Misurare fino al bordo del sasso invece che fino al suo centro sottostima $L$ di qualche centimetro e quindi anche $g$.
- **Filo elastico.** Un filo che si allunga sotto il peso del sasso fa sì che la lunghezza durante l'oscillazione sia maggiore di quella misurata a riposo senza il sasso. Conviene misurare $L$ con il sasso appeso.
- **Moto non piano.** Se il sasso descrive un'ellisse invece di un arco, il pendolo diventa conico e il periodo cambia. Si riconosce guardando il filo dall'alto.
- **Conteggio sbagliato.** Contare «uno» al primo passaggio, invece di «zero», fa misurare diciannove oscillazioni credendo che siano venti, un errore del cinque per cento.

## Una variante: cambiare la lunghezza {#variante}

Una sola lunghezza dà un solo valore di $g$. Un metodo più robusto misura il periodo per diverse lunghezze e studia come varia. Dalla formula del pendolo, elevando al quadrato,

$$T^2 = \frac{4\pi^2}{g}\,L ,$$

quindi il quadrato del periodo è proporzionale alla lunghezza. In un grafico con $L$ in ascissa e $T^2$ in ordinata i punti devono allinearsi su una retta che passa per l'origine, con pendenza $4\pi^2/g$. Su {{pianeta}} ci si aspetta:

| Lunghezza | Periodo atteso | Quadrato del periodo |
|---|---|---|
| {{La|1}} m | {{Ta|3}} s | {{Ta2|3}} s² |
| {{Lb|1}} m | {{Tb|3}} s | {{Tb2|3}} s² |
| {{Lcc|1}} m | {{Tcc|3}} s | {{Tc2|3}} s² |

La pendenza attesa è {{slope|3}} s²/m, e da essa $g = 4\pi^2/\text{pendenza} = {{gs|2}}\un{m/s^2}$. Il metodo ha due vantaggi. Un errore sistematico costante sulla lunghezza, come aver misurato sempre fino al bordo del sasso, sposta tutti i punti della stessa quantità in orizzontale: la retta trasla e la sua pendenza resta la stessa. Inoltre un punto anomalo, dovuto per esempio a un conteggio sbagliato, salta all'occhio perché cade fuori dalla retta.

::: nota Perché proprio il quadrato
Rappresentare $T$ in funzione di $L$ darebbe una curva, una radice quadrata, su cui è difficile giudicare a occhio se i punti seguono la legge attesa. Elevando al quadrato il periodo la relazione diventa lineare, e una retta si riconosce e si misura facilmente. Trasformare le variabili per ottenere una retta è una tecnica che si usa in tutte le scienze sperimentali.
:::

## Domande di controllo {#controllo}

::: esercizio Venti o dieci [base]
Perché conviene cronometrare venti oscillazioni invece di una sola?
>>> soluzione
Perché l'errore dei riflessi, di qualche decimo di secondo, è lo stesso qualunque sia la durata misurata: su venti oscillazioni pesa venti volte meno sul periodo. Ripetere molte volte la misura di una sola oscillazione aiuterebbe meno, perché ogni prova conterrebbe l'intero errore di avvio e di arresto.
:::

::: esercizio Il bordo del sasso [medio]
Un compagno misura la lunghezza fino al bordo superiore del sasso, tre centimetri sopra il suo centro. Il suo valore di $g$ sarà più alto o più basso di quello vero? E il metodo della retta lo salverebbe?
>>> soluzione
Più basso: con $L$ sottostimato, $g = 4\pi^2 L/T^2$ risulta sottostimato di circa tre parti su 85, cioè del 3,5%. Con il metodo della retta l'errore costante su $L$ trasla i punti senza cambiare la pendenza, quindi il valore di $g$ ricavato dalla pendenza resta corretto.
:::
