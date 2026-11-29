---
id: m12
titolo: La bilancia nella gabbia
sottotitolo: Una massa campione su una bilancia elettronica, dentro la gabbia che scende nel pozzo della miniera, e le letture da cui si ricostruiscono accelerazioni, velocità e profondità
tipo: dati
livello: applica
minuti: 35
luogo: sito:miniera
concetti: peso apparente; secondo principio della dinamica; forza normale; peso e massa; sistemi di riferimento inerziali
fonti: Libro della galassia, capitolo «Forze e leggi di Newton», paragrafi [«Il secondo principio»](unit:physics-06#secondo-principio) e «Le forze di tutti i giorni»; registro di collaudo dell'impianto di estrazione, dati di fantasia costruiti per l'esercizio
c-pw: 10*g
c-a1: g-76.6/10
c-a3: 106.6/10-g
c-v1: (g-76.6/10)*4
c-d1: 0.5*(g-76.6/10)*16
c-d2: (g-76.6/10)*4*20
c-dtot: 0.5*(g-76.6/10)*16*2+(g-76.6/10)*4*20
c-pmin: 10*(g-2.5)
---
## Il collaudo dell'impianto {#collaudo}

Il pozzo verticale della miniera scende per più di cento metri nella roccia, e una gabbia d'acciaio, appesa a un cavo, porta i minatori e il materiale fra la superficie e le gallerie. Dopo ogni manutenzione dell'argano, il regolamento della colonia prescrive un collaudo, e uno dei controlli è semplice: si appoggia sul pavimento della gabbia una bilancia elettronica con una massa campione di 10,000 kg, la si collega a un registratore e si fa compiere alla gabbia una discesa completa, dalla superficie al fondo del pozzo.

La bilancia misura la forza normale che il suo piatto esercita sulla massa, e la mostra in newton. A gabbia ferma, la forza normale equilibra il peso della massa, circa {{pw|1}} N su {{pianeta}}. Durante la discesa, la lettura cambia: è il peso apparente della massa, la forza con cui la massa preme sul piatto, uguale per il terzo principio alla forza normale.

## I dati {#dati}

Il registratore campiona la lettura dieci volte al secondo. La tabella riporta una lettura ogni due secondi, arrotondata al decimo di newton. Il tempo zero corrisponde all'avvio dell'argano.

| tempo (s) | lettura (N) |
|---:|---:|
| −2 | 91,6 |
| 0 | 91,6 |
| 1 | 76,5 |
| 3 | 76,7 |
| 5 | 91,5 |
| 8 | 91,7 |
| 12 | 91,6 |
| 16 | 91,5 |
| 20 | 91,7 |
| 23 | 91,6 |
| 25 | 106,5 |
| 27 | 106,7 |
| 29 | 91,6 |
| 32 | 91,6 |

Il grafico completo, che il registratore stampa su un foglio, mostra tre tratti piatti separati da salti netti: una lettura bassa per quattro secondi, dal tempo zero al tempo 4; una lettura normale per venti secondi; una lettura alta per altri quattro secondi, dal tempo 24 al tempo 28; poi di nuovo la lettura normale, a gabbia ferma sul fondo.

## Dalla lettura all'accelerazione {#accelerazione}

Il diagramma di corpo libero della massa campione contiene due forze: il peso, verso il basso, e la forza normale del piatto, verso l'alto. Si sceglie l'asse verticale con il verso positivo verso il basso, quello della discesa. Il secondo principio, scritto nel sistema di riferimento del pozzo, che è con ottima approssimazione inerziale, dà

$$ m\,a = m\,g - N \qquad\Rightarrow\qquad a = g - \frac{N}{m} . $$

La formula traduce ogni lettura in un'accelerazione.

- Nel primo tratto, con $N \approx 76{,}6$ N, l'accelerazione vale circa {{a1|2}} m/s², verso il basso: la gabbia parte e prende velocità.
- Nel secondo tratto, con $N$ uguale al peso, l'accelerazione è nulla: la gabbia scende a velocità costante.
- Nel terzo tratto, con $N \approx 106{,}6$ N, l'accelerazione vale circa −{{a3|2}} m/s²: è diretta verso l'alto, e la gabbia, che scende ancora, sta rallentando.

Il primo e il terzo tratto hanno accelerazioni di uguale intensità, e durano lo stesso tempo: l'argano è programmato per avviare e fermare la gabbia nello stesso modo.

## Dall'accelerazione alla profondità {#profondita}

Con le accelerazioni e le durate dei tratti, la cinematica del moto uniformemente accelerato ricostruisce l'intera discesa.

- Alla fine del primo tratto, dopo 4 s di accelerazione, la velocità vale circa {{v1|1}} m/s, e la gabbia ha percorso circa {{d1|1}} m.
- Nel secondo tratto, la gabbia percorre a velocità costante circa {{d2|0}} m in 20 s.
- Nel terzo tratto, simmetrico al primo, la gabbia percorre altri {{d1|1}} m e si ferma.

La profondità del pozzo risulta di circa {{dtot|0}} m. Il registro dell'impianto riporta, per lo stesso pozzo, una profondità misurata con un nastro di 144 m: il confronto è un controllo della bilancia, dell'argano e del metodo.

Il risultato è sensibile alla lettura del primo e del terzo tratto. Un errore di un decimo di newton sulla lettura, cioè un millesimo circa del valore, cambia l'accelerazione di 0,01 m/s², e la profondità di circa un metro. Per questo il collaudo usa una massa campione grande e una bilancia sensibile.

## Che cosa sente un minatore {#minatore}

Un minatore in piedi nella gabbia vive la stessa sequenza della massa campione. Alla partenza della discesa, si sente più leggero, perché il pavimento lo spinge meno del suo peso; durante il tratto a velocità costante, si sente normale; all'arrivo, si sente più pesante, perché il pavimento deve rallentarlo. Il suo peso, cioè la forza con cui il pianeta lo attrae, resta sempre lo stesso: cambia soltanto la forza normale, ed è quella che il corpo percepisce, attraverso la pressione sulla pianta dei piedi e lo sforzo delle gambe.

Le norme della miniera limitano le accelerazioni della gabbia proprio per questo. Una partenza troppo brusca verso il basso farebbe perdere l'equilibrio ai minatori, e un arresto troppo brusco li schiaccerebbe sulle ginocchia.

## Una bilancia in tasca {#accelerometro}

Ogni minatore porta con sé uno strumento che funziona come la bilancia della gabbia: l'accelerometro del terminale da polso. Dentro il chip c'è una massa minuscola, di pochi microgrammi, sospesa a supporti elastici di silicio. Quando il terminale accelera, i supporti si deformano finché la loro forza dà alla massa la stessa accelerazione del terminale, e un circuito misura la deformazione. Lo strumento, in sostanza, è una bilancia in miniatura, che misura la forza dei supporti sulla massa per unità di massa.

Ne segue un comportamento che sorprende chi lo vede la prima volta. Un terminale fermo sul tavolo indica un'accelerazione di circa {{g|2}} m/s² verso l'alto, pur restando immobile: misura la forza con cui i supporti reggono la massa contro il peso, la stessa che la bilancia della gabbia misura a gabbia ferma. Un terminale in caduta libera indica zero, perché la massa interna cade con il resto del chip e i supporti restano a riposo. Per ricavare l'accelerazione vera del terminale, il programma del dispositivo sottrae alla lettura il contributo del peso, che conosce dopo una taratura da fermo.

Il collaudo della gabbia si potrebbe fare anche con un accelerometro appoggiato sul pavimento. La massa campione da dieci chilogrammi e la bilancia sono preferite dal regolamento per un motivo pratico: una massa grande rende piccoli gli errori relativi, e la lettura in newton si verifica a occhio, senza programmi in mezzo.

## Esercizi {#esercizi}

::: esercizio La salita [base]
Nella risalita, la gabbia accelera verso l'alto per 4 s, sale a velocità costante e rallenta per 4 s, con accelerazioni della stessa intensità della discesa. Quali letture si aspettano nei tre tratti?
>>> soluzione
Nella partenza verso l'alto la lettura è alta, circa 106,6 N; nel tratto costante è uguale al peso, circa {{pw|1}} N; nel rallentamento la lettura è bassa, circa 76,6 N. La sequenza è invertita rispetto alla discesa.
:::

::: esercizio Il limite di comfort [medio]
Il regolamento fissa un'accelerazione massima di 2,5 m/s² per la gabbia. Quale lettura minima della bilancia, con la massa campione, segnala un superamento del limite in partenza verso il basso?
>>> soluzione
$N = m\,(g - a) = 10 \times ({{g|2}} - 2{,}5) \approx {{pmin|1}}$ N. Una lettura inferiore indica un'accelerazione verso il basso superiore al limite.
:::

::: esercizio La caduta libera [medio]
Che cosa indicherebbe la bilancia se il cavo si spezzasse e la gabbia cadesse liberamente, trascurando gli attriti? Che cosa proverebbe un minatore?
>>> soluzione
Con $a = g$, la formula dà $N = 0$: la bilancia indica zero, perché bilancia e massa cadono con la stessa accelerazione. Il minatore si sentirebbe privo di peso, come gli astronauti in orbita, che cadono insieme alla loro stazione. I freni di emergenza delle gabbie esistono per impedire questa situazione.
:::
