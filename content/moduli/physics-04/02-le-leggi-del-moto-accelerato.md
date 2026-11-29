---
id: m02
titolo: Le leggi del moto accelerato
sottotitolo: La gabbia del pozzo della miniera, tre tratti di moto e le tre relazioni che legano tempo, velocità e posizione
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:miniera
concetti: legge oraria del moto accelerato; relazione fra velocità e spostamento; grafico velocità-tempo e area del trapezio; grafico posizione-tempo parabolico; moti a tratti; moto uniformemente accelerato; legge della velocità
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», paragrafi «Moto uniformemente accelerato», «Grafici del moto: pendenze e aree» e «Moti a tratti»; il pozzo della miniera è di fantasia
c-t1: 8/1.0
c-d1: 0.5*1.0*t1^2
c-du: 300-2*d1
c-tu: du/8
c-tt: 2*t1+tu
c-vm: 300/tt
c-ae: 8^2/(2*4)
c-ag: ae/g
---
## Un pozzo di trecento metri {#pozzo}

La miniera abitata più vicina a {{colonia}} scende sotto terra con un pozzo verticale profondo trecento metri. Una gabbia d'acciaio, appesa a funi, porta su e giù i minatori e il materiale. Ilse Varga ne ha progettato il programma di marcia, cioè la sequenza di accelerazioni e velocità che il motore della gabbia deve seguire a ogni viaggio. Il programma ha tre tratti. Nel primo la gabbia parte da ferma e accelera con 1,0 m/s² fino a raggiungere 8 m/s. Nel secondo viaggia a velocità costante. Nel terzo frena con un'accelerazione di 1,0 m/s² in modulo, fino a fermarsi esattamente al livello di arrivo.

Per scrivere il programma servono le leggi del moto uniformemente accelerato: quanto tempo dura ogni tratto, quanto spazio occupa, quale velocità raggiunge. Questo capitolo le ricava dal grafico velocità-tempo e le usa per progettare il viaggio.

## La legge oraria dall'area {#legge-oraria}

Nel moto uniformemente accelerato la velocità cresce linearmente, $v = v_0 + at$, e il grafico velocità-tempo è una retta. Lo spostamento fra l'istante zero e l'istante $t$ è l'area sotto la retta, cioè un trapezio con basi $v_0$ e $v_0 + at$ e altezza $t$. In alternativa, lo stesso trapezio si scompone in un rettangolo di base $t$ e altezza $v_0$, più un triangolo di base $t$ e altezza $at$. Sommando le due aree:

$$ x(t) = x_0 + v_0\,t + \tfrac12\,a\,t^2 . $$

È la legge oraria del moto uniformemente accelerato. Il primo termine è la posizione iniziale; il secondo è lo spostamento che l'oggetto farebbe se mantenesse la velocità iniziale; il terzo è il contributo dell'accelerazione, che cresce con il quadrato del tempo. Un modulo successivo ricava la stessa legge con ogni passaggio giustificato.

Per la gabbia, nel primo tratto, $x_0 = 0$, $v_0 = 0$ e $a = 1{,}0$ m/s². La gabbia raggiunge 8 m/s dopo $t_1 = 8/1{,}0 = {{t1|0}}$ s, e in quel tempo percorre $\tfrac12 \times 1{,}0 \times 8^2 = {{d1|0}}$ m. Il terzo tratto, una frenata simmetrica, dura altri {{t1|0}} secondi e occupa altri {{d1|0}} metri.

## Il grafico posizione-tempo è una parabola {#parabola}

La legge oraria contiene il quadrato del tempo, e il grafico posizione-tempo di un moto uniformemente accelerato è un arco di parabola. Nel primo tratto della gabbia la curva parte orizzontale, perché la velocità iniziale è nulla, e diventa sempre più ripida: la pendenza, cioè la velocità, cresce di 1,0 m/s ogni secondo. Nel secondo tratto il grafico diventa una retta, con pendenza costante 8 m/s. Nel terzo tratto la curva si piega nel verso opposto, e torna orizzontale nell'istante in cui la gabbia si ferma.

