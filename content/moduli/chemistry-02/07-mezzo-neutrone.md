---
id: m07
titolo: Mezzo neutrone
sottotitolo: Un numero letto nella tavola periodica, un atomo di cloro con 18,45 neutroni e la confusione fra numero di massa e massa atomica media
tipo: errore
livello: base
minuti: 25
luogo: minore:affioramento
concetti: numero atomico e numero di massa; massa atomica media; isotopi; abbondanza isotopica; protoni, neutroni ed elettroni
fonti: IUPAC, Compendium of Chemical Terminology (Gold Book), voci «mass number», «relative atomic mass» e «isotope»; T. Prohaska e altri, Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; Libro della galassia, capitolo «Atomi, isotopi e massa media», paragrafo «Errori frequenti»
c-x35: (37-35.45)/(37-35)*100
c-x37: 100-x35
---
## Il ragionamento {#ragionamento}

Durante una sosta accanto a un affioramento di sali bianchi, a qualche chilometro da {{colonia}}, Matteo Brizzi legge sull'etichetta di un campione la parola «cloruri» e decide di fare un esercizio a mente. La tavola periodica dà per il cloro numero atomico 17 e massa atomica 35,45. Il numero di massa è la somma di protoni e neutroni; i protoni sono 17; quindi i neutroni sono $35{,}45 - 17 = 18{,}45$. Matteo si ferma: un atomo non può contenere quarantacinque centesimi di neutrone. Conclude che la tavola deve contenere un arrotondamento strano, o che i neutroni del cloro sono particelle diverse da quelle degli altri elementi. Lo annota nel diario come domanda per Ingrid.

## Perché sembra convincente {#plausibile}

Il ragionamento parte da una regola corretta, $N = A - Z$, e da un dato preso da una fonte autorevole. Ogni passaggio, preso da solo, sembra in ordine. Per molti elementi, inoltre, il procedimento dà quasi il numero giusto: per il carbonio la massa atomica è 12,011 e il calcolo dà circa sei neutroni, per l'ossigeno 15,999 e circa otto, per il sodio 22,990 e circa dodici. L'abitudine a trattare la massa atomica come un numero di massa arrotondato funziona per gli elementi dominati da un solo isotopo, e induce a pensare che funzioni sempre.

C'è anche un'ambiguità di linguaggio. «Numero di massa» e «massa atomica» contengono entrambi la parola massa, e nei primi capitoli di molti libri si dice che la massa di un atomo, in unità di massa atomica, è circa uguale al suo numero di massa. L'affermazione è giusta per un singolo isotopo, e diventa sbagliata quando la si applica alla massa media di un elemento con più isotopi.

## Dove sbaglia {#errore}

L'errore sta nel confondere due grandezze diverse. Il numero di massa $A$ è un numero intero che si riferisce a un nuclide preciso: conta i nucleoni di un nucleo. La massa atomica che compare nella tavola periodica è la massa media degli atomi dell'elemento, pesata con le abbondanze dei suoi isotopi: si riferisce a una popolazione di atomi. Sottrarre il numero atomico da una media dà il numero medio di neutroni per atomo, che può benissimo essere frazionario, come il numero medio di figli per famiglia. Nessun atomo ha 18,45 neutroni.

Il cloro ha due isotopi stabili. Il cloro 35, con 18 neutroni, costituisce circa il 76% degli atomi; il cloro 37, con 20 neutroni, il 24%. Il numero medio di neutroni è $0{,}76 \times 18 + 0{,}24 \times 20 \approx 18{,}5$, e la massa media è circa 35,45. Matteo ha calcolato correttamente un numero medio, e lo ha interpretato come se fosse il numero di neutroni di ciascun atomo.

## La correzione {#correzione}

Ingrid risponde nel diario con un esercizio. Se il cloro avesse soltanto gli isotopi 35 e 37, e se le loro masse fossero esattamente 35 e 37, quale frazione di cloro 37 darebbe una media di 35,45? Indicata con $x$ la frazione di cloro 37,

