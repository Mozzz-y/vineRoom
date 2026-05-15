import Image from "next/image";
import MyImage from "@/public/Image.svg";

export default function Card() {
    return(
        <div className="bg-white">
            <Image src={MyImage} alt="!" width={485.33} height={210}/>
            <div className="flex flex-col gap-3 px-5 py-[15px]">
              <p>Какими должны быть условия <br />винной комнаты?</p>
              <p className="text-[#8E8C8C]">20.03.2026</p>
            </div>
        </div>
    )
}