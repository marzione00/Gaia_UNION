---
id: m06
titolo: La scala delle velocità
sottotitolo: Dai continenti che si spostano alla luce, diciassette ordini di grandezza di moti uniformi stimati accanto a un meteorite
tipo: stima
livello: applica
minuti: 30
luogo: minore:meteorite
concetti: unità di velocità e conversioni; velocità media; moti uniformi del suono e della luce; moto rettilineo uniforme; modelli e dominio di validità
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafo «Velocità: quanto rapidamente cambia la posizione»; C. DeMets, R. Gordon e D. Argus, Geologically current plate motions, Geophysical Journal International 181 (2010) 1; le stime per il pianeta usano i dati della sua scheda
c-hv: 0.12/(365.25*86400)
c-dv: 0.025/(365.25*86400)
c-gv: 0.11/86400
c-rv: 2*pi*R*1000/(dayH*3600)
c-ov: 2*pi*a*1.496e11/(year*86400)/1000
c-lc: 2*pi*R*1000/299792458
c-rt: 299792458/dv
---
## Un sasso venuto da lontano {#sasso}

Su un pendio di ghiaia vicino alla colonia, Noah Brandt ha trovato un meteorite di ferro grande come un pugno, con la superficie fusa e solcata dall'attrito con l'atmosfera. Il sasso è arrivato sul pianeta a una velocità di parecchi chilometri al secondo. Nello stesso pomeriggio Noah ha filmato una medusa che si muove a un metro e mezzo al secondo e ha letto sul quaderno di Mirela Popescu che il ghiacciaio scorre di undici centimetri al giorno. La domanda gli viene spontanea: fra il moto più lento e il più veloce che si conoscono, quanti ordini di grandezza ci sono?

Rispondere richiede stime, più che misure: per ciascun moto basta l'ordine di grandezza, cioè la potenza di dieci più vicina, e un'idea dell'incertezza.

## Dal più lento {#lenti}

I capelli crescono di circa un centimetro al mese, cioè di una dozzina di centimetri all'anno. Un anno terrestre dura circa $3{,}16 \times 10^7$ secondi, e la velocità di crescita vale circa {{hv}} metri al secondo, qualche miliardesimo. È un moto quasi uniforme su tempi di settimane, e chi si taglia i capelli lo verifica a ogni visita dal barbiere.

Le placche della crosta terrestre si spostano ancora più lentamente. L'oceano Atlantico si allarga di circa due centimetri e mezzo all'anno, perché le placche americane e quelle euroasiatica e africana si allontanano lungo la dorsale medio-atlantica. In metri al secondo sono circa {{dv}}, meno di un miliardesimo. Per un intervallo di un anno il moto è indistinguibile dall'immobilità; su milioni di anni ha aperto un oceano largo migliaia di chilometri.

Il ghiacciaio della colonia, con 0,11 metri al giorno, va a circa {{gv}} metri al secondo: un milione di volte più veloce dei continenti, e un milione di volte più lento di una persona che cammina.

## Le velocità di tutti i giorni {#quotidiane}

Una persona che cammina va a circa 1,4 metri al secondo, la medusa di Noah a 1,5, il trenino della miniera a 6, un rover sulla pista a una decina. Sono le velocità per cui l'intuizione funziona, quelle che si valutano a occhio. Il suono nell'aria del pianeta, a circa 250 metri al secondo, sta già al limite: è troppo veloce per seguirlo, ed è lento abbastanza da farsi aspettare, come il boato del geyser.

## Il pianeta che gira e che corre {#pianeta}

Ogni punto dell'equatore di {{pianeta}} compie un giro in un giorno. Con un raggio di {{R|0}} chilometri e un giorno di {{dayH|1}} ore, la velocità di rotazione all'equatore vale circa {{rv|0}} metri al secondo, più veloce del suono nell'aria del pianeta. Nessuno se ne accorge, perché il suolo, l'aria e i coloni si muovono insieme: è un moto uniforme comune a tutto ciò che sta intorno, e un moto uniforme comune non si percepisce.

Il pianeta, intanto, gira intorno alla sua stella. La sua orbita è quasi circolare, con un raggio di {{a|3}} unità astronomiche, e la percorre in {{year|1}} giorni terrestri. La velocità orbitale vale circa

$$ v = \frac{2\pi a}{T} \approx {{ov|1}}\ \mathrm{km/s} , $$

