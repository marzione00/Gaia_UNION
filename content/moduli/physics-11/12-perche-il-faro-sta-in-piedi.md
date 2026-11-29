---
id: m12
titolo: Perché il faro sta in piedi
sottotitolo: Dialogo in cima a un faro abbandonato fra l'ingegnera strutturale della colonia e uno studente, sulle torri alte e sottili, sul vento, sul peso che le tiene ferme e su una regola dei muratori antichi che riguarda il terzo centrale della base
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:faro
concetti: stabilità e ribaltamento; baricentro; condizioni di equilibrio del corpo rigido; reazioni vincolari; momento di una forza; braccio e retta d'azione
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafo «Baricentro e stabilità»; J. Heyman, The Stone Skeleton: Structural Engineering of Masonry Architecture (Cambridge University Press, 1995), sulla regola del terzo medio; il dialogo è di fantasia, e le dimensioni del faro sono arrotondate
c-q: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*45^2
c-fv: 0.7*q*100/1000
c-mv: fv*11/1000
c-wt: 900000*g/1000
c-ec: mv*1000/wt
c-me: (0.7*0.5*1.225*45^2*100/1000*11/1000)/(900*9.81/1000)
---
## La scena {#scena}

Il faro sulla punta rocciosa a ovest di {{colonia}} fu costruito dai primi coloni con i blocchi di basalto della scogliera e spento quando il porto si dotò di radiofari. È una torre a tronco di cono alta venticinque metri, larga sei alla base e tre in cima, con una scala a chiocciola all'interno. Marta Kovač vi sale con Kofi Asante per un sopralluogo: la colonia vuole trasformare la lanterna in una stazione di osservazione delle tempeste, e Marta deve decidere se la torre regge.

## Il dialogo {#dialogo}

**Kofi.** Da quassù il vento si sente davvero. Una torre così alta e così stretta, come fa a non cadere in una tempesta?

**Marta.** Proviamo a fare il conto, come per il traliccio della stazione. Il vento spinge sulla torre, e la spinta ha un momento rispetto alla base che tenta di ribaltarla. Il peso della torre ha un momento opposto. Ti ricordi i numeri del vento di progetto?

**Kofi.** Quarantacinque metri al secondo, con l'aria del pianeta: una pressione dinamica di circa {{q|0}} pascal.

**Marta.** La torre presenta al vento una sagoma di circa cento metri quadrati, perché è alta venticinque metri e larga in media quattro. Per un cilindro arrotondato il coefficiente di forma vale meno che per un traliccio, diciamo 0,7. La spinta totale è di circa {{fv|0}} kilonewton.

**Kofi.** Applicata a metà altezza?

**Marta.** Un po' più in basso, perché la torre è più larga alla base: il baricentro della sagoma sta a circa undici metri. Il momento del vento è di circa {{mv|1}} meganewton metro. Adesso il peso. I muri sono di basalto massiccio, spessi un metro e mezzo alla base, e la torre ha una massa di circa novecento tonnellate: un peso di circa {{wt|0}} kilonewton.

**Kofi.** Il braccio del peso è metà della base, tre metri. Il momento stabilizzante supera di molte volte quello del vento. La torre è sicura.

**Marta.** Contro il ribaltamento, sì, con un margine enorme. Ma per una torre di pietra c'è una condizione più severa, che conoscevano già i muratori antichi. La pietra e la malta resistono benissimo alla compressione e quasi per niente alla trazione. Se la torre comincia a inclinarsi, prima ancora di ribaltarsi, il lato sopravento della base si solleva, il giunto fra i blocchi si apre, e la torre si crepa.

**Kofi.** Quando succede?

**Marta.** Pensa alla risultante delle forze sulla base: il peso verticale più la spinta orizzontale del vento. In assenza di vento passa per il centro della base, e la base è compressa in modo uniforme. Con il vento la sua retta si sposta sottovento. Finché la risultante attraversa la base nella sua parte centrale, tutta la base resta compressa, più da un lato e meno dall'altro. Se esce da quella zona, una parte della base va in trazione.

**Kofi.** E quanto è grande quella zona centrale?

