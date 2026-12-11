/*
 * REISECHRONIK – zentrale Kapitelverwaltung.
 * Fotos liegen im GLEICHEN Ordner wie die MP3s:
 *   0-cover.jpg                 → Vorschaubild der gesamten Reise
 *   1-ankunft.mp3 + 1-ankunft.jpg → gemeinsames Kapitelmotiv
 * Bilder werden über den Dateistamm automatisch zugeordnet.
 * Unterstützt werden JPG, JPEG, PNG und WEBP; bevorzugt JPG.
 * audio: null  → noch nicht veröffentlicht
 * audio: true  → fertige MP3 liegt unter audioFolder/file.mp3
 * markers     → exakte Zeiten (Sekunden) aus der fertigen MP3
 * Alle Titel sind vorläufige ARBEITSTITEL.
 */
window.REISECHRONIK_DATA = {
  version: 2,
  trips: [
    {
      id: 'tansania-2026',
      title: 'Tansania & Sansibar',
      year: '2026',
      region: 'Ostafrika · 2026',
      period: '16. September – 2. Oktober 2026',
      subtitle: 'Safari, unvergessliche Begegnungen und Inselgeschichten',
      audioFolder: 'audio/tansania-2026',
      coverBase: '00-Cover',
      fallbackCover: 'assets/tansania.svg',
      chapters: [
        { id: 'tz-01', file: '01-Banana Farm Tag 1-2', title: 'Banana Farm – Tag 1–2', subtitle: 'Ankunft in Tansania und die ersten Tage in Arusha', audio: true, markers: [] },
        { id: 'tz-02', file: '02-Tarangire_Tag_3', title: 'Tarangire – Tag 3', subtitle: 'Safari im Tarangire-Nationalpark', audio: true, markers: [] },
        { id: 'tz-03', file: '03-Serengeti_Tag_4', title: 'Serengeti – Tag 4', subtitle: 'Unser erster Tag in der Serengeti', audio: true, markers: [] },
        { id: 'tz-04', file: '04-Serengeti_Tag_5', title: 'Serengeti – Tag 5', subtitle: 'Gepardenfamilie und Safari-Abenteuer', audio: true, markers: [] },
        { id: 'tz-05', file: '05-Serengeti_Tag_6', title: 'Serengeti – Tag 6', subtitle: 'Unterwegs durch die weiten Landschaften der Serengeti', audio: true, markers: [] },
        { id: 'tz-06', file: '06-Ngorogoro_Tag_7', title: 'Ngorongoro – Tag 7', subtitle: 'Gnuherden und die Weite der Savanne', audio: true, markers: [] },
        { id: 'tz-07', file: '07-Foresight_Tag_8', title: 'Foresight Eco-Lodge – Tag 8', subtitle: 'Ein ruhiger Morgen mitten im Grünen', audio: true, markers: [] },
        { id: 'tz-08', file: '08-Hadzabe_Tag_9', title: 'Hadzabe – Tag 9', subtitle: 'Begegnungen mit den Hadzabe', audio: true, markers: [] },
        { id: 'tz-09', file: '09-School_Tag_10', title: 'Schulbesuch – Tag 10', subtitle: 'Einblicke in den Schulalltag', audio: true, markers: [] },
        { id: 'tz-10', file: '10-Maasai_Tag_11', title: 'Maasai – Tag 11', subtitle: 'Milch, Viehhaltung und Alltag', audio: true, markers: [] },
        { id: 'tz-11', file: '11-Maasai_Tag_12', title: 'Maasai – Tag 12', subtitle: 'Weitere Begegnungen bei den Maasai', audio: true, markers: [] },
        { id: 'tz-12', file: '12-Sansibar_Tag_13', title: 'Sansibar – Tag 13', subtitle: 'Zwischen Palmen und Meer', audio: true, markers: [] },
        { id: 'tz-13', file: '13-Tauchen_Tag_14', title: 'Tauchen & Nussschale – Tag 14', subtitle: 'Unter Wasser und rund um die Nussschale', audio: null, markers: [] },
        { id: 'tz-14', file: '14-Delfine_Tag_15', title: 'Delfine, Sandbank & Barbecue – Tag 15', subtitle: 'Ein Tag auf dem Meer und an der Sandbank', audio: null, markers: [] },
        { id: 'tz-15', file: '15-Gewuerze_Affen_Stone_Town_Tag_16', title: 'Gewürze, Affen & Stone Town – Tag 16', subtitle: 'Gewürze, Begegnungen und Stone Town', audio: null, markers: [] },
        { id: 'tz-16', file: '16-Stone_Town_Elefant_Tag_17', title: 'Stone Town & Elefant – Tag 17', subtitle: 'Ein weiterer Tag in Stone Town', audio: null, markers: [] },
        { id: 'tz-17', file: '17-Tanzania_Epilog', title: 'Epilog – Afrika', subtitle: 'Rückblick auf die Reise', audio: null, markers: [] }
      ]
    },
    {
      id: 'japan-korea-2025',
      title: 'Japan & Korea',
      year: '2025',
      region: 'Ostasien · 2025',
      period: 'August – Oktober 2025',
      subtitle: 'Tempel, Großstadtlichter und überraschende Begegnungen',
      audioFolder: 'audio/japan-korea-2025',
      coverBase: '0-cover',
      fallbackCover: 'assets/japan.svg',
      chapters: []
    }
  ]
};
