import Card from "@/components/ui/card";

export default function Home() {
  return (
    <main>
      <div className="container mx-auto mt-[67px]">
        <h1 className=" font-secondary text-3xl pb-[17px]">Полезные статьи о <br /> хранении вина</h1>
        <div className="grid grid-cols-3 gap-10">
          <Card/>
          <Card/>
          <Card/>
          <Card/>
          <Card/>
          <Card/>
          <Card/>
          <Card/>
          <Card/>
        </div>
      </div>
    </main>
  );
}
