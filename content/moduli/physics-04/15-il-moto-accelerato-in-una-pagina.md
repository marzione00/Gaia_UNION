---
id: m15
titolo: Il moto accelerato in una pagina
sottotitolo: Sintesi delle definizioni, delle leggi, dei grafici e delle cautele del pianeta, da tenere a portata di mano prima di ogni calcolo
tipo: sintesi
livello: base
minuti: 20
luogo: minore:cippo
concetti: accelerazione media; moto uniformemente accelerato; legge della velocità; legge oraria del moto accelerato; relazione fra velocità e spostamento; grafico velocità-tempo e area del trapezio; caduta libera e accelerazione di gravità; tempo di reazione e distanza di arresto; resistenza dell'aria e velocità limite
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», sezioni «Esempi svolti» e «Glossario»
---
## Il cippo del sentiero {#cippo}

All'incrocio fra il sentiero delle terrazze e la pista della costa, un cippo di pietre segna il punto in cui chi scende dal {{villaggio}}, a piedi o con i carretti, incontra la strada dei rover. Qualcuno vi ha inciso una sola frase, nella lingua del villaggio e in italiano: chi va piano si ferma in tempo. Questo modulo raccoglie in poche pagine le idee del pianeta, nell'ordine in cui servono.

## Le definizioni {#definizioni}

L'accelerazione media in un intervallo è la variazione di velocità divisa per la durata, $a_m = \Delta v/\Delta t$, e si misura in m/s². L'accelerazione istantanea è il suo limite per intervalli che tendono a zero, la derivata della velocità rispetto al tempo, e nel grafico velocità-tempo è la pendenza della tangente. Il segno dell'accelerazione dipende dal verso positivo scelto. Se velocità e accelerazione hanno lo stesso segno, la velocità cresce in modulo; se hanno segni opposti, diminuisce. Velocità e accelerazione sono indipendenti: un oggetto può essere fermo e accelerare, come un sasso nel punto più alto del lancio, o andare veloce senza accelerare.

## Le tre leggi {#leggi}

Se l'accelerazione è costante, valgono tre relazioni, di cui due indipendenti:

$$ v = v_0 + at, \qquad x = x_0 + v_0 t + \tfrac12 a t^2, \qquad v^2 = v_0^2 + 2a(x - x_0) . $$

La velocità media su un intervallo è la media aritmetica delle velocità agli estremi, e soltanto in questo moto. Partendo da fermi, gli spazi crescono come i quadrati dei tempi, e gli spazi percorsi in intervalli uguali successivi stanno come i numeri dispari. In generale, gli spazi percorsi in intervalli uguali successivi crescono in progressione aritmetica, con ragione $a\tau^2$.

## I grafici {#grafici}

| Grafico | Moto uniformemente accelerato | Che cosa si legge |
|---|---|---|
| Accelerazione-tempo | retta orizzontale | l'area è la variazione di velocità |
| Velocità-tempo | retta inclinata | la pendenza è l'accelerazione, l'area lo spostamento |
| Posizione-tempo | arco di parabola | la pendenza della tangente è la velocità |

Un moto fatto di tratti diversi si studia tratto per tratto: il grafico velocità-tempo diventa una spezzata, e lo spostamento totale è la somma delle aree dei trapezi.

## La caduta e il lancio {#caduta}

Vicino alla superficie di un pianeta, e finché l'aria è trascurabile, un oggetto lasciato libero accelera verso il basso con l'accelerazione di gravità del luogo, {{g|2}} m/s² su {{pianeta}}, qualunque sia la sua massa. Lasciato cadere da fermo da un'altezza $h$, arriva al suolo dopo $\sqrt{2h/g}$ con velocità $\sqrt{2gh}$. Lanciato verso l'alto con velocità $v_0$, sale per un tempo $v_0/g$ fino all'altezza $v_0^2/(2g)$, e impiega lo stesso tempo a tornare al punto di partenza, dove arriva con la velocità iniziale cambiata di segno.

## La frenata {#frenata}

La distanza di arresto è la somma di due distanze: quella di reazione, percorsa a velocità costante durante il tempo di reazione, e quella di frenata, percorsa con decelerazione costante:

$$ d = v_0\,t_r + \frac{v_0^2}{2a} . $$

La prima cresce con la velocità, la seconda con il suo quadrato. Raddoppiare la velocità quadruplica la distanza di frenata. La decelerazione massima dipende dall'aderenza e dalla gravità, ed è più piccola su un pianeta con gravità minore.

## Quando le leggi cedono {#cedono}

