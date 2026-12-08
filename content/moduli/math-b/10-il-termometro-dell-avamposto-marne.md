---
id: m10
titolo: Il termometro dell'avamposto Marne
sottotitolo: Un termometro a resistenza di platino trasforma ogni lettura sotto lo zero in un'equazione di quarto grado; la monotonia dimostrata termine per termine, la bisezione eseguita dal registratore dati, il numero di passi scelto in base alla tolleranza del sensore e il confronto con le approssimazioni lineare e di secondo grado
tipo: strumento
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: monotonia dimostrata senza derivate; unicità e monotonia stretta; metodo di bisezione; numero di passi necessari; criterio di arresto; confronto fra metodi
fonti: Matematica di base, dispensa del corso, approfondimento «Esistenza, unicità e approssimazione», paragrafi «Bisezione: un intervallo che certifica la risposta» e «Dalla soluzione esatta all'errore controllato», ed esercizi svolti B.02 e B.05; per l'equazione di Callendar e Van Dusen, i suoi coefficienti e le classi di tolleranza, la norma IEC 60751
---
## Un filo di platino {#strumento}

All'Excubitorium Marne, a meno di un chilometro dalla colonia {{colonia}}, undici ricercatori studiano come si alterano le rocce esposte. Baldassarre Spadoni ha fissato sulla superficie di un affioramento di arenaria un sensore che registra la temperatura ogni dieci minuti: le escursioni fra il giorno e la notte, che dilatano e contraggono i granuli, sono una delle cause dello sgretolamento. Il sensore è un termometro a resistenza: un sottile filo di platino la cui resistenza elettrica cresce con la temperatura. Il modello più diffuso, chiamato Pt100, ha una resistenza di 100 Ω a 0 °C.

Lo strumento misura una resistenza, e la temperatura va ricavata. La norma internazionale IEC 60751 fissa la relazione fra le due grandezze con l'equazione di Callendar e Van Dusen. Per una temperatura $t$ in gradi Celsius compresa fra $-200$ e $0$ °C,
$$R(t)=100\,\Omega\cdot\left[1+A\,t+B\,t^2+C\,(t-100)\,t^3\right],$$
con $A=3{,}9083\cdot10^{-3}$, $B=-5{,}775\cdot10^{-7}$ e $C=-4{,}183\cdot10^{-12}$. Sopra lo zero il termine con $C$ manca.

## Sopra e sotto lo zero {#zero}

Iacopo Testoni nota la differenza. Sopra lo zero l'equazione $R(t)=R_{\text{misurata}}$ è di secondo grado e si risolve con la formula. Per una lettura di 120 Ω si ottiene $t\approx51{,}57$ °C. Sotto lo zero l'equazione è di quarto grado. Una formula risolutiva per le equazioni di quarto grado esiste, trovata da Ludovico Ferrari nel Cinquecento, ma è così lunga che nessun registratore dati la usa. Sul pianeta, con una temperatura media di {{Tc|0}} °C, quasi tutte le letture cadono sotto lo zero.

Il registratore dell'avamposto risolve ogni lettura con la bisezione. Prima di affidargli il calcolo, Nerina Orlandini chiede di dimostrare che la radice esiste e che è una sola.

## Una radice sola, termine per termine {#unicita}

Sull'intervallo $[-200;0]$ la funzione $R(t)$ è la somma di quattro termini, e Iacopo li esamina uno alla volta, senza derivate. La costante non cambia. Il termine $A\,t$, con $A>0$, cresce con $t$. Il termine $B\,t^2$ ha $B<0$; per $t$ negativo che cresce verso zero, $t^2$ diminuisce, e moltiplicato per un numero negativo cresce. L'ultimo termine si scrive $C\,t^4-100\,C\,t^3$. Il primo pezzo cresce per la stessa ragione di $B\,t^2$, perché $t^4$ diminuisce e $C<0$; il secondo ha coefficiente $-100\,C>0$ e $t^3$ crescente, quindi cresce. La somma di funzioni crescenti, almeno una delle quali strettamente, è strettamente crescente.

Ne seguono due cose. A ogni resistenza fra 18,52 Ω, il valore a $-200$ °C, e 100 Ω corrisponde una e una sola temperatura. E per una lettura in quell'intervallo i segni di $R(t)-R_{\text{misurata}}$ agli estremi $-200$ e $0$ sono opposti: la bisezione parte sempre da una situazione corretta.

## Una lettura notturna {#bisezione}

Una notte il sensore legge 85,00 Ω. Baldassarre sa che sul pianeta le temperature notturne di rado scendono sotto $-50$ °C, e restringe l'intervallo iniziale a $[-50;0]$, dopo aver controllato i segni: $R(-50)-85\approx-4{,}69$ e $R(0)-85=15$. Il primo punto medio, $-25$, dà $+5{,}19$, e l'intervallo diventa $[-50;-25]$; il secondo, $-37{,}5$, dà $+0{,}26$, e l'intervallo diventa $[-50;-37{,}5]$; il terzo, $-43{,}75$, dà $-2{,}21$, e l'intervallo diventa $[-43{,}75;-37{,}5]$. Dopo dodici passi l'intervallo è $[-38{,}159;-38{,}147]$, lungo 0,012 °C, e il punto medio $-38{,}153$ °C ha un errore garantito inferiore a 0,0062 °C. Il valore vero, calcolato con molti altri passi, è $-38{,}1565$ °C.

