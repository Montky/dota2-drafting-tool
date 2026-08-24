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
