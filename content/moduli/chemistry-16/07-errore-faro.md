---
id: m07
titolo: I dieci per cento che uscivano dal camino
sottotitolo: Un errore annotato nel registro del faro di {{pianeta}}: la scorta di metano calcolata con il potere calorifico superiore mentre la stufa manda via il vapore, un turno di guardia finito al freddo, e la correzione che distingue i due numeri che le tabelle danno per lo stesso combustibile
tipo: errore
livello: base
minuti: 35
luogo: sito:faro
concetti: potere calorifico dei combustibili; entalpia dei cambiamenti di stato; entalpia e variazione di entalpia; capacità termica e calore specifico
fonti: ISO 1928:2020, Coal and coke - Determination of gross calorific value; Ullmann's Encyclopedia of Industrial Chemistry, voce «Natural Gas», Wiley-VCH; M. W. Chase, NIST-JANAF Thermochemical Tables, 4ª edizione, 1998, voce «H2O»; Libro della galassia, capitolo «Termochimica e calorimetria», sezioni «I combustibili» ed «Entalpia e cambiamenti di stato»
---
## L'annotazione {#annotazione}

Il faro che segna l'imbocco della valle di {{pianeta}} è presidiato a turno, con guardie di cinque giorni, e si scalda con una stufa a metano. Il registro di due mesi fa riporta, con una grafia nervosa, l'annotazione di un custode: «Portate 3,6 chilogrammi di metano per i cinque giorni, come da calcolo. Finito il combustibile a metà dell'ultima notte. Temperatura interna scesa a sei gradi. Verificare il calcolo.»

Tiago Ferreira porta la pagina in classe, insieme al foglio con il conto del custode.

## Il conto del custode {#conto}

Il calcolo era ordinato. La stufa consuma in media 420 watt; cinque giorni terrestri sono 432 000 secondi; l'energia necessaria è quindi 181 megajoule. Il custode ha diviso per il potere calorifico del metano trovato nelle tabelle, 55,5 megajoule per chilogrammo, e ha ottenuto 3,26 chilogrammi, arrotondati a 3,6 con un margine del dieci per cento.

Gli studenti ripercorrono i passaggi e li trovano tutti corretti. Il guasto, dice Imani Okoro convocata in classe, sta nella tabella.

## I due poteri calorifici {#due}

Le tabelle danno per ogni combustibile due valori, e il metano ne ha uno di 55,5 e uno di 50,0 megajoule per chilogrammo. La differenza sta nello stato in cui si considera l'acqua prodotta dalla combustione:

$$\mathrm{CH_4 + 2\,O_2 \longrightarrow CO_2 + 2\,H_2O} .$$

Se l'acqua si conta come liquida, il calore comprende anche l'entalpia di condensazione del vapore, 44 kilojoule per mole, cioè 88 per le due moli prodotte: è il **potere calorifico superiore**, 890,5 kilojoule per mole, 55,5 megajoule per chilogrammo. Se l'acqua si conta come vapore, quei 88 kilojoule restano nel vapore che esce dal camino: è il **potere calorifico inferiore**, 802,5 kilojoule per mole, 50,0 megajoule per chilogrammo.

Il rapporto fra i due è 0,90: il vapore porta via il dieci per cento dell'energia del metano.

## Dove stava l'errore {#errore}

La stufa del faro è a tiraggio naturale, con il camino che scarica i fumi fuori, caldi e umidi: l'acqua esce come vapore, e l'energia utile è quella del potere calorifico inferiore. Il custode avrebbe dovuto dividere per 50,0, ottenendo 3,62 chilogrammi, invece che per 55,5. Il suo margine del dieci per cento è stato consumato esattamente dal vapore, e sono bastate notti appena più fredde della media per finire la scorta quattro ore prima della fine del turno.

Imani fa notare dove stava davvero il guasto: nell'accoppiamento fra il conto e la tabella, cioè in un numero giusto applicato a un impianto che lavora in un'altra condizione. Chi legge una tabella deve verificare a quale stato dei prodotti si riferisca, come chi legge una resa deve verificare su quale reagente sia calcolata.

## La correzione {#correzione}

La nuova regola del registro distingue le tre stufe della colonia.

