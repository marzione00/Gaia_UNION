---
id: m10
titolo: Il pendolo balistico
sottotitolo: Lo strumento che nel Settecento misurò per la prima volta velocità troppo grandi per l'occhio, con un sacco appeso a un filo, un urto che incolla e una risalita, ricostruito sotto l'arco di roccia
tipo: strumento
livello: applica
minuti: 35
luogo: raro:arco
concetti: pendolo balistico; urti completamente anelastici; conservazione della quantità di moto; energia cinetica negli urti; quantità di moto
fonti: Libro della galassia, capitolo «Quantità di moto e urti», paragrafo «Quantità di moto e impulso»; B. Robins, New Principles of Gunnery (Londra, 1742); C. Hutton, Tracts on Mathematical and Philosophical Subjects (1812), sugli esperimenti di Woolwich; quaderno della stazione meteorologica di {{colonia}}
c-vp: 0.05*40/2.05
c-hh: (0.05*40/2.05)^2/(2*g)*100
c-hc: (2-sqrt(4-0.4^2))*100
c-vr: 2.05/0.05*sqrt(2*g*(2-sqrt(4-0.4^2)))
c-k0: 0.5*0.05*40^2
c-k1: 0.5*2.05*(0.05*40/2.05)^2
c-fr: 0.5*2.05*(0.05*40/2.05)^2/(0.5*0.05*40^2)*100
---
## Il sacco sotto l'arco {#arco}

Sotto il grande arco di roccia a sud della stazione meteorologica pende, da una trave fissata alla volta, un sacco di sabbia di due chilogrammi appeso a quattro funi lunghe due metri. Pavel Novák lo usa per una misura che nessun altro strumento della stazione sa fare: la velocità delle sferette di plastica che un tubo ad aria compressa lancia contro le protezioni dei sensori, per provarne la resistenza ai sassolini che le tempeste scagliano sulla costa. Le sferette viaggiano troppo veloci per essere seguite con l'occhio, e la stazione non ha una telecamera abbastanza rapida. Il sacco di sabbia, con un righello e un po' di fisica, basta.

Lo strumento si chiama pendolo balistico, e ha più di due secoli e mezzo.

## Il principio {#principio}

Una sferetta di cinquanta grammi colpisce il sacco fermo e vi resta conficcata. L'urto è completamente anelastico, e dura una frazione di secondo, durante la quale il sacco non fa in tempo a spostarsi in modo apprezzabile. In quel breve intervallo la quantità di moto orizzontale del sistema sferetta più sacco si conserva: la sferetta cede al sacco la sua quantità di moto, e i due proseguono insieme con una velocità molto più piccola,

$$ v' = \frac{m}{m + M}\, v , $$

dove $m$ è la massa della sferetta, $M$ quella del sacco e $v$ la velocità da misurare. Con una sferetta a 40 metri al secondo, il sacco parte a circa {{vp|3}} m/s.

Dopo l'urto comincia una seconda fase, lenta. Il sacco, con la sferetta dentro, oscilla sulle funi e sale, e la sua energia cinetica si trasforma in energia potenziale gravitazionale, fino a un'altezza massima

