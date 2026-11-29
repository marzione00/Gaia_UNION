---
id: m01
titolo: Quanto spinge un urto
sottotitolo: La quantità di moto, l'impulso di una forza e il teorema che li lega, seguiti lungo il molo del porto, dove le chiatte si fermano contro i paraurti e una cassa cade dalla gru
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: quantità di moto; impulso di una forza; teorema dell'impulso; forza media in un urto
fonti: Libro della galassia, capitolo «Quantità di moto e urti», paragrafo «Quantità di moto e impulso»; I. Newton, Philosophiae Naturalis Principia Mathematica (1687), definizione II e seconda legge; D. Halliday, R. Resnick, J. Walker, Fondamenti di fisica, capitolo 9
c-pb: 30000*0.5
c-f4: 30000*0.5/4
c-f02: 30000*0.5/0.2
c-fpk: 2*30000*0.5/4
c-vh: sqrt(2*g*2)
c-ve: sqrt(2*9.80665*2)
c-ph: 20*sqrt(2*g*2)
c-fc: 20*sqrt(2*g*2)/0.01
c-fs: 20*sqrt(2*g*2)/0.15
c-pw: 20*g
---
## Il molo delle chiatte {#molo}

Il porto di {{colonia}} vive di chiatte. Ogni giorno una dozzina di scafi piatti, carichi di legno coltivato, minerale e cassette di pesce, attraversa lo stretto fra le isole e si ferma contro il molo principale, dove una fila di paraurti di gomma assorbe l'urto dell'attracco. Teodora Lungu, che progetta i moli, sa che un paraurti sbagliato è pericoloso in due modi: troppo rigido, trasmette al molo e allo scafo forze capaci di spaccare il legno; troppo morbido, lascia che la chiatta lo schiacci fino in fondo e colpisca la pietra. Per progettarlo bene le servono due grandezze che il modulo introduce: la quantità di moto della chiatta e l'impulso della forza che la ferma.

## La quantità di moto {#quantita}

Una chiatta di trenta tonnellate che si avvicina al molo a mezzo metro al secondo è difficile da fermare; una canoa di cento chilogrammi alla stessa velocità si ferma con una mano. Una canoa che arriva a dieci metri al secondo, a sua volta, è più difficile da fermare di una che arriva piano. L'esperienza suggerisce che la difficoltà di fermare un corpo dipenda insieme dalla sua massa e dalla sua velocità. La grandezza che le combina è la quantità di moto,

$$ \vec p = m\,\vec v . $$

La quantità di moto si misura in chilogrammi per metro al secondo. La chiatta dell'esempio ha una quantità di moto di circa {{pb|0}} kg·m/s, la canoa a mezzo metro al secondo una quantità di moto di cinquanta: trecento volte meno.

La quantità di moto è un vettore, con la direzione e il verso della velocità. Due chiatte uguali che si muovono alla stessa velocità in versi opposti hanno quantità di moto opposte, e la loro somma è nulla, anche se nessuna delle due è ferma. L'energia cinetica delle stesse due chiatte, che è uno scalare sempre positivo, si somma invece senza annullarsi. La differenza è decisiva negli urti, e i moduli successivi la sfruttano: la quantità di moto conserva l'informazione sul verso del moto, che l'energia cinetica perde.

Newton chiamò questa grandezza quantità di moto nella seconda definizione dei Principia, e la sua seconda legge, nella forma originale, riguarda proprio la sua variazione: il cambiamento del moto è proporzionale alla forza impressa e avviene nella direzione della forza.

## L'impulso di una forza {#impulso}

Per fermare la chiatta, il paraurti deve cambiarne la quantità di moto da {{pb|0}} kg·m/s a zero. Il secondo principio, scritto con la quantità di moto, dice che la forza risultante su un corpo è uguale alla rapidità con cui la sua quantità di moto cambia:

$$ \vec F = \frac{\Delta \vec p}{\Delta t} , $$

per una forza costante in un intervallo $\Delta t$. Moltiplicando per l'intervallo si ottiene

