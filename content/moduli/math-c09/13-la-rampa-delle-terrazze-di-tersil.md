---
id: m13
titolo: La rampa delle terrazze di Tersil
sottotitolo: Una rampa per i carrelli dei ricercatori deve salire lungo il pendio delle vasche di travertino senza superare otto gradi; il pendio è troppo ripido per salire diritti, e l'angolo giusto per traversarlo in diagonale nasce da una relazione fra tangenti e coseno, con il numero dei tornanti deciso dalla larghezza disponibile
tipo: caso
livello: approfondisci
minuti: 40
luogo: raro:travertino
concetti: triangolo rettangolo; tangente; funzioni goniometriche inverse; seno e coseno; teorema del coseno
fonti: Matematica di base, dispensa del corso, capitolo «Trigonometria», paragrafi «Dai triangoli ai valori notevoli», con il sottoparagrafo «Ricavare un angolo da un rapporto», e «Triangoli qualunque: area, seni e coseni»; le misure del pendio sono di fantasia
c-gs: g*0.13917
---
## Le vasche e i carrelli {#vasche}

Le Terrazze di Tersil sono sei vasche di travertino a gradini, scese una dall'altra lungo un pendio. L'acqua sotterranea, ricca di anidride carbonica, scioglie il calcare in profondità; quando sgorga perde il gas, e il carbonato di calcio si deposita, più in fretta sui bordi, dove l'acqua scorre veloce. I ricercatori di {{colonia}} risalgono il pendio ogni settimana con carrelli carichi di strumenti, e il sentiero attuale, ripido e scivoloso, mette a rischio i carrelli e i bordi delle vasche.

Il consiglio ha deciso di costruire una rampa, e Corrado Pallavicini deve progettarla. Ottavia Lanzoni segue il lavoro con la classe.

## Il pendio {#pendio}

Corrado misura il pendio. Dalla base delle vasche alla sommità il dislivello è di 9 metri, su una distanza orizzontale di 24,7 metri lungo la linea di massima pendenza, quella che seguirebbe una goccia d'acqua. L'inclinazione è
$$\alpha=\arctan\frac9{24{,}7}\approx20{,}0°.$$
I carrelli, con il loro carico, possono salire in sicurezza su pendenze di 8 gradi al massimo: oltre, i freni non bastano a trattenerli in discesa. Con una gravità di {{gRel|2}} volte quella terrestre, la componente del peso lungo una rampa di 8 gradi spinge il carrello con un'accelerazione di $g\sin8°\approx{{gs|2}}$ m/s², più che sulla Terra a parità di pendenza, e Corrado non vuole superare quel limite.

## Salire in diagonale {#diagonale}

Una rampa lungo la linea di massima pendenza avrebbe 20 gradi, troppi. Corrado propone di traversare il pendio in diagonale, come fanno i sentieri di montagna. Ottavia chiede alla classe quale angolo scegliere.

Supponiamo che la rampa formi, in pianta, un angolo $\beta$ con la linea di massima pendenza. Percorrendo in orizzontale una distanza $s$ lungo la rampa, ci si sposta di $s\cos\beta$ lungo la linea di massima pendenza e di $s\sin\beta$ in direzione trasversale, dove il terreno è in piano. Il dislivello guadagnato dipende soltanto dallo spostamento lungo la linea di massima pendenza: $s\cos\beta\tan\alpha$. La pendenza della rampa, rapporto fra il dislivello e lo spostamento orizzontale, è quindi
$$\tan r=\tan\alpha\cos\beta.$$
Per $\beta=0$ si ritrova la pendenza del pendio; per $\beta=90°$ la rampa corre in piano, lungo una curva di livello.

Per una rampa di 8 gradi:
$$\cos\beta=\frac{\tan8°}{\tan20°}\approx\frac{0{,}1405}{0{,}3640}\approx0{,}386,\qquad\beta\approx67{,}3°.$$
La rampa deve formare in pianta un angolo di circa 67 gradi con la linea di massima pendenza. Nicolò Fabbriani controlla il caso limite: se il pendio avesse meno di 8 gradi, il rapporto supererebbe 1 e l'equazione resterebbe senza soluzioni; si potrebbe allora salire diritti.

## Quanti tornanti {#tornanti}

Per guadagnare 9 metri con una pendenza di 8 gradi serve uno sviluppo orizzontale di $9/\tan8°\approx64{,}0$ metri. Il pendio, però, è largo soltanto 40 metri, e Corrado deve lasciare 2 metri di margine su ciascun lato, lontano dai bordi delle vasche estreme, e restano 36 metri. Un tratto di rampa con sviluppo orizzontale $s$ attraversa il pendio per $s\sin\beta$, e con $\sin67{,}3°\approx0{,}922$ ogni tratto può essere lungo al massimo $36/0{,}922\approx39{,}0$ metri in pianta.

Un solo tratto non basta, perché $64{,}0>39{,}0$. Due tratti, con un tornante a metà, sono sufficienti: ciascuno misura circa 32 metri in pianta, sale di 4,5 metri e attraversa il pendio per circa 29,5 metri, dentro i 36 disponibili. La lunghezza vera di ciascun tratto, misurata lungo la rampa inclinata, è l'ipotenusa di un triangolo rettangolo con cateti di 32 e 4,5 metri: $32/\cos8°\approx32{,}3$ metri. Al tornante serve una piazzola in piano, dove i carrelli girano.

## La rampa in pianta {#pianta}

