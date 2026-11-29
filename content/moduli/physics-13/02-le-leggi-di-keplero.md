---
id: m02
titolo: Le leggi di Keplero
sottotitolo: Le tre leggi che Keplero ricavò dalle osservazioni di Tycho, le ellissi con i loro fuochi, le aree spazzate in tempi uguali come conseguenza della conservazione del momento angolare e la relazione fra periodo e semiasse maggiore, applicate al pianeta, alla sua stella e a un satellite della base
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:osservatorio
concetti: leggi di Keplero; terza legge di Keplero; periodo orbitale; orbite ellittiche, paraboliche e iperboliche; velocità orbitale circolare; orbita come caduta continua
fonti: Libro della galassia, capitolo «Orbite circolari», paragrafo «Le tre leggi di Keplero»; J. Kepler, Astronomia nova (1609) e Harmonices mundi (Linz, 1619); D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), capitolo sul problema dei due corpi
c-ms: a^3/(year/365.25)^2
c-ap: ((R+500)+(R+40000))/2
c-tp: 2*pi*sqrt((((R+500)+(R+40000))/2*1000)^3/(g*(R*1000)^2))/3600
c-rv: (R+40000)/(R+500)
c-vp: sqrt(g*(R*1000)^2*(2/((R+500)*1000)-1/((((R+500)+(R+40000))/2)*1000)))
c-va: sqrt(g*(R*1000)^2*(2/((R+40000)*1000)-1/((((R+500)+(R+40000))/2)*1000)))
c-ee: ((R+40000)-(R+500))/((R+40000)+(R+500))
---
## Gli archivi dell'osservatorio {#archivi}

Sulla collina a nord di {{colonia}} restano le rovine del vecchio osservatorio, abbandonato quando la base costruì l'osservatorio delle eclissi sul crinale. La cupola è crollata sotto i meteoriti, ma nella stanza sotterranea, rimasta integra e al riparo dai meteoriti, Adaeze Okafor conserva gli archivi: anni di posizioni delle due lune, misurate notte dopo notte dai primi astronomi della colonia. Dmitri Volkov vi scende con lei per imparare a leggerli. Adaeze gli dice che quei registri ricordano un archivio famoso della storia della scienza, le osservazioni di Marte raccolte da Tycho Brahe alla fine del Cinquecento, da cui Johannes Kepler ricavò le leggi del moto dei pianeti.

## Tycho e Keplero {#storia}

Tycho Brahe, astronomo danese, misurò per vent'anni le posizioni dei pianeti con strumenti a occhio nudo di precisione mai raggiunta prima, fino a un paio di primi d'arco. Alla sua morte, nel 1601, i dati passarono al suo assistente Kepler. Kepler cercò per anni di far passare l'orbita di Marte per un cerchio, come voleva l'astronomia del tempo, e trovò uno scarto di otto primi d'arco fra le previsioni e le osservazioni di Tycho. Un astronomo meno fiducioso nei dati lo avrebbe attribuito agli errori di misura; Kepler concluse che l'orbita non era un cerchio. Pubblicò le prime due leggi nel 1609, nell'Astronomia nova, e la terza nel 1619, negli Harmonices mundi.

## La prima legge: ellissi {#prima}

Ogni pianeta si muove su un'ellisse, e la stella occupa uno dei due fuochi. Un'ellisse è l'insieme dei punti per cui la somma delle distanze da due punti fissi, i fuochi, è costante. La sua dimensione si descrive con il semiasse maggiore $a$, metà del diametro più lungo; la sua forma con l'eccentricità $e$, un numero fra zero e uno che vale zero per un cerchio e si avvicina a uno per un'ellisse molto allungata. La distanza minima dal fuoco, il pericentro, vale $a(1-e)$; quella massima, l'apocentro, $a(1+e)$.

Le orbite dei pianeti del sistema solare sono quasi circolari, con eccentricità di pochi centesimi, e per questo per secoli i cerchi erano sembrati una buona approssimazione. Le orbite delle comete, invece, sono ellissi allungatissime.

## La seconda legge: le aree {#seconda}

