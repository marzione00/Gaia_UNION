---
id: m18
titolo: Problemi di moto accelerato su {{pianeta}}
sottotitolo: Sedici problemi su tre livelli, dall'accelerazione di un carrello alla caduta libera, alle frenate e al calcolo passo per passo
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: accelerazione media; legge della velocità; legge oraria del moto accelerato; relazione fra velocità e spostamento; grafico velocità-tempo e area del trapezio; caduta libera e accelerazione di gravità; lancio verso l'alto; tempo di reazione e distanza di arresto; moti a tratti; piano inclinato e regola dei numeri dispari; integrazione passo per passo; accelerometri e misura dell'accelerazione
fonti: Libro della galassia, capitolo «Moto uniformemente accelerato», sezione «Esercizi»; problemi originali scritti per questo pianeta
c-t1: sqrt(2*45/g)
c-v1: g*t1
c-h2: 15^2/(2*g)
c-t2: 2*15/g
c-ga: 2*1.2/0.495^2
---
## Prima di risolvere {#uso}

Per ogni problema conviene scrivere subito tre cose: il verso positivo, le grandezze note fra le cinque del moto uniformemente accelerato, cioè spostamento, velocità iniziale, velocità finale, accelerazione e tempo, e la grandezza richiesta. La relazione da usare è quella che non contiene la grandezza che il problema ignora. Quando il moto ha più tratti, si risolve un tratto alla volta. L'accelerazione di gravità del pianeta vale {{g|3}} m/s²; la resistenza dell'aria si trascura, salvo indicazione diversa.

## Livello base {#base}

::: esercizio Un rover che parte [base]
Un rover passa da 0 a 12 m/s in 8 s con accelerazione costante. Calcola l'accelerazione e lo spazio percorso.
>>> soluzione
$a = 12/8 = 1{,}5$ m/s²; lo spazio vale $\tfrac12 \times 1{,}5 \times 8^2 = 48$ m, oppure la velocità media, 6 m/s, per 8 s.
:::

::: esercizio Una frenata [base]
Un carrello a 9 m/s frena con $-3$ m/s². Dopo quanto tempo si ferma e quanto spazio percorre?
>>> soluzione
$t = 9/3 = 3$ s; lo spazio vale $9^2/(2 \times 3) = 13{,}5$ m.
:::

::: esercizio Una caduta dal molo [base]
Un attrezzo cade da una gru del porto da 45 m. Quanto dura la caduta e con quale velocità arriva a terra?
>>> soluzione
$t = \sqrt{2 \times 45/{{g|3}}} \approx {{t1|2}}$ s; $v = g t \approx {{v1|1}}$ m/s.
:::

::: esercizio Il grafico a trapezio [base]
Un rover parte da 4 m/s e accelera fino a 10 m/s in 6 s con accelerazione costante. Calcola lo spazio come area del trapezio.
>>> soluzione
L'area vale $(4 + 10)/2 \times 6 = 42$ m.
:::

::: esercizio Segni [base]
Un oggetto ha velocità $-6$ m/s e accelerazione $+2$ m/s². Sta accelerando o frenando? Dopo quanto tempo si ferma?
>>> soluzione
Velocità e accelerazione hanno segni opposti: sta frenando. Si ferma quando $-6 + 2t = 0$, cioè dopo 3 s.
:::

## Livello intermedio {#intermedio}

::: esercizio Un lancio dal molo [medio]
Un sasso viene lanciato verso l'alto a 15 m/s. Fino a che altezza sale e dopo quanto tempo torna al punto di lancio?
>>> soluzione
$h = 15^2/(2 \times {{g|3}}) \approx {{h2|1}}$ m; il tempo totale vale $2 \times 15/{{g|3}} \approx {{t2|2}}$ s.
:::

::: esercizio La distanza di arresto [medio]
Un rover a 18 m/s ha un tempo di reazione di 1,2 s e frena con 4,0 m/s². Calcola la distanza di arresto.
>>> soluzione
Reazione: $18 \times 1{,}2 = 21{,}6$ m. Frenata: $18^2/8 = 40{,}5$ m. Arresto: 62,1 m.
:::

