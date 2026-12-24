# Banca di physics-27 «Ottica geometrica e strumenti» (2.2.0).
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))
from banca import Banca, carta, cerca, controlla, vs

C = carta('physics-27')
k = lambda *p: cerca(C, *p)

B = Banca('physics-27', 51, 'Fisica', 'base', 'Ottica geometrica e strumenti · modelli parametrici')
m = B.modello

m(
    'pf27-specchio-piano',
    'riflessione e specchi piani',
    [k('specchi piani')],
    'base',
    90,
    [
        vs('dist', [20, 24, 30, 36, 40, 48, 50, 60, 75, 80, 100, 120, 150, 200]),
        vs('alt', [120, 150, 160, 170, 180, 190, 200]),
    ],
    ['abs(dist)', 'abs(alt)', 'abs(dist-alt)', 'abs(2*dist-alt)', 'abs(2*dist-dist)'],
    '2*dist',
    'risposta-2*dist',
    'Una persona alta \\({{alt}}\\) centimetri sta a \\({{dist}}\\) centimetri da uno specchio piano. A che distanza da lei si forma la sua immagine?',
    'Lo specchio piano forma un’immagine simmetrica, tanto dietro quanto l’oggetto sta davanti: la distanza fra i due vale \\(2\\cdot{{dist}}={{risposta}}\\) centimetri.',
    format='\\({{valore}}\\ \\mathrm{cm}\\)',
    distractors=[
        ('dist', 'Quella è la distanza dallo specchio, mentre l’immagine sta altrettanto dietro.'),
        ('dist/2', 'L’immagine sta dietro lo specchio alla stessa distanza dell’oggetto.'),
        ('alt', 'Quella è l’altezza della persona, in centimetri.'),
        ('dist*4', 'La distanza raddoppia una volta sola.'),
    ],
)

m(
    'pf27-snell',
    'rifrazione e legge di Snell',
    [k('Snell')],
    'media',
    120,
    [
        vs('n1', [10, 13, 15, 20, 24, 25, 30, 33, 40]),
        vs('n2', [10, 13, 15, 20, 24, 25, 30, 33, 40]),
        vs('sen1', [20, 25, 40, 50, 60, 75, 80]),
    ],
    [
        'abs(n1)',
        'abs(n2)',
        'abs(sen1)',
        'abs(n1-n2)',
        'max(0,1-abs(n1*sen1-round(n1*sen1/n2)*n2))',
        'max(0,100-n1*sen1/n2)',
        'abs(n1*sen1/n2-sen1)',
        'abs(n1*sen1/n2-n2*sen1/n1)',
    ],
    'n1*sen1/n2',
    'risposta*n2-n1*sen1',
    'Un raggio passa da un mezzo di indice \\({{n1/10|1}}\\) a uno di indice \\({{n2/10|1}}\\), con seno dell’angolo di incidenza pari a \\({{sen1/100|2}}\\). Quanto vale il seno dell’angolo di rifrazione, in centesimi?',
    'La legge di Snell dà \\(n_1\\sin\\theta_1=n_2\\sin\\theta_2\\), quindi il seno cercato vale \\({{risposta}}\\) centesimi.',
    format='\\({{valore}}\\) centesimi',
    distractors=[
        ('n2*sen1/n1', 'Gli indici vanno scambiati nel rapporto.'),
        ('sen1', 'Il cambio di mezzo piega il raggio.'),
        ('n1*sen1', 'L’indice del secondo mezzo sta al denominatore.'),
        ('sen1*2', 'Il rapporto fra gli indici decide il fattore.'),
    ],
)

