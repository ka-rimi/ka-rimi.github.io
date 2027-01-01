// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Publications ordered by Google Scholar citation count (highest first).",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-news",
          title: "news",
          description: "Latest news, paper acceptances, awards, and chip tapeouts.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-ai-ic-design",
          title: "AI IC design",
          description: "Quickstart guide for installing IIC-OSIC-TOOLS (OpenPDK), connecting AI coding agents to it, and exploring curated resources.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/ai-ic-design/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-paper-wireless-power-and-data-transmission-for-implanted-devices-via-inductive-links-a-systematic-review-by-mohammad-javad-karimi-alexandre-schmid-and-catherine-dehollain-published-in-the-ieee-sensors-journal",
          title: 'Paper “Wireless Power and Data Transmission for Implanted Devices via Inductive Links: A...',
          description: "",
          section: "News",},{id: "news-new-cmos-analog-mixed-signal-5-mm-tsmc-180-nm-chip-taped-out-integrating-a-full-system-on-chip-soc-for-biomedical-applications",
          title: 'New CMOS analog mixed-signal 5 mm² TSMC 180 nm chip taped out, integrating...',
          description: "",
          section: "News",},{id: "news-received-the-edmi-best-poster-award-at-epfl-edmi-research-day-for-the-poster-wireless-power-and-data-transmission-for-an-implantable-biomedical-closed-loop-epilepsy-control-device-by-mohammad-javad-karimi-catherine-dehollain-and-alexandre-schmid",
          title: 'Received the EDMI Best Poster Award at EPFL EDMI Research Day for the...',
          description: "",
          section: "News",},{id: "news-paper-modeling-and-analysis-of-a-wirelessly-powered-closed-loop-implant-for-epilepsy-by-mohammad-javad-karimi-keyvan-farhang-razi-catherine-dehollain-and-alexandre-schmid-accepted-at-ieee-biocas-2022-taipei-taiwan-october-2022",
          title: 'Paper “Modeling and Analysis of a Wirelessly Powered Closed-Loop Implant for Epilepsy” by...',
          description: "",
          section: "News",},{id: "news-received-the-biocas-2022-student-travel-grant-for-the-paper-modeling-and-analysis-of-a-wirelessly-powered-closed-loop-implant-for-epilepsy-at-ieee-biocas-2022-taipei-taiwan",
          title: 'Received the BioCAS 2022 Student Travel Grant for the paper “Modeling and Analysis...',
          description: "",
          section: "News",},{id: "news-new-cmos-analog-mixed-signal-2-5-mm-tsmc-180-nm-chip-taped-out-integrating-power-management-temperature-sensor-and-rf-communication-blocks",
          title: 'New CMOS analog mixed-signal 2.5 mm² TSMC 180 nm chip taped out, integrating...',
          description: "",
          section: "News",},{id: "news-paper-power-feedback-control-unit-for-closed-loop-wirelessly-powered-biomedical-implants-by-mohammad-javad-karimi-catherine-dehollain-and-alexandre-schmid-accepted-at-the-2023-ieee-international-symposium-on-circuits-and-systems-iscas-2023-monterey-ca-may-2023",
          title: 'Paper “Power Feedback Control Unit for Closed-Loop Wirelessly Powered Biomedical Implants” by Mohammad...',
          description: "",
          section: "News",},{id: "news-paper-power-feedback-control-unit-for-closed-loop-wirelessly-powered-biomedical-implants-by-mohammad-javad-karimi-catherine-dehollain-and-alexandre-schmid-accepted-for-publication-in-ieee-transactions-on-circuits-and-systems-ii-express-briefs-following-an-invitation-from-iscas-2023",
          title: 'Paper “Power Feedback Control Unit for Closed-Loop Wirelessly Powered Biomedical Implants” by Mohammad...',
          description: "",
          section: "News",},{id: "news-paper-a-13-56-mhz-active-rectifier-with-digitally-assisted-and-delay-compensated-comparators-for-biomedical-implantable-devices-by-mohammad-javad-karimi-catherine-dehollain-and-alexandre-schmid-accepted-at-esscirc-2023-lisbon-portugal-september-2023",
          title: 'Paper “A 13.56 MHz Active Rectifier with Digitally-Assisted and Delay Compensated Comparators for...',
          description: "",
          section: "News",},{id: "news-new-cmos-analog-mixed-signal-5-mm-tsmc-180-nm-chip-taped-out-integrating-a-full-system-on-chip-soc-for-biomedical-applications",
          title: 'New CMOS analog mixed-signal 5 mm² TSMC 180 nm chip taped out, integrating...',
          description: "",
          section: "News",},{id: "news-paper-a-wireless-power-and-bi-directional-data-transfer-system-using-a-single-inductive-link-for-biomedical-implants-by-mohammad-javad-karimi-soroush-mehdi-catherine-dehollain-and-alexandre-schmid-accepted-at-ieee-biocas-2023-toronto-canada-october-2023",
          title: 'Paper “A Wireless Power and Bi-Directional Data Transfer System Using a Single Inductive...',
          description: "",
          section: "News",},{id: "news-paper-design-of-a-dual-band-wireless-power-and-data-transfer-coil-for-multisite-biomedical-implants-by-mohammad-javad-karimi-junyan-qian-catherine-dehollain-and-alexandre-schmid-accepted-at-the-2023-ieee-nordic-circuits-and-systems-conference-norcas-2023-october-2023",
          title: 'Paper “Design of a Dual-Band Wireless Power and Data Transfer Coil for Multisite...',
          description: "",
          section: "News",},{id: "news-paper-wireless-power-and-data-transceiver-in-a-central-implanted-unit-for-biomedical-applications-by-mohammad-javad-karimi-soroush-mehdi-catherine-dehollain-and-alexandre-schmid-accepted-at-the-2024-ieee-15th-latin-america-symposium-on-circuits-and-systems-lascas-2024-punta-del-este-uruguay-february-2024",
          title: 'Paper “Wireless Power and Data Transceiver in a Central Implanted Unit for Biomedical...',
          description: "",
          section: "News",},{id: "news-received-the-ieee-circuits-and-systems-society-cass-pre-doctoral-travel-grant-for-the-paper-wireless-power-and-data-transceiver-in-a-central-implanted-unit-for-biomedical-applications-accepted-at-ieee-lascas-2024-punta-del-este-uruguay",
          title: 'Received the IEEE Circuits and Systems Society (CASS) Pre-Doctoral Travel Grant for the...',
          description: "",
          section: "News",},{id: "news-paper-an-analysis-of-an-ask-demodulator-with-dual-self-biased-separated-voltages-for-implantable-applications-by-mohammad-javad-karimi-yuxuan-zhou-catherine-dehollain-and-alexandre-schmid-accepted-for-publication-in-ieee-transactions-on-circuits-and-systems-ii-express-briefs",
          title: 'Paper “An Analysis of an ASK Demodulator with Dual Self-Biased Separated Voltages for...',
          description: "",
          section: "News",},{id: "news-paper-wirelessly-powered-and-bi-directional-data-communication-system-with-adaptive-conversion-chain-for-multisite-biomedical-implants-over-single-inductive-link-by-mohammad-javad-karimi-menghe-jin-yuxuan-zhou-catherine-dehollain-and-alexandre-schmid-accepted-for-publication-in-the-ieee-transactions-on-biomedical-circuits-and-systems",
          title: 'Paper “Wirelessly Powered and Bi-Directional Data Communication System with Adaptive Conversion Chain for...',
          description: "",
          section: "News",},{id: "news-paper-a-wireless-power-conversion-chain-with-fully-on-chip-automatic-resonance-tuning-system-for-biomedical-implants-by-mohammad-javad-karimi-menghe-jin-catherine-dehollain-and-alexandre-schmid-accepted-for-publication-in-the-ieee-open-journal-of-circuits-and-systems",
          title: 'Paper “A Wireless Power Conversion Chain with Fully On-Chip Automatic Resonance Tuning System...',
          description: "",
          section: "News",},{id: "news-paper-an-offset-enhanced-active-rectifier-with-delay-compensated-active-diodes-for-wirelessly-powered-biomedical-implants-by-mohammad-javad-karimi-catherine-dehollain-and-alexandre-schmid-accepted-for-publication-in-iet-electronics-letters",
          title: 'Paper “An Offset-Enhanced Active Rectifier with Delay Compensated Active Diodes for Wirelessly Powered...',
          description: "",
          section: "News",},{id: "news-our-book-integrated-wireless-power-data-communication-and-thermal-sensing-systems-for-autonomous-multisite-brain-implants-based-on-my-epfl-ph-d-thesis-has-been-published-by-springer-see-the-linkedin-announcement",
          title: 'Our book Integrated Wireless Power, Data Communication, and Thermal Sensing Systems for Autonomous...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6B%61%72%69%6D%69_%6D%6A@%6F%75%74%6C%6F%6F%6B.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=Ps0WcM4AAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/mjk97", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/ka-rimi", "_blank");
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
