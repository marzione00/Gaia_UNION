---
id: m12
titolo: Cinque colonie, una stella
sottotitolo: Dati raccolti accanto ai resti di una sonda atmosferica, che prima di scendere misurò la luce della stella sopra le nubi, e confrontati con quelli delle altre quattro colonie del sistema, per verificare la legge dell'inverso del quadrato, ricavare dalla terza legge di Keplero la massa della stella e dalla luminosità il suo raggio, e mettere alla prova la relazione fra massa e luminosità
tipo: dati
livello: applica
minuti: 40
luogo: sito:sonda
concetti: massa, luminosità e durata delle stelle; struttura interna delle stelle
fonti: Libro della galassia, capitolo «Energia dal nucleo: fusione nelle stelle», paragrafo «Massa, luminosità e durata delle stelle»; i dati delle colonie del sistema sono quelli dei rispettivi pianeti
c-m: a^3/(year/365.25)^2
c-l: flux*a^2
c-al: ln(l)/ln(m)
c-rs: sqrt(l)/(6180/5772)^2
c-t: 10*m/l
---
## La sonda Raver {#raver}

La sonda Raver fu lanciata da {{colonia}} per studiare l'atmosfera del pianeta. Quindici anni fa perse il contatto e scese con il paracadute, misurando pressione e temperatura fino al suolo, dove registrò 30,4 bar e 84 gradi. Prima della discesa, in orbita, il suo radiometro aveva misurato per settimane la luce della stella sopra le nubi. Eleonora Bassignana è venuta con Albertina Quaglieri a recuperare la memoria del radiometro, e ne ha estratto il valore medio: {{flux|3}} volte il flusso che la Terra riceve dal Sole. Attorno alla stessa stella orbitano altri quattro pianeti abitati, e le loro colonie si scambiano i dati per ponte radio. Eleonora ha raccolto in una tabella il raggio dell'orbita, il periodo e il flusso di tutti e cinque.

## I dati {#dati}

| colonia | raggio dell'orbita (UA) | periodo (giorni) | flusso (Terra = 1) |
|---|---|---|---|
| {{colonia}} | 0,504 | 120,2 | 7,689 |
| Portus Ararel | 0,944 | 308,4 | 2,188 |
| Statio Oratenca | 1,471 | 600,1 | 0,901 |
| Nova Ravadu | 1,628 | 698,4 | 0,736 |
| Portus Sepa | 1,819 | 824,8 | 0,589 |

## La legge dell'inverso del quadrato {#quadrato}

Il primo controllo riguarda il flusso. Se la stella emette in tutte le direzioni e lo spazio fra i pianeti non assorbe la luce, il flusso diminuisce come l'inverso del quadrato della distanza, e il prodotto del flusso per il quadrato del raggio deve essere lo stesso per tutti. Albertina lo calcola: 1,953 per {{colonia}}, 1,950 per Portus Ararel, 1,950 per Statio Oratenca, 1,951 per Nova Ravadu, 1,949 per Portus Sepa. Le differenze sono di due parti su mille, comparabili con gli errori dei radiometri. Con il flusso misurato in unità terrestri e la distanza in unità astronomiche, quel prodotto è proprio la luminosità della stella in luminosità solari: {{l|2}}.

## La massa della stella {#massa}

Il secondo controllo usa la terza legge di Keplero. Per un pianeta che orbita attorno a una stella molto più massiccia di lui, con il raggio dell'orbita $a$ in unità astronomiche e il periodo $P$ in anni, la massa della stella in masse solari vale $M=a^3/P^2$. Albertina converte i periodi in anni dividendo per 365,25 e calcola: 1,182 per {{colonia}}, 1,180 per Portus Ararel, 1,179 per Statio Oratenca, 1,180 per Nova Ravadu e per Portus Sepa. Cinque pianeti, cinque orbite diverse, la stessa massa: circa 1,18 masse solari. Eleonora osserva che le piccole differenze vengono dagli arrotondamenti dei periodi e dalla massa dei pianeti stessi, trascurata nella formula.

## Massa e luminosità {#relazione}

Il terzo passo mette alla prova la relazione fra massa e luminosità. Se $L\propto M^\alpha$, con $L$ e $M$ in unità solari si ha $\alpha=\ln L/\ln M$. Con i numeri della stella, $\alpha=\ln{{l|2}}/\ln{{m|3}}\approx{{al|1}}$. Il valore cade nell'intervallo che la teoria prevede per stelle poco più massicce del Sole, fra 3,5 e 4,5. Per misurare una legge serve più di una stella, ricorda Eleonora: sulla Terra la relazione si ricava da centinaia di stelle doppie, le cui masse si ottengono dalle orbite reciproche. Ma l'accordo è un buon segno.

## Il raggio e la durata {#raggio}

