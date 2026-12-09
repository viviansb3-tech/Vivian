(function () {
  'use strict';

  window.VIVIAN_PROJECTS = [
    {
      slug: 'netcare-ppc-cointegration-garch.html',
      title: 'Netcare + PPC Cointegration & Volatility',
      category: 'econometrics',
      discipline: 'Econometrics & Time Series',
      stack: 'R, urca, tseries, GJR-GARCH',
      summary: 'Testing long-run equilibrium between Netcare and PPC prices (Johansen trace 36.55) and modelling asymmetric volatility.',
      featured: true,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'hotelling-t2.html',
      title: "Hotelling's T² Honours Research",
      category: 'research',
      discipline: 'Statistics & Simulation',
      stack: 'R, Multivariate Inference',
      summary: 'Honours research investigating dependence structure, simulation design, and multivariate process monitoring.',
      featured: true,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'bloemfontein-schools.html',
      title: 'Mapping School Access in Bloemfontein',
      category: 'spatial',
      discipline: 'Spatial Statistics',
      stack: 'R, Geospatial Point Patterns',
      summary: 'Examining clustering, directional structure, and accessibility across 125 school locations in Bloemfontein.',
      featured: true,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'tutoring-platform.html',
      title: 'Tutoring & Virtual Classroom Platform',
      category: 'software',
      discipline: 'Software & Web',
      stack: 'Node.js, SQLite, Role-Based Auth',
      summary: 'Full-stack education platform connecting student registration, tutor booking, progress tracking, and classroom help.',
      featured: true,
      explorerHash: null,
      repoUrl: 'https://github.com/viviansb3-tech/tutoring-2.0'
    },
    {
      slug: 'pca.html',
      title: 'Principal Component Analysis',
      category: 'multivariate',
      discipline: 'Multivariate',
      stack: 'R, Eigen-decomposition',
      summary: 'Reducing a 23-variable dataset into interpretable orthogonal components without losing structural variance.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'factor-analysis.html',
      title: 'Big Five Factor Analysis',
      category: 'multivariate',
      discipline: 'Multivariate',
      stack: 'R, Latent Factor Modelling',
      summary: 'Exploring latent personality dimensions and factor loadings across 2,800 observations.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'canonical-correlation.html',
      title: 'Canonical Correlation Analysis',
      category: 'multivariate',
      discipline: 'Multivariate',
      stack: 'R, Multivariate Pairs',
      summary: 'Studying linear relationships between two multi-variable sets across 2,571 observations.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'hotelling-simulation.html',
      title: "Hotelling's T² Simulation",
      category: 'research',
      discipline: 'Statistics & Simulation',
      stack: 'R, Monte Carlo',
      summary: 'Evaluating multivariate control chart behaviour and Type I error under simulated dependence.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'spatial-analysis.html',
      title: 'Geospatial Analysis',
      category: 'spatial',
      discipline: 'Spatial Statistics',
      stack: 'R, Spatial Modelling',
      summary: 'Analysing spatial autocorrelation, nearest-neighbour structure, and regional geographic patterns.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'time-series-forecasting.html',
      title: 'Time-Series Forecasting',
      category: 'econometrics',
      discipline: 'Econometrics & Time Series',
      stack: 'R, ARIMA, Diagnostics',
      summary: 'End-to-end forecasting workflows covering decomposition, stationarity, model selection, and residual checks.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'financial-volatility.html',
      title: 'Financial Volatility Modelling',
      category: 'econometrics',
      discipline: 'Econometrics & Time Series',
      stack: 'R, ARCH / GARCH',
      summary: 'Modelling time-varying conditional variance, volatility clustering, and shock persistence in asset returns.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'cointegration-bitcoin.html',
      title: 'Cointegration & Bitcoin',
      category: 'econometrics',
      discipline: 'Econometrics & Time Series',
      stack: 'R, Cointegration',
      summary: 'Investigating long-run equilibrium relationships and co-movement in cryptocurrency series.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'regression-modelling.html',
      title: 'Regression Modelling',
      category: 'research',
      discipline: 'Statistics & Simulation',
      stack: 'R, Linear & GLM',
      summary: 'Interpreting predictor relationships, collinearity, and residual diagnostics in applied datasets.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'eda-data-analysis.html',
      title: 'EDA & Data Workflows',
      category: 'research',
      discipline: 'Statistics & Simulation',
      stack: 'R, Python, Visualisation',
      summary: 'Reproducible exploratory data analysis pipelines turning raw tabular records into clear evidence.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'sampling-survey-analysis.html',
      title: 'Sampling & Survey Analysis',
      category: 'research',
      discipline: 'Statistics & Simulation',
      stack: 'R, Survey Design',
      summary: 'Connecting stratified and cluster sampling designs with valid population inference.',
      featured: false,
      explorerHash: 'explorer.html',
      repoUrl: null
    },
    {
      slug: 'ridgefield-website.html',
      title: 'Ridgefield Website',
      category: 'software',
      discipline: 'Software & Web',
      stack: 'HTML, CSS, Responsive UI',
      summary: 'Multi-curriculum school website redesign focused on clear information architecture and accessibility.',
      featured: false,
      explorerHash: null,
      repoUrl: 'https://github.com/viviansb3-tech/Ridgefield'
    },
    {
      slug: 'automated-trading-bot.html',
      title: 'Automated Trading Bot & Control Center',
      category: 'bots',
      discipline: 'Bots & Automation',
      stack: 'Python, Strategy Control UI',
      summary: 'Automated online trading execution paired with a local control center for strategy parameters and monitoring.',
      featured: false,
      explorerHash: null,
      repoUrl: null
    },
    {
      slug: 'greylearn-portal.html',
      title: 'GreyLearn Enrolment Portal',
      category: 'software',
      discipline: 'Software & Web',
      stack: 'Next.js, React, PDF Receipts',
      summary: 'Parent portal and 3-step re-enrolment wizard with auto-save and downloadable PDF receipts for Grey College.',
      featured: false,
      explorerHash: null,
      repoUrl: null
    },
    {
      slug: 'bloem-byte.html',
      title: 'Bloem Byte Studio Website',
      category: 'software',
      discipline: 'Software & Web',
      stack: 'Firebase Hosting, Web UI',
      summary: 'Multi-page web studio site with system-matched light/dark mode and Firebase Hosting deployment.',
      featured: false,
      explorerHash: null,
      repoUrl: null
    },
    {
      slug: 'bursary-search-app.html',
      title: 'SA Postgraduate Bursary Search App',
      category: 'software',
      discipline: 'Software & Web',
      stack: 'Next.js, PDF Transcript Parsing',
      summary: 'Search South African Master’s bursaries and parse academic transcripts locally from PDFs.',
      featured: false,
      explorerHash: null,
      repoUrl: null
    }
  ];
})();