$$ \vec F\,\Delta t = \Delta \vec p . $$

Il prodotto della forza per la durata della sua azione si chiama impulso, e l'uguaglianza è il teorema dell'impulso: l'impulso della forza risultante su un corpo è uguale alla variazione della sua quantità di moto. L'impulso si misura in newton per secondo, un'unità equivalente al chilogrammo per metro al secondo.

Il teorema ha una conseguenza che Teodora usa ogni giorno. Una stessa variazione di quantità di moto si ottiene con una forza grande per poco tempo o con una forza piccola per molto tempo. Se il paraurti ferma la chiatta in quattro secondi, la forza media vale {{pb|0}} diviso quattro, circa {{f4|0}} N. Se la chiatta urtasse direttamente la pietra del molo e si fermasse in due decimi di secondo, la forza media salirebbe a circa {{f02|0}} N, venti volte di più. Il paraurti serve a questo: allungare il tempo dell'urto, e ridurre in proporzione la forza.

## La forza che cambia {#variabile}

La forza di un paraurti, durante un attracco, cambia di continuo: è nulla al primo contatto, cresce mentre la gomma si schiaccia, raggiunge un massimo quando la chiatta si ferma e torna a zero quando la chiatta si stacca o resta ferma contro il molo. Il teorema dell'impulso vale anche in questo caso, purché l'impulso si calcoli come area sotto il grafico della forza in funzione del tempo. Su quel grafico, la variazione della quantità di moto è l'area compresa fra la curva e l'asse dei tempi.

La forza media è la forza costante che, nello stesso tempo, darebbe lo stesso impulso: l'altezza di un rettangolo con la stessa base e la stessa area della curva. Per un grafico a forma di triangolo, con la forza che cresce e cala in modo regolare, il massimo è il doppio della forza media. Il paraurti della chiatta, con una forza media di circa {{f4|0}} N in quattro secondi, raggiunge quindi un massimo di circa {{fpk|0}} N, ed è il massimo che conta per la resistenza del molo e dello scafo.

Il registro del porto conserva i grafici della forza misurati da sensori montati dietro i paraurti, e Teodora li usa per verificare i suoi progetti: l'area sotto ciascun grafico, calcolata sommando rettangoli sottili, deve coincidere con la quantità di moto della chiatta prima dell'attracco.

## La cassa che cade {#cassa}

Sul molo, una gru solleva le casse dalle chiatte. Un giorno una cassa di venti chilogrammi scivola dal gancio a due metri d'altezza e cade sul pavimento di pietra. Su {{pianeta}}, con la sua gravità, la cassa arriva al suolo a circa {{vh|2}} m/s, contro i circa {{ve|2}} m/s che raggiungerebbe sulla Terra dalla stessa altezza, e con una quantità di moto di circa {{ph|0}} kg·m/s.

La pietra ferma la cassa in circa un centesimo di secondo, e la forza media dell'urto vale circa {{fc|0}} N, quasi sessanta volte il peso della cassa, circa {{pw|0}} N. Se la cassa cadesse su un materasso di schiuma, che la fermasse in quindici centesimi di secondo, la forza media scenderebbe a circa {{fs|0}} N. La quantità di moto da annullare è la stessa; cambia il tempo, e con esso la forza.

Lo stesso principio spiega molti gesti quotidiani. Chi prende al volo una palla ritira le mani, allungando il tempo della presa; chi salta da un muretto piega le ginocchia all'atterraggio; i caschi e i paraurti delle auto si deformano per allungare la durata dell'urto. Su un pianeta con una gravità maggiore di quella terrestre, ogni caduta porta una quantità di moto maggiore, e le precauzioni contano di più.

## Un impulso di traverso {#traverso}

