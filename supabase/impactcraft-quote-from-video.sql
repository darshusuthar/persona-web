-- ImpactCraft case study: set Girish's quote (the quote block above Takeaways) to what he says in his
-- testimonial video (at 2:17), since that video now plays on the same page.
-- Optional. Run once in Supabase → SQL Editor. It returns the new quote so you can check it.

update public.case_studies
set blocks = (
      select jsonb_agg(
               case when b->>'id' = 'e81b76c0-6ab3-4ae6-8021-419496977664'
                    then jsonb_set(b, '{text}', to_jsonb($q$“The product has come out really well, and we’re getting lots of appreciation when we go and demo this product to customers.”$q$::text))
                    else b end
               order by i)
      from jsonb_array_elements(blocks) with ordinality as t(b, i)
    ),
    updated_at = now()
where slug = 'impactcraft'
returning slug, jsonb_path_query_first(blocks, '$[*] ? (@.id == "e81b76c0-6ab3-4ae6-8021-419496977664").text') as new_quote;
