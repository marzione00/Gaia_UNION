---
id: m08
titolo: Il quaderno dell'Excubitorium Tento
sottotitolo: Nell'avamposto sepolto in parte da una frana, il quaderno del vecchio rilievo contiene sei errori frequenti di geometria analitica, dalle coordinate del centro lette con il segno sbagliato alla pendenza capovolta, ciascuno con il controllo che lo avrebbe scoperto
tipo: errore
livello: base
minuti: 25
luogo: sito:abbandonato
concetti: distanza fra due punti; punto medio; coefficiente angolare e intercetta; rette parallele e perpendicolari; circonferenza, centro e raggio; distanza di un punto da una retta
fonti: Matematica di base, dispensa del corso, capitolo «Geometria analitica», paragrafi «Coordinate, distanze e punti medi», «La retta e la scelta della forma» e «Circonferenze: distanza costante»
---
## L'avamposto e la frana {#frana}

L'Excubitorium Tento è stato abbandonato trentatré anni fa. Dopo una stagione di piogge intense una frana coprì la strada e i moduli più bassi; gli strumenti sono ancora al loro posto, coperti dalla polvere della steppa. Ercole Canossa deve aggiornare per {{colonia}} la mappa della zona, e nel modulo più alto, rimasto intatto, trova il quaderno del rilievo originale. Lo porta in classe da Ludmilla Ghislieri: il quaderno è scritto con cura, ma contiene errori, alcuni corretti a matita da una mano diversa, altri mai scoperti.

Ludmilla trasforma il quaderno in una lezione. Fulvio Gherardesca e i compagni devono trovare ogni errore e il controllo che l'avrebbe rivelato.

## Primo errore: la distanza senza quadrati {#distanza}

Per la distanza fra due moduli, in $(2,1)$ e $(5,5)$, il quaderno scrive $\sqrt{(5-2)+(5-1)}=\sqrt7\approx2{,}6$ metri. La formula corretta eleva al quadrato gli spostamenti: $\sqrt{3^2+4^2}=5$ metri. Il controllo più semplice è confrontare il risultato con gli spostamenti: la distanza in linea retta non può essere minore del più grande dei due, qui 4 metri. Un risultato di 2,6 metri è impossibile. Un errore simile somma gli spostamenti, $3+4=7$: è la strada lungo una griglia, più lunga della linea retta.

## Secondo errore: il punto medio come differenza {#medio}

Per il punto medio fra $(2,1)$ e $(8,5)$ il quaderno scrive $\left(\tfrac{8-2}2,\tfrac{5-1}2\right)=(3,2)$. Le coordinate del punto medio sono le medie, cioè le semisomme: $(5,3)$. Il controllo è guardare la posizione: il punto medio deve stare fra i due estremi, e $(3,2)$ ha un'ascissa compresa fra 2 e 8 ma è molto più vicino al primo punto. Calcolando le distanze, da $(3,2)$ al primo estremo ci sono circa 1,4 metri, al secondo circa 5,8: il punto non è equidistante.

## Terzo errore: la pendenza capovolta {#pendenza}

La strada dell'avamposto, sul quaderno, passa per $(0,2)$ e $(4,10)$, e la sua pendenza è scritta come $4/8=\tfrac12$. La pendenza è il rapporto fra lo spostamento verticale e quello orizzontale, $8/4=2$. Il controllo è disegnare la retta: con pendenza $\tfrac12$ la strada salirebbe di 2 metri ogni 4 di avanzamento, e dal punto $(0,2)$ arriverebbe a quota 4 invece che a quota 10. Sostituire il secondo punto nell'equazione trovata, $y=\tfrac12x+2$, dà 4 invece di 10.

## Quarto errore: la perpendicolare con il segno cambiato {#perpendicolare}

Per un canale di scolo perpendicolare alla strada, il quaderno usa la pendenza $-2$, l'opposta di quella della strada. La pendenza perpendicolare è l'opposta del reciproco: $-\tfrac12$. Il controllo è il prodotto delle pendenze, che per due rette perpendicolari vale $-1$: $2\cdot(-2)=-4$, quindi le due rette del quaderno non erano perpendicolari. Il canale scavato secondo il quaderno formava con la strada un angolo acuto, e una parte dell'acqua ristagnava proprio sotto i moduli bassi.

## Quinto errore: la retta verticale {#verticale}

Il bordo occidentale del recinto dell'avamposto passa per $(3,1)$ e $(3,8)$. Il quaderno scrive «pendenza infinita» e poi l'equazione $y=3$. La retta per due punti con la stessa ascissa è verticale, e la sua equazione è $x=3$: tutti i suoi punti hanno ascissa 3, qualunque sia l'ordinata. L'equazione $y=3$ descrive invece una retta orizzontale. Il controllo è sostituire i due punti: $(3,1)$ non soddisfa $y=3$. Le rette verticali non si scrivono nella forma $y=mx+q$, e la forma generale $Ax+By+C=0$, con $B=0$, le comprende senza difficoltà.