Il grafico mostra anche perché, nel moto accelerato da fermo, gli spostamenti crescono come i quadrati dei tempi. In un secondo la gabbia percorre mezzo metro, in due secondi due metri, in quattro secondi otto metri: raddoppiando il tempo, lo spostamento quadruplica. Le distanze percorse in secondi successivi, mezzo metro, un metro e mezzo, due metri e mezzo, tre metri e mezzo, stanno fra loro come i numeri dispari 1, 3, 5, 7. È la regola che Galileo scoprì con il piano inclinato, e che un modulo di questo pianeta racconta.

## Il programma di marcia {#programma}

Con i due tratti di accelerazione e frenata che occupano insieme {{d1|0}} + {{d1|0}} metri, il tratto a velocità costante deve coprire i rimanenti ${{du|0}}$ metri. A 8 m/s richiede ${{du|0}}/8 \approx {{tu|1}}$ s. Il viaggio intero dura quindi circa {{tt|1}} secondi, e la velocità media vale circa $300/{{tt|1}} \approx {{vm|1}}$ m/s, minore della velocità di marcia perché la gabbia passa sedici secondi ad accelerare e frenare.

Il grafico velocità-tempo del viaggio è un trapezio: sale in 8 secondi, resta piano per circa 29,5 secondi, scende in 8 secondi. La sua area, base media per altezza, deve valere 300 metri, ed è un buon controllo del programma. Ilse lo usa a ogni modifica: se cambia l'accelerazione o la velocità di marcia, ricalcola la durata del tratto centrale in modo che l'area resti esattamente uguale alla profondità del pozzo. Una gabbia che si fermasse un metro prima o un metro dopo il livello di arrivo sarebbe inutilizzabile.

## Una relazione senza il tempo {#senza-tempo}

Molti problemi pratici chiedono la velocità in funzione della distanza, senza interessarsi del tempo. Quale distanza serve per fermare la gabbia che scende a 8 m/s, con una frenata data? Per rispondere conviene eliminare il tempo dalle due leggi. Dalla legge della velocità, $t = (v - v_0)/a$; sostituendo nella legge oraria e semplificando si ottiene

$$ v^2 = v_0^2 + 2\,a\,(x - x_0) . $$

La relazione lega le velocità e lo spostamento, ed è la più usata nei calcoli di frenata. Applicata alla frenata normale della gabbia, da 8 m/s a fermo con $a = -1{,}0$ m/s², dà uno spostamento di $8^2/(2 \times 1{,}0) = 32$ m, in accordo con il calcolo precedente.

## Un freno un poco più debole {#sensibilita}

Il programma di marcia funziona se il motore e il freno fanno esattamente ciò che è previsto. Ilse si chiede che cosa succede se il freno di servizio, consumandosi, frena il cinque per cento meno del previsto, con 0,95 m/s² invece di 1,0. La relazione senza il tempo dà subito la risposta: per fermarsi da 8 m/s servono $8^2/(2 \times 0{,}95) \approx 33{,}7$ metri invece di 32. Se il computer comincia la frenata nel punto previsto, la gabbia si ferma un metro e settanta oltre il livello di arrivo, cioè sotto il pavimento della galleria.

L'errore relativo sulla posizione finale è piccolo, mezzo punto percentuale dei trecento metri del pozzo, ma l'errore assoluto è inaccettabile per chi deve uscire dalla gabbia. Per questo il programma non si affida al calcolo soltanto. Lungo le guide, venti metri prima di ogni livello, un sensore misura la posizione e la velocità della gabbia, e il computer corregge la frenata in tempo reale: se la gabbia arriva al sensore troppo veloce, frena più forte. È lo stesso principio della navigazione stimata delle carovane e dei radiofari delle piste: un calcolo che accumula errori, corretto da una misura indipendente prima che l'errore diventi un danno.

La stessa analisi mostra perché le tre leggi sono utili anche quando i numeri del progetto non sono esatti. Basta derivare la relazione senza il tempo per vedere che, a parità di velocità iniziale, un errore relativo sull'accelerazione produce un errore relativo uguale e di segno opposto sullo spazio di frenata: cinque per cento in meno di frenata, cinque per cento in più di spazio.

## Il freno di emergenza {#emergenza}

