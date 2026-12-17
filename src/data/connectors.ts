// Connector catalog for /reference/gc-toolkit/gc-scripts-hub/connectors/.
//
// One entry per connector in gc-scripts-hub (f/connectors/*), plus one entry
// per file format the Dataset Importer accepts. The catalog page and the
// "at a glance" box on each connector page both read from this list, so edit
// it here and both stay in step.
//
// When a connector has no docs page yet, leave `page` out: the catalog links
// to the connector's README on GitHub instead.

export type Category =
  | 'surveys'
  | 'field-mapping'
  | 'alerts'
  | 'biodiversity'
  | 'files'
  | 'metadata'
  | 'outbound';

export type Direction = 'in' | 'out' | 'notify';
export type Method = 'scheduled' | 'webhook' | 'file';
export type Output =
  | 'points'
  | 'lines'
  | 'polygons'
  | 'media'
  | 'labels'
  | 'tables'
  | 'tiles';
export type Credentials = 'none' | 'api-key' | 'login' | 'cloud-storage';
export type Ownership = 'own' | 'public';
export type ExplorerView = 'map' | 'gallery' | 'alerts';

export interface Connector {
  id: string;
  name: string;
  /** One sentence, shown on the catalog card. */
  summary: string;
  categories: Category[];
  direction: Direction;
  methods: Method[];
  outputs: Output[];
  credentials: Credentials;
  /** Whose data it is: the community's own, or public data about the territory. */
  ownership?: Ownership;
  explorerViews?: ExplorerView[];
  /** Windmill script or app paths. */
  scripts: string[];
  /** The upstream tool's website. */
  upstream?: string;
  /** Root-relative docs path. Omit until the page exists. */
  page?: string;
  /** Source folder on GitHub. Used as the link when there is no page. */
  source?: string;
}

const CONNECTORS_PAGE = '/reference/gc-toolkit/gc-scripts-hub/connectors';
const FILES_PAGE = `${CONNECTORS_PAGE}/files/`;
const GITHUB = 'https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors';
const IMPORTER = 'GC Dataset Importer (app)';

export const categoryLabels: Record<Category, string> = {
  surveys: 'Surveys and forms',
  'field-mapping': 'Field mapping and patrols',
  alerts: 'Remote sensing and alerts',
  biodiversity: 'Biodiversity and wildlife',
  files: 'Files',
  metadata: 'Cultural metadata',
  outbound: 'Sending data out',
};

export const directionLabels: Record<Direction, string> = {
  in: 'Brings data in',
  out: 'Sends data out',
  notify: 'Notifies people',
};

export const methodLabels: Record<Method, string> = {
  scheduled: 'On a schedule',
  webhook: 'Real time (webhook)',
  file: 'From a file',
};

export const outputLabels: Record<Output, string> = {
  points: 'Points',
  lines: 'Tracks and lines',
  polygons: 'Areas (polygons)',
  media: 'Photos and media',
  labels: 'Form labels and translations',
  tables: 'Tables without location',
  tiles: 'Map tiles',
};

export const credentialLabels: Record<Credentials, string> = {
  none: 'None',
  'api-key': 'API key or token',
  login: 'Account login',
  'cloud-storage': 'Cloud storage credentials',
};

export const ownershipLabels: Record<Ownership, string> = {
  own: "The community's own data",
  public: 'Public data about your territory',
};

export const explorerViewLabels: Record<ExplorerView, string> = {
  map: 'Map',
  gallery: 'Gallery',
  alerts: 'Alerts Dashboard',
};

