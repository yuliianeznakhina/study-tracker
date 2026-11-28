import Image from 'next/image';
import Link from 'next/link';
export default function Header() {
    return (
        <header className='bg-white border-b-4 border-gold'>
            <nav className="p-2 flex justify-around items-center font-link text-xl">
                <a><Image src="/crown.svg" width={50} height={50} alt='crown' /></a>
                <Link href={''} className="hover:text-dark-gold">tasks</Link>
                <Link href={''} className="hover:text-dark-gold">today</Link>
                <Link href={''} className="hover:text-dark-gold">calendar</Link>
                <Link href={''} className="hover:text-dark-gold">timer</Link>
                <Link href={''} className="hover:text-dark-gold">habit tracker</Link>
                <Link href={''} className="hover:text-dark-gold">account</Link>
                <a><Image src="/crown.svg" width={50} height={50} alt='crown' /></a>
            </nav>
        </header>
    );
}