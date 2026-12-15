---
id: m12
titolo: Quante molecole in un cratere
sottotitolo: Stima di Fermi della quantità d'acqua di un cratere in ombra, in tonnellate, in moli e in molecole, e di quanto durerebbe alla colonia
tipo: stima
livello: base
minuti: 25
luogo: minore:meteorite, raro:masso
concetti: ordini di grandezza; conversioni fra massa, moli e particelle; quantità di sostanza; massa molare; cifre significative nei calcoli molari
fonti: D. A. Paige e altri, Diviner lunar radiometer observations of cold traps in the Moon's south polar region, Science 330 (2010) 479-482, per le trappole fredde in ombra perenne; A. Colaprete e altri, Detection of water in the LCROSS ejecta plume, Science 330 (2010) 463-468; Libro della galassia, capitolo «Mole e quantità di sostanza»; le dimensioni del deposito e la frazione di ghiaccio sono ipotesi dichiarate
c-r: 500
c-ar: pi*r^2
c-h: 2
c-vol: ar*h
c-fi: 0.3
c-mice: vol*fi*920
c-n: mice*1000/18.015
c-nm: n*6.02214076e23
c-use: 60e3
c-rec: 0.1
c-net: use*rec+40e3
c-yrs: mice/net
c-yrsp: yrs*365.25/year
---
## La domanda {#domanda}

Vicino a un masso scuro che i coloni chiamano «il meteorite», per la sua forma e per una leggenda che nessuno ha mai verificato, Elio Sartori ferma il veicolo e indica il cratere che si apre poco più avanti. Il fondo, largo circa un chilometro, è sempre in ombra rispetto alla luce diretta della stella e resta a temperature così basse che il ghiaccio vi si conserva da milioni di anni. Uno studente chiede quanta acqua ci sia in quel cratere. Elio risponde con un'altra domanda: quanta ne servirebbe per scrivere il numero delle sue molecole? La stima che segue dà entrambe le risposte, con ipotesi dichiarate e numeri arrotondati.

## Le ipotesi {#ipotesi}

1. Il fondo del cratere in ombra perenne è un disco di circa {{r|0}} metri di raggio, cioè circa {{ar|0}} metri quadrati.
2. Il regolito ghiacciato utile si estende fino a circa {{h|0}} metri di profondità; sotto, le misure con il radar mostrano roccia compatta.
3. Il ghiaccio occupa circa il {{fi|1}} del volume del regolito ghiacciato, cioè il 30%; il resto sono granelli di roccia e spazi vuoti. Il ghiaccio ha una densità di circa 920 chilogrammi per metro cubo.
4. La colonia consuma ogni anno terrestre circa {{use|0}} chilogrammi d'acqua per bere, cucinare, lavare e irrigare, e ne recupera il 90% con il riciclo; in più elettrolizza circa 40 tonnellate all'anno per l'ossigeno e l'idrogeno, che non tornano in acqua utilizzabile.

## Il calcolo {#calcolo}

Il volume del regolito ghiacciato è di circa {{vol|0}} metri cubi. Il ghiaccio ne occupa il 30%, con una massa di circa

$$m \approx {{vol|0}}\un{m^3} \times 0{,}3 \times 920\un{kg/m^3} \approx {{mice}}\un{kg} ,$$

cioè circa {{mice}} chilogrammi, più di quattrocentomila tonnellate. Dividendo per la massa molare dell'acqua si ottengono circa {{n}} moli, e moltiplicando per il numero di Avogadro circa {{nm}} molecole. Un numero di trentacinque cifre: per scriverlo per esteso servirebbe una riga intera di questa pagina.

## Quanto dura {#durata}

Il consumo netto della colonia, cioè l'acqua che esce dal ciclo e va sostituita con ghiaccio nuovo, è la somma della parte persa dal riciclo e dell'acqua elettrolizzata: circa {{net|0}} chilogrammi all'anno. Il ghiaccio del cratere basterebbe quindi per circa {{yrs|0}} anni terrestri, cioè circa {{yrsp|0}} anni del pianeta. Il riciclo fa la differenza: senza recupero, la colonia consumerebbe ogni anno circa 100 tonnellate, e il cratere durerebbe meno della metà.

