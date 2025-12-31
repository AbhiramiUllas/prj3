import style from './Header.module.css'

function Header(){
    return(
        <>
        <header className={style.hd}>
                    <h3>MyApp</h3>
                    
                    <nav className={style.hd1}>Home  Pricing  Contact</nav>

                    
        </header>
        </>
    );
}
export default Header