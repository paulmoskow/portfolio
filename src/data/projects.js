// Full videos play on the project page; short 640px previews play on the home page.
import infinclub from '../images/infinclub_mp4.mp4';
import infinclubWebm from '../images/infinclub_webm.webm';
import infinclubPreview from '../images/infinclub_preview.mp4';
import infinclubPreviewWebm from '../images/infinclub_preview.webm';
import portfolio from '../images/portfolio_mp4.mp4';
import portfolioWebm from '../images/portfolio_webm.webm';
import portfolioPreview from '../images/portfolio_preview.mp4';
import portfolioPreviewWebm from '../images/portfolio_preview.webm';
import vodopad from '../images/vodopad_mp4.mp4';
import vodopadWebm from '../images/vodopad_webm.webm';
import vodopadPreview from '../images/vodopad_preview.mp4';
import vodopadPreviewWebm from '../images/vodopad_preview.webm';
import photoEditor from '../images/photoeditor_mp4.mp4';
import photoEditorWebm from '../images/photoeditor_webm.webm';
import photoEditorPreview from '../images/photoeditor_preview.mp4';
import photoEditorPreviewWebm from '../images/photoeditor_preview.webm';
import infinPoster from '../images/infin-preloader.webp';
import portPoster from '../images/port-preloader.webp';
import vodoPoster from '../images/vodopad-preloader.webp';
import photoEditorPoster from '../images/photoeditor-preloader.webp';
import radiopeck from '../images/radiopeck_mp4.mp4';
import radiopeckWebm from '../images/radiopeck_webm.webm';
import radiopeckPreview from '../images/radiopeck_preview.mp4';
import radiopeckPreviewWebm from '../images/radiopeck_preview.webm';
import radiopeckPoster from '../images/radiopeck-preloader.webp';

const projects = [
    {
    slug: 'radio',
    links: {
      live: 'https://paulmoskow.github.io/radiopeck/',
      github: 'https://github.com/paulmoskow/radiopeck',
    },
    title: 'App to search and listen radio online',
    tags: [
      { name: 'React', description: 'Station list with search, country filter, built-in player and recently played history' },
      { name: 'TypeScript', description: 'Typed components and hooks, covered by Vitest tests' },
      { name: 'Python', description: 'Daily pipeline that cleans a catalogue of ~50,000 live radio streams' },
      { name: 'Cloudflare', description: 'Feedback form: a Worker forwards messages to a Telegram bot, with rate limiting' },
    ],
    poster: radiopeckPoster,
    video: radiopeck,
    videoWebm: radiopeckWebm,
    preview: radiopeckPreview,
    previewWebm: radiopeckPreviewWebm,
  },
  {
    slug: 'business',
    links: {
      live: 'https://paulmoskow.github.io/InFinClubConsulting',
      github: 'https://github.com/paulmoskow/InFinClubConsulting',
    },
    title: 'Card website for your business',
    tags: [
      { name: 'HTML', description: 'With semantic tags the website is optimized for search engine visibility' },
      { name: 'CSS', description: 'Responsive design is adaptable to various devices' },
      { name: 'JS', description: 'Provides three types of contact methods to facilitate communication' },
      { name: 'Webpack', description: 'Optimizes assets for improved performance and development efficiency' },
    ],
    poster: infinPoster,
    video: infinclub,
    videoWebm: infinclubWebm,
    preview: infinclubPreview,
    previewWebm: infinclubPreviewWebm,
  },
  {
    slug: 'language',
    links: {
      live: 'https://vodopad.me/index_en.html',
      github: 'https://github.com/paulmoskow/vodopad',
    },
    title: 'Multilingual business website',
    tags: [
      { name: 'HTML', description: 'A multilingual version contributes to better indexing by search engines' },
      { name: 'CSS', description: 'Responsive design is adaptable to various devices' },
      { name: 'JS', description: 'Provides five types of contact methods to facilitate communication' },
      { name: 'Webpack', description: 'Optimizes assets for improved performance and development efficiency' },
    ],
    poster: vodoPoster,
    video: vodopad,
    videoWebm: vodopadWebm,
    preview: vodopadPreview,
    previewWebm: vodopadPreviewWebm,
  },
  {
    slug: 'photo-editor',
    links: {
      live: 'https://paulmoskow.github.io/meme-editor/',
      github: 'https://github.com/paulmoskow/meme-editor',
    },
    title: 'Online editor for images',
    tags: [
      { name: 'React', description: 'Component-based interface with a compact toolbar for mobile screens' },
      { name: 'TypeScript', description: 'Typed code makes the editor easier to maintain and extend' },
      { name: 'Vite', description: 'Fast development server and optimized production build' },
      { name: 'Fabric.js', description: 'Canvas library for placing and styling text over an image, with export to JPG' },
    ],
    poster: photoEditorPoster,
    video: photoEditor,
    videoWebm: photoEditorWebm,
    preview: photoEditorPreview,
    previewWebm: photoEditorPreviewWebm,
  },
  {
    slug: 'aboutyou',
    links: {
      live: 'https://paulmoskow.github.io/portfolio',
      github: 'https://github.com/paulmoskow/portfolio',
    },
    title: 'Online portfolio for you',
    tags: [
      { name: 'HTML', description: 'Responsible for tooltips to enhance user experience (UX)' },
      { name: 'CSS', description: 'Helps attract users with a dynamic and responsive interface' },
      { name: 'React', description: 'Enables efficient navigation within the app' },
      { name: 'Git', description: 'Ensures version control and enhancing communication with team' },
    ],
    poster: portPoster,
    video: portfolio,
    videoWebm: portfolioWebm,
    preview: portfolioPreview,
    previewWebm: portfolioPreviewWebm,
  },
];

export default projects;
