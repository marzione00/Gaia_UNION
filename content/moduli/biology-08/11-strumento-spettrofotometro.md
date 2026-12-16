---
id: m11
titolo: Lo spettrofotometro
sottotitolo: Misurare una velocità di reazione dall'assorbimento della luce
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: equazione di Michaelis-Menten; numero di turnover; enzima; inibitore competitivo
fonti: D. C. Harris, Quantitative Chemical Analysis, 10ª ed., capp. 18-19; A. Bar-Even et al., Biochemistry 50, 4402 (2011); Libro della galassia, capitolo «Energia, enzimi e catalisi», sezione La cinetica di Michaelis e Menten
c-gr: g/9.81
---

L'avamposto analitico di {{colonia}} ospita lo spettrofotometro, lo strumento con cui si misurano quasi tutte le cinetiche enzimatiche della colonia.

Il principio è semplice e le insidie sono molte, quindi il modulo le percorre tutte.

## Il principio {#principio}

Una soluzione assorbe luce di certe lunghezze d'onda, e la frazione assorbita cresce con la concentrazione e con il cammino ottico.

::: legge Legge di Lambert e Beer
$$A = \varepsilon \, l \, c$$
dove $A$ è l'assorbanza, $\varepsilon$ il coefficiente di estinzione molare in litri per mole al centimetro, $l$ il cammino in centimetri e $c$ la concentrazione in moli per litro.
:::

L'assorbanza è definita come il logaritmo decimale del rapporto fra intensità incidente e trasmessa, quindi un'assorbanza di 1 corrisponde al dieci per cento di luce trasmessa e una di 2 all'uno per cento.

| Assorbanza | Luce trasmessa | Precisione relativa |
|---|---|---|
| 0,05 | 89 % | scarsa, segnale debole |
| 0,30 | 50 % | ottima |
| 0,70 | 20 % | ottima |
| 1,00 | 10 % | buona |
| 2,00 | 1 % | scarsa, luce parassita |
| 3,00 | 0,1 % | inutilizzabile |

L'intervallo di lavoro utile sta fra 0,1 e 1, e questo vincolo decide la concentrazione dei campioni.

## Come si misura una cinetica {#cinetica}

Se un reagente o un prodotto assorbe a una lunghezza d'onda dove gli altri non assorbono, la sua concentrazione si segue nel tempo.

La velocità si ottiene dalla pendenza dell'assorbanza nel tempo, divisa per coefficiente e cammino:

$$v = \frac{1}{\varepsilon l} \cdot \frac{dA}{dt} .$$

| Reazione | Specie seguita | λ (nm) | ε (L/(mol·cm)) |
|---|---|---|---|
| deidrogenasi con NADH | NADH | 340 | 6 220 |
| catalasi | perossido di idrogeno | 240 | 43,6 |
| perossidasi con guaiacolo | tetraguaiacolo | 470 | 26 600 |
| ureasi con indicatore | variazione di pH | 560 | dipende dall'indicatore |
| fosfatasi con nitrofenolo | nitrofenolato | 405 | 18 500 |

La prima riga è la più usata in biochimica, perché il NADH assorbe a 340 nanometri e il NAD ossidato no, quindi qualunque reazione accoppiata a quella coppia diventa misurabile.

Il coefficiente della catalasi è piccolissimo, 43,6, e questa è la ragione per cui la catalasi si misura meglio con il volume di ossigeno, come nell'esercitazione delle serre.

## Un esempio con i numeri {#esempio}

Una deidrogenasi misurata nell'avamposto, con cammino di un centimetro, ha dato una pendenza di 0,042 unità di assorbanza al minuto.

$$v = \frac{0{,}042}{6\,220 \times 1{,}00} = 6{,}75\times10^{-6} \ \text{mol/(L}\cdot\text{min)} ,$$

cioè 6,75 micromoli per litro al minuto.

