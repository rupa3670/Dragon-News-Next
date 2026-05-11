import LeftSideBar from "@/components/homepage/news/LeftSideBar";
import Image from "next/image";

async function getCategories  (){
  const res= await fetch(" https://openapi.programming-hero.com/api/news/categories");
  const data = await res.json();
  return data.data;

}

export default async function Home() {
  const categories= await getCategories();
  console.log(categories.news_category,"categories")
  return (
   <div className="grid grid-cols-12 gap-3 container mx-auto my-15">

    <div className="  col-span-3">
      <LeftSideBar categories={categories} activeId={""}/>
    </div>
     <div className="font-bold text-3xl bg-blue-100 col-span-6"> All News</div>
      <div className="font-bold text-3xl bg-purple-100 col-span-3">Social Icons</div>


   </div>
  );
}
