import Image from "next/image";
import estilos from './Rodape.module.css'
import Logo from '../../../public/logo.png'

export default function Rodape(){
    return(
        <footer className = {estilos.rodape}>
            <div className= {estilos.containerTexto}>
                <Image className = {estilos.logoImg} alt="logo" src={Logo}/>

                <div>
                    <h3>ENDEREÇO</h3>
                    <p> Av. Bernardino de Campos, 98</p>
                    <p>São Paulo, SP 12345-678</p>
                </div>

                <div>
                    <h3>CONTATO</h3>
                    <p>info@meusite.com</p>
                    <p>Tel:(11) 34567890</p>
                </div>

                <div>
                    <h3>HORÁRIOS</h3>
                    <p>ABERTO TODOS OS DIAS</p>
                    <p>10:00 - 22:00</p>
                </div>
            </div>

            <div className = {estilos.dev}>
                    <p>Gelateria. Desenvolvido por Arthur Oliveira.</p>
            </div>
        </footer>
    )
}