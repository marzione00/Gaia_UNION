---
id: m08
titolo: Il quaderno dell'avamposto Mova
sottotitolo: Nel quaderno di calcolo di un avamposto abbandonato dopo una frana, sei errori sulle funzioni: l'inversa scambiata con il reciproco, la traslazione nel verso sbagliato, la composizione senza controllo degli ingressi, la dilatazione dell'ingresso scambiata con quella dell'uscita, il test verticale usato al posto di quello orizzontale e una linearità che non esiste
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: funzione inversa; traslazioni e riflessioni; composizione di funzioni; dilatazioni; grafico di una funzione; iniettività e suriettività
fonti: Matematica di base, dispensa del corso, capitolo «Funzioni», paragrafi «Leggere un grafico», «Crescita, simmetrie e trasformazioni», «Iniettività, suriettività e possibilità di invertire» e «Comporre funzioni e controllare gli ingressi»
---
## L'avamposto e la frana {#frana}

L'Excubitorium Mova fu abbandonato diciassette anni fa, dopo una stagione di piogge intense: una frana coprì la strada e i moduli più bassi. Gli strumenti sono rimasti al loro posto, sotto uno strato di polvere. Nel modulo più alto, ancora accessibile, Ruggero Tassinari ha trovato il quaderno di calcolo dei ricercatori, che studiavano la relazione fra la pioggia caduta e la portata dei torrenti, e lo ha portato a Benedetta Marangoni.

Il quaderno è ordinato, e contiene alcuni errori. Benedetta lo consegna alla classe con una richiesta: trovare ogni errore, spiegarlo e indicare il controllo che l'avrebbe rivelato. Tobia Ranuzzi ne trova sei.

## Primo errore: l'inversa come reciproco {#reciproco}

Il quaderno descrive la portata di un torrente, in metri cubi al secondo, in funzione della pioggia $x$ caduta in un giorno, in millimetri, con la legge $f(x)=0{,}4\,x+2$. Per risalire dalla portata alla pioggia, l'autore scrive $f^{-1}(y)=\dfrac1{0{,}4\,y+2}$. Il simbolo $f^{-1}$ indica la funzione inversa, che riporta ogni uscita al suo ingresso, e il reciproco è un'altra cosa. L'inversa si trova risolvendo $y=0{,}4\,x+2$ rispetto a $x$: $f^{-1}(y)=(y-2)/0{,}4$. Il controllo è la composizione: con la formula giusta $f^{-1}(f(10))=f^{-1}(6)=10$; con quella del quaderno si ottiene $1/4{,}4\approx0{,}23$, che è lontano da 10.

## Secondo errore: la traslazione al contrario {#traslazione}

Nella stagione secca il torrente risponde alla pioggia con tre giorni di ritardo. L'autore descrive la nuova curva con $g(t)=p(t-3)$, dove $p$ è la portata senza ritardo, e la formula è corretta. Nel disegno, però, sposta la curva di tre giorni verso sinistra. Seguendo un punto si vede l'errore: il picco di $p$ in $t=5$ diventa il picco di $g$ dove $t-3=5$, cioè in $t=8$, tre giorni dopo. La curva va spostata a destra: $f(x-h)$ con $h>0$ trasla verso destra.

## Terzo errore: la composizione senza controllo {#composizione}

Per stimare la velocità dell'acqua l'autore usa $v=\sqrt{Q-4}$, dove $Q$ è la portata, e la compone con la legge della pioggia: $v(x)=\sqrt{0{,}4\,x+2-4}=\sqrt{0{,}4\,x-2}$. Poi calcola la velocità per una pioggia di 3 millimetri, e scrive un valore. Il radicando, $1{,}2-2=-0{,}8$, è negativo, e il valore scritto è privo di significato. Il dominio della composizione contiene soltanto le piogge per cui la portata è ammessa dalla radice, $0{,}4\,x-2\ge0$, cioè $x\ge5$ millimetri. Sotto quella soglia la formula della velocità smette di valere, e il quaderno avrebbe dovuto dirlo.

## Quarto errore: uscita e ingresso scambiati {#dilatazione}

Per un torrente con un bacino doppio, l'autore suppone che la portata raddoppi a parità di pioggia, e scrive la nuova legge come $f(2x)$. La portata doppia è invece $2f(x)$: si moltiplica l'uscita, e la curva si allunga in verticale. La formula $f(2x)$ descrive un torrente che con 10 millimetri di pioggia si comporta come il primo con 20, e la curva si comprime in orizzontale. Con $f(x)=0{,}4\,x+2$ le due leggi danno $2f(x)=0{,}8\,x+4$ e $f(2x)=0{,}8\,x+2$, diverse per il termine noto. Il controllo è un punto facile: senza pioggia il torrente doppio deve avere portata doppia, $4$, e soltanto $2f(0)$ la dà.

## Quinto errore: il test sbagliato {#test}

