---
id: m18
titolo: Problemi di fluidi su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dalla pressione sul fondo di una vasca alla potenza di una pompa, passando per i barometri, la pressa idraulica, la continuità, il getto di Torricelli, il contatore di Venturi, il tubo di Pitot, la diga, il numero di Reynolds, il colpo d'ariete e il sifone
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: pressione; legge di Stevino; pressione assoluta e relativa; manometri e barometri; pressione atmosferica; principio di Pascal; macchine idrauliche; portata ed equazione di continuità; equazione di Bernoulli; effetto Venturi; velocità di efflusso; numero di Reynolds; viscosità
fonti: Libro della galassia, capitolo «Fluidi e pressione», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-p1r: 1000*g*3/1000
c-p1a: (pPa+1000*g*3)/1e5
c-p2: 1020*g*4*0.06
c-p3w: pPa/(1000*g)
c-p3m: pPa/(13534*g)*1000
c-p4f: 900*g*3/300
c-p4d: 10*300/3/100
c-p5a: 0.0003/(pi*0.01^2)
c-p5b: 0.0003/(pi*0.0025^2)
c-p6v: sqrt(2*g*3)
c-p6q: 0.6*pi*0.01^2*sqrt(2*g*3)*1000
c-p7a: 0.015/(pi*0.05^2)
c-p7b: 0.015/(pi*0.025^2)
c-p7: 0.5*1000*((0.015/(pi*0.025^2))^2-(0.015/(pi*0.05^2))^2)/1000
c-p8: sqrt(2*500/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-p9h: 8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000
c-p9: pBar*exp(-2/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000))
c-p10: 2*pPa/(1020*g)
c-p11: 1000*g*15^2/2*40/1e6
c-p12: 1060*0.3*0.025/0.0035
c-p13: 1000*400*2/1e5
c-p14: 1000*g*0.005*30/0.7/1000
c-p15h: (pPa-3000)/(1000*g)
c-p15v: sqrt(2*g*2)
---
## I dati {#dati}

I problemi usano i dati del pianeta: gravità {{g|2}} m/s², pressione dell'aria al suolo {{pBar|3}} bar, densità dell'aria circa {{ra|2}} kg/m³, temperatura media {{Tc|0}} °C. Dove non è detto altrimenti, l'acqua dolce ha densità 1000 kg/m³, l'acqua del porto 1020 kg/m³, il mercurio 13 534 kg/m³; la viscosità dell'acqua vale circa 0,9 millesimi di pascal per secondo, e la sua pressione di vapore circa 3 kPa.

## Come verificare un risultato {#verifica}

Tre controlli aiutano a scovare gli errori. Il primo riguarda le unità: le pressioni escono in pascal se si usano metri, chilogrammi e secondi, e conviene convertirle in bar soltanto alla fine. Il secondo riguarda il tipo di pressione: per una forza su una parete con l'aria dall'altra parte serve la pressione relativa, per un gas la pressione assoluta. Il terzo riguarda i confronti: un risultato va sempre messo accanto a un numero noto, come i dodici metri e mezzo del barometro ad acqua o il bar dell'aria.

## Livello base {#base}

::: esercizio Il fondo della vasca [base]
Una vasca contiene acqua dolce alta 3 metri. Calcola la pressione relativa e quella assoluta sul fondo.
>>> soluzione
La pressione relativa vale $\rho g h \approx {{p1r|1}}$ kPa; quella assoluta, aggiungendo la pressione dell'aria, circa {{p1a|2}} bar.
:::

::: esercizio L'oblò del porto [base]
Un oblò di 20 per 30 centimetri ha il centro 4 metri sotto il pelo dell'acqua del porto. Con quale forza netta lo spinge l'acqua, se all'interno c'è aria alla pressione atmosferica?
>>> soluzione
$F = \rho g h A = 1020 \times {{g|2}} \times 4 \times 0{,}06 \approx {{p2|0}}$ N.
:::

::: esercizio Due barometri [base]
Quanto sono alte, sul pianeta, la colonna di un barometro ad acqua e quella di un barometro a mercurio?
>>> soluzione
$h = p/(\rho g)$: circa {{p3w|2}} m per l'acqua e circa {{p3m|0}} mm per il mercurio.
:::

::: esercizio Il ponte dell'officina [base]
Un ponte idraulico ha i pistoni di 3 cm² e 300 cm². Con quale forza bisogna spingere il pistone piccolo per sollevare un carico di 900 kg, e di quanto deve scendere per sollevarlo di 10 cm?
>>> soluzione
$F_1 = mg\,A_1/A_2 \approx {{p4f|0}}$ N. Il pistone piccolo deve scendere di $10 \times 300/3$ cm, cioè di {{p4d|0}} metri, divisi in molti colpi di pompa.
:::

