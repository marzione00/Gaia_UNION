---
id: m04
titolo: Il getto della sorgente
sottotitolo: Una fotografia del getto d'acqua che esce da una fessura della roccia, una griglia di paletti e la velocità e l'angolo dell'acqua ricavati da una retta
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:sorgente
concetti: moto parabolico; equazione della traiettoria; angolo di lancio e gittata massima; altezza massima; gittata; incertezza e sensibilità della gittata; indipendenza dei moti orizzontale e verticale
fonti: Libro della galassia, capitolo «Traiettorie e lanci», paragrafi «Moto parabolico: due moti che avvengono insieme» e «Misura, incertezza e validità del modello»; le misure sono di fantasia
c-tt: 0.7009
c-kk: 0.17380
c-th: atan(tt)*180/pi
c-vv: sqrt(g/(2*kk*cos(atan(tt))^2))
c-xr: tt/kk
c-xh: tt/(2*kk)
c-hh: tt^2/(4*kk)
c-ve: sqrt(9.81/(2*kk*cos(atan(tt))^2))
---
## Una fessura che zampilla {#fessura}

Ai piedi di una parete di roccia, a monte della pianura alluvionale, una sorgente spinge l'acqua fuori da una fessura inclinata con un getto costante, che disegna nell'aria un arco lucente e ricade in una pozza. Gli abitanti del villaggio vicino la conoscono da generazioni, e Tavi racconta che il getto non cambia mai, né d'estate né d'inverno. Matteo Rinaldi vuole sapere a che velocità e con che inclinazione esce l'acqua, perché sta progettando un canale per portarne una parte alle serre, e la velocità dell'acqua alla bocca dice quanta pressione c'è nella roccia.

La fessura è inaccessibile, e un misuratore di flusso non si può infilare nella bocca. L'esperimento usa allora la traiettoria stessa: se il getto è una parabola, la sua forma contiene la velocità e l'angolo di uscita.

## Il metodo {#metodo}

Ogni goccia del getto si comporta come un piccolo proiettile lanciato dalla bocca della fessura. Tutte partono con la stessa velocità e la stessa inclinazione, e un getto stazionario mostra in ogni istante l'intera traiettoria. Per misurarla, i ragazzi piantano accanto al getto una fila di paletti verticali, a intervalli di mezzo metro in orizzontale a partire dalla bocca, con tacche ogni centimetro. Una fotografia scattata perpendicolarmente al piano del getto, con una macchina su un treppiede, permette di leggere per ogni paletto l'altezza del getto sopra la bocca.

Conviene scrivere l'equazione della traiettoria in una forma che si presti all'analisi. Con l'origine nella bocca, $y = x\tan\theta - k\,x^2$, dove $k = g/(2v_0^2\cos^2\theta)$. Dividendo per $x$,

$$ \frac{y}{x} = \tan\theta - k\,x . $$

Il rapporto $y/x$ dipende linearmente da $x$. Un grafico di $y/x$ in funzione di $x$ deve dare una retta, la cui intercetta è la tangente dell'angolo di uscita e la cui pendenza, cambiata di segno, è $k$. È una linearizzazione, come quella che trasforma la caduta di un sasso in una retta disegnando lo spazio in funzione del quadrato del tempo.

## Le misure {#misure}

| $x$ (m) | 0,5 | 1,0 | 1,5 | 2,0 | 2,5 | 3,0 | 3,5 |
|---|---|---|---|---|---|---|---|
| $y$ (m) | 0,31 | 0,52 | 0,66 | 0,71 | 0,66 | 0,54 | 0,33 |
| $y/x$ | 0,620 | 0,520 | 0,440 | 0,355 | 0,264 | 0,180 | 0,094 |

L'altezza è letta con un'incertezza di circa un centimetro, dovuta allo spessore del getto e allo spruzzo che lo circonda.

## L'analisi {#analisi}

I punti del grafico di $y/x$ in funzione di $x$ stanno su una retta con grande precisione. La retta dei minimi quadrati ha un'intercetta di circa 0,701 e una pendenza di circa $-0{,}1738$ al metro. I residui sono tutti di pochi millesimi, senza andamento: il getto è una parabola, entro l'incertezza della lettura.

L'intercetta dà l'angolo di uscita: $\tan\theta \approx 0{,}701$, cioè $\theta \approx {{th|1}}$ gradi. La pendenza, con l'angolo, dà la velocità di uscita:

$$ v_0 = \sqrt{\frac{g}{2k\cos^2\theta}} \approx {{vv|2}}\ \mathrm{m/s} . $$

La parabola prevede anche altre grandezze, confrontabili con le osservazioni. Il vertice si trova a $x = \tan\theta/(2k) \approx {{xh|2}}$ m dalla bocca, a un'altezza di circa {{hh|2}} m; il getto torna alla quota della bocca a circa {{xr|2}} m. Le misure ai paletti confermano il vertice fra il terzo e il quarto paletto, e la pozza, scavata dall'acqua nella roccia, si trova proprio a quattro metri dalla bocca, poco sotto la sua quota.

