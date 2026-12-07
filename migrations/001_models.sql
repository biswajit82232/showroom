create table if not exists models (
  id text primary key,
  name text not null,
  brand text not null,
  price_inr integer not null,
  motor text not null,
  range_km integer not null,
  color text not null,
  description text not null,
  image_url text not null,
  created_at timestamptz not null default now()
);

insert into models (id, name, brand, price_inr, motor, range_km, color, description, image_url)
values
  (
    'optima-cx',
    'Optima CX',
    'Hero Electric',
    79990,
    '250 W BLDC',
    55,
    'Pearl white',
    'A light city scooty for short daily runs.',
    '/scooters/optima.svg'
  ),
  (
    'praise-pro',
    'Praise Pro',
    'Okinawa',
    86490,
    '250 W BLDC',
    81,
    'Matte black',
    'A step-through scooty with a longer range.',
    '/scooters/praise.svg'
  ),
  (
    'magnus-ex',
    'Magnus EX',
    'Ampere',
    73990,
    '250 W BLDC',
    70,
    'Red',
    'A simple low-speed scooty for town errands.',
    '/scooters/magnus.svg'
  ),
  (
    'zing',
    'Zing',
    'Kinetic Green',
    70990,
    '250 W BLDC',
    65,
    'Blue',
    'A compact scooty that is easy to park.',
    '/scooters/zing.svg'
  ),
  (
    'faast-f2b',
    'Faast F2B',
    'Okaya',
    82990,
    '250 W BLDC',
    75,
    'Grey',
    'A low-speed scooty with a flat floorboard.',
    '/scooters/faast.svg'
  )
on conflict (id) do nothing;
