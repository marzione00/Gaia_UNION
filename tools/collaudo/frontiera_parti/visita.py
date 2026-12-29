"""Una visita alla frontiera nella versione leggera: la pagina aperta, la lingua, i testi letti e i gesti che ogni prova
ripete."""

import json
import re

from comune import RADICE, SCATTI, URL, check
from playwright.async_api import TimeoutError as TempoScaduto

REGISTRO = json.loads((RADICE / 'content/frontiera/index.json').read_text('utf8'))
PRONTE = [s['id'] for g in REGISTRO['galassie'] for k in g['settori'] for s in k['stazioni'] if s['lezioni']]
LEZIONI = 4 * len(PRONTE)
# Per ogni galassia: quante stazioni e quanti settori.
STAZIONI = {g['id']: (sum(len(k['stazioni']) for k in g['settori']), len(g['settori'])) for g in REGISTRO['galassie']}
# Parole comuni dell'italiano che l'inglese non ha: se una compare nell'edizione inglese, manca una traduzione.
COMUNI = """
    della delle degli dello sulla nella alla che sono una perché può più con non gli stato parola passo dopo primo porta
    filo vettore matrice autovettore lezione laboratorio esercizio soluzione pari dispari destra sinistra ferma riporto
    scorri torna cerca segna inizio chiamate pila albero nessuno legge scrive
""".split()
ITALIANO = re.compile(rf'\b({"|".join(COMUNI)})\b(?!-)', re.I)

# La pagina aperta in questo momento, sopra le altre.
PAGINA = "[...document.querySelectorAll('.libro:not([hidden]) .libro-pagina')].at(-1)"

LARGO = f"""() => {{
    const p = {PAGINA};
    return p.scrollWidth <= p.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1;
}}"""

# Ciò che si legge e ciò che un lettore di schermo pronuncia, formule escluse.
TESTO = f"""() => {{
    const copia = {PAGINA}.cloneNode(true);
    // i titoli delle opere scritte in una lingua sola restano come sono: il riquadro dichiara la lingua
    copia.querySelectorAll('mjx-container,script,style,.artes [lang]').forEach(x => x.remove());
    // uno spazio in fondo a ogni pezzo di testo: la fine di uno e l'inizio del seguente non formano parole nuove
    copia.querySelectorAll('a,span,text,li,p,td,th,dt,dd,div,label,button,option,h1,h2,h3,h4').forEach(x => x.append(' '));
    const nomi = [...copia.querySelectorAll('[aria-label]')].map(x => x.getAttribute('aria-label'));
    return [copia.textContent, ...nomi].join(' \\n ');
}}"""

# I primi cinque difetti di accessibilità: comandi o figure senza nome, identificativi ripetuti.
NOMI = f"""() => {{
    const pagina = {PAGINA}, difetti = [], tutti = s => [...pagina.querySelectorAll(s)],
        inVista = x => x.getClientRects().length,
        nome = x => (x.getAttribute('aria-label') || x.textContent || x.closest('label')?.textContent || '').trim();
    for (const x of tutti('button,input,select,a'))
        if (inVista(x) && !nome(x) && !x.labels?.length) difetti.push(x.outerHTML.slice(0, 90));
    for (const x of tutti('svg[role=img],svg[role=slider]'))
        if (!x.getAttribute('aria-label') && !x.closest('mjx-container'))
            difetti.push('svg senza nome ' + x.getAttribute('class'));
    const id = tutti('[id]').filter(x => !x.closest('mjx-container')).map(x => x.id);
    if (new Set(id).size !== id.length) difetti.push('id ripetuti');
    return difetti.slice(0, 5);
}}"""

CONTI = "[...document.querySelectorAll('.lab-somme dd')].map(x => x.textContent).join('|')"


def punto(testo):
    """I numeri con il punto, uguali nelle due lingue."""
    return testo.replace(',', '.')


def parole_italiane(testo):
    return sorted({m.group(0) for m in ITALIANO.finditer(testo)})


class Visita:
    """Una finestra del browser su una delle due edizioni."""

    # I messaggi della console che fanno fallire la prova; il sito 3D riceve avvisi dal disegno senza scheda grafica.
    GRAVI = ('error', 'warning')

    def __init__(self, nome, lingua, contesto, pagina):
        self.nome, self.lingua, self.contesto, self.pg = nome, lingua, contesto, pagina
        self.inglese = lingua == 'en'
        self.sito = URL + ('/en' if self.inglese else '')
        self.leggera = self.sito + '/leggera.html'
        self.testi, self.errori = [], []
        pagina.on('pageerror', lambda e: self.errori.append(str(e)))
        pagina.on('console', lambda m: self.errori.append(m.text) if m.type in self.GRAVI else None)

    @classmethod
    async def apre(cls, browser, nome, lingua, vista):
        contesto = await browser.new_context(viewport=vista, has_touch=vista['width'] < 850)
        return cls(nome, lingua, contesto, await contesto.new_page())

    def T(self, italiano, inglese):
        return inglese if self.inglese else italiano

    def check(self, nome, valore, dettaglio=''):
        return check(f'{self.nome}: {nome}', valore, dettaglio)

    async def scatto(self, nome):
        """Un'immagine da guardare. Le verifiche non la usano: se la macchina è lenta e tarda, si va avanti senza."""
        try:
            await self.pg.screenshot(
                path=SCATTI / f'frontiera-{self.nome}-{nome}.png'.replace(' ', '-'), timeout=90_000
            )
        except TempoScaduto:
            print(f'  immagine saltata: {self.nome}, {nome}')

    async def comune(self, cosa):
        """Ciò che vale per ogni pagina: niente scorrimento di lato, ogni comando ha un nome."""
        self.check(f'{cosa}, nessuno scorrimento di lato', await self.pg.evaluate(LARGO))
        senza_nome = await self.pg.evaluate(NOMI)
        self.check(f'{cosa}, ogni comando ha un nome', not senza_nome, senza_nome)
        self.testi.append(await self.pg.evaluate(TESTO))

    async def apri(self, laboratorio):
        await self.pg.goto(f'{self.leggera}#/frontiera?lab={laboratorio}')
        await self.pg.reload()
        await self.pg.wait_for_selector('.lab', timeout=20000)
        await self.pg.wait_for_timeout(500)

    async def lezione(self, lezione):
        await self.pg.goto(f'{self.leggera}#/frontiera?lezione={lezione}')
        await self.pg.reload()
        await self.pg.wait_for_selector('.libro[data-formule=pronte]', timeout=120000)

    async def esito(self):
        return await self.pg.evaluate("document.querySelector('.lab-esito').textContent")

    async def conti(self):
        return await self.pg.evaluate(CONTI)

    async def ultimo(self):
        """Porta il laboratorio al suo ultimo passo, se ha dei passi e non ci sta già."""
        freccia = self.pg.locator('.lab-freccia').nth(4)
        if await freccia.count() and await freccia.is_enabled():
            await freccia.click()
        await self.pg.wait_for_timeout(60)

    def tasto(self, italiano, inglese):
        return self.pg.locator('.lab button', has_text=self.T(italiano, inglese)).first

    async def chiudi(self):
        """La fine di ogni visita: nessun errore e, nell'edizione inglese, nessuna parola italiana."""
        if self.inglese:
            trovate = parole_italiane(' '.join(self.testi))
            self.check('nessuna parola italiana', not trovate, trovate)
        self.check('nessun errore', not self.errori, self.errori)
        await self.contesto.close()
