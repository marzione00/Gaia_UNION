---
id: m16
titolo: Sintesi dell'oscillatore armonico
sottotitolo: Formule, unità, mappa dei concetti e numeri del pianeta in una pagina
tipo: sintesi
livello: base
minuti: 15
luogo: base
concetti: forza di richiamo e posizione di equilibrio; legge di Hooke e costante elastica; equazione del moto armonico; ampiezza, pulsazione, fase; periodo e frequenza; energia cinetica e potenziale elastica; pendolo semplice; frequenza propria e risonanza
fonti: Libro della galassia, capitolo «Oscillazioni armoniche», formulario ragionato e glossario
c-P1: 2*pi*sqrt(1/g)
c-P1E: 2*pi*sqrt(1/g0)
c-Ls: g/pi^2
---
## Le formule {#formule}

| Grandezza | Formula | Unità |
|---|---|---|
| Forza di richiamo (legge di Hooke) | $F = -kx$ | N |
| Equazione del moto | $a = -\omega^2 x$ | m/s² |
| Pulsazione di una massa su una molla | $\omega = \sqrt{k/m}$ | rad/s |
| Legge oraria | $x(t) = A\cos(\omega t + \varphi)$ | m |
| Velocità | $v(t) = -\omega A\sin(\omega t + \varphi)$ | m/s |
| Periodo e frequenza | $T = 2\pi/\omega$, $f = 1/T$ | s, Hz |
| Energia potenziale elastica | $U = \frac12 k x^2$ | J |
| Energia totale | $E = \frac12 k A^2 = \frac12 m v_{\max}^2$ | J |
| Velocità in funzione della posizione | $v = \pm\omega\sqrt{A^2 - x^2}$ | m/s |
| Periodo del pendolo semplice | $T = 2\pi\sqrt{L/g}$ | s |
| Periodo del pendolo fisico | $T = 2\pi\sqrt{I/(mgd)}$ | s |
| Periodo di una boa | $T = 2\pi\sqrt{d/g}$ | s |
| Gravità da un pendolo | $g = 4\pi^2 L/T^2$ | m/s² |

## Che cosa dipende da che cosa {#dipendenze}

Il periodo di un oscillatore dipende dalla sua «molla» e dalla sua «inerzia», mai dall'ampiezza finché il modello armonico vale. Per una massa su una molla la molla è la costante $k$ e l'inerzia la massa: la gravità del pianeta sposta l'equilibrio ma lascia invariato il ritmo. Per un pendolo la «molla» è la gravità e il posto dell'inerzia lo prende la lunghezza: la massa si semplifica. Per una boa il richiamo è il peso dell'acqua spostata, e il periodo dipende dalla profondità di immersione e dalla gravità. L'energia dell'oscillatore dipende invece dall'ampiezza, con il suo quadrato.

## I numeri di {{pianeta}} {#numeri}

- Gravità: $g = {{g|2}}\un{m/s^2}$, pari a {{gRel|2}} volte quella terrestre.
- Pendolo lungo un metro: periodo {{P1|3}} s, contro {{P1E|3}} s sulla Terra.
- Pendolo che batte il secondo, con periodo di due secondi: lungo {{Ls|3}} m.
- Orologio a pendolo regolato sulla Terra: va più lento del fattore $\sqrt{g/g_0}$ e perde alcune ore al giorno.
- Masse su molle, diapason e cristalli di quarzo: stesso ritmo che sulla Terra.

## La mappa dei concetti {#mappa}

1. **Equilibrio stabile e forza di richiamo** (capitolo «La forza che riporta indietro»): da qui parte tutto.
2. **Legge di Hooke ed equazione del moto**: una forza proporzionale allo spostamento dà un'accelerazione proporzionale allo spostamento.
3. **Soluzione e grandezze del moto**: ampiezza e fase dipendono dalle condizioni iniziali, la pulsazione dal sistema (modulo «Perché proprio il coseno»).
4. **Isocronismo**: conseguenza diretta della proporzionalità; base di tutti gli orologi (moduli sulla storia e sulla biografia dell'orologio).
5. **Energia**: scambio fra cinetica e potenziale, ritratto di fase (capitolo «Energia che passa di mano»).
6. **Pendolo**: un oscillatore armonico per piccoli angoli, con la gravità come richiamo (capitolo sul pendolo, esperimento al cippo, diario della spedizione).
7. **Limiti del modello**: grandi ampiezze, attrito, masse distribuite (modulo «Modello e limiti», registro dell'anemometro).
8. **Risonanza**: una spinta periodica con la frequenza propria accumula energia (passerelle, altalene, meduse, gas serra).

## Gli errori più frequenti {#errori}

- Pensare che un'oscillazione più ampia duri di più: il periodo è indipendente dall'ampiezza nel modello armonico.
- Pensare che una massa maggiore renda più lento un pendolo: la massa si semplifica.
- Confondere periodo e frequenza, che sono l'uno l'inverso dell'altra.
- Usare i gradi invece dei radianti nella formula del pendolo o nell'approssimazione $\sin\theta \approx \theta$.
- Dimenticare che l'energia dipende dal quadrato dell'ampiezza.
- Applicare la formula dei piccoli angoli a oscillazioni di decine di gradi senza correzione.

## Domande di controllo {#controllo}

::: esercizio Una sola frase [base]
Riassumi in una frase che cosa decide il periodo di una massa su una molla e che cosa decide quello di un pendolo.
>>> soluzione
Il periodo di una massa su una molla dipende dalla massa e dalla costante elastica, e la gravità è ininfluente; quello di un pendolo dipende dalla lunghezza e dalla gravità, e la massa è ininfluente.
:::
