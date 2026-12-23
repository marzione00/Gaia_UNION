---
id: m06
titolo: Quanto brucia la stella
sottotitolo: Stima costruita sulle rovine di un faro radio, in un pomeriggio in cui le nubi lasciano vedere la stella, per ricavare dalla luce che arriva sul pianeta la potenza della stella, l'idrogeno che trasforma ogni secondo, la massa che perde, i neutrini che manda attraverso ogni centimetro quadrato e il tempo che le resta
tipo: stima
livello: applica
minuti: 35
luogo: sito:faro
concetti: catena protone-protone; massa, luminosità e durata delle stelle; neutrini solari e oscillazioni
fonti: Libro della galassia, capitolo «Energia dal nucleo: fusione nelle stelle», paragrafi «La catena protone-protone», «I neutrini solari» e «Massa, luminosità e durata delle stelle»
c-fl: flux*1361
c-lw: fl*4*pi*(a*1.496e11)^2
c-ls: lw/3.828e26
c-hk: lw/(0.00712*2.998e8^2)
c-dm: lw/2.998e8^2
c-nu: 2*lw/(26.7*1.602e-13)
c-nf: nu/(4*pi*(a*1.496e11)^2)/1e4
c-rt: nf/6.5e10
c-ms: a^3/(year/365.25)^2
c-tl: 0.1*ms*1.989e30/hk/3.156e16
---
## Sul crinale di Liri {#liri}

Il faro radio di Liri guidava le navi della prima spedizione verso il sito di {{colonia}}, a mezzo chilometro dalla base. Dieci anni fa la sua torre è crollata, quando la colonia aveva già acceso il proprio faro e nessuno l'aveva più riparato, e oggi ne restano i tralicci piegati sul crinale. Lucrezia Gandolfi, la fisica che costruisce un rivelatore di antineutrini nella miniera, vi sale con Albertina Quaglieri in un pomeriggio in cui il vento ha aperto le nubi. Il disco della stella, visto attraverso un filtro, è quasi due volte e mezzo più largo di quello del Sole visto dalla Terra. Lucrezia propone una stima in cinque passi: quanta potenza emette la stella, quanto idrogeno brucia, quanta massa perde, quanti neutrini manda e quanto tempo le resta.

## La potenza della stella {#potenza}

Il primo passo usa la misura più semplice. Sopra le nubi, perpendicolarmente ai raggi, la stella porta circa {{fl|0}} watt su ogni metro quadrato, {{flux|2}} volte quello che la Terra riceve dal Sole. Questa potenza si distribuisce su una sfera di raggio pari alla distanza del pianeta, circa {{a|3}} unità astronomiche, cioè $7{,}5\cdot10^{10}$ metri. Moltiplicando il flusso per la superficie della sfera si ottiene la luminosità:
$$L=4\pi d^2F\approx{{lw}}\ \text{W},$$
circa {{ls|2}} volte quella del Sole.

## L'idrogeno e la massa {#idrogeno}

Il secondo passo usa la fusione. Trasformando l'idrogeno in elio, la stella converte in energia circa lo 0,71% della massa dell'idrogeno. Per produrre {{lw}} watt deve quindi bruciare ogni secondo
$$\frac{L}{0{,}0071\,c^2}\approx{{hk}}\ \text{kg}$$
d'idrogeno, più di un miliardo di tonnellate al secondo, il doppio del Sole. Albertina osserva che è come se ogni secondo sparisse nel nucleo della stella una montagna di idrogeno, e Lucrezia corregge: l'idrogeno non sparisce, diventa elio, e soltanto la massa che corrisponde all'energia irradiata si perde. Il terzo passo calcola proprio questa:
$$\frac{L}{c^2}\approx{{dm}}\ \text{kg al secondo},$$
più di otto milioni di tonnellate al secondo. Albertina rifà il conto per un anno del pianeta e trova circa novantamila miliardi di tonnellate. Lucrezia la invita a confrontarlo con la massa della stella, circa $2{,}3\cdot10^{30}$ chilogrammi: in un miliardo di anni la stella perde per irraggiamento circa un decimillesimo della sua massa.

## I neutrini {#neutrini}

Il quarto passo interessa Lucrezia più di tutti. Ogni catena di fusione, protone-protone o del carbonio, produce due neutrini ogni 26,7 MeV liberati. La stella ne emette quindi circa
$$\frac{2L}{26{,}7\ \text{MeV}}\approx{{nu}}$$
al secondo. Alla distanza del pianeta attraversano ogni centimetro quadrato circa {{nf}} neutrini al secondo, circa {{rt|1}} volte il flusso che attraversa la Terra. Passano attraverso le nubi, le rocce, i corpi e l'intero pianeta quasi senza fermarsi, di giorno e di notte, perché per loro il pianeta è trasparente. Lucrezia spiega che il suo rivelatore, una vasca di liquido scintillante in fondo alla miniera, è troppo piccolo per contare i neutrini della stella con sicurezza: i loro segnali somigliano a quelli della radioattività delle rocce. Per ora il prototipo misura il fondo radioattivo della miniera, e la colonia discute una vasca più grande da mettere accanto alla centrale, dove gli antineutrini del reattore sono molto più numerosi.