**Marta.** Per una base rettangolare, è il terzo centrale: la risultante deve cadere a non più di un sesto della larghezza dal centro. I costruttori la chiamano regola del terzo medio. Per una base circolare piena la zona è un poco più piccola, un cerchio con un raggio di un ottavo del diametro; per un anello di muro, come la base di questa torre, è un poco più grande. Sei metri diviso otto fa settantacinque centimetri.

**Kofi.** E di quanto si sposta la risultante con il vento?

**Marta.** Lo spostamento è il rapporto fra il momento del vento e il peso: circa {{ec|2}} metri. Poco più di venti centimetri, ben dentro la zona centrale. Tutta la base resta compressa, anche nella tempesta di progetto. Chi ha costruito il faro ha sfruttato il peso della pietra per tenerlo in piedi.

**Kofi.** Sulla Terra lo stesso faro avrebbe un margine ancora maggiore?

**Marta.** Sì: aria meno densa, quindi meno momento del vento, e gravità più alta, quindi più peso. Lo spostamento della risultante sarebbe di circa {{me|2}} metri. Qui, come sempre, il pianeta gioca contro di noi due volte. Ma per una torre massiccia il margine resta ampio.

**Kofi.** Allora che cosa ti preoccupa?

**Marta.** La parte in alto. La lanterna, di acciaio e vetro, pesa poco e prende molto vento: per lei il rapporto fra il momento del vento e il peso è molto peggiore di quello della torre. Guarda i bulloni che la fissano al coronamento: due sono spezzati. La lanterna andrà ancorata con tiranti, o sostituita con una struttura più bassa.

**Kofi.** E se la colonia volesse alzare la torre di altri cinque metri, per vedere più lontano?

**Marta.** Il momento del vento crescerebbe più in fretta del peso, perché si aggiungerebbe area esposta proprio dove il braccio è più lungo, e i nuovi blocchi, più in alto, peserebbero sulla base senza allargarla. Lo spostamento della risultante aumenterebbe. Prima di alzare una torre si rifà il conto, e spesso si scopre che conviene allargare la base.

## Che cosa resta del dialogo {#resta}

Nel quaderno di Kofi il sopralluogo si riassume in tre osservazioni. Contro il ribaltamento, una torre massiccia è protetta dal suo peso, e il margine si misura confrontando il momento del vento con quello del peso rispetto allo spigolo della base. Per una struttura di pietra, che non resiste alla trazione, la condizione più severa è che la risultante di peso e vento attraversi la base nella sua zona centrale, il terzo medio per una base rettangolare. Le parti leggere ed esposte, come una lanterna, sono le più vulnerabili, perché il loro peso è piccolo rispetto alla spinta che ricevono.

## La regola dei muratori {#muratori}

La regola del terzo medio fu formulata nell'Ottocento, ma i costruttori di torri, archi e muri la applicavano in forma pratica da molto prima: le loro proporzioni, tramandate di bottega in bottega, tenevano le risultanti ben dentro le basi. Il faro della colonia, con la base larga quasi un quarto dell'altezza, rispetta proporzioni simili a quelle dei fari di pietra terrestri. Marta osserva che è un caso fortunato: i primi coloni lo costruirono copiando un disegno terrestre, senza correggerlo per l'aria più densa, e il margine della torre è bastato a coprire la differenza.

## Domande di controllo {#controllo}

::: esercizio Il terzo medio [base]
Un muro di pietra ha una base larga 1,2 m. Di quanto può spostarsi dal centro la risultante delle forze sulla base senza che una parte della base vada in trazione?
>>> soluzione
Di un sesto della larghezza, cioè 20 cm, da una parte o dall'altra.
:::

::: esercizio Il muro nel vento [medio]
Un muro di pietra alto 3 m, largo 1,2 m alla base, con un peso di 50 kN per metro di lunghezza, riceve dal vento una spinta di 4 kN per metro, applicata a metà altezza. La risultante resta nel terzo medio?
>>> soluzione
Il momento del vento vale $4 \times 1{,}5 = 6$ kN·m per metro; lo spostamento della risultante è $6/50 = 0{,}12$ m, meno dei 20 cm del terzo medio. La base resta tutta compressa.
:::
