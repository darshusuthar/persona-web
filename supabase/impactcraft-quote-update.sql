-- ImpactCraft case study: tweak Girish's quote (the quote block under Validation), so it says the demos
-- were already happening and the new version raised confidence and conversions. Same text as the home
-- page testimonial card and the case study trailer. Run once in Supabase → SQL Editor.

update public.case_studies
set blocks = (
      select jsonb_agg(
               case when b->>'id' = 'e81b76c0-6ab3-4ae6-8021-419496977664'
                    then jsonb_set(b, '{text}', to_jsonb($q$“We were already demoing the product, but this new version changed how those demos land. Customers get it faster, and our confidence and conversions are both higher.”$q$::text))
                    else b end
               order by i)
      from jsonb_array_elements(blocks) with ordinality as t(b, i)
    ),
    updated_at = now()
where slug = 'impactcraft';
