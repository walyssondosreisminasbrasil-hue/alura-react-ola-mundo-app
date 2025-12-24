
import { Link, useLocation } from 'react-router-dom'
import styles from './Menu.module.css'
import MeuLink from '../MeuLink';

export default function Menu(){
    const localizacao = useLocation();

    return (
    <header>
        <nav className={styles.navegacao}>
            <MeuLink to='/'>
                Início
            </MeuLink>
            <MeuLink to='/sobremim'>
                Sobre Mim
            </MeuLink>
        </nav>
    </header>
    )
}