L'autore vuole sapere se dalla temperatura dell'acqua si possa risalire all'ora del giorno, e disegna la curva della temperatura, che sale al mattino e scende al pomeriggio. Poi applica il test della retta verticale, lo trova superato, e conclude che la lettura al contrario è possibile. Il test verticale controlla soltanto che la curva sia il grafico di una funzione, cioè che a ogni ora corrisponda una temperatura. Per invertire serve l'iniettività, che si controlla con le rette orizzontali: una retta orizzontale taglia la curva due volte, una al mattino e una al pomeriggio, e la stessa temperatura corrisponde a due ore.

## Sesto errore: una linearità che non esiste {#linearita}

L'ultima pagina calcola l'area bagnata della sezione di un canale quadrato in funzione del lato, $A(s)=s^2$. Per un canale di lato $3+4=7$ decimetri l'autore scrive $A(7)=A(3)+A(4)=9+16=25$. Il risultato giusto è 49. La proprietà $f(a+b)=f(a)+f(b)$ vale per le funzioni del tipo $f(x)=mx$, e quasi mai per le altre: in generale $(a+b)^2=a^2+2ab+b^2$, e il termine $2ab$ manca nella somma dei quadrati. Lo stesso errore si trova con le radici, $\sqrt{9+16}=5$, diverso da $3+4=7$.

## Da dove vengono gli errori {#origine}

Benedetta raggruppa gli errori in tre famiglie. Il primo e il sesto attribuiscono a un simbolo o a una funzione proprietà che gli mancano: l'esponente $-1$ letto come reciproco, la somma che passa attraverso la funzione. Il secondo e il quarto sbagliano una trasformazione, il verso di una traslazione o l'asse di una dilatazione. Il terzo e il quinto dimenticano una condizione, il dominio di una composizione o l'iniettività richiesta dall'inversa. In tutti i casi il controllo è rapido: seguire un punto, sostituire un valore semplice, ricomporre l'inversa con la funzione di partenza.

## Un errore in più: l'immagine scambiata con il codominio {#immagine}

Sul retro della copertina Tobia trova un settimo errore, della terza famiglia. L'autore scrive che, con la legge $f(x)=0{,}4\,x+2$, la portata del torrente può assumere qualunque valore reale, perché il codominio è $\mathbb R$. Il codominio indica soltanto dove stanno le uscite; i valori raggiunti formano l'immagine, e dipendono dal dominio. La pioggia giornaliera registrata nel quaderno va da zero a 80 millimetri, e su quel dominio l'immagine è l'intervallo $[2;34]$ metri cubi al secondo. Una portata di 50, o una negativa, sta nel codominio e fuori dall'immagine.

Il controllo è il calcolo dell'immagine sugli estremi del dominio, che per una funzione crescente bastano: $f(0)=2$ e $f(80)=34$. Benedetta aggiunge che la stessa confusione porta a dichiarare suriettive funzioni prive di questa proprietà, come quella del quaderno, che con codominio $\mathbb R$ e dominio $[0;80]$ manca di suriettività.

## Che cosa resta {#bilancio}

Gli errori sulle funzioni nascono spesso da una notazione presa alla lettera o da una regola applicata senza controllare le condizioni. L'inversa si verifica componendo, la traslazione seguendo un punto, la composizione controllando il dominio, la dilatazione con un valore semplice, l'invertibilità con il test orizzontale. L'immagine si calcola sul dominio, e il codominio da solo dice poco sui valori raggiunti. Le funzioni che rispettano le somme sono soltanto quelle proporzionali. Ruggero riporta il quaderno all'archivio della colonia, con un foglio allegato che elenca gli errori e le correzioni.

## Domande di controllo {#controllo}

::: esercizio L'inversa giusta [base]
Trova l'inversa di $f(x)=0{,}5\,x-3$ e calcola $f^{-1}(2)$.
>>> soluzione
Da $y=0{,}5\,x-3$ si ottiene $x=2(y+3)$, quindi $f^{-1}(y)=2y+6$ e $f^{-1}(2)=10$. Controllo: $f(10)=5-3=2$.
:::

::: esercizio Il verso della traslazione [base]
Il grafico di $f(x)=|x|$ ha la punta nell'origine. Dove si trova la punta di $|x+4|$? E quella di $|x|+4$?
>>> soluzione
$|x+4|=|x-(-4)|$: la punta si sposta in $(-4;0)$. $|x|+4$ trasla in alto: la punta va in $(0;4)$.
:::

::: esercizio Somme e funzioni [base]
Per quali delle funzioni $f(x)=3x$, $g(x)=3x+1$ e $h(x)=x^2$ vale $f(a+b)=f(a)+f(b)$ per ogni $a$ e $b$?
>>> soluzione
Soltanto per $f$: $3(a+b)=3a+3b$. Per $g$ si ottiene $3a+3b+1$ contro $3a+3b+2$; per $h$ manca il termine $2ab$.
:::
