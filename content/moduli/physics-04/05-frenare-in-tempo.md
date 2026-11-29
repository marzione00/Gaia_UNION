---
id: m05
titolo: Frenare in tempo
sottotitolo: Un autista che raddoppia la velocità e raddoppia la distanza di sicurezza, un rover contro un relitto e il quadrato che aveva dimenticato
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: tempo di reazione e distanza di arresto; relazione fra velocità e spostamento; decelerazione e segno dell'accelerazione; moti a tratti; legge della velocità
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafo «Tempi di reazione, frenata e sicurezza stradale»; la vicenda del rover è di fantasia
c-ab: 0.5*g
c-r1: 10*1.0
c-b1: 10^2/(2*ab)
c-d1: r1+b1
c-r2: 20*1.0
c-b2: 20^2/(2*ab)
c-d2: r2+b2
c-ae: 0.5*9.81
c-de: 20+400/(2*ae)
c-vi: sqrt(20^2-2*ab*(50-20))
c-vk: vi*3.6
---
## Due rover e un relitto {#relitto}

Sulla pista costiera, a qualche chilometro da {{colonia}}, c'è il relitto di una vecchia piattaforma mobile, una struttura di metallo arrugginito che sporge sulla carreggiata dietro una curva. È lì da prima che la pista fosse tracciata, e nessuno l'ha mai rimossa perché poggia su una roccia che sostiene il bordo della strada. Il cartello che la segnala sta a cinquanta metri. Una sera, un rover che arrivava a forte velocità non riuscì a fermarsi e la urtò. L'autista se la cavò con qualche livido; il rover finì in officina per settimane. Bruno Ferraz, responsabile della sicurezza delle piste, ricostruì l'incidente e trovò l'errore nel ragionamento dell'autista.

## Il ragionamento dell'autista {#ragionamento}

L'autista conosceva la regola della distanza di sicurezza imparata al corso di guida della colonia. A 36 km/h, cioè 10 m/s, un rover sulla pista asciutta si ferma in circa 22 metri, con un margine. Quella sera andava a 72 km/h, il doppio. Ragionò così: se a 10 m/s mi fermo in 22 metri, a 20 m/s mi fermo in 44. Il cartello a 50 metri mi lascia il tempo. Non era vero.

## Le due parti dell'arresto {#due-parti}

La distanza di arresto è la somma di due distanze, percorse in due moti diversi. Nella prima parte, il tempo di reazione, l'autista vede l'ostacolo, decide di frenare e sposta il piede sul freno. Il rover, in quel tempo, continua alla velocità iniziale: è un moto uniforme, e la distanza di reazione vale $v_0\,t_r$. Per un autista attento il tempo di reazione è di circa un secondo, a cui si aggiunge il tempo con cui l'impianto frenante entra in azione. Nella seconda parte, la frenata, il rover rallenta con una decelerazione costante $a$, e la relazione senza il tempo dà la distanza di frenata, $v_0^2/(2a)$:

$$ d_\text{arresto} = v_0\,t_r + \frac{v_0^2}{2a} . $$

Il primo termine è proporzionale alla velocità; il secondo al suo quadrato.

## I numeri {#numeri}

Sulla pista asciutta, con un coefficiente di aderenza fra le ruote e il suolo di circa 0,5, la decelerazione massima vale circa $0{,}5\,g \approx {{ab|2}}$ m/s². Con un tempo di reazione di un secondo:

| Velocità | Distanza di reazione | Distanza di frenata | Distanza di arresto |
|---|---|---|---|
| 10 m/s (36 km/h) | {{r1|0}} m | {{b1|1}} m | {{d1|1}} m |
| 20 m/s (72 km/h) | {{r2|0}} m | {{b2|1}} m | {{d2|1}} m |

Raddoppiando la velocità, la distanza di reazione raddoppia, e la distanza di frenata quadruplica. La distanza di arresto a 20 m/s vale circa {{d2|0}} metri, più di tre volte quella a 10 m/s. Con il cartello a 50 metri, l'autista aveva esaurito lo spazio prima di fermarsi.

La relazione fra velocità e spostamento permette anche di ricostruire la velocità dell'urto. Dopo venti metri percorsi durante la reazione, il rover aveva trenta metri per frenare. Con la decelerazione di {{ab|2}} m/s² la velocità si riduce, in trenta metri, da 20 m/s a $\sqrt{20^2 - 2 \times {{ab|2}} \times 30}$, cioè a circa {{vi|1}} m/s, più di {{vk|0}} km/h. Il rover aveva frenato bene, ma troppo tardi per fermarsi.

