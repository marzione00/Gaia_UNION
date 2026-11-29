---
id: m12
titolo: Tre sfere dai camini
sottotitolo: Tempi di passaggio di tre sfere lasciate cadere dalla cima di un camino di roccia, da cui si ricavano le velocità limite, la loro legge e il coefficiente di resistenza
tipo: dati
livello: applica
minuti: 40
luogo: raro:camini
concetti: velocità limite; resistenza quadratica; calcolo per passi; misura delle forze
fonti: Libro della galassia, capitolo «Attrito e vincoli», paragrafi [«Resistenza del mezzo e velocità limite»](unit:physics-07#s-2-6-6) e [«Resistenza del mezzo: ripresa e calcolo per passi»](unit:physics-07#s-2-11); quaderno della stazione meteorologica di {{colonia}}, misure di caduta ai camini, dati di fantasia costruiti per l'esercizio
c-rho: pPa*0.029/(8.314*T)
c-k: 8*g/(3*pPa*0.029/(8.314*T)*0.5)
c-v25: sqrt(2*25*g)
---
## I camini di roccia {#camini}

A nord-est del porto, su un altopiano di tufo, il vento e la pioggia hanno scolpito decine di camini di roccia, colonne alte fino a trenta metri con un cappello di basalto più duro in cima. Tomás Ortega ha scelto il camino più alto e più verticale per una serie di misure: lascia cadere sfere di materiali diversi dalla cima e registra con una telecamera veloce il loro passaggio davanti a cinque bandierine, fissate alla parete ogni cinque metri. La telecamera riprende duecento immagini al secondo, e i tempi si leggono con una risoluzione di un centesimo di secondo.

Le sfere sono tre: una d'acciaio di mezzo centimetro di raggio, una di vetro dello stesso raggio, una di legno di un centimetro di raggio. Il modulo ricava dai dati le velocità limite e controlla se seguono la legge della resistenza quadratica.

## I dati {#dati}

La tabella riporta i tempi, in secondi, ai quali ciascuna sfera passa davanti alle bandierine, misurati dall'istante del rilascio. L'ultima riga dà, per confronto, i tempi che una sfera impiegherebbe nel vuoto, calcolati con la cinematica della caduta libera.

| distanza dalla cima (m) | 5 | 10 | 15 | 20 | 25 |
|---|---:|---:|---:|---:|---:|
| acciaio, raggio 0,5 cm | 1,25 | 2,03 | 2,80 | 3,57 | 4,33 |
| vetro, raggio 0,5 cm | 1,65 | 3,02 | 4,38 | 5,75 | 7,11 |
| legno, raggio 1 cm | 2,23 | 4,26 | 6,30 | 8,32 | 10,35 |
| caduta nel vuoto | 1,05 | 1,49 | 1,82 | 2,10 | 2,35 |

Le densità dei materiali sono circa 7850 kg/m³ per l'acciaio, 2500 per il vetro e 600 per il legno. L'aria del pianeta ha una densità di circa {{rho|1}} kg/m³.

## Prima lettura: la velocità media nei tratti {#velocita}

Dividendo i cinque metri di ogni tratto per il tempo impiegato a percorrerlo si ottiene la velocità media nel tratto. Per l'acciaio i quattro tratti successivi al primo danno circa 6,4, 6,5, 6,5 e 6,6 m/s: la velocità è già quasi stabile dopo la prima bandierina. Per il vetro i valori oscillano fra 3,65 e 3,68 m/s, e per il legno fra 2,45 e 2,48 m/s, senza alcuna tendenza a crescere. Il vetro e il legno hanno raggiunto la velocità limite prima della prima bandierina; l'acciaio, più denso, ci arriva intorno ai dieci metri.

Le velocità limite stimate dagli ultimi tratti sono quindi circa 6,5 m/s per l'acciaio, 3,66 per il vetro e 2,46 per il legno. Il confronto con l'ultima riga mostra quanto l'aria del pianeta pesi sulla caduta: nel vuoto, a venticinque metri dalla cima, una sfera viaggerebbe a circa {{v25|1}} m/s, più del triplo della sfera d'acciaio.

## Seconda lettura: la legge della velocità limite {#legge}

Per una sfera di densità $\rho_s$ e raggio $r$ in regime quadratico, la velocità limite segue la formula

$$ v_\ell^2 = \frac{8\, g\, r\,(\rho_s - \rho)}{3\,\rho\, C} , $$

dove la differenza fra la densità della sfera e quella dell'aria tiene conto della spinta di galleggiamento, apprezzabile in un'aria così densa. Se la formula è giusta, il rapporto fra $v_\ell^2$ e il prodotto $r\,(\rho_s - \rho)$ deve essere lo stesso per le tre sfere.

| sfera | $v_\ell$ (m/s) | $v_\ell^2$ (m²/s²) | $r\,(\rho_s - \rho)$ (kg/m²) | rapporto |
|---|---:|---:|---:|---:|
| acciaio | 6,5 | 42,3 | 39,0 | 1,08 |
| vetro | 3,66 | 13,4 | 12,3 | 1,09 |
| legno | 2,46 | 6,05 | 5,56 | 1,09 |

I tre rapporti coincidono entro l'incertezza delle letture. La legge quadratica descrive bene le tre cadute, per materiali con densità diverse di un fattore tredici e raggi diversi di un fattore due.

## Terza lettura: il coefficiente di resistenza {#coefficiente}

Il rapporto comune, circa 1,09 nelle unità della tabella, contiene il coefficiente di resistenza. Dalla formula, il rapporto vale $8 g/(3 \rho\, C)$; con un coefficiente di 0,5 si otterrebbe circa {{k|2}}. Il coefficiente che si ricava dai dati è quindi molto vicino a 0,5, il valore delle sfere lisce per numeri di Reynolds fra mille e duecentomila circa. Le tre sfere, con velocità di qualche metro al secondo e raggi di mezzo centimetro o di un centimetro, cadono proprio in quell'intervallo, con numeri di Reynolds fra circa ottantamila e centoquarantamila. Oltre i duecentomila, per una sfera liscia, il coefficiente crolla bruscamente, e la formula con un coefficiente costante smetterebbe di valere.

## Le cautele {#cautele}

Le letture hanno tre limiti. Il primo è la risoluzione della telecamera: un centesimo di secondo su un tratto percorso in circa otto decimi di secondo è un errore di poco più dell'1 per cento sulla velocità, e di circa il 2,5 per cento sul suo quadrato. Il secondo è il vento: un vento orizzontale sposta le sfere, ma cambia poco la loro velocità verticale; un vento verticale, anche debole, lungo la parete del camino, la cambierebbe direttamente, e Tomás ha scelto per le misure una giornata di calma. Il terzo riguarda la sfera d'acciaio, che nel primo tratto accelera ancora: per stimarne la velocità limite vanno usati soltanto gli ultimi tratti.

Per controllare l'intera curva della caduta, compresa la parte iniziale, Tomás ha confrontato i tempi con un calcolo per passi, che aggiorna velocità e posizione ogni centesimo di secondo usando la resistenza quadratica con un coefficiente di 0,5. I tempi calcolati coincidono con quelli misurati entro due centesimi di secondo.

## Esercizi {#esercizi}

::: esercizio Una sfera di piombo [medio]
Una sfera di piombo, densità 11 300 kg/m³, raggio 0,5 cm, cade dallo stesso camino. Quale velocità limite si prevede? Raggiungerà il limite prima dell'ultima bandierina?
>>> soluzione
$v_\ell \approx \sqrt{1{,}09 \times 0{,}005 \times 11\,256} \approx 7{,}8$ m/s. L'acciaio, con un limite di 6,5 m/s, lo raggiunge verso i dieci metri; il piombo, con un limite più alto, ci arriva più tardi, intorno ai quindici o venti metri, comunque prima dell'ultima bandierina.
:::

::: esercizio Il legno più grande [base]
Una sfera di legno di raggio 4 cm, quattro volte quello della sfera della tabella, cade dal camino. Come cambia la velocità limite?
>>> soluzione
La velocità limite è proporzionale alla radice del raggio: con un raggio quattro volte maggiore raddoppia, e diventa circa 4,9 m/s.
:::
