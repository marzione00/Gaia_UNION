---
id: m03
titolo: Il motore sotto la crosta
sottotitolo: Capitolo di campo fra le rovine dell'osservatorio di Marva, dove i registri di un vecchio magnetometro mostrano che il campo del pianeta cambia anno dopo anno, per capire perché il campo di un pianeta somiglia a quello di un dipolo, perché non può venire da una calamita sepolta, come una dinamo nel ferro fuso lo rigenera, che cosa raccontano le inversioni e come si confrontano i campi dei pianeti del Sistema solare
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:osservatorio
concetti: campo del pianeta e variazione secolare; inversioni e paleomagnetismo; dinamo planetaria; campi e magnetosfere dei pianeti; campo di dipolo
fonti: Libro della galassia, capitolo «Correnti, dipoli e dinamo dei pianeti», paragrafi «Spire e dipoli magnetici», «Il campo magnetico della Terra», «La dinamo dei pianeti», «I campi degli altri pianeti» e «La magnetopausa»
c-mu: 3.4e-5*(R*1000)^3/1e-7/1e22
c-ieq: mu*1e22/(pi*(3.3e6)^2)/1e9
c-tdec: 4*pi*1e-7*1e6*(3.3e6)^2/pi^2/3.156e7/1000
c-mpz: (2*(3.4e-5)^2/(4*pi*1e-7*100e6*1.673e-27*(4e5)^2))^(1/6)
c-mpzk: mpz*R/1000
c-dh: dayH
---
## I registri di Marva {#registri}

L'osservatorio di Marva è un gruppo di cupole crollate su una cresta di basalto a nord di {{colonia}}, abbandonato da quando il borgo ha costruito stazioni più moderne. In una cantina rimasta intatta Sigrun Vatne ha ritrovato i registri del suo magnetometro, che misurò il campo del pianeta ogni ora per ventisei anni terrestri. Vi accompagna Edoardo Caprioli per mostrargli una cosa che, dice, nessun libro di fisica del borgo racconta abbastanza: il campo del pianeta non è fisso. In ventisei anni l'intensità a Marva è calata dell'uno per cento e mezzo, e la declinazione, l'angolo fra il nord magnetico e il nord geografico, si è spostata di quasi due gradi verso ovest.

## Un dipolo inclinato {#dipolo}

Vicino alla superficie il campo di {{pianeta}} è descritto bene dal campo di un dipolo posto al centro del pianeta, inclinato di circa 11 gradi rispetto all'asse di rotazione. Il campo di un dipolo di momento $\mu$ vale, a distanza $r$ nel piano equatoriale,

$$B = \frac{\mu_0\mu}{4\pi r^3},$$

e lungo l'asse, alla stessa distanza, il doppio. Sulla superficie del pianeta, all'equatore magnetico, il campo vale circa 34 microtesla, e ai poli magnetici circa 68. Dal valore equatoriale Sigrun ricava con Edoardo il momento di dipolo, $\mu = 4\pi B_0R_p^3/\mu_0$: circa {{mu|1}} × 10²² ampere per metro quadrato, poco più del momento terrestre, che secondo il modello geomagnetico internazionale vale circa $7{,}7\times10^{22}$ A·m². Il polo magnetico che sta nell'emisfero nord del pianeta attira il polo nord dell'ago di una bussola, ed è quindi, dal punto di vista magnetico, un polo sud: le linee di campo escono dall'emisfero australe e rientrano in quello boreale, come sulla Terra.

## Una calamita impossibile {#calamita}

Edoardo propone la spiegazione più semplice: il pianeta contiene un enorme blocco di ferro magnetizzato. Sigrun gli mostra perché non può essere così. Il ferro perde la sua magnetizzazione permanente sopra la temperatura di Curie, circa 1043 kelvin, e già a qualche decina di chilometri di profondità la temperatura la supera; nel nucleo, a migliaia di chilometri, si arriva a migliaia di kelvin. Una calamita sepolta, inoltre, resterebbe immobile, mentre i registri di Marva mostrano un campo che cambia direzione in ventisei anni, e le lave antiche un campo che si inverte. Il campo deve essere prodotto da correnti elettriche. Un momento come quello del pianeta corrisponde a una spira grande come il nucleo, circa 3300 chilometri di raggio secondo le misure sismiche del borgo, percorsa da circa {{ieq|1}} miliardi di ampere.

