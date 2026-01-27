import Image from "next/image";
import Navbar from "../components/layouts/Navbar";
import Welcome from "../components/welcome/welcome";


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans ">
      <Navbar />
      <Welcome />
    </div>
  );
}
