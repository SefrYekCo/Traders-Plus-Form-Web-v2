
import styles from "./result.module.css";

const Result = () => {

    return ( 
        <div className={styles.container}>
            <div>
                <h1>اطلاعات شما با موفقیت ثبت شد</h1>
                <h3> همکاران ما در اولین فرصت با شما تماس خواهند گرفت </h3>
                <p>با تشکر از همراهی شما</p>
            </div>
        </div>
     );
}
 
export default Result;