La stima mostra anche dove stanno le incertezze. La frazione di ghiaccio nel regolito, il 30%, è il dato più incerto: le misure fatte da orbita sulla Luna, per esempio, suggeriscono nei crateri polari concentrazioni che vanno da pochi per cento a qualche decina, e la stessa incertezza riguarda {{pianeta}}. Anche lo spessore utile, due metri, è un'ipotesi: un cratere antico può aver accumulato ghiaccio per decine di metri, uno giovane per pochi decimetri. Un errore di un fattore due su ciascuno dei due dati si moltiplica, e la massa di ghiaccio potrebbe essere da un quarto a quattro volte quella stimata.

## Che cosa dice la stima {#conclusione}

Anche nell'ipotesi più prudente il cratere contiene acqua per oltre duemila anni di vita della colonia, al ritmo attuale. Il risultato resta una stima: serve a decidere se valga la pena di investire in una campagna di carotaggi per misurare davvero la frazione di ghiaccio. Il consiglio della colonia l'ha approvata proprio sulla base di una stima di questo tipo.

La seconda conclusione riguarda la mole. Le tre grandezze calcolate, la massa in chilogrammi, la quantità in moli e il numero di molecole, descrivono la stessa acqua con tre scale diverse. La massa è quella che interessa a chi la scava, la quantità in moli a chi la elettrolizza, il numero di molecole a chi vuole immaginare la grandezza del numero di Avogadro. In un calcolo pratico si usano soltanto le prime due; il numero di molecole è il ponte fra i due mondi, e serve a ricordare che dietro ogni chilogrammo ci sono decine di milioni di miliardi di miliardi di particelle.

## Perché il ghiaccio resta soltanto in ombra {#ombra}

La stima presuppone che il ghiaccio resti dov'è, e su {{pianeta}} questo vale soltanto nei crateri in ombra perenne. Alla temperatura media del suolo illuminato, circa {{T|0}} kelvin, il ghiaccio esposto nel vuoto sublima: le molecole della superficie sfuggono una a una, e senza un'atmosfera che le respinga non tornano indietro. Il numero di molecole che lasciano ogni metro quadrato al secondo dipende dalla pressione di vapore del ghiaccio, che cresce rapidissimamente con la temperatura. A circa duecento kelvin uno strato di ghiaccio esposto perderebbe in un anno uno spessore di metri; a cento kelvin, la temperatura dei fondi in ombra, la perdita scende a frazioni di millimetro in milioni di anni. È la ragione per cui la colonia scava soltanto nei crateri: lo stesso conto in molecole che dice quanta acqua c'è dice anche dove può essersi conservata.

## Un controllo di plausibilità {#plausibilita}

Elio chiede agli studenti di confrontare il risultato con qualcosa di noto. Una piscina olimpionica contiene circa 2500 metri cubi d'acqua, cioè 2500 tonnellate. Il ghiaccio stimato del cratere equivale a circa centosettanta piscine. Il confronto rende il numero più concreto e permette di scoprire errori grossolani: se la stima avesse dato una sola piscina, o centomila, sarebbe stato il caso di ricontrollare le ipotesi.

## Domande di controllo {#controllo}

::: esercizio Un cratere più piccolo [base]
Un secondo cratere ha un fondo in ombra largo la metà. A parità delle altre ipotesi, quanto ghiaccio contiene rispetto al primo?
>>> soluzione
L'area è proporzionale al quadrato del raggio: con metà raggio l'area è un quarto, e anche il ghiaccio. Circa centomila tonnellate.
:::

::: esercizio Il riciclo migliore [medio]
Se il riciclo dell'acqua salisse dal 90 al 95%, di quanto aumenterebbe la durata del cratere?
>>> soluzione
La parte non riciclata scende da 6 a 3 tonnellate all'anno, e il consumo netto da circa 46 a circa 43 tonnellate. La durata cresce di circa il 7%: il guadagno è piccolo perché il consumo netto è dominato dall'acqua elettrolizzata.
:::
