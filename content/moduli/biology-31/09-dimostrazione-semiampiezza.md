---
id: m09
titolo: La semiampiezza della velocità radiale
sottotitolo: Dal centro di massa alla relazione con periodo e masse
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: semiampiezza; velocità radiale; massa minima
fonti: quaderno della specola di {{colonia}}, quaderno di calcolo; Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Le velocità radiali
c-albp: 100*albedo
---

L'arco di lava sul fianco orientale del massiccio ospita la sala di calcolo in quota, e vi si tiene la sessione sulla relazione delle velocità radiali.

## L'enunciato {#enunciato}

Per un pianeta di massa $m$ in orbita circolare di periodo $P$ attorno a una stella di massa $M$ assai maggiore, la velocità radiale della stella oscilla con semiampiezza

$$K=\left(\frac{2\pi G}{P}\right)^{1/3}\frac{m\sin i}{M^{2/3}}$$

dove $i$ è l'inclinazione dell'orbita rispetto al piano del cielo.

## I passi {#passi}

Il primo passo riguarda il centro di massa. Stella e pianeta orbitano attorno al baricentro comune, che divide la congiungente in parti inversamente proporzionali alle masse: se $a$ è la distanza fra i due corpi, la stella percorre un cerchio di raggio

$$a_s=a\,\frac{m}{M+m}\approx a\,\frac{m}{M}$$

dove l'approssimazione vale quando la massa del pianeta è trascurabile rispetto a quella della stella.

Il secondo passo esprime la velocità orbitale della stella. Percorrendo un cerchio di raggio $a_s$ in un periodo $P$, la sua velocità vale

$$v_s=\frac{2\pi a_s}{P}=\frac{2\pi a}{P}\,\frac{m}{M}.$$

Il terzo passo elimina $a$ con la terza legge di Keplero, che per un'orbita circolare attorno a una massa $M$ dominante dà

$$a=\left(\frac{GMP^2}{4\pi^2}\right)^{1/3}.$$

Sostituendo nella velocità si ottiene

$$v_s=\frac{2\pi}{P}\left(\frac{GMP^2}{4\pi^2}\right)^{1/3}\frac{m}{M}=\left(\frac{2\pi G}{P}\right)^{1/3}\frac{m}{M^{2/3}}$$

dove i fattori numerici si semplificano come si verifica raccogliendo le potenze di $2\pi$.

Il quarto passo proietta sulla linea di vista. L'osservatore misura soltanto la componente radiale, pari alla velocità orbitale moltiplicata per il seno dell'inclinazione, e la grandezza misurata diventa quindi il prodotto della massa per quel seno.

## Che cosa gli esponenti significano {#esponenti}

| Grandezza | Esponente | Conseguenza |
|---|---|---|
| massa del pianeta | più uno | il segnale cresce in proporzione |
| massa della stella | meno due terzi | le stelle leggere favoriscono il metodo |
| periodo | meno un terzo | le orbite strette favoriscono il metodo |

Le tre righe spiegano perché i primi pianeti trovati fossero massicci e vicini alle loro stelle, e perché le nane rosse siano bersagli privilegiati.

| Sistema | Massa del pianeta | Massa della stella | Periodo | Semiampiezza |
|---|---|---|---|---|
| Sole e Terra | 1 massa terrestre | 1 massa solare | 365,25 giorni | 9 centimetri al secondo |
| {{stella}} e {{pianeta}} | {{MRel|3}} | 0,162 | {{year|4}} | 2,07 metri al secondo |

Il rapporto fra le due semiampiezze vale ventitré, e si scompone in tre fattori: 1,33 per la massa del pianeta, 3,37 per la massa stellare elevata a meno due terzi e 5,17 per il periodo elevato a meno un terzo.

Il prodotto dei tre fattori vale 23,2, in accordo con il rapporto calcolato direttamente, e la scomposizione mostra quale ingrediente pesi di più: il periodo breve e la stella leggera contribuiscono insieme per un fattore diciassette, mentre la massa del pianeta contribuisce appena.

## Dove la dimostrazione si ferma {#limiti}

| Ipotesi | Realtà |
|---|---|
| orbita circolare | un'eccentricità non nulla modifica la forma della curva e la relazione |
| massa del pianeta trascurabile | per compagni massicci il fattore corretto contiene la massa totale |
| un solo pianeta | un sistema multiplo produce la somma di più curve |
| stella puntiforme e immobile a parte l'orbita | macchie, granulazione e oscillazioni aggiungono segnali spuri |

L'ultima riga indica oggi il limite pratico, perché i fenomeni stellari producono variazioni di qualche metro al secondo, confrontabili con i segnali dei pianeti piccoli.

