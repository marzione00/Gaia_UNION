"""Le pagine della frontiera nella versione leggera: l'elenco, le mappe disegnate, una lezione con i suoi comandi."""

import os
import re

from comune import attendi

from . import laboratori
from .visita import LEZIONI, STAZIONI, Visita

# Prova da dentro la pagina ogni comando di una lezione e riporta che cosa succede.
COMANDI_DELLA_LEZIONE = """async () => {
    const uno = (s, r = document) => r.querySelector(s), tutti = (s, r = document) => [...r.querySelectorAll(s)],
        esiti = {};
    const previsione = uno('[data-previsione]');
    esiti.prima = uno('.fr-esito', previsione).hidden;
    tutti('.fr-scelte button', previsione)[0].click();
    esiti.dopo = !uno('.fr-esito', previsione).hidden
        && tutti('.giusta', previsione).length === 1 && tutti('.altra', previsione).length === 1;

    const lettura = uno('[data-lettura]'), simbolo = () => uno('[data-parte=l]', lettura);
    simbolo().click();
    esiti.acceso = tutti('svg.libro-svg .fr-qui', lettura).length >= 4
        && tutti('mjx-container svg .fr-qui', lettura).length === 1 && tutti('.fr-spenta', lettura).length >= 2;
    simbolo().click();
    esiti.spento = tutti('.fr-qui', lettura).length === 0;

    const esercizio = uno('.libro-esercizio');
    uno('details', esercizio).open = true;
    await new Promise(r => setTimeout(r, 80));
    const passi = tutti('.fr-svolgimento>li', esercizio), avanti = uno('[data-azione=passo]', esercizio);
    esiti.passi = passi.filter(x => !x.hidden).length === 1;
    while (!avanti.hidden) avanti.click();
    esiti.tutti = passi.every(x => !x.hidden);
    const risolto = uno('[data-azione=risolto]', esercizio);
    esiti.risolto = !risolto.disabled;
    risolto.click();

    const domanda = uno('[data-domanda]'), scelte = () => tutti('.fr-scelte button', domanda),
        perche = () => tutti('.fr-perche', domanda);
    scelte()[0].click();
    esiti.perche = !perche()[0].hidden && perche()[1].hidden;
    scelte()[1].click();
    esiti.giusta = tutti('li.giusta', domanda).length === 1;

    const sezioni = () => tutti('.libro-sezione:not([hidden])');
    uno('[data-livello=base]').click();
    esiti.base = sezioni().map(x => x.id).join();
    uno('[data-livello=applica]').click();
    esiti.applica = sezioni().length;
    return esiti;
}"""


async def elenco(v):
    """La pagina che elenca tutto, le mappe disegnate, una stazione accesa che porta alle sue lezioni."""
    pg = v.pg
    quanti = len(laboratori.TUTTI)
    conta = 's => document.querySelectorAll(s).length'
    await pg.goto(v.leggera + '#/frontiera')
    await pg.reload()
    await pg.wait_for_selector('.fr-galassie li')
    trovati = [await pg.evaluate(conta, s) for s in ('[data-va^="lab:"]', '.fr-galassie li', '[data-va^="lezione:"]')]
    v.check(
        f'la pagina elenca {quanti} laboratori, cinque galassie e {LEZIONI} lezioni',
        trovati == [quanti, len(STAZIONI), LEZIONI],
        trovati,
    )
    await v.comune('indice')
    await v.scatto('indice')
    for galassia, (stazioni, settori) in STAZIONI.items():
        await pg.goto(f'{v.leggera}#/frontiera?galassia={galassia}')
        await attendi(
            pg, "g => document.querySelector('.fr-schede [aria-current]')?.dataset.va === 'galassia:' + g", arg=galassia
        )
        trovati = [
            await pg.evaluate(conta, s)
            for s in ('.fr-carta svg a', '.fr-carta svg text', '.fr-allestimento li,.fr-stazioni button')
        ]
        v.check(
            f'la mappa di {galassia} ha {stazioni} stazioni e {settori} settori, e il pannello le elenca',
            trovati == [stazioni, settori, stazioni],
            trovati,
        )
        await v.comune('mappa ' + galassia)
    await pg.goto(f'{v.leggera}#/frontiera?galassia=quantum')
    await pg.wait_for_selector('.fr-carta .viva')
    await v.scatto('mappa')
    await pg.locator('.fr-carta .viva[href*="stazione=qubit"] .tocco').click()
    await pg.wait_for_selector('.fr-quattro')
    await pg.wait_for_timeout(700)
    await v.comune('stazione')
    v.check(
        'toccando la stazione accesa compaiono le quattro lezioni, in vista',
        'stazione=qubit' in pg.url
        and await pg.locator('.fr-quattro button').count() == 4
        and await pg.evaluate("document.querySelector('.fr-quattro').getBoundingClientRect().top < innerHeight * 0.7"),
        pg.url,
    )
    await pg.locator('.fr-quattro button').first.click()
    await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=120000)
    await pg.keyboard.press('Escape')
    await pg.wait_for_selector('.fr-quattro')
    v.check('chiudendo la lezione si torna alla stazione', 'stazione=qubit' in pg.url, pg.url)


