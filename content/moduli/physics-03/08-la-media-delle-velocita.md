---
id: m08
titolo: La media delle velocità
sottotitolo: Un viaggio di andata e ritorno, una media calcolata male e un rover rimasto senza riscaldamento a metà strada
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: velocità media; spostamento e distanza percorsa sulla retta; moto rettilineo uniforme; unità di velocità e conversioni; grafico posizione-tempo e pendenza
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafo «Velocità: quanto rapidamente cambia la posizione»; la vicenda del rover è di fantasia
c-ta: 18/30
c-tr: 18/20
c-tt: ta+tr
c-vh: 36/tt
---
## Il rover del deposito {#rover}

Ai margini della pista che porta al deposito di attrezzature, a 18 chilometri dalla colonia, c'è un rover da trasporto abbandonato, con il parabrezza coperto di brina e le ruote mezze sepolte nella neve. Nessun guasto lo ha fermato: ha esaurito l'energia. Il suo autista, ogni volta che lo racconta, mostra il foglio dei calcoli che aveva fatto prima di partire. Il calcolo conteneva un errore che sembra innocuo, e che ogni anno qualche ragazzo della scuola ripete.

## Il calcolo sbagliato {#calcolo}

Il viaggio era semplice: andare al deposito, caricare, tornare. All'andata, a vuoto e su neve battuta, il rover viaggia a 30 km/h. Al ritorno, carico, su una pista che nel pomeriggio si ammorbidisce, viaggia a 20 km/h. L'autista doveva stimare la durata del viaggio, perché il riscaldamento della cabina e delle batterie consuma energia anche quando il rover è fermo, e la riserva bastava per poco più di due ore di viaggio complessivo. Scrisse:

> Velocità media: $(30 + 20)/2 = 25$ km/h. Distanza totale: 36 km. Tempo di viaggio: $36/25 = 1{,}44$ ore, circa un'ora e 26 minuti.

Con una sosta di carico di quaranta minuti il totale veniva poco più di due ore, ancora entro la riserva. Il rover partì.

## Perché è sbagliato {#perche}

La velocità media è definita come rapporto fra la distanza percorsa e il tempo impiegato, e la media aritmetica di due velocità la riproduce soltanto in un caso particolare: quando le due velocità durano lo stesso tempo. Nel viaggio del deposito le due velocità coprono la stessa distanza, 18 km, e quindi durano tempi diversi. La velocità più bassa dura di più, e pesa di più nella media.

Il calcolo corretto parte dai tempi. All'andata il rover impiega $18/30 = {{ta|2}}$ ore, cioè 36 minuti. Al ritorno ne impiega $18/20 = {{tr|2}}$ ore, cioè 54 minuti. Il tempo di viaggio è di {{tt|2}} ore, un'ora e mezza, e la velocità media sull'intero percorso vale

$$ v_m = \frac{36\ \mathrm{km}}{{{tt|2}}\ \mathrm{h}} = {{vh|0}}\ \mathrm{km/h} , $$

un poco meno di 25. La differenza sembra piccola: quattro minuti su un'ora e mezza. Ma nel viaggio reale la pista al ritorno era più molle del previsto, e il rover viaggiò a 15 km/h invece che a 20: il ritorno durò 72 minuti invece di 54. Con la sosta di carico, più lunga del previsto per il vento, il viaggio superò le due ore e mezza. La riserva finì a sei chilometri dalla colonia. L'equipaggio fu recuperato da una squadra di soccorso; il rover restò dov'è.

## La media giusta per distanze uguali {#armonica}

Per due tratti di uguale lunghezza percorsi a velocità $v_1$ e $v_2$, la velocità media sull'intero percorso vale

$$ v_m = \frac{2 d}{d/v_1 + d/v_2} = \frac{2\,v_1 v_2}{v_1 + v_2} . $$

È la media armonica delle due velocità, sempre minore o uguale a quella aritmetica, e uguale soltanto se le due velocità coincidono. Con 30 e 20 km/h vale 24 km/h; con 30 e 15 km/h vale 20 km/h, ben lontana dai 22,5 della media aritmetica.

