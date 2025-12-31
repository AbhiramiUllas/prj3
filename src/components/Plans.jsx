

import styles from "./Plans.module.css";
function Plans()
{
  return (
    <section  className={styles.pb}> 
      <h2 className={styles.ph}>Pricing Plans</h2>

      <div className={styles.pd} >
        <div className={styles.pdd} >
          <h2>Basic</h2>
          <h3>₹499 / month</h3>
          <ul className={styles.pul}>
            <li>1 User</li>
            <li>5 Projects</li>
            <li>Email Support</li>
          </ul>
          <button className={styles.pbt}>Choose Plan</button>
        </div>

        
        <div className={styles.pdd}>
          <h2>Standard</h2>
          <h3 >₹999 / month</h3>
          <ul className={styles.pul}>
            <li> 5 Users</li>
            <li>20 Projects</li>
            <li>Priority Support</li>
          </ul>
          <button className={styles.pbt}>Choose Plan</button>
        </div>

       
        <div className={styles.pdd}>
          <h2>Premium</h2>
          <h3 >₹1499 / month</h3>
          <ul className={styles.pul}>
            <li> Unlimited Users</li>
            <li> Unlimited Projects</li>
            <li> 24/7 Support</li>
          </ul>
          <button className={styles.pbt
          }>Choose Plan</button>
        </div>
      </div>
    </section>
  );
}

export default Plans