m(
    'pf27-indice',
    'indice di rifrazione e dispersione',
    [k('indice di rifrazione')],
    'media',
    110,
    [
        vs('n10', [12, 13, 15, 16, 20, 24, 25, 30, 32, 33, 40, 50, 60, 75]),
        vs('c', [300, 600, 1200, 2400, 3000, 6000]),
        vs('lam', [400, 450, 500, 550, 600, 650]),
    ],
    [
        'abs(n10)',
        'abs(c)',
        'abs(lam)',
        'abs(c*10/n10-lam)',
        'abs(n10-10)',
        'max(0,1-abs(c*10-round(c*10/n10)*n10))',
        'abs(c*10/n10-c)',
        'abs(c*10/n10-n10)',
        'abs(c*10/n10-c*n10/10)',
    ],
    'c*10/n10',
    'risposta*n10-c*10',
    'A \\({{lam}}\\) nanometri un mezzo ha indice di rifrazione \\({{n10/10|1}}\\) e la luce nel vuoto viaggia a \\({{c}}\\) unità. A quale velocità viaggia dentro il mezzo?',
    'La velocità nel mezzo vale \\(c/n={{c}}/{{n10/10|1}}={{risposta}}\\) unità, e la dipendenza dell’indice dalla lunghezza d’onda dà la dispersione.',
    format='\\({{valore}}\\)',
    distractors=[
        ('c*n10/10', 'Dentro un mezzo la luce rallenta.'),
        ('c', 'Quella è la velocità nel vuoto.'),
        ('lam', 'Quella è la lunghezza d’onda, in nanometri.'),
        ('c*10/n10*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf27-riflessione-totale',
    'riflessione totale',
    [k('riflessione totale'), k('Snell')],
    'alta',
    130,
    [
        vs('n1', [12, 13, 15, 16, 20, 24, 25, 30, 32, 33, 40, 48, 50, 60, 64, 75, 80]),
        vs('n2', [10, 11, 12, 13, 14, 15, 16, 18, 20, 22, 24, 25, 27, 30, 32, 33, 36, 40, 44, 48, 50, 55, 60, 64]),
    ],
    [
        'abs(n1)',
        'abs(n2)',
        'max(0,n1-n2)',
        'max(0,1-abs(n2*100-round(n2*100/n1)*n1))',
        'abs(n2*100/n1-100)',
        'abs(n2*100/n1-n1*100/n2)',
        'abs(n2*100/n1-n2)',
    ],
    'n2*100/n1',
    'risposta*n1-n2*100',
    'Un raggio passa da un mezzo di indice \\({{n1/10|1}}\\) a uno di indice \\({{n2/10|1}}\\). Quanto vale il seno dell’angolo limite, in centesimi?',
    'L’angolo limite ha seno pari al rapporto fra gli indici: \\({{n2/10|1}}/{{n1/10|1}}\\), cioè \\({{risposta}}\\) centesimi; oltre quell’angolo la luce resta dentro.',
    format='\\({{valore}}\\) centesimi',
    distractors=[
        ('n1*100/n2', 'Il seno resta minore di uno, quindi il rapporto va preso con l’indice minore al numeratore.'),
        ('n2', 'Quello è l’indice del secondo mezzo, in decimi.'),
        ('n1-n2', 'Il seno dell’angolo limite nasce da un rapporto.'),
        ('n2*100/n1*2', 'Il rapporto si legge direttamente, senza fattori.'),
    ],
)

m(
    'pf27-specchio-sferico',
    'specchi sferici',
    [k('specchi sferici')],
    'media',
    120,
    [
        vs('rag', [20, 24, 30, 36, 40, 48, 60, 72, 80, 100, 120, 160, 200]),
        vs('ogg', [50, 60, 80, 100, 120, 150, 200, 300]),
    ],
    [
        'abs(rag)',
        'abs(ogg)',
        'max(0,1-abs(rag-round(rag/2)*2))',
        'abs(rag/2-rag)',
        'abs(rag/2-rag/4)',
        'abs(rag-20)',
        'abs(rag/2-ogg)',
    ],
    'rag/2',
    'risposta*2-rag',
    'Uno specchio sferico ha raggio di curvatura \\({{rag}}\\) centimetri e un oggetto posto a \\({{ogg}}\\) centimetri. Quanto vale la sua distanza focale?',
    'Il fuoco di uno specchio sferico sta a metà del raggio: \\({{rag}}/2={{risposta}}\\) centimetri.',
    format='\\({{valore}}\\ \\mathrm{cm}\\)',
    distractors=[
        ('rag', 'Quello è il raggio di curvatura, mentre il fuoco sta a metà strada.'),
        ('rag*2', 'Il fuoco sta fra lo specchio e il centro di curvatura.'),
        ('rag/4', 'Il fuoco sta a metà del raggio.'),
        ('ogg', 'Quella è la distanza dell’oggetto, in centimetri.'),
    ],
)

m(
    'pf27-lenti-sottili',
    'lenti sottili e punti coniugati',
    [k('lenti sottili')],
    'alta',
    140,
    [vs('foc', [10, 12, 15, 20, 24, 30, 40, 60]), vs('ogg', [12, 15, 20, 24, 30, 36, 40, 48, 60, 72, 80, 90, 120])],
    [
        'abs(foc)',
        'abs(ogg)',
        'max(0,ogg-foc)',
        'max(0,1-abs(foc*ogg-round(foc*ogg/(ogg-foc))*(ogg-foc)))',
        'abs(foc*ogg/(ogg-foc)-ogg)',
        'abs(foc*ogg/(ogg-foc)-foc)',
        'abs(foc*ogg/(ogg-foc)-ogg-foc)',
    ],
    'foc*ogg/(ogg-foc)',
    'risposta*(ogg-foc)-foc*ogg',
    'Una lente sottile ha distanza focale \\({{foc}}\\) centimetri e un oggetto sta a \\({{ogg}}\\) centimetri. A che distanza si forma l’immagine?',
    'Dall’equazione dei punti coniugati \\(1/f=1/p+1/q\\) segue \\(q={{foc}}\\cdot{{ogg}}/({{ogg}}-{{foc}})={{risposta}}\\) centimetri.',
    format='\\({{valore}}\\ \\mathrm{cm}\\)',
    distractors=[
        ('ogg-foc', 'La formula dei punti coniugati lega gli inversi delle distanze.'),
        ('foc', 'Quella è la distanza focale, in centimetri.'),
        ('ogg', 'Quella è la distanza dell’oggetto, in centimetri.'),
        ('foc+ogg', 'La formula dei punti coniugati lega gli inversi delle distanze.'),
    ],
)

m(
    'pf27-ingrandimento',
    'ingrandimento',
    [k('ingrandimento'), k('lenti sottili')],
    'media',
    120,
    [vs('imm', [12, 18, 24, 30, 36, 48, 60, 72, 90, 120, 150, 180, 240]), vs('ogg', [2, 3, 4, 5, 6, 8, 10, 12, 15])],
    [
        'abs(imm)',
        'abs(ogg)',
        'max(0,imm-ogg)',
        'max(0,1-abs(imm-round(imm/ogg)*ogg))',
        'abs(imm/ogg-imm)',
        'abs(imm/ogg-ogg)',
        'abs(imm/ogg-imm*ogg)',
        'abs(imm/ogg-1)',
    ],
    'imm/ogg',
    'risposta*ogg-imm',
    'Un’immagine sta a \\({{imm}}\\) centimetri dalla lente e l’oggetto a \\({{ogg}}\\). Quanto vale l’ingrandimento in modulo?',
    'L’ingrandimento vale il rapporto fra le distanze: \\({{imm}}/{{ogg}}={{risposta}}\\) volte.',
    format='\\({{valore}}\\) volte',
    distractors=[
        ('imm+ogg', 'L’ingrandimento nasce dal rapporto fra le due distanze.'),
        ('imm-ogg', 'L’ingrandimento nasce da un rapporto.'),
        ('imm', 'Quella è la distanza dell’immagine, in centimetri.'),
        ('imm*ogg', 'Le due distanze si dividono.'),
    ],
)

m(
    'pf27-telescopio-rifrattore',
    'telescopio rifrattore',
    [k('rifrattore')],
    'media',
    120,
    [
        vs('obiettivo', [600, 720, 800, 900, 960, 1000, 1200, 1500, 1800, 2000]),
        vs('oculare', [4, 5, 6, 8, 10, 12, 15, 20, 25, 40]),
    ],
    [
        'abs(obiettivo)',
        'abs(oculare)',
        'max(0,obiettivo-oculare)',
        'max(0,1-abs(obiettivo-round(obiettivo/oculare)*oculare))',
        'abs(obiettivo/oculare-obiettivo)',
        'abs(obiettivo/oculare-oculare)',
        'abs(obiettivo/oculare-obiettivo*oculare)',
    ],
    'obiettivo/oculare',
    'risposta*oculare-obiettivo',
    'Un telescopio rifrattore ha obiettivo di \\({{obiettivo}}\\) millimetri di focale e oculare da \\({{oculare}}\\). Quanto vale l’ingrandimento?',
    'L’ingrandimento vale il rapporto fra le focali: \\({{obiettivo}}/{{oculare}}={{risposta}}\\) volte.',
    format='\\({{valore}}\\) volte',
    distractors=[
        ('obiettivo+oculare', 'Le due focali si dividono per dare l’ingrandimento.'),
        ('obiettivo*oculare', 'Le due focali si dividono.'),
        ('obiettivo', 'Quella è la focale dell’obiettivo, in millimetri.'),
        ('oculare', 'Quella è la focale dell’oculare, in millimetri.'),
    ],
)

m(
    'pf27-telescopio-riflettore',
    'telescopio riflettore',
    [k('riflettore'), k('specchi sferici')],
    'media',
    120,
    [
        vs('rag', [1200, 1440, 1600, 1800, 2000, 2400, 3000, 3600, 4000]),
        vs('oculare', [4, 5, 6, 8, 10, 12, 15, 20, 25]),
    ],
    [
        'abs(rag)',
        'abs(oculare)',
        'max(0,1-abs(rag-round(rag/2)*2))',
        'max(0,1-abs(rag-round(rag/(2*oculare))*2*oculare))',
        'abs(rag/(2*oculare)-rag/oculare)',
        'abs(rag/(2*oculare)-rag/2)',
        'abs(rag/(2*oculare)-oculare)',
    ],
    'rag/(2*oculare)',
    'risposta*2*oculare-rag',
    'Un telescopio riflettore ha specchio con raggio di curvatura \\({{rag}}\\) millimetri e oculare da \\({{oculare}}\\). Quanto vale l’ingrandimento?',
    'La focale dello specchio vale metà del raggio, cioè \\({{rag/2}}\\) millimetri, quindi l’ingrandimento vale \\({{rag/2}}/{{oculare}}={{risposta}}\\) volte.',
    format='\\({{valore}}\\) volte',
    distractors=[
        ('rag/oculare', 'La focale dello specchio vale metà del raggio di curvatura.'),
        ('rag/2', 'Quella è la focale dello specchio, in millimetri.'),
        ('oculare', 'Quella è la focale dell’oculare, in millimetri.'),
        ('rag', 'Quello è il raggio di curvatura, in millimetri.'),
    ],
)

m(
    'pf27-raccolta-luce',
    'raccolta della luce e magnitudine limite',
    [k('raccolta della luce')],
    'alta',
    130,
    [vs('d1', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 20, 25, 30, 40, 50]), vs('fat', [2, 3, 4, 5, 6, 8, 10])],
    ['abs(d1)', 'abs(fat)', 'abs(fat-1)', 'abs(fat*fat-fat)', 'abs(d1-1)', 'abs(fat*fat-d1)'],
    'fat*fat',
    'risposta-fat*fat',
    'Un telescopio ha apertura \\({{d1}}\\) centimetri e un secondo ha apertura \\({{fat}}\\) volte maggiore. Quante volte più luce raccoglie il secondo?',
    'La luce raccolta va con l’area, quindi con il quadrato del diametro: \\({{fat}}^2={{risposta}}\\) volte.',
    format='\\({{valore}}\\) volte',
    distractors=[
        ('fat', 'La luce raccolta segue l’area dell’apertura.'),
        ('fat*fat*fat', 'L’area cresce con il quadrato del diametro.'),
        ('d1', 'Quella è l’apertura del primo telescopio, in centimetri.'),
        ('d1*fat', 'Conta il rapporto fra le aperture, elevato al quadrato.'),
    ],
)

m(
    'pf27-aberrazioni',
    'aberrazioni',
    [k('aberrazioni')],
    'media',
    120,
    [vs('fblu', [100, 120, 150, 200, 240, 300, 400, 500, 600]), vs('scarto', [2, 3, 4, 5, 6, 8, 10, 12, 15, 20])],
    ['abs(fblu)', 'abs(scarto)', 'max(0,fblu-scarto)', 'abs(fblu-2*scarto)', 'abs(fblu-scarto-scarto)'],
    'fblu+scarto',
    'risposta-fblu-scarto',
    'In una lente l’aberrazione cromatica porta il fuoco del blu a \\({{fblu}}\\) millimetri e quello del rosso \\({{scarto}}\\) millimetri più lontano. Dove cade il fuoco del rosso?',
    'La dispersione separa i fuochi: \\({{fblu}}+{{scarto}}={{risposta}}\\) millimetri per il rosso, che l’indice piega meno.',
    format='\\({{valore}}\\ \\mathrm{mm}\\)',
    distractors=[
        ('fblu-scarto', 'Il rosso ha fuoco più lontano, perché l’indice lo piega meno.'),
        ('fblu', 'Quello è il fuoco del blu, in millimetri.'),
        ('scarto', 'Quello è lo scarto fra i due fuochi.'),
        ('fblu*scarto', 'Lo scarto si somma alla focale del blu.'),
    ],
)

m(
    'pf27-occhio',
    'occhio come strumento ottico',
    [k('occhio')],
    'alta',
    130,
    [
        vs('dist', [4, 5, 10, 20, 25, 50, 100]),
        vs('cm', [100]),
        vs('eta', [10, 15, 20, 25, 30, 40, 45, 50, 55, 60, 65, 70]),
    ],
    [
        'abs(dist)',
        'abs(cm)',
        'abs(eta)',
        'max(0,1-abs(cm-round(cm/dist)*dist))',
        'abs(cm/dist-dist)',
        'abs(cm/dist-cm)',
        'abs(cm/dist-cm*dist)',
        'abs(cm/dist-eta)',
    ],
    'cm/dist',
    'risposta*dist-cm',
    'Una persona di \\({{eta}}\\) anni mette a fuoco un oggetto a \\({{dist}}\\) centimetri. Quanto vale la potenza che serve per quella distanza, in diottrie, contando un metro come \\({{cm}}\\) centimetri?',
    'La potenza è l’inverso della distanza in metri: \\(100/{{dist}}={{risposta}}\\) diottrie.',
    format='\\({{valore}}\\ \\mathrm{D}\\)',
    distractors=[
        ('dist', 'Quella è la distanza, in centimetri.'),
        ('cm*dist', 'La potenza è l’inverso della distanza in metri.'),
        ('eta', 'Quella è l’età della persona, in anni.'),
        ('cm/dist*2', 'L’inverso si legge direttamente, senza fattori.'),
    ],
)

print('modelli', len(B.dati['templates']))
B.scrivi()
controlla('physics-27')