La regola generale è semplice da ricordare. Se le velocità durano tempi uguali, la media corretta è quella aritmetica. Se coprono distanze uguali, è quella armonica. In tutti gli altri casi si torna alla definizione, distanza totale divisa per tempo totale.

## Una media pesata {#pesata}

La regola generale ha anche una forma compatta. Se un viaggio è fatto di tratti percorsi alle velocità $v_1, v_2, \dots$ per le durate $\Delta t_1, \Delta t_2, \dots$, la velocità media è

$$ v_m = \frac{v_1\,\Delta t_1 + v_2\,\Delta t_2 + \dots}{\Delta t_1 + \Delta t_2 + \dots} , $$

una media delle velocità pesata con le durate. Ogni velocità conta in proporzione al tempo durante il quale è stata mantenuta. Nel viaggio del deposito la velocità di 20 km/h è durata 54 minuti e quella di 30 km/h soltanto 36: la media pesata vale $(20 \times 54 + 30 \times 36)/90 = 24$ km/h, lo stesso risultato della media armonica. La media aritmetica semplice è il caso particolare in cui tutti i pesi sono uguali.

Nel grafico velocità-tempo la media pesata ha un'interpretazione immediata. Il numeratore è l'area sotto il grafico, cioè lo spostamento; il denominatore è la base, cioè la durata. La velocità media è l'altezza del rettangolo che ha la stessa base e la stessa area del grafico vero. Nel grafico del viaggio al deposito il rettangolo del ritorno è più basso e più largo di quello dell'andata, e abbassa il rettangolo medio più di quanto l'andata lo alzi.

## Un indovinello con la stessa radice {#indovinello}

Ai ragazzi della scuola Tariq Haddad propone ogni anno un indovinello. Un rover va al deposito, a 18 km, a 18 km/h. A che velocità deve tornare perché la velocità media del viaggio di andata e ritorno sia di 36 km/h? Quasi tutti rispondono 54 km/h, perché la media aritmetica di 18 e 54 è 36. La risposta vera è che nessuna velocità basta. Per una media di 36 km/h su 36 km il viaggio intero deve durare un'ora, e l'andata, da sola, ha già consumato un'ora. Il ritorno dovrebbe durare zero, cioè avvenire a velocità infinita.

Il grafico posizione-tempo, con la distanza percorsa sull'asse verticale, mostra l'errore a colpo d'occhio. La velocità media dell'intero viaggio è la pendenza della retta che congiunge il punto di partenza e il punto di arrivo; ogni tratto lento allunga la base del grafico in orizzontale, e nessun tratto veloce, per quanto ripido, può accorciare il tempo già trascorso.

## Le regole del deposito {#regole}

Dopo l'incidente la colonia ha cambiato il modulo di pianificazione dei viaggi. Le durate si calcolano tratto per tratto, dividendo ogni distanza per la velocità prevista su quel tratto, e si sommano i tempi, mai le velocità. Per ogni tratto si usa la velocità più bassa ragionevole, invece di quella abituale. E la riserva di energia si calcola sulla durata così ottenuta, con un margine del cinquanta per cento.

## Domande di controllo {#controllo}

::: esercizio Tre tratti uguali [base]
Un rover percorre tre tratti di 10 km ciascuno a 30, 20 e 10 km/h. Calcola la velocità media sull'intero percorso e confrontala con la media aritmetica.
>>> soluzione
I tempi sono $1/3$, $1/2$ e $1$ ora, per un totale di $11/6 \approx 1{,}83$ h. La velocità media vale $30/1{,}83 \approx 16{,}4$ km/h, contro una media aritmetica di 20 km/h.
:::

::: esercizio Tempi uguali [base]
Un rover viaggia per un'ora a 30 km/h e poi per un'ora a 20 km/h. Qual è la velocità media? Perché qui la media aritmetica è corretta?
>>> soluzione
Percorre $30 + 20 = 50$ km in 2 h, quindi la velocità media vale 25 km/h. Le due velocità durano lo stesso tempo e pesano allo stesso modo.
:::
