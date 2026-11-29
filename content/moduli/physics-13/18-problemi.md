---
id: m18
titolo: Problemi di orbite su {{pianeta}}
sottotitolo: Quindici problemi su tre livelli, dal periodo di un satellite basso al periodo minimo di un'orbita, passando per l'orbita sincrona, il trasferimento di Hohmann, le ellissi, la massa della stella, l'incontro con la stazione e l'effetto Doppler
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: velocità orbitale circolare; periodo orbitale; terza legge di Keplero; energia di un'orbita circolare; energia di legame; velocità di fuga; orbite ellittiche, paraboliche e iperboliche; orbite basse; orbita sincrona; trasferimento di Hohmann; incontro in orbita
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafo «Esercizi»; problemi originali scritti per questo pianeta
c-gm: g*(R*1000)^2/1e14
c-p1v: sqrt(g*(R*1000)^2/((R+400)*1000))
c-p1t: 2*pi*sqrt(((R+400)*1000)^3/(g*(R*1000)^2))/60
c-p2: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-p4: sqrt(2*g*R*1000)/1000
c-p5t: 2*pi*sqrt((2*R*1000)^3/(g*(R*1000)^2))/60
c-p5g: g/4
c-p6: 500*(g*(R*1000)^2/(2*(R+100)*1000)-g*(R*1000)^2/(2*(R+1000)*1000))/1e6
c-p7a: sqrt(g*(R*1000)^2*(2/((R+300)*1000)-2/(((R+300)+(R+3000))*1000)))-sqrt(g*(R*1000)^2/((R+300)*1000))
c-p7b: sqrt(g*(R*1000)^2/((R+3000)*1000))-sqrt(g*(R*1000)^2*(2/((R+3000)*1000)-2/(((R+300)+(R+3000))*1000)))
c-p7t: p7a+p7b
c-p8p: sqrt(g*(R*1000)^2*(2/((R+200)*1000)-2/(((R+200)+(R+2000))*1000)))
c-p8a: sqrt(g*(R*1000)^2*(2/((R+2000)*1000)-2/(((R+200)+(R+2000))*1000)))
c-p9: a^3/(year/365.25)^2
c-p10: 1.5*2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))*10/(R+100)
c-p10d: p10*sqrt(g*(R*1000)^2/((R+100)*1000))/1000
c-p11: (sqrt(2)-1)*sqrt(g*(R*1000)^2/((R+100)*1000))
c-p12: 1/(2/(R+1000)-(10000^2)/(g*(R*1000)^2)*1000)
c-p12h: 2/(1/(2/(R+1000)-(10000^2)/(g*(R*1000)^2)*1000))-(R+1000)-R
c-p13: sqrt(g*(R*1000)^2/((R+100)*1000))-sqrt(g*(R*1000)^2*(2/((R+100)*1000)-2/((2*R+100)*1000)))
c-p14: 2*pi*sqrt(R*1000/g)/60
c-p15: 400e6*sqrt(g*(R*1000)^2/((R+100)*1000))/299792458/1000
---
## I dati {#dati}

Tutti i problemi usano i dati del pianeta: raggio {{R|0}} km, gravità alla superficie {{g|2}} m/s², parametro gravitazionale $GM \approx {{gm|3}} \times 10^{14}$ m³/s², periodo di rotazione {{dayH|2}} ore. Il pianeta è privo di atmosfera, e i problemi lo trattano come una sfera a strati, trascurando le lune, la stella e lo schiacciamento, salvo dove il testo li richiama.

## Come verificare un risultato {#verifica}

Prima di accettare un numero conviene sottoporlo a tre prove. Le unità: una velocità esce in metri al secondo, un'energia in joule, un periodo in secondi; un'unità sbagliata rivela una formula sbagliata. I confronti: una velocità orbitale sotto la velocità di fuga, un periodo più lungo per un'orbita più alta, un'energia totale negativa per un'orbita legata. I casi limite: un'ellisse con pericentro e apocentro uguali deve ridare il cerchio.

## Livello base {#base}

::: esercizio Il satellite a 400 km [base]
Calcola la velocità e il periodo di un satellite in orbita circolare a 400 km di quota.
>>> soluzione
$v = \sqrt{GM/r}$ con $r = (R + 400)$ km dà $v \approx {{p1v|0}}$ m/s; il periodo $T = 2\pi r/v$ vale circa {{p1t|1}} minuti.
:::

::: esercizio L'orbita sincrona [base]
Ricava il raggio dell'orbita sincrona del pianeta.
>>> soluzione
Dalla terza legge, $r = \sqrt[3]{GM T^2/(4\pi^2)}$ con $T = {{dayH|2}}$ ore: $r \approx {{p2|0}}$ km dal centro.
:::

::: esercizio Nove volte più lontano [base]
Un satellite ha un raggio orbitale nove volte maggiore di un altro. Quante volte più lungo è il suo periodo, e quante volte più bassa la sua velocità?
>>> soluzione
Il periodo cresce come $r^{3/2}$, quindi di $9^{3/2} = 27$ volte; la velocità decresce come $r^{-1/2}$, quindi di 3 volte.
:::

::: esercizio La velocità di fuga [base]
Calcola la velocità di fuga dalla superficie del pianeta.
>>> soluzione
$v_f = \sqrt{2gR} \approx {{p4|2}}$ km/s.
:::