L'eccentricità richiede una generalizzazione nota: la semiampiezza acquista un fattore pari all'inverso della radice di uno meno il quadrato dell'eccentricità, quindi cresce per orbite allungate a parità di periodo e di massa. La forma della curva cambia inoltre da sinusoidale ad asimmetrica, e dalla forma si ricava l'eccentricità insieme all'orientamento dell'orbita.

## La verifica numerica {#verifica}

| Passaggio | Valore per {{stella}} e {{pianeta}} |
|---|---|
| periodo in secondi | 228 165 |
| fattore con il periodo | $1{,}22\times10^{-5}$ |
| massa del pianeta in chilogrammi | $7{,}95\times10^{24}$ |
| massa della stella elevata a due terzi | $4{,}70\times10^{19}$ |
| semiampiezza | 2,07 metri al secondo |

Il calcolo si esegue in cinque passaggi e richiede attenzione alle unità, perché le masse vanno espresse in chilogrammi e il periodo in secondi.

Taavi Rinne chiede alle squadre di eseguire il calcolo due volte, una con le unità del sistema internazionale e una con unità astronomiche, masse solari e anni, dove la relazione assume una forma numericamente più semplice. Il confronto fra i due risultati serve da controllo, e gli errori di conversione emergono immediatamente.

## La relazione in unità comode {#unita}

Il calcolo nel sistema internazionale richiede attenzione agli esponenti, e per le stime rapide conviene una forma con unità astronomiche, masse solari, masse terrestri e anni. Raccogliendo le costanti si ottiene che la semiampiezza, espressa in centimetri al secondo, vale circa nove volte il rapporto fra la massa del pianeta in masse terrestri e la massa della stella in masse solari elevata a due terzi, diviso per la radice cubica del periodo in anni.

La forma riproduce immediatamente i due casi di riferimento. Per la Terra attorno al Sole tutti i fattori valgono uno, e la semiampiezza risulta di nove centimetri al secondo. Per {{pianeta}} attorno a {{stella}} il numeratore vale 1,331, il denominatore 0,297 e la radice cubica del periodo 0,193, da cui 9 per 1,331 diviso 0,297 diviso 0,193, cioè circa 210 centimetri al secondo, in accordo entro l'arrotondamento con i 2,07 metri al secondo calcolati nel sistema internazionale.

| Fattore | Valore per {{pianeta}} |
|---|---|
| massa del pianeta in masse terrestri | 1,331 |
| massa della stella in masse solari elevata a due terzi | 0,297 |
| radice cubica del periodo in anni | 0,193 |
| semiampiezza risultante | circa 210 centimetri al secondo |

La forma comoda serve per le stime e perde di precisione quando la massa del pianeta diventa confrontabile con quella della stella, perché l'approssimazione usata nella dimostrazione cade.

Taavi Rinne raccomanda di memorizzare il valore di riferimento di nove centimetri al secondo per il sistema Terra-Sole, perché da esso si ricava qualunque altro caso con tre moltiplicazioni. La raccomandazione vale anche per la profondità del transito, dove il riferimento è 84 parti per milione, e per la probabilità, dove è lo 0,47 per cento: tre numeri bastano per stimare a mente le grandezze di qualunque sistema.

## Domande {#esercizi}

::: esercizio Il ruolo della terza legge [base]
Perché la dimostrazione usa la terza legge di Keplero?
>>> soluzione
Per eliminare il raggio dell'orbita, che non si misura, ed esprimere la semiampiezza in funzione del periodo, che si misura.
:::

::: esercizio La scomposizione del fattore ventitré [medio]
Quali fattori compongono il rapporto fra le semiampiezze di {{pianeta}} e della Terra?
>>> soluzione
Tre: 1,33 dalla massa del pianeta, 3,37 dalla massa stellare elevata a meno due terzi e 5,17 dal periodo elevato a meno un terzo. Il loro prodotto vale 23,2.
:::

::: esercizio Perché il seno resta indeterminato [avanzato]
Perché il metodo non può separare la massa dall'inclinazione?
>>> soluzione
Perché misura una sola componente del moto. La velocità della stella attorno al baricentro ha modulo fissato dalla massa del pianeta e dal periodo, e la sua proiezione sulla linea di vista dipende dall'orientamento del piano orbitale, che la misura non fornisce. Una stella con un pianeta massiccio su un'orbita vista quasi di faccia produce lo stesso segnale di una stella con un pianeta leggero su un'orbita vista di taglio. La separazione richiede un'informazione esterna sull'inclinazione, che un transito fornisce, perché un transito avviene soltanto per inclinazioni prossime a novanta gradi, oppure che l'astrometria fornisce misurando il moto della stella sul piano del cielo.
:::

## Fonti {#fonti}

Quaderno della specola di {{colonia}}, quaderno di calcolo. Libro della galassia, capitolo «Scoprire gli esopianeti», sezione Le velocità radiali.
