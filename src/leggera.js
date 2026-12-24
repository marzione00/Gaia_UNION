// La versione leggera di GAIA (2.7.0): le unità, i moduli, i capitoli, le prove, il ripasso e la pagina del docente in
// HTML, per chi manca di WebGL 2, ha una connessione lenta oppure usa un lettore di schermo. Il diario è lo stesso
// del sito 3D, quindi letture, prove e padronanza dei concetti si ritrovano da entrambe le parti.
import './compat.js';
import { escapeHtml as e } from './book/markdown.js';
import { leggiIndirizzo } from './frontiera/ammasso.js';
import { cambiaLingua } from './lingua.js';
import { html } from './ui/html.js';
import { json, main, mostra, sito } from './leggera/fogli.js';
import { apriCapitolo, apriFrontiera, apriModuli } from './leggera/letture.js';
import { docente, prova, ripasso, unita } from './leggera/prove.js';

let giro = 0;

async function vai() {
    const io = ++giro,
        vivo = () => io === giro,
        [via, query = ''] = location.hash.replace(/^#\/?/, '').split('?'),
        q = new URLSearchParams(query);
    const unit = sito.catalogo.modules.some(m => m.id === q.get('unit')) ? q.get('unit') : null,
        allaFrontiera = via === 'frontiera',
        nelLettore = allaFrontiera || (!!unit && (via === 'moduli' || via === 'capitolo'));
    // Dentro il lettore la pagina ha già il suo contenuto principale; fuori, il lettore si chiude.
    main.hidden = nelLettore;
    document.body.classList.toggle('pagina', !nelLettore);
    document.body.classList.remove('solo-testi', 'solo-soluzioni');
    if (!(unit && via === 'capitolo')) sito.lettore?.hide();
    if (!allaFrontiera) sito.frontiera?.nascondi();
    if (!(unit && via === 'moduli') && sito.scaffale?.open) sito.scaffale.close();
    const voce = ['prova', 'ripasso', 'docente', 'frontiera'].includes(via) ? via : '';
    document.querySelectorAll('nav a').forEach(a => {
        if (a.getAttribute('href') === '#/' + voce) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
    });
    try {
        if (allaFrontiera) await apriFrontiera(leggiIndirizzo(q), vivo);
        else if (nelLettore && via === 'moduli') await apriModuli(unit, q.get('m'), vivo);
        else if (nelLettore) apriCapitolo(unit, /^[\w-]{1,80}$/.test(q.get('s') || '') ? q.get('s') : null);
        else if (via === 'prova') await prova(q, vivo);
        else if (via === 'ripasso') await ripasso(q, vivo);
        else if (via === 'docente') await docente(vivo);
        else unita();
    } catch (err) {
        if (!vivo()) return;
        main.hidden = false;
        document.body.classList.add('pagina');
        mostra(
            'Errore',
            html`
                <h1>Pagina non disponibile</h1>
                <p>${e(err.message)}</p>
                <p><button type="button">Riprova</button></p>
            `
        );
        main.querySelector('button').onclick = vai;
    }
}

// Il salto al contenuto lascia stare l'indirizzo, che qui dice quale pagina è aperta.
document.querySelector('.salta').addEventListener('click', ev => {
    ev.preventDefault();
    ([...document.querySelectorAll('.libro:not([hidden]) .libro-pagina')].at(-1) || main).focus();
});

addEventListener('afterprint', () => document.body.classList.remove('solo-testi', 'solo-soluzioni'));

document.querySelector('[data-lingua]').addEventListener('click', ev => {
    ev.preventDefault();
    cambiaLingua('leggera.html');
});

try {
    [sito.catalogo, sito.capitoli] = await Promise.all([
        json('content/catalogue.json'),
        json('content/libro/index.json').then(x => x.capitoli)
    ]);
    sito.vai = vai;
    addEventListener('hashchange', vai);
    await vai();
} catch (err) {
    main.innerHTML = `<h1>GAIA non si è caricata</h1><p>${e(err.message)}</p>`;
}