Dalla luminosità e dalla temperatura superficiale, misurata dallo spettro, 6180 kelvin, si ricava il raggio con la legge di Stefan e Boltzmann. In unità solari, con il Sole a 5772 kelvin,
$$\frac{R}{R_\odot}=\sqrt{\frac{L}{L_\odot}}\left(\frac{T_\odot}{T}\right)^2\approx{{rs|2}}.$$
La stella è un quinto più grande del Sole e quasi due volte più luminosa. La sua durata sulla sequenza principale, stimata come dieci miliardi di anni per il rapporto fra massa e luminosità, vale circa {{t|1}} miliardi di anni. Albertina ricorda che un meteorite caduto su Portus Ararel, datato con il renio e l'osmio, ha dato al sistema circa tre miliardi e duecento milioni di anni: la stella ha percorso poco più di metà della sua vita tranquilla.

## Che cosa dice la sonda {#sonda}

Eleonora chiude con una riflessione sulla misura della sonda. Il valore di {{flux|3}} è stato misurato sopra le nubi; al suolo, sotto uno strato di nubi che rimanda nello spazio quasi tre quarti della luce e trenta bar d'aria, arriva molto meno. La luminosità della stella si misura soltanto fuori dall'atmosfera, ed è per questo che ogni colonia del sistema, prima o poi, ha lanciato un radiometro in orbita. Albertina conserva la memoria della sonda: i dati di quindici anni fa, confrontati con quelli di oggi, diranno se la stella cambia.

## La stella fra le altre {#altre}

Eleonora confronta la stella del sistema con due stelle vicine al Sole, studiate da decenni. Alfa Centauri A, la più brillante del sistema stellare più vicino, ha circa 1,1 masse solari e circa 1,5 volte la luminosità del Sole; Procione A, nel Cane Minore, ha circa 1,5 masse solari e circa sette volte la luminosità del Sole, ma è un po' più evoluta, già vicina a lasciare la sequenza principale. La stella della colonia, con 1,18 masse solari e 1,95 luminosità solari, cade fra le due, più vicina ad Alfa Centauri A. Albertina calcola l'esponente per Alfa Centauri A, $\ln1{,}5/\ln1{,}1\approx4{,}3$, e trova un valore simile a quello della stella del sistema.

Eleonora ricorda che le masse di quelle stelle si conoscono perché sono stelle doppie: Alfa Centauri A e B si girano attorno in circa ottant'anni, e la loro orbita, con la terza legge di Keplero, dà la somma delle masse. Il sistema della colonia offre qualcosa di meglio di una stella doppia, cinque pianeti con le loro orbite, e per questo la massa della stella è nota con tanta precisione.

## L'età dalla rotazione {#rotazione}

Albertina chiede se si possa misurare l'età della stella senza meteoriti. Eleonora indica un metodo ancora approssimativo. Le stelle simili al Sole nascono ruotando in fretta e rallentano con l'età, perché il loro vento, trattenuto dal campo magnetico, porta via momento angolare. Nel 1972 Andrew Skumanich trovò che la velocità di rotazione diminuisce all'incirca come la radice quadrata dell'età. Le macchie che l'osservatorio della colonia vede sul disco della stella, seguite per settimane, ne darebbero il periodo di rotazione, e con quel periodo una stima dell'età. Per le stelle un po' più calde del Sole la regola funziona meno bene, e Eleonora considera il metodo un controllo, da affiancare alla datazione del meteorite.

## Domande di controllo {#controllo}

::: esercizio La luminosità [base]
Calcolate il prodotto del flusso per il quadrato del raggio dell'orbita per Statio Oratenca e per Portus Sepa.
>>> soluzione
$0{,}901\times1{,}471^2\approx1{,}950$; $0{,}589\times1{,}819^2\approx1{,}949$.
:::

::: esercizio La massa [base]
Con i dati di {{colonia}}, calcolate la massa della stella con la terza legge di Keplero.
>>> soluzione
$P=120{,}2/365{,}25\approx0{,}3291$ anni; $M=0{,}504^3/0{,}3291^2\approx0{,}1280/0{,}1083\approx{{m|2}}$ masse solari.
:::

::: esercizio La previsione con la potenza 3,5 [medio]
Quale luminosità prevederebbe la relazione $L=M^{3{,}5}$ per una stella di 1,18 masse solari? Di quanto differisce dalla misura?
>>> soluzione
$1{,}18^{3{,}5}\approx1{,}78$, circa il 9% meno di 1,95 misurato: l'esponente della stella è un po' più alto di 3,5.
:::

::: esercizio Il raggio dalla luminosità [avanzato]
Verificate il raggio della stella: con $L=1{,}95\,L_\odot$ e $T=6180$ K, quanto vale $R/R_\odot$, sapendo che per il Sole $T_\odot=5772$ K?
>>> soluzione
$R/R_\odot=\sqrt{1{,}95}\times(5772/6180)^2\approx1{,}396\times0{,}872\approx1{,}22$.
:::
