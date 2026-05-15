import Link from "next/link";

export default function Header() {
    return(
        <div className="container mx-auto font-medium bg-white flex justify-center gap-15 p-5">
          <Link href="#">О компании</Link>
          <Link href="#">Галерея</Link>
          <Link href="#">Услуги</Link>
          <Link href="#">Наши проекты</Link>
          <Link href="#">Для дизайнеров</Link>
          <Link href="#">Контакты</Link>
        </div>
    )
}