async def lezione(v):
    """Formule, previsione, simboli legati alla figura, svolgimento a passi, domande, livelli, segnalazione."""
    pg = v.pg
    await v.lezione('autovalori-1')
    v.check(
        'le formule della lezione sono composte senza errori',
        await pg.locator('.libro-capitolo mjx-container').count() > 150
        and not await pg.locator('mjx-merror,[data-mjx-error]').count(),
    )
    r = await pg.evaluate(COMANDI_DELLA_LEZIONE)
    v.check('la previsione svela l’esito dopo la scelta', r['prima'] and r['dopo'], r)
    v.check('un simbolo accende la figura e la formula', r['acceso'] and r['spento'], r)
    v.check('lo svolgimento si scopre un passo alla volta', r['passi'] and r['tutti'] and r['risolto'], r)
    v.check('ogni alternativa di una domanda spiega il suo perché', r['perche'] and r['giusta'], r)
    v.check(
        'il livello Base toglie formule, esempi ed esercizi',
        r['base'] == 'problema,idea,esperimento,errori,domande,sintesi' and r['applica'] == 9,
        r,
    )
    await pg.reload()
    await pg.wait_for_selector('.libro[data-formule=pronte]', timeout=90000)
    premuti = [
        await pg.locator(s).first.get_attribute('aria-pressed')
        for s in ('[data-livello=applica]', '[data-azione=risolto]')
    ]
    v.check('livello ed esercizio svolto restano nel diario', premuti == ['true', 'true'], premuti)
    await pg.evaluate("location.hash = '#/frontiera?lezione=autovalori-1&s=dimostrazione'")
    await pg.wait_for_timeout(500)
    v.check(
        'un collegamento a una sezione nascosta alza il livello',
        await pg.evaluate("!document.querySelector('#dimostrazione').hidden"),
    )
    await pg.evaluate("document.querySelector('[data-laboratorio]').scrollIntoView()")
    await pg.wait_for_selector('.fr-lab .lab', timeout=20000)
    await pg.wait_for_timeout(900)
    v.check('i laboratori della lezione si accendono', await pg.locator('.fr-lab .lab-piano').count() >= 1)
    await v.comune('lezione')
    indirizzo = await pg.evaluate("""() => {
        const l = document.querySelector('[data-azione=segnala]');
        l.addEventListener('click', e => e.preventDefault());
        l.click();
        return l.href;
    }""")
    v.check(
        'la segnalazione porta lezione e punto', 'issues/new?' in indirizzo and 'autovalori-1' in indirizzo, indirizzo
    )
    await v.scatto('lezione')


async def ritorno(v):
    """Dalla frontiera si torna alle unità della versione leggera."""
    await v.pg.evaluate("location.hash = '#/'")
    await v.pg.wait_for_selector('summary')
    v.check(
        'si torna alle unità',
        await v.pg.evaluate(
            "!document.querySelector('.libro:not([hidden])') && !document.querySelector('#contenuto').hidden"
        ),
    )


async def giro(browser, nome, lingua, vista):
    """Tutto ciò che la versione leggera mostra della frontiera, laboratori compresi. Con GAIA_LABORATORI si aprono
    soltanto quelli nominati, oppure una parte di tutti: 1/2 è la prima metà, e porta con sé le altre pagine."""
    v = await Visita.apre(browser, nome, lingua, vista)
    richiesta = os.environ.get('GAIA_LABORATORI', '')
    if parte := re.fullmatch(r'(\d+)/(\d+)', richiesta):
        quale, parti = int(parte[1]) - 1, int(parte[2])
        prove, pagine = laboratori.TUTTI[quale::parti], quale == 0
    else:
        nomi = [x for x in richiesta.split(',') if x]
        prove, pagine = [p for p in laboratori.TUTTI if not nomi or p.__name__ in nomi], not nomi
    if pagine:
        await elenco(v)
    for prova in prove:
        await prova(v)
    if pagine:
        await lezione(v)
        await ritorno(v)
    await v.chiudi()