$$ h = \frac{v'^2}{2 g} , $$

circa {{hh|2}} cm su {{pianeta}}. In questa fase l'energia meccanica si conserva, perché le funi restano sempre perpendicolari al moto del sacco e il loro lavoro è nullo, e la resistenza dell'aria è trascurabile.

Mettendo insieme le due fasi, la velocità della sferetta si ricava dall'altezza:

$$ v = \frac{m + M}{m}\,\sqrt{2 g h} . $$

Il punto essenziale è l'ordine delle due leggi. Nell'urto si usa la quantità di moto, perché l'energia cinetica in gran parte si perde; nella risalita si usa l'energia, perché si conserva. Usare l'energia nell'urto darebbe una velocità molto sbagliata.

## Misurare un'altezza piccola {#altezza}

Quattro centimetri di risalita si misurano male con un righello verticale, perché il sacco sale per un istante e torna giù. Il metodo classico misura invece lo spostamento orizzontale del sacco, più grande e più facile da leggere: un nastro di carta, fissato al sacco, scorre in una fessura e resta tirato fino al punto più lontano raggiunto. Con funi lunghe $L$ e uno spostamento orizzontale $x$, la geometria del cerchio dà l'altezza: $h = L - \sqrt{L^2 - x^2}$, che per spostamenti piccoli vale circa $x^2/(2L)$.

Con funi di due metri e uno spostamento di quaranta centimetri, l'altezza vale circa {{hc|2}} cm, e la velocità della sferetta risulta di circa {{vr|1}} m/s. Un errore di un centimetro sullo spostamento orizzontale cambia la velocità del due e mezzo per cento: una precisione notevole per uno strumento fatto di sabbia e corda.

## Benjamin Robins {#robins}

Il pendolo balistico fu inventato dal matematico inglese Benjamin Robins e descritto nel 1742 nel suo libro New Principles of Gunnery. Fino ad allora nessuno sapeva misurare la velocità di un corpo così rapido. Robins appese un blocco di legno pesante a un'asta e misurò di quanto oscillava quando lo colpiva una palla di piombo, con un nastro che si srotolava dal blocco. Le sue misure mostrarono, fra l'altro, che la resistenza dell'aria su un corpo veloce è molto maggiore di quanto si credesse, e che le traiettorie paraboliche di Galileo, valide nel vuoto, descrivono male i corpi rapidi nell'aria. Per questo lavoro Robins ricevette nel 1747 la medaglia Copley della Royal Society.

Negli ultimi decenni del Settecento Charles Hutton ripeté le misure di Robins all'Accademia militare di Woolwich con pendoli molto più grandi, e il pendolo balistico rimase per oltre un secolo il metodo standard per misurare velocità elevate. Nell'Ottocento fu affiancato e poi sostituito da cronografi elettrici, che misurano il tempo fra l'interruzione di due fili tesi lungo la traiettoria, e nel Novecento dai radar a effetto Doppler, che misurano la velocità di un corpo dall'onda che esso riflette.

## Che cosa si perde {#perde}

Il pendolo balistico è anche una lezione sull'energia negli urti. La sferetta arriva con un'energia cinetica di circa {{k0|0}} J; dopo l'urto, il sacco con la sferetta ne ha circa {{k1|2}} J. Si conserva soltanto il {{fr|1}} per cento dell'energia cinetica, e il resto va nella sabbia, che si sposta, si scalda e si compatta. È la frazione prevista per un urto completamente anelastico con un corpo fermo, pari al rapporto fra la massa della sferetta e la massa totale. Un pendolo balistico funziona proprio perché dissipa quasi tutta l'energia: un sacco elastico, che restituisse l'energia, farebbe rimbalzare la sferetta e la misura sarebbe impossibile.

## Il pendolo sul pianeta {#pianeta}

Su {{pianeta}}, con la sua gravità più forte di quella terrestre, a parità di velocità della sferetta il sacco sale meno che sulla Terra, perché l'altezza è inversamente proporzionale alla gravità. Pavel ha scelto un sacco più leggero di quelli usati nelle prove terrestri, per ottenere oscillazioni abbastanza ampie da leggere. La formula della velocità contiene la gravità del luogo, e uno strumento tarato sulla Terra, portato sul pianeta, darebbe velocità sbagliate di quasi il dieci per cento.

## Una variante moderna {#variante}

Nei laboratori di fisica delle scuole si usa ancora una versione piccola del pendolo balistico, con una pallina d'acciaio lanciata da una molla e catturata da un piccolo pendolo con un fermo che si blocca nel punto più alto. Il fermo evita di leggere l'altezza a occhio: il pendolo resta alla quota massima, e la si misura con calma. Yara ne ha costruito uno per la scuola di {{colonia}}, e lo usa per misurare la velocità della pallina con il pendolo e, indipendentemente, con il tempo di volo di un lancio orizzontale da un banco. Le due misure concordano entro il tre per cento: una verifica, con due leggi diverse, della stessa velocità.

## Esercizi {#esercizi}

::: esercizio Una sferetta più veloce [base]
Con lo stesso sacco e funi di 2 m, una sferetta di 50 g produce uno spostamento orizzontale di 60 cm. Quale velocità aveva?
>>> soluzione
$h = 2 - \sqrt{4 - 0{,}36} \approx 0{,}092$ m. $v = 41 \times \sqrt{2 \times {{g|2}} \times 0{,}092} \approx 60$ m/s.
:::

::: esercizio L'errore dell'energia [medio]
Un allievo usa la conservazione dell'energia anche nell'urto, scrivendo $\tfrac12 m v^2 = (m + M) g h$. Quale velocità ottiene con i dati del modulo? Di quanto sbaglia?
>>> soluzione
$v = \sqrt{2 (m + M) g h/m} = \sqrt{41 \times 2 \times {{g|2}} \times 0{,}0404} \approx 6{,}2$ m/s, circa un sesto del valore corretto: il rapporto fra i due risultati è $\sqrt{(m+M)/m} \approx 6{,}4$.
:::
