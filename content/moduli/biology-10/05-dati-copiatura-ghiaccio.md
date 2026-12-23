---
id: m05
titolo: La copiatura nel ghiaccio
sottotitolo: Rese, lunghezze e precisione misurate nelle vene di salamoia
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: copiatura su stampo; nucleotidi attivati; precisione di copiatura; ribozima polimerasi
fonti: J. Attwater et al., Nature Chemistry 5, 1011 (2013); L. E. Orgel, Critical Reviews in Biochemistry and Molecular Biology 39, 99 (2004); Rilievi del programma sull'RNA della colonia, stagioni 1-4
c-gr: g/9.81
c-co2p: 100*co2
---

La stazione di {{colonia}} tiene l'archivio delle prove di copiatura, ordinato per temperatura, composizione dello stampo e stato dell'acqua.

Quattro stagioni hanno prodotto duecentoquaranta prove con lo stesso protocollo.

## Perché il ghiaccio {#perche}

Quando una salamoia gela, il ghiaccio esclude i soluti, che si raccolgono in vene di liquido fra i cristalli.

| Grandezza | In soluzione a 20 °C | Nelle vene a −15 °C |
|---|---|---|
| volume disponibile | 100 % | 0,9 % |
| concentrazione dei monomeri | 1 mmol/L | 110 mmol/L |
| concentrazione dello stampo | 1 µmol/L | 110 µmol/L |
| velocità di aggiunta per monomero | riferimento | 60 volte minore |
| velocità di idrolisi dello stampo | riferimento | 800 volte minore |
| rapporto fra sintesi e idrolisi | riferimento | 13 volte maggiore |

L'ultima riga è il motivo dell'interesse: il freddo rallenta tutto, e rallenta l'idrolisi molto più della sintesi, quindi il bilancio migliora.

Su {{pianeta}} quelle condizioni esistono in superficie. Con pressione di {{pBar|3}} bar e temperatura media globale di {{Tc|1}} gradi, che alla latitudine delle piane poligonali scende a quattordici sotto zero, il ghiaccio passa ogni giorno dal gelo al disgelo parziale, e le vene di salamoia si formano e si richiudono.

## Le prove di copiatura {#prove}

| Condizione | Stampo | Lunghezza media copiata | Precisione |
|---|---|---|---|
| soluzione, 20 °C | poli-C | 14 | 0,97 |
| soluzione, 20 °C | misto | 5 | 0,89 |
| soluzione, 0 °C | misto | 7 | 0,93 |
| ghiaccio, −7 °C | misto | 19 | 0,96 |
| ghiaccio, −15 °C | misto | 28 | 0,975 |
| ghiaccio, −25 °C | misto | 31 | 0,978 |
| ghiaccio locale, −18 °C | misto | 26 | 0,974 |

La prima riga riproduce il risultato classico di Orgel: su uno stampo di sole citosine la copiatura funziona bene anche in soluzione.

La seconda mostra il crollo su stampi misti, e le righe del ghiaccio mostrano il recupero.

Il guadagno complessivo, dalla seconda alla sesta riga, è di un fattore sei sulla lunghezza e di nove punti percentuali sulla precisione.

La settima riga, ottenuta con salamoia prelevata dalle piane poligonali invece che preparata in laboratorio, coincide con la quinta entro l'incertezza, e questo è il risultato che giustifica il programma locale.

## Perché il freddo migliora la precisione {#precisione}

La precisione dipende dalla differenza di stabilità fra una coppia corretta e una errata.

| Coppia | Energia di appaiamento (kJ/mol) | A −15 °C, rapporto rispetto alla corretta |
|---|---|---|
| G con C, corretta | −13,0 | 1 |
| A con U, corretta | −8,4 | 1 |
| G con U, oscillante | −5,2 | 2,6×10⁻² |
| G con A, errata | −2,1 | 6,2×10⁻³ |
| C con U, errata | −1,8 | 5,4×10⁻³ |

I rapporti della terza colonna si calcolano dal fattore di Boltzmann sulla differenza di energia, e a temperatura minore quelle differenze pesano di più.

$$\frac{K_{\text{errata}}}{K_{\text{corretta}}} = e^{-\Delta\Delta G/(RT)}$$

Per la coppia fra guanina e adenina, con differenza di 10,9 chilojoule per mole, il rapporto passa da $1{,}1\times10^{-2}$ a venti gradi a $6{,}2\times10^{-3}$ a meno quindici.

