// Pantalla de inicio mínima: solo muestra el nombre del proyecto.
import { texts } from './texts';

const root = document.getElementById('app');
if (root) root.textContent = texts.projectName;