::: esercizio A un raggio di distanza [base]
Un satellite gira su un'orbita circolare a una quota pari al raggio del pianeta. Quanto vale lì il campo gravitazionale, e quanto dura un giro?
>>> soluzione
A distanza $2R$ dal centro il campo è un quarto di quello superficiale, circa {{p5g|2}} m/s². Il periodo, con $r = 2R$, vale circa {{p5t|0}} minuti.
:::

## Livello medio {#medio}

::: esercizio Salire di quota [medio]
Quanta energia serve per portare un satellite di 500 kg da un'orbita circolare a 100 km di quota a una a 1000 km?
>>> soluzione
La differenza fra le energie totali, $GMm/(2r_1) - GMm/(2r_2)$, vale circa {{p6|0}} MJ.
:::

::: esercizio Un trasferimento di Hohmann [medio]
Calcola le due accensioni di un trasferimento di Hohmann da un'orbita circolare a 300 km a una a 3000 km di quota.
>>> soluzione
Con l'equazione dell'energia per l'ellisse di trasferimento, la prima accensione vale circa {{p7a|0}} m/s e la seconda circa {{p7b|0}} m/s, per un totale di circa {{p7t|0}} m/s.
:::

::: esercizio Le velocità di un'ellisse [medio]
Un satellite percorre un'ellisse con pericentro a 200 km e apocentro a 2000 km di quota. Calcola le velocità al pericentro e all'apocentro, e verifica la seconda legge di Keplero.
>>> soluzione
Dall'equazione dell'energia, $v_p \approx {{p8p|0}}$ m/s e $v_a \approx {{p8a|0}}$ m/s. Il rapporto fra le velocità è uguale al rapporto inverso fra le distanze dal centro, $({{R|0}} + 2000)/({{R|0}} + 200)$, come richiede la conservazione del momento angolare.
:::

::: esercizio La massa della stella [medio]
Il pianeta gira attorno alla stella a {{a|3}} unità astronomiche in {{year|1}} giorni. Quanto vale la massa della stella in masse solari?
>>> soluzione
Con le distanze in unità astronomiche e i periodi in anni, la terza legge dà $M = a^3/T^2$ masse solari: circa {{p9|2}}.
:::

::: esercizio Dieci chilometri più in basso [medio]
La navetta percorre un'orbita circolare 10 km sotto la stazione orbitale, che sta a 100 km di quota. Di quanti secondi si accorcia il suo periodo, e di quanto guadagna a ogni giro?
>>> soluzione
Per piccole differenze, $\Delta T/T \approx \tfrac32 \Delta r/r$: il periodo si accorcia di circa {{p10|0}} s. A ogni giro la navetta arriva al punto di partenza circa {{p10|0}} s prima della stazione, e alla velocità orbitale questo anticipo vale circa {{p10d|0}} km lungo l'orbita.
:::

## Livello avanzato {#avanzato}

::: esercizio Fuggire dall'orbita [avanzato]
Quale accensione minima serve alla stazione orbitale, a 100 km di quota, per sfuggire al pianeta?
>>> soluzione
Bisogna portare la velocità da quella circolare a quella di fuga nello stesso punto, cioè moltiplicarla per $\sqrt 2$: l'accensione vale $(\sqrt 2 - 1)v \approx {{p11|0}}$ m/s.
:::

::: esercizio Legato o libero [avanzato]
Un frammento passa a 1000 km di quota con una velocità di 10 km/s, parallela alla superficie. È legato al pianeta? Se sì, quale quota massima raggiunge?
>>> soluzione
La velocità di fuga a quella distanza è circa 10,5 km/s, e il frammento è legato. Dall'equazione dell'energia, $1/a = 2/r - v^2/GM$, il semiasse maggiore vale circa {{p12|0}} km; poiché il frammento si trova al pericentro, l'apocentro vale $2a - r$, a circa {{p12h|0}} km di quota.
:::

::: esercizio Scendere dalla stazione [avanzato]
Una capsula lascia la stazione orbitale a 100 km di quota e frena per entrare in un'ellisse con il pericentro alla superficie del pianeta. Di quanto deve frenare?
>>> soluzione
La velocità all'apocentro dell'ellisse fra $R + 100$ km e $R$, sottratta alla velocità circolare, dà una frenata di circa {{p13|0}} m/s. Sul pianeta senz'aria la capsula arriva al suolo a quasi otto chilometri al secondo, e l'atterraggio richiede una seconda frenata, molto più grande, con i motori.
:::

::: esercizio Il periodo minimo [avanzato]
Mostra che il periodo di un satellite rasente alla superficie di un pianeta sferico dipende soltanto dalla densità media del pianeta, e calcolalo per {{pianeta}}.
>>> soluzione
Con $M = \tfrac43\pi R^3\rho$, $T = 2\pi\sqrt{R^3/GM} = \sqrt{3\pi/(G\rho)}$, in cui il raggio è sparito. Per il pianeta, $T = 2\pi\sqrt{R/g} \approx {{p14|1}}$ minuti, il periodo più breve possibile per un'orbita attorno a {{pianeta}}.
:::

::: esercizio Il Doppler della stazione [avanzato]
La stazione orbitale trasmette a 400 MHz. Qual è il massimo spostamento Doppler che un'antenna a terra può misurare?
>>> soluzione
Lo spostamento è $f v_r/c$, e la velocità radiale è al più la velocità orbitale, raggiunta soltanto in direzione dell'orizzonte: al massimo circa {{p15|1}} kHz. In pratica, per la curvatura della traiettoria vista da terra, il valore misurato è un poco più piccolo.
:::
