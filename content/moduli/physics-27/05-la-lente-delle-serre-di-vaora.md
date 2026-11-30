---
id: m05
titolo: La lente delle serre di Vaora
sottotitolo: Esperimento nel capanno buio delle serre abbandonate di Vaora, dove uno studente recupera una lente dalle vecchie lampade di coltivazione, ne proietta su uno schermo l'immagine di una freccia luminosa a diverse distanze, ricava la distanza focale con l'equazione dei punti coniugati e con una retta, controlla l'ingrandimento e scopre che la luce rossa e quella blu vanno a fuoco in punti diversi
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: lenti sottili e punti coniugati; ingrandimento; indice di rifrazione e dispersione; aberrazioni
fonti: Libro della galassia, capitolo «Specchi, lenti e telescopi», paragrafi «Lenti sottili» e «Un'esperienza: un telescopio con due lenti»; i valori misurati sono di fantasia
---
## Il capanno delle lampade {#capanno}

Le serre di Vaora furono abbandonate quando {{colonia}} costruì le serre nuove vicino al porto. Nel capanno degli attrezzi, senza finestre, sono rimaste le vecchie lampade di coltivazione, ciascuna con una lente di vetro davanti al bulbo per concentrare la luce sulle piante. Eitan Mizrahi ne smonta una e la porta su un tavolo, con un metro a nastro, uno schermo di cartone bianco e una piccola lampada a cui ha applicato una mascherina nera con una freccia ritagliata, alta due centimetri. Vuole misurare la distanza focale della lente.

## Il procedimento {#procedimento}

Eitan fissa la lampada con la freccia a un'estremità del tavolo e la lente su un supporto scorrevole. Per ogni posizione della lente misura la distanza $p$ fra la freccia e la lente, poi sposta lo schermo dall'altra parte finché l'immagine della freccia non è nitida, e misura la distanza $q$ fra la lente e lo schermo. Il punto più delicato è trovare la posizione dell'immagine più nitida: lo schermo può spostarsi di qualche millimetro senza che si veda una differenza. Eitan avvicina e allontana lo schermo più volte e prende la media fra le due posizioni in cui l'immagine comincia a sfocarsi. Misura anche l'altezza dell'immagine sullo schermo.

## I dati {#dati}

| $p$ (cm) | $q$ (cm) | Altezza dell'immagine (cm) | $pq/(p + q)$ (cm) |
|---|---|---|---|
| 18 | 35,6 | 3,95 | 11,96 |
| 20 | 30,3 | 3,05 | 12,05 |
| 25 | 23,0 | 1,85 | 11,98 |
| 30 | 20,2 | 1,35 | 12,07 |
| 40 | 17,0 | 0,85 | 11,93 |
| 60 | 15,1 | 0,50 | 12,06 |

Con l'oggetto lontano l'immagine si forma poco oltre il fuoco, piccola; con l'oggetto vicino al fuoco l'immagine si allontana e cresce. Eitan non ha trovato nessuna immagine sullo schermo quando la freccia era a meno di dodici centimetri dalla lente: lì la lente forma un'immagine virtuale, visibile soltanto guardando attraverso la lente.

## La distanza focale {#focale}

Dall'equazione dei punti coniugati, $1/p + 1/q = 1/f$, ogni coppia di misure dà una stima della distanza focale, $f = pq/(p + q)$. I sei valori dell'ultima colonna vanno da 11,93 a 12,07 centimetri, con una media di 12,01 centimetri e una dispersione di circa sei centesimi di centimetro.

Eitan prova anche un metodo grafico. Mette in grafico $1/q$ in funzione di $1/p$: se l'equazione è giusta, i punti devono stare su una retta di pendenza $-1$ che taglia l'asse verticale a $1/f$. I punti stanno su una retta con pendenza $-0{,}99$, e l'intercetta vale 0,0830 per centimetro, cioè $f \approx 12{,}0$ centimetri. Il grafico controlla anche la legge stessa: una pendenza molto diversa da $-1$ avrebbe indicato un errore sistematico, per esempio nel punto da cui si misurano le distanze in una lente spessa.

## L'ingrandimento {#ingrandimento}

L'ingrandimento previsto è $q/p$ in valore assoluto, e l'immagine reale è capovolta. Con la freccia a 18 centimetri l'immagine dovrebbe essere $35{,}6/18 \approx 1{,}98$ volte la freccia, cioè 3,96 centimetri, ed Eitan ne misura 3,95. Con la freccia a 60 centimetri dovrebbe essere un quarto, mezzo centimetro, e lo è. Nella posizione con $p = q$, circa 24 centimetri, la freccia e la sua immagine sarebbero grandi uguali: è la distanza minima fra oggetto e immagine reale, quattro volte la distanza focale.