## Le incertezze {#incertezze}

L'angolo è determinato bene: l'intercetta ha un'incertezza di circa mezzo centesimo, che corrisponde a meno di mezzo grado. La velocità è più delicata. Dipende dalla pendenza della retta, nota entro qualche per cento, attraverso una radice quadrata, che dimezza l'errore relativo, e dalla gravità del luogo, nota molto meglio. La squadra stima un'incertezza sulla velocità di circa un decimo di metro al secondo.

Due errori sistematici vanno controllati. Se la macchina fotografica non è perpendicolare al piano del getto, le distanze orizzontali appaiono accorciate, e la parabola sembra più stretta: la velocità risulterebbe sottostimata. I ragazzi lo verificano fotografando un metro rigido appoggiato orizzontalmente nel piano del getto. Il secondo errore viene dall'aria: un getto d'acqua compatto, a sei metri al secondo, è poco frenato su quattro metri di volo, ma lo spruzzo fine, che si stacca dai bordi, rallenta e ricade prima. I ragazzi leggono quindi il centro del getto, e ignorano lo spruzzo.

## Un controllo indipendente {#controllo-portata}

Una velocità ricavata da un solo metodo resta sospetta, e Matteo propone un secondo metodo, del tutto diverso. Un ragazzo tiene un secchio graduato sotto il getto, vicino alla bocca, per dieci secondi esatti, e misura il volume d'acqua raccolto: quattro litri, cioè una portata di 0,40 litri al secondo. Con un calibro misurano poi lo spessore del getto appena fuori dalla bocca, dove è ancora un cilindro compatto: circa nove millimetri. La sezione del getto vale quindi circa $\pi \times 0{,}0045^2 \approx 6{,}4 \times 10^{-5}$ metri quadrati.

Se tutta l'acqua attraversa quella sezione alla stessa velocità, la velocità vale la portata divisa per la sezione: circa $0{,}40 \times 10^{-3}/6{,}4 \times 10^{-5} \approx 6{,}3$ metri al secondo. Il valore concorda con quello ricavato dalla parabola entro il cinque per cento, una differenza compatibile con le incertezze dei due metodi: lo spessore del getto, che entra al quadrato, è difficile da misurare con precisione, e la velocità dentro il getto è un poco più alta al centro che ai bordi. Due metodi indipendenti, uno cinematico e uno basato sulla conservazione della quantità d'acqua, danno lo stesso risultato: la squadra può fidarsi del numero.

## Che cosa ne ricava Matteo {#matteo}

Una velocità di uscita di circa sei metri al secondo corrisponde, per l'acqua, alla velocità che avrebbe cadendo liberamente da circa due metri. In termini di pressione, è come se nella roccia l'acqua fosse spinta da una colonna d'acqua alta un paio di metri sopra la bocca. Per Matteo è una buona notizia: un canale che parta poco sotto la bocca può portare l'acqua alle serre per caduta, senza pompe, se la sua pendenza è sufficiente. Il progetto del canale passa così da una fotografia e da una retta.

Tavi osserva che il getto fotografato sulla Terra, con la stessa velocità e lo stesso angolo, sarebbe più stretto, perché la gravità maggiore lo piegherebbe di più. La squadra lo calcola: con la stessa pendenza della retta, la velocità ricavata usando la gravità terrestre sarebbe di circa {{ve|2}} m/s. La stessa fotografia, interpretata con la gravità sbagliata, darebbe una velocità sbagliata di circa l'otto per cento.

## Domande di controllo {#controllo}

::: esercizio Un altro getto [medio]
Un secondo getto della stessa sorgente dà un grafico di $y/x$ con intercetta 0,364 e pendenza $-0{,}120$ al metro. Calcola l'angolo e la velocità di uscita su {{pianeta}}.
>>> soluzione
$\theta = \arctan 0{,}364 \approx 20^\circ$. Poi $v_0 = \sqrt{{{g|2}}/(2 \times 0{,}120 \times \cos^2 20^\circ)} \approx \sqrt{{{g|2}}/0{,}212} \approx 6{,}3$ m/s.
:::

::: esercizio La fotografia storta [base]
Se la macchina fotografica fosse inclinata in modo che le distanze orizzontali appaiano ridotte del 5 per cento, la velocità ricavata sarebbe troppo grande o troppo piccola? Le altezze misurate cambierebbero?
>>> soluzione
La parabola sembrerebbe più stretta, con un coefficiente $k$ apparente più grande, e la velocità ricavata sarebbe troppo piccola. Le altezze, misurate sui paletti verticali, resterebbero corrette.
:::