Il segmento che unisce la stella al pianeta spazza aree uguali in tempi uguali. Il pianeta, quindi, va più veloce quando è vicino alla stella e più lento quando è lontano. Kepler la trovò nei dati; Newton ne mostrò la causa. La forza di gravità è centrale, sempre diretta verso la stella, e ha momento nullo rispetto alla stella: il momento angolare del pianeta rispetto alla stella si conserva. L'area spazzata in un tempo breve è proporzionale al prodotto della distanza per la componente della velocità perpendicolare al raggio, cioè al momento angolare diviso per la massa. Se il momento angolare è costante, anche la rapidità con cui si spazza l'area lo è.

Al pericentro e all'apocentro la velocità è perpendicolare al raggio, e la conservazione del momento angolare dà una relazione semplice: le velocità stanno fra loro nel rapporto inverso delle distanze, $v_p r_p = v_a r_a$.

## Misurare un'ellisse da terra {#misurare}

Dmitri chiede come si possa sapere che l'orbita di una luna è un'ellisse, se dalla superficie se ne vede soltanto la posizione nel cielo. Adaeze apre un registro e gli mostra una colonna che i primi astronomi misuravano ogni notte: il diametro apparente della luna interna, l'angolo sotto cui la si vede. Il diametro vero è fisso, e il diametro apparente è inversamente proporzionale alla distanza. Nel corso di un'orbita il registro mostra un diametro apparente che oscilla fra un minimo e un massimo, e il rapporto fra i due è il rapporto inverso fra la distanza massima e la minima. Se il massimo supera il minimo del sedici per cento, l'apocentro è il sedici per cento più lontano del pericentro, e l'eccentricità vale circa sette centesimi. La stessa colonna mostra la seconda legge: la luna si sposta fra le stelle più in fretta nelle notti in cui appare più grande, quando è più vicina.

## Le aree con un filo {#filo}

Per convincersi della seconda legge, Dmitri ripete nella stanza dell'archivio un esperimento che Adaeze gli suggerisce. Fa passare un filo dentro un tubetto di plastica, lega all'estremità superiore una pallina e la fa girare in cerchio sopra la testa, tenendo il tubetto con una mano e il capo inferiore del filo con l'altra. Poi tira il filo verso il basso, accorciando il raggio del cerchio: la pallina accelera, e gira sempre più in fretta. La forza del filo è diretta verso il tubetto, come la gravità verso la stella, e ha momento nullo rispetto all'asse: il momento angolare della pallina si conserva, e il prodotto del raggio per la velocità resta costante. Dimezzando il raggio, la velocità raddoppia, e la pallina spazza nello stesso tempo la stessa area di prima, su un cerchio più piccolo percorso più in fretta. È la seconda legge, vista con le mani.

## Le stagioni disuguali {#stagioni}

La seconda legge ha una conseguenza che sulla Terra si può contare sul calendario. La Terra passa al perielio, il punto più vicino al Sole, all'inizio di gennaio, e in quel periodo si muove più in fretta lungo l'orbita. Il semestre che va dall'equinozio di autunno a quello di primavera, l'inverno dell'emisfero nord, dura per questo circa una settimana meno dell'altro semestre. Adaeze fa notare a Dmitri che sul pianeta della colonia l'effetto dipende dall'eccentricità dell'orbita, che i dati della nave danno piccola, e che con un anno di quasi cinque anni terrestri anche una piccola differenza di velocità si traduce in settimane.

## La terza legge: periodi e dimensioni {#terza}

I quadrati dei periodi dei pianeti sono proporzionali ai cubi dei semiassi maggiori delle loro orbite. Per le orbite circolari la relazione segue direttamente dalla formula del periodo, $T^2 = 4\pi^2 r^3/(GM)$; Newton mostrò che vale anche per le ellissi, con il semiasse maggiore al posto del raggio:

$$ T^2 = \frac{4\pi^2}{G M}\, a^3 . $$

