# Banca di physics-36 «Relatività ristretta» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-36')
k = lambda *p: cerca(C, *p)

B = Banca('physics-36', 60, 'Fisica', 'base', 'Relatività ristretta · modelli parametrici')
m = B.modello

# Coppie (beta in centesimi, gamma in centesimi) con gamma esatto: 60-80-100 e 28-96-100 danno 125 e 357/100.
m(
    'pf36-postulati',
    'postulati della relatività',
    [k('postulati')],
    'base',
    100,
    [
        vs('vel', [10, 20, 25, 40, 50, 60, 75, 80, 90, 95, 99]),
        vs('c', [300000]),
        vs('dist', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]),
    ],
    ['abs(vel)', 'abs(c)', 'abs(dist)', 'abs(vel-100)', 'abs(c-vel)', 'abs(c*vel-c)', 'abs(c-dist)'],
    'c',
    'risposta-c',
    'Una sonda a \\({{dist}}\\) unità astronomiche viaggia al \\({{vel}}\\) per cento della velocità della luce e accende un faro in avanti. A quale velocità misura la luce del faro chi sta a terra, in chilometri al secondo?',
    'Il secondo postulato dà a tutti la stessa velocità della luce: \\({{risposta}}\\) chilometri al secondo, qualunque sia il moto della sorgente.',
    format='\\({{valore}}\\ \\mathrm{km/s}\\)',
    distractors=[
        ('c+c*vel/100', 'La velocità della luce resta la stessa in ogni riferimento inerziale.'),
        ('c-c*vel/100', 'La velocità della luce resta la stessa in ogni riferimento inerziale.'),
        ('c*vel/100', 'Quella è la velocità della sonda.'),
        ('dist', 'Quella è la distanza della sonda, in unità astronomiche.'),
    ],
)

