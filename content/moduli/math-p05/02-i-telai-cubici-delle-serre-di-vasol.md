---
id: m02
titolo: I telai cubici delle serre di Vasol
sottotitolo: Capitolo applicativo sulle simmetrie delle radici, a partire dai telai delle serre a membrana e dalla griglia dei loro ugelli; le relazioni di Viète fra coefficienti e radici, gli automorfismi di un campo, il polinomio minimo e i coniugati algebrici, il gruppo di Galois e il limite delle formule per radicali, poi gli interi gaussiani con le loro quattro unità e la divisione con resto scelta per vicinanza
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: relazioni di Viète; automorfismi di un campo; polinomio minimo e coniugati algebrici; gruppo di Galois e risolubilità per radicali; interi gaussiani e unità; divisione euclidea e algoritmo di Euclide
fonti: Matematica di base, dispensa del corso, argomento avanzato P05 «Radici, campi e nuovi sistemi numerici», paragrafi «I coefficienti ricordano le radici senza ordinarle», «La formula quadratica separa una coppia simmetrica», «Un campo che ammette una riflessione algebrica», «Quattro radici e soltanto quattro simmetrie», «Una sola radice che contiene due radicali», «Il gruppo di Galois e i limiti delle formule», «Norma, divisibilità e quattro unità» e «Una divisione con resto scelta per vicinanza», e problema AV-P05.02; il robot d'irrigazione delle serre è di fantasia
---
## Tre lunghezze in un telaio {#telaio}

Le serre di Vasol, dove cinque coltivatori producono il cibo della colonia {{colonia}}, sono costruite con telai cubici di un metro di spigolo, chiusi da membrane trasparenti. La stella dà a questa distanza meno della metà della luce che la Terra riceve dal Sole, e file di lampade rosse e blu completano l'illuminazione. Loredana Zanchetta, una delle coltivatrici, mostra alla classe di Ermelinda Saporiti i cavi che irrigidiscono ogni telaio: uno corre lungo la diagonale di una faccia e misura $\sqrt2$ metri, un altro attraversa il cubo da un vertice a quello opposto e misura $\sqrt3$ metri.

Kesiro nota che le due lunghezze sono radici di equazioni molto simili, $x^2=2$ e $x^2=3$, e chiede se un sistema numerico che contenga entrambe si comporti come $\mathbb Q(\sqrt2)$, studiato nella sala comune. Ermelinda risponde che per capirlo conviene guardare le radici di un'equazione tutte insieme, e chiedersi che cosa ricordano di loro i coefficienti.

## I coefficienti e le radici {#viete}

Se un polinomio monico di grado tre ha radici $r_1$, $r_2$, $r_3$, si scrive come prodotto di tre fattori, e sviluppandolo si trova
$$(x-r_1)(x-r_2)(x-r_3)=x^3-(r_1+r_2+r_3)\,x^2+(r_1r_2+r_1r_3+r_2r_3)\,x-r_1r_2r_3.$$
Per ottenere il coefficiente di $x^2$ si sceglie $-r_j$ da un fattore e $x$ dagli altri due; per il coefficiente di $x$ si scelgono le radici da due fattori, e i due segni negativi si compensano. Sono le relazioni di Viète, che valgono in ogni grado. Ogni coefficiente è un'espressione simmetrica: riordinando i nomi delle radici il suo valore resta lo stesso.

Loredana propone un controllo. Le radici 1, 2 e 3 hanno somma 6, somma dei prodotti a coppie 11 e prodotto 6, e quindi sono le radici di $x^3-6x^2+11x-6$. La somma dei loro quadrati si ottiene dai coefficienti senza risolvere l'equazione: $(1+2+3)^2-2\,(2+3+6)=36-22=14$, e infatti $1+4+9=14$. La stessa formula funzionerebbe anche se le radici fossero difficili da scrivere. I coefficienti conservano tutto ciò che è comune alle radici e dimenticano l'ordine: le sei permutazioni delle tre radici danno lo stesso polinomio.