Corrado riporta la rampa sulla mappa, con l'origine alla base del pendio, l'asse $y$ lungo la linea di massima pendenza, verso l'alto, e l'asse $x$ in direzione trasversale. Il primo tratto parte da $(-14{,}75;0)$ e forma un angolo di $67{,}3°$ con l'asse $y$: in 32 metri di sviluppo orizzontale si sposta di $32\sin67{,}3°\approx29{,}5$ metri lungo $x$ e di $32\cos67{,}3°\approx12{,}35$ lungo $y$, e arriva al tornante in $(14{,}75;12{,}35)$. Il secondo tratto torna indietro con lo stesso angolo, dall'altra parte, e arriva in $(-14{,}75;24{,}7)$, alla sommità. Il dislivello di ciascun tratto è $12{,}35\tan20°\approx4{,}5$ metri, come previsto. La rampa resta dentro la fascia di 36 metri, da $-18$ a $18$, con oltre tre metri di margine su ogni lato.

## La piazzola del tornante {#piazzola}

Ottavia chiede quanto spazio occupi il tornante. I due tratti formano angoli di $67{,}3°$ con la linea di massima pendenza, da parti opposte: entrambi salgono, e le loro direzioni di salita formano fra loro, in pianta, un angolo di $134{,}6°$. Al tornante il carrello arriva lungo il primo tratto e riparte lungo il secondo, quindi deve cambiare direzione di $134{,}6°$. Visti dalla piazzola, i due rami escono uno verso la base e uno verso la sommità, e l'angolo fra loro è il supplementare, $180°-134{,}6°=45{,}4°$.

Corrado disegna la piazzola come un triangolo con due lati di 5 metri lungo gli assi dei due rami e l'angolo di $45{,}4°$ fra essi. Il terzo lato, per il teorema del coseno, misura
$$\sqrt{25+25-50\cos45{,}4°}\approx\sqrt{50-35{,}1}\approx3{,}9\ \text{metri},$$
e l'area è $\tfrac12\cdot5\cdot5\cdot\sin45{,}4°\approx8{,}9$ metri quadrati. Nicolò nota che la stessa area si otterrebbe con l'angolo di $134{,}6°$, perché angoli supplementari hanno lo stesso seno, mentre il terzo lato cambierebbe, perché i loro coseni sono opposti. Un carrello lungo 3 metri ha però bisogno di spazio per girare, e Corrado allarga la piazzola a un rettangolo di 6 per 4 metri, più facile da costruire sul travertino.

## La decisione {#decisione}

Il consiglio esamina il progetto. La rampa a due tratti sale di 9 metri con 8 gradi di pendenza, resta lontana dai bordi delle vasche e richiede un solo tornante. Un'alternativa con tre tratti più corti avrebbe permesso un margine maggiore dai bordi, al prezzo di due tornanti e di qualche metro di rampa in più. I ricercatori preferiscono la soluzione a due tratti, che costa meno e si percorre più in fretta, e il consiglio la approva, con un parapetto lungo il lato a valle.

Il parapetto lungo il lato a valle segue tutta la rampa, cioè i due tratti inclinati, circa $2\cdot32{,}3=64{,}6$ metri, più il lato della piazzola, 6 metri. Corrado ordina 72 metri di parapetto, con un piccolo margine per i giunti.


## Che cosa resta {#bilancio}

L'inclinazione di un pendio è l'arcotangente del rapporto fra dislivello e distanza orizzontale. Una rampa che traversa il pendio con un angolo $\beta$ rispetto alla linea di massima pendenza ha pendenza data da $\tan r=\tan\alpha\cos\beta$, e l'angolo giusto si ricava con l'arcocoseno. Lo sviluppo orizzontale necessario è il dislivello diviso per la tangente della pendenza, e la larghezza disponibile decide il numero dei tornanti. Riportata in coordinate, la rampa si controlla punto per punto. Il teorema del coseno e la formula dell'area dimensionano la piazzola del tornante. I paletti della rampa sono già piantati, e i ricercatori hanno lasciato il vecchio sentiero alle vasche.

## Domande di controllo {#controllo}

::: esercizio Una pendenza diversa [avanzato]
Se i carrelli potessero salire fino a 10 gradi, quale angolo $\beta$ servirebbe sullo stesso pendio di 20 gradi? Quanto sviluppo orizzontale servirebbe?
>>> soluzione
$\cos\beta=\tan10°/\tan20°\approx0{,}1763/0{,}3640\approx0{,}484$, quindi $\beta\approx61{,}0°$. Lo sviluppo è $9/\tan10°\approx51{,}0$ metri.
:::

::: esercizio Un pendio più dolce [avanzato]
Su un pendio di 12 gradi, quale angolo $\beta$ dà una rampa di 8 gradi?
>>> soluzione
$\cos\beta=\tan8°/\tan12°\approx0{,}1405/0{,}2126\approx0{,}661$, quindi $\beta\approx48{,}6°$.
:::

::: esercizio La lunghezza di un tratto [avanzato]
Un tratto di rampa ha uno sviluppo orizzontale di 40 metri e una pendenza di 8 gradi. Quanto è lungo lungo la superficie, e di quanto sale?
>>> soluzione
Lunghezza: $40/\cos8°\approx40{,}4$ metri; dislivello: $40\tan8°\approx5{,}6$ metri.
:::

::: esercizio Tre tratti [avanzato]
Con tre tratti uguali al posto di due, quanto misura in pianta ciascun tratto, e di quanto attraversa il pendio?
>>> soluzione
Lo sviluppo totale resta 64,0 metri, quindi ogni tratto misura circa 21,3 metri e attraversa il pendio per $21{,}3\cdot0{,}922\approx19{,}7$ metri, con un margine maggiore dai bordi.
:::
