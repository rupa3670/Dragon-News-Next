import Image from "next/image";

export default function Home() {
  return (
   <div className="grid grid-cols-12 gap-3 container mx-auto my-15">

    <div className="font-bold text-3xl bg-green-100 col-span-3">All categories</div>
     <div className="font-bold text-3xl bg-blue-100 col-span-6"> All News</div>
      <div className="font-bold text-3xl bg-purple-100 col-span-3">Social Icons</div>


   </div>
  );
}
