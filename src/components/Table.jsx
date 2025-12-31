import style from './Table.module.css'

function Table(){
    return(
        <div className={style.td}>
            <h2 className={style.th}>plan comparison</h2>
            
        <table className={style.tt} border={1}>
            <tr>
                 <th>Features</th>
                 <th>Basic</th>
                 <th>Standard</th>
                 <th>Premium</th>
            </tr>
            <tr>
                <td>Users</td>
                <td>1</td>
                <td>5</td>
                <td>unlimitted</td>
            </tr>
             <tr>
                <td>Projects</td>
                <td>5</td>
                <td>20</td>
                <td>unlimitted</td>
            </tr>
             <tr>
                <td>Support</td>
                <td>Email</td>
                <td>Priority</td>
                <td>24/7</td>
            </tr>
            
        </table>
        </div>
    );
}
export default Table