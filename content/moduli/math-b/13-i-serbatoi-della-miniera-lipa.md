---
id: m13
titolo: I serbatoi della miniera Lipa
sottotitolo: Per recuperare i serbatoi sferici rimasti in una miniera chiusa, una gru con un carico garantito e un'equazione di terzo grado per il livello del ghiaccio; la monotonia dimostrata con una fattorizzazione, la bisezione letta dal lato sicuro e le incertezze sulla densità e sulla misura del livello raccolte in un'unica soglia
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: certificazione di un'approssimazione; intervallo che contiene la radice; errore massimo del punto medio; criterio di arresto; monotonia dimostrata senza derivate; numero di passi necessari
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafi «Bisezione: un intervallo che certifica la risposta» e «Dalla soluzione esatta all'errore controllato», ed esercizi svolti B.02, B.05 e B.12; per la densità del ghiaccio, circa 917 kg/m³, le tabelle di fisica; il caso e le sue cifre sono di fantasia
---
## Il caso {#caso}

La Miniera Lipa è chiusa da cinque anni, da quando il filone di silicati si è esaurito. Portare il minerale in orbita costava ormai più di quanto valesse. Nei piazzali aspettano ancora serbatoi, container e macchinari spenti. Adalgisa Bonomi vuole recuperare quattro serbatoi sferici per la colonia {{colonia}}, dove servirebbero come riserve d'acqua, e caricarli interi su un rover con la gru della miniera, che funziona ancora.

C'è un problema. I serbatoi contenevano acqua per il lavaggio del minerale, e a {{Tc|0}} °C quell'acqua è diventata ghiaccio. Svuotarli richiederebbe di scaldarli per giorni. Sollevarli pieni è più rapido, purché la massa totale resti entro il carico che la gru garantisce. Adalgisa chiede alla scuola di stabilire una regola semplice: fino a quale livello di ghiaccio un serbatoio si può sollevare?

## I serbatoi e la gru {#dati}

Ogni serbatoio è una sfera di raggio interno 1,5 m e ha una massa a vuoto di 1,8 t. Un misuratore a ultrasuoni, appoggiato sul fondo, legge l'altezza $h$ del ghiaccio con un'incertezza di 2 cm. Il volume di una calotta sferica di altezza $h$ in una sfera di raggio $r$ è
$$V(h)=\frac{\pi\,h^2\,(3r-h)}{3},$$
e con $r=1{,}5$ m diventa $V(h)=\pi\,h^2\,(4{,}5-h)/3$. Un serbatoio pieno contiene circa 14,14 m³ e, con il ghiaccio a 917 kg/m³, pesa in tutto 14,76 t.

La targa della gru indica un carico massimo di 12 t, riferito alla gravità terrestre. Quirino Lazzarini osserva che con {{gRel|2}} g la stessa forza corrisponde a una massa di circa 13,7 t. Adalgisa decide di restare a 12 t, per tre ragioni: all'avvio del sollevamento il carico oscilla e le forze superano quelle statiche, l'acciaio della gru è rimasto cinque anni al freddo senza manutenzione, e nessuno ha mai certificato la gru per questo pianeta. Un carico garantito è una promessa in una sola direzione: la massa deve stare sotto il limite, e ogni incertezza va spinta dalla parte della sicurezza.

## Un'equazione di terzo grado {#equazione}

La condizione limite è $1{,}8+\rho\,V(h)=12$, cioè $V(h)=10{,}2/\rho$. Con $\rho=0{,}917$ t/m³ il volume ammesso è circa 11,123 m³, e l'equazione
$$\frac{\pi\,h^2\,(4{,}5-h)}{3}=11{,}123$$
è di terzo grado. Iacopo Testoni potrebbe cercare una formula; preferisce dimostrare che la radice in $[0;3]$ esiste ed è unica, e poi approssimarla.

L'esistenza viene dai segni: $V(0)-11{,}123<0$ e $V(3)-11{,}123\approx3{,}01>0$, e un polinomio è continuo. Per l'unicità serve la monotonia. Il fatto fisico è evidente, perché aggiungendo ghiaccio il volume aumenta, ma Nerina Orlandini chiede di dimostrarlo con l'algebra. Per $0\le x<y\le3$,
$$V(y)-V(x)=\frac{\pi}{3}\,(y-x)\left[4{,}5\,(x+y)-(x^2+xy+y^2)\right].$$
Iacopo stima la parentesi quadra. Poiché $x$ e $y$ stanno fra 0 e 3, si ha $x^2\le3x$ e $y^2\le3y$; inoltre $xy\le(x+y)^2/4\le1{,}5\,(x+y)$, perché $x+y\le6$. Sommando, $x^2+xy+y^2\le4{,}5\,(x+y)$, e l'uguaglianza richiederebbe $x=y=3$, esclusa da $x<y$. La parentesi è positiva, e $V$ è strettamente crescente su $[0;3]$.

## La bisezione letta dal lato sicuro {#lato}

Iacopo vuole un errore di un millimetro. Da un intervallo lungo 3 m servono $3/2^{n+1}\le0{,}001$, cioè $2^{n+1}\ge3000$, quindi undici passi. Li esegue: $V(1{,}5)$ è troppo piccolo, $V(2{,}25)$ troppo grande, poi $1{,}875$ dà ancora poco, $2{,}0625$ poco, $2{,}15625$ troppo; dopo undici passi l'intervallo è $[2{,}1064;2{,}1079]$. Il valore vero è circa 2,1067 m.