| Impianto | Scarico | Potere calorifico da usare |
|---|---|---|
| stufa del faro | fumi caldi al camino | inferiore, 50,0 MJ kg⁻¹ |
| caldaia delle gallerie | condensazione dei fumi | superiore, 55,5 MJ kg⁻¹ |
| fornello da campo | fumi liberi | inferiore, 50,0 MJ kg⁻¹ |

La caldaia delle gallerie recupera il vapore di proposito, perché l'acqua condensata torna all'elettrolizzatore: lì il potere calorifico superiore è quello giusto, ed è anche il motivo per cui quella caldaia ha un rendimento che sembra impossibile a chi lo confronta con il valore inferiore.

## Un controllo di buon senso {#buonsenso}

Tiago propone alla classe una verifica rapida da fare prima di fidarsi di un conto sul combustibile. Si guarda dove va a finire il vapore. Se esce dal camino, l'energia utile è quella inferiore; se viene condensato dentro l'impianto, è quella superiore. Per i combustibili privi d'idrogeno, come il monossido di carbonio o il carbonio puro, i due valori coincidono, perché la loro combustione produce fumi privi d'acqua; il controllo riguarda quindi gli idrocarburi, gli alcoli e l'idrogeno.

Proprio l'idrogeno è il caso estremo, perché tutta la sua combustione produce acqua: il suo potere calorifico superiore vale 141,8 megajoule per chilogrammo e l'inferiore 120,0, con una differenza del quindici per cento. Chi dimensionasse una cella a combustibile con il valore sbagliato sbaglierebbe di quasi un sesto.

## La riga finale {#riga}

Nel registro del faro, sotto l'annotazione nervosa, c'è ora una riga di calcolo rifatto: 420 watt per cinque giorni fanno 181 megajoule, divisi per 50,0 danno 3,62 chilogrammi, più un margine del venti per cento fanno 4,4. Accanto, una nota del custode successivo: «Il margine copre le notti più fredde della media, e un errore di tabella se lo mangia tutto.»

## Lo stesso errore in un altro posto {#altrove}

Imani racconta che la stessa confusione, anni fa, aveva prodotto un errore di segno opposto nel registro della caldaia. Chi compilava il rendiconto mensile usava il potere calorifico inferiore, perché era quello scritto sulla bombola, e otteneva un rendimento della caldaia del 102 per cento, che per mesi fu attribuito a un errore della bilancia del combustibile.

Il rendimento era vero. La caldaia delle gallerie condensa i fumi, e quindi recupera parte dell'energia del vapore: riferito al potere calorifico inferiore, il suo rendimento supera davvero il cento per cento, mentre riferito a quello superiore vale il 92. È la ragione per cui i costruttori di caldaie a condensazione dichiarano rendimenti del 105 o del 108 per cento, numeri che sembrano impossibili e che diventano chiari appena si legge a quale dei due valori siano riferiti.

Tiago ne ricava la regola generale per la classe: un rendimento, come una resa, è un rapporto, e un rapporto senza l'indicazione del denominatore è un numero incompleto. Nel registro della caldaia, da allora, ogni rendimento porta accanto la lettera S o la lettera I.

## Domande {#esercizi}

::: esercizio La scorta giusta [base]
Quanto metano serve per una guardia di sette giorni con una stufa da 500 watt a camino libero, con un margine del venti per cento?
>>> soluzione
L'energia è $500 \times 7 \times 86\,400 = 302$ megajoule; divisi per 50,0 danno 6,05 chilogrammi, che con il margine diventano 7,3.
:::

::: esercizio Il vapore dell'idrogeno [base]
Quanta energia resta nel vapore quando brucia un chilogrammo d'idrogeno, se i due poteri calorifici valgono 141,8 e 120,0 megajoule per chilogrammo?
>>> soluzione
La differenza è 21,8 megajoule, il 15 per cento del valore superiore.
:::

::: esercizio Il rendimento riferito male [base]
Una caldaia a condensazione consegna all'acqua 52,0 megajoule per ogni chilogrammo di metano bruciato. Qual è il suo rendimento riferito al potere calorifico superiore, 55,5? E riferito a quello inferiore, 50,0?
>>> soluzione
Riferito al superiore vale $52{,}0/55{,}5 \approx 94$ per cento; riferito all'inferiore, $52{,}0/50{,}0 = 104$ per cento. Lo stesso impianto, due numeri: senza il denominatore il rendimento non significa nulla.
:::
