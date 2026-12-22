---
id: m09
titolo: La prima mappa
sottotitolo: Dal diario del primo equipaggio, i dodici giorni in cui un punto di atterraggio diventò l'origine di un sistema di riferimento
tipo: diario
livello: base
minuti: 30
luogo: sito:spedizione
concetti: sistemi di riferimento; componenti cartesiane; coordinate polari e angoli di rotta; scomposizione lungo direzioni oblique; incertezza delle misure vettoriali; trigonometria e radianti
fonti: Libro della galassia, capitolo «Vettori e sistemi di riferimento», paragrafi «Riferimenti, assi e coordinate» e «Dal mondo reale al modello vettoriale»; il diario è di fantasia, i metodi sono quelli della topografia classica
c-ap: 2000*sin(60*pi/180)/sin(70*pi/180)
c-px: ap*sin(40*pi/180)
c-py: ap*cos(40*pi/180)
---
## Giorno 1 {#g1}

Atterraggio alle 9.40 ora di bordo, su una spianata di ghiaia dura fra le dune e le prime colline. Pressione esterna meno di un decimo di quella terrestre, temperatura del suolo oltre i cinquanta gradi a mezzogiorno. Il primo compito, dopo i controlli della nave, è decidere dove siamo. Le carte orbitali danno la posizione con un'incertezza di qualche chilometro, inutile per costruire. Decidiamo di fissare noi un riferimento locale: l'origine è il centro della piazzola di atterraggio, segnato con un picchetto d'acciaio cementato nella roccia. Ogni misura dei prossimi anni partirà da qui.

## Giorno 2 {#g2}

Serve una direzione. Le bussole magnetiche si muovono, perché il pianeta ha un campo magnetico, ma nessuno sa quanto il nord magnetico disti dal polo geografico. Usiamo la stella. Piantiamo un'asta verticale alta due metri, controllata con il filo a piombo, e segniamo la punta della sua ombra ogni venti minuti, dalla mattina al pomeriggio. Le punte disegnano una curva. Con una corda fissata al piede dell'asta tracciamo un arco di cerchio: la curva delle ombre lo taglia in due punti, uno al mattino e uno al pomeriggio, in cui l'ombra ha la stessa lunghezza e quindi la stella la stessa altezza. La retta che unisce i due punti è la direzione est-ovest, e la sua perpendicolare è la direzione nord-sud.

Il metodo funziona bene perché l'asse del pianeta è quasi perpendicolare all'orbita: la stella in un giorno cambia pochissimo la sua declinazione, e le due altezze uguali cadono simmetriche rispetto al mezzogiorno. Il giorno qui dura poco più di quindici ore e mezza, e la stella si muove nel cielo più in fretta che sulla Terra.

## Giorno 3 {#g3}

Fissiamo gli assi. L'asse $x$ punta verso est, l'asse $y$ verso nord, l'asse $z$ verso l'alto, lungo il filo a piombo. Lo scriviamo in testa al registro delle misure, con una frase sottolineata due volte: tutte le rotte si contano dal nord in senso orario, tutti gli angoli matematici dall'asse $x$ in senso antiorario, e ogni numero porta la sua convenzione. Il comandante dice che fra dieci anni qualcuno ci ringrazierà.

## Giorno 4 {#g4}

Misuriamo una base. Lungo l'asse $x$, a partire dall'origine, tendiamo un nastro d'acciaio di cinquanta metri per quaranta volte, con paletti a ogni tratto, e segniamo il punto B a 2000 metri dall'origine A. Il nastro è stato tarato sulla Terra a 20 gradi; qui il suolo ne ha più di cinquanta, e il nastro si allunga. Calcoliamo la correzione con il coefficiente di dilatazione dell'acciaio e la applichiamo a ogni tratto: su duemila metri vale parecchie decine di centimetri, più di quanto ci aspettassimo.

## Giorno 5 {#g5}

Triangolazione della mesa a nord. Da A, con il teodolite, la cima della mesa si vede con una rotta di 40 gradi; da B, con una rotta di 330 gradi. Nel triangolo formato da A, B e dalla cima P, l'angolo in A vale 50 gradi, cioè la differenza fra la direzione di B, a 90 gradi, e quella di P; l'angolo in B vale 60 gradi, fra la direzione di A, a 270, e quella di P; l'angolo in P vale quindi 70 gradi. Il teorema dei seni dà la distanza

