-- Order tracking without exposing customer data. Safe to re-run.
-- Before: "anon_order_tracking" let anyone read every order (name, phone, address).
-- After:  visitors call track_orders(), which returns status and items only.

create or replace function public.contact_key(c text)
returns text language sql immutable set search_path = '' as $$
  -- Phone: digits without the 0 / 855 prefix. Otherwise: Telegram name without @.
  select case
    when length(regexp_replace(c, '\D', '', 'g')) >= 8 and c !~ '[A-Za-z@]'
      then regexp_replace(regexp_replace(c, '\D', '', 'g'), '^(00855|855|0)0?', '')
    else lower(regexp_replace(c, '[@[:space:]]', '', 'g'))
  end
$$;

create or replace function public.track_orders(p_ids uuid[] default null, p_contact text default null)
returns table (id uuid, created_at timestamptz, status text, items jsonb, subtotal integer, shipping_fee integer)
language sql stable security definer set search_path = '' as $$
  select o.id, o.created_at, o.status, o.items, o.subtotal, o.shipping_fee
  from public.orders o
  where o.id = any(p_ids)
     or (length(public.contact_key(p_contact)) >= 5
         and public.contact_key(o.contact) = public.contact_key(p_contact))
  order by o.created_at desc
  limit 10
$$;

revoke all on function public.track_orders(uuid[], text) from public;
grant execute on function public.track_orders(uuid[], text) to anon, authenticated;

drop policy if exists "anon_order_tracking" on public.orders;
drop policy if exists "anon_payment_read" on public.payments;