## Il tempo che resta {#tempo}

L'ultimo passo stima la durata. Dalla terza legge di Keplero la stella ha circa {{ms|2}} masse solari, cioè circa $2{,}3\cdot10^{30}$ chilogrammi. Soltanto il nucleo, circa un decimo della massa, è abbastanza caldo da fondere l'idrogeno, e la stella lascerà la sequenza principale quando l'avrà esaurito. Dividendo l'idrogeno del nucleo per il ritmo di consumo, Albertina trova circa {{tl|1}} miliardi di anni. Lucrezia commenta che la stima ignora che la luminosità cresce lentamente con l'età e che il nucleo convettivo della stella rimescola un po' d'idrogeno in più; i modelli completi danno un risultato dello stesso ordine. Un meteorite di un altro pianeta del sistema suggerisce che la stella abbia circa tre miliardi di anni. Le restano quindi alcuni miliardi di anni di vita tranquilla, più di quanti ne servano a qualunque progetto della colonia.

Scendendo dal crinale, Albertina riassume i cinque numeri: due volte la luminosità del Sole, un miliardo di tonnellate d'idrogeno al secondo, otto milioni di tonnellate di massa persa al secondo, alcune centinaia di miliardi di neutrini per centimetro quadrato al secondo e sei miliardi di anni di vita.

## Il confronto con il Sole {#sole}

Albertina vuole sapere quanto questi numeri si discostino da quelli del Sole. Lucrezia li mette in fila. Il Sole irradia $3{,}83\cdot10^{26}$ watt, fonde circa seicento milioni di tonnellate d'idrogeno al secondo e perde per irraggiamento circa quattro milioni di tonnellate di massa al secondo; emette circa $1{,}8\cdot10^{38}$ neutrini al secondo, e sulla Terra ne arrivano circa 65 miliardi per centimetro quadrato al secondo. La stella del sistema fa tutto questo circa due volte più in fretta, e i suoi neutrini arrivano sul pianeta quasi otto volte più numerosi: il pianeta le sta a circa metà della distanza fra la Terra e il Sole, e il flusso cresce come l'inverso del quadrato della distanza.

Lucrezia aggiunge una perdita di massa che la stima ha trascurato. Ogni stella soffia nello spazio un vento di particelle cariche: il Sole perde così poco più di un miliardo di chilogrammi al secondo, circa un terzo di quello che perde per irraggiamento. Il vento della stella del sistema è ancora poco noto, e il pianeta, privo di campo magnetico e di aurore ai poli, offre pochi indizi per seguirlo. Albertina propone che il prossimo radiometro della colonia porti anche un rivelatore di particelle.

## Che cosa resta incerto {#incerto}

Lucrezia chiude elencando ciò che la stima lascia incerto. La luminosità è nota bene, perché cinque colonie la misurano in modi indipendenti. La frazione di massa che si converte in energia, lo 0,71%, è nota con precisione dalle masse dei nuclei. Molto meno sicura è la frazione della massa che la stella riuscirà a bruciare prima di lasciare la sequenza principale: un decimo è il valore del Sole, e per una stella con un nucleo convettivo potrebbe essere un po' di più. La durata calcolata è quindi una stima con un'incertezza di qualche decina per cento, sufficiente per dire che la stella è a metà della sua vita.

## Domande di controllo {#controllo}

::: esercizio La luminosità [base]
Con un flusso di {{fl|0}} W/m² a una distanza di $7{,}54\times10^{10}$ m, quanto vale la luminosità della stella? Con $L_\odot=3{,}83\times10^{26}$ W, quante luminosità solari sono?
>>> soluzione
$L=4\pi(7{,}54\times10^{10})^2\times{{fl|0}}\approx{{lw}}$ W, circa {{ls|2}} luminosità solari.
:::

::: esercizio La massa persa [base]
Quanta massa perde la stella ogni secondo? E in un anno terrestre, di $3{,}156\times10^7$ s?
>>> soluzione
$L/c^2\approx{{dm}}$ kg al secondo; in un anno circa $2{,}6\times10^{17}$ kg.
:::

::: esercizio I neutrini attraverso una mano [medio]
Quanti neutrini della stella attraversano ogni secondo una mano di 100 cm² tenuta al sole sul pianeta? E di notte, con il pianeta in mezzo?
>>> soluzione
Circa $100\times{{nf}}$, cioè qualche decina di migliaia di miliardi al secondo. Di notte quasi lo stesso numero, perché i neutrini attraversano il pianeta quasi senza essere assorbiti.
:::

::: esercizio Il vento e la luce [medio]
Se il vento della stella portasse via un miliardo di chilogrammi al secondo, quale frazione della perdita totale di massa sarebbe, sommata a quella per irraggiamento, {{dm}} kg al secondo?
>>> soluzione
$10^9/(10^9+{{dm}})\approx0{,}11$: circa un nono della perdita totale.
:::
