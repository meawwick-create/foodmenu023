import MenuCard from "./menufood";

interface MenuItem {
  id: number;
  name: string;
  title: string;
  price: number;
  image: string;
}

const MenuPage = async () => {
  const res = await fetch(
    "https://free-food-menus-api-two.vercel.app/steaks"
  );

  const data: MenuItem[] = await res.json();

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {data.map((item: MenuItem) => (
        <MenuCard key={item.id} menu1={item} />
      ))}
    </div>
  );
};

export default MenuPage;