Il miglioramento è modesto sul singolo appaiamento e si accumula sulla catena: con venti nucleotidi, se la precisione sale da 0,97 a 0,975, la probabilità di copia esatta passa dal 54 al 60 per cento.

## Il limite che resta {#limite}

Le lunghezze copiate restano di qualche decina di nucleotidi, e un ribozima capace di copiare ne richiede almeno settanta.

| Lunghezza richiesta | Funzione | Raggiunta nel ghiaccio |
|---|---|---|
| 12-15 | aptamero minimo | sì |
| 30 | testa di martello | sì |
| 70 | coppia di ribozimi che si copiano | non ancora |
| 90 | nucleo della ligasi di classe I | no |
| 200 | ribozima polimerasi | no |

Le prime due righe sono raggiunte, la terza dista ancora un fattore due, le ultime due restano fuori portata.

Il registro delle copie annota che il ghiaccio ha spostato il confine da cinque a trenta nucleotidi, e che il salto successivo richiede un catalizzatore invece di condizioni migliori.

## La dipendenza dalla temperatura {#arrhenius}

La serie di misure a temperature diverse permette di ricavare l'energia di attivazione della copiatura.

| Temperatura | Velocità misurata | Rapporto con il valore a 4 °C |
|---|---|---|
| +4 °C | 2,40 nucleotidi al giorno | 1,0 |
| −5 °C | 0,82 | 2,9 |
| −15 °C | 0,23 | 10,4 |
| −19 °C | 0,13 | 18,5 |
| −22 °C | 0,086 | 27,9 |

L'adattamento dei dati alla legge di Arrhenius

$$k = A \exp\!\left(-\frac{E_a}{RT}\right)$$

si esegue riportando il logaritmo della velocità contro l'inverso della temperatura assoluta, dove i punti si dispongono su una retta la cui pendenza vale meno l'energia di attivazione diviso la costante dei gas.

Dalla coppia estrema, cioè da +4 e −19 gradi, si ottiene

$$E_a = \frac{R \ln(18{,}5)}{1/254{,}15 - 1/277{,}15} = 74\ \text{kJ/mol}$$

Il valore è coerente con quello atteso per una sostituzione nucleofila su un fosfato attivato, che la letteratura colloca fra sessanta e novanta chilojoule per mole.

La retta ha un'implicazione pratica: fra meno quindici e meno dodici gradi la velocità cresce di metà, quindi spostare i campioni di tre gradi verso l'alto varrebbe quanto allungare di metà la durata dell'esposizione.

La contropartita è la frazione liquida, che a meno dodici gradi sale all'uno e due per cento e diluisce i reagenti di un quarto rispetto a meno quindici.

Il bilancio fra i due effetti è il contenuto della prima raccomandazione della relazione di stagione, e il laboratorio lo ha risolto a favore della temperatura più alta perché la velocità dipende dalla temperatura in modo esponenziale mentre la concentrazione vi dipende in modo quasi lineare.

## Domande {#esercizi}

::: esercizio Il fattore di concentrazione [base]
Se il volume liquido si riduce allo 0,3 per cento, come accade a ventidue gradi sotto zero, di quanto cresce la concentrazione dei soluti?
>>> soluzione
Di un fattore $100/0{,}3 = 333$, quindi una soluzione a una millimole per litro arriva a circa 330 millimoli per litro.
:::

::: esercizio Il bilancio del freddo [medio]
Perché il freddo migliora il rapporto fra sintesi e idrolisi, se rallenta entrambe?
>>> soluzione
Perché le rallenta in misura diversa: la sintesi di sessanta volte e l'idrolisi di ottocento, quindi il rapporto migliora di tredici volte. La differenza viene dalle energie di attivazione, maggiore per l'idrolisi.
:::

::: esercizio Il salto che manca [avanzato]
Il ghiaccio porta la copiatura da cinque a trenta nucleotidi, e un ribozima ne richiede novanta. Perché condizioni migliori non bastano?
>>> soluzione
Perché il limite di lunghezza nella copiatura non catalizzata dipende da due fattori che le condizioni non toccano. Il primo è la processività: ogni aggiunta è un evento indipendente, quindi la probabilità di arrivare a novanta nucleotidi è il prodotto di novanta probabilità, e anche con una resa del novantasette per cento per passo si ottiene un sei per cento complessivo. Il secondo è l'errore: con precisione 0,975 soltanto una copia di novanta nucleotidi su dieci è esatta, e per migliorare la precisione serve un catalizzatore.
:::
