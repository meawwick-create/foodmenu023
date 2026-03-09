import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between text-sm border border-green-200 p-4 bg-white z-50">
      
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/menu">Meat Menu</Link>
      </div>

      <div className="flex gap-4">
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
      </div>

    </nav>
  );
};

export default Navbar;