---
id: m02
titolo: Grafici, incontri e orari
sottotitolo: Il trenino della miniera su un solo binario, letto con il grafico posizione-tempo, il grafico velocità-tempo e il diagramma degli orari inventato da Ibry
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:miniera
concetti: grafico posizione-tempo e pendenza; grafico velocità-tempo e area; incontro e sorpasso di due corpi; diagrammi spazio-tempo e orari; moto relativo sulla retta; moto rettilineo uniforme; velocità media
fonti: Libro della galassia, capitolo «Moto rettilineo uniforme», paragrafi «Moto rettilineo uniforme» e «Funzioni e grafici: vedere una legge prima di calcolarla»; É.-J. Marey, La méthode graphique dans les sciences expérimentales (1878), che attribuisce a Charles Ibry il grafico degli orari ferroviari; gli orari della miniera sono di fantasia
c-ta: 2400/6
c-tb: 2400/5
c-tm: 5400/11
c-xm: 6*tm
c-to: 300/3
c-xo: 9*to
c-tr: 4800/6+100+60
c-vr: 4800/tr
---
## Un binario per due treni {#binario}

Il trenino della miniera collega la stazione di {{colonia}} alla miniera abitata con un solo binario, lungo 4800 metri, posato sul ghiaccio stabile ai margini del ghiacciaio. A metà strada, alla progressiva 2400 metri, c'è un raddoppio: un tratto di binario doppio lungo poche centinaia di metri dove due treni possono incrociarsi. Su ogni altro tratto, se due treni in versi opposti si trovano nello stesso punto nello stesso istante, l'incontro è uno scontro.

Tariq Haddad, il macchinista più anziano, compila gli orari ogni settimana. Lo fa con un metodo che richiede soltanto carta millimetrata e la legge del moto uniforme. Questo capitolo lo segue, e usa il suo lavoro per imparare a leggere i grafici del moto.

## Due grafici dello stesso moto {#due-grafici}

Il treno vuoto viaggia a 6 m/s, cioè 21,6 km/h, una velocità bassa imposta dal ghiaccio sotto le rotaie. Con l'origine alla stazione della colonia e il verso positivo verso la miniera, la sua legge oraria è $x = 6t$, e il grafico posizione-tempo è una retta che sale con pendenza 6 m/s. Il treno raggiunge il raddoppio dopo ${{ta|0}}$ secondi.

Lo stesso moto si può rappresentare con un secondo grafico, la velocità in funzione del tempo. Per un moto uniforme è una retta orizzontale all'altezza $v = 6$ m/s. Il grafico velocità-tempo ha una proprietà notevole: l'area compresa fra la retta e l'asse dei tempi, fra due istanti, è lo spostamento in quell'intervallo. Fra 0 e 400 secondi l'area è un rettangolo di base 400 s e altezza 6 m/s, cioè 2400 m, esattamente la distanza del raddoppio. Le unità tornano: secondi per metri al secondo danno metri.

La proprietà vale anche quando la velocità cambia a gradini. Se il treno si ferma al raddoppio per 80 secondi e poi riparte a 6 m/s, il grafico velocità-tempo è una retta a quota 6, poi un tratto sull'asse dei tempi, poi di nuovo una retta a quota 6. L'area totale è la somma delle aree dei due rettangoli, e la sosta, con area nulla, lascia invariato lo spostamento. Nel grafico posizione-tempo la stessa sosta appare come un tratto orizzontale. Un modulo successivo dimostra che l'area dà lo spostamento anche quando la velocità cambia con continuità.

## Quando si incontrano due treni {#incontro}

Il treno carico, che scende dalla miniera verso la colonia, è più lento: 5 m/s. Supponiamo, come prova, che il treno vuoto parta dalla colonia all'istante zero e quello carico parta dalla miniera due minuti dopo, a $t = 120$ s. Le loro leggi orarie sono

$$ x_A = 6t, \qquad x_B = 4800 - 5\,(t - 120) \quad (t \ge 120\ \mathrm{s}). $$

I due treni si trovano nello stesso punto quando $x_A = x_B$. L'equazione $6t = 4800 - 5t + 600$ dà $11t = 5400$, cioè $t \approx {{tm|0}}$ s, e la posizione dell'incontro vale circa {{xm|0}} m. L'incontro cade oltre il raddoppio, in pieno binario unico: l'orario di prova è pericoloso, e va cambiato.

C'è un modo più veloce di trovare l'istante dell'incontro, con il moto relativo. Quando il treno carico parte, il treno vuoto ha già percorso 720 m, e i due distano 4080 m. Da quel momento la distanza fra loro si riduce di $6 + 5 = 11$ metri ogni secondo: la velocità di avvicinamento è la somma delle velocità, perché i due treni si muovono in versi opposti. Il tempo per annullare la distanza vale $4080/11 \approx 371$ s, che sommati ai 120 iniziali danno lo stesso istante. Nel riferimento del treno vuoto, il treno carico arriva verso di lui a 11 m/s.

## Il diagramma di Ibry {#ibry}

Tariq costruisce l'orario disegnando su un unico foglio tutte le rette di tutti i treni della giornata, con il tempo in orizzontale e la posizione lungo il binario in verticale. Il metodo ha una storia. Negli anni Quaranta dell'Ottocento l'ingegnere ferroviario francese Charles Ibry lo inventò per la linea fra Parigi e Le Havre, in un'epoca in cui i treni partivano e arrivavano con grande irregolarità e gli scontri erano frequenti. Nel 1878 il fisiologo Étienne-Jules Marey lo riprodusse nel suo libro sul metodo grafico, citando Ibry, e da allora il diagramma è noto in tutto il mondo.