export const connectors: Connector[] = [
  // Surveys and forms
  {
    id: 'kobotoolbox',
    name: 'KoboToolbox',
    summary:
      'Fetch survey submissions, photos and other attachments, and form translations from a KoboToolbox project.',
    categories: ['surveys'],
    direction: 'in',
    methods: ['scheduled', 'webhook'],
    outputs: ['points', 'media', 'labels'],
    credentials: 'api-key',
    ownership: 'own',
    explorerViews: ['map', 'gallery'],
    scripts: ['f/connectors/kobotoolbox/kobotoolbox_responses'],
    upstream: 'https://www.kobotoolbox.org/',
    page: `${CONNECTORS_PAGE}/kobotoolbox/`,
    source: `${GITHUB}/kobotoolbox`,
  },
  {
    id: 'odk',
    name: 'ODK',
    summary:
      'Fetch form submissions and their attachments from an ODK Central server.',
    categories: ['surveys'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['points', 'media'],
    credentials: 'login',
    ownership: 'own',
    explorerViews: ['map', 'gallery'],
    scripts: ['f/connectors/odk/odk_responses'],
    upstream: 'https://getodk.org/',
    page: `${CONNECTORS_PAGE}/odk/`,
    source: `${GITHUB}/odk`,
  },
  {
    id: 'epicollect',
    name: 'EpiCollect5',
    summary:
      'Fetch survey entries, project details, and photo, audio and video attachments from an EpiCollect5 project.',
    categories: ['surveys'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['points', 'media'],
    credentials: 'api-key',
    ownership: 'own',
    explorerViews: ['map', 'gallery'],
    scripts: ['f/connectors/epicollect/epicollect_pull'],
    upstream: 'https://five.epicollect.net/',
    page: `${CONNECTORS_PAGE}/epicollect/`,
    source: `${GITHUB}/epicollect`,
  },
  {
    id: 'arcgis',
    name: 'ArcGIS Online and Survey123',
    summary:
      'Download an ArcGIS feature layer, including Survey123 submissions and their attachments, with or without an ArcGIS account.',
    categories: ['surveys', 'field-mapping'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['points', 'lines', 'polygons', 'media'],
    credentials: 'login',
    ownership: 'own',
    explorerViews: ['map', 'gallery'],
    scripts: [
      'f/connectors/arcgis/arcgis_feature_layer',
      'f/connectors/arcgis/arcgis_download_feature_layer_anonymously',
    ],
    upstream: 'https://www.arcgis.com/',
    page: `${CONNECTORS_PAGE}/arcgis/`,
    source: `${GITHUB}/arcgis`,
  },

  // Field mapping and patrols
  {
    id: 'comapeo',
    name: 'CoMapeo',
    summary:
      'Fetch observations, tracks, categories and attachments from a CoMapeo archive server.',
    categories: ['field-mapping'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['points', 'lines', 'media'],
    credentials: 'api-key',
    ownership: 'own',
    explorerViews: ['map', 'gallery'],
    scripts: ['f/connectors/comapeo/comapeo_pull', 'f/flows/comapeo_pull_notify'],
    upstream: 'https://comapeo.app/',
    page: `${CONNECTORS_PAGE}/comapeo/`,
    source: `${GITHUB}/comapeo`,
  },
  {
    id: 'cybertracker',
    name: 'CyberTracker',
    summary:
      'Import observations from a CyberTracker mobile backup, for both CyberTracker Classic and CyberTracker Online projects.',
    categories: ['field-mapping', 'files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['points'],
    credentials: 'none',
    ownership: 'own',
    explorerViews: ['map'],
    scripts: [
      'f/connectors/cybertracker/cybertracker_observations_from_backup',
      IMPORTER,
    ],
    upstream: 'https://www.cybertracker.org/',
    page: `${CONNECTORS_PAGE}/cybertracker/`,
    source: `${GITHUB}/cybertracker`,
  },
  {
    id: 'locusmap',
    name: 'Locus Map',
    summary:
      'Import points and their attachments from a Locus Map export (CSV, KML, GPX, or a ZIP with attachments).',
    categories: ['field-mapping', 'files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['points', 'media'],
    credentials: 'none',
    ownership: 'own',
    explorerViews: ['map', 'gallery'],
    scripts: ['f/connectors/locusmap/locusmap'],
    upstream: 'https://www.locusmap.app/',
    page: `${CONNECTORS_PAGE}/locus-map/`,
    source: `${GITHUB}/locusmap`,
  },
  {
    id: 'smart',
    name: 'SMART',
    summary:
      'Import patrol observations from a SMART Desktop patrol XML export, with patrol, leg and waypoint details.',
    categories: ['field-mapping', 'files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['points'],
    credentials: 'none',
    ownership: 'own',
    explorerViews: ['map'],
    scripts: ['f/connectors/smart/smart_patrols', IMPORTER],
    upstream: 'https://smartconservationtools.org/',
    page: `${CONNECTORS_PAGE}/smart/`,
    source: `${GITHUB}/smart`,
  },
  {
    id: 'sensingclues',
    name: 'Sensing Clues',
    summary:
      'Fetch observations for a Sensing Clues group, recorded with the Cluey app or uploaded to Sensing Clues Central.',
    categories: ['field-mapping', 'biodiversity'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['points'],
    credentials: 'login',
    ownership: 'own',
    explorerViews: ['map'],
    scripts: ['f/connectors/sensingclues/sensingclues_observations'],
    upstream: 'https://sensingclues.org/',
    page: `${CONNECTORS_PAGE}/sensing-clues/`,
    source: `${GITHUB}/sensingclues`,
  },
  {
    id: 'qfield',
    name: 'QField',
    summary:
      'Import data collected in QField by uploading the project GeoPackage to the Dataset Importer.',
    categories: ['field-mapping', 'files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['points', 'lines', 'polygons'],
    credentials: 'none',
    ownership: 'own',
    explorerViews: ['map'],
    scripts: [IMPORTER],
    upstream: 'https://qfield.org/',
    page: `${FILES_PAGE}#geopackage`,
  },

  // Remote sensing and alerts
  {
    id: 'global-nature-watch',
    name: 'Global Nature Watch (formerly Global Forest Watch)',
    summary:
      'Download deforestation, vegetation disturbance and fire alerts for your territory from the Global Nature Watch Data API.',
    categories: ['alerts'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['points'],
    credentials: 'api-key',
    ownership: 'public',
    explorerViews: ['alerts', 'map'],
    scripts: ['f/connectors/globalforestwatch/gfw_alerts'],
    upstream: 'https://www.globalforestwatch.org/',
    page: `${CONNECTORS_PAGE}/global-nature-watch/`,
    source: `${GITHUB}/globalforestwatch`,
  },
  {
    id: 'earthindex',
    name: 'Earth Index',
    summary:
      'Fetch the features detected in an Earth Index project, such as mining sites or clearings found with AI search on satellite imagery.',
    categories: ['alerts'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['points'],
    credentials: 'api-key',
    ownership: 'own',
    explorerViews: ['map'],
    scripts: ['f/connectors/earthindex/earthindex_pull'],
    upstream: 'https://earthindex.ai',
    page: `${CONNECTORS_PAGE}/earth-index/`,
    source: `${GITHUB}/earthindex`,
  },
  {
    id: 'proprietary-alerts',
    name: 'Proprietary alerts',
    summary:
      'Fetch change detection alerts and before-and-after satellite images that an alerts provider publishes to a Google Cloud Storage bucket.',
    categories: ['alerts'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['polygons', 'media'],
    credentials: 'cloud-storage',
    ownership: 'own',
    explorerViews: ['alerts'],
    scripts: ['f/connectors/alerts/alerts_gcs'],
    page: `${CONNECTORS_PAGE}/proprietary-alerts/`,
    source: `${GITHUB}/alerts`,
  },

  // Biodiversity and wildlife
  {
    id: 'gbif',
    name: 'GBIF',
    summary:
      'Download biodiversity occurrence records for an area from GBIF, and keep summary counts of what has been recorded there.',
    categories: ['biodiversity'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['points', 'tables'],
    credentials: 'login',
    ownership: 'public',
    explorerViews: ['map'],
    scripts: [
      'f/connectors/gbif/gbif_download (flow)',
      'f/connectors/gbif/gbif_pull_statistics',
    ],
    upstream: 'https://www.gbif.org/',
    page: `${CONNECTORS_PAGE}/gbif/`,
    source: `${GITHUB}/gbif`,
  },
  {
    id: 'inaturalist',
    name: 'iNaturalist',
    summary:
      'Fetch public plant and animal observations, with photos and sounds, for a project, a user, or an area.',
    categories: ['biodiversity'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['points', 'media'],
    credentials: 'none',
    ownership: 'public',
    explorerViews: ['map', 'gallery'],
    scripts: ['f/connectors/inaturalist/inaturalist_pull'],
    upstream: 'https://www.inaturalist.org/',
    page: `${CONNECTORS_PAGE}/inaturalist/`,
    source: `${GITHUB}/inaturalist`,
  },
  {
    id: 'ebird',
    name: 'eBird',
    summary:
      'Fetch recent, notable, or historic bird observations for a region or a nearby location.',
    categories: ['biodiversity'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['points'],
    credentials: 'api-key',
    ownership: 'public',
    explorerViews: ['map'],
    scripts: ['f/connectors/ebird/ebird_pull'],
    upstream: 'https://ebird.org/',
    page: `${CONNECTORS_PAGE}/ebird/`,
    source: `${GITHUB}/ebird`,
  },
  {
    id: 'timelapse',
    name: 'Timelapse',
    summary:
      'Import annotated camera trap images and the project database from a zipped Timelapse project folder.',
    categories: ['biodiversity', 'files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['tables', 'media'],
    credentials: 'cloud-storage',
    ownership: 'own',
    scripts: ['f/connectors/timelapse/timelapse'],
    upstream: 'https://timelapse.ucalgary.ca/',
    page: `${CONNECTORS_PAGE}/timelapse/`,
    source: `${GITHUB}/timelapse`,
  },
  {
    id: 'auditor2',
    name: 'Auditor 2',
    summary:
      'Import annotated acoustic monitoring data, with audio clips and spectrograms, from an Auditor 2 project export.',
    categories: ['biodiversity', 'files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['points', 'tables', 'media'],
    credentials: 'cloud-storage',
    ownership: 'own',
    explorerViews: ['map'],
    scripts: ['f/connectors/auditor2/auditor2'],
    upstream: 'https://github.com/ConservationMetrics/AuditorServer',
    page: `${CONNECTORS_PAGE}/auditor-2/`,
    source: `${GITHUB}/auditor2`,
  },

  // Cultural metadata
  {
    id: 'localcontexts',
    name: 'Local Contexts',
    summary:
      'Fetch the Traditional Knowledge (TK) and Biocultural (BC) Labels from your Local Contexts Hub project, ready to apply to datasets.',
    categories: ['metadata'],
    direction: 'in',
    methods: ['scheduled'],
    outputs: ['tables', 'media'],
    credentials: 'api-key',
    ownership: 'own',
    scripts: ['f/connectors/localcontexts/localcontexts_pull'],
    upstream: 'https://localcontexts.org/',
    page: '/guides/data-sovereignty/guide-local-contexts/fetch-labels-script/',
    source: `${GITHUB}/localcontexts`,
  },

  // Sending data out
  {
    id: 'comapeo-alerts',
    name: 'CoMapeo: post alerts',
    summary:
      'Send change detection alerts from Guardian Connector to a CoMapeo archive server, so they reach CoMapeo users when they sync.',
    categories: ['outbound', 'alerts'],
    direction: 'out',
    methods: ['scheduled'],
    outputs: ['points', 'polygons'],
    credentials: 'api-key',
    ownership: 'own',
    scripts: ['f/connectors/comapeo/comapeo_alerts'],
    upstream: 'https://comapeo.app/',
    page: `${CONNECTORS_PAGE}/comapeo/#post-alerts`,
    source: `${GITHUB}/comapeo`,
  },
  {
    id: 'mapbox',
    name: 'Mapbox',
    summary:
      'Create or update a Mapbox tileset from a GeoJSON file, or download vector tiles from a Mapbox tileset and rebuild them as GeoJSON.',
    categories: ['outbound'],
    direction: 'out',
    methods: ['scheduled'],
    outputs: ['tiles'],
    credentials: 'api-key',
    ownership: 'own',
    scripts: [
      'f/connectors/mapbox/mapbox_create_or_update_tileset',
      'f/connectors/mapbox/mapbox_download_vector_tiles',
    ],
    upstream: 'https://www.mapbox.com/',
    page: '/reference/companion-applications/spatial-tools/mapbox/',
    source: `${GITHUB}/mapbox`,
  },
  {
    id: 'twilio',
    name: 'Twilio (WhatsApp)',
    summary:
      'Send WhatsApp messages to community members when new alerts or new records arrive in Guardian Connector.',
    categories: ['outbound'],
    direction: 'notify',
    methods: ['scheduled'],
    outputs: [],
    credentials: 'api-key',
    scripts: [
      'f/connectors/twilio/twilio_change_detection',
      'f/connectors/twilio/twilio_dataset_update',
    ],
    upstream: 'https://www.twilio.com/',
    page: '/reference/gc-toolkit/externally-hosted/twilio/',
    source: `${GITHUB}/twilio`,
  },

  // Files: generic formats. Anchors match the headings on the Files page.
  {
    id: 'csv',
    name: 'CSV',
    summary: 'Import a spreadsheet saved as CSV. Upload it, or import a CSV that is already in your file storage.',
    categories: ['files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['tables'],
    credentials: 'none',
    scripts: [IMPORTER, 'f/connectors/csv/csv_to_postgres'],
    page: `${FILES_PAGE}#csv`,
    source: `${GITHUB}/csv`,
  },
  {
    id: 'excel',
    name: 'Excel (XLS, XLSX)',
    summary: 'Import an Excel workbook.',
    categories: ['files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['tables'],
    credentials: 'none',
    scripts: [IMPORTER],
    page: `${FILES_PAGE}#excel`,
  },
  {
    id: 'json',
    name: 'JSON',
    summary: 'Import a JSON file that holds a list of records.',
    categories: ['files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['tables'],
    credentials: 'none',
    scripts: [IMPORTER],
    page: `${FILES_PAGE}#json`,
  },
  {
    id: 'geojson',
    name: 'GeoJSON',
    summary: 'Import points, lines or areas from a GeoJSON file. Upload it, or import one that is already in your file storage.',
    categories: ['files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['points', 'lines', 'polygons'],
    credentials: 'none',
    scripts: [IMPORTER, 'f/connectors/geojson/geojson_to_postgres'],
    page: `${FILES_PAGE}#geojson`,
    source: `${GITHUB}/geojson`,
  },
  {
    id: 'kml',
    name: 'KML',
    summary: 'Import places, paths and areas from a KML file, such as one exported from Google Earth.',
    categories: ['files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['points', 'lines', 'polygons'],
    credentials: 'none',
    scripts: [IMPORTER],
    page: `${FILES_PAGE}#kml`,
  },
  {
    id: 'gpx',
    name: 'GPX',
    summary: 'Import waypoints and tracks recorded on a GPS unit or a phone app.',
    categories: ['files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['points', 'lines'],
    credentials: 'none',
    scripts: [IMPORTER],
    page: `${FILES_PAGE}#gpx`,
  },
  {
    id: 'shapefile',
    name: 'Shapefile',
    summary: 'Import a zipped shapefile from QGIS, ArcGIS or a government data portal.',
    categories: ['files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['points', 'lines', 'polygons'],
    credentials: 'none',
    scripts: [IMPORTER],
    page: `${FILES_PAGE}#shapefile`,
  },
  {
    id: 'geopackage',
    name: 'GeoPackage',
    summary: 'Import a GeoPackage (.gpkg) file, for example from QGIS or QField.',
    categories: ['files'],
    direction: 'in',
    methods: ['file'],
    outputs: ['points', 'lines', 'polygons'],
    credentials: 'none',
    scripts: [IMPORTER],
    page: `${FILES_PAGE}#geopackage`,
  },
];