m(
    'pf36-simultaneita',
    'relatività della simultaneità',
    [k('simultaneità')],
    'media',
    120,
    [vs('lung', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), vs('beta', [20, 25, 40, 50, 60, 75, 80]), vs('c', [300])],
    [
        'abs(lung)',
        'abs(beta)',
        'abs(c)',
        'max(0,1-abs(lung*beta*1000-round(lung*beta*1000/(c*100))*c*100))',
        'abs(lung*beta*1000/(c*100)-lung)',
        'abs(lung*beta*1000/(c*100)-beta)',
    ],
    'lung*beta*1000/(c*100)',
    'risposta*c*100-lung*beta*1000',
    'Due orologi fermi l’uno rispetto all’altro e sincronizzati nel proprio riferimento distano \\({{lung}}\\) chilometri, e viaggiano in fila al \\({{beta}}\\) per cento della velocità della luce rispetto a un osservatore. Di quanto l’osservatore li trova sfasati fra loro, in microsecondi, con la luce a \\({{c}}\\) migliaia di chilometri al secondo?',
    'Lo sfasamento vale \\(vL/c^2={{risposta}}\\) microsecondi, con la distanza misurata nel riferimento degli orologi: quello di coda segna un tempo più avanzato, e la simultaneità dipende dal riferimento.',
    format='\\({{valore}}\\ \\mathrm{\\mu s}\\)',
    distractors=[
        ('lung', 'Quella è la distanza fra gli orologi, in chilometri.'),
        ('beta', 'Quella è la velocità, in percentuale della luce.'),
        ('lung*beta', 'Anche la velocità della luce entra nel conto.'),
        ('lung*beta*1000/(c*100)*2', 'Lo sfasamento si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf36-dilatazione-tempi',
    'dilatazione dei tempi',
    [k('dilatazione dei tempi')],
    'alta',
    130,
    [
        vs('proprio', [2, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200]),
        vs('gamma', [120, 125, 150, 175, 200, 250, 300, 400, 500, 625]),
    ],
    [
        'abs(proprio)',
        'abs(gamma)',
        'max(0,1-abs(proprio*gamma-round(proprio*gamma/100)*100))',
        'abs(proprio*gamma/100-proprio)',
        'abs(proprio*gamma/100-gamma)',
        'abs(proprio*gamma/100-proprio*100/gamma)',
    ],
    'proprio*gamma/100',
    'risposta*100-proprio*gamma',
    'Un orologio in moto segna \\({{proprio}}\\) secondi di tempo proprio, con fattore di Lorentz \\({{gamma/100|2}}\\). Quanto tempo misura chi lo vede passare?',
    'Il tempo si dilata: \\(\\gamma\\tau={{gamma/100|2}}\\cdot{{proprio}}={{risposta}}\\) secondi.',
    format='\\({{valore}}\\ \\mathrm{s}\\)',
    distractors=[
        ('proprio*100/gamma', 'Il tempo misurato da fuori supera quello proprio.'),
        ('proprio', 'Il fattore di Lorentz allunga il tempo misurato da fuori.'),
        ('gamma', 'Quello è il fattore di Lorentz, in centesimi.'),
        ('proprio*gamma', 'Il fattore di Lorentz si legge in centesimi.'),
    ],
)

m(
    'pf36-contrazione',
    'contrazione delle lunghezze',
    [k('contrazione')],
    'alta',
    130,
    [
        vs(
            'propria',
            [
                100,
                120,
                125,
                150,
                175,
                200,
                250,
                300,
                350,
                400,
                500,
                600,
                625,
                700,
                750,
                800,
                1000,
                1200,
                1250,
                1500,
                2000,
                2500,
                3000,
            ],
        ),
        vs('gamma', [120, 125, 150, 175, 200, 250, 300, 400, 500, 625]),
    ],
    [
        'abs(propria)',
        'abs(gamma)',
        'max(0,1-abs(propria*100-round(propria*100/gamma)*gamma))',
        'abs(propria*100/gamma-propria)',
        'abs(propria*100/gamma-gamma)',
        'abs(propria*100/gamma-propria*gamma/100)',
    ],
    'propria*100/gamma',
    'risposta*gamma-propria*100',
    'Un’astronave lunga \\({{propria}}\\) metri nel proprio riferimento viaggia con fattore di Lorentz \\({{gamma/100|2}}\\). Quanto la misura lunga chi la vede passare?',
    'La lunghezza si contrae: \\(L_0/\\gamma={{propria}}/{{gamma/100|2}}={{risposta}}\\) metri.',
    format='\\({{valore}}\\ \\mathrm{m}\\)',
    distractors=[
        ('propria*gamma/100', 'Chi vede l’astronave passare la misura più corta.'),
        ('propria', 'Il fattore di Lorentz accorcia la lunghezza misurata.'),
        ('gamma', 'Quello è il fattore di Lorentz, in centesimi.'),
        ('propria*100/gamma*2', 'La contrazione si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf36-lorentz',
    'trasformazioni di Lorentz',
    [k('trasformazioni di Lorentz')],
    'alta',
    140,
    [
        vs('x', [100, 120, 200, 250, 300, 400, 500, 600, 800, 1000]),
        vs('beta', [20, 28, 30, 40, 50, 60, 70, 75, 80, 90, 96]),
    ],
    ['abs(x)', 'abs(beta)'],
    'x*100/sqrt(10000-beta*beta)',
    '(risposta*risposta*(10000-beta*beta)-x*x*10000)/1000000',
    'Un evento sta a \\({{x}}\\) metri dall’origine in un riferimento, al tempo zero, e un secondo riferimento si muove lungo la stessa direzione al \\({{beta}}\\) per cento della velocità della luce. Quanto vale la coordinata dell’evento nel secondo riferimento?',
    "Le trasformazioni di Lorentz al tempo zero danno \\(x'=\\gamma x=\\dfrac{{{x}}}{\\sqrt{1-{{beta/100|2}}^2}}={{risposta|0}}\\) metri.",
    format='\\({{valore|0}}\\ \\mathrm{m}\\)',
    distractors=[
        ('x*sqrt(10000-beta*beta)/100', 'Al tempo zero la coordinata si moltiplica per il fattore di Lorentz.'),
        ('x', 'Il cambio di riferimento cambia la coordinata.'),
        ('x*10000/(10000-beta*beta)', 'Il fattore di Lorentz contiene la radice quadrata.'),
        ('x*100/(100-beta)', 'Sotto la radice sta uno meno il quadrato del rapporto fra le velocità.'),
    ],
)

m(
    'pf36-intervallo',
    'intervallo e diagramma di Minkowski',
    [k('intervallo')],
    'alta',
    140,
    [
        vs('ct', [5, 10, 13, 15, 17, 20, 25, 26, 29, 30, 34, 35, 37, 39, 40, 41, 45, 50, 51, 53, 55, 58, 60, 61, 65]),
        vs('x', [3, 4, 5, 6, 8, 9, 12, 15, 16, 20, 21, 24, 25, 28, 30, 33, 35, 36, 39, 40, 44, 45, 48, 52, 56, 60]),
    ],
    [
        'abs(ct)',
        'abs(x)',
        'max(0,ct-x)',
        'max(0,1-abs(ct*ct-x*x-round(sqrt(ct*ct-x*x))*round(sqrt(ct*ct-x*x))))',
        'abs(sqrt(ct*ct-x*x)-ct)',
        'abs(sqrt(ct*ct-x*x)-x)',
        'abs(sqrt(ct*ct-x*x)-ct+x)',
    ],
    'sqrt(ct*ct-x*x)',
    'risposta*risposta-ct*ct+x*x',
    'Due eventi distano \\({{x}}\\) unità nello spazio e \\({{ct}}\\) unità nel tempo moltiplicato per la velocità della luce. Quanto vale l’intervallo invariante?',
    'L’intervallo vale \\(\\sqrt{(ct)^2-x^2}=\\sqrt{{{ct*ct-x*x}}}={{risposta}}\\) unità, lo stesso per tutti i riferimenti inerziali.',
    format='\\({{valore}}\\)',
    distractors=[
        ('ct-x', 'L’intervallo nasce dalla differenza dei quadrati.'),
        ('ct', 'Anche la separazione spaziale entra nel conto.'),
        ('x', 'Anche la separazione temporale entra nel conto.'),
        ('sqrt(ct*ct-x*x)*2', 'L’intervallo si legge direttamente dalla radice.'),
    ],
)

m(
    'pf36-composizione',
    'composizione delle velocità',
    [k('composizione delle velocità')],
    'alta',
    140,
    [vs('u', [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), vs('v', [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90])],
    ['abs(u)', 'abs(v)', 'abs(u-v)', 'abs(10000+u*v-u*v)', 'abs(10000+u*v-u-v)', 'abs(10000+u*v-10000)'],
    '10000+u*v',
    'risposta-10000-u*v',
    'Una sonda viaggia al \\({{u}}\\) per cento della luce e ne lancia un’altra al \\({{v}}\\) per cento rispetto a sé. Quanto vale il denominatore \\(1+uv/c^2\\) della composizione relativistica, in diecimillesimi?',
    'Il denominatore vale \\(1+{{u}}\\cdot{{v}}/10000\\), cioè \\({{risposta}}\\) diecimillesimi: è questo termine a tenere il risultato sotto la velocità della luce, qualunque siano le due velocità di partenza.',
    format='\\({{valore}}\\) diecimillesimi',
    distractors=[
        ('u*v', 'Al prodotto delle due velocità va aggiunta l’unità, cioè diecimila diecimillesimi.'),
        ('10000', 'Il prodotto delle due velocità si aggiunge all’unità.'),
        ('10000+u+v', 'Nel denominatore compare il prodotto delle due velocità.'),
        ('(u+v)*100', 'Quella è la somma classica delle velocità, in centesimi.'),
    ],
)

m(
    'pf36-doppler',
    'effetto Doppler relativistico',
    [k('Doppler')],
    'alta',
    140,
    [vs('f0', [100, 120, 125, 150, 200, 240, 250, 300, 400, 500, 600, 750, 1000]), vs('fat', [2, 3, 4, 5])],
    [
        'abs(f0)',
        'abs(fat)',
        'abs(fat-1)',
        'max(0,1-abs(f0-round(f0/fat)*fat))',
        'abs(f0/fat-f0*fat)',
        'abs(f0/fat-f0)',
        'abs(f0/fat-fat)',
    ],
    'f0/fat',
    'risposta*fat-f0',
    'Una sorgente che si allontana emette a \\({{f0}}\\) megahertz e il fattore Doppler relativistico vale \\({{fat}}\\). Quale frequenza si riceve?',
    'Allontanandosi la frequenza si abbassa del fattore Doppler: \\({{f0}}/{{fat}}={{risposta}}\\) megahertz.',
    format='\\({{valore}}\\ \\mathrm{MHz}\\)',
    distractors=[
        ('f0*fat', 'Una sorgente che si allontana abbassa la frequenza ricevuta.'),
        ('f0', 'Il moto della sorgente cambia la frequenza ricevuta.'),
        ('fat', 'Quello è il fattore Doppler.'),
        ('f0/fat*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf36-quantita-moto',
    'quantità di moto ed energia relativistiche',
    [k('quantità di moto ed energia')],
    'alta',
    140,
    [
        vs('p0', [2, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200]),
        vs('gamma', [120, 125, 150, 175, 200, 250, 300, 400, 500, 625]),
    ],
    [
        'abs(p0)',
        'abs(gamma)',
        'max(0,1-abs(p0*gamma-round(p0*gamma/100)*100))',
        'abs(p0*gamma/100-p0)',
        'abs(p0*gamma/100-gamma)',
        'abs(p0*gamma/100-p0*100/gamma)',
    ],
    'p0*gamma/100',
    'risposta*100-p0*gamma',
    'Una particella avrebbe quantità di moto \\({{p0}}\\) unità secondo la meccanica classica, e il suo fattore di Lorentz vale \\({{gamma/100|2}}\\). Quanto vale la quantità di moto relativistica?',
    'La quantità di moto relativistica vale \\(\\gamma m v={{gamma/100|2}}\\cdot{{p0}}={{risposta}}\\) unità, e cresce senza limite avvicinandosi alla velocità della luce.',
    format='\\({{valore}}\\)',
    distractors=[
        ('p0', 'Il fattore di Lorentz aumenta la quantità di moto.'),
        ('p0*100/gamma', 'Il fattore di Lorentz moltiplica la quantità di moto classica.'),
        ('gamma', 'Quello è il fattore di Lorentz, in centesimi.'),
        ('p0*gamma', 'Il fattore di Lorentz si legge in centesimi.'),
    ],
)

m(
    'pf36-massa-energia',
    'equivalenza fra massa ed energia',
    [k('equivalenza')],
    'alta',
    140,
    [
        vs('massa', [2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 25, 30, 40, 50]),
        vs('c2', [9]),
        vs('ore', [2, 3, 4, 5, 6, 8, 10, 12, 24]),
    ],
    [
        'abs(massa)',
        'abs(c2)',
        'abs(ore)',
        'abs(massa-c2)',
        'abs(massa*c2-massa)',
        'abs(massa*c2-c2)',
        'abs(massa-1)',
        'abs(massa*c2-ore)',
    ],
    'massa*c2',
    'risposta-massa*c2',
    'Una massa di \\({{massa}}\\) grammi si converte interamente in energia in \\({{ore}}\\) ore, con il quadrato della velocità della luce pari a \\({{c2}}\\cdot 10^{16}\\) metri quadrati al secondo quadrato. Quanta energia si libera, in unità di \\(10^{13}\\) joule?',
    'L’equivalenza dà \\(E=mc^2={{massa}}\\cdot{{c2}}={{risposta}}\\) unità di \\(10^{13}\\) joule: un solo grammo vale quanto una grande centrale elettrica in un giorno.',
    format='\\({{valore}}\\)',
    distractors=[
        ('massa', 'Quella è la massa, in grammi.'),
        ('c2', 'Quello è il quadrato della velocità della luce, senza la potenza di dieci.'),
        ('massa+c2', 'Massa e quadrato della velocità della luce si moltiplicano.'),
        ('ore', 'Quelle sono le ore impiegate dalla conversione.'),
    ],
)

m(
    'pf36-gemelli',
    'paradosso dei gemelli',
    [k('gemelli')],
    'alta',
    140,
    [vs('proprio', [2, 4, 5, 8, 10, 20, 25, 40, 50]), vs('gamma', [125, 200, 250, 500])],
    [
        'abs(proprio)',
        'abs(gamma)',
        'max(0,1-abs(proprio*gamma-round(proprio*gamma/100)*100))',
        'max(0,proprio*gamma/100-proprio)',
        'abs(proprio*gamma/100-proprio-proprio)',
        'abs(proprio*gamma/100-proprio-gamma)',
    ],
    'proprio*gamma/100-proprio',
    'risposta*100-proprio*gamma+proprio*100',
    'Un gemello viaggia e torna dopo \\({{proprio}}\\) anni del proprio orologio, con fattore di Lorentz \\({{gamma/100|2}}\\) durante il viaggio. Di quanti anni risulta più giovane dell’altro al ritorno?',
    'Il gemello a casa invecchia di \\({{proprio*gamma/100}}\\) anni, quindi la differenza vale \\({{risposta}}\\) anni: a rompere la simmetria è l’accelerazione di chi torna indietro.',
    format='\\({{valore}}\\) anni',
    distractors=[
        ('proprio*gamma/100', 'Quello è il tempo trascorso per il gemello rimasto a casa.'),
        ('proprio', 'Quello è il tempo proprio del viaggiatore.'),
        ('gamma', 'Quello è il fattore di Lorentz, in centesimi.'),
        ('proprio*gamma/100+proprio', 'La differenza nasce da una sottrazione.'),
    ],
)

m(
    'pf36-satellitare',
    'relatività e navigazione satellitare',
    [k('navigazione satellitare')],
    'alta',
    140,
    [vs('scarto', [2, 4, 5, 8, 10, 20, 25, 38, 40, 50]), vs('giorni', [2, 3, 4, 5, 6, 8, 10, 20, 30])],
    [
        'abs(scarto)',
        'abs(giorni)',
        'abs(scarto-giorni)',
        'abs(scarto*giorni-scarto)',
        'abs(scarto*giorni-giorni)',
        'abs(giorni-1)',
    ],
    'scarto*giorni',
    'risposta-scarto*giorni',
    'Gli orologi di un satellite accumulano \\({{scarto}}\\) microsecondi di scarto al giorno rispetto a terra. Quanto scarto si accumula in \\({{giorni}}\\) giorni, senza correzione?',
    'Lo scarto cresce con il tempo: \\({{scarto}}\\cdot{{giorni}}={{risposta}}\\) microsecondi, e ogni microsecondo vale circa trecento metri di errore in posizione.',
    format='\\({{valore}}\\ \\mathrm{\\mu s}\\)',
    distractors=[
        ('scarto', 'Quello è lo scarto di un solo giorno.'),
        ('giorni', 'Quello è il numero dei giorni.'),
        ('scarto+giorni', 'Lo scarto giornaliero va moltiplicato per i giorni.'),
        ('scarto*giorni/2', 'Il prodotto vale senza fattori.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-36')
