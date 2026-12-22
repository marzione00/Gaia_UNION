---
id: m13
titolo: Calare la lente del faro
sottotitolo: Un programma di discesa con accelerazione limitata per recuperare una lente di vetro da 180 chilogrammi, e la zona di sicurezza decisa con la caduta libera
tipo: caso
livello: applica
minuti: 35
luogo: sito:faro
concetti: moti a tratti; legge oraria del moto accelerato; relazione fra velocità e spostamento; caduta libera e accelerazione di gravità; grafico velocità-tempo e area del trapezio; tempo di reazione e distanza di arresto
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafi «Moti a tratti» e «Moto verticale e caduta libera»; il recupero della lente è di fantasia
c-ta: 0.8/0.5
c-da: 0.5*0.5*ta^2
c-dc: 25-2*da
c-tc: dc/0.8
c-tt: 2*ta+tc
c-tf: sqrt(2*25/g)
c-vf: g*tf
---
## La lente {#lente}

Il faro in rovina sulla punta settentrionale dell'atollo ha perso il tetto della lanterna in una tempesta, ma la sua lente è intatta: un grande cilindro di prismi di vetro, montati in un telaio di ottone, con una massa di circa 180 chilogrammi. La colonia vuole recuperarla per installarla nel nuovo faro del porto. La lente sta a 25 metri d'altezza, in cima a una torre di pietra con una scala a chiocciola troppo stretta per farla passare. L'unica via è calarla dall'esterno, con un argano fissato alla sommità della torre.

Ilse Varga prepara il programma di discesa, e il consiglio tecnico lo esamina come un caso di studio. Le domande sono due: come far scendere la lente senza danneggiarla, e quale zona attorno alla torre deve restare libera durante l'operazione.

## I vincoli {#vincoli}

La lente è fragile. I prismi di vetro sono incollati al telaio con un mastice antico, e uno strattone potrebbe staccarli. Il fornitore dell'argano consiglia di non superare, per un carico di questo tipo, un'accelerazione di 0,5 m/s² in modulo, né in partenza né in frenata, e una velocità di 0,8 m/s, per evitare che il carico oscilli nel vento e urti la torre. La lente deve partire da ferma e arrivare a terra ferma.

## Il programma {#programma}

Il programma più rapido che rispetta i vincoli ha tre tratti, come quello della gabbia della miniera. Nel primo tratto la lente accelera verso il basso con 0,5 m/s² fino a raggiungere 0,8 m/s: impiega ${{ta|1}}$ secondi e scende di $\tfrac12 \times 0{,}5 \times {{ta|1}}^2 \approx {{da|2}}$ metri. Il terzo tratto, la frenata, è simmetrico, e occupa altri {{da|2}} metri. Il tratto centrale, a velocità costante, deve coprire i rimanenti {{dc|2}} metri, e dura circa {{tc|1}} secondi. La discesa intera dura circa {{tt|1}} secondi.

Il grafico velocità-tempo è un trapezio molto basso e molto largo: le rampe di accelerazione e frenata durano pochi secondi, e quasi tutta la discesa avviene a velocità costante. L'area del trapezio deve valere 25 metri, ed è il controllo che Ilse fa prima di caricare il programma nell'argano.

## Un programma più dolce {#dolce}

Un tecnico osserva che il programma a tre tratti ha un difetto: nell'istante in cui comincia la prima rampa, l'accelerazione passa di colpo da zero a 0,5 m/s², e allo stesso modo alla fine. Un cambiamento brusco dell'accelerazione si trasmette al carico come un colpo, e le funi lunghe ne amplificano gli effetti con piccole oscillazioni. Gli ingegneri degli ascensori e dei robot industriali conoscono il problema, e usano programmi in cui l'accelerazione cresce e cala gradualmente, con rampe di accelerazione. La rapidità con cui cambia l'accelerazione si chiama, in inglese tecnico, jerk, e viene limitata come l'accelerazione stessa.

Ilse modifica il programma: l'accelerazione cresce da zero a 0,5 m/s² in un secondo, resta costante, e cala a zero in un secondo prima di raggiungere la velocità di marcia; la frenata segue lo stesso schema. Il grafico velocità-tempo perde gli spigoli, e la discesa dura un secondo in più. Il calcolo di ogni tratto richiede ancora le leggi del moto, applicate a un'accelerazione che cambia linearmente, oppure il metodo passo per passo.