La costante di proporzionalità dipende soltanto dalla massa del corpo centrale. Per tutti i pianeti di una stella il rapporto $T^2/a^3$ è lo stesso; per tutti i satelliti di un pianeta è un altro, lo stesso per tutti. Misurando il periodo e il semiasse di un'orbita qualsiasi attorno a un corpo, se ne ricava la massa.

Adaeze applica la legge al pianeta. Il suo anno dura circa {{year|0}} giorni terrestri e il semiasse della sua orbita vale circa {{a|2}} unità astronomiche, cioè volte la distanza fra la Terra e il Sole. Con il periodo in anni terrestri e il semiasse in unità astronomiche, il rapporto $a^3/T^2$ dà direttamente la massa della stella in masse solari: circa {{ms|2}}.

## Un satellite su un'ellisse {#satellite}

La base ha un satellite su un'orbita molto allungata, studiata per sorvegliare le regioni polari: il pericentro è a 500 km di quota, l'apocentro a 40 000 km. Il semiasse maggiore vale la media delle distanze minima e massima dal centro del pianeta, circa {{ap|0}} km, e l'eccentricità circa {{ee|2}}. Dalla terza legge, il periodo vale circa {{tp|1}} ore. Al pericentro il satellite sfreccia a circa {{vp|0}} m/s; all'apocentro si trascina a circa {{va|0}} m/s, {{rv|1}} volte più lento, il rapporto inverso delle distanze. Per la seconda legge, passa quasi tutto il suo periodo lontano dal pianeta, sopra il polo che deve sorvegliare, e attraversa in fretta la parte dell'orbita vicina al pianeta.

## Che cosa aggiunse Newton {#newton}

Le tre leggi di Kepler descrivono come si muovono i pianeti, senza dire perché. Newton dimostrò nei Principia che tutte e tre seguono da una forza diretta verso la stella e inversamente proporzionale al quadrato della distanza, insieme alle leggi del moto. Dimostrò anche che la stessa forza permette altre traiettorie, la parabola e l'iperbole, percorse da corpi che passano una volta sola vicino alla stella e se ne allontanano per sempre, e che in un sistema di due corpi entrambi girano attorno al centro di massa comune: la stella stessa si muove, di poco, sotto l'attrazione del pianeta. Le leggi di Kepler valgono esattamente soltanto per due corpi isolati; le attrazioni degli altri pianeti le perturbano, e le perturbazioni sono l'argomento di un altro modulo.

## Che cosa portare con sé {#portare}

I pianeti e i satelliti si muovono su ellissi con il corpo centrale in un fuoco; il segmento che li unisce al centro spazza aree uguali in tempi uguali, conseguenza della conservazione del momento angolare; il quadrato del periodo è proporzionale al cubo del semiasse maggiore, con una costante che dipende soltanto dalla massa del corpo centrale. Le velocità al pericentro e all'apocentro stanno nel rapporto inverso delle distanze. Il paragrafo del libro [«Le tre leggi di Keplero»](unit:physics-13#s-4-7) svolge l'applicazione ai pianeti del sistema solare.

## Domande di controllo {#controllo}

::: esercizio Il pianeta a quattro unità [base]
Un pianeta del sistema solare ha un semiasse di 4 unità astronomiche. Quanto dura il suo anno?
>>> soluzione
$T^2 = a^3 = 64$, quindi $T = 8$ anni.
:::

::: esercizio Il rapporto delle velocità [medio]
Una cometa passa al perielio a 0,5 unità astronomiche dal Sole e all'afelio a 35. Di quante volte è più veloce al perielio che all'afelio?
>>> soluzione
Nel rapporto inverso delle distanze: $35/0{,}5 = 70$ volte.
:::

::: esercizio La massa dal satellite [medio]
Un satellite gira attorno a un pianeta su un'orbita circolare di raggio 10 000 km con un periodo di 3 ore. Quanto vale la massa del pianeta?
>>> soluzione
$M = 4\pi^2 r^3/(G T^2) = 4\pi^2 \times 10^{21}/(6{,}674 \times 10^{-11} \times 1{,}166 \times 10^8) \approx 5{,}1 \times 10^{24}$ kg.
:::
