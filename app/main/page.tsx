import Image from "next/image";

export default function Home() {
    return (
        <div className="flex flex-col items-center text-5xl p-10">
            <h1 className="text-6xl mb-5">Ссылки на все страницы</h1>
            <a className="hover:underline text-green-400 mb-5" href="/contacts">Ссылка на contacts</a>
            <a className="hover:underline text-red-400 mb-5" href="/catalog/laptop">Ссылка на laptop</a>
            <a className="hover:underline text-blue-400" href="/catalog/phone">Ссылка на phone</a>
        </div>

);
}