::: esercizio Il quarto secondo [medio]
Un oggetto parte da fermo con accelerazione costante e percorre 7 m durante il quarto secondo. Quanto vale l'accelerazione? Quanto percorre nel sesto secondo?
>>> soluzione
Gli spazi stanno come i numeri dispari: nel quarto secondo $\tfrac12 a \times 7 = 7$ m, quindi $a = 2$ m/s². Nel sesto secondo percorre $\tfrac12 \times 2 \times 11 = 11$ m.
:::

::: esercizio Tre tratti [medio]
Un rover accelera da fermo con 2 m/s² per 5 s, viaggia a velocità costante per 20 s e frena fino a fermarsi in 4 s. Calcola lo spazio totale e la velocità media.
>>> soluzione
Velocità massima: 10 m/s. Spazi: $25 + 200 + 20 = 245$ m in 29 s. Velocità media: circa 8,4 m/s.
:::

::: esercizio Le gocce [medio]
Una goccia cade da 1,20 m e la successiva si stacca quando la precedente tocca il fondo. Si contano 60 gocce in 29,7 s. Quanto vale l'accelerazione di gravità misurata?
>>> soluzione
Il tempo di caduta vale $29{,}7/60 \approx 0{,}495$ s, e $g = 2 \times 1{,}20/0{,}495^2 \approx {{ga|2}}$ m/s². Il valore è vicino a quello terrestre: le gocce sono state misurate sulla Terra.
:::

## Livello avanzato {#avanzato}

::: esercizio Incontro in verticale [avanzato]
Un sasso viene lasciato cadere da una torre alta 30 m; nello stesso istante un secondo sasso viene lanciato verso l'alto dalla base della torre a 15 m/s. Quando e a che altezza si incontrano?
>>> soluzione
Con l'asse verso l'alto e l'origine alla base: $30 - \tfrac12 g t^2 = 15t - \tfrac12 g t^2$, quindi $t = 2$ s. L'altezza vale $30 - \tfrac12 \times {{g|3}} \times 4 \approx 14{,}0$ m. La gravità si cancella: nel riferimento del primo sasso, il secondo si avvicina a velocità costante.
:::

::: esercizio Due passi di Euler [avanzato]
Un rover parte da fermo con accelerazione $a = 2{,}0\,(1 - v/10)$ m/s², con $v$ in m/s. Calcola con passi di 0,5 s la velocità dopo 1,0 s, e confrontala con la soluzione esatta $v = 10\,(1 - e^{-0{,}2 t})$.
>>> soluzione
Primo passo: $v = 0 + 2{,}0 \times 0{,}5 = 1{,}0$ m/s. Secondo passo: $a = 2{,}0 \times 0{,}9 = 1{,}8$ m/s², e $v = 1{,}0 + 0{,}9 = 1{,}9$ m/s. La soluzione esatta dà $10\,(1 - e^{-0{,}2}) \approx 1{,}81$ m/s: il metodo sovrastima di circa il 5 per cento.
:::

::: esercizio Il freno di emergenza [avanzato]
Una gabbia scende a 6 m/s quando le funi si spezzano. Il freno di emergenza interviene dopo 0,3 s e la ferma con una decelerazione di 15 m/s². Quanto scende la gabbia in tutto, su {{pianeta}}?
>>> soluzione
Nei primi 0,3 s la gabbia cade liberamente: la velocità sale a $6 + {{g|3}} \times 0{,}3 \approx 8{,}41$ m/s e lo spazio vale $6 \times 0{,}3 + \tfrac12 \times {{g|3}} \times 0{,}09 \approx 2{,}16$ m. Poi frena: $8{,}41^2/(2 \times 15) \approx 2{,}36$ m. In tutto circa 4,5 m.
:::

::: esercizio L'accelerometro in ascensore [avanzato]
Un accelerometro in un ascensore registra 9,0 m/s² verso l'alto per 2 s, poi {{g|2}} m/s² per 10 s, poi 7,0 m/s² per 2 s. L'ascensore parte da fermo. In che verso si muove, e di quanto si sposta?
>>> soluzione
L'accelerazione dell'ascensore è la lettura meno la gravità: circa $+0{,}98$ m/s² per 2 s, zero per 10 s, $-1{,}02$ m/s² per 2 s. Sale: raggiunge circa 1,96 m/s, percorre circa 2,0 m in accelerazione, 19,6 m a velocità costante e circa 1,9 m in frenata, in tutto circa 23 m.
:::