::: esercizio Il pollice sul tubo [base]
Un tubo da giardino di 2 cm di diametro porta 0,3 litri al secondo. Quanto vale la velocità dell'acqua nel tubo, e quanto all'uscita di un ugello di 5 millimetri?
>>> soluzione
Nel tubo $v = Q/A \approx {{p5a|2}}$ m/s; nell'ugello, con una sezione sedici volte più piccola, circa {{p5b|1}} m/s.
:::

## Livello medio {#medio}

::: esercizio Il foro nella cisterna [medio]
Una cisterna ha un foro di 2 cm di diametro 3 metri sotto la superficie. Calcola la velocità del getto e la portata, con un coefficiente di efflusso di 0,6.
>>> soluzione
$v = \sqrt{2gh} \approx {{p6v|2}}$ m/s; $Q = 0{,}6 \times \pi \times 0{,}01^2 \times v \approx {{p6q|2}}$ litri al secondo.
:::

::: esercizio Il contatore di Venturi [medio]
In un tubo di 10 cm di diametro scorrono 15 litri d'acqua al secondo; una strozzatura riduce il diametro a 5 cm. Calcola le due velocità e la differenza di pressione.
>>> soluzione
Le velocità sono circa {{p7a|2}} m/s e {{p7b|2}} m/s. Per Bernoulli, $\Delta p = \tfrac12\rho(v_2^2 - v_1^2) \approx {{p7|1}}$ kPa.
:::

::: esercizio Il drone e il Pitot [medio]
Il tubo di Pitot di un drone misura una pressione dinamica di 500 Pa. Quanto vale la sua velocità rispetto all'aria del pianeta?
>>> soluzione
$v = \sqrt{2 \times 500/\rho} \approx {{p8|1}}$ m/s.
:::

::: esercizio In cima alla montagna [medio]
Con un'altezza di scala di circa {{p9h|1}} km, quale pressione si misura a 2000 metri di quota, trascurando la variazione di temperatura?
>>> soluzione
$p = p_0 e^{-z/H} \approx {{p9|3}}$ bar.
:::

::: esercizio Tre volte la pressione [medio]
A quale profondità, nell'acqua del porto, la pressione assoluta è tripla di quella in superficie?
>>> soluzione
Serve una pressione relativa doppia di quella dell'aria: $h = 2p_\text{atm}/(\rho g) \approx {{p10|1}}$ m.
:::

## Livello avanzato {#avanzato}

::: esercizio La diga del canale [avanzato]
Una paratia larga 40 metri trattiene acqua dolce alta 15 metri. Calcola la forza totale e la quota del suo punto di applicazione.
>>> soluzione
$F = \tfrac12\rho g h^2 W \approx {{p11|1}}$ MN, applicata a un terzo dell'altezza dal fondo, cioè a 5 metri.
:::

::: esercizio Il sangue nell'aorta [avanzato]
Il sangue, con densità 1060 kg/m³ e viscosità 3,5 millesimi di pascal per secondo, scorre nell'aorta, di 2,5 cm di diametro, a una velocità media di 0,3 m/s. Calcola il numero di Reynolds e commenta il risultato.
>>> soluzione
$\text{Re} = \rho v D/\eta \approx {{p12|0}}$, vicino alla soglia della turbolenza. Nell'aorta il flusso, pulsante, diventa in parte turbolento nei momenti di velocità massima.
:::

::: esercizio Il colpo d'ariete [avanzato]
In una condotta di plastica, dove l'onda di pressione viaggia a 400 m/s, l'acqua scorre a 2 m/s. Quale sovrapressione produce la chiusura istantanea di una valvola?
>>> soluzione
Con la formula di Žukovskij, $\Delta p = \rho a \Delta v = 1000 \times 400 \times 2$ Pa, circa {{p13|0}} bar.
:::

::: esercizio La pompa del tetto [avanzato]
Una pompa deve sollevare 5 litri d'acqua al secondo a un serbatoio 30 metri più in alto, con un rendimento del 70%. Quale potenza elettrica assorbe?
>>> soluzione
$P = \rho g Q h/\eta = 1000 \times {{g|2}} \times 0{,}005 \times 30/0{,}7 \approx {{p14|2}}$ kW.
:::

::: esercizio Il sifone [avanzato]
Un sifone travasa acqua da una vasca a un'altra più bassa. Fino a quale altezza sopra la superficie della vasca alta può salire il tubo, al massimo, e con quale velocità esce l'acqua se l'uscita sta 2 metri sotto quella superficie?
>>> soluzione
Nel punto più alto la pressione deve restare sopra quella di vapore: $h_\text{max} = (p_\text{atm} - p_\text{vap})/(\rho g) \approx {{p15h|1}}$ m, meno nella pratica. La velocità d'uscita, per Torricelli, vale $\sqrt{2g \times 2} \approx {{p15v|2}}$ m/s, trascurando l'attrito.
:::