più di quella della Terra, che percorre la sua orbita a circa 30 chilometri al secondo. Il meteorite di Noah è arrivato a una velocità dello stesso ordine: un corpo che cade sul pianeta da lontano arriva in cima all'atmosfera almeno alla velocità di fuga, circa {{vesc|1}} chilometri al secondo, e spesso molto di più.

## Fino alla luce {#luce}

In cima alla scala c'è la luce, con 299 792 458 metri al secondo. Un raggio di luce farebbe il giro dell'equatore del pianeta in circa {{lc|3}} secondi. Il rapporto fra la velocità della luce e quella dei continenti terrestri vale circa {{rt}}: più di diciassette ordini di grandezza. Su un grafico con una scala lineare, i due estremi non potrebbero stare sullo stesso foglio; servono scale logaritmiche, in cui ogni tacca corrisponde a un fattore dieci.

## Disegnare la scala {#disegnare}

Noah disegna la scala su una striscia di carta lunga diciotto centimetri, con una tacca ogni centimetro. Ogni tacca è una potenza di dieci in metri al secondo: la prima vale $10^{-10}$, la seconda $10^{-9}$, e così via fino a $10^{8}$, circa la velocità della luce. Per collocare una velocità sulla striscia basta calcolarne il logaritmo decimale: i continenti, con circa $8 \times 10^{-10}$ m/s, cadono appena sotto la tacca di $10^{-9}$; il ghiacciaio, con poco più di $10^{-6}$, sta subito sopra la sua tacca; una persona che cammina, con 1,4 m/s, sta poco sopra la tacca dello zero, cioè di 1 m/s.

Su una scala così fatta, la distanza fra due punti misura il rapporto fra le velocità, invece della loro differenza. Il passo di una persona e la corsa di un rover distano meno di un centimetro, perché un rover va meno di dieci volte più veloce di chi cammina; il ghiacciaio e la persona distano sei centimetri, perché il rapporto fra le loro velocità è di un milione. Le scale logaritmiche sono lo strumento naturale quando le grandezze da confrontare si estendono su molti ordini di grandezza, e compaiono nella misura dei suoni in decibel, nell'acidità delle soluzioni e nella luminosità delle stelle.

## Quanto sono incerte queste stime {#incertezza}

Le stime della scala hanno incertezze molto diverse. La velocità della luce è esatta per definizione. Quella dell'orbita è nota a meno dell'eccentricità, piccola. Quella dei capelli varia da persona a persona di un fattore due circa. Quella dei continenti dipende dalla placca: il Pacifico si muove più del doppio dell'Atlantico. Per una scala logaritmica che va da $10^{-9}$ a $10^8$ metri al secondo, nessuna di queste incertezze conta: ogni moto resta nella sua tacca. È il vantaggio delle stime per ordini di grandezza, che permettono confronti affidabili anche con numeri incerti.

## Domande di controllo {#controllo}

::: esercizio Il ghiacciaio e la vita di un colono [base]
Di quanto si sposta il ghiaccio al centro della lingua in ottant'anni terrestri, a 0,11 m al giorno? E la crosta terrestre, a 2,5 cm all'anno?
>>> soluzione
Il ghiaccio: $0{,}11 \times 365{,}25 \times 80 \approx 3200$ m, circa tre chilometri. La crosta: $0{,}025 \times 80 = 2$ m.
:::

::: esercizio Luce e suono [medio]
Quanti ordini di grandezza separano la velocità della luce da quella del suono nell'aria del pianeta? Quanto tempo impiegano luce e suono a percorrere i 300 m della strada diritta della colonia?
>>> soluzione
$3 \times 10^8/250 \approx 1{,}2 \times 10^6$: circa sei ordini di grandezza. La luce impiega un microsecondo, il suono 1,2 s.
:::

::: esercizio Rotazione e orbita [medio]
Quanto vale il rapporto fra la velocità orbitale del pianeta e la sua velocità di rotazione all'equatore? A quanti centimetri di distanza starebbero le due velocità sulla striscia di Noah, con un centimetro per ogni fattore dieci?
>>> soluzione
Il rapporto vale circa ${{ov|1}} \times 1000/{{rv|0}} \approx 82$. Il logaritmo decimale di 82 vale circa 1,9: le due velocità starebbero a circa 1,9 cm di distanza.
:::
