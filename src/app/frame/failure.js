/** The page shown when the site cannot start or the scene stops. */
import { annulla } from '../../avvio.js';
import { error } from '../core/dom.js';
import { asset } from '../core/resources.js';

export function failure(msg) {
    annulla();
    error.style.display = 'block';
    error.replaceChildren();
    const p = document.createElement('p');
    p.textContent = msg;
    error.append(p);
    const link = document.createElement('a');
    link.href = asset('materials/matematica-di-base.pdf');
    link.textContent = 'Consulta la dispensa originale';
    const lieve = document.createElement('a');
    lieve.href = asset('leggera.html');
    lieve.textContent = 'Apri la versione leggera, con lezioni e prove senza grafica 3D';
    error.append(lieve, document.createElement('br'), link);
    const reload = document.createElement('button');
    reload.textContent = 'Ricarica';
    reload.onclick = () => location.reload();
    error.append(document.createElement('br'), reload);
}