Le tre leggi valgono soltanto se l'accelerazione è costante. Non lo è per un oggetto frenato dall'aria, che si avvicina a una velocità limite; per un oggetto che sale o scende di centinaia di chilometri, perché la gravità diminuisce con la distanza dal centro del pianeta; per un veicolo con un motore la cui spinta cambia; per velocità vicine a quella della luce. In questi casi si spezza il moto in tratti, si cerca un modello migliore o si calcola passo dopo passo, con il metodo di Euler o con metodi più accurati, controllando il risultato con passi più piccoli.

## Un problema letto per intero {#esempio}

Un esempio mostra come le idee si combinano. Un carrello del molo parte da fermo, accelera con 1,2 m/s² per 5 s, viaggia a velocità costante per 20 s e frena con 1,5 m/s² fino a fermarsi. Quanto è lungo il percorso? La lettura comincia dal verso positivo, lungo il molo verso i magazzini, e dalla divisione in tre tratti.

Nel primo tratto sono note velocità iniziale, accelerazione e tempo: la legge della velocità dà la velocità finale, 6,0 m/s, e la legge oraria lo spazio, 15 m. Nel secondo tratto il moto è uniforme: 6,0 m/s per 20 s fanno 120 m. Nel terzo tratto sono note la velocità iniziale, 6,0 m/s, la velocità finale, zero, e l'accelerazione, $-1{,}5$ m/s²; il tempo non serve, e la relazione senza il tempo dà lo spazio, $6{,}0^2/(2 \times 1{,}5) = 12$ m. Il percorso è lungo 147 m.

Il controllo finale usa il grafico velocità-tempo: un trapezio con le basi di 25 e di 29 secondi e l'altezza di 6,0 m/s, perché la frenata dura 4 secondi. La sua area vale $(25 + 29)/2 \times 6{,}0 = 162$ m. I conti divergono, e la differenza segnala un errore: la base minore del trapezio è il tratto a velocità costante, 20 secondi, e la base maggiore è l'intera durata, 29 secondi. L'area corretta vale $(20 + 29)/2 \times 6{,}0 = 147$ m, come il calcolo per tratti. Anche un controllo sbagliato, se viene corretto, insegna dove stanno le grandezze nel grafico.

## Gli errori da evitare {#errori}

Pensare che in cima al lancio l'accelerazione sia nulla. Trattare la distanza di frenata come proporzionale alla velocità. Usare la media aritmetica delle velocità quando l'accelerazione cambia. Dimenticare il tempo di reazione. Applicare le regole di guida terrestri su un pianeta con gravità diversa. Confondere il segno dell'accelerazione con il fatto che un oggetto stia frenando. Credere che un accelerometro fermo debba segnare zero. Ognuno di questi errori compare in almeno un modulo del pianeta, insieme al modo di evitarlo.

## Domande di controllo {#controllo}

::: esercizio Quale legge [base]
Per ciascuna domanda indica quale delle tre leggi conviene usare: quanto tempo serve a una gabbia per raggiungere 8 m/s con 1,0 m/s²; quanto spazio serve per fermarsi da 15 m/s con 4 m/s²; dove si trova un sasso 2 s dopo essere stato lanciato verso l'alto a 10 m/s.
>>> soluzione
La prima legge, $v = v_0 + at$, perché lo spazio non serve. La terza, $v^2 = v_0^2 + 2a\Delta x$, perché il tempo non serve. La seconda, la legge oraria, perché si chiede la posizione a un istante dato.
:::

::: esercizio Una caduta e un lancio [base]
Un sasso cade da fermo da 20 m su {{pianeta}}. Un altro viene lanciato verso l'alto dal suolo con la velocità con cui il primo arriva a terra. Fino a che altezza sale il secondo?
>>> soluzione
Il primo arriva a terra con $v = \sqrt{2 \times {{g|2}} \times 20} \approx 17{,}9$ m/s. Il secondo, lanciato con questa velocità, sale fino a $v^2/(2g) = 20$ m: il lancio è la caduta vista all'indietro.
:::

::: esercizio Trova l'errore [medio]
Uno studente scrive: «Un rover che frena da 20 m/s a zero in 5 s percorre $20 \times 5 = 100$ m». Dov'è l'errore, e qual è lo spazio giusto?
>>> soluzione
Lo studente ha usato la velocità iniziale come se fosse costante. Con decelerazione costante la velocità media è la media fra 20 e 0, cioè 10 m/s, e lo spazio vale $10 \times 5 = 50$ m.
:::