$$35\,(1 - x) + 37\, x = 35{,}45 \quad\Rightarrow\quad x = \frac{35{,}45 - 35}{37 - 35} \approx 0{,}23 .$$

Il risultato, circa il {{x37|0}}% di cloro 37 e il {{x35|0}}% di cloro 35, è vicino alle abbondanze vere. La piccola differenza dipende dall'aver usato masse intere: le masse vere, 34,969 e 36,966, danno con le abbondanze vere esattamente 35,45. L'esercizio mostra che la massa media contiene l'informazione sulle proporzioni degli isotopi, e che il numero frazionario non è un difetto della tabella.

## Un errore parente {#parente}

Nello stesso diario Matteo aveva scritto, qualche giorno prima, che il magnesio, con massa media 24,305, «è fatto quasi tutto di magnesio 24 e per il resto di magnesio 24,5». È lo stesso errore in forma diversa: immaginare che la parte decimale della media corrisponda a un isotopo intermedio. Il magnesio ha tre isotopi, con numeri di massa 24, 25 e 26, e la media pesata cade a 24,305 perché il 79% degli atomi ha massa 24 e il resto si divide fra 25 e 26. Gli isotopi hanno sempre numeri di massa interi; sono le medie a essere frazionarie.

## Che cosa riporta davvero la tavola {#tavola}

Una tavola periodica accurata dà qualche indizio sulla natura dei suoi numeri. Le masse atomiche sono scritte con un numero di cifre che riflette la variabilità naturale e l'incertezza della misura: il cloro con quattro cifre, il fluoro con undici, perché il fluoro, avendo un solo isotopo, ha una massa media nota con grande precisione. Per alcuni elementi le tavole più recenti riportano un intervallo, come da 35,446 a 35,457 per il cloro, a ricordare che campioni di origine diversa hanno abbondanze un po' diverse. Per gli elementi senza isotopi stabili, come il tecnezio o il prometio, la tavola riporta invece fra parentesi quadre il numero di massa dell'isotopo più longevo, perché una massa media non avrebbe senso per un elemento la cui composizione cambia nel tempo. Leggere questi dettagli evita di trattare tutti i numeri della tavola allo stesso modo.

## Come evitarlo {#evitare}

Ingrid suggerisce due regole. La prima: prima di usare un numero preso dalla tavola periodica, chiedersi se si riferisce a un atomo o a un elemento. Il numero atomico si riferisce a ogni atomo dell'elemento; la massa atomica a una media. La seconda: quando un risultato contiene una frazione di particella, il calcolo ha mescolato una grandezza media con una grandezza individuale. In quel caso conviene tornare indietro e scrivere esplicitamente gli isotopi con le loro abbondanze.

## Domande di controllo {#controllo}

::: esercizio Il boro [base]
Il boro ha numero atomico 5 e massa atomica 10,81. Quanti neutroni ha un atomo di boro? Rispondi distinguendo i casi.
>>> soluzione
Dipende dall'isotopo: il boro 10 ha 5 neutroni, il boro 11 ne ha 6. Circa l'80% degli atomi è boro 11, e il numero medio di neutroni, circa 5,8, è estraneo a ogni singolo atomo. Rispondere «5,81» ripete l'errore di Matteo.
:::

::: esercizio Il fluoro [medio]
Il fluoro ha massa atomica 18,998. Si può concludere, con il ragionamento di Matteo, che ogni atomo di fluoro ha circa 10 neutroni? Perché in questo caso il ragionamento dà la risposta giusta?
>>> soluzione
Sì, ogni atomo di fluoro ha 10 neutroni, perché il fluoro ha un solo isotopo stabile, il fluoro 19. Quando un elemento ha un solo isotopo, la massa media coincide con la massa di quell'isotopo, e sottrarre il numero atomico dal numero intero più vicino dà il numero giusto di neutroni. Il ragionamento arriva alla risposta giusta per una coincidenza, perché il principio su cui si basa resta sbagliato.
:::
