-- ImpactCraft case study: list Claude next to Figma under Tools.
update case_studies
set tools = 'Figma, Claude'
where slug = 'impactcraft';
