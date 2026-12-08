# Silencio bajo el agua · V6 — Un siglo de ausencias
Luis García Tuberquia & Sofía

## Ver la obra
Abra `index.html` en Chrome. Sin instalación. Nueve capas, escena generativa, desapariciones, línea de tiempo 1926–presente, cambios de dirección de los datos, memoria y créditos. Pulse Un siglo para reproducir los años; seleccione una especie para su gráfica. Las líneas se interrumpen donde no se incorporó un registro; no se supone valor cero. La animación es simbólica, no conteo literal de muertes. La gráfica de tortuga representa nidos, no pérdidas. Captura tampoco es abundancia poblacional.

## Datos incorporados
Los valores y sus fuentes están en data/latest.json y dentro de la obra. Se incorporaron 100 observaciones adicionales respecto al borrador V6: 36 de corales, 13 de kril y 53 registros históricos de anchoveta en Perú (sustituyen dos puntos globales de la gráfica anterior, que se mantienen separados en presente). Corales: 42 observaciones anuales del 6 de diciembre de 1985–2026, no medias anuales ni mortalidad. Kril: 26 temporadas consecutivas 2000–2025 (CCAMLR, tabla 3; subáreas 48.1–48.3). Anchoveta: 1951–1982, 1990–1999, 2001–2011; desembarques nacionales. Indicador reciente aparte: consumo industrial de anchoveta en Perú, 2025, BCRP actualizado el 20-11-2026. El registro FAO global 2024 se conserva aparte. No se combinan estos ámbitos en una curva. Los otros grupos conservan los datos previos. Tortugas y tiburones necesitan ampliar las series; no se han inventado observaciones. La cobertura de atunes y delfines es regional; no extrapolar al mundo.

## Fotografías
El banco documental contiene fichas con atribución, licencia y procedencia. En la escena aparecen como recuerdos traslúcidos cuando se cargan; no se afirma que correspondan al año mostrado. Las imágenes remotas no se pudieron descargar en el entorno de desarrollo, por lo que la disponibilidad y la representación deben verificarse al publicar. Se incluye un intento de descarga al ejecutar el servidor.

## Publicación y autonomía
1. Cree un repositorio público de GitHub y suba todos los archivos, incluida `.github/workflows/memoria.yml`.
2. Settings > Pages > Source: GitHub Actions. Habilite Actions y permisos de escritura para el workflow si fuera necesario.
3. Actions > Memoria diaria del océano > Run workflow. Verifique ambos jobs. El enlace público aparece en Pages.
4. El cron solicita fuentes diariamente (03:35 UTC). Conserva los últimos datos validados si hay errores, guarda una instantánea diaria versionada y publica el sitio. No requiere visitantes. GitHub puede desactivar workflows programados en repositorios públicos inactivos; se requiere supervisión. No se garantiza permanencia perpetua.

El motor incluye consultas para corales, atún, ballenas, delfines, calamar, kril y anchoveta. Los conectores de kril y anchoveta son nuevos, no se han podido probar contra la red real por DNS bloqueado. La base industrial de anchoveta se guarda separada, no altera la curva histórica nacional. Tiburones y tortugas aún requieren fuentes automatizables. Para ejecución local del servidor: instalar requirements.txt y ejecutar `python scripts/update.py`; sin acceso de red no se actualiza ninguna fuente. El sitio no ha sido publicado ni se ha activado su cron. Las memorias locales del navegador no sustituyen el archivo persistente del servidor.

Código MIT; propuesta de obra artística CC BY 4.0; fotografías y datos sujetos a licencias originales.

## V7 — Inmersión continua
- Arranca automáticamente en 1926; 1,15 segundos por año; termina en modo presente, sin reiniciar. Respeta la preferencia de movimiento reducido.
- El archivo documental empieza al cargar la primera foto disponible, sin esperar un ciclo; fotos externas y copia en data/fotos al ejecutar el actualizador. La descarga no fue posible en el entorno de creación; no se incluyen bytes de las fotografías.
- Las ilustraciones texturizadas integradas provienen de la propuesta artística previa, no son fotografías reales.
- Los años sin dato no generan cifras ni eventos de pérdida; el texto de ausencia se reserva para el panel científico. La curva no interpola vacíos.
- Publicación pendiente: la automatización de GitHub Actions heredada no está activada ni verificada en red.


## V8 — archivo visual
La edición privada HTML se entrega por separado e integra 15 imágenes aportadas. No subir esa edición al repositorio público hasta verificar permisos, procedencia y autenticidad. Este proyecto contiene solamente el manifiesto documental anterior. Se mejoró el encuadre y la transición del archivo visual; el motor estadístico es el de V7 y aún requiere activación en servidor.

## V8.2 — Transición documental
- Fotografías de seis segundos entre cambios, con un segundo de fundido cruzado (hasta siete segundos visibles por imagen). Máscara gradual de transparencia en los cuatro bordes, sin alterar los archivos originales.
- La edición privada HTML con las 15 imágenes aportadas se distribuye por separado y NO se debe subir a GitHub. Este ZIP contiene únicamente el manifiesto documental anterior; comprobar las licencias y la carga de cada imagen antes de publicar.
- Se conservan la escena, datos, curvas superpuestas y motor de actualización de la edición anterior.
- Permanencia: GitHub Pages + Actions, con instantáneas diarias; planificar respaldo periódico en Zenodo (código y datos que permitan redistribución). No se garantiza ejecución perpetua: los servicios, conectores y permisos requieren supervisión. Los conectores de tortugas y tiburones siguen pendientes.


## V8.4
Controles temporales en su propia fila, gráfica con leyenda HTML independiente y diseño adaptable. La escala de curvas superpuestas es relativa al máximo histórico de cada serie.