Nel diagramma ogni treno è una linea spezzata: tratti inclinati quando viaggia, tratti orizzontali quando è fermo in una stazione. Due linee che si incrociano indicano due treni nello stesso punto nello stesso istante. Le regole di sicurezza diventano regole geometriche: le linee di treni in versi opposti possono incrociarsi soltanto all'altezza del raddoppio, e le linee di treni nello stesso verso non devono mai incrociarsi fuori dalle stazioni, perché un incrocio fra due treni nello stesso verso è un tamponamento.

Per far incrociare i treni al raddoppio, Tariq calcola i tempi di arrivo. Il treno vuoto, partito dalla colonia a $t = 0$, arriva al raddoppio a {{ta|0}} s. Il treno carico, che percorre 2400 m a 5 m/s, impiega {{tb|0}} s. Se parte dalla miniera anch'esso a $t = 0$, arriva al raddoppio a 480 s. L'orario approvato fa entrare il treno vuoto nel raddoppio, lo fa aspettare fermo sul binario laterale finché passa il treno carico, e lo fa ripartire a $t = 500$ s, con venti secondi di margine. Nel diagramma la linea del treno vuoto ha un tratto orizzontale fra 400 e 500 secondi, proprio all'altezza del raddoppio, e la linea del treno carico la attraversa in quel tratto.

## Il prezzo della sosta {#sosta}

Con la sosta il treno vuoto arriva alla miniera a $t = 500 + 400 = 900$ s. La sua velocità media sull'intero percorso è $4800/900 \approx 5{,}3$ m/s, minore della velocità di marcia. La velocità media include anche le soste, e per questo un treno che viaggia sempre a 6 m/s ha una velocità media commerciale più bassa. Senza sosta il treno arriverebbe a 800 s. Con un minuto di sosta in più al raddoppio, per caricare l'acqua, arriverebbe a {{tr|0}} s, con una velocità media di circa {{vr|2}} m/s.

## Un sorpasso {#sorpasso}

Accanto al binario corre una pista per i rover. Un rover parte dalla stazione 300 m dietro il treno vuoto, che viaggia a 6 m/s, e lo insegue a 9 m/s. Nello stesso verso la velocità relativa è la differenza delle velocità, 3 m/s, e i 300 m di distacco si annullano in {{to|0}} secondi. Il sorpasso avviene alla posizione $x = 9 \times 100 = {{xo|0}}$ m, misurata dal punto di partenza del rover. Nel grafico posizione-tempo la retta del rover, più ripida, taglia quella del treno proprio in quel punto.

## Altezza e pendenza {#altezza}

Il primo errore dei nuovi macchinisti, racconta Tariq, è leggere l'altezza di una linea come se fosse la sua velocità. Nel punto in cui le linee di due treni si incrociano, i due treni hanno la stessa posizione: le linee stanno alla stessa altezza. Le loro velocità possono essere diversissime, e anche di segno opposto, perché dipendono dalle pendenze, che in quel punto sono diverse. Allo stesso modo, un treno che sta più in alto nel grafico è più lontano dalla colonia, e può essere più lento di uno che sta più in basso.

Il secondo errore è leggere il grafico posizione-tempo come una fotografia del percorso. Una linea che sale non indica un treno che sale una collina; indica un treno che si allontana dall'origine. Il binario della miniera è quasi piano, e tutte le salite del diagramma di Tariq sono salite nel tempo, mai sul terreno. Chi confonde le due cose disegna sul diagramma le curve del binario, che nel modello a una dimensione scompaiono, perché la posizione si misura lungo il binario, qualunque forma esso abbia.

Il terzo errore riguarda le unità sugli assi. Il diagramma di Tariq ha i tempi in minuti e le posizioni in chilometri, per stare su un foglio; la pendenza si legge allora in chilometri al minuto, e va moltiplicata per 1000/60 per tornare ai metri al secondo. Una pendenza di 0,36 km/min corrisponde a 6 m/s.

## Leggere un grafico come un macchinista {#leggere}

Tariq insegna ai nuovi macchinisti tre domande da fare a ogni grafico posizione-tempo. La prima: dove sta la linea all'istante che mi interessa? Dà la posizione. La seconda: quanto è inclinata? Dà la velocità, positiva se la linea sale, negativa se scende. La terza: dove incontra le altre linee? Dà gli incontri e i sorpassi. Al grafico velocità-tempo fa un'altra domanda: quanta area sta sotto la linea? Dà lo spostamento. Con queste quattro domande l'orario di un binario unico si costruisce e si controlla senza altri calcoli che una divisione per la velocità.

Il libro della galassia approfondisce la lettura dei grafici nel paragrafo [Funzioni e grafici](unit:physics-03#s-0-25).

## Domande di controllo {#controllo}

::: esercizio Un orario sbagliato [medio]
Il treno vuoto parte dalla colonia a $t = 0$ a 6 m/s, quello carico dalla miniera a $t = 300$ s a 5 m/s. Dove e quando si incontrano? L'orario è sicuro?
>>> soluzione
Quando parte il treno carico, il vuoto è a 1800 m, e la distanza vale 3000 m. Si annulla in $3000/11 \approx 273$ s, quindi l'incontro è a $t \approx 573$ s, a $x \approx 3436$ m. L'incontro cade fuori dal raddoppio, e l'orario è pericoloso.
:::

::: esercizio Area e spostamento [base]
Un treno viaggia per 200 s a 6 m/s, si ferma per 60 s e poi viaggia per altri 150 s a 4 m/s, sempre nello stesso verso. Quanto vale lo spostamento? E la velocità media?
>>> soluzione
Lo spostamento è la somma delle aree: $1200 + 0 + 600 = 1800$ m. La velocità media vale $1800/410 \approx 4{,}4$ m/s.
:::
