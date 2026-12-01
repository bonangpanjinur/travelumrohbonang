WITH target AS (
  SELECT id
  FROM public.site_settings
  WHERE category = 'appearance' AND key = 'about'
  ORDER BY created_at ASC NULLS LAST, id ASC
  LIMIT 1
), updated AS (
  UPDATE public.site_settings AS settings
  SET value = jsonb_build_object(
    'title', 'Legalitas',
    'title_highlight', 'PT. VINS TOUR TRAVEL',
    'image_url', '',
    'description', $$LEGALITAS PT. VINS TOUR TRAVEL

1. Akte Pendirian PT VINS TOUR TRAVEL
No. 36, tanggal 07 Maret 2026
Notaris: H. Rudi Taufan, SH., M.Kn.
Pengesahan Menteri Hukum & HAM: No. AHU-0019832.AH.01.01.Tahun 2026, tanggal 07 Maret 2026
Direktur: Ibu Tenny Avien Siena

3. NPWP PT VINS TOUR TRAVEL
No. 1000 0000 0868 1794, tanggal 08 Maret 2026
KPP Pratama Serang Timur

4. Nomor Induk Berusaha (NIB)
0903260078051, tanggal 09 Maret 2026

5. Penyelenggara Perjalanan Ibadah Umroh (PPIU)
By support PT Mulia Pacific
No. PPIU: 136 Tahun 2018
No. PIHK: 138 Tahun 2019

6. Layanan Makkah, Madinah, dan Jeddah
PT. Sunnah Haramain Services$$,
    'features', jsonb_build_array(
      jsonb_build_object('icon', 'file-text', 'title', 'Akte Pendirian No. 36 tanggal 07 Maret 2026'),
      jsonb_build_object('icon', 'shield-check', 'title', 'Pengesahan AHU Kementerian Hukum & HAM'),
      jsonb_build_object('icon', 'receipt', 'title', 'NPWP dan KPP Pratama Serang Timur'),
      jsonb_build_object('icon', 'building-2', 'title', 'NIB 0903260078051'),
      jsonb_build_object('icon', 'badge-check', 'title', 'PPIU No. 136 Tahun 2018 dan PIHK No. 138 Tahun 2019'),
      jsonb_build_object('icon', 'map-pin', 'title', 'Layanan Makkah, Madinah, dan Jeddah oleh PT. Sunnah Haramain Services')
    )
  )
  FROM target
  WHERE settings.id = target.id
  RETURNING settings.id
)
INSERT INTO public.site_settings (id, category, key, value, created_at)
SELECT
  gen_random_uuid()::text,
  'appearance',
  'about',
  jsonb_build_object(
    'title', 'Legalitas',
    'title_highlight', 'PT. VINS TOUR TRAVEL',
    'image_url', '',
    'description', $$LEGALITAS PT. VINS TOUR TRAVEL

1. Akte Pendirian PT VINS TOUR TRAVEL
No. 36, tanggal 07 Maret 2026
Notaris: H. Rudi Taufan, SH., M.Kn.
Pengesahan Menteri Hukum & HAM: No. AHU-0019832.AH.01.01.Tahun 2026, tanggal 07 Maret 2026
Direktur: Ibu Tenny Avien Siena

3. NPWP PT VINS TOUR TRAVEL
No. 1000 0000 0868 1794, tanggal 08 Maret 2026
KPP Pratama Serang Timur

4. Nomor Induk Berusaha (NIB)
0903260078051, tanggal 09 Maret 2026

5. Penyelenggara Perjalanan Ibadah Umroh (PPIU)
By support PT Mulia Pacific
No. PPIU: 136 Tahun 2018
No. PIHK: 138 Tahun 2019

6. Layanan Makkah, Madinah, dan Jeddah
PT. Sunnah Haramain Services$$,
    'features', jsonb_build_array(
      jsonb_build_object('icon', 'file-text', 'title', 'Akte Pendirian No. 36 tanggal 07 Maret 2026'),
      jsonb_build_object('icon', 'shield-check', 'title', 'Pengesahan AHU Kementerian Hukum & HAM'),
      jsonb_build_object('icon', 'receipt', 'title', 'NPWP dan KPP Pratama Serang Timur'),
      jsonb_build_object('icon', 'building-2', 'title', 'NIB 0903260078051'),
      jsonb_build_object('icon', 'badge-check', 'title', 'PPIU No. 136 Tahun 2018 dan PIHK No. 138 Tahun 2019'),
      jsonb_build_object('icon', 'map-pin', 'title', 'Layanan Makkah, Madinah, dan Jeddah oleh PT. Sunnah Haramain Services')
    )
  ),
  now()
WHERE NOT EXISTS (SELECT 1 FROM updated);
