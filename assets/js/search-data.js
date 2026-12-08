// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about-me",
    title: "About me",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "My peer-reviewed papers (including those in review), other publications, conference contributions (abstracts, posters and talks), and theses. Use the buttons under each entry to read the abstract, open the paper, download the PDF, or copy the BibTeX citation. If you use any of this work, please cite it. I&#39;m always happy to discuss it!",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-conferences-amp-projects",
          title: "Conferences &amp; Projects",
          description: "International conferences and workshops where I have presented my work, with abstracts, posters and slides. You&#39;re welcome to download any materials that interest you, but please cite them if you use them in your own work. If you have any questions, don&#39;t hesitate to reach out!",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-research-amp-teaching",
          title: "Research &amp; Teaching",
          description: "Recent research results, student supervision, and outreach. If you are a student interested in space plasma physics and spacecraft data, don&#39;t hesitate to reach out!",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "My curriculum vitae (updated December 2026). Click the PDF icon on the right to download the full CV.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-defended-my-ph-d-thesis-analysis-of-markov-processes-in-space-environment-at-cbk-pan-with-honors-cum-laude-and-published-searching-for-universality-of-turbulence-in-the-earth-s-magnetosphere-in-jgr-space-physics",
          title: 'Defended my Ph.D. thesis Analysis of Markov Processes in Space Environment at CBK...',
          description: "",
          section: "News",},{id: "news-invited-talk-at-the-cluster-plasma-observatory-workshop-in-paris-on-the-universality-of-turbulence-in-earth-s-magnetosphere",
          title: 'Invited talk at the Cluster - Plasma Observatory Workshop in Paris on the...',
          description: "",
          section: "News",},{id: "news-new-paper-with-prof-w-m-macek-in-scientific-reports-fractal-nature-of-galaxy-clustering-in-the-updated-cfa-redshift-catalog",
          title: 'New paper with Prof. W. M. Macek in Scientific Reports: Fractal Nature of...',
          description: "",
          section: "News",},{id: "news-co-authored-the-community-paper-open-science-for-missions-and-observatories-in-f1000research-led-by-r-ringuette",
          title: 'Co-authored the community paper Open Science for Missions and Observatories in F1000Research, led...',
          description: "",
          section: "News",},{id: "news-started-as-a-research-assistant-with-the-universities-space-research-association-at-nasa-goddard-space-flight-center-joining-the-group-of-dr-david-g-sibeck",
          title: 'Started as a Research Assistant with the Universities Space Research Association at NASA...',
          description: "",
          section: "News",},{id: "news-presented-the-poster-transition-from-multifractality-to-homogeneity-in-the-galaxy-distribution-at-the-iau-ecrwg-conference-2026",
          title: 'Presented the poster Transition from Multifractality to Homogeneity in the Galaxy Distribution at...',
          description: "",
          section: "News",},{id: "news-our-four-spacecraft-mms-study-of-kinetic-scale-turbulence-in-the-magnetosheath-has-been-accepted-in-the-astrophysical-journal-supplement-series-doi-active-soon",
          title: 'Our four-spacecraft MMS study of kinetic-scale turbulence in the magnetosheath has been accepted...',
          description: "",
          section: "News",},{id: "projects-agu-chapman-conference-2023",
          title: 'AGU Chapman Conference 2023',
          description: "AGU Chapman Conference on Alfvén Waves in Space Plasmas, Berlin, Germany, 28 May - 2 June 2023.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/AGU2023/";
            },},{id: "projects-agu-annual-meeting-2024",
          title: 'AGU Annual Meeting 2024',
          description: "American Geophysical Union Annual Meeting, Washington, D.C., USA, 9-13 December 2024.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/AGU2024/";
            },},{id: "projects-agu-annual-meeting-2025",
          title: 'AGU Annual Meeting 2025',
          description: "American Geophysical Union Annual Meeting, New Orleans, LA, USA, 15-19 December 2025.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/AGU2025/";
            },},{id: "projects-chaos-2023",
          title: 'CHAOS 2023',
          description: "16th Chaotic Modeling and Simulation International Conference, Heraklion, Crete, Greece, June 2023.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/CHAOS2023/";
            },},{id: "projects-cospar-2026",
          title: 'COSPAR 2026',
          description: "46th COSPAR Scientific Assembly, Florence, Italy, 1-9 August 2026.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/COSPAR2026/";
            },},{id: "projects-cluster-plasma-observatory-2025",
          title: 'Cluster - Plasma Observatory 2025',
          description: "Joint Cluster - Plasma Observatory Workshop, Paris, France, 20-24 October 2025 (invited talk).",
          section: "Projects",handler: () => {
              window.location.href = "/projects/ClusterPO2025/";
            },},{id: "projects-egu-general-assembly-2023",
          title: 'EGU General Assembly 2023',
          description: "European Geosciences Union General Assembly, Vienna, Austria, 23-28 April 2023.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/EGU2023/";
            },},{id: "projects-egu-general-assembly-2024",
          title: 'EGU General Assembly 2024',
          description: "European Geosciences Union General Assembly, Vienna, Austria, 14-19 April 2024.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/EGU2024/";
            },},{id: "projects-egu-general-assembly-2025",
          title: 'EGU General Assembly 2025',
          description: "European Geosciences Union General Assembly, Vienna, Austria, 27 April - 2 May 2025.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/EGU2025/";
            },},{id: "projects-egu-general-assembly-2026",
          title: 'EGU General Assembly 2026',
          description: "European Geosciences Union General Assembly, Vienna, Austria, 3-8 May 2026.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/EGU2026/";
            },},{id: "projects-emcei-2024",
          title: 'EMCEI 2024',
          description: "6th Euro-Mediterranean Conference for Environmental Integration, Marrakesh, Morocco, May 2024.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/EMCEI2024/";
            },},{id: "projects-iau-ecrwg-conference-2026",
          title: 'IAU ECRWG Conference 2026',
          description: "IAU Early Career Researchers Working Group Conference: Synergies between Observational and Theoretical Astronomy, Rome, Italy, 17-19 November 2026.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/IAU2026/";
            },},{id: "projects-sigmaphi-2023",
          title: 'SigmaPhi 2023',
          description: "International Conference on Statistical Physics SigmaPhi 2023, Chania, Crete, Greece, 10-14 July 2023.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/SigmaPhi2023/";
            },},{id: "projects-themis-artemis-swt-fall-2026",
          title: 'THEMIS/ARTEMIS SWT Fall 2026',
          description: "THEMIS/ARTEMIS Science Working Team Meeting, San Francisco, CA, USA, 12 December 2026.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/THEMIS2026/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV_Dariusz_Wojcik.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%77%6F%6A%63%69%6B@%63%62%6B.%77%61%77.%70%6C", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-2658-6068", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Dariusz-Wojcik-8/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=HdrTzmAAAAAJ", "_blank");
        },
      },{
        id: 'social-whatsapp',
        title: 'whatsapp',
        section: 'Socials',
        handler: () => {
          window.open("https://wa.me/48792261096", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