Con una concentrazione di enzima di 2,0 nanomoli per litro, il numero di turnover risulta

$$k_{\text{cat}} = \frac{6{,}75\times10^{-6}}{2{,}0\times10^{-9} \times 60} = 56 \ \text{s}^{-1} .$$

Il valore cade nell'intervallo tipico delle deidrogenasi, fra dieci e qualche centinaio.

## Le insidie {#insidie}

L'avamposto tiene un elenco, ricavato da sei stagioni di misure.

**La torbidità.** Una sospensione diffonde la luce, e il rivelatore legge la diffusione come assorbimento. Si riconosce misurando a una lunghezza d'onda dove nulla assorbe: se l'assorbanza è diversa da zero, il campione va centrifugato.

**La luce parassita.** Una frazione della luce raggiunge il rivelatore senza attraversare il campione, e pone un tetto all'assorbanza misurabile. È la ragione del limite a 2.

**La deviazione dalla linearità.** A concentrazioni alte le molecole interagiscono e il coefficiente cambia, quindi la retta di taratura si incurva.

**L'assorbimento del substrato.** Se anche il substrato assorbe alla lunghezza d'onda scelta, la pendenza misura la differenza invece del prodotto. Si corregge usando il coefficiente differenza.

**La temperatura.** Una variazione di un grado cambia la velocità del quattro o cinque per cento, quindi la cella va termostatata.

**Le bolle.** Una bolla nel cammino ottico produce un salto nell'assorbanza che somiglia a una variazione di velocità.

| Insidia | Come si riconosce | Come si corregge |
|---|---|---|
| torbidità | assorbanza fuori banda | centrifugazione |
| luce parassita | non linearità sopra 2 | diluizione |
| deviazione dalla linearità | taratura curva | diluizione |
| assorbimento del substrato | bianco senza enzima | coefficiente differenza |
| temperatura | deriva lenta | termostato |
| bolle | salti improvvisi | degasaggio |

## Le misure di inibizione {#inibizione}

Lo strumento serve anche a distinguere i tipi di inibitore, e la procedura è una serie di cinetiche a concentrazioni di substrato diverse, con e senza inibitore.

| [S] (mmol/L) | v senza inibitore | v con inibitore A | v con inibitore B |
|---|---|---|---|
| 0,5 | 3,3 | 1,4 | 1,7 |
| 1,0 | 5,0 | 2,4 | 2,5 |
| 2,0 | 6,7 | 3,8 | 3,3 |
| 5,0 | 8,3 | 5,9 | 4,2 |
| 10,0 | 9,1 | 7,4 | 4,5 |
| 20,0 | 9,5 | 8,5 | 4,8 |

L'inibitore A lascia la velocità avvicinarsi allo stesso massimo e richiede più substrato, quindi è competitivo.

L'inibitore B abbassa il pianerottolo a circa metà, quindi è non competitivo.

Il riconoscimento si fa meglio sui reciproci, dove le rette dell'inibitore competitivo convergono sull'asse verticale e quelle del non competitivo sull'asse orizzontale, e questa è la ragione per cui la linearizzazione resta in uso nonostante i suoi difetti statistici.

## La taratura e il bianco {#taratura}

Ogni misura comincia da due operazioni che l'avamposto esegue a ogni sessione.

**Il bianco.** Si misura l'assorbanza della cella riempita con il solo tampone, e lo strumento la sottrae da tutte le letture successive.

**La taratura.** Si misurano cinque soluzioni a concentrazione nota e si verifica la linearità.

| Concentrazione (µmol/L) | Assorbanza misurata | Attesa |
|---|---|---|
| 10 | 0,062 | 0,062 |
| 25 | 0,154 | 0,156 |
| 50 | 0,311 | 0,311 |
| 100 | 0,618 | 0,622 |
| 200 | 1,197 | 1,244 |

Le prime quattro righe coincidono entro l'uno per cento; la quinta si discosta del quattro.

