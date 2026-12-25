window.SILENCIO_DATA={
  "schema": 2,
  "compiled": "2026-12-25",
  "checked": {
    "coral": {
      "date": "2026-12-25",
      "status": "ok"
    },
    "atun": {
      "date": "2026-12-25",
      "status": "ok"
    },
    "ballena": {
      "date": "2026-12-25",
      "status": "ok"
    },
    "delfin": {
      "date": "2026-12-25",
      "status": "ok"
    },
    "calamar": {
      "date": "2026-12-25",
      "status": "error",
      "message": "No validated report; retained last available data"
    },
    "tiburon": {
      "date": "2026-12-07",
      "status": "manual"
    },
    "anchoveta": {
      "date": "2026-12-25",
      "status": "error",
      "message": "Expecting value: line 1 column 1 (char 0)"
    },
    "krill": {
      "date": "2026-12-25",
      "status": "ok"
    },
    "tortuga": {
      "date": "2026-12-07",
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
          "value": 422102,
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
          "value": 21768,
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
          "name": "calamar",
          "region": "Pacífico sudoriental",
          "value": 1303624,
          "unit": "t",
          "period": "2025",
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf",
          "metric": "Captura anual de calamar gigante",
          "lon": -91,
          "lat": -23,
          "days": 365,
          "detail": "Totales reportados; incluye revisión de Perú. No todos los calamares del mundo.",
          "area": 87
        }
      ]
    },
    "ballena": {
      "global": {
        "name": "ballena",
        "region": "Mundial",
        "value": 1085,
        "unit": "individuos",
        "period": "2024",
        "source": "Rocha et al. / IWC · OWID, CC BY",
        "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false",
        "metric": "Captura anual por caza ballenera",
        "detail": "Antes de 1990 principalmente caza industrial; cobertura posterior cambia. No incluye toda mortalidad. Años faltantes no interpolados.",
        "days": 366
      },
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
      "global": {
        "name": "delfin",
        "region": "Pacífico oriental · pesca atunera de cerco",
        "value": 942,
        "unit": "individuos",
        "period": "2025",
        "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
        "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf",
        "metric": "Mortalidad incidental anual estimada",
        "detail": "Solo pesquería monitoreada; estimaciones y cobertura cambian con el tiempo.",
        "days": 365
      },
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
        "value": 6.918,
        "unit": "%",
        "period": "2026-12-23",
        "source": "NOAA Coral Reef Watch · BSE ≥ alerta 1",
        "url": "https://www.coralreefwatch.noaa.gov/data_current/5km/v3.1_op/daily/txt/5km-v3.1_stats-alert01_baa5_dailyupdate.txt",
        "metric": "Píxeles con arrecife bajo estrés de blanqueamiento",
        "lon": null,
        "lat": null,
        "days": null,
        "detail": "3,777 píxeles de 5 km con arrecifes bajo alerta; proporción del total de píxeles con arrecifes de la cuenca. No es mortalidad. Marcador de cuenca, no coordenada del arrecife.",
        "area": null,
        "pixels": 3777
      },
      "records": [
        {
          "name": "Arrecifes coralinos",
          "region": "Pacífico tropical",
          "value": 8.485,
          "unit": "%",
          "period": "2026-12-23",
          "source": "NOAA Coral Reef Watch · BSE ≥ alerta 1",
          "url": "https://www.coralreefwatch.noaa.gov/data_current/5km/v3.1_op/daily/txt/5km-v3.1_stats-alert01_baa5_dailyupdate.txt",
          "metric": "Píxeles con arrecife bajo estrés de blanqueamiento",
          "lon": -155,
          "lat": 5,
          "days": null,
          "detail": "3,043 píxeles de 5 km con arrecifes bajo alerta; proporción del total de píxeles con arrecifes de la cuenca. No es mortalidad. Marcador de cuenca, no coordenada del arrecife.",
          "area": null,
          "pixels": 3043
        },
        {
          "name": "Arrecifes coralinos",
          "region": "Atlántico tropical",
          "value": 0.164,
          "unit": "%",
          "period": "2026-12-23",
          "source": "NOAA Coral Reef Watch · BSE ≥ alerta 1",
          "url": "https://www.coralreefwatch.noaa.gov/data_current/5km/v3.1_op/daily/txt/5km-v3.1_stats-alert01_baa5_dailyupdate.txt",
          "metric": "Píxeles con arrecife bajo estrés de blanqueamiento",
          "lon": -44,
          "lat": 12,
          "days": null,
          "detail": "11 píxeles de 5 km con arrecifes bajo alerta; proporción del total de píxeles con arrecifes de la cuenca. No es mortalidad. Marcador de cuenca, no coordenada del arrecife.",
          "area": null,
          "pixels": 11
        },
        {
          "name": "Arrecifes coralinos",
          "region": "Índico tropical",
          "value": 6.002,
          "unit": "%",
          "period": "2026-12-23",
          "source": "NOAA Coral Reef Watch · BSE ≥ alerta 1",
          "url": "https://www.coralreefwatch.noaa.gov/data_current/5km/v3.1_op/daily/txt/5km-v3.1_stats-alert01_baa5_dailyupdate.txt",
          "metric": "Píxeles con arrecife bajo estrés de blanqueamiento",
          "lon": 73,
          "lat": -9,
          "days": null,
          "detail": "723 píxeles de 5 km con arrecifes bajo alerta; proporción del total de píxeles con arrecifes de la cuenca. No es mortalidad. Marcador de cuenca, no coordenada del arrecife.",
          "area": null,
          "pixels": 723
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
    },
    "tiburon": {
      "records": [
        {
          "name": "Tiburones",
          "metric": "Mortalidad pesquera estimada (mínimo redondeado)",
          "unit": "individuos",
          "region": "Mundial",
          "source": "Worm et al. (2024) · Science",
          "url": "https://doi.org/10.1126/science.adf8984",
          "period": "2019",
          "value": 80000000,
          "detail": "Estimaciones publicadas en 2024; no son conteos diarios ni datos de 2026."
        }
      ],
      "global": null
    },
    "anchoveta": {
      "records": [
        {
          "name": "Anchoveta · consumo industrial",
          "region": "Perú",
          "value": 4613702,
          "unit": "t",
          "period": "2025",
          "source": "BCRP · PM05116AA",
          "url": "https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PM05116AA/json/2005/2026",
          "metric": "Extracción para consumo industrial",
          "detail": "Serie nacional para consumo industrial; no se combina con desembarques totales ni con el total mundial.",
          "days": 365
        },
        {
          "name": "Anchoveta peruana",
          "metric": "Captura nominal aproximada · más de",
          "unit": "t",
          "region": "Mundial",
          "source": "FAO SOFIA 2026",
          "url": "https://www.fao.org/newsroom/detail/sofia-2026--global-fisheries-and-aquaculture-production-reaches-new-highs/",
          "period": "2024",
          "value": 5000000,
          "detail": "Valores redondeados de FAO: 2024 supera 5 millones t. No representa abundancia ni todos los peces forrajeros."
        }
      ],
      "global": null
    },
    "krill": {
      "records": [
        {
          "name": "krill",
          "metric": "Captura por temporada",
          "unit": "t",
          "region": "Antártico · subáreas 48.1–48.3",
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html",
          "period": "2025",
          "value": 624918,
          "detail": "Temporadas 2000–2025, subáreas 48.1–48.3; captura reportada, no abundancia. Tabla 3 del informe 2024 para 2000–2024; 2025 conservado del informe 2025.",
          "days": 365
        }
      ],
      "global": null
    },
    "tortuga": {
      "records": [
        {
          "name": "Tortuga cabezona",
          "metric": "Nidos registrados · más de",
          "unit": "nidos",
          "region": "Florida · 27 playas índice",
          "source": "FWC · Index Nesting Beach Survey 1989–2025",
          "url": "https://myfwc.com/research/wildlife/sea-turtles/nesting/beach-survey-totals/",
          "period": "2025",
          "value": 50000,
          "detail": "Indicador reproductivo, no mortalidad. FWC informa más de 50.000 nidos en 2025; valor mínimo redondeado. No extrapolar al mundo. El valor actual es un límite inferior."
        }
      ],
      "global": null
    }
  },
  "series": {
    "atun": {
      "label": "Captura anual de cuatro especies principales",
      "unit": "t",
      "region": "Pacífico occidental y central",
      "source": "WCPFC · tabla 2 (2025), informe 2026",
      "url": "https://meetings.wcpfc.int/system/files/2025-11/WCPFC22-2025-IP16_dTFAR_SPC_27Nov.pdf",
      "values": {
        "1960": 265249,
        "1961": 323115,
        "1962": 348767,
        "1963": 296480,
        "1964": 340008,
        "1965": 330415,
        "1966": 450914,
        "1967": 399821,
        "1968": 371574,
        "1969": 398739,
        "1970": 457407,
        "1971": 478567,
        "1972": 520785,
        "1973": 637274,
        "1974": 655714,
        "1975": 583712,
        "1976": 726017,
        "1977": 754105,
        "1978": 804352,
        "1979": 771621,
        "1980": 837336,
        "1981": 809210,
        "1982": 862065,
        "1983": 1070264,
        "1984": 1161006,
        "1985": 1015430,
        "1986": 1153988,
        "1987": 1153024,
        "1988": 1293631,
        "1989": 1321368,
        "1990": 1442203,
        "1991": 1668792,
        "1992": 1605568,
        "1993": 1484379,
        "1994": 1625994,
        "1995": 1634856,
        "1996": 1639027,
        "1997": 1681190,
        "1998": 2065112,
        "1999": 1851836,
        "2000": 1973137,
        "2001": 1885003,
        "2002": 2071923,
        "2003": 2102118,
        "2004": 2275378,
        "2005": 2244169,
        "2006": 2303782,
        "2007": 2534648,
        "2008": 2579299,
        "2009": 2632852,
        "2010": 2527593,
        "2011": 2363487,
        "2012": 2682296,
        "2013": 2729688,
        "2014": 2905961,
        "2015": 2661017,
        "2016": 2720844,
        "2017": 2590886,
        "2018": 2817621,
        "2019": 2973400,
        "2020": 2731616,
        "2021": 2716269,
        "2022": 2668740,
        "2023": 2650931,
        "2024": 3059005,
        "2025": 2584827
      },
      "detail": "No es captura mundial ni número de individuos. 2024 preliminar en tabla de 2025; 2025 suma de cuatro especies del informe de 2026.",
      "overrides": {
        "2025": {
          "url": "https://meetings.wcpfc.int/file/22896/download",
          "source": "WCPFC · informe anual 2026, fig. 2"
        }
      }
    },
    "calamar": {
      "label": "Captura anual de calamar gigante",
      "unit": "t",
      "region": "Pacífico sudoriental",
      "source": "SPRFMO · SC14-SQ01 rev1 (2026)",
      "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf",
      "values": {
        "2000": 70763,
        "2001": 153038,
        "2002": 296531,
        "2003": 304707,
        "2004": 728339,
        "2005": 694222,
        "2006": 737427,
        "2007": 613251,
        "2008": 796252,
        "2009": 551551,
        "2010": 742306,
        "2011": 852600,
        "2012": 926005,
        "2013": 834782,
        "2014": 1078522,
        "2015": 997287,
        "2016": 748977,
        "2017": 763620,
        "2018": 862146,
        "2019": 900002,
        "2020": 910040,
        "2021": 997604,
        "2022": 1076092,
        "2023": 1224475,
        "2024": 602624,
        "2025": 1303624
      },
      "detail": "Totales reportados; incluye revisión de Perú. No todos los calamares del mundo.",
      "overrides": {
        "2000": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2001": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2002": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2003": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2004": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2005": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2006": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2007": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2008": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2009": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2010": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2011": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2012": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2013": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2014": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2015": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2016": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2017": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2018": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2019": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2020": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2021": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2022": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2023": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2024": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        },
        "2025": {
          "source": "SPRFMO · tabla anual de calamar gigante",
          "url": "https://sprfmo.int/assets/Meetings/02-SC/14th-SC-2026/Squid-SQ/SC14-SQ01_rev1-Catch-and-Effort-History-of-Jumbo-Flying-Squid.pdf"
        }
      }
    },
    "ballena": {
      "label": "Captura anual por caza ballenera",
      "unit": "individuos",
      "region": "Mundial",
      "source": "Rocha et al. / IWC vía OWID (CC BY 3.0)",
      "url": "https://commons.wikimedia.org/wiki/Data:Whale_catch_(Rocha_et_al;_IWC)_(OWID_4192).tab",
      "values": {
        "1926": 26675,
        "1927": 25601,
        "1928": 30773,
        "1929": 38764,
        "1930": 48415,
        "1931": 12777,
        "1932": 28308,
        "1933": 31239,
        "1934": 39316,
        "1935": 39383,
        "1936": 49729,
        "1937": 63958,
        "1938": 48794,
        "1939": 41364,
        "1955": 62235,
        "1956": 60014,
        "1957": 67956,
        "1958": 71228,
        "1959": 75591,
        "1960": 79464,
        "1961": 74639,
        "1962": 66775,
        "1963": 76911,
        "1964": 82194,
        "1965": 71780,
        "1966": 70501,
        "1967": 64239,
        "1968": 56752,
        "1969": 59315,
        "1970": 53126,
        "1971": 52753,
        "1972": 41816,
        "1973": 41706,
        "1974": 43235,
        "1975": 35041,
        "1976": 31276,
        "1977": 24729,
        "1978": 21986,
        "1979": 17982,
        "1980": 14321,
        "1981": 13722,
        "1982": 12536,
        "1983": 11193,
        "1984": 8669,
        "1985": 4969,
        "1986": 6727,
        "1987": 1856,
        "1988": 669,
        "1989": 718,
        "1998": 1516,
        "1999": 1508,
        "2000": 1360,
        "2001": 1555,
        "2002": 1702,
        "2003": 1793,
        "2004": 1706,
        "2005": 2319,
        "2006": 1859,
        "2007": 1996,
        "2008": 1974,
        "2009": 1877,
        "2010": 1567,
        "2011": 1555,
        "2012": 1331,
        "2013": 1658,
        "2014": 1492,
        "2015": 1722,
        "2024": 1085,
        "1900": 1651,
        "1901": 2251,
        "1902": 2951,
        "1903": 3437,
        "1904": 4549,
        "1905": 4821,
        "1906": 4621,
        "1907": 6946,
        "1908": 9038,
        "1909": 11837,
        "1910": 17204,
        "1911": 22388,
        "1912": 25136,
        "1913": 25276,
        "1914": 24336,
        "1915": 20580,
        "1916": 12550,
        "1917": 8818,
        "1918": 10285,
        "1919": 10984,
        "1920": 14416,
        "1921": 10892,
        "1922": 17735,
        "1923": 16431,
        "1924": 20420,
        "1925": 27393,
        "1940": 22413,
        "1941": 11049,
        "1942": 10021,
        "1943": 11078,
        "1944": 9364,
        "1945": 18743,
        "1946": 33696,
        "1947": 43945,
        "1948": 47423,
        "1949": 49252,
        "1950": 49692,
        "1951": 62913,
        "1952": 49363,
        "1953": 52138,
        "1954": 62652,
        "1990": 663,
        "1991": 645,
        "1992": 625,
        "1993": 750,
        "1994": 880,
        "1995": 1119,
        "1996": 1211,
        "1997": 1383,
        "2016": 1500,
        "2017": 1407,
        "2018": 1573,
        "2019": 1152,
        "2020": 1225,
        "2021": 1316,
        "2022": 1372,
        "2023": 1220
      },
      "detail": "Antes de 1990 principalmente caza industrial; cobertura posterior cambia. No incluye toda mortalidad. Años faltantes no interpolados.",
      "overrides": {
        "2024": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1900": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1901": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1902": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1903": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1904": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1905": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1906": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1907": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1908": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1909": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1910": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1911": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1912": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1913": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1914": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1915": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1916": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1917": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1918": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1919": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1920": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1921": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1922": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1923": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1924": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1925": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1926": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1927": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1928": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1929": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1930": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1931": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1932": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1933": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1934": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1935": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1936": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1937": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1938": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1939": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1940": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1941": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1942": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1943": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1944": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1945": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1946": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1947": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1948": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1949": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1950": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1951": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1952": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1953": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1954": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1955": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1956": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1957": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1958": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1959": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1960": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1961": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1962": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1963": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1964": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1965": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1966": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1967": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1968": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1969": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1970": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1971": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1972": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1973": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1974": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1975": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1976": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1977": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1978": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1979": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1980": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1981": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1982": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1983": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1984": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1985": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1986": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1987": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1988": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1989": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1990": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1991": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1992": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1993": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1994": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1995": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1996": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1997": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1998": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "1999": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2000": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2001": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2002": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2003": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2004": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2005": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2006": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2007": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2008": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2009": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2010": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2011": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2012": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2013": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2014": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2015": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2016": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2017": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2018": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2019": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2020": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2021": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2022": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        },
        "2023": {
          "source": "Rocha et al. / IWC · OWID, CC BY",
          "url": "https://ourworldindata.org/grapher/whale-catch.csv?v=1&csvType=full&useColumnShortNames=false"
        }
      }
    },
    "delfin": {
      "label": "Mortalidad incidental anual estimada",
      "unit": "individuos",
      "region": "Pacífico oriental · pesca atunera de cerco",
      "source": "CIAT / AIDCP-54-01 (2026), tabla 3",
      "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf",
      "values": {
        "1979": 21331,
        "1980": 29752,
        "1981": 32997,
        "1982": 28296,
        "1983": 13488,
        "1984": 38584,
        "1985": 58816,
        "1986": 132169,
        "1987": 98882,
        "1988": 81129,
        "1989": 98451,
        "1990": 53874,
        "1991": 27127,
        "1992": 15539,
        "1993": 3601,
        "1994": 4096,
        "1995": 3274,
        "1996": 2547,
        "1997": 3005,
        "1998": 1876,
        "1999": 1348,
        "2000": 1636,
        "2001": 2140,
        "2002": 1499,
        "2003": 1492,
        "2004": 1469,
        "2005": 1151,
        "2006": 886,
        "2007": 838,
        "2008": 1169,
        "2009": 1239,
        "2010": 1170,
        "2011": 986,
        "2012": 870,
        "2013": 801,
        "2014": 975,
        "2015": 765,
        "2016": 702,
        "2017": 688,
        "2018": 819,
        "2019": 778,
        "2020": 689,
        "2021": 729,
        "2022": 965,
        "2023": 828,
        "2024": 859,
        "2025": 942
      },
      "detail": "Solo pesquería monitoreada; estimaciones y cobertura cambian con el tiempo.",
      "overrides": {
        "1979": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1980": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1981": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1982": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1983": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1984": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1985": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1986": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1987": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1988": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1989": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1990": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1991": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1992": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1993": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1994": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1995": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1996": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1997": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1998": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "1999": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2000": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2001": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2002": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2003": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2004": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2005": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2006": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2007": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2008": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2009": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2010": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2011": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2012": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2013": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2014": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2015": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2016": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2017": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2018": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2019": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2020": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2021": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2022": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2023": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2024": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        },
        "2025": {
          "source": "CIAT/AIDCP · tabla 3, mortalidad incidental",
          "url": "https://www.iattc.org/GetAttachment/ea519ad7-bd1e-4e07-a556-88eeeda13012/AIDCP-54-01_Report-on-International-Dolphin-Conservation-Program-EN.pdf"
        }
      }
    },
    "coral": {
      "label": "Arrecifes bajo alerta térmica el 6 de diciembre",
      "unit": "%",
      "region": "Mundial",
      "source": "NOAA Coral Reef Watch · BSE diario ≥ alerta 1",
      "url": "https://www.coralreefwatch.noaa.gov/data_current/5km/v3.1_op/daily/txt/5km-v3.1_stats-alert01_baa5_dailyupdate.txt",
      "values": {
        "1985": 0.0,
        "1986": 0.126,
        "1987": 0.086,
        "1988": 0.0,
        "1989": 0.0,
        "1990": 0.068,
        "1991": 0.004,
        "1992": 0.0,
        "1993": 0.0,
        "1994": 0.044,
        "1995": 0.0,
        "1996": 0.0,
        "1997": 0.026,
        "1998": 0.0,
        "1999": 0.026,
        "2000": 0.0,
        "2001": 0.0,
        "2002": 0.073,
        "2003": 0.009,
        "2004": 0.158,
        "2005": 0.0,
        "2006": 0.022,
        "2007": 0.0,
        "2008": 0.0,
        "2009": 0.053,
        "2010": 1.683,
        "2011": 0.013,
        "2012": 0.092,
        "2013": 0.002,
        "2014": 0.311,
        "2015": 0.15,
        "2016": 1.735,
        "2017": 0.709,
        "2018": 0.401,
        "2019": 0.408,
        "2020": 0.192,
        "2021": 1.815,
        "2022": 3.924,
        "2023": 1.132,
        "2024": 3.687,
        "2025": 0.275,
        "2026": 3.004
      },
      "detail": "42 observaciones del 6 de diciembre de cada año (1985–2026), proporción de píxeles con arrecifes bajo alerta térmica ≥1. No es media anual, mortalidad ni porcentaje de colonias. Actualización diaria del presente por NOAA.",
      "overrides": {}
    },
    "tiburon": {
      "label": "Mortalidad pesquera estimada (mínimo redondeado)",
      "unit": "individuos",
      "region": "Mundial",
      "source": "Worm et al. (2024) · Science",
      "url": "https://doi.org/10.1126/science.adf8984",
      "values": {
        "2012": 76000000,
        "2019": 80000000
      },
      "detail": "Estimaciones publicadas en 2024; no son conteos diarios ni datos de 2026.",
      "overrides": {}
    },
    "anchoveta": {
      "label": "Desembarques anuales de anchoveta",
      "unit": "t",
      "region": "Perú · litoral nacional",
      "source": "FAO / IMARPE · tabla 4",
      "url": "https://www.fao.org/4/X6850B/X6850B10.htm",
      "values": {
        "1951": 12000,
        "1952": 16000,
        "1953": 37000,
        "1954": 43000,
        "1955": 59000,
        "1956": 119000,
        "1957": 326000,
        "1958": 737000,
        "1959": 1909000,
        "1960": 2944000,
        "1961": 4579000,
        "1962": 6275000,
        "1963": 6423000,
        "1964": 8863000,
        "1965": 7233000,
        "1966": 8529000,
        "1967": 9824000,
        "1968": 10262000,
        "1969": 8960000,
        "1970": 12277000,
        "1971": 10282000,
        "1972": 4448000,
        "1973": 1848000,
        "1974": 3583000,
        "1975": 3071000,
        "1976": 3870000,
        "1977": 700000,
        "1978": 1207000,
        "1979": 1294000,
        "1980": 566000,
        "1981": 1167000,
        "1982": 1707000,
        "1990": 2926408,
        "1991": 3080992,
        "1992": 4869966,
        "1993": 7009534,
        "1994": 9800223,
        "1995": 6558108,
        "1996": 7463147,
        "1997": 5927599,
        "1998": 1206322,
        "1999": 6610183,
        "2001": 6358217,
        "2002": 8104729,
        "2003": 5347187,
        "2004": 8808494,
        "2005": 8655461,
        "2006": 5935302,
        "2007": 6159802,
        "2008": 6257981,
        "2009": 5935165,
        "2010": 3450609,
        "2011": 7103061
      },
      "detail": "Desembarques nacionales, no mortalidad global ni abundancia. 1951–1982 en miles de toneladas convertidos a toneladas; 1990–1999 IMARPE (1999 preliminar); 2001–2011 estudio con datos de desembarques. Los registros mundiales y de uso industrial se muestran por separado en el presente.",
      "overrides": {
        "1990": {
          "source": "IMARPE · Memoria 1999, tabla de desembarques",
          "url": "https://repositorio.imarpe.gob.pe/server/api/core/bitstreams/4aacebf2-bce1-44be-ba68-2a180618cf37/content#page=63"
        },
        "1991": {
          "source": "IMARPE · Memoria 1999, tabla de desembarques",
          "url": "https://repositorio.imarpe.gob.pe/server/api/core/bitstreams/4aacebf2-bce1-44be-ba68-2a180618cf37/content#page=63"
        },
        "1992": {
          "source": "IMARPE · Memoria 1999, tabla de desembarques",
          "url": "https://repositorio.imarpe.gob.pe/server/api/core/bitstreams/4aacebf2-bce1-44be-ba68-2a180618cf37/content#page=63"
        },
        "1993": {
          "source": "IMARPE · Memoria 1999, tabla de desembarques",
          "url": "https://repositorio.imarpe.gob.pe/server/api/core/bitstreams/4aacebf2-bce1-44be-ba68-2a180618cf37/content#page=63"
        },
        "1994": {
          "source": "IMARPE · Memoria 1999, tabla de desembarques",
          "url": "https://repositorio.imarpe.gob.pe/server/api/core/bitstreams/4aacebf2-bce1-44be-ba68-2a180618cf37/content#page=63"
        },
        "1995": {
          "source": "IMARPE · Memoria 1999, tabla de desembarques",
          "url": "https://repositorio.imarpe.gob.pe/server/api/core/bitstreams/4aacebf2-bce1-44be-ba68-2a180618cf37/content#page=63"
        },
        "1996": {
          "source": "IMARPE · Memoria 1999, tabla de desembarques",
          "url": "https://repositorio.imarpe.gob.pe/server/api/core/bitstreams/4aacebf2-bce1-44be-ba68-2a180618cf37/content#page=63"
        },
        "1997": {
          "source": "IMARPE · Memoria 1999, tabla de desembarques",
          "url": "https://repositorio.imarpe.gob.pe/server/api/core/bitstreams/4aacebf2-bce1-44be-ba68-2a180618cf37/content#page=63"
        },
        "1998": {
          "source": "IMARPE · Memoria 1999, tabla de desembarques",
          "url": "https://repositorio.imarpe.gob.pe/server/api/core/bitstreams/4aacebf2-bce1-44be-ba68-2a180618cf37/content#page=63"
        },
        "1999": {
          "source": "IMARPE · Memoria 1999, tabla de desembarques",
          "url": "https://repositorio.imarpe.gob.pe/server/api/core/bitstreams/4aacebf2-bce1-44be-ba68-2a180618cf37/content#page=63"
        },
        "2001": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        },
        "2002": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        },
        "2003": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        },
        "2004": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        },
        "2005": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        },
        "2006": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        },
        "2007": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        },
        "2008": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        },
        "2009": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        },
        "2010": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        },
        "2011": {
          "source": "Avadí et al. · desembarques de anchoveta, tabla 1 (2014)",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4086974/"
        }
      }
    },
    "krill": {
      "label": "Captura por temporada",
      "unit": "t",
      "region": "Antártico · subáreas 48.1–48.3",
      "source": "CCAMLR · informe 2025 (2 marzo 2026), tabla 3",
      "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html",
      "values": {
        "2000": 113262,
        "2001": 93050,
        "2002": 105585,
        "2003": 115793,
        "2004": 119979,
        "2005": 127818,
        "2006": 108583,
        "2013": 216050,
        "2021": 371526,
        "2022": 415508,
        "2023": 424203,
        "2024": 498350,
        "2025": 624918,
        "2007": 104728,
        "2008": 149016,
        "2009": 125706,
        "2010": 213656,
        "2011": 181011,
        "2012": 161244,
        "2014": 294145,
        "2015": 225632,
        "2016": 260149,
        "2017": 236938,
        "2018": 312745,
        "2019": 390168,
        "2020": 450781
      },
      "detail": "Temporadas 2000–2025, subáreas 48.1–48.3; captura reportada, no abundancia. Tabla 3 del informe 2024 para 2000–2024; 2025 conservado del informe 2025.",
      "overrides": {
        "2000": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2001": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2002": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2003": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2004": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2005": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2006": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2007": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2008": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2009": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2010": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2011": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2012": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2013": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2014": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2015": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2016": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2017": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2018": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2019": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2020": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2021": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2022": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2023": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2024": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        },
        "2025": {
          "source": "CCAMLR · informe 2025, tabla de captura por temporada",
          "url": "https://fishdocs.ccamlr.org/FishRep_48_KRI_2025.html"
        }
      }
    },
    "tortuga": {
      "label": "Nidos registrados en playas índice",
      "unit": "nidos",
      "region": "Florida · 27 playas índice",
      "source": "FWC · Index Nesting Beach Survey 1989–2025",
      "url": "https://myfwc.com/research/wildlife/sea-turtles/nesting/beach-survey-totals/",
      "values": {
        "2007": 28876,
        "2023": 71009
      },
      "detail": "Indicador reproductivo, no mortalidad. FWC informa más de 50.000 nidos en 2025; valor mínimo redondeado. No extrapolar al mundo.",
      "overrides": {}
    }
  },
  "industrial_anchoveta": {
    "region": "Perú",
    "unit": "t",
    "metric": "Consumo industrial, serie independiente",
    "values": {
      "2005": 8628396,
      "2006": 5891838,
      "2007": 6084713,
      "2008": 6159387,
      "2009": 5828636,
      "2010": 3330413,
      "2011": 7000093,
      "2012": 3693871,
      "2013": 4754118,
      "2014": 2255453,
      "2015": 3616482,
      "2016": 2732734,
      "2017": 3165490,
      "2018": 6072888,
      "2019": 3381437,
      "2020": 4320756,
      "2021": 5170189,
      "2022": 4040661,
      "2023": 1980820,
      "2024": 4627198,
      "2025": 4613702
    },
    "url": "https://estadisticas.bcrp.gob.pe/estadisticas/series/api/PM05116AA/json/2005/2026"
  }
};