## Sesto errore: centro e raggio {#centro}

L'ultima pagina riguarda la zona di rispetto intorno a un pozzo, descritta dall'equazione $(x+2)^2+(y-1)^2=9$. Il quaderno legge il centro in $(2,-1)$ e il raggio come 9 metri. Il centro è il punto che annulla le due parentesi, cioè $(-2,1)$, e il raggio è la radice del secondo membro, 3 metri. Il controllo è sostituire il centro dichiarato nelle parentesi: con $(2,-1)$ si ottiene $(4)^2+(-2)^2=20$, lontano da zero. E un punto che dista 9 metri dal centro vero, come $(7,1)$, dà $81$ invece di 9: non sta sulla circonferenza.

Con questo errore la zona di rispetto disegnata sulla mappa aveva un raggio triplo e un'area nove volte maggiore del dovuto, ed era spostata di oltre quattro metri, e due moduli erano stati costruiti più lontano dal pozzo di quanto servisse, sul terreno più basso.

## Da dove vengono gli errori {#origine}

Ludmilla raggruppa gli errori in tre famiglie. Il primo e il secondo sbagliano una formula: quadrati dimenticati, differenza al posto della somma. Il terzo e il quarto confondono due rapporti o due operazioni: spostamento orizzontale con verticale, opposto con opposto del reciproco. Il quinto e il sesto leggono male un'equazione: la retta verticale scritta come orizzontale, il centro letto con il segno sbagliato e il raggio senza radice. In tutti i casi il controllo è lo stesso: sostituire nell'equazione un punto di cui si conosce la posizione, oppure confrontare il risultato con un disegno approssimativo.

## Un errore in più: le parallele scritte in modo diverso {#parallele}

Fulvio propone di aggiungere al quaderno un errore che ha trovato nei compiti della classe. Le rette $3x+4y-10=0$ e $6x+8y-5=0$ sono parallele, perché i coefficienti di $x$ e di $y$ sono proporzionali. Un compagno ne ha calcolato la distanza confrontando i termini noti, $|-10-(-5)|/5=1$. Il risultato è sbagliato, perché la formula con i soli termini noti vale per due equazioni con gli stessi coefficienti di $x$ e di $y$. Dividendo la seconda equazione per 2 si ottiene $3x+4y-2{,}5=0$, e la distanza giusta è $|-10+2{,}5|/5=1{,}5$.

Il controllo è semplice. Si prende un punto della prima retta, per esempio $(2,1)$, e se ne calcola la distanza dalla seconda retta con la formula generale: $|12+8-5|/\sqrt{36+64}=15/10=1{,}5$. Ludmilla inserisce l'errore nella seconda famiglia, quella delle operazioni confuse, e osserva che lo stesso errore compare quando si confrontano termini noti di equazioni moltiplicate per numeri diversi, anche fuori dalla geometria.

## Che cosa resta {#bilancio}

Gli errori della geometria analitica sono spesso piccoli nel calcolo e grandi sul terreno: un segno cambiato sposta un centro di metri, un rapporto capovolto cambia la direzione di un canale. I controlli sono rapidi: la distanza non è minore degli spostamenti, il punto medio sta fra gli estremi, le pendenze perpendicolari hanno prodotto $-1$, i punti noti soddisfano l'equazione. Ercole ricopia sulla mappa nuova le coordinate corrette, e lascia il vecchio quaderno all'archivio della colonia, con una nota sugli errori trovati.

## Domande di controllo {#controllo}

::: esercizio La distanza [base]
Un compito calcola la distanza fra $(1,1)$ e $(7,9)$ come $\sqrt{6+8}$. Correggi l'errore e indica un controllo.
>>> soluzione
La distanza è $\sqrt{6^2+8^2}=\sqrt{100}=10$. Il risultato $\sqrt{14}\approx3{,}7$ è minore dello spostamento più grande, 8, quindi è certamente sbagliato.
:::

::: esercizio La perpendicolare [base]
Una retta ha pendenza $\tfrac34$. Quale pendenza ha una perpendicolare? Controlla con il prodotto.
>>> soluzione
La pendenza perpendicolare è $-\tfrac43$. Il prodotto $\tfrac34\cdot\left(-\tfrac43\right)=-1$ conferma. Chi risponde $-\tfrac34$ prende soltanto l'opposto, e il prodotto vale $-\tfrac9{16}$.
:::

::: esercizio Il centro [base]
Leggi centro e raggio di $(x-4)^2+(y+3)^2=25$ e controlla sostituendo il centro.
>>> soluzione
Il centro è $(4,-3)$ e il raggio 5. Sostituendo il centro, le parentesi si annullano: $0+0$. Il punto $(9,-3)$, a 5 dal centro, dà $25$, e sta sulla circonferenza.
:::
