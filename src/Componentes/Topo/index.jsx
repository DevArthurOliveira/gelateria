import Link from "next/link";
import Image from "next/image";
import estilos from './Topo.module.css'
import Logo from '../../../public/logo.png'

export default function Topo(){
    return (
        <header className = {estilos.topo}>
            <div>
                <Image className={estilos.logoImg} alt="logo" src={Logo}/>
                <nav>
                    <Link className={estilos.link} href = '/'>Home</Link>
                    <Link className={estilos.link} href = '/Sabores'>Sabores</Link>
                    <Link className={estilos.link} href = '/Sobre'>Sobre</Link>
                </nav>
            </div>
        </header>
    )
}