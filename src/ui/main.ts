// Arranque de la app: login -> partidas -> nueva / partida. La UI solo muestra y envía acciones.
import './style.css';
import { indexedDbBackend } from '../storage/indexedDbBackend';
import { startApp } from './startApp';

const root = document.getElementById('app');
if (root) startApp(root, indexedDbBackend());