## Un secondo metodo {#bessel}

Sakura Hayashi suggerisce a Eitan un controllo indipendente, che evita di misurare le distanze dalla lente, sempre un poco incerte. Eitan fissa la freccia e lo schermo a una distanza costante $D = 60$ centimetri e fa scorrere la lente fra i due. Trova due posizioni in cui l'immagine è nitida: una con la lente a 16,6 centimetri dalla freccia, che dà un'immagine grande, e una a 43,4 centimetri, che dà un'immagine piccola. Le due posizioni sono simmetriche, perché scambiando oggetto e immagine l'equazione dei punti coniugati resta la stessa. Indicando con $d$ la distanza fra le due posizioni, la distanza focale vale

$$f = \frac{D^2 - d^2}{4D}.$$

Con $d = 26{,}8$ centimetri, $f = (3600 - 718)/240 \approx 12{,}0$ centimetri, in accordo con le misure precedenti. Il metodo, attribuito all'astronomo tedesco Friedrich Bessel, misura soltanto lo spostamento della lente, che si legge con precisione, e funziona anche per lenti spesse, per le quali non è chiaro da quale punto misurare $p$ e $q$.

## I colori che non vanno d'accordo {#colori}

Sakura Hayashi, passata a vedere, propone a Eitan di mettere davanti alla lampada un filtro rosso e poi uno blu, lasciando la freccia a 30 centimetri. Con il filtro rosso l'immagine nitida si forma a 20,4 centimetri, con il filtro blu a 19,8. Il vetro della lente ha un indice un poco maggiore per il blu, e quindi piega di più la luce blu: la distanza focale per il blu è più corta di qualche millimetro. Con la luce bianca, i due colori vanno a fuoco in posizioni diverse, e nessuna posizione dello schermo rende l'immagine perfettamente nitida in tutti i colori: i bordi della freccia sono orlati di rosso o d'azzurro. È l'aberrazione cromatica, il difetto che spinse gli astronomi verso i telescopi a specchio e gli ottici verso le lenti fatte di due vetri diversi.

## Riassunto {#riassunto}

Proiettando su uno schermo l'immagine di una freccia luminosa con una lente, a sei distanze diverse, e misurando $p$ e $q$, Eitan ottiene con $f = pq/(p + q)$ una distanza focale di 12,01 cm con una dispersione di sei centesimi, e con la retta di $1/q$ in funzione di $1/p$, di pendenza $-0{,}99$, una distanza focale di 12,0 cm. Gli ingrandimenti misurati coincidono con $q/p$ entro il millimetro. Con la freccia dentro la distanza focale l'immagine è virtuale. La luce blu va a fuoco qualche millimetro prima di quella rossa: è l'aberrazione cromatica.

## Domande di controllo {#controllo}

::: esercizio Una misura in più [base]
Con la freccia a 50 cm, dove dovrebbe formarsi l'immagine?
>>> soluzione
$1/q = 1/12{,}0 - 1/50 \approx 0{,}0633$, quindi $q \approx 15{,}8$ cm.
:::

::: esercizio La distanza minima [medio]
Dimostra che oggetto e immagine reale sono il più vicino possibile quando $p = q = 2f$, e calcola la distanza minima per questa lente.
>>> soluzione
La distanza $d = p + q$ con $1/p + 1/q = 1/f$ è minima quando $p = q$, per simmetria; allora $2/p = 1/f$ e $p = 2f$, con $d = 4f = 48$ cm.
:::

::: esercizio I due fuochi [medio]
Dalle due posizioni dell'immagine con i filtri, con la freccia a 30 cm, ricava le distanze focali per il rosso e per il blu.
>>> soluzione
Rosso: $30 \times 20{,}4/50{,}4 \approx 12{,}14$ cm. Blu: $30 \times 19{,}8/49{,}8 \approx 11{,}93$ cm. La differenza è di circa due millimetri.
:::

::: esercizio La lente nell'acqua [avanzato]
Il vetro della lente ha indice 1,52. Quale distanza focale avrebbe la lente immersa nell'acqua, con indice 1,33?
>>> soluzione
Il potere è proporzionale a $n_{\text{lente}}/n_{\text{mezzo}} - 1$: in aria vale 0,52, nell'acqua $1{,}52/1{,}33 - 1 \approx 0{,}143$. La distanza focale cresce di $0{,}52/0{,}143 \approx 3{,}6$ volte, a circa 44 cm.
:::

::: esercizio Il metodo di Bessel [medio]
Con oggetto e schermo a 80 cm, le due posizioni nitide di una lente distano 40 cm. Quale distanza focale ha la lente?
>>> soluzione
$f = (80^2 - 40^2)/(4 \times 80) = 4800/320 = 15$ cm.
:::
