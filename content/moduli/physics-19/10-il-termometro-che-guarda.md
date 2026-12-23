---
id: m10
titolo: Il termometro che guarda
sottotitolo: Strumento studiato sul radiometro di una sonda precipitata e sul pirometro tascabile degli ingegneri, dalla scoperta dell'infrarosso di William Herschel ai bolometri e alle termocamere moderne, sulla legge di Wien, sull'emissività e sull'errore che fa sembrare caldissimo un tubo freddo e lucido
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: irraggiamento termico; calore e temperatura; conduzione termica; convezione
fonti: Libro della galassia, capitolo «Calore e capacità termica», paragrafo «Trasferimento di energia: conduzione, convezione e irraggiamento»; W. Herschel, «Experiments on the refrangibility of the invisible rays of the sun», Philosophical Transactions of the Royal Society 90 (1800)
c-lw: 2898/T
c-ll: 2898/1450
c-ls: 2898/3560
c-rm: 0.1*5.67e-8*303^4+0.9*5.67e-8*T^4
c-ta: ((0.1*5.67e-8*303^4+0.9*5.67e-8*T^4-0.05*5.67e-8*T^4)/(0.95*5.67e-8))^0.25-273.15
c-tb: ((0.95*5.67e-8*303^4+0.05*5.67e-8*T^4-0.05*5.67e-8*T^4)/(0.95*5.67e-8))^0.25-273.15
---
## La sonda {#sonda}

La Bolis Lira scese sul pianeta molti anni prima della colonia, per misurarne il suolo e l'atmosfera. Il suo paracadute si strappò nell'aria densa, che lo frenava con una forza superiore a quella prevista, e la sonda toccò il suolo troppo veloce, piegando le zampe; funzionò per poche settimane, poi il calore ne fuse l'elettronica. Il suo strumento più prezioso era un radiometro a infrarossi, un piccolo cilindro puntato verso il suolo, che misurava la temperatura delle rocce senza toccarle.

Wanjiru Kamau vi porta Lukas Steiner perché nella colonia lo stesso principio è ovunque: ogni tecnico del raffreddamento porta in tasca un pirometro, un termometro a infrarossi che si punta come una torcia e legge la temperatura di un tubo o di una parete in un istante. Wanjiru vuole che Lukas capisca come funziona, e soprattutto quando sbaglia.

## Le radiazioni invisibili {#herschel}

Nel 1800 l'astronomo William Herschel scompose la luce del Sole con un prisma e mise dei termometri con il bulbo annerito nei diversi colori dello spettro. Notò che la temperatura cresceva passando dal violetto al rosso, e che cresceva ancora oltre il rosso, in una zona dove l'occhio non vedeva nulla. Concluse che il Sole emette radiazioni invisibili, che chiamò raggi calorifici: era la scoperta dell'infrarosso.

Nel corso dell'Ottocento si capì che ogni corpo emette radiazione infrarossa, in quantità che cresce rapidamente con la temperatura. Nel 1880 l'americano Samuel Langley inventò il bolometro, un sottile nastro di platino annerito la cui resistenza elettrica cambia quando la radiazione lo scalda, capace di misurare variazioni di temperatura minuscole. Le termocamere moderne usano lo stesso principio con matrici di migliaia di microbolometri, ognuno dei quali è un pixel dell'immagine.

## La legge di Wien {#wien}

Un corpo caldo emette radiazione su un intervallo ampio di lunghezze d'onda, con un massimo a una lunghezza d'onda che dipende dalla temperatura. La legge di spostamento di Wien dice che il massimo cade a

$$\lambda_\text{max} = \frac{b}{T}, \qquad b \approx 2898\ \mu\text{m·K}.$$

Le rocce del pianeta, a {{T|0}} K, emettono il massimo intorno a {{lw|1}} micrometri, nell'infrarosso lontano dal visibile. La lava del lago, a 1450 K, intorno a {{ll|1}} micrometri, nell'infrarosso vicino; per questo appare rossa, perché la coda della sua emissione entra appena nel visibile. La stella, una nana rossa con una superficie di circa 3600 K, ha il massimo intorno a {{ls|2}} micrometri, al confine fra il rosso e l'infrarosso.

I pirometri della colonia misurano la radiazione in una banda fra 8 e 14 micrometri, dove cade il massimo dei corpi a temperatura ambiente e dove l'aria assorbe poco. Dalla potenza ricevuta in quella banda, lo strumento calcola la temperatura.

## Il problema dell'emissività {#emissivita}

