---
id: m12
titolo: Gli agganci dei vagoni
sottotitolo: Sei urti fra vagoni di minerale registrati dal binario della miniera, da cui si verifica la conservazione della quantità di moto, si riconosce un aggancio mancato e si stima l'energia che i ganci devono assorbire
tipo: dati
livello: applica
minuti: 35
luogo: sito:miniera
concetti: urti completamente anelastici; conservazione della quantità di moto; energia cinetica negli urti; coefficiente di restituzione; urti anelastici
fonti: Libro della galassia, capitolo «Quantità di moto e urti», paragrafo «Quantità di moto e impulso»; registro del binario della miniera di {{colonia}}, dati di fantasia costruiti per l'esercizio
c-e5: 0.5*4000*12000/16000*3^2
c-e2: 0.5*8000*12000/20000*2^2
c-vl: sqrt(10000*2*16000/(4000*12000))
---
## Il binario della miniera {#binario}

La miniera attiva dell'isola maggiore porta il minerale al porto su vagoni che corrono lungo un binario in leggera discesa. In fondo al binario, nello scalo di formazione, i vagoni vengono lanciati uno alla volta contro quelli già fermi, e si agganciano da soli: il gancio automatico di ogni vagone, quando urta quello di un altro con abbastanza forza, scatta e si chiude. Due sensori a infrarossi, prima e dopo il punto d'urto, misurano le velocità; una bilancia sul binario misura le masse. Teodora Lungu, chiamata perché i ganci si rompono troppo spesso, ha scaricato dal registro sei urti consecutivi.

## I dati {#dati}

Per ogni urto il registro riporta la massa del vagone lanciato, la sua velocità, la massa del vagone fermo e le velocità dei due vagoni dopo l'urto, misurate un secondo dopo il contatto.

| urto | vagone lanciato (t) | velocità (m/s) | vagone fermo (t) | lanciato dopo (m/s) | fermo dopo (m/s) |
|---:|---:|---:|---:|---:|---:|
| 1 | 8 | 1,2 | 8 | 0,60 | 0,60 |
| 2 | 8 | 2,0 | 12 | 0,80 | 0,80 |
| 3 | 12 | 1,5 | 8 | 0,90 | 0,90 |
| 4 | 8 | 1,8 | 8 | 0,25 | 1,55 |
| 5 | 4 | 3,0 | 12 | 0,75 | 0,75 |
| 6 | 12 | 0,5 | 8 | 0,30 | 0,30 |

## Prima lettura: la quantità di moto {#quantita}

Per ogni urto si calcola la quantità di moto totale prima, quella del vagone lanciato, e dopo, la somma delle due. Nel primo urto si passa da 9,6 a 9,6 tonnellate per metro al secondo; nel secondo da 16 a 16; nel terzo da 18 a 18; nel quarto da 14,4 a 14,4; nel quinto da 12 a 12; nel sesto da 6 a 6. In tutti gli urti la quantità di moto si conserva entro la precisione dei sensori. Il binario, quasi orizzontale nello scalo, e il breve tempo dell'urto rendono trascurabili le forze esterne.

## Seconda lettura: l'aggancio mancato {#mancato}

Cinque urti su sei si concludono con i due vagoni alla stessa velocità: i ganci si sono chiusi, e l'urto è completamente anelastico. Il quarto urto è diverso: il vagone lanciato rallenta a 0,25 metri al secondo e quello fermo parte a 1,55. I vagoni si sono separati, e il gancio non è scattato. Il coefficiente di restituzione dell'urto, il rapporto fra la velocità con cui si allontanano e quella con cui si avvicinavano, vale circa 0,72: i respingenti a molla dei vagoni hanno restituito gran parte dell'energia, come in un urto quasi elastico. Il registro, consultato più a fondo, conferma che quel vagone aveva il gancio bloccato da una crosta di fango, e lo segnala per la manutenzione.

## Terza lettura: l'energia nei ganci {#energia}

Per ogni urto si calcola l'energia cinetica prima e dopo. La differenza è l'energia assorbita dai ganci, dagli ammortizzatori e dalle strutture dei vagoni, trasformata in deformazione e in calore.

