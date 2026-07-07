import * as championService from '../services/championService.js';

// Secciones del menú
export const sections = [
  { id: 'asesino', label: 'Asesinos', icon: '🗡️', color: '#c41e3a' },
  { id: 'mago', label: 'Magos', icon: '✨', color: '#9b59b6' },
  { id: 'luchador', label: 'Luchadores', icon: '⚔️', color: '#e67e22' },
  { id: 'tirador', label: 'Tiradores', icon: '🏹', color: '#27ae60' },
  { id: 'soporte', label: 'Soportes', icon: '🛡️', color: '#2980b9' },
  { id: 'tanque', label: 'Tanques', icon: '🪨', color: '#7f8c8d' },
];

// Home con las secciones
export const renderHome = async (req, res) => {
  try {
    const total = await championService.countChampions();
    res.render('index', { sections, total });
  } catch (error) {
    res.status(500).send('Error del servidor');
  }
};

// Página con los campeones de una sección
export const renderSection = async (req, res) => {
  try {
    const { section } = req.params;
    const currentSection = sections.find((s) => s.id === section);

    if (!currentSection) {
      return res.redirect('/');
    }

    const champions = await championService.getChampionsBySection(section);
    res.render('section', { champions, currentSection, sections });
  } catch (error) {
    res.status(500).send('Error del servidor');
  }
};

// Página de detalle de un campeón
export const renderChampionDetail = async (req, res) => {
  try {
    const champion = await championService.getChampionById(req.params.id);
    if (!champion) return res.redirect('/');

    const currentSection = sections.find((s) => s.id === champion.section);

    res.render('champion', { champion, currentSection, sections });
  } catch (error) {
    res.redirect('/');
  }
};
