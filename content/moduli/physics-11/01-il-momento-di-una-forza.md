---
id: m01
titolo: Il momento di una forza
sottotitolo: Perché una porta si apre spingendo lontano dai cardini, come si misura l'effetto di rotazione di una forza con il braccio e con il prodotto vettoriale, e che cosa fa una coppia, studiati sulle porte e sui bulloni della colonia
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: momento di una forza; braccio e retta d'azione; momento come prodotto vettoriale; coppia di forze; momento angolare di un punto
fonti: Libro della galassia, capitolo «Momenti, leve ed equilibrio», paragrafi «Momento torcente, leve e rotazione» e «Il momento come prodotto vettoriale»; D. Halliday, R. Resnick, J. Walker, Fondamenti di fisica (Zanichelli), capitoli sulla rotazione e sull'equilibrio
c-rh: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-q: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*15^2
c-fw: 1.2*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*15^2*2
c-tw: 1.2*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*15^2*2*0.5
c-te: 1.2*0.5*1.225*15^2*2*0.5
c-tb: 10*g*0.6
c-tt: 10*9.81*0.6
c-tp: 6*g*1
---
## La porta del rifugio {#porta}

Ogni edificio di {{colonia}} ha una camera d'ingresso con due porte coibentate, pesanti lastre imbottite che separano l'aria fresca dell'interno dal caldo della valle. Marta Kovač, ingegnera strutturale della colonia, accompagna Kofi Asante e la sua classe a guardare come le persone le aprono. Chi le conosce spinge vicino al bordo libero, lontano dai cardini, e la porta gira subito. Chi arriva per la prima volta spinge spesso a metà, o peggio vicino ai cardini, e deve spingere molto più forte. Un bambino che spinge verso i cardini, lungo il piano della porta, resta davanti alla porta chiusa.

La stessa forza, dunque, produce effetti di rotazione diversi a seconda di dove e in che direzione è applicata. La grandezza che misura questo effetto è il momento della forza, che il libro della galassia chiama anche momento torcente.

## Il braccio {#braccio}

Si consideri una forza $F$ applicata a un corpo che può ruotare attorno a un asse, per esempio i cardini della porta. Si tracci la retta lungo cui la forza agisce, la sua retta d'azione. La distanza fra l'asse e questa retta si chiama braccio della forza, e il momento è il prodotto della forza per il braccio:

$$ \tau = F\, b . $$

Il momento si misura in newton per metro. Spingere la porta con 30 N, perpendicolarmente, a 95 cm dai cardini, dà un momento di circa 28,5 N·m. La stessa spinta a 20 cm dai cardini dà 6 N·m, quasi cinque volte meno, e per ottenere lo stesso effetto bisogna spingere quasi cinque volte più forte. Una spinta diretta verso i cardini ha una retta d'azione che passa per l'asse: il braccio è nullo, e il momento anche, qualunque sia la forza.

## Due modi di leggere lo stesso prodotto {#letture}

Se la forza è applicata in un punto a distanza $r$ dall'asse e forma un angolo $\varphi$ con il segmento che va dall'asse al punto, il braccio vale $r \sin\varphi$, e il momento

$$ \tau = r\, F \sin\varphi . $$

Lo stesso prodotto si può leggere in due modi. Si può dire che il momento è la forza per il braccio $r\sin\varphi$; oppure che è la distanza $r$ per la componente della forza perpendicolare al segmento, $F\sin\varphi$. La componente parallela al segmento tira o spinge verso l'asse e lascia il corpo senza rotazione. Kofi lo verifica tirando la maniglia della porta con un dinamometro, a 95 cm dai cardini, con un angolo di trenta gradi rispetto al piano della porta: per aprirla gli serve una forza di circa 60 N, il doppio di quella necessaria spingendo perpendicolarmente, perché il seno di trenta gradi vale un mezzo.

## Il verso {#verso}

Un momento può far ruotare in un verso o nell'altro. Nei problemi in cui tutte le forze stanno in un piano si sceglie una convenzione: positivi i momenti che farebbero ruotare in senso antiorario, negativi quelli in senso orario. Se due persone spingono la stessa porta dai due lati, una per aprirla e l'altra per chiuderla, il momento risultante è la somma con il segno: con 28,5 N·m in un verso e 20 N·m nell'altro, la porta si apre come se la spingesse una sola persona con un momento di 8,5 N·m.