Il calcolo richiede un'informazione che lo strumento ignora, l'emissività della superficie. Un corpo nero emette tutta la radiazione prevista dalla sua temperatura; una superficie reale ne emette una frazione $\varepsilon$, e riflette una parte della radiazione che le arriva dall'ambiente. Per le rocce, il legno, la vernice e la pelle l'emissività nell'infrarosso è alta, fra 0,9 e 0,98, e la riflessione conta poco. Per i metalli lucidi è bassissima, intorno a 0,05 o 0,1, e la superficie si comporta come uno specchio.

Il pirometro tascabile è tarato di solito per un'emissività di 0,95. Puntato su una roccia, legge bene. Puntato su un tubo di rame lucido, sbaglia di molto, perché la radiazione che riceve è quasi tutta quella dell'ambiente riflessa dal tubo.

## Il tubo freddo che sembrava caldo {#errore}

Wanjiru mostra a Lukas un caso reale. Un tubo di rame lucido del circuito di raffreddamento, con un'emissività di circa 0,1, porta acqua fresca a 30 °C; intorno, le pareti e l'aria sono a {{Tc|0}} gradi. Il tubo emette poco, il 10 per cento di ciò che emetterebbe un corpo nero a 30 °C, e riflette il 90 per cento della radiazione delle pareti calde.

La radiazione totale che parte dal tubo verso il pirometro, in un'approssimazione che considera tutto lo spettro, vale circa {{rm|0}} W/m². Lo strumento, convinto di guardare una superficie con emissività 0,95, cerca la temperatura che produrrebbe quella radiazione, e legge circa {{ta|0}} °C. Il tubo freddo sembra caldo quasi quanto le pareti.

Il rimedio è semplice: un pezzo di nastro isolante nero sul tubo, con un'emissività vicina a 0,95. Dopo qualche minuto il nastro ha la temperatura del tubo, e il pirometro puntato sul nastro legge circa {{tb|0}} °C, la temperatura giusta. Tutti i tecnici della colonia hanno un rotolo di nastro nero nella cassetta degli attrezzi.

## Cercare le perdite {#perdite}

Con la termocamera, che mostra un'immagine invece di un solo numero, Wanjiru cerca ogni mese le perdite di freddo nelle pareti dei moduli. Dall'esterno le pareti sono alla temperatura dell'aria; dall'interno sono un poco più calde dove l'isolamento è difettoso, perché lì il calore esterno passa più facilmente. Una giunzione mal sigillata fra due pannelli di micelio appare come una linea più chiara nell'immagine, una differenza di un paio di gradi che a occhio sarebbe invisibile. Le pareti di micelio, opache e ruvide, hanno un'emissività alta, e le letture sono affidabili.

## Riassunto {#riassunto}

Herschel scoprì nel 1800 la radiazione infrarossa, e Langley inventò nel 1880 il bolometro per misurarla; le termocamere moderne usano matrici di microbolometri. Ogni corpo irraggia con un massimo alla lunghezza d'onda data dalla legge di Wien, $\lambda_\text{max} = b/T$: i corpi a temperatura ambiente nell'infrarosso intorno ai 10 micrometri, la lava e le stelle a lunghezze d'onda più corte, verso il visibile. Un pirometro deduce la temperatura dalla radiazione ricevuta, assumendo un'emissività; sulle superfici metalliche lucide, che riflettono l'ambiente, l'errore può essere enorme. Un nastro nero risolve il problema. Le termocamere rivelano le perdite d'isolamento come piccole differenze di temperatura.

## Domande di controllo {#controllo}

::: esercizio Il massimo del corpo umano [base]
A quale lunghezza d'onda cade il massimo dell'emissione della pelle umana, a circa 307 K?
>>> soluzione
$\lambda_\text{max} = 2898/307 \approx 9{,}4$ micrometri, nell'infrarosso.
:::

::: esercizio La pentola lucida [medio]
Arjun punta il pirometro su una pentola d'acciaio lucido piena d'acqua bollente, in una cucina a 30 °C. Il pirometro legge una temperatura più alta o più bassa di quella vera?
>>> soluzione
Più bassa. La pentola emette poco, perché ha un'emissività bassa, e riflette la radiazione della cucina, più fredda: il pirometro vede una radiazione minore di quella di un corpo nero alla temperatura della pentola.
:::

::: esercizio Il nastro nero [medio]
Perché bisogna aspettare qualche minuto dopo aver attaccato il nastro nero, prima di misurare?
>>> soluzione
Il nastro deve raggiungere per conduzione la temperatura del tubo. Finché non è in equilibrio con esso, il pirometro misura la temperatura del nastro, ancora vicina a quella dell'ambiente.
:::
