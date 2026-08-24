export interface Hero {
  id: number;
  name: string;
  localized_name: string;
  primary_attr: string;
  attack_type: string;
  roles: string[];
}

export async function getHeroes(): Promise<Hero[]> {
  const response = await fetch('https://api.opendota.com/api/heroes');
  if (!response.ok) {
    throw new Error(`Error fetching heroes: ${response.statusText}`);
  }
  const heroes: Hero[] = await response.json();
  return heroes;
}

export async function getHeroById(id: number): Promise<Hero | undefined> {
  const heroes = await getHeroes();
  return heroes.find((hero) => hero.id === id);
}

export async function filterHeroes(attr?: string, role?: string): Promise<Hero[]> {
  let heroes = await getHeroes();

  if (attr) {
    heroes = heroes.filter((hero) => hero.primary_attr.toLowerCase() === attr.toLowerCase());
  }

  if (role) {
    heroes = heroes.filter((hero) => 
      hero.roles.some((r) => r.toLowerCase() === role.toLowerCase())
    );
  }

  return heroes;
}