Il pozzo ha un freno di emergenza che agisce sulle guide della gabbia, e il regolamento della miniera chiede che fermi la gabbia lanciata a 8 m/s in non più di 4 metri. La relazione senza il tempo dà la decelerazione necessaria:

$$ |a| = \frac{v_0^2}{2\,d} = \frac{8^2}{2 \times 4}\ \mathrm{m/s^2} = {{ae|0}}\ \mathrm{m/s^2} . $$

È circa quanto la gravità del pianeta, {{g|2}} m/s². Una decelerazione così forte, diretta verso l'alto mentre la gabbia scende, comprime i minatori sul pavimento come se il loro peso quasi raddoppiasse per un secondo: è sopportabile per chi è seduto o accovacciato, pericolosa per chi sta in piedi senza appoggio. Il regolamento chiede per questo che i minatori, durante il viaggio, tengano le mani sulle maniglie laterali. Il problema mostra un compromesso tipico della sicurezza: uno spazio di arresto più breve richiede una decelerazione più forte, e oltre un certo limite la frenata diventa essa stessa un pericolo.

## Che cosa succede se la fune si spezza {#fune}

Il caso peggiore, che il freno di emergenza deve evitare, è la rottura delle funi con la gabbia ferma in cima al pozzo. Senza freno la gabbia cadrebbe liberamente, con accelerazione {{g|2}} m/s² se si trascura l'attrito delle guide e dell'aria. In caduta libera da ferma, la relazione senza il tempo dà la velocità dopo una caduta di $h$ metri, $v = \sqrt{2gh}$, e la legge oraria dà il tempo, $t = \sqrt{2h/g}$. Su 300 metri la gabbia arriverebbe al fondo in meno di nove secondi, a più di 69 m/s.

La legge e il buon senso dicono la stessa cosa: un freno di emergenza deve intervenire subito, nei primi metri, quando la velocità è ancora bassa. Il freno del pozzo si attiva automaticamente se la velocità della gabbia supera di un quinto quella prevista dal programma. Un altro sistema, più semplice, si sgancia in caso di caduta: una trave a molla che, liberata dalla tensione delle funi, si incastra nelle guide.

## Le tre leggi insieme {#insieme}

Il moto uniformemente accelerato si descrive con tre relazioni, di cui soltanto due indipendenti:

$$ v = v_0 + at, \qquad x = x_0 + v_0 t + \tfrac12 a t^2, \qquad v^2 = v_0^2 + 2a(x - x_0) . $$

Ogni problema dà alcune delle cinque grandezze $x - x_0$, $v_0$, $v$, $a$ e $t$, e chiede le altre. Conviene scegliere la relazione priva della grandezza che il problema ignora: la terza quando il tempo è superfluo, la prima quando lo è lo spostamento. Ogni relazione vale per un singolo tratto ad accelerazione costante; un moto fatto di tratti diversi, come il viaggio della gabbia, si risolve tratto per tratto, usando come condizioni iniziali di ogni tratto la posizione e la velocità finali del precedente. Il paragrafo [Moti a tratti](unit:physics-04#s-1-16) del libro mostra altri esempi.

## Domande di controllo {#controllo}

::: esercizio Una gabbia più rapida [medio]
Se la gabbia accelerasse e frenasse con 1,5 m/s² senza un tratto a velocità costante, partendo da ferma e arrivando ferma in fondo al pozzo di 300 m, quale velocità massima raggiungerebbe e quanto durerebbe il viaggio?
>>> soluzione
Ogni tratto copre 150 m. Con $v^2 = 2 \times 1{,}5 \times 150$ si ottiene $v \approx 21{,}2$ m/s, raggiunta dopo $21{,}2/1{,}5 \approx 14{,}1$ s. Il viaggio dura il doppio, circa 28,3 s.
:::

::: esercizio La legge oraria [base]
Un oggetto parte da $x_0 = 5$ m con $v_0 = 2$ m/s e accelera con $a = 3$ m/s². Dove si trova e quanto veloce va dopo 4 s?
>>> soluzione
$x = 5 + 2 \times 4 + \tfrac12 \times 3 \times 16 = 37$ m; $v = 2 + 3 \times 4 = 14$ m/s.
:::