Per il secondo grado la dimenticanza si recupera con una sola radice quadrata. Se $x^2-sx+p$ ha radici $r_1$ e $r_2$, si ha $r_1+r_2=s$ e $r_1r_2=p$, e anche il quadrato della differenza, $(r_1-r_2)^2=s^2-4p$, è simmetrico, perché lo scambio cambia il segno della differenza e lascia invariato il suo quadrato. Chiamando $\Delta=s^2-4p$ il discriminante, si ottiene la formula
$$r_{1,2}=\frac{s\pm\sqrt\Delta}{2}.$$
La scelta del segno distingue le due radici; i coefficienti conoscevano soltanto la coppia.

## Simmetrie che rispettano le operazioni {#automorfismi}

Il polinomio $x^2-2$ ha radici $\sqrt2$ e $-\sqrt2$. La coniugazione $\sigma(a+b\sqrt2)=a-b\sqrt2$ scambia le due radici, lascia fissi i razionali e rispetta somme e prodotti, come si verifica sviluppando. Applicata due volte restituisce il numero iniziale. Una corrispondenza biunivoca di un campo in sé che rispetta le operazioni si chiama automorfismo. Per $\mathbb Q(\sqrt2)$ ce ne sono esattamente due, l'identità e la coniugazione, perché l'immagine di $\sqrt2$ deve avere quadrato 2, e può essere soltanto $\sqrt2$ oppure $-\sqrt2$.

Il campo dei cavi del telaio si scrive $K=\mathbb Q(\sqrt2,\sqrt3)$, e i suoi elementi hanno la forma
$$a+b\sqrt2+c\sqrt3+d\sqrt6,\qquad a,b,c,d\in\mathbb Q.$$
La scrittura è unica. Il punto delicato è che $\sqrt3$ sta fuori da $\mathbb Q(\sqrt2)$: se valesse $\sqrt3=a+b\sqrt2$, elevando al quadrato si avrebbe $3=a^2+2b^2+2ab\sqrt2$, quindi $ab=0$, e resterebbe $a^2=3$ oppure $b^2=3/2$, entrambi impossibili con numeri razionali. Il secondo ampliamento raddoppia la dimensione, da due a quattro, come prevede la legge della torre.

Un automorfismo di $K$ che fissa i razionali manda $\sqrt2$ in una radice di $x^2-2$ e $\sqrt3$ in una radice di $x^2-3$. Può scegliere i due segni in modo indipendente, e si ottengono quattro trasformazioni; il segno dell'immagine di $\sqrt6=\sqrt2\,\sqrt3$ è già fissato dal prodotto. Kesiro conta le permutazioni delle quattro radici $\pm\sqrt2$, $\pm\sqrt3$: sono $4!=24$. Ermelinda gli chiede di provare lo scambio di $\sqrt2$ con $\sqrt3$. La sua immagine dovrebbe trasformare l'uguaglianza $(\sqrt2)^2=2$ in $(\sqrt3)^2=2$, falsa. Delle ventiquattro permutazioni, soltanto quattro rispettano tutte le relazioni a coefficienti razionali. Le quattro trasformazioni formano un gruppo, e ognuna, composta con sé stessa, dà l'identità.

## Una sola radice per due radicali {#coniugati}

Loredana osserva che la somma dei due cavi, $\alpha=\sqrt2+\sqrt3$, sembra mescolare le due radici in modo irreversibile. Ermelinda mostra che non si perde nulla. Poiché $(\sqrt3+\sqrt2)(\sqrt3-\sqrt2)=1$, si ha $1/\alpha=\sqrt3-\sqrt2$, e quindi
$$\sqrt3=\frac{\alpha+\alpha^{-1}}{2},\qquad \sqrt2=\frac{\alpha-\alpha^{-1}}{2}.$$
Il campo generato da $\alpha$ contiene entrambe le radici e coincide con $K$.