## Una corrente che si spegnerebbe {#decadimento}

Una corrente in un conduttore si smorza per effetto Joule se nessuno la alimenta. Il tempo caratteristico di decadimento di un campo in una sfera conduttrice di raggio $L$ e conducibilità $\sigma$ si stima con

$$\tau \approx \frac{\mu_0\sigma L^2}{\pi^2}.$$

Con una conducibilità di circa un milione di siemens al metro, tipica del ferro fuso alle pressioni del nucleo, e il raggio del nucleo del pianeta, Edoardo trova circa {{tdec|0}} mila anni. Le lave più antiche del pianeta, però, registrano un campo magnetico di miliardi di anni fa. Il campo, quindi, deve essere rigenerato di continuo.

## La dinamo {#dinamo}

Il meccanismo che lo rigenera si chiama **dinamo autoeccitata**. Il ferro liquido del nucleo esterno si muove per convezione, spinto dal calore che esce dal nucleo e dagli elementi leggeri che si liberano quando il nucleo interno, solido, cresce. Un conduttore che si muove in un campo magnetico diventa sede di correnti indotte, come si vedrà studiando l'induzione; se il moto è organizzato nel modo giusto, quelle correnti producono un campo che rafforza quello di partenza. La rotazione del pianeta, attraverso la forza di Coriolis, organizza il moto del fluido in colonne parallele all'asse, e per questo il dipolo risulta quasi allineato con l'asse di rotazione. Il giorno di {{pianeta}} dura {{dh|0}} ore, quasi il doppio di quello terrestre, e la rotazione resta abbastanza rapida da ordinare la convezione.

Una dinamo richiede tre ingredienti: un fluido conduttore, una sorgente di energia che lo tenga in convezione e una rotazione. Nel 1995 Gary Glatzmaier e Paul Roberts ottennero al calcolatore la prima simulazione di una dinamo terrestre autoconsistente: il campo simulato si mantenne per decine di migliaia di anni e, a un certo punto, si invertì da solo.

## Il campo che cambia e si rovescia {#inversioni}

Sulla Terra il campo è misurato con continuità da quando Carl Friedrich Gauss, nel 1832, inventò un metodo per misurarne l'intensità assoluta, e dal 1840 il momento di dipolo è calato di circa il 9 per cento. La declinazione cambia in modo apprezzabile in un secolo: a Londra passò da circa 11 gradi verso est nel 1580 a circa 24 gradi verso ovest nel 1820. Sui tempi geologici il campo si inverte. Le lave, raffreddandosi, e i sedimenti, depositandosi, registrano la direzione del campo del loro tempo. L'ultima inversione completa del campo terrestre risale a circa 780 mila anni fa, e negli ultimi milioni di anni le inversioni si sono succedute a intervalli irregolari, in media alcune volte ogni milione di anni. Le rocce più antiche mostrano che la Terra aveva un campo già almeno 3,4 miliardi di anni fa. Sigrun ha misurato la magnetizzazione delle colate di basalto intorno a Marva e vi ha trovato anche lei strati con il campo rovesciato: la dinamo di {{pianeta}} si è invertita più volte.

## La dinamo spenta {#spenta}

Non tutti i pianeti hanno una dinamo attiva. Marte ne ebbe una nei suoi primi centinaia di milioni di anni: nel 1999 la sonda Mars Global Surveyor scoprì nella crosta marziana rocce fortemente magnetizzate, che conservano il campo antico, mentre oggi il pianeta non ha un campo globale. Venere, quasi gemella della Terra per dimensioni, è priva di un campo intrinseco misurabile, probabilmente perché il suo nucleo non è in convezione abbastanza vigorosa. Anche il Sole ha una dinamo, che inverte la polarità del suo campo circa ogni undici anni, alla fine di ogni ciclo di macchie.

## I campi degli altri mondi {#mondi}