$$ AP = AB\,\frac{\sin 60^\circ}{\sin 70^\circ} \approx {{ap|0}}\ \mathrm{m} . $$

Le componenti della posizione della cima rispetto all'origine sono $AP\sin 40^\circ \approx {{px|0}}$ m verso est e $AP\cos 40^\circ \approx {{py|0}}$ m verso nord. Ripetiamo la misura da un terzo punto, C, e otteniamo una posizione che differisce di circa tre metri. Teniamo la media e scriviamo l'incertezza.

## Giorno 7 {#g7}

Il teodolite legge gli angoli al centesimo di grado, ma il bordo della mesa è una cresta frastagliata e la cima vera si riconosce male: chi guarda nel cannocchiale sceglie un punto diverso a seconda della luce. Su una distanza di quasi due chilometri, un errore di un decimo di grado nella direzione sposta il punto di circa tre metri in senso trasversale. È lo scarto che abbiamo trovato due giorni fa. La precisione dello strumento supera di molto quella con cui è definito il bersaglio.

## Giorno 8 {#g8}

Confronto con le bussole. Con il nord ricavato dalle ombre, le bussole magnetiche indicano un nord spostato di circa quattordici gradi verso est. È la declinazione magnetica di questo luogo. La scriviamo sulla carta, con la data, perché sulla Terra la declinazione cambia nel tempo; se accada lo stesso qui, nessuno lo sa ancora. Le aurore delle ultime notti, intense e mobili, dicono che il campo magnetico del pianeta è vivo e che la stella lo scuote spesso.

## Giorno 10 {#g10}

Abbiamo le posizioni di dodici punti: la piazzola, la base, la mesa, il punto più alto delle colline, due massi isolati, l'imbocco di un canalone, cinque picchetti lungo il perimetro del futuro campo. Le scriviamo in una tabella con tre colonne: est, nord, quota. Per la quota usiamo come zero la piazzola.

## Giorno 12 {#g12}

Disegniamo la prima mappa, su un foglio quadrettato, con una scala di un centimetro per cento metri. In un angolo, in un riquadro, scriviamo che cosa serve a chi la userà: l'origine, l'orientamento degli assi, la convenzione degli angoli, la declinazione magnetica, la scala, la data e l'incertezza delle posizioni. Senza quel riquadro la mappa sarebbe un disegno. Con il riquadro è un sistema di riferimento che chiunque arrivi dopo di noi può estendere, misura dopo misura, senza dover ricominciare da capo.

## Nota per chi legge il diario {#nota}

Il campo della prima spedizione è oggi una rovina, e la piazzola è coperta di sabbia. Il picchetto d'acciaio è ancora al suo posto, e ogni mappa della colonia continua a contare le distanze da lì. Il diario mostra le operazioni con cui si costruisce un sistema di riferimento sul terreno: scegliere un'origine materiale, ricavare una direzione da un fenomeno ripetibile, fissare e scrivere le convenzioni, misurare una base e trasportare le posizioni con gli angoli, stimare l'incertezza e dichiarare tutto in un riquadro che accompagna i numeri.

## Domande di controllo {#controllo}

::: esercizio Il nastro al caldo [base]
Un nastro d'acciaio tarato a 20 °C si allunga di circa 11,5 milionesimi della sua lunghezza per ogni grado di aumento della temperatura. Di quanto si allunga una base di 2000 m misurata a 50 °C? La distanza misurata risulta troppo lunga o troppo corta?
>>> soluzione
$2000 \times 11{,}5 \times 10^{-6} \times 30 \approx 0{,}69$ m, circa 1,7 cm per ogni tratto di 50 m. Le tacche si allontanano fra loro, e il nastro conta meno metri di quanti ce ne siano davvero: la distanza misurata risulta troppo corta, e va corretta aggiungendo circa 69 cm.
:::

::: esercizio Un'altra triangolazione [medio]
Dalla stessa base, un masso si vede da A con rotta 60° e da B con rotta 300°. Calcola gli angoli del triangolo e la distanza del masso da A.
>>> soluzione
Angolo in A: $90^\circ - 60^\circ = 30^\circ$; angolo in B: $300^\circ - 270^\circ = 30^\circ$; angolo nel masso: $120^\circ$. Il triangolo è isoscele, e $AP = 2000 \sin 30^\circ/\sin 120^\circ \approx 1155$ m.
:::