Per trovare un'equazione razionale di $\alpha$ si eleva al quadrato, $\alpha^2=5+2\sqrt6$, si isola il radicale e si eleva ancora: $(\alpha^2-5)^2=24$, cioè
$$\alpha^4-10\alpha^2+1=0.$$
I quattro automorfismi mandano $\alpha$ in $\sqrt2+\sqrt3$, $-\sqrt2+\sqrt3$, $\sqrt2-\sqrt3$ e $-\sqrt2-\sqrt3$, tutti distinti e tutti radici dello stesso polinomio. Nessun polinomio razionale di grado minore può annullare $\alpha$, perché allora $\mathbb Q(\alpha)$ si descriverebbe con meno di quattro potenze indipendenti, mentre ha dimensione quattro. Il polinomio trovato è quindi il polinomio minimo di $\alpha$, e le sue quattro radici sono i coniugati algebrici di $\alpha$. Il nome estende la coniugazione quadratica: qui un numero ha tre compagni, e contando anche lui i coniugati sono quattro, quanti il grado del campo.

## Il gruppo e le formule {#galois}

Ermelinda raccoglie gli esempi in una definizione. Il campo di spezzamento di un polinomio a coefficienti razionali è il più piccolo campo che contiene i razionali e tutte le radici complesse del polinomio. Il gruppo di Galois è l'insieme degli automorfismi di quel campo che fissano i razionali, con la composizione come operazione. Ogni automorfismo permuta le radici: applicandolo all'uguaglianza $P(r)=0$, i coefficienti restano gli stessi, e si ottiene $P(\sigma(r))=0$.

Nel secondo grado il gruppo ha due elementi, e una radice quadrata separa la coppia. Per $(x^2-2)(x^2-3)$ il gruppo ha quattro elementi, e due radici quadrate indipendenti bastano. La teoria di Galois rende precisa la relazione fra un gruppo e la possibilità di risolvere l'equazione estraendo radici. Si chiama risolubile un gruppo che si scompone in una catena finita di sottogruppi, ciascuno normale nel precedente, con quozienti commutativi. Si dimostra, con strumenti che vanno oltre questi esempi, che un polinomio si risolve per radicali esattamente quando il suo gruppo di Galois è risolubile. Il teorema di Abel e Ruffini ne è una conseguenza: non esiste una formula che, con un numero finito di operazioni aritmetiche e di estrazioni di radici, dia le soluzioni di ogni equazione di quinto grado a partire dai coefficienti.

Kesiro chiede se allora le equazioni di quinto grado siano irrisolvibili. Ermelinda distingue tre affermazioni. Alcune quintiche si risolvono per radicali: per $x^5-2=0$ la radice reale è $\sqrt[5]2$, e le altre si ottengono moltiplicandola per le radici quinte dell'unità. Molte altre hanno gruppi che impediscono una formula del genere. E per tutte i metodi numerici trovano le radici con la precisione richiesta. Il teorema vieta un tipo di formula, e lascia intatti il calcolo approssimato e i casi particolari.

## Un reticolo di ugelli {#gaussiani}

Sul pavimento delle serre gli ugelli d'irrigazione sono disposti su una griglia quadrata di passo un metro. Loredana descrive la posizione di ogni ugello rispetto a quello centrale con un numero complesso $a+bi$ a coordinate intere. Questi numeri formano l'insieme $\mathbb Z[i]$ degli interi gaussiani, chiuso per somma e prodotto. La norma $N(a+bi)=a^2+b^2$, il quadrato della distanza dall'ugello centrale, è moltiplicativa: $N(zw)=N(z)N(w)$. A differenza della norma di $\mathbb Q(\sqrt2)$, si annulla soltanto in zero e non è mai negativa.

Un intero gaussiano ha inverso nel reticolo soltanto se la sua norma vale 1, e le unità sono quindi $1$, $-1$, $i$ e $-i$. Moltiplicare per $i$ ruota tutta la griglia di un quarto di giro attorno all'ugello centrale. Due elementi che differiscono per un'unità si dicono associati. Anche la parola «primo» cambia significato nel reticolo: $5=(2+i)(2-i)$ e $2=(1+i)(1-i)$, con fattori che non sono unità. E la divisibilità delle norme è insufficiente: $2+i$ e $2-i$ hanno entrambi norma 5, eppure
$$\frac{2+i}{2-i}=\frac{3+4i}{5}$$
ha coordinate frazionarie.