## Quanti passi servono davvero {#passi}

Il registratore potrebbe continuare per trenta passi, ma Nerina chiede se abbia senso. La norma IEC 60751 assegna a ogni sensore una classe di tolleranza: per la classe A lo scarto ammesso è $\pm(0{,}15+0{,}002\,|t|)$ °C, per la classe B $\pm(0{,}3+0{,}005\,|t|)$ °C. A $-38$ °C un sensore di classe A può sbagliare di circa 0,23 °C. Vicino a quella temperatura la resistenza cambia di circa 0,40 Ω per grado, e un ohmmetro che legge con una risoluzione di 0,001 Ω distingue variazioni di 0,0025 °C.

Il criterio di arresto si sceglie in base a questi numeri. Un errore di calcolo di 0,01 °C è circa venti volte più piccolo della tolleranza del sensore e quattro volte più grande della risoluzione dell'ohmmetro: oltre quella soglia la bisezione aggiungerebbe cifre che nessuna misura sostiene. Da $[-50;0]$ servono $50/2^{n+1}\le0{,}01$, cioè $2^{n+1}\ge5000$, e quindi $n=12$, il numero di passi già usato.

Con un sensore di classe B il ragionamento cambia di poco. A $-38$ °C la tolleranza è di circa 0,49 °C, e un criterio di arresto di 0,05 °C resta dieci volte più piccolo. Da $[-50;0]$ basta allora $2^{n+1}\ge1000$, cioè nove passi invece di dodici. Il numero di passi segue la qualità del sensore.

## La taratura al punto del ghiaccio {#taratura}

Prima di installare il sensore, Baldassarre lo ha controllato in laboratorio, immerso in una miscela di acqua e ghiaccio fondente, che sta a 0 °C. Il sensore doveva leggere 100,00 Ω. Per la classe A la norma ammette a 0 °C uno scarto di 0,15 °C, cioè circa 0,06 Ω. Iacopo calcola che cosa succederebbe se la resistenza a 0 °C fosse 100,06 Ω e il registratore continuasse a usare 100: la lettura notturna di 85,00 Ω verrebbe tradotta in $-38{,}16$ °C invece che in $-38{,}29$ °C, con un errore di circa 0,13 °C.

È un errore che nessun numero di passi di bisezione può correggere, perché sta nell'equazione e lascia intatto il calcolo. La taratura serve proprio a misurare questo scarto e a inserirlo nell'equazione: con il valore misurato al posto di 100, la stessa bisezione dà la temperatura corretta. Baldassarre annota sul registro del sensore la resistenza misurata al punto del ghiaccio e la data, e ripete il controllo ogni anno.

## Le scorciatoie {#scorciatoie}

Iacopo propone due scorciatoie. La prima trascura $B$ e $C$ e risolve un'equazione di primo grado: $t\approx(0{,}85-1)/A\approx-38{,}38$ °C, con un errore di 0,22 °C, pari all'intera tolleranza del sensore. La seconda trascura soltanto $C$ e risolve un'equazione di secondo grado: $t\approx-38{,}165$ °C, con un errore di 0,008 °C, del tutto accettabile. Alle temperature del pianeta il termine di quarto grado pesa poco: a $-32$ °C sposta la resistenza di appena 0,0018 Ω.

La scorciatoia di secondo grado peggiora a temperature più basse. Vicino agli Aranei Osrin, dove il ghiaccio di anidride carbonica si forma intorno a $-111$ °C, trascurare $C$ porta a un errore di 0,30 °C; a $-150$ °C l'errore sale a 0,86 °C, e a $-200$ °C supera i due gradi. Baldassarre lascia nel registratore la bisezione sull'equazione completa: dodici passi a ogni lettura costano al processore una frazione di millisecondo, e la stessa procedura vale in tutto l'intervallo della norma.

## Domande di controllo {#controllo}

::: esercizio Il peso dei termini [medio]
Calcola $R(-32)$ e il contributo di ciascuno dei termini $A\,t$, $B\,t^2$ e $C\,(t-100)\,t^3$, in ohm.
>>> soluzione
$100\,A\,t\approx-12{,}507$ Ω, $100\,B\,t^2\approx-0{,}059$ Ω, $100\,C\,(t-100)\,t^3\approx-0{,}0018$ Ω. $R(-32)\approx87{,}43$ Ω.
:::

::: esercizio Un millesimo di grado [medio]
Quanti passi di bisezione servono, partendo da $[-50;0]$, per garantire un errore di 0,001 °C? Ha senso chiederli con un sensore di classe A?
>>> soluzione
$50/2^{n+1}\le0{,}001$ richiede $2^{n+1}\ge50\,000$; $2^{16}=65\,536$, quindi $n=15$. Con una tolleranza di circa 0,2 °C, quelle cifre sono prive di significato fisico.
:::

::: esercizio Una lettura sopra lo zero [medio]
Il sensore, portato in laboratorio, legge 120,00 Ω. Imposta l'equazione di secondo grado e trova la temperatura.
>>> soluzione
$B\,t^2+A\,t-0{,}2=0$. La radice con significato fisico è $t=\dfrac{-A+\sqrt{A^2+0{,}8\,B}}{2B}\approx51{,}57$ °C.
:::