## La gravità del pianeta {#gravita}

C'è un secondo aspetto, sfuggito all'autista, arrivato da poco dalla Terra. La decelerazione massima che le ruote possono dare dipende dall'aderenza, e l'aderenza dipende dalla forza con cui il rover preme sul suolo, cioè dal suo peso. Su {{pianeta}} la gravità vale {{g|2}} m/s², circa quattro quinti di quella terrestre, e la decelerazione massima è minore nella stessa proporzione. Sulla Terra, con la stessa aderenza, il rover a 20 m/s si sarebbe fermato in circa {{de|0}} metri. Le regole di guida imparate sulla Terra, applicate qui senza correzioni, sottovalutano la distanza di frenata di circa un quinto.

## L'errore e la sua radice {#radice}

L'errore dell'autista è un errore di proporzionalità. Ha trattato la distanza di arresto come se fosse proporzionale alla velocità, mentre la sua parte più grande, alle velocità della pista, cresce con il quadrato della velocità. È lo stesso errore che si fa quando si pensa che un'automobile a 100 km/h abbia bisogno del doppio dello spazio di una a 50 km/h. Il motivo fisico è semplice: a velocità doppia il rover deve perdere una velocità doppia, e con la stessa decelerazione impiega un tempo doppio; in quel tempo doppio viaggia, in media, a una velocità doppia. Due fattori due si moltiplicano.

## Perché i limiti scendono vicino alle case {#case}

La stessa legge spiega perché, nelle strade fra le abitazioni della colonia, il limite di velocità è di 20 km/h, molto più basso di quello delle piste. In una strada fra le case un ostacolo, una persona o un carrello che esce da una porta, compare spesso a pochi metri dal rover. A 20 km/h, cioè a circa 5,6 m/s, con un secondo di reazione e la decelerazione dell'asciutto, la distanza di arresto vale circa 9 metri. A 40 km/h varrebbe circa 26 metri. Raddoppiare la velocità triplica la distanza necessaria, e trasforma un arresto sicuro in un urto.

C'è un secondo effetto, altrettanto importante. Anche quando l'urto non si evita, la velocità a cui avviene dipende dalla velocità iniziale in modo molto sensibile. Un rover che vede un ostacolo a 10 metri, partendo da 20 km/h, riesce a fermarsi; partendo da 40 km/h, dopo i circa 11 metri della reazione arriva sull'ostacolo prima ancora di aver cominciato a frenare, quasi a velocità piena. Pochi chilometri all'ora in più all'inizio possono significare un urto a velocità piena invece di un arresto.

## Le regole della pista {#regole}

Dopo l'incidente, Bruno fece installare un secondo cartello, a centocinquanta metri dal relitto, con il limite di 40 km/h nel tratto che precede la curva. Nel corso di guida della colonia aggiunse una tabella delle distanze di arresto calcolate con la gravità del pianeta, e un esercizio pratico: ogni allievo frena da 36 e da 72 km/h su una pista di prova e misura lo spazio con un nastro. Vedere con i propri occhi che lo spazio quasi triplica, quando la velocità raddoppia, convince più di qualunque formula.

## Domande di controllo {#controllo}

::: esercizio Pista bagnata [base]
Sulla pista bagnata l'aderenza scende a circa 0,3. Calcola la distanza di arresto a 15 m/s su {{pianeta}}, con un tempo di reazione di un secondo.
>>> soluzione
La decelerazione vale $0{,}3 \times {{g|2}} \approx 2{,}41$ m/s². Reazione: 15 m. Frenata: $15^2/(2 \times 2{,}41) \approx 46{,}7$ m. Arresto: circa 62 m.
:::

::: esercizio La velocità massima [medio]
Quale velocità massima permette di fermarsi entro 50 m su pista asciutta, con un tempo di reazione di un secondo e una decelerazione di {{ab|2}} m/s²?
>>> soluzione
Si risolve $v + v^2/(2 \times {{ab|2}}) = 50$, cioè $v^2 + 2 \times {{ab|2}}\,v - 2 \times {{ab|2}} \times 50 = 0$. La soluzione positiva vale circa 16,4 m/s, cioè circa 59 km/h.
:::