| urto | energia prima (kJ) | energia dopo (kJ) | energia assorbita (kJ) |
|---:|---:|---:|---:|
| 1 | 5,76 | 2,88 | 2,88 |
| 2 | 16,0 | 6,40 | 9,60 |
| 3 | 13,5 | 8,10 | 5,40 |
| 4 | 12,96 | 9,86 | 3,10 |
| 5 | 18,0 | 4,50 | 13,5 |
| 6 | 1,50 | 0,90 | 0,60 |

L'urto più violento, per i ganci, è il quinto, in cui un vagone vuoto e leggero, lanciato a tre metri al secondo, urta un vagone carico. Il risultato sorprende: il vagone lanciato ha la massa più piccola della tabella. La spiegazione viene da una formula del modulo sulle formule dell'urto: in un urto completamente anelastico l'energia assorbita vale la metà della massa ridotta per il quadrato della velocità relativa. La massa ridotta, il prodotto delle masse diviso per la loro somma, vale tre tonnellate nel quinto urto e 4,8 nel secondo; ma la velocità relativa del quinto urto, tre metri al secondo, è la più grande, e il suo quadrato decide. Il calcolo dà {{e5|0}} J per il quinto urto e {{e2|0}} J per il secondo, gli stessi valori della tabella.

## La regola nuova {#regola}

I ganci dei vagoni sono progettati per assorbire, senza danni, fino a dieci kilojoule per urto. Il quinto urto supera il limite, e probabilmente è uno di quelli che rompono i ganci; il secondo ci si avvicina. Teodora propone allo scalo una regola semplice: la velocità di lancio deve dipendere dalla massa dei due vagoni, in modo che l'energia assorbita resti sotto il limite. Per un vagone vuoto di quattro tonnellate contro uno carico di dodici, la velocità massima si ricava dalla formula dell'energia assorbita, e vale circa {{vl|1}} m/s. La regola più comoda per gli operatori dello scalo è un limite unico, un metro e mezzo al secondo per qualunque coppia di vagoni, che rispetta il limite dei ganci in tutti i casi della tabella.

## Le cautele {#cautele}

I sensori misurano le velocità un secondo dopo il contatto, e in quel secondo l'attrito delle ruote rallenta un poco i vagoni. Per gli urti della tabella l'effetto è piccolo, qualche centesimo di metro al secondo, e lascia intatte le conclusioni. Le energie assorbite dipendono però dal quadrato delle velocità, e un errore di due centesimi su una velocità di sessanta centesimi diventa un errore del sette per cento sull'energia. Per decisioni più fini, come la scelta di un nuovo tipo di gancio, servirebbero misure più vicine all'istante dell'urto.

## Che cosa dicono i dati sui ganci rotti {#rotti}

Teodora confronta il registro degli urti con quello della manutenzione. Nei tre mesi precedenti si sono rotti sette ganci, e in tutti i casi il registro riporta un urto con un'energia assorbita superiore a dieci kilojoule nei giorni precedenti la rottura. Spesso un gancio si incrina al primo urto violento e cede qualche urto dopo. Per questo la regola dello scalo prevede anche un'ispezione del gancio ogni volta che il registro segnala un urto oltre il limite. I dati non dimostrano che ogni urto violento rompa un gancio; mostrano però che quasi tutte le rotture seguono un urto violento, ed è abbastanza per giustificare la regola.

## Esercizi {#esercizi}

::: esercizio Il quarto urto agganciato [base]
Se nel quarto urto il gancio si fosse chiuso, a quale velocità avrebbero proseguito i due vagoni? Quanta energia avrebbero assorbito i ganci?
>>> soluzione
$v = 14{,}4/16 = 0{,}9$ m/s. Energia dopo: $\tfrac12 \times 16\,000 \times 0{,}81 = 6480$ J; energia assorbita: $12\,960 - 6480 = 6480$ J, la metà, come in ogni urto fra masse uguali che restano unite.
:::

::: esercizio Due vagoni carichi [medio]
Con il limite di 1,5 m/s, quanta energia assorbono i ganci nell'urto fra due vagoni carichi da 12 t, uno lanciato e uno fermo? Il limite di 10 kJ è rispettato?
>>> soluzione
Massa ridotta: 6 t. Energia assorbita: $\tfrac12 \times 6000 \times 1{,}5^2 = 6750$ J, sotto il limite.
:::