## Il momento del peso {#peso}

Fra tutte le forze, una agisce su ogni corpo della colonia: il peso. Il peso è distribuito su tutti i pezzi del corpo, ma il suo momento rispetto a qualsiasi asse orizzontale è lo stesso che avrebbe un'unica forza, pari al peso totale, applicata in un punto particolare, il baricentro. Per un corpo omogeneo e simmetrico il baricentro sta al centro; per gli altri corpi lo si trova con le tecniche descritte nel capitolo sulla stabilità.

Diego fa una prova con la classe. Un'asta d'alluminio lunga due metri, di sei chilogrammi, va tenuta orizzontale con una mano sola. Afferrata a un estremo, il suo peso agisce a un metro dalla mano e produce un momento di circa {{tp|0}} N·m, che il polso deve equilibrare: pochi ragazzi ci riescono per più di qualche secondo. Afferrata al centro, la stessa asta ha il baricentro sopra la mano, il braccio del peso è nullo, e la si regge senza sforzo. Il peso è lo stesso nei due casi; cambia il suo braccio rispetto alla mano. Per lo stesso motivo un operaio porta una trave sulla spalla tenendola per il mezzo, e un equilibrista sposta il peso del corpo per riportare il baricentro sopra il filo.

## Il momento come vettore {#vettore}

Nello spazio il momento ha anche una direzione. Rispetto a un punto $O$, detto polo, il momento di una forza $\vec F$ applicata nel punto $P$ è il prodotto vettoriale

$$ \vec\tau = \vec r \times \vec F , \qquad \vec r = \overrightarrow{OP} . $$

Il suo modulo è $rF\sin\varphi$, come sopra. La sua direzione è perpendicolare al piano che contiene $\vec r$ e $\vec F$, e il verso segue la regola della mano destra: chiudendo le dita da $\vec r$ verso $\vec F$, il pollice indica il verso del momento. Per la porta, il momento della spinta punta lungo l'asse dei cardini, verso l'alto o verso il basso a seconda del verso di rotazione. Il vettore momento indica dunque l'asse attorno a cui la forza tende a far ruotare il corpo, e il suo modulo dice quanto efficacemente.

## Il bullone della passerella {#bullone}

Nel magazzino del cantiere, Diego Salvatierra mostra a Kofi una chiave dinamometrica, una chiave che indica il momento applicato a un bullone. Le passerelle sopra le terrazze di travertino sono tenute insieme da bulloni che vanno serrati con un momento prescritto, scritto sul progetto di Marta: troppo poco, e il giunto si allenta con le vibrazioni; troppo, e il bullone si snerva. Per un bullone che va serrato a 80 N·m, una chiave lunga 40 cm richiede una forza di 200 N all'estremità; una prolunga che porti la leva a 80 cm dimezza la forza, a 100 N. Diego mette in guardia Kofi: con la prolunga è facile superare il momento prescritto senza accorgersene, perché la fatica che si sente diminuisce e il momento sul bullone no.

## Più forze e una coppia {#coppia}

Quando su un corpo agiscono più forze, i loro momenti rispetto allo stesso polo si sommano, ciascuno con il suo segno. Un caso speciale merita un nome. Due forze uguali e opposte, applicate lungo rette parallele distinte, formano una coppia. La loro risultante è nulla, quindi una coppia non sposta il centro di massa del corpo; il loro momento, invece, è diverso da zero e vale la forza per la distanza fra le due rette, $\tau = F d$.

Il momento di una coppia ha una proprietà notevole: è lo stesso rispetto a qualsiasi polo. Spostando il polo, il braccio di una forza cresce quanto quello dell'altra diminuisce, e la somma resta costante. Le mani sul volante di un rover, la manopola di un rubinetto, le due dita che svitano il tappo di una borraccia applicano coppie: fanno ruotare senza spingere.

## Il momento angolare e il momento della forza {#dinamica}

Il momento di una forza ha una funzione dinamica che il modulo sulla rotazione di un altro pianeta sviluppa per i corpi rigidi. Per un punto materiale di massa $m$ e velocità $\vec v$, il momento angolare rispetto a un polo fisso è $\vec L = \vec r \times m\vec v$, e il momento risultante delle forze ne determina la variazione:

$$ \frac{\mathrm d\vec L}{\mathrm d t} = \vec\tau . $$

Su un intervallo breve, il prodotto del momento medio per la durata dell'intervallo, che si chiama impulso angolare, è uguale alla variazione del momento angolare, come l'impulso di una forza è uguale alla variazione della quantità di moto. In questi moduli il momento serve soprattutto nel caso in cui il momento risultante è nullo e il corpo resta fermo: è il caso dell'equilibrio.

## Misurare un momento {#misurare}

Kofi vuole misurare il momento necessario ad aprire la porta del rifugio. Aggancia un dinamometro alla maniglia, lo tira perpendicolarmente alla porta e legge la forza nell'istante in cui la porta comincia a muoversi: 28 N, a 95 cm dai cardini, cioè circa 27 N·m. Ripete la misura agganciando il dinamometro a 50 cm dai cardini e trova 53 N, cioè ancora circa 27 N·m. Il momento necessario è lo stesso; cambia la forza, inversamente proporzionale alla distanza. Il dato che caratterizza la porta, dunque, è un momento: quello che serve a vincere il chiudiporta e l'attrito dei cardini. Marta lo annota nel registro di manutenzione degli edifici, perché un momento che cresce nel tempo è il segnale di un cardine che si sta consumando.

## Il momento sul pianeta {#pianeta}

Due caratteristiche del pianeta cambiano i momenti con cui la colonia deve fare i conti. La gravità è più bassa di quella terrestre. Una cassetta di attrezzi di dieci chilogrammi tenuta con il braccio teso, a sessanta centimetri dalla spalla, esercita sulla spalla un momento di circa {{tb|0}} N·m, contro i circa {{tt|0}} N·m che eserciterebbe sulla Terra. L'aria, invece, è più densa: circa {{rh|2}} kg/m³. Una raffica di 15 m/s preme sulla porta aperta del rifugio, larga un metro e alta due, con una forza di circa {{fw|0}} N, applicata in media a metà della larghezza, e tende a sbatterla con un momento di circa {{tw|0}} N·m rispetto ai cardini, contro i circa {{te|0}} N·m che lo stesso vento produrrebbe sulla Terra. Per questo le porte esterne della colonia hanno fermi robusti e chiudiporta tarati per le raffiche.

## Che cosa portare con sé {#portare}

Il momento di una forza rispetto a un asse è il prodotto della forza per il braccio, la distanza fra l'asse e la retta d'azione. Si può calcolare anche come la distanza del punto di applicazione per la componente perpendicolare della forza. Nello spazio è il prodotto vettoriale $\vec r \times \vec F$, perpendicolare al piano di $\vec r$ e $\vec F$. Una coppia ha risultante nulla e un momento uguale rispetto a ogni polo. Il momento risultante determina la variazione del momento angolare, e quando è nullo, insieme alla risultante delle forze, il corpo può restare in equilibrio. Il libro tratta questi argomenti nel paragrafo [«Momento torcente, leve e rotazione»](unit:physics-11#s-2-20).

## Domande di controllo {#controllo}

::: esercizio La maniglia [base]
Una forza di 25 N viene applicata perpendicolarmente alla porta a 90 cm dai cardini, poi con un angolo di 45 gradi rispetto al piano della porta nello stesso punto. Quanto vale il momento nei due casi?
>>> soluzione
Perpendicolare: $0{,}90 \times 25 = 22{,}5$ N·m. A 45 gradi: $22{,}5 \times \sin 45° \approx 15{,}9$ N·m.
:::

::: esercizio La coppia sul volante [base]
Le due mani di un pilota spingono il volante di un rover, di 36 cm di diametro, con forze uguali e opposte di 15 N, tangenti al bordo. Quanto vale il momento della coppia?
>>> soluzione
$\tau = F d = 15 \times 0{,}36 = 5{,}4$ N·m.
:::

::: esercizio La prolunga [medio]
Un bullone va serrato a 120 N·m. Con quale forza bisogna spingere l'estremità di una chiave di 30 cm? E con una prolunga che porta la leva a 75 cm?
>>> soluzione
Con la chiave: $120/0{,}30 = 400$ N. Con la prolunga: $120/0{,}75 = 160$ N.
:::