Il carattere vettoriale dell'impulso si vede quando la forza non è parallela al moto. Una chiatta che scivola lungo il molo a mezzo metro al secondo, parallela alla banchina, viene spinta di lato da un rimorchiatore per portarla contro i paraurti. Il rimorchiatore spinge perpendicolarmente al moto per dieci secondi, con una forza media di 600 newton. L'impulso, di seimila newton per secondo, è perpendicolare alla quantità di moto iniziale della chiatta, e cambia soltanto la sua componente laterale: la chiatta, di trenta tonnellate, acquista una velocità laterale di due decimi di metro al secondo, e continua a scivolare lungo il molo a mezzo metro al secondo. La sua quantità di moto finale è la somma vettoriale delle due componenti, e la chiatta si avvicina alla banchina lungo una traiettoria obliqua.

Il conto mostra un'abitudine utile: scomporre la quantità di moto e l'impulso lungo due assi e applicare il teorema a ciascuna componente separatamente. Lungo l'asse del molo l'impulso è nullo, e quella componente della quantità di moto resta la stessa; lungo l'asse perpendicolare cambia della quantità data dall'impulso del rimorchiatore.

## Una forza che non si vede {#reazione}

Il teorema dell'impulso riguarda la forza risultante su un corpo. Durante l'attracco, sulla chiatta agiscono anche il peso, la spinta dell'acqua dal basso e la resistenza dell'acqua sullo scafo. Il peso e la spinta dell'acqua sono verticali e si bilanciano; la resistenza dell'acqua, orizzontale, frena la chiatta anche senza paraurti, ma in un attracco lento è molto più piccola della forza del paraurti. Per questo, nel calcolo, Teodora considera soltanto il paraurti. In un calcolo più accurato, la resistenza dell'acqua contribuirebbe all'impulso, e il paraurti dovrebbe fornirne un poco meno.

Per il terzo principio, la chiatta esercita sul paraurti, e attraverso il paraurti sul molo, una forza uguale e opposta. L'impulso che il molo riceve è quindi uguale e opposto a quello che riceve la chiatta: il molo, saldamente ancorato al fondale, lo trasmette al pianeta, la cui quantità di moto cambia di una quantità impercettibile.

## Che cosa portare con sé {#portare}

La quantità di moto di un corpo è il prodotto della sua massa per la sua velocità, ed è un vettore. L'impulso di una forza è il prodotto della forza per la durata della sua azione, o l'area sotto il grafico della forza in funzione del tempo. L'impulso della forza risultante è uguale alla variazione della quantità di moto. Per fermare un corpo con una forza piccola bisogna allungare il tempo dell'urto: è il principio dei paraurti, dei caschi e delle ginocchia piegate. Il paragrafo del libro [«Quantità di moto e impulso»](unit:physics-09#s-2-19) riprende questi temi e li estende alle forze misurate a intervalli.

## Domande di controllo {#controllo}

::: esercizio La canoa e la chiatta [base]
Una canoa di 120 kg attraversa lo stretto a 3 m/s; una chiatta di 30 t si muove a 0,05 m/s. Quale delle due ha la quantità di moto maggiore?
>>> soluzione
Canoa: $120 \times 3 = 360$ kg·m/s. Chiatta: $30\,000 \times 0{,}05 = 1500$ kg·m/s. La chiatta, pur quasi ferma, ha una quantità di moto più di quattro volte maggiore.
:::

::: esercizio Il paraurti più morbido [base]
Un paraurti più morbido ferma la stessa chiatta di 30 t, che arriva a 0,5 m/s, in 6 s invece di 4. Quanto vale la forza media? E il massimo, se il grafico della forza è un triangolo?
>>> soluzione
Forza media: $15\,000/6 = 2500$ N. Massimo: il doppio, 5000 N.
:::

::: esercizio Un urto con rimbalzo [medio]
Una palla di 0,4 kg colpisce un muro a 10 m/s e rimbalza indietro a 8 m/s. Quanto vale l'impulso del muro sulla palla? Se il contatto dura 0,02 s, quanto vale la forza media?
>>> soluzione
La quantità di moto passa da $+4$ a $-3{,}2$ kg·m/s, e l'impulso vale $-7{,}2$ N·s, diretto in verso opposto al moto iniziale. La forza media vale $7{,}2/0{,}02 = 360$ N. Il rimbalzo richiede un impulso maggiore dell'arresto.
:::