Qui Nerina interviene sul modo di riportare il risultato. Il punto medio, 2,1072 m, ha un errore garantito inferiore a 0,8 mm, ma l'errore può avere entrambi i segni: il punto medio può stare sopra la radice, e un serbatoio riempito fino al punto medio potrebbe superare le 12 t di qualche chilogrammo. Per un carico garantito si riporta l'estremo sinistro dell'intervallo, 2,1064 m, che sta certamente sotto la radice, perché $V(2{,}1064)$ è stato calcolato ed è minore del volume ammesso. L'errore della bisezione resta lo stesso, ma tutto dalla parte giusta.

## Le incertezze {#incertezze}

L'equazione dipende da due numeri incerti. Il ghiaccio formato in un serbatoio può contenere bolle d'aria e impurità, e la sua densità può variare di qualche unità per mille; Adalgisa prende come caso peggiore 0,92 t/m³, che dà un volume ammesso di 11,087 m³. Con undici passi l'intervallo diventa $[2{,}0991;2{,}1006]$, e l'estremo sinistro è 2,0991 m. Poi c'è il misuratore: una lettura di $h$ può sottostimare il livello vero di 2 cm. La lettura massima ammessa è quindi $2{,}0991-0{,}02\approx2{,}079$ m, che Adalgisa arrotonda per difetto a 2,07 m.

Iacopo nota il peso relativo delle tre correzioni: la bisezione ha tolto meno di due millimetri, la densità circa sei, il misuratore venti. Il calcolo era il pezzo meno incerto della catena, e un'approssimazione con dieci cifre avrebbe cambiato la regola finale di nulla.

## La decisione {#decisione}

I quattro serbatoi danno letture di 1,70, 2,05, 2,09 e 2,60 m. Il primo e il secondo stanno sotto la soglia: anche con il caso peggiore la massa è al più 9,72 t e 11,83 t. Il quarto è chiaramente escluso, con oltre 14 t. Il terzo è il caso istruttivo. Con la lettura e la densità nominali la sua massa è 11,91 t, sotto il limite; con il livello sottostimato di 2 cm e la densità di 0,92 diventa 12,05 t, sopra. La regola lo esclude. Adalgisa lo farà scaldare finché il misuratore leggerà meno di 2,07 m, poi lo solleverà.

## Il controllo della cella di carico {#cella}

La gru della miniera ha una cella di carico, uno strumento che misura la forza sul gancio e la converte in una massa apparente. Adalgisa decide di usarla come controllo finale: il serbatoio viene sollevato di pochi centimetri, e soltanto se la cella conferma una massa entro il limite si procede al sollevamento completo. Per il secondo serbatoio, con la lettura di 2,05 m, il calcolo con i valori nominali dà 11,69 t, e la cella legge 11,7 t.

Iacopo nota che la cella è tarata per la gravità terrestre e va corretta: sul pianeta, a parità di massa, la forza sul gancio è {{gRel|2}} volte quella terrestre, e una cella tarata sulla Terra indicherebbe una massa più piccola del vero. Il tecnico della miniera l'ha già ritarata con un carico di massa nota. Il calcolo e la misura si controllano a vicenda: un forte disaccordo segnalerebbe un errore nella regola, nel misuratore di livello o nella cella stessa.

## Che cosa resta {#bilancio}

Una soglia di sicurezza si ottiene in quattro passi: dimostrare che la radice esiste ed è unica, approssimarla con un errore garantito, scegliere l'estremo dell'intervallo dalla parte della sicurezza e sottrarre le incertezze dei dati, ciascuna nella direzione sfavorevole. Il punto medio è la stima migliore quando l'errore conta in entrambe le direzioni; quando una direzione è proibita, conta l'estremo. Un errore di calcolo molto più piccolo delle incertezze dei dati è sufficiente, e oltre quel punto altri passi di bisezione non cambiano la decisione.

## Domande di controllo {#controllo}

::: esercizio Ghiaccio poroso [avanzato]
Se il ghiaccio avesse una densità di 0,90 t/m³, il livello limite salirebbe o scenderebbe? Imposta l'equazione e verifica che la radice è circa 2,14 m.
>>> soluzione
Il volume ammesso sale a $10{,}2/0{,}90\approx11{,}333$ m³, e per la monotonia il livello sale. $V(2{,}14)\approx11{,}32$ e $V(2{,}15)\approx11{,}38$: la radice sta fra 2,14 e 2,15, circa 2,143 m.
:::

::: esercizio La targa planetaria [avanzato]
Con un carico di 13,7 t invece di 12 t e la densità di 0,92, fra quali centimetri cade il livello limite?
>>> soluzione
$V(h)=11{,}9/0{,}92\approx12{,}935$ m³. $V(2{,}46)\approx12{,}929$ e $V(2{,}47)\approx12{,}97$: la radice sta fra 2,46 e 2,47 m.
:::

::: esercizio Monotonia per una sfera qualsiasi [avanzato]
Dimostra che $V(h)=\pi h^2(3r-h)/3$ è strettamente crescente su $[0;2r]$, adattando la fattorizzazione usata per $r=1{,}5$.
>>> soluzione
$V(y)-V(x)=\frac{\pi}{3}(y-x)\left[3r(x+y)-(x^2+xy+y^2)\right]$. Per $0\le x<y\le2r$: $x^2\le2rx$, $y^2\le2ry$ e $xy\le(x+y)^2/4\le r(x+y)$. La somma dà $x^2+xy+y^2\le3r(x+y)$, con uguaglianza solo per $x=y=2r$.
:::