Il robot che pulisce gli ugelli si muove con passi lunghi pari a un vettore $\beta$ o alla sua rotazione $i\beta$, e completa il tragitto con passi corti. Per arrivare all'ugello $\alpha$ sceglie la combinazione $q\beta$ più vicina, con $q$ intero gaussiano, e copre il resto $r=\alpha-q\beta$ con i passi corti. Per scegliere $q$ calcola il quoziente complesso $w=\alpha/\beta$ e arrotonda separatamente le due coordinate all'intero più vicino. Ciascun errore di arrotondamento vale al più $1/2$, quindi $|w-q|^2\le1/4+1/4=1/2$, e
$$N(r)=N(\beta)\,|w-q|^2\le\tfrac12\,N(\beta)<N(\beta).$$
Con $\alpha=7+5i$ e $\beta=3+i$ il quoziente è $w=2{,}6+0{,}8i$, l'arrotondamento dà $q=3+i$ e il resto è $-1-i$, di norma 2, mentre il divisore ha norma 10. Il reticolo ha quindi una divisione con resto, e con essa l'algoritmo di Euclide: si divide il divisore per il resto, poi il resto per il nuovo resto, e le norme scendono fra interi non negativi finché il resto si annulla. Qui $3+i=(-2+i)(-1-i)$, e l'ultimo resto non nullo, $-1-i$, è un massimo comun divisore di $7+5i$ e $3+i$, determinato a meno di un'unità. Come per gli interi, risalendo le divisioni si scrive il massimo comun divisore come combinazione dei due numeri di partenza. Scegliendo l'associato $1+i$, la prima divisione dà $1+i=-(7+5i)+(3+i)(3+i)$, dove il primo fattore $3+i$ è il coefficiente della combinazione e il secondo è il divisore: coincidono per caso, e hanno ruoli diversi. Loredana programma il robot con questa regola, e osserva che la norma del tratto lasciato ai passi corti resta sempre entro la metà della norma di un passo lungo.

## Domande di controllo {#controllo}

::: esercizio Una somma di quadrati dai coefficienti [base]
Leggi dai coefficienti di $x^3-7x^2+14x-8$ la somma delle radici e la somma dei loro prodotti a coppie. Calcola la somma dei quadrati delle radici senza trovarle, e confrontala con il valore diretto, sapendo che le radici sono 1, 2 e 4.
>>> soluzione
La somma è 7 e la somma dei prodotti a coppie è 14, quindi la somma dei quadrati vale $7^2-2\cdot14=21$. Infatti $1+4+16=21$.
:::

::: esercizio Un automorfismo e i suoi punti fissi [medio]
In $\mathbb Q(\sqrt2,\sqrt3)$ considera l'automorfismo che cambia segno a $\sqrt2$ e lascia $\sqrt3$. Dove manda $a+b\sqrt2+c\sqrt3+d\sqrt6$? Quali elementi restano fissi?
>>> soluzione
Manda l'elemento in $a-b\sqrt2+c\sqrt3-d\sqrt6$, perché $\sqrt6=\sqrt2\sqrt3$ cambia segno. Per l'unicità della scrittura restano fissi gli elementi con $b=d=0$, cioè il campo $\mathbb Q(\sqrt3)$.
:::

::: esercizio Il polinomio minimo di una differenza [medio]
Trova un polinomio razionale di quarto grado che ha come radice $\beta=\sqrt3-\sqrt2$.
>>> soluzione
$\beta^2=5-2\sqrt6$, quindi $(\beta^2-5)^2=24$, cioè $\beta^4-10\beta^2+1=0$. È lo stesso polinomio di $\sqrt2+\sqrt3$: le due somme sono coniugate.
:::

::: esercizio Un resto nel reticolo [medio]
Dividi $8+i$ per $2+3i$ arrotondando il quoziente complesso, e verifica che la norma del resto sia minore di quella del divisore.
>>> soluzione
$(8+i)/(2+3i)=(8+i)(2-3i)/13=(19-22i)/13\approx1{,}46-1{,}69i$, che si arrotonda a $q=1-2i$. Si ha $(2+3i)(1-2i)=8-i$, e il resto è $8+i-(8-i)=2i$, di norma 4, minore di 13.
:::