## La fune durante le rampe {#fune}

Il programma di discesa ha anche un effetto sulla fune, che il consiglio tecnico vuole conoscere. Quando la lente è ferma o scende a velocità costante, la fune la sostiene con una forza uguale al suo peso, circa $180 \times {{g|2}}$ newton, cioè poco più di 1440 newton. Durante la rampa di partenza, mentre la lente accelera verso il basso, la fune la sostiene un poco meno: la differenza fra il peso e la tensione è proprio ciò che fa accelerare la lente. Durante la frenata, mentre la lente rallenta scendendo, la fune deve tirarla più del suo peso.

Lo studio delle forze, in un'altra unità, mostra che la tensione nella frenata vale la massa per la somma dell'accelerazione di gravità e della decelerazione: circa $180 \times ({{g|2}} + 0{,}5)$ newton, cioè circa 1530 newton, il sei per cento più del peso. Con un'accelerazione limitata a 0,5 m/s² l'aumento è piccolo, e la fune scelta, con un carico di rottura di diecimila newton, ha un ampio margine. Un arresto brusco, invece, con una decelerazione di molti metri al secondo quadrato, moltiplicherebbe la tensione: anche per questo il fornitore dell'argano limita l'accelerazione.

## La zona di sicurezza {#sicurezza}

La seconda domanda riguarda il caso peggiore: la fune che si spezza o l'argano che cede con la lente in cima. In quel caso la lente cadrebbe liberamente da 25 metri. Su {{pianeta}}, trascurando l'aria, la caduta durerebbe $\sqrt{2 \times 25/{{g|2}}} \approx {{tf|2}}$ secondi, e la lente toccherebbe il suolo a circa {{vf|0}} m/s.

Due secondi e mezzo sono troppo pochi per mettersi in salvo. Una persona ai piedi della torre impiega circa un secondo per reagire a un grido, e nei restanti secondo e mezzo percorre di corsa tre o quattro metri. Per questo la soluzione accettata dal consiglio tecnico rinuncia a contare sulla fuga: durante la discesa nessuno può stare a meno di quindici metri dalla base della torre, e i due operatori dell'argano lavorano in cima, sotto il telaio di sostegno. La distanza di quindici metri tiene conto anche dei frammenti di vetro e di ottone che rimbalzerebbero dopo l'urto, e del fatto che la lente, appesa a una fune lunga, potrebbe oscillare nel vento prima di cadere.

## Il giorno del recupero {#recupero}

Il recupero avviene in una mattina con poco vento. La lente scende in poco meno di trentaquattro secondi, ruota appena su se stessa a metà discesa, e si posa sul carrello preparato alla base della torre con un contatto quasi impercettibile. Un accelerometro fissato al telaio registra tutta la discesa: le due rampe, più dolci di quanto avrebbe permesso il programma a tre tratti, e un picco massimo di 0,52 m/s², di poco oltre il limite, durante una raffica. Il registro della sicurezza annota il valore e lo giudica accettabile.

## Domande di controllo {#controllo}

::: esercizio Una fune più lenta [base]
Se la velocità massima fosse limitata a 0,5 m/s, con la stessa accelerazione di 0,5 m/s², quanto durerebbe la discesa di 25 m?
>>> soluzione
Ogni rampa dura 1 s e occupa 0,25 m. Il tratto centrale copre 24,5 m in 49 s. La discesa dura circa 51 s.
:::

::: esercizio La caduta sulla Terra [medio]
Quanto durerebbe la caduta libera della lente da 25 m sulla Terra, e con quale velocità toccherebbe il suolo? Il margine di tempo per allontanarsi sarebbe maggiore o minore?
>>> soluzione
$t = \sqrt{2 \times 25/9{,}81} \approx 2{,}26$ s e $v \approx 22{,}1$ m/s. Il margine sarebbe minore, di circa un quarto di secondo, e l'urto più violento.
:::

::: esercizio La tensione nella frenata [medio]
Se la frenata della lente avvenisse con 2,0 m/s² invece di 0,5 m/s², di quanto supererebbe il peso la tensione della fune, su {{pianeta}}?
>>> soluzione
La tensione varrebbe circa $180 \times ({{g|2}} + 2{,}0) \approx 1804$ N, contro un peso di circa 1444 N: il 25 per cento in più.
:::
