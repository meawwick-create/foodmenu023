import Image from "next/image";

interface MenuItem {
  id: number;
  name: string;
  title: string;
  price: number;
  img: string;
}

interface MenuCardProps {
  menu1: MenuItem;
}

const MenuCard = ({ menu1 }: MenuCardProps) => {
  return (
    <div className="border p-2 rounded-lg flex flex-col items-center">
      <Image
        src={menu1.img}
        alt={menu1.name}
        width={300}
        height={400}
      />

      <h2 className="text-center">{menu1.name}</h2>

      <div className="flex gap-4 items-center">
        <h2>${menu1.price.toFixed(2)}</h2>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-2xl">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default MenuCard;