WITH target AS (
  SELECT id
  FROM public.site_settings
  WHERE category = 'appearance' AND key = 'about'
  ORDER BY created_at ASC NULLS LAST, id ASC
  LIMIT 1
), updated AS (
  UPDATE public.site_settings AS settings
  SET value = jsonb_set(
    COALESCE(settings.value, '{}'::jsonb),
    '{partners}',
    '[
      {
        "initials": "MP",
        "name": "PT Mulia Pacific",
        "role": "Support PPIU dan PIHK"
      },
      {
        "initials": "SH",
        "name": "PT. Sunnah Haramain Services",
        "role": "Layanan Makkah, Madinah, dan Jeddah"
      }
    ]'::jsonb,
    true
  )
  FROM target
  WHERE settings.id = target.id
  RETURNING settings.id AS updated_id
)
SELECT updated_id
FROM updated
LIMIT 1;