Le sonde hanno misurato i campi di tutti i pianeti. Mercurio, trovato magnetizzato dalla sonda Mariner 10 nel 1974, ha un campo debolissimo, circa 200 nanotesla all'equatore, con il dipolo spostato verso nord di circa un quinto del raggio. Giove ha il campo più intenso, circa 430 microtesla all'equatore delle nubi, generato nell'idrogeno reso metallico da pressioni di milioni di atmosfere, e un momento di dipolo circa ventimila volte quello terrestre. Saturno ha un campo allineato con l'asse di rotazione con una precisione sorprendente: le ultime orbite della sonda Cassini, nel 2017, hanno trovato un'inclinazione inferiore a un centesimo di grado. Urano e Nettuno hanno campi inclinati di circa 59 e 47 gradi e spostati dal centro, prodotti probabilmente in un guscio di acqua e ammoniaca ionizzate. Ganimede, la luna più grande di Giove, è l'unico satellite noto con una dinamo propria: nel 1996 la sonda Galileo misurò alla sua superficie circa 750 nanotesla.

## Dove il campo ferma il vento {#magnetopausa}

Il campo di dipolo cala come il cubo della distanza, e lontano dal pianeta incontra il vento della stella. La magnetopausa si trova dove la pressione magnetica, raddoppiata dalle correnti che vi scorrono, uguaglia la pressione dinamica del vento, $\rho v^2$:

$$\frac{r}{R_p} = \left(\frac{2B_0^2}{\mu_0\rho v^2}\right)^{1/6}.$$

Il pianeta orbita vicinissimo alla sua stella, e il vento vi arriva con circa cento protoni per centimetro cubo a 400 chilometri al secondo, una pressione venti volte maggiore di quella del vento solare vicino alla Terra. Con il campo equatoriale di 34 microtesla la magnetopausa si trova comunque a circa {{mpz|1}} raggi planetari, circa {{mpzk|0}} mila chilometri dal centro. Per la Terra la stessa formula dà circa dieci raggi terrestri, per Mercurio circa 1,4 raggi. Per Giove dà circa 42 raggi gioviani, mentre le sonde trovano la magnetopausa fra 50 e 100: il plasma emesso dai vulcani di Io e trascinato dalla rotazione del pianeta gonfia la magnetosfera oltre la previsione del dipolo.

## Riassunto {#riassunto}

Il campo di un pianeta somiglia a quello di un dipolo, $\mu_0\mu/(4\pi r^3)$ all'equatore e il doppio sull'asse; per {{pianeta}} il momento vale circa {{mu|1}} × 10²² A·m², poco più di quello terrestre. Il campo è prodotto da correnti, perché l'interno supera la temperatura di Curie, e si spegnerebbe in decine di migliaia di anni senza una dinamo autoeccitata che lo rigenera, alimentata dalla convezione del ferro liquido e ordinata dalla rotazione. Il campo cambia in anni e secoli e si inverte su tempi geologici, come registrano lave e sedimenti. Mercurio, Giove, Saturno, Urano, Nettuno e Ganimede hanno dinamo molto diverse; Marte e Venere ne sono privi. La magnetopausa si trova dove la pressione del campo uguaglia quella del vento.

## Domande di controllo {#controllo}

::: esercizio Il campo ai poli [base]
Il campo all'equatore magnetico del pianeta vale 34 µT sulla superficie. Quanto vale ai poli magnetici, e quanto all'equatore a tre raggi planetari dal centro?
>>> soluzione
Ai poli il doppio, 68 µT. A tre raggi all'equatore $34/3^3 \approx 1{,}3$ µT.
:::

::: esercizio Il tempo di decadimento [medio]
Calcola il tempo di decadimento $\mu_0\sigma L^2/\pi^2$ per il nucleo terrestre, con $\sigma = 10^{6}$ S/m e $L = 3480$ km, ed esprimilo in anni.
>>> soluzione
$\tau = 4\pi\times10^{-7}\times10^{6}\times(3{,}48\times10^{6})^2/\pi^2 \approx 1{,}54\times10^{12}$ s, circa 49 mila anni.
:::

::: esercizio La corrente equivalente [avanzato]
Quale corrente dovrebbe percorrere una spira di 3480 km di raggio per avere il momento terrestre di $7{,}7\times10^{22}$ A·m²? Quale campo produrrebbe nel suo centro?
>>> soluzione
$I = \mu/(\pi a^2) = 7{,}7\times10^{22}/(\pi\times1{,}21\times10^{13}) \approx 2{,}0\times10^{9}$ A. Al centro $B = \mu_0 I/(2a) \approx 4\pi\times10^{-7}\times2{,}0\times10^{9}/(6{,}96\times10^{6}) \approx 3{,}6\times10^{-4}$ T, circa 360 µT.
:::
