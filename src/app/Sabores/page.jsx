import Image from 'next/image'
import estilos from './Sabores.module.css'
import oreo from '../../../public/sabor-oreo.png'
import pistache from '../../../public/sabor-pistache.png'
import cookies from '../../../public/sabor-cookies-avela.png'
import kiwi from '../../../public/sorbet-kiwi.png'
import morango from '../../../public/sorbet-morango.png'
import limao from '../../../public/sorbet-limao.png'


export default function Sabores(){
    return (
        <section>
            <div className = {estilos.divImgFundo}>
                <h1>NOSSOS SABORES</h1>
            </div>

            <div className = {estilos.containerSabores}>
                <h2>Sabores de sorvete</h2>

                <div className = {estilos.containerCards}>

                    <div className={estilos.cards}>
                        <Image className= {estilos.imgCard} src = {oreo} alt='Sabor Oreo'/>
                        <h3>Sorvete de Oreo</h3>                        
                        <p>Delicio sorvete sabor Oreo. Uma explosão de sabor.</p>
                    </div> 

                    <div className={estilos.cards}>
                        <Image className= {estilos.imgCard} src={pistache} alt='Sabor Pistache'/>
                        <h3>Sorvete Pistache</h3>                        
                        <p>Cremoso sorvete sabor Pistache com pedacinhos de semente.</p>
                    </div>

                    <div className={estilos.cards}>
                        <Image className={estilos.imgCard} src={cookies} alt='Sabor Cookies & Avelã'/>
                        <h3>Sorvete Cookies & Avelã</h3>                        
                        <p>O nosso melhor sorvete. Você vai adorar o sabor.</p>
                    </div>

                    <div className={estilos.cards}>
                        <Image className={estilos.imgCard} src={kiwi} alt='Sabor Kiwi'/>
                        <h3>Sorvete de Kiwi</h3>                        
                        <p>Delicioso e refrescante sorvete sabor kiwi. Rico em vitamina C.</p>
                    </div>
                    
                    <div className={estilos.cards}>
                        <Image className={estilos.imgCard} src = {morango} alt='Sabor Morango'/>
                        <h3>Sorvete de Morango</h3>                        
                        <p>Sorvete de morango gourmet. Tradicional e saboroso.</p>
                    </div>

                    <div className={estilos.cards}>
                        <Image className={estilos.imgCard} src={limao} alt='Sabor Limão'/>
                        <h3>Sorvete de Limão Siciliano</h3>                        
                        <p>O incrivel sorvete gourmet de limão siciliano vai te encantar.</p>
                    </div>

                </div>
            </div>
        </section>
    )
}