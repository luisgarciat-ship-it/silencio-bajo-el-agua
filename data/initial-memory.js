window.SILENCIO_INITIAL={
  "schema": 1,
  "compiled": "2026-12-07",
  "checked": {
    "coral": {
      "date": "2026-12-07",
      "status": "seed",
      "message": "Registro oficial consultado; conexión programada aún sin ejecutar."
    },
    "atun": {
      "date": "2026-12-07",
      "status": "seed"
    },
    "ballena": {
      "status": "manual"
    },
    "delfin": {
      "status": "manual"
    },
    "calamar": {
      "status": "manual"
    }
  },
  "layers": {
    "atun": {
      "global": {
        "name": "Atunes (categoría FAO)",
        "region": "Mundial",
        "value": 9300000,
        "unit": "t",
        "period": "2024",
        "source": "FAO · SOFIA 2026",
        "url": "https://www.fao.org/newsroom/detail/sofia-2026--global-fisheries-and-aquaculture-production-reaches-new-highs/",
        "metric": "Captura anual",
        "lon": null,
        "lat": null,
        "days": 366,
        "detail": "Cifra redondeada de la categoría publicada por FAO; no equivale a mortalidad total ni a reducción neta de poblaciones.",
        "area": null
      },
      "records": [
        {
          "name": "Atún aleta amarilla",
          "region": "Pacífico oriental",
          "value": 422101,
          "unit": "t",
          "period": "2026-01-01 a 2026-11-01",
          "source": "CIAT / IATTC",
          "url": "https://www.iattc.org/en-US/Data/cumulative-catch",
          "metric": "Captura retenida preliminar · cerco",
          "lon": -105,
          "lat": 0,
          "days": 305,
          "detail": "Marcador regional compartido: no es lugar exacto de captura.",
          "area": null
        },
        {
          "name": "Listado / bonito barrilete",
          "region": "Pacífico oriental",
          "value": 319631,
          "unit": "t",
          "period": "2026-01-01 a 2026-11-01",
          "source": "CIAT / IATTC",
          "url": "https://www.iattc.org/en-US/Data/cumulative-catch",
          "metric": "Captura retenida preliminar · cerco",
          "lon": -105,
          "lat": 0,
          "days": 305,
          "detail": "Marcador regional compartido: no es lugar exacto de captura.",
          "area": null
        },
        {
          "name": "Patudo",
          "region": "Pacífico oriental",
          "value": 21769,
          "unit": "t",
          "period": "2026-01-01 a 2026-11-01",
          "source": "CIAT / IATTC",
          "url": "https://www.iattc.org/en-US/Data/cumulative-catch",
          "metric": "Captura retenida preliminar · cerco",
          "lon": -105,
          "lat": 0,
          "days": 305,
          "detail": "Marcador regional compartido: no es lugar exacto de captura.",
          "area": null
        }
      ]
    },
    "calamar": {
      "global": {
        "name": "Calamares (todas las especies)",
        "region": "Mundial",
        "value": 3200000,
        "unit": "t",
        "period": "2023",
        "source": "EUMOFA · datos FAO",
        "url": "https://fishery-aquaculture-market-observatory.ec.europa.eu/en/country-and-species-profiles/species-profiles/squid",
        "metric": "Captura anual · más de",
        "lon": null,
        "lat": null,
        "days": 365,
        "detail": "Límite inferior redondeado publicado: más de 3,2 millones de toneladas.",
        "area": null
      },
      "records": [
        {
          "name": "Calamar gigante · Dosidicus gigas",
          "region": "Pacífico sudoriental",
          "value": 1303624,
          "unit": "t",
          "period": "2025",
          "source": "SPRFMO · SC14-SQ01 rev1",
          "url": "https://www.sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf",
          "metric": "Captura reportada anual",
          "lon": -91,
          "lat": -23,
          "days": 365,
          "detail": "Tabla 1, revisión 2026. Incluye datos reportados al organismo; no representa todos los calamares del planeta.",
          "area": 87
        }
      ]
    },
    "ballena": {
      "global": null,
      "records": [
        {
          "name": "Ballena jorobada",
          "region": "Golfo de Maine",
          "value": 15.15,
          "unit": "animales/año",
          "period": "2017–2021",
          "source": "NOAA · 2023",
          "url": "https://repository.library.noaa.gov/view/noaa/50947",
          "metric": "Media anual de mortalidad y lesión grave detectadas",
          "lon": -67,
          "lat": 43,
          "days": 365,
          "detail": "Causas humanas; no son solo muertes.",
          "area": null
        },
        {
          "name": "Ballena franca del Atlántico norte",
          "region": "Atlántico noroccidental",
          "value": 7.1,
          "unit": "animales/año",
          "period": "2017–2021",
          "source": "NOAA · 2023",
          "url": "https://repository.library.noaa.gov/view/noaa/50947",
          "metric": "Media anual de mortalidad y lesión grave detectadas",
          "lon": -58,
          "lat": 37,
          "days": 365,
          "detail": "",
          "area": null
        },
        {
          "name": "Rorcual común",
          "region": "Atlántico norte occidental",
          "value": 2.09,
          "unit": "animales/año",
          "period": "2017–2021",
          "source": "NOAA · 2023",
          "url": "https://repository.library.noaa.gov/view/noaa/50947",
          "metric": "Media anual de mortalidad y lesión grave detectadas",
          "lon": -48,
          "lat": 46,
          "days": 365,
          "detail": "",
          "area": null
        },
        {
          "name": "Rorcual aliblanco",
          "region": "Costa oriental canadiense",
          "value": 9.4,
          "unit": "animales/año",
          "period": "2017–2021",
          "source": "NOAA · 2023",
          "url": "https://repository.library.noaa.gov/view/noaa/50947",
          "metric": "Media anual de mortalidad y lesión grave detectadas",
          "lon": -53,
          "lat": 49,
          "days": 365,
          "detail": "",
          "area": null
        },
        {
          "name": "Ballena de Rice",
          "region": "Norte del golfo de México",
          "value": 0.2,
          "unit": "animales/año",
          "period": "2017–2021",
          "source": "NOAA · 2023",
          "url": "https://repository.library.noaa.gov/view/noaa/50947",
          "metric": "Media anual de mortalidad y lesión grave detectadas",
          "lon": -87,
          "lat": 27,
          "days": 365,
          "detail": "",
          "area": null
        },
        {
          "name": "Rorcual boreal",
          "region": "Nueva Escocia",
          "value": 0.6,
          "unit": "animales/año",
          "period": "2017–2021",
          "source": "NOAA · 2023",
          "url": "https://repository.library.noaa.gov/view/noaa/50947",
          "metric": "Media anual de mortalidad y lesión grave detectadas",
          "lon": -60,
          "lat": 44,
          "days": 365,
          "detail": "Causas humanas; no son solo muertes.",
          "area": null
        },
        {
          "name": "Ballena azul",
          "region": "Atlántico norte occidental",
          "value": 0,
          "unit": "animales/año",
          "period": "2017–2021",
          "source": "NOAA · 2023",
          "url": "https://repository.library.noaa.gov/view/noaa/50947",
          "metric": "Media anual de mortalidad y lesión grave detectadas",
          "lon": -55,
          "lat": 40,
          "days": 365,
          "detail": "Causas humanas; no son solo muertes.",
          "area": null
        }
      ]
    },
    "delfin": {
      "global": null,
      "records": [
        {
          "name": "Delfín mular oceánico",
          "region": "Atlántico norte occidental",
          "value": 28,
          "unit": "animales/año",
          "period": "2017–2021",
          "source": "NOAA · SAR 2023",
          "url": "https://www.fisheries.noaa.gov/s3/2024-12/2023-sar-common-bottlenose-dolphin-wnaOffshore.pdf",
          "metric": "Media anual mínima de mortalidad y lesión grave",
          "lon": -66,
          "lat": 35,
          "days": 365,
          "detail": "Captura incidental estimada; CV 0,43. Una población, no el mundo.",
          "area": null
        }
      ]
    },
    "coral": {
      "global": {
        "name": "Arrecifes coralinos",
        "region": "Mundial",
        "value": 3.004,
        "unit": "%",
        "period": "2026-12-06",
        "source": "NOAA Coral Reef Watch · BSE ≥ alerta 1",
        "url": "https://www.coralreefwatch.noaa.gov/data_current/5km/v3.1_op/daily/txt/5km-v3.1_stats-alert01_baa5_dailyupdate.txt",
        "metric": "Píxeles con arrecife bajo estrés de blanqueamiento",
        "lon": null,
        "lat": null,
        "days": null,
        "detail": "1,640 píxeles de 5 km con arrecifes bajo alerta; proporción del total de píxeles con arrecifes de la cuenca. No es mortalidad. Marcador de cuenca, no coordenada del arrecife.",
        "area": null,
        "pixels": 1640
      },
      "records": [
        {
          "name": "Arrecifes coralinos",
          "region": "Pacífico tropical",
          "value": 4.052,
          "unit": "%",
          "period": "2026-12-06",
          "source": "NOAA Coral Reef Watch · BSE ≥ alerta 1",
          "url": "https://www.coralreefwatch.noaa.gov/data_current/5km/v3.1_op/daily/txt/5km-v3.1_stats-alert01_baa5_dailyupdate.txt",
          "metric": "Píxeles con arrecife bajo estrés de blanqueamiento",
          "lon": -155,
          "lat": 5,
          "days": null,
          "detail": "1,453 píxeles de 5 km con arrecifes bajo alerta; proporción del total de píxeles con arrecifes de la cuenca. No es mortalidad. Marcador de cuenca, no coordenada del arrecife.",
          "area": null,
          "pixels": 1453
        },
        {
          "name": "Arrecifes coralinos",
          "region": "Atlántico tropical",
          "value": 1.181,
          "unit": "%",
          "period": "2026-12-06",
          "source": "NOAA Coral Reef Watch · BSE ≥ alerta 1",
          "url": "https://www.coralreefwatch.noaa.gov/data_current/5km/v3.1_op/daily/txt/5km-v3.1_stats-alert01_baa5_dailyupdate.txt",
          "metric": "Píxeles con arrecife bajo estrés de blanqueamiento",
          "lon": -44,
          "lat": 12,
          "days": null,
          "detail": "79 píxeles de 5 km con arrecifes bajo alerta; proporción del total de píxeles con arrecifes de la cuenca. No es mortalidad. Marcador de cuenca, no coordenada del arrecife.",
          "area": null,
          "pixels": 79
        },
        {
          "name": "Arrecifes coralinos",
          "region": "Índico tropical",
          "value": 0.897,
          "unit": "%",
          "period": "2026-12-06",
          "source": "NOAA Coral Reef Watch · BSE ≥ alerta 1",
          "url": "https://www.coralreefwatch.noaa.gov/data_current/5km/v3.1_op/daily/txt/5km-v3.1_stats-alert01_baa5_dailyupdate.txt",
          "metric": "Píxeles con arrecife bajo estrés de blanqueamiento",
          "lon": 73,
          "lat": -9,
          "days": null,
          "detail": "108 píxeles de 5 km con arrecifes bajo alerta; proporción del total de píxeles con arrecifes de la cuenca. No es mortalidad. Marcador de cuenca, no coordenada del arrecife.",
          "area": null,
          "pixels": 108
        }
      ],
      "grid": null,
      "historical": {
        "name": "Arrecifes coralinos",
        "region": "Mundial",
        "value": 84.4,
        "unit": "%",
        "period": "2023-01-01 a 2025-09-30",
        "source": "NOAA Coral Reef Watch",
        "url": "https://coralreefwatch.noaa.gov/satellite/research/coral_bleaching_report.php",
        "metric": "Área arrecifal expuesta a estrés de blanqueamiento",
        "lon": null,
        "lat": null,
        "days": null,
        "detail": "Cuarto evento global. Exposición acumulada, no porcentaje de coral muerto ni condición actual.",
        "area": null
      }
    }
  },
  "memory_date": "2026-12-07",
  "seed": "b90a0e1b6b84f3d9"
};