Lo scostamento della quinta riga è la deviazione dalla linearità, e il laboratorio fissa il limite superiore dell'intervallo di lavoro a cento micromoli per litro per questo composto.

Il coefficiente di estinzione si ricava dalla pendenza della retta sui primi quattro punti:

$$\varepsilon = \frac{0{,}618 - 0{,}062}{(100 - 10)\times10^{-6} \times 1{,}00} = 6\,180 \ \text{L/(mol}\cdot\text{cm)} ,$$

in accordo con il valore di letteratura, 6 220, entro lo 0,7 per cento.

## Le misure di cinetica rapida {#rapida}

Alcune reazioni enzimatiche sono troppo veloci per essere seguite mescolando a mano, perché il mescolamento richiede qualche secondo e la reazione finisce prima.

| Tempo caratteristico della reazione | Tecnica adatta |
|---|---|
| minuti | mescolamento manuale |
| secondi | mescolamento rapido, flusso bloccato |
| millisecondi | flusso bloccato con rivelazione veloce |
| microsecondi | salto di temperatura o fotolisi a impulsi |

L'avamposto dispone della seconda riga, con un apparecchio a flusso bloccato costruito sul posto: due siringhe spingono le soluzioni in una camera di mescolamento, il flusso si arresta bruscamente e la lettura comincia dopo due millisecondi.

Lo strumento permette di misurare le costanti di associazione e dissociazione separatamente, invece della sola combinazione che la cinetica stazionaria fornisce.

| Grandezza | Da cinetica stazionaria | Da flusso bloccato |
|---|---|---|
| kcat | sì | sì |
| Km | sì | sì |
| k1, associazione | no | sì |
| k₋₁, dissociazione | no | sì |

Le ultime due righe sono il motivo per cui l'apparecchio è stato costruito: conoscere le due costanti separatamente permette di decidere se la costante di Michaelis misuri l'affinità, come il modulo sulla dimostrazione spiega.

Per la perossidasi delle serre le misure danno un'associazione di $1{,}2\times10^{7}$ litri per mole al secondo e una dissociazione di $2{,}1\times10^{3}$ al secondo, quindi un rapporto di 1,8 decimi di millimole per litro.

Poiché il numero di turnover vale 900 al secondo, confrontabile con la dissociazione, la costante di Michaelis di questo enzima non coincide con l'affinità, e il valore misurato, 1,9 millimoli per litro, lo conferma.

## Domande {#esercizi}

::: esercizio La concentrazione giusta [base]
Un composto ha coefficiente di estinzione di 10 000 L/(mol·cm). Quale concentrazione dà assorbanza 0,5 con cammino di 1 cm?
>>> soluzione
$c = 0{,}5/(10\,000 \times 1) = 5{,}0\times10^{-5}$ moli per litro, cioè 50 micromoli per litro.
:::

::: esercizio Dalla pendenza al turnover [medio]
Una cinetica dà 0,021 unità di assorbanza al minuto a 340 nm, con enzima a 1,0 nmol/L e cammino 1 cm. Quale numero di turnover?
>>> soluzione
$v = 0{,}021/6\,220 = 3{,}38\times10^{-6}$ moli per litro al minuto, cioè $5{,}63\times10^{-8}$ al secondo. Diviso per $1{,}0\times10^{-9}$ moli per litro dà 56 al secondo.
:::

::: esercizio Distinguere i due inibitori [avanzato]
Dai dati della tabella, stimare velocità massima e costante di Michaelis nei tre casi e verificare la classificazione.
>>> soluzione
Senza inibitore i dati tendono a circa 10 unità e la metà, 5, si raggiunge a 1,0 millimoli per litro, quindi la costante vale circa 1,0. Con l'inibitore A il pianerottolo resta vicino a 10 e la metà si raggiunge attorno a 5 millimoli per litro, quindi la costante apparente è quintuplicata e il massimo invariato: inibizione competitiva.
:::
