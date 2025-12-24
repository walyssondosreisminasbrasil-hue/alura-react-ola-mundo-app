import { Link, NavLink, useLocation } from 'react-router-dom'
import styles from './MenuLink.module.css'

export default function MeuLink({ children, to}){
    // const localizacao = useLocation();

    return (
    //     <Link className={`
    //             ${styles.link}
    //             ${localizacao.pathname === to ? styles.linkDestacado: ''}
    //         `}to={to}>
    //             {children}
    //    </Link>
       <NavLink 
        to={to} 
        className={({ isActive }) => 
            isActive ? styles.linkDestacado : ''
        }
        >
            {children}
       </NavLink